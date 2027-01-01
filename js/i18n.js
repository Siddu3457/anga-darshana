/* Language switcher. English strings are the keys. Sanskrit (Devanagari) text is never in the
   dictionaries, so it is never touched. Dictionaries load on demand from js/lang/<code>.js. */
(function(){
var LANGS=[['en','English'],['hi','\u0939\u093f\u0928\u094d\u0926\u0940'],['kn','\u0c95\u0ca8\u0ccd\u0ca8\u0ca1'],['ta','\u0ba4\u0bae\u0bbf\u0bb4\u0bcd'],['te','\u0c24\u0c46\u0c32\u0c41\u0c17\u0c41'],['mr','\u092e\u0930\u093e\u0920\u0940'],['bn','\u09ac\u09be\u0982\u09b2\u09be'],['gu','\u0a97\u0ac1\u0a9c\u0ab0\u0abe\u0aa4\u0ac0'],['ml','\u0d2e\u0d32\u0d2f\u0d3e\u0d33\u0d02'],['es','Espa\u00f1ol'],['fr','Fran\u00e7ais']];
var K='iks-lang',lang='en',dict={},pats=[],busy=false,missing={};
window.IKS_LANG=window.IKS_LANG||{};
try{var s=localStorage.getItem(K);if(s&&LANGS.some(function(l){return l[0]===s}))lang=s}catch(e){}
var ATTRS=['placeholder','aria-label','title','alt'];
function mk(d){dict=d||{};pats=[];Object.keys(dict).forEach(function(k){if(k.indexOf('{}')>-1){var re=k.replace(/[.*+?^$()|[\]\\]/g,'\\$&').replace(/\{\}/g,'(.+?)');pats.push([new RegExp('^'+re+'$'),dict[k],k.replace(/\{\}/g,'').length])}});pats.sort(function(a,b){return b[2]-a[2]})}
function tr(str){
 if(lang==='en'||!str)return str;
 var m=/^(\s*)([\s\S]*?)(\s*)$/.exec(str),core=m[2];if(!core)return str;
 var hit=dict[core];
 if(hit===undefined){for(var i=0;i<pats.length;i++){var r=pats[i][0].exec(core);if(r){var n=0;hit=pats[i][1].replace(/\{(\d?)\}/g,function(m0,d){var j=d?+d:++n;return tr(r[j])||r[j]});break}}}
 if(hit===undefined){var my=/^([A-Z][a-z]+) (\d{4})$/.exec(core);if(my&&dict[my[1]])hit=dict[my[1]]+' '+my[2]}
 if(hit===undefined){var d=/^(\d{1,2}) ([A-Z][a-z]+) (\d{4})(?:, (.*))?$/.exec(core);if(d&&dict[d[2]]){hit=d[1]+' '+dict[d[2]]+' '+d[3]+(d[4]?', '+tr(d[4]):'')}}
 if(hit===undefined){if(/[A-Za-z]{3}/.test(core)&&!/[\u0900-\u0dff]/.test(core))missing[core]=1;return str}
 return m[1]+hit+m[3]}
function doText(n){
 var p=n.parentNode;if(!p||/^(SCRIPT|STYLE|TEXTAREA|NOSCRIPT)$/.test(p.nodeName)||(p.closest&&p.closest('[data-notr]')))return;
 if(n.__t===undefined||n.data!==n.__t)n.__o=n.data;
 var t=tr(n.__o);n.__t=t;if(n.data!==t)n.data=t}
function doEl(e){
 if(e.closest&&e.closest('[data-notr]'))return;
 ATTRS.forEach(function(a){if(!e.hasAttribute||!e.hasAttribute(a))return;var k='__o_'+a,cur=e.getAttribute(a);
  if(e[k]===undefined||cur!==e['__t_'+a])e[k]=cur;var t=tr(e[k]);e['__t_'+a]=t;if(cur!==t)e.setAttribute(a,t)})}
function walk(root){
 if(root.nodeType===3){doText(root);return}
 if(root.nodeType!==1)return;
 doEl(root);
 var w=document.createTreeWalker(root,NodeFilter.SHOW_ELEMENT|NodeFilter.SHOW_TEXT,null),n;
 while((n=w.nextNode())){if(n.nodeType===3)doText(n);else doEl(n)}}
function title(){if(document.__to===undefined||document.title!==document.__tt)document.__to=document.title;var t=tr(document.__to);document.__tt=t;if(document.title!==t)document.title=t}
function all(){busy=true;try{walk(document.body);title();notice()}finally{busy=false}}
function notice(){
 var f=document.querySelector('footer');if(!f)return;var e=document.getElementById('i18n-note');
 if(lang==='en'){if(e)e.remove();return}
 if(!e){e=document.createElement('p');e.id='i18n-note';e.className='i18n-note';f.appendChild(e)}
 var msg=dict['Translations are machine-generated and may contain mistakes. Sanskrit names and verses are unchanged.']||'Translations are machine-generated and may contain mistakes.';
 if(e.textContent!==msg)e.textContent=msg;e.__t=msg;e.__o=msg}
var mo=new MutationObserver(function(ms){
 if(busy||lang==='en')return;busy=true;
 try{ms.forEach(function(m){if(m.type==='childList')m.addedNodes.forEach(function(n){walk(n)});else if(m.type==='characterData')doText(m.target);else if(m.type==='attributes')doEl(m.target)});title()}finally{busy=false}});
function observe(){mo.observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:ATTRS})}
function load(code,cb){
 if(code==='en'||window.IKS_LANG[code])return cb();
 var s=document.createElement('script');s.src='js/lang/'+code+'.js';s.onload=cb;s.onerror=cb;document.head.appendChild(s)}
function apply(code){
 load(code,function(){lang=code;mk(window.IKS_LANG[code]);document.documentElement.lang=code;
  try{localStorage.setItem(K,code)}catch(e){}
  all();var sel=document.getElementById('langsel');if(sel){sel.value=code;if(sel._sync)sel._sync()}
  try{document.dispatchEvent(new CustomEvent('iks-lang',{detail:code}))}catch(e){}})}
function menu(){
 var nav=document.querySelector('header.site .bar');if(!nav||document.getElementById('langsel'))return;
 var w=document.createElement('div');w.className='lang';w.setAttribute('data-notr','');
 var sel=document.createElement('select');sel.id='langsel';sel.setAttribute('aria-label','Language');sel.title='Language';
 LANGS.forEach(function(l){var o=document.createElement('option');o.value=l[0];o.textContent=l[1];sel.appendChild(o)});
 sel.value=lang;sel.onchange=function(){apply(sel.value)};w.appendChild(sel);nav.appendChild(w);if(window.IKS_customSelect){window.IKS_customSelect(sel);sel.parentNode.classList.add('cs-lang')}}
window.IKSI18N={apply:apply,missing:function(){return Object.keys(missing)},langs:LANGS,tr:tr};
function init(){menu();observe();if(lang!=='en')apply(lang)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
