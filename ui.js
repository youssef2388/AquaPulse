(()=>{
const $=s=>document.querySelector(s),all=s=>document.querySelectorAll(s),html=document.documentElement,ds=html.dataset,settings=$('#settings'),chat=$('#chat'),notice=$('#notice'),mobile=matchMedia('(max-width:950px), (max-height:540px)');
const preferred=new URLSearchParams(location.search).get('renderer');
let selected=preferred;
try{selected=selected||localStorage.getItem('aq.renderer')}catch{}
window.aqLite=selected==='lite';
window.aqMobile=window.aqLite||selected==='fast'||(selected!=='original'&&(mobile.matches||navigator.maxTouchPoints>1||matchMedia('(pointer:coarse)').matches));
if(location.hash!=='#overview'&&window.aqMobile){for(const href of ["assets/chunk-T4JHROZJ.js","assets/mobile-SKSIO2PH.js"]){const link=document.createElement('link');link.rel='modulepreload';link.href=href;document.head.append(link)}}const engine=$('#renderer');
engine.value=window.aqLite?'lite':window.aqMobile?'fast':'original';
engine.onchange=()=>$('#reload').hidden=engine.value===(window.aqLite?'lite':window.aqMobile?'fast':'original');
$('#reload').onclick=()=>{try{localStorage.setItem('aq.renderer',engine.value)}catch{}
const url=new URL(location.href);url.searchParams.set('renderer',engine.value);url.hash='live';location.assign(url.href)};
let ready=false,mode='high',fps=0,start=0,frames=0,slow=0,fast=0,skip=0,warned=false;
const levels=['high','medium','low'];
function resetSample(){fps=start=frames=slow=fast=0;skip=performance.now()+3200}
function status(){
 $('#stats').textContent=(ds.view==='live'&&fps?fps+' FPS':ready?'Sampling in Live 3D':'Waiting for Live 3D')+'  ·  '+ds.quality.toUpperCase();
}
function quality(q){
 ds.quality=q;window.dispatchEvent(new Event('aq:quality'));resetSample();status();
}
function choose(q){
 mode=q;notice.hidden=true;
 try{localStorage.setItem('aq.quality',mode)}catch{}
 all('#levels button').forEach(b=>b.setAttribute('aria-pressed',String(b.textContent.toLowerCase()===q)));
 $('#explain').textContent=q==='auto'?'Auto adjusts rendering gradually when performance changes. It starts on High.':q==='high'?'Full detail and effects. Quality stays fixed until you change it.':q==='medium'?'Lower resolution with water lighting retained. Quality stays fixed.':'Lightest rendering with fewer effects. Quality stays fixed.';
 quality(q==='auto'?'high':q);
}
try{const saved=localStorage.getItem('aq.quality');if([...levels,'auto'].includes(saved))mode=saved}catch{}
choose(mode);all('#levels button').forEach(b=>b.onclick=()=>choose(b.textContent.toLowerCase()));
function notify(message,action=false){notice.hidden=false;$('#notice span').textContent=message;$('#adjust').hidden=!action}
$('#notice button:last-child').onclick=()=>notice.hidden=true;
window.pondFrame=now=>{
 if(!ready||document.hidden||ds.view!=='live'||now<skip)return;
 if(!start){start=now;return}
 frames++;if(now-start<2200)return;
 fps=Math.round(1000*frames/(now-start));start=now;frames=0;status();
 slow=fps<25?slow+1:0;fast=fps>49?fast+1:0;
 const i=levels.indexOf(ds.quality);
 if(slow>=3&&(i<2||!window.aqMobile)){
  if(mode==='auto'&&i<2)quality(levels[i+1]);
  else if(!warned&&!settings.open){warned=true;notify('Running at '+fps+(window.aqMobile?' FPS. Try a lighter setting.':' FPS. Try Fast 3D.'),true)}
 }else if(mode==='auto'&&fast>=6&&i>0)quality(levels[i-1]);
};
document.addEventListener('visibilitychange',resetSample);window.addEventListener('resize',resetSample);
function sheet(next=''){
 ds.sheet=next;window.__AQUAPULSE__?.setRightTab(next==='world'?'world':next||'controls');
 all('#mobile button').forEach(b=>b.setAttribute('aria-expanded',String(b.dataset.open===next)));
}
mobile.addEventListener('change',()=>sheet());
all('#mobile button').forEach(b=>b.onclick=()=>sheet(ds.sheet===b.dataset.open?'':b.dataset.open));
document.addEventListener('pointerdown',e=>{if(ds.sheet&&!e.target.closest('.panel-dock,#mobile'))sheet()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')sheet()});
function view(){
 ds.view=location.hash==='#overview'?'overview':'live';
 document.title='AquaPulse • '+(ds.view==='live'?'Live pond':'Overview');
 all('#bar a').forEach(a=>a.setAttribute('aria-current',a.hash==='#'+ds.view?'page':'false'));
 sheet();notice.hidden=true;resetSample();status();
}
view();addEventListener('hashchange',view);
window.pondReady=()=>{ready=true;document.body.classList.add('ready');resetSample();
 const world=$('.world-drawer');
 $('.twin-stage').addEventListener('click',e=>{if(mobile.matches&&e.target.closest('.cam-pad-btn,.cam-action,.world-probe-btn')){window.__AQUAPULSE__?.setRightTab('controls');sheet()}});
 if(world)new MutationObserver(()=>{if(mobile.matches&&world.hidden&&ds.sheet==='world')sheet()}).observe(world,{attributes:true,attributeFilter:['hidden']});
 $('.twin-viewport canvas')?.addEventListener('webglcontextlost',()=>{ready=false;document.body.classList.remove('ready');window.pondError(Error('Graphics interrupted'))});
};
window.pondError=err=>{console.error(err);$('#loading span').textContent=document.body.classList.contains('started')?'3D unavailable. Check WebGL 2 or try Low in Graphics, then retry.':'Could not load the model. Check your connection and retry.';$('#loading div').hidden=false};
$('#graphics').onclick=$('#adjust').onclick=()=>{notice.hidden=true;status();settings.showModal()};
all('[data-close]').forEach(b=>b.onclick=()=>b.closest('dialog').close());
all('dialog').forEach(d=>d.onclick=e=>{if(e.target===d&&(!d.matches(':hover')||e.clientY<d.getBoundingClientRect().top||e.clientX<d.getBoundingClientRect().left||e.clientX>d.getBoundingClientRect().right||e.clientY>d.getBoundingClientRect().bottom))d.close()});
const full=$('#full');
function fs(){const on=!!(document.fullscreenElement||document.webkitFullscreenElement);full.setAttribute('aria-pressed',String(on));full.title=on?'Exit fullscreen':'Fullscreen';full.setAttribute('aria-label',full.title)}
document.addEventListener('fullscreenchange',fs);document.addEventListener('webkitfullscreenchange',fs);
full.onclick=async()=>{try{if(document.fullscreenElement||document.webkitFullscreenElement)await(document.exitFullscreen||document.webkitExitFullscreen).call(document);
 else await(html.requestFullscreen||html.webkitRequestFullscreen).call(html);fs()}catch{notify('Fullscreen unavailable. On iPhone, use Share → Add to Home Screen.')}};
let ar=true;
const lang=(a,b)=>ar?a:b;
const pond=()=>window.__AQUAPULSE__?.getState();
function answer(q){
 const live=pond(),s=live?.sensors||window.readPond?.(),o=s?.dissolved_oxygen??s?.dissolvedOxygen;
 if(/graphics|performance|fps|جرافي|بط[يء]|تقطيع|أداء|اداء/i.test(q))return lang('افتح إعدادات الرسوم من أعلى الشاشة. High لأعلى جودة، وAuto بيغيّرها حسب الأداء لو اخترته.','Open Graphics in the top bar. High keeps full detail. Auto adapts only if selected.');
 if(/camera|world|view|كامير|عالم|تصوير|ليل|نهار/i.test(q))return lang('من Live 3D افتح World على الموبايل أو الترس في Pond Controls على الكمبيوتر. اختار الكاميرا أو غيّر وقت اليوم.','In Live 3D open World on mobile or the gear in Pond Controls on desktop to change the view or time of day.');
 if(/pid|تحكم|استرجاع|عد[ّل]|غيّر|تعديل|controls|reset|change/i.test(q))return lang('في Live 3D افتح Controls وحرّك مؤشرات المياه. جرّب Critical، وبعدها PID لمتابعة التعافي، أو Reset للرجوع للبداية.','Open Controls in Live 3D to adjust the water. Try Critical, then PID to watch recovery or Reset to start over.');
 if(/dashboard|overview|توقع|داش|لوحة|رسم|trend/i.test(q))return lang('افتح Overview عشان تشوف التوقع بعد ٣ ساعات، نسبة البقاء وسجل القراءات. تعديلك للمياه بينتقل معاك بين الصفحتين.','Overview shows the three-hour forecast, survival and reading history. Water settings carry across both views.');
 if(/المياه|حال|قراءات|سمك|حرار|ا[كگ]س|أكس|حموض|عكار|pond|fish|water|health|temp|oxygen|turbidity|ph|حوض/i.test(q)&&s){
 const status=live?.fused.healthStatus||$('.state-badge')?.innerText||'';
 return lang('قراءات المحاكاة','Simulated readings')+' '+status+'\n'+lang('الحرارة','Temperature')+' '+s.temperature.toFixed(1)+' °C\n'+lang('الأكسجين','Oxygen')+' '+o.toFixed(2)+' mg/L\npH '+s.ph.toFixed(2)+'\n'+lang('العكارة','Turbidity')+' '+s.turbidity.toFixed(1)+' NTU';
 }
 return lang('أنا نبضة، دليل المحاكاة. أقدر أساعدك في قراءات الحوض والكاميرا والتحكم والجرافيكس. جرّب سؤال من دول.','I’m Nabda, your local simulation guide. Ask about readings, camera, controls or graphics.');
}
function message(s,mine=false){const p=document.createElement('p');p.textContent=s;p.dir='auto';if(mine)p.className='mine';const a=$('#answers');a.append(p);while(a.children.length>16)a.firstChild.remove();a.scrollTop=a.scrollHeight}
function ask(q){message(q,true);message(answer(q))}
function language(){
 $('#chat .inner').dir=ar?'rtl':'ltr';$('#chat .inner').lang=ar?'ar':'en';$('#lang').textContent=ar?'EN':'عربي';
 $('#chat input').placeholder=lang('اسأل نبضة…','Ask Nabda…');
 $('#prompts').replaceChildren();$('#answers').replaceChildren();message(answer(''));
 lang(['حالة الحوض','التحكم','الكاميرا','الجرافيكس'],['Pond health','Controls','Camera','Graphics']).forEach(q=>{const b=document.createElement('button');b.textContent=q;b.onclick=()=>ask(q);$('#prompts').append(b)});
}
language();$('#lang').onclick=()=>{ar=!ar;language()};
$('#chat form').onsubmit=e=>{e.preventDefault();const input=$('#chat input');if(input.value.trim())ask(input.value.trim());input.value=''};
$('#nabda').onclick=()=>{chat.showModal();$('#answers').scrollTop=$('#answers').scrollHeight};
window.addEventListener('aquapulse:fused-telemetry',()=>{const h=pond()?.fused.healthStatus;if(h&&$('#health').textContent!==h)$('#health').textContent=h});
})();
