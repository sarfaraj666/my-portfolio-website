// Curved panel reveal: native scrolling drives the edge and the footer's parallax.
const revealFooter=document.querySelector('#contact');
const revealMain=revealFooter.parentElement;
const pageSurface=document.createElement('div');pageSurface.className='page-surface';
while(revealMain.firstChild&&revealMain.firstChild!==revealFooter)pageSurface.append(revealMain.firstChild);
revealMain.insertBefore(pageSurface,revealFooter);
const footerContent=document.createElement('div');footerContent.className='footer-reveal-content';
while(revealFooter.firstChild)footerContent.append(revealFooter.firstChild);
revealFooter.append(footerContent);
revealMain.classList.add('has-footer-reveal');
const footerReducedMotion=matchMedia('(prefers-reduced-motion: reduce)');
let footerFrame=0;
let footerDirty=true,footerTarget=0,footerCurrent=null,footerLastTime=0;
function renderFooterReveal(now){
  footerFrame=0;
  if(footerDirty){
    const visibleDistance=innerHeight-pageSurface.getBoundingClientRect().bottom;
    footerTarget=Math.min(1,Math.max(0,visibleDistance/Math.max(1,Math.min(innerHeight,revealFooter.offsetHeight))));
    footerDirty=false;
  }
  const dt=Math.min(50,Math.max(0,now-footerLastTime||16.67));footerLastTime=now;
  if(footerCurrent===null||footerReducedMotion.matches)footerCurrent=footerTarget;
  else footerCurrent+=(footerTarget-footerCurrent)*(1-Math.exp(-8*dt/1000));
  const settled=Math.abs(footerTarget-footerCurrent)<.0004;
  if(settled)footerCurrent=footerTarget;
  const eased=footerCurrent*footerCurrent*(3-2*footerCurrent);
  const remaining=1-eased;
  document.documentElement.classList.toggle('footer-in-view',footerTarget>.28);
  pageSurface.style.setProperty('--footer-curve',footerReducedMotion.matches?'0px':(Math.min(130,innerWidth*.08,innerHeight*.18)*remaining)+'px');
  footerContent.style.transform=footerReducedMotion.matches?'none':`translate3d(0,${-Math.min(230,innerHeight*.25)*remaining}px,0)`;
  if(!settled)footerFrame=requestAnimationFrame(renderFooterReveal);
}
function scheduleFooterReveal(){footerDirty=true;if(!footerFrame){footerLastTime=performance.now();footerFrame=requestAnimationFrame(renderFooterReveal);}}
function sizeFooterReveal(){
  scheduleFooterReveal();
}
window.addEventListener('scroll',scheduleFooterReveal,{passive:true});
window.addEventListener('resize',sizeFooterReveal,{passive:true});
footerReducedMotion.addEventListener('change',sizeFooterReveal);
new ResizeObserver(sizeFooterReveal).observe(revealFooter);
document.fonts.ready.then(sizeFooterReveal);
sizeFooterReveal();
