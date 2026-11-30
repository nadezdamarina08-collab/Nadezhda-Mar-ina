(() => {
  'use strict';
  const defs={
    9:{title:'Lumi’s Family Album',description:'Meet Lumi’s family. Listen and find her family.',award:'family-brother'},
    10:{title:'Funny Snow Monsters',description:'Listen, draw or build a friendly little monster.',award:'monster'},
    11:{title:'Who Is Behind the Door?',description:'Three clues. One secret animal. Can you guess?',award:'penguin'},
    12:{title:'Lumi’s Winter Games',description:'Can you skate? Can you ski? Show what you can do!',award:'ski'},
    13:{title:'How Do You Feel, Lumi?',description:'A little comic, a feelings mirror and a helping hand.',award:'face'},
    14:{title:'A Lunchbox for a Friend',description:'Ask your friend. Choose three things they like.',award:'sandwich'},
    15:{title:'Who Is Ready for the Ice?',description:'Listen to the clothes. Find or dress a winter friend.',award:'hat'},
    16:{title:'Lumi’s Weather Map',description:'Make a forecast for three little winter towns.',award:'snowy'},
    17:{title:'Lumi’s Mixed-up Day',description:'Put the pictures in order. Listen to the clocks.',award:'clock'}
  };
  const family=[{key:'mum',name:'Mum'},{key:'dad',name:'Dad'},{key:'brother',name:'Max'},{key:'sister',name:'Lily'},{key:'grandma',name:'Grandma'},{key:'grandpa',name:'Grandpa'}];
  const familyQuestions=[
    {answer:'brother',text:'This is her brother. His name is Max. Where’s Max?'},
    {answer:'sister',text:'This is her sister. Her name is Lily. Where’s Lily?'},
    {answer:'mum',text:'This is Lumi’s mum. Where is her mum?'},
    {answer:'dad',text:'This is Lumi’s dad. Where is her dad?'}
  ];
  const monsters=[{eyes:3,arms:4,legs:2,nose:false,colour:'blue'},{eyes:1,arms:2,legs:3,nose:true,colour:'purple'},{eyes:4,arms:3,legs:1,nose:false,colour:'green'}];
  const animalData={
    penguin:{label:'penguin',clues:['It’s black and white.','It can swim.','It can’t fly.']},
    polarbear:{label:'polar bear',clues:['It’s big and white.','It’s got four legs.','It can swim.']},
    reindeer:{label:'reindeer',clues:['It’s brown.','It’s got antlers.','It can run.']},
    cat:{label:'cat',clues:['It’s got whiskers.','It’s got a long tail.','It says meow.']},
    dog:{label:'dog',clues:['It’s got four legs.','It can run.','It says woof.']},
    rabbit:{label:'rabbit',clues:['It’s got long ears.','It’s got a short tail.','It can jump.']}
  };
  const sports=[{key:'skate',verb:'skate'},{key:'ski',verb:'ski'},{key:'bike',verb:'ride a bike'},{key:'jump',verb:'jump'}];
  const feelings=['happy','sad','scared','tired','angry','excited'];
  const comic=[{feeling:'excited',text:'A box for Lumi! What is inside? I’m excited!',prop:'gift'},
    {feeling:'scared',text:'What is that sound? Oh! I’m scared!',prop:'gift'},
    {feeling:'happy',text:'Look! A little kitten! Now I’m happy!',prop:'cat'}];
  const foods=[{key:'apple',label:'apples'},{key:'banana',label:'bananas'},{key:'carrot',label:'carrots'},{key:'cheese',label:'cheese'},{key:'sandwich',label:'sandwiches'},{key:'juice',label:'juice'}];
  const friends={Lumi:{likes:['apple','carrot','cheese'],art:'face'},Max:{likes:['banana','sandwich','juice'],art:'family-brother'}};
  const colours={red:'#cc5663',blue:'#70a9d1',green:'#6da381',yellow:'#e5bf68',pink:'#e7a1b8',purple:'#a896ca',orange:'#eca061',white:'#fff8e7'};
  const outfits=[
    {key:'Ava',pronoun:'She',hat:'blue',boots:'red',coat:'green',scarf:'yellow'},
    {key:'Ben',pronoun:'He',hat:'red',boots:'blue',coat:'purple',scarf:'white'},
    {key:'Max',pronoun:'He',hat:'green',boots:'yellow',coat:'blue',scarf:'red'}
  ];
  const cities=[{key:'Snowtown',weather:'snowy',text:'It’s cold and snowy in Snowtown.'},{key:'Sun City',weather:'sunny',text:'It’s sunny in Sun City.'},{key:'Rainy Harbour',weather:'rainy',text:'It’s rainy in Rainy Harbour.'}];
  const weather=['snowy','sunny','rainy','cloudy','windy'];
  const routines=[{key:'getup',label:'get up'},{key:'brush',label:'brush my teeth'},{key:'breakfast',label:'have breakfast'},{key:'lunch',label:'have lunch'},{key:'play',label:'play'},{key:'bed',label:'go to bed'}];
  const clocks=[{hour:7,key:'getup',model:'I get up at seven.'},{hour:1,key:'lunch',model:'I have lunch at one.'},{hour:9,key:'bed',model:'I go to bed at nine.'}];
  const numbers=['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve'];
  const esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const shuffle=list=>{const a=[...list];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
  let saved={};try{saved=JSON.parse(localStorage.getItem('lumi-trial-days9-17-v1')||'{}')||{};}catch{}
  const progress={},memory={};
  for(const day of Object.keys(defs))progress[day]={done:!!saved[day]?.done};
  let hooks,day=9,voiceToken=0,drag=null,stroke=null,ignoreClickUntil=0,recording=null;
  const records={};
  const $=s=>document.querySelector(s),art=(key,opts={})=>window.LUMI_TRIAL_ART(key,opts),reader=()=>hooks.mode()==='reader';
  const button=(label,action,attrs='',cls='soft-button')=>`<button class="${cls}" data-action="tr-${action}" ${attrs}>${label}</button>`;
  const say=text=>hooks.say(text);
  const note=(key,text,opts={})=>`<button class="trial-word" data-action="tr-say" data-text="${esc(text)}" aria-label="Listen: ${esc(text)}">${art(key,opts)}${reader()?`<span>${esc(text)}</span>`:'<span aria-hidden="true">🔊</span>'}</button>`;
  function S(){return memory[day]||(memory[day]={variant:'main',q:{index:0,picked:null,answered:false,finished:false},started:false,
    monsterIndex:0,monster:{eyes:2,arms:2,legs:2,nose:true,colour:'blue'},monsterReveal:false,strokes:[],pen:'#427f98',
    animalKind:'wild',secret:'penguin',cluesHeard:[],sportAnswers:{},sportIndex:0,charadesIndex:0,charadesShown:false,acts:0,
    mood:null,moodSaid:false,helpIndex:0,comicIndex:0,comicDone:false,friend:'Lumi',packed:[],foodWrong:[],
    hat:'blue',boots:'red',outfitHeard:false,weatherMap:{},city:'Snowtown',weatherChecked:false,snowmanAnswer:null,
    order:Array(6).fill(null),orderGood:false,clockIndex:0,clockAnswered:false,clockPicked:null,deck:shuffle(routines.map(r=>r.key)),
    message:'',feedback:''});}
  function persist(){try{localStorage.setItem('lumi-trial-days9-17-v1',JSON.stringify(progress));}catch{}}
  function finish(){progress[day].done=true;persist();hooks.markGame(0);S().message='Great job! Your calendar picture is ready.';S().feedback='good';render();say('Great job!');}
  function clearMessage(){S().message='';S().feedback='';}
  function reset(value){cancel();day=Number(value);clearMessage();}
  function tabs(items){return `<div class="trial-tabs" role="group" aria-label="Choose an activity">${items.map(([key,label])=>button(label,'variant',`data-variant="${key}" aria-pressed="${S().variant===key}"`,S().variant===key?'secondary':'soft-button')).join('')}</div>`;}
  function feedback(){const s=S();return `<p class="feedback ${s.feedback}" role="status">${esc(s.message)}</p>`;}
  function qFeedback(q,next='next-question'){return `<p class="feedback ${q.answered?'good':q.picked?'try':''}" role="status">${q.answered?'Hooray! Correct!':q.picked?'Try again. Listen once more.':'&nbsp;'}</p>${q.answered?button('Next',next,'','primary'):''}`;}
  function heading(title,text){return `<div class="trial-section-heading"><h2>${title}</h2><p>${text}</p></div>`;}
  function completion(){return `<div class="day-completion">${hooks.completeButton(progress[day].done)}<p class="completion-note">${progress[day].done?'Lumi has a picture for your calendar!':'Listen, play and take your time.'}</p></div>`;}
  function render(){
    const renderers={9:familyHTML,10:monsterHTML,11:animalsHTML,12:sportHTML,13:feelingsHTML,14:lunchboxHTML,15:clothesHTML,16:weatherHTML,17:routineHTML};
    $('#app').innerHTML=`<div class="day-layout trial-day trial-day-${day}">${hooks.prefix()}<div class="mode-switch" role="group" aria-label="Choose how to play">${hooks.modeButtons()}</div>${renderers[day]()}${feedback()}${completion()}</div>`;
    if(day===10&&S().variant==='draw')paint();
    hooks.afterRender?.();
  }
  function familyLine(role){return role==='brother'?'This is Lumi’s brother. His name is Max.':role==='sister'?'This is Lumi’s sister. Her name is Lily.':`This is Lumi’s ${role}.`;}
  function familyHTML(){
    const s=S(),q=s.q;
    return `${heading('A little family album','Tap a portrait. Listen. Meet Max, Lily and their family!')}<div class="trial-family-album">${family.map(m=>`<button class="trial-family-card ${s.started&&q.picked===m.key?(q.answered?'correct':'wrong'):''}" data-action="tr-family" data-key="${m.key}" aria-label="${familyLine(m.key)}" ${s.started&&q.answered?'disabled':''}>${art('family-'+m.key)}${reader()?`<span>${m.key==='brother'||m.key==='sister'?m.key+' · ':''}${m.name}</span>`:'<span aria-hidden="true">🔊</span>'}</button>`).join('')}</div><section class="trial-task-card">${!s.started||q.finished?`<h3>Where’s Max? Where’s Lily?</h3><p>Listen and find the right fox.</p>${button(q.finished?'Play again':'Let’s find the family','start-family','','primary')}`:`<p class="game-counter">Find ${q.index+1} of 4</p><h3>Who is Lumi talking about?</h3>${button('🔊 Listen','family-question','','question-button')}${reader()?`<p class="trial-model">${familyQuestions[q.index].text}</p>`:''}${qFeedback(q)}`}</section>`;
  }
  function monsterPrompt(m=monsters[S().monsterIndex]){return `It’s got ${numbers[m.eyes]} ${m.eyes===1?'eye':'eyes'} and ${numbers[m.arms]} ${m.arms===1?'arm':'arms'}. It’s got ${numbers[m.legs]} ${m.legs===1?'leg':'legs'}. ${m.nose?'It’s got a nose.':'It hasn’t got a nose.'}`;}
  function monsterHTML(){
    const s=S(),draw=s.variant==='draw';
    return `${tabs([['main','Build a monster'],['draw','Draw a monster']])}${heading('A friendly snow monster','Listen to Lumi. Make or draw the monster you hear!')}<div class="button-row">${button('🔊 Listen to the whole monster','monster-listen','','question-button')}</div>${reader()?`<p class="trial-model">${monsterPrompt()}</p>`:''}${draw?`<section class="trial-drawing"><div class="trial-pens" role="group" aria-label="Drawing colours">${Object.entries(colours).map(([key,hex])=>button(`<span style="background:${hex}"></span>`,'pen',`data-colour="${hex}" aria-label="${key}"`,'trial-pen')).join('')}</div><canvas width="700" height="400" data-monster-pad="true" id="monster-pad" aria-label="Draw your monster here"></canvas><div class="button-row">${button('Undo','undo')}${button('Clear','clear-drawing')}${button('Save my drawing','save-drawing')}${button('I drew it! Show Lumi’s monster','compare-drawing',s.strokes.length?'':'disabled','primary')}</div>${s.monsterReveal?`<div class="trial-compare"><h3>Look and compare!</h3>${art('monster',monsters[s.monsterIndex])}<p>Different drawings are lovely. Count the eyes, arms and legs.</p></div>`:''}</section>`:`<div class="trial-monster-workshop"><div class="trial-monster-preview">${art('monster',s.monster)}</div><div class="trial-body-controls">${['eyes','arms','legs'].map(part=>`<div><strong>${part}</strong><div>${button('−','monster-count',`data-part="${part}" data-delta="-1" aria-label="Fewer ${part}"`,'trial-stepper')}<span>${s.monster[part]}</span>${button('+','monster-count',`data-part="${part}" data-delta="1" aria-label="More ${part}"`,'trial-stepper')}</div></div>`).join('')}<div><strong>nose</strong>${button(s.monster.nose?'Yes ✓':'No','monster-nose','','soft-button')}</div></div></div><div class="button-row">${button('Check my monster','monster-check','','primary')}${s.monsterReveal?button('Next monster','monster-next'):''}</div><p class="game-counter">Monster ${s.monsterIndex+1} of 3</p>`}<p class="trial-creative-note">Your turn, too! Make a monster and ask a grown-up to draw it.</p>`;
  }
  function animalKeys(){return S().animalKind==='pets'?['cat','dog','rabbit']:['penguin','polarbear','reindeer'];}
  function animalsHTML(){
    const s=S(),q=s.q,keys=animalKeys(),target=keys[Math.min(q.index,2)],riddle=s.variant==='riddle';
    return `${tabs([['main','Guess the animal'],['riddle','My secret animal']])}${heading('Who is behind the snowy door?','Three little clues. Listen carefully!')}<div class="button-row">${button('Wild friends','animal-kind','data-kind="wild"',s.animalKind==='wild'?'secondary':'soft-button')}${button('Pets','animal-kind','data-kind="pets"',s.animalKind==='pets'?'secondary':'soft-button')}</div>${riddle?`<div class="trial-choice-grid three">${Object.entries(animalData).map(([key,a])=>`<button class="trial-choice ${s.secret===key?'selected':''}" data-action="tr-secret" data-key="${key}" aria-label="${a.label}">${art(key)}${reader()?`<span>${a.label}</span>`:''}</button>`).join('')}</div><h3>Let your friend listen!</h3><div class="button-row">${[0,1,2].map(i=>button('🔊 Clue '+(i+1),'secret-clue',`data-index="${i}"`)).join('')}</div><div class="page-bottom">${button('I told my riddle!','riddle-said',s.cluesHeard.length===3?'':'disabled','primary')}</div>`:`<div class="trial-clues"><div class="button-row">${button('🔊 All three clues','animal-question','','question-button')}${[0,1,2].map(i=>button('🔊 '+(i+1),'animal-clue',`data-index="${i}"`)).join('')}</div>${reader()?`<p class="trial-model">${animalData[target].clues.join(' ')} What is it?</p>`:''}</div><div class="trial-animal-doors">${keys.map(key=>`<button class="trial-door ${q.picked===key?(q.answered?'open':'wrong'):''}" data-action="tr-animal" data-key="${key}" aria-label="${animalData[key].label}" ${q.answered?'disabled':''}>${q.answered&&q.picked===key?art(key):`${art('snow-door')}<span class="trial-door-postcard">${art(key)}</span>`}${reader()?`<span>${animalData[key].label}</span>`:''}</button>`).join('')}</div>${q.finished?button('Play again','animal-restart','','primary'):qFeedback(q,'animal-next')}`}`;
  }
  function sportHTML(){
    const s=S(),index=Math.min(s.sportIndex,3),sport=sports[index];
    return `${tabs([['main','My sports passport'],['charades','Show without words']])}${heading('Lumi’s winter games','Try a little action. Tell Lumi what you can do!')}${s.variant==='charades'?`<div class="trial-secret-sport">${s.charadesShown?art(sports[s.charadesIndex].key):art('snow-door')}<h3>${s.charadesShown?'Show it without words!':'A secret sports card'}</h3><p>A friend can guess your action.</p><div class="button-row">${button('Turn the card','sport-turn')}${s.charadesShown?button('I showed it!','sport-shown','','primary'):''}</div></div>`:`<div class="trial-sport-question">${art(sport.key)}<h3>Can you ${sport.verb}?</h3>${button('🔊 Listen','sport-question','','question-button')}<div class="button-row">${button('Yes, I can!','sport-answer','data-answer="yes"','primary')}${button('No, I can’t.','sport-answer','data-answer="no"','soft-button')}</div><p>Both answers are fine. Tell Lumi about you!</p></div><div class="trial-passport">${sports.map(o=>`<div>${art(o.key)}${reader()?`<span>${o.verb}</span>`:''}<strong>${s.sportAnswers[o.key]===true?'✓':s.sportAnswers[o.key]===false?'Not yet':'?'}</strong></div>`).join('')}</div>`}`;
  }
  function feelingCards(action,selected=null){return `<div class="trial-feeling-grid">${feelings.map(f=>`<button class="trial-feeling ${selected===f?'selected':''}" data-action="tr-${action}" data-feeling="${f}" aria-label="${f}">${art('face',{feeling:f,fox:true})}${reader()?`<span>${f}</span>`:''}</button>`).join('')}</div>`;}
  function feelingsHTML(){
    const s=S(),frame=comic[s.comicIndex],help=[{feeling:'tired',object:'bed',text:'Lumi is tired. Find her bed.'},{feeling:'sad',object:'cat',text:'Lumi is sad. Find her kitten.'},{feeling:'scared',object:'family-mum',text:'Lumi is scared. Find her mum.'}][Math.min(s.helpIndex,2)];
    return `${tabs([['main','Lumi’s little comic'],['mirror','My feelings mirror'],['help','Help Lumi']])}${s.variant==='mirror'?`${heading('How do you feel today?','Every feeling is welcome. Choose a face and say it.')}${feelingCards('mood',s.mood)}${s.mood?`<p class="trial-model">I’m ${s.mood}.</p><div class="button-row">${button('🔊 Listen','mood-listen')}${button('I said it!','mood-said','','primary')}</div>`:''}`:s.variant==='help'?`${heading('A little helping hand','Listen to Lumi. Find what she is looking for.')}<div class="trial-help-scene">${art('face',{feeling:help.feeling,fox:true})}<div>${reader()?`<p class="trial-model">${help.text}</p>`:''}${button('🔊 Listen','help-listen','','question-button')}</div></div><div class="trial-choice-grid three">${['bed','cat','family-mum'].map(key=>`<button class="trial-choice" data-action="tr-help" data-key="${key}" aria-label="${key==='family-mum'?'mum':key}">${art(key)}</button>`).join('')}</div>`:`${heading('A surprise for Lumi','Listen to each little picture. Choose Lumi’s feeling.')}<div class="trial-comic-strip">${comic.map((f,i)=>`<button class="trial-comic-panel ${i===s.comicIndex?'current':''} ${i<s.comicIndex||s.comicDone?'done':''}" data-action="tr-comic-panel" data-index="${i}" aria-label="Comic picture ${i+1}"><span class="trial-panel-number">${i+1}</span>${art('face',{feeling:f.feeling,fox:true})}<span class="trial-comic-prop">${art(f.prop)}</span></button>`).join('')}</div>${button('🔊 Listen to this picture','comic-listen','','question-button')}${reader()?`<p class="trial-model">${frame.text}</p>`:''}${feelingCards('comic-feeling')}${s.comicDone?recordHTML():''}`}`;
  }
  function lunchboxHTML(){
    const s=S(),friend=friends[s.friend];
    return `${heading('A lunchbox for a winter friend','Ask what your friend likes. Pack three things!')}<div class="trial-friend-line"><div>${art(friend.art,{fox:true,feeling:'happy'})}<h3>${s.friend}</h3></div><div class="button-row">${button('For Lumi','lunch-friend','data-friend="Lumi"',s.friend==='Lumi'?'secondary':'soft-button')}${button('For Max','lunch-friend','data-friend="Max"',s.friend==='Max'?'secondary':'soft-button')}</div></div><div class="trial-food-grid">${foods.map(food=>`<article class="trial-food ${s.foodWrong.includes(food.key)?'wrong':''}">${art(food.key)}${reader()?`<h3>${food.label}</h3>`:''}<div class="button-row">${button('🔊 Ask','food-ask',`data-key="${food.key}" aria-label="Do you like ${food.label}?"`)}${button(s.packed.includes(food.key)?'Remove':'Pack','food-pack',`data-key="${food.key}"`,s.packed.includes(food.key)?'selected':'soft-button')}</div></article>`).join('')}</div><div class="trial-lunchbox" aria-label="Three places in the lunchbox">${[0,1,2].map(i=>`<div>${s.packed[i]?art(s.packed[i]):'<span aria-hidden="true">'+(i+1)+'</span>'}</div>`).join('')}</div><div class="button-row">${button('Check my lunchbox','lunch-check',s.packed.length===3?'':'disabled','primary')}${button('🔊 What do you like?','lunch-model')}</div>`;
  }
  function outfitLine(o){return `${o.pronoun}’s wearing ${/^[aeiou]/i.test(o.hat)?'an':'a'} ${o.hat} hat and ${o.boots} boots.`;}
  function outfitArt(o){return `<svg class="trial-outfit" viewBox="0 0 180 260" aria-hidden="true"><ellipse cx="90" cy="246" rx="63" ry="8" fill="#c4dbe4"/><path d="M68 180v49m44-49v49" stroke="#536a75" stroke-width="18"/><path d="M53 224h28v21H42v-10q0-11 11-11m54 0h27q10 0 10 11v10h-37z" fill="${colours[o.boots]}" stroke="#435e5a" stroke-width="3"/><path d="M51 126q39-23 78 0l14 70H37z" fill="${colours[o.coat]}" stroke="#476d61" stroke-width="3"/><path d="M48 135l-21 38m105-38l21 38" stroke="${colours[o.coat]}" stroke-width="18" stroke-linecap="round"/><circle cx="25" cy="178" r="11" fill="#e8bb93"/><circle cx="155" cy="178" r="11" fill="#e8bb93"/><path d="M57 54l-8-24 24 9m35 0l24-9-8 24" fill="#e69d5c" stroke="#a86d47" stroke-width="2.5"/><ellipse cx="90" cy="85" rx="40" ry="43" fill="#e9a15e"/><path d="M53 87q17-10 37 20 20-30 37-20-7 37-37 34-30 3-37-34" fill="#fff4db"/><circle cx="76" cy="82" r="4" fill="#3c6756"/><circle cx="105" cy="82" r="4" fill="#3c6756"/><path d="M83 99q7-7 14 0-7 11-14 0" fill="#604737"/><path d="M50 62q2-43 40-45 38 2 40 45" fill="${colours[o.hat]}" stroke="#456a60" stroke-width="3"/><path d="M49 62h82" stroke="#fff9e9" stroke-width="13" stroke-linecap="round"/><circle cx="90" cy="13" r="11" fill="#fff9e9"/><path d="M57 124q33 12 66 0m-5 1v34" stroke="${colours[o.scarf]}" stroke-width="13" stroke-linecap="round"/><path d="M90 145v41" stroke="#fff6dc88" stroke-width="3"/></svg>`;}
  function clothesHTML(){
    const s=S(),q=s.q,own={key:'My friend',pronoun:'She',hat:s.hat,boots:s.boots,coat:'green',scarf:'yellow'};
    return `${tabs([['main','Find the winter friend'],['dress','Dress a friend']])}<div class="trial-vocab-row">${['hat','coat','scarf','gloves','boots'].map(k=>note(k,k)).join('')}</div>${s.variant==='dress'?`${heading('Make a winter outfit','Choose a hat and boots. Describe your friend!')}<div class="trial-dress-builder">${outfitArt(own)}<div>${['hat','boots'].map(part=>`<section><h3>${part}</h3><div class="trial-colours">${Object.entries(colours).map(([key,hex])=>button(`<span style="background:${hex}"></span>`,'outfit-colour',`data-part="${part}" data-colour="${key}" aria-label="${key} ${part}" aria-pressed="${s[part]===key}"`,'trial-colour '+(s[part]===key?'selected':''))).join('')}</div></section>`).join('')}</div></div>${reader()?`<p class="trial-model">${outfitLine(own)}</p>`:''}<div class="button-row">${button('🔊 Listen to my description','outfit-model')}${button('I described my friend!','outfit-said',s.outfitHeard?'':'disabled','primary')}</div>`:`${heading('Who is ready for the ice?','Listen to the hat and boots. Find the right friend.')}<div class="trial-rink">${outfits.map(o=>`<button class="trial-skater ${q.picked===o.key?(q.answered?'correct':'wrong'):''}" data-action="tr-outfit" data-key="${o.key}" aria-label="${o.key}" ${q.answered?'disabled':''}>${outfitArt(o)}<span>${o.key}</span></button>`).join('')}</div><div class="trial-task-card"><p class="game-counter">Friend ${Math.min(q.index+1,3)} of 3</p>${button('🔊 Listen','outfit-question','','question-button')}${reader()?`<p class="trial-model">${outfitLine(outfits[Math.min(q.index,2)])} Who is it?</p>`:''}${q.finished?button('Play again','outfit-restart','','primary'):qFeedback(q,'outfit-next')}</div>`}`;
  }
  function forecast(city){const key=S().weatherMap[city.key];return `It’s ${key||city.weather} in ${city.key}.`;}
  function weatherHTML(){
    const s=S(),custom=s.variant==='forecast';
    return `${tabs([['main','Match the forecast'],['forecast','My own forecast']])}<div class="trial-vocab-row">${[['winter','snowy'],['spring','rainy'],['summer','sunny'],['autumn','windy']].map(([word,key])=>note(key,word)).join('')}</div>${heading('Weather in three little towns',custom?'Choose the weather. Say your own forecast!':'Listen to Lumi’s forecast. Put the right weather in each town.')}<div class="trial-weather-map">${cities.map(c=>`<button class="trial-city ${s.city===c.key?'selected':''}" data-action="tr-city" data-city="${c.key}" aria-label="${c.key}"><span class="trial-town-roofs" aria-hidden="true">⌂ ⌂ ⌂</span><h3>${c.key}</h3>${s.weatherMap[c.key]?art(s.weatherMap[c.key]):'<span class="trial-map-question">?</span>'}<span aria-hidden="true">🔊</span></button>`).join('')}</div><div class="trial-weather-options">${weather.map(key=>`<button class="trial-choice" data-action="tr-weather" data-key="${key}" aria-label="${key}">${art(key)}${reader()?`<span>${key}</span>`:''}</button>`).join('')}</div><div class="button-row">${button('🔊 Hear the forecast','forecast-listen')}${custom?button('I said my forecast!','forecast-said',Object.keys(s.weatherMap).length===3?'':'disabled','primary'):button('Check the map','weather-check',Object.keys(s.weatherMap).length===3?'':'disabled','primary')}</div>${s.weatherChecked&&!custom?`<section class="trial-task-card"><h3>Where can we make a snowman?</h3>${button('🔊 Listen','snowman-question','','question-button')}<div class="button-row">${cities.map(c=>button(c.key,'snowman-city',`data-city="${c.key}"`)).join('')}</div></section>`:''}${custom?recordHTML():''}`;
  }
  function routineHTML(){
    const s=S(),clock=clocks[Math.min(s.clockIndex,2)];
    return `${heading('Lumi’s mixed-up day','Put the pictures in order. Then listen to the clocks.')}<div class="button-row">${button('🔊 Listen to Lumi’s day','routine-story','','question-button')}</div><div class="trial-order-slots" aria-label="Six places for the day">${s.order.map((key,i)=>`<button class="trial-order-slot ${s.orderGood?'correct':''}" data-action="tr-order-remove" data-index="${i}" data-routine-slot="${i}" aria-label="Place ${i+1}${key?', '+routines.find(r=>r.key===key).label:''}"><span class="trial-slot-number">${i+1}</span>${key?art(key):'<span class="trial-slot-placeholder">?</span>'}${key&&reader()?`<span>${routines.find(r=>r.key===key).label}</span>`:''}</button>`).join('')}</div><div class="trial-routine-deck">${s.deck.filter(key=>!s.order.includes(key)).map(key=>`<button class="trial-routine-card" data-action="tr-order-add" data-key="${key}" data-routine-piece="${key}" draggable="false" aria-label="${routines.find(r=>r.key===key).label}">${art(key)}${reader()?`<span>${routines.find(r=>r.key===key).label}</span>`:''}</button>`).join('')}</div><div class="button-row">${button('Check the order','order-check',s.order.every(Boolean)?'':'disabled','primary')}${button('Start again','order-reset')}</div>${s.orderGood?`<section class="trial-clock-task"><div>${art('clock',{hour:clock.hour})}<span class="trial-digital-time">${clock.hour}:00</span></div><div><p class="game-counter">Clock ${Math.min(s.clockIndex+1,3)} of 3</p><h3>What does Lumi do?</h3>${button('🔊 Listen to the time','clock-question','','question-button')}${reader()?`<p>It’s ${numbers[clock.hour]} o’clock.</p>`:''}</div></section><div class="trial-choice-grid three">${clocks.map(c=>`<button class="trial-choice ${s.clockPicked===c.key?(s.clockAnswered?'correct':'wrong'):''}" data-action="tr-clock-answer" data-key="${c.key}" aria-label="${routines.find(r=>r.key===c.key).label}" ${s.clockAnswered?'disabled':''}>${art(c.key)}${reader()?`<span>${routines.find(r=>r.key===c.key).label}</span>`:''}</button>`).join('')}</div>${s.clockAnswered?`<p class="trial-model">${clock.model}</p>${s.clockIndex<3?button(s.clockIndex===2?'Finish':'Next clock','clock-next','','primary'):''}`:''}`:''}`;
  }
  function cancel(){voiceToken++;hooks?.stop();drag=null;stroke=null;ignoreClickUntil=0;if(recording){const r=recording;recording=null;r.cancelled=true;if(r.recorder&&r.recorder.state!=='inactive')r.recorder.stop();r.stream?.getTracks().forEach(t=>t.stop());}}
  async function sequence(lines){const token=++voiceToken,current=day;for(const line of lines){if(token!==voiceToken||current!==day||!hooks.active())return;await say(line);}}
  function message(text,good=false){S().message=text;S().feedback=good?'good':'try';render();say(text);}
  function newQuestion(){return {index:0,picked:null,answered:false,finished:false};}
  function answer(key,target){const q=S().q;if(q.answered||q.finished)return;q.picked=key;q.answered=key===target;render();say(q.answered?'Hooray! Correct!':'Try again. Listen once more.');}
  function nextQuestion(total){const q=S().q;if(!q.answered)return;q.index++;q.picked=null;q.answered=false;if(q.index>=total){q.finished=true;finish();}else render();}
  function recordHTML(){const rec=records[day];return `<section class="trial-recording"><h3>My little voice story</h3><p>Say it in your own voice. A recording is optional.</p><div class="button-row">${button(recording?'Stop recording':'Record my voice',recording?'record-stop':'record-start')}</div>${rec?`<audio controls src="${rec.url}"></audio><a class="soft-button" href="${rec.url}" download="Lumi-day-${day}-my-voice.${rec.ext}">Save my voice</a>`:''}<p class="small-help">Your recording stays on this device. Save it before you close the page.</p></section>`;}
  async function startRecording(){
    if(recording)return;
    if(!globalThis.navigator?.mediaDevices?.getUserMedia||!globalThis.MediaRecorder){message('No microphone here? Say your story to a grown-up!');return;}
    const current=day,token=++voiceToken;hooks.stop();
    try{
      const stream=await navigator.mediaDevices.getUserMedia({audio:true});
      if(token!==voiceToken||current!==day||!hooks.active()){stream.getTracks().forEach(t=>t.stop());return;}
      const recorder=new MediaRecorder(stream),r={recorder,stream,chunks:[],cancelled:false};recording=r;
      recorder.ondataavailable=e=>{if(e.data.size)r.chunks.push(e.data);};
      recorder.onstop=()=>{stream.getTracks().forEach(t=>t.stop());if(recording===r)recording=null;if(r.cancelled||!r.chunks.length)return;const blob=new Blob(r.chunks,{type:recorder.mimeType||'audio/webm'});if(records[current])URL.revokeObjectURL(records[current].url);records[current]={url:URL.createObjectURL(blob),ext:blob.type.includes('mp4')?'m4a':blob.type.includes('ogg')?'ogg':'webm'};if(day===current&&hooks.active())render();};
      recorder.onerror=()=>{r.cancelled=true;stream.getTracks().forEach(t=>t.stop());if(recording===r)recording=null;if(day===current&&hooks.active())message('Please try again, or tell your story to a grown-up.');};
      recorder.start();render();
    }catch{if(day===current&&hooks.active())message('No microphone? That’s OK. Say your story to a grown-up!');}
  }
  function paint(){const canvas=$('#monster-pad');if(!canvas?.getContext)return;const ctx=canvas.getContext('2d');ctx.clearRect(0,0,canvas.width,canvas.height);ctx.lineCap='round';ctx.lineJoin='round';for(const line of S().strokes){ctx.strokeStyle=line.colour;ctx.lineWidth=5;ctx.beginPath();line.points.forEach((p,i)=>i?ctx.lineTo(p.x*canvas.width,p.y*canvas.height):ctx.moveTo(p.x*canvas.width,p.y*canvas.height));if(line.points.length===1){const p=line.points[0];ctx.lineTo(p.x*canvas.width+1,p.y*canvas.height+1);}ctx.stroke();}}
  function putRoutine(key,index){if(!routines.some(r=>r.key===key)||index<0||index>5)return;const s=S(),old=s.order.indexOf(key),other=s.order[index];if(old>=0)s.order[old]=other;s.order[index]=key;s.orderGood=false;s.clockIndex=0;s.clockAnswered=false;render();}
  function handle(action,data){
    if(!action.startsWith('tr-')||!hooks.active())return false;
    if(Date.now()<ignoreClickUntil)return true;
    const a=action.slice(3),s=S(),key=data.key,q=s.q;
    voiceToken++;hooks.stop();
    if(a==='say'){say(data.text);return true;}
    if(a==='variant'){cancel();s.variant=data.variant;clearMessage();render();return true;}
    if(a==='start-family'){s.started=true;s.q=newQuestion();render();say(familyQuestions[0].text);}
    else if(a==='family-question')say(familyQuestions[Math.min(q.index,3)].text);
    else if(a==='family'){if(s.started&&!q.finished)answer(key,familyQuestions[q.index].answer);else say(familyLine(key));}
    else if(a==='next-question'){nextQuestion(4);if(!q.finished)say(familyQuestions[q.index].text);}
    else if(a==='monster-listen')say(monsterPrompt());
    else if(a==='monster-count'){if(['eyes','arms','legs'].includes(data.part)){s.monster[data.part]=Math.max(data.part==='eyes'?1:0,Math.min(4,s.monster[data.part]+Number(data.delta)));s.monsterReveal=false;render();}}
    else if(a==='monster-nose'){s.monster.nose=!s.monster.nose;s.monsterReveal=false;render();}
    else if(a==='monster-check'){const target=monsters[s.monsterIndex];if(['eyes','arms','legs','nose'].every(k=>s.monster[k]===target[k])){s.monsterReveal=true;if(s.monsterIndex===2)finish();else message('Lovely monster! Count and compare.',true);}else message('Let’s listen and count again.');}
    else if(a==='monster-next'&&s.monsterReveal){s.monsterIndex=(s.monsterIndex+1)%3;s.monsterReveal=false;clearMessage();render();say(monsterPrompt());}
    else if(a==='pen'){s.pen=data.colour;render();}
    else if(a==='undo'){s.strokes.pop();render();}
    else if(a==='clear-drawing'){s.strokes=[];s.monsterReveal=false;render();}
    else if(a==='save-drawing'){const canvas=$('#monster-pad');if(canvas?.toDataURL){const link=document.createElement('a');link.href=canvas.toDataURL('image/png');link.download='My-snow-monster.png';link.click();}}
    else if(a==='compare-drawing'&&s.strokes.length){s.monsterReveal=true;finish();}
    else if(a==='animal-kind'){s.animalKind=data.kind==='pets'?'pets':'wild';s.q=newQuestion();render();}
    else if(a==='animal-question')sequence([...animalData[animalKeys()[Math.min(q.index,2)]].clues,'What is it?']);
    else if(a==='animal-clue')say(animalData[animalKeys()[Math.min(q.index,2)]].clues[Number(data.index)]);
    else if(a==='animal')answer(key,animalKeys()[Math.min(q.index,2)]);
    else if(a==='animal-next')nextQuestion(3);
    else if(a==='animal-restart'){s.q=newQuestion();render();}
    else if(a==='secret'){if(animalData[key]){s.secret=key;s.cluesHeard=[];render();say(animalData[key].label);}}
    else if(a==='secret-clue'){const i=Number(data.index);if(i>=0&&i<3){if(!s.cluesHeard.includes(i))s.cluesHeard.push(i);render();say(animalData[s.secret].clues[i]);}}
    else if(a==='riddle-said'&&s.cluesHeard.length===3)finish();
    else if(a==='sport-question')say('Can you '+sports[Math.min(s.sportIndex,3)].verb+'?');
    else if(a==='sport-answer'){const sport=sports[Math.min(s.sportIndex,3)];s.sportAnswers[sport.key]=data.answer==='yes';if(s.sportIndex<3){s.sportIndex++;render();say(data.answer==='yes'?'Yes, I can!':'No, I can’t.');}else finish();}
    else if(a==='sport-turn'){s.charadesShown=true;render();say('I can '+sports[s.charadesIndex].verb+'.');}
    else if(a==='sport-shown'&&s.charadesShown){s.acts++;s.charadesIndex=(s.charadesIndex+1)%4;s.charadesShown=false;if(s.acts>=2)finish();else render();}
    else if(a==='comic-panel'){s.comicIndex=Math.max(0,Math.min(2,Number(data.index)));render();say(comic[s.comicIndex].text);}
    else if(a==='comic-listen')say(comic[s.comicIndex].text);
    else if(a==='comic-feeling'){if(data.feeling===comic[s.comicIndex].feeling){s.comicSolved=s.comicSolved||[];if(!s.comicSolved.includes(s.comicIndex))s.comicSolved.push(s.comicIndex);if(s.comicSolved.length===3){s.comicDone=true;finish();}else{s.comicIndex=[0,1,2].find(i=>!s.comicSolved.includes(i));render();say('Yes! '+comic[s.comicIndex].text);}}else message('Look at Lumi. Listen again.');}
    else if(a==='mood'){if(feelings.includes(data.feeling)){s.mood=data.feeling;render();say('I’m '+s.mood+'.');}}
    else if(a==='mood-listen'&&s.mood)say('I’m '+s.mood+'.');
    else if(a==='mood-said'&&s.mood)finish();
    else if(a==='help-listen')say(['Lumi is tired. Find her bed.','Lumi is sad. Find her kitten.','Lumi is scared. Find her mum.'][Math.min(s.helpIndex,2)]);
    else if(a==='help'){if(key===['bed','cat','family-mum'][Math.min(s.helpIndex,2)]){s.helpIndex++;if(s.helpIndex>=3)finish();else message('Thank you for helping Lumi!',true);}else message('Listen to what Lumi needs.');}
    else if(a==='lunch-friend'){if(friends[data.friend]){s.friend=data.friend;s.packed=[];s.foodWrong=[];clearMessage();render();}}
    else if(a==='food-ask'){const food=foods.find(f=>f.key===key);if(food)sequence(['Do you like '+food.label+'?',friends[s.friend].likes.includes(key)?'Yes, I do!':'No, I don’t.']);}
    else if(a==='food-pack'){if(foods.some(f=>f.key===key)){if(s.packed.includes(key))s.packed=s.packed.filter(v=>v!==key);else if(s.packed.length<3)s.packed.push(key);s.foodWrong=[];clearMessage();render();}}
    else if(a==='lunch-check'&&s.packed.length===3){s.foodWrong=s.packed.filter(k=>!friends[s.friend].likes.includes(k));if(!s.foodWrong.length)finish();else message('Ask your friend again. Change the marked food.');}
    else if(a==='lunch-model')say('I like '+friends[s.friend].likes.map(k=>foods.find(f=>f.key===k).label).join(', ')+'.');
    else if(a==='outfit-question')say(outfitLine(outfits[Math.min(q.index,2)])+' Who is it?');
    else if(a==='outfit')answer(key,outfits[Math.min(q.index,2)].key);
    else if(a==='outfit-next')nextQuestion(3);
    else if(a==='outfit-restart'){s.q=newQuestion();render();}
    else if(a==='outfit-colour'){if(['hat','boots'].includes(data.part)&&colours[data.colour]){s[data.part]=data.colour;s.outfitHeard=false;render();}}
    else if(a==='outfit-model'){s.outfitHeard=true;render();say(outfitLine({pronoun:'She',hat:s.hat,boots:s.boots}));}
    else if(a==='outfit-said'&&s.outfitHeard)finish();
    else if(a==='city'){if(cities.some(c=>c.key===data.city)){s.city=data.city;render();say(s.variant==='forecast'?forecast(cities.find(c=>c.key===s.city)):cities.find(c=>c.key===s.city).text);}}
    else if(a==='weather'){if(weather.includes(key)){s.weatherMap[s.city]=key;s.weatherChecked=false;clearMessage();render();say('It’s '+key+' in '+s.city+'.');}}
    else if(a==='forecast-listen')sequence(cities.map(c=>s.variant==='forecast'?forecast(c):c.text));
    else if(a==='weather-check'&&Object.keys(s.weatherMap).length===3){if(cities.every(c=>s.weatherMap[c.key]===c.weather)){s.weatherChecked=true;message('Great forecast! Where can we make a snowman?',true);}else message('Listen to Lumi’s forecast again. Try another weather picture.');}
    else if(a==='snowman-question')say('Where can we make a snowman?');
    else if(a==='snowman-city'&&s.weatherChecked){if(data.city==='Snowtown')finish();else message('A snowman needs snow. Listen again.');}
    else if(a==='forecast-said'&&Object.keys(s.weatherMap).length===3)finish();
    else if(a==='order-add'){const index=s.order.indexOf(null);if(index>=0&&!s.order.includes(key))putRoutine(key,index);}
    else if(a==='order-remove'){s.order[Number(data.index)]=null;s.orderGood=false;s.clockIndex=0;s.clockAnswered=false;render();}
    else if(a==='order-reset'){s.order=Array(6).fill(null);s.orderGood=false;s.clockIndex=0;s.clockAnswered=false;clearMessage();render();}
    else if(a==='order-check'&&s.order.every(Boolean)){if(routines.every((r,i)=>s.order[i]===r.key)){s.orderGood=true;message('Good morning, good night! Now listen to the clocks.',true);}else message('Listen to Lumi’s day. Which picture comes first?');}
    else if(a==='routine-story')sequence(['I get up at seven.','I brush my teeth.','I have breakfast.','I have lunch at one.','I play.','I go to bed at nine.']);
    else if(a==='clock-question')say('It’s '+numbers[clocks[Math.min(s.clockIndex,2)].hour]+' o’clock. What does Lumi do?');
    else if(a==='clock-answer'&&s.orderGood&&!s.clockAnswered){s.clockPicked=key;s.clockAnswered=key===clocks[Math.min(s.clockIndex,2)].key;render();say(s.clockAnswered?clocks[Math.min(s.clockIndex,2)].model:'Listen to the time again.');}
    else if(a==='clock-next'&&s.clockAnswered){s.clockIndex++;if(s.clockIndex>=3)finish();else{s.clockAnswered=false;s.clockPicked=null;render();}}
    else if(a==='record-start')startRecording();
    else if(a==='record-stop'&&recording&&recording.recorder.state!=='inactive')recording.recorder.stop();
    return true;
  }
  document.addEventListener('pointerdown',event=>{
    if(!hooks?.active())return;
    const canvas=event.target.closest?.('[data-monster-pad]');
    if(canvas&&day===10){event.preventDefault();const box=canvas.getBoundingClientRect();stroke={colour:S().pen,points:[{x:(event.clientX-box.left)/box.width,y:(event.clientY-box.top)/box.height}]};S().strokes.push(stroke);canvas.setPointerCapture?.(event.pointerId);paint();return;}
    const card=event.target.closest?.('[data-routine-piece]');if(card&&day===17)drag={key:card.dataset.routinePiece,x:event.clientX,y:event.clientY,moved:false};
  });
  document.addEventListener('pointermove',event=>{
    if(stroke){const canvas=$('#monster-pad');if(!canvas?.getBoundingClientRect)return;const b=canvas.getBoundingClientRect();stroke.points.push({x:Math.max(0,Math.min(1,(event.clientX-b.left)/b.width)),y:Math.max(0,Math.min(1,(event.clientY-b.top)/b.height))});paint();}
    if(drag&&Math.hypot(event.clientX-drag.x,event.clientY-drag.y)>8)drag.moved=true;
  });
  document.addEventListener('pointerup',event=>{
    if(stroke){stroke=null;render();}
    if(drag){const d=drag;drag=null;if(d.moved){const target=document.elementFromPoint?.(event.clientX,event.clientY)?.closest?.('[data-routine-slot]');if(target)putRoutine(d.key,Number(target.dataset.routineSlot));ignoreClickUntil=Date.now()+300;}}
  });
  document.addEventListener('pointercancel',()=>{stroke=null;drag=null;});
  window.LUMI_TRIALS={defs,configure(value){hooks=value;},supports:value=>!!defs[value],reset,resetGame(){cancel();},cancel,render,renderDrawing:paint,handle,complete:value=>!!progress[value]?.done,award:value=>art(defs[value].award,{fox:true,feeling:'happy',hour:7}),get state(){return S();},progress,data:{familyQuestions,monsters,animalData,sports,comic,foods,friends,outfits,cities,routines,clocks},putRoutine};
})();
