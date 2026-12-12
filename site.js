// Paste your two links between the quotes
const SCRIPT_URL='https://script.google.com/macros/s/AKfycbxKcx6VxbRvTVB1XVelJRPtktVUZoiiOsEG-1ZXoZXD0pALdLvQngSN0IvjBZGM8tXm/exec';
// Google Tag Manager container ID, for example 'GTM-ABC1234'. Leave empty until you have one.
const GTM_ID='GTM-WJ3CLPT4';
const BOOKING_URL='book.html';
document.documentElement.classList.add('js');
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('on')}),{threshold:.15});
document.querySelectorAll('.rv').forEach(x=>io.observe(x));
const f=document.getElementById('f');
if(f){
const done=(h,p,link,label)=>{f.hidden=true;document.getElementById('done').hidden=false;dh.textContent=h;dp.textContent=p;if(link)book.href=link;book.textContent=label};
next.onclick=()=>{if([...s1.querySelectorAll('input')].every(i=>i.reportValidity())){s1.hidden=true;s2.hidden=false}};
f.addEventListener('change',e=>{const x=e.target;if(!x.classList.contains('ch'))return;if(x.checked)f.querySelectorAll('.ch').forEach(y=>{if(y!==x&&(x.value==='Not yet'||y.value==='Not yet'))y.checked=false});f.querySelectorAll('.ch').forEach(y=>y.setCustomValidity(''))});
f.onsubmit=async e=>{e.preventDefault();
if(!s1.hidden){next.click();return}
const ch=[...f.querySelectorAll('.ch:checked')].map(x=>x.value),c0=f.querySelector('.ch');if(c0){if(!ch.length){c0.setCustomValidity('Pick at least one');c0.reportValidity();return}f.elements.channel.value=ch.join(', ')}
if(!SCRIPT_URL){done('Preview only','Nothing was sent. Once connected, visitors see their booking button here.',BOOKING_URL,'Book your call');return}
send.disabled=true;send.textContent='Sending...';
try{const r=await fetch(SCRIPT_URL,{method:'POST',body:new URLSearchParams(new FormData(f))});if(!(await r.json()).ok)throw 0;
if(window.D3dl)D3dl.lead();done('Got it','Pick a time for your free call. You can choose phone or video.',BOOKING_URL,'Book your call')}
catch(_){done('That did not send','Please email d3signalanddata@gmail.com instead.','mailto:d3signalanddata@gmail.com','Email me')}};
}
const c=document.querySelector('[aria-current]');if(c)c.parentNode.scrollLeft=c.offsetLeft-(innerWidth-c.offsetWidth)/2;
document.querySelectorAll('.rv').forEach(x=>x.style.setProperty('--d',Math.min([...x.parentNode.children].indexOf(x),4)*.09+'s'));

