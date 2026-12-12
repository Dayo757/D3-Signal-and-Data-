/* start.js: the "Free tracking check" lead form on start.html.
   Sends to the same Apps Script as the old form (SCRIPT_URL in site.js).
   Old field names are kept, new ones are added: site_platform, current_setup, problem_type, timeline, budget, heard_from, lead_source. */
// Quick-start box on other pages: one tap opens start.html with the goal and service filled in
document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('.qs a');if(!a)return;
 (window.dataLayer=window.dataLayer||[]).push({event:'cta_click',cta_text:(a.textContent||'').trim().slice(0,60),cta_location:'quick_start',destination:a.getAttribute('href')||''})});

(function(){
const form=document.getElementById('sf');if(!form)return;
const tipsEl=document.getElementById('st-tips'),fill=document.getElementById('st-fill'),snap=document.querySelector('.st-snap');
const dl=window.dataLayer=window.dataLayer||[];
const uid=()=>{try{return crypto.randomUUID()}catch(e){return Date.now().toString(36)+Math.random().toString(36).slice(2,10)}};
const qs=new URLSearchParams(location.search);
const S={goal:'',channel:[],spend:'',setup:[],site:'',ptype:[],details:'',timeline:'',budget:'',service:(qs.get('service')||'Not sure yet').slice(0,80)};

// Steps. Each question: k = answer key, multi = tick many, solo = option that clears the others.
const STEPS=[
 {name:'goal',qs:[{k:'goal',t:'What do you want more of?',o:['Leads','Sales','Bookings','App installs']}]},
 {name:'ads',qs:[{k:'channel',t:'Where do you advertise?',multi:1,solo:'Not yet',o:['Meta','Google','TikTok','Other','Not yet']},
  {k:'spend',t:'Monthly ad spend',o:['Nothing yet','Under £500','£500 to £2,000','£2,000 to £10,000','Over £10,000']}]},
 {name:'setup',qs:[{k:'setup',t:'What do you have set up now?',multi:1,solo:'Not sure',o:['Tag Manager','GA4','Meta Pixel','Conversions API','TikTok Pixel','Cookie banner','Not sure']},
  {k:'site',t:'Your website is built on',o:['Shopify','WordPress','Wix or Squarespace','Webflow','Custom build','Mobile app']}]},
 {name:'problem',qs:[{k:'ptype',t:'What is going wrong?',multi:1,o:['Numbers don’t match','Leads or sales not tracked','Ads not optimising','Data lost after cookies or iOS','Don’t know what’s set up','Something else']},
  {k:'timeline',t:'When do you want this fixed?',o:['As soon as possible','This month','Just exploring']},
  {k:'budget',t:'Budget for this work',o:['Under £300','£300 to £1,000','£1,000+','Monthly retainer','Not sure']}]},
 {name:'contact'}
];
const N=STEPS.length;
let step=0,started=false;

const push=o=>dl.push(o);
const start=()=>{if(started)return;started=true;push({event:'form_start',form_source:'start_page'})};
const has=(k,v)=>[].concat(S[k]).includes(v);
const big=()=>S.spend==='£2,000 to £10,000'||S.spend==='Over £10,000';

// Tips: short, true statements. Shown only once the answer they depend on exists.
const tips=()=>{const T=[],add=(id,t,p)=>T.push({id,t,p});
 const setupDone=S.setup.length>0,sure=setupDone&&!has('setup','Not sure');
 if(has('goal','Sales'))add('val','Send the order value','Send value and currency with each purchase, so Meta and Google optimise for revenue, not just orders.');
 if(has('goal','Leads')||has('goal','Bookings'))add('lead','Count the lead, not the click','Fire your conversion when the form sends or the booking is made, so ads learn from real enquiries.');
 if(has('goal','App installs')||has('site','Mobile app'))add('app','Apps need their own setup','App events are tracked with Firebase or a tool like AppsFlyer, not website tags.');
 if(has('channel','Meta')){
  if(sure&&has('setup','Conversions API'))add('dedup','Check deduplication','Pixel and Conversions API need the same event ID, or each lead counts twice.');
  else add('capi','Add Conversions API','The Meta Pixel runs in the browser, so ad blockers and browser limits drop some events. Conversions API also sends them from a server.')}
 if(has('channel','Google'))add('gads','Set a Google Ads conversion','Google Ads needs a conversion action for your lead or sale. Enhanced conversions help it match more of them.');
 if(has('channel','TikTok')){
  if(sure&&!has('setup','TikTok Pixel'))add('ttp','No TikTok Pixel yet','TikTok cannot optimise for actions it cannot see. The pixel comes first.');
  else add('tte','Add TikTok Events API','Like Meta, TikTok works best with the pixel plus server events.')}
 if(has('channel','Not yet'))add('early','Track before you spend','Ads learn faster when conversions are tracked from the first day.');
 if(big())add('spend','At your spend, gaps cost money','A few missed conversions a week can move budget to the wrong ads.');
 if(sure&&!has('setup','Tag Manager')&&!has('site','Mobile app'))add('gtm','Start with Tag Manager','Without it, every tag change needs a developer.');
 if(sure&&!has('setup','GA4')&&!has('site','Mobile app'))add('ga4','Add GA4','Without it, you cannot see what visitors do after the click.');
 if(sure&&!has('setup','Cookie banner'))add('cmp','You need a cookie banner','UK law (PECR) needs consent before analytics and ad cookies. Consent Mode v2 lets Google fill some of the gaps.');
 if(has('setup','Not sure'))add('unsure','That is normal','I will check what is installed on your site before the call.');
 if(has('site','Shopify'))add('shop','Shopify tip','Shopify runs pixels in its own sandbox. Apps plus manual tags often count purchases twice.');
 if(has('site','WordPress'))add('wp','WordPress tip','Plugins often add the same tag twice. Worth an audit before adding more.');
 if(has('site','Wix or Squarespace'))add('wix','Wix and Squarespace tip','They limit custom code, so some setups need a workaround. Still doable.');
 if(has('site','Webflow')||has('site','Custom build'))add('dl','You have full control','A clean dataLayer makes every tool easier to set up.');
 if(has('ptype','Numbers don’t match'))add('nm','Why numbers don’t match','Common causes: tags firing twice, consent blocking tags, and each platform using its own attribution window.');
 if(has('ptype','Leads or sales not tracked'))add('nt','Track success, not the button','Count the lead when the form actually sends, so failed sends are not counted.');
 if(has('ptype','Ads not optimising'))add('no','Ads chase the event you send','If you send clicks or page views, the ads find clickers, not buyers.');
 if(has('ptype','Data lost after cookies or iOS'))add('ss','Server-side can help','It can recover some events you are allowed to collect. It does not get around consent.');
 if(has('budget','Under £300'))add('bud','A small budget still works','Start with an audit or one fix, such as a single pixel. I will suggest the best first step on the call.');
 if(has('ptype','Don’t know what’s set up'))add('aud','Start with an audit','A tag audit lists what fires, where and when. It is usually step one.');
 return T};

const latest=document.getElementById('st-latest');
const cnt=document.getElementById('st-count');
// Snapshot: a quiet numbered list. The newest tip opens, the rest fold to one line (tap to open).
const drawTips=()=>{const T=tips(),ids=new Set(T.map(x=>x.id));let fresh=null;
 [...tipsEl.children].forEach(li=>{if(!ids.has(li.dataset.id)&&!li.classList.contains('out')){li.classList.add('out');setTimeout(()=>li.remove(),250)}});
 T.forEach(x=>{if(tipsEl.querySelector('[data-id="'+x.id+'"]:not(.out)'))return;
  fresh=x;const li=document.createElement('li');li.dataset.id=x.id;
  const h=document.createElement('button');h.type='button';h.className='st-tip-h';h.setAttribute('aria-expanded','false');
  const num=document.createElement('i'),b=document.createElement('b');b.textContent=x.t;h.append(num,b);
  const p=document.createElement('p');p.textContent=x.p;
  h.onclick=()=>{const o=!li.classList.contains('open');li.classList.toggle('open',o);h.setAttribute('aria-expanded',o)};
  li.append(h,p);tipsEl.append(li)});
 if(fresh)[...tipsEl.children].forEach(li=>{const o=li.dataset.id===fresh.id;li.classList.toggle('open',o);li.firstChild.setAttribute('aria-expanded',o)});
 [...tipsEl.querySelectorAll('li:not(.out)')].forEach((li,n)=>{li.firstChild.firstChild.textContent=String(n+1).padStart(2,'0')});
 snap.classList.toggle('has',T.length>0);
 if(cnt)cnt.textContent=T.length?T.length+(T.length===1?' tip':' tips'):'';
 // phones: the snapshot sits below the form, so show a one-line note above the questions
 if(latest&&fresh){latest.hidden=false;latest.textContent='';const b=document.createElement('b'),p=document.createElement('span');
  b.textContent=fresh.t;p.textContent=T.length+(T.length===1?' tip':' tips')+' below';latest.append(b,p);
  latest.classList.remove('pop');void latest.offsetWidth;latest.classList.add('pop')}};

const el=(tag,cls,txt)=>{const x=document.createElement(tag);if(cls)x.className=cls;if(txt)x.textContent=txt;return x};
const ok=s=>!s.qs||s.qs.every(q=>q.multi?S[q.k].length:S[q.k]);

const draw=()=>{[...form.children].forEach(c=>{if(!c.classList.contains('hp'))c.remove()});
 fill.style.width=(step/N*100)+'%';
 const s=STEPS[step],box=el('div','st-step');
 box.append(el('p','qn','Step '+(step+1)+' of '+N));
 if(s.qs){
  const go=el('button','btn st-go cont','Continue');go.type='button';
  const sync=()=>{go.disabled=!ok(s)};
  s.qs.forEach((q,qi)=>{
   const g=el('div','st-g');g.setAttribute('role','group');
   const h=el(qi?'h3':'h2','',q.t);h.id='st-q-'+q.k;g.setAttribute('aria-labelledby',h.id);g.append(h);
   if(q.multi)g.append(el('p','hint','Pick all that apply'));
   const row=el('div','st-chips');
   q.o.forEach((v,vi)=>{const b=el('button','st-chip',v);b.type='button';b.style.setProperty('--n',vi);
    const on=()=>q.multi?S[q.k].includes(v):S[q.k]===v;
    const paint=()=>row.querySelectorAll('.st-chip').forEach(c=>{const y=c.textContent,o=q.multi?S[q.k].includes(y):S[q.k]===y;c.classList.toggle('sel',o);c.setAttribute('aria-pressed',o)});
    b.setAttribute('aria-pressed',on());if(on())b.classList.add('sel');
    b.onclick=()=>{start();
     if(q.multi){const a=S[q.k];if(a.includes(v))a.splice(a.indexOf(v),1);else{if(v===q.solo)a.length=0;else if(q.solo&&a.includes(q.solo))a.splice(a.indexOf(q.solo),1);a.push(v)}}
     else S[q.k]=v;
     paint();drawTips();sync();
     if(s.qs.length===1&&!q.multi)setTimeout(()=>advance(),260)};
    row.append(b)});
   g.append(row);box.append(g)});
  if(s.name==='problem'){const t=el('textarea','st-txt');t.rows=3;t.maxLength=1000;t.placeholder='Anything else? (optional)';t.setAttribute('aria-label','Anything else about your tracking');t.value=S.details;t.oninput=()=>{S.details=t.value};box.append(t)}
  if(!(s.qs.length===1&&!s.qs[0].multi)){box.append(go);go.onclick=()=>advance();sync()}
 } else contact(box);
 if(step>0){const b=el('button','back st-back','Back');b.type='button';b.onclick=()=>{step--;draw()};box.append(b)}
 form.append(box);
 requestAnimationFrame(()=>box.classList.add('in'))};

const advance=()=>{const s=STEPS[step];if(!ok(s))return;
 push({event:'form_step_complete',form_source:'start_page',step:step+1,step_name:s.name});
 step++;draw();
 if(form.getBoundingClientRect().top<0)form.scrollIntoView({behavior:'smooth',block:'start'})};

const contact=box=>{
 box.append(el('h2','','Where should I send your call details?'));
 const inp=(n,ph,type,ac,max,req)=>{const i=el('input');i.name=n;i.placeholder=ph;i.setAttribute('aria-label',ph);i.type=type||'text';if(ac)i.autocomplete=ac;i.maxLength=max;i.required=!!req;i.onfocus=start;return i};
 const app=has('site','Mobile app');
 box.append(inp('name','Your name','text','name',80,1),inp('email','Your email','email','email',120,1),inp('website',app?'Your website or app link':'Your website','text','url',200,1));
 const sel=el('select');sel.name='heard_from';sel.setAttribute('aria-label','How did you hear about me? (optional)');
 ['How did you hear about me? (optional)','Google search','Instagram or Facebook','TikTok','Recommendation','Other'].forEach((x,i)=>{const o=el('option','',x);if(!i)o.value='';sel.append(o)});box.append(sel);
 const lab=el('label','tick'),cb=el('input');cb.type='checkbox';cb.name='marketing';cb.value='yes';
 const pl=S.channel.filter(x=>x!=='Other'&&x!=='Not yet');
 lab.append(cb,document.createTextNode('Also email me tracking updates'+(pl.length?' for '+pl.join(', '):'')+'. About once a month, unsubscribe any time.'));box.append(lab);
 const send=el('button','btn st-go cont','Get my free call');send.type='submit';send.id='st-send';box.append(send);
 const pp=el('p','st-small');pp.innerHTML='Your details are used to reply to you and prepare for the call. <a href="privacy">Privacy</a>';box.append(pp)};

form.onsubmit=async e=>{e.preventDefault();
 const ins=[...form.querySelectorAll('.st-step input[required]')];if(!ins.every(i=>i.reportValidity()))return;
 const btn=document.getElementById('st-send');btn.disabled=true;btn.textContent='Sending...';
 const fd=new FormData(form);
 const prob=(S.ptype.join(', ')||'Not given')+(S.details.trim()?'. '+S.details.trim():'');
 const add={service:S.service,goal:S.goal,channel:S.channel.join(', '),spend:S.spend,problem:prob,site_platform:S.site,current_setup:S.setup.join(', '),problem_type:S.ptype.join(', '),timeline:S.timeline,budget:S.budget,lead_source:'start_page'};
 Object.keys(add).forEach(k=>fd.set(k,add[k]));
 let sent=false;
 try{if(typeof SCRIPT_URL!=='string'||!SCRIPT_URL)throw 0;
  const r=await fetch(SCRIPT_URL,{method:'POST',body:new URLSearchParams(fd)});if(!(await r.json()).ok)throw 0;sent=true}catch(_){}
 if(sent)push({event:'generate_lead',event_id:uid(),lead_source:'start_page',service_interest:S.service,ad_channel:add.channel,goal:S.goal,monthly_spend:S.spend,
  site_platform:S.site,current_setup:add.current_setup,problem_type:add.problem_type,timeline:S.timeline,budget:S.budget,heard_from:fd.get('heard_from')||'',marketing_opt_in:!!fd.get('marketing'),tips_shown:tipsEl.children.length});
 finish(sent,(fd.get('name')||'').split(' ')[0])};

const finish=(sent,first)=>{fill.style.width='100%';
 [...form.children].forEach(c=>{if(!c.classList.contains('hp'))c.remove()});
 const box=el('div','st-step st-done');
 if(sent){box.append(el('h2','','Thanks'+(first?', '+first.slice(0,40):'')+'. Got it.'),el('p','','Your snapshot is on this page. Pick a time and we will go through it on the call, with a look at your actual setup.'));
  const a=el('a','btn','Pick a time for your call');a.id='book';a.href=typeof BOOKING_URL==='string'?BOOKING_URL:'book';box.append(a)}
 else{box.append(el('h2','','That did not send'),el('p','','Please email me instead and I will reply the same day.'));
  const a=el('a','btn','Email me');a.id='book';a.href='mailto:d3signalanddata@gmail.com';box.append(a)}
 form.append(box);requestAnimationFrame(()=>box.classList.add('in'));
 form.scrollIntoView({behavior:'smooth',block:'start'})};

// Arrived from a quick-start box: that tap answered step 1, so log the start and step 1 here
if(STEPS[0].qs[0].o.includes(qs.get('goal'))){S.goal=qs.get('goal');step=1;start();
 push({event:'form_step_complete',form_source:'start_page',step:1,step_name:'goal',prefilled:true})}
drawTips();draw();
})();
