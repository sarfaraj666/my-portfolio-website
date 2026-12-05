const loader=document.querySelector('.site-loader');
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const nameLayer=document.querySelector('.name-scroll-layer');
const nameCopies=nameLayer?[...nameLayer.querySelectorAll('.name-copy')]:[];
if(nameLayer&&nameCopies.length===2){
  let nameFrame=0,scrollPosition=0,scrollTarget=0,loopWidth=0,basePosition=0,previousScroll=window.scrollY;
  const reducedNameMotion=matchMedia('(prefers-reduced-motion: reduce)').matches;
  let previousTime=performance.now();
  function updateNameTrack(){
    nameFrame=0;
    const now=performance.now();
    const elapsed=Math.min((now-previousTime)/1000,.05);
    previousTime=now;
    loopWidth=nameCopies[0].getBoundingClientRect().width;
    if(!loopWidth)return;
    const currentScroll=window.scrollY;
    const scrollDelta=currentScroll-previousScroll;
    previousScroll=currentScroll;
    if(!reducedNameMotion)basePosition-=elapsed*loopWidth*.1;
    scrollTarget-=scrollDelta*.72;
    scrollPosition+=(scrollTarget-scrollPosition)*(reducedNameMotion?1:.16);
    if(Math.abs(scrollTarget)>loopWidth*4){scrollTarget%=loopWidth;scrollPosition%=loopWidth;}
    const travel=((basePosition+scrollPosition)%loopWidth+loopWidth)%loopWidth;
    nameCopies[0].style.transform=`translate3d(${-travel}px,0,0)`;
    nameCopies[1].style.transform=`translate3d(${loopWidth-travel}px,0,0)`;
    if(!reducedNameMotion||Math.abs(scrollTarget-scrollPosition)>.1)nameFrame=requestAnimationFrame(updateNameTrack);
  }
  function requestNameUpdate(){if(!nameFrame){previousTime=performance.now();nameFrame=requestAnimationFrame(updateNameTrack);}}  window.addEventListener('scroll',requestNameUpdate,{passive:true});
  window.addEventListener('resize',requestNameUpdate,{passive:true});
  new ResizeObserver(requestNameUpdate).observe(nameCopies[0]);
  requestNameUpdate();
}if(loader&&!reduced){
  let alreadyShown=false;
  try{alreadyShown=sessionStorage.getItem('sarfaraj-portfolio-loader')==='shown';}catch{}
  if(!alreadyShown){
    document.body.classList.add('is-loading');
    const word=loader.querySelector('[data-loader-word]');
    const progress=loader.querySelector('[data-loader-progress]');
    const percent=loader.querySelector('[data-loader-percent]');
    const greetings=['Hello','Namaste','Bonjour','Ciao','Let’s begin'];
    const duration=1450,start=performance.now();let previous=-1;
    function runLoader(now){
      const amount=Math.min(1,(now-start)/duration);
      const current=Math.min(greetings.length-1,Math.floor(amount*greetings.length));
      if(current!==previous){word.textContent=greetings[current];word.classList.remove('is-changing');void word.offsetWidth;word.classList.add('is-changing');previous=current;}
      progress.style.transform=`scaleX(${amount})`;percent.textContent=String(Math.round(amount*100)).padStart(2,'0');
      if(amount<1)requestAnimationFrame(runLoader);
      else{try{sessionStorage.setItem('sarfaraj-portfolio-loader','shown');}catch{}document.body.classList.remove('is-loading');document.documentElement.classList.add('site-ready');window.setTimeout(()=>loader.remove(),900);}
    }
    requestAnimationFrame(runLoader);
  }else{document.documentElement.classList.add('site-ready');loader.remove();}
}else{document.documentElement.classList.add('site-ready');loader?.remove();}

const menuButton=document.querySelector('.menu-toggle');
const menu=document.querySelector('#mobile-menu');
const menuLinks=[...menu.querySelectorAll('a')];
function closeMenu(restoreFocus=false){menu.classList.remove('is-open');menu.setAttribute('aria-hidden','true');document.body.classList.remove('menu-open');menuButton.setAttribute('aria-expanded','false');menuButton.setAttribute('aria-label','Open navigation');menuButton.firstChild.textContent='Menu ';document.body.style.overflow='';if(restoreFocus)menuButton.focus();}
menuButton.addEventListener('click',()=>{if(menu.classList.contains('is-open')){closeMenu(true);return;}menu.classList.add('is-open');menu.setAttribute('aria-hidden','false');document.body.classList.add('menu-open');menuButton.setAttribute('aria-expanded','true');menuButton.setAttribute('aria-label','Close navigation');menuButton.firstChild.textContent='Close ';document.body.style.overflow='hidden';menuLinks[0]?.focus();});
menuLinks.forEach(a=>a.addEventListener('click',()=>closeMenu()));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.classList.contains('is-open'))closeMenu(true);});const mobileNavBreakpoint=matchMedia('(max-width:800px)');
let scrollTicking=false;
function updateMobileNavState(){
  if(scrollTicking)return;
  scrollTicking=true;
  requestAnimationFrame(()=>{
    document.documentElement.classList.toggle('mobile-nav-scrolled',mobileNavBreakpoint.matches&&window.scrollY>64);
    scrollTicking=false;
  });
}
window.addEventListener('scroll',updateMobileNavState,{passive:true});
window.addEventListener('resize',updateMobileNavState,{passive:true});
updateMobileNavState();


