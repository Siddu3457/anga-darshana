(function(){
var rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
var $=function(s,r){return(r||document).querySelector(s)};
/* favicon */
if(!$('link[rel=icon]')){var f=document.createElement('link');f.rel='icon';f.href="data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="-50 -50 100 100"><rect x="-50" y="-50" width="100" height="100" rx="22" fill="#6b1f2a"/><circle r="13" fill="#f29a2e"/>'+Array.from({length:8},function(_,i){return '<path transform="rotate('+i*45+')" d="M-6 -17 L0 -42 L6 -17Z" fill="#e9b949"/>'}).join('')+'</svg>');document.head.appendChild(f)}
var tc=document.createElement('meta');tc.name='theme-color';tc.content='#6b1f2a';document.head.appendChild(tc);
/* scroll progress + hero parallax */
var bar=document.createElement('div');bar.className='sprogress';document.body.appendChild(bar);
var hero=$('.hero'),tick=false;
function sc(){tick=false;var h=document.documentElement,p=h.scrollTop/Math.max(1,h.scrollHeight-h.clientHeight);bar.style.transform='scaleX('+p+')';if(hero&&!rm){var m=hero.querySelector('.mand');if(m)m.style.translate='0 '+Math.min(60,h.scrollTop*.15)+'px'}}
addEventListener('scroll',function(){if(!tick){tick=true;requestAnimationFrame(sc)}},{passive:true});sc();
/* page transition on internal links */
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href]');if(!a||rm||e.ctrlKey||e.metaKey||e.shiftKey||a.target)return;var h=a.getAttribute('href');if(!h||h[0]==='#'||/^(https?:|mailto:)/.test(h))return;e.preventDefault();document.body.classList.add('leaving');setTimeout(function(){location.href=a.href},170)});
addEventListener('pageshow',function(){document.body.classList.remove('leaving')});
/* ripple */
document.addEventListener('pointerdown',function(e){var b=e.target.closest&&e.target.closest('.btn,.tabs button,.step12');if(!b||rm)return;var r=b.getBoundingClientRect(),s=Math.max(r.width,r.height),i=document.createElement('span');i.className='rip';i.style.cssText='width:'+s+'px;height:'+s+'px;left:'+(e.clientX-r.left-s/2)+'px;top:'+(e.clientY-r.top-s/2)+'px';b.appendChild(i);setTimeout(function(){i.remove()},650)});
/* images: lazy and shimmer */
function img(i){if(i.dataset.pl)return;i.dataset.pl=1;if(!i.closest('dialog')&&!i.hasAttribute('loading'))i.loading='lazy';if(i.complete&&i.naturalWidth)return;i.classList.add('shim');var d=function(){i.classList.remove('shim');i.classList.add('ld')};i.addEventListener('load',d,{once:true});i.addEventListener('error',function(){i.classList.remove('shim')},{once:true})}
function scan(n){(n.querySelectorAll?n.querySelectorAll('img'):[]).forEach(img);if(n.tagName==='IMG')img(n)}
/* dialog close animation */
var oc=HTMLDialogElement.prototype.close;HTMLDialogElement.prototype.close=function(r){var d=this;if(rm||!d.open||d.classList.contains('closing'))return oc.call(d,r);d.classList.add('closing');setTimeout(function(){d.classList.remove('closing');oc.call(d,r)},190)};
/* counters */
function count(el){var t=parseInt(el.textContent,10);if(rm||isNaN(t)||t<1||el.dataset.c==t)return;el.dataset.c=t;var s=performance.now();(function f(n){var p=Math.min(1,(n-s)/700);el.textContent=Math.round(t*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(f)})(s)}
/* observe */
var lastPose='',swapT;
function obs(){
 new MutationObserver(function(ms){ms.forEach(function(m){
  m.addedNodes.forEach(function(n){if(n.nodeType===1){scan(n);n.querySelectorAll&&n.querySelectorAll('.stats b,.cnt').forEach(count);if(n.matches&&n.matches('.stats b'))count(n)}});
  if(m.type==='attributes'&&m.target.id==='gm'&&m.attributeName==='src'){var g=m.target;g.classList.remove('fx');void g.offsetWidth;g.classList.add('fx')}
  if(m.type==='characterData'||m.type==='childList'){var t=m.target.nodeType===3?m.target.parentNode:m.target;if(t&&t.id==='pose'&&t.textContent!==lastPose){lastPose=t.textContent;var li=$('.lesson .linfo'),pf=$('#pfig');if(li&&!rm){li.classList.remove('swap');if(pf)pf.classList.remove('swap');void li.offsetWidth;li.classList.add('swap');if(pf)pf.classList.add('swap')}}
   if(t&&t.id==='br'){var L=$('.lesson');if(L)L.dataset.breath=/inhale/i.test(t.textContent)?'inhale':/exhale/i.test(t.textContent)?'exhale':'hold'}
   if(t&&t.id==='go'){var L2=$('.lesson');if(L2)L2.dataset.run=/pause/i.test(t.textContent)?'on':'off'}}
 })}).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['src'],characterData:true});
}
function start(){scan(document.body);document.querySelectorAll('.stats b,.cnt').forEach(count);obs()}
if(document.readyState==='complete')start();else addEventListener('load',start);
})();
