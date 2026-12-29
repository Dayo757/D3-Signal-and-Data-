/* effects.js: interactive UI layer, loaded after site.js.
   Separate from site.js on purpose: it never touches tracking, consent, forms or the booking embed.
   Mouse-only effects (magnetic buttons, spotlight, tilt, cursor ring) run only on a real mouse/trackpad,
   and nothing that moves runs when the visitor has asked for reduced motion. */
/* ---------- LinkedIn: paste your full profile link between the quotes. Empty = no LinkedIn link shows anywhere. ---------- */
const LINKEDIN='';
if(/^https:\/\/([a-z]+\.)?linkedin\.com\//.test(LINKEDIN)){
  const li=t=>{const a=document.createElement('a');a.href=LINKEDIN;a.target='_blank';a.rel='me noopener';a.textContent=t;return a};
  const pv=document.querySelector('footer a[href="privacy"]');if(pv)pv.after(' · ',li('LinkedIn'));
  document.querySelectorAll('[data-linkedin]').forEach(p=>{p.replaceChildren(li('Connect with me on LinkedIn'));p.hidden=false});
}

(function(){
const doc=document.documentElement;
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
const fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
const fx=fine&&!reduce;
if(fx)doc.classList.add('fx-fine');
const page=(location.pathname.split('/').pop()||'index').replace(/\.html$/,'');

/* ---------- Services dropdown, built from the links already in .menu ---------- */
const menu=document.querySelector('.menu');
if(menu){
  const links=[...menu.querySelectorAll('a')];
  const home=links.find(a=>a.getAttribute('href')==='/');
  const svc=links.filter(a=>a!==home);
  const INFO={
    'tag-manager':['Google Tag Manager','One container for all your tags'],
    'analytics':['GA4 analytics','Set up around your goals'],
    'pixels':['Meta and TikTok pixels','So ads learn from real results'],
    'app-tracking':['App tracking','Firebase and install tracking'],
    'server-side':['Server-side tracking','Optional add-on'],
    'customer-data':['Customer data and CDPs','What you collect and where it goes'],
    'consent':['Cookie consent','Tags that respect each choice'],
    'lead-automation':['Lead capture and auto-replies','Instant replies and booking links']};
  if(home&&svc.length){
    const onSvc=svc.some(a=>a.hasAttribute('aria-current'));
    const dd=document.createElement('div');dd.className='dd';
    const btn=document.createElement('button');btn.type='button';btn.className='dd-btn'+(onSvc?' cur':'');
    btn.setAttribute('aria-expanded','false');btn.setAttribute('aria-controls','dd-services');
    btn.innerHTML='Services<svg viewBox="0 0 10 10" aria-hidden="true"><path d="M1 3l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    const ul=document.createElement('ul');ul.className='dd-panel';ul.id='dd-services';
    svc.forEach(a=>{const i=INFO[a.getAttribute('href')];const li=document.createElement('li');
      if(i){a.textContent=i[0];const s=document.createElement('small');s.textContent=i[1];a.append(s)}
      li.append(a);ul.append(li)});
    dd.append(btn,ul);
    const quiz=document.createElement('a');quiz.href='quiz';quiz.textContent='Quiz';
    if(page==='quiz')quiz.setAttribute('aria-current','page');
    const pr=document.createElement('a');pr.href='pricing';pr.textContent='Pricing';
    if(page==='pricing')pr.setAttribute('aria-current','page');
    const ab=document.createElement('a');ab.href='about';ab.textContent='About';
    if(page==='about')ab.setAttribute('aria-current','page');
    menu.replaceChildren(home,dd,pr,ab,quiz);
    if(page!=='book'){
      const chk=document.getElementById('check');
      const cta=document.createElement('a');cta.className='dd-cta';cta.textContent='Book a call';
      cta.href='book';
      menu.append(cta);
    }
    menu.classList.add('dd-on');menu.setAttribute('role','navigation');menu.setAttribute('aria-label','Main');
    menu.scrollLeft=0;

    const items=()=>[...ul.querySelectorAll('a')];
    let t=0,byHover=false;
    const open=()=>{clearTimeout(t);dd.classList.add('open');btn.setAttribute('aria-expanded','true')};
    const close=(focusBtn)=>{clearTimeout(t);byHover=false;dd.classList.remove('open');btn.setAttribute('aria-expanded','false');if(focusBtn)btn.focus()};
    const isOpen=()=>dd.classList.contains('open');
    btn.addEventListener('click',()=>{if(isOpen()&&byHover){byHover=false;return}byHover=false;isOpen()?close():open()});
    btn.addEventListener('keydown',e=>{
      if(e.key==='ArrowDown'){e.preventDefault();open();items()[0].focus()}
      else if(e.key==='ArrowUp'){e.preventDefault();open();items().at(-1).focus()}
      else if(e.key==='Escape'&&isOpen()){e.preventDefault();close(true)}});
    ul.addEventListener('keydown',e=>{const l=items();const k=l.indexOf(document.activeElement);
      if(e.key==='ArrowDown'){e.preventDefault();l[(k+1)%l.length].focus()}
      else if(e.key==='ArrowUp'){e.preventDefault();l[(k-1+l.length)%l.length].focus()}
      else if(e.key==='Home'){e.preventDefault();l[0].focus()}
      else if(e.key==='End'){e.preventDefault();l.at(-1).focus()}
      else if(e.key==='Escape'){e.preventDefault();close(true)}});
    dd.addEventListener('focusout',e=>{if(!dd.contains(e.relatedTarget))close()});
    document.addEventListener('click',e=>{if(isOpen()&&!dd.contains(e.target))close()});
    if(fine){
      dd.addEventListener('mouseenter',()=>{if(!isOpen())byHover=true;open()});
      dd.addEventListener('mouseleave',()=>{t=setTimeout(close,180)});
    }
  }
}

/* ---------- Sticky nav scrolled state + back to top ---------- */
const top=document.createElement('button');top.type='button';top.className='to-top';top.setAttribute('aria-label','Back to top');
top.innerHTML='<svg viewBox="0 0 18 18" aria-hidden="true"><path d="M9 15V3M3.5 8.5L9 3l5.5 5.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
top.addEventListener('click',()=>{scrollTo({top:0,behavior:reduce?'auto':'smooth'});
  const first=document.querySelector('header a');if(first)first.focus({preventScroll:true})});
document.body.append(top);
let sq=0;
const onScroll=()=>{sq=0;const y=scrollY;
  if(menu)menu.classList.toggle('scrolled',y>8&&menu.getBoundingClientRect().top<=0);
  top.classList.toggle('on',y>innerHeight*1.2)};
addEventListener('scroll',()=>{if(!sq)sq=requestAnimationFrame(onScroll)},{passive:true});
onScroll();

/* ---------- Touch screens: card glow without a mouse ----------
   Static red glow on cards and FAQs, a one-time light sweep as each card scrolls in,
   and a short glow where the visitor taps. Reduced motion keeps only the static glow. */
if(!fine){
  doc.classList.add('fx-touch');
  const cards=document.querySelectorAll('.card,details');
  if(!reduce&&'IntersectionObserver' in window){
    const so=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;so.unobserve(e.target);
      const el=e.target;setTimeout(()=>{el.classList.add('sweep');setTimeout(()=>el.classList.remove('sweep'),1300)},450)}),{threshold:.4});
    cards.forEach(c=>so.observe(c));
  }
  document.addEventListener('pointerdown',e=>{const el=e.target.closest&&e.target.closest('.card,details');if(!el)return;
    const r=el.getBoundingClientRect();el.style.setProperty('--mx',(e.clientX-r.left)+'px');el.style.setProperty('--my',(e.clientY-r.top)+'px');
    el.classList.add('tap');clearTimeout(el._tp);el._tp=setTimeout(()=>el.classList.remove('tap'),reduce?150:600)},{passive:true});
}

