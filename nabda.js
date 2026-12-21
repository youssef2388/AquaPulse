(()=>{
// Animate the artwork inside a stationary hit target. Only dragging moves
// the button. All effects stay close to the fish and clean up on interruption.
function reactions(fish, reduced) {
  const art = fish.querySelector("svg");
  const eyes = fish.querySelector(".eyes");
  let current, timer;
  const motes = new Set();
  function stop(){
    clearTimeout(timer);
    current?.cancel();
    for(const dot of motes)dot.remove();
    motes.clear();
    delete fish.dataset.pose;
    fish.classList.remove("happy");
  }
  function look(x=0,y=0){
    if(reduced.matches)return;
    eyes.style.translate = x+"px "+y+"px";
  }
  function particles(kind, dir){
    const food = kind==="feed", spark = kind==="cheer";
    for(let i=0;i<3;i++){
      const dot=document.createElement("i");
      dot.className="nabda-dot "+kind;
      fish.append(dot);
      motes.add(dot);
      const start = dir*(14+i*4);
      const motion = food
        ? [[start,-26-i*3],[dir*19,-13],[dir*13,-3]]
        : [[dir*13,0],[start,-9-i*3],[dir*(i===1?13:20+i*4),-21-i*4]];
      const anim = dot.animate(motion.map(([x,y],idx)=>({
        transform:"translate("+x+"px,"+y+"px) scale("+[.4,1,.6][idx]+")",
        opacity:[0,1,0][idx]
      })),{duration:food?460:spark?550:930,delay:i*134,easing:"ease-out"});
      anim.onfinish=()=>{dot.remove();motes.delete(dot)};
    }
  }
  function burst(name,dir,up){
    const heart=name==="love", ring=name==="fountain", dizzy=name==="dizzy";
    const count=heart?4:ring?9:dizzy?3:6;
    for(let i=0;i<count;i++){
      const dot=document.createElement("i");
      dot.className="nabda-dot "+name;
      const size=(heart?10:ring?7:5)+i%3*3;
      dot.style.width=dot.style.height=size+"px";
      fish.append(dot);motes.add(dot);
      const frames=Array.from({length:17},(_,j)=>{
        const t=j/16, a=(t*1.6+i/count)*Math.PI*2;
        let x,y;
        if(dizzy){x=Math.sin(a)*22;y=up*21+Math.cos(a)*5}
        else if(ring || heart){
          x=dir*(12+8*Math.sin(a)+t*(10+i%4*4));
          y=up*(5+t*(30+(i%3)*11));
        }else{
          x=Math.cos(i*2*Math.PI/count)*t*36;
          y=Math.sin(i*2*Math.PI/count)*t*24;
        }
        return {opacity:Math.min(1,t*6,(1-t)*4),
          transform:"translate("+x+"px,"+y+"px) scale("+(.48+t*.77)+")"};
      });
      const anim=dot.animate(frames,{duration:dizzy?1330:ring?1180:900,delay:dizzy?0:i*(ring?96:135)});
      anim.onfinish=()=>{dot.remove();motes.delete(dot)};
    }
  }
  function play(name){
    stop();
    if(reduced.matches || !fish.offsetWidth || fish.classList.contains("drag"))return;
    const d=fish.style.getPropertyValue("--direction")==="1"?-1:1;
    const high=fish.getBoundingClientRect().top < 13 ? -4 : -11;
    // Each pose is [x, y, rotation, width, height] relative to the resting spot.
    const moves={
      hello: [760, [0,2,0,1.09,.84],[4,high,-14],[5,-4,10],[0,0,-6]],
      next: [610, [-5,1,-7,.93,1.07],[9,-5,6,1.13,.91],[3,0,-8]],
      back: [610, [5,1,7,.93,1.07],[-9,-5,-6,1.13,.91],[-3,0,8]],
      land: [630, [0,3,0,1.18,.73],[0,high,6,.92,1.1],[0,2,-2,1.08,.9],[0,-2]],
      nod: [660, [1,2,12],[0,-2,-5],[1,2,10],[0,-1,-3]],
      translate: [680, [0,-2,-8,.35,1], [0,-5,0,-1,1], [0,-3,5,-1,1],[0,-1,5,.25,1]],
      curious: [690, [3,-2,-15,1.05,1.05],[3,-2,-15,1.05,1.05],[2,-1,5]],
      alert: [760, [-3,-4,-6,.91,1.1],[3,-4,8],[-3,-3,-6],[2,-3,4],[0,-2]],
      feed: [1050, [3,-4,-20],[5,high,-30,1.04,1.1],[2,-3,9,1.1,.84],[5,high,-22],[1,0,4,1.08,.89],[0,-2]],
      dive: [880, [3,3,12],[7,-1,-14],[2,high,-18],[-4,-5,10],[0,1]],
      roll: [950, [0,-2,15],[1,high,-90],[1,high,-205],[0,-3,-337],[0,0,-365],[0,0,-360]],
      breathe: [1490, [1,-2,0,1.06,1.08],[1,-4,-7],[0,-1,3,.99,.98]],
      cheer: [980, [0,2,2,1.1,.8],[1,high,-17],[0,1,5],[0,high,13],[1,1,-5]]
    };
    const up=fish.getBoundingClientRect().top<55?1:-1;
    const reach=Math.min(62,fish.getBoundingClientRect().left+12,innerWidth-fish.getBoundingClientRect().left-fish.offsetWidth+12);
    const arc=up*32;
    const tricks={
      leap:[1440,[0,2,0,1.18,.73],[6,arc*.6,-12,.94,1.18],[10,arc,15],[5,3,0,1.21,.75],[0,arc*.69,-12],[-3,2,8,1.09,.84]],
      love:[1440,[0,0,-12,1.24,1.24],[0,-2,12,1.06,1.06],[0,0,-12,1.32,1.32],[0,-2,12],[0,0,-5]],
      fountain:[1990,[2,up*5,up*17,1.08,1.14],[0,0,0,.94,.87],[5,up*7,up*20,1.18,1.23],[1,0,0,.94,.9],[4,up*6,up*17,1.14,1.17]],
      dizzy:[1480,...Array.from({length:8},(_,i)=>[i%2?6:-6,up*3,i%2?22:-22])],
      dash:[1290,[-7,1,0,.8,1.13],[reach*.95,up*8,-6,1.27,.85],[reach,up*12,0,-1,1],[reach*.1,0,8,-1.23,.85],[0,0,0,-1,1]],
      eight:[2060,...Array.from({length:32},(_,i)=>{
        const a=(i+1)*Math.PI/16;
        return [Math.sin(a)*reach,Math.sin(2*a)*14,Math.cos(a)*14,Math.tanh(6*Math.cos(a)),1];
      })]
    };
    const [duration,...frames]=tricks[name]||moves[name];
    fish.dataset.pose=name;
    fish.classList.toggle("happy",["hello","land","cheer","nod","roll","love","leap"].includes(name));
    if(["love","fountain","dizzy","leap"].includes(name))burst(name,d,up);
    if(["feed","breathe","cheer","dive"].includes(name))particles(name,d);
    const transform=([x=0,y=0,a=0,w=1,h=1])=>({
      transform:"translate("+d*x+"px,"+y+"px) rotate("+a*d+"deg) scale("+w+","+h+")",
      easing:name==="eight"?"linear":"ease-in-out"
    });
    current=art.animate([[],...frames,...(name==="roll"?[]:[[]])].map(transform),{duration});
    timer=setTimeout(stop,duration+30);
  }
  return {play,stop,look};
}

const directions={Numpad1:[-1,0],Numpad3:[1,0],Numpad5:[0,-1],Numpad2:[0,1]};
const tricks=["","hello","leap","roll","fountain","love","dizzy","dash","eight"];
const clamp=(x,a,b)=>Math.max(a,Math.min(x,b));

function walking({fish,position,draw,home,save,pose,dim,stopEffects,language,reduced}) {
  const bubble=document.createElement("div");
  bubble.id="nabda-speech";bubble.hidden=true;fish.after(bubble);
  let frame=0, held=null, mode="", timer=0, speechTimer=0;
  const allowed=()=>document.documentElement.dataset.view==="overview";
  const put=(x,y,dx=0,tilt=0)=>{
    draw({x,y});
    if(Math.abs(dx)>.01) fish.style.setProperty("--direction",dx<0?1:-1);
    fish.style.setProperty("--tilt",tilt+"deg");
  };
  function stop(reset=false) {
    cancelAnimationFrame(frame);
    clearTimeout(timer);
    clearTimeout(speechTimer);
    bubble.hidden=true;
    held=null;mode="";
    fish.classList.remove("swimming");
    fish.style.removeProperty("--tilt");
    delete fish.dataset.walk;
    if(reset)home();
  }
  function begin(type) {
    stop();stopEffects();
    mode=fish.dataset.walk=type;
    fish.classList.add("swimming");
    fish.classList.remove("perched");
  }
  function step(duration,fn,done){
    const start=performance.now();
    function tick(now){
      const t=reduced.matches?1:clamp((now-start)/duration,0,1);
      fn(t);
      if(t<1)frame=requestAnimationFrame(tick);
      else done?.();
    }
    frame=requestAnimationFrame(tick);
  }
  function hop(target,done){
    const from=position(), dx=target.x-from.x,dy=target.y-from.y;
    const dist=Math.hypot(dx,dy);
    step(clamp(dist*.84,320,910),t=>{
      const p=t*t*(3-2*t),arc=Math.sin(Math.PI*t);
      put(from.x+dx*p,from.y+dy*p-arc*Math.min(42,dist*.2),dx,Math.sin(t*Math.PI*2)*-13*Math.sign(dx));
    },done);
  }
  function say(words,ms=1850){
    if(!words)return;
    clearTimeout(speechTimer);
    const ar=language()==="ar";
    bubble.lang=language(); bubble.dir=ar?"rtl":"ltr";
    bubble.textContent=words[+ar];bubble.hidden=false;
    const p=position(), b=bubble.getBoundingClientRect(), gap=dim().h*.55;
    bubble.style.left=clamp(p.x-b.width/2,8,innerWidth-b.width-8)+"px";
    bubble.style.top=(p.y>b.height+gap+8?p.y-b.height-gap:p.y+gap)+"px";
    speechTimer=setTimeout(()=>bubble.hidden=true,ms);
  }
  function targets(){
    const bar=document.querySelector('#bar').getBoundingClientRect().bottom;
    return [...document.querySelectorAll('.kpi-card')].flatMap((el,i)=>{
      const r=el.getBoundingClientRect();
      if(r.bottom<=bar+20 || r.top>=innerHeight-16)return [];
      const title=el.querySelector('.kpi-card-main span')?.textContent.trim();
      const labels=[['Current status','الحالة دلوقتي'],['Survival','نسبة البقاء'],['Three-hour outlook','بعد تلات ساعات']];
      return [{x:r.right-32,y:Math.max(bar+24,r.top+12),label:labels[i]?.map(name=>title?name+' · '+title:name)}]
    });
  }
  function tour(){
    if(mode==="tour"){stop(true);return}
    const points=targets();
    if(!points.length){
      say(["Scroll up to see the cards.","اطلع فوق عشان نشوف الكروت."]);
      return;
    }
    begin("tour");
    let i=0;
    const visit=()=>{
      bubble.hidden=true;
      if(i===points.length){
        hop(home(true),()=>{stop(true);pose("hello")});
        return;
      }
      fish.classList.add("swimming");
      hop(points[i],()=>{
        fish.classList.remove("swimming");
        pose(i===points.length-1?"cheer":"land");
        say(points[i].label,1400);
        i++;
        timer=setTimeout(visit,1500);
      });
    };
    visit();
  }

  // Start at the closest edge. Straight segments and quarter circles share
  // a constant travel speed. The orbit never crosses the middle.
  function orbit(){
    if(mode==="orbit"){stop(true);return}
    if(reduced.matches){say(["Motion is reduced on this device.","حركة الجهاز متقلّلة من الإعدادات."]);return}
    begin("orbit");
    const {w,h}=dim(),x=w*.55+3,y=h*.58+5;
    const a=innerWidth-2*x,b=innerHeight-2*y,r=Math.min(64,a/5,b/5);
    if(r<1){stop(true);return}
    const W=a-2*r,H=b-2*r,c=Math.PI*r/2,len=2*W+2*H+4*c;
    function point(d){
      const corner=(cx,cy,t)=>[cx+r*Math.cos(t),cy+r*Math.sin(t)];
      if(d<W)return [r+d,0];
      d-=W;if(d<c)return corner(a-r,r,d/r-Math.PI/2);
      d-=c;if(d<H)return [a,r+d];
      d-=H;if(d<c)return corner(a-r,b-r,d/r);
      d-=c;if(d<W)return [a-r-d,b];
      d-=W;if(d<c)return corner(r,b-r,d/r+Math.PI/2);
      d-=c;if(d<H)return [0,b-r-d];
      return corner(r,r,(d-H)/r+Math.PI);
    }
    const p=position();let offset=0,best=Infinity;
    for(let d=0;d<len;d+=8){
      const [u,v]=point(d),dist=Math.hypot(u+x-p.x,v+y-p.y);
      if(dist<best){best=dist;offset=d}
    }
    const [u,v]=point(offset);
    hop({x:u+x,y:v+y},()=>{
      const start=performance.now();
      function swim(now){
        const d=(offset+(now-start)*len/13500)%len;
        const [u,v]=point(d),[s,t]=point((d+3)%len);
        const wave=4*Math.sin((now-start)/200);
        put(x+u-(t-v)*wave/3,y+v+(s-u)*wave/3,s-u,(t-v)*7);
        frame=requestAnimationFrame(swim);
      }
      frame=requestAnimationFrame(swim);
    });
  }
  function move(code){
    const [dx,dy]=directions[code],p=position();
    begin("walk");
    held=code;
    const start=performance.now(),unit=Math.max(32,innerWidth*.028);
    let last=start;
    const tick=now=>{
      const elapsed=now-start;
      const speed=unit*clamp(6+elapsed/200,6,14);
      const dist=reduced.matches?unit:speed*clamp(now-last,0,50)/1000;
      last=now;
      const cur=position();
      put(cur.x+dx*dist,cur.y+dy*dist,dx,dy*12);
      if((!held && elapsed>=145)||reduced.matches){
        const at=position();
        const match=targets().find(q=>Math.hypot(q.x-at.x,q.y-at.y)<unit*.95);
        stop();
        save(match||at,!!match);
        if(match)pose("land");
      }else frame=requestAnimationFrame(tick);
    };
    frame=requestAnimationFrame(tick);
  }
  function command(e){
    if(!allowed() || !fish.offsetWidth || e.shiftKey || e.ctrlKey || e.metaKey || e.altKey)return false;
    const n=/^Digit[1-9]$/.test(e.code)?Number(e.code.slice(-1)):0;
    const escape=e.code==="Escape" && (mode || fish.hasAttribute("data-moved"));
    if(!n && !directions[e.code] && e.code!=="Numpad8" && !escape)return false;
    e.preventDefault();e.stopImmediatePropagation();
    if(e.repeat)return true;
    if(escape){stop(true);return true}
    if(n && n!==9){pose(tricks[n]);return true}
    if(n===9)tour();
    else if(e.code==="Numpad8")orbit();
    else move(e.code);
    return true;
  }
  window.addEventListener("keyup",e=>{if(e.code===held)held=null},true);
  return {command,stop,tour,allowed,hop,get active(){return !!mode},get touring(){return mode==="tour"}};
}
const fish=document.getElementById('nabda'), chat=document.getElementById('chat');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const motion=reactions(fish,reduced);
const live=()=>document.documentElement.dataset.view==='live';
const language=()=>chat.querySelector('.inner').lang;
let pos,origin,drag,hidden=false,ignoreTap=0,idle,cycle=0,roaming=false,rest,peek;
let following=false;
const dim=()=>({w:fish.offsetWidth,h:fish.offsetHeight});
const position=()=>pos;
function draw(point){
 const {w,h}=dim();
 pos={x:clamp(point.x,w/2+2,innerWidth-w/2-2),y:clamp(point.y,h/2+3,innerHeight-h/2-3)};
 const x=pos.x-origin.x,y=pos.y-origin.y;
 fish.style.translate=x+'px '+y+'px';
 const moved=Math.abs(x)+Math.abs(y)>2;
 fish.toggleAttribute('data-moved',moved);
}
function face(){fish.style.setProperty('--direction',pos.x>innerWidth/2?1:-1)}
function home(sample=false){
 if(sample)return origin;
 fish.classList.remove('perched','swimming','asleep','drag');
 fish.removeAttribute('data-moved');
 fish.style.translate='none';
 const r=fish.getBoundingClientRect();
 pos=origin={x:r.left+r.width/2,y:r.top+r.height/2};face();
}
function save(p,perched=false){
 draw(p);face();fish.classList.toggle('perched',perched);
}
const walk=walking({fish,position,draw,home,save,pose:motion.play,dim,stopEffects:motion.stop,language,reduced});
function pause(){
 clearTimeout(idle);clearTimeout(rest);clearTimeout(peek);
 fish.classList.remove('asleep');
 if(roaming){roaming=false;walk.stop();face()}
}
function wake(delay=10000){
 pause();
 if(document.hidden||reduced.matches||fish.hidden)return;
 idle=setTimeout(drift,delay);
}
function blocked(){return document.hidden||!!document.querySelector('dialog[open]')||document.pointerLockElement||document.documentElement.dataset.sheet||drag||walk.active||fish.matches(':focus-visible')||(!matchMedia('(hover: none)').matches&&fish.matches(':hover'))}
function drift(){
 if(blocked()){wake(4500);return}
 const turn=cycle++%8;
 if(turn===6){fish.classList.add('asleep');rest=setTimeout(()=>{wake();if(!blocked())motion.play('hello')},6500);return}
 if(turn%2||fish.hasAttribute('data-moved')||innerHeight<285){
  motion.play(['roll','curious','fountain','breathe','cheer','leap','nod','dive'][turn]);wake(12500);return;
 }
 // A brief trip near the edge. Leave the navigation and control panels clear.
 const bar=document.getElementById('bar').getBoundingClientRect();
 const notice=document.getElementById('notice').getBoundingClientRect();
 const startY=Math.max(bar.bottom+34,notice.bottom+30);
 const y=clamp(bar.bottom+53+(turn===2?innerHeight*.2:0),startY,innerHeight-92);
 const x=turn===4?innerWidth*.69:innerWidth-52;
 const candidate=document.elementFromPoint(x,y);
 if(candidate?.closest('button,a,input,select,.panel-dock,.world-drawer,form')){
  motion.play('hello');wake();return
 }
 roaming=true;
 fish.classList.add('swimming');
 walk.hop({x,y},()=>{
  fish.classList.remove('swimming');face();motion.play(['leap','','roll','','fountain'][turn]);
  rest=setTimeout(()=>{
   if(drag||!roaming)return;
   fish.classList.add('swimming');
   walk.hop(origin,()=>{home();wake(14000);motion.play('land')})
  },3100);
 });
}
function reset(){
 pause();drag=null;walk.stop();motion.stop();motion.look();
 fish.hidden=hidden&&!live();
 if(!fish.hidden){home();wake(8500)}
}
fish.addEventListener('pointerdown',e=>{
 if(drag||e.button!==0||!e.isPrimary)return;
 pause();walk.stop();motion.stop();motion.look();
 fish.setPointerCapture(e.pointerId);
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
 const moved=drag.moved;drag=null;
 fish.classList.remove('drag');wake();
 if(moved){
  ignoreTap=performance.now()+400;
  if(pos.y<document.getElementById('bar').getBoundingClientRect().bottom+10)home();
  else save(pos,true);
  motion.play('roll')
 }
}
for(const ev of ['pointerup','lostpointercapture','pointercancel'])fish.addEventListener(ev,release);
fish.addEventListener('click',e=>{
 if(e.detail&&performance.now()<ignoreTap){e.preventDefault();e.stopImmediatePropagation();return}
 walk.stop();pause();motion.play('curious')
},true);
fish.addEventListener('pointerenter',()=>{if(!drag&&!walk.active&&!roaming)motion.play('hello')});
fish.addEventListener('pointerleave',()=>{if(!drag&&!roaming)wake()});
document.addEventListener('pointermove',e=>{
 if(!pos||drag||walk.active||fish.hidden||reduced.matches||e.pointerType==='touch')return;
 const x=e.clientX-pos.x,y=e.clientY-pos.y;
 if(x*x+y*y<175*175){
  following=true;motion.look(clamp(x/22,-4,4)*(pos.x>innerWidth/2?1:-1),clamp(y/30,-3,3));
 }else if(following){following=false;motion.look()}
},{passive:true});
for(const d of document.querySelectorAll('dialog')){
 d.addEventListener('close',()=>{wake();if(d===chat)motion.play('nod')});
 new MutationObserver(()=>{if(d.open){if(roaming||walk.active)reset();pause()}}).observe(d,{attributeFilter:['open']});
}
document.getElementById('lang').addEventListener('click',()=>motion.play('translate'));
window.addEventListener('keydown',e=>{
 if(live()||e.ctrlKey||e.metaKey||e.altKey||e.shiftKey||e.isComposing||
    e.target.isContentEditable||e.target.closest?.('input,textarea,select,[role=textbox]')||document.querySelector('dialog[open]'))return;
 if(e.code==='KeyT'){e.preventDefault();if(!e.repeat){hidden=!hidden;reset();if(!hidden)motion.play('hello')}return}
 if(fish.hidden||drag)return;
 if(!/^(Digit[1-9]|Numpad[12358]|Escape)$/.test(e.code))return;
 wake();
 if(e.code==='Escape'){reset();return}
 if(/^Digit[1-8]$/.test(e.code)&&walk.active)walk.stop();
 walk.command(e);
},true);
document.addEventListener('input',e=>{
 if(live()||!e.target.matches('input[type=range]')||fish.hidden)return;
 clearTimeout(peek);
 peek=setTimeout(()=>{if(!live()&&!blocked())motion.play(document.querySelector('.kpi-state-headline.tone-risk')?'alert':'nod')},320)
});
for(const ev of ['resize','hashchange','blur'])window.addEventListener(ev,reset);
document.addEventListener('visibilitychange',reset);
reduced.addEventListener('change',reset);
reset();motion.play(live()?'dive':'hello');

})();