const qz=document.getElementById('quiz');
if(qz){
const chk=document.getElementById('check');chk.hidden=true;
const Q=[['What do you want more of?','Goal',['Leads','Sales','Bookings','App installs'],1],
['Where do you advertise?','Advertising',['Meta','Google','TikTok','Other','Not yet'],1],
['Do you have GA4 and Tag Manager set up?','GA4 and GTM',['Both','Just one','Not sure','Neither']],
['Do you have a cookie banner?','Cookie banner',['Yes, and it works','Yes, not sure it works','No']],
['Do your ad numbers match your real sales or leads?','Numbers match',['Roughly','No, big gaps','Not sure']],
['Do you want customer data in one place, or sent to email and CRM tools?','Customer data',['Yes','Maybe later','No']]];
const NAME={'tag-manager':'Google Tag Manager','analytics':'GA4 analytics','pixels':'Meta and TikTok pixels','server-side':'Server-side tracking','consent':'Cookie consent','app-tracking':'App tracking','customer-data':'Customer data and CDPs','lead-automation':'Lead capture and auto-replies'};
const A=[];let i=0;
const next=()=>{i++;draw()};
const draw=()=>{qz.innerHTML='';
if(i>=Q.length)return result();
const [t,,o,multi]=Q[i];
qz.insertAdjacentHTML('beforeend','<p class="qn">Question '+(i+1)+' of '+Q.length+'</p><h2>'+t+'</h2>'+(multi?'<p class="hint">Pick all that apply</p>':''));
if(multi){const sel=new Set(A[i]||[]);const go=document.createElement('button');go.type='button';go.className='btn cont';go.textContent='Continue';
const sync=()=>{go.disabled=!sel.size;go.style.opacity=sel.size?1:.4};
o.forEach(x=>{const b=document.createElement('button');b.type='button';b.className='opt';b.textContent=x;b.setAttribute('aria-pressed',sel.has(x));if(sel.has(x))b.classList.add('sel');
b.onclick=()=>{if(sel.has(x))sel.delete(x);else{if(x==='Not yet')sel.clear();else sel.delete('Not yet');sel.add(x)}
qz.querySelectorAll('.opt').forEach(n=>{const on=sel.has(n.textContent);n.classList.toggle('sel',on);n.setAttribute('aria-pressed',on)});sync()};qz.append(b)});
go.onclick=()=>{A[i]=[...sel];next()};qz.append(go);sync()}
else o.forEach(x=>{const b=document.createElement('button');b.type='button';b.className='opt';b.textContent=x;b.onclick=()=>{A[i]=x;next()};qz.append(b)});
if(i>0){const b=document.createElement('button');b.type='button';b.className='back';b.textContent='Back';b.onclick=()=>{i--;draw()};qz.append(b)}
qz.classList.remove('in');void qz.offsetWidth;qz.classList.add('in')};
const result=()=>{const [goal,ch,ga,cb,mm,cd]=A;const R=[];
const add=(k,why,tier)=>R.push({k,why,tier});
const appOnly=goal.length===1&&goal[0]==='App installs';
const social=!appOnly&&ch.some(x=>x==='Meta'||x==='TikTok');
const basics=ga!=='Both'&&!appOnly;
if(goal.includes('App installs'))add('app-tracking','App campaigns need Firebase and install tracking, not just a website tag.',0);
if(basics){add('tag-manager','Your setup may be incomplete or hard to follow. A clean container is the base for everything else.',0);add('analytics','So you can see what visitors do and which actions count as leads or sales.',0)}
else if(mm==='No, big gaps'&&!appOnly)add('analytics','Your events may not match your real goals. Worth reviewing.',0);
if(cb!=='Yes, and it works')add('consent','Tags should wait for each visitor’s choice before they fire.',0);
if(social)add('pixels','So your ads learn from real leads and sales, not just clicks.',(basics||mm==='No, big gaps')?0:1);
if(mm==='No, big gaps'&&social)add('server-side','Can recover some lost data once the basics are right. Worth discussing, not a first step.',2);
if(goal.includes('Leads')||goal.includes('Bookings'))add('lead-automation','So every enquiry gets a fast reply and a booking link, and none get lost.',1);
if(cd==='Yes')add('customer-data','You want your data joined up and usable in other tools.',1);
if(cd==='Maybe later')add('customer-data','Not urgent, but worth planning so today’s tracking fits it.',2);
if(!R.length)add('tag-manager','Your basics look covered. A review can still find gaps and untidy tags.',1);
R.sort((a,b)=>a.tier-b.tier);
const L=['Start here','Also useful','Worth discussing'];
qz.innerHTML='<h2>Here’s what I think you need</h2><p>This is based only on your answers. Book your free call and we’ll walk through it together, with a look at your actual setup.</p>'+R.map(r=>'<a class="card" href="'+r.k+'.html"><b class="tier">'+L[r.tier]+'</b><h3>'+NAME[r.k]+'</h3><p>'+r.why+'</p></a>').join('')+'<a class="btn" href="#check" id="go">Book your free call</a>';
const f=document.getElementById('f');
f.elements.service.value=R.map(r=>NAME[r.k]).join(', ');
f.querySelectorAll('.ch').forEach(x=>x.checked=ch.includes(x.value));
f.elements.problem.value='Quiz answers: '+Q.map((x,n)=>x[1]+': '+[].concat(A[n]).join(', ')).join('. ')+'.';
chk.querySelector('h2').textContent='Book your free call';
const sb=document.getElementById('send');if(sb)sb.textContent='Book my free call';
chk.hidden=false;
document.getElementById('go').onclick=e=>{e.preventDefault();chk.scrollIntoView({behavior:'smooth'})};
qz.scrollIntoView({behavior:'smooth'})};
draw()}

