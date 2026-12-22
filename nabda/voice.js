// Nabda's sounds: tiny bubbles, made on the spot. No files, no instruments.
// The audio device sleeps when she is quiet.
export function voice(){
  let ctx,out,rest,on=true;
  const wake=()=>{
    ctx??=new AudioContext({latencyHint:"interactive"});
    if(!out){out=ctx.createGain();out.gain.value=.5;out.connect(ctx.destination)}
    if(ctx.state==="suspended")ctx.resume();
    clearTimeout(rest);rest=setTimeout(()=>ctx.suspend(),2500);
  };
  // A bubble is a short tone whose pitch climbs as the skin tightens.
  function bubble(from,to,length,loud,at=0){
    const t=ctx.currentTime+.01+at,o=ctx.createOscillator(),g=ctx.createGain();
    o.frequency.setValueAtTime(from,t);
    o.frequency.exponentialRampToValueAtTime(to,t+length);
    g.gain.setValueAtTime(0,t);
    g.gain.linearRampToValueAtTime(loud,t+.006);
    g.gain.exponentialRampToValueAtTime(.0006,t+length);
    o.connect(g).connect(out);o.start(t);o.stop(t+length+.02);
  }
  const any=(a,b)=>a+Math.random()*(b-a);
  const sounds={
    tap:()=>bubble(any(520,640),any(900,1050),.05,.05),
    open:()=>{bubble(300,620,.09,.12);bubble(460,900,.08,.09,.07)},
    close:()=>bubble(620,300,.1,.08),
    send:()=>bubble(420,980,.08,.1),
    reply:()=>{for(let i=0;i<3;i++)bubble(any(380,560),any(700,980),.07,.09,i*.075)},
    hop:()=>bubble(260,760,.13,.1),
    land:()=>bubble(500,240,.09,.09),
    happy:()=>{for(let i=0;i<5;i++)bubble(360+i*90,720+i*150,.07,.08,i*.06)},
    alert:()=>{bubble(520,420,.14,.12);bubble(520,420,.14,.12,.18)},
    lost:()=>{bubble(480,300,.14,.08);bubble(380,230,.18,.08,.13)},
    fizz:()=>{for(let i=0;i<11;i++)bubble(any(400,1200),any(1000,2100),any(.03,.07),any(.02,.05),i*.055+any(0,.03))}
  };
  return {
    play(name){if(!on||!sounds[name])return;try{wake();sounds[name]()}catch{}},
    get on(){return on},set on(v){on=!!v}
  };
}
