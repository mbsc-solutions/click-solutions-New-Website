const NUM='917093334820';
const S=[
['loans','Loans','Financial','₹','Loan enquiry and application assistance for personal, agricultural and business needs.',['Tractor Loans','Business Loans','Agri SME Loans','Construction Equipment Loans','Gold Loans','Commercial Vehicle Loans','Home Loans','Auto & Car Loans','Bike Loans']],
['pickup','Item Pickup & Vehicle Handover','Everyday','↗','Coordinate an item pickup, handover to a travelling vehicle or driver, and collection at the destination. Coverage and handling terms are confirmed first.',['Item Pickup & Vehicle Handover Service']],
['cards','Credit Cards','Financial','▣','Enquiries and application assistance for listed credit-card products.',['ZET IOB Credit Card','AU Small Finance Bank Credit Card','SBI Credit Card','BOB Credit Card','SBM ZET Credit Card']],
['epfo','EPFO Services','Government','◈','Guidance for common Employees’ Provident Fund and UAN-related requests.',['Amount Withdrawal / Final Settlement / Pension','Money Transfer','EPFO – KYC','E-Nomination','Password Reset / Generated Password','Mobile Number / Email Update','EPFO Corrections','Find Your UAN Number','UAN Activation','UAN Number Allotment']],
['itr','ITR & Tax Filing','Government','▤','Income-tax return and vehicle-tax return assistance, subject to the applicable filing route.',['Nil Return Filing','ITR-1 Filing','Vehicle Tax Return']],
['aeps','AEPS & Banking Services','Financial','⌁','Access to listed Aadhaar-enabled and banking services through an authorised provider arrangement.',['Cash Withdrawal','Mini Statement','Cash Deposit','Balance Enquiry','Money Transfer']],
['bills','Bill Payments & Recharges','Everyday','ϟ','Everyday utility, recharge, subscription and bill-payment assistance.',['Mobile Recharge','DTH Recharge','Electricity Bill Payment','Water Bill Payment','Gas Bill Payment','Mobile Postpaid Bill','Broadband Bill Payment','FASTag Recharge','e-Challan Payment','Landline Bill Payment','Insurance Premium Payment','Credit Card Bill Payment','Cable TV Recharge','OTT Subscriptions at Low Cost on Your Number']],
['school','School Documentation & Digital Support','Business','▧','Academic, office, design and digital support for schools, teachers and institutions.',['Academic Works','Office Works','Design Works','Digital Works','Government & Department Works','Teacher Support']],
['hw','System Software & Hardware','Business','▦','Computer-related software, hardware and setup assistance.',['Software','Hardware','PC Building / Setup']],
['ins','Insurance Assistance','Financial','⬡','Insurance enquiry support for vehicle, health and home protection products.',['Car Insurance','Two-Wheeler Insurance','Commercial Vehicle Insurance','Health Insurance','Home Insurance']],
['other','Other Digital & Government Services','Government','◇','Common identity-document, certificate, application and document-service assistance.',['PAN Card','Voter ID Services','Birth Certificate','Death Certificate','Government Scheme Applications','Income Certificate','Caste Certificate','Residence Certificate','Online Form Filling','Document Printing & Scanning','Passport Services','Xerox & Lamination','Driving Licence Services','MSME / Udyam Registration']],
['legal','Legal Drafting Services','Business','§','Drafting assistance for common personal, rental and business documents. Legal review may be required.',['Lease Agreement','Leave & License (Rent) Agreement','Will Agreement','Gift Deed','Business Agreement','Service Agreement','MOU','Affidavit','Power of Attorney (POA)','Termination of Agreement','NOC','NDA','Registration Letter','Offer Letter','Appointment Letter']]
].map(([id,title,group,icon,desc,items])=>({id,title,group,icon,desc,items}));

const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>t.classList.remove('on'),2600)}
const waURL=m=>`https://wa.me/${NUM}?text=${encodeURIComponent(m)}`;
$$('[data-wa]').forEach(a=>a.href=waURL(a.dataset.wa));
$('#yr').textContent=new Date().getFullYear();

$('#tk').innerHTML+=$('#tk').innerHTML;

