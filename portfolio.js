(()=>{
 const root=document.documentElement, reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 try{const t=localStorage.getItem('portfolio-theme');if(t==='light'||t==='dark')root.dataset.theme=t}catch{}
 const theme=document.querySelector('.theme');theme.addEventListener('click',()=>{const t=root.dataset.theme==='light'?'dark':'light';root.dataset.theme=t;try{localStorage.setItem('portfolio-theme',t)}catch{}});
 const menu=document.querySelector('.menu-toggle'),nav=document.querySelector('#nav');menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open))});nav.addEventListener('click',e=>{if(e.target.closest('a')){nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}});
 const buttons=[...document.querySelectorAll('.filter')],cards=[...document.querySelectorAll('.project-card')];buttons.forEach(btn=>btn.addEventListener('click',()=>{buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));cards.forEach(card=>card.hidden=btn.dataset.filter!=='all'&&!card.dataset.tech.includes(btn.dataset.filter));document.querySelector('.more-projects').open=true}));

 const icons=["<svg width=\"18\" height=\"18\" fill=\"currentColor\" viewBox=\"0 0 24 24\"><path d=\"M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z\"/></svg>","<svg width=\"18\" height=\"18\" fill=\"currentColor\" viewBox=\"0 0 24 24\"><path d=\"M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.1-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z\"/></svg>","<svg width=\"20\" height=\"20\" fill=\"currentColor\" viewBox=\"0 0 24 24\">\n                        <path\n                          d=\"M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2m.01 1.67c2.2 0 4.26.86 5.82 2.42a8.225 8.225 0 0 1 2.41 5.83c0 4.54-3.7 8.24-8.24 8.24-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.196 8.196 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24m4.52 11.66c-.25-.12-1.47-.72-1.7-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.39-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.15.17-.25.25-.42.08-.17.04-.31-.02-.44-.06-.12-.56-1.35-.77-1.85-.2-.49-.41-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1s.9 2.44 1.03 2.61c.12.17 1.77 2.7 4.29 3.79.6.26 1.07.41 1.44.53.6.19 1.15.16 1.58.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.15-1.18-.07-.12-.22-.19-.47-.31z\" />\n                      </svg>","<svg width=\"18\" height=\"18\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" viewBox=\"0 0 24 24\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z\"/></svg>"];
 const quick=document.createElement('div');
 quick.className='quick-links';
 document.querySelector('.hero-copy').append(quick);
 document.querySelectorAll('.contact-card').forEach((card,i)=>{
   const button=card.querySelector('.flip'), link=card.querySelector('a').cloneNode(false);
   const color=['#409af2','var(--text)','#25b970','#dc7068'][i];
   card.style.setProperty('--brand',color);
   link.style.setProperty('--brand',color);
   link.setAttribute('aria-label',card.querySelector('strong').textContent);
   link.innerHTML=card.querySelector('.social-symbol').innerHTML=icons[i];
   quick.append(link);
   function flip(show){button.setAttribute('aria-pressed',String(show))}
   button.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')flip(true)});
   button.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')flip(false)});
   button.addEventListener('click',()=>flip(button.getAttribute('aria-pressed')!=='true'));
   button.addEventListener('keydown',e=>{if(e.key==='Escape')flip(false)});
 });
 if(!reduced&&matchMedia('(pointer:fine)').matches){
   const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d');
   document.querySelector('.ambient').append(canvas);
   const resize=()=>{canvas.width=innerWidth;canvas.height=innerHeight};
   resize();window.addEventListener('resize',resize);
   let x=0,y=0,last=-100;
   const portrait=document.querySelector('.portrait-stage');
   window.addEventListener('pointermove',e=>{
     x=(e.clientX/innerWidth-.5)*24;y=(e.clientY/innerHeight-.5)*20;
     root.style.setProperty('--mx',e.clientX+'px');root.style.setProperty('--my',e.clientY+'px');
     portrait.style.setProperty('--dx',x+'px');portrait.style.setProperty('--dy',y+'px');
   },{passive:true});
   const points=Array.from({length:64},(_,i)=>[(i*.61803)%1,(i*.41421)%1]);
   function draw(t){
     requestAnimationFrame(draw);
     if(t-last<45)return;
     last=t;
     const w=canvas.width,h=canvas.height;
     ctx.clearRect(0,0,w,h);
     const nodes=points.map(([a,b],i)=>[a*w+x+14*Math.sin(t/3100+i),((b*(h+80)-scrollY*.055)%(h+80)+h+80)%(h+80)-40+y+12*Math.cos(t/4000+i)]);
     ctx.fillStyle='#85a7ce';ctx.strokeStyle='#6685a64a';
     ctx.beginPath();
     nodes.forEach(([u,v],i)=>{
       ctx.fillRect(u,v,2,2);
       for(let j=0;j<i;j++){
         const [a,b]=nodes[j];
         if((a-u)**2+(b-v)**2<24000){ctx.moveTo(u,v);ctx.lineTo(a,b)}
       }
     });
     ctx.stroke();
   }
   requestAnimationFrame(draw);
 }
 if(!reduced&&'IntersectionObserver'in window){const obs=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');obs.unobserve(e.target)}}),{threshold:.06});document.querySelectorAll('.section').forEach(s=>{s.classList.add('reveal');obs.observe(s)})}
 const data=JSON.parse(document.getElementById('gallery-data').textContent),dialog=document.querySelector('#project-dialog'),prev=document.querySelector('#previous'),next=document.querySelector('#next'),repo=document.querySelector('#gallery-repo'),thumbs=document.querySelector('#gallery-thumbs');let project,index=0,trigger;
 function display(){const page=project.pages[index];document.querySelector('#gallery-img').src=page.image;document.querySelector('#gallery-img').alt=page.title;document.querySelector('#gallery-title').textContent=page.title;document.querySelector('#gallery-caption').textContent=page.caption;document.querySelector('#gallery-count').textContent=(index+1)+' / '+project.pages.length;prev.disabled=index===0;next.disabled=index===project.pages.length-1;[...thumbs.children].forEach((b,i)=>b.setAttribute('aria-current',String(i===index)))}
 function move(by){index=Math.max(0,Math.min(project.pages.length-1,index+by));display()}
 document.querySelectorAll('.project-open').forEach(b=>b.addEventListener('click',()=>{project=data[b.dataset.project];index=0;trigger=b;document.querySelector('#dialog-title').textContent=project.name;repo.hidden=!project.repo;repo.href=project.repo||'#';thumbs.replaceChildren();project.pages.forEach((page,i)=>{const btn=document.createElement('button');btn.type='button';btn.setAttribute('aria-label',page.title);const img=document.createElement('img');img.src=page.image;img.alt='';img.loading='lazy';btn.append(img);btn.addEventListener('click',()=>{index=i;display()});thumbs.append(btn)});display();dialog.showModal();document.body.style.overflow='hidden'}));
 prev.addEventListener('click',()=>move(-1));next.addEventListener('click',()=>move(1));dialog.querySelector('.close').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog){const rect=dialog.getBoundingClientRect();if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom)dialog.close()}});dialog.addEventListener('keydown',e=>{if(e.key==='ArrowRight')move(root.dir==='rtl'?-1:1);if(e.key==='ArrowLeft')move(root.dir==='rtl'?1:-1)});dialog.addEventListener('close',()=>{document.body.style.overflow='';trigger?.focus()});
})();
