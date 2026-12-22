// What she says about each page, one point at a time, and her small talk.
export const PAGES=[
  {to:"#ai-tests",when:/result|test|accura|validation|نتايج|نتيجه|اختبار/},
  {to:"#ai-game",when:/\bgame|quiz|لعبه/},
  {to:"#ai-future",when:/device|video|film|clip|ap-?r2|الجهاز|فيديو|فيلم/},
  {to:"#ai-team",when:/\bteam|supervisor|الفريق|المشرف/},
  {to:"#ai-learn",when:/how it learned|training|اتعلم/},
  {to:"#overview",when:/overview|dashboard|داشبورد|لوحه|اوفرفيو/},
  {to:"#ai",when:/\blab\b|\bmodels?\b|\bai\b|موديل|معمل|لاب/},
  {to:"#live",when:/\blive\b|\b3d\b|\bpond\b|\btank\b|لايف|حوض/}
];
export const beats={
  live:[
    {en:["This is a digital twin: a copy of the pond where we can test without hurting a fish.","Instead of imagining the numbers, you watch them happen."],ar:["ده توأم رقمي: نسخة من الحوض نجرّب فيها من غير ما نأذي ولا سمكة.","بدل ما نتخيّل الأرقام بنشوفها: المية والسمك والجهاز في مكان واحد."]},
    {en:["Say “heatwave” and watch: heat climbs and oxygen falls. It is the worst day of summer in a few seconds."],ar:["قول «موجة حر» واتفرج: الحرارة بتطلع والأكسجين بينزل. أسوأ يوم في الصيف في ثواني."]},
    {en:["Then “rescue the fish”. A controller compares each reading with its target and pushes gently, the way real water recovers."],ar:["وبعدها «أنقذي السمك». المتحكم بيقارن كل قراءة بالهدف ويزق بالراحة لحد ما ترجع، زي المية الحقيقية."]},
    {en:["Try it at night too. That is the hardest time for oxygen, and the one farmers fear."],ar:["وجرّبه بالليل كمان. ده أصعب وقت على الأكسجين، وهو اللي بيخوّف المزارع."]}
  ],
  overview:[
    {en:["Green means relax. Red means go to the pond.","The first card answers one question: do I need to go to the pond now?"],ar:["أخضر يعني اطمن. أحمر يعني روح للحوض.","أول كارت بيجاوب على سؤال واحد: أقوم أروح للحوض ولا لأ؟"]},
    {en:["The second one: out of every 100 fish, how many we expect to make it. An estimate, not a promise."],ar:["التاني: من كل 100 سمكة، كام واحدة متوقع تكمّل. تقدير مش وعد."]},
    {en:["The third card buys the farmer time. The difference between “it happened” and “it will happen” is three hours."],ar:["والتالت بيدي المزارع وقت. الفرق بين «حصل» و«هيحصل» تلات ساعات."]},
    {en:["Now move the temperature past 28 and watch the cards change together."],ar:["دلوقتي حرّك الحرارة فوق 28 وشوف الكروت وهي بتتغير مع بعض."]},
    {en:["Every warning comes with a step: aerate, stop feeding or change some water."],ar:["كل تحذير معاه خطوة: شغّل البدّالات، وقّف الأكل، أو غيّر جزء من المية."]}
  ],
  ai:[
    {en:["Here you ask the trained models yourself. Move the water, and read three answers.","These are the real saved answers of our three models. Move a slider and see."],ar:["هنا بتسأل الموديلات بنفسك. غيّر المية، واقرا تلات إجابات.","دي إجابات الموديلات الحقيقية متسجلة. حرّك أي مؤشر وشوف."]},
    {en:["The first is a tree that found one clear line: above 28 °C the hour is at risk."],ar:["الأول شجرة لقت خط واحد واضح: فوق 28 الساعة خطر."]},
    {en:["The second asks a hundred trees and takes the average. A hundred opinions are steadier than one."],ar:["التاني بيسأل 100 شجرة وياخد المتوسط. ميت رأي أثبت من رأي واحد."]},
    {en:["The third also reads how the water changed in the last hour. Press Rising or Falling and the line moves."],ar:["التالت بيبص كمان المية اتغيرت إزاي في آخر ساعة. دوس Rising أو Falling والخط يتحرك."]},
    {en:["Then try the game: five ponds, and you guess what the model says."],ar:["وبعدها جرّب اللعبة: خمس أحواض، وتخمّن الموديل هيقول إيه."]}
  ]
};
// Good first questions on each page.
export const NEAR={live:["pondnow","twin","oxygen","recovery","graphics"],overview:["pondnow","alert","accuracy","benefit"],ai:["hundred","forest","mistakes","game","leakage"]};
export const TALK={
  start:{ar:["بص،","تعالى نشوفها سوا.","دي سهلة.","حلو، نبدأ."],en:["Right, look.","Easy one.","Come on, let us see.","Okay, here we go."]},
  then:{ar:["وبعدين؟","اللي بعدها:","ركّز في دي:","ودي أحلى حتة:"],en:["And then?","Next bit:","Watch this one:","My favourite part:"]},
  last:{ar:["وآخر حاجة:","ونقفلها بدي:"],en:["Last one:","And to finish:"]},
  end:{ar:["وبس كده! نروح للصفحة اللي بعدها؟","خلصنا هنا. نكمّل في اللي بعدها؟"],en:["That is this page. Shall we see the next one?","Done here. On to the next page?"]},
  more:{ar:["أكمّل؟","لسه فيه، أكمّل؟","قول «ماشي» وأنا أكمّل."],en:["Shall I go on?","There is more. Continue?","Say “ok” and I go on."]},
  offer:{ar:["تحب أقولك «{q}»؟","عندي كمان: «{q}». أقولها؟"],en:["Want to hear “{q}”?","I also know “{q}”. Shall I?"]},
  no:{ar:["ماشي، على راحتك.","ولا يهمك. أنا هنا.","تمام، وقت ما تحب."],en:["No problem.","All right, whenever you like.","Fine, you ask then."]},
  feed:{ar:["الأكل وصل! بص عليهم وهما بيتلمّوا.","حاضر. ولو سمحت سيبلي حتة."],en:["Dinner time! Watch them gather.","Done. Leave a flake for me."]},
  night:{ar:["وبقينا بالليل. ده أصعب وقت على الأكسجين.","طفيت الشمس."],en:["Night it is. The hardest time for oxygen.","Sun is off."]},
  day:{ar:["صباح الخير يا حوض.","ونوّرنا."],en:["Good morning, pond.","Lights on."]},
  stress:{ar:["دي موجة حر. بص على الحرارة وعلى السمك.","يوم صعب أهو. لما تزهق قول «أنقذي السمك»."],en:["Here is a heatwave. Watch the temperature and the fish.","A bad day, coming up. When you have seen enough, say “rescue the fish”."]},
  recover:{ar:["شغّلت الاستعادة. هترجع واحدة واحدة.","حالًا. القراءات راجعة لهدفها بالراحة."],en:["Recovery is on. It comes back slowly, like real water.","On it. Each reading is heading back to its target."]},
  tour:{ar:["تعالى ورايا!"],en:["Follow me!"]}
};
export const fun={
  live:[["That is my family in there. Wave.","دول أهلي اللي جوه. سلّم."],["Say “feed the fish”. They have been waiting all day.","قول «أكّلي السمك». مستنيين من الصبح."]],
  overview:[["Green screen, happy fish.","شاشة خضرا، سمك مبسوط."],["Do not go past 28. Fine, go.","متعديش 28. طب ماشي، عدّي."]],
  ai:[["A forest underwater. Only here.","غابة تحت المية. عندنا بس."],["Three brains. I have one, and it is busy.","تلات عقول. أنا عندي واحد ومشغول."]]
};
