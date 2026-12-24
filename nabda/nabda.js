// Nabda: the little fish in the top bar. Tap her to talk, drag her anywhere,
// or let her gently guide you through the 3D pond on your first visit.
import {reactions} from "./reactions.js";
import {walking,clamp} from "./walk.js";
import {voice} from "./voice.js";
import {chatPanel,readPond} from "./chat.js";
const $=s=>document.querySelector(s),html=document.documentElement;
const fish=$('#nabda'),chat=$('#nabda-chat'),reduced=matchMedia('(prefers-reduced-motion: reduce)');
const store={get(k){try{return localStorage.getItem(k)}catch{return null}},set(k,v){try{localStorage.setItem(k,v)}catch{}}};
const motion=reactions(fish,reduced),sound=voice();
const page=()=>html.dataset.view||'live',live=()=>page()==='live';
const isMobile=()=>matchMedia('(max-width:950px),(max-height:540px)').matches;
let lang=store.get('aq.lang')||(navigator.language?.startsWith('ar')?'ar':'en');
const language=()=>lang,wait=ms=>new Promise(r=>setTimeout(r,ms));
let pos,origin,drag,hidden=false,ignoreTap=0,idle,roaming=false,rest,peek,following=false,guide=null,inviteEl=null,lastPose='';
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
const blocked=()=>document.hidden||!!$('dialog[open]')||document.pointerLockElement||html.dataset.sheet||drag||guide||inviteEl||walk.active||fish.matches(':focus-visible')||(!matchMedia('(hover: none)').matches&&fish.matches(':hover'));
function drift(){
 if(blocked()){wake(4500);return}
 const dice=Math.random();
 if(dice<.12){motion.play('yawn');rest=setTimeout(()=>{fish.classList.add('asleep');rest=setTimeout(()=>{wake();if(!blocked())motion.play('stretch')},6500)},2200);return}
 if(dice<.66||!chat.hidden||fish.hasAttribute('data-moved')||innerHeight<285){motion.play(pick(SMALL));wake();return}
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
 dismissInvite(false);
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
 dismissInvite(true);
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
 tour:()=>startTutorial(),
 en:()=>speak('en'),ar:()=>speak('ar'),
 sound:()=>$('#sound').click()
};
const act=(name,value)=>Promise.resolve(doing[name]?.(value)).catch(console.error);
const go=hash=>{location.hash=hash;motion.play('next')};
const room=chatPanel({root:chat,page,language,act,go,pose:name=>name&&motion.play(name),voice:sound,store});

function talk(open,quiet=false){
 if(chat.hidden!==open)return;
 dismissInvite(true);
 chat.hidden=!open;fish.setAttribute('aria-expanded',String(open));walk.hush();store.set('aq.met','1');
 if(open){window.aqSheet?.();room.greet();sound.play('open');motion.play('curious');if(!matchMedia('(hover: none)').matches)room.focus()}
 else if(!quiet){sound.play('close');motion.play('nod');document.activeElement?.blur()}
 wake();
}
$('#nabda-close').onclick=()=>talk(false);
function speak(to){
 lang=to;store.set('aq.lang',to);const ar=to==='ar';
 $('#lang').textContent=ar?'English':'عربي';$('#lang').lang=ar?'en':'ar';
 const tourBtn=$('#nabda-tour-btn');
 if(tourBtn){tourBtn.title=ar?'جولة تعريفية للحوض':'Guided 3D Tour';const sp=tourBtn.querySelector('span');if(sp)sp.textContent=ar?'جولة':'Tour'}
 chat.dir=ar?'rtl':'ltr';chat.lang=to;chat.querySelector('header b').textContent=ar?'نبضة':'Nabda';
}
$('#lang').onclick=()=>{speak(lang==='ar'?'en':'ar');room.greet();motion.play('translate')};
$('#nabda-tour-btn')?.addEventListener('click',()=>{talk(false,true);startTutorial()});
$('#sound').onclick=()=>{sound.on=!sound.on;$('#sound').setAttribute('aria-pressed',String(sound.on));store.set('aq.sound',sound.on?'1':'0');sound.play('reply')};
sound.on=store.get('aq.sound')!=='0';$('#sound').setAttribute('aria-pressed',String(sound.on));speak(lang);

