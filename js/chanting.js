/* Chanting page: traditional mantras, 108-bead mala counter, timer and synthetic-speech playback.
   English UI strings are the i18n keys. Devanagari and transliteration carry data-notr so they are never translated. */
(function(){
if(document.body.dataset.page!=='chanting')return;
var C=[
{id:'om',name:'Om (Pranava)',dev:'ॐ',tr:'Oṃ (Aum)',
 meaning:'The primal sound, said to hold the whole of existence. Yoga Sutras 1.27 calls it the word for Ishvara, and 1.28 says to repeat it and dwell on its meaning.',
 when:'At the start and end of practice, or as a quiet focus in meditation.',
 how:'Breathe in deeply, then chant A, U and M in one long exhale, letting the sound end in a soft hum.',
 src:'Mandukya Upanishad 1; Yoga Sutras 1.27 to 1.28 (numbering varies by edition)',reps:'3, 9 or 108 times',say:'ओम्'},
{id:'gayatri',name:'Gayatri Mantra',dev:'ॐ भूर्भुवः स्वः ।\nतत्सवितुर्वरेण्यं ।\nभर्गो देवस्य धीमहि ।\nधियो यो नः प्रचोदयात् ॥',
 tr:'Oṃ bhūr bhuvaḥ svaḥ\ntat savitur vareṇyaṃ\nbhargo devasya dhīmahi\ndhiyo yo naḥ pracodayāt',
 meaning:'We meditate on the radiant light of the divine sun; may it inspire our understanding.',
 when:'Traditionally at dawn, and at noon and dusk.',
 how:'Sit upright facing east if you can, chant slowly at an even pace, and pause briefly at the end of each line.',
 src:'Rig Veda 3.62.10',reps:'3, 9 or 108 times'},
{id:'mrityunjaya',name:'Maha Mrityunjaya Mantra',dev:'ॐ त्र्यम्बकं यजामहे सुगन्धिं पुष्टिवर्धनम् ।\nउर्वारुकमिव बन्धनान्मृत्योर्मुक्षीय माऽमृतात् ॥',
 tr:'Oṃ tryambakaṃ yajāmahe sugandhiṃ puṣṭi-vardhanam\nurvārukam iva bandhanān mṛtyor mukṣīya mā\'mṛtāt',
 meaning:'We worship the three-eyed one, fragrant and nourishing. Like a ripe cucumber from its stem, may we be freed from death, not from immortality.',
 when:'In the morning, or at times of illness or worry, for oneself or for others.',
 how:'Chant steadily and calmly, with a relaxed jaw and even breath.',
 src:'Rig Veda 7.59.12 (also Yajur Veda)',reps:'9, 27 or 108 times'},
{id:'shanti-saha',name:'Shanti Mantra: Saha Navavatu',dev:'ॐ सह नाववतु ।\nसह नौ भुनक्तु ।\nसह वीर्यं करवावहै ।\nतेजस्वि नावधीतमस्तु मा विद्विषावहै ।\nॐ शान्तिः शान्तिः शान्तिः ॥',
 tr:'Oṃ saha nāv avatu\nsaha nau bhunaktu\nsaha vīryaṃ karavāvahai\ntejasvi nāv adhītam astu mā vidviṣāvahai\nOṃ śāntiḥ śāntiḥ śāntiḥ',
 meaning:'May we be protected together, nourished together, and work together with energy. May our learning be bright, and may we never quarrel. Peace, peace, peace.',
 when:'Before study or group practice, to set a shared, peaceful intention.',
 how:'Chant gently, together if with others, and let the last three words of peace fade softly.',
 src:'Taittiriya Upanishad (Brahmananda Valli invocation); also Katha Upanishad. Numbering varies by edition.',reps:'1 to 3 times'},
{id:'shanti-purna',name:'Shanti Mantra: Purnamadah',dev:'ॐ पूर्णमदः पूर्णमिदं पूर्णात्पूर्णमुदच्यते ।\nपूर्णस्य पूर्णमादाय पूर्णमेवावशिष्यते ॥\nॐ शान्तिः शान्तिः शान्तिः ॥',
 tr:'Oṃ pūrṇam adaḥ pūrṇam idaṃ pūrṇāt pūrṇam udacyate\npūrṇasya pūrṇam ādāya pūrṇam evāvaśiṣyate\nOṃ śāntiḥ śāntiḥ śāntiḥ',
 meaning:'That is whole, this is whole; from the whole the whole arises. Take the whole from the whole, and the whole remains. Peace, peace, peace.',
 when:'At the close of practice or study, and before meals in some traditions.',
 how:'Chant slowly, giving each repeated word of wholeness equal weight.',
 src:'Isha Upanishad, invocation (also Brihadaranyaka Upanishad 5.1.1)',reps:'1 to 3 times'},
{id:'asato',name:'Asato Ma Sad Gamaya',dev:'ॐ असतो मा सद्गमय ।\nतमसो मा ज्योतिर्गमय ।\nमृत्योर्मा अमृतं गमय ।\nॐ शान्तिः शान्तिः शान्तिः ॥',
 tr:'Oṃ asato mā sad gamaya\ntamaso mā jyotir gamaya\nmṛtyor mā amṛtaṃ gamaya\nOṃ śāntiḥ śāntiḥ śāntiḥ',
 meaning:'Lead me from the unreal to the real, from darkness to light, from death to immortality. Peace, peace, peace.',
 when:'In the morning, or at the start of reflection or meditation.',
 how:'Chant each line on one breath with a slight rise, then rest in silence for a moment.',
 src:'Brihadaranyaka Upanishad 1.3.28',reps:'3 or 9 times'},
{id:'sarve',name:'Sarve Bhavantu Sukhinah',dev:'सर्वे भवन्तु सुखिनः सर्वे सन्तु निरामयाः ।\nसर्वे भद्राणि पश्यन्तु मा कश्चिद्दुःखभाग्भवेत् ॥',
 tr:'Sarve bhavantu sukhinaḥ sarve santu nirāmayāḥ\nsarve bhadrāṇi paśyantu mā kaścid duḥkha-bhāg bhavet',
 meaning:'May all be happy, may all be free from illness. May all see what is good, and may no one suffer.',
 when:'At the end of practice, as a wish for all beings.',
 how:'Chant softly and warmly, with a kind thought for others.',
 src:'Traditional peace verse. Widely recited, but its exact original source is uncertain and wording varies.',reps:'1 to 3 times'},
{id:'surya',name:'Surya Namaskara mantras',dev:'ॐ मित्राय नमः । ॐ रवये नमः ।\nॐ सूर्याय नमः । ॐ भानवे नमः ।\nॐ खगाय नमः । ॐ पूष्णे नमः ।\nॐ हिरण्यगर्भाय नमः । ॐ मरीचये नमः ।\nॐ आदित्याय नमः । ॐ सवित्रे नमः ।\nॐ अर्काय नमः । ॐ भास्कराय नमः ॥',
 tr:'Oṃ mitrāya namaḥ · Oṃ ravaye namaḥ\nOṃ sūryāya namaḥ · Oṃ bhānave namaḥ\nOṃ khagāya namaḥ · Oṃ pūṣṇe namaḥ\nOṃ hiraṇyagarbhāya namaḥ · Oṃ marīcaye namaḥ\nOṃ ādityāya namaḥ · Oṃ savitre namaḥ\nOṃ arkāya namaḥ · Oṃ bhāskarāya namaḥ',
 meaning:'Each line bows to one traditional name of the sun, such as the friend, the shining one, the nourisher, the golden-wombed and the maker of light.',
 when:'With each of the twelve steps of the sun salutation, ideally at sunrise.',
 how:'Chant one name per step, silently or aloud, matched to the breath.',
 src:'The twelve sun names are traditional; the posture flow is a modern codification (see the Surya Namaskara page and Sources).',reps:'Once per round'}
];
var REC={om:['om.ogg','Tito Dutta','CC0','Om.ogg'],gayatri:['gayatri.ogg','Wilfredo Rodríguez','CC0','Gayatri_mantra.ogg'],mrityunjaya:['mrityunjaya.ogg','Rameshvar','Free Art License 1.3','Mrityunjaya.ogg']};
var okOgg=(function(){try{return !!document.createElement('audio').canPlayType('audio/ogg; codecs=vorbis')}catch(e){return false}})();
var app=document.getElementById('app'),rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function lines(s,cls){return s.split('\n').map(function(l){return '<span class="'+cls+'">'+esc(l)+'</span>'}).join('')}
function chime(){try{var a=new(window.AudioContext||window.webkitAudioContext)(),o=a.createOscillator(),g=a.createGain();o.type='sine';o.frequency.value=528;g.gain.setValueAtTime(.0001,a.currentTime);g.gain.exponentialRampToValueAtTime(.25,a.currentTime+.05);g.gain.exponentialRampToValueAtTime(.0001,a.currentTime+1.8);o.connect(g);g.connect(a.destination);o.start();o.stop(a.currentTime+1.9);o.onended=function(){a.close()}}catch(e){}}
function store(k,v){try{if(v===undefined)return JSON.parse(localStorage.getItem(k));localStorage.setItem(k,JSON.stringify(v))}catch(e){return null}}

var h='<div class="ch-note" role="note"><b>Teacher check needed</b><p>The Sanskrit text, transliteration and meanings here are for learning. Please check them with a qualified teacher before you rely on them. Pronunciation is best learned by ear from a teacher.</p></div>';
h+='<div class="ch-tools">'
 +'<section class="ch-box" aria-labelledby="mh"><h2 id="mh">Mala counter</h2><p class="ch-hint">Tap the bead button to count. 108 beads complete one mala.</p>'
 +'<div class="mala"><svg viewBox="-110 -110 220 220" aria-hidden="true" id="mring"></svg><button type="button" class="mbtn" id="mtap" aria-label="Count one repetition"><b id="mcnt">0</b><span>of 108</span></button></div>'
 +'<p class="ch-stat"><span>Malas completed</span> <b id="mtot">0</b></p>'
 +'<div class="ch-row"><button type="button" class="btn alt" id="mundo">Undo</button><button type="button" class="btn alt" id="mreset">Reset</button></div></section>'
 +'<section class="ch-box" aria-labelledby="th"><h2 id="th">Timer</h2><p class="ch-hint">Set the minutes for your chanting session. A soft chime rings at the end.</p>'
 +'<div class="tdisp" id="tdisp" role="timer" aria-live="off">10:00</div>'
 +'<label class="ch-lab" for="tmin">Minutes</label><input type="number" id="tmin" min="1" max="120" value="10" inputmode="numeric">'
 +'<div class="ch-row"><button type="button" class="btn" id="tgo">Start</button><button type="button" class="btn alt" id="tstop">Reset</button></div>'
 +'<p class="ch-done" id="tdone" role="status" hidden>Time is up. Well done.</p></section></div>';
h+='<h2>Mantras</h2><p class="ch-hint" id="achint"></p><div class="ch-list">';
C.forEach(function(c){
 h+='<article class="card ch-card" id="'+c.id+'"><h3>'+esc(c.name)+'</h3>'
 +'<p class="ch-dev" lang="sa" data-notr>'+lines(c.dev,'l')+'</p>'
 +'<p class="ch-tr" data-notr>'+lines(c.tr,'l')+'</p>'
 +(REC[c.id]?'<p class="ch-cred" data-notr>Recording: '+REC[c.id][1]+', '+REC[c.id][2]+', <a href="https://commons.wikimedia.org/wiki/File:'+REC[c.id][3]+'" rel="noopener">Wikimedia Commons</a></p>':'')
 +'<div class="ch-aud"><button type="button" class="btn alt play" data-id="'+c.id+'" aria-pressed="false">Play</button><button type="button" class="btn alt pm" data-id="'+c.id+'" aria-pressed="false">Listen to meaning</button><label class="ch-loop"><input type="checkbox" class="loop"> <span>Repeat</span></label></div>'
 +'<dl><dt>Meaning</dt><dd class="mean">'+esc(c.meaning)+'</dd><dt>When to chant</dt><dd>'+esc(c.when)+'</dd><dt>How to chant</dt><dd>'+esc(c.how)+'</dd><dt>Source</dt><dd data-notr>'+esc(c.src)+'</dd></dl></article>';
});
h+='</div><p class="ch-small">Om, Gayatri and Maha Mrityunjaya use real recordings from Wikimedia Commons, credited under each. The other chants use synthetic speech from your device: a computer voice, not a real chant, which may mispronounce the text. Learn correct chanting from a teacher.</p>';
app.innerHTML=h;

/* mala */
var ring=document.getElementById('mring'),beads='';
for(var i=0;i<108;i++){var a=i/108*2*Math.PI-Math.PI/2;beads+='<circle cx="'+(98*Math.cos(a)).toFixed(1)+'" cy="'+(98*Math.sin(a)).toFixed(1)+'" r="'+(i===0?3.4:2.4)+'"/>'}
ring.innerHTML=beads;var bs=ring.children;
var M=store('iks-mala')||{n:0,t:0};
function paintM(){document.getElementById('mcnt').textContent=M.n;document.getElementById('mtot').textContent=M.t;for(var i=0;i<108;i++)bs[i].setAttribute('class',i<M.n?'on':'')}
function tap(){M.n++;if(M.n>=108){M.n=0;M.t++;chime();if(navigator.vibrate)navigator.vibrate(200)}else if(navigator.vibrate&&!rm)navigator.vibrate(8);store('iks-mala',M);paintM()}
document.getElementById('mtap').onclick=tap;
document.getElementById('mundo').onclick=function(){if(M.n>0)M.n--;else if(M.t>0){M.t--;M.n=107}store('iks-mala',M);paintM()};
document.getElementById('mreset').onclick=function(){if((M.n||M.t)&&!confirm('Reset the counter to zero?'))return;M={n:0,t:0};store('iks-mala',M);paintM()};
paintM();

/* timer */
var tm=document.getElementById('tmin'),td=document.getElementById('tdisp'),tg=document.getElementById('tgo'),done=document.getElementById('tdone'),end=0,left=0,iv=null;
function mins(){var v=parseInt(tm.value,10);return isNaN(v)?10:Math.max(1,Math.min(120,v))}
function fmt(s){s=Math.max(0,Math.ceil(s));var m=Math.floor(s/60),x=s%60;return (m<10?'0':'')+m+':'+(x<10?'0':'')+x}
function tick(){var s=(end-Date.now())/1000;td.textContent=fmt(s);if(s<=0){clearInterval(iv);iv=null;left=0;tg.textContent='Start';td.textContent=fmt(mins()*60);done.hidden=false;chime()}}
tg.onclick=function(){done.hidden=true;if(iv){clearInterval(iv);iv=null;left=(end-Date.now())/1000;tg.textContent='Resume';return}
 if(!left)left=mins()*60;end=Date.now()+left*1000;iv=setInterval(tick,250);tick();tg.textContent='Pause'};
document.getElementById('tstop').onclick=function(){clearInterval(iv);iv=null;left=0;done.hidden=true;tg.textContent='Start';td.textContent=fmt(mins()*60)};
tm.onchange=tm.oninput=function(){if(!iv&&!left)td.textContent=fmt(mins()*60)};

/* audio: browser speech synthesis (no recordings are bundled) */
var ss=window.speechSynthesis,voice=null,cur=null,hint=document.getElementById('achint');
function pick(){if(!ss)return;var v=ss.getVoices();voice=null;['sa','hi'].some(function(p){return v.some(function(x){if(x.lang.toLowerCase().indexOf(p)===0){voice=x;return true}})});
 hint.textContent=!ss?'':voice?'Audio uses a synthetic voice on your device.':'No Hindi or Sanskrit voice was found on this device, so audio may sound wrong or be unavailable. The text is still correct to read.'}
var hasRec=okOgg;if(!ss&&!hasRec){hint.textContent='This browser does not support speech, so audio is unavailable.';document.querySelectorAll('.play').forEach(function(b){b.disabled=true})}
else if(ss){pick();ss.onvoiceschanged=pick}
function stop(){if(au){au.onended=null;au.pause();au=null}if(ss)ss.cancel();document.querySelectorAll('.play').forEach(function(b){b.textContent='Play';b.setAttribute('aria-pressed','false')});document.querySelectorAll('.pm').forEach(function(b){b.textContent='Listen to meaning';b.setAttribute('aria-pressed','false')});cur=null}
var au=null;
function say(id,btn,loop){
 var c=C.filter(function(x){return x.id===id})[0],t=(voice?(c.say||c.dev):c.tr).replace(/\n/g,' ');
 var u=new SpeechSynthesisUtterance(t);if(voice){u.lang=voice.lang;u.voice=voice}else u.lang='en-US';u.rate=.6;
 u.onend=function(){if(cur===id&&loop())say(id,btn,loop);else if(cur===id)stop()};
 u.onerror=function(){if(cur===id)stop()};ss.speak(u)}
function langVoice(code){var v=ss.getVoices(),r=null;v.some(function(x){if(x.lang.toLowerCase().replace('_','-').indexOf(code)===0){r=x;return true}});return r}
app.addEventListener('click',function(e){var pb=e.target.closest&&e.target.closest('.play');if(pb&&okOgg&&REC[pb.dataset.id]){var rid=pb.dataset.id;if(cur===rid){stop();return}stop();cur=rid;pb.textContent='Stop';pb.setAttribute('aria-pressed','true');au=new Audio('media/audio/'+REC[rid][0]);au.loop=pb.parentNode.querySelector('.loop').checked;au.onended=function(){if(cur===rid)stop()};au.onerror=function(){if(cur===rid)stop()};au.play().catch(function(){stop()});return}
var m=e.target.closest&&e.target.closest('.pm');if(m&&ss){var id='m:'+m.dataset.id;if(cur===id){stop();return}stop();var code=(document.documentElement.lang||'en').toLowerCase(),lv=langVoice(code);if(!lv){var w=document.getElementById('achint');w.textContent='No voice for this language was found on this device, so the meaning cannot be read aloud.';return}cur=id;m.textContent='Stop';m.setAttribute('aria-pressed','true');var u=new SpeechSynthesisUtterance(m.closest('.ch-card').querySelector('.mean').textContent);u.voice=lv;u.lang=lv.lang;u.rate=.9;u.onend=u.onerror=function(){if(cur===id)stop()};ss.speak(u);return}
var b=e.target.closest&&e.target.closest('.play');if(!b||!ss)return;
 var id=b.dataset.id;if(cur===id){stop();return}stop();cur=id;b.textContent='Stop';b.setAttribute('aria-pressed','true');
 var lp=b.parentNode.querySelector('.loop');say(id,b,function(){return lp.checked})});
addEventListener('pagehide',stop);
app.addEventListener('change',function(e){if(au&&e.target.classList.contains('loop'))au.loop=e.target.checked});
if(location.hash){var t=document.getElementById(location.hash.slice(1));if(t)setTimeout(function(){t.scrollIntoView()},100)}
})();