if(!reduced&&'IntersectionObserver'in window){document.body.classList.add('js-motion');const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}}),{threshold:.12});document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));}
const projects={feality:{title:'FealityItaly',description:'A featured website project from my portfolio. Explore the live website to see the complete experience.',focus:'Website project',url:'https://fealityitaly.com'},forma:{title:'Forma',description:'An imagined architecture studio exploring the quieter side of the web. Warm materials, sculptural forms and generous space create a calm digital identity.',focus:'Visual identity / Web design'},studio:{title:'Studio North',description:'A concept identity for an independent creative studio. Bold editorial typography and expressive shapes create a confident, memorable first impression.',focus:'Art direction / Digital design'},echo:{title:'Echo',description:'An experimental music platform concept built around rhythm and repetition. Soft waves meet strong typography in a playful exploration of sound as a visual language.',focus:'Creative direction / Interaction'}};
const dialog=document.querySelector('#project-dialog');
document.querySelectorAll('[data-project]').forEach(button=>button.addEventListener('click',()=>{const p=projects[button.dataset.project];document.querySelector('#dialog-title').textContent=p.title;document.querySelector('#dialog-description').textContent=p.description;document.querySelector('#dialog-focus').textContent=p.focus;document.querySelector('#dialog-art').replaceChildren(button.querySelector('.project-art').cloneNode(true));document.querySelector('#dialog-label').textContent=p.url?'FEATURED PROJECT':'CONCEPT EXPLORATION';document.querySelector('#dialog-status').textContent=p.url?'Live website / External link':'Illustrative portfolio concept';document.querySelector('#project-visit').hidden=!p.url;dialog.showModal();}));
document.querySelectorAll('dialog').forEach(d=>{d.querySelectorAll('.dialog-close,.text-close').forEach(b=>b.addEventListener('click',()=>d.close()));d.addEventListener('click',e=>{if(e.target===d){const b=d.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)d.close();}});});

document.querySelector('.back-top').addEventListener('click',()=>window.scrollTo({top:0,behavior:reduced?'instant':'smooth'}));
document.querySelector('#year').textContent=new Date().getFullYear();
function updateTime(){document.querySelector('#local-time').textContent=new Intl.DateTimeFormat('en-IN',{hour:'2-digit',minute:'2-digit',timeZone:'Asia/Kolkata'}).format(new Date())+' / INDIA';}updateTime();setInterval(updateTime,60000);