// ---- Interactive Bilingual 3D Guided Tutorial (gentle, skippable, zero ad feel) ----
function clearFocus(){
 document.querySelectorAll('.aq-tour-focus').forEach(el=>el.classList.remove('aq-tour-focus'));
}
function ensureWorldDrawer(open){
 const drawer=$('.world-drawer'),gear=$('.gear-toggle-btn');
 if(!drawer||!gear)return;
 const isOpen=!drawer.hidden;
 if(open!==isOpen)gear.click();
}
function ensurePanelOpen(side){
 const dock=$(side==='left'?'.panel-dock-left':'.panel-dock-right');
 const chev=$(side==='left'?'.panel-chevron-left':'.panel-chevron-right');
 if(!dock||!chev)return;
 if(dock.classList.contains('is-collapsed')||dock.classList.contains('collapsed')||dock.getBoundingClientRect().width<80)chev.click();
}
function dismissInvite(markSeen=true){
 if(markSeen)store.set('aq.met','1');
 if(inviteEl){inviteEl.remove();inviteEl=null}
}

function showWelcomeInvite(){
 if(inviteEl||guide||blocked()||!chat.hidden)return;
 const card=document.createElement('div');
 card.id='nabda-tour-card';
 card.className='aq-tour-card aq-tour-invite';
 card.setAttribute('role','dialog');
 card.setAttribute('aria-label','Nabda 3D Pond Tutorial');

 const render=()=>{
  const ar=lang==='ar';
  card.dir=ar?'rtl':'ltr';
  card.lang=lang;
  card.innerHTML=`
   <div class="aq-tour-head">
    <span class="aq-tour-badge"><i></i>${ar?'نبضة · مرشدة الحوض':'Nabda · Pond Guide'}</span>
    <div class="aq-tour-langs" role="group" aria-label="Language">
     <button type="button" data-l="ar" aria-pressed="${ar}">عربي</button>
     <button type="button" data-l="en" aria-pressed="${!ar}">English</button>
    </div>
   </div>
   <p class="aq-tour-text">${ar
    ?'أهلاً! أنا نبضة — تحب آخدك في جولة هادية وسريعة أعرفك فيها على الحوض الـ3D وكل أزراره؟'
    :'Hi! I am Nabda — want a quick, gentle walkthrough of the 3D pond and its controls?'}</p>
   <div class="aq-tour-actions">
    <button type="button" class="aq-tour-ok">${ar?'يلا نبدأ':'Start Tour'}</button>
    <button type="button" class="aq-tour-skip">${ar?'تخطي':'Skip'}</button>
   </div>`;
  card.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>{
   speak(b.dataset.l);motion.play('nod');sound.play('tap');render();
  });
  card.querySelector('.aq-tour-ok').onclick=()=>{
   dismissInvite(true);sound.play('open');startTutorial();
  };
  card.querySelector('.aq-tour-skip').onclick=()=>{
   dismissInvite(true);sound.play('close');motion.play('nod');wake();
  };
 };
 render();
 document.body.appendChild(card);
 inviteEl=card;
 motion.play('hello');
 sound.play('open');
}

