/* Routine builder: goal + time + level -> a suggested sequence of practices. */
(function(){
if(document.body.dataset.page!=='routines')return;
var D=window.IKS_DATA;var app=document.getElementById('app');
function go(D){
var all=D.asanas.concat(D.mudras);
var GOALS=[['calm','Calm the mind'],['focus','Focus and clarity'],['flexibility','Flexibility'],['strength','Strength'],['posture','Posture'],['balance','Balance'],['breathwork','Breath work'],['relax','Deep relaxation'],['dance','Dance and expression']];
var LV=['Beginner','Intermediate','Advanced'];
var st={goal:'calm',min:10,level:'Beginner'};
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
var ORDER={open:0,main:1,dance:1,close:2};
function build(){
 var max=LV.indexOf(st.level),budget=st.min*60,setup=25;
 var pool=all.filter(function(p){return p.goals.indexOf(st.goal)>-1&&LV.indexOf(p.level||'Beginner')<=max});
 if(!pool.length)return[];
 function cost(p){return p.hold+setup}
 // always frame with an opening and a closing practice where available
 var open=all.filter(function(p){return p.phase==='open'&&LV.indexOf(p.level||'Beginner')<=max&&p.goals.indexOf(st.goal)>-1})[0]||all.filter(function(p){return p.phase==='open'&&LV.indexOf(p.level||'Beginner')<=max})[0];
 var close=all.filter(function(p){return p.phase==='close'&&LV.indexOf(p.level||'Beginner')<=max&&p.goals.indexOf(st.goal)>-1})[0]||all.filter(function(p){return p.phase==='close'&&LV.indexOf(p.level||'Beginner')<=max})[0];
 var out=[],used=0;
 if(open){out.push(open);used+=cost(open)}
 var reserve=close?cost(close):0;
 var mids=pool.filter(function(p){return p!==open&&p!==close}).sort(function(a,b){return(ORDER[a.phase]-ORDER[b.phase])||a.name.localeCompare(b.name)});
 mids.forEach(function(p){if(used+cost(p)+reserve<=budget){out.push(p);used+=cost(p)}});
 if(close&&out.indexOf(close)<0){out.push(close);used+=cost(close)}
 out.sort(function(a,b){return(ORDER[a.phase]-ORDER[b.phase])});
 return out}
function render(){
 var list=build(),tot=list.reduce(function(s,p){return s+p.hold+25},0);
 var gl=GOALS.map(function(g){return'<button type="button" class="rchip'+(st.goal===g[0]?' on':'')+'" data-g="'+g[0]+'" aria-pressed="'+(st.goal===g[0])+'">'+g[1]+'</button>'}).join('');
 var tm=[5,10,15,20].map(function(m){return'<button type="button" class="rchip'+(st.min===m?' on':'')+'" data-m="'+m+'" aria-pressed="'+(st.min===m)+'">'+m+' min</button>'}).join('');
 var lv=LV.map(function(l){return'<button type="button" class="rchip'+(st.level===l?' on':'')+'" data-l="'+l+'" aria-pressed="'+(st.level===l)+'">'+l+'</button>'}).join('');
 app.innerHTML='<section class="rb"><div class="rb-ctl"><h3>Your goal</h3><div class="rchips">'+gl+'</div><h3>Time available</h3><div class="rchips">'+tm+'</div><h3>Experience</h3><div class="rchips">'+lv+'</div></div>'+
 '<div class="rb-out"><h2>Suggested routine</h2>'+(list.length?'<p class="muted">'+list.length+' practices, about '+Math.round(tot/60)+' minutes including set-up.</p><ol class="rb-list">'+list.map(function(p){return'<li><img src="'+String(p.media).replace(/^media\/photos\//,'media/thumbs/')+'" alt="" loading="lazy" decoding="async"><div><b>'+esc(p.name)+'</b> <span class="dev">'+esc(p.dev||'')+'</span><br><small>'+esc(p.meaning||'')+' · hold '+p.hold+' s</small></div></li>'}).join('')+'</ol><button type="button" class="btn" id="rb-go">Start routine</button>':'<p>No practices match. Try another goal or level.</p>')+'<p class="muted rb-note">Suggestions only, not medical advice. Each practice lists who should avoid it.</p></div></section>';
 app.querySelectorAll('[data-g]').forEach(function(b){b.onclick=function(){st.goal=b.dataset.g;render()}});
 app.querySelectorAll('[data-m]').forEach(function(b){b.onclick=function(){st.min=+b.dataset.m;render()}});
 app.querySelectorAll('[data-l]').forEach(function(b){b.onclick=function(){st.level=b.dataset.l;render()}});
 var g=document.getElementById('rb-go');if(g)g.onclick=function(){window.IKSGuide&&window.IKSGuide.open(list)};
}
render()}
function wait(){if(window.IKS_DATA)go(window.IKS_DATA);else fetch('data/asanas.json').then(function(r){return r.json()}).then(function(a){return fetch('data/mudras.json').then(function(r){return r.json()}).then(function(m){go({asanas:a,mudras:m})})})}
wait();
})();