/* ===== AI document guide ===== */
const EX=['New PAN card','Udyam registration','Passport renewal','Birth certificate','Income certificate','Driving licence','EPFO final settlement','Home loan','Voter ID correction','Lease agreement'];
$('#dchips').innerHTML=EX.map(x=>`<button type="button" class="chip">${esc(x)}</button>`).join('');
$('#dchips').onclick=e=>{const b=e.target.closest('.chip');if(b){$('#dqi').value=b.textContent;askDocs(b.textContent)}};
const dout=$('#dout');let dCtl=null;
function el(t,c,x){const n=document.createElement(t);if(c)n.className=c;if(x!=null)n.textContent=x;return n}
function dmsg(t,withWa){dout.replaceChildren();const p=el('p','dnote',t);p.style.fontSize='14px';dout.append(p);if(withWa){const a=el('a','btn s','◉ Ask our team on WhatsApp');a.href=waURL('Hello Click Solutions, which documents are required for: '+($('#dqi').value||'my service')+'?');a.target='_blank';a.rel='noopener';a.style.marginTop='12px';dout.append(a)}}
async function askDocs(q){
 q=(q||'').trim();if(q.length<3)return dmsg('Please type the service or registration you need help with.');
 dout.replaceChildren(el('div','sk'),el('div','sk'),el('div','sk'));dout.scrollIntoView({block:'nearest',behavior:reduce?'auto':'smooth'});
 if(dCtl)dCtl.abort();dCtl=new AbortController();$('#dgo').disabled=true;
 try{
  const res=await fetch('/api/docs',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({task:q}),signal:dCtl.signal});
  if(res.status===429){const er=new Error('rate');er.code='rate_limited';throw er}
  const d=await res.json().catch(()=>({}));
  if(!res.ok&&!d.error)throw new Error('failed');
  if(d.error)return dmsg(String(d.error),true);
  drender(d,q);
 }catch(e){if(e&&e.name==='AbortError')return;dmsg(e&&e.code==='rate_limited'?'Lots of requests right now. Please try again in a moment.':'We couldn’t build that checklist. Please rephrase, or ask our team.',true)}
 finally{$('#dgo').disabled=false}
}
function drender(d,q){
 const groups=(d.groups||[]).slice(0,4).map(g=>({name:String(g.name||'Documents'),items:(g.items||[]).slice(0,12).map(i=>({doc:String(i.doc||''),note:String(i.note||'')})).filter(i=>i.doc)})).filter(g=>g.items.length);
 if(!groups.length)return dmsg('No checklist came back. Please rephrase, or ask our team.',true);
 const total=groups.reduce((a,g)=>a+g.items.length,0);
 dout.replaceChildren();
 const rh=el('div','rh'),l=el('div');l.append(el('h3',null,String(d.title||q)),el('p',null,String(d.summary||'')));
 const pg=el('div','pg'),pt=el('small',null,'0 of '+total+' ready'),bar=el('div'),fill=el('i');bar.append(fill);pg.append(pt,bar);rh.append(l,pg);
 const gr=el('div','dgp');
 groups.forEach((g,gi)=>{const c=el('div','dgc');c.style.animationDelay=gi*80+'ms';c.append(el('h4',null,g.name));
  g.items.forEach(i=>{const lb=el('label'),cb=el('input');cb.type='checkbox';const sp=el('span');sp.append(el('b',null,i.doc));if(i.note)sp.append(el('small',null,i.note));lb.append(cb,sp);c.append(lb)});gr.append(c)});
 gr.addEventListener('change',()=>{const n=gr.querySelectorAll('input:checked').length;pt.textContent=n+' of '+total+' ready'+(n===total?' ✓':'');fill.style.width=(n/total*100)+'%';pg.classList.toggle('done',n===total);if(n===total)toast('All documents ready. You’re good to go!')});
 dout.append(rh,gr);
 const tips=(d.tips||[]).slice(0,3).map(String).filter(Boolean);
 if(tips.length){const t=el('div','tips');t.append(el('b',null,'Good to know'));const u=el('ul');tips.forEach(x=>u.append(el('li',null,x)));t.append(u);dout.append(t)}
 const txt=()=>(d.title||q)+'\n'+groups.map(g=>g.name+':\n'+g.items.map(i=>'- '+i.doc+(i.note?' ('+i.note+')':'')).join('\n')).join('\n\n');
 const act=el('div','dact'),cp=el('button','btn s','⧉ Copy checklist');cp.type='button';
 cp.onclick=async()=>{try{await navigator.clipboard.writeText(txt());toast('Checklist copied')}catch(e){toast('Copy isn’t available here')}};
 const wa=el('a','btn p','◉ Confirm with our team');wa.href=waURL('Hello Click Solutions, I need help with: '+(d.title||q)+'. Please confirm the documents required.');wa.target='_blank';wa.rel='noopener';
 act.append(cp,wa);dout.append(act,el('p','dnote','AI-generated guidance. Requirements vary by state, provider and individual case, and our team confirms the final list. Please don’t type OTPs, ID numbers or passwords here.'));
}
$('#dq').onsubmit=e=>{e.preventDefault();askDocs($('#dqi').value)};
$('#sDoc').onclick=()=>{const q=sel.size?[...sel].join(', '):cur.title;close($('#sheet'));$('#dqi').value=q;askDocs(q)};
/* theme */
const root=document.documentElement;
try{const s=localStorage.getItem('cs-theme');if(s)root.dataset.theme=s}catch(e){}
$('#theme').onclick=()=>{const dark=root.dataset.theme?root.dataset.theme==='dark':matchMedia('(prefers-color-scheme:dark)').matches;
 root.dataset.theme=dark?'light':'dark';try{localStorage.setItem('cs-theme',root.dataset.theme)}catch(e){}};