const TOUR_STEPS=[
 {
  id:'tank',
  pose:'hello',
  title:{en:'Welcome to the 3D Pond',ar:'أهلًا بيك في الحوض الـ3D'},
  text:{
   en:'This is a live digital twin with 24 tilapia. Drag anywhere to orbit 360°, and scroll or pinch to zoom right into the water.',
   ar:'ده توأم رقمي حي فيه 24 سمكة بلطي. اسحب في أي مكان عشان تلف 360°، وقرّب بالبكرة أو بصباعين جوه المية.'
  },
  prepare(){ensureWorldDrawer(false);window.aqSheet?.()},
  spot:()=>({x:innerWidth*.5,y:clamp(innerHeight*.26,110,240)}),
  focus:()=>null
 },
 {
  id:'health',
  pose:'nod',
  title:{en:'Live AI Predictions',ar:'توقّعات الذكاء الاصطناعي'},
  text:{
   en:'Here are our 3 ML models working together: current Health Status, estimated Survival Rate, and the +3-Hour Risk Forecast.',
   ar:'هنا التلات موديلات شغالين سوا: حالة الحوض دلوقتي، نسبة البقاء المتوقعة، والتنبؤ بالخطر قبلها بتلات ساعات.'
  },
  prepare(){
   ensureWorldDrawer(false);
   if(isMobile())window.aqSheet?.('left');
   else ensurePanelOpen('left');
  },
  focus:()=>isMobile()?$('.panel-dock-left .hud-panel')||$('.panel-dock-left'):$('.panel-dock-left .hud-panel'),
  side:'right'
 },
 {
  id:'sliders',
  pose:'curious',
  title:{en:'4 Water Sensor Sliders',ar:'أربع حساسات تفاعلية'},
  text:{
   en:'Slide Temperature, Oxygen, pH, or Turbidity—the water clarity, fish behaviour, and AI cards all react immediately.',
   ar:'حرّك الحرارة أو الأكسجين أو الحموضة أو العكارة—صفاء المية وحركة السمك وتوقّعات الموديلات بيتفاعلوا فورًا.'
  },
  prepare(){
   ensureWorldDrawer(false);
   if(isMobile())window.aqSheet?.('right');
   else ensurePanelOpen('right');
  },
  focus:()=>isMobile()?$('.panel-dock-right .hud-panel'):$('.panel-dock-right .panel-section'),
  side:'left'
 },
 {
  id:'actions',
  pose:'feed',
  title:{en:'Heatwave, PID Rescue & Feed',ar:'موجة حر، إنقاذ PID، والأكل'},
  text:{
   en:'Try Critical for a summer heatwave, PID Recovery to gently stabilize the water, Reset to restore calm—or Feed! (Watch them swim for snacks right now!)',
   ar:'جرّب Critical لموجة حر صيفية، وPID Recovery للإنقاذ التدريجي، وReset للرجوع للطبيعي—أو Feed للأكل (بص عليهم وهما بيجروا عالأكل دلوقتي!).'
  },
  prepare(){
   ensureWorldDrawer(false);
   if(isMobile())window.aqSheet?.('right');
   else ensurePanelOpen('right');
   window.__AQUAPULSE__?.dropFeed();
  },
  focus:()=>$('.btn-critical')?.closest('.panel-section')||$('.panel-dock-right .hud-panel'),
  side:'left'
 },
 {
  id:'world',
  pose:'cheer',
  title:{en:'World, Time & Camera Drawer',ar:'قائمة الوقت والمواسم والكاميرا'},
  text:{
   en:'I opened World & Camera for you! Switch between Dawn, Noon, Sunset & Night, change the 4 seasons, or jump to underwater camera angles.',
   ar:'فتحتلك قائمة World & Camera! غيّر الوقت بين الفجر والضهر والليل، بدّل الفصول الأربعة، أو انقل الكاميرا تحت المية.'
  },
  prepare(){
   if(isMobile()){window.aqSheet?.('world')}
   else{ensurePanelOpen('right');ensureWorldDrawer(true)}
  },
  focus:()=>$('.world-drawer'),
  side:'right'
 },
 {
  id:'strip',
  pose:'nod',
  title:{en:'Live Sparklines & Alerts',ar:'متابعة لحظية وإنذارات'},
  text:{
   en:'At the bottom you can track live sensor trends and open the Alert Bell whenever a reading drifts outside the safe range.',
   ar:'تحت بتتابع منحنيات القراءات لحظة بلحظة، وجرس التنبيهات بيوضحلك المشكلة والخطوة العملية فورًا.'
  },
  prepare(){
   ensureWorldDrawer(false);
   window.aqSheet?.();
  },
  focus:()=>isMobile()?$('#mobile'):$('.bottom-strip'),
  side:'top'
 },
 {
  id:'top',
  pose:'curious',
  title:{en:'Graphics & Explore More',ar:'الجرافيك وباقي الأقسام'},
  text:{
   en:'Tap Graphics anytime to pick your smoothness (Auto or levels 1–10—levels 6–7 feel silky on phones), and explore Overview & AI Lab up top!',
   ar:'من أيقونة الجرافيك فوق تقدر تختار الدقة المناسبة لجهازك (أو Auto—و6 و7 ناعمين جدًا ع الموبايل)، واستكشف Overview وAI Lab من فوق!'
  },
  prepare(){ensureWorldDrawer(false);window.aqSheet?.()},
  focus:()=>$('#bar nav')||$('#graphics'),
  side:'bottom'
 },
 {
  id:'done',
  pose:'love',
  title:{en:'All Set — Have Fun!',ar:'كده تمام — استمتع بالتجربة!'},
  text:{
   en:'I will swim back to my corner now. Tap me anytime to ask anything in Arabic, English, or Franco—or replay this tour whenever you like!',
   ar:'هرجع لمكاني فوق دلوقتي. دوس عليّا في أي وقت واسألني عربي أو إنجليزي أو فرانكو—وتقدر تعيد الجولة دي وقت ما تحب!'
  },
  prepare(){ensureWorldDrawer(false);window.aqSheet?.()},
  spot:()=>({x:origin.x-10,y:origin.y+32}),
  focus:()=>null,
  last:true
 }
];

