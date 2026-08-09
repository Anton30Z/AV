
const data = [
  {key:'video', img:'assets/video-hero.jpg'},
  {key:'access', img:'assets/access-hero.jpg'},
  {key:'intercom', img:'assets/intercom-hero.jpg'},
  {key:'security', img:'assets/security-hero.jpg'}
];

let active = 0;
let timer = null;
const heroBg = document.querySelector('.home-hero .hero-bg');
const controls = [...document.querySelectorAll('.home-hero .hero-index button')];
const cards = [...document.querySelectorAll('.service-card[data-index]')];

function setActive(index, user=false){
  active = index;
  controls.forEach((b,i)=>b.classList.toggle('active',i===index));
  cards.forEach((c,i)=>c.classList.toggle('active',i===index));
  if(heroBg){
    heroBg.style.opacity = '0';
    setTimeout(()=>{
      heroBg.style.backgroundImage = `url('${data[index].img}')`;
      heroBg.style.opacity = '1';
      heroBg.style.transform = 'scale(1.055)';
      setTimeout(()=> heroBg.style.transform = 'scale(1.035)', 1400);
    },260);
  }
  if(user) restart();
}
function restart(){
  clearInterval(timer);
  timer=setInterval(()=>setActive((active+1)%4),5200);
}
controls.forEach((b,i)=>b.addEventListener('click',()=>setActive(i,true)));
cards.forEach((c,i)=>{
  c.addEventListener('mouseenter',()=>setActive(i,true));
  c.addEventListener('focusin',()=>setActive(i,true));
});
if(heroBg) restart();

const menuBtn=document.querySelector('.menu-btn');
const mobileNav=document.querySelector('.mobile-nav');
if(menuBtn && mobileNav){
  menuBtn.addEventListener('click',()=>mobileNav.classList.toggle('open'));
}

// subtle parallax desktop
const hero=document.querySelector('.hero');
if(hero && window.matchMedia('(min-width: 901px)').matches && !window.matchMedia('(prefers-reduced-motion: reduce)').matches){
  let tx=0,ty=0,cx=0,cy=0,raf;
  hero.addEventListener('mousemove',e=>{
    const r=hero.getBoundingClientRect();
    tx=(e.clientX-r.left)/r.width-.5;
    ty=(e.clientY-r.top)/r.height-.5;
    if(!raf) raf=requestAnimationFrame(tick);
  });
  hero.addEventListener('mouseleave',()=>{tx=ty=0;if(!raf)raf=requestAnimationFrame(tick)});
  function tick(){
    cx+=(tx-cx)*.08;cy+=(ty-cy)*.08;
    const bg=hero.querySelector('.hero-bg');
    if(bg) bg.style.translate=`${cx*-10}px ${cy*-7}px`;
    raf=null;
    if(Math.abs(tx-cx)>.001 || Math.abs(ty-cy)>.001) raf=requestAnimationFrame(tick);
  }
}
