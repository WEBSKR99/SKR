var f=document.getElementById('fill'),t=document.getElementById('pct'),l=document.getElementById('loader'),fc=document.getElementById('face'),t0=null,D=8000;
fc.classList.add('on');
function step(ts){if(!t0)t0=ts;var k=Math.min((ts-t0)/D,1),v=Math.round((.5-Math.cos(Math.PI*k)/2)*100);f.style.width=v+'%';t.textContent=v+'%';
if(k<1)return requestAnimationFrame(step);var open=function(){document.getElementById('site').style.display='block';l.classList.add('go');setTimeout(function(){l.remove()},1900)};
startMusic().then(open).catch(function(){t.textContent='اضغط للدخول';l.style.cursor='pointer';l.addEventListener('click',function(){startMusic().catch(function(){});open()},{once:true})})}
requestAnimationFrame(step);
var g=document.getElementById('glow');addEventListener('pointermove',function(e){g.style.left=e.clientX+'px';g.style.top=e.clientY+'px'});
fetch('https://kick.com/api/v2/channels/skr-99').then(function(r){return r.json()}).then(function(d){var b=document.getElementById('badge');var en=document.documentElement.lang==='en';b.textContent=d.livestream?(en?'Live now':'لايف دلوقتي'):(en?'Offline':'أوفلاين');if(d.livestream)b.className='on'}).catch(function(){});
(function(){
function $(q){return document.querySelector(q)}function $$(q){return document.querySelectorAll(q)}
var cfg={sfx:true,lang:'ar',hue:352,particles:true,trail:true,glow:true,grid:true,anim:!matchMedia('(prefers-reduced-motion: reduce)').matches};
try{Object.assign(cfg,JSON.parse(localStorage.getItem('skr')||'{}'))}catch(e){}
function save(){try{localStorage.setItem('skr',JSON.stringify(cfg))}catch(e){}}
var TH={352:['#ff2d4a','#b3001b','255,45,74'],212:['#2d9dff','#0052b3','45,157,255'],270:['#a855f7','#5b16a8','168,85,247'],135:['#22e06b','#067a35','34,224,107'],42:['#ffb21f','#a86400','255,178,31']};
function color(h){var c=TH[h]||TH[352],r=document.documentElement.style;r.setProperty('--hue',h);r.setProperty('--g',c[0]);r.setProperty('--g2',c[1]);r.setProperty('--gl',c[2]);cfg.hue=+h;$$('#sw button').forEach(function(b){b.classList.toggle('sel',+b.dataset.h===+h)})}
Object.keys(TH).forEach(function(h){var b=document.createElement('button');b.type='button';b.dataset.h=h;b.style.background=TH[h][0];b.setAttribute('aria-label',TH[h][0]);b.onclick=function(){color(h);save()};$('#sw').appendChild(b)});
var EN=Object.assign({"أصوات الأزرار":"Button sounds","ستريمر Kick":"Kick streamer","الأسئلة": "FAQ", "الأسئلة الشائعة": "FAQ", "ادخل سيرفر VISION": "Join VISION server", "مين SKR؟": "Who is SKR?", "ستريمر على Kick وبيلعب في سيرفر VISION RP.": "A Kick streamer who plays on the VISION RP server.", "بيبث فين؟": "Where does he stream?", "البث على قناة Kick: skr-99، وتقدر تتفرج من قسم اللايف هنا.": "On Kick: skr-99. You can also watch in the live section here.", "إزاي أدخل سيرفر VISION RP؟": "How do I join VISION RP?", "ادخل ديسكورد VISION من زرار السيرفر واتبع التعليمات هناك.": "Join the VISION Discord from the server button and follow the steps there.", "إزاي أعرف إن اللايف بدأ؟": "How do I know when he is live?", "تابع القناة على Kick أو اشترك في قناة الواتساب.": "Follow on Kick or join the WhatsApp channel.", "فين أقدر أكلم المجتمع؟": "Where is the community?", "في ديسكورد SKR.": "In the SKR Discord."},{'اللايف':'Live','حساباتي':'My links','تابع على Kick':'Follow on Kick','ادخل الديسكورد':'Join Discord','البث المباشر':'Live stream','افتح القناة':'Open channel','لايف دلوقتي':'Live now','أوفلاين':'Offline','السيرفر':'Server','بيلعب في سيرفر':'Plays on','سيرفر الديسكورد':'Discord server','قناة الواتساب':'WhatsApp channel','الألوان':'Colors','الإيفكتات':'Effects','الجزيئات':'Particles','تأثير الماوس':'Mouse trail','التوهج':'Glow','الشبكة':'Grid','الحركة':'Motion'});
var nodes=[],w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),n;
while(n=w.nextNode()){var k=n.textContent.trim();if(EN[k])nodes.push([n,k])}
function lang(){var en=cfg.lang==='en',d=document.documentElement;d.lang=cfg.lang;d.dir=en?'ltr':'rtl';nodes.forEach(function(a){a[0].textContent=en?EN[a[1]]:a[1]});$('#lang').textContent=en?'عربي':'EN'}
function flags(){document.body.classList.toggle('noanim',!cfg.anim);document.body.classList.toggle('noglow',!cfg.glow);document.body.classList.toggle('nogrid',!cfg.grid)}
$('#lang').onclick=function(){cfg.lang=cfg.lang==='ar'?'en':'ar';lang();save()};
$('#gear').onclick=function(){$('#panel').classList.toggle('open')};
$$('#panel input').forEach(function(i){i.checked=cfg[i.dataset.k];i.onchange=function(){cfg[i.dataset.k]=i.checked;flags();save()}});
color(cfg.hue);lang();flags();
var c=$('#fx'),x=c.getContext('2d'),P=[],T=[];
function size(){c.width=innerWidth;c.height=innerHeight}size();addEventListener('resize',size);
for(var i=0;i<55;i++)P.push({x:Math.random()*innerWidth,y:Math.random()*innerHeight,r:Math.random()*2+.5,v:Math.random()*.6+.2});
function spark(e,m){if(!cfg.trail)return;for(var i=0;i<m;i++)T.push({x:e.clientX,y:e.clientY,a:1,dx:(Math.random()-.5)*(m>3?7:1.5),dy:(Math.random()-.5)*(m>3?7:1.5)})}
addEventListener('pointermove',function(e){spark(e,2)});addEventListener('pointerdown',function(e){spark(e,24)});
function dot(px,py,r,a){x.globalAlpha=a;x.beginPath();x.arc(px,py,r,0,7);x.fill()}
(function loop(){x.clearRect(0,0,c.width,c.height);x.fillStyle=(TH[cfg.hue]||TH[352])[0];
if(cfg.particles)P.forEach(function(p){if(cfg.anim){p.y-=p.v;if(p.y<0){p.y=c.height;p.x=Math.random()*c.width}}dot(p.x,p.y,p.r,.6)});
T=T.filter(function(t){t.x+=t.dx;t.y+=t.dy;t.a-=.03;if(t.a>0){dot(t.x,t.y,3*t.a,t.a);return true}return false});
requestAnimationFrame(loop)})();
$$('.soc,.vbanner').forEach(function(el){el.addEventListener('pointermove',function(e){if(!cfg.anim||e.pointerType!=='mouse')return;var r=el.getBoundingClientRect();el.style.transform='perspective(600px) rotateY('+((e.clientX-r.left)/r.width-.5)*10+'deg) rotateX('+(.5-(e.clientY-r.top)/r.height)*10+'deg)'});el.addEventListener('pointerleave',function(){el.style.transform=''})});
})();
(function(){var S=[{"t": "سايقها ومش بكلكس", "s": "song-01.mp3"}, {"t": "وصل الغول", "s": "song-02.mp3"}, {"t": "احتل البابا الساحة", "s": "song-03.mp3"}],i=0,sh=false,a=new Audio();function $(x){return document.getElementById(x)}
function fm(t){t=Math.floor(t||0);return Math.floor(t/60)+':'+('0'+t%60).slice(-2)}
function load(n,play){i=(n+S.length)%S.length;a.src=S[i].s;$('mt').textContent=S[i].t;[].forEach.call($('ml').children,function(c,j){c.classList.toggle('on',j===i)});$('sk').value=0;$('sk').style.setProperty('--v','0%');if(play)go()}
function go(){var p=a.play();if(p)p.catch(function(){})}
function next(){load(sh?(i+1+Math.floor(Math.random()*(S.length-1)))%S.length:i+1,true)}
S.forEach(function(x,j){var b=document.createElement('button');b.type='button';b.textContent=x.t;b.onclick=function(){load(j,true)};$('ml').appendChild(b)});
$('mfab').onclick=function(){$('mp').classList.toggle('open')};
$('mpl').onclick=function(){a.paused?go():a.pause()};$('mnx').onclick=next;
$('mpr').onclick=function(){a.currentTime>3?a.currentTime=0:load(i-1,true)};
$('msh').onclick=function(){sh=!sh;this.classList.toggle('on',sh)};
$('mlp').onclick=function(){a.loop=!a.loop;this.classList.toggle('on',a.loop)};
$('mmu').onclick=function(){a.muted=!a.muted;this.classList.toggle('mut',a.muted)};
$('vl').oninput=function(){a.volume=this.value/100};
function fill(x){x.style.setProperty('--v',x.value/x.max*100+'%')}fill($('vl'));
$('vl').addEventListener('input',function(){fill(this)});$('sk').oninput=function(){fill(this);if(a.duration)a.currentTime=this.value/1000*a.duration};
a.onplay=a.onpause=function(){$('mpl').classList.toggle('pl',!a.paused);$('mp').classList.toggle('pl',!a.paused);$('mfab').classList.toggle('pl',!a.paused)};
a.ontimeupdate=function(){$('mc').textContent=fm(a.currentTime);if(a.duration){$('sk').value=a.currentTime/a.duration*1000;fill($('sk'))}};
a.onloadedmetadata=function(){$('md').textContent=fm(a.duration)};a.onended=next;a.volume=.8;load(0);
var done=false,EV=['click','touchend','keydown'];
function off(){done=true;EV.forEach(function(n){removeEventListener(n,first,true)})}
function first(e){var L=$('loader');if(done||(L&&!L.classList.contains('go'))||(e.target.closest&&e.target.closest('#mp')))return;a.play().then(off).catch(function(){})}
window.startMusic=function(){return a.play().then(off)};
EV.forEach(function(n){addEventListener(n,first,true)});
a.addEventListener('playing',off)})();
(function(){var C;addEventListener('click',function(e){
var el=e.target.closest?e.target:document.body;
try{if(JSON.parse(localStorage.getItem('skr')||'{}').sfx===false)return}catch(x){}
var box=document.querySelector('[data-k=sfx]');if(box&&!box.checked)return;
var AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;C=C||new AC();C.resume();
var t=C.currentTime,o=C.createOscillator(),g=C.createGain(),big=!!el.closest('.act,.soc,#mfab,#mpl,.vj');
o.type=big?'triangle':'sine';o.frequency.setValueAtTime(big?520:900,t);o.frequency.exponentialRampToValueAtTime(big?1040:600,t+.09);
g.gain.setValueAtTime(.18,t);g.gain.exponentialRampToValueAtTime(.001,t+.12);o.connect(g);g.connect(C.destination);o.start(t);o.stop(t+.13)},true)})();

(function(){
var logos=document.querySelectorAll('.hero .avatar, footer img');
function tilt(x,y){
  logos.forEach(function(el){
    el.style.transition='transform .2s ease-out';
    if(typeof cfg!=='undefined'&&!cfg.anim){el.style.transform='';return}
    var r=el.getBoundingClientRect();
    var dx=Math.max(-1,Math.min(1,(x-r.left-r.width/2)/(innerWidth/2)));
    var dy=Math.max(-1,Math.min(1,(y-r.top-r.height/2)/(innerHeight/2)));
    el.style.transform='perspective(500px) rotateY('+dx*30+'deg) rotateX('+-dy*30+'deg) rotate('+dx*8+'deg)';
  });
}
function reset(){logos.forEach(function(el){el.style.transform=''})}
addEventListener('mousemove',function(e){tilt(e.clientX,e.clientY)});
addEventListener('touchmove',function(e){var t=e.touches[0];tilt(t.clientX,t.clientY)},{passive:true});
addEventListener('touchend',reset);
document.documentElement.addEventListener('mouseleave',reset);
})();
