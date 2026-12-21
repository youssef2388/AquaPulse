(()=>{
const $=s=>document.querySelector(s),all=s=>document.querySelectorAll(s),html=document.documentElement,ds=html.dataset,settings=$('#settings'),chat=$('#chat'),notice=$('#notice'),mobile=matchMedia('(max-width:950px), (max-height:540px)');
const steps=['original high','original medium','fast high','fast medium','fast low','lite medium','lite low'].map(s=>s.split(' '));
if(location.hash!=='#overview'&&window.aqMobile){for(const href of ["assets/chunk-T4JHROZJ.js","assets/mobile-v5.js"]){const link=document.createElement('link');link.rel='modulepreload';link.href=href;document.head.append(link)}}const engine=$('#detail'),auto=$('#auto'),tour=$('#cinema');
let ready=false,mode='manual',fps=0,start=0,frames=0,slow=0,fast=0,skip=0,warned=false,idx=2,timer,lastDown=0,ceiling=0;
try{let v=localStorage.getItem('aq.step4');if(v!==null&&steps[v])idx=+v;if(localStorage.getItem('aq.auto4')==='1')mode='auto'}catch{}
const preferred=new URLSearchParams(location.search).get('renderer');
if(['original','fast','lite'].includes(preferred)){idx=steps.findIndex(x=>x[0]===preferred);mode='manual'}
function resetSample(){fps=start=frames=slow=fast=0;skip=performance.now()+850}
function status(){
 $('#stats').textContent=ds.view!=='live'?'FPS in Live 3D':!ready?'Loading…':fps?fps+' FPS':'Measuring FPS…';
}
// Saved presets run from highest to lowest. The slider increases from left to right.
const sliderIndex=()=>steps.length-1-engine.valueAsNumber;
function show(i){
 const [scene,q]=steps[i],label=scene[0].toUpperCase()+scene.slice(1)+' 3D · '+q[0].toUpperCase()+q.slice(1);
 engine.value=steps.length-1-i;engine.setAttribute('aria-valuetext',label);$('#preset').textContent=label;auto.setAttribute('aria-pressed',mode==='auto');
}
function apply(i,save=true){
 clearTimeout(timer);const before=window.aqEngine;idx=i;show(i);
 const [scene,q]=steps[i];window.aqEngine=scene;window.aqLite=scene==='lite';window.aqMobile=scene!=='original';
 ds.quality=q;notice.hidden=true;
 if(save)try{localStorage.setItem('aq.step4',i);localStorage.setItem('aq.auto4',mode==='auto'?'1':'0')}catch{}
 if(before&&before!==scene){ready=false;sheet();document.body.classList.remove('ready');$('#loading span').textContent='Preparing '+scene+' 3D…';$('#loading div').hidden=true;window.swapScene?.()}
 else if(before)window.dispatchEvent(new Event('aq:quality'));
 resetSample();status();
}
engine.oninput=()=>{clearTimeout(timer);mode='manual';show(sliderIndex())};
engine.onchange=()=>{clearTimeout(timer);timer=setTimeout(()=>apply(sliderIndex()),160)};
auto.onclick=()=>{mode=mode==='auto'?'manual':'auto';ceiling=0;lastDown=0;apply(sliderIndex())};
tour.onclick=()=>{sheet();const a=window.__AQUAPULSE__;a?.toggleTour();tour.setAttribute('aria-pressed',!!a?.getState().cameraTour)};
apply(idx,false);

function notify(message,action=false){notice.hidden=false;$('#notice span').textContent=message;$('#adjust').hidden=!action}
$('#notice button:last-child').onclick=()=>notice.hidden=true;
window.pondFrame=now=>{
 if(!ready||document.hidden||ds.view!=='live'||now<skip)return;
 if(!start){start=now;return}
 frames++;if(now-start<2200)return;
 fps=Math.round(1000*frames/(now-start));start=now;frames=0;status();
 slow=fps<25?slow+1:0;fast=fps>49?fast+1:0;
 tour.setAttribute('aria-pressed',!!window.__AQUAPULSE__?.getState().cameraTour);
 if(mode==='auto'){
 if(slow>=2&&idx<6){ceiling=idx+1;lastDown=now;apply(idx+1)}
 else if(fast>=6&&idx>0&&(!lastDown||idx>ceiling||now-lastDown>90000))apply(idx-1);
 }else if(slow>=3&&idx<6&&!warned&&!settings.open){warned=true;notify('Running at '+fps+' FPS. Slide left for speed.',true)}

};
document.addEventListener('visibilitychange',resetSample);window.addEventListener('resize',resetSample);
function sheet(next=''){
 ds.sheet=next;window.__AQUAPULSE__?.setRightTab(next==='world'?'world':next||'controls');
 all('#mobile [data-open]').forEach(b=>b.setAttribute('aria-expanded',String(b.dataset.open===next)));
}
mobile.addEventListener('change',()=>sheet());
all('#mobile [data-open]').forEach(b=>b.onclick=()=>sheet(ds.sheet===b.dataset.open?'':b.dataset.open));
document.addEventListener('pointerdown',e=>{if(ds.sheet&&!e.target.closest('.panel-dock,#mobile'))sheet()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')sheet()});
function view(){
 ds.view=location.hash==='#overview'?'overview':'live';
 document.title='AquaPulse • '+(ds.view==='live'?'Live pond':'Overview');
 all('#bar a').forEach(a=>a.setAttribute('aria-current',a.hash==='#'+ds.view?'page':'false'));
 sheet();notice.hidden=true;resetSample();status();
}
view();addEventListener('hashchange',view);
window.pondReady=()=>{ready=true;status();document.body.classList.add('ready');resetSample();
 const world=$('.world-drawer');
 if(!window.aqStageListener){window.aqStageListener=true;$('.twin-stage').addEventListener('click',e=>{if(mobile.matches&&e.target.closest('.cam-pad-btn,.cam-action,.world-probe-btn')){window.__AQUAPULSE__?.setRightTab('controls');sheet()}});}
 if(world)new MutationObserver(()=>{if(mobile.matches&&world.hidden&&ds.sheet==='world')sheet()}).observe(world,{attributes:true,attributeFilter:['hidden']});
 $('.twin-viewport canvas')?.addEventListener('webglcontextlost',e=>{if(!e.target.isConnected)return;ready=false;document.body.classList.remove('ready');window.pondError(Error('Graphics interrupted'))});
};
window.pondError=err=>{console.error(err);$('#loading span').textContent=document.body.classList.contains('started')?'3D unavailable. Check WebGL 2 or try Low in Graphics, then retry.':'Could not load the demo. Check your connection and retry.';$('#loading div').hidden=false};
$('#graphics').onclick=$('#adjust').onclick=()=>{notice.hidden=true;status();settings.showModal()};
all('[data-close]').forEach(b=>b.onclick=()=>b.closest('dialog').close());
all('dialog').forEach(d=>d.onclick=e=>{if(e.target===d&&(!d.matches(':hover')||e.clientY<d.getBoundingClientRect().top||e.clientX<d.getBoundingClientRect().left||e.clientX>d.getBoundingClientRect().right||e.clientY>d.getBoundingClientRect().bottom))d.close()});
const full=$('#full');
function fs(){const on=!!(document.fullscreenElement||document.webkitFullscreenElement);full.setAttribute('aria-pressed',String(on));full.title=on?'Exit fullscreen':'Fullscreen';full.setAttribute('aria-label',full.title)}
document.addEventListener('fullscreenchange',fs);document.addEventListener('webkitfullscreenchange',fs);
full.onclick=async()=>{try{if(document.fullscreenElement||document.webkitFullscreenElement)await(document.exitFullscreen||document.webkitExitFullscreen).call(document);
 else await(html.requestFullscreen||html.webkitRequestFullscreen).call(html);fs()}catch{notify('Fullscreen unavailable. On iPhone, use Share → Add to Home Screen.')}};
fs();
document.addEventListener('click',e=>{
 if(!e.isTrusted||e.target.closest('#full')||ds.view!=='live'||document.fullscreenElement||document.webkitFullscreenElement)return;
 try{(html.requestFullscreen||html.webkitRequestFullscreen)?.call(html)?.catch(()=>{})}catch{}
},{capture:true,once:true});
const fish=$('#nabda'),icon=fish.querySelector('svg'),motion=matchMedia('(prefers-reduced-motion: reduce)');
let drag,ignoreTap=0,offsetX=0,offsetY=0;
function swim(flip){
 if(motion.matches)return;
 icon.getAnimations().forEach(a=>a.cancel());
 icon.animate(flip?['rotate(0deg)','translateY(9px) rotate(160deg)','rotate(360deg)'].map(transform=>({transform})):[{transform:'rotate(-12deg)'},{transform:'translateY(-5px) rotate(12deg)'},{transform:'none'}],{duration:flip?610:420,easing:'ease-in-out'});
}
fish.onpointerdown=e=>{
 if(drag||e.button!==0)return;
 fish.setPointerCapture(e.pointerId);drag={id:e.pointerId,x:e.clientX,y:e.clientY,ox:offsetX,oy:offsetY,box:fish.getBoundingClientRect()};
};
fish.onpointermove=e=>{
 const a=drag;if(!a||a.id!==e.pointerId)return;
 const dx=e.clientX-a.x,dy=e.clientY-a.y;
 if(!a.moved&&Math.hypot(dx,dy)<6)return;
 a.moved=true;fish.classList.add('drag');
 offsetX=a.ox+Math.max(2-a.box.left,Math.min(innerWidth-2-a.box.right,dx));
 offsetY=a.oy+Math.max(2-a.box.top,Math.min(innerHeight-2-a.box.bottom,dy));
 fish.style.translate=offsetX+'px '+offsetY+'px';
};
fish.onlostpointercapture=fish.onpointerup=fish.onpointercancel=e=>{
 if(!drag||drag.id!==e.pointerId)return;
 if(drag.moved){ignoreTap=performance.now()+350;swim(true)}
 drag=null;fish.classList.remove('drag');
};
fish.onpointerenter=()=>{if(!drag)swim(false)};
addEventListener('resize',()=>{if(!drag){offsetX=offsetY=0;fish.style.translate='none'}});
addEventListener('keydown',e=>{if(e.code==='KeyV'||e.key==='Escape')requestAnimationFrame(()=>tour.setAttribute('aria-pressed',!!pond()?.cameraTour))});

let ar=false;
const lang=(a,b)=>ar?a:b;
const pond=()=>window.__AQUAPULSE__?.getState();
function answer(q){
 if(/\bai\b|models?|machine learning|الذكاء|النماذج|الموديلات/i.test(q))return lang('افتح AI Lab وقارن بين 28 و28.1 درجة. عندنا نموذج لتصنيف حالة الحوض، ونموذج لتقدير البقاء، ونموذج للتنبؤ بالخطر بعد ٣ ساعات. نتائج الاختبار موجودة تحت الأمثلة.','Open AI Lab and compare 28°C with 28.1°C. Our models classify pond health, estimate survival and forecast risk three hours ahead. Scroll down for the test results.');
 const live=pond(),s=live?.sensors||window.readPond?.(),o=s?.dissolved_oxygen??s?.dissolvedOxygen;
 if(/graphics|performance|fps|جرافي|بط[يء]|تقطيع|أداء|اداء/i.test(q))return lang('افتح إعدادات الرسوم من أعلى الشاشة. اسحب يمين لتفاصيل أعلى وشمال لأداء أسرع، وAuto بيغيّرها حسب الأداء لو اخترته.','Open Graphics in the top bar. Slide right for more detail, left for speed. Auto adapts to your frame rate.');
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
 lang(['نماذج الذكاء الاصطناعي','حالة الحوض','التحكم','الكاميرا','الجرافيكس'],['AI models','Pond health','Controls','Camera','Graphics']).forEach(q=>{const b=document.createElement('button');b.textContent=q;b.onclick=()=>ask(q);$('#prompts').append(b)});
}
language();$('#lang').onclick=()=>{ar=!ar;language()};
$('#chat form').onsubmit=e=>{e.preventDefault();const input=$('#chat input');if(input.value.trim())ask(input.value.trim());input.value=''};
$('#nabda').onclick=()=>{if(performance.now()<ignoreTap)return;chat.showModal();$('#answers').scrollTop=$('#answers').scrollHeight};
window.addEventListener('aquapulse:fused-telemetry',()=>{const h=pond()?.fused.healthStatus;if(h&&$('#health').textContent!==h)$('#health').textContent=h});
})();
(()=>{
const box=document.querySelector('#project'),clip=box.querySelector('video'),open=document.querySelector('#about');

box.addEventListener('close',()=>clip.pause());
for(const tab of box.querySelectorAll('[data-page]'))tab.onclick=()=>{
 for(const button of box.querySelectorAll('[data-page]'))button.setAttribute('aria-pressed',button===tab);
 for(const panel of box.querySelectorAll('section'))panel.hidden=panel.id!==tab.dataset.page;
 box.scrollTop=0;
 if(tab.dataset.page==='future'){
  if(!clip.src){clip.poster='./media/ap-r2.webp';clip.src='./media/ap-r2.mp4'}
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches)clip.play().catch(()=>{});
 }else clip.pause()
};

const samples=[[1,"93.99",10,1],[1,"95.12",18,1],[1,"95.40",37,1],[0,"95.52",64,0]];
function pick(i){
 const [status,survival,score,safe]=samples[i];
 for(const btn of box.querySelectorAll('[data-temp]'))btn.setAttribute('aria-pressed',Number(btn.dataset.temp)===i);
 box.querySelector('#ai-results').dataset.alert=String(!safe);
 box.querySelector('#now-label').textContent=status?'Stable':'At risk';
 box.querySelector('#survival-label').textContent=survival+'%';
 box.querySelector('#risk-label').textContent=score+'%';
 box.querySelector('#ai-track span').style.width=score+'%';
 box.querySelector('#ai-verdict').textContent=safe?'No alert predicted for +3h':'Risk predicted for +3h';
}
for(const btn of box.querySelectorAll('[data-temp]'))btn.onclick=()=>pick(+btn.dataset.temp);
pick(2);
const showLab=()=>{if(!box.open)box.showModal();box.querySelector('[data-page="ai-lab"]').click();box.scrollTop=0};
open.onclick=showLab;
function openHash(){if(location.hash==='#ai')showLab()}
window.addEventListener('hashchange',openHash);openHash();
box.addEventListener('close',()=>{if(location.hash==='#ai')history.replaceState(null,'',location.pathname+location.search+'#live')});
})();