function placeTourCard(card,fishPt,targetEl){
 const pad=14,barH=($('#bar')?.getBoundingClientRect().bottom||60)+12;
 const botH=(isMobile()?($('#mobile')?.getBoundingClientRect().height||68):16)+12;
 card.style.left='0px';card.style.top='0px';
 const cw=card.offsetWidth||316,ch=card.offsetHeight||170;
 let x,y;
 if(isMobile()){
  x=clamp((innerWidth-cw)/2,pad,innerWidth-cw-pad);
  const tr=targetEl?.getBoundingClientRect();
  if(tr && tr.height>0 && tr.top>innerHeight*.36){
   y=clamp(tr.top-ch-14,barH+46,innerHeight-ch-botH);
  }else{
   y=clamp(barH+48,barH+46,innerHeight-ch-botH);
  }
 }else{
  // Place card cleanly right below Nabda so Nabda perches visibly above her speech card
  const tr=targetEl?.getBoundingClientRect();
  if(tr && tr.width>0 && tr.height>0){
   if(tr.right+cw+32<innerWidth){
    x=tr.right+26;
    y=clamp(Math.max(tr.top+44,fishPt.y+34),barH+44,innerHeight-ch-20);
   }else if(tr.left-cw-32>0){
    x=tr.left-cw-26;
    y=clamp(Math.max(tr.top+44,fishPt.y+34),barH+44,innerHeight-ch-20);
   }else if(tr.top-ch-34>barH+44){
    x=clamp(tr.left+tr.width/2-cw/2,pad,innerWidth-cw-pad);
    y=tr.top-ch-22;
   }else{
    x=clamp(tr.left+tr.width/2-cw/2,pad,innerWidth-cw-pad);
    y=clamp(fishPt.y+36,barH+44,innerHeight-ch-20);
   }
  }else{
   x=clamp(fishPt.x-cw/2,pad,innerWidth-cw-pad);
   y=clamp(fishPt.y+36,barH+44,innerHeight-ch-20);
  }
 }
 card.style.left=Math.round(x)+'px';
 card.style.top=Math.round(y)+'px';
}

