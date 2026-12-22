// Swimming around the page: trips, laps, the number keys on Overview, and speech.
const directions={Numpad1:[-1,0],Numpad3:[1,0],Numpad5:[0,-1],Numpad2:[0,1]};
const tricks=["","hello","leap","roll","fountain","love","dizzy","dash","eight"];
export const clamp=(x,a,b)=>Math.max(a,Math.min(x,b));

export function walking({fish,position,draw,home,save,pose,dim,stopEffects,language,reduced}) {
  const bubble=document.createElement("div");
  bubble.id="nabda-speech";bubble.hidden=true;bubble.setAttribute("role","status");document.body.append(bubble);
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
  // actions: [[label, what to do], ...] become buttons inside the bubble.
  function say(words,ms=1850,actions=[]){
    if(!words)return;
    clearTimeout(speechTimer);
    const ar=language()==="ar";
    bubble.lang=language(); bubble.dir=ar?"rtl":"ltr";
    bubble.textContent=words[+ar];
    if(actions.length){
      const row=document.createElement("div");
      for(const [label,run] of actions){const b=document.createElement("button");b.type="button";b.textContent=label[+ar];b.onclick=run;row.append(b)}
      bubble.append(row);
    }
    bubble.hidden=false;
    const p=position(), b=bubble.getBoundingClientRect(), gap=dim().h*.55;
    bubble.style.left=clamp(p.x-b.width/2,8,innerWidth-b.width-8)+"px";
    const bar=document.querySelector("#bar").getBoundingClientRect().bottom;
    bubble.style.top=(p.y-b.height-gap>bar+6?p.y-b.height-gap:p.y+gap)+"px";
    if(ms)speechTimer=setTimeout(()=>bubble.hidden=true,ms);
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
  return {command,stop,tour,allowed,hop,say,hush(){clearTimeout(speechTimer);bubble.hidden=true},get active(){return !!mode},get touring(){return mode==="tour"}};
}
