const $=s=>document.querySelector(s), each=(s,fn)=>document.querySelectorAll(s).forEach(fn)
const doc=document.documentElement, dialog=$('dialog'), gallery=JSON.parse($('#data').textContent)
function theme(light){
 doc.classList.toggle('light',light)
 $('#theme').setAttribute('aria-pressed',light)
}
try{theme(localStorage.theme==='light')}catch{}
$('#theme').onclick=()=>{
 theme(!doc.classList.contains('light'))
 try{localStorage.theme=doc.className}catch{}
}
$('#menu').onclick=()=>$('#menu').setAttribute('aria-expanded',$('nav').classList.toggle('open'))
$('nav').onclick=()=>{$('nav').classList.remove('open');$('#menu').setAttribute('aria-expanded',false)}
each('.filters button',(b,i)=>b.onclick=()=>{
 each('.filters button',x=>x.setAttribute('aria-pressed',x===b))
 each('article',x=>x.hidden=i!==0&&!x.dataset.tags.includes(b.textContent))
})
let project,index
function show(n){
 const pages=project.pages
 index=(n+pages.length)%pages.length
 const p=pages[index]
 $('dialog h3').textContent=project.name
 $('.stage img').src=p.image
 $('.stage img').alt=p.title
 $('dialog p').textContent=p.caption?p.title+' — '+p.caption:''
 $('dialog .actions').hidden=!project.repo
 $('dialog a').href=project.repo||''
 each('dialog .actions button',b=>b.hidden=pages.length===1)
 $('dialog .actions span').textContent=(index+1)+' / '+pages.length
 if(!dialog.open)dialog.showModal()
}
each('[data-key]',b=>b.onclick=()=>{project=gallery[b.dataset.key];show(0)})
each('[data-cert]',b=>b.onclick=()=>{
 const img=b.querySelector('img')
 project={name:img.alt,pages:[{image:img.src,title:img.alt}]}
 show(0)
})
$('#prev').onclick=()=>show(index-1)
$('#next').onclick=()=>show(index+1)
$('.close').onclick=()=>dialog.close()
dialog.onkeydown=e=>{
 if(['ArrowRight','ArrowLeft'].includes(e.key))show(index+((e.key==='ArrowRight')===(doc.dir==='ltr')?1:-1))
}
dialog.onclick=e=>{if(e.target===dialog&&document.elementFromPoint(e.clientX,e.clientY)===dialog){
 const r=dialog.getBoundingClientRect()
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()
}}

const mouse=matchMedia('(hover:hover) and (pointer:fine)')
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
each('.social button',button=>{
 const flip=on=>button.setAttribute('aria-pressed',String(on))
 button.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')flip(true)})
 button.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')flip(false)})
 button.addEventListener('click',e=>{
  if(!mouse.matches||e.pointerType==='touch'||!e.detail)flip(button.getAttribute('aria-pressed')!=='true')
 })
 button.onblur=()=>flip(false)
})
let frame,point
document.addEventListener('pointermove',event=>{
 if(event.pointerType!=='mouse'||reduced.matches)return
 point=event
 if(frame)return
 frame=requestAnimationFrame(()=>{
  frame=0
  const {clientX:x,clientY:y,target}=point
  const body=document.body
  body.classList.add('tracking')
  body.style.setProperty('--mx',x+'px')
  body.style.setProperty('--my',y+'px')
  body.style.setProperty('--dx',(x/innerWidth-.5)*24+'px')
  body.style.setProperty('--dy',(y/innerHeight-.5)*18+'px')
  const card=target.closest('article,.tools div,.certs button')
  if(!card)return
  const r=card.getBoundingClientRect(),u=(x-r.left)/r.width,v=(y-r.top)/r.height
  card.style.setProperty('--px',u*100+'%')
  card.style.setProperty('--py',v*100+'%')
  card.style.setProperty('--rx',(0.5-v)*6+'deg')
  card.style.setProperty('--ry',(u-0.5)*6+'deg')
 })
},{passive:true})
doc.addEventListener('pointerleave',()=>document.body.classList.remove('tracking'))

// Animate each group once, keeping content readable without JavaScript.
if('IntersectionObserver' in window && !reduced.matches){
 const reveal=new IntersectionObserver(entries=>{
  let order=0
  for(const entry of entries){
   if(!entry.isIntersecting)continue
   const item=entry.target
   reveal.unobserve(item)
   item.style.setProperty('--delay',Math.min(order++,4)*55+'ms')
   item.classList.add('arriving')
   item.addEventListener('animationend',()=>item.classList.remove('arriving'),{once:true})
  }
 },{threshold:0.08})
 each('.stats>div,.tools>div,article,.row,.certs>div,main section h2',item=>reveal.observe(item))
}

