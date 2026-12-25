// What Nabda knows (GitHub web version). Synced with upgraded offline brain + site topics.
// en/ar: straight answers (multiple variations). jen/jar: playful lines. more: deeper layer.
export const ANSWERS = [
// ===== the project
{id:"project",k:["PROJECT","PROJECT+WHAT","WHAT+DASHBOARD+PROJECT"],chip:["What is AquaPulse?","يعني إيه أكوا بالس؟"],pose:"nod",
 en:[
  "AquaPulse reads four things in the water, understands what they mean for the fish, and warns the farmer up to three hours early.",
  "Four sensors in the pond, three small models behind them, and one clear warning for the farmer before trouble hits. That is AquaPulse.",
  "In short: continuous water sensing, three lightweight ML models, a live 3D digital twin, and a three-hour early warning built for Egyptian tilapia farms."
 ],
 ar:[
  "أكوا بالس بيقيس أربع حاجات في المية، يفهم معناها للسمك، ويحذّر المزارع قبلها بتلات ساعات.",
  "أربع حساسات في الحوض، وتلات موديلات بتفهم القراءات، وتحذير واحد واضح للمزارع قبل ما المشكلة تحصل. هو ده أكوا بالس.",
  "باختصار: مراقبة مستمرة للمية، وتلات موديلات تعلم آلة خفيفة، وتوأم رقمي 3D حي، وإنذار مبكّر قبل الخطر بتلات ساعات لمزارع البلطي."
 ],
 jen:["Think of it as a doctor who never leaves the pond.","The fish would sign up themselves, but, you know, no thumbs.","24/7 pond watch, zero coffee breaks."],
 jar:["اعتبره دكتور مقيم في الحوض ومبيطلبش إجازة.","السمك كان هيشترك بنفسه، بس معندوش موبايل.","مراقبة 24 ساعة من غير ما ينام ولا يشرب شاي."],
 more:["Today it is a working offline system tested on a public file of 4,383 hourly rows. The AP-R2 device itself is an engineering design, and the next step is a monitoring trial on a real farm.","دلوقتي هو نظام شغال من غير نت، ومتجرّب على ملف منشور فيه 4383 صف. الجهاز نفسه لسه تصميم هندسي، والخطوة الجاية تجربة مراقبة في مزرعة حقيقية."]},

{id:"projectname",k:["PROJECT+NAMEWORD","NAMEWORD+PROJECT+WHY","NABDA+NAMEWORD+WHY"],
 en:[
  "Aqua is water, pulse is a heartbeat. We listen to the heartbeat of the pond.",
  "Water is Aqua, and Pulse is the living rhythm inside it. When the pond's rhythm shifts, we catch it early."
 ],
 ar:[
  "أكوا يعني مية، وبالس يعني نبض. إحنا بنسمع نبض الحوض.",
  "أكوا يعني مياه، وبالس يعني النبض. لما إيقاع الحوض يتغير، بنلقطه بدري."
 ],
 jen:["And my name, Nabda, is the same word in Arabic. Family business.","My name is literally the Arabic twin of the project name."],
 jar:["وأنا اسمي نبضة من نفس العيلة.","اسمي بالظبط هو الترجمة العربي لاسم المشروع."]},

{id:"problem",k:["PROBLEM","FARM","FARM+WHY","FARM+WHY+IMPORTANCE","PROBLEM+FARM","DEATH+SUMMER","PROBLEM+EGYPT","SUMMER"],chip:["What problem does it solve?","بيحل مشكلة إيه؟"],
 en:[
  "In summer the water heats up and oxygen drops, often at night when nobody is watching. By morning the fish are already gone.",
  "One bad summer night can wipe out months of hard work. Farmers usually notice only when fish float to the surface—already too late.",
  "Sudden summer fish kills happen silently before dawn. AquaPulse turns that silent surprise into a three-hour head start."
 ],
 ar:[
  "في الصيف المية بتسخن والأكسجين بينزل، وغالبًا بالليل ومحدش واخد باله. الصبح بيكون السمك مات خلاص.",
  "ليلة صيف واحدة صعبة ممكن تضيّع تعب شهور، والمزارع غالبًا مبياخدش باله غير لما السمك يطفو على الوش—وساعتها بيكون فات الأوان.",
  "النفوق الصيفي بيحصل في صمت قبل الفجر. أكوا بالس بيحوّل المفاجأة الصامتة دي لإنذار قبلها بتلات ساعات."
 ],
 jen:["Fish are bad at sending voice notes, so we built them a device.","If fish could text 'turn on the aerator', I would be out of a job."],
 jar:["السمك مبيعرفش يبعت فويس، فعملنا له جهاز.","لو السمك بيعرف يبعت واتساب يقول «شغّل البدّالة» مكنش المشروع اتعمل."],
 more:["A 2017 study of Egyptian farms put the summer loss at about 98,000 tonnes, worth around 100 million dollars.","دراسة على مزارع مصرية سنة 2017 قدّرت خسارة الصيف بحوالي 98 ألف طن، يعني تقريبًا 100 مليون دولار."]},

{id:"hundredmillion",k:["MONEY+PROBLEM","MONEY+DEATH","MONEY+SUMMER","MONEY+HUNDRED"],
 en:[
  "The 100 million dollars is an estimate for one bad summer in Egypt, about 98,000 tonnes of tilapia. It comes from a 2017 field survey.",
  "Around 98,000 tonnes of farmed tilapia—roughly 100 million dollars—estimated lost in a single Egyptian summer, based on a 2017 field study."
 ],
 ar:[
  "الـ100 مليون دولار تقدير لخسارة صيف واحد في مصر، حوالي 98 ألف طن بلطي. الرقم من دراسة ميدانية سنة 2017.",
  "حوالي 98 ألف طن بلطي بقيمة تقارب 100 مليون دولار في صيف واحد، وده رقم من دراسة ميدانية على المزارع المصرية سنة 2017."
 ]},

{id:"egypt",k:["EGYPT","EGYPT+TILAPIA","EGYPT+FISH"],
 en:[
  "Egypt is first in Africa and third in the world in farmed tilapia, producing around 1.1 million tonnes a year.",
  "Roughly 1.1 million tonnes of farmed tilapia every year—making Egypt #1 in Africa and #3 globally. Protecting these ponds matters at national scale."
 ],
 ar:[
  "مصر الأولى في أفريقيا والتالتة على العالم في البلطي المستزرع، حوالي 1.1 مليون طن في السنة.",
  "حوالي 1.1 مليون طن بلطي في السنة، يعني مصر الأولى في أفريقيا والتالتة عالميًا. فحماية الأحواض دي موضوع قومي مش بسيط."
 ],
 jen:["Said with full national pride, from a fish.","Delta tilapia represent!"],
 jar:["وبقولها بكل فخر، وأنا سمكة.","بلطي مصري أصيل وبكل فخر!"]},

{id:"tilapia",k:["TILAPIA","TILAPIA+WHY","TILAPIA+WHAT"],chip:["Why tilapia?","ليه البلطي بالذات؟"],
 en:[
  "Tilapia is the fish most Egyptians eat and most farms raise, so a small improvement helps a huge number of people.",
  "It grows fast, stays affordable, and sits on almost every Egyptian table. Yet it suffers badly in hot, low-oxygen summer water.",
  "Because Nile tilapia is the backbone of Egyptian aquaculture—saving even a fraction of summer losses has massive real-world impact."
 ],
 ar:[
  "البلطي أكتر سمكة بتتاكل وبتتربى عندنا، فأي تحسين صغير بيفرق مع ناس كتير جدًا.",
  "بيكبر بسرعة وسعره معقول وموجود على كل سفرة في مصر، بس بيتعب جدًا لما المية تسخن والأكسجين يقل.",
  "لأن البلطي النيلي هو العمود الفقري للاستزراع السمكي في مصر، فلو أنقذت جزء صغير من خساير الصيف ده أثره ضخم."
 ],
 jen:["Please do not say 'grilled' in front of me.","Also, have you seen how photogenic we are?"],
 jar:["بس لو سمحت بلاش كلمة مشوي قدامي.","وغير كده، شايف قد إيه إحنا حلوين؟"]},

{id:"benefit",k:["BENEFIT","HELP+FARM","HELP+FARM+HOW","BENEFIT+FARM","BENEFIT+PROJECT"],chip:["How does it help the farmer?","بيفيد المزارع في إيه؟"],
 en:[
  "Time. Three hours is enough to start the aerator, exchange some water, or stop feeding before the fish suffer.",
  "The farmer stops guessing. One clean screen tells him how the pond is right now and what may go wrong three hours from now.",
  "Less panic, fewer losses, and concrete action steps—instead of raw confusing numbers, he gets a clear status and what to do next."
 ],
 ar:[
  "الوقت. تلات ساعات تكفي تشغّل البدّالات أو تغيّر جزء من المية أو توقف الأكل قبل ما السمك يتعب.",
  "المزارع يبطّل يخمّن. شاشة واحدة بتقوله الحوض عامل إيه دلوقتي، وممكن يحصل إيه كمان تلات ساعات.",
  "أقل قلق وأقل خساير وخطوات عملية واضحة—بدل أرقام تلخبطه، بياخد حالة واضحة وإجراء مباشر يعمله."
 ],
 jen:["And he can finally sleep in summer.","Peace of mind for humans, oxygen for fish."],
 jar:["وأخيرًا ينام مطمّن في الصيف.","راحة بال للمزارع، وأكسجين للسمك."]},

{id:"different",k:["DIFF+PROJECT","BEST+PROJECT","WHY+PROJECT"],
 en:[
  "Most meters only tell you the number right now. We also track how it is shifting and warn what it may mean three hours later.",
  "It runs offline, needs only four practical sensors, and explains why it raised a warning—plus a live 3D digital twin to test safely."
 ],
 ar:[
  "أغلب الأجهزة بتقولك الرقم دلوقتي وخلاص. إحنا بنبص كمان الرقم بيتحرك إزاي، ونحذّر ممكن يحصل إيه بعد تلات ساعات.",
  "شغال أوفلاين، ومحتاج أربع حساسات عملية بس، وبيشرح ليه طلّع التحذير—وكمان معاه توأم رقمي 3D للتجربة بأمان."
 ]},

// ===== water & aquaculture biology
{id:"oxygen",k:["OXYGEN","OXYGEN+WATER","OXYGEN+FISH","OXYGEN+WHAT","OXYGEN+WHY"],chip:["Why does oxygen matter?","ليه الأكسجين مهم؟"],pose:"breathe",
 en:[
  "Dissolved oxygen is the air inside the water. Fish breathe it through their gills. Above 5 mg/L they stay comfortable.",
  "It is the #1 vital sign in any pond. When oxygen drops, fish stop eating, then gasp at the surface, then mortality starts fast.",
  "Think of dissolved oxygen as the room air of the pond. Tilapia thrive above 5 mg/L; below 3 mg/L becomes an emergency."
 ],
 ar:[
  "الأكسجين الذائب هو الهوا اللي جوه المية، والسمك بيتنفسه بالخياشيم. فوق 5 ملليجرام في اللتر يبقى مرتاح.",
  "ده أول مؤشر حيوي في أي حوض. لما بينزل السمك يبطّل ياكل، وبعدين يطلع يلهث على الوش، وبعدين تبدأ الخساير بسرعة.",
  "اعتبر الأكسجين الذائب هو الهوا اللي في الأوضة بالنسبة للسمك. فوق 5 تمام، وتحت 3 دي حالة طوارئ."
 ],
 jen:["Speaking as a fish: strongly recommended.","Five stars, would breathe again."],
 jar:["بصفتي سمكة، أنصح بيه بشدة.","خمس نجوم، تجربة تنفس ممتازة."],
 more:["Two things push it down: warm water holds less oxygen, and at night plants stop making it while everything still consumes it. That is why the hours before dawn are the hardest.","حاجتين بينزّلوه: المية السخنة بتشيل أكسجين أقل، وبالليل النبات بيبطّل يطلّعه بينما كل حاجة بتستهلكه. عشان كده أصعب وقت هو قبل الفجر."]},

{id:"oxygenlow",k:["OXYGEN+LOW","OXYGEN+LOW+WHAT","OXYGEN+STRESS","OXYGEN+WRONG","OXYGEN+DEATH","OXYGEN+LIMIT"],
 en:[
  "Below 5 mg/L we pay close attention. Below 3 mg/L it is dangerous. Turn on aeration immediately and stop feeding.",
  "Low oxygen is a fast emergency: start the paddlewheel aerators, pause feeding so digestion does not burn more oxygen, and watch the trend."
 ],
 ar:[
  "أقل من 5 ملليجرام في اللتر ناخد بالنا، وأقل من 3 خطر جدًا. شغّل البدّالات فورًا ووقّف الأكل.",
  "نقص الأكسجين طوارئ سريعة: شغّل البدّالات، وقّف العلف عشان الهضم ميسحبش أكسجين زيادة، وراقب الاتجاه."
 ],
 more:["The direction matters as much as the number. A 5 that was 7 an hour ago is far more urgent than a steady 5.","الاتجاه مهم زي الرقم بالظبط. خمسة كانت سبعة من ساعة أخطر بكتير من خمسة ثابتة."]},

{id:"temperature",k:["TEMPERATURE+FISH+HOWMANY","TEMPERATURE+TILAPIA","TEMPERATURE+FISH","TEMPERATURE","TEMPERATURE+WATER","TEMPERATURE+WHAT","TEMPERATURE+WHY"],chip:["What temperature is safe?","الحرارة الآمنة كام؟"],
 en:[
  "28 °C is the line in our dataset: above it, the hour is marked at risk. The FAO puts the range Nile tilapia prefer higher, at 31 to 36 °C.",
  "Fish are cold-blooded—they cannot warm or cool themselves. Hot water pushes up their oxygen demand at the exact moment water holds less oxygen.",
  "Two different numbers. 28 °C is the label line in our data. The FAO lists 31 to 36 °C as preferred by Nile tilapia and 42 °C as lethal. So 28 is an early line for us, not a deadly limit."
 ],
 ar:[
  "28 ده خط الداتا بتاعتنا: فوقه الساعة بتتسمّى خطر. منظمة الفاو بتقول البلطي النيلي بيفضّل أعلى من كده، من 31 لـ36.",
  "السمك ميعرفش يدفّي نفسه أو يبرّدها. المية السخنة بتخليه محتاج أكسجين أكتر في نفس الوقت اللي المية فيه بتشيل أكسجين أقل.",
  "دول رقمين مختلفين. 28 هو حد التسمية في الداتا عندنا. والفاو بتقول البلطي النيلي بيفضّل من 31 لـ36، والمميت 42. يعني 28 خط بدري لينا، مش حد موت."
 ],
 jen:["I prefer 26. With a little shade.","26.8 degrees is peak spa weather."],
 jar:["أنا شخصيًا بحب 26 ومعاها شوية ضل.","26.8 درجة ده جو مصيف مثالي."]},

{id:"winter",k:["WINTER","WINTER+FISH","WINTER+TEMPERATURE","TEMPERATURE+LOW"],
 en:[
  "Tilapia are tropical fish, so cold winter water slows their feeding and growth sharply. Below ~18 °C they struggle, and deep cold snaps can kill them too.",
  "Our training dataset runs January to July, and the risk label focuses on summer heat above 28 °C. Cold-snap monitoring is something a full year-round farm trial would add."
 ],
 ar:[
  "البلطي سمك بيحب الدفا، فبرد الشتا بيبطّأ أكله ونموه جدًا. وتحت حوالي 18 درجة بيتعب، وموجات الصقيع الشديدة ممكن تموّته كمان.",
  "بياناتنا من يناير ليوليو والتركيز فيها على حر الصيف فوق 28 درجة. مراقبة موجات البرد في الشتا هتتضاف مع تجربة سنة كاملة في مزرعة."
 ],
 jen:["In winter I demand a tiny sweater.","Please keep the heater handy in January."],
 jar:["في الشتا بطالب ببلوفر صغير.","بلاش سقعة يناير الله يكرمكم."]},

{id:"ph",k:["PH","PH+WATER","PH+WHAT","PH+WHY"],chip:["What does pH tell us?","الحموضة بتقول إيه؟"],
 en:[
  "pH says if the water is acidic or alkaline. Seven is neutral, and we treat 6.8 to 8.5 as the comfortable range.",
  "It measures the chemical balance of the pond. When pH drifts far from center, fish burn energy just coping—and ammonia turns far more toxic at high pH.",
  "Healthy tilapia ponds sit around 6.8 to 8.5 pH. In our survival model, pH carries the biggest weight in estimating survival."
 ],
 ar:[
  "الحموضة بتقول المية حمضية ولا قلوية، والسبعة في النص. إحنا بنعتبر من 6.8 لـ8.5 نطاق مريح.",
  "دي التوازن الكيميائي للمية. لما تبعد عن النص السمك بيصرف طاقته عشان يعيش بس، وكمان الأمونيا بتبقى أخطر بكتير لما الـpH يعلى.",
  "الحوض الصحي بيكون بين 6.8 و8.5. وفي موديل نسبة البقاء عندنا، الحموضة عليها أكبر وزن."
 ],
 jen:["Lemon juice is around 2. Please do not swim in it.","Soap is around 10—also not a great swimming pool."],
 jar:["اللمون حوالي 2، فمتعومش فيه.","والصابون حوالي 10، فده مش حمام سباحة برضه."]},

{id:"phfix",k:["PH_FIX","PH_FIX+PH","PH+RAISE","PH+LOW","PH+STRESS"],
 en:[
  "If pH drops too low (acidic), farmers gradually add agricultural lime to buffer the water. If it spikes too high, partial water exchange and reducing excess algae bloom help bring it down gently.",
  "Never yank pH quickly—sudden shifts shock the fish worse than being slightly off. Small gradual water exchange or controlled liming is the safe route."
 ],
 ar:[
  "لو الحموضة نزلت أوي (مية حمضية)، المزارع بيضيف جير زراعي بالتدريج عشان يوازنها. ولو عليت أوي، تغيير جزء من المية وتقليل الطحالب بينزّلها بالراحة.",
  "أهم قاعدة: متغيّرش الـpH فجأة أبدًا، لأن الصدمة أخطر على السمك. دايمًا التغيير يكون تدريجي وبالراحة."
 ]},

{id:"turbidity",k:["TURBIDITY","TURBIDITY+WATER","TURBIDITY+WHAT","TURBIDITY+WHY"],chip:["What is turbidity?","يعني إيه عكارة؟"],
 en:[
  "Turbidity is how cloudy the water is. The sensor shines light and measures how much scatters off suspended particles. Below 4 NTU is clear.",
  "Cloudy water can signal uneaten feed, organic waste, stirred mud, or an algae bloom. In our data it correlates at −0.50 with survival.",
  "Think of it as underwater visibility. Rising turbidity is an early visual hint that waste or algae is building up."
 ],
 ar:[
  "العكارة يعني المية مش صافية قد إيه. الحساس بيبعت ضوء ويقيس اللي بيرجع من الحبيبات الصغيرة. أقل من 4 NTU يبقى صافية.",
  "المية العكرة ممكن معناها أكل زيادة أو فضلات أو طينة أو طحالب. وفي بياناتنا ارتباطها بالبقاء سالب نص.",
  "اعتبرها مدى الرؤية تحت المية. لما العكارة تعلى دي إشارة بدري إن فيه فضلات أو طحالب بتتجمع."
 ],
 jen:["If I cannot see my own tail, that is bad.","Zero visibility means I bump into cousins."],
 jar:["لو مش شايفة ديلي يبقى الوضع وحش.","لما تعكر بخبط في قرايبي."]},

{id:"algae",k:["ALGAE","ALGAE+OXYGEN","ALGAE+NIGHT","ALGAE+TURBIDITY","ALGAE+PROBLEM"],
 en:[
  "Algae make oxygen in sunlight, which looks nice at noon—but at night they switch to breathing oxygen just like the fish, causing a brutal pre-dawn oxygen crash.",
  "A heavy green algae bloom pushes pH high by day and steals oxygen all night. Watching turbidity, pH, and night oxygen catches that swing early."
 ],
 ar:[
  "الطحالب بتطلّع أكسجين في الشمس وده يبان حلو الضهر، بس بالليل بتقلب وتستهلك أكسجين زي السمك، فتعمل هبوط عنيف قبل الفجر.",
  "الطحالب الكتير بترفع الـpH بالنهار وتسرق الأكسجين طول الليل. متابعة العكارة والحموضة وأكسجين الليل بتلقط المشكلة دي بدري."
 ]},

{id:"waterchange",k:["WATER_CHANGE","WATER_CHANGE+HOW","WATER_CHANGE+WHEN","WATER_CHANGE+TEMPERATURE"],
 en:[
  "Partial water exchange—usually 10% to 30% slowly—cools hot water, dilutes waste, and refreshes oxygen without shocking the fish.",
  "Never swap all the pond water at once. Gradual partial exchange with cooler, clean water is safe and effective during heatwaves."
 ],
 ar:[
  "تغيير جزء من المية—عادة من 10% لـ30% بالراحة—بيبرّد الحوض ويخفف الفضلات ويجدد الأكسجين من غير صدمة للسمك.",
  "متغيّرش المية كلها مرة واحدة أبدًا. التبديل الجزئي التدريجي بمية أبرد وأنضف هو الحل الآمن وقت موجات الحر."
 ]},

{id:"stocking",k:["STOCKING","STOCKING+FISH","STOCKING+OXYGEN","STOCKING+DEATH"],
 en:[
  "Higher stocking density means more fish sharing the same oxygen and producing more waste—so ponds crash much faster during hot summer nights.",
  "Crowded ponds leave a tiny margin for error. That is exactly where a three-hour early warning becomes priceless."
 ],
 ar:[
  "كل ما كثافة السمك زادت، الأكسجين بيتقسم على عدد أكبر والفضلات بتزيد، فالحوض بيتأثر أسرع بكتير في ليالي الصيف الحارة.",
  "الأحواض المزدحمة مفيهاش مساحة للغلط. وهنا بالظبط التحذير قبلها بتلات ساعات بيفرق جدًا."
 ]},

{id:"disease",k:["DISEASE","DISEASE+FISH","DISEASE+STRESS","DISEASE+WATER"],
 en:[
  "Poor water quality does not just suffocate fish—chronic heat, low oxygen, and bad pH weaken their immune system so bacteria and parasites strike easily.",
  "AquaPulse does not diagnose specific fish diseases, because it only reads water. Keeping water stable prevents the stress that triggers most outbreaks."
 ],
 ar:[
  "المية الوحشة مش بتخنق السمك بس—الإجهاد المستمر من الحر ونقص الأكسجين بيضعف مناعتهم، فالبكتيريا والطفيليات تهاجمهم بسهولة.",
  "أكوا بالس مش بيشخّص أمراض سمك بعينها لأنه بيقيس المية بس، لكنه بيمنع الإجهاد اللي هو السبب الأول لمعظم الأمراض."
 ]},

{id:"foursensors",k:["SENSOR+FOUR","SENSOR+WHY","SENSOR","SENSOR+WHAT","SENSOR+HOWMANY"],chip:["Why these four sensors?","ليه الأربع حساسات دول؟"],
 en:[
  "Temperature, dissolved oxygen, pH, and turbidity. One device can read all four straight from the pond every hour without a lab.",
  "Four, because they are continuous, practical in-pond probes. The other 24 columns were unclear, constant, not needed, or leaked the answer.",
  "They are the pond's four vital signs: heat, breath, balance, and clarity."
 ],
 ar:[
  "الحرارة والأكسجين والحموضة والعكارة. الجهاز يقدر يقيسهم كلهم من الحوض على طول من غير معمل.",
  "أربعة لأنهم بيتقاسوا من المية مباشرة وبشكل مستمر. باقي الـ24 عمود كانوا مش واضحين أو ثابتين أو مش محتاجينهم أو كاشفين الإجابة.",
  "دول العلامات الحيوية الأربعة للحوض: الحرارة، النفس، التوازن، والصفاء."
 ],
 more:["In our data temperature decides the current state, and pH carries 92.3% of the feature importance in the survival decision tree.","في بياناتنا الحرارة هي اللي بتحدد الحالة دلوقتي، والحموضة عليها 92.3% من الأهمية في شجرة تقدير البقاء."]},

{id:"ammonia",k:["AMMONIA","AMMONIA+WHY"],chip:["Why not ammonia?","ليه مقستوش الأمونيا؟"],
 en:[
  "Good question. Ammonia definitely matters, but reliable continuous ammonia probes are expensive and drift fast in pond water. We started with four dependable sensors and kept ammonia on the roadmap.",
  "Ammonia probes need frequent lab-grade upkeep and drive up hardware cost dramatically. Starting with temperature, DO, pH, and turbidity keeps the design realistic for local farms—and ammonia is next."
 ],
 ar:[
  "سؤال ممتاز. الأمونيا فعلًا مهمة جدًا، بس الحساس المستمر بتاعها غالي وبيحتاج صيانة ومعايرة كتير. بدأنا بأربعة نعتمد عليهم وحاطينها في خطة التطوير.",
  "حساس الأمونيا الميداني مكلف وبيزحف بسرعة في المية. فبدأنا بالأربع حساسات العملية للمزارع، والأمونيا في المرحلة الجاية."
 ]},

{id:"salinity",k:["SALINITY"],
 en:[
  "We do not measure salinity in this version. Nile tilapia is farmed in freshwater here, so these four probes come first.",
  "Since our focus is freshwater Nile tilapia farms, salinity was not essential for v1. For brackish or marine farms we would add an EC/salinity probe and retrain."
 ],
 ar:[
  "النسخة دي مبتقيسش الملوحة. البلطي النيلي عندنا في مية عذبة، فالأربع قراءات دول أهم في البداية.",
  "بما إن تركيزنا على مزارع البلطي في المية العذبة، الملوحة مش أولوية في النسخة الأولى. للمزارع المالحة نضيف حساس ملوحة وندرب من جديد."
 ]},

{id:"waterquality",k:["WATER+QUALITY","WATER","QUALITY"],
 en:[
  "Water quality here comes down to four numbers: temperature, dissolved oxygen, pH, and turbidity. Together they tell you whether the fish are thriving or stressed.",
  "For us, good water means up to 28 °C as in our data, oxygen above 5 mg/L, pH between 6.8 and 8.5, and turbidity below 4 NTU."
 ],
 ar:[
  "جودة المية عندنا أربع أرقام: الحرارة والأكسجين والحموضة والعكارة. مع بعض بيقولوا السمك مرتاح ولا في إجهاد.",
  "بالنسبة لنا المية الحلوة يعني حرارة لحد 28 زي الداتا عندنا، وأكسجين فوق 5، وحموضة بين 6.8 و8.5، وعكارة تحت 4 NTU."
 ]},

{id:"survival",k:["SURVIVAL","SURVIVAL+WHAT"],
 en:[
  "Survival rate is the model's estimate of the share of fish that make it. 93% means roughly 93 out of every 100 fish.",
  "Our second model—a Random Forest Regressor—estimates continuous survival percentage from the water readings, giving farmers an intuitive impact number."
 ],
 ar:[
  "نسبة البقاء هي تقدير الموديل لعدد السمك اللي هيكمّل. 93% يعني تقريبًا 93 سمكة من كل مية.",
  "تاني موديل عندنا—غابة عشوائية للانحدار—بيقدّر نسبة البقاء كنسبة مئوية واضحة عشان المزارع يحس بحجم التأثير."
 ],
 more:["It is an estimate from recorded data, not a guarantee. On a real farm we would calibrate and validate it against real harvest counts.","ده تقدير من بيانات متسجلة، مش وعد. في مزرعة جديدة لازم نقارنه بالعدد الحقيقي وقت الحصاد."]},

{id:"mortality",k:["DEATH","DEATH+FISH","DEATH+HOWMANY","DEATH+FARM"],
 en:[
  "In a field survey of 113 Egyptian farms, 89 experienced summer mortality, and losses inside affected farms ranged from 3% all the way up to 65%.",
  "Summer kills hit 89 out of 113 surveyed farms in Egypt—sometimes wiping out up to 65% of a single farm's stock."
 ],
 ar:[
  "في دراسة على 113 مزرعة مصرية، 89 منهم حصل عندهم نفوق صيفي، والخسارة جوه المزرعة وصلت من 3% لحد 65%.",
  "النفوق الصيفي ضرب 89 مزرعة من أصل 113 في مصر، وفي مزارع خسرت لحد 65% من سمكها."
 ],
 jar:["عشان كده أنا متحمسة للمشروع شخصيًا."],jen:["You can see why I take this personally."]},

{id:"feeding",k:["FOOD","FOOD+FISH"],pose:"feed",
 en:[
  "Fish that stop eating are telling you something. When oxygen is low or water is too hot, stop feeding immediately—digestion burns extra oxygen and uneaten feed rots.",
  "Smart feeding saves fish: cutting feed during heatwaves or low DO lowers oxygen demand and keeps turbidity from spiking."
 ],
 ar:[
  "السمك لما يبطّل ياكل بيقولك فيه حاجة غلط. لو الأكسجين قليل أو المية سخنة وقّف الأكل فورًا، لأن الهضم بيسحب أكسجين زيادة والعلف الزايد بيعفن.",
  "تقليل أو وقف العلف وقت موجات الحر بيخفّف الضغط على الأكسجين ويمنع العكارة تعلى."
 ],
 jen:["Tell me “feed the fish” and I will drop flakes in the 3D tank right now!"],
 jar:["قولّي «أكّلي السمك» وهنزلهم أكل في الحوض الـ3D حالًا!"]},

// ===== data
{id:"dataset",k:["DATA","DATA+WHAT","DATA+HOWMANY"],chip:["Where is the data from?","البيانات منين؟"],
 en:[
  "4,383 hourly rows from January to July 2024, from a public dataset on Kaggle. It comes from a tilapia farm in Montería, Colombia.",
  "We got it from Kaggle. Baena-Navarro and colleagues first published it on Mendeley Data. Each month has one level, and the hours between months are filled in. So 4,383 rows hold 360 different readings.",
  "One row per hour for six months: 4,383 rows, 0 missing values, 360 different readings and 705 risky hours (about 16%)."
 ],
 ar:[
  "4383 صف، صف لكل ساعة، من يناير ليوليو 2024. جبناها من Kaggle، وهي من مزرعة بلطي في مونتيريا في كولومبيا.",
  "جبناها من Kaggle، وأصحابها باحثين في كولومبيا نشروها على Mendeley Data. كل شهر ليه مستوى واحد، والساعات بين الشهور متملية. يعني 4383 صف فيهم 360 قراءة مختلفة.",
  "صف لكل ساعة في ست شهور: 4383 صف، صفر قيم ناقصة، 360 قراءة مختلفة، ومنهم 705 ساعة خطر (حوالي 16%)."
 ],
 more:["705 of those hours are marked at risk, about 16%. That is why accuracy alone is not enough, and we look closely at recall and missed cases.","منهم 705 ساعة متصنفة خطر، يعني حوالي 16%. عشان كده الدقة لوحدها مش كفاية، وبنبص كمان على الـRecall والحالات اللي فاتت."]},

{id:"source",k:["SOURCE","SOURCE+DATA","DATA+WHERE","DATA+FIELD"],
 en:[
  "We got it from Kaggle. The original authors are Baena-Navarro, Carriazo-Regino and Torres-Hoyos, who published it on Mendeley Data, from Montería in Colombia. We did not collect it ourselves. Collecting our own from an Egyptian pond is the next step.",
  "A public dataset from Colombia, used for training and proof of concept. Being honest about the source is part of good science. Our own farm trial comes next."
 ],
 ar:[
  "جبناها من Kaggle، وأصحابها الأصليين باحثين في كولومبيا نشروها على Mendeley Data. إحنا مجمعناهاش بنفسنا وبنقول كده بصراحة. جمع بيانات من مزرعة مصرية هو الخطوة الجاية.",
  "بيانات منشورة من كولومبيا لإثبات الفكرة والتدريب. الصراحة في مصدر البيانات جزء من الأمانة العلمية، وتجربتنا الميدانية جاية بعدها."
 ]},

{id:"missing",k:["MISSING","MISSING+ROWS","MISSING+DATA"],
 en:["Zero missing values. But 4,023 of the 4,383 rows repeat an earlier reading. The time column hides it, so a normal duplicate check says zero.","Not one empty cell. The repeats are the real story: only 360 readings are different. We found that when we compared the four sensors without the time."],
 ar:["صفر قيم ناقصة. بس 4023 صف من الـ4383 بيكرروا قراءة قبلهم. عمود الوقت مخبّي ده، فالفحص العادي بيقول صفر.","مفيش ولا خانة فاضية. الحكاية في التكرار: القراءات المختلفة 360 بس. لقيناها لما قارنّا الأربع حساسات من غير الوقت."],
 jen:["Suspiciously tidy, so we checked twice."],jar:["كانت نضيفة لدرجة إننا راجعنا مرتين."]},

{id:"columns",k:["COLUMNS","COLUMNS+REMOVE","COLUMNS+WHY","REMOVE","COLUMNS+HOWMANY"],chip:["Why remove 24 columns?","ليه شلتوا 24 عمود؟"],
 en:[
  "We went from 28 columns down to 4. We left out the unclear ones, a constant alert column, columns we did not need, and one that leaked the answer.",
  "A real pond device cannot run a chemistry lab every hour—so we dropped unclear columns, constants, and the leaking Thermal Risk Index, keeping only 4 live probe inputs."
 ],
 ar:[
  "بدأنا بـ28 عمود ووصلنا لأربعة. سبنا برّه الأعمدة اللي معناها مش واضح، وتنبيه ثابت مبيتغيرش، وأعمدة مش محتاجينها، وعمود كان كاشف الإجابة.",
  "الجهاز في الحوض مش معمل كيميا—فشلنا الأعمدة المش واضحة والثوابت ومؤشر الخطر اللي بيسرّب الإجابة، وسبنا الأربع حساسات بس."
 ]},

{id:"leakage",k:["LEAK","LEAK+DATA","RISKINDEX","LEAK+WHAT"],chip:["What is data leakage?","يعني إيه تسريب بيانات؟"],
 en:[
  "Leakage is when the exam paper has the answers printed on it. The Thermal Risk Index practically handed the label to the model, so we dropped it.",
  "One column—Thermal Risk Index—was the answer in disguise. Leaving it in makes any model look brilliant on paper while learning nothing useful for a real pond.",
  "Data leakage means training on information you would never have at prediction time. Catching and removing the Thermal Risk Index saved the integrity of our models."
 ],
 ar:[
  "التسريب إن ورقة الامتحان تكون مكتوب فيها الإجابة. مؤشر الخطر الحراري كان بيقول النتيجة للموديل، فشلناه.",
  "فيه عمود اسمه مؤشر الخطر الحراري كان هو الإجابة متنكرة. لو سبناه الموديل يبان عبقري على الورق وهو متعلمش حاجة للحوض الحقيقي.",
  "تسريب البيانات يعني الموديل يشوف معلومة مش هتكون موجودة وقت التشغيل الحقيقي. عشان كده شلنا مؤشر الخطر الحراري فورًا."
 ],
 jen:["In fish terms: that is swimming with a cheat sheet.","No peeking at the answer key!"],
 jar:["يعني غش رسمي بس في إكسيل.","ممنوع الغش في الامتحان!"]},

{id:"cleaning",k:["CLEAN","CLEAN+DATA"],
 en:[
  "Three clear steps: drop leaking, unclear and non-sensor columns; fit StandardScaler on the training rows only; and keep a stratified 20% for the test.",
  "Check for missing values (zero), count the different readings (360), go from 28 columns to 4 sensors, and split 80/20 with stratification."
 ],
 ar:[
  "تلات خطوات واضحة: نشيل اللي بيسرّب أو مش واضح أو مش حساس، نوحّد المقياس على بيانات التدريب بس، ونسيب 20% متوازنة للاختبار.",
  "فحص الناقص (طلع صفر)، عدّ القراءات المختلفة (360)، تقليل الـ28 عمود لأربع حساسات، توحيد المقياس على التدريب بس، وتقسيم 80/20."
 ]},

{id:"scaling",k:["SCALE","SCALE+WHY","SCALE+WHAT"],
 en:[
  "Temperature sits near 27 while turbidity sits near 3. StandardScaler puts every input on the same scale so linear baselines compare fairly. Decision trees and forests do not need scaling.",
  "Scaling centers inputs to mean 0 and unit variance—critical for logistic/linear baselines so larger numbers do not dominate. We fit it on training data only to prevent leakage."
 ],
 ar:[
  "الحرارة حوالي 27 والعكارة حوالي 3. الـStandardScaler بيحطهم على مقياس واحد عشان الموديلات الخطية تقارن بعدل. الشجر مش محتاجه.",
  "توحيد المقياس بيخلّي الأرقام الكبيرة صوتها ميعلاش على الصغيرة في الموديلات الخطية. وبنحسبه على بيانات التدريب بس عشان ميبقاش فيه تسريب."
 ],
 more:["We fit the scaler on the training rows only, then transform the test rows with those exact parameters, so the scale never peeks at the test.","حسبنا التوحيد من بيانات التدريب بس، وطبقناه على الاختبار، عشان المقياس ميتحسبش من بيانات الاختبار."]},

{id:"split",k:["EIGHTY","EIGHTY+WHY","EIGHTY+SPLIT","SPLIT","SPLIT+DATA","SPLIT+WHY","SPLIT+HOW"],chip:["How did you split the data?","قسمتوا البيانات إزاي؟"],
 en:[
  "80% to train, 20% to test—stratified so both splits have the exact same 16% share of risky hours. If you cut purely by date, the final stretch has zero risky hours at all.",
  "We kept 877 rows for the test, including 141 risky ones. Most of them also repeat in training, so this split checks the code. A new season is the real exam."
 ],
 ar:[
  "80% للتدريب و20% للاختبار، بتقسيم طبقي يحافظ على نفس نسبة ساعات الخطر (16%) في الاتنين. لو قسمنا بالتاريخ آخر فترة مفيهاش ولا ساعة خطر.",
  "سبنا 877 صف للاختبار، منهم 141 ساعة خطر. معظمهم متكرر في التدريب، فالتقسيم ده بيختبر الكود. الامتحان الحقيقي موسم جديد."
 ],
 more:["The honest limit: 792 of the 877 test rows repeat training rows, so a random split is much easier than testing on a brand-new summer. A blocked time split and real farm trial are the true exam.","الحد الصريح: 792 صف من الـ877 متكررين في التدريب، فالتقسيم العشوائي أسهل بكتير من صيف جديد. الاختبار الحقيقي هو التقسيم الزمني والتجربة الميدانية."]},

{id:"drift",k:["DRIFT","DRIFT+MODEL","DRIFT+DATA","DRIFT+FARM"],
 en:[
  "Good catch! Water chemistry shifts across seasons, pond depths, and farm regions—that is data drift. On a new farm we start in shadow/monitoring mode, gather local hours, and re-validate or retrain before trusting alerts blindly.",
  "Models trained on one pond's six-month dataset will see distribution shift on another farm. Our roadmap handles drift with a shadow monitoring phase and scheduled retraining on local data."
 ],
 ar:[
  "سؤال قوي! خصائص المية بتتغير مع المواسم والمزارع وده اسمه Data Drift. عشان كده في أي مزرعة جديدة بنبدأ بوضع مراقبة الأول ونجمع بيانات محلية ونعيد الاختبار والتدريب قبل ما نعتمد الإنذار.",
  "الموديل اللي اتدرب على مزرعة ممكن يلاقي توزيع مختلف في مزرعة تانية. خطتنا بتتعامل مع ده بفترة مراقبة أولية وإعادة تدريب على بيانات المزرعة نفسها."
 ]},

// ===== models & ML
{id:"models",k:["MODEL","MODEL+THREE","MODEL+WHY","MODEL+HOWMANY","MODEL+WHAT"],chip:["Why three models?","ليه تلات موديلات؟"],
 en:[
  "Three questions, three dedicated models: How is the pond right now? What share of fish will survive? And is trouble coming in three hours?",
  "A Decision Tree classifier for current health, a Random Forest regressor for survival rate, and a second Random Forest classifier with 1-hour deltas for the 3-hour risk forecast.",
  "One job per model keeps everything auditable, modular, and easy to explain—and you can test all three live in AI Lab!"
 ],
 ar:[
  "تلات أسئلة، تلات موديلات: الحوض عامل إيه دلوقتي؟ كام في المية من السمك هيكمّل؟ وفيه مشكلة جاية بعد تلات ساعات؟",
  "شجرة قرار للحالة دلوقتي، وغابة عشوائية لتقدير نسبة البقاء، وغابة تانية مع تغيّر آخر ساعة لتوقّع الخطر بعد تلات ساعات.",
  "كل موديل ليه وظيفة واحدة عشان نقدر نراجعه ونشرحه بسهولة—وتقدر تجرّب التلاتة بنفسك في AI Lab!"
 ],
 more:["Splitting them keeps each output transparent to inspect. If one model needs retraining on a new farm, the other two stay intact.","فصلناهم عشان كل ناتج يكون سهل المراجعة، ولو احتجنا نعدّل واحد التانيين يفضلوا شغالين."]},

{id:"tree",k:["TREE","TREE+WHAT","TREE+HOW"],
 en:[
  "A decision tree asks plain yes-or-no questions—like 'is temperature above 28 °C?'—until it lands on an answer. You can read every rule like a flowchart.",
  "Think of a decision tree as an automatic checklist learned from data: transparent, instant, and easy to verify by hand."
 ],
 ar:[
  "شجرة القرار بتسأل أسئلة واضحة بأه أو لأ—زي «الحرارة فوق 28؟»—لحد ما توصل للإجابة. تقدر تقراها زي الورقة.",
  "اعتبرها قائمة فحص أوتوماتيك الموديل اتعلمها من البيانات: شفافة، سريعة جدًا، وتقدر تراجع قواعدها بعينك."
 ]},

{id:"forest",k:["FOREST","FOREST+WHAT","FOREST+WHY","FOREST+HOW"],chip:["What is a random forest?","يعني إيه غابة عشوائية؟"],
 en:[
  "A random forest is a hundred decision trees voting together. One tree can be stubborn or noisy; a hundred trees balance each other out.",
  "Ask one expert, you get one opinion. Ask a hundred slightly different trees and average their vote, you get a much steadier answer.",
  "It is an ensemble method: each tree sees a slightly different slice of the data, cutting variance and improving reliability."
 ],
 ar:[
  "الغابة العشوائية مية شجرة قرار بيصوّتوا سوا. الشجرة الواحدة ممكن تعند أو تغلط، المية بيوازنوا بعض.",
  "لو سألت واحد هتاخد رأي. لو سألت مية وخدت المتوسط هتاخد إجابة أثبت بكتير.",
  "دي طريقة تجميع (Ensemble): كل شجرة بتشوف جزء مختلف شوية من البيانات، فبتقلل الغلط وتثبّت التوقّع."
 ],
 jen:["No real trees were watered in the process.","An underwater forest—only at AquaPulse."],
 jar:["ومفيش ولا شجرة اتسقت في العملية دي.","غابة تحت المية—عندنا وبس."]},

{id:"whynotdeep",k:["NEURAL","NEURAL+WHY","NEURAL+DIFF"],chip:["Why not deep learning?","ليه مش تعلم عميق؟"],
 en:[
  "With 4,383 tabular rows and four sensor inputs, tree ensembles win on almost every front: they train in seconds, run completely offline on tiny hardware, and explain themselves with SHAP.",
  "Deep learning shines on images, audio, and millions of rows—here, a neural network would be heavier, harder to explain, and easier to overfit without beating trees."
 ],
 ar:[
  "مع 4383 صف جدول وأربع حساسات بس، الشجر والغابات بيكسبوا في كل حاجة: بيتدربوا في ثواني، يشتغلوا أوفلاين على أجهزة ضعيفة، ويشرحوا نفسهم بـSHAP.",
  "التعلم العميق ممتاز للصور والصوت وملايين الصفوف—هنا الشبكة العصبية كانت هتبقى أتقل وأصعب في التفسير وأسهل تعمل Overfit من غير مكسب حقيقي."
 ]},

{id:"linear",k:["LINEAR","LINEAR+DIFF"],
 en:[
  "We tried logistic regression as the simple baseline for the current state. It reached 99.77% and missed 2 of the 141 risky rows. The tree missed none, because the label is a sharp step at 28 °C.",
  "A straight line struggles with rules like 'safe between 6.8 and 8.5, stressed on BOTH sides'. Trees capture non-linear boundaries naturally."
 ],
 ar:[
  "جرّبنا Logistic Regression كمرجع بسيط للحالة دلوقتي. جاب 99.77% وفوّت 2 من الـ141 ساعة خطر. الشجرة مفوّتتش حاجة، لأن التسمية خط حاد عند 28.",
  "الخط المستقيم مبيفهمش بسهولة «آمن في النص وخطر لو علي أو نزل»، لكن الشجر بيلقط الحدود غير الخطية بطبيعته."
 ]},

{id:"hyperparam",k:["HYPERPARAM","HYPERPARAM+MODEL","HYPERPARAM+TREE","HYPERPARAM+FOREST"],
 en:[
  "We keep the models lean and controlled: clean decision boundaries for the current-state tree, 100 trees in the Random Forests, and class weighting on the 3-hour forecaster so the 16% minority risky hours are never ignored.",
  "Rather than giant over-complex trees that memorize noise, we prioritized clean generalization, balanced class weights, and fast lightweight inference under 0.3 MB."
 ],
 ar:[
  "خلّينا الموديلات خفيفة ومظبوطة: شجرة بسيطة للحالة الحالية، و100 شجرة في الغابات العشوائية، مع وزن أعلى لفئة الخطر في موديل التلات ساعات عشان الـ16% ميتجاهلوش.",
  "بدل ما نكبّر الشجر فيحفظ البيانات، ركّزنا على التعميم وتوازن الفئات وحجم صغير أقل من 0.3 ميجا."
 ]},

{id:"latency",k:["LATENCY","LATENCY+MODEL","LATENCY+FAST"],
 en:[
  "Inference takes just a few milliseconds—basically instant compared to an hourly pond reading. Even a low-end laptop or browser handles it with zero lag.",
  "Tree traversal is just a handful of comparisons, so predictions return in milliseconds."
 ],
 ar:[
  "وقت التوقّع كام مللي ثانية بس—يعني لحظي تمامًا مقارنة بقراءة كل ساعة. حتى جهاز ضعيف أو متصفح موبايل يشغّله من غير أي تأخير.",
  "الشجر عبارة عن مقارنات بسيطة جدًا، فالنتيجة بتطلع في لحظة."
 ]},

{id:"edge",k:["EDGE","EDGE+ESP","EDGE+DEVICE","EDGE+MODEL"],
 en:[
  "In the full desktop project the models run locally offline; on this web demo they run right inside your browser. Because our tree models are under 0.3 MB, porting the core tree onto the ESP32 as TinyML is very feasible in a future revision.",
  "Running Model 1 on an ESP32 is literally a few lines of C if-statements! Full edge inference on the AP-R2 board is a natural future upgrade."
 ],
 ar:[
  "في النسخة الكاملة الموديلات شغالة محليًا أوفلاين، وفي موقع الويب هنا شغالة جوه المتصفح. وبما إن حجمهم أقل من 0.3 ميجا، نقل الشجرة الأساسية مباشرة على الـESP32 كـEdge AI سهل جدًا في التطوير الجاي.",
  "تشغيل موديل الحالة الحالية على الـESP32 عبارة عن كام سطر كود بسيطة جدًا، ففي النسخة الجاية الجهاز يقدر ينذّر محليًا بنفسه."
 ]},

{id:"accuracy",k:["ACCURACY","ACCURACY+MODEL","ACCURACY+HOWMANY","ACCURACY+WHAT"],chip:["How accurate is it?","الدقة كام؟"],
 en:[
  "On 877 test rows: current state 100%, survival R² = 0.9999, and the three-hour warning 99.89%. Most of those rows also repeat in training, so this is not field accuracy.",
  "The three-hour forecaster caught all 141 risky hours in the test set (100% recall), with only 1 false alarm (99.30% precision).",
  "These numbers say the system works from end to end. On a real farm the data will be noisier, so we will measure again from scratch in a field trial."
 ],
 ar:[
  "على 877 صف اختبار: الحالة الحالية 100%، ونسبة البقاء R² = 0.9999، وتحذير التلات ساعات 99.89%. معظم الصفوف دي متكررة في التدريب، فدي مش دقة مزرعة.",
  "موديل التلات ساعات لقط الـ141 ساعة خطر كلهم (Recall 100%)، مع إنذار كاذب واحد بس (Precision 99.30%).",
  "الأرقام دي بتقول إن النظام شغّال من أوله لآخره. المزرعة الحقيقية هتكون أصعب وهنقيس عليها من الأول."
 ],
 more:["These metrics belong strictly to this public dataset. On a live Egyptian farm we expect messier sensor noise and will measure warning lead time and daily false alarms fresh.","الأرقام دي تخص الداتا المنشورة دي بس. في مزرعة مصرية حقيقية هيبقى فيه تشويش أكتر وهنقيس وقت الإنذار والإنذارات الكاذبة من جديد."]},

{id:"hundred",k:["HUNDRED+ACCURACY","HUNDRED+WHY","HUNDRED","OVERFIT","OVERFIT+MODEL","HUNDRED+MODEL"],chip:["Is 100% suspicious?","الـ100% دي مش غريبة؟"],
 en:[
  "Fair doubt! In this dataset, 'at risk' is defined directly by water above 28 °C. The decision tree discovered that exact threshold, so 100% is expected—not magic and not cheating.",
  "Two reasons. The label is one simple rule, and 792 of the 877 test rows also appear in training because the file repeats its readings. So 100% checks our code. A real farm will be messier.",
  "Always be skeptical of 100% in ML! We checked for leakage, removed the Thermal Risk Index, and confirmed why it hits 100%: a deterministic temperature boundary in the dataset's labels."
 ],
 ar:[
  "عندك حق تشك! «خطر» في البيانات دي معناها ببساطة حرارة فوق 28 درجة. الشجرة لقت الخط ده بالظبط، فالـ100% متوقعة مش سحر ولا غش.",
  "سببين. التسمية قاعدة واحدة بسيطة، و792 صف من الـ877 متكررين في التدريب لأن الملف بيكرر قراءاته. فالـ100% بتختبر الكود بتاعنا، والمزرعة الحقيقية هتبقى أعقد.",
  "في تعلم الآلة لازم دايمًا نشك في الـ100%! راجعنا التسريب وشلنا مؤشر الخطر الحراري، واتأكدنا إن السبب هو إن التسمية في الداتا مبنية على عتبة حرارة واضحة."
 ],
 jen:["I like you. You ask like a reviewer.","Bonus points for healthy skepticism!"],
 jar:["عجبتني، بتسأل زي لجنة المناقشة.","تحية ليك على الشك العلمي ده!"]},

{id:"mistakes",k:["WRONG","WRONG+MODEL","WRONG+ALERT","WRONG+HOWMANY"],
 en:[
  "In the test set: zero missed risks (0 false negatives) and just 1 false alarm from the three-hour model. Missing a real crisis kills fish, so recall is what we protect most.",
  "One false alarm in the test, and zero missed dangerous rows. A false alarm wastes five minutes; a missed risk costs a whole harvest."
 ],
 ar:[
  "في الاختبار: صفر حالات خطر فاتت، وإنذار كاذب واحد من موديل التلات ساعات. الغلطة الغالية هي إن الخطر يفوتك لأن السمك هيموت، فدي اللي بنركز عليها.",
  "إنذار كاذب واحد في الاختبار، وصفر خطر فات. الإنذار الكاذب يكلفك خمس دقايق مراجعة، لكن الخطر اللي يفوت يكلفك المحصول كله."
 ]},

{id:"forecast",k:["FORECAST","FORECAST+HOW","THREE+ROWS","THREE+ROWS+WHY","FORECAST+WHY","FORECAST+THREE"],chip:["How can it see three hours ahead?","بيعرف قبلها بتلات ساعات إزاي؟"],
 en:[
  "It looks at the four readings now PLUS how temperature, oxygen, and pH changed over the last hour (deltas). It learned which rising or falling trajectories usually turn risky three hours later.",
  "A pond crash has a signature before it arrives. During training we paired every hour—and its 1-hour slope—with the actual pond status three hours in the future using shift(−3).",
  "Think of seeing storm clouds moving fast: by combining current values with their 1-hour rate of change, the forest predicts whether trouble arrives within 3 hours."
 ],
 ar:[
  "بيبص على الأربع قراءات دلوقتي وكمان التغيّر في الحرارة والأكسجين والحموضة في آخر ساعة (الدلتا). واتعلم أنهي مسار غالبًا بينتهي بخطر بعد تلات ساعات.",
  "النزول له شكل قبل ما يوصل. وقت التدريب ربطنا كل ساعة ومعدل تغيرها باللي حصل فعليًا بعدها بتلات ساعات باستخدام shift(−3).",
  "زي ما بتشوف السحاب بيتجمع بسرعة: لما نجمع القراءة الحالية مع اتجاه تغيّرها في آخر ساعة، الغابة بتلقط الخطر قبل ما يوصل."
 ],
 more:["Three hours is the sweet spot: long enough for a farmer to wake up, turn on aerators, or exchange water, and short enough to forecast. One honest limit: the file holds a single risk episode, so this model most needs a field test.","تلات ساعات مدة مناسبة: وقت يكفي المزارع يصحى ويشغّل البدّالات أو يغيّر مية، وقصير كفاية نتوقّعه. والحد الصريح: الملف فيه فترة خطر واحدة بس، فالموديل ده أكتر واحد محتاج تجربة ميدانية."],
 jen:["No crystal ball. I checked.","Pure pandas, zero fortune-telling."],
 jar:["ومفيش بلورة سحرية، أنا دورت.","كله رياضيات وبيانات، مفيش قراءة فنجان."]},

{id:"shift",k:["SHIFT","SHIFT+WHAT","SHIFT+CODE"],
 en:[
  "diff() computes 'how much did this sensor move since last hour?'—capturing direction. shift(−3) pulls the pond status from three hours later onto the current row as the training target.",
  "Without diff() the model only sees a snapshot; with diff() it sees momentum. And shift(−3) turns 'what happened 3 hours later' into the label to predict."
 ],
 ar:[
  "دالة diff() بتحسب «الحساس اتحرك قد إيه عن الساعة اللي فاتت؟» عشان نشوف الاتجاه. وshift(−3) بتجيب حالة الحوض بعد تلات ساعات كإجابة وقت التدريب.",
  "من غير diff() الموديل بيشوف صورة ثابتة؛ معاها بيشوف الزخم والاتجاه. وshift(−3) بتخلّي حالة المستقبل بعد 3 ساعات هي الهدف."
 ]},

{id:"importance",k:["IMPORTANCE","IMPORTANCE+COLUMNS","IMPORTANCE+SENSOR","BEST+SENSOR","IMPORTANCE+PH"],chip:["Which sensor matters most?","أهم حساس مين؟"],
 en:[
  "It depends on the question. For current risk status, temperature does the heavy lifting. For the survival estimate, pH carries 92.3% of the feature importance in the decision tree we inspected.",
  "Important distinction: 92.3% is how strongly the survival tree relied on pH—it is feature importance, not the fish survival rate itself."
 ],
 ar:[
  "حسب السؤال. للحالة دلوقتي الحرارة هي الأساس. ولنسبة البقاء الحموضة عليها 92.3% من أهمية الخصائص في شجرة القرار اللي فحصناها.",
  "ملحوظة مهمة: الـ92.3% دي قد إيه شجرة البقاء اعتمدت على الحموضة في قرارها—مش نسبة بقاء السمك."
 ]},

{id:"correlation",k:["CORRELATION","CORRELATION+TURBIDITY","CORRELATION+WHAT"],
 en:[
  "Correlation measures how two variables move together from −1 to +1. Turbidity and survival sit at −0.50: cloudier water tends to accompany lower survival.",
  "Remember the golden rule: correlation shows co-movement, not proof of direct cause."
 ],
 ar:[
  "الارتباط بيقيس الحاجتين بيتحركوا سوا قد إيه، من سالب واحد لموجب واحد. العكارة والبقاء سالب نص: المية تعكر، البقاء يقل.",
  "وطبعًا القاعدة الذهبية: الارتباط معناه بيتحركوا مع بعض، مش إثبات سببية مباشرة."
 ]},

{id:"shap",k:["SHAP","SHAP+WHAT","SHAP+HOW"],chip:["How do I read SHAP?","أقرا رسم شاب إزاي؟"],
 en:[
  "Every dot is one hour. Dots to the right push the survival estimate up; dots to the left pull it down. Red means a high sensor reading, blue means a low reading.",
  "SHAP opens the 'black box'—showing exactly how much each sensor pushed a specific prediction up or down, so the model can justify itself."
 ],
 ar:[
  "كل نقطة ساعة واحدة. يمين بترفع تقدير البقاء، وشمال بتنزّله. الأحمر قراءة عالية والأزرق قراءة قليلة.",
  "SHAP بيفتح الصندوق الأسود—يورّيك كل حساس زق التوقّع لفوق أو لتحت قد إيه، فالموديل يبرّر قراره."
 ]},

{id:"confusion",k:["CONFUSION","CONFUSION+WHAT"],
 en:[
  "Four boxes: caught risks (141), missed risks (0), false alarms (0 on Model 1; 1 on Model 3), and correct calm hours (736).",
  "It maps every test prediction against reality: 141 true positives, 0 false negatives, 736 true negatives—showing zero dangerous hours slipped through."
 ],
 ar:[
  "أربع خانات: خطر اتلقط (141)، خطر فات (0)، إنذار كاذب (0 في الموديل الأول و1 في التالت)، وساعات هادية صح (736).",
  "جدول بيقارن توقع الموديل بالحقيقة: 141 خطر اتلقطوا وصفر خطر فات—وده أهم رقم عندنا."
 ],
 jen:["The name is the only confusing part."],jar:["الاسم هو الحاجة الوحيدة اللي بتلخبط."]},

{id:"code",k:["CODE","CODE+HOW","CODE+WHAT"],
 en:[
  "Sixteen short steps: load, clean, split, train, test, explain, save, and check the scores again. The ninth step builds the three-hour target by pairing each hour with what happened three hours later.",
  "The entire ML pipeline is reproducible end-to-end in 16 readable Python steps using pandas and scikit-learn—you can see the summary in AI Lab."
 ],
 ar:[
  "16 خطوة صغيرة: نحمّل، ننضّف، نقسّم، ندرّب، نختبر، نشرح، نحفظ، ونراجع النتيجة. التاسعة هي اللي بتبني إجابة التلات ساعات بربط كل ساعة باللي حصل بعدها بتلات ساعات.",
  "خط الشغل كله مكتوب في 16 خطوة بايثون واضحة بـpandas وscikit-learn—وتقدر تشوف ملخصها في AI Lab."
 ]},

// ===== product, 3D & site features
{id:"dashboard",k:["DASHBOARD","DASHBOARD+WHAT","DASHBOARD+HOW"],
 en:[
  "The Overview dashboard answers three vital questions at a glance: How is the pond now? What share of fish will survive? And is trouble coming in three hours?",
  "Designed for speed, not clutter: color-coded status cards, interactive sensor sliders synced live with the 3D twin, and clear recommended actions."
 ],
 ar:[
  "الداشبورد (Overview) بيجاوب على تلات أسئلة في بصة واحدة: الحوض عامل إيه دلوقتي، كام سمكة هتكمّل، وفيه مشكلة جاية خلال تلات ساعات؟",
  "متصمم للوضوح مش للزحمة: كروت ملوّنة، وسلايدرات حساسات متزامنة لحظيًا مع الحوض الـ3D، وخطوة عمل واضحة مع كل تحذير."
 ],
 more:["Move the temperature slider past 28 °C and watch all three cards and alerts respond together in real time.","حرّك سلايدر الحرارة فوق 28 وشوف الكروت التلاتة والإنذار بيتفاعلوا مع بعض لحظيًا."]},

{id:"twin",k:["TWIN","TWIN+WHAT","TWIN+WHY","LIVE","LIVE+WHAT"],chip:["What is the digital twin?","يعني إيه توأم رقمي؟"],
 en:[
  "A digital twin is a live virtual copy of the pond. We can trigger a heatwave, drop oxygen, and test PID recovery—without harming a single real fish.",
  "Instead of staring at lifeless numbers, you watch water clarity, aeration bubbles, lighting, and 24 simulated tilapia react in real time to every sensor change."
 ],
 ar:[
  "التوأم الرقمي نسخة افتراضية حية من الحوض. نقدر نعمل موجة حر وننزّل الأكسجين ونجرّب الإنقاذ من غير ما نأذي ولا سمكة حقيقية.",
  "بدل ما تبص على أرقام جامدة، بتشوف العكارة وفقاقيع التهوية والإضاءة و24 سمكة بلطي بيتفاعلوا لحظيًا مع كل تغيّر في الحساسات."
 ],
 jen:["My cousins in there are professional actors.","Zero fish were stressed in real life during this demo."],
 jar:["قرايبي اللي جوه ممثلين محترفين.","ولا سمكة حقيقية اتأذت في التصوير."]},

{id:"boids",k:["BOIDS","BOIDS+FISH","BOIDS+HOW","SWIM+FISH+HOW"],
 en:[
  "The 24 tilapia in Live 3D swim using a lightweight flocking simulation (separation, alignment, cohesion) plus water-stress behaviour—when oxygen drops they slow down and rise toward the surface, and when you drop feed they dart for the pellets!",
  "Each fish steers smoothly around tank walls, rocks, and neighbours—and reacts dynamically to temperature, dissolved oxygen, and feeding."
 ],
 ar:[
  "الـ24 سمكة في Live 3D بيعوموا بمحاكاة سرب ذكية (تباعد وتناسق وتجمع) مع سلوك إجهاد حقيقي—لما الأكسجين ينزل بيبطّأوا ويطلعوا ناحية السطح، ولما ترمي أكل بيجروا عليه!",
  "كل سمكة بتتفادى الإزاز والصخور وقرايبها بسلاسة، وبتتفاعل لحظيًا مع الحرارة والأكسجين والأكل."
 ]},

{id:"stress",k:["STRESS","STRESS+WHAT","STRESS+TWIN","STRESS+HOW"],pose:"alert",
 en:[
  "Risk means the fish are pushed outside their safe zone—above 28 °C in our dataset, or low oxygen / off-range pH. Say “heatwave” or hit Critical in Live 3D to watch a tough summer day!",
  "Triggering Critical mode shows how quickly heat and oxygen collapse together and how the models flag both current danger and the 3-hour forecast."
 ],
 ar:[
  "خطر يعني السمك طلع برّه النطاق الآمن—فوق 28 درجة في بياناتنا، أو أكسجين واطي أو حموضة غلط. قول «موجة حر» أو دوس Critical في Live 3D وشوف يوم صيف صعب!",
  "وضع Critical بيورّيك بسرعة إزاي الحرارة والأكسجين بيتدهوروا سوا وإزاي النظام بيرفع الإنذار."
 ]},

{id:"recovery",k:["RECOVERY","RECOVERY+HOW","RECOVERY+WHAT"],
 en:[
  "Recovery uses a PID controller. It continuously compares each reading against its target setpoint and applies smooth corrective push until water stabilizes. Say “rescue the fish” to watch it work!",
  "Instead of snapping magically back to green, PID recovery brings temperature, oxygen, pH, and turbidity back gradually—mimicking real aerators and water exchange."
 ],
 ar:[
  "الاستعادة شغالة بمتحكم PID. بيقارن كل قراءة بالهدف باستمرار ويزق بهدوء لحد ما المية تستقر. قول «أنقذي السمك» وشوفه وهو شغال!",
  "بدل ما الأرقام تنط للأخضر بسحر، الـPID بيرجّع الحرارة والأكسجين والحموضة والعكارة بالتدريج زي البدّالات وتغيير المية في الحقيقة."
 ],
 more:["P reacts to the current error, I removes lingering offset over time, and D damps overshoot so the pond settles cleanly without oscillating.","الـP بيتعامل مع الفرق الحالي، والـI بيشيل أي فرق متبقي مع الوقت، والـD بيفرمل التذبذب عشان الحوض يستقر بنعومة."]},

{id:"alert",k:["ALERT","ALERT+HOW","ALERT+WHEN","ALERT+FARM"],
 en:[
  "When a reading leaves the safe band or the three-hour model predicts risk, the farmer gets one clear alert paired with a concrete action—aerate, pause feeding, or cool the water.",
  "On a real deployed AP-R2 device, alerts can reach the farmer's phone over Wi-Fi or LTE so night emergencies never go unseen."
 ],
 ar:[
  "لما قراءة تخرج عن الأمان أو موديل التلات ساعات يتوقع خطر، المزارع بيجيله تحذير واضح ومعاه خطوة عملية—شغّل البدّالات، وقّف الأكل، أو برّد المية.",
  "وفي الجهاز الحقيقي لما يتنفّذ، التحذير يقدر يوصل للموبايل عن طريق الواي فاي أو شريحة LTE عشان طوارئ الليل متفوتش."
 ]},

{id:"device",k:["DEVICE","DEVICE+WHAT","DEVICE+HOW","DEVICE+FIELD"],chip:["Is the device real?","الجهاز ده حقيقي؟"],
 en:[
  "AP-R2 is our hardware engineering design: a dry sealed enclosure mounted above the pond wall, and a submerged arm holding four probes below. It is detailed in 3D & KiCad, not manufactured yet.",
  "All sensitive electronics stay high and dry above water; only the four probe tips sit in the pond. Today it is a complete concept ready for first prototype fabrication."
 ],
 ar:[
  "AP-R2 هو التصميم الهندسي للجهاز: علبة ناشفة ومحكمة فوق حرف الحوض، ودراع بينزّل أربع حساسات في المية. متصمم بالكامل 3D وKiCad بس لسه متصنّعش.",
  "كل الإلكترونيات الحساسة بتفضل فوق في الناشف، والحساسات بس هي اللي في المية. حاليًا هو تصميم هندسي جاهز لأول نموذج مبدئي."
 ],
 more:["Before a farm trial, the first prototype needs probe calibration, IP waterproofing checks, and a multi-day connectivity test.","قبل التجربة الميدانية، أول نموذج محتاج معايرة الحساسات، واختبار العزل ضد المية، واختبار ثبات الاتصال."]},

{id:"esp",k:["ESP","ESP+WHY","ESP+WHAT"],
 en:[
  "The ESP32 is the microcontroller brain on the AP-R2 board. It polls the isolated sensor channels, stamps each reading with pond ID and time, and transmits over Wi-Fi or LTE.",
  "Low cost, dual-core, built-in Wi-Fi, plenty of I2C/UART pins for the EZO circuits, and tiny power draw—ideal for a farm node."
 ],
 ar:[
  "الـESP32 هو العقل المتحكم على بوردة AP-R2. بيقرا القنوات المعزولة للحساسات، يحط رقم الحوض والوقت، ويبعتهم على الواي فاي أو الـLTE.",
  "سعره مناسب، فيه واي فاي داخلي، ومعالجه قوي واستهلاكه للكهربا قليل—مثالي لوحدة مراقبة في مزرعة."
 ]},

{id:"lte",k:["LTE","LTE+WHY"],
 en:[
  "LTE cellular is the fallback link. Rural fish farms rarely have reliable Wi-Fi across outdoor ponds, so a SIM module keeps warnings flowing.",
  "If pond Wi-Fi drops—or does not exist—the LTE modem sends readings and urgent alerts over the regular mobile network."
 ],
 ar:[
  "الـLTE هو خط الاتصال الاحتياطي. المزارع غالبًا مفيهاش واي فاي ثابت على الأحواض المفتوحة، فشريحة الموبايل بتضمن إن التحذير يوصل.",
  "لو الواي فاي فصل أو مش موجود أصلًا، مودم الـLTE بيبعت القراءات والإنذارات على شبكة الموبايل العادية."
 ]},

{id:"offline",k:["WIFI","WIFI+PROJECT","WIFI+HOW","WIFI+WRONG"],chip:["Does it need internet?","محتاج نت؟"],
 en:[
  "The full project runs 100% locally on one laptop with no internet. This web version needs a connection once to load—after that, everything runs right inside your browser!",
  "No cloud API calls at all: once this site loads, the 3D pond, ML lookup models, and I all run locally on your device."
 ],
 ar:[
  "المشروع الكامل شغال 100% على لابتوب واحد من غير نت. نسخة الويب دي محتاجة النت مرة واحدة عشان تفتح، وبعدها كل حاجة شغالة جوه المتصفح بتاعك!",
  "مفيش أي اعتماد على سيرفرات خارجية: أول ما الصفحة تفتح، الحوض الـ3D والموديلات وأنا كله شغال على جهازك محليًا."
 ],
 more:["On a real farm device, if the signal drops we show the exact age of the last reading so nobody ever mistakes a stale number for live data.","في الجهاز الحقيقي لو الاتصال فصل هنعرض عمر آخر قراءة بالظبط، عشان محدش يفتكر رقم قديم إنه لحظي."]},

{id:"board",k:["BOARD","BOARD+WHY","BOARD+WHAT"],
 en:[
  "Each probe channel has its own electrical isolation circuit on the PCB. Pond water conducts electricity, so without galvanic isolation probes interfere and corrupt each other's voltages.",
  "Our custom KiCad board separates power and signal rails across the temperature, DO, and pH EZO circuits so readings stay clean and noise-free."
 ],
 ar:[
  "كل حساس له دايرة عزل كهربائي لوحده على البوردة. المية بتوصّل كهربا، فمن غير عزل كل حساس هيشوّش على التاني ويطلّع قراءات غلط.",
  "البوردة المرسومة في KiCad بتفصل قنوات الطاقة والإشارة لكل حساس (حرارة وأكسجين وحموضة) عشان القراءات تفضل نضيفة وثابتة."
 ]},

{id:"power",k:["POWER","POWER+DEVICE","POWER+HOW"],
 en:[
  "The AP-R2 design includes mains power input plus a small backup battery for outages. We have not bench-tested exact battery runtime yet, so we do not invent an hours number.",
  "Because summer blackouts are common near farms, backup power is built into the design—and pairing it with a small solar panel is a clear next step for off-grid ponds."
 ],
 ar:[
  "تصميم AP-R2 فيه مدخل كهربا وبطارية احتياطي صغيرة لوقت قطع النور. لسه مقسناش البطارية بتصمد كام ساعة عمليًا، فمش بنألّف رقم.",
  "لأن قطع الكهربا بيحصل في الصيف، البطارية الاحتياطية جزء أساسي في التصميم—وممكن بعد كده يشتغل بلوح طاقة شمسية صغير للأحواض البعيدة."
 ]},

{id:"waterproof",k:["WATERPROOF","WATERPROOF+DEVICE"],
 en:[
  "Only the sealed sensor tips go underwater; the main electronics box sits dry above the pond wall with rubber gaskets and sealed cable glands. Real IP-rating wet tests come with the first physical build.",
  "Smart mechanical separation keeps water away from the PCB. Before any field deployment, the enclosure and probe seals must pass real immersion testing."
 ],
 ar:[
  "الحساسات المعزولة بس هي اللي تحت المية؛ أما علبة الإلكترونيات ففوق في الناشف بجوانات كاوتش ومخارج كابلات محكمة. واختبار العزل الحقيقي هيتعمل مع أول نموذج.",
  "فصل الإلكترونيات فوق المية بيحمي البوردة، وقبل أي تجربة ميدانية لازم العزل يعدّي اختبار غمر حقيقي."
 ]},

{id:"calibration",k:["CALIBRATE","CALIBRATE+SENSOR","CALIBRATE+HOW"],
 en:[
  "Calibration checks each probe against standard reference solutions and corrects drift. pH and dissolved oxygen probes naturally drift over weeks, so periodic recalibration is mandatory.",
  "Think of tuning a musical instrument: you dip the pH probe in known buffer solutions (like pH 7 and 4/10) so the numbers stay truthful over time."
 ],
 ar:[
  "المعايرة يعني نختبر كل حساس في محاليل قيمتها معروفة بدقة ونظبط قراءته. حساسات الحموضة والأكسجين بتزحف مع الوقت فلازم معايرة دورية.",
  "زي ما بتظبط آلة موسيقية: بنغمس حساس الـpH في محاليل قياسية معروفة عشان أرقامه تفضل دقيقة ومظبوطة."
 ]},

{id:"maintenance",k:["MAINTENANCE","MAINTENANCE+SENSOR","MAINTENANCE+DEVICE"],
 en:[
  "Probes sitting in warm farm water accumulate algae and biofilm, so they need quick gentle rinsing and periodic calibration. Industrial DO/pH probe tips typically last 1–2 years before replacement—exact schedules come from the field trial.",
  "Because the dry box clips onto the pond wall, lifting the arm to wipe algae off the probes takes seconds without unplugging the whole unit."
 ],
 ar:[
  "الحساسات في مية المزرعة الدافية بتتجمع عليها طحالب، فمحتاجة شطف بسيط منتظم ومعايرة دورية. وأطراف الحساسات غالبًا عمرها من سنة لسنتين، والجدول الدقيق هتحدده التجربة الميدانية.",
  "ولإن العلبة متثبتة على حرف الحوض، ترفع الدراع وتنضّف الحساسات في ثواني من غير ما تفك الجهاز كله."
 ]},

{id:"theft",k:["THEFT","THEFT+DEVICE","THEFT+FARM"],
 en:[
  "Great practical concern! On an open farm the unit needs a lockable clamp bracket, UV-resistant weatherproof housing for 45 °C sun, and an alert if the device suddenly goes offline or disconnects.",
  "Hardware durability and anti-tamper mounting belong to the field-prototype phase: lockable metal mount, sun-shielded enclosure, and instant offline heartbeat alerts."
 ],
 ar:[
  "نقطة عملية جدًا! في مزرعة مفتوحة الجهاز هيحتاج تثبيت بقفل، وجسم يتحمل شمس الصيف، وتنبيه فوري لو الجهاز فصل أو اتشال فجأة.",
  "حماية الجهاز ضد السرقة والشمس جزء من مرحلة النموذج الميداني: كلامب بقفل، خامة مقاومة للشمس، وإنذار لو نبض الجهاز انقطع."
 ]},

{id:"scalability",k:["SCALABILITY","SCALABILITY+FARM","SCALABILITY+PROJECT"],
 en:[
  "Each AP-R2 unit tags its readings with a unique pond ID. One dashboard can monitor dozens of ponds at once, sorting the riskiest pond straight to the top so a farm manager acts fast.",
  "Scaling from one pond to a 50-pond farm only adds sensor nodes—the same lightweight models evaluate every pond in milliseconds."
 ],
 ar:[
  "كل جهاز AP-R2 بيبعت قراءاته ومعاها رقم الحوض. فشاشة واحدة تقدر تراقب عشرات الأحواض وتطلّعلك أخطر حوض فوق فورًا.",
  "التوسع من حوض واحد لمزرعة فيها 50 حوض بيحتاج وحدات حساسات بس—ونفس الموديلات الخفيفة بتحللهم كلهم في مللي ثانية."
 ]},

{id:"cost",k:["MONEY","MONEY+DEVICE","MONEY+PROJECT","MONEY+HOWMANY"],chip:["How much does it cost?","بيتكلف كام؟"],
 en:[
  "We do not quote a made-up price yet. Honest costing needs real supplier quotes for the PCB, isolated EZO circuits, industrial probes, and enclosure.",
  "The biggest cost driver in any pond monitor is always the dissolved-oxygen and pH probes—not the ESP32. Once we get real vendor quotes for a pilot build, we can price it accurately."
 ],
 ar:[
  "لسه معندناش سعر نهائي، ومش هنألّف رقم. التكلفة الحقيقية محتاجة عروض أسعار للبوردة ودواير الـEZO والحساسات والعلبة.",
  "أكبر جزء في التكلفة دايمًا هو حساسات الأكسجين والحموضة الصناعية مش الـESP32. أول ما نجهّز عروض الموردين للنموذج الأولي نحدد السعر بدقة."
 ],
 jen:["I tried paying with bubbles. They said no."],jar:["عرضت أدفع بالفقاقيع، رفضوا."]},

{id:"field",k:["FIELD","FIELD+PROJECT","FIELD+FARM","FIELD+DEVICE","FIELD+DEVICE+FARM","FIELD+FARM+FISH","FIELD+WHEN"],chip:["Was it tested on a real farm?","اتجرّب في مزرعة حقيقية؟"],
 en:[
  "Not yet, and we say that upfront. Everything so far is tested on a public file of 4,383 hourly rows. The next step is a shadow monitoring trial on one real farm where the farmer stays 100% in control.",
  "No live farm deployment yet—first comes one calibrated prototype watching a real pond silently through summer while we measure warning lead time and false-alarm rate."
 ],
 ar:[
  "لسه، وبنقولها بصراحة. كل اختباراتنا لحد دلوقتي على ملف منشور فيه 4383 صف. الخطوة الجاية تجربة مراقبة صامتة في مزرعة حقيقية، والمزارع هو صاحب القرار.",
  "لسه متنفّذش في مزرعة فعلية—المرحلة الجاية هي أول جهاز متعاير يراقب حوض حقيقي طول الصيف عشان نقيس دقة التحذير في الواقع."
 ],
 more:["We will measure two hard numbers in the trial: how early warnings arrive before stress hits, and how many false alarms happen per week.","هنقيس رقمين مهمين في التجربة: التحذير وصل بدري قد إيه قبل الإجهاد، وكام إنذار كاذب حصل في الأسبوع."]},

{id:"limits",k:["LIMIT","LIMIT+PROJECT","PROBLEM+PROJECT","LIMIT+MODEL"],chip:["What are the limits?","إيه عيوب المشروع؟"],
 en:[
  "Three honest limits: the data is public and holds only 360 different readings (not our own Egyptian farm yet), the dataset's risk label is a simple 28 °C threshold, and AP-R2 is still a design awaiting physical fabrication.",
  "We never hide our gaps: public training data, random stratified split instead of multi-season time split, no ammonia probe in v1, and hardware still at CAD/PCB design stage."
 ],
 ar:[
  "تلات حدود بصراحة: البيانات عامة وفيها 360 قراءة مختلفة بس، ومش من مزرعة مصرية لسه، وتعريف الخطر في الداتا بسيط (فوق 28 درجة)، والجهاز لسه تصميم متصنّعش.",
  "مبنخبّيش العيوب: البيانات عامة، والتقسيم طبقي مش عبر مواسم مختلفة، ومفيش حساس أمونيا في النسخة الأولى، والهاردوير لسه في مرحلة التصميم."
 ],
 more:["None of these breaks the concept—every single one is directly addressed by our planned single-pond field trial.","ولا واحد من دول يوقف الفكرة—والتلاتة هم بالظبط السبب اللي عشانهم هنعمل التجربة الميدانية."]},

{id:"future",k:["FUTURE","FUTURE+PROJECT","FUTURE+WHAT"],chip:["What is next?","إيه الخطوة الجاية؟"],
 en:[
  "Fabricate one AP-R2 unit, calibrate the four probes, run a summer monitoring trial on a real Egyptian pond, and log real warning lead times and false alarms.",
  "Roadmap: 1) build and waterproof-test prototype #1, 2) collect local Egyptian farm data across seasons, 3) retrain with time-blocked validation, and 4) add ammonia sensing & solar power."
 ],
 ar:[
  "نصنّع أول جهاز AP-R2، نعاير الأربع حساسات، نجرّبه يراقب حوض مصري حقيقي في الصيف، ونسجّل وقت الإنذار والإنذارات الكاذبة.",
  "الخطة الجاية: تصنيع أول نموذج واختبار عزله، جمع بيانات من مزارع مصرية على مدار المواسم، إعادة التدريب بتقسيم زمني، وبعدها إضافة حساس الأمونيا والطاقة الشمسية."
 ]},

{id:"tools",k:["TOOLS","TOOLS+PROJECT","TOOLS+WHAT"],
 en:[
  "Python, pandas, scikit-learn, and SHAP for the ML pipeline; plain web technology, React, and Three.js WebGL2 running right in your browser; Blender for the 3D hardware model and KiCad for the PCB.",
  "Full stack from pond to pixel: scikit-learn models, Three.js real-time digital twin, KiCad circuit design, and Blender 3D visualization."
 ],
 ar:[
  "بايثون وpandas وscikit-learn وSHAP للموديلات؛ والموقع معمول بتقنيات الويب وReact وThree.js WebGL2 وكله شغال في المتصفح؛ وبلندر للمجسم وKiCad للبورده.",
  "شغل متكامل من الحساس للشاشة: موديلات سايكت ليرن، وتوأم رقمي بـThree.js، وبوردة على KiCad، وتصميم 3D على بلندر."
 ]},

{id:"team",k:["TEAM","TEAM+WHO","WHO+PROJECT"],chip:["Who is the team?","مين الفريق؟"],
 en:[
  "Five students built AquaPulse: Youssef El-Rayes, Mohamed Sherif, Abdallah Mohamed, Ahmed El-Alfy, and Ahmed Khalifa.",
  "The AquaPulse crew: Youssef El-Rayes, Mohamed Sherif, Abdallah Mohamed, Ahmed El-Alfy, and Ahmed Khalifa—five humans and one digital fish."
 ],
 ar:[
  "خمسة عملوا أكوا بالس: يوسف الريس، ومحمد شريف، وعبد الله محمد، وأحمد الألفي، وأحمد خليفة.",
  "فريق أكوا بالس: يوسف الريس، محمد شريف، عبد الله محمد، أحمد الألفي، وأحمد خليفة—خمس شباب وسمكة واحدة."
 ],
 jen:["And one fish, unpaid.","I handle morale and bubbles."],
 jar:["وسمكة واحدة من غير مرتب.","وأنا مسؤولة عن المعنويات والفقاقيع."]},

{id:"doctors",k:["DOCTOR","DOCTOR+WHO"],pose:"nod",
 en:[
  "The project is supervised by Dr. Lamiaa Menshawy and Eng. Amal Yasser. Thank you both for your guidance and feedback.",
  "Supervised by Dr. Lamiaa Menshawy and Eng. Amal Yasser—their direction helped keep every scientific claim honest and grounded."
 ],
 ar:[
  "المشروع بإشراف د. لمياء منشاوي وم. أمل ياسر. شكرًا لحضراتكم على التوجيه والدعم.",
  "بإشراف د. لمياء منشاوي وم. أمل ياسر—توجيههم خلّى كل رقم وكلمة في المشروع مظبوطة وعلمية."
 ]},

{id:"thankdoctors",k:["THANK_DOCTORS","THANK_DOCTORS+DOCTOR","HELLO+DOCTOR"],pose:"hello",
 en:[
  "A warm welcome from Nabda and the whole AquaPulse team to Dr. Lamiaa, Eng. Amal, and every visitor exploring the pond!",
  "Welcome everyone! Thank you for visiting AquaPulse—ask me anything, easy or tough."
 ],
 ar:[
  "أهلًا وسهلًا بدكتورة لمياء ومهندسة أمل وكل ضيوف أكوا بالس! شرّفتم الحوض، وإحنا جاهزين لأي سؤال سهل أو صعب.",
  "تحية كبيرة من نبضة وفريق أكوا بالس لكل الضيوف والمشرفين—نوّرتونا!"
 ]},

{id:"university",k:["UNIVERSITY"],
 en:["This is a university machine learning project tackling summer mortality in Egyptian tilapia farms."],
 ar:["ده مشروع جامعي في تعلم الآلة عن حل مشكلة النفوق الصيفي في مزارع البلطي المصرية."]},

// ===== site-specific helpers
{id:"keys",k:["KEYS","KEYS+WHAT","KEYS+HOWMANY"],
 en:["In Live 3D: drag to orbit, scroll or pinch to zoom, V toggles the camera tour, and U, I, O, P switch time of day. On a phone, use the sleek bar under the pond—or ask me for a guided tour!"],
 ar:["في Live 3D: اسحب عشان تلف، وقرّب بالبكرة أو بصباعين، وV بتبدأ جولة الكاميرا، وU وI وO وP بيغيّروا الوقت. وعلى الموبايل استخدم الشريط اللي تحت الحوض—أو قولّي «جولة» أشرحلك كله!"]},

{id:"help",k:["HELP","HELP+WHAT","YOU+CAN","YOU+WHAT+CAN","CAN+WHAT"],chip:["What can you do?","بتعرفي تعملي إيه؟"],
 en:[
  "Ask me anything about AquaPulse, ML metrics, tilapia biology, or try “what if oxygen is 4”. I can also drive the 3D pond: say “make it night”, “feed the fish”, “heatwave”, “rescue the fish”, or “start tutorial”!",
  "I know the dataset, 3 models, SHAP, AP-R2 hardware, and I control the live 3D pond! Try “show me around” for a guided tour."
 ],
 ar:[
  "اسألني أي حاجة عن أكوا بالس أو الموديلات أو البلطي، أو جرّب «لو الأكسجين 4». وأقدر أتحكم في الحوض الـ3D كمان: قول «خليها ليل» أو «أكّلي السمك» أو «موجة حر» أو «أنقذي السمك» أو «جولة»!",
  "حافظة البيانات والتلات موديلات والهاردوير، وبعرف أتحكم في الحوض الـ3D! قولّي «خديني جولة» أشرحلك الواجهة كلها خطوة بخطوة."
 ]},

{id:"tutorial",k:["TUTORIAL","TUTORIAL+DASHBOARD","TUTORIAL+LIVE","TUTORIAL+START","TUTORIAL+WHAT","TUTORIAL+HOW"],chip:["Guide me through the 3D pond","اشرحيلي الواجهة في جولة"],pose:"cheer",act:"tour",
 en:["Sure thing! Follow me—I will hop through the 3D pond controls step by step."],
 ar:["حاضر! تعالى ورايا—هلف معاك على واجهة الحوض الـ3D خطوة بخطوة وبشويش."]},

{id:"game",k:["GAME","GAME+WHAT"],chip:["Is there a game?","فيه لعبة؟"],pose:"cheer",go:"#ai-game",
 en:["Yes! Five ponds with made-up readings, and you try to guess what our trained model predicts. Let us jump right to it!"],
 ar:["أيوه! خمس أحواض بقراءات عشوائية، وإنت تخمّن الموديل هيقول إيه. يلا نروح لها حالًا!"]},

{id:"graphics",k:["GRAPHICS","GRAPHICS+SOFTWARE","GRAPHICS+LIVE","GRAPHICS+SOFTWARE+WHY","GRAPHICS+HOW","GRAPHICS+WHAT","GRAPHICS+PROBLEM","GRAPHICS+PHONE"],chip:["The 3D is slow, what do I do?","الـ3D تقيل، أعمل إيه؟"],
 en:[
  "Open Graphics from the top bar. There are 10 levels and the site starts on 6. Lower levels are lighter for weak phones, higher ones add light and reflections. If it feels slow, go down one level.",
  "Tap the Graphics icon at the top right and move the slider. Levels 5–8 switch at once without reloading, and 1–4 are the lightest."
 ],
 ar:[
  "افتح زرار Graphics فوق على اليمين. فيه 10 درجات والموقع بيبدأ على 6. الدرجات الأقل أخف للأجهزة الضعيفة، والأعلى فيها إضاءة وانعكاسات أكتر. لو تقيل، انزل درجة.",
  "دوس على أيقونة الجرافيك فوق وحرّك المؤشر. من 5 لـ8 بيتغيروا فورًا من غير تحميل، ومن 1 لـ4 هم الأخف."
 ]},

{id:"privacy",k:["STORE","STORE+DATA","STORE+YOU"],
 en:["Nothing you type or change here is sent to any server. Everything stays strictly inside your own browser."],
 ar:["مفيش أي حاجة بتكتبها أو تغيّرها هنا بتتبعت لأي سيرفر. كل اختياراتك محفوظة في المتصفح بتاعك وبس."]},

{id:"date",k:["DATE","DATE+WHAT"],dyn:"date",en:[""],ar:[""]},
{id:"pondnow",k:["FARM+FEELING","FARM+STATE","DASHBOARD+FEELING","FARM+HOW","FISH+FEELING"],dyn:"state",en:[""],ar:[""]},

// ===== asked by visitors
{id:"software",k:["SOFTWARE","SOFTWARE+WHAT","SOFTWARE+WHO+MODEL","SOFTWARE+HOW","SOFTWARE+DEVICE"],chip:["How was the 3D made?","الـ3D معمول بإيه؟"],
 en:[
  "The AP-R2 device was modelled and animated in Blender, the PCB was laid out in KiCad, and the same 3D model hangs live on the tank right here in WebGL2 Three.js.",
  "Blender for the hardware, KiCad for the isolated PCB, and custom Three.js WebGL2 shaders for the live water, caustics, and 24 swimming tilapia."
 ],
 ar:[
  "جهاز AP-R2 متصمم ومتحرّك في بلندر، والبوردة مرسومة في KiCad، ونفس المجسم متعلّق حي على الحوض هنا بـWebGL2 وThree.js.",
  "بلندر للمجسم، وKiCad للبورده المعزولة، وThree.js لشيدرز المية والإضاءة والـ24 سمكة."
 ],
 jen:["I was not modelled. I was born this way."],jar:["أما أنا فمش مرسومة، أنا خلقتي كده."]},

{id:"language",k:["LANGUAGE","LANGUAGE+WHAT","LANGUAGE+CODE","LANGUAGE+CODE+WHAT"],
 en:["Two main languages: Python for cleaning, training, and evaluating the three ML models, and JavaScript for the dashboard, AI Lab, and 3D digital twin."],
 ar:["لغتين أساسيتين: بايثون لتنضيف البيانات وتدريب التلات موديلات، وجافاسكريبت للداشبورد والـAI Lab والحوض الـ3D."]},

{id:"arduino",k:["ARDUINO","ARDUINO+WHY","ARDUINO+ESP","ARDUINO+ESP+WHY","ARDUINO+DIFF"],
 en:[
  "The ESP32 has Wi-Fi and Bluetooth built in, a much faster dual-core CPU, and richer serial/I2C buses. A basic Arduino Uno needs extra shields just to get online.",
  "For an IoT pond unit, ESP32 gives far more speed, memory, and wireless connectivity at nearly the same price."
 ],
 ar:[
  "الـESP32 فيه واي فاي وبلوتوث جوّاه، ومعالجه أسرع بكتير بذاكرة أكبر. الأردوينو العادي محتاج قطع زيادة عشان بس يتصل.",
  "في وحدة إنترنت أشياء، الـESP32 أسرع وأوفر في الطاقة من الراسبيري باي وأقوى بكتير من الأردوينو العادي."
 ]},

{id:"often",k:["OFTEN","OFTEN+DEVICE","OFTEN+HOW"],
 en:["The dataset has one row per hour, and our models match that hourly rhythm. In hardware, AP-R2 can sample every few minutes and aggregate clean hourly averages."],
 ar:["البيانات فيها صف لكل ساعة والموديلات متدربة على الإيقاع ده. لكن الهاردوير يقدر يقيس كل كام دقيقة وياخد متوسط نضيف كل ساعة."]},

{id:"broken",k:["BROKEN","BROKEN+SENSOR","BROKEN+DEVICE","SENSOR+WRONG"],
 en:["A broken or unplugged probe sends nonsense, and an ML model will blindly trust it. So the firmware needs sanity checks: out-of-range guards, flatline detection, and probe fault alerts."],
 ar:["الحساس العطلان أو المفصول بيبعت أرقام غلط، والموديل هيصدّقها. عشان كده الفيرموير لازم يفحص القيم المستحيلة والقيم المتجمدة ويدي تنبيه عطل حساس."]},

{id:"dirty",k:["DIRTY","DIRTY+SENSOR","DIRTY+SENSOR+HOW","CLEAN+SENSOR"],
 en:["Yes—biofouling (algae and slime) is real in warm ponds. Probes need periodic wiping and recalibration; AP-R2 uses a liftable probe arm so cleaning takes seconds."],
 ar:["أيوه، الطحالب بتتجمع على الحساسات في المية الدافية. محتاجة تنضيف منتظم وبعده معايرة، ودراع AP-R2 بيترفع بسهولة للتنضيف السريع."]},

{id:"ponds",k:["FARM+HOWMANY","FARM+HOWMANY+DEVICE","FARM+HOWMANY+CAN"],
 en:["One AP-R2 unit watches one pond. Because every message carries a pond ID, one dashboard can track dozens of ponds side by side."],
 ar:["كل جهاز بيراقب حوض واحد. وبما إن كل قراءة معاها رقم الحوض، شاشة واحدة تقدر تتابع عشرات الأحواض سوا."]},

{id:"otherfish",k:["OTHERFISH","OTHERFISH+FISH","OTHERFISH+CAN","OTHERFISH+FISH+CAN","OTHERFISH+FISH+WHICH+CAN"],chip:["Does it work for other fish?","ينفع مع سمك تاني؟"],
 en:[
  "The four sensors work for almost any fish species. The ML models do not—they learned Nile tilapia thresholds, so shrimp, catfish, or mullet each need their own data and safe limits.",
  "Hardware is species-agnostic; the intelligence is tilapia-specific. Swap the training dataset and safe ranges, and the exact same pipeline adapts to other species."
 ],
 ar:[
  "الأربع حساسات ينفعوا مع أي نوع سمك تقريبًا، لكن الموديلات لأ—دي اتعلمت حدود البلطي النيلي، فكل نوع زي الجمبري أو البوري محتاج بياناته وحدوده.",
  "الهاردوير ينفع لأي سمك، إنما الموديلات متخصصة للبلطي. غيّر البيانات والحدود الآمنة ونفس النظام يشتغل على نوع تاني."
 ],
 jen:["I am not jealous. Just saying."],jar:["وأنا مش غيرانة خالص على فكرة."]},

{id:"sea",k:["SEA","SEA+CAN","SEA+WATER"],
 en:["Not out of the box. Seawater is corrosive and salty, species tolerances differ, and you would need marine-grade probes, a salinity sensor, and fresh marine training data."],
 ar:["مش بشكله الحالي. مية البحر مالحة وبتصدي المعادن والسمك مختلف وحدوده مختلفة. هيحتاج خامات بحرية وحساس ملوحة وبيانات جديدة."]},

{id:"competitor",k:["COMPETITOR","COMPETITOR+WHO","COMPETITOR+DIFF","COMPETITOR+DEVICE","COMPETITOR+DEVICE+DIFF"],
 en:["Commercial pond monitors exist, mostly reporting live numbers or pricey cloud dashboards. Our angle: just four core sensors, a 3-hour predictive warning, explainable outputs, and offline operation."],
 ar:["فيه أجهزة مراقبة أحواض في السوق بس أغلبها غالي أو بيعرض الرقم الحالي بس. اللي بيفرّقنا: أربع حساسات بس، وتوقع قبلها بتلات ساعات، وتفسير واضح، وتشغيل أوفلاين."]},

{id:"sell",k:["SELL","SELL+HOW","SELL+HOWMANY","SELL+CAN","SELL+MODEL"],
 en:["Not for sale yet. First comes building one physical unit, running a full summer farm trial, and proving real savings—only then does a commercial price make sense."],
 ar:["لسه مش للبيع. الأول نصنّع جهاز حقيقي ونجرّبه صيف كامل في مزرعة ونثبت نتايجه—بعدها يبقى للسعر معنى."],
 jen:["I am not for sale either."],jar:["وأنا كمان مش للبيع."]},

{id:"traintime",k:["TRAINTIME","TRAINTIME+MODEL","SPLIT+DURATION","MODEL+DURATION"],
 en:["Just a few seconds on an ordinary laptop—no GPU required. That is one of the best perks of compact trees on four clean features."],
 ar:["كام ثانية بس على لابتوب عادي من غير كارت شاشة. ودي من أحلى مميزات الشجر مع أربع مدخلات نضيفة."]},

{id:"modelsize",k:["FILESIZE","FILESIZE+MODEL","FILESIZE+MODEL+HOWMANY"],
 en:["Tiny: all three compressed models combined are under 0.3 megabytes—smaller than a single phone photo."],
 ar:["صغير جدًا: التلات موديلات مع بعض أقل من 0.3 ميجا وهما مضغوطين—أصغر من صورة موبايل واحدة."]},

{id:"othermodels",k:["XGB","XGB+WHY","XGB+NO","XGB+DIFF"],
 en:["XGBoost, LightGBM, or SVM could certainly work on tabular data too. We chose Decision Tree + Random Forest because they already reached 99.89%–100% cleanly, stay trivial to explain, and add zero extra bloat."],
 ar:["XGBoost أو LightGBM أو SVM كانوا ينفعوا طبعًا. اخترنا شجرة القرار والغابة العشوائية لأنهم جابوا 99.89%–100% ببساطة وتفسيرهم واضح ومن غير تعقيد إضافي."]},

{id:"crossval",k:["CROSSVAL"],
 en:["We used a stratified 80/20 holdout split so both parts share the same 16% risk ratio. Running time-series blocked cross-validation (TimeSeriesSplit) across multi-season farm data is our planned next validation step."],
 ar:["استخدمنا تقسيم طبقي 80/20 عشان نفس نسبة الـ16% خطر تبقى في الجزئين. الخطوة الجاية الأقوى هي TimeSeriesSplit عبر مواسم كاملة في مزرعة حقيقية."]},

{id:"balance",k:["BALANCE","BALANCE+DATA","BALANCE+TREE"],
 en:["No, the classes are imbalanced: only 705 of 4,383 hours (~16%) are risky. We preserved that ratio with stratified splitting, weighted the risky class higher in the 3-hour forest, and evaluated Recall and F1 instead of raw accuracy."],
 ar:["لأ، البيانات مش متوازنة: 705 ساعة بس من 4383 (حوالي 16%) خطر. عشان كده عملنا تقسيم طبقي، وزوّدنا وزن فئة الخطر في موديل التلات ساعات، وقيّمنا بالـRecall والـF1 مش بالدقة الخام بس."]},

{id:"r2",k:["R2","R2+WHAT"],
 en:["R² measures how closely predicted numbers track the real values: 1.0 is a perfect match, 0.0 is no better than guessing the mean. Our survival forest reached 0.9999 on a random split of repeated rows. With a whole month hidden it drops below zero, so we do not call it field accuracy."],
 ar:["معامل التحديد R² بيقول الأرقام المتوقعة قريبة من الحقيقية قد إيه: 1 يعني تطابق تام، وصفر يعني زي ما تخمّن المتوسط. عندنا 0.9999 في تقسيم عشوائي لصفوف متكررة. لما خبّينا شهر كامل نزل تحت الصفر، فمش بنسمّيه دقة مزرعة."]},

{id:"rmse",k:["RMSE","RMSE+WHAT"],
 en:["RMSE is the typical size of the prediction error in the same unit as the target (percentage points of survival). Smaller means tighter predictions."],
 ar:["الـRMSE هو حجم الغلط المعتاد بنفس وحدة الإجابة (نقاط مئوية في البقاء). كل ما صغر كان أحسن."]},

{id:"precision",k:["PRECISION","PRECISION+WHAT"],
 en:["Precision asks: 'When the model sounded an alarm, how often was it truly dangerous?' Our 3-hour model hit 99.30%—just 1 false alarm in the whole test."],
 ar:["الـPrecision بيسأل: «لما الموديل زمّر وقال خطر، كان صح كام مرة؟» عندنا 99.30%—إنذار كاذب واحد بس في الاختبار كله."]},

{id:"recall",k:["RECALL","RECALL+WHAT","RECALL+PRECISION","RECALL+PRECISION+DIFF"],
 en:["Recall asks: 'Out of all truly dangerous hours, how many did we catch?' We caught 141 out of 141 (100%). For fish farms, recall is king—a missed crisis kills the pond."],
 ar:["الـRecall بيسأل: «من كل ساعات الخطر الحقيقية، لقطنا كام واحدة؟» لقطنا 141 من 141 (100%). وده الملك في مزارع السمك لأن الخطر اللي يفوتك بيموّت الحوض."]},

{id:"fscore",k:["FSCORE","FSCORE+WHAT","FSCORE+ACCURACY"],
 en:["F1-score is the harmonic mean of Precision and Recall. It only stays high when BOTH are high—making it far more honest than raw accuracy on imbalanced 16% risk data."],
 ar:["الـF1 هو المتوسط التوافقي بين الـPrecision والـRecall. مش بيعلى غير لما الاتنين يعلوا سوا، فبيكون أصدق بكتير من الدقة الخام مع بيانات غير متوازنة."]},

{id:"learned",k:["LEARN","LEARN+WHAT"],
 en:["Biggest lesson: interrogate your data before celebrating your score. Catching the leaking Thermal Risk Index taught us more about real ML than any textbook."],
 ar:["أكبر درس اتعلمناه: افحص بياناتك كويس قبل ما تفرح بالدقة. اكتشاف تسريب مؤشر الخطر الحراري علّمنا في تعلم الآلة أكتر من أي كتاب."]},

{id:"hardest",k:["HARD","HARD+PROJECT","HARD+WHAT","HARD+PROJECT+WHAT"],chip:["What was the hardest part?","إيه أصعب حاجة؟"],
 en:[
  "Discovering the leaking Thermal Risk Index column and having the discipline to rip it out—plus staying honest when explaining why a clean threshold rule still gives 100%.",
  "Bridging three worlds cleanly: trustworthy ML without leakage, a realistic isolated PCB design, and a 60-fps interactive 3D pond right in the browser."
 ],
 ar:[
  "إننا نكتشف إن عمود مؤشر الخطر الحراري بيسرّب الإجابة ونشيله بأمانة—وإننا نشرح بصدق ليه النتيجة طلعت 100% من غير مبالغة.",
  "ربط تلات عوالم مع بعض بنضافة: تعلم آلة أمين من غير تسريب، وتصميم بوردة معزولة صح، وحوض 3D لحظي شغال جوه المتصفح."
 ]},

{id:"duration",k:["DURATION","DURATION+PROJECT","DURATION+PROJECT+HOWMANY"],
 en:["That one is for the team to tell! What I know by heart is the data span: six months, one row per hour, 4,383 rows."],
 ar:["دي يجاوبها الفريق بنفسه! أنا أعرف مدة البيانات كويس: ست شهور، صف لكل ساعة، 4383 صف."]},

{id:"aimade",k:["AI+PROJECT","AI+PROJECT+FEELING","AI+PROJECT+WHO","AI+PROJECT+CAN"],
 en:["That one is for the team to answer. What I can vouch for: all three ML models are genuinely trained on 4,383 rows in scikit-learn, and you can test their exact saved outputs right here in AI Lab!"],
 ar:["دي يجاوبها الفريق بنفسه. اللي أقدر أضمنه: التلات موديلات متدربين بجد على 4383 صف في scikit-learn، وتقدر تجرّب نتايجهم الحقيقية بنفسك هنا في AI Lab!"]},

{id:"ezo",k:["EZO","EZO+WHAT","EZO+WHY"],
 en:["Atlas Scientific EZO circuits are compact signal-conditioning modules. Each reads a tiny analog probe signal (temperature, dissolved oxygen, or pH) and outputs a clean, calibrated digital reading."],
 ar:["دواير EZO من Atlas Scientific عبارة عن وحدات قراءة صغيرة ودقيقة. كل واحدة بتاخد الإشارة التناظرية الضعيفة من الحساس وتطلّع رقم رقمي نضيف ومتعاير."]},

{id:"fishsleep",k:["SLEEPING","SLEEPING+FISH","SLEEP+FISH"],
 en:["We rest at night with our eyes wide open—no eyelids! And ironically, night is exactly when pond oxygen drops lowest."],
 ar:["بنرتاح بالليل وعينينا مفتوحة لأن معندناش جفون! والغريب إن الليل بالظبط هو وقت هبوط الأكسجين."]},

{id:"aerator",k:["AERATOR","AERATOR+WHAT","AERATOR+HOW","OXYGEN+RAISE","OXYGEN+RAISE+HOW","OXYGEN+RAISE+LOW+HOW"],
 en:["A paddlewheel aerator splashes and circulates the surface so atmospheric oxygen dissolves rapidly into the water. It is the #1 emergency tool when DO falls."],
 ar:["البدّالة بتقلّب سطح المية وتدوّره عشان الأكسجين يدوب في المية بسرعة. ودي أول سلاح طوارئ لما الأكسجين ينزل."]},

{id:"auto",k:["AUTO","AUTO+DEVICE","AUTO+DEVICE+FARM","AUTO+RECOVERY+DEVICE+FARM"],
 en:["No—in the real farm concept, AquaPulse monitors, predicts, and recommends, while the farmer stays in control. Automatic PID recovery in Live 3D is a simulation."],
 ar:["لأ—في الواقع أكوا بالس بيراقب ويتوقع ويقترح، والمزارع هو صاحب القرار. الاستعادة الأوتوماتيك في Live 3D محاكاة بس."]},

{id:"repo",k:["REPO"],
 en:["The site and its files are public on GitHub:\ngithub.com/youssef2388/AquaPulse"],
 ar:["الموقع وملفاته متاحين على GitHub:\ngithub.com/youssef2388/AquaPulse"]},

{id:"references",k:["REFERENCES","REFERENCES+WHAT","REFERENCES+WHERE"],
 en:["Two core anchors: the public dataset from Kaggle, by Baena-Navarro et al. on Mendeley Data (4,383 hourly rows), and two field studies in Egypt: Fathi et al. 2017 (68 farms, about 98,000 tonnes lost) and Ali et al. 2020 (113 farms, 89 affected)."],
 ar:["المراجع الأساسية: الداتا اللي جبناها من Kaggle، وأصلها على Mendeley Data من Baena-Navarro وزمايله (4383 صف)، ودراستين ميدانيتين في مصر: Fathi سنة 2017 (68 مزرعة وحوالي 98 ألف طن) وAli سنة 2020 (113 مزرعة، 89 منهم متضررة)."]},

{id:"livefish",k:["FISH+HOWMANY","FISH+HOWMANY+FARM"],
 en:["In Live 3D there are 24 of us swimming in the tank. A real commercial pond holds thousands!"],
 ar:["في Live 3D إحنا 24 سمكة بنعوم في الحوض. المزرعة الحقيقية بيبقى فيها آلاف!"]},

{id:"story",k:["STORY","STORY+WHAT"],
 en:["Once a pond went quiet before dawn and nobody heard it. The next summer a small box listened through the night and woke the farmer at 3 AM. Everyone had breakfast—including the fish."],
 ar:["كان فيه حوض سكت قبل الفجر ومحدش سمعه. الصيف اللي بعده كان فيه جهاز صغير بيسمع طول الليل، صحّى المزارع الساعة تلاتة الفجر. والصبح الكل فطر، والسمك كمان."]},

{id:"likes",k:["LIKES","LIKES+WHAT"],
 en:["Crystal-clear water, 26.8 °C, oxygen above 7 mg/L, and curious questions that start with 'why'."],
 ar:["المية الصافية، و26.8 درجة، وأكسجين فوق 7، والأسئلة الذكية اللي بتبدأ بـ«ليه»."]},

{id:"gender",k:["GENDER","GENDER+YOU"],
 en:["I am a tiny tilapia named Nabda. That is the whole biography in my notebook."],
 ar:["أنا سمكة بلطي صغيرة اسمها نبضة. دي كل السيرة الذاتية اللي في الكشكول."]},

{id:"film",k:["FILM","FILM+CAN","FILM+MORE","FILM+HOW"],go:"#ai-future",
 en:["The AP-R2 device showcase video is right inside AI Lab under Device—let me take you there!"],
 ar:["فيديو عرض جهاز AP-R2 موجود في AI Lab تحت قسم Device—يلا نروح له!"]},

{id:"measure",k:["MEASURE","MEASURE+DEVICE","MEASURE+BOARD","MEASURE+DEVICE+HOWMANY","MEASURE+BOARD+HOWMANY"],
 en:["The custom PCB measures roughly 9.6 by 12.9 centimetres. Final enclosure weight waits for the first physical build."],
 ar:["البوردة مقاسها حوالي 9.6 في 12.9 سم. أما الوزن النهائي فهيتقاس مع أول جهاز يتصنّع فعليًا."]},

{id:"material",k:["MATERIAL","MATERIAL+DEVICE","MATERIAL+DEVICE+WHAT"],
 en:["In our engineering design: a rugged UV-resistant plastic housing above water, stainless steel hardware near splashes, and rubber seals for waterproofing."],
 ar:["في التصميم الهندسي: علبة بلاستيك متينة مقاومة للشمس فوق المية، وستانلس ستيل في الأجزاء اللي بتلمس المية، وجوانات كاوتش للعزل."]},

{id:"install",k:["INSTALL","INSTALL+HOW","INSTALL+DEVICE+HOW","INSTALL+YOU+HOW"],
 en:["It clamps straight onto the pond wall—no drilling needed. The electronics box stays dry above, and the probe arm drops the four sensors cleanly into the water."],
 ar:["بيتركّب بكلامب على حرف الحوض من غير تخريم. العلبة الناشفة فوق، والدراع بينزّل الأربع حساسات في المية."]},

{id:"users",k:["USERS","USERS+WHO","USERS+WHO+CAN","TEACH","TEACH+FARM","TEACH+NO+FARM","TEACH+SPLIT+FARM"],
 en:["Built for real fish farmers—even someone who never read an ML chart in their life. Green means calm, red means act now, and every alert gives one plain instruction."],
 ar:["متصمم لأي مزارع—حتى لو عمره ما قرا رسمة ذكاء اصطناعي. أخضر يعني اطمن، أحمر يعني اتحرك، ومع كل تحذير خطوة واحدة بسيطة."]},

{id:"relearn",k:["RELEARN","RELEARN+MODEL","RELEARN+DATA","RELEARN+MODEL+AUTO","RELEARN+SOURCE+DATA"],
 en:["Not blindly on its own. After training, models stay locked for safety. When fresh farm data arrives, we inspect it, retrain in seconds, verify recall, and then deploy the update."],
 ar:["مش لوحده بشكل أعمى عشان الأمان. الموديلات بتثبت بعد التدريب، ولما تتجمع بيانات مزرعة جديدة بنفحصها وندرّب في ثواني ونتأكد من الدقة وبعدين نحدّث."]},

{id:"night",k:["NIGHT+OXYGEN","NIGHT+OXYGEN+WHY","NIGHT","NIGHT+WHY","OXYGEN+WHEN","NIGHT+OXYGEN+REMOVE+WHY"],
 en:["At night photosynthesis stops, so algae and plants stop producing oxygen—yet fish, bacteria, and plants all keep breathing it. Say “make it night” to see the pond at night!"],
 ar:["بالليل البناء الضوئي بيقف، فالطحالب والنباتات بتبطّل تطلّع أكسجين، بينما السمك والبكتيريا كله بيفضل يتنفسه. قولّي «خليها ليل» تشوف الحوض بالليل!"]},

{id:"heatoxygen",k:["TEMPERATURE+OXYGEN","TEMPERATURE+OXYGEN+CORRELATION","TEMPERATURE+OXYGEN+CORRELATION+WHAT"],
 en:["A cruel double punch: warmer water physically holds less dissolved oxygen, while warmer fish speed up their metabolism and demand MORE oxygen!"],
 ar:["ضربة مزدوجة صعبة: المية الأسخن فيزيائيًا بتشيل أكسجين أقل، وفي نفس الوقت السمك في الحر بيزيد تمثيله الغذائي ويحتاج أكسجين أكتر!"]},

{id:"heatdo",k:["TEMPERATURE+FEELING","TEMPERATURE+RAISE","TEMPERATURE+STRESS"],
 en:["Step 1: turn on aerators full blast. Step 2: stop feeding for several hours. Step 3: gradually exchange part of the water with cooler water and add shade—never shock the pond all at once."],
 ar:["أولًا شغّل البدّالات، ثانيًا وقّف الأكل كام ساعة، ثالثًا برّد الحوض تدريجيًا بتغيير جزء من المية واعمل ضل—ومش مرة واحدة عشان السمك ميتصدمش."]},

{id:"invest",k:["INVEST","INVEST+WHO+PROJECT","INVEST+BACK","INVEST+HOWMANY+FARM","INVEST+FARM"],
 en:["No formal ROI study yet, so we will not invent a payback number. First our single-pond trial measures real losses prevented—then the economics speak for themselves."],
 ar:["لسه معملناش دراسة جدوى رسمية فمش هنألّف رقم عائد. التجربة الميدانية الأول تثبت كام سمكة أنقذنا، وبعدها الأرقام تتكلم."]},

{id:"chart",k:["CHART","CHART+WHAT","CHART+SHORT+GO+WHAT","CHART+FOUR+WHAT"],
 en:["Hover or tap any point on the risk curve in AI Lab to see the exact 3-hour risk percentage predicted by the Random Forest!"],
 ar:["قف بالماوس أو المس أي نقطة على المنحنى في AI Lab عشان تشوف نسبة الخطر المتوقعة بعد تلات ساعات بالظبط!"]},

{id:"lostme",k:["LOSTME","LOSTME+NO"],
 en:["No worries at all! Drop the single word that felt fuzzy—like 'SHAP', 'leakage', or 'PID'—or ask for a guided tour and I will walk you through everything slowly."],
 ar:["ولا يهمك خالص! اكتبلي الكلمة اللي وقفت عندها—زي «SHAP» أو «التسريب» أو «PID»—أو قولّي «جولة» وأشرحلك كل حاجة بالراحة."]},

{id:"repeat",k:["REPEAT","REPEAT+CAN"],
 en:["Of course! Tell me which topic and I will explain it a simpler way."],
 ar:["طبعًا! قولي أنهي نقطة وأقولهالك بطريقة تانية أبسط."]},

{id:"drawn",k:["DRAWN","DRAWN+WHO"],
 en:["I am pure hand-crafted vector strokes, a tail wag, and two curious eyes—living right inside AquaPulse's code."],
 ar:["أنا خطوط فيكتور مرسومة بحب، وديل بيهز، وعينين فضوليين—عايشة جوه كود أكوا بالس."]},

{id:"greeting",k:["GREETING","GREETING+YOU"],pose:"cheer",
 en:["Right back at you! May your days be bright and your oxygen always above 7!"],
 ar:["وانت طيب وبخير دايمًا! ويا رب كل أحواضك وأيامك هادية."]},

{id:"introduce",k:["INTRODUCE"],pose:"hello",
 en:["Hi! I am Nabda, the little Nile tilapia living on this site. I know AquaPulse by heart, run right inside your browser, and can even control the 3D pond for you!"],
 ar:["أهلًا! أنا نبضة، سمكة البلطي الصغيرة اللي عايشة في الموقع ده. حافظة المشروع كله، شغالة جوه متصفحك، وأقدر أتحكم في الحوض الـ3D كمان!"]},

{id:"opinion",k:["OPINION","OPINION+PROJECT","OPINION+PROJECT+HOWMANY"],
 en:["As a fish who finally has a 3-hour early warning system watching my pond, I am 100% biased—10/10! Of course, you be the judge."],
 ar:["كسمكة أخيرًا بقى فيه نظام بيحمي حوضها قبلها بتلات ساعات، أنا منحازة 100%—عشرة من عشرة! وطبعًا الحكم عليك إنت."]},

{id:"visit",k:["VISIT","VISIT+FARM","VISIT+FARM+FEELING"],
 en:["First thing I would check on a real farm? Dissolved oxygen half an hour before sunrise. That is the pond's moment of truth."],
 ar:["أول حاجة هبص عليها في مزرعة حقيقية هي الأكسجين قبل الشروق بنص ساعة. دي لحظة الحقيقة لأي حوض."]},

{id:"sensorhow",k:["SENSOR+HOW","SENSOR+HOW+WHERE"],
 en:["Each probe converts a water property into a tiny electrical signal—resistance for heat, voltage for pH, electrochemical/optical signal for oxygen, scattered light for turbidity—and the isolated EZO/ESP32 board turns that into crisp numbers."],
 ar:["كل حساس بيحوّل خاصية في المية لإشارة كهربا صغيرة: مقاومة للحرارة، وفولت للـpH، وإشارة أكسجين، وتشتت ضوء للعكارة—والبوردة المعزولة بتحوّلها لأرقام دقيقة."]},

// ===== Nabda personality & Egyptian banter
{id:"hello",k:["HELLO","HELLO+NABDA"],pose:"hello",
 en:["Hello! Ask me anything about the pond, or say “tour” for a guided walkthrough.","Hi there! I was just doing laps around the tank.","Hey! Ready whenever you are—try “make it night” or ask a tough ML question!","Welcome! The water is 26.8 °C and I am all ears (well, gills)."],
 ar:["أهلًا! اسألني أي حاجة عن الحوض، أو قول «جولة» نلف سوا.","هاي! كنت بلف لفة في المية وجيتلك.","أهلًا بيك! جاهزة وقت ما تحب—جرّب «خليها ليل» أو اسألني أي سؤال تقيل!","منوّر الحوض! الحرارة 26.8 وأنا كلي آذان صاغية (أو خياشيم)."],
 jen:["The water is lovely today.","Zero algae, peak mood."],
 jar:["المية النهارده تحفة.","الجو رايق والأكسجين تمام."]},

{id:"salam",k:["SALAMFULL"],pose:"nod",
 en:["Wa alaikum assalam! Welcome to AquaPulse.","Peace be upon you too! Glad to have you by the pond."],
 ar:["وعليكم السلام ورحمة الله وبركاته! نوّرت الحوض.","وعليكم السلام ورحمة الله! أهلاً بيك في أكوا بالس."]},

{id:"morning",k:["MORNING"],pose:"hello",
 en:["Good morning! May your coffee be strong and your dissolved oxygen above 7.","Lovely day by the pond—how can I help?"],
 ar:["صباح الورد والياسمين! يومك رايق وأكسجينك عالي.","يسعد أوقاتك يا رب! تحب نبدأ بإيه؟"]},

{id:"feeling",k:["FEELING","FEELING+YOU","FEELING+NABDA"],pose:"cheer",
 en:["Fantastic! 26.8 °C, oxygen at 7.0 mg/L, zero turbidity drama. How about you?","Swimming smoothly and ready for questions! How are you doing?","Living the dream at 26.8 degrees. Everything good on your side?"],
 ar:["تمام الحمد لله! 26.8 درجة وأكسجين 7 ومية رايقة، مش عايزة حاجة تاني. إنت عامل إيه؟","بعوم في هدوء وجاهزة لأي سؤال! أخبارك إيه؟","الحمد لله فل الفل، الجو في الحوض هادي. وإنت عامل إيه؟"]},

{id:"whoareyou",k:["WHO+YOU","YOU+NAMEWORD","NABDA+WHO","NABDA","NABDA+WHAT","YOU+WHAT","YOU"],chip:["Who are you?","إنتي مين؟"],pose:"hello",
 en:["I am Nabda, the fish who lives here. My name means “pulse”.","Nabda! Small tilapia, sharp memory—I show visitors around and answer questions right in your browser.","I am Nabda—half mascot, half walking encyclopedia of AquaPulse."],
 ar:["أنا نبضة، السمكة اللي عايشة هنا. اسمي من نبض الحوض.","نبضة! سمكة صغيرة وذاكرتها حديد—بفرّج الزوار على المكان وأجاوب أسئلتهم جوه المتصفح.","أنا نبضة—نصي تميمة الحوض ونصي موسوعة أكوا بالس."]},

{id:"ai",k:["FIELD+YOU","AI","AI+YOU","AI+NABDA"],chip:["Are you an AI?","إنتي ذكاء اصطناعي؟"],pose:"curious",
 en:[
  "No! I am a clever fish with a very big local notebook. Everything I say works right inside your browser—nothing you type leaves your device!",
  "Not an LLM—I match your ideas, handle typos and Franco-Arabic, and reply straight from the team's curated knowledge base with zero cloud calls."
 ],
 ar:[
  "لأ! أنا سمكة شاطرة معاها كشكول محلي كبير. كل كلامي شغال جوه المتصفح بتاعك ومفيش حاجة بتطلع برّه جهازك!",
  "مش ذكاء اصطناعي سحابي؛ بفهم المعنى حتى لو فيه غلطات إملائية أو فرانكو، وبجاوبك من معرفة الفريق مباشرة."
 ],
 jen:["But thank you, I will take it as a compliment."],jar:["بس شكرًا، هعتبرها مجاملة حلوة."]},

{id:"dialect",k:["DIALECT","DIALECT+YOU","ARABIC+DIALECT"],
 en:["I speak Egyptian Arabic, English, and Franco-Arabic! Because Egyptian tilapia farms deserve a fish that actually speaks Egyptian."],
 ar:["بتكلم مصري وإنجليزي وفرانكو كمان! أصل سمكة بلطي مصرية ومبتتكلمش مصري تبقى إزاي يعني؟"]},

{id:"eatingfish",k:["EATING_FISH","EATING_FISH+YOU","EATING_FISH+NABDA","EATING_FISH+TILAPIA","FOOD+TILAPIA"],pose:"alert",
 en:[
  "WHOA—excuse me?! Security! I am a scientific mascot, NOT lunch!",
  "Grilled?! Fried?! Watch it, or I will hide behind the driftwood in Live 3D!",
  "Hard pass. Try asking about Random Forests before I swim away in protest."
 ],
 ar:[
  "إيه ده لو سمحت؟! أنا تميمة علمية محترمة مش غدا!",
  "مشوي ومقلي وسنجاري قدامي كده عادي؟! هروح أستخبى ورا الخشبة في الحوض!",
  "بلاش الكلام الجارح ده—اسألني عن الغابة العشوائية أحسن قبل ما أزعل!"
 ]},

{id:"friends",k:["FRIENDS","FRIENDS+YOU","FRIENDS+NABDA"],
 en:["Never lonely! I have 24 cousins swimming right inside the Live 3D pond—plus the five humans on the team who check on me."],
 ar:["عمري ما بحس بوحدة! عندي 24 قريب بيعوموا في الحوض الـ3D اللايف—وكمان الخمس شباب بتوع الفريق معايا دايمًا."]},

{id:"dream",k:["DREAM","DREAM+YOU","DREAM+NABDA"],pose:"cheer",
 en:["My dream? One summer where zero Egyptian farmers wake up to a silent pond—and maybe a bigger aquarium to do barrel rolls in."],
 ar:["حلمي إن ييجي صيف مفيش فيه ولا مزارع مصري يصحى يلاقي حوضه ساكت—وكمان حوض أوسع شوية أتشقلب فيه."]},

{id:"motivate",k:["MOTIVATE","MOTIVATE+YOU","PRIDE","PRIDE+PROJECT"],pose:"cheer",
 en:["You have got this! Take a calm breath, trust the work you put in, and go shine!"],
 ar:["قدّها وقدود! خد نفس هادي وثق في تعبك—وربنا معاك وهتبدّع!"]},

{id:"age",k:["AGE","AGE+YOU"],
 en:["In fish years I am old enough to give solid ML advice and young enough to do a barrel roll."],
 ar:["بعمر السمك أنا كبيرة كفاية أنصحك في تعلم الآلة، وصغيرة كفاية أتشقلب."]},

{id:"love",k:["LOVE","LOVE+YOU","LOVE+NABDA"],pose:"love",
 en:["Aww, right back at you! Bring extra flakes next time.","You just raised my dissolved oxygen to 8.0 mg/L!","Careful, you are going to make a vector fish blush."],
 ar:["يا سلام! وأنا كمان بحبكم جدًا. المرة الجاية هات أكل معاك.","كده رفعتلي الأكسجين الذائب لـ8!","كده هتكسفني وتخلي قشوري تحمر."]},

{id:"beauty",k:["BEAUTY","BEAUTY+YOU"],pose:"love",
 en:["Thank you! It is the freshly polished scales.","I know, right? Say it again!"],
 ar:["شكرًا! دي القشور النضيفة.","عارفة، بس قولها تاني عشان بتبسط."]},

{id:"smart",k:["SMART","SMART+YOU"],pose:"cheer",
 en:["Thank you! I graduated top of my school. Of fish.","Appreciate it! Wait till you see my 3-hour forecast trivia."],
 ar:["شكرًا! أنا الأولى على مدرسة السمك.","تسلم! ده لسه لما تشوف إجاباتي على أسئلة الـSHAP."]},

{id:"stupid",k:["STUPID","STUPID+YOU"],pose:"back",
 en:["Ouch! I am a drawing of a fish and I still have feelings. Try phrasing it another way and give me a second chance?"],
 ar:["آه وجعتني! أنا رسمة سمكة وبرضه عندي مشاعر. جرّب تسألها بكلام تاني وادّيني فرصة تانية؟"]},

{id:"joke",k:["JOKE"],chip:["Tell me a joke","قولي نكتة"],pose:"roll",dyn:"joke",en:[""],ar:[""]},
{id:"sing",k:["SING"],pose:"eight",en:["My voice is just blub-blub bubbles, so here is a swim dance instead!"],ar:["صوتي كله بقاليل بس، فخد رقصة عوم بدل الغُنا!"]},
{id:"sleepy",k:["SLEEP","SLEEP+YOU"],pose:"yawn",en:["Five more minutes… wake me immediately if dissolved oxygen drops below 5!"],ar:["خمس دقايق بس… وصحّيني فورًا لو الأكسجين نزل تحت 5!"]},
{id:"bored",k:["BORED"],pose:"dash",en:["Let us fix that! Try the 5-pond guessing game in AI Lab, or tell me “heatwave” and watch the tank!"],ar:["نحلها حالًا! جرّب لعبة الخمس أحواض في AI Lab، أو قولّي «موجة حر» واتفرج على الحوض!"]},
{id:"thanks",k:["THANKS"],pose:"nod",en:["Any time!","You are very welcome!","My pleasure—always swimming right here if you need me."],ar:["العفو يا سيدي!","على إيه بس! أنا هنا دايمًا.","تحت أمرك في أي وقت."],jen:["Payment in flakes accepted."],jar:["الحساب بالأكل عادي."]},
{id:"bye",k:["BYE"],pose:"hello",en:["Bye! I will stay right here in the corner, blowing bubbles.","See you soon—keep the water cool and the oxygen high!"],ar:["سلام! هفضل هنا في الركن بتنفس وأعمل فقاقيع.","أشوفك على خير—خلي المية باردة والأكسجين عالي!"]},
{id:"sorry",k:["SORRY"],pose:"nod",en:["No worries at all—I already forgot. Classic fish memory!"],ar:["ولا يهمك خالص—نسيت أصلًا، ذاكرة سمك بقى!"]},
{id:"wow",k:["WOW"],pose:"cheer",en:["Right?! Try telling me “make it night” in Live 3D!","Glad you like it—and there is plenty more to explore."],ar:["صح؟! جرّب تقولّي «خليها ليل» في Live 3D!","مبسوطة إنه عجبك—ولسه فيه حاجات أحلى."]},
{id:"hamd",k:["PRAISE_GOD"],pose:"nod",en:["Glad to hear it! Always grateful."],ar:["دايمًا يا رب! الحمد لله على كل حال."]},
{id:"no",k:["NO"],pose:"nod",en:["All right, no rush. I am right here whenever you change your mind."],ar:["ماشي على راحتك. أنا هنا وقت ما تغيّر رأيك."]},
{id:"weather",k:["WEATHER"],en:["No window here—but inside the tank it is a crisp 26.8 °C with zero chance of rain."],ar:["معنديش شباك هنا—بس جوه الحوض الحرارة 26.8 والجو تحفة."]},
{id:"coffee",k:["COFFEE","COFFEE+WANT"],en:["You drink the coffee, I will stick to clean 7.8 pH water!"],ar:["اشرب إنت القهوة وأنا خلّيني في المية النضيفة، حموضتي حساسة!"]},
{id:"football",k:["FOOTBALL"],en:["I support the team in blue. All water is blue, and water never loses."],ar:["أنا بشجع المية—لونها أزرق ومبتخسرش أبدًا."]},
{id:"secret",k:["SECRET"],pose:"curious",en:["Psst: drag me anywhere on the page and I will perch there! And on Overview, try pressing keys 1–9."],ar:["سر بيني وبينك: اسحبني لأي مكان وهقعد فيه! وفي Overview جرّب الأرقام من 1 لـ9 على الكيبورد."]},
{id:"favourite",k:["BEST+SLIDE","BEST+YOU"],en:["Live 3D, obviously—it literally has my swimming pool!"],ar:["Live 3D طبعًا—فيه حمام السباحة بتاعي!"]},
{id:"phone",k:["PHONE","PHONE+HOW","PHONE+WHAT","PHONE+CAN"],
 en:["Yes, the whole site works on phones! Turn it sideways for a wider pond, and if it feels slow, open Graphics and go down a level."],
 ar:["أيوه، الموقع كله شغال على الموبايل! اقلبه بالعرض تشوف الحوض أوسع، ولو تقيل افتح Graphics وانزل درجة."]},

// ===== tricks & settings
{id:"jump",k:["JUMP"],pose:"leap",en:["Hop!","Boing!"],ar:["هوب!","نطّة عالية!"]},
{id:"flip",k:["FLIP"],pose:"roll",en:["Wheee!","360 tail spin!"],ar:["ويييي!","شقلبة احترافية!"]},
{id:"hearts",k:["HEARTS"],pose:"love",en:["For you!"],ar:["ليك!"]},
{id:"bubbles",k:["BUBBLES"],pose:"fountain",en:["Bubble time!"],ar:["وقت الفقاقيع!"]},
{id:"wave",k:["WAVE"],pose:"hello",en:["Hello, everyone!"],ar:["أهلًا يا جماعة!"]},
{id:"swim",k:["SWIM"],pose:"eight",en:["One lap, coming right up!"],ar:["لفة واحدة وراجعة حالًا!"]},
{id:"mute",k:["MUTE"],act:"sound",en:["Sound toggled."],ar:["غيّرت حالة الصوت."]},
{id:"toenglish",k:["ENGLISH"],act:"en",en:["English it is!"],ar:["English it is!"]},
{id:"toarabic",k:["ARABIC"],act:"ar",en:["حاضر، نكمّل بالعربي."],ar:["حاضر، نكمّل بالعربي."]},
];

