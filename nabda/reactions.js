// Animate the artwork inside a stationary hit target. Only dragging moves
// the button. All effects stay close to the fish and clean up on interruption.
export function reactions(fish, reduced) {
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
  // One bubble that grows, wobbles away and pops.
  function blow(dir,up){
    const dot=document.createElement("i");
    dot.className="nabda-dot fountain";
    dot.style.width=dot.style.height="19px";
    fish.append(dot);motes.add(dot);
    const at=(x,y,s,o)=>({transform:"translate("+dir*x+"px,"+up*y+"px) scale("+s+")",opacity:o});
    const anim=dot.animate([at(6,-9,.1,1),at(9,-9,.55,1),at(12,-7,1,1),at(16,14,1.05,1),at(11,28,1.1,1),at(15,39,1.12,1),at(15,40,1.7,0)],{duration:1950,easing:"linear"});
    anim.onfinish=()=>{dot.remove();motes.delete(dot)};
  }
  function play(name){
    stop();
    if(reduced.matches || !fish.offsetWidth || fish.classList.contains("drag"))return;
    const d=fish.style.getPropertyValue("--direction")==="1"?-1:1;
    const box=fish.getBoundingClientRect(),high=box.top<13?-4:-11;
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
      yawn: [2100, [0,1,3,1.03,.97],[0,-3,-8,.96,1.13],[0,-4,-10,.95,1.16],[0,-4,-10,.95,1.16],[0,2,5,1.09,.9]],
      stretch: [1500, [-6,2,4,1.3,.76],[-6,2,4,1.32,.75],[7,-2,-4,.8,1.2],[2,-1,0]],
      peek: [1700, [-9,0,-13,.98,1.03],[-9,0,-13,.98,1.03],[10,-1,14,.98,1.03],[10,-1,14,.98,1.03],[0,2,0,1.1,.88]],
      blow: [1650, [0,1,0,1.12,.94],[0,1,0,1.18,.98],[0,0,0,1.18,.98],[0,-1,-4,.9,1.08]],
      shy: [1800, [-3,4,9,.88,.9],[-4,5,11,.86,.88],[-3,4,7,.88,.9],[-4,5,11,.86,.88],[0,high,-5]],
      breathe: [1490, [1,-2,0,1.06,1.08],[1,-4,-7],[0,-1,3,.99,.98]],
      cheer: [980, [0,2,2,1.1,.8],[1,high,-17],[0,1,5],[0,high,13],[1,1,-5]]
    };
    const up=box.top<55?1:-1;
    const reach=Math.min(62,box.left+12,innerWidth-box.right+12);
    const arc=up*32;
    const tricks={
      leap:[1440,[0,2,0,1.18,.73],[6,arc*.6,-12,.94,1.18],[10,arc,15],[5,3,0,1.21,.75],[0,arc*.69,-12],[-3,2,8,1.09,.84]],
      love:[1440,[0,0,-12,1.24,1.24],[0,-2,12,1.06,1.06],[0,0,-12,1.32,1.32],[0,-2,12],[0,0,-5]],
      fountain:[1990,[2,up*5,up*17,1.08,1.14],[0,0,0,.94,.87],[5,up*7,up*20,1.18,1.23],[1,0,0,.94,.9],[4,up*6,up*17,1.14,1.17]],
      dizzy:[1480,...Array.from({length:8},(_,i)=>[i%2?6:-6,up*3,i%2?22:-22])],
      dash:[1290,[-7,1,0,.8,1.13],[reach*.95,up*8,-6,1.27,.85],[reach,up*12,0,-1,1],[reach*.1,0,8,-1.23,.85],[0,0,0,-1,1]],
      chase:[1900,...Array.from({length:26},(_,i)=>{
        const a=(i+1)*Math.PI*4/26;
        return [Math.sin(a)*15,up*13*(1-Math.cos(a)),a*180/Math.PI*-up,1.04,.96];
      })],
      eight:[2060,...Array.from({length:32},(_,i)=>{
        const a=(i+1)*Math.PI/16;
        return [Math.sin(a)*reach,Math.sin(2*a)*14,Math.cos(a)*14,Math.tanh(6*Math.cos(a)),1];
      })]
    };
    const [duration,...frames]=tricks[name]||moves[name];
    fish.dataset.pose=name;
    fish.classList.toggle("happy",["hello","land","cheer","nod","roll","love","leap","chase","shy"].includes(name));
    if(["love","fountain","dizzy","leap"].includes(name))burst(name,d,up);
    if(name==="blow")blow(d,up);
    if(["feed","breathe","cheer","dive"].includes(name))particles(name,d);
    const transform=([x=0,y=0,a=0,w=1,h=1])=>({
      transform:"translate("+d*x+"px,"+y+"px) rotate("+a*d+"deg) scale("+w+","+h+")",
      easing:["eight","chase"].includes(name)?"linear":"ease-in-out"
    });
    current=art.animate([[],...frames,...(name==="roll"?[]:[[]])].map(transform),{duration});
    timer=setTimeout(stop,duration+30);
  }
  return {play,stop,look};
}
