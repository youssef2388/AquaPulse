(()=>{
const $=s=>document.querySelector(s),all=s=>document.querySelectorAll(s),html=document.documentElement,ds=html.dataset;
const settings=$('#settings'),notice=$('#notice'),mobile=matchMedia('(max-width:950px), (max-height:540px)');
const keep={get(k){try{return localStorage.getItem(k)}catch{return null}},set(k,v){try{localStorage.setItem(k,v)}catch{}}};

// Ten tuned levels of one scene. Lighting, water, materials and fish stay consistent;
// levels 1–4 are extra light for older phones, 6–7 hit the crisp 50–60 FPS mobile sweet spot,
// and 8–10 deliver full desktop showcase detail.
const names=['px','mp','div','ao','fog','water','shadow','sun','mesh','bubbles','crisp','tier'];
const LABELS=['Ultra-Light','Feather','Light','Smooth','Balanced','Mobile Crisp','Mobile Pro','High','Ultra','Showcase'];
const LEVELS=[
 [ .65, .28,4, 3, 5, 4,  512,6,.42, 140,.20,'low'],
 [ .80, .38,4, 4, 7, 5,  512,5,.50, 220,.18,'low'],
 [ .95, .55,4, 5,10, 7,  768,4,.58, 320,.16,'low'],
 [1.10, .80,3, 6,14, 9, 1024,3,.70, 480,.14,'medium'],
 [1.22,1.08,3, 8,18,11, 1024,3,.78, 650,.12,'medium'],
 [1.35,1.40,2, 8,22,13, 1024,2,.86, 850,.10,'medium'],
 [1.45,1.75,2,10,28,16, 1536,2,.92,1100,.08,'medium'],
 [1.50,2.30,2,12,36,20, 2048,2, 1 ,1400,.05,'high'],
 [1.75,3.20,2,14,44,24, 2048,1, 1 ,1800, 0 ,'high'],
 [2.00,4.20,2,14,44,24, 3072,1, 1 ,1800, 0 ,'high']
];
const TOP=LEVELS.length,strip=$('#detail'),less=$('#less'),plus=$('#plus'),auto=$('#auto'),tour=$('#cinema');
const phone=matchMedia('(pointer:coarse)').matches&&Math.min(screen.width,screen.height)<600;
let level=0,ready=false,mode='auto',fps=0,start=0,frames=0,slow=0,fast=0,skip=0,warned=false,ceiling=TOP,hit=0,timer;

// Smart starting level: capable phones begin at Level 6 (the 50–60 FPS sweet spot).
function guess(){
 const small=(navigator.deviceMemory??8)<4||(navigator.hardwareConcurrency??8)<5;
 return (phone?6:8)-(small?2:0);
}
function resetSample(){fps=start=frames=slow=fast=0;skip=performance.now()+700}
function status(){
 $('#stats').textContent=ds.view!=='live'?'FPS in Live 3D':!ready?'Loading…':fps?fps+' FPS':'Measuring…';
 const c=$('.twin-viewport canvas');
 $('#picture').textContent=ready&&c?.width>99?'Rendered at '+c.width+' × '+c.height+' · '+(LEVELS[level-1]?.[11]||''):'';
}
function show(n){
 strip.value=n;strip.style.setProperty('--at',(n-1)/(TOP-1));strip.setAttribute('aria-valuetext','Level '+n+' of '+TOP+' ('+LABELS[n-1]+')');
 $('#preset').textContent=n;$('#word').textContent=LABELS[n-1]+' · '+n+'/'+TOP;
 const badge=$('#gfx-lvl');if(badge)badge.textContent=n;
 less.disabled=n===1;plus.disabled=n===TOP;auto.setAttribute('aria-pressed',mode==='auto');
}
function apply(n,save=true){
 n=Math.max(1,Math.min(TOP,n));clearTimeout(timer);const first=!level;level=n;show(n);
 const p=window.aqProfile={level:n};LEVELS[n-1].forEach((v,i)=>p[names[i]]=v);
 p.ratio=(w,h)=>Math.min(devicePixelRatio||1,p.px,Math.sqrt(p.mp*1e6/Math.max(1,w*h)));
 ds.quality=p.tier;notice.hidden=true;
 if(save){keep.set('aq.level',n);keep.set('aq.auto',mode==='auto'?'1':'0')}
 if(!first)window.dispatchEvent(new Event('aq:quality'));
 resetSample();requestAnimationFrame(status);
}
{const saved=+keep.get('aq.level');mode=keep.get('aq.auto')==='0'?'manual':'auto';apply(saved>=1&&saved<=TOP?saved:guess(),false)}
const pick=n=>{mode='manual';apply(n)};
less.onclick=()=>pick(level-1);plus.onclick=()=>pick(level+1);
strip.oninput=()=>{mode='manual';show(+strip.value);clearTimeout(timer);timer=setTimeout(()=>apply(+strip.value),90)};
auto.onclick=()=>{mode=mode==='auto'?'manual':'auto';ceiling=TOP;apply(level)};
tour.onclick=()=>{sheet();const a=window.__AQUAPULSE__;a?.toggleTour();tour.setAttribute('aria-pressed',!!a?.getState().cameraTour)};
window.aqSceneKey='one';

function notify(message,action=false){notice.hidden=false;$('#notice span').textContent=message;$('#adjust').hidden=!action}
window.aqNotify=notify;
$('#notice button:last-child').onclick=()=>notice.hidden=true;
let snap=false;
window.pondFrame=now=>{
 if(snap){snap=false;$('.twin-viewport canvas')?.toBlob(b=>{if(!b)return;const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='AquaPulse pond.png';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000)},'image/png')}
 if(!ready||document.hidden||ds.view!=='live'||now<skip)return;
 if(!start){start=now;return}
 frames++;if(now-start<1300)return;
 fps=Math.round(1000*frames/(now-start));start=now;frames=0;status();
 slow=fps<31?slow+1:0;fast=fps>=52?fast+1:0;
 tour.setAttribute('aria-pressed',!!window.__AQUAPULSE__?.getState().cameraTour);
 if(mode==='auto'){
  if(slow>=2&&level>1){ceiling=level-1;hit=now;apply(level-(fps<18?2:1))}
  else if(fast>=2&&level<TOP&&(level<ceiling||now-hit>90000))apply(level+1);
 }else if(slow>=3&&level>1&&!warned&&!settings.open){warned=true;notify('Running at '+fps+' FPS. A lower level will be smoother.',true)}
};
$('#photo').onclick=()=>{settings.close();if(ds.view!=='live')location.hash='#live';snap=true};
$('#xray-toggle')?.addEventListener('click',()=>{if(ds.view!=='live')location.hash='#live';window.__aqXRay?.toggle();syncXRayBtn()});
window.addEventListener('aq:xray',syncXRayBtn);
document.addEventListener('visibilitychange',resetSample);window.addEventListener('resize',resetSample);

// Inject crisp AquaPulse icons into the 3D HUD action buttons & World toggle cleanly & idempotently.
const HUD_ICONS={
 critical:'<svg class="aq-hud-ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 2.8 19a1.2 1.2 0 0 0 1 1.8h16.4a1.2 1.2 0 0 0 1-1.8L12 3Z"/><path d="M12 9.5v4.5m0 3.2h.01"/></svg>',
 pid:'<svg class="aq-hud-ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 13.5c2.2-5.5 4.4-5.5 6.6 0s4.2 4.2 6.2-1.2c1.2-3.2 2.7-3.2 5.2-1.3"/><circle cx="19.5" cy="11" r="1.6" fill="currentColor" stroke="none"/></svg>',
 reset:'<svg class="aq-hud-ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 12a7.5 7.5 0 1 1 2.2 5.3"/><path d="M4.5 7.5v4.5H9"/></svg>',
 world:'<svg class="aq-hud-ic" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M3.8 12h16.4M12 3.5a12 12 0 0 1 0 17M12 3.5a12 12 0 0 0 0 17"/></svg>',
 xray:'<svg class="aq-hud-ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v3m0 12v3M3 12h3m12 0h3"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none"/></svg>'
};
function syncXRayBtn(){
 const on=!!window.__aqXRay?.on;
 const t=$('#xray-toggle');
 if(t){t.setAttribute('aria-pressed',String(on));const em=t.querySelector('.xr-state');if(em)em.textContent=on?'ON':'OFF'}
 const d=$('.aq-xray-drawer-btn');
 if(d)d.setAttribute('aria-pressed',String(on));
}
function enhanceHudIcons(){
 const addIc=(sel,svg,prepend=true)=>{
  const el=$(sel);
  if(!el||el.querySelector('.aq-hud-ic'))return;
  el.insertAdjacentHTML(prepend?'afterbegin':'beforeend',svg);
 };
 addIc('.btn-critical',HUD_ICONS.critical);
 addIc('.btn-pid > span:first-child',HUD_ICONS.pid);
 addIc('.btn-reset',HUD_ICONS.reset);
 const gear=$('.gear-toggle-btn');
 if(gear && !gear.dataset.aqEnhanced){
  gear.dataset.aqEnhanced='1';
  gear.innerHTML=HUD_ICONS.world+'<span class="aq-gear-lbl">World & Cam</span>';
 }
 const ws=$('.world-drawer .world-section');
 if(ws && !ws.querySelector('.aq-xray-drawer-btn')){
  const xb=document.createElement('button');
  xb.type='button';xb.className='pill-tool-btn world-pill-btn aq-xray-drawer-btn';
  xb.title='Thermal & O₂ X-Ray Vision (T)';xb.setAttribute('aria-pressed',String(!!window.__aqXRay?.on));
  xb.innerHTML=HUD_ICONS.xray+'<span>X-Ray</span>';
  xb.onclick=()=>{window.__aqXRay?.toggle();syncXRayBtn()};
  ws.append(xb);
 }
 syncXRayBtn();
}

function sheet(next=''){
 ds.sheet=next;window.__AQUAPULSE__?.setRightTab(next==='world'?'world':next||'controls');
 all('#mobile [data-open]').forEach(b=>b.setAttribute('aria-expanded',String(b.dataset.open===next)));
}
window.aqSheet=sheet;
mobile.addEventListener('change',()=>sheet());
all('#mobile [data-open]').forEach(b=>b.onclick=()=>sheet(ds.sheet===b.dataset.open?'':b.dataset.open));
document.addEventListener('pointerdown',e=>{if(ds.sheet&&!e.target.closest('.panel-dock,#mobile,#nabda-chat,#nabda,.aq-tour-card'))sheet()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')sheet()});

function view(){
 const page=location.hash.match(/^#(overview|ai)\b/)?.[1]||'live',moved=ds.view!==page;ds.view=page;
 document.title='AquaPulse • '+{live:'Live pond',overview:'Overview',ai:'AI Lab'}[page];
 all('#bar a').forEach(a=>a.setAttribute('aria-current',a.hash==='#'+page?'page':'false'));
 sheet();notice.hidden=true;resetSample();status();
 const part=page==='ai'&&location.hash.length>3&&$(location.hash);
 requestAnimationFrame(()=>part?part.scrollIntoView({behavior:moved?'instant':'smooth'}):page==='ai'&&scrollTo(0,0));
}
view();addEventListener('hashchange',view);
if(ds.view==='live')for(const href of ['assets/chunk-T4JHROZJ.js','assets/pond-v5.js?v=C','assets/live-polish.js?v=D']){
 const link=document.createElement('link');link.rel='modulepreload';link.href=href;document.head.append(link)
}
window.pondReady=()=>{ready=true;document.body.classList.add('ready');resetSample();status();
 enhanceHudIcons();
 const world=$('.world-drawer');
 if(!window.aqStageListener){window.aqStageListener=true;$('.twin-stage').addEventListener('click',e=>{if(mobile.matches&&e.target.closest('.cam-pad-btn,.cam-action,.world-probe-btn')){window.__AQUAPULSE__?.setRightTab('controls');sheet()}});}
 if(world)new MutationObserver(()=>{if(mobile.matches&&world.hidden&&ds.sheet==='world')sheet()}).observe(world,{attributes:true,attributeFilter:['hidden']});
 $('.twin-viewport canvas')?.addEventListener('webglcontextlost',e=>{if(!e.target.isConnected)return;ready=false;document.body.classList.remove('ready');if(level>3)keep.set('aq.level',level-3);window.pondError(Error('Graphics interrupted'))});
 window.dispatchEvent(new Event('aq:ready'));
};
window.pondError=err=>{console.error(err);$('#loading span').textContent=document.body.classList.contains('started')?'The 3D view stopped. Retry, or choose a lower level in Graphics.':'Could not load the demo. Check your connection and retry.';$('#loading div').hidden=false};
$('#graphics').onclick=$('#adjust').onclick=()=>{notice.hidden=true;status();settings.showModal()};
all('dialog [data-close]').forEach(b=>b.onclick=()=>b.closest('dialog').close());
all('dialog').forEach(d=>d.onclick=e=>{const r=d.getBoundingClientRect();if(e.target===d&&(e.clientY<r.top||e.clientX<r.left||e.clientX>r.right||e.clientY>r.bottom))d.close()});

const full=$('#full');
function fs(){const on=!!(document.fullscreenElement||document.webkitFullscreenElement);full.setAttribute('aria-pressed',String(on));full.title=on?'Exit fullscreen':'Fullscreen';full.setAttribute('aria-label',full.title)}
document.addEventListener('fullscreenchange',fs);document.addEventListener('webkitfullscreenchange',fs);
full.onclick=async()=>{try{if(document.fullscreenElement||document.webkitFullscreenElement)await(document.exitFullscreen||document.webkitExitFullscreen).call(document);
 else await(html.requestFullscreen||html.webkitRequestFullscreen).call(html);fs()}catch{notify('Fullscreen unavailable. On iPhone, use Share → Add to Home Screen.')}};
fs();
const pond=()=>window.__AQUAPULSE__?.getState();
addEventListener('keydown',e=>{if(e.code==='KeyV'||e.key==='Escape')requestAnimationFrame(()=>tour.setAttribute('aria-pressed',!!pond()?.cameraTour))});
window.addEventListener('aquapulse:fused-telemetry',()=>{const h=pond()?.fused.healthStatus;if(h&&$('#health').textContent!==h)$('#health').textContent=h});
})();
