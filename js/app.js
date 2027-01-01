(function(){
const $=(s,r=document)=>r.querySelector(s),el=(t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const dkey=(d=new Date())=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');

function mandala(){let s='<svg class="mand" viewBox="-100 -100 200 200" aria-hidden="true" fill="none" stroke="#e9b949" stroke-width=".5">';
for(let r of [95,80,62,44,26,10])s+='<circle r="'+r+'" stroke-opacity="'+(r>60?.5:.8)+'"/>';
const petal=(len,w,n,ro,op)=>{let t='';for(let i=0;i<n;i++)t+='<path transform="rotate('+(i*360/n)+')" d="M0 -'+ro+' C '+w+' -'+(ro+len*.4)+' '+w+' -'+(ro+len*.7)+' 0 -'+(ro+len)+' C -'+w+' -'+(ro+len*.7)+' -'+w+' -'+(ro+len*.4)+' 0 -'+ro+'Z" stroke-opacity="'+op+'"/>';return t};
s+=petal(18,7,24,62,.9)+petal(16,6,16,44,.9)+petal(12,5,12,26,1)+petal(10,4,8,10,1);
for(let i=0;i<48;i++)s+='<line transform="rotate('+(i*7.5)+')" y1="-95" y2="-'+(i%2?90:86)+'" stroke-opacity=".7"/>';
return s+'</svg>'}
function sun(){let s='<svg class="sun" viewBox="-50 -50 100 100" aria-hidden="true"><circle r="14" fill="#f29a2e"/><circle r="10" fill="#fbd27a"/>';
for(let i=0;i<12;i++)s+='<path transform="rotate('+(i*30)+')" d="M-3 -20 L0 -40 L3 -20Z" fill="#e9b949"/>';return s+'</svg>'}
const logo='<svg viewBox="-50 -50 100 100" aria-hidden="true"><circle r="12" fill="#f29a2e"/>'+Array.from({length:8},(_,i)=>'<path transform="rotate('+(i*45)+')" d="M-6 -16 L0 -44 L6 -16Z" fill="#e9b949"/>').join('')+'</svg>';
const reveal=()=>{const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.1});document.querySelectorAll('.reveal').forEach(x=>io.observe(x));setTimeout(()=>document.querySelectorAll('.reveal').forEach(x=>x.classList.add('in')),1500)};
window.addEventListener('load',()=>{document.querySelectorAll('[data-mandala]').forEach(h=>h.insertAdjacentHTML('afterbegin',mandala()));const sh=$('[data-sun]');if(sh)sh.insertAdjacentHTML('afterbegin',sun());setTimeout(reveal,50)});

const TH=p=>(typeof p==='string'&&/^media\/photos\/.+\.jpg$/.test(p))?p.replace('media/photos/','media/thumbs/'):p;
let CSN=0;
function customSelect(sel,forceUp){
 const n=++CSN,w=el('div','cs'),b=el('button','cs-btn'),ul=el('ul','cs-list'),lb=el('span','sr-only',esc(sel.getAttribute('aria-label')||''));
 b.type='button';b.id='cs-b'+n;lb.id='cs-l'+n;ul.id='cs-u'+n;let hi=-1,ty='',tt=0;
 b.setAttribute('aria-haspopup','listbox');b.setAttribute('aria-expanded','false');b.setAttribute('aria-controls',ul.id);b.setAttribute('aria-labelledby',lb.id+' '+b.id);
 ul.setAttribute('role','listbox');ul.setAttribute('aria-labelledby',lb.id);
 sel.parentNode.insertBefore(w,sel);w.append(sel,lb,b,ul);sel.tabIndex=-1;sel.setAttribute('aria-hidden','true');sel.disabled=false;
 const lab=()=>{b.textContent=sel.options[sel.selectedIndex].textContent};
 const isOpen=()=>w.classList.contains('open');
 const mark=k=>{hi=k;Array.from(ul.children).forEach((li,j)=>li.classList.toggle('hl',j===k));if(k>=0){b.setAttribute('aria-activedescendant',ul.children[k].id);ul.children[k].scrollIntoView({block:'nearest'})}else b.removeAttribute('aria-activedescendant')};
 const setOpen=o=>{document.querySelectorAll('.cs.open').forEach(x=>{if(x!==w)x.classList.remove('open')});w.classList.toggle('open',o);b.setAttribute('aria-expanded',o?'true':'false');if(o){const r=b.getBoundingClientRect();w.classList.toggle('up',!!forceUp||(innerHeight-r.bottom<280&&r.top>280));mark(sel.selectedIndex)}else mark(-1)};
 const pick=k=>{sel.selectedIndex=k;sel.dispatchEvent(new Event('change',{bubbles:true}));sync()};
 Array.from(sel.options).forEach((o,k)=>{const li=el('li',null,esc(o.textContent));li.id='cs-o'+n+'-'+k;li.setAttribute('role','option');li.onclick=()=>{pick(k);setOpen(false);b.focus()};ul.appendChild(li)});
 ul.addEventListener('mousedown',e=>e.preventDefault());
 function sync(){lab();Array.from(ul.children).forEach((li,k)=>li.setAttribute('aria-selected',k===sel.selectedIndex))}
 sel._sync=sync;
 b.onclick=e=>{e.stopPropagation();setOpen(!isOpen())};
 b.onkeydown=e=>{
  const last=sel.options.length-1,k=e.key;
  if(k==='ArrowDown'||k==='ArrowUp'){e.preventDefault();const d=k==='ArrowDown'?1:-1;
   if(isOpen())mark(Math.max(0,Math.min(last,(hi<0?sel.selectedIndex:hi)+d)));
   else{const m=sel.selectedIndex+d;if(m>=0&&m<=last)pick(m)}}
  else if(k==='Home'||k==='End'){e.preventDefault();const m=k==='Home'?0:last;if(isOpen())mark(m);else pick(m)}
  else if((k==='Enter'||k===' ')&&isOpen()){e.preventDefault();if(hi>=0)pick(hi);setOpen(false)}
  else if(k==='Escape'&&isOpen()){e.preventDefault();e.stopPropagation();setOpen(false)}
  else if(k==='Tab'&&isOpen())setOpen(false);
  else if(k.length===1&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&k!==' '){const now=Date.now();ty=(now-tt>700?'':ty)+k.toLowerCase();tt=now;const m=Array.from(sel.options).findIndex(o=>o.textContent.trim().toLowerCase().startsWith(ty));if(m>=0){if(isOpen())mark(m);else pick(m)}}};
 sync();
}
window.IKS_customSelect=customSelect;
document.addEventListener('click',()=>document.querySelectorAll('.cs.open').forEach(x=>{x.classList.remove('open');const bb=x.querySelector('.cs-btn');if(bb){bb.setAttribute('aria-expanded','false');bb.removeAttribute('aria-activedescendant')}}));
const pages=[['index.html','Home'],['library.html','Library'],['surya.html','Surya Namaskara'],['routines.html','Routines'],['planner.html','Planner'],['chanting.html','Chanting'],['sources.html','Sources'],['roadmap.html','Roadmap']];
const here=location.pathname.split('/').pop()||'index.html';
document.body.insertAdjacentHTML('afterbegin','<a class="skip" href="#main">Skip to content</a><header class="site"><div class="bar"><a class="brand" href="index.html">'+logo+'Amrita <span>Darshanam</span></a><nav aria-label="Main">'+pages.map(p=>'<a href="'+p[0]+'"'+(p[0]===here?' aria-current="page"':'')+'>'+p[1]+'</a>').join('')+'</nav></div></header>');
document.body.insertAdjacentHTML('beforeend','<footer>Amrita Darshanam: source-linked Indian embodied practices. Educational only, not medical advice. <a href="sources.html">Sources</a></footer>');
async function load(){
 if(window.IKS_DATA)return window.IKS_DATA;
 const names=['asanas','mudras','surya','sources','roadmap'],d={};
 for(const n of names){d[n]=await (await fetch('data/'+n+'.json')).json()}
 return d;
}
document.addEventListener('error',e=>{const t=e.target;if(t.tagName==='IMG'&&t.dataset.fb&&!t.dataset.done){t.dataset.done=1;t.src=t.dataset.fb}},true);
const page=document.body.dataset.page;
load().then(D=>{({library,surya,sources,roadmap,planner})[page]?.(D);setTimeout(reveal,60)}).catch(e=>{const m=$('#app');if(m)m.textContent='Could not load content: '+e.message});
function library(D){
 const app=$('#app');let kind='asanas';
 const GL=[['calm','Calm the mind'],['focus','Focus'],['flexibility','Flexibility'],['strength','Strength'],['posture','Posture'],['balance','Balance'],['breathwork','Breath work'],['relax','Relaxation'],['dance','Dance']],BP=[...new Set(D.asanas.concat(D.mudras).flatMap(i=>i.body||[]))].sort();
 app.innerHTML='<div class="tools"><div class="tabs" role="group" aria-label="Type"><button data-k="asanas" aria-pressed="true">Asanas ('+D.asanas.length+')</button><button data-k="mudras" aria-pressed="false">Mudras ('+D.mudras.length+')</button></div><input type="search" id="q" placeholder="Search name, meaning, benefit or body part" aria-label="Search"><select id="gf" aria-label="Goal"><option value="">Any goal</option>'+GL.map(x=>'<option value="'+x[0]+'">'+x[1]+'</option>').join('')+'</select><select id="bf" aria-label="Body part"><option value="">Any body part</option>'+BP.map(x=>'<option>'+x+'</option>').join('')+'</select><select id="lv" aria-label="Level"><option value="">All levels</option><option>Beginner</option><option>Intermediate</option><option>Advanced</option></select></div><p class="count" id="cnt" aria-live="polite"></p><div class="grid" id="g"></div><dialog id="dlg"></dialog>';
 const g=$('#g'),dlg=$('#dlg');

 function draw(){
  const norm=t=>String(t).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
  const q=norm($('#q').value.trim()),lv=$('#lv').value,gf=$('#gf').value,bf=$('#bf').value;
  const T=s=>(window.IKSI18N?window.IKSI18N.tr(String(s)):String(s));
  const words=t=>norm(t).split(/[^\p{L}\p{N}\p{M}]+/u).filter(Boolean);
  const both=s=>[s,T(s)];
  const ws=t=>both(t).some(x=>words(x).some(w=>w.startsWith(q)));
  const has=t=>both(t).some(x=>norm(x).includes(q));
  const score=i=>{if(!q)return 1;
   if(norm(i.name).startsWith(q))return 6;if(ws(i.name))return 5;if(ws(i.dev))return 5;if(ws(i.meaning))return 4;if((i.body||[]).some(ws))return 4;
   if(q.length>=3||/[^\x00-\x7f]/.test(q)){if(has(i.name))return 3;
    if(has(i.kind||'')||has(i.source.text)||has(i.source.ref))return 2;
    if([...i.steps,...i.benefits].some(has))return 1}
   return 0};
  const items=D[kind].map(i=>[score(i),i]).filter(x=>x[0]>0&&(!lv||x[1].level===lv)&&(!gf||(x[1].goals||[]).includes(gf))&&(!bf||(x[1].body||[]).includes(bf))).sort((a,b)=>b[0]-a[0]).map(x=>x[1]);
  $('#cnt').textContent=items.length+' of '+D[kind].length+' shown'+(q?' for "'+$('#q').value.trim()+'"':'');
  g.innerHTML='';
  if(!items.length)g.innerHTML='<div class="card empty"><h3>No matches</h3><p>Nothing matches that search. Try a Sanskrit name such as Padma, or an English meaning such as lotus. Clear the search or level filter to see everything.</p></div>';
  items.forEach(i=>{const c=el('article','card reveal in',(i.media?'<img class="thumb" loading="lazy" decoding="async" src="'+esc(TH(i.media))+'"'+(TH(i.media)!==i.media?' srcset="'+esc(TH(i.media))+' 480w, '+esc(i.media)+' 960w" sizes="(max-width:640px) 92vw, 340px"':'')+' data-fb="'+esc(i.drawing||'')+'" alt="'+(i.kind_media==='photo'?'Image of ':'Diagram of ')+esc(i.name)+'">'+(i.approx?'<span class="tag approx">Approximate image</span>':''):'')+'<h3>'+esc(i.name)+'</h3><div class="dev">'+esc(i.dev)+'</div><p>'+esc(i.meaning)+'</p><span class="tag '+esc(i.level)+'">'+esc(i.level)+'</span>'+(i.kind?'<span class="tag">'+esc(i.kind)+'</span>':'')+'<p class="src">'+esc(i.source.text)+'</p><button class="btn alt">Open</button>');
   c.onclick=()=>open(i);g.appendChild(c)});
 }
 function printCard(i){
  const li=a=>'<ul>'+a.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>';
  let pc=$('#printcard');if(!pc){pc=document.createElement('div');pc.id='printcard';document.body.appendChild(pc)}
  pc.innerHTML='<h1>'+esc(i.name)+' <small>'+esc(i.dev)+'</small></h1><p><span>'+esc(i.meaning)+'</span> · <span>'+esc(i.level)+'</span></p><img src="'+esc(i.media)+'" alt=""><p class="src">Source: <span>'+esc(i.source.text)+'</span>. <span>'+esc(i.source.ref)+'</span></p><h3>Steps</h3><ol>'+i.steps.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ol><h3>Benefits</h3>'+li(i.benefits)+'<h3>Cautions</h3>'+li(i.cautions)+((i.contra&&i.contra.length)?'<h3>Who should avoid it</h3>'+li(i.contra):'')+'<p class="src">Educational only, not medical advice. Amrita Darshanam.</p>';
  const im=pc.querySelector('img'),go=()=>setTimeout(()=>window.print(),50);
  if(im.complete)go();else{im.onload=go;im.onerror=go}}
 function open(i){
  const li=a=>'<ul>'+a.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>';
  const V=(i.views&&i.views.length)?i.views:[{src:i.media,label:'Main view'}];
  const cap=v=>v.src.endsWith('.svg')?'<span>Original stylised diagram. An approximation; the glow marks where attention goes.</span>':'<span>AI-generated image (Figma). Generated images can get form or fingers wrong.</span>'+(i.approx?' <span>This one is approximate.</span>':'')+(i.posture_only?' <span>It shows the outer posture only; the lock itself is internal.</span>':'')+' <span>Follow the written steps and a teacher.</span>';
  dlg.innerHTML='<div class="dg"><div class="gal"><figure class="gmain"><img id="gm" alt=""><figcaption id="gc"></figcaption></figure>'+(V.length>1?'<div class="gthumbs" role="tablist" aria-label="Views">'+V.map((v,k)=>'<button type="button" class="gt" data-k="'+k+'" aria-label="'+esc(v.label)+'"><img src="'+esc(TH(v.src))+'" alt="" loading="lazy" decoding="async"><span>'+esc(v.label)+'</span></button>').join('')+'</div>':'')+'</div><div class="dcont"><button type="button" class="x" id="cl" aria-label="Close">×</button><h2>'+esc(i.name)+' <small class="dev">'+esc(i.dev)+'</small></h2><p><span>'+esc(i.meaning)+'</span> · <span class="tag '+esc(i.level)+'">'+esc(i.level)+'</span>'+(i.approx?' <span class="tag approx2">Approximate image</span>':'')+'</p><div class="src">Source: <span>'+esc(i.source.text)+'</span>. <span>'+esc(i.source.ref)+'</span></div><div class="dact"><button type="button" class="btn" id="gp">Practise this, step by step</button><button type="button" class="btn alt" id="shr">Share</button><button type="button" class="btn alt" id="prt">Print card</button><span class="shm" id="shm" role="status"></span></div><div class="dbody"><div class="dcol"><h3>Steps</h3><ol>'+i.steps.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ol></div><div class="dcol"><h3>Benefits</h3>'+li(i.benefits)+'<h3>Cautions</h3><div class="warn">'+li(i.cautions)+'</div>'+((i.contra&&i.contra.length)?'<h3>Who should avoid it</h3><div class="warn">'+li(i.contra)+'<p class="src">Not medical advice. If you are unsure, ask a doctor or a qualified teacher first.</p></div>':'')+'</div></div></div></div>';
  const gm=$('#gm');
  const show=k=>{const v=V[k];gm.src=v.src;gm.alt=i.name+': '+v.label;$('#gc').innerHTML='<b><span>'+esc(v.label)+'</span>.</b> '+cap(v);dlg.querySelectorAll('.gt').forEach(b=>b.setAttribute('aria-selected',+b.dataset.k===k));gm.dataset.k=k};
  dlg.querySelectorAll('.gt').forEach(b=>b.onclick=()=>show(+b.dataset.k));
  gm.onclick=()=>show((+gm.dataset.k+1)%V.length);
  gm.style.cursor=V.length>1?'pointer':'default';
  gm.onerror=()=>{if(i.drawing&&!gm.dataset.done){gm.dataset.done=1;gm.src=i.drawing}};
  show(0);
  $('#cl').onclick=()=>dlg.close();$('#shr').onclick=async()=>{const u=location.href.split('#')[0]+'#p='+i.id,m=$('#shm');try{if(navigator.share){await navigator.share({title:i.name+' · Amrita Darshanam',url:u});return}await navigator.clipboard.writeText(u);m.textContent='Link copied'}catch(e){m.textContent=u}setTimeout(()=>m.textContent='',4000)};
  $('#prt').onclick=()=>printCard(i);
  $('#gp').onclick=()=>{dlg.close();setTimeout(()=>window.IKSGuide&&window.IKSGuide.open([i]),220)};
  dlg.showModal();dlg.scrollTop=0;dlg.querySelector('.dcont').scrollTop=0;
 }
 app.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{kind=b.dataset.k;app.querySelectorAll('[data-k]').forEach(x=>x.setAttribute('aria-pressed',x===b));draw()});
 $('#q').oninput=draw;$('#lv').onchange=draw;$('#gf').onchange=draw;$('#bf').onchange=draw;customSelect($('#lv'));customSelect($('#gf'));customSelect($('#bf'));draw();document.addEventListener('iks-lang',draw);
 const hp=/p=([a-z0-9-]+)/.exec(location.hash);if(hp){const f=D.asanas.concat(D.mudras).find(x=>x.id===hp[1]);if(f){if(D.mudras.includes(f)){kind='mudras';document.querySelectorAll('.tabs button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===kind));draw()}setTimeout(()=>open(f),150)}}
}
function surya(D){
 const S=D.surya,app=$('#app');let i=0,secs=20,left=secs,t=null,done=false,fin=false;
 app.innerHTML='<div class="card timer lesson"><div class="lfig"><div class="dots" id="dots"></div><img class="pfig" id="pfig" alt=""></div><div class="lring"><div class="ringwrap"><svg class="rays" viewBox="-50 -50 100 100" aria-hidden="true" style="transform:none">'+Array.from({length:24},(_,k)=>'<path transform="rotate('+(k*15)+')" d="M-1.2 -47 L0 -50 L1.2 -47Z" fill="#e9b949"/>').join('')+'</svg><svg viewBox="0 0 120 120"><defs><linearGradient id="g"><stop offset="0" stop-color="#f29a2e"/><stop offset="1" stop-color="#6b1f2a"/></linearGradient></defs><circle class="bg" cx="60" cy="60" r="52" fill="none" stroke-width="7"/><circle class="fg" id="ring" cx="60" cy="60" r="52" fill="none" stroke-width="7" stroke-linecap="round" stroke-dasharray="326.7" stroke-dashoffset="0"/></svg><p class="big" id="clock"></p></div></div><div class="linfo"><h2 id="pose"></h2><div class="dev" id="dev"></div><p class="mantra" id="mantra"></p><p id="cue"></p><p><span class="tag" id="br"></span></p><p class="ctrl"><span class="lbl">Seconds per step</span> <select id="dur"><option>10</option><option selected>20</option><option>30</option><option>45</option></select></p><p class="btns"><button class="btn alt" id="prev">Previous</button> <button class="btn" id="go">Start</button> <button class="btn alt" id="next">Next</button></p></div></div><section class="sprog" id="sprog"></section><h2>The twelve steps</h2><div class="steps12" id="steps12"></div><p class="intro">'+esc(S.intro)+'</p><div class="warn"><ul>'+S.cautions.map(c=>'<li>'+esc(c)+'</li>').join('')+'</ul></div>';
 function show(){const s=S.steps[i];$('#pose').textContent=s.n+'. '+s.pose;$('#pfig').dataset.fb=s.fallback;$('#pfig').src=s.img;$('#pfig').alt='Illustration of '+s.pose;$('#dev').textContent=s.dev;$('#mantra').textContent=s.mantra;$('#cue').textContent=fin?'Round complete and logged. Rest and breathe.':done?(i===S.steps.length-1?'Final step complete. Press Finish round.':'Step complete. Press Next when you are ready.'):s.cue;$('#cue').classList.toggle('ok',done||fin);const nx=$('#next'),last=i===S.steps.length-1;nx.textContent=last?'Finish round':'Next';nx.disabled=last&&!done;nx.classList.toggle('pulse',done&&!fin);$('#go').textContent=t?'Pause':(done?'Repeat step':'Start');$('#br').textContent=s.breath;$('#clock').textContent=left;$('#ring').style.strokeDashoffset=326.7*(1-left/secs);
  $('#dots').innerHTML=S.steps.map((x,k)=>'<span class="'+(k===i?'on':k<i?'done':'')+'">'+x.n+'</span>').join('');if(window.chips)chips()}
 function stop(){clearInterval(t);t=null}
 const SK='iks-surya-v1',td=()=>dkey();
 let log;try{log=JSON.parse(localStorage.getItem(SK))||{}}catch(e){log={}}
 function logRound(){log[td()]=(log[td()]||0)+1;try{localStorage.setItem(SK,JSON.stringify(log));const P=JSON.parse(localStorage.getItem('iks-planner-v1')||'{}');P.log=P.log||{};const d=P.log[td()]=P.log[td()]||{};d['Surya Namaskara (one round)']=true;localStorage.setItem('iks-planner-v1',JSON.stringify(P))}catch(e){}prog()}
 function prog(){const days=[];for(let k=6;k>=0;k--){const d=new Date();d.setDate(d.getDate()-k);const key=dkey(d);days.push([d.toLocaleDateString(document.documentElement.lang||undefined,{weekday:'short'}),log[key]||0])}
  const tot=Object.values(log).reduce((a,b)=>a+b,0),mx=Math.max(1,...days.map(x=>x[1]));
  $('#sprog').innerHTML='<div class="card stats"><div class="stat"><b>'+(log[td()]||0)+'</b>rounds today</div><div class="stat"><b>'+tot+'</b>rounds in total</div><div class="bars" aria-label="Rounds in the last 7 days">'+days.map(x=>'<div class="bar1" title="'+x[1]+' rounds"><i style="height:'+(8+x[1]/mx*52)+'px"></i><small>'+x[0]+'</small></div>').join('')+'</div></div><p class="src">A round is logged when the timer finishes step 12. It also ticks the Planner task for today. Saved only in this browser.</p>'}
 function chips(){$('#steps12').innerHTML=S.steps.map((x,k)=>'<button class="step12'+(k===i?' cur':k<i?' past':'')+'" data-k="'+k+'"><img src="'+esc(TH(x.img))+'" loading="lazy" decoding="async" data-fb="'+esc(x.fallback)+'" alt=""><span class="n">'+x.n+'</span><b>'+esc(x.pose)+'</b><span class="dev">'+esc(x.dev)+'</span><em>'+esc(x.sun)+'</em><small>'+esc(x.breath)+'</small></button>').join('');
  document.querySelectorAll('.step12').forEach(b=>b.onclick=()=>{stop();done=false;fin=false;i=+b.dataset.k;left=secs;show();window.scrollTo({top:0,behavior:'smooth'})})}
 function tick(){left--;if(left<=0){left=0;stop();done=true}show()}
 $('#go').onclick=()=>{if(t){stop();show();return}if(fin){fin=false;i=0;left=secs}if(done){done=false;left=secs}if(left<=0)left=secs;show();t=setInterval(tick,1000);show()};
 $('#next').onclick=()=>{if(i<S.steps.length-1){stop();i++;left=secs;done=false;show()}else if(done){stop();logRound();fin=true;done=false;i=0;left=secs;show()}};
 $('#prev').onclick=()=>{if(i>0){stop();i--;left=secs;done=false;fin=false;show()}};
 $('#dur').onchange=e=>{secs=+e.target.value;left=secs;done=false;show()};
 customSelect($('#dur'),true);window.chips=chips;prog();const hm=/step-(\d+)/.exec(location.hash);if(hm)i=Math.min(11,Math.max(0,+hm[1]-1));show();
}
function sources(D){
 $('#app').innerHTML=D.sources.map(s=>'<article class="card reveal" id="'+esc(s.id)+'"><h3>'+esc(s.title)+'</h3><p><i>'+esc(s.author)+'</i></p><span class="tag">'+esc(s.type)+'</span><p><b>Used for:</b> '+esc(s.use)+'</p><p class="src">'+esc(s.notes)+'</p></article>').join('')+'<p class="warn">This site paraphrases and organises practice information for study. It does not claim these ancient texts invented any modern technology. Practice images are AI-generated with the Figma image tool (see media/README.md), and some inside-the-body practices use original diagrams. Generated images can be imperfect; they are visual aids, not form references, and no third-party photos are used. Check an edition and a qualified teacher before practising.</p>';
}
function roadmap(D){
 $('#app').innerHTML=D.roadmap.map(r=>'<article class="card reveal"><h3>'+esc(r.phase)+' <span class="tag">'+esc(r.status)+'</span></h3><ul>'+r.items.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul></article>').join('');
  $('#app').classList.add('timeline');
}
function planner(){
 const K='iks-planner-v1',today=()=>dkey();
 let st;try{st=JSON.parse(localStorage.getItem(K))||{}}catch(e){st={}}
 st.log=st.log||{};st.tasks=st.tasks||['Surya Namaskara (one round)','Sit in a steady asana','One mudra, 2 minutes'];
 const save=()=>{try{localStorage.setItem(K,JSON.stringify(st))}catch(e){}};
 const day=d=>st.log[d]||(st.log[d]={});
 const cnt=k=>Object.values(st.log[k]||{}).filter(Boolean).length;
 let gl;try{gl=JSON.parse(localStorage.getItem('iks-guided-v1'))||{}}catch(e){gl={}}
 function streak(){let n=0,d=new Date();const f=dkey,done=x=>Object.values(st.log[f(x)]||{}).some(Boolean);if(!done(d))d.setDate(d.getDate()-1);while(done(d)){n++;d.setDate(d.getDate()-1)}return n}
 function best(){const ds=Object.keys(st.log).filter(k=>Object.values(st.log[k]).some(Boolean)).sort();let b=0,c=0,p=null;ds.forEach(k=>{const dt=new Date(k);c=p&&(dt-p)/864e5===1?c+1:1;b=Math.max(b,c);p=dt});return b}
 let yr=new Date().getFullYear(),sel=null;
 const MN=['January','February','March','April','May','June','July','August','September','October','November','December'];
 const pad=x=>String(x).padStart(2,'0'),lk=()=>{const t=new Date();return t.getFullYear()+'-'+pad(t.getMonth()+1)+'-'+pad(t.getDate())};
 function yearCal(){
  const tk=lk();let yd=0;let h='<h2>Year at a glance</h2><div class="ynav"><button type="button" class="btn alt" id="yp" aria-label="Previous year">\u2039</button><b id="yl">'+yr+'</b><button type="button" class="btn alt" id="yn" aria-label="Next year">\u203a</button><button type="button" class="btn" id="yt">Today</button></div><div class="ygrid">';
  for(let m=0;m<12;m++){
   const off=new Date(yr,m,1).getDay(),nd=new Date(yr,m+1,0).getDate();
   let md=0;for(let k=1;k<=nd;k++)if(cnt(yr+'-'+pad(m+1)+'-'+pad(k)))md++;yd+=md;
   h+='<section class="ymonth" aria-label="'+MN[m]+' '+yr+'"><h3>'+MN[m]+(md?' <small>Days: '+md+'</small>':'')+'</h3><div class="ydays">'+['S','M','T','W','T','F','S'].map(w=>'<span class="yw">'+w+'</span>').join('')+'<span style="grid-column:span '+off+'"'+(off?'':' hidden')+'></span>';
   for(let k=1;k<=nd;k++){const key=yr+'-'+pad(m+1)+'-'+pad(k),n=cnt(key),dn=n>0;
    h+='<button type="button" class="yd'+(dn?' y l'+Math.min(3,n):'')+(key===tk?' today':'')+(key===sel?' sel':'')+'" data-d="'+key+'" aria-label="'+k+' '+MN[m]+' '+yr+(dn?', Practices: '+n:'')+'">'+k+'</button>'}
   h+='</div></section>'}
  h+='</div><p class="src ysum">'+(yd?'Practice days in '+yr+': '+yd+'. Darker squares mean more practices that day.':'No practice days recorded in '+yr+' yet.')+'</p><div class="ydetail" id="yd" aria-live="polite">'+yearDetail()+'</div>';return h}
 function yearDetail(){
  if(!sel)return '<p class="src">Tap a day to see what was practised.</p>';
  const p=sel.split('-'),L=new Date(+p[0],p[1]-1,+p[2]).toLocaleDateString(document.documentElement.lang||undefined,{weekday:'long',day:'numeric',month:'long',year:'numeric'});
  const done=Object.keys(st.log[sel]||{}).filter(t=>st.log[sel][t]);
  const g=gl[sel];return '<h3>'+esc(L)+'</h3>'+(g?'<p class="src"><span>Guided practice</span> <span>Poses practised: '+g.sessions+'</span> <span>Time in holds: '+(g.seconds>=60?Math.floor(g.seconds/60)+' min ':'')+(g.seconds%60)+' s</span></p>':'')+(done.length?'<ul>'+done.map(t=>'<li>'+esc(t)+'</li>').join('')+'</ul>':'<p class="src">No practices recorded this day.</p>')}
 function yearBind(){
  const go=y=>{yr=y;draw()};
  $('#yp').onclick=()=>go(yr-1);$('#yn').onclick=()=>go(yr+1);$('#yt').onclick=()=>{sel=lk();go(new Date().getFullYear())};
  document.querySelectorAll('.yd').forEach(b=>b.onclick=()=>{sel=b.dataset.d;draw();const e=document.querySelector('.yd.sel');if(e)e.focus()})}
 function draw(){
  const app=$('#app'),d=day(today());
  const cal=yearCal();
  app.innerHTML='<div class="card stats"><div class="stat"><b>'+streak()+'</b>day streak</div><div class="stat"><b>'+best()+'</b>best streak</div><div class="stat"><b>'+st.tasks.filter(t=>d[t]).length+'/'+st.tasks.length+'</b>done today</div>'+(Object.keys(d).filter(k=>d[k]&&!st.tasks.includes(k)).length?'<div class="stat"><b>+'+Object.keys(d).filter(k=>d[k]&&!st.tasks.includes(k)).length+'</b>guided today</div>':'')+'</div><h2>Today</h2><div id="tl"></div><form id="f" class="tools"><input id="nt" type="text" placeholder="Add a practice" aria-label="New practice" style="padding:9px 12px;border:1px solid #cdb27c;border-radius:8px"><button class="btn">Add</button></form>'+cal+'<p><button class="btn alt" id="rs">Reset all data</button></p><p class="src">Saved only in this browser (localStorage). Nothing is sent anywhere.</p>';
  yearBind();
  const tl=$('#tl');st.tasks.forEach((t,k)=>{const r=el('label','task','<input type="checkbox"'+(d[t]?' checked':'')+'> <span style="flex:1">'+esc(t)+'</span><button type="button" class="btn alt" aria-label="Remove '+esc(t)+'">×</button>');
   r.querySelector('input').onchange=e=>{d[t]=e.target.checked;save();draw()};
   r.querySelector('button').onclick=e=>{e.preventDefault();st.tasks.splice(k,1);save();draw()};tl.appendChild(r)});
  $('#f').onsubmit=e=>{e.preventDefault();const v=$('#nt').value.trim();if(v&&!st.tasks.includes(v)){st.tasks.push(v);save();draw()}};
  $('#rs').onclick=()=>{if(confirm('Delete all planner data?')){st={};localStorage.removeItem(K);localStorage.removeItem('iks-guided-v1');gl={};st.log={};st.tasks=['Surya Namaskara (one round)','Sit in a steady asana','One mudra, 2 minutes'];draw()}};
 }
 draw();
}
})();
;(function(){var h=document.head;['polish','home','lightbox','guided','routines','pwa','i18n','a11y'].forEach(function(n){var l=document.createElement('link');l.rel='stylesheet';l.href='css/'+n+'.css';h.appendChild(l);var s=document.createElement('script');s.src='js/'+n+'.js';s.defer=true;document.body.appendChild(s)})})();
