// What the three trained models answered, saved for every place a slider can
// stop inside the training range, with the water falling, steady or rising in
// the last hour. Outside that range their answers do not change any more, so the
// edge is the exact answer there too. The models themselves are not in the site.
// 138,600 survival answers and 3,742,200 risk answers, packed small.
const AXES=[[26.5,20,10],[6.3,33,20],[7.3,15,20],[2.7,14,10]],COUNT=AXES.reduce((n,a)=>n*a[1],1);
let data=null;
const cell=(v,k)=>{const [from,n,per]=AXES[k],x=(v-from)*per,i=Math.max(0,Math.min(n-1,Math.round(x)));return [i,x<0||x>n-1||Math.abs(x-i)<.02]};
// An hourly change between 0 and 0.055 sits between the saved cases.
const turn=d=>Math.abs(d)<.0005?[1,true]:[d<0?0:2,Math.abs(d)>.054];
export function lookup(t,oxygen,ph,cloud,dt=0,dOxygen=0,dPh=0){
 if(!data)return null;
 const c=[t,oxygen,ph,cloud].map(cell),d=[dt,dOxygen,dPh].map(turn);
 const at=c.reduce((n,x,k)=>n*AXES[k][1]+x[0],0),way=d.reduce((n,x)=>n*3+x[0],0);
 return {
  now:t>28.0036?0:1,                       // the decision tree learned one line: 28 °C
  survival:90+(data[at]*256+data[COUNT+at])/100,
  risk:data[COUNT*(2+way)+at]/100,
  exact:c.every(x=>x[1])&&d.every(x=>x[1])
 };
}
export const loaded=fetch(new URL('./model-outputs.bin?v=G',import.meta.url)).then(async r=>{
 if(!r.ok)throw Error('Saved answers '+r.status);
 data=new Uint8Array(await new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
 return true;
}).catch(e=>(console.warn(e),false));