// Frame-rate independent easing; rendering stops as soon as the pointer settles.
function smoothPosition(render,speed){
  let x=0,y=0,tx=0,ty=0,frame=0,last=0,ready=false;
  function tick(now){const dt=Math.min(40,now-last||16.67);last=now;const ease=1-Math.exp(-speed*dt/1000);x+=(tx-x)*ease;y+=(ty-y)*ease;const settled=Math.abs(tx-x)+Math.abs(ty-y)<.08;if(settled){x=tx;y=ty;}render(x,y);frame=settled?0:requestAnimationFrame(tick);}
  return {move(px,py,snap=false){tx=px;ty=py;if(!ready||snap||reduced){x=tx;y=ty;ready=true;render(x,y);}if(!frame){last=performance.now();frame=requestAnimationFrame(tick);}},stop(){cancelAnimationFrame(frame);frame=0;ready=false;}};
}
const finePointer=matchMedia('(hover: hover) and (pointer: fine)');
// One shared preview glides between rows rather than popping over project titles.
const floatingPreview=document.createElement('div');
floatingPreview.className='floating-project-preview';
floatingPreview.setAttribute('aria-hidden','true');
document.body.append(floatingPreview);
const previewWindow=document.createElement('div');
previewWindow.className='preview-window';
const previewTrack=document.createElement('div');
previewTrack.className='preview-track';
document.querySelectorAll('.project').forEach(project=>{
  const slide=document.createElement('div');
  slide.className='preview-slide preview-slide-'+project.dataset.project;
  slide.append(project.querySelector('.project-art').cloneNode(true));
  previewTrack.append(slide);
});
previewWindow.append(previewTrack);
const viewBadge=document.createElement('span');
viewBadge.className='preview-view';viewBadge.textContent='View';
floatingPreview.append(previewWindow,viewBadge);
const previewMotion=smoothPosition((x,y)=>{floatingPreview.style.transform=`translate3d(${x}px,${y}px,0) translate(-50%,-50%)`;},11);
let activeProject=null;
const projectRows=[...document.querySelectorAll('.project')];
let previewPointer=null;
let previewScrollFrame=0;
function movePreview(event,snap=false){
  const width=Math.min(520,Math.max(340,innerWidth*.28)),half=width/2;
  const x=Math.max(half+20,Math.min(innerWidth-half-20,event.clientX));
  const y=Math.max(half+16,Math.min(innerHeight-half-16,event.clientY));
  previewMotion.move(x,y,snap);
}
function hidePreview(){activeProject=null;floatingPreview.classList.remove('is-visible');document.documentElement.classList.remove('project-preview-active');previewMotion.stop();}
function showProjectPreview(project,point){
  const wasVisible=!!activeProject;activeProject=project;
  previewTrack.style.transform=`translate3d(0,${-projectRows.indexOf(project)*100}%,0)`;
  document.documentElement.classList.add('project-preview-active');
  movePreview(point,!wasVisible);floatingPreview.classList.add('is-visible');
}
function syncPreviewUnderPointer(){
  previewScrollFrame=0;
  if(!previewPointer||!finePointer.matches||innerWidth<=800||document.querySelector('dialog[open]')){hidePreview();return;}
  const target=document.elementFromPoint(previewPointer.clientX,previewPointer.clientY);
  const project=target?.closest('.project');
  if(projectRows.includes(project))showProjectPreview(project,previewPointer);
  else hidePreview();
}
function schedulePreviewSync(){if(!previewScrollFrame)previewScrollFrame=requestAnimationFrame(syncPreviewUnderPointer);}
document.addEventListener('pointermove',event=>{previewPointer=event.pointerType==='mouse'?{clientX:event.clientX,clientY:event.clientY}:null;},{passive:true});
projectRows.forEach(project=>{
  project.addEventListener('pointerenter',event=>{
    if(!finePointer.matches||innerWidth<=800||event.pointerType!=='mouse')return;
    previewPointer={clientX:event.clientX,clientY:event.clientY};
    showProjectPreview(project,previewPointer);
  });
  project.addEventListener('pointermove',event=>{if(activeProject===project)movePreview(event);},{passive:true});
  project.addEventListener('click',()=>{previewPointer=null;hidePreview();});
});
document.querySelector('.projects').addEventListener('pointerleave',schedulePreviewSync);
window.addEventListener('scroll',schedulePreviewSync,{passive:true});
window.addEventListener('resize',schedulePreviewSync,{passive:true});
function clearPreviewPointer(){previewPointer=null;hidePreview();}
window.addEventListener('blur',clearPreviewPointer);
document.documentElement.addEventListener('pointerleave',clearPreviewPointer);
document.addEventListener('keydown',event=>{if(event.key==='Tab'||event.key==='Escape')clearPreviewPointer();});
finePointer.addEventListener('change',hidePreview);

// Attract from outside the circle; measure the resting center to avoid feedback jitter.
const magneticButtons=[...document.querySelectorAll('.magnetic:not(.about-copy .magnetic)')].map(button=>{
  const label=document.createElement('span');label.className='magnetic-label';
  label.textContent=button.textContent;button.replaceChildren(label);
  const state={button,label,x:0,y:0,near:false};
  state.motion=smoothPosition((x,y)=>{
    state.x=x;state.y=y;
    button.style.transform=`translate3d(${x}px,${y}px,0)`;
    label.style.transform=`translate3d(${x*.18}px,${y*.18}px,0)`;
  },13);
  state.motion.move(0,0,true);
  return state;
});
function resetMagnets(){magneticButtons.forEach(state=>{state.near=false;state.button.classList.remove('is-magnetized');state.motion.move(0,0);});}
document.addEventListener('pointermove',event=>{
  if(!finePointer.matches||reduced||event.pointerType!=='mouse')return;
  magneticButtons.forEach(state=>{
    const box=state.button.getBoundingClientRect();
    const dx=event.clientX-(box.left+box.width/2-state.x);
    const dy=event.clientY-(box.top+box.height/2-state.y);
    const radius=box.width/2+105;
    const distance=Math.hypot(dx,dy);
    const near=!document.querySelector('dialog[open]')&&distance<radius;
    if(!near){if(state.near){state.motion.move(0,0);state.button.classList.remove('is-magnetized');}state.near=false;return;}
    state.near=true;state.button.classList.add('is-magnetized');
    const attraction=(1-(distance/radius)**2)*.65;
    const limit=state.button.closest('.about-copy')?48:28;
    state.motion.move(Math.max(-limit,Math.min(limit,dx*attraction)),Math.max(-limit,Math.min(limit,dy*attraction)));
  });
},{passive:true});
window.addEventListener('blur',resetMagnets);
window.addEventListener('scroll',resetMagnets,{passive:true});
document.documentElement.addEventListener('pointerleave',resetMagnets);
finePointer.addEventListener('change',resetMagnets);
document.addEventListener('keydown',event=>{if(event.key==='Tab')resetMagnets();});
