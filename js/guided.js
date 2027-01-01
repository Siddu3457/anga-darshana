/* Guided practice mode: set-up steps, a timed hold with a breath pacer, and a progress log. */
(function(){
var rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
var $=function(s,r){return(r||document).querySelector(s)};
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function dkey(d){d=d||new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
var GK='iks-guided-v1',PK='iks-planner-v1';
function jget(k,f){try{return JSON.parse(localStorage.getItem(k))||f}catch(e){return f}}
function logDone(p,secs){
 try{var g=jget(GK,{});var t=dkey();g[t]=g[t]||{sessions:0,seconds:0,items:[]};g[t].sessions++;g[t].seconds+=secs;g[t].items.push(p.name);localStorage.setItem(GK,JSON.stringify(g));
 var P=jget(PK,{});P.log=P.log||{};var d=P.log[t]=P.log[t]||{};d['Guided: '+p.name]=true;localStorage.setItem(PK,JSON.stringify(P))}catch(e){}
}
var box,S;
function build(){
 box=document.createElement('div');box.className='gp';box.setAttribute('role','dialog');box.setAttribute('aria-modal','true');box.setAttribute('aria-label','Guided practice');
 box.innerHTML='<div class="gp-in"><button type="button" class="gp-x" aria-label="Close guided practice">\u00d7</button><div class="gp-img"><img alt=""></div><div class="gp-body"><div class="gp-top"><span class="gp-count"></span><div class="gp-bar"><i></i></div></div><h2 class="gp-name"></h2><div class="gp-dev dev"></div><div class="gp-stage" aria-live="polite"></div><div class="gp-btns"></div></div></div>';
 document.body.appendChild(box);
 box.querySelector('.gp-x').onclick=close;
 box.addEventListener('click',function(e){if(e.target===box)close()});
}
function close(){stopT();if(box){box.classList.remove('on');document.body.classList.remove('lbo')}}
document.addEventListener('keydown',function(e){if(box&&box.classList.contains('on')&&e.key==='Escape'){e.stopPropagation();close()}},true);
var T=null;function stopT(){if(T){clearInterval(T);T=null}}
function btns(list){var b=$('.gp-btns',box);b.innerHTML='';list.forEach(function(x){var e=document.createElement('button');e.type='button';e.className='btn'+(x.alt?' alt':'');e.textContent=x.t;e.onclick=x.f;b.appendChild(e)});var f=b.querySelector('.btn:not(.alt)')||b.querySelector('.btn');if(f)f.focus()}
function head(){
 var p=S.list[S.i];$('.gp-name',box).textContent=p.name;$('.gp-dev',box).textContent=p.dev||'';
 var im=$('.gp-img img',box);im.src=p.media;im.alt=p.name;im.onerror=function(){if(p.drawing&&im.dataset.f!=p.drawing){im.dataset.f=p.drawing;im.src=p.drawing}};
 $('.gp-count',box).textContent=(S.list.length>1?'Pose '+(S.i+1)+' of '+S.list.length:'Guided practice');
 $('.gp-bar i',box).style.width=(S.i/S.list.length*100)+'%'}
function setup(){
 stopT();head();var p=S.list[S.i],n=p.steps.length,k=S.k;
 var warn=(p.contra&&p.contra.length)?'<p class="gp-warn"><b>Before you begin:</b> <span>'+esc(p.contra[0])+'.</span> <span>Not medical advice. Stop if anything hurts.</span></p>':'';
 $('.gp-stage',box).innerHTML='<div class="gp-step"><span class="gp-sn">Step '+(k+1)+' of '+n+'</span><p class="gp-st">'+esc(p.steps[k])+'</p></div>'+(k===0?warn:'');
 var b=[];
 if(k>0)b.push({t:'Back',alt:1,f:function(){S.k--;setup()}});
 if(k<n-1)b.push({t:'Next step',f:function(){S.k++;setup()}});
 else b.push({t:'Begin hold ('+p.hold+' s)',f:function(){hold()}});
 b.push({t:'Skip pose',alt:1,f:next});
 btns(b)}
function snd(){if(!S.sound)return;try{var a=new (window.AudioContext||window.webkitAudioContext)(),o=a.createOscillator(),g=a.createGain();o.frequency.value=528;o.connect(g);g.connect(a.destination);g.gain.setValueAtTime(.001,a.currentTime);g.gain.exponentialRampToValueAtTime(.2,a.currentTime+.05);g.gain.exponentialRampToValueAtTime(.001,a.currentTime+1.4);o.start();o.stop(a.currentTime+1.5)}catch(e){}}
function hold(){
 stopT();head();var p=S.list[S.i],total=p.hold*1000,el=0,last=performance.now(),run=true,C=2*Math.PI*52;
 $('.gp-stage',box).innerHTML='<div class="gp-hold"><div class="gp-ring"><svg viewBox="0 0 120 120"><circle class="bg" cx="60" cy="60" r="52"/><circle class="fg" cx="60" cy="60" r="52" stroke-dasharray="'+C+'" stroke-dashoffset="0"/></svg><div class="gp-orb"></div><div class="gp-clock">'+p.hold+'</div></div><div class="gp-breath"><b class="gp-bl">Breathe in</b><span class="gp-bn">Breath 1</span></div><p class="gp-hint">Breathe in for 4, out for 6. Hold the pose softly.</p></div>';
 var fg=$('.fg',box),clock=$('.gp-clock',box),bl=$('.gp-bl',box),bn=$('.gp-bn',box),orb=$('.gp-orb',box),lastPh=-1,pb=$('.gp-btns .btn',box);
 function tick(){
  var now=performance.now();if(run)el+=now-last;last=now;
  var left=Math.max(0,total-el);clock.textContent=Math.ceil(left/1000);fg.style.strokeDashoffset=C*(el/total);
  var c=el%10000,ph=c<4000?0:1;bn.textContent='Breath '+(Math.floor(el/10000)+1);
  if(ph!==lastPh){lastPh=ph;bl.textContent=ph?'Breathe out':'Breathe in';orb.style.transition=rm?'none':'transform '+(ph?6:4)+'s ease-in-out';orb.style.transform='scale('+(ph?.55:1)+')'}
  if(left<=0){stopT();snd();finishPose(Math.round(total/1000))}}
 orb.style.transform='scale(.55)';setTimeout(function(){tick()},30);
 T=setInterval(tick,100);
 btns([{t:'Pause',f:function(){run=!run;last=performance.now();this.textContent=run?'Pause':'Resume';orb.style.animationPlayState=run?'running':'paused'}},{t:'Back to steps',alt:1,f:function(){S.k=0;setup()}},{t:'Skip hold',alt:1,f:function(){stopT();finishPose(Math.round(el/1000))}}]);
}
function finishPose(secs){
 var p=S.list[S.i];if(secs>=5){logDone(p,secs);S.secs+=secs;S.done++}
 head();var more=S.i<S.list.length-1;
 $('.gp-stage',box).innerHTML='<div class="gp-done"><div class="gp-tick">\u2713</div><p class="gp-st"><span>'+(secs>=5?'Well done.':'Pose skipped.')+'</span> <span>Release gently and take a natural breath.</span></p>'+(more?'<p class="gp-next">Next: <b>'+esc(S.list[S.i+1].name)+'</b></p>':'')+'</div>';
 btns(more?[{t:'Next pose',f:function(){S.i++;S.k=0;setup()}},{t:'Stop here',alt:1,f:summary}]:[{t:'Finish',f:summary}]);
}
function next(){if(S.i<S.list.length-1){S.i++;S.k=0;setup()}else summary()}
function summary(){
 stopT();$('.gp-bar i',box).style.width='100%';$('.gp-count',box).textContent='All done';
 $('.gp-name',box).textContent=S.done?'Practice complete':'Session ended';$('.gp-dev',box).textContent='';
 var m=Math.floor(S.secs/60),s=S.secs%60;
 $('.gp-stage',box).innerHTML='<div class="gp-done"><div class="gp-tick">\u2713</div><p class="gp-st">'+(S.done?'<span>Poses practised: '+S.done+'</span> <span>Time in holds: '+(m?m+' min ':'')+s+' s</span>':'No poses were completed this time.')+'</p>'+(S.done?'<p class="gp-next">Saved to your planner for today. It will show on the year calendar.</p>':'')+'</div>';
 btns([{t:'Close',f:close},{t:'Open planner',alt:1,f:function(){location.href='planner.html'}}]);
}
function open(list,opts){
 list=(list||[]).filter(function(p){return p&&p.steps&&p.steps.length});if(!list.length)return;
 if(!box)build();
 var snd=false;try{snd=localStorage.getItem('iks-sound')==='1'}catch(e){}
 S={list:list,i:0,k:0,secs:0,done:0,sound:snd};
 box.classList.add('on');document.body.classList.add('lbo');
 var tg=$('.gp-tg',box);if(!tg){tg=document.createElement('label');tg.className='gp-tg';tg.innerHTML='<input type="checkbox"> Sound at the end of a hold';$('.gp-top',box).appendChild(tg)}
 var cb=tg.querySelector('input');cb.checked=snd;cb.onchange=function(){S.sound=cb.checked;try{localStorage.setItem('iks-sound',cb.checked?'1':'0')}catch(e){}};
 setup();
}
window.IKSGuide={open:open,close:close};
})();
