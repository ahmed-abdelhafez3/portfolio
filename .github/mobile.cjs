const {chromium}=require('playwright-core')
const assert=require('node:assert/strict')
const origin='http://127.0.0.1:8143/'
async function check(page,label){
 const issues=await page.evaluate(()=>{
  const problems=[],width=document.documentElement.clientWidth
  if(document.documentElement.scrollWidth>width+1)problems.push('document width '+document.documentElement.scrollWidth)
  for(const el of document.querySelectorAll('a,button,small,strong,h1,h2,h3,p,span,input,textarea,figcaption,section,.tools div')){
   const r=el.getBoundingClientRect(),s=getComputedStyle(el)
   if(!r.width||el.closest('.social button span'))continue
   if(r.left< -1||r.right>width+1||el.scrollWidth>el.clientWidth+2&&s.display!=='inline'&&!el.matches('input,textarea')||s.visibility==='hidden'||s.opacity==='0'||s.color===s.backgroundColor)
    problems.push(el.tagName+' '+el.textContent.trim().slice(0,24)+' '+[r.left,r.right,el.scrollWidth,el.clientWidth])
  }
  return problems
 })
 if(issues.length){console.error(label,issues);process.exitCode=1}
}
async function run(browser,lang,light){
 const page=await browser.newPage({isMobile:true,hasTouch:true,viewport:{width:360,height:800},reducedMotion:'reduce'})
 page.setDefaultTimeout(4500)
 page.on('pageerror',e=>{console.error(e);process.exitCode=1})
 await page.route('**/*',r=>r.request().url().startsWith(origin)?r.continue():r.abort())
 await page.goto(origin+lang)
 if(light)await page.tap('#theme')
 const label=(lang||'en')+(light?' light':' dark')
 const size=async(width,height)=>page.setViewportSize({width,height})
 const audit=async state=>check(page,label+' '+state)
 const tap=s=>page.tap(s)
 const visible=s=>page.isVisible(s)
 const resize=async()=>{
  for(const [w,h] of [[320,568],[360,800],[375,667],[390,844],[412,915],[430,932],[844,390]]){
   await size(w,h)
   assert.equal(await page.evaluate(()=>document.documentElement.classList.contains('light')),light)
   await audit(page.url()+' '+w)
  }
  await size(320,568)
 }
 await resize()
 for(const a of await page.locator('nav a').all()){
  await tap('#menu');await audit('menu');await a.tap()
  assert.equal(await visible('nav'),false)
  assert(page.url().endsWith(await a.getAttribute('href')))
 }
 for(const b of await page.locator('.filters button').all()){
  await b.tap();assert.equal(await b.getAttribute('aria-pressed'),'true')
  assert(await visible('article:visible'));await audit('filters')
 }
 await tap('.filters button:first-child')
 for(const b of await page.locator('[data-key],[data-cert]').all()){
  await b.tap();assert(await visible('dialog'))
  await page.waitForFunction(()=>document.querySelector('.stage img').naturalWidth>0)
  await audit('modal');if(await visible('#next')){
   await tap('#next');assert.match(await page.innerText('dialog .actions span'),/^2 /)
   await tap('#prev');assert.match(await page.innerText('dialog .actions span'),/^1 /)
  }
  await tap('.close');assert(!await visible('dialog'))
 }
 for(const b of await page.locator('.social button').all()){
  await b.tap();assert.equal(await b.getAttribute('aria-pressed'),'true')
  await b.tap();assert.equal(await b.getAttribute('aria-pressed'),'false')
 }
 await page.evaluate(()=>{window.open=url=>window.draft=url;window.fetch=async(url,o)=>{window.payload=JSON.parse(o.body);return {ok:true,json:async()=>({success:true})}}})
 await page.fill('#sender','Visitor');await page.fill('#note','Hello')
 await tap('#sendContact');assert(await page.evaluate(()=>!window.payload&&document.querySelector('#reply').validity.valueMissing))
 await tap('#waMode');assert(!await visible('#reply'));await tap('#sendContact')
 assert.match(await page.evaluate(()=>window.draft),/^https:\/\/wa.me\//)
 await tap('#gmailMode');await page.fill('#reply','visitor@example.com');await tap('#sendContact')
 await page.waitForSelector('#delivery[data-state=sent]');await audit('sent')
 await tap('footer a');assert(page.url().endsWith('#home'))
 for(const slug of ['orbit','blinkit','bike-buyers']){
  await page.goto(origin+lang+'work/'+slug+'/');await resize()
 }
 console.log(label,'finished')
 await page.close()
}
;(async()=>{
 const browser=await chromium.launch({channel:'chrome'})
 try{for(const lang of ['','ar/'])for(const light of [false,true]){
  try{await run(browser,lang,light)}catch(e){console.error(lang,light,e);process.exitCode=1}
 }}finally{await browser.close()}
})()