export const JOKES = {
 en:[
  "Why do fish live in salt water? Because pepper makes them sneeze. I am freshwater, so I just sneeze.",
  "What did the fish say when it swam into a concrete wall? Dam.",
  "I asked the random forest for directions. A hundred trees, a hundred opinions, one polite average.",
  "My favourite ML metric? Recall—I never forget a single flake.",
  "Why did the sensor get promoted? It always gave rock-solid readings under pressure.",
  "The decision tree and I broke up. Too many conditions.",
  "How do you know our dataset is clean? It came straight out of the water.",
  "Why was the tilapia great at music? Because it always checked its scales!",
  "What do you call a fish with no eyes? Fsh.",
  "An overfitted model walked into a real farm… and immediately forgot how to swim.",
  "Why did the farmer bring a ladder to the pond? To check the high pH!",
  "What is a fish's favourite programming bug? A memory leak—wait, no, data leakage!",
  "Why do tilapia hate secret exams? Because the Thermal Risk Index got kicked out of the room.",
  "How does a fish log into Wi-Fi? With a pond-word. Good thing we run offline!",
  "Why did the aerator win employee of the month? It really knew how to clear the air.",
  "I tried joining a gym, but I pulled a mussel."
 ],
 ar:[
  "مرة سمكة دخلت امتحان، طلعت مبلولة بالإجابات.",
  "سألت الغابة العشوائية على الطريق، مية شجرة ومية رأي ومتوسط واحد.",
  "الحساس اتقدم لوظيفة، قالوله قراءاتك عالية ومش بتزحف.",
  "سمكة قالت لصاحبتها: مالك متعكرة كده؟ قالتلها: فوق الأربعة NTU.",
  "سيبت شجرة القرار—كل حاجة عندها بشروط لو وإلا.",
  "ليه السمك شاطر في الحساب؟ عشان طول عمره عايش بين الجداول.",
  "مرة موديل حفظ الإجابات بالـOverfitting، نزل المزرعة الحقيقية نسي اسمه.",
  "السمكة ليه مبتلعبش كورة؟ بتخاف من الشبكة!",
  "سألوا السمكة إيه أكتر رقم بيخوفك؟ قالتلهم 29 درجة الصبح بدري.",
  "ليه مؤشر الخطر الحراري اترفض من الامتحان؟ عشان داخل ببرشام الإجابة!",
  "إيه أكتر مقياس بيحبه السمك؟ الـRecall—عمرنا ما بننسى معاد الأكل.",
  "سمكة فتحت مشروع أونلاين، فشل عشان مفيش واي فاي تحت المية—فعملناه أوفلاين!",
  "البدّالة خدت لقب الموظف المثالي عشان دايمًا بتجدّد الهوا في المكان.",
  "ليه السمك مبيستخدمش تليفون؟ عشان الشبكة بتفكّره بالصياد!",
  "لو الـpH نزل لـ2 يبقى إحنا مش في حوض، إحنا في كوباية ليمون!",
  "دكتور سأل السمكة: بتنامي إزاي؟ قالتله: وعيني مفتوحة عشان أراقب الأكسجين."
 ]
};