async function startTutorial(){
 dismissInvite(true);
 guide?.end(true);
 talk(false,true);
 reset();
 if(!live()){location.hash='#live';await wait(120)}
 await pondReady();
 await wait(120);

 let idx=0,over=false,cardEl=null;
 const end=(silent=false)=>{
  if(over)return;over=true;guide=null;
  clearFocus();
  ensureWorldDrawer(false);
  window.aqSheet?.();
  cardEl?.remove();cardEl=null;
  walk.hush();
  fish.classList.add('swimming');
  walk.hop(origin,()=>{
   home();
   if(!silent){motion.play('cheer');sound.play('happy')}
   wake();
  });
 };

 const showStep=async(n)=>{
  if(over)return;
  idx=clamp(n,0,TOUR_STEPS.length-1);
  const s=TOUR_STEPS[idx],mine=idx;
  clearFocus();
  walk.hush();pause();
  cardEl?.remove();cardEl=null;
  s.prepare?.();
  await wait(isMobile()?180:140);
  if(over||mine!==idx)return;

  const targetEl=s.focus?.()||null;
  if(targetEl && targetEl.getBoundingClientRect().width>0)targetEl.classList.add('aq-tour-focus');

  let to=s.spot?.();
  if(!to && targetEl){
   const r=targetEl.getBoundingClientRect(),barB=($('#bar')?.getBoundingClientRect().bottom||60)+26;
   if(isMobile()){
    to={x:clamp(innerWidth-42,36,innerWidth-36),y:clamp(barB+6,barB,innerHeight-240)};
   }else if(s.side==='right'){
    to={x:clamp(r.right+74,56,innerWidth-56),y:clamp(r.top+12,barB+8,innerHeight-240)};
   }else if(s.side==='left'){
    to={x:clamp(r.left-74,56,innerWidth-56),y:clamp(r.top+12,barB+8,innerHeight-240)};
   }else if(s.side==='top'){
    to={x:clamp(r.left+r.width/2,56,innerWidth-56),y:clamp(r.top-215,barB+8,innerHeight-240)};
   }else{
    to={x:clamp(r.left+r.width/2,56,innerWidth-56),y:clamp(r.bottom+24,barB+8,innerHeight-240)};
   }
  }
  to=to||{x:innerWidth/2,y:innerHeight*.25};

  fish.classList.add('swimming');fish.classList.remove('perched');
  walk.hop(to,()=>{
   if(over||mine!==idx)return;
   fish.classList.remove('swimming');face();
   motion.play(s.pose||'nod');sound.play('hop');

   const card=document.createElement('div');
   card.className='aq-tour-card';
   card.setAttribute('role','dialog');
 const renderCard=()=>{
  const ar=lang==='ar';
  const pct=Math.round(((idx+1)/TOUR_STEPS.length)*100);
  card.dir=ar?'rtl':'ltr';card.lang=lang;
  card.innerHTML=`
   <div class="aq-tour-head">
    <span class="aq-tour-step" dir="ltr">${idx+1} / ${TOUR_STEPS.length}</span>
    <div class="aq-tour-langs" role="group" aria-label="Language">
     <button type="button" data-l="ar" aria-pressed="${ar}">عربي</button>
     <button type="button" data-l="en" aria-pressed="${!ar}">EN</button>
    </div>
   </div>
   <div class="aq-tour-bar"><i style="width:${pct}%"></i></div>
   <h4 class="aq-tour-title">${s.title[lang]}</h4>
   <p class="aq-tour-text">${s.text[lang]}</p>
   <div class="aq-tour-actions">
    ${idx>0?`<button type="button" class="aq-tour-back">${ar?'السابق':'Back'}</button>`:''}
    <button type="button" class="aq-tour-ok">${s.last?(ar?'خلصنا!':'Done!'):(ar?'التالي':'Next')}</button>
    ${s.last?'':`<button type="button" class="aq-tour-skip">${ar?'تخطي':'Skip'}</button>`}
   </div>`;
  card.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>{
   speak(b.dataset.l);sound.play('tap');renderCard();placeTourCard(card,pos,targetEl);
  });
  card.querySelector('.aq-tour-back')?.addEventListener('click',()=>showStep(idx-1));
  card.querySelector('.aq-tour-ok').onclick=()=>s.last?end():showStep(idx+1);
  card.querySelector('.aq-tour-skip')?.addEventListener('click',()=>end());
 };
   renderCard();
   document.body.appendChild(card);
   cardEl=card;
   placeTourCard(card,pos,targetEl);
  });
 };

 guide={end,next:()=>showStep(idx+1),prev:()=>showStep(idx-1)};
 showStep(0);
}
window.aqStartTour=startTutorial;

// ---- keys, sliders, and small surprises ----
chat.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Escape')talk(false)});
chat.addEventListener('keyup',e=>e.stopPropagation());
window.addEventListener('keydown',e=>{
 if(e.key==='Escape'){
  if(inviteEl){dismissInvite(true);return}
  if(guide){guide.end();return}
 }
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
let mood='STABLE';
window.addEventListener('aquapulse:fused-telemetry',()=>{
 const now=window.__AQUAPULSE__?.getState().fused.healthStatus;if(!now||now===mood)return;
 const worse=now!=='STABLE',before=mood;mood=now;
 if(!blocked())motion.play(worse?'alert':before!=='STABLE'?'cheer':'nod');
});
for(const d of document.querySelectorAll('dialog'))new MutationObserver(()=>{if(d.open){dismissInvite(false);if(!guide&&(roaming||walk.active))reset();pause()}else wake()}).observe(d,{attributeFilter:['open']});
for(const ev of ['resize','hashchange','blur'])window.addEventListener(ev,()=>{if(ev==='hashchange'&&!live())dismissInvite(false);if(!guide)reset();else if(ev==='resize')guide.end()});
document.addEventListener('visibilitychange',()=>{if(!guide)reset()});
reduced.addEventListener('change',reset);
window.addEventListener('hashchange',()=>{if(!chat.hidden&&matchMedia('(max-width:950px)').matches)talk(false,true)});

reset();motion.play(live()?'dive':'hello');
// First visit to Live 3D gets one friendly bilingual tutorial invitation, never nagged again.
if(!store.get('aq.met')){
 const invite=async()=>{
  if(!live())return;
  while(!document.body.classList.contains('ready'))await wait(250);
  await wait(1400);
  if(!live()||blocked()||!chat.hidden||store.get('aq.met'))return;
  showWelcomeInvite();
 };
 invite();
}