(function(){
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
const h=document.querySelector('h1');
if(h&&!reduce){let n=0;const wrap=node=>{[...node.childNodes].forEach(c=>{if(c.nodeType===3){const f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(t=>{if(!t)return;if(!t.trim()){f.append(t);return}const s=document.createElement('span');s.className='wd';s.style.setProperty('--i',n++);s.textContent=t;f.append(s)});c.replaceWith(f)}else if(c.nodeType===1)wrap(c)})};wrap(h)}
document.querySelectorAll('.pills span').forEach((s,k)=>s.style.setProperty('--k',k));
if(reduce)return;
const NS='http://www.w3.org/2000/svg';
const svg=document.createElementNS(NS,'svg');svg.setAttribute('class','rail');svg.setAttribute('aria-hidden','true');
const tr=document.createElementNS(NS,'path'),ln=document.createElementNS(NS,'path'),dt=document.createElementNS(NS,'circle');
tr.setAttribute('class','tr');ln.setAttribute('class','ln');dt.setAttribute('class','dt');dt.setAttribute('r','4.5');
svg.append(tr,ln,dt);document.body.prepend(svg);
let len=1,cur=0,tgt=0,raf=0;
const draw=()=>{ln.style.strokeDashoffset=len*(1-cur);const p=ln.getPointAtLength(len*cur);dt.setAttribute('cx',p.x);dt.setAttribute('cy',p.y)};
const build=()=>{const H=innerHeight;svg.setAttribute('viewBox','0 0 24 '+H);let d='';for(let y=0;y<=H;y+=4)d+=(y?'L':'M')+(12+5*Math.sin(y/55)).toFixed(1)+' '+y+' ';tr.setAttribute('d',d);ln.setAttribute('d',d);len=ln.getTotalLength();ln.style.strokeDasharray=len;draw()};
const tick=()=>{raf=0;const d=tgt-cur;if(Math.abs(d)<.0004)cur=tgt;else{cur+=d*.09;raf=requestAnimationFrame(tick)}draw()};
const upd=()=>{const m=document.documentElement.scrollHeight-innerHeight;tgt=m>0?Math.min(1,scrollY/m):0;if(!raf)raf=requestAnimationFrame(tick)};
addEventListener('scroll',upd,{passive:true});addEventListener('resize',()=>{build();upd()});
build();upd();
})();

/*d3c*/
(function(){
const KEY='d3consent',MAX=15552000000;
const read=()=>{try{const c=JSON.parse(localStorage.getItem(KEY)||'null');return c&&c.v===1&&Date.now()-c.t<MAX?c:null}catch(e){return null}};
const save=(a,m)=>{const c={v:1,t:Date.now(),a:!!a,m:!!m};try{localStorage.setItem(KEY,JSON.stringify(c))}catch(e){}
 const g=x=>x?'granted':'denied';
 if(window.gtag)gtag('consent','update',{analytics_storage:g(a),ad_storage:g(m),ad_user_data:g(m),ad_personalization:g(m)});
 (window.dataLayer=window.dataLayer||[]).push({event:'consent_update',analytics_consent:!!a,marketing_consent:!!m});return c};
window.D3Consent={get:read};
let box=null;
const close=()=>{if(box){box.classList.remove('on');const b=box;setTimeout(()=>b.remove(),400);box=null}};
const open=()=>{if(box)return;const cur=read()||{a:false,m:false};
 box=document.createElement('div');box.className='cb';box.setAttribute('role','dialog');box.setAttribute('aria-label','Cookie choices');
 box.innerHTML='<div class="cb-main"><b>Your choice on cookies</b><p>I only measure visits or run ad tools if you say yes. Saying no works just as well. <a href="privacy.html">Privacy</a></p>'+
 '<div class="cb-row"><button type="button" class="cb-b yes" data-x="all">Accept all</button><button type="button" class="cb-b no" data-x="none">Reject all</button></div><button type="button" class="cb-l" data-x="choose">Choose</button></div>'+
 '<div class="cb-pick" hidden><label class="tick"><input type="checkbox" checked disabled>Essential: always on, remembers this choice</label>'+
 '<label class="tick"><input type="checkbox" id="cb-a"'+(cur.a?' checked':'')+'>Analytics: counts visits, such as GA4</label>'+
 '<label class="tick"><input type="checkbox" id="cb-m"'+(cur.m?' checked':'')+'>Marketing: ad tools, such as Meta and TikTok pixels</label>'+
 '<div class="cb-row"><button type="button" class="cb-b yes" data-x="save">Save my choice</button></div></div>';
 document.body.append(box);
 box.addEventListener('click',e=>{const x=e.target.dataset&&e.target.dataset.x;if(!x)return;
  if(x==='all'){save(1,1);close()}else if(x==='none'){save(0,0);close()}
  else if(x==='choose'){box.querySelector('.cb-main').hidden=true;box.querySelector('.cb-pick').hidden=false}
  else if(x==='save'){save(box.querySelector('#cb-a').checked,box.querySelector('#cb-m').checked);close()}});
 requestAnimationFrame(()=>requestAnimationFrame(()=>box&&box.classList.add('on')));
 const f=box.querySelector('.cb-b');if(f&&read())f.focus()};
const s=document.getElementById('cookie-settings');if(s)s.onclick=open;
if(!read())open();
})();