if(!fx)return; /* everything below is mouse-only and motion-based */

/* ---------- Cursor spotlight on cards ---------- */
let sp=0,spE=null;
document.addEventListener('pointermove',e=>{spE=e;if(!sp)sp=requestAnimationFrame(()=>{sp=0;
  const el=spE.target.closest&&spE.target.closest('.card,details');if(!el)return;
  const r=el.getBoundingClientRect();el.style.setProperty('--mx',(spE.clientX-r.left)+'px');el.style.setProperty('--my',(spE.clientY-r.top)+'px')})},{passive:true});

/* ---------- Tilt on linked cards (max 4 degrees) ---------- */
document.querySelectorAll('a.card').forEach(c=>{
  c.addEventListener('pointermove',e=>{if(c.classList.contains('rv')&&!c.classList.contains('on'))return;
    const r=c.getBoundingClientRect();const x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
    c.classList.add('tilt');c.style.transform='perspective(900px) rotateX('+(-y*4).toFixed(2)+'deg) rotateY('+(x*4).toFixed(2)+'deg) translateY(-4px)'});
  c.addEventListener('pointerleave',()=>{c.style.transform='';setTimeout(()=>{if(!c.style.transform)c.classList.remove('tilt')},200)});
});

/* ---------- Magnetic buttons (max 6px pull, not on form buttons) ---------- */
document.querySelectorAll('.btn').forEach(b=>{
  if(b.closest('form,.cb'))return;
  b.classList.add('mag');
  b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();
    const dx=(e.clientX-r.left-r.width/2)*.18,dy=(e.clientY-r.top-r.height/2)*.3;
    const cl=v=>Math.max(-6,Math.min(6,v)).toFixed(1)+'px';
    b.style.setProperty('--tx',cl(dx));b.style.setProperty('--ty',cl(dy))});
  b.addEventListener('pointerleave',()=>{b.style.removeProperty('--tx');b.style.removeProperty('--ty')});
});

