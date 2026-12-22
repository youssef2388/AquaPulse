// Nabda: the little fish in the top bar. Tap her to talk, drag her anywhere.
import {reactions} from "./reactions.js";
import {walking,clamp} from "./walk.js";
import {voice} from "./voice.js";
import {chatPanel,readPond} from "./chat.js";
const $=s=>document.querySelector(s),html=document.documentElement;
const fish=$('#nabda'),chat=$('#nabda-chat'),reduced=matchMedia('(prefers-reduced-motion: reduce)');
const store={get(k){try{return localStorage.getItem(k)}catch{return null}},set(k,v){try{localStorage.setItem(k,v)}catch{}}};
const motion=reactions(fish,reduced),sound=voice();
const page=()=>html.dataset.view||'live',live=()=>page()==='live';
let lang=store.get('aq.lang')==='ar'?'ar':'en';
const language=()=>lang,wait=ms=>new Promise(r=>setTimeout(r,ms));
let pos,origin,drag,hidden=false,ignoreTap=0,idle,roaming=false,rest,peek,following=false,guide=null,lastPose='';
const dim=()=>({w:fish.offsetWidth,h:fish.offsetHeight}),position=()=>pos;

// ---- where she is ----
function draw(point){
 const {w,h}=dim();
 pos={x:clamp(point.x,w/2+2,innerWidth-w/2-2),y:clamp(point.y,h/2+3,innerHeight-h/2-3)};
 const x=pos.x-origin.x,y=pos.y-origin.y;
 fish.style.translate=x+'px '+y+'px';
 fish.toggleAttribute('data-moved',Math.abs(x)+Math.abs(y)>2);
}
function face(){fish.style.setProperty('--direction',pos.x>innerWidth/2?1:-1)}
function home(sample=false){
 if(sample)return origin;
 fish.classList.remove('perched','swimming','asleep','drag');fish.removeAttribute('data-moved');fish.style.translate='none';
 const r=fish.getBoundingClientRect();pos=origin={x:r.left+r.width/2,y:r.top+r.height/2};face();
}
function save(p,perched=false){draw(p);face();fish.classList.toggle('perched',perched)}
const walk=walking({fish,position,draw,home,save,pose:motion.play,dim,stopEffects:motion.stop,language,reduced});

// ---- left alone, she keeps herself busy ----
const SMALL=['curious','nod','breathe','roll','fountain','leap','yawn','stretch','peek','blow','shy','chase','dive','cheer'];
const pick=list=>{let one;do one=list[Math.floor(Math.random()*list.length)];while(one===lastPose&&list.length>1);return lastPose=one};
function pause(){
 clearTimeout(idle);clearTimeout(rest);clearTimeout(peek);fish.classList.remove('asleep');
 if(roaming){roaming=false;walk.stop();face()}
}
function wake(delay=8000+Math.random()*7000){
 pause();if(document.hidden||reduced.matches||fish.hidden)return;
 idle=setTimeout(drift,delay);
}
const blocked=()=>document.hidden||!!$('dialog[open]')||document.pointerLockElement||html.dataset.sheet||drag||guide||walk.active||fish.matches(':focus-visible')||(!matchMedia('(hover: none)').matches&&fish.matches(':hover'));
function drift(){
 if(blocked()){wake(4500);return}
 const dice=Math.random();
 if(dice<.12){motion.play('yawn');rest=setTimeout(()=>{fish.classList.add('asleep');rest=setTimeout(()=>{wake();if(!blocked())motion.play('stretch')},6500)},2200);return}
 if(dice<.66||!chat.hidden||fish.hasAttribute('data-moved')||innerHeight<285){motion.play(pick(SMALL));wake();return}
 // A short trip along the edge, clear of the navigation and the panels.
 const bar=$('#bar').getBoundingClientRect(),box=$('#notice').getBoundingClientRect(),top=Math.max(bar.bottom+34,box.bottom+30);
 const y=clamp(bar.bottom+50+Math.random()*innerHeight*.28,top,innerHeight-92),x=Math.random()<.3?innerWidth*(.55+Math.random()*.2):innerWidth-52;
 if(document.elementFromPoint(x,y)?.closest('button,a,input,select,.panel-dock,.world-drawer,form,.lab-card')){motion.play('peek');wake();return}
 roaming=true;fish.classList.add('swimming');
 walk.hop({x,y},()=>{
  fish.classList.remove('swimming');face();motion.play(pick(['leap','roll','fountain','blow','chase','peek']));
  rest=setTimeout(()=>{
   if(drag||!roaming)return;
   fish.classList.add('swimming');walk.hop(origin,()=>{home();wake(14000);motion.play('land')});
  },3400);
 });
}
function reset(){
 pause();drag=null;walk.stop();motion.stop();motion.look();
 fish.hidden=hidden&&!live();if(!fish.hidden){home();wake()}
}

