(function(){
var rm=matchMedia('(prefers-reduced-motion: reduce)').matches,box=null,items=[],idx=0,x0=null,last=null;
function build(){box=document.createElement('div');box.className='lb';box.setAttribute('role','dialog');box.setAttribute('aria-modal','true');box.setAttribute('aria-label','Image viewer');box.innerHTML='<button type="button" class="lbx" aria-label="Close">\u00d7</button><button type="button" class="lbp" aria-label="Previous image">\u2039</button><figure><img alt=""><figcaption></figcaption></figure><button type="button" class="lbn" aria-label="Next image">\u203a</button>';document.body.appendChild(box);
box.addEventListener('click',function(e){if(e.target===box||e.target.classList.contains('lbx'))close();else if(e.target.classList.contains('lbp'))go(-1);else if(e.target.classList.contains('lbn'))go(1)});
box.addEventListener('touchstart',function(e){x0=e.touches[0].clientX},{passive:true});
box.addEventListener('touchend',function(e){if(x0===null)return;var d=e.changedTouches[0].clientX-x0;x0=null;if(Math.abs(d)>50)go(d<0?1:-1)});
}
function show(){var it=items[idx],im=box.querySelector('img');im.classList.remove('lbin');void im.offsetWidth;im.src=it.src;im.alt=it.alt;im.classList.add('lbin');box.querySelector('figcaption').textContent=it.cap+(items.length>1?'  ('+(idx+1)+' of '+items.length+')':'');box.classList.toggle('one',items.length<2)}
function go(d){idx=(idx+d+items.length)%items.length;show()}
function open(list,i){if(!box)build();items=list;idx=i;last=document.activeElement;show();box.classList.add('on');document.body.classList.add('lbo');box.querySelector('.lbx').focus()}
function close(){if(!box)return;box.classList.remove('on');document.body.classList.remove('lbo');if(last&&last.focus)try{last.focus()}catch(e){}}
document.addEventListener('keydown',function(e){if(!box||!box.classList.contains('on'))return;if(e.key==='Escape'){e.stopPropagation();e.preventDefault();close()}else if(e.key==='ArrowRight')go(1);else if(e.key==='ArrowLeft')go(-1)},true);
/* gallery main image and surya photo open the viewer */
document.addEventListener('click',function(e){
 var t=e.target;if(!t||t.tagName!=='IMG')return;
 if(t.id==='gm'){e.stopImmediatePropagation();var th=document.querySelectorAll('dialog .gt'),list=[],cur=+(t.dataset.k||0);
  if(th.length){th.forEach(function(b){var im=b.querySelector('img'),sp=b.querySelector('span');list.push({src:im.getAttribute('src'),alt:sp?sp.textContent:'',cap:(document.querySelector('dialog h2')||{textContent:''}).childNodes[0].textContent.trim()+': '+(sp?sp.textContent:'')})})}
  else list.push({src:t.getAttribute('src'),alt:t.alt,cap:t.alt});
  open(list,Math.min(cur,list.length-1))}
 else if(t.id==='pfig'){open([{src:t.getAttribute('src'),alt:t.alt,cap:t.alt}],0)}
},true);
document.addEventListener('mouseover',function(e){var t=e.target;if(t&&t.id==='gm'&&!t.title)t.title='Click to enlarge';});
})();
