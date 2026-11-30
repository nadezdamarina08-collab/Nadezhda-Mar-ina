(() => {
  'use strict';
  const definitions = {
    4: {
      title: 'Winter treasures', description: 'Learn the words. Find and count the winter treasures.',
      words: [
        {key:'bell', label:'bells', singular:'bell', plural:'bells', count:6},
        {key:'bauble', label:'baubles', singular:'bauble', plural:'baubles', count:7},
        {key:'tree', label:'Christmas tree', plural:'Christmas trees', count:5},
        {key:'snowflake', label:'snowflake', plural:'snowflakes', count:8},
        {key:'snowman', label:'snowman', plural:'snowmen', count:4}
      ]
    },
    5: {
      title:'Lumi’s Frosty Garden', description:'Learn the words. Find four treasures in the garden!',
      words:[
        {key:'mittens',label:'mittens'}, {key:'pine',label:'pine'},
        {key:'pinecone',label:'pine cone'}, {key:'candycane',label:'candy cane'},
        {key:'presents',label:'presents'}, {key:'bird',label:'bird'},
        {key:'short',label:'short'}, {key:'long',label:'long'}, {key:'tall',label:'tall'}
      ]
    }
  };
  const numberWords = ['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve'];
  const esc = value => String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const shuffled = list => {const a=[...list];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
  const progressKey = 'lumi-winter-counting-v1';
  let restored={};try{restored=JSON.parse(localStorage.getItem(progressKey)||'{}')||{};}catch{}
  const counting = {
    selected:'bauble',
    tapped:Array.isArray(restored.tapped)?restored.tapped.filter(x=>typeof x==='string'):[],
    answered:Array.isArray(restored.answered)?restored.answered.filter(x=>definitions[4].words.some(w=>w.key===x)):[],
    picked:null, wrong:null
  };
  const objects=shuffled(definitions[4].words.flatMap(w=>Array.from({length:w.count},(_,i)=>({id:`${w.key}-${i}`,key:w.key}))));
  const riddles=[
    {key:'pinecone',text:'I’m small and brown. I’m in the snow under the brown tree. What am I?',answer:'A pine cone.'},
    {key:'mitten',text:'I’m red. I have a white snowflake on me. You wear me on your hand. What am I?',answer:'A mitten.'},
    {key:'candycane',text:'I’m red and white. I’m sweet, and I look like a hook. What am I?',answer:'A candy cane.'},
    {key:'bird',text:'I’m hiding in the white tree behind the fence. I can see two things with bows on the sled. Who am I? What can I see?',answer:'A bird. It can see two presents.'}
  ];
  let savedGarden={};try{savedGarden=JSON.parse(localStorage.getItem('lumi-frosty-garden-v1')||'{}')||{};}catch{}
  const garden={
    collected:Array.isArray(savedGarden.collected)?savedGarden.collected.filter((key,i,a)=>a.indexOf(key)===i&&riddles.some(r=>r.key===key)):[],
    index:0,foundBird:false,finished:!!savedGarden.finished,picked:null,message:'',animating:false
  };
  garden.index=garden.finished?3:Math.min(garden.collected.length,3);
  if(garden.collected.includes('bird')&&!garden.finished)garden.foundBird=true;
  const state={day:4,page:0,activity:0,game:null,counting,garden};
  let hooks=null,selectionToken=0,activeFlight=null;
  const $=s=>document.querySelector(s);
  const button=(label,action,attrs='',kind='soft-button')=>`<button class="${kind}" data-action="wd-${action}" ${attrs}>${label}</button>`;
  const definition=()=>definitions[state.day];
  const word=key=>definition().words.find(w=>w.key===key);
  const isReader=()=>hooks.mode()==='reader';
  const done=id=>hooks.gameDone(id);
  const voice=text=>hooks.say(text);
  function saveCount(){try{localStorage.setItem(progressKey,JSON.stringify({tapped:counting.tapped,answered:counting.answered}));}catch{}}
  function art(key){
    let body='';
    if(key==='bell')body='<ellipse cx="100" cy="141" rx="47" ry="7" fill="#e2c5a0" opacity=".3"/><path d="M79 30q21-20 42 0" stroke="#ad7124" stroke-width="8" fill="none"/><path d="M96 29Q65 34 65 77q-1 23-19 39 47 18 108 0-19-17-19-39 0-43-31-48" fill="#f8be35" stroke="#a76c20" stroke-width="4"/><ellipse cx="100" cy="117" rx="54" ry="14" fill="#d18d27" stroke="#9c6423" stroke-width="4"/><ellipse cx="100" cy="115" rx="43" ry="7" fill="#795124"/><circle cx="100" cy="120" r="12" fill="#f5c456" stroke="#9c6423" stroke-width="3"/><path d="M78 52q-8 22-8 43" stroke="#fff3af" stroke-width="9" stroke-linecap="round"/><path d="M100 32Q56 6 61 30q3 18 39 2 39 15 40-2 2-24-40 2" fill="#c93443" stroke="#9b2332" stroke-width="3"/><circle cx="100" cy="32" r="8" fill="#e45853"/>';
    if(key==='bauble')body='<path d="M92 22v-9q8-12 16 0v9" stroke="#c28d39" stroke-width="4" fill="none"/><rect x="86" y="21" width="28" height="19" rx="5" fill="#e9b34f" stroke="#ac7b2d" stroke-width="3"/><circle cx="100" cy="88" r="53" fill="#ca3749" stroke="#9d2539" stroke-width="4"/><path d="M62 72q4-20 24-25" stroke="#f7838c" stroke-width="13" stroke-linecap="round" fill="none"/><path d="M100 65v44m-19-33l38 22m-38 0l38-22m-19-22l-6 9m6-9l6 9m-6 35l-6-9m6 9l6-9" stroke="#fff4dd" stroke-width="3" stroke-linecap="round"/><path d="M72 126q25 18 54 0" fill="none" stroke="#ad243d" stroke-width="6"/>';
    if(key==='tree')body='<ellipse cx="100" cy="145" rx="57" ry="7" fill="#ccd8c0" opacity=".4"/><path d="M89 111h22v36H89z" fill="#946037" stroke="#6c4d2e" stroke-width="3"/><path d="M100 11Q87 42 69 49l13 2Q67 73 49 80l17 2Q50 105 32 116q67 30 136 0-21-12-36-34l18-2q-20-9-33-29l14-2q-20-10-31-38" fill="#327849" stroke="#255a3a" stroke-width="4" stroke-linejoin="round"/><path d="M73 48q28 11 54 0M55 80q44 15 88 0M45 115q55 19 110 0" stroke="#70a759" stroke-width="5" fill="none" stroke-linecap="round"/>';
    if(key==='pine')return art('tree');
    if(key==='pinecone')body=`<path d="M99 18l-4-9" stroke="#7c5335" stroke-width="6" stroke-linecap="round"/><path d="M100 20C63 23 45 87 63 119q37 47 75-2 18-43-38-97" fill="#895536" stroke="#5e3f2d" stroke-width="4"/>${[0,1,2,3,4].flatMap(row=>Array.from({length:row===0?2:3},(_,col)=>`<path d="M${69+col*22+(row%2?7:0)} ${43+row*19}q10-15 20 0l-10 14z" fill="${row%2?'#af7e4e':'#be8b59'}" stroke="#67442e" stroke-width="2.5"/>`)).join('')}`;
    if(key==='mitten'||key==='mittens'){
      const glove='<path d="M64 125V83l-11-16q-10-20 2-26 8-3 17 14V30q0-20 17-20h19q22 0 22 26v48q-1 23-12 41z" fill="#d43c4a" stroke="#9e2436" stroke-width="4"/><path d="M62 121h57v21H62z" fill="#fff7e5" stroke="#d6c29b" stroke-width="3"/><g stroke="#fff8ec" stroke-width="3" stroke-linecap="round"><path d="M96 45v44m-19-33l38 22m-38 0l38-22m-19-11l-6 7m6-7l6 7m-6 37l-6-7m6 7l6-7"/></g><path d="M82 24v15" stroke="#f48489" stroke-width="6" stroke-linecap="round"/>';
      body=key==='mitten'?glove:`<g transform="translate(-28 24) scale(.78)">${glove}</g><g transform="translate(115 10) scale(.65)">${glove}</g>`;
    }
    if(key==='candycane')body='<path d="M70 137l46-91q13-25-8-32-21-6-29 15" stroke="#ae263b" stroke-width="24" fill="none" stroke-linecap="round"/><path d="M70 137l46-91q13-25-8-32-21-6-29 15" stroke="#fff5e7" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M75 126l10 5m-1-24l10 6m-1-24l10 5m-1-23l10 5m-1-23l10 5m-3-24l11 2m-23-12l3-13m-25 20l-12-5" stroke="#de4751" stroke-width="11"/><path d="M93 90Q55 59 55 80q2 20 38 10 32 18 35-1 2-21-35 1" fill="#47966a" stroke="#206244" stroke-width="3"/><circle cx="93" cy="90" r="7" fill="#206244"/>';
    if(key==='present'||key==='presents'){
      const gift='<rect x="30" y="61" width="111" height="79" rx="5" fill="#bd3748" stroke="#8c2536" stroke-width="4"/><rect x="23" y="48" width="124" height="24" rx="5" fill="#d54c56" stroke="#8c2536" stroke-width="4"/><path d="M84 51v90" stroke="#efc258" stroke-width="19"/><path d="M84 48Q36 12 41 37q6 22 43 11 43 14 44-12 1-22-44 12" fill="#eab94f" stroke="#bd8a2e" stroke-width="4"/><circle cx="84" cy="49" r="8" fill="#ffdb76"/>';
      body=key==='present'?gift:`<g transform="translate(-5 13) scale(.78)">${gift}</g><g transform="translate(91 -4) scale(.65)">${gift}</g>`;
    }
    if(key==='bird')body='<path d="M89 119l-5 23m28-22l6 22M78 142h16m16 0h18" stroke="#97613b" stroke-width="4" stroke-linecap="round"/><path d="M56 96L21 72l9 39 31 4" fill="#7c5d47" stroke="#514535" stroke-width="3"/><ellipse cx="99" cy="95" rx="44" ry="36" fill="#9d7a58" stroke="#624c3a" stroke-width="3"/><ellipse cx="104" cy="105" rx="30" ry="22" fill="#d95342"/><circle cx="126" cy="62" r="29" fill="#9d7a58" stroke="#624c3a" stroke-width="3"/><path d="M148 60l23 9-24 7" fill="#dca24c" stroke="#9b7139" stroke-width="2"/><circle cx="134" cy="58" r="5" fill="#222e2b"/><circle cx="135" cy="56" r="1.5" fill="white"/><path d="M74 85q-25 35 18 26 25-6-18-26" fill="#785f46" stroke="#5b4939" stroke-width="3"/>';
    if(key==='short'||key==='tall'){
      const tree='<path d="M-5 0h10v-22H-5z" fill="#906444"/><path d="M0-120l-20 31h11l-24 33h14l-28 37q47 12 94 0L19-56h14L9-89h11z" fill="#428258" stroke="#285e42" stroke-width="3"/>';
      body=`<path d="M13 144h173" stroke="#c2cdb8" stroke-width="3"/>${key==='short'?'<rect x="13" y="69" width="85" height="79" rx="18" fill="#fff0c2" stroke="#c99845" stroke-width="3"/>':'<rect x="103" y="8" width="84" height="140" rx="18" fill="#fff0c2" stroke="#c99845" stroke-width="3"/>'}<g transform="translate(55 141) scale(.55)" opacity="${key==='short'?1:.35}">${tree}</g><g transform="translate(145 141)" opacity="${key==='tall'?1:.35}">${tree}</g>`;
    }
    if(key==='long')body='<rect x="15" y="83" width="170" height="57" rx="15" fill="#fff0c2" stroke="#c99845" stroke-width="3"/><rect x="30" y="36" width="68" height="27" rx="5" fill="#c85760" opacity=".4"/><rect x="29" y="98" width="143" height="27" rx="5" fill="#cf3d4c" stroke="#a72839" stroke-width="3"/><path d="M42 99v25m22-25v25m22-25v25m22-25v25m22-25v25m22-25v25" stroke="#f2c46c" stroke-width="7"/><path d="M29 100H18m11 8H18m11 8H18m11 8H18m154-24h10m-10 8h10m-10 8h10m-10 8h10" stroke="#b42e3e" stroke-width="3" stroke-linecap="round"/>';
    if(body)return `<svg class="illustration" viewBox="0 0 200 160" aria-hidden="true">${body}</svg>`;
    return hooks.icon(key);
  }
  function cancelFlight(){selectionToken++;garden.animating=false;if(activeFlight){activeFlight.cancel();activeFlight=null;}}
  function reset(day){cancelFlight();state.day=day;state.page=0;state.activity=0;state.game=null;}
  function learningArt(key){return state.day===4&&['bell','bauble'].includes(key)?`<span class="vocab-pair">${art(key)}${art(key)}</span>`:art(key);}
  function initGame(){
    const words=definition().words;
    if(state.activity===0)return{type:'say',index:0,finished:false};
    if(state.activity===1)return{type:'find',order:shuffled(words),index:0,options:shuffled(words),picked:null,answered:false,finished:false};
    if(state.activity===2)return{type:'pairs',cards:shuffled(words.flatMap(w=>[{id:w.key+'-sound',key:w.key,type:'sound'},{id:w.key+'-image',key:w.key,type:'image'}])),selected:[],matched:[],message:'',finished:false};
    return{type:'missing',order:shuffled(words),index:0,phase:'look',picked:null,answered:false,finished:false};
  }
  function render(){
    const d=definition();
    const secondLabel=state.day===4?'2 · Find and count':'2 · Garden riddles';
    $('#app').innerHTML=`<div class="day-layout winter-day">${hooks.prefix()}<div class="compact-lesson-controls"><div class="page-tabs" role="group" aria-label="Two pages">${button('1 · Learn and play','page','data-page="0" aria-pressed="'+(state.page===0)+'"',state.page===0?'secondary':'soft-button')}${button(secondLabel,'page','data-page="1" aria-pressed="'+(state.page===1)+'"',state.page===1?'secondary':'soft-button')}</div><div class="mode-switch" role="group" aria-label="Choose how to play">${hooks.modeButtons()}</div></div>${state.page===0?renderLessons(d):state.day===4?renderCounting():renderGarden()}</div>`;
    if(state.page===0)renderGame();
  }
  function renderLessons(d){
    const names=['Listen and say','Listen and find','Find the pairs','What is missing?'];
    return `<div class="learning-shelf winter-shelf" aria-label="Winter words">${d.words.map(w=>`<button class="word-card" data-action="wd-word" data-key="${w.key}" aria-label="Listen: ${esc(w.label)}"><span class="sound-badge" aria-hidden="true">♪</span>${learningArt(w.key)}${isReader()?`<span class="en-word">${esc(w.label)}</span>`:'<span aria-hidden="true">🔊</span>'}</button>`).join('')}</div><nav class="activity-nav four-activities" aria-label="Four games">${names.map((n,i)=>button(`${done(i)?'<span aria-hidden="true">★</span> ':''}${n}`,'activity',`data-game="${i}" aria-pressed="${state.activity===i}"`,'activity-tab '+(state.activity===i?'selected':''))).join('')}</nav><section class="play-area" id="winter-play-area" aria-label="Game"></section><div class="page-bottom">${button(state.day===4?'Next page: find and count':'Next page: garden riddles','page','data-page="1"','primary')}</div>`;
  }
  function finished(){
    state.game.finished=true;hooks.markGame(state.activity);render();hooks.celebrate();
  }
  function feedback(g){return `<div class="feedback ${g.answered?'good':g.picked?'try':''}" role="status">${g.answered?'Hooray! Correct!':g.picked?'Try again. You can do it!':'&nbsp;'}</div>${g.answered?button('Next','next','','primary'):''}`;}
  function renderGame(){
    const area=$('#winter-play-area');if(!area)return;
    const d=definition(),g=state.game||(state.game=initGame());
    if(g.finished){area.innerHTML=`<div class="reward"><span class="reward-icon" aria-hidden="true">🌟</span><h2>Great job!</h2><p>Great job! What shall we play next?</p><div class="button-row">${button('Play again','restart')}${state.activity<3?button('Next game','activity',`data-game="${state.activity+1}"`,'primary'):button(state.day===4?'Let’s count!':'Let’s find the treasures!','page','data-page="1"','primary')}</div></div>`;return;}
    if(g.type==='say'){
      const w=d.words[g.index];
      area.innerHTML=`<p class="game-counter">Word ${g.index+1} of ${d.words.length}</p><h2>Listen and say</h2><p>Tap. Listen. Say the word!</p><button class="lesson-card" data-action="wd-word" data-key="${w.key}" aria-label="Listen: ${esc(w.label)}">${learningArt(w.key)}${isReader()?`<div class="big-word">${esc(w.label)}</div>`:''}<span>🔊 Listen</span></button><div>${button('I said it!','say-next','','primary')}</div>`;
    }else if(g.type==='find'){
      area.innerHTML=`<p class="game-counter">Round ${g.index+1} of ${g.order.length}</p><h2>Listen and find</h2><p>Listen. Tap the right picture.</p>${button('🔊 Listen','prompt','','question-button')}<div class="choice-grid winter-choices">${g.options.map(w=>`<button class="choice ${g.picked===w.key?(g.answered?'correct':'wrong'):''}" data-action="wd-answer" data-key="${w.key}" aria-label="${esc(w.label)}" ${g.answered?'disabled':''}>${learningArt(w.key)}${isReader()?`<span class="word-label">${esc(w.label)}</span>`:''}</button>`).join('')}</div>${feedback(g)}`;
    }else if(g.type==='pairs'){
      area.innerHTML=`<p class="game-counter">Pairs: ${g.matched.length} / ${d.words.length}</p><h2>Find the pairs</h2><p>${isReader()?'Find a word and its picture.':'Tap a sound. Find its picture.'}</p><div class="pair-grid winter-pairs">${g.cards.map(c=>{const w=word(c.key),matched=g.matched.includes(c.key);return `<button class="pair-card ${matched?'matched':''} ${g.selected.includes(c.id)?'selected':''}" data-action="wd-pair" data-id="${c.id}" aria-label="${c.type==='sound'?'Listen to a word':esc(w.label)}" ${matched?'disabled':''}>${c.type==='image'?art(c.key):isReader()?esc(w.label):'<span class="speaker-icon" aria-hidden="true">🔊</span>'}${matched?'<span aria-hidden="true">★</span>':''}</button>`;}).join('')}</div><div class="feedback" role="status">${esc(g.message)}</div>`;
    }else{
      const target=g.order[g.index],looking=g.phase==='look';
      area.innerHTML=`<p class="game-counter">Round ${g.index+1} of ${g.order.length}</p><h2>What is missing?</h2><p>${looking?'Look at all the pictures. Ready?':'One picture is hiding! Which one?'}</p><div class="memory-shelf">${d.words.map(w=>`<div class="memory-picture">${!looking&&w.key===target.key?'<span class="missing-mark" aria-label="Hidden picture">?</span>':`${learningArt(w.key)}${isReader()?`<span>${esc(w.label)}</span>`:''}`}</div>`).join('')}</div>${looking?button('I’m ready!','hide','','primary'):`${button('🔊 Listen','prompt','','question-button')}<div class="choice-grid winter-choices">${shuffledStable(g,d.words).map(w=>`<button class="choice ${g.picked===w.key?(g.answered?'correct':'wrong'):''}" data-action="wd-answer" data-key="${w.key}" aria-label="${esc(w.label)}" ${g.answered?'disabled':''}>${learningArt(w.key)}${isReader()?`<span class="word-label">${esc(w.label)}</span>`:''}</button>`).join('')}</div>${feedback(g)}`}`;
    }
  }
  function shuffledStable(g,words){return g.options||(g.options=shuffled(words));}
  function prompt(){
    const g=state.game;if(!g)return;
    voice(g.type==='missing'?'What is missing?':g.order?g.order[g.index].label:definition().words[g.index].label);
  }
  function answer(key){
    const g=state.game;if(!g||g.answered||!['find','missing'].includes(g.type)||(g.type==='missing'&&g.phase==='look'))return;
    g.picked=key;g.answered=key===g.order[g.index].key;renderGame();
    if(g.answered)hooks.celebrate();else voice('Try again!');
  }
  function next(){
    const g=state.game;if(!g?.answered)return;
    if(++g.index>=g.order.length){finished();return;}
    g.answered=false;g.picked=null;g.options=shuffled(definition().words);g.phase='look';renderGame();
    if(g.type==='find')prompt();
  }
  function pair(id){
    const g=state.game;if(!g||g.type!=='pairs'||g.finished)return;
    const card=g.cards.find(c=>c.id===id);if(!card||g.matched.includes(card.key))return;
    if(card.type==='sound')voice(word(card.key).label);
    if(g.selected.includes(id)){g.selected=[];g.message='';renderGame();return;}
    const prev=g.cards.find(c=>c.id===g.selected[0]);
    if(!prev||prev.type===card.type){g.selected=[id];g.message=card.type==='sound'?'Now find the picture.':'Now find the word or sound.';renderGame();return;}
    g.selected=[];
    if(prev.key===card.key){g.matched.push(card.key);g.message='Hooray! A pair!';if(g.matched.length===definition().words.length){finished();return;}hooks.celebrate();}
    else{g.message='Not a pair. Try again!';voice('Try again!');}
    renderGame();
  }
  function currentCountWord(){return definitions[4].words.find(w=>w.key===counting.selected);}
  function counted(w){return objects.filter(o=>o.key===w.key&&counting.tapped.includes(o.id)).length;}
  function renderCounting(){
    const w=currentCountWord(),n=counted(w),complete=counting.answered.includes(w.key),all=counting.answered.length===5;
    return `<section class="counting-page compact-counting" aria-labelledby="count-title"><h2 id="count-title">Find and count</h2><div class="compact-count-layout"><div class="count-board" aria-label="Find the winter treasures">${objects.map((o,i)=>{const tapped=counting.tapped.includes(o.id);return `<button class="count-object ${tapped?'counted':''} ${counting.wrong===o.id?'wrong':''}" style="--object-turn:${[-7,5,-3,4,0,6][i%6]}deg" data-action="wd-count-object" data-id="${o.id}" aria-label="${esc(definitions[4].words.find(w=>w.key===o.key).label)}${tapped?', already counted':''}" aria-pressed="${tapped}" ${tapped||complete?'disabled':''}>${art(o.key)}${tapped?'<span class="count-tick" aria-hidden="true">✓</span>':''}</button>`;}).join('')}</div><aside class="compact-count-side"><div class="count-targets" role="group" aria-label="Choose what to count">${definitions[4].words.map(item=>`<button class="count-target ${item.key===w.key?'selected':''} ${counting.answered.includes(item.key)?'answered':''}" data-action="wd-count-select" data-key="${item.key}" aria-pressed="${item.key===w.key}">${art(item.key)}<span>${esc(item.plural)}</span><span class="count-answer-box">${counting.answered.includes(item.key)?`${item.count} ✓`:'?'}</span></button>`).join('')}</div><section class="count-question" aria-live="polite"><h3>How many ${esc(w.plural)}?</h3>${button('🔊 Listen','count-prompt','','question-button')}<p class="tap-counter">${complete?w.count:n}</p>${complete?`<p class="count-result">${numberWords[w.count][0].toUpperCase()+numberWords[w.count].slice(1)}!</p><div class="button-row">${button('🔊','count-model','aria-label="Listen to the answer"')}${!all?button('Next','count-next','','primary'):''}</div>`:`<div class="number-answers" role="group" aria-label="Choose a number">${numberWords.slice(1).map((text,i)=>button(String(i+1),'count-answer',`data-number="${i+1}" aria-label="${text}" ${n!==w.count?'disabled':''}`,'number-answer '+(counting.picked===i+1?'wrong':''))).join('')}</div><p class="feedback" role="status">${counting.picked?'Try again.':''}</p>`}</section></aside></div><div class="button-row page-bottom">${button('Back to the words','page','data-page="0"')}${hooks.completeButton(all)}</div></section>`;
  }
  function selectCount(key){if(!definitions[4].words.some(w=>w.key===key))return;counting.selected=key;counting.picked=null;counting.wrong=null;render();voice(`How many ${currentCountWord().plural} are there?`);}
  function tapObject(id){
    const o=objects.find(o=>o.id===id),w=currentCountWord();if(!o||counting.answered.includes(w.key)||counting.tapped.includes(id))return;
    if(o.key!==w.key){counting.wrong=id;render();voice(`Find the ${w.plural}.`);return;}
    counting.wrong=null;counting.tapped.push(id);saveCount();render();voice(numberWords[counted(w)]);
  }
  function countAnswer(value){
    const w=currentCountWord();if(counted(w)!==w.count||counting.answered.includes(w.key))return;
    counting.picked=value;
    if(value!==w.count){render();voice('Try again!');return;}
    counting.answered.push(w.key);counting.picked=null;saveCount();render();
    voice(`${numberWords[value]}! There are ${numberWords[value]} ${w.plural}. Great job!`);
  }
  function gardenSetup(){
    const cfg=window.LUMI_CONFIG||{},image=cfg.gardenImage,targets=cfg.gardenTargets;
    if(typeof image!=='string'||!targets)return null;
    let safe=/^assets\/garden\/[a-z0-9-]+\.(png|jpe?g|webp)$/i.test(image);
    try{safe=safe||new URL(image).protocol==='https:';}catch{}
    if(!safe)return null;
    if(!riddles.every(r=>{const t=targets[r.key];return t&&['x','y','width','height'].every(k=>Number.isFinite(t[k]))&&t.x>=0&&t.y>=0&&t.width>0&&t.height>0&&t.x+t.width<=100&&t.y+t.height<=100;}))return null;
    const size=cfg.gardenImageSize;
    return{image,targets,width:Number.isFinite(size?.width)&&size.width>0?size.width:1672,height:Number.isFinite(size?.height)&&size.height>0?size.height:941};
  }
  function treasureArt(key){
    const setup=gardenSetup(),t=setup?.targets[key];if(!setup||!t)return art(key);
    const x=setup.width*t.x/100,y=setup.height*t.y/100,w=setup.width*t.width/100,h=setup.height*t.height/100;
    return `<svg class="illustration garden-treasure-picture" viewBox="${x} ${y} ${w} ${h}" aria-hidden="true" overflow="hidden"><image href="${esc(setup.image)}" width="${setup.width}" height="${setup.height}"/></svg>`;
  }
  function saveGarden(){try{localStorage.setItem('lumi-frosty-garden-v1',JSON.stringify({collected:garden.collected,finished:garden.finished}));}catch{}}
  function basketHTML(){return `<aside class="garden-basket" aria-label="My treasure basket"><div class="basket-title"><h3>My treasure basket</h3><span>${garden.collected.length} / 4</span></div><div class="basket-items">${riddles.map((r,i)=>`<div class="basket-slot ${garden.collected.includes(r.key)?'filled':''}" data-basket-key="${r.key}" aria-label="${garden.collected.includes(r.key)?r.answer:'Treasure '+(i+1)}">${garden.collected.includes(r.key)?treasureArt(r.key):'<span aria-hidden="true">'+(i+1)+'</span>'}</div>`).join('')}</div><div class="basket-weave" aria-hidden="true"></div></aside>`;}
  function renderGarden(){
    const setup=gardenSetup();if(!setup)return `<section class="garden-pending"><h2>Lumi’s Frosty Garden</h2>${button('Back to the words','page','data-page="0"')}</section>`;
    const r=riddles[garden.index],collected=garden.collected.includes(r.key);
    return `<section class="garden-page compact-garden" aria-labelledby="garden-title"><div class="compact-garden-layout"><div class="compact-garden-picture"><div class="garden-scene" data-action="wd-garden-miss" aria-label="Find the object in the garden"><img src="${esc(setup.image)}" alt="Lumi’s frosty garden" draggable="false"/>${riddles.map(item=>{const t=setup.targets[item.key],found=garden.collected.includes(item.key);return `<button class="garden-hotspot ${found?'found':''}" data-action="wd-garden-find" data-key="${item.key}" style="left:${t.x+t.width/2}%;top:${t.y+t.height/2}%;width:max(${t.width}%,44px);height:max(${t.height}%,44px)" aria-label="${item.answer}" ${garden.animating||found?'disabled':''}>${found?'<span aria-hidden="true">✓</span>':''}</button>`;}).join('')}</div>${basketHTML()}</div><aside class="garden-riddle"><p class="game-counter">Riddle ${garden.index+1} of 4</p><h2 id="garden-title">Look. Listen. Find!</h2><p class="riddle-text">${esc(r.text)}</p>${button('🔊 Listen','garden-listen','','question-button')}<p class="feedback ${garden.feedback||''}" role="status">${esc(garden.message||'')}</p>${garden.foundBird&&!garden.finished?`<section class="garden-bird-question"><h3>What can the bird see?</h3>${button('🔊','garden-bird-listen','aria-label="Listen to the question"')}<div class="present-choices">${[1,2,3].map(n=>`<button class="choice ${garden.picked===n?'wrong':''}" data-action="wd-garden-presents" data-number="${n}" aria-label="${numberWords[n]} ${n===1?'present':'presents'}"><span class="gift-group">${Array.from({length:n},()=>art('present')).join('')}</span>${isReader()?`<span>${numberWords[n]}</span>`:''}</button>`).join('')}</div></section>`:''}${garden.finished?`<h3>Great job!</h3>${hooks.completeButton(true)}`:collected&&garden.index<3?button('Next riddle','garden-next','','primary'):''}</aside></div><div class="page-bottom">${button('Back to the words','page','data-page="0"')}${button('Start again','garden-reset','','text-button')}</div></section>`;
  }
  async function collectGarden(key,element){
    const r=riddles[garden.index];
    if(!gardenSetup()||garden.animating||garden.finished||garden.collected.includes(key))return;
    if(key!==r.key){garden.message='Not this one. Listen and look again!';garden.feedback='try';render();voice('Try again!');return;}
    garden.animating=true;const token=selectionToken;
    try{
      if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches&&element?.getBoundingClientRect){
        const hit=element.getBoundingClientRect(),from={left:hit.left+hit.width/2-Math.max(90,hit.width)/2,top:hit.top+hit.height/2-Math.max(76,hit.height)/2,width:Math.max(90,hit.width),height:Math.max(76,hit.height)},destination=document.querySelector(`[data-basket-key="${key}"]`)?.getBoundingClientRect();
        if(destination){
          const item=document.createElement('div');item.className='garden-flying-treasure';item.innerHTML=treasureArt(key);
          Object.assign(item.style,{left:from.left+'px',top:from.top+'px',width:from.width+'px',height:from.height+'px'});document.body.append(item);
          const dx=destination.left+destination.width/2-from.left-from.width/2,dy=destination.top+destination.height/2-from.top-from.height/2;
          let animation;
          try{if(item.animate){animation=item.animate([{transform:'translate(0,0) scale(1)',opacity:1},{transform:'translate(0,-30px) scale(1.65)',opacity:1,offset:.35},{transform:`translate(${dx}px,${dy}px) scale(.7)`,opacity:1}],{duration:1100,easing:'cubic-bezier(.25,.6,.3,1)',fill:'forwards'});activeFlight=animation;await animation.finished;}}catch{}finally{if(activeFlight===animation)activeFlight=null;item.remove();}
        }
      }
      if(token!==selectionToken)return;
      garden.collected.push(key);garden.message='Yes! You found it!';garden.feedback='good';
      if(key==='bird')garden.foundBird=true;
      saveGarden();render();voice(key==='bird'?'A bird! What can it see?':r.answer+' Great job!');
    }finally{if(token===selectionToken)garden.animating=false;}
  }
  function gardenPresents(n){
    if(!gardenSetup()||!garden.foundBird||garden.finished)return;
    if(n!==2){garden.picked=n;garden.message='Look at the sled. Try again!';garden.feedback='try';render();voice('Look at the sled. Try again!');return;}
    garden.finished=true;garden.picked=null;garden.message='That’s right! Two presents!';garden.feedback='good';saveGarden();hooks.markGame(4);render();voice('A bird. It can see two presents. Great job!');
  }
  function handle(action,data,element){
    if(!action.startsWith('wd-'))return false;
    if(action==='wd-word'){const w=word(data.key);if(w)voice(w.label);}
    else if(action==='wd-page'){hooks.stop();cancelFlight();state.page=Number(data.page)===1?1:0;render();window.scrollTo({top:0});if(state.page===1){if(state.day===4)voice(`How many ${currentCountWord().plural} are there?`);else if(gardenSetup())voice(riddles[garden.index].text);}}
    else if(action==='wd-activity'){hooks.stop();state.activity=Math.max(0,Math.min(3,Number(data.game)||0));state.game=null;render();if(state.activity===1)prompt();}
    else if(action==='wd-restart'){state.game=null;renderGame();}
    else if(action==='wd-say-next'){if(++state.game.index>=definition().words.length)finished();else{renderGame();voice(definition().words[state.game.index].label);}}
    else if(action==='wd-prompt')prompt();
    else if(action==='wd-answer')answer(data.key);
    else if(action==='wd-next')next();
    else if(action==='wd-pair')pair(data.id);
    else if(action==='wd-hide'){state.game.phase='guess';renderGame();voice('What is missing?');}
    else if(action==='wd-count-select')selectCount(data.key);
    else if(action==='wd-count-object')tapObject(data.id);
    else if(action==='wd-count-prompt')voice(`How many ${currentCountWord().plural} are there?`);
    else if(action==='wd-count-answer')countAnswer(Number(data.number));
    else if(action==='wd-count-model'){const w=currentCountWord();voice(`There are ${numberWords[w.count]} ${w.plural}.`);}
    else if(action==='wd-count-next'){const next=definitions[4].words.find(w=>!counting.answered.includes(w.key));if(next)selectCount(next.key);}
    else if(action==='wd-garden-listen')voice(riddles[garden.index].text);
    else if(action==='wd-garden-find')collectGarden(data.key,element);
    else if(action==='wd-garden-miss'){if(!garden.finished&&!garden.animating){garden.message='Look carefully. Listen to the riddle again.';garden.feedback='try';render();voice('Look carefully. Try again!');}}
    else if(action==='wd-garden-next'){if(garden.collected.includes(riddles[garden.index].key)&&garden.index<3){garden.index++;garden.message='';garden.feedback='';garden.picked=null;render();voice(riddles[garden.index].text);window.scrollTo({top:0});}}
    else if(action==='wd-garden-bird-listen')voice('What can the bird see?');
    else if(action==='wd-garden-presents')gardenPresents(Number(data.number));
    else if(action==='wd-garden-answer')voice('A pine cone, a mitten, a candy cane and a bird. The bird can see two presents!');
    else if(action==='wd-garden-reset'){cancelFlight();garden.collected=[];garden.index=0;garden.foundBird=false;garden.finished=false;garden.message='';garden.feedback='';garden.picked=null;saveGarden();render();}
    return true;
  }
  window.LUMI_WINTER_DAYS={configure:options=>{hooks=options;},supports:day=>!!definitions[day],reset,cancel:cancelFlight,resetGame:()=>{cancelFlight();state.game=null;},render,handle,art,
    state,definitions,objects,numberWords,riddles,gardenSetup};
})();
