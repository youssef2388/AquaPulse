(()=>{
const $=s=>document.querySelector(s),all=s=>document.querySelectorAll(s),html=document.documentElement,ds=html.dataset;
const settings=$('#settings'),notice=$('#notice'),mobile=matchMedia('(max-width:950px), (max-height:540px)');
const keep={get(k){try{return localStorage.getItem(k)}catch{return null}},set(k,v){try{localStorage.setItem(k,v)}catch{}}};

// Ten steps of one scene. Lights, water, materials and fish are the same in all
// of them; a step only changes how finely they are drawn, so nothing reloads.
// px: sharpest pixel ratio, mp: most megapixels, div: size of the soft-shadow and
// haze layers, ao/fog/water: samples per pixel, shadow: sun shadow map, sun: frames
// between shadow updates, mesh: fish detail, crisp: sharpening when pixels are few.
const names=['px','mp','div','ao','fog','water','shadow','sun','mesh','bubbles','crisp','tier'];
const LEVELS=[
 [ .85, .40,4, 5, 8, 6, 512,4,.50, 250,.17,'low'],
 [ .95, .50,4, 5,10, 7, 768,4,.55, 300,.16,'low'],
 [1.05, .65,3, 6,12, 8, 768,3,.62, 400,.15,'low'],
 [1.15, .85,3, 7,15, 9,1024,3,.70, 500,.14,'medium'],
 [1.25,1.10,3, 8,18,11,1024,3,.78, 650,.12,'medium'],
 [1.35,1.40,2, 8,22,13,1024,2,.86, 850,.10,'medium'],
 [1.45,1.75,2,10,28,16,1536,2,.92,1100,.08,'medium'],
 [1.50,2.30,2,12,36,20,2048,2, 1 ,1400,.05,'high'],
 [1.75,3.20,2,14,44,24,2048,1, 1 ,1800, 0 ,'high'],
 [2.00,4.20,2,14,44,24,3072,1, 1 ,1800, 0 ,'high']
];
const TOP=LEVELS.length,strip=$('#detail'),less=$('#less'),plus=$('#plus'),auto=$('#auto'),tour=$('#cinema');
const phone=matchMedia('(pointer:coarse)').matches&&Math.min(screen.width,screen.height)<600;
let level=0,ready=false,mode='auto',fps=0,start=0,frames=0,slow=0,fast=0,skip=0,warned=false,ceiling=TOP,hit=0,timer;

// A first visit starts in the middle and climbs as far as the device allows.
function guess(){
 const small=(navigator.deviceMemory??8)<4||(navigator.hardwareConcurrency??8)<5;
 return (phone?5:8)-(small?2:0);
}
function resetSample(){fps=start=frames=slow=fast=0;skip=performance.now()+700}
function status(){
 $('#stats').textContent=ds.view!=='live'?'FPS in Live 3D':!ready?'Loading…':fps?fps+' FPS':'Measuring…';
 const c=$('.twin-viewport canvas');
 $('#picture').textContent=ready&&c?.width>99?'Drawn at '+c.width+' × '+c.height:'';
}
function show(n){
 strip.value=n;strip.style.setProperty('--at',(n-1)/(TOP-1));strip.setAttribute('aria-valuetext','Level '+n+' of '+TOP);
 $('#preset').textContent=n;$('#word').textContent=n===TOP?'Sharpest':n===1?'Lightest':'of '+TOP;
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
// While the finger slides, the number follows at once and the picture a moment later.
strip.oninput=()=>{mode='manual';show(+strip.value);clearTimeout(timer);timer=setTimeout(()=>apply(+strip.value),90)};
auto.onclick=()=>{mode=mode==='auto'?'manual':'auto';ceiling=TOP;apply(level)};
tour.onclick=()=>{sheet();const a=window.__AQUAPULSE__;a?.toggleTour();tour.setAttribute('aria-pressed',!!a?.getState().cameraTour)};
window.aqSceneKey='one';

function notify(message,action=false){notice.hidden=false;$('#notice span').textContent=message;$('#adjust').hidden=!action}
window.aqNotify=notify;
$('#notice button:last-child').onclick=()=>notice.hidden=true;
let snap=false;
window.pondFrame=now=>{
 // The picture has just been drawn, so this is the moment it can be saved.
 if(snap){snap=false;$('.twin-viewport canvas')?.toBlob(b=>{if(!b)return;const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='AquaPulse pond.png';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000)},'image/png')}
 if(!ready||document.hidden||ds.view!=='live'||now<skip)return;
 if(!start){start=now;return}
 frames++;if(now-start<1300)return;
 fps=Math.round(1000*frames/(now-start));start=now;frames=0;status();
 slow=fps<31?slow+1:0;fast=fps>=50?fast+1:0;
 tour.setAttribute('aria-pressed',!!window.__AQUAPULSE__?.getState().cameraTour);
 if(mode==='auto'){
  if(slow>=2&&level>1){ceiling=level-1;hit=now;apply(level-(fps<18?2:1))}
  else if(fast>=2&&level<TOP&&(level<ceiling||now-hit>90000))apply(level+1);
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
if(ds.view==='live')for(const href of ['assets/chunk-T4JHROZJ.js','assets/pond-v5.js?v=C','assets/live-polish.js?v=C']){
 const link=document.createElement('link');link.rel='modulepreload';link.href=href;document.head.append(link)
}
window.pondReady=()=>{ready=true;document.body.classList.add('ready');resetSample();status();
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