// ---- drag her, or tap her to talk ----
fish.addEventListener('pointerdown',e=>{
 if(drag||e.button!==0||!e.isPrimary)return;
 if(guide)return;
 pause();walk.stop();motion.stop();motion.look();fish.setPointerCapture(e.pointerId);
 drag={id:e.pointerId,x:e.clientX,y:e.clientY,from:pos};
});
fish.addEventListener('pointermove',e=>{
 if(!drag||e.pointerId!==drag.id)return;
 const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
 if(!drag.moved&&Math.hypot(dx,dy)<5)return;
 drag.moved=true;fish.classList.add('drag');fish.classList.remove('perched');
 fish.style.setProperty('--lean',clamp(e.movementX*1.3,-16,16)+'deg');
 draw({x:drag.from.x+dx,y:drag.from.y+dy});face();
});
function release(e){
 if(!drag||drag.id!==e.pointerId)return;
 const moved=drag.moved;drag=null;fish.classList.remove('drag');wake();
 if(moved){
  ignoreTap=performance.now()+400;
  if(pos.y<$('#bar').getBoundingClientRect().bottom+10)home();else save(pos,true);
  motion.play('roll');sound.play('land');
 }
}
for(const ev of ['pointerup','lostpointercapture','pointercancel'])fish.addEventListener(ev,release);
fish.addEventListener('click',e=>{
 if(e.detail&&performance.now()<ignoreTap){e.preventDefault();return}
 if(guide){guide.end();return}
 walk.stop();pause();talk(chat.hidden);
});
fish.addEventListener('pointerenter',e=>{if(e.pointerType!=='touch'&&!drag&&!walk.active&&!roaming&&!guide&&chat.hidden)motion.play('hello')});
fish.addEventListener('pointerleave',()=>{if(!drag&&!roaming&&!guide)wake()});
document.addEventListener('pointermove',e=>{
 if(!pos||drag||walk.active||fish.hidden||reduced.matches||e.pointerType==='touch')return;
 const x=e.clientX-pos.x,y=e.clientY-pos.y;
 if(x*x+y*y<200*200){following=true;motion.look(clamp(x/22,-4,4)*(pos.x>innerWidth/2?1:-1),clamp(y/30,-3,3))}
 else if(following){following=false;motion.look()}
},{passive:true});

// ---- what she can do on the site ----
const pondReady=async()=>{
 if(!live())location.hash='#live';
 while(!document.body.classList.contains('ready')||!window.__AQUAPULSE__)await wait(150);
 return window.__AQUAPULSE__;
};
let shift=0;
// Readings move there over a few seconds, so the eye can follow.
async function change(to,seconds=3){
 const pond=await pondReady(),from=readPond(),mine=++shift,steps=reduced.matches?1:Math.round(seconds*8);
 for(let i=1;i<=steps&&mine===shift;i++){
  const t=i/steps,p=t*t*(3-2*t),now={};
  for(const k in to)now[k]=+(from[k]+(to[k]-from[k])*p).toFixed(2);
  pond.setSensors(now);await wait(125);
 }
}
async function sun(hour){
 const pond=await pondReady(),mine=++shift,from=pond.getState().timeOfDay,far=(hour-from+24)%24;
 for(let i=1;i<=24&&mine===shift;i++){pond.setTimeOfDay(from+far*i/24);await wait(60)}
}
const doing={
 async feed(){(await pondReady()).dropFeed()},
 night:()=>sun(20.5),day:()=>sun(12),
 stress:()=>change({temperature:33,dissolved_oxygen:3.2}),
 set:v=>change(v,2),
 async recover(){shift++;const pond=await pondReady();if(pond.getState().pid.mode!=='running')pond.togglePid()},
 tour:()=>showAround(),
 en:()=>speak('en'),ar:()=>speak('ar'),
 sound:()=>$('#sound').click()
};
const act=(name,value)=>Promise.resolve(doing[name]?.(value)).catch(console.error);
const go=hash=>{location.hash=hash;motion.play('next')};
const room=chatPanel({root:chat,page,language,act,go,pose:name=>name&&motion.play(name),voice:sound,store});

