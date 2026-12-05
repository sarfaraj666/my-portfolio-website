const dock=document.querySelector('.section-dock');
const progress=document.querySelector('.scroll-progress');
let scrollFrame=0;
function updateScrollUI(){scrollFrame=0;const max=document.documentElement.scrollHeight-innerHeight;progress.style.transform=`scaleX(${max>0?Math.min(1,Math.max(0,scrollY/max)):0})`;dock.classList.toggle('is-shown',scrollY>innerHeight*.65);}
window.addEventListener('scroll',()=>{if(!scrollFrame)scrollFrame=requestAnimationFrame(updateScrollUI);},{passive:true});window.addEventListener('resize',updateScrollUI,{passive:true});updateScrollUI();
const dockLinks=[...dock.querySelectorAll('a')];
if('IntersectionObserver'in window){const sectionObserver=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){dockLinks.forEach(a=>{if(a.hash==='#'+entry.target.id)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});}});},{rootMargin:'-15% 0px -55% 0px',threshold:0});document.querySelectorAll('#about,#work,#process,#contact').forEach(section=>sectionObserver.observe(section));}
document.querySelectorAll('.process-steps details').forEach(detail=>detail.addEventListener('toggle',()=>{if(detail.open)document.querySelectorAll('.process-steps details').forEach(other=>{if(other!==detail)other.open=false;});}));
const enquiry=document.querySelector('#contact-dialog');

document.querySelector('#enquiry-form').addEventListener('submit',event=>{event.preventDefault();const data=new FormData(event.currentTarget);const subject=encodeURIComponent('Project enquiry: '+data.get('project'));const body=encodeURIComponent(`Hi Sarfaraj,\n\nI’m ${data.get('name')}.\nReply email: ${data.get('email')}\nProject: ${data.get('project')}\n\n${data.get('brief')}\n\nLet’s discuss the next steps.`);window.location.href=`mailto:sksarfarajali824@gmail.com?subject=${subject}&body=${body}`;document.querySelector('#enquiry-status').textContent='Your email draft is ready to open. Review it in your email app and send when you’re ready. If no app opens, use the direct email below.';});
document.querySelector('.copy-email')?.addEventListener('click',async()=>{const status=document.querySelector('.copy-feedback');try{await navigator.clipboard.writeText('sksarfarajali824@gmail.com');status.textContent='Email address copied.';}catch{status.textContent='Email: sksarfarajali824@gmail.com';}});
document.addEventListener('keydown',event=>{if(!menu.classList.contains('is-open'))return;if(event.key==='Tab'){const links=[menuButton,...menu.querySelectorAll('a')];const i=links.indexOf(document.activeElement);if(event.shiftKey&&i===0){event.preventDefault();links.at(-1).focus();}else if(!event.shiftKey&&i===links.length-1){event.preventDefault();menuButton.focus();}}});

// A bounded playground: dragging repositions the circle, clicking still follows its link.
const approachButton=document.querySelector('.about-copy .circle-button');
const approachArea=document.createElement('div');
approachArea.className='approach-playground';
const approachHint=document.createElement('p');
approachHint.id='approach-drag-hint';approachHint.className='approach-drag-hint';
approachHint.textContent='Move your cursor here. The circle follows you. Click to explore my approach.';
approachButton.classList.remove('magnetic');
approachButton.classList.add('approach-draggable');
approachButton.href='#process';
approachButton.setAttribute('aria-describedby',approachHint.id);
approachButton.setAttribute('draggable','false');
approachArea.append(approachButton,approachHint);
document.querySelector('#about').append(approachArea);
let approachPosition={x:0,y:0},approachDrag=null,suppressApproachClick=false;
function placeApproach(x,y){
  const maxX=Math.max(0,approachArea.clientWidth-approachButton.offsetWidth);
  const maxY=Math.max(0,approachArea.clientHeight-approachButton.offsetHeight-approachHint.offsetHeight-24);
  approachPosition={x:Math.max(0,Math.min(maxX,x)),y:Math.max(0,Math.min(maxY,y))};
  approachButton.style.transform=`translate3d(${approachPosition.x}px,${approachPosition.y}px,0)`;
}
placeApproach(approachArea.clientWidth*.7,35);
const approachFollow=smoothPosition(placeApproach,14);
approachFollow.move(approachPosition.x,approachPosition.y,true);
approachArea.addEventListener('pointermove',event=>{
  if(event.pointerType!=='mouse'||approachDrag)return;
  const bounds=approachArea.getBoundingClientRect();
  const x=event.clientX-bounds.left-approachButton.offsetWidth/2;
  const y=event.clientY-bounds.top-approachButton.offsetHeight/2;
  const maxX=Math.max(0,approachArea.clientWidth-approachButton.offsetWidth);
  const maxY=Math.max(0,approachArea.clientHeight-approachButton.offsetHeight-approachHint.offsetHeight-24);
  approachFollow.move(Math.max(0,Math.min(maxX,x)),Math.max(0,Math.min(maxY,y)));
  approachButton.classList.add('is-following');
},{passive:true});
approachArea.addEventListener('pointerleave',()=>approachButton.classList.remove('is-following'));
approachButton.addEventListener('dragstart',event=>event.preventDefault());
approachButton.addEventListener('pointerdown',event=>{
  if(event.button!==0||approachDrag)return;
  approachFollow.stop();
  suppressApproachClick=false;
  approachDrag={id:event.pointerId,px:event.clientX,py:event.clientY,x:approachPosition.x,y:approachPosition.y,moved:false};
  approachButton.setPointerCapture(event.pointerId);
});
approachButton.addEventListener('pointermove',event=>{
  if(!approachDrag||approachDrag.id!==event.pointerId)return;
  const dx=event.clientX-approachDrag.px,dy=event.clientY-approachDrag.py;
  if(Math.hypot(dx,dy)>5)approachDrag.moved=true;
  if(approachDrag.moved){approachButton.classList.add('is-dragging');placeApproach(approachDrag.x+dx,approachDrag.y+dy);}
});
function finishApproachDrag(event){
  if(!approachDrag||approachDrag.id!==event.pointerId)return;
  suppressApproachClick=approachDrag.moved;
  if(event.type==='pointercancel')placeApproach(approachDrag.x,approachDrag.y);
  approachDrag=null;approachButton.classList.remove('is-dragging');
  approachFollow.move(approachPosition.x,approachPosition.y,true);
  if(approachButton.hasPointerCapture(event.pointerId))approachButton.releasePointerCapture(event.pointerId);
}
approachButton.addEventListener('pointerup',finishApproachDrag);
approachButton.addEventListener('pointercancel',finishApproachDrag);
approachButton.addEventListener('lostpointercapture',finishApproachDrag);
approachButton.addEventListener('click',event=>{if(suppressApproachClick&&event.detail!==0){event.preventDefault();suppressApproachClick=false;}});
approachButton.addEventListener('keydown',event=>{
  const directions={ArrowLeft:[-12,0],ArrowRight:[12,0],ArrowUp:[0,-12],ArrowDown:[0,12]};
  if(directions[event.key]){event.preventDefault();const [x,y]=directions[event.key];placeApproach(approachPosition.x+x,approachPosition.y+y);}
});
new ResizeObserver(()=>placeApproach(approachPosition.x,approachPosition.y)).observe(approachArea);
