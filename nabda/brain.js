// Nabda's reading. No network and no model: words become ideas, ideas pick an
// answer, and the last few messages decide what "why?" or "more" refers to.
import {WORDS,SILENT} from "./words.js";
import {ANSWERS,JOKES,LOST,AGAIN} from "./answers.js";
import {beats,TALK,fun,NEAR,PAGES} from "./story.js";

const QUESTION=new Set(["WHAT","WHY","HOW","HOWMANY","WHEN","WHERE","WHO","WHICH","CAN","BEST","EXAMPLE","YOU"]);
export function clean(text){
  return text.toLowerCase().normalize("NFKC")
    .replace(/[\u064B-\u0652\u0640\u200f\u200e]/g,"")
    .replace(/[أإآٱ]/g,"ا").replace(/ى/g,"ي").replace(/ة/g,"ه").replace(/ؤ/g,"و").replace(/ئ/g,"ي").replace(/چ/g,"ج").replace(/گ/g,"ج").replace(/ڤ/g,"ف")
    .replace(/[٠-٩]/g,d=>"٠١٢٣٤٥٦٧٨٩".indexOf(d)).replace(/٫/g,".").replace(/[’`]/g,"'")
    .replace(/([^\d.])\1{2,}/g,"$1$1")
    .replace(/[^\p{L}\p{N}.%²'+\-*/() ]+/gu," ").replace(/\.(?!\d)/g," ").replace(/(?<!\d)\.(?=\s|$)/g," ").replace(/\s+/g," ").trim();
}
const single=w=>w.replace(/(.)\1+/g,"$1");
// Franco and Arabic meet in the consonants: 7arara and حراره both give Hrr.
const LATIN=[["sh","ش"],["ch","ش"],["kh","خ"],["gh","غ"],["th","ث"],["2",""],["3","ع"],["5","خ"],["6","ط"],["7","ح"],["8","غ"],["9","ص"],
  ["b","ب"],["p","ب"],["t","ت"],["g","ج"],["j","ج"],["d","د"],["r","ر"],["z","ز"],["s","س"],["f","ف"],["v","ف"],["q","ق"],["k","ك"],["c","ك"],["x","كس"],["l","ل"],["m","م"],["n","ن"],["h","ه"]];
function bones(w){
  let s=w;
  if(/[a-z]/.test(s))for(const [a,b] of LATIN)s=s.replaceAll(a,b);
  return s.replace(/[a-z]/g,"").replace(/[اويهءى']/g,"").replace(/ط/g,"ت").replace(/ص/g,"س").replace(/ض/g,"د").replace(/ظ|ذ/g,"ز").replace(/ث/g,"س").replace(/ق/g,"ك").replace(/(.)\1+/g,"$1");
}
function near(a,b,max){
  if(Math.abs(a.length-b.length)>max)return max+1;
  let p2,prev=Array.from({length:b.length+1},(_,i)=>i);
  for(let i=1;i<=a.length;i++){
    const row=[i];let low=i;
    for(let j=1;j<=b.length;j++){
      let v=Math.min(prev[j]+1,row[j-1]+1,prev[j-1]+(a[i-1]!==b[j-1]));
      if(p2 && i>1 && j>1 && a[i-1]===b[j-2] && a[i-2]===b[j-1])v=Math.min(v,p2[j-2]+1);
      row.push(v);low=Math.min(low,v);
    }
    if(low>max)return max+1;
    p2=prev;prev=row;
  }
  return prev[b.length];
}
const exact=new Map(),pairs=new Map(),frame=new Map(),byFirst=new Map();
const put=(map,k,v)=>{(map.get(k)??map.set(k,new Set).get(k)).add(v)};
for(const [idea,line] of Object.entries(WORDS))for(const raw of line.split(" ")){
  const w=clean(raw.replaceAll("_"," "));if(!w)continue;
  if(w.includes(" ")){put(pairs,w,idea);continue}
  put(exact,w,idea);put(exact,single(w),idea);
  if(w.length>3)put(byFirst,w.length,w);
  const b=bones(w);if(b.length>=3)put(frame,b,idea);
}
const HEAD=["وال","بال","فال","كال","لل","ال","و","ب","ل","ف","هت","ه","بي","بت","ي","ت","ن","ا","el","al","w","b","be","bel","fel","lel"];
const TAIL=["هم","كم","نا","ها","ات","ين","ون","تو","وا","ه","ي","ك","s","'s","ed","ing","ly","ak","ek","ik","ha","hom","na","kom"];
function forms(w){
  const out=new Set([w,single(w)]);
  for(const h of HEAD)if(w.startsWith(h) && w.length-h.length>2)out.add(w.slice(h.length));
  for(const f of [...out])for(const t of TAIL)if(f.endsWith(t) && f.length-t.length>2)out.add(f.slice(0,-t.length));
  return [...out];
}
const cache=new Map();
function ideas(w){
  if(cache.has(w))return cache.get(w);
  let hit=null,sure=1;
  const F=forms(w);
  for(const f of F)if(exact.has(f)){hit=exact.get(f);break}
  if(!hit && SILENT.has(w)){cache.set(w,null);return null}
  if(!hit && !/^\d/.test(w) && w.length>3){
    let best=3;
    for(const f of F.slice(0,6)){
      if(f.length<4)continue;
      const max=f.length>7?2:1;
      for(let n=f.length-max;n<=f.length+max;n++)for(const k of byFirst.get(n)||[]){
        const latin=/[a-z]/.test(f)===/[a-z]/.test(k);
        if(!latin)continue;
        const d=near(f,k,max);
        if(d<=max && d<best){best=d;hit=exact.get(k);sure=.85-d*.1}
      }
    }
  }
  if(!hit){
    for(const f of F){const b=bones(f);if(b.length>=3 && frame.has(b)){hit=frame.get(b);sure=.75;break}}
  }
  const result=hit?{set:hit,sure}:null;
  if(cache.size>2000)cache.clear();
  cache.set(w,result);
  return result;
}
export function read(text){
  const s=clean(text),words=s.split(" ").filter(Boolean),found=new Map(),lost=[];
  const used=new Set();
  for(let n=3;n>1;n--)for(let i=0;i+n<=words.length;i++){
    const p=words.slice(i,i+n).join(" ");
    const set=pairs.get(p)||pairs.get(words.slice(i,i+n).map(w=>w.replace(/^(وال|بال|ال|و)(?=..)/,"")).join(" "));
    if(set)for(const k of set){found.set(k,1.1);for(let j=i;j<i+n;j++)used.add(j)}
  }
  words.forEach((w,i)=>{
    if(used.has(i) || /^[\d.%+\-*/()]+$/.test(w) && !["3","4","100","100%"].includes(w))return;
    if(w==="do" && words.length>2 && !/\bDO\b/.test(text))return;   // the verb, not dissolved oxygen
    const r=ideas(w);
    if(r)for(const k of r.set)found.set(k,Math.max(found.get(k)||0,r.sure/Math.sqrt(r.set.size)));
    else if(!SILENT.has(w) && w.length>2)lost.push(w);
  });
  return {text:s,words,found,lost};
}
const plans=ANSWERS.flatMap(a=>a.k.map(k=>({a,need:k.split("+")})));
const uses=new Map();
for(const p of plans)for(const k of new Set(p.need))put(uses,k,p.a.id);
const weight=k=>QUESTION.has(k)?.42:1+.6/Math.sqrt(uses.get(k)?.size||1);

export function rank(r,bias={}){
  const best=new Map();
  for(const {a,need} of plans){
    let got=0,full=0,miss=0;
    for(const k of need){const w=weight(k);full+=w;if(r.found.has(k))got+=w*r.found.get(k);else miss+=w}
    if(!got || (miss && miss>=full*.45))continue;
    let extra=0;
    for(const [k,v] of r.found)if(!need.includes(k))extra+=weight(k)*v*(QUESTION.has(k)?.14:.42);
    const score=got-miss*1.1-extra+(bias[a.id]||0);
    if(score>(best.get(a.id)?.score??-9))best.set(a.id,{a,score});
  }
  return [...best.values()].sort((x,y)=>y.score-x.score);
}
const SIGNS=[["temperature",/حرار|temp|heat|harar|7arar|درج|°|سخن/],["dissolved_oxygen",/اكس|اوكس|oxyg|oks|\bdo\b|o2/],["ph",/\bph\b|حموض|7omod|hamod|بي اتش/],["turbidity",/عكار|turb|3ok|akara|ntu/]];
export function whatIf(s){
  const values={};
  const numbers=[...s.matchAll(/(?<![\p{L}\d.])\d+(?:\.\d+)?(?![\p{L}\d])/gu)];
  if(!numbers.length)return null;
  for(const [key,re] of SIGNS){
    const at=s.search(re);if(at<0)continue;
    const near=numbers.map(m=>({v:+m[0],d:m.index>=at?m.index-at:(at-m.index)*1.6})).sort((a,b)=>a.d-b.d)[0];
    if(near)values[key]=near.v;
  }
  const limit={temperature:[5,45],dissolved_oxygen:[0,20],ph:[0,14],turbidity:[0,200]};
  for(const k in values)if(values[k]<limit[k][0]||values[k]>limit[k][1])return {odd:k,value:values[k]};
  return Object.keys(values).length?values:null;
}
export function sum(s){
  const e=s.replace(/×|x(?=\s*\d)/g,"*").replace(/÷/g,"/").match(/[-(]*\d[\d.\s+\-*/()]*[+\-*/][\d.\s+\-*/()]*\d\)*/)?.[0];
  if(!e)return null;
  let i=0;const t=e.replace(/\s/g,"");
  const num=()=>{if(t[i]==="("){i++;const v=add();if(t[i++]!==")")throw 0;return v}if(t[i]==="-"){i++;return -num()}const m=/^\d+(\.\d+)?/.exec(t.slice(i));if(!m)throw 0;i+=m[0].length;return +m[0]};
  const mul=()=>{let v=num();while(t[i]==="*"||t[i]==="/"){const o=t[i++],n=num();v=o==="*"?v*n:v/n}return v};
  const add=()=>{let v=mul();while(t[i]==="+"||t[i]==="-"){const o=t[i++],n=mul();v=o==="+"?v+n:v-n}return v};
  try{const v=add();return i===t.length && Number.isFinite(v)?{e:t,v:+v.toFixed(4)}:null}catch{return null}
}
// "Show me the results", "وديني الموديلات": a place on the site.
export function destination(r){
  if(!r.found.has("GO")&&!r.found.has("SLIDE")||r.words.length>8)return null;
  return PAGES.find(p=>p.when.test(r.text))?.to||null;
}
// Things she can do in the pond. A question about the same word is still a question.
const ORDERS=[
  ["feed",/\bfeed (it|the|them|fish|me)|\bfeed$|drop (some )?food|(اكل(ي|يهم|هم|يه)( |$)|حط(ي)? اكل|ارمي اكل|ناكلهم)/],
  ["night",/(make|show|set|turn).*\bnight\b|^night( time)?$|(خلي|وري|حول|عايز|عاوز).*(ليل)|^ليل$/],
  ["day",/(make|show|set|turn).*\b(day|noon|sun)\b|^day$|(خلي|وري|حول|عايز|عاوز).*(نهار|ضهر|شمس)|^نهار$/],
  ["stress",/heat ?wave|(show|make|start|create|try).*(danger|critical|stress|bad day|hot)|موجه حر|(وري|شغل|اعمل|جرب).*(خطر|موجه|اجهاد|يوم صعب)|سخني/],
  ["recover",/(save|rescue|recover|heal|cool|fix) (the |them|it|pond|fish|water)|^(save|rescue|recover)$|(انقذ|نقذ|الحق|رجع|عالج|برد).*(سمك|حوض|ميه|مايه|هم)/],
  ["tour",/show me around|(give|start|take).*\btour\b|^tour$|guide me|(خد|فرج|لفف|عاوز|عايز|ابدا|يلا).*(جوله|المكان|الموقع)|^جوله$/]
];
const ASKING=["WHAT","WHY","HOW","HOWMANY","WHEN","WHO","DIFF"];
const orderIn=r=>r.words.length<9&&!ASKING.some(k=>r.found.has(k))&&ORDERS.find(o=>o[1].test(r.text))?.[0];
const pickNew=(list,used,key)=>{
  const seen=used.get(key)||[];
  let left=list.filter((_,i)=>!seen.includes(i));
  if(!left.length){used.set(key,[]);left=list;seen.length=0}
  const item=left[Math.floor(Math.random()*left.length)];
  used.set(key,[...seen,list.indexOf(item)]);
  return item;
};
// store keeps what she already said, so tomorrow does not start with the same words.
export function mind(store){
  let kept=[];try{kept=JSON.parse(store?.get("nabda-said")||"[]")}catch{}
  const used=new Map(Array.isArray(kept)?kept:[]),shown=new Map(),past=[];
  const pick=(list,key)=>{
    const item=pickNew(list,used,key);
    try{store?.set("nabda-said",JSON.stringify([...used].slice(-400)))}catch{}
    return item;
  };
  // pending: what "ok" means right now. The next point, a question, or the next slide.
  let topic=null,name="",asked=new Map(),turns=0,pending=null,quiet=0;
  const choose=(a,part,lang)=>{const l=a[part+lang]||a[part+"en"];return l?.length?pick(l,a.id+part+lang):""};
  function chips(slidePath,not,lang){
    const near=NEAR[slidePath]||[];
    // The notebook is ordered by subject, so neighbours make natural follow-ups.
    const all=ANSWERS.filter(a=>a.chip),i=all.findIndex(a=>a.id===not);
    const beside=i<0?[]:[all[i+1],all[i+2],all[i-1]];
    const here=near.map(id=>ANSWERS.find(a=>a.id===id));
    const pool=[...new Set([beside[0],here[0],beside[1],here[1],here[2],beside[2],...all])]
      .filter(a=>a?.chip && a.id!==not && !asked.has(a.id));
    const three=pool.map((a,n)=>({a,n:n+(shown.get(a.id)||0)*7})).sort((x,y)=>x.n-y.n).slice(0,3).map(x=>x.a);
    for(const a of three)shown.set(a.id,(shown.get(a.id)||0)+1);
    return three.map(a=>a.chip[lang==="ar"?1:0]);
  }
  // Returns what to say and do. page is live, overview or ai.
  function answer(message,{lang,page}){
    turns++;
    const ar=lang==="ar",r=read(message),say=[];
    past.push(r.text);if(past.length>12)past.shift();
    const out=(text,more={})=>({text:[].concat(text).filter(Boolean),pose:"nod",...more});
    if(!r.words.length)return out(ar?"اكتبلي أي حاجة.":"Type me something.");
    const L10=ar?"ar":"en",ideas_=[...r.found.keys()];
    const talk=k=>pick(TALK[k][L10],k+L10);
    const all=(...set)=>ideas_.length>0 && r.words.length<6 && ideas_.every(x=>set.includes(x));
    if(pending && pending.path!==page)pending=null;
    // The page, one point at a time.
    function tell(at){
      const list=beats[page],way=i=>pick(list[i][L10],"way"+page+i+L10),last=at>=list.length-1;
      topic=null;
      const say=[talk(at===0?"start":last?"last":"then")+" "+way(at)];
      if(++quiet>1 && fun[page] && Math.random()<.6){quiet=0;say.push(pick(fun[page],"fun"+page)[+ar])}
      pending=last?{kind:"next",path:page}:{kind:"tell",at:at+1,path:page};
      say.push(talk(last?"end":"more"));
      return out(say,{pose:["nod","curious","cheer","peek"][at%4],id:"tell",chips:last?[ar?"ماشي":"Ok"]:[ar?"كمّل":"Go on"]});
    }
    if(all("YES","MORE","NEXT") && (pending || !topic || r.found.has("YES"))){
      const p=pending;
      if(!p)return tell(0);
      if(p.kind==="tell")return tell(p.at);
      if(p.kind==="next"){pending=null;return out(ar?"يلا بينا.":"Let us go.",{go:{live:"#overview",overview:"#ai",ai:"#live"}[page],pose:"next"})}
      if(p.kind==="ask"){pending=null;const a=answer(p.text,{lang,page});a.text.unshift("«"+p.text+"»");return a}
    }
    if(all("NO")){pending=null;return out(talk("no"),{pose:"nod",chips:chips(page,null,lang)})}
    if(/(اشرح|شرح|فهمني|احكي|وضح|explain|walk me|eshra7|e4ra7|fahem|e7ki)/.test(r.text) && ideas_.every(x=>["WHAT","SLIDE","SAY","YES","MORE","HOW","YOU","CAN","HELP"].includes(x)) && !/\b(1[0-4]|[1-9])\b/.test(r.text))return tell(0);
    // names
    if(/(انا اسمي ايه|اسمي ايه|what.?s? (is )?my name|فاكر(ه|اني)|remember me)/.test(r.text))return out(name?(ar?`${name}. قلتلك هفتكر.`:`${name}. I told you I would remember.`):(ar?"لسه مقلتليش. اسمك إيه؟":"You have not told me yet. What is it?"),{pose:"curious"});
    const me=message.trim().match(/(?:^|\s)(?:انا اسمي|أنا اسمي|اسمي|my name is|call me|ana esmy|esmy|ana ismi)\s+([\p{L}]{2,18})/iu);
    if(me){name=me[1];return out(ar?`أهلًا يا ${name}! اسمك حلو. هفتكره لحد ما تقفل الصفحة.`:`Nice to meet you, ${name}. I will remember it until you close the page.`,{pose:"cheer"})}
    const math=sum(r.text);
    if(math && !/حرار|temp|اكس|oxy|ph/.test(r.text))return out(ar?`${math.e} = ${math.v}`:`${math.e} = ${math.v}`,{pose:"nod",extra:ar?"وحسبتها من غير زعانف.":"And I did it without fingers."});
    const to=destination(r);
    if(to)return out(ar?"يلا بينا.":"Let us go.",{go:to,pose:"next"});
    const order=orderIn(r);
    if(order){pending=null;return out(pick(TALK[order][L10],order+L10),{act:order,pose:{feed:"feed",stress:"alert",recover:"breathe",tour:"cheer"}[order]||"nod"})}
    const probe=whatIf(r.text);
    if(probe?.odd)return out(ar?`الرقم ${probe.value} برّه المعقول للحساس ده. جرّب رقم تاني.`:`${probe.value} is outside what that sensor can read. Try another number.`,{pose:"curious"});
    if(probe && !/(row|صف|column|عمود|level|درجات)/.test(r.text))return out("",{whatIf:probe,pose:"curious"});
    const bias={};
    const L=rank(r,bias),top=L[0],only=k=>r.found.has(k) && [...r.found.keys()].every(x=>x===k||QUESTION.has(x)||x==="MORE"||x==="SHORT"||x==="EXAMPLE");
    // follow-ups: "why?", "more", "كمان", "يعني ايه"
    const follow=topic && r.words.length<5 && (only("MORE")||only("WHY")||only("HOW")||only("EXAMPLE")||only("WHAT")&&r.words.length<3);
    if(follow){
      const extra=topic.more?.[+ar];
      if(extra && !topic.told){topic.told=true;return out(extra,{pose:"nod",id:topic.id})}
      const again=choose(topic,"",lang);
      return out([again],{pose:"nod",id:topic.id,chips:chips(page,topic.id,lang)});
    }
    if(!top || top.score<.55 || (r.lost.length>=3 && top.score<1)){
      topic=topic&&{...topic};
      const some=chips(page,null,lang),close=L.filter(x=>x.a.chip).slice(0,2).map(x=>x.a.chip[+ar]);
      const options=[...new Set([...close,...some])].slice(0,3);
      pending=options[0]?{kind:"ask",text:options[0],path:page}:null;
      return out(pick(LOST[L10],"lost"+L10),{pose:"curious",chips:options,lost:true});
    }
    const a=top.a,count=asked.get(a.id)||0;
    asked.set(a.id,count+1);
    if(!a.act && !a.dyn && a.more)topic={...a,told:false};else if(a.chip)topic={...a,told:!a.more};
    const next=a.chip&&!a.act?chips(page,a.id,lang):null;
    pending=next?.[0]?{kind:"ask",text:next[0],path:page}:null;
    if(a.id==="joke")say.push(pick(JOKES[ar?"ar":"en"],"joke"+lang));
    else{
      if(count>0 && a.chip)say.push(pick(AGAIN[ar?"ar":"en"],"again"+lang));
      let main=choose(a,"",lang);
      // Asked again with nothing new to say: move to the deeper half.
      if(count>0 && a.more && (a[lang]||a.en).length<2 && count%2){main=a.more[+ar];if(topic?.id===a.id)topic.told=true}
      say.push(main);
      if((ar?a.jar:a.jen)?.length)say.push(choose(a,"j",lang));
      if(next?.[0] && Math.random()<.4)say.push(talk("offer").replace("{q}",next[0]));
      if(name && turns%5===0 && say[0])say[0]=(ar?`بص يا ${name}، `:`${name}, `)+say[0].replace(/^[A-Z](?=[a-z])/,c=>c.toLowerCase());
    }
    return out(say,{id:a.id,pose:a.pose||"nod",act:a.act,go:a.go,dyn:a.dyn,chips:next});
  }
  return {answer,chips};
}