// Human × AI. Only draw while the pointer-driven reveal changes.
function bindPortrait(stage){
 const layer=stage.querySelector('.augment img')
 const ctx=stage.querySelector('canvas').getContext('2d')
 const clamp=n=>Math.max(0,Math.min(1,n))
 let level=0,target=0,raf=0,last=0
 function render(t){
  raf=0
  const dt=Math.min(40,t-last||16)
  last=t
  level+=(target-level)*(reduced.matches?1:1-Math.exp(-dt/105))
  if(Math.abs(level-target)<.0008)level=target
  const x=1-level/2,beam=Math.min(1,level*6)*(1-.8*level**16)
  stage.style.setProperty('--cut',x*100+'%')
  stage.style.setProperty('--beam',beam)
  stage.style.setProperty('--iris',clamp((level-.88)*18)*.64)
  if(ctx){
   ctx.clearRect(0,0,900,900)
   if(!reduced.matches&&beam>0){
    ctx.fillStyle='#85efff'
    for(let i=0;i<42;i++){
     const q=(i*.618+t*.00055)%1
     ctx.globalAlpha=beam*Math.sin(q*Math.PI)*.9
     ctx.fillRect(x*900+q*q*81,149+(i*103)%657-25*q,2+i%4,2)
    }
   }
  }
  if(target!==level)raf=requestAnimationFrame(render)
 }
 function seek(n){
  target=n
  if(!raf&&target!==level&&layer.naturalWidth)raf=requestAnimationFrame(render)
 }
 function follow(e){
  const box=stage.getBoundingClientRect()
  seek(clamp((.96-(e.clientX-box.left)/box.width)/.46))
 }
 const reset=()=>seek(0)
 layer.addEventListener('load',()=>seek(target))
 stage.addEventListener('pointerenter',follow)
 stage.addEventListener('pointermove',follow)
 stage.addEventListener('pointerdown',follow)
 stage.addEventListener('pointerup',e=>{if(e.pointerType!=='mouse')reset()})
 stage.addEventListener('pointerleave',reset)
 stage.addEventListener('pointercancel',reset)
 window.addEventListener('blur',reset)
 document.addEventListener('visibilitychange',()=>{if(document.hidden)reset()})
}
bindPortrait($('.portrait'))

function setupContact(){
 const form=$('#compose')
 if(!form)return
 const name=$('#sender'),reply=$('#reply'),note=$('#note'),status=$('#delivery')
 const tr=(en,ar)=>doc.lang==='ar'?ar:en
 const gmail=$('#gmailMode'),wa=$('#waMode'),send=$('#sendContact')
 let whatsapp=false
 function choose(useWhatsApp){
  whatsapp=useWhatsApp
  gmail.setAttribute('aria-pressed',String(!whatsapp))
  wa.setAttribute('aria-pressed',String(whatsapp))
  reply.hidden=reply.disabled=whatsapp
  reply.required=!whatsapp
  send.textContent=whatsapp?tr('Open WhatsApp ↗','فتح واتساب ↗'):tr('Send to Gmail','إرسال إلى Gmail')
  status.textContent=''
  status.dataset.state=''
 }
 gmail.onclick=()=>choose(false)
 wa.onclick=()=>choose(true)
 choose(false)
 form.oninput=()=>{status.textContent='';name.setCustomValidity('');note.setCustomValidity('')}
 let sending=false
 form.onsubmit=async e=>{
  e.preventDefault()
  if(sending)return
  for(const field of [name,note])if(!field.value.trim()){
   field.setCustomValidity(tr('Please enter text.','اكتب نص في الخانة.'));field.reportValidity();return
  }
  status.dataset.state=''
  if(whatsapp){
   const url=new URL('https://wa.me/201015365084')
   url.searchParams.set('text',note.value.trim()+'\n\n'+name.value.trim())
   status.textContent=tr('Press Send in WhatsApp to finish.','اضغط إرسال في واتساب عشان تكمل.')
   window.open(url.href,'_blank','noopener,noreferrer')
   return
  }
  if($('#botcheck').checked)return
  const payload={
   access_key:'7525fc68-9910-4ce0-a3af-b94e825bf5c9',
   subject:'Portfolio | New message',
   from_name:'Ahmed Nasser Portfolio',
   name:name.value.trim(), message:note.value.trim()
  }
  if(!reply.reportValidity())return
  payload.email=reply.value.trim()
  const controller=new AbortController()
  const timer=setTimeout(()=>controller.abort(),20000)
  const busy=value=>{
   sending=value
   for(const field of [name,reply,note])field.readOnly=value
   for(const button of form.querySelectorAll('button'))button.disabled=value
  }
  busy(true)
  status.textContent=tr('Sending…','جاري الإرسال…')
  try{
   const response=await fetch('https://api.web3forms.com/submit',{
    method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},
    body:JSON.stringify(payload),signal:controller.signal
   })
   const data=await response.json()
   if(!response.ok||data.success!==true)throw Error('Unconfirmed')
   form.reset()
   status.dataset.state='sent'
   status.textContent=tr('Message sent. Thank you!','تم إرسال رسالتك بنجاح. شكرًا ليك!')
  }catch{
   status.dataset.state='error'
   status.textContent=tr('We couldn’t confirm sending. Your message is still here. Check your connection or use WhatsApp.','مقدرناش نأكد الإرسال. رسالتك لسه موجودة. راجع اتصالك أو استخدم واتساب.')
  }finally{
   clearTimeout(timer)
   busy(false)
  }
 }
}
setupContact()
