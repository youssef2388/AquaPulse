(()=>{
const $=s=>document.querySelector(s),all=s=>document.querySelectorAll(s),html=document.documentElement,ds=html.dataset;
const settings=$('#settings'),notice=$('#notice'),mobile=matchMedia('(max-width:950px), (max-height:540px)');
const keep={get(k){try{return localStorage.getItem(k)}catch{return null}},set(k,v){try{localStorage.setItem(k,v)}catch{}}};

// Ten feature-based tiers (1-2 Lite, 3-5 Fast 3D, 6-7 Full PBR, 8-10 Cinema).
// Lower levels drop heavy GPU passes & FBOs instead of crushing resolution,
// so phones stay crisp, smooth and free of WebGL context-loss crashes.
const LEVELS=[
 // 1-2: Lite (single-pass baked room, zero FBOs, zero shadows, <25 MB VRAM)
 {engine:'lite',aa:false,px:1.35,mp:.50,mesh:.65,bias:.85,detail:2,tier:'low',   label:'Lite · Battery',     desc:'Baked room · 1-pass · fastest'},
 {engine:'lite',aa:false,px:2.00,mp:1.00,mesh:.90,bias:.30,detail:5,tier:'medium',label:'Lite · Crisp',       desc:'Baked room · sharp native detail'},
 // 3-5: Fast 3D (real 3D conservatory & Nile sky, fast single-pass lighting, zero FBOs)
 {engine:'fast',aa:false,px:1.40,mp:.62,mesh:.78,bias:.45,detail:4,tier:'low',   label:'Fast 3D · Smooth',   desc:'3D conservatory · fast lighting'},
 {engine:'fast',aa:false,px:1.85,mp:1.20,mesh:1.00,bias:0,  detail:6,tier:'medium',label:'Fast 3D · Sharp',    desc:'3D conservatory · caustics & sharp'},
 {engine:'fast',aa:true, px:2.00,mp:1.60,mesh:1.15,bias:-.25,detail:7,tier:'high',label:'Fast 3D · MSAA',     desc:'3D conservatory · hardware AA'},
 // 6-7: Full PBR (real refraction & ripples, minimal passes, no bloom/SMAA/SSAO/volumetrics)
 {engine:'pbr', aa:false,px:1.30,mp:.95, div:4,ao:0, fog:-1,water:0, shadow:0,   sun:4,mesh:.65,bubbles:400, crisp:.08,bloom:0,smaa:0,polish:0,probe:0,lens:0,tier:'low',   label:'Full PBR · Clean',   desc:'Real glass & water · no heavy FX'},
 {engine:'pbr', aa:false,px:1.45,mp:1.35,div:3,ao:0, fog:0, water:0, shadow:1024,sun:3,mesh:.80,bubbles:650, crisp:.06,bloom:0,smaa:0,polish:0,probe:1,lens:0,tier:'medium',label:'Full PBR · Shadows', desc:'Sun shadows & AP-R2 sensor'},
 // 8-10: Cinema (full atmospheric pipeline for strong GPUs)
 {engine:'pbr', aa:false,px:1.50,mp:1.85,div:2,ao:0, fog:14,water:10,shadow:1536,sun:2,mesh:.92,bubbles:1000,crisp:.04,bloom:1,smaa:0,polish:0,probe:1,lens:1,tier:'medium',label:'Cinema · Glow',      desc:'God-rays, water shafts & bloom'},
 {engine:'pbr', aa:false,px:1.75,mp:2.80,div:2,ao:10,fog:28,water:18,shadow:2048,sun:2,mesh:1.00,bubbles:1400,crisp:0, bloom:1,smaa:1,polish:1,probe:1,lens:1,tier:'high',  label:'Cinema · High',      desc:'SSAO, floor mirror & SMAA'},
 {engine:'pbr', aa:false,px:2.00,mp:4.20,div:2,ao:14,fog:44,water:24,shadow:3072,sun:1,mesh:1.00,bubbles:1800,crisp:0, bloom:1,smaa:1,polish:1,probe:1,lens:1,tier:'high',  label:'Cinema · Ultra',     desc:'3K shadows & maximum detail'}
];
const TOP=LEVELS.length,strip=$('#detail'),less=$('#less'),plus=$('#plus'),auto=$('#auto'),tour=$('#cinema');
const phone=matchMedia('(pointer:coarse)').matches&&Math.min(screen.width,screen.height)<600;
let level=0,ready=false,swapping=false,recovered=false,mode='auto',fps=0,start=0,frames=0,slow=0,fast=0,skip=0,warned=false,ceiling=TOP,hit=0,timer;

// Safe first-visit defaults: phones start on single-pass Fast 3D (or Lite on low-RAM phones),
// desktops start on Cinema Glow and climb/drop smoothly.
function guess(){
 const small=(navigator.deviceMemory??8)<4||(navigator.hardwareConcurrency??8)<5;
 if(phone)return small?1:3;
 return small?5:8;
}
function resetSample(){fps=start=frames=slow=fast=0;skip=performance.now()+850}
function status(){
 $('#stats').textContent=ds.view!=='live'?'FPS in Live 3D':!ready?'Loading…':fps?fps+' FPS':'Measuring…';
 const c=$('.twin-viewport canvas'),p=window.aqProfile;
 const dim=ready&&c?.width>99?' · '+c.width+' × '+c.height:'';
 $('#picture').textContent=(p?.desc||'')+dim;
}
function show(n){
 const cfg=LEVELS[n-1];
 strip.value=n;strip.style.setProperty('--at',(n-1)/(TOP-1));strip.setAttribute('aria-valuetext','Level '+n+' of '+TOP+' — '+cfg.label);
 $('#preset').textContent=n;$('#word').textContent=cfg.label;
 less.disabled=n===1;plus.disabled=n===TOP;auto.setAttribute('aria-pressed',mode==='auto');
 const c=$('.twin-viewport canvas');
 const dim=ready&&level===n&&c?.width>99?' · '+c.width+' × '+c.height:'';
 $('#picture').textContent=cfg.desc+dim;
}
function apply(n,save=true){
 n=Math.max(1,Math.min(TOP,n));clearTimeout(timer);
 const first=!level,beforeKey=window.aqSceneKey;
 level=n;show(n);
 const cfg=LEVELS[n-1];
 const p=window.aqProfile={level:n,...cfg};
 p.ratio=(w,h)=>Math.min(devicePixelRatio||1,p.px,Math.sqrt(p.mp*1e6/Math.max(1,w*h)));
 const sceneKey=cfg.engine+(cfg.aa?'-aa':'');
 window.aqSceneKey=sceneKey;
 window.aqEngine=cfg.engine;
 window.aqLite=cfg.engine==='lite';
 window.aqMobile=cfg.engine!=='pbr';
 ds.quality=p.tier;notice.hidden=true;
 if(save){keep.set('aq.level2',n);keep.set('aq.auto2',mode==='auto'?'1':'0')}
 if(!first){
  if(beforeKey&&beforeKey!==sceneKey){
   swapping=true;ready=false;sheet();document.body.classList.remove('ready');
   $('#loading span').textContent='Switching to '+cfg.label+'…';$('#loading div').hidden=true;
   window.swapScene?.();
  }else window.dispatchEvent(new Event('aq:quality'));
 }
 resetSample();requestAnimationFrame(status);
}
{
 const saved=+keep.get('aq.level2');
 mode=keep.get('aq.auto2')==='0'?'manual':'auto';
 apply(saved>=1&&saved<=TOP?saved:guess(),false);
}
const pick=n=>{mode='manual';recovered=false;apply(n)};
less.onclick=()=>pick(level-1);plus.onclick=()=>pick(level+1);
// While the finger slides, the number & label follow at once and the scene updates shortly after.
strip.oninput=()=>{mode='manual';recovered=false;show(+strip.value);clearTimeout(timer);timer=setTimeout(()=>apply(+strip.value),140)};
auto.onclick=()=>{mode=mode==='auto'?'manual':'auto';ceiling=TOP;recovered=false;apply(level)};
tour.onclick=()=>{sheet();const a=window.__AQUAPULSE__;a?.toggleTour();tour.setAttribute('aria-pressed',!!a?.getState().cameraTour)};

function notify(message,action=false){notice.hidden=false;$('#notice span').textContent=message;$('#adjust').hidden=!action}
window.aqNotify=notify;
$('#notice button:last-child').onclick=()=>notice.hidden=true;
let snap=false;
window.pondFrame=now=>{
 // The picture has just been drawn, so this is the moment it can be saved.
 if(snap){snap=false;$('.twin-viewport canvas')?.toBlob(b=>{if(!b)return;const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='AquaPulse pond.png';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000)},'image/png')}
 if(!ready||swapping||document.hidden||ds.view!=='live'||now<skip)return;
 if(!start){start=now;return}
 frames++;if(now-start<1400)return;
 fps=Math.round(1000*frames/(now-start));start=now;frames=0;status();
 slow=fps<28?slow+1:0;fast=fps>=50?fast+1:0;
 tour.setAttribute('aria-pressed',!!window.__AQUAPULSE__?.getState().cameraTour);
 if(mode==='auto'){
  if(slow>=2&&level>1){
   ceiling=level-1;hit=now;
   // Drop swiftly out of a struggling tier (e.g. PBR -> Fast 3D or Fast 3D -> Lite)
   const drop=fps<15&&level>=6?Math.min(level-2,4):level-(fps<16?2:1);
   apply(Math.max(1,drop));
  }else if(fast>=3&&level<TOP&&(level<ceiling||now-hit>90000)){
   // Climb automatically only within the same engine so Auto never interrupts with a reload.
   const next=LEVELS[level];
   const cur=LEVELS[level-1];
   if(next&&next.engine===cur.engine&&next.aa===cur.aa)apply(level+1);
  }
 }else if(slow>=3&&level>1&&!warned&&!settings.open){warned=true;notify('Running at '+fps+' FPS. A lower level will be smoother.',true)}
};
$('#photo').onclick=()=>{settings.close();if(ds.view!=='live')location.hash='#live';snap=true};
document.addEventListener('visibilitychange',resetSample);window.addEventListener('resize',resetSample);

function sheet(next=''){
 ds.sheet=next;window.__AQUAPULSE__?.setRightTab(next==='world'?'world':next||'controls');
 all('#mobile [data-open]').forEach(b=>b.setAttribute('aria-expanded',String(b.dataset.open===next)));
}
window.aqSheet=sheet;
mobile.addEventListener('change',()=>sheet());
all('#mobile [data-open]').forEach(b=>b.onclick=()=>sheet(ds.sheet===b.dataset.open?'':b.dataset.open));
document.addEventListener('pointerdown',e=>{if(ds.sheet&&!e.target.closest('.panel-dock,#mobile,#nabda-chat,#nabda'))sheet()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')sheet()});

// Three ordinary pages: #live, #overview and #ai. #ai-tests opens AI Lab at that part.
function view(){
 const page=location.hash.match(/^#(overview|ai)\b/)?.[1]||'live',moved=ds.view!==page;ds.view=page;
 document.title='AquaPulse • '+{live:'Live pond',overview:'Overview',ai:'AI Lab'}[page];
 all('#bar a').forEach(a=>a.setAttribute('aria-current',a.hash==='#'+page?'page':'false'));
 sheet();notice.hidden=true;resetSample();status();
 const part=page==='ai'&&location.hash.length>3&&$(location.hash);
 // The dashboard scrolls to the top on every change of address, so go after it.
 requestAnimationFrame(()=>part?part.scrollIntoView({behavior:moved?'instant':'smooth'}):page==='ai'&&scrollTo(0,0));
}
view();addEventListener('hashchange',view);
if(ds.view==='live'){
 const preload=window.aqMobile?['assets/chunk-T4JHROZJ.js','assets/mobile-v5.js?v=D']:['assets/chunk-T4JHROZJ.js','assets/pond-v5.js?v=D','assets/live-polish.js?v=D'];
 for(const href of preload){const link=document.createElement('link');link.rel='modulepreload';link.href=href;document.head.append(link)}
}
window.pondReady=()=>{
 swapping=false;ready=true;document.body.classList.add('ready');resetSample();status();
 const world=$('.world-drawer');
 if(!window.aqStageListener){window.aqStageListener=true;$('.twin-stage').addEventListener('click',e=>{if(mobile.matches&&e.target.closest('.cam-pad-btn,.cam-action,.world-probe-btn')){window.__AQUAPULSE__?.setRightTab('controls');sheet()}});}
 if(world)new MutationObserver(()=>{if(mobile.matches&&world.hidden&&ds.sheet==='world')sheet()}).observe(world,{attributes:true,attributeFilter:['hidden']});
 const canvas=$('.twin-viewport canvas');
 canvas?.addEventListener('webglcontextlost',e=>{
  if(swapping||!e.target.isConnected)return;
  e.preventDefault();
  ready=false;document.body.classList.remove('ready');
  if(level>1&&!recovered){
   recovered=true;
   const fallback=level>=6?3:1;
   mode='auto';ceiling=fallback;
   apply(fallback,true);
   notify('Switched to '+LEVELS[fallback-1].label+' to keep 3D running smoothly.',true);
   return;
  }
  keep.set('aq.level2',1);
  window.pondError(Error('Graphics interrupted'));
 });
 window.dispatchEvent(new Event('aq:ready'));
};
window.pondError=err=>{
 swapping=false;ready=false;console.error(err);
 if(level>1&&!recovered){
  recovered=true;
  const fallback=level>=6?3:1;
  mode='auto';ceiling=fallback;
  apply(fallback,true);
  return;
 }
 keep.set('aq.level2',1);
 $('#loading span').textContent=document.body.classList.contains('started')?'The 3D view stopped. Retry, or choose a lower level in Graphics.':'Could not load the demo. Check your connection and retry.';
 $('#loading div').hidden=false;
};
$('#graphics').onclick=$('#adjust').onclick=()=>{notice.hidden=true;status();settings.showModal()};
all('dialog [data-close]').forEach(b=>b.onclick=()=>b.closest('dialog').close());
all('dialog').forEach(d=>d.onclick=e=>{const r=d.getBoundingClientRect();if(e.target===d&&(e.clientY<r.top||e.clientX<r.left||e.clientX>r.right||e.clientY>r.bottom))d.close()});

// Full screen only when the button is pressed.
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
