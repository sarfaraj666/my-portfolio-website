const whatsappRail=document.querySelector('.whatsapp-swipe');
const whatsappHandle=whatsappRail.querySelector('.contact-button');
const whatsappStatus=document.querySelector('#whatsapp-swipe-status');
const whatsappURL='https://web.whatsapp.com/send?phone=919832722644';
let whatsappDrag=null,whatsappX=0,whatsappOpened=false;
const whatsappDistance=()=>Math.max(0,whatsappRail.clientWidth-whatsappHandle.offsetWidth);
function placeWhatsappHandle(x){
  whatsappX=Math.max(0,Math.min(whatsappDistance(),x));
  whatsappHandle.style.transform=`translate3d(${whatsappX}px,0,0)`;
  whatsappRail.style.setProperty('--swipe-progress',whatsappDistance()?whatsappX/whatsappDistance():0);
}
function resetWhatsappSwipe(){
  whatsappRail.classList.remove('is-dragging','is-complete');
  whatsappOpened=false;placeWhatsappHandle(0);
}
function openWhatsapp(){
  if(whatsappOpened)return;
  whatsappOpened=true;whatsappRail.classList.add('is-complete');
  whatsappStatus.textContent='WhatsApp chat khul rahi hai. Message aap khud send kar sakte hain.';
  window.location.assign(whatsappURL);
}
whatsappRail.addEventListener('pointermove',event=>{
  if(event.pointerType!=='mouse'||whatsappDrag)return;
  const box=whatsappHandle.getBoundingClientRect();
  const dx=event.clientX-(box.left+box.width/2),dy=event.clientY-(box.top+box.height/2);
  whatsappHandle.style.setProperty('--magnet-x',Math.max(-22,Math.min(22,dx*.14))+'px');
  whatsappHandle.style.setProperty('--magnet-y',Math.max(-14,Math.min(14,dy*.14))+'px');
});
whatsappRail.addEventListener('pointerleave',()=>{if(!whatsappDrag){whatsappHandle.style.setProperty('--magnet-x','0px');whatsappHandle.style.setProperty('--magnet-y','0px');}});whatsappHandle.addEventListener('pointerdown',event=>{
  if(event.button!==0||whatsappDrag)return;
  whatsappDrag={id:event.pointerId,start:event.clientX,x:whatsappX};
  whatsappHandle.setPointerCapture(event.pointerId);whatsappRail.classList.add('is-dragging');
  whatsappStatus.textContent='';
});
whatsappHandle.addEventListener('pointermove',event=>{
  if(!whatsappDrag||event.pointerId!==whatsappDrag.id)return;
  placeWhatsappHandle(whatsappDrag.x+event.clientX-whatsappDrag.start);
});
function finishWhatsappSwipe(event){
  if(!whatsappDrag||event.pointerId!==whatsappDrag.id)return;
  const complete=event.type==='pointerup'&&whatsappDistance()>0&&whatsappX>=whatsappDistance()*.86;
  whatsappDrag=null;whatsappRail.classList.remove('is-dragging');
  if(whatsappHandle.hasPointerCapture(event.pointerId))whatsappHandle.releasePointerCapture(event.pointerId);
  if(complete){placeWhatsappHandle(whatsappDistance());openWhatsapp();}else resetWhatsappSwipe();
}
whatsappHandle.addEventListener('pointerup',finishWhatsappSwipe);
whatsappHandle.addEventListener('pointercancel',finishWhatsappSwipe);
whatsappHandle.addEventListener('lostpointercapture',finishWhatsappSwipe);
whatsappHandle.addEventListener('dragstart',event=>event.preventDefault());
whatsappHandle.addEventListener('click',event=>{event.preventDefault();if(event.detail===0)openWhatsapp();});
window.addEventListener('pageshow',resetWhatsappSwipe);
window.addEventListener('resize',()=>{whatsappDrag=null;resetWhatsappSwipe();},{passive:true});
placeWhatsappHandle(0);
