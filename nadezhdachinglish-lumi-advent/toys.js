(() => {
  'use strict';
  const image={url:'assets/toy-room/toy-room.png',width:1672,height:941};
  const toys=[
    {key:'teddy',label:'teddy bear',box:[55,311,293,269],context:[0,300,453,410],sentence:'The teddy bear is on the table.',prep:'on'},
    {key:'car',label:'car',box:[704,711,180,105],context:[618,697,342,184],sentence:'The car is in the box.',prep:'in'},
    {key:'doll',label:'doll',box:[1263,629,280,254],context:[1234,472,438,430],sentence:'The doll is next to the bed.',prep:'next to'},
    {key:'ball',label:'ball',box:[145,704,166,167],context:[23,506,428,409],sentence:'The ball is under the table.',prep:'under'},
    {key:'kite',label:'kite',box:[1420,2,218,340],context:[1295,0,377,387],sentence:'The kite is on the wall.',prep:'on'},
    {key:'bike',label:'bike',box:[652,393,334,268],context:[445,365,805,323],sentence:'The bike is between the chair and the bookcase.',prep:'between'}
  ];
  const children=[
    {id:'Ben',audio:'assets/toy-room/ben.mp3',skin:'#e8ba94',hair:'#71503e',shirt:'#6b9fd0',hairStyle:'short'},
    {id:'Kate',audio:'assets/toy-room/kate.mp3',skin:'#f3c8a8',hair:'#c9944a',shirt:'#a38ace',hairStyle:'braids'},
    {id:'Leo',audio:'assets/toy-room/leo.mp3',skin:'#bb8968',hair:'#453c35',shirt:'#72a78a',hairStyle:'curly'},
    {id:'Mia',audio:'assets/toy-room/mia.mp3',skin:'#edbd9c',hair:'#79513b',shirt:'#dc889d',hairStyle:'buns'}
  ];
  const esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const shuffle=list=>{const a=[...list];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
  let saved={};try{saved=JSON.parse(localStorage.getItem('lumi-toy-room-day7-v1')||'{}')||{};}catch{}
  const state={page:0,location:null,justOpened:false,opened:!!saved.opened,heard:Array.isArray(saved.heard)?[...new Set(saved.heard.filter(k=>toys.some(t=>t.key===k)))]:[],
    matched:Array.isArray(saved.matched)?[...new Set(saved.matched.filter(k=>children.some(c=>c.id===k)))]:[],
    selected:null,wrong:null,message:'',feedback:'',cardOrder:shuffle(children.map(c=>c.id))};
  let hooks,resizeObserver=null,drawSequence=0;
  const transcripts={Ben:'Hi, my name is Ben. I’m seven. My favorite toy is my toy car. It’s red. It’s got four black wheels and blue windows.',Kate:'Hi, my name is Kate. I’m six. My favorite toy is my teddy bear. It’s brown. It’s got two ears, a nose, and a mouth. It’s got a red scarf, too.',Leo:'Hi, my name is Leo. I’m seven. My favorite toy is my kite. It’s orange and purple. It’s got a long tail.',Mia:'Hi, my name is Mia. I’m six. My favorite toy is my doll. It’s got long brown hair and a pink dress.'};
  state.prepTab='video';state.showTexts=[];state.vocabTab=0;state.vocabGame=null;
  const $=s=>document.querySelector(s);
  const reader=()=>hooks.mode()==='reader';
  const say=text=>hooks.say(text);
  const button=(label,action,attrs='',cls='soft-button')=>`<button class="${cls}" data-action="tb-${action}" ${attrs}>${label}</button>`;
  function persist(){try{localStorage.setItem('lumi-toy-room-day7-v1',JSON.stringify({opened:state.opened,heard:state.heard,matched:state.matched}));}catch{}}
  function childText(id){return window.LUMI_CONFIG?.toyChildTexts?.[id]||null;}
  function ready(){return children.every(c=>{const t=childText(c.id);return t&&typeof t.sentence==='string'&&t.sentence.trim().length>0&&Array.isArray(t.toys)&&t.toys.length>0&&t.toys.every(key=>toys.some(o=>o.key===key));});}
  function crop(key,context=false){const item=toys.find(t=>t.key===key);if(!item)return '';const [x,y,w,h]=context?item.context:item.box;return `<svg class="toy-photo" viewBox="${x} ${y} ${w} ${h}" overflow="hidden" aria-hidden="true"><image href="${image.url}" width="${image.width}" height="${image.height}"/></svg>`;}
  function avatar(id){
    const c=children.find(c=>c.id===id);let hair='';
    if(c.hairStyle==='short')hair='<path d="M46 79q-5-46 42-48 44-2 47 47-13-14-24-31-20 28-65 32"/>';
    if(c.hairStyle==='braids')hair='<path d="M43 86q-4-53 46-55 50-2 48 55l-17-29q-26 18-58 0z"/><path d="M48 74q-16 45 5 77l17-6q-21-32-5-68m56-3q21 45 2 77l-17-6q19-32 3-68"/>';
    if(c.hairStyle==='curly')hair='<path d="M43 79q-6-37 20-43 6-20 28-11 19-13 29 5 30 0 18 43-12-9-18-22-37 15-77 28"/><circle cx="49" cy="51" r="14"/><circle cx="73" cy="34" r="16"/><circle cx="101" cy="32" r="17"/><circle cx="125" cy="46" r="15"/>';
    if(c.hairStyle==='buns')hair='<circle cx="48" cy="43" r="20"/><circle cx="129" cy="43" r="20"/><path d="M44 83q-2-52 47-53 47 2 46 53-16-7-28-29-20 19-65 29"/>';
    return `<svg class="toy-child-avatar" viewBox="0 0 180 180" aria-hidden="true"><circle cx="90" cy="90" r="85" fill="#f6e6c6"/><path d="M32 180q0-54 56-54 58 0 60 54" fill="${c.shirt}"/><path d="M77 119h25v28q-12 15-25 0" fill="${c.skin}"/><g fill="${c.hair}">${hair}</g><ellipse cx="45" cy="87" rx="9" ry="13" fill="${c.skin}"/><ellipse cx="135" cy="87" rx="9" ry="13" fill="${c.skin}"/><ellipse cx="90" cy="87" rx="43" ry="51" fill="${c.skin}"/><g fill="${c.hair}">${hair}</g><ellipse cx="73" cy="89" rx="4" ry="5" fill="#3e3833"/><ellipse cx="108" cy="89" rx="4" ry="5" fill="#3e3833"/><circle cx="72" cy="87" r="1.3" fill="white"/><circle cx="107" cy="87" r="1.3" fill="white"/><path d="M87 97q5 6 9-1" fill="none" stroke="#b77e62" stroke-width="2.5" stroke-linecap="round"/><path d="M76 112q14 13 28 0" fill="#fff8e9" stroke="#a26457" stroke-width="2.5" stroke-linecap="round"/><circle cx="62" cy="104" r="8" fill="#e99e8d" opacity=".45"/><circle cx="119" cy="104" r="8" fill="#e99e8d" opacity=".45"/><path d="M48 173q41-10 83 0" stroke="#fff8e9" stroke-width="4" opacity=".3" fill="none"/></svg>`;
  }
  function boxArt(){return `<svg class="toy-box-art" viewBox="0 0 560 330" aria-hidden="true"><defs><linearGradient id="toy-box-wood" x2=".7" y2="1"><stop stop-color="#e8bb7a"/><stop offset="1" stop-color="#b87c45"/></linearGradient></defs><ellipse cx="280" cy="302" rx="224" ry="18" fill="#9c734a" opacity=".16"/><path d="M86 135h388v151H86z" fill="url(#toy-box-wood)" stroke="#926039" stroke-width="6"/><path d="M105 164h351M105 207h351M105 250h351" stroke="#96613b" stroke-width="3" opacity=".4"/><path d="M122 153v118m313-118v118" stroke="#f4d5a0" stroke-width="16"/><path d="M278 175l13 26 29 4-21 20 5 29-26-14-26 14 5-29-21-20 29-4z" fill="#f8dea0" stroke="#a8773d" stroke-width="3"/><g class="toy-box-lid"><path d="M79 101h402v43H79z" fill="#e2b373" stroke="#926039" stroke-width="6"/><path d="M79 102l25-36h352l25 36z" fill="#f0c98e" stroke="#926039" stroke-width="5"/><path d="M250 67h55v76h-55z" fill="#b73d4b"/><path d="M278 65q-86-48-73-9 17 36 73 9 71 27 77-9 5-39-77 9" fill="#c54b56" stroke="#982d3d" stroke-width="5"/><circle cx="278" cy="65" r="14" fill="#df7475"/></g></svg>`;}
  function prepArt(prep){const dot=(x,y)=>`<circle cx="${x}" cy="${y}" r="15" fill="#5697b8" stroke="#38657f" stroke-width="2"/>`,box=(x,y,w=63,h=61)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="#dfbb83" stroke="#a08051" stroke-width="3"/>`;
    const art=prep==='on'?box(64,65)+dot(96,43):prep==='in'?box(64,36)+dot(96,67):prep==='under'?box(64,21)+dot(96,108):prep==='next to'?box(36,47)+dot(135,91):box(21,42,44,70)+box(132,42,44,70)+dot(99,80);
    return `<svg class="prep-picture" viewBox="0 0 200 145" aria-hidden="true">${art}</svg>`;}
  function cancel(){drawSequence++;if(resizeObserver)resizeObserver.disconnect();resizeObserver=null;}
  function reset(){cancel();state.page=0;state.selected=null;state.wrong=null;state.message='';state.feedback='';}
  function render(){
    cancel();
    $('#app').innerHTML=`<div class="day-layout toy-day">${hooks.prefix()}<div class="page-tabs" role="group" aria-label="Two pages">${button('1 · Toy Box','page','data-page="0" aria-pressed="'+(state.page===0)+'"',state.page===0?'secondary':'soft-button')}${button('2 · Prepositions','page','data-page="1" aria-pressed="'+(state.page===1)+'"',state.page===1?'secondary':'soft-button')}</div><div class="mode-switch" role="group" aria-label="Choose how to play">${hooks.modeButtons()}</div>${state.page===0?boxHTML():matchingHTML()}</div>`;
    state.justOpened=false;
    if(state.page===1&&state.prepTab==='match'&&ready())scheduleLinks();
  }
  function boxHTML(){return `<section class="toy-box-section"><div class="toy-box-intro"><h2>What is in the toy box?</h2></div><button class="toy-box-button ${state.opened?'opened':''}" data-action="tb-open" aria-label="Open the toy box" aria-expanded="${state.opened}">${boxArt()}<span>${state.opened?'My toy box':'Open!'}</span></button>${state.opened?`<div class="toy-learning-grid">${toys.map(t=>`<button class="toy-learning-card ${state.heard.includes(t.key)?'heard':''}" data-action="tb-word" data-toy="${t.key}" aria-label="Listen: ${t.label}">${crop(t.key)}${reader()?`<span class="en-word">${t.label}</span>`:'<span>🔊</span>'}${state.heard.includes(t.key)?'<span class="toy-heard-tick">✓</span>':''}</button>`).join('')}</div><nav class="activity-nav">${['Listen and say','Find the toy','Find the pairs'].map((name,i)=>button(name,'vocab-tab',`data-tab="${i}"`,'activity-tab '+(state.vocabTab===i?'selected':''))).join('')}</nav>${vocabHTML()}`:''}<div class="page-bottom">${button('Prepositions →','page','data-page="1"','primary')}</div></section>`;}
  function matchingHTML(){
    const configured=ready(),nav=`<div class="compact-toy-tabs">${button('Watch and learn','prep-tab','data-tab="video"',state.prepTab==='video'?'secondary':'soft-button')}${button('Listen and match','prep-tab','data-tab="match"',state.prepTab==='match'?'secondary':'soft-button')}</div>`;
    if(state.prepTab!=='match')return `${nav}<section class="compact-prepositions"><div>${hooks.media?.(window.LUMI_CONFIG?.prepositionsVideo,'Lumi explains prepositions')||''}</div><aside><h2>Where is it?</h2><div class="preposition-cards">${['in','on','under','next to','between'].map(prep=>`<button data-action="tb-prep" data-prep="${prep}" aria-label="Listen: ${prep}">${prepArt(prep)}${reader()?`<span>${prep}</span>`:'<span>🔊</span>'}</button>`).join('')}</div></aside></section><div class="page-bottom">${button('Listen and match →','prep-tab','data-tab="match"','primary')}</div>`;
    return `${nav}<section class="toy-room-game"><h2>Listen and match</h2><div class="toy-match-layout" id="toy-match-board"><svg id="toy-match-lines" class="toy-match-lines" aria-hidden="true"></svg><div class="toy-picture-column"><div class="toy-room-explore"><img class="toy-room-picture" src="${image.url}" alt="A winter bedroom with six toys."/>${toys.map(t=>{const [x,y,w,h]=t.box,owner=state.matched.find(id=>childText(id)?.toys.includes(t.key));return `<button class="toy-room-hotspot ${state.location===t.key?'selected':''} ${owner?'matched':''}" data-action="tb-location" data-toy="${t.key}" data-room-toy="${t.key}" style="left:${(x+w/2)/image.width*100}%;top:${(y+h/2)/image.height*100}%;width:max(${w/image.width*100}%,44px);height:max(${h/image.height*100}%,44px)" aria-label="${t.label}">${owner?`<span class="toy-owner-label">${owner} ✓</span>`:''}</button>`;}).join('')}</div><p class="toy-match-feedback feedback ${state.feedback}" role="status">${esc(state.message||'')}</p></div><aside class="toy-children" aria-label="Listen to the children">${children.map(c=>`<article class="toy-child-card ${state.selected===c.id?'selected':''} ${state.matched.includes(c.id)?'matched':''}" data-child-card="${c.id}"><button class="toy-child-listen" data-action="tb-child" data-child="${c.id}" aria-label="Listen to ${c.id}">${avatar(c.id)}<span>${c.id} 🔊${state.matched.includes(c.id)?' ✓':''}</span></button>${button(state.showTexts.includes(c.id)?'Hide text':'Text','text',`data-child="${c.id}"`,'text-button')}${state.showTexts.includes(c.id)?`<p class="toy-transcript">${esc(transcripts[c.id])}</p>`:''}</article>`).join('')}</aside></div>${configured?`<p class="game-counter">${state.matched.length} / 4</p><div class="day-completion">${hooks.completeButton(complete())}</div>`:''}<details class="toy-own-speaking" ${window.LUMI_EARLY_RECORDER?.expanded?'open':''}><summary>My favourite toy</summary><p>My favourite toy is my… It’s…</p>${button('🔊 Listen','my-toy-model')}${window.LUMI_EARLY_RECORDER?.html()||''}</details><div class="page-bottom">${button('Back to my toy box','page','data-page="0"')}</div></section>`;
  }
  function vocabHTML(){
    if(state.vocabTab===0)return '';const g=state.vocabGame||(state.vocabGame=state.vocabTab===1?{type:'quiz',order:shuffle(toys.map(t=>t.key)),index:0,answered:false,picked:null,finished:false}:{type:'pairs',cards:shuffle(toys.flatMap(t=>[{id:t.key+'-sound',key:t.key,type:'sound'},{id:t.key+'-picture',key:t.key,type:'picture'}])),selected:[],matched:[],finished:false});
    if(g.finished)return `<section class="play-area"><h3>Great job!</h3>${button('Play again','vocab-restart','','primary')}</section>`;
    if(g.type==='quiz')return `<section class="play-area"><h3>Find the toy</h3>${button('🔊 Listen','vocab-question','','question-button')}<div class="toy-vocab-choices">${toys.map(t=>`<button class="choice ${g.picked===t.key?(g.answered?'correct':'wrong'):''}" data-action="tb-vocab-answer" data-toy="${t.key}" aria-label="${t.label}" ${g.answered?'disabled':''}>${crop(t.key)}${reader()?`<span>${t.label}</span>`:''}</button>`).join('')}</div><p class="feedback">${g.answered?'Hooray! Correct!':g.picked?'Try again.':''}</p>${g.answered?button('Next','vocab-next','','primary'):''}</section>`;
    return `<section class="play-area"><h3>Find the pairs</h3><div class="toy-vocab-pairs">${g.cards.map(card=>`<button class="pair-card ${g.selected.includes(card.id)?'selected':''} ${g.matched.includes(card.key)?'matched':''}" data-action="tb-vocab-pair" data-id="${card.id}" aria-label="${card.type==='sound'?'Listen to a toy':card.key}" ${g.matched.includes(card.key)?'disabled':''}>${card.type==='picture'?crop(card.key):reader()?toys.find(t=>t.key===card.key).label:'🔊'}</button>`).join('')}</div><p class="feedback">${g.message||''}</p></section>`;
  }
  function vocabHandle(action,data){
    if(action==='tb-vocab-tab'){state.vocabTab=Number(data.tab);state.vocabGame=null;render();return;}
    if(action==='tb-vocab-restart'){state.vocabGame=null;render();return;}const g=state.vocabGame;if(!g||g.finished)return;
    if(action==='tb-vocab-question'&&g.type==='quiz')say('Find the '+toys.find(t=>t.key===g.order[g.index]).label+'!');
    if(action==='tb-vocab-answer'&&g.type==='quiz'&&!g.answered){g.picked=data.toy;g.answered=data.toy===g.order[g.index];render();say(g.answered?'Hooray! Correct!':'Try again.');}
    if(action==='tb-vocab-next'&&g.type==='quiz'&&g.answered){g.index++;g.answered=false;g.picked=null;if(g.index===6){g.finished=true;hooks.markGame(2);}render();}
    if(action==='tb-vocab-pair'&&g.type==='pairs'){const card=g.cards.find(c=>c.id===data.id);if(!card||g.matched.includes(card.key)||g.selected.includes(card.id))return;if(card.type==='sound')say(toys.find(t=>t.key===card.key).label);g.selected.push(card.id);if(g.selected.length===2){const [a,b]=g.selected.map(id=>g.cards.find(c=>c.id===id));if(a.key===b.key&&a.type!==b.type){g.matched.push(a.key);g.message='Hooray!';if(g.matched.length===6){g.finished=true;hooks.markGame(3);}}else g.message='Try again.';g.selected=[];}render();}
  }
  function sentenceCard(id){
    const text=childText(id),matched=state.matched.includes(id);
    return `<div class="toy-sentence-wrap ${matched?'matched':''} ${state.wrong===id?'wrong':''}" data-sentence-card="${id}"><button class="toy-sentence-card" data-action="tb-match" data-card="${id}" aria-label="${esc(text.sentence)}" ${matched?'disabled':''}><span class="toy-context-pictures">${text.toys.map(key=>crop(key,true)).join('')}</span>${reader()?`<span class="toy-sentence">${esc(text.sentence)}</span>`:'<span class="sr-only">'+esc(text.sentence)+'</span>'}${matched?'<span class="pair-check" aria-hidden="true">✓</span>':''}</button>${button('🔊','sentence-audio',`data-card="${id}" aria-label="Listen to the sentence"`,'toy-sentence-audio')}</div>`;
  }
  function listenChild(id){const c=children.find(c=>c.id===id);if(!c)return;if(hooks.playRecorded)hooks.playRecorded(c.audio);}
  function match(card){
    if(!ready()||state.matched.includes(card))return;
    if(!state.selected){state.message='Tap a friend and listen first.';state.feedback='';render();say('Listen to a friend first.');return;}
    if(card!==state.selected){state.wrong=card;state.message='Try again. Listen carefully!';state.feedback='try';render();return;}
    state.matched.push(card);state.selected=null;state.wrong=null;state.message='Hooray! You found a pair!';state.feedback='good';persist();if(state.matched.length===4)hooks.markGame(1);render();say('Hooray! '+childText(card).sentence);
  }
  function complete(){return ready()&&state.heard.length===6&&state.matched.length===4;}
  function drawLinks(){
    const board=$('#toy-match-board'),layer=$('#toy-match-lines');if(!board||!layer||typeof board.getBoundingClientRect!=='function')return;const bounds=board.getBoundingClientRect();layer.setAttribute('viewBox',`0 0 ${bounds.width} ${bounds.height}`);
    layer.innerHTML=state.matched.map(id=>{const toy=childText(id)?.toys[0],a=document.querySelector(`[data-child-card="${id}"]`),b=document.querySelector(`[data-room-toy="${toy}"]`);if(!a||!b||!a.getBoundingClientRect||!b.getBoundingClientRect)return '';const from=a.getBoundingClientRect(),to=b.getBoundingClientRect(),x1=from.left-bounds.left,y1=from.top+from.height/2-bounds.top,x2=to.left+to.width/2-bounds.left,y2=to.top+to.height/2-bounds.top;return `<path d="M${x1} ${y1}Q${(x1+x2)/2} ${y1} ${x2} ${y2}" stroke="#568d7a" stroke-width="2.5" fill="none" stroke-dasharray="5 5"/>`;}).join('');
  }
  function scheduleLinks(){const seq=drawSequence;if(typeof requestAnimationFrame==='function')requestAnimationFrame(()=>{if(seq===drawSequence)drawLinks();});if(typeof ResizeObserver==='function'){resizeObserver=new ResizeObserver(drawLinks);const board=$('#toy-match-board');if(board)resizeObserver.observe(board);}}
  function handle(action,data){
    if(!action.startsWith('tb-'))return false;
    if(action.startsWith('tb-vocab-')){vocabHandle(action,data);return true;}
    if(action==='tb-prep-tab'){hooks.stop();state.prepTab=data.tab==='match'?'match':'video';render();return true;}
    if(action==='tb-text'){if(children.some(c=>c.id===data.child)){state.showTexts=state.showTexts.includes(data.child)?state.showTexts.filter(id=>id!==data.child):[...state.showTexts,data.child];render();}return true;}
    if(action==='tb-my-toy-model'){say('My favourite toy is my teddy bear. It’s brown. What about you?');return true;}
    if(action==='tb-page'){window.LUMI_EARLY_RECORDER?.cancel();hooks.stop();state.page=Number(data.page)===1?1:0;state.selected=null;state.wrong=null;state.message='';state.feedback='';render();window.scrollTo({top:0});}
    else if(action==='tb-open'){state.justOpened=!state.opened;state.opened=true;persist();render();say('Look! Six toys! Tap a toy.');}
    else if(action==='tb-word'){if(!state.opened)return true;const t=toys.find(t=>t.key===data.toy);if(t){if(!state.heard.includes(t.key))state.heard.push(t.key);persist();if(state.heard.length===6)hooks.markGame(0);render();say(t.label);}}
    else if(action==='tb-prep')say(data.prep);
    else if(action==='tb-child'){state.prepTab='match';if(!children.some(c=>c.id===data.child))return true;if(!state.matched.includes(data.child)){state.selected=data.child;state.wrong=null;state.message='Listen. Tap the toy in the room.';state.feedback='';render();}listenChild(data.child);}
    else if(action==='tb-match')match(data.card);
    else if(action==='tb-sentence-audio'){const text=childText(data.card);if(text)say(text.sentence);}
    else if(action==='tb-location'){const t=toys.find(t=>t.key===data.toy);if(t){state.location=t.key;if(state.selected&&ready()){if(childText(state.selected).toys.includes(t.key))match(state.selected);else{state.wrong=t.key;state.message='Try again. Listen to your friend.';state.feedback='try';render();say('Try again.');}}else{render();say(t.sentence);}}}
    else if(action==='tb-location-repeat'){const t=toys.find(t=>t.key===state.location);if(t)say(t.sentence);}
    return true;
  }
  window.addEventListener('resize',()=>{if(hooks?.active()&&state.page===1)drawLinks();});
  window.LUMI_TOYS={configure:value=>{hooks=value;},reset,cancel,resetGame:()=>{state.selected=null;state.wrong=null;state.message='';state.feedback='';},render,handle,complete,boxArt,
    state,toys,children,ready,image,drawLinks};
})();
