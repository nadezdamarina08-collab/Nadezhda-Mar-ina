(() => {
  'use strict';
  const places=[
    {key:'swing',label:'swing',box:[115,165,295,420],point:[265,450]},
    {key:'slide',label:'slide',box:[930,135,365,425],point:[1120,370]},
    {key:'sandpit',label:'sandpit',box:[640,635,470,230],point:[874,785]},
    {key:'seesaw',label:'seesaw',box:[125,610,445,205],point:[348,733]}
  ];
  const actions=[
    {key:'bike',words:'ride a bike',phrase:'I can ride a bike.',pronoun:'He',box:[455,375,340,255]},
    {key:'kite',words:'fly a kite',phrase:'I can fly a kite.',pronoun:'He',box:[700,55,180,285]},
    {key:'ball',words:'play with a ball',phrase:'I can play with a ball.',pronoun:'She',box:[1190,600,180,210]},
    {key:'slide',words:'go down the slide',phrase:'I can go down the slide.',pronoun:'She',box:[930,135,365,425]},
    {key:'swing',words:'swing',phrase:'I can swing.',pronoun:'She',box:[115,165,295,420]},
    {key:'jump',words:'jump',phrase:'I can jump.',pronoun:'He',box:[420,275,115,190]},
    {key:'sandpit',words:'play in the sandpit',phrase:'I can play in the sandpit.',pronoun:'She',box:[640,635,470,230]}
  ];
  const tasks=[
    {toy:'teddy',place:'swing',phrase:'Put the teddy bear on the swing.'},
    {toy:'ball',place:'sandpit',phrase:'Put the ball in the sandpit.'},
    {toy:'kite',place:'slide',phrase:'Put the kite next to the slide.'}
  ];
  const toyPositions={teddy:[265,427,100,100],ball:[747,768,70,70],kite:[1325,458,65,105]};
  const esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const shuffle=values=>{const a=[...values];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
  let saved={};try{saved=JSON.parse(localStorage.getItem('lumi-winter-playground-day8-v1')||'{}')||{};}catch{}
  const validList=(value,allowed)=>Array.isArray(value)?[...new Set(value.filter(v=>allowed.includes(v)))]:[];
  const state={page:0,tab:'actions',motion:'none',
    heard:validList(saved.heard,places.map(p=>p.key)),placeFound:validList(saved.placeFound,places.map(p=>p.key)),
    actionsDone:validList(saved.actionsDone,actions.map(a=>a.key)),placed:validList(saved.placed,[0,1,2]),
    quiz:null,actionGame:null,selectedToy:null,taskIndex:0,placementResult:false,message:'',feedback:''};
  state.taskIndex=Math.min(state.placed.length,2);
  state.lumiPosition=[700,860];state.lumiFrom=[700,860];state.lumiWalking=false;state.lumiNo=false;
  const lumiStops={swing:[410,590],slide:[1240,590],sandpit:[1130,850],seesaw:[580,820],bike:[770,620],kite:[880,460],ball:[1250,850],jump:[570,520]};
  let hooks,drag=null,suppressClickUntil=0;
  const $=s=>document.querySelector(s);
  const reader=()=>hooks.mode()==='reader';
  const say=text=>hooks.say(text);
  const button=(label,action,attrs='',cls='soft-button')=>`<button class="${cls}" data-action="pg-${action}" ${attrs}>${label}</button>`;
  function persist(){try{localStorage.setItem('lumi-winter-playground-day8-v1',JSON.stringify({heard:state.heard,placeFound:state.placeFound,actionsDone:state.actionsDone,placed:state.placed}));}catch{}}
  function cancel(){if(drag?.ghost)drag.ghost.remove();drag=null;}
  function reset(){cancel();state.page=0;state.motion='none';state.lumiPosition=[700,860];state.lumiFrom=[700,860];state.lumiWalking=false;state.lumiNo=false;state.message='';state.feedback='';state.quiz=null;state.selectedToy=null;}
  function resetGame(){cancel();state.selectedToy=null;state.message='';state.feedback='';}
  function crop(box,motion='none'){
    if(motion==='none')return `<svg class="pg-scene pg-crop" viewBox="${box.join(' ')}" overflow="hidden" aria-hidden="true"><image href="assets/playground/playground.svg" width="1400" height="900"/></svg>`;
    return window.LUMI_PLAYGROUND_SCENE(motion).replace('viewBox="0 0 1400 900"',`viewBox="${box.join(' ')}"`).replace('role="img"','aria-hidden="true"');
  }
  function toyArt(key){
    if(key==='teddy')return '<svg class="pg-toy-art" viewBox="0 0 130 140" aria-hidden="true"><ellipse cx="65" cy="88" rx="34" ry="38" fill="#bf8d5f" stroke="#8e6342" stroke-width="3"/><circle cx="37" cy="31" r="15" fill="#c89564"/><circle cx="94" cy="31" r="15" fill="#c89564"/><circle cx="65" cy="52" r="36" fill="#d1a071" stroke="#8e6342" stroke-width="3"/><ellipse cx="65" cy="64" rx="19" ry="13" fill="#edc99d"/><circle cx="52" cy="47" r="4" fill="#443a30"/><circle cx="79" cy="47" r="4" fill="#443a30"/><path d="M59 57q7-6 13 0-7 10-13 0" fill="#443a30"/><path d="M37 87l-19 18m76-18l19 18" stroke="#bf8d5f" stroke-width="20" stroke-linecap="round"/><ellipse cx="38" cy="124" rx="23" ry="14" fill="#dfb281"/><ellipse cx="92" cy="124" rx="23" ry="14" fill="#dfb281"/><path d="M35 84q30 13 59 0m-1 1v24" stroke="#c54756" stroke-width="12"/></svg>';
    if(key==='ball')return '<svg class="pg-toy-art" viewBox="0 0 130 140" aria-hidden="true"><circle cx="65" cy="70" r="50" fill="#ebc369" stroke="#8b7750" stroke-width="3"/><path d="M65 20q-47 20-45 55 21 42 45 45zm0 0q46 20 45 56-18 39-45 44z" fill="#5d9ebf"/><path d="M36 35q-15 10-19 25" fill="none" stroke="#fff7cf" stroke-width="7" stroke-linecap="round"/></svg>';
    return '<svg class="pg-toy-art" viewBox="0 0 130 140" aria-hidden="true"><path d="M59 8l49 43-37 54-48-46z" fill="#efaa58" stroke="#93699e" stroke-width="3"/><path d="M59 8l12 97-48-46z" fill="#a085bd"/><path d="M23 59l85-8M59 8l12 97" stroke="#e5c995" stroke-width="2"/><path d="M71 105q-25 12 0 22t0 12" fill="none" stroke="#d96c7c" stroke-width="5"/></svg>';
  }
  function sceneHTML(motion=state.motion,put=false){
    const added='';
    const actionMode=state.page===1&&state.tab==='actions'&&!put,clickable=state.page===0||put||actionMode,targets=actionMode?actions:places;
    const [x,y]=state.lumiPosition,[fx,fy]=state.lumiFrom;
    return `<div class="pg-winter-frame"><div class="pg-playground" id="pg-playground" data-action="pg-scene-miss">${window.LUMI_PLAYGROUND_SCENE(put?'put':motion)}${added}${clickable?targets.map(p=>{const beside=put&&p.key==='slide'&&tasks[state.taskIndex].toy==='kite',[tx,ty,w,h]=beside?[1275,350,110,225]:p.box;return `<button class="pg-equipment-target ${beside?'pg-next-to-spot':''} ${put&&state.placementResult&&tasks[state.taskIndex].place===p.key?'right-place':''}" data-action="pg-${put?'place-toy':actionMode?'action-answer':'place'}" ${actionMode?'data-key="'+p.key+'"':'data-place="'+p.key+'"'} ${put?'data-playground-drop="'+p.key+'"':''} style="left:${(tx+w/2)/14}%;top:${(ty+h/2)/9}%;width:max(${w/14}%,44px);height:max(${h/9}%,44px)" aria-label="${beside?'Next to the slide':p.label||p.phrase}"></button>`;}).join(''):''}<div class="pg-lumi-mover ${state.lumiWalking?'walking':''} ${state.lumiNo?'no':''}" style="--lumi-from-x:${fx/14}%;--lumi-from-y:${fy/9}%;--lumi-to-x:${x/14}%;--lumi-to-y:${y/9}%;left:${x/14}%;top:${y/9}%" aria-label="Lumi ${state.lumiNo?'shakes her head':state.lumiWalking?'walks to the right place':'is in the playground'}"><img class="pg-lumi-body" src="assets/lumi-hero.png" alt="Lumi">${state.lumiNo?'<img class="pg-lumi-head" src="assets/lumi-hero.png" alt="">':''}</div></div></div>`;
  }
  function moveLumi(key,correct=true){state.lumiFrom=[...state.lumiPosition];state.lumiNo=!correct;state.lumiWalking=correct;if(correct&&lumiStops[key])state.lumiPosition=[...lumiStops[key]];}
  function introHTML(){return '';}
  function render(){
    $('#app').innerHTML=`<div class="day-layout playground-day">${hooks.prefix()}${introHTML()}<div class="page-tabs" role="group" aria-label="Two pages">${button('1 · Our playground','page','data-page="0" aria-pressed="'+(state.page===0)+'"',state.page===0?'secondary':'soft-button')}${button('2 · I can play!','page','data-page="1" aria-pressed="'+(state.page===1)+'"',state.page===1?'secondary':'soft-button')}</div><div class="mode-switch" role="group" aria-label="Choose how to play">${hooks.modeButtons()}</div>${state.page===0?learnHTML():playHTML()}</div>`;
  }
  function learnHTML(){const q=state.quiz;return `<section class="pg-learning"><h2>Our winter playground</h2><div class="compact-pg-layout"><div>${sceneHTML()}</div><aside class="compact-pg-task"><div class="learning-shelf pg-place-cards">${places.map(p=>`<button class="word-card ${state.heard.includes(p.key)?'pg-heard':''} ${q?.picked===p.key?(q.answered?'correct':'wrong'):''}" data-action="pg-place" data-place="${p.key}" aria-label="${p.label}" ${q?.answered?'disabled':''}>${crop(p.box)}${reader()?`<span class="en-word">${p.label}</span>`:'<span>🔊</span>'}</button>`).join('')}</div><div class="pg-find-panel">${q?`<p class="game-counter">${q.index+1} / 4</p>${button('🔊 Listen','place-question','','question-button')}<p class="feedback ${q.answered?'good':q.picked?'try':''}">${q.answered?'Hooray! Correct!':q.picked?'Try again.':''}</p>${q.answered?button(q.index===3?'Done':'Next','place-next','','primary'):''}`:`${button('Find the places','start-place-quiz','','primary')}`}</div></aside></div><div class="page-bottom">${button('I can play! →','page','data-page="1"','primary')}</div></section>`;}
  function choosePlace(key){
    if(!places.some(p=>p.key===key))return;
    const q=state.quiz;
    if(q){if(q.answered)return;q.picked=key;q.answered=key===q.order[q.index];moveLumi(key,q.answered);if(q.answered){state.motion=key;if(!state.placeFound.includes(key))state.placeFound.push(key);if(!state.heard.includes(key))state.heard.push(key);persist();if(state.heard.length===4)hooks.markGame(0);}render();say(q.answered?'Great job! '+key+'!':'Try again!');return;}
    if(!state.heard.includes(key))state.heard.push(key);moveLumi(key,true);state.motion=key;persist();if(state.heard.length===4)hooks.markGame(0);render();say(key);
  }
  function startActions(){
    const order=shuffle(actions.map(a=>a.key));
    state.actionGame={order,index:0,options:[],picked:null,answered:false,finished:false};setActionOptions();
  }
  function setActionOptions(){const g=state.actionGame,target=g.order[g.index];g.options=shuffle([target,...shuffle(actions.filter(a=>a.key!==target).map(a=>a.key)).slice(0,2)]);}
  function currentAction(){return actions.find(a=>a.key===state.actionGame.order[state.actionGame.index]);}
  function playHTML(){return `<div class="pg-stage-tabs">${button(`I can play · ${state.actionsDone.length}/7`,'tab','data-tab="actions"',state.tab==='actions'?'secondary':'soft-button')}${button('Jingle Bells','tab','data-tab="song"',state.tab==='song'?'secondary':'soft-button')}</div>${state.tab==='song'?`<div class="compact-song-actions"><section>${hooks.media?.(window.LUMI_CONFIG?.jingleActionsVideo,'Jingle Bells: jump and dance')||''}</section><aside><h2>Move and sing!</h2><p>Jump. Dance. Sing!</p>${button('Back to our playground','tab','data-tab="actions"','primary')}</aside></div>`:state.tab==='actions'?actionHTML():placementHTML()}<div class="day-completion">${hooks.completeButton(complete())}</div>`;}
  function actionArt(a){return ['bike','kite','ball','jump'].includes(a.key)?window.LUMI_TRIAL_ART(a.key):crop(a.box);}
  function actionHTML(){
    if(!state.actionGame)startActions();const g=state.actionGame;
    if(g.finished)return `<section class="pg-action-finish"><h2>Great job!</h2><div class="compact-pg-layout"><div>${sceneHTML()}</div><aside class="compact-pg-task"><div class="pg-action-gallery">${actions.map(a=>`<button class="pg-action-tile" data-action="pg-watch" data-key="${a.key}" aria-label="${a.phrase}">${actionArt(a)}${reader()?`<span>${a.phrase}</span>`:'🔊'}</button>`).join('')}</div>${button('Sing and move!','tab','data-tab="song"','primary')}</aside></div></section>`;
    const a=currentAction();return `<section class="pg-action-game"><h2>What can you do?</h2><div class="compact-pg-layout"><div>${sceneHTML(g.answered?a.key:'none')}</div><aside class="compact-pg-task"><p class="game-counter">${g.index+1} / 7</p>${button('🔊 Listen','action-question','','question-button')}${reader()?`<p class="pg-action-prompt">${a.phrase}</p>`:''}<div class="pg-action-choices">${g.options.map(key=>{const option=actions.find(a=>a.key===key);return `<button class="choice pg-action-choice ${g.picked===key?(g.answered?'correct':'wrong'):''}" data-action="pg-action-answer" data-key="${key}" aria-label="${option.phrase}" ${g.answered?'disabled':''}>${actionArt(option)}${reader()?`<span>${option.phrase}</span>`:''}</button>`;}).join('')}</div>${g.answered?`<div class="pg-repeat-panel">${button('🔊 Repeat','action-model')}${button(g.index===6?'Done':'Next','action-next','','primary')}<div class="pg-extra-language">${button('🔊 '+a.pronoun+' can…','third-person','','text-button')}${a.key==='slide'?button('🔊 I can slide!','short-slide','','text-button'):''}</div></div>`:`<p class="feedback">${g.picked?'Try again.':''}</p>`}</aside></div></section>`;
  }
  function actionAnswer(key){const g=state.actionGame;if(!g||g.finished||g.answered)return;g.picked=key;g.answered=key===currentAction().key;moveLumi(key,g.answered);if(g.answered){state.motion=key;if(!state.actionsDone.includes(key))state.actionsDone.push(key);persist();}render();say(g.answered?currentAction().phrase:'Try again!');}
  function nextAction(){const g=state.actionGame;if(!g?.answered)return;if(++g.index===g.order.length){g.finished=true;hooks.markGame(2);render();say('Great job!');return;}g.answered=false;g.picked=null;state.motion='none';setActionOptions();render();say(currentAction().phrase);}
  function placementHTML(){const all=state.placed.length===3,t=tasks[state.taskIndex];return `<section class="pg-placement"><h2>${all?'Three happy toys!':'Help the toys'}</h2><div class="compact-pg-layout"><div>${sceneHTML('put',true)}</div><aside class="compact-pg-task">${!all?button('🔊 Listen','task-question','','question-button'):''}${reader()&&!all?`<p class="pg-action-prompt">${t.phrase}</p>`:''}<div class="pg-toy-tray">${['teddy','ball','kite'].map(key=>`<button class="pg-toy-card ${state.selectedToy===key?'selected':''}" data-action="pg-select-toy" data-toy="${key}" data-playground-toy="${key}" draggable="false" aria-label="${key==='teddy'?'teddy bear':key}" ${state.placementResult||state.placed.some(i=>tasks[i].toy===key)?'disabled':''}>${toyArt(key)}${reader()?`<span>${key==='teddy'?'teddy bear':key}</span>`:''}</button>`).join('')}</div><p class="feedback ${state.feedback}">${esc(state.message)}</p>${state.placementResult&&!all?button('Next toy','task-next','','primary'):''}${all?button('🔊 Listen','placed-model','','question-button'):''}</aside></div></section>`;}
  function placeToy(place){
    if(state.placed.length===3||state.placementResult)return;
    if(!state.selectedToy){state.message='Choose a toy first!';state.feedback='';render();say('Choose a toy first!');return;}
    const t=tasks[state.taskIndex];
    if(state.selectedToy!==t.toy||place!==t.place){moveLumi(place,false);state.message='Try again. Listen to Lumi!';state.feedback='try';render();say(t.phrase);return;}
    moveLumi(place,true);state.placed.push(state.taskIndex);state.placementResult=true;state.message='Hooray! A lovely place to play!';state.feedback='good';state.selectedToy=null;persist();if(state.placed.length===3)hooks.markGame(3);render();say(t.toy==='teddy'?'The teddy bear is on the swing.':t.toy==='ball'?'The ball is in the sandpit.':'The kite is next to the slide.');
  }
  function complete(){return state.heard.length===4&&state.placeFound.length===4&&state.actionsDone.length===7;}
  function handle(action,data){
    if(!action.startsWith('pg-'))return false;
    if(Date.now()<suppressClickUntil&&['pg-select-toy','pg-place-toy'].includes(action))return true;
    if(action==='pg-scene-miss'){if(state.quiz&&!state.quiz.answered||state.page===1&&state.tab==='actions'&&!state.actionGame?.answered&&!state.actionGame?.finished||state.page===1&&state.tab==='toys'&&state.selectedToy){moveLumi('',false);render();say('Try again.');}return true;}
    if(action==='pg-page'){cancel();hooks.stop();state.page=Number(data.page)===1?1:0;state.message='';state.feedback='';state.selectedToy=null;render();window.scrollTo({top:0});}
    else if(action==='pg-place')choosePlace(data.place);
    else if(action==='pg-start-place-quiz'){state.quiz={order:shuffle(places.map(p=>p.key)),index:0,picked:null,answered:false};state.motion='none';render();say('Find the '+state.quiz.order[0]+'!');}
    else if(action==='pg-place-question'){if(state.quiz)say('Find the '+state.quiz.order[state.quiz.index]+'!');}
    else if(action==='pg-place-next'){const q=state.quiz;if(!q?.answered)return;if(++q.index===4){state.quiz=null;hooks.markGame(1);render();say('Great job!');}else{q.picked=null;q.answered=false;state.motion='none';render();say('Find the '+q.order[q.index]+'!');}}
    else if(action==='pg-tab'){cancel();hooks.stop();state.tab=data.tab==='song'?'song':'actions';state.message='';state.feedback='';state.selectedToy=null;render();if(state.tab==='actions'&&!state.actionGame.finished)say(currentAction().phrase);else if(state.tab==='toys'&&state.placed.length<3)say(tasks[state.taskIndex].phrase);}
    else if(action==='pg-action-question'||action==='pg-action-model')say(currentAction().phrase);
    else if(action==='pg-action-answer')actionAnswer(data.key);
    else if(action==='pg-action-next')nextAction();
    else if(action==='pg-third-person'){const a=currentAction();say(`${a.pronoun} can ${a.words}.`);}
    else if(action==='pg-short-slide')say('I can slide.');
    else if(action==='pg-watch'){const a=actions.find(a=>a.key===data.key);if(a){moveLumi(a.key,true);state.motion=a.key;render();say(a.phrase);}}
    else if(action==='pg-restart-actions'){startActions();render();say(currentAction().phrase);}
    else if(action==='pg-select-toy'){if(['teddy','ball','kite'].includes(data.toy)&&!state.placed.some(i=>tasks[i].toy===data.toy)){state.selectedToy=data.toy;state.message='Now choose its place.';state.feedback='';render();say(data.toy==='teddy'?'teddy bear':data.toy);}}
    else if(action==='pg-place-toy')placeToy(data.place);
    else if(action==='pg-task-question')say(tasks[state.taskIndex].phrase);
    else if(action==='pg-task-next'){if(state.placementResult&&state.placed.length<3){state.taskIndex=tasks.findIndex((_,i)=>!state.placed.includes(i));state.placementResult=false;state.message='';state.feedback='';render();say(tasks[state.taskIndex].phrase);}}
    else if(action==='pg-placed-model')say('The teddy bear is on the swing. The ball is in the sandpit. The kite is next to the slide.');
    return true;
  }
  function pointerDown(e){const el=e.target.closest?.('[data-playground-toy]');if(!el||el.disabled||!hooks?.active()||state.page!==1||state.tab!=='toys'||e.button!==undefined&&e.button!==0)return;cancel();drag={id:e.pointerId,key:el.dataset.playgroundToy,x:e.clientX,y:e.clientY,moved:false,ghost:null};el.setPointerCapture?.(e.pointerId);}
  function pointerMove(e){if(!drag||e.pointerId!==drag.id)return;if(!drag.moved&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<7)return;drag.moved=true;e.preventDefault();if(!drag.ghost){const node=document.createElement('div');node.className='pg-drag-ghost';node.innerHTML=toyArt(drag.key);document.body.append(node);drag.ghost=node;}drag.ghost.style.transform=`translate(${e.clientX-45}px,${e.clientY-45}px)`;if(window.scrollBy&&window.innerHeight){if(e.clientY>window.innerHeight-60)window.scrollBy(0,14);else if(e.clientY<65)window.scrollBy(0,-14);}}
  function pointerUp(e){if(!drag||e.pointerId!==drag.id)return;const pending=drag;if(pending.moved){const target=document.elementFromPoint?.(e.clientX,e.clientY)?.closest?.('[data-playground-drop]');state.selectedToy=pending.key;suppressClickUntil=Date.now()+300;if(target)placeToy(target.dataset.playgroundDrop);else render();}cancel();}
  document.addEventListener('pointerdown',pointerDown);document.addEventListener('pointermove',pointerMove,{passive:false});document.addEventListener('pointerup',pointerUp);document.addEventListener('pointercancel',cancel);
  document.addEventListener('animationend',event=>{if(event.animationName==='pg-lumi-travel'){state.lumiWalking=false;event.target.classList?.remove('walking');}if(event.animationName==='pg-lumi-head-no'){state.lumiNo=false;const parent=event.target.closest?.('.pg-lumi-mover');parent?.classList.remove('no');event.target.remove?.();}});
  window.LUMI_PLAYGROUND={configure:value=>{hooks=value;},cancel,reset,resetGame,render,handle,complete,crop,
    state,places,actions,tasks,toyPositions};
})();
