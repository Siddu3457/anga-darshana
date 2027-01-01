/* Offline install: manifest, theme colour and service worker (http/https only). */
(function(){
var h=document.head;
function add(t,a){var e=document.createElement(t);for(var k in a)e.setAttribute(k,a[k]);h.appendChild(e)}
if(!document.querySelector('link[rel=manifest]'))add('link',{rel:'manifest',href:'manifest.webmanifest'});
if(!document.querySelector('meta[name=theme-color]'))add('meta',{name:'theme-color',content:'#6b1f2a'});
add('link',{rel:'apple-touch-icon',href:'icons/icon-192.png'});
if('serviceWorker' in navigator&&/^https?:$/.test(location.protocol)){
 addEventListener('load',function(){navigator.serviceWorker.register('sw.js').catch(function(){})})}
})();
