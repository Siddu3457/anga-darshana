/* Accessibility helpers: heading levels, dialog names, focus handling for the guided player and image viewer. */
(function(){
var n=0,timer=null,trigger=null;
function headings(){
 var prev=0;
 document.querySelectorAll('h1,h2,h3,h4,h5,h6').forEach(function(h){
  if(h.closest('[aria-hidden="true"]'))return;
  var l=+h.tagName.charAt(1),eff=(prev&&l>prev+1)?prev+1:l;
  if(eff!==l){if(h.getAttribute('aria-level')!==String(eff))h.setAttribute('aria-level',eff)}
  else if(h.hasAttribute('aria-level')&&h.__a11y)h.removeAttribute('aria-level');
  h.__a11y=eff!==l;prev=eff})}
function names(){
 document.querySelectorAll('dialog').forEach(function(d){
  var h=d.querySelector('h2');if(!h)return;if(!h.id)h.id='dlg-h-'+(++n);
  if(d.getAttribute('aria-labelledby')!==h.id)d.setAttribute('aria-labelledby',h.id)});
 document.querySelectorAll('.gp-clock').forEach(function(c){c.setAttribute('aria-hidden','true')})}
function pass(){timer=null;headings();names()}
function later(){if(!timer)timer=setTimeout(pass,120)}
function init(){
 pass();
 new MutationObserver(function(ms){
  for(var i=0;i<ms.length;i++){var m=ms[i];
   if(m.type==='childList'){later();break}
   if(m.type==='attributes'&&m.target.matches&&m.target.matches('.gp,.lb')){modal(m.target,m.oldValue)}}
 }).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['class'],attributeOldValue:true})}
/* remember what opened a modal, and give focus back when it closes */
document.addEventListener('click',function(e){var t=e.target.closest&&e.target.closest('button,a,[tabindex]');if(t)trigger=t},true);
document.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){var t=e.target.closest&&e.target.closest('button,a,[tabindex]');if(t)trigger=t}},true);
function modal(el,old){
 var was=/(^|\s)on(\s|$)/.test(old||''),now=el.classList.contains('on');
 if(now&&!was)el.__ret=trigger;
 else if(!now&&was){var r=el.__ret;el.__ret=null;if(r&&document.contains(r)&&r.focus)try{r.focus()}catch(x){}}}
/* keep Tab inside an open guided player or image viewer */
document.addEventListener('keydown',function(e){
 if(e.key!=='Tab')return;
 var m=document.querySelector('.gp.on,.lb.on');if(!m)return;
 var f=Array.prototype.filter.call(m.querySelectorAll('button,input,select,textarea,a[href],[tabindex]:not([tabindex="-1"])'),function(x){return !x.disabled&&x.offsetParent!==null});
 if(!f.length){e.preventDefault();return}
 var first=f[0],last=f[f.length-1],a=document.activeElement;
 if(!m.contains(a)){e.preventDefault();first.focus()}
 else if(e.shiftKey&&a===first){e.preventDefault();last.focus()}
 else if(!e.shiftKey&&a===last){e.preventDefault();first.focus()}},true);
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
