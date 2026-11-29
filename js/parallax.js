/* Mesin parallax: [data-speed] bergerak mengikuti scroll, [data-depth] mengikuti kursor/kemiringan,
   [data-fade] memudar saat di-scroll, .rv muncul saat masuk viewport. */
window.PX=(()=>{
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
let els=[],fades=[],mx=0,my=0,tx=0,ty=0,raf=0,io=null;
function collect(){
  els=[...document.querySelectorAll('[data-speed],[data-depth]')].map(e=>({e,s:+e.dataset.speed||0,d:+e.dataset.depth||0}));
  fades=[...document.querySelectorAll('[data-fade]')];
}
function frame(){
  tx+=(mx-tx)*.07;ty+=(my-ty)*.07;
  const y=scrollY,h=innerHeight;
  for(const o of els){
    const ox=tx*o.d,oy=y*o.s+ty*o.d;
    o.e.style.transform=`translate3d(${ox.toFixed(2)}px,${oy.toFixed(2)}px,0)`;
  }
  for(const f of fades){const k=Math.max(0,1-y/(h*.55));f.style.opacity=k.toFixed(3);}
  raf=requestAnimationFrame(frame);
}
function reveal(root=document){
  const items=[...root.querySelectorAll('.rv:not(.in)')];
  if(RM||!('IntersectionObserver' in window)){items.forEach(e=>e.classList.add('in'));return}
  if(!io)io=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target)}}),{threshold:.12,rootMargin:'0px 0px -6% 0px'});
  items.forEach(e=>io.observe(e));
}
function refresh(root){collect();reveal(root)}
if(!RM){
  addEventListener('pointermove',e=>{mx=(e.clientX/innerWidth-.5)*2;my=(e.clientY/innerHeight-.5)*2},{passive:true});
  addEventListener('deviceorientation',e=>{if(e.gamma==null)return;mx=Math.max(-1,Math.min(1,e.gamma/30));my=Math.max(-1,Math.min(1,(e.beta-45)/30))},{passive:true});
  raf=requestAnimationFrame(frame);
}
return{refresh,reveal,RM};
})();
