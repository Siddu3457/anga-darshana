/* Keeps the current page's link visible in the scrollable top-bar menu on phones. */
(function(){
function go(){var a=document.querySelector('header.site nav a[aria-current]'),n=a&&a.parentNode;if(!n||n.scrollWidth<=n.clientWidth)return;n.scrollLeft=a.offsetLeft-(n.clientWidth-a.offsetWidth)/2}
addEventListener('load',go);addEventListener('resize',go);
})();
