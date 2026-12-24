// AI Lab: move the water, read what the trained models answered.
import {lookup,loaded} from "./assets/outputs.js?v=C";
const $=s=>document.querySelector(s),lab=$('#lab');
const make=(tag,props={},...kids)=>{const e=Object.assign(document.createElement(tag),props);e.append(...kids);return e};
// key, label, unit, lowest, highest, step, digits, trained from, trained to
const WATER=[['t','Temperature','°C',24,31,.1,1,26.5,28.35],['o','Oxygen','mg/L',4,9,.05,2,6.34,7.89],['p','pH','',6.5,8.8,.05,2,7.34,7.98],['n','Turbidity','NTU',1,8,.1,1,2.79,3.98]];
const TURNS=[['dt','Temperature'],['dx','Oxygen'],['dp','pH']];
const CASES=[['Calm day',{t:26.8,o:7,p:7.8,n:3.2,dt:0,dx:0,dp:0}],['On the line',{t:28,o:7.5,p:7.8,n:2.9,dt:0,dx:0,dp:0}],['Just over it',{t:28.1,o:7.5,p:7.8,n:2.9,dt:0,dx:0,dp:0}],['Warming up fast',{t:28,o:7.5,p:7.8,n:2.9,dt:.1,dx:.1,dp:.1}],['Hot and falling',{t:28.6,o:6.4,p:7.4,n:3.6,dt:-.1,dx:-.1,dp:-.1}]];
const now={...CASES[1][1]},ask=(v=now)=>lookup(v.t,v.o,v.p,v.n,v.dt,v.dx,v.dp),percent=x=>Math.round(x*100)+'%';

const inputs={},values={};
for(const [k,name,unit,lo,hi,step,digits,a,b] of WATER){
 const out=make('output'),input=make('input',{type:'range',min:lo,max:hi,step});
 input.setAttribute('aria-label',name+(unit?' in '+unit:''));
 // The lit part of the track is the range the models were trained on.
 input.style.setProperty('--a',(a-lo)/(hi-lo)*100+'%');input.style.setProperty('--b',(b-lo)/(hi-lo)*100+'%');
 input.oninput=()=>{now[k]=+input.value;draw()};
 inputs[k]=input;values[k]=()=>out.textContent=now[k].toFixed(digits)+(unit?' '+unit:'');
 $('#lab-sliders').append(make('label',{},make('span',{textContent:name}),out,input));
}
for(const [k,name] of TURNS){
 const set=make('div',{role:'group'});set.setAttribute('aria-label',name+' in the last hour');
 [['Falling',-.1],['Steady',0],['Rising',.1]].forEach(([word,v])=>{const b=make('button',{type:'button',textContent:word});b.dataset.v=v;b.onclick=()=>{now[k]=v;draw()};set.append(b)});
 set.dataset.k=k;$('#lab-turns').append(make('div',{className:'turn'},make('span',{textContent:name}),set));
}
for(const [name,v] of CASES){const b=make('button',{type:'button',textContent:name});b.onclick=()=>{Object.assign(now,v);draw()};$('.lab-cases').append(b)}

