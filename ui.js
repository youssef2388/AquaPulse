(()=>{
const $=s=>document.querySelector(s),all=s=>document.querySelectorAll(s),html=document.documentElement,ds=html.dataset;
const settings=$('#settings'),notice=$('#notice'),mobile=matchMedia('(max-width:950px), (max-height:540px)');
const keep={get(k){try{return localStorage.getItem(k)}catch{return null}},set(k,v){try{localStorage.setItem(k,v)}catch{}}};

// Ten progressive tiers:
//  1-2: Lite (single-pass baked room, zero FBOs)
//  3-5: Fast 3D (full 3D conservatory, fast single-pass lighting; MSAA at 5)
//  6-8: Enhanced 3D (builds live on top of Fast 3D MSAA with zero reload:
//       6 = per-pixel lighting, caustics & Fresnel glass;
//       7 = mirror floor, sun shadow & rich Fresnel water;
//       8 = underwater god-rays, 4-ray mirror, filmic tone & AP-R2 sensor)
//  9-10: Original (full PBR cinema engine: 9 = Low/Balanced, 10 = Full Ultra)
const LEVELS=[
 {engine:'lite',aa:false,px:1.35,mp:.50,mesh:.65,bias:.85,detail:2,fx:0,bubbles:15, probe:0,tier:'low',   label:'Lite · Battery',       desc:'Baked room · 1-pass · fastest'},
 {engine:'lite',aa:false,px:2.00,mp:1.00,mesh:.90,bias:.30,detail:5,fx:0,bubbles:25, probe:0,tier:'medium',label:'Lite · Crisp',         desc:'Baked room · sharp native detail'},
 {engine:'fast',aa:false,px:1.40,mp:.62,mesh:.78,bias:.45,detail:4,fx:0,bubbles:28, probe:0,tier:'low',   label:'Fast 3D · Smooth',     desc:'3D conservatory · fast lighting'},
 {engine:'fast',aa:false,px:1.85,mp:1.20,mesh:1.00,bias:0,  detail:6,fx:0,bubbles:45, probe:0,tier:'medium',label:'Fast 3D · Sharp',      desc:'3D conservatory · sharp textures'},
 {engine:'fast',aa:true, px:2.00,mp:1.55,mesh:1.10,bias:-.20,detail:6,fx:0,bubbles:65,probe:0,tier:'medium',label:'Fast 3D · MSAA',       desc:'3D conservatory · hardware AA'},
 {engine:'fast',aa:true, px:2.00,mp:1.55,mesh:1.10,bias:-.25,detail:7,fx:1,bubbles:95,probe:0,tier:'high',  label:'Enhanced · Lighting',  desc:'Per-pixel lighting, caustics & Fresnel glass'},
 {engine:'fast',aa:true, px:2.00,mp:1.55,mesh:1.15,bias:-.30,detail:8,fx:2,bubbles:140,probe:0,tier:'high', label:'Enhanced · Mirror',    desc:'Reflective floor, sun shadow & rich water'},
 {engine:'fast',aa:true, px:2.00,mp:1.65,mesh:1.20,bias:-.35,detail:9,fx:3,bubbles:200,probe:1,tier:'high', label:'Enhanced · Showcase',  desc:'God-rays, 4-ray mirror & AP-R2 sensor'},
 {engine:'pbr', aa:false,px:1.30,mp:1.15,div:4,ao:0, fog:0, water:0, shadow:1024,sun:3,mesh:.78,bubbles:750, crisp:.08,bloom:1,smaa:0,polish:0,probe:1,lens:0,tier:'medium',label:'Original · Low',  desc:'Original PBR · shadows & bloom (PC / flagship)'},
 {engine:'pbr', aa:false,px:2.00,mp:4.20,div:2,ao:14,fog:44,water:24,shadow:3072,sun:1,mesh:1.00,bubbles:1800,crisp:0,  bloom:1,smaa:1,polish:1,probe:1,lens:1,tier:'high',  label:'Original · Full', desc:'Original cinema · SSAO, SMAA & 3K shadows'}
];
const TOP=LEVELS.length,strip=$('#detail'),less=$('#less'),plus=$('#plus'),auto=$('#auto'),tour=$('#cinema');
const phone=matchMedia('(pointer:coarse)').matches&&Math.min(screen.width,screen.height)<600;
let level=0,ready=false,swapping=false,recovered=false,mode='auto',fps=0,start=0,frames=0,slow=0,fast=0,skip=0,warned=false,ceiling=TOP,hit=0,timer;

function guess(){
 const small=(navigator.deviceMemory??8)<4||(navigator.hardwareConcurrency??8)<5;
 if(phone)return small?1:5;
 return small?6:9;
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
 if(save){keep.set('aq.level3',n);keep.set('aq.auto3',mode==='auto'?'1':'0')}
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
 const saved=+keep.get('aq.level3');
 mode=keep.get('aq.auto3')==='0'?'manual':'auto';
 apply(saved>=1&&saved<=TOP?saved:guess(),false);
}
const pick=n=>{mode='manual';recovered=false;apply(n)};
less.onclick=()=>pick(level-1);plus.onclick=()=>pick(level+1);
strip.oninput=()=>{mode='manual';recovered=false;show(+strip.value);clearTimeout(timer);timer=setTimeout(()=>apply(+strip.value),140)};
auto.onclick=()=>{mode=mode==='auto'?'manual':'auto';ceiling=TOP;recovered=false;apply(level)};
tour.onclick=()=>{sheet();const a=window.__AQUAPULSE__;a?.toggleTour();tour.setAttribute('aria-pressed',!!a?.getState().cameraTour)};

function notify(message,action=false){notice.hidden=false;$('#notice span').textContent=message;$('#adjust').hidden=!action}
window.aqNotify=notify;
$('#notice button:last-child').onclick=()=>notice.hidden=true;
let snap=false;
window.pondFrame=now=>{
 if(snap){snap=false;$('.twin-viewport canvas')?.toBlob(b=>{if(!b)return;const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='AquaPulse pond.png';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000)},'image/png')}
 if(!ready||swapping||document.hidden||ds.view!=='live'||now<skip)return;
 if(!start){start=now;return}
 frames++;if(now-start<1400)return;
 fps=Math.round(1000*frames/(now-start));start=now;frames=0;status();
 // Accept 26+ FPS as comfortable (so ~30 FPS Enhanced Showcase stays locked without dropping).
 slow=fps<26?slow+1:0;fast=fps>=42?fast+1:0;
 tour.setAttribute('aria-pressed',!!window.__AQUAPULSE__?.getState().cameraTour);
 if(mode==='auto'){
  if(slow>=2&&level>1){
   ceiling=level-1;hit=now;
   const drop=fps<14&&level>=9?7:level-(fps<15?2:1);
   apply(Math.max(1,drop));
  }else if(fast>=3&&level<TOP&&(level<ceiling||now-hit>90000)){
   // Climb smoothly within the current engine (5->6->7->8 or 9->10) with zero reload!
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

function view(){
 const page=location.hash.match(/^#(overview|ai)\b/)?.[1]||'live',moved=ds.view!==page;ds.view=page;
 document.title='AquaPulse • '+{live:'Live pond',overview:'Overview',ai:'AI Lab'}[page];
 all('#bar a').forEach(a=>a.setAttribute('aria-current',a.hash==='#'+page?'page':'false'));
 sheet();notice.hidden=true;resetSample();status();
 const part=page==='ai'&&location.hash.length>3&&$(location.hash);
 requestAnimationFrame(()=>part?part.scrollIntoView({behavior:moved?'instant':'smooth'}):page==='ai'&&scrollTo(0,0));
}
view();addEventListener('hashchange',view);
if(ds.view==='live'){
 const preload=window.aqMobile?['assets/chunk-T4JHROZJ.js','assets/mobile-v5.js?v=E']:['assets/chunk-T4JHROZJ.js','assets/pond-v5.js?v=E','assets/live-polish.js?v=E'];
 for(const href of preload){const link=document.createElement('link');link.rel='modulepreload';link.href=href;document.head.append(link)}
}
function safeFallback(){return level>=9?7:level>=5?3:1}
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
   const fb=safeFallback();
   mode='auto';ceiling=fb;
   apply(fb,true);
   notify('Switched to '+LEVELS[fb-1].label+' to keep 3D running smoothly.',true);
   return;
  }
  keep.set('aq.level3',1);
  window.pondError(Error('Graphics interrupted'));
 });
 window.dispatchEvent(new Event('aq:ready'));
};
window.pondError=err=>{
 swapping=false;ready=false;console.error(err);
 if(level>1&&!recovered){
  recovered=true;
  const fb=safeFallback();
  mode='auto';ceiling=fb;
  apply(fb,true);
  return;
 }
 keep.set('aq.level3',1);
 $('#loading span').textContent=document.body.classList.contains('started')?'The 3D view stopped. Retry, or choose a lower level in Graphics.':'Could not load the demo. Check your connection and retry.';
 $('#loading div').hidden=false;
};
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