/* nav */
$('#menu').onclick=e=>{const o=$('#nav').classList.toggle('open');e.currentTarget.setAttribute('aria-expanded',o)};
$$('#nav a').forEach(a=>a.onclick=()=>$('#nav').classList.remove('open'));

/* rotating headline */
const words=['loans.','your PAN card.','UAN & EPFO.','ITR filing.','insurance.','daily bills.','legal drafts.'];
let wi=0;const rot=$('#rot');
if(!reduce)setInterval(()=>{rot.classList.add('out');setTimeout(()=>{wi=(wi+1)%words.length;rot.textContent=words[wi];rot.classList.remove('out')},350)},2400);

/* hero pointer glow + tilt */
const hero=$('.hero'),desk=$('#desk');
if(!reduce&&matchMedia('(pointer:fine)').matches){
 hero.addEventListener('pointermove',e=>{const r=hero.getBoundingClientRect();hero.style.setProperty('--mx',(e.clientX-r.left)+'px');hero.style.setProperty('--my',(e.clientY-r.top)+'px');
  const d=desk.getBoundingClientRect(),x=(e.clientX-d.left)/d.width-.5,y=(e.clientY-d.top)/d.height-.5;
  desk.style.transform=`perspective(900px) rotateY(${x*6}deg) rotateX(${-y*6}deg)`});
 hero.addEventListener('pointerleave',()=>desk.style.transform='');
}

