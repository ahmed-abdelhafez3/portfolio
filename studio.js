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
each('.social button',b=>b.onclick=()=>b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true'))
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