// ---- one line: risk against temperature, everything else as it stands ----
const NS='http://www.w3.org/2000/svg',svg=(tag,a={},text)=>{const e=document.createElementNS(NS,tag);for(const k in a)e.setAttribute(k,a[k]);if(text)e.textContent=text;return e};
const chart=$('#lab-chart'),FROM=26.5,TO=28.4;let hover=null;
function plot(){
 const W=Math.max(260,chart.clientWidth||520),H=190,L=38,R=14,T=14,B=30,x=t=>L+(t-FROM)/(TO-FROM)*(W-L-R),y=r=>T+(1-r)*(H-T-B);
 const pts=Array.from({length:20},(_,i)=>{const t=+(FROM+i*.1).toFixed(1);return [t,ask({...now,t}).risk]});
 const s=svg('svg',{viewBox:`0 0 ${W} ${H}`,width:W,height:H,role:'img','aria-label':'Risk in three hours from 26.5 to 28.4 °C: '+pts.filter((_,i)=>i%4===0).map(([t,r])=>t+' °C '+percent(r)).join(', ')});
 const defs=svg('defs'),grad=svg('linearGradient',{id:'aq-risk-fill',x1:'0',y1:'0',x2:'0',y2:'1'});
 grad.append(svg('stop',{offset:'0%','stop-color':'#5ce1f0','stop-opacity':'.34'}),svg('stop',{offset:'100%','stop-color':'#5ce1f0','stop-opacity':'0'}));
 defs.append(grad);s.append(defs);
 for(const r of [0,.5,1])s.append(svg('line',{x1:L,x2:W-R,y1:y(r),y2:y(r),class:r===.5?'half':'grid'}),svg('text',{x:L-8,y:y(r)+4,'text-anchor':'end'},r*100+'%'));
 for(const t of [26.5,27,27.5,28,28.4])s.append(svg('text',{x:x(t),y:H-9,'text-anchor':t===28.4?'end':t===26.5?'start':'middle'},t===28.4?t+' °C':t));
 s.append(svg('text',{x:L+6,y:y(.5)-6,class:'soft'},'warning from 50%'));
 const lineD=pts.map(([t,r],i)=>(i?'L':'M')+x(t).toFixed(1)+' '+y(r).toFixed(1)).join('');
 s.append(svg('path',{class:'area',d:lineD+`L${x(TO).toFixed(1)} ${y(0).toFixed(1)}L${x(FROM).toFixed(1)} ${y(0).toFixed(1)}Z`}));
 s.append(svg('path',{class:'line',d:lineD}));
 const show=(t,cls)=>{const r=ask({...now,t}).risk,at=Math.max(FROM,Math.min(TO,t));s.append(svg('line',{x1:x(at),x2:x(at),y1:T,y2:H-B,class:'cross'}),svg('circle',{cx:x(at),cy:y(r),r:cls==='here'?6:5,class:cls}))};
 show(now.t,'here');
 if(hover!==null&&hover!==now.t){
  show(hover,'over');const words=hover+' °C · '+percent(ask({...now,t:hover}).risk),w=words.length*7.4+16,left=Math.max(L,Math.min(W-R-w,x(hover)-w/2)),above=y(ask({...now,t:hover}).risk)>T+40;
  const top=above?y(ask({...now,t:hover}).risk)-36:y(ask({...now,t:hover}).risk)+13;
  s.append(svg('rect',{x:left,y:top,width:w,height:24,rx:8,class:'tip'}),svg('text',{x:left+w/2,y:top+16.5,'text-anchor':'middle',class:'tiptext'},words));
 }
 const at=e=>{const b=s.getBoundingClientRect(),t=FROM+((e.clientX-b.left)/b.width*W-L)/(W-L-R)*(TO-FROM);return Math.max(FROM,Math.min(TO,+t.toFixed(1)))};
 s.addEventListener('pointermove',e=>{const t=at(e);if(e.buttons){now.t=t;hover=null;draw()}else if(e.pointerType!=='touch'&&t!==hover){hover=t;plot()}});
 s.addEventListener('pointerdown',e=>{now.t=at(e);hover=null;draw()});
 s.addEventListener('pointerleave',()=>{if(hover!==null){hover=null;plot()}});
 chart.replaceChildren(s);
}
function draw(){
 const a=ask();if(!a)return;
 for(const [k,name,unit,lo,hi] of WATER){inputs[k].value=now[k];values[k]();inputs[k].style.setProperty('--at',(now[k]-lo)/(hi-lo)*100+'%')}
 for(const set of lab.querySelectorAll('#lab-turns [data-k]'))for(const b of set.children)b.setAttribute('aria-pressed',+b.dataset.v===now[set.dataset.k]);
 [...$('.lab-cases').children].forEach((b,i)=>b.setAttribute('aria-pressed',Object.entries(CASES[i][1]).every(([k,v])=>v===now[k])));
 const put=(id,word,why,bad)=>{const e=$(id);e.dataset.bad=bad;e.querySelector('strong').textContent=word;e.querySelector('span').textContent=why};
 put('#ans-now',a.now?'Stable':'At risk',a.now?'28 °C or cooler':'Above 28 °C',!a.now);
 put('#ans-survival',a.survival.toFixed(2)+'%','of the fish, estimated','');
 put('#ans-later',a.risk>=.5?'Risk expected':'Safe',percent(a.risk)+' of the trees say risk',a.risk>=.5);
 const out=WATER.filter(([k,,,,,,,lo,hi])=>now[k]<lo-.05||now[k]>hi+.05).map(w=>w[1].toLowerCase());
 $('#lab-note').textContent=out.length?'Beyond the training data: '+out.join(', ')+'. The models never saw this, so they repeat their answer for the nearest water they know. Live 3D adds what the fish themselves would feel.'
  :a.now&&a.risk>=.5?'Stable now, risk later. This is the warning the farmer needs.':!a.now&&a.risk<.5?'At risk now, but the forecast for three hours from now is safe.':'These are saved answers of the trained models. They do not set safe limits for a real pond.';
 plot();
}
addEventListener('resize',()=>{if(document.documentElement.dataset.view==='ai')draw()});
addEventListener('hashchange',()=>{if(document.documentElement.dataset.view==='ai')requestAnimationFrame(draw)});

