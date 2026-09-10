
const METRIKA_ID=111692841;
function reachMetrikaGoal(goal){
  if(typeof window.ym==='function') window.ym(METRIKA_ID,'reachGoal',goal);
}

const data = [
  {key:'house-dark', img:'assets/house-dark-hero.webp', fallback:'assets/house-dark-hero.webp', desktopImg:'assets/house-dark-hero-wide.webp', desktopFallback:'assets/house-dark-hero-wide.png'},
  {key:'video', img:'assets/video-hero-extended.webp', fallback:'assets/video-hero-extended.png', title:'VIDEO', ru:'Видеонаблюдение'},
  {key:'access', img:'assets/access-hero-extended.webp', fallback:'assets/access-hero-extended.png', title:'ACCESS', ru:'СКУД'},
  {key:'intercom', img:'assets/intercom-hero-extended.webp', fallback:'assets/intercom-hero-extended.png', title:'INTERCOM', ru:'Домофония'},
  {key:'security', img:'assets/security-hero-extended.webp', fallback:'assets/security-hero-extended.png', title:'SECURITY', ru:'Охранные системы'}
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
let heroRequest = 0;
const desktopHero = window.matchMedia('(min-width: 901px)');

function heroSource(item){
  if(desktopHero.matches && item.desktopImg){
    return {modern:item.desktopImg,fallback:item.desktopFallback || item.desktopImg};
  }
  return {modern:item.img,fallback:item.fallback || item.img};
}

function swapHero(index,url,request){
  if(!heroBg || request!==heroRequest) return;
  clearTimeout(imageSwapTimer);
  heroBg.style.opacity='0';
  imageSwapTimer=setTimeout(()=>{
    if(request!==heroRequest) return;
    heroBg.style.backgroundImage=`url('${url}')`;
    heroBg.style.opacity='1';
    heroBg.style.transform='scale(1.055)';
    if(heroCaptionTitle) heroCaptionTitle.textContent=data[index].title || '';
    if(heroCaptionRu) heroCaptionRu.textContent=data[index].ru || '';
    const showCaption=Boolean(data[index].title);
    homeHero?.classList.toggle('has-caption',showCaption);
    heroCaption?.setAttribute('aria-hidden',String(!showCaption));
    setTimeout(()=>{
      if(request===heroRequest) heroBg.style.transform='scale(1.035)';
    },1400);
  },180);
}

function setActive(index, user=false){
  active = index;
  cards.forEach((c,i)=>c.classList.toggle('active',i+1===index));
  if(heroBg){
    homeHero?.classList.remove('has-caption');
    heroCaption?.setAttribute('aria-hidden','true');
    const request=++heroRequest;
    const source=heroSource(data[index]);
    const probe=new Image();
    probe.onload=()=>swapHero(index,source.modern,request);
    probe.onerror=()=>swapHero(index,source.fallback,request);
    probe.src=source.modern;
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
  if(heroBg) setActive(active);
});
if(heroBg){
  restart();
  const preloadHeroes=()=>{
    if(navigator.connection?.saveData) return;
    let index=1;
    const next=()=>{
      if(index>=data.length) return;
      const source=heroSource(data[index++]);
      const image=new Image();
      image.onload=image.onerror=()=>setTimeout(next,260);
      image.src=source.modern;
    };
    if('requestIdleCallback' in window) requestIdleCallback(next,{timeout:1800});
    else setTimeout(next,700);
  };
  window.addEventListener('load',preloadHeroes,{once:true});
}

// Subtle 30-second matrix loop on the white page background.
(()=>{
  const shell=document.querySelector('.shell');
  if(!shell || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const canvas=document.createElement('canvas');
  canvas.className='matrix-rain';
  canvas.setAttribute('aria-hidden','true');
  shell.prepend(canvas);

  const ctx=canvas.getContext('2d');
  if(!ctx) return;

  const alphabet='AV0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const cycle=30000;
  const started=performance.now();
  let width=0;
  let height=0;
  let streams=[];

  function symbol(){
    return alphabet[Math.floor(Math.random()*alphabet.length)];
  }

  function resizeMatrix(){
    const ratio=Math.min(window.devicePixelRatio || 1,2);
    width=window.innerWidth;
    height=window.innerHeight;
    canvas.width=Math.round(width*ratio);
    canvas.height=Math.round(height*ratio);
    ctx.setTransform(ratio,0,0,ratio,0,0);

    const compact=width<=900;
    const spacing=compact ? 15 : 21;
    streams=Array.from({length:Math.ceil(width/spacing)},(_,column)=>{
      const size=compact ? 8+Math.random()*3 : 12+Math.random()*4;
      const length=compact ? 20+Math.floor(Math.random()*10) : 14+Math.floor(Math.random()*9);
      return {
        x:column*spacing+Math.random()*10,
        size,
        length,
        offset:Math.random(),
        laps:Math.random()>.78 ? 2 : 1,
        chars:Array.from({length},symbol)
      };
    });
  }

  function drawMatrix(now){
    ctx.clearRect(0,0,width,height);
    const progress=((now-started)%cycle)/cycle;

    streams.forEach(stream=>{
      const step=stream.size*1.22;
      const travel=height+stream.length*step+100;
      const head=((progress*travel*stream.laps+stream.offset*travel)%travel)-stream.length*step;
      ctx.font=`${stream.size}px ui-monospace, SFMono-Regular, Consolas, monospace`;
      ctx.textAlign='center';

      stream.chars.forEach((char,index)=>{
        const fade=1-index/stream.length;
        const alpha=Math.min(.13+Math.pow(fade,1.7)*.56,.72);
        ctx.fillStyle=`rgba(82,89,92,${alpha})`;
        ctx.fillText(char,stream.x,head-index*step);
      });
    });

    requestAnimationFrame(drawMatrix);
  }

  resizeMatrix();
  window.addEventListener('resize',resizeMatrix,{passive:true});
  requestAnimationFrame(drawMatrix);
})();

// Compact contacts modal used by desktop and mobile navigation.
(()=>{
  const contactTriggers=[...document.querySelectorAll('a[href$="contacts.html"]')];
  if(!contactTriggers.length) return;

  const modal=document.createElement('div');
  modal.className='contact-modal';
  modal.hidden=true;
  modal.innerHTML=`
    <div class="contact-modal-backdrop" data-contact-close></div>
    <section class="contact-dialog" role="dialog" aria-modal="true" aria-labelledby="contact-dialog-title" tabindex="-1">
      <button class="contact-modal-close" type="button" aria-label="Закрыть" data-contact-close>×</button>
      <div class="contact-modal-kicker">AV</div>
      <h2 id="contact-dialog-title">Контакты</h2>
      <div class="contact-modal-grid">
        <article class="contact-modal-card">
          <h3>Телефон</h3>
          <button class="contact-reveal" type="button" data-contact="phone">Нажмите, чтобы показать</button>
        </article>
        <article class="contact-modal-card">
          <h3>Почта</h3>
          <button class="contact-reveal" type="button" data-contact="email">Нажмите, чтобы показать</button>
        </article>
      </div>
    </section>`;
  document.body.append(modal);

  const dialog=modal.querySelector('.contact-dialog');
  let returnFocus=null;
  let hideTimer=null;

  function openContacts(event){
    event?.preventDefault();
    reachMetrikaGoal('contacts_open');
    clearTimeout(hideTimer);
    returnFocus=event?.currentTarget || document.activeElement;
    modal.hidden=false;
    document.body.classList.add('contact-modal-open');
    document.querySelector('.mobile-nav')?.classList.remove('open');
    requestAnimationFrame(()=>{
      modal.classList.add('is-open');
      dialog.focus();
    });
  }

  function closeContacts(){
    if(modal.hidden) return;
    modal.classList.remove('is-open');
    document.body.classList.remove('contact-modal-open');
    hideTimer=setTimeout(()=>{
      modal.querySelectorAll('.contact-value[data-contact]').forEach(link=>{
        const button=document.createElement('button');
        button.className='contact-reveal';
        button.type='button';
        button.dataset.contact=link.dataset.contact;
        button.textContent='Нажмите, чтобы показать';
        link.replaceWith(button);
      });
      modal.hidden=true;
      returnFocus?.focus?.();
    },360);
  }

  contactTriggers.forEach(trigger=>trigger.addEventListener('click',openContacts));
  modal.querySelectorAll('[data-contact-close]').forEach(control=>control.addEventListener('click',closeContacts));
  document.addEventListener('keydown',event=>{
    if(event.key==='Escape' && !modal.hidden) closeContacts();
  });
})();

// Reveal contact details only after a deliberate user action.
(()=>{
  const encoded={
    phone:[43,55,32,57,49,49,32,52,56,50,32,55,51,32,51,56],
    email:[51,48,110,111,118,101,109,98,101,114,64,109,97,105,108,46,114,117]
  };

  document.addEventListener('click',event=>{
    const button=event.target.closest?.('.contact-reveal[data-contact]');
    if(!button) return;

    const type=button.dataset.contact;
    const codes=encoded[type];
    if(!codes) return;
    reachMetrikaGoal(type==='phone' ? 'contact_phone_reveal' : 'contact_email_reveal');

    const value=String.fromCharCode(...codes);
    const link=document.createElement('a');
    link.className='contact-value';
    link.dataset.contact=type;
    link.textContent=value;
    link.href=type==='phone' ? `tel:${value.replace(/\s/g,'')}` : `mailto:${value}`;
    button.replaceWith(link);
    link.focus();
  });

  document.addEventListener('click',event=>{
    const link=event.target.closest?.('.contact-value[data-contact]');
    if(!link) return;
    reachMetrikaGoal(link.dataset.contact==='phone' ? 'contact_phone_click' : 'contact_email_click');
  });
})();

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