/* catalogue */
let filter='all';
const groups=['all','Financial','Government','Everyday','Business'];
$('#chips').innerHTML=groups.map(g=>`<button class="chip${g==='all'?' on':''}" data-f="${g}" aria-pressed="${g==='all'}">${g==='all'?'All':g}<sup>${g==='all'?S.length:S.filter(s=>s.group===g).length}</sup></button>`).join('');
function render(){
 const q=$('#q').value.trim().toLowerCase();
 const list=S.filter(s=>(filter==='all'||s.group===filter)&&(!q||[s.title,s.group,s.desc,...s.items].join(' ').toLowerCase().includes(q)));
 $('#grid').innerHTML=list.map((s,i)=>{
  const hits=q?s.items.filter(x=>x.toLowerCase().includes(q)):s.items;
  const sh=hits.slice(0,3).map(x=>`<li>${esc(x)}</li>`).join('')+(hits.length>3?`<li>+${hits.length-3} more</li>`:'');
  return `<button class="card" data-g="${s.group}" data-id="${s.id}" style="animation-delay:${i*40}ms"><div class="r"><span class="ic" aria-hidden="true">${esc(s.icon)}</span><span class="tag">${s.group}</span></div><h3>${esc(s.title)}</h3><p>${esc(s.desc)}</p><ul>${sh}</ul><div class="go"><span style="color:var(--mut)">${s.items.length} service${s.items.length>1?'s':''}</span><span>Explore →</span></div></button>`}).join('');
 $('#none').hidden=list.length>0;$('#grid').hidden=!list.length;
}
$('#q').oninput=render;
$('#chips').onclick=e=>{const b=e.target.closest('[data-f]');if(!b)return;filter=b.dataset.f;$$('.chip').forEach(c=>{const on=c===b;c.classList.toggle('on',on);c.setAttribute('aria-pressed',on)});render()};
$('#grid').addEventListener('pointermove',e=>{const c=e.target.closest('.card');if(!c)return;const r=c.getBoundingClientRect();c.style.setProperty('--x',e.clientX-r.left+'px');c.style.setProperty('--y',e.clientY-r.top+'px')});
$('#grid').onclick=e=>{const c=e.target.closest('.card');if(c)openSheet(c.dataset.id)};
$$('[data-jump]').forEach(b=>b.onclick=()=>{filter=b.dataset.jump;$$('.chip').forEach(c=>{const on=c.dataset.f===filter;c.classList.toggle('on',on);c.setAttribute('aria-pressed',on)});$('#q').value='';render();$('#services').scrollIntoView({behavior:reduce?'auto':'smooth'})});

/* overlays */
let last=null;
function open(el){last=document.activeElement;el.classList.add('open');el.setAttribute('aria-hidden','false');document.body.classList.add('lock');setTimeout(()=>(el.querySelector('input,button.btn,button')||el).focus(),60)}
function close(el){el.classList.remove('open');el.setAttribute('aria-hidden','true');if(!$('.ov.open'))document.body.classList.remove('lock');last&&last.focus&&last.focus()}
$$('.ov').forEach(o=>{o.addEventListener('click',e=>{if(e.target===o||e.target.closest('[data-close]'))close(o)});
 o.addEventListener('keydown',e=>{if(e.key!=='Tab')return;const f=[...o.querySelectorAll('button,input,textarea,a[href]')].filter(x=>x.offsetParent);if(!f.length)return;const a=f[0],z=f[f.length-1];
  if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}})});

/* category sheet with multi-select */
let cur=null,sel=new Set();
function updGo(){$('#sGo').textContent=sel.size?`Enquire about ${sel.size} selected →`:`Enquire about ${cur.title} →`}
function openSheet(id,pre){
 cur=S.find(s=>s.id===id);sel=new Set(pre?[pre]:[]);
 $('#sG').textContent=cur.group+' category';$('#sT').textContent=cur.title;$('#sD').textContent=cur.desc;
 $('#sP').innerHTML=cur.items.map(x=>`<button type="button" aria-pressed="${x===pre}">${esc(x)}</button>`).join('');
 updGo();if(!$('#pal').classList.contains('open'))open($('#sheet'));else{close($('#pal'));open($('#sheet'))}
}
$('#sP').onclick=e=>{const b=e.target.closest('button');if(!b)return;const k=b.textContent;const on=!sel.has(k);on?sel.add(k):sel.delete(k);b.setAttribute('aria-pressed',on);updGo()};
$('#sGo').onclick=()=>{$('#s').value=sel.size?cur.title+': '+[...sel].join(', '):cur.title;close($('#sheet'));open($('#enq'))};
$('#f').onsubmit=e=>{e.preventDefault();
 const m=['Hello Click Solutions, I would like to make a service enquiry.','Name: '+$('#n').value.trim(),'Mobile: '+$('#p').value.trim(),'Service: '+$('#s').value.trim(),$('#t').value.trim()?'Requirement: '+$('#t').value.trim():''].filter(Boolean).join('\n');
 const a=document.createElement('a');a.href=waURL(m);a.target='_blank';a.rel='noopener';document.body.appendChild(a);a.click();a.remove();
 close($('#enq'));e.target.reset();toast('Opening WhatsApp. Review the message before sending.')};