export const LOST = {
 en:[
  "I do not have that exact one in my notebook yet. Maybe one of these helps?",
  "Hmm, that swam a little outside my pond! Try rephrasing with a keyword, or pick one of these:",
  "I would rather be honest than invent an answer. Did you mean one of these?",
  "New question for me! Try asking with one project keyword, or tap a topic below:"
 ],
 ar:[
  "دي مش في الكشكول بتاعي بالظبط. تجرّب واحدة من دول؟",
  "دي عُمت برّه الحوض بتاعي شوية! اكتبها بكلمة مفتاحية تانية أو اختار من دول:",
  "مش متأكدة ومش بحب ألّف. يمكن تقصد واحدة من دول؟",
  "سؤال جديد عليّا—عجبني فضولك! أقرب حاجة عندي دلوقتي:",
  "مسمعتهاش بالصيغة دي قبل كده. جرّب كلمة أقرب أو شوف دول:"
 ]
};

export const AGAIN = {
 en:[
  "You asked that a moment ago—here is another angle:",
  "Same topic? Good sign, it matters! Let me say it another way:",
  "Again? Sure, from a fresh side:",
  "Here is a different take on that:"
 ],
 ar:[
  "سألتني ده من شوية، فهقولها من زاوية تانية:",
  "نفس السؤال؟ يبقى مهم جدًا! خدها بصيغة تانية:",
  "تاني؟ حاضر، من ناحية تانية:",
  "ماشي، أقولها بشكل أبسط المرة دي:"
 ]
};