function talk(open,quiet=false){
 if(chat.hidden!==open)return;
 chat.hidden=!open;fish.setAttribute('aria-expanded',String(open));walk.hush();store.set('aq.met','1');
 if(open){window.aqSheet?.();room.greet();sound.play('open');motion.play('curious');if(!matchMedia('(hover: none)').matches)room.focus()}
 else if(!quiet){sound.play('close');motion.play('nod');document.activeElement?.blur()}
 wake();
}
$('#nabda-close').onclick=()=>talk(false);
function speak(to){
 lang=to;store.set('aq.lang',to);const ar=to==='ar';
 $('#lang').textContent=ar?'English':'عربي';$('#lang').lang=ar?'en':'ar';
 chat.dir=ar?'rtl':'ltr';chat.lang=to;chat.querySelector('header b').textContent=ar?'نبضة':'Nabda';
}
$('#lang').onclick=()=>{speak(lang==='ar'?'en':'ar');room.greet();motion.play('translate')};
$('#sound').onclick=()=>{sound.on=!sound.on;$('#sound').setAttribute('aria-pressed',String(sound.on));store.set('aq.sound',sound.on?'1':'0');sound.play('reply')};
sound.on=store.get('aq.sound')!=='0';$('#sound').setAttribute('aria-pressed',String(sound.on));speak(lang);

// ---- "Show me around": six stops, the visitor sets the pace ----
const STOPS=[
 {at:'#live',spot:()=>({x:innerWidth/2,y:innerHeight*.2}),pose:'hello',say:["This is a tilapia pond, rebuilt in 3D. Drag to look around, pinch or scroll to come closer.","ده حوض بلطي معمول 3D. اسحب عشان تلف حواليه، وقرّب بصباعين أو بالبكرة."]},
 {at:'#live',do:'stress',pose:'alert',say:["Here comes a heatwave. Temperature climbs, oxygen falls, and the fish feel it.","دي موجة حر. الحرارة بتطلع والأكسجين بينزل، والسمك حاسس بيها."]},
 {at:'#live',do:'recover',pose:'breathe',say:["Now the rescue. A controller brings each reading back gently, like real water.","ودلوقتي الإنقاذ. المتحكم بيرجّع كل قراءة بالراحة، زي المية الحقيقية."]},
 {at:'#overview',calm:true,near:'.kpi-card',pose:'land',say:["This is what the farmer sees. Three cards: now, survival, and three hours from now.","ده اللي المزارع بيشوفه. تلات كروت: دلوقتي، والبقاء، وبعد تلات ساعات."]},
 {at:'#ai',near:'#lab-answers',pose:'curious',say:["And this is AI Lab. Move the water, and three trained models answer you.","وده AI Lab. غيّر المية، والتلات موديلات يجاوبوك."]},
 {at:'#ai-game',near:'#ai-game',left:true,pose:'cheer',last:true,say:["Last stop: guess what the model says. And tap me whenever you have a question.","آخر محطة: خمّن الموديل هيقول إيه. ولو عندك سؤال دوس عليّا."]}
];
async function showAround(){
 guide?.end();talk(false,true);reset();
 let step=-1,over=false;
 const end=()=>{
  if(over)return;over=true;guide=null;walk.hush();fish.classList.add('swimming');
  walk.hop(origin,()=>{home();motion.play('cheer');sound.play('happy');wake()});
 };
 const next=async()=>{
  const s=STOPS[++step],mine=step;if(!s)return end();
  walk.hush();pause();
  if(s.calm){shift++;window.__AQUAPULSE__?.reset()}   // leave the pond as it was
  if(!(location.hash||'#live').startsWith(s.at)||s.at==='#ai-game')location.hash=s.at;
  if(s.at==='#live')await pondReady();
  await wait(step&&s.at!==STOPS[step-1]?.at?650:60);
  if(over||mine!==step)return;
  if(s.do)act(s.do);
  let to=s.spot?.()||pos;
  const el=s.near&&$(s.near);
  if(el){const r=el.getBoundingClientRect();to={x:clamp(s.left?r.left+150:r.right-40,40,innerWidth-40),y:clamp(r.top+16,$('#bar').getBoundingClientRect().bottom+30,innerHeight-190)}}
  fish.classList.add('swimming');fish.classList.remove('perched');
  walk.hop(to,()=>{
   if(over||mine!==step)return;
   fish.classList.remove('swimming');face();motion.play(s.pose);sound.play('hop');
   walk.say(s.say,0,s.last?[[["Got it","تمام"],end]]:[[["Next","التالي"],next],[["Stop","كفاية"],end]]);
  });
 };
 guide={end};next();
}

