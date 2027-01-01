/* Light / dark theme. Loaded in <head> so the theme is set before first paint.
   Saved choice wins; otherwise the system preference is followed (and tracked live). */
(function(){
var K='iks-theme',root=document.documentElement,mq=matchMedia('(prefers-color-scheme: dark)');
function saved(){try{var s=localStorage.getItem(K);return s==='dark'||s==='light'?s:null}catch(e){return null}}
function cur(){return saved()||(mq.matches?'dark':'light')}
function paint(){
 var t=cur();root.setAttribute('data-theme',t);
 var m=document.querySelector('meta[name=theme-color]');if(m)m.content=t==='dark'?'#2a0a10':'#6b1f2a';
 var b=document.getElementById('themebtn');
 if(b){var d=t==='dark';b.setAttribute('aria-pressed',d?'true':'false');b.setAttribute('aria-label',d?'Switch to light theme':'Switch to dark theme');b.title=d?'Switch to light theme':'Switch to dark theme'}}
paint();
var ICON='<svg class="ti-sun" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.6M12 18.9v2.6M2.5 12h2.6M18.9 12h2.6M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M18.7 5.3l-1.8 1.8M7.1 16.9l-1.8 1.8"/></svg><svg class="ti-moon" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M20.5 14.6A8.6 8.6 0 0 1 9.4 3.5a.7.7 0 0 0-.9-.9A9.6 9.6 0 1 0 21.4 15.5a.7.7 0 0 0-.9-.9z"/></svg>';
function mount(force){
 var bar=document.querySelector('header.site .bar');if(!bar)return false;
 var host=bar.querySelector('.lang');if(!host&&!force)return false;
 if(document.getElementById('themebtn'))return true;
 var b=document.createElement('button');b.type='button';b.id='themebtn';b.className='themebtn';b.setAttribute('data-notr','');b.innerHTML=ICON;
 b.onclick=function(){var n=cur()==='dark'?'light':'dark';try{localStorage.setItem(K,n)}catch(e){}paint()};
 (host||bar).appendChild(b);paint();return true}
function init(){
 if(mount())return;
 var mo=new MutationObserver(function(){if(mount())mo.disconnect()});
 mo.observe(document.body||root,{childList:true,subtree:true});
 addEventListener('load',function(){setTimeout(function(){mount(true);mo.disconnect()},1500)})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
(mq.addEventListener?mq.addEventListener('change',function(){if(!saved())paint()}):mq.addListener(function(){if(!saved())paint()}));
addEventListener('load',function(){setTimeout(paint,0)});
addEventListener('storage',function(e){if(e.key===K)paint()});
})();