/* ---------- Custom cursor: follower ring, real cursor stays visible ---------- */
const ring=document.createElement('div');ring.className='cur-ring';ring.setAttribute('aria-hidden','true');document.body.append(ring);
let mx=-100,my=-100,rx=-100,ry=-100,raf=0;
const step=()=>{rx+=(mx-rx)*.25;ry+=(my-ry)*.25;ring.style.transform='translate3d('+rx.toFixed(1)+'px,'+ry.toFixed(1)+'px,0)';
  raf=(Math.abs(mx-rx)+Math.abs(my-ry)>.3)?requestAnimationFrame(step):0};
document.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;mx=e.clientX;my=e.clientY;
  if(!ring.classList.contains('on')){rx=mx;ry=my;ring.classList.add('on')}
  const t=e.target;
  const txt=t.closest&&t.closest('input,textarea,select,iframe,.cb');
  ring.style.visibility=txt?'hidden':'';
  ring.classList.toggle('big',!!(t.closest&&t.closest('a,button,summary,label,[role="button"]')));
  if(!raf)raf=requestAnimationFrame(step)},{passive:true});
document.addEventListener('pointerdown',()=>ring.classList.add('down'));
document.addEventListener('pointerup',()=>ring.classList.remove('down'));
document.addEventListener('mouseout',e=>{if(!e.relatedTarget)ring.classList.remove('on')});
})();

/* ---------- Floating "Book a call": shows after the top, fades while you scroll, hides near the form and footer ---------- */
(()=>{if(/\/book(\.html)?$/.test(location.pathname))return;
  const chk=document.getElementById('check');
  const fc=document.createElement('a');fc.className='btn float-cta';fc.textContent='Book a call';
  fc.href='book';document.body.append(fc);
  const hero=document.querySelector('header.w:not(.hero)');let past=false,near=false,t=0;
  const sync=()=>fc.classList.toggle('show',past&&!near);
  if(hero)new IntersectionObserver(es=>{past=!es[0].isIntersecting;sync()}).observe(hero);else{past=true;sync()}
  const ends=[chk,document.querySelector('footer'),document.getElementById('quiz'),document.getElementById('sf')].filter(Boolean);const seen=new Set();
  const io2=new IntersectionObserver(es=>{es.forEach(e=>e.isIntersecting?seen.add(e.target):seen.delete(e.target));near=seen.size>0;sync()});ends.forEach(el=>io2.observe(el));
  addEventListener('scroll',()=>{fc.classList.add('dim');clearTimeout(t);t=setTimeout(()=>fc.classList.remove('dim'),700)},{passive:true});
})();