/*d3dl*/
(function(){
const dl=window.dataLayer=window.dataLayer||[];
const uid=()=>{try{return crypto.randomUUID()}catch(e){return Date.now().toString(36)+Math.random().toString(36).slice(2,10)}};
const SV={'tag-manager':'Google Tag Manager','analytics':'GA4 analytics','pixels':'Meta and TikTok pixels','server-side':'Server-side tracking','consent':'Cookie consent','app-tracking':'App tracking','customer-data':'Customer data and CDPs','lead-automation':'Lead capture and auto-replies'};
const slug=(location.pathname.split('/').pop()||'index').replace(/\.html$/,'')||'index';
const type=slug==='index'?'home':SV[slug]?'service':slug==='quiz'?'quiz':slug==='privacy'?'privacy':'other';
const push=o=>dl.push(o);
push({event:'page_context',page_type:type,page_slug:slug,service_name:SV[slug]||undefined});
// clicks on buttons and calls to action (never the cookie banner)
document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a.btn,button.btn');if(!a||a.closest('.cb'))return;
 const sec=a.closest('section,header,footer');const where=(sec&&(sec.id||sec.tagName.toLowerCase()))||'page';
 if(a.id==='book'){push({event:'book_call_click',event_id:uid(),destination:a.getAttribute('href')||''});return}
 if(a.id==='send'||a.id==='next'||a.classList.contains('cont'))return;
 push({event:'cta_click',cta_text:(a.textContent||'').trim().slice(0,60),cta_location:where,destination:a.getAttribute('href')||''})},true);
// form
const f=document.getElementById('f');
if(f){let started=false;
 f.addEventListener('focusin',()=>{if(started)return;started=true;push({event:'form_start',form_source:document.getElementById('quiz')?'quiz':'form'})});
 const s2=document.getElementById('s2');
 if(s2)new MutationObserver(()=>{if(!s2.hidden)push({event:'form_step_complete',step:1})}).observe(s2,{attributes:true,attributeFilter:['hidden']});
 window.D3dl={lead:()=>{const v=n=>(f.elements[n]&&f.elements[n].value)||'';
  push({event:'generate_lead',event_id:uid(),lead_source:document.getElementById('quiz')?'quiz':'form',service_interest:v('service'),ad_channel:v('channel'),goal:v('goal'),monthly_spend:v('spend'),marketing_opt_in:!!(f.elements.marketing&&f.elements.marketing.checked)})}};
}
// quiz
const qz=document.getElementById('quiz');
if(qz){let st=false,fin=false;
 qz.addEventListener('click',e=>{if(!st&&e.target.closest('.opt')){st=true;push({event:'quiz_start'})}});
 new MutationObserver(()=>{if(fin)return;const h=qz.querySelector('h2');if(h&&/what I think you need/i.test(h.textContent)){fin=true;
  const rec=[...qz.querySelectorAll('a.card h3')].map(x=>x.textContent.trim());push({event:'quiz_complete',recommended_services:rec.join(', '),recommended_count:rec.length})}}).observe(qz,{childList:true});
}
})();

// Google Tag Manager loader: only runs when GTM_ID is filled in at the top of this file
(function(){if(typeof GTM_ID==='undefined'||!/^GTM-[A-Z0-9]+$/.test(GTM_ID))return;
window.dataLayer=window.dataLayer||[];dataLayer.push({'gtm.start':Date.now(),event:'gtm.js'});
const s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtm.js?id='+GTM_ID;document.head.appendChild(s)})();
