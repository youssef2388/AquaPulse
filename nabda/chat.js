// The chat panel. Every answer is worked out in the browser.
import {mind} from "./brain.js";
import {lookup,loaded} from "../assets/outputs.js?v=G";
import {r as limits,s as verdict} from "../assets/demo-v5.js?v=G";
const wait=ms=>new Promise(r=>setTimeout(r,ms));
// Franco is Arabic written in Latin letters, so she answers it in Arabic.
const FRANCO=/\b(eh|eih|leh|lih|leeh|ezay|ezzay|ana|enta|enty|enti|mesh|msh|kam|meen|mneen|feen|emta|3\w+|7\w+|5\w+|\w+[2357]\w+|b7bk|gamda?|gamed|ezayek|ezayak|2\w+|el|fe|dah?|dih?|ya|aywa|shokran|shkran|w\s|law|howa|heya|bas|tab|tyb|yaani|ya3ni|kaman|salam|ahlan|nokta|3ayez|3awez|motawater|izayak|gehaz|samak|bolti|bolty|maya|7arara|harara|3kara|7moda|mazra3a|mashro3|moshkela|mo4kela|eshta|bardo|brdo|3ash|shatra|ta7fa)\b/i;
const arabic=text=>/[\u0600-\u06ff]/.test(text);
// A plain number, with or without its unit, says nothing about the language: 29, 7.2, 28c, 5mg/l, 24h, 2nd.
const NUMBERS=/\b\d+(?:[.,:]\d+)*(?:\s?°)?(?:mg\/l|mg|ntu|ppm|cm|mm|km|kg|hrs?|st|nd|rd|th|[cfhmgvxks%])?(?!\w)/gi;
// "tab" and "law" are also English words, so beside plain English they are not Franco.
const EITHER=/\b(tab|law|fe|bas|maya)\b/gi;
const ENGLISH=/\b(the|is|are|was|does|do|did|what|what's|which|who|when|where|why|how|open|show|go|close|switch|can|could|should|would|will|a|an|of|to|in|on|for|and|with|this|that|you|your|my|please|about|from)\b/i;
export function languageOf(text,now){
  if(arabic(text))return "ar";
  text=text.replace(/\b(ap-?r2|esp32|o2|h2o|nh3|r2|3d|3h)\b/gi," sensor ").replace(NUMBERS," ");
  if(!/[a-z]/i.test(text))return now;
  if(ENGLISH.test(text))text=text.replace(EITHER," ");
  return FRANCO.test(text)?"ar":"en";
}
const NAMES={temperature:["temperature","الحرارة"],dissolved_oxygen:["oxygen","الأكسجين"],ph:["pH","الحموضة"],turbidity:["turbidity","العكارة"]};
const TRAINED={temperature:[26.5,28.35],dissolved_oxygen:[6.34,7.89],ph:[7.34,7.98],turbidity:[2.79,3.98]};

// The same sum the Overview cards make: the models' answer, then the fish's own limits.
function judge(v,d={}){
  const m=lookup(v.temperature,v.dissolved_oxygen,v.ph,v.turbidity,d.delta_temp,d.delta_do,d.delta_ph);
  if(!m)return null;
  const body=limits(v,0),out=verdict(v,{delta_temp:0,delta_do:0,delta_ph:0,...d},{m1Status:m.now,m2Survival:m.survival,m3PRisk:m.risk},body);
  const worn=body.combinedStress>0||body.hazardPerH>0?Math.exp(-body.hazardPerH*2.5)*(1-.18*body.combinedStress):1;
  return {now:out.healthStatus,later:out.forecastStatus==="RISK EXPECTED",survival:(m.survival*worn).toFixed(1)};
}
export function readPond(){
  const s=window.__AQUAPULSE__?.getState().sensors||window.readPond?.();
  return {temperature:+(s?.temperature??26.8).toFixed(1),dissolved_oxygen:+(s?.dissolved_oxygen??s?.dissolvedOxygen??7).toFixed(2),ph:+(s?.ph??7.8).toFixed(2),turbidity:+(s?.turbidity??3.2).toFixed(1)};
}
function whatIf(v,ar){
  const base={temperature:26.8,dissolved_oxygen:7,ph:7.8,turbidity:3.2,...v},see=judge(base);
  if(!see)return {lines:[ar?"إجابات الموديلات لسه بتتحمّل. جرّب تاني كمان ثانية.":"The saved answers are still loading. Try again in a second."]};
  const risk=see.now!=="STABLE"||see.later,list=Object.entries(v).map(([k,x])=>NAMES[k][+ar]+" "+x).join(ar?" و":", ");
  const lines=[ar?`جرّبت ${list}. الحالة دلوقتي: ${{STABLE:"مستقرة",CRITICAL:"خطر شديد"}[see.now]||"خطر"}، والبقاء حوالي ${see.survival}%، وبعد تلات ساعات: ${see.later?"خطر متوقع":"أمان"}.`
    :`I tried ${list}. Now: ${{STABLE:"stable",CRITICAL:"critical"}[see.now]||"at risk"}. Survival is about ${see.survival}%. In three hours: ${see.later?"risk expected":"safe"}.`];
  const tips=[],tip=(en,a)=>tips.push(ar?a:en);
  if(base.temperature>28)tip("In our data, above 28 counts as risk. Keep the aerators on and watch it.","في بياناتنا، فوق 28 بتتحسب خطر. شغّل البدّالات وتابعها.");
  if(base.temperature<24)tip("That is cold for tilapia. They will eat less.","ده بارد على البلطي، وهياكل أقل.");
  if(base.dissolved_oxygen<5)tip("Oxygen under 5 is low. Start aeration and stop feeding.","أكسجين أقل من 5 قليل. شغّل البدّالات ووقّف الأكل.");
  if(base.ph<6.8||base.ph>8.5)tip("pH is out of the comfortable range, 6.8 to 8.5.","الحموضة برّه النطاق المريح، من 6.8 لـ8.5.");
  if(base.turbidity>4)tip("The water is cloudy. Check the filter and feed less.","المية عكرة. راجع الفلتر وقلّل الأكل.");
  if(tips.length)lines.push(tips.join(" "));
  if(Object.entries(v).some(([k,x])=>x<TRAINED[k][0]||x>TRAINED[k][1]))
    lines.push(ar?"ملحوظة بصراحة: الرقم ده برّه البيانات اللي الموديلات اتدرّبت عليها، فاعتبره اتجاه مش قياس.":"One honest note: that number is outside the data the models were trained on, so take it as a direction, not a measurement.");
  return {lines,risk:risk||tips.length>0,try:v};
}
function state(ar){
  const v=readPond(),d=window.__AQUAPULSE__?.getState().deltas,see=judge(v,d);
  if(!see)return {lines:[ar?"مش قادرة أقرا الحوض دلوقتي.":"I cannot read the pond right now."]};
  const bad=see.now!=="STABLE"||see.later;
  return {risk:bad,lines:[ar?`الحوض ${bad?"محتاج مراجعة":"مستقر"}. الحرارة ${v.temperature}، والأكسجين ${v.dissolved_oxygen}، والحموضة ${v.ph}، والعكارة ${v.turbidity}. والبقاء المتوقع ${see.survival}%.`
    :`The pond is ${bad?"asking for attention":"stable"}. ${v.temperature} °C, oxygen ${v.dissolved_oxygen}, pH ${v.ph}, turbidity ${v.turbidity}. Expected survival ${see.survival}%.`]};
}
export function chatPanel({root,page,language,act,go,pose,voice,store}){
  const log=root.querySelector("#nabda-log"),chips=root.querySelector("#nabda-chips"),form=root.querySelector("form"),input=form.querySelector("input");
  const brain=mind(store),still=matchMedia("(prefers-reduced-motion: reduce)"),past=[];
  let busy=0,back=0,tapped=0;
  function bubble(who,text,lang){
    const p=document.createElement("p");
    p.className=who;p.lang=lang;p.dir=lang==="ar"?"rtl":"ltr";p.textContent=text;
    log.append(p);while(log.children.length>50)log.firstChild.remove();
    log.scrollTop=log.scrollHeight;
    return p;
  }
  function offer(list=[]){
    chips.replaceChildren(...list.map(item=>{
      const [text,run]=[].concat(item),b=document.createElement("button");
      b.type="button";b.textContent=text;b.lang=arabic(text)?"ar":"en";b.onclick=()=>run?run():ask(text);
      return b;
    }));
    log.scrollTop=log.scrollHeight;
  }
  async function think(text,lang){
    const ar=lang==="ar",a=brain.answer(text,{lang,page:page()});
    if(a.whatIf||a.dyn==="state")await loaded;
    if(a.whatIf){
      const r=whatIf(a.whatIf,ar);
      return {...a,text:r.lines,pose:r.risk?"alert":"nod",sound:r.risk?"alert":"reply",chips:r.try&&[[ar?"وريني ده في الحوض":"Show it in the pond",()=>{act("set",r.try);offer(brain.chips("live",null,lang))}],...brain.chips(page(),null,lang).slice(0,2)]};
    }
    if(a.extra)a.text.push(a.extra);
    if(a.dyn==="state"){const r=state(ar);return {...a,text:r.lines,pose:r.risk?"alert":"cheer"}}
    if(a.dyn==="date")return {...a,text:[new Date().toLocaleDateString(ar?"ar-EG-u-nu-latn":"en-GB",{weekday:"long",day:"numeric",month:"long",year:"numeric"})]};
    return a;
  }
  async function ask(text){
    text=text.trim().slice(0,240);if(!text)return;
    const mine=++busy,lang=languageOf(text,language());
    past.push(text);back=past.length;
    bubble("me",text,lang);offer();voice.play("send");
    const dots=bubble("her wait","",lang);dots.append(...Array.from({length:3},()=>document.createElement("i")));
    let a;
    try{[a]=await Promise.all([think(text,lang),wait(260+Math.random()*300)])}
    catch(e){console.error(e);a={text:[lang==="ar"?"اتلخبطت. جرّب تاني؟":"I got tangled up. Try that again?"],pose:"dizzy"}}
    dots.remove();if(mine!==busy)return;
    pose(a.pose);voice.play(a.sound||(a.lost?"lost":["cheer","love"].includes(a.pose)?"happy":"reply"));
    await type(bubble("her","",lang),a.text.filter(Boolean).join("\n"),()=>mine!==busy);
    if(mine!==busy)return;
    offer(a.chips?.length?a.chips:a.act==="tour"?[]:brain.chips(page(),a.id,lang));
    if(a.act)act(a.act);
    if(a.go)setTimeout(()=>go(a.go),500);
  }
  function type(p,words,stopped){
    if(still.matches||document.hidden){p.textContent=words;return}
    return new Promise(done=>{
      const start=performance.now(),letters=[...words],finish=()=>{p.textContent=words;done()};
      p.onclick=finish;
      const tick=now=>{
        const n=Math.floor((now-start)/11);
        if(stopped()||n>=letters.length||!p.isConnected||p.textContent===words)return finish();
        p.textContent=letters.slice(0,n).join("");log.scrollTop=log.scrollHeight;requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  }
  form.onsubmit=e=>{e.preventDefault();const t=input.value;input.value="";ask(t)};
  input.oninput=()=>{const now=performance.now();if(now-tapped>90){voice.play("tap");tapped=now}};
  input.onkeydown=e=>{
    if(e.key==="ArrowUp"&&back>0){e.preventDefault();input.value=past[--back]}
    else if(e.key==="ArrowDown"&&back<past.length){e.preventDefault();input.value=past[++back]||""}
  };
  function greet(){
    const ar=language()==="ar";
    input.placeholder=ar?"اكتب أي سؤال…":"Ask me anything…";input.dir=ar?"rtl":"auto";
    if(!log.children.length||log.querySelector(".hello:only-child")){
      log.replaceChildren();
      bubble("her",ar?"أنا نبضة. اسأل عن المشروع عربي أو إنجليزي أو فرانكو، أو قولّي «خليها ليل» أو «أنقذي السمك» وأنا أعملها في الحوض.":"I am Nabda. Ask about the project in English, Arabic or Franco. Or tell me “make it night” or “rescue the fish”, and I will do it in the pond.",ar?"ar":"en").classList.add("hello");
    }
    offer([[ar?"خديني جولة":"Show me around",()=>act("tour")],...brain.chips(page(),null,language()).slice(0,3)]);
  }
  return {greet,ask,focus(){input.focus({preventScroll:true})}};
}