/* command palette */
const idx=S.flatMap(s=>s.items.map(i=>({t:i,s})));
let pi=0,pl=[];
function hl(t,q){if(!q)return esc(t);const i=t.toLowerCase().indexOf(q);return i<0?esc(t):esc(t.slice(0,i))+'<span class="hl">'+esc(t.slice(i,i+q.length))+'</span>'+esc(t.slice(i+q.length))}
function prender(){
 const q=$('#pq').value.trim().toLowerCase();
 pl=q?[...S.filter(s=>s.title.toLowerCase().includes(q)).map(s=>({t:s.title,s,cat:1})),...idx.filter(x=>x.t.toLowerCase().includes(q))].slice(0,9):S.map(s=>({t:s.title,s,cat:1}));
 pi=0;
 $('#pr').innerHTML=pl.length?pl.map((r,i)=>`<button role="option" data-i="${i}" aria-selected="${i===pi}"><span class="ic" style="width:34px;height:34px;font-size:15px;border-radius:11px">${esc(r.s.icon)}</span><span>${hl(r.t,q)}</span><small>${r.cat?'Category':esc(r.s.title)}</small></button>`).join(''):`<p style="padding:24px;text-align:center;color:var(--mut);margin:0">No match. Ask our team on WhatsApp.</p>`;
}
function psel(n){if(!pl.length)return;pi=(n+pl.length)%pl.length;$$('#pr button').forEach((b,i)=>b.setAttribute('aria-selected',i===pi));$$('#pr button')[pi].scrollIntoView({block:'nearest'})}
function pgo(i){const r=pl[i];if(r)openSheet(r.s.id,r.cat?undefined:r.t)}
$('#pq').oninput=prender;
$('#pq').onkeydown=e=>{if(e.key==='ArrowDown'){e.preventDefault();psel(pi+1)}else if(e.key==='ArrowUp'){e.preventDefault();psel(pi-1)}else if(e.key==='Enter'){e.preventDefault();pgo(pi)}};
$('#pr').onclick=e=>{const b=e.target.closest('button');if(b)pgo(+b.dataset.i)};
function openPal(){$('#pq').value='';prender();open($('#pal'))}
$$('[data-pal]').forEach(b=>b.onclick=openPal);
document.addEventListener('keydown',e=>{
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();$('#pal').classList.contains('open')?close($('#pal')):openPal()}
 if(e.key==='Escape'){const o=[...$$('.ov.open')].pop();o&&close(o)}
});

/* faq single-open */
$$('#faq details').forEach(d=>d.addEventListener('toggle',()=>{if(d.open)$$('#faq details').forEach(o=>{if(o!==d)o.open=false})}));

/* scroll: progress bar, reveal, steps, nav highlight */
const bar=$('#bar'),stepsEl=$('#steps'),st=$$('.step');
function onScroll(){
 const h=document.documentElement.scrollHeight-innerHeight;bar.style.transform=`scaleX(${h>0?scrollY/h:0})`;
 const r=stepsEl.getBoundingClientRect(),p=Math.min(1,Math.max(0,(innerHeight*.75-r.top)/(r.height+innerHeight*.1)));
 stepsEl.style.setProperty('--p',p);st.forEach((s,i)=>s.classList.toggle('on',p>=i/st.length+.02||reduce));
}
addEventListener('scroll',onScroll,{passive:true});onScroll();
if('IntersectionObserver'in window){
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
 $$('.rv').forEach(el=>io.observe(el));
 const links=$$('nav a.l'),no=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.forEach(l=>l.classList.toggle('on',l.getAttribute('href')==='#'+e.target.id))}),{rootMargin:'-40% 0px -55% 0px'});
 links.forEach(l=>{const t=$(l.getAttribute('href'));t&&no.observe(t)});
 const dock=$$('.dock-link');
 const dockTargets=dock.map(a=>$(a.getAttribute('href'))).filter(Boolean);
 const dockObserver=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)dock.forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+e.target.id))}),{rootMargin:'-38% 0px -54% 0px'});
 dockTargets.forEach(t=>dockObserver.observe(t));
}else $$('.rv').forEach(el=>el.classList.add('in'));
render();
