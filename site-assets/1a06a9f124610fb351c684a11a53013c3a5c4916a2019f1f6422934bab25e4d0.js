
document.documentElement.classList.add('js');
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- header scroll ---------- */
const header=$('#header');
addEventListener('scroll',()=>header.classList.toggle('scrolled',scrollY>20),{passive:true});

/* ---------- mobile menu ---------- */
const mb=$('#menuBtn'),mn=$('#mobileNav'),mi=$('#menuIco');
const icoOpen='<path d="M4 6h16M4 12h16M4 18h16"/>',icoClose='<path d="M6 6l12 12M18 6L6 18"/>';
function setMenu(open){
  mn.style.transitionProperty='opacity, transform';
  mn.classList.toggle('open',open);document.body.classList.toggle('menu-open',open);
  mb.setAttribute('aria-expanded',String(open));mb.setAttribute('aria-label',open?'بستن منو':'باز کردن منو');
  mi.innerHTML=open?icoClose:icoOpen;mn.setAttribute('aria-hidden',String(!open));
  if(open){
    // Apply visibility before moving focus; do not focus a closed menu later.
    getComputedStyle(mn).visibility;
    let attempts=0;
    const focusFirst=()=>{
      if(!mn.classList.contains('open') || document.activeElement!==mb)return;
      const first=mn.querySelector('a');if(first)first.focus();
      if(document.activeElement===mb && ++attempts<20)requestAnimationFrame(focusFirst);
    };
    requestAnimationFrame(focusFirst);
  }
}
mb.addEventListener('click',()=>setMenu(!mn.classList.contains('open')));
document.addEventListener('click',e=>{const p=e.composedPath();if(mn.classList.contains('open')&&!p.includes(mn)&&!p.includes(mb))setMenu(false);});
document.addEventListener('keydown',e=>{
  if(!mn.classList.contains('open'))return;
  if(e.key==='Escape'){setMenu(false);mb.focus();return;}
  if(e.key==='Tab'){
    const links=[...mn.querySelectorAll('a[href]')];
    const all=[mb,...links],first=all[0],last=all[all.length-1],current=document.activeElement;
    if(e.shiftKey&&(current===first||!all.includes(current))){e.preventDefault();last.focus();}
    else if(!e.shiftKey&&(current===last||!all.includes(current))){e.preventDefault();first.focus();}
  }
});
matchMedia('(max-width:820px)').addEventListener('change',e=>{if(!e.matches)setMenu(false);});

/* ---------- FAQ accordion ---------- */
$$('.faq-q').forEach((q,index)=>{
  const item=q.closest('.faq-item'),a=item&&item.querySelector('.faq-a');
  if(!a)return;
  if(!a.id)a.id='faq-answer-'+(index+1);
  q.setAttribute('aria-controls',a.id);
  const icon=q.querySelector('svg');if(icon)icon.setAttribute('aria-hidden','true');
  const initiallyOpen=item.classList.contains('open');
  q.setAttribute('aria-expanded',String(initiallyOpen));
  a.toggleAttribute('inert',!initiallyOpen);a.setAttribute('aria-hidden',String(!initiallyOpen));
  if(initiallyOpen)a.style.maxHeight=a.scrollHeight+'px';
  q.addEventListener('click',()=>{
    const open=item.classList.contains('open');
    if(open&&a.contains(document.activeElement))q.focus();
    item.classList.toggle('open',!open);q.setAttribute('aria-expanded',String(!open));
    a.toggleAttribute('inert',open);a.setAttribute('aria-hidden',String(open));
    a.style.maxHeight=open?'0':a.scrollHeight+'px';
  });
});

/* Server routes; support old bookmarked hash links on the home page. */
if(location.pathname==='/' && /^#\/(home|services|works|about|referral|faq|contact)$/.test(location.hash)){
 const r=location.hash.slice(2); location.replace(r==='home'?'/':'/'+r);
}
document.querySelectorAll('.reveal').forEach(el=>el.classList.add('visible'));
/* ---------- back to top ---------- */
$('#toTop').addEventListener('click',()=>scrollTo({top:0,behavior:reduced?'auto':'smooth'}));
addEventListener('resize',()=>{$$('.faq-item.open .faq-a').forEach(a=>a.style.maxHeight=a.scrollHeight+'px');},{passive:true});

/* ---------- starfield ---------- */
(()=>{
  const c=$('#stars'),x=c.getContext('2d');let w,h,stars=[],raf;
  function size(){w=c.width=innerWidth;h=c.height=innerHeight;stars=Array.from({length:Math.min(150,w/9)},()=>({x:Math.random()*w,y:Math.random()*h,r:Math.random()*1.2+.2,a:Math.random(),s:Math.random()*.02+.004}));}
  function draw(){x.clearRect(0,0,w,h);for(const st of stars){st.a+=st.s;const o=(Math.sin(st.a)+1)/2*.7+.1;x.beginPath();x.arc(st.x,st.y,st.r,0,7);x.fillStyle='rgba(150,190,255,'+o+')';x.fill();}raf=requestAnimationFrame(draw);}
  function start(){if(!reduced&&!raf)draw();}function stop(){cancelAnimationFrame(raf);raf=null;}
  size();addEventListener('resize',size);if(reduced){draw();stop();}else start();
  document.addEventListener('visibilitychange',()=>document.hidden?stop():start());
})();
