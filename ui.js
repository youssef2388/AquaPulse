(()=>{
const $=s=>document.querySelector(s),all=s=>document.querySelectorAll(s),html=document.documentElement,ds=html.dataset;
const settings=$('#settings'),notice=$('#notice'),mobile=matchMedia('(max-width:950px), (max-height:540px)');
const keep={get(k){try{return localStorage.getItem(k)}catch{return null}},set(k,v){try{localStorage.setItem(k,v)}catch{}}};

// Ten progressive feature-based tiers:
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
const TOP=LEVELS.length,strip=$('#detail'),less=$('#less'),plus=$('#plus'),tour=$('#cinema'),gfxBtn=$('#graphics');
const adjustBtn=$('#adjust'),openGfxBtn=$('#open-gfx');
let level=0,ready=false,swapping=false,recovered=false,fps=0,start=0,frames=0,slow=0,fast=0,skip=0,timer;
let suggestedLevel=null,dismissedSlowFor=0,hintedUp=false,userPicked=false;

// Default starting level is 6 (Enhanced Lighting): crisp, fast, and switches 5<->6<->7<->8 with zero reload.
function guess(){return 6}
function resetSample(){fps=start=frames=slow=fast=0;skip=performance.now()+900}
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
 const badge=$('#gfx-lvl');if(badge)badge.textContent=n;
 less.disabled=n===1;plus.disabled=n===TOP;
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
 ds.quality=p.tier;notice.hidden=true;suggestedLevel=null;gfxBtn?.classList.remove('aq-nudge');
 if(save)keep.set('aq.level6',n);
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
 const saved=+keep.get('aq.level6');
 apply(saved>=1&&saved<=TOP?saved:guess(),false);
}
const pick=n=>{userPicked=true;recovered=false;apply(n)};
less.onclick=()=>pick(level-1);plus.onclick=()=>pick(level+1);
strip.oninput=()=>{userPicked=true;recovered=false;show(+strip.value);clearTimeout(timer);timer=setTimeout(()=>apply(+strip.value),140)};
tour.onclick=()=>{sheet();const a=window.__AQUAPULSE__;a?.toggleTour();tour.setAttribute('aria-pressed',!!a?.getState().cameraTour)};

let nudgeTimer;
function nudgeGraphics(){
 if(!gfxBtn)return;
 clearTimeout(nudgeTimer);
 gfxBtn.classList.remove('aq-nudge');
 void gfxBtn.offsetWidth;
 gfxBtn.classList.add('aq-nudge');
 nudgeTimer=setTimeout(()=>gfxBtn.classList.remove('aq-nudge'),4200);
}
function notify(message,opts=false){
 notice.hidden=false;
 $('#notice span').textContent=message;
 if(typeof opts==='object'&&opts){
  suggestedLevel=opts.level||null;
  adjustBtn.textContent=opts.label||'Graphics';
  adjustBtn.hidden=false;
  if(openGfxBtn)openGfxBtn.hidden=!opts.showGfx;
 }else{
  suggestedLevel=null;
  adjustBtn.textContent='Graphics';
  adjustBtn.hidden=!opts;
  if(openGfxBtn)openGfxBtn.hidden=true;
 }
}
window.aqNotify=notify;
$('#notice button:last-child').onclick=()=>{notice.hidden=true;if(suggestedLevel&&suggestedLevel<level)dismissedSlowFor=level;suggestedLevel=null};

function pickLower(cur,curFps){
 if(cur>=9)return 7;
 if(cur>=7)return cur-1;
 if(cur===6)return curFps<16?3:5;
 if(cur>=4)return 3;
 return 1;
}

window.pondFrame=now=>{
 if(!ready||swapping||document.hidden||ds.view!=='live'||now<skip)return;
 if(!start){start=now;return}
 frames++;if(now-start<1500)return;
 fps=Math.round(1000*frames/(now-start));start=now;frames=0;status();
 slow=fps<25?slow+1:0;fast=fps>=44?fast+1:0;
 tour.setAttribute('aria-pressed',!!window.__AQUAPULSE__?.getState().cameraTour);
 // Never auto-switch or interrupt the user with reloads — gently suggest via a clickable notification instead.
 const busy=settings.open||!!$('#nabda-tour-card')||!!$('.aq-tour-card')||!notice.hidden;
 if(!busy){
  if(slow>=2&&level>1&&dismissedSlowFor!==level){
   dismissedSlowFor=level;
   const target=pickLower(level,fps);
   const sameEng=LEVELS[target-1].engine===LEVELS[level-1].engine&&LEVELS[target-1].aa===LEVELS[level-1].aa;
   nudgeGraphics();
   notify(
    `Running at ${fps} FPS — tap to switch to Level ${target} (${LEVELS[target-1].label})${sameEng?' instantly':''}, or test levels in Graphics.`,
    {level:target,label:`Try Level ${target}`,showGfx:true}
   );
  }else if(fast>=2&&!hintedUp&&!userPicked&&level===6){
   hintedUp=true;
   nudgeGraphics();
   notify(
    `Smooth ${fps} FPS! Tap to try Level 7 (Enhanced · Mirror) instantly with no reload, or explore Graphics.`,
    {level:7,label:'Try Level 7',showGfx:true}
   );
  }
 }
};

// Synchronous snapshot capture inside user gesture (works reliably on Desktop & Mobile browsers).
function captureSnapshot(){
 const c=$('.twin-viewport canvas');
 if(!c||!c.width||!c.height){notify('Open Live 3D first to save a snapshot.');return}
 try{
  const dataUrl=c.toDataURL('image/png');
  if(!dataUrl||dataUrl.length<128)throw Error('Blank frame');
  const bin=atob(dataUrl.split(',')[1]);
  const bytes=new Uint8Array(bin.length);
  for(let i=0;i<bin.length;i++)bytes[i]=bin.charCodeAt(i);
  const blob=new Blob([bytes],{type:'image/png'});
  const url=URL.createObjectURL(blob);
  const a=document.createElement('a');
  a.href=url;
  a.download='AquaPulse-pond.png';
  a.rel='noopener';
  a.style.display='none';
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(()=>URL.revokeObjectURL(url),15000);
  notify('Snapshot saved! (AquaPulse-pond.png)');
 }catch(err){
  console.error('Snapshot failed',err);
  notify('Could not save snapshot. Try again in Live 3D.');
 }
}
$('#photo').onclick=()=>{
 settings.close();
 if(ds.view!=='live'){location.hash='#live';setTimeout(captureSnapshot,400);return}
 captureSnapshot();
};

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
if(ds.view==='live'){
 const preload=window.aqMobile?['assets/chunk-T4JHROZJ.js','assets/mobile-v5.js?v=G','assets/xray-lens.js?v=G']:['assets/chunk-T4JHROZJ.js','assets/pond-v5.js?v=G','assets/live-polish.js?v=G','assets/xray-lens.js?v=G'];
 for(const href of preload){const link=document.createElement('link');link.rel='modulepreload';link.href=href;document.head.append(link)}
}
function safeFallback(){return level>=9?6:level>=5?3:1}
window.pondReady=()=>{
 swapping=false;ready=true;document.body.classList.add('ready');resetSample();status();
 enhanceHudIcons();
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
   apply(fb,true);
   notify('Switched to Level '+fb+' ('+LEVELS[fb-1].label+') after a graphics interruption.',true);
   return;
  }
  keep.set('aq.level6',1);
  window.pondError(Error('Graphics interrupted'));
 });
 window.dispatchEvent(new Event('aq:ready'));
};
window.pondError=err=>{
 swapping=false;ready=false;console.error(err);
 if(level>1&&!recovered){
  recovered=true;
  const fb=safeFallback();
  apply(fb,true);
  return;
 }
 keep.set('aq.level6',1);
 $('#loading span').textContent=document.body.classList.contains('started')?'The 3D view stopped. Retry, or choose a lower level in Graphics.':'Could not load the demo. Check your connection and retry.';
 $('#loading div').hidden=false;
};
function openGraphics(){notice.hidden=true;gfxBtn?.classList.remove('aq-nudge');status();settings.showModal()}
gfxBtn.onclick=openGraphics;
if(openGfxBtn)openGfxBtn.onclick=openGraphics;
adjustBtn.onclick=()=>{
 if(suggestedLevel){const t=suggestedLevel;suggestedLevel=null;notice.hidden=true;pick(t);return}
 openGraphics();
};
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