// ---- keys, sliders, and small surprises ----
chat.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Escape')talk(false)});
chat.addEventListener('keyup',e=>e.stopPropagation());
window.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&guide){guide.end();return}
 if(live()||guide||e.ctrlKey||e.metaKey||e.altKey||e.shiftKey||e.isComposing||e.target.isContentEditable||e.target.closest?.('input:not([type=range]),textarea,select,[role=textbox],#nabda-chat')||$('dialog[open]'))return;
 if(e.code==='KeyT'){e.preventDefault();if(!e.repeat){hidden=!hidden;if(hidden)talk(false,true);reset();if(!hidden)motion.play('hello')}return}
 if(fish.hidden||drag||!/^(Digit[1-9]|Numpad[12358]|Escape)$/.test(e.code))return;
 wake();
 if(e.code==='Escape'){reset();return}
 if(/^Digit[1-8]$/.test(e.code)&&walk.active)walk.stop();
 walk.command(e);
},true);
document.addEventListener('input',e=>{
 if(live()||guide||!e.target.matches('input[type=range]')||e.target.closest('dialog')||fish.hidden)return;
 clearTimeout(peek);
 peek=setTimeout(()=>{
  if(live()||blocked())return;
  const bad=page()==='ai'?$('#ans-later').dataset.bad==='true':$('.kpi-state-headline.tone-risk');
  motion.play(bad?'alert':'nod');
 },320);
});
window.addEventListener('aq:nabda',e=>{if(!guide&&!fish.hidden)motion.play(e.detail)});
// When the fish in the pond get into trouble, she notices.
let mood='STABLE';
window.addEventListener('aquapulse:fused-telemetry',()=>{
 const now=window.__AQUAPULSE__?.getState().fused.healthStatus;if(!now||now===mood)return;
 const worse=now!=='STABLE',before=mood;mood=now;
 if(!blocked())motion.play(worse?'alert':before!=='STABLE'?'cheer':'nod');
});
for(const d of document.querySelectorAll('dialog'))new MutationObserver(()=>{if(d.open){if(!guide&&(roaming||walk.active))reset();pause()}else wake()}).observe(d,{attributeFilter:['open']});
for(const ev of ['resize','hashchange','blur'])window.addEventListener(ev,()=>{if(!guide)reset();else if(ev==='resize')guide.end()});
document.addEventListener('visibilitychange',()=>{if(!guide)reset()});
reduced.addEventListener('change',reset);
window.addEventListener('hashchange',()=>{if(!chat.hidden&&matchMedia('(max-width:950px)').matches)talk(false,true)});

reset();motion.play(live()?'dive':'hello');
// The first visit gets one short invitation, then never again.
if(!store.get('aq.met')){
 const invite=async()=>{
  if(live())while(!document.body.classList.contains('ready'))await wait(300);
  await wait(2200);
  if(blocked()||!chat.hidden||store.get('aq.met'))return;
  store.set('aq.met','1');motion.play('hello');
  walk.say(["Hi, I am Nabda. Want a quick look around?","أهلًا، أنا نبضة. تحب جولة سريعة؟"],14000,[[["Show me","يلا"],()=>act('tour')],[["Later","بعدين"],()=>walk.hush()]]);
 };
 invite();
}