// The same water, in the 3D pond and back.
const whenPond=()=>new Promise(done=>{const look=()=>document.body.classList.contains('ready')&&window.__AQUAPULSE__?done(window.__AQUAPULSE__):setTimeout(look,150);look()});
$('#lab-send').onclick=async()=>{location.hash='#live';(await whenPond()).setSensors({temperature:now.t,dissolved_oxygen:now.o,ph:now.p,turbidity:now.n})};
$('#lab-read').onclick=()=>{
 const s=window.__AQUAPULSE__?.getState().sensors||window.readPond?.();if(!s)return;
 const fit=(v,[, , ,lo,hi,step])=>+(Math.round(Math.max(lo,Math.min(hi,v))/step)*step).toFixed(2);
 [s.temperature,s.dissolved_oxygen??s.dissolvedOxygen,s.ph,s.turbidity].forEach((v,i)=>now[WATER[i][0]]=fit(v,WATER[i]));
 Object.assign(now,{dt:0,dx:0,dp:0});draw();
};

// ---- five ponds: guess first, then see what the model said ----
const game=$('#game');let round=0,right=0,pond;
const pickOne=a=>a[Math.floor(Math.random()*a.length)],between=(a,b,s)=>+(a+Math.round(Math.random()*(b-a)/s)*s).toFixed(2);
function deal(){
 // Keep the two answers balanced, and skip ponds the model itself is unsure of.
 const want=Math.random()<.5;let r;
 for(let i=0;i<400;i++){pond={t:between(26.6,28.3,.1),o:between(6.4,7.8,.1),p:between(7.4,7.9,.1),n:between(2.8,3.9,.1),dt:pickOne([-.1,0,.1]),dx:pickOne([-.1,0,.1]),dp:pickOne([-.1,0,.1])};r=ask(pond).risk;if(r>=.5===want&&Math.abs(r-.5)>.08)break}
 const move=v=>v<0?' ↓':v>0?' ↑':'';
 const say=make('div',{className:'say'}),safe=make('button',{textContent:'Safe'}),risk=make('button',{textContent:'At risk'});
 const guess=mine=>{
  const hit=mine===(r>=.5);round++;right+=hit;safe.disabled=risk.disabled=true;(r>=.5?risk:safe).classList.add('yes');
  const next=make('button',{textContent:round<5?'Next pond':'Play again'});next.onclick=()=>{if(round>=5)round=right=0;deal()};
  say.replaceChildren(make('span',{textContent:(hit?'Same as the model. ':'The model disagrees. ')+percent(r)+' of its trees said risk.'+(round>=5?' You matched '+right+' of 5.':'')}),next);
  window.dispatchEvent(new CustomEvent('aq:nabda',{detail:hit?'cheer':'curious'}));
 };
 safe.onclick=()=>guess(false);risk.onclick=()=>guess(true);
 game.replaceChildren(make('div',{className:'reading'},...[['Temperature',pond.t.toFixed(1)+' °C'+move(pond.dt)],['Oxygen',pond.o.toFixed(1)+' mg/L'+move(pond.dx)],['pH',pond.p.toFixed(1)+move(pond.dp)],['Turbidity',pond.n.toFixed(1)+' NTU']].map(([a,b])=>make('span',{},make('small',{textContent:a}),make('b',{textContent:b})))),
  make('div',{className:'lab-row'},safe,risk,make('em',{textContent:'Pond '+(round%5+1)+' of 5'})),say);
}

// The clip loads only when someone reaches it.
const clip=$('#ai-future video');
new IntersectionObserver(([e])=>{
 if(!e.isIntersecting){clip.pause();return}
 if(!clip.src)clip.src='./media/ap-r2.mp4';
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)clip.play().catch(()=>{});
},{threshold:.35}).observe(clip);

loaded.then(ok=>{if(ok){draw();deal()}else $('#lab-note').textContent='The saved answers could not load. Check your connection and reload.'});
export {ask,now,draw};
