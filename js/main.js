
const data = [
  {key:'house-dark', img:'assets/house-dark-hero.webp', desktopImg:'assets/house-dark-hero-wide.png'},
  {key:'video', img:'assets/video-hero-extended.png', title:'VIDEO', ru:'Видеонаблюдение'},
  {key:'access', img:'assets/access-hero-extended.png', title:'ACCESS', ru:'СКУД'},
  {key:'intercom', img:'assets/intercom-hero-extended.png', title:'INTERCOM', ru:'Домофония'},
  {key:'security', img:'assets/security-hero-extended.png', title:'SECURITY', ru:'Охранные системы'}
];

let active = 0;
let timer = null;
const heroBg = document.querySelector('.home-hero .hero-bg');
const homeHero = document.querySelector('.home-hero');
const heroCaption = document.querySelector('.hero-caption');
const heroCaptionTitle = document.querySelector('[data-hero-title]');
const heroCaptionRu = document.querySelector('[data-hero-ru]');
const cards = [...document.querySelectorAll('.service-card[data-index]')];
let imageSwapTimer = null;
const desktopHero = window.matchMedia('(min-width: 901px)');

function heroImage(item){
  return desktopHero.matches && item.desktopImg ? item.desktopImg : item.img;
}

function setActive(index, user=false){
  active = index;
  cards.forEach((c,i)=>c.classList.toggle('active',i+1===index));
  if(heroBg){
    homeHero?.classList.remove('has-caption');
    heroCaption?.setAttribute('aria-hidden','true');
    heroBg.style.opacity = '0';
    clearTimeout(imageSwapTimer);
    imageSwapTimer=setTimeout(()=>{
      heroBg.style.backgroundImage = `url('${heroImage(data[index])}')`;
      heroBg.style.opacity = '1';
      heroBg.style.transform = 'scale(1.055)';
      if(heroCaptionTitle) heroCaptionTitle.textContent = data[index].title || '';
      if(heroCaptionRu) heroCaptionRu.textContent = data[index].ru || '';
      const showCaption = Boolean(data[index].title);
      homeHero?.classList.toggle('has-caption',showCaption);
      heroCaption?.setAttribute('aria-hidden',String(!showCaption));
      setTimeout(()=> heroBg.style.transform = 'scale(1.035)', 1400);
    },260);
  }
  if(user) restart();
}
function restart(){
  clearInterval(timer);
  timer=setInterval(()=>setActive((active+1)%data.length),5200);
}
cards.forEach((c,i)=>{
  c.addEventListener('mouseenter',()=>setActive(i+1,true));
  c.addEventListener('focusin',()=>setActive(i+1,true));
});
desktopHero.addEventListener('change',()=>{
  if(heroBg) heroBg.style.backgroundImage = `url('${heroImage(data[active])}')`;
});
if(heroBg){
  setActive(0);
  restart();
}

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
