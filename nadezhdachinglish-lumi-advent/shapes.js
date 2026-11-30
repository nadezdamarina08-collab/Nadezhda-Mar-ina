(() => {
  'use strict';
  const shapes=['star','heart','circle','square','triangle'];
  const colours=[
    {key:'red',hex:'#e45c68'},{key:'blue',hex:'#559fdb'},{key:'green',hex:'#67ad7d'},
    {key:'yellow',hex:'#eec661'},{key:'pink',hex:'#ee9bb6'},{key:'purple',hex:'#ad94d7'},
    {key:'orange',hex:'#eea05e'},{key:'white',hex:'#f9f6e8'}
  ];
  const orders=[{shape:'heart',colour:'red'},{shape:'circle',colour:'blue'},{shape:'triangle',colour:'green'}];
  const roomTargets=[
    {shape:'star',object:'star toy',box:[107,162,134,124],point:[174,221],model:'A star toy! It looks like a star.'},
    {shape:'heart',object:'heart cushion',box:[875,246,177,135],point:[963,306],model:'A heart cushion! It looks like a heart.'},
    {shape:'circle',object:'ball',box:[851,541,170,170],point:[936,626],model:'A ball! The ball is round. It looks like a circle.'},
    {shape:'square',object:'square book',box:[190,532,162,164],point:[266,607],model:'A square book! Look at its square cover.'},
    {shape:'triangle',object:'teddy’s scarf',box:[523,513,122,111],point:[584,556],model:'Look at the teddy’s scarf! It looks like a triangle.'}
  ];
  const esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const shuffle=values=>{const a=[...values];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
  let saved={};try{saved=JSON.parse(localStorage.getItem('lumi-shapes-day6-v1')||'{}')||{};}catch{}
  const state={page:0,activity:0,game:null,tab:'maker',
    ordersDone:Array.isArray(saved.ordersDone)?[...new Set(saved.ordersDone.filter(n=>Number.isInteger(n)&&n>=0&&n<3))]:[],
    roomFound:Array.isArray(saved.roomFound)?[...new Set(saved.roomFound.filter(s=>shapes.includes(s)))]:[],
    orderIndex:0,shape:null,colour:null,result:null,message:'',feedback:'',gallery:[],
    roomIndex:0,roomWrong:null
  };
  state.orderIndex=Math.min(state.ordersDone.length,2);
  state.roomIndex=Math.max(0,roomTargets.findIndex(t=>!state.roomFound.includes(t.shape)));
  let hooks,svgId=0,drag=null,suppressClickUntil=0;
  const $=s=>document.querySelector(s);
  const reader=()=>hooks.mode()==='reader';
  const say=text=>hooks.say(text);
  const button=(label,action,attrs='',cls='soft-button')=>`<button class="${cls}" data-action="sg-${action}" ${attrs}>${label}</button>`;
  function persist(){try{localStorage.setItem('lumi-shapes-day6-v1',JSON.stringify({ordersDone:state.ordersDone,roomFound:state.roomFound}));}catch{}}
  function article(text){return /^[aeiou]/i.test(text)?'an':'a';}
  function model(shape,colour){return `It’s ${article(colour)} ${colour} ${shape}!`;}
  function orderPrompt(){const o=orders[state.orderIndex];return `Make ${article(o.colour)} ${o.colour} ${o.shape}!`;}
  function geometry(key){
    if(key==='star')return '<path d="M90 13l20 42 47 7-34 32 8 47-41-22-42 22 8-47-34-32 47-7z"/>';
    if(key==='heart')return '<path d="M90 139C35 108 10 72 28 43c16-25 46-20 62 2 16-22 46-27 62-2 18 29-7 65-62 96z"/>';
    if(key==='circle')return '<circle cx="90" cy="80" r="59"/>';
    if(key==='square')return '<rect x="34" y="24" width="112" height="112" rx="3"/>';
    return '<path d="M90 15l69 124H21z"/>';
  }
  function art(key,colour='#74a8d1',gel=false,outline=false){
    const id='shape-gel-'+svgId++;
    return `<svg class="shape-art ${gel?'gel-art':''}" viewBox="0 0 180 160" aria-hidden="true"><defs><linearGradient id="${id}" x1=".15" y1="0" x2=".8" y2="1"><stop stop-color="${colour}" stop-opacity=".35"/><stop offset=".38" stop-color="${colour}" stop-opacity=".88"/><stop offset="1" stop-color="${colour}"/></linearGradient></defs><g fill="${outline?'#fff9ee':gel?'url(#'+id+')':colour}" stroke="${outline?'#a99a7a':'#40685c'}" stroke-width="${outline?3:2.5}" stroke-opacity="${outline?1:.55}" stroke-linejoin="round" ${outline?'stroke-dasharray="6 5"':''}>${geometry(key)}</g>${gel?`<g transform="translate(18 12) scale(.72)" fill="none" stroke="#fff" stroke-width="5" stroke-opacity=".6" stroke-linejoin="round">${geometry(key)}</g><ellipse cx="63" cy="53" rx="12" ry="7" fill="white" opacity=".7"/><circle cx="117" cy="111" r="4" fill="white" opacity=".55"/>`:''}</svg>`;
  }
  function cancel(){if(drag?.ghost)drag.ghost.remove();drag=null;}
  function reset(){cancel();state.page=0;state.activity=0;state.game=null;state.message='';state.feedback='';state.result=null;}
  function resetGame(){cancel();state.game=null;}
  function initGame(){
    if(state.activity===0)return{type:'words',index:0,finished:false};
    if(state.activity===1)return{type:'bubbles',order:shuffle(shapes),options:shuffle(shapes),index:0,picked:null,answered:false,finished:false};
    return{type:'moulds',pieces:shuffle(shapes),moulds:shuffle(shapes),selected:null,matched:[],wrong:null,finished:false};
  }
  function pageButtons(){return `<div class="page-tabs" role="group" aria-label="Two pages">${button('1 · Learn the shapes','page','data-page="0" aria-pressed="'+(state.page===0)+'"',state.page===0?'secondary':'soft-button')}${button('2 · Make and find','page','data-page="1" aria-pressed="'+(state.page===1)+'"',state.page===1?'secondary':'soft-button')}</div>`;}
  function render(){
    $('#app').innerHTML=`<div class="day-layout shape-day">${hooks.prefix()}${pageButtons()}<div class="mode-switch" role="group" aria-label="Choose how to play">${hooks.modeButtons()}</div>${state.page===0?lessonHTML():playHTML()}</div>`;
    if(state.page===0)renderGame();
  }
  function lessonHTML(){
    const names=['Listen and say','Pop a shape','Find the mould'];
    return `<div class="compact-shape-intro"><section class="compact-shape-video">${hooks.media?.(window.LUMI_CONFIG?.shapesVideo,"Learn the shapes")||''}</section><div class="learning-shelf shape-shelf" aria-label="Five shapes">${shapes.map((s,i)=>`<button class="word-card" data-action="sg-word" data-shape="${s}" aria-label="Listen: ${s}"><span class="sound-badge" aria-hidden="true">♪</span>${art(s,colours[i].hex)}${reader()?`<span class="en-word">${s}</span>`:'<span aria-hidden="true">🔊</span>'}</button>`).join('')}</div></div><nav class="activity-nav" aria-label="Three games">${names.map((n,i)=>button(`${hooks.gameDone(i)?'★ ':''}${n}`,'activity',`data-game="${i}" aria-pressed="${state.activity===i}"`,'activity-tab '+(state.activity===i?'selected':''))).join('')}</nav><section id="shape-play-area" class="play-area" aria-label="Shape game"></section><div class="page-bottom">${button('Let’s make some figures!','page','data-page="1"','primary')}</div>`;
  }
  function finishGame(){state.game.finished=true;hooks.markGame(state.activity);render();hooks.celebrate();}
  function renderGame(){
    const area=$('#shape-play-area');if(!area)return;const g=state.game||(state.game=initGame());
    if(g.finished){area.innerHTML=`<div class="reward"><span class="reward-icon" aria-hidden="true">🌟</span><h2>Great job!</h2><p>You know your shapes!</p><div class="button-row">${button('Play again','restart')}${state.activity<2?button('Next game','activity',`data-game="${state.activity+1}"`,'primary'):button('Let’s make figures!','page','data-page="1"','primary')}</div></div>`;return;}
    if(g.type==='words'){
      const s=shapes[g.index];area.innerHTML=`<p class="game-counter">Word ${g.index+1} of 5</p><h2>Listen and say</h2><p>Tap the shape. Listen. Say its name!</p><button class="lesson-card" data-action="sg-word" data-shape="${s}" aria-label="Listen: ${s}">${art(s,colours[g.index].hex)}${reader()?`<div class="big-word">${s}</div>`:''}<span>🔊 Listen</span></button><div>${button('I said it!','word-next','','primary')}</div>`;
    }else if(g.type==='bubbles'){
      area.innerHTML=`<p class="game-counter">Round ${g.index+1} of 5</p><h2>Pop a shape!</h2><p>Listen to Lumi. Tap the right bubble.</p>${button('🔊 Listen','bubble-listen','','question-button')}<div class="shape-bubble-field">${g.options.map((s,i)=>`<button class="shape-bubble ${g.picked===s?(g.answered?'popped':'bubble-wrong'):''}" data-action="sg-pop" data-shape="${s}" style="--drift-delay:-${i*.8}s" aria-label="${s}" ${g.answered?'disabled':''}><span class="bubble-glass">${art(s,colours[(i+g.index)%colours.length].hex)}</span>${reader()?`<span class="bubble-label">${s}</span>`:''}${g.answered&&g.picked===s?'<span class="bubble-pop-mark" aria-hidden="true">✨</span>':''}</button>`).join('')}</div><div class="feedback ${g.answered?'good':g.picked?'try':''}" role="status">${g.answered?'Pop! Great job!':g.picked?'Try again. Listen to Lumi!':'&nbsp;'}</div>${g.answered?button('Next','bubble-next','','primary'):''}`;
    }else{
      area.innerHTML=`<p class="game-counter">Moulds: ${g.matched.length} / 5</p><h2>Find the mould</h2><p>Drag a shape to its mould. Or tap a shape, then tap its mould.</p><div class="shape-pieces">${g.pieces.map((s,i)=>`<button class="shape-piece ${g.selected===s?'selected':''}" data-action="sg-piece" data-shape="${s}" data-piece="${s}" draggable="false" aria-label="Choose ${s}" aria-pressed="${g.selected===s}" ${g.matched.includes(s)?'disabled':''}>${art(s,colours[i].hex)}${reader()?`<span>${s}</span>`:''}</button>`).join('')}</div><div class="shape-moulds">${g.moulds.map(s=>`<button class="shape-mould ${g.matched.includes(s)?'filled':''} ${g.wrong===s?'mould-wrong':''}" data-action="sg-drop" data-shape="${s}" data-mould="${s}" aria-label="${s} mould" ${g.matched.includes(s)?'disabled':''}>${art(s,g.matched.includes(s)?colours[g.pieces.indexOf(s)].hex:'#fff8ed',false,!g.matched.includes(s))}${reader()?`<span>${s}</span>`:''}</button>`).join('')}</div><div class="feedback ${g.wrong?'try':g.matched.length?'good':''}" role="status">${g.wrong?'Try another mould!':g.selected?'Now find its mould.':g.matched.length?'A perfect fit!':'Choose a shape to start.'}</div>`;
    }
  }
  function pop(shape){const g=state.game;if(!g||g.type!=='bubbles'||g.answered)return;g.picked=shape;g.answered=shape===g.order[g.index];renderGame();if(g.answered)hooks.celebrate();else say('Try again!');}
  function nextBubble(){const g=state.game;if(!g?.answered)return;if(++g.index===5){finishGame();return;}g.picked=null;g.answered=false;g.options=shuffle(shapes);renderGame();say('Find the '+g.order[g.index]+'!');}
  function drop(shape){
    const g=state.game;if(!g||g.type!=='moulds'||!g.selected||g.matched.includes(shape))return;
    if(g.selected!==shape){g.wrong=shape;renderGame();say('Try another mould!');return;}
    g.matched.push(shape);g.wrong=null;g.selected=null;
    if(g.matched.length===5){finishGame();return;}renderGame();hooks.celebrate();
  }
  function playHTML(){return `<div class="shape-stage-tabs" role="group" aria-label="Make and find">${button(`Lumi’s orders · ${state.ordersDone.length}/3`,'tab','data-tab="maker" aria-pressed="'+(state.tab==='maker')+'"',state.tab==='maker'?'secondary':'soft-button')}${button(`The toy room · ${state.roomFound.length}/5`,'tab','data-tab="room" aria-pressed="'+(state.tab==='room')+'"',state.tab==='room'?'secondary':'soft-button')}</div>${state.tab==='maker'?makerHTML():roomHTML()}<div class="day-completion">${hooks.completeButton(complete())}<p class="completion-note">${complete()?'Your new calendar picture is ready!':'Make three figures and find five shapes in the room.'}</p></div>`;}
  function makerHTML(){
    const free=state.ordersDone.length===3;
    return `<section class="gel-workshop" aria-labelledby="workshop-title"><div class="lumi-order"><img src="assets/lumi-hero.png" alt="Lumi"/><div><p class="eyebrow">${free?'Your own little workshop':'Order '+(state.orderIndex+1)+' of 3'}</p><h2 id="workshop-title">${free?'Make your own figure!':'A little figure for Lumi'}</h2><p>${free?'Choose any shape and colour. Make something lovely!':reader()?orderPrompt():'Listen to Lumi. Choose a shape and a colour.'}</p>${button('🔊 Listen to Lumi','order-listen','','question-button')}</div></div><div class="workshop-controls"><section><h3>Choose a shape</h3><div class="shape-choices">${shapes.map(s=>`<button class="shape-option ${state.shape===s?'selected':''}" data-action="sg-choose-shape" data-shape="${s}" aria-label="${s}" aria-pressed="${state.shape===s}" ${!free&&state.result?'disabled':''}>${art(s,'#7ca8b1')}${reader()?`<span>${s}</span>`:''}</button>`).join('')}</div></section><section><h3>Choose a colour</h3><div class="gel-colours">${colours.map(c=>`<button class="gel-colour ${state.colour===c.key?'selected':''}" data-action="sg-choose-colour" data-colour="${c.key}" aria-label="${c.key}" aria-pressed="${state.colour===c.key}" ${!free&&state.result?'disabled':''}><span style="background:${c.hex}" aria-hidden="true">${state.colour===c.key?'✓':''}</span>${reader()?`<small>${c.key}</small>`:''}</button>`).join('')}</div></section></div><div class="button-row">${button('Make my figure!','make',!state.shape||!state.colour||(!free&&state.result)?'disabled':'','primary')}</div><div class="feedback ${state.feedback}" role="status">${esc(state.message)}</div><div class="gel-tray" aria-label="My gel figure">${state.result?`<div class="gel-entrance"><div class="gel-float">${art(state.result.shape,colours.find(c=>c.key===state.result.colour).hex,true)}<span class="gel-sparkle sparkle-one" aria-hidden="true">✦</span><span class="gel-sparkle sparkle-two" aria-hidden="true">✧</span></div></div>`:'<div class="empty-gel-tray"><span aria-hidden="true">✧</span><p>Your figure will appear here.</p></div>'}</div>${state.result?`<div class="figure-voice">${reader()?`<p class="phrase">${model(state.result.shape,state.result.colour)}</p>`:'<p>Listen. Say it with Lumi!</p>'}<div class="button-row">${button('🔊 Listen and repeat','figure-model')}${!free?button('I said it!','order-next','','primary'):button('Find shapes in the room','tab','data-tab="room"','primary')}</div></div>`:''}${state.gallery.length?`<div class="gel-gallery" aria-label="My figures">${state.gallery.map(o=>`<div aria-label="${o.colour} ${o.shape}">${art(o.shape,colours.find(c=>c.key===o.colour).hex,true)}</div>`).join('')}</div>`:''}</section>`;
  }
  function make(){
    if(!shapes.includes(state.shape)||!colours.some(c=>c.key===state.colour))return;
    const free=state.ordersDone.length===3;
    if(!free&&state.result)return;
    const target=orders[state.orderIndex];
    if(!free&&(state.shape!==target.shape||state.colour!==target.colour)){state.feedback='try';state.message='Try again. Listen to Lumi’s order.';render();say(orderPrompt());return;}
    state.result={shape:state.shape,colour:state.colour};state.feedback='good';state.message=free?'A lovely new figure!':'Yes! That’s just right!';
    state.gallery.push({...state.result});if(state.gallery.length>6)state.gallery.shift();render();say(model(state.shape,state.colour));
  }
  function nextOrder(){
    if(!state.result||state.ordersDone.length===3)return;
    if(!state.ordersDone.includes(state.orderIndex))state.ordersDone.push(state.orderIndex);
    persist();state.shape=null;state.colour=null;state.result=null;state.message='';state.feedback='';
    if(state.ordersDone.length===3){hooks.markGame(3);render();say('Great job! Now make your own figure or find shapes in the room.');return;}
    state.orderIndex=orders.findIndex((_,i)=>!state.ordersDone.includes(i));render();say(orderPrompt());
  }
  function roomCrop(target){const [x,y,w,h]=target.box;return `<svg class="room-crop" viewBox="${x} ${y} ${w} ${h}" overflow="hidden" aria-hidden="true"><image href="assets/shape-workshop/room.svg" width="1200" height="760"/></svg>`;}
  function roomPrompt(){if(state.roomFound.length===5)return 'Great job! You found five shapes!';const t=roomTargets[state.roomIndex];return `Find the ${t.shape}! ${t.shape==='triangle'?'Look at the teddy’s scarf.':t.shape==='circle'?'Look for the round ball.':t.shape==='square'?'Look for a square book.':''}`.trim();}
  function roomHTML(){
    const t=roomTargets[state.roomIndex],answered=state.roomFound.includes(t.shape),all=state.roomFound.length===5;
    return `<section class="shape-room" aria-labelledby="room-title"><div class="room-instruction"><div class="room-shape-prompt">${art(t.shape,'#88b8c3')}</div><div><p class="eyebrow">${all?'Every shape is here!':'Find '+(state.roomIndex+1)+' of 5'}</p><h2 id="room-title">${all?'You found them all!':reader()?'Find the '+t.shape+'!':'Find this shape!'}</h2><p>${all?'Lovely looking! You found five shapes in the toy room.':'Listen to Lumi. Look at the toys. Tap what you find.'}</p>${button('🔊 Listen','room-listen','','question-button')}</div></div><div class="room-found-boxes" aria-label="My five finds">${roomTargets.map(o=>`<div class="room-find-box ${state.roomFound.includes(o.shape)?'filled':''}" aria-label="${state.roomFound.includes(o.shape)?o.object:o.shape+' space'}">${state.roomFound.includes(o.shape)?roomCrop(o):art(o.shape,'#ede7d8',false,true)}${reader()?`<span>${o.shape}</span>`:''}</div>`).join('')}</div><div class="toy-room-scene" aria-label="Find shapes in the toy room"><img src="assets/shape-workshop/room.svg" alt="A winter playroom with a star toy, a heart cushion, a round ball, a square book and a teddy wearing a triangular scarf." draggable="false"/>${roomTargets.map(o=>{const [x,y,w,h]=o.box,found=state.roomFound.includes(o.shape);return `<button class="room-hotspot ${found?'found':''} ${state.roomWrong===o.shape?'wrong':''}" data-action="sg-room-hit" data-shape="${o.shape}" style="left:${(x+w/2)/12}%;top:${(y+h/2)/7.6}%;width:max(${w/12}%,44px);height:max(${h/7.6}%,44px)" aria-label="${esc(o.object)}" ${found?'disabled':''}>${found?'<span aria-hidden="true">✓</span>':''}</button>`;}).join('')}</div><div class="room-answer" role="status">${answered?`<p class="feedback good">Yes! You found it!</p>${reader()?`<p>${t.model}</p>`:''}<div class="button-row">${button('🔊 Listen and repeat','room-model')}${!all?button('Next shape','room-next','','primary'):button('Back to my workshop','tab','data-tab="maker"')}</div>`:state.roomWrong?'<p class="feedback try">Look again. Find the same shape!</p>':''}</div></section>`;
  }
  function roomHit(shape){
    if(state.roomFound.includes(shape)||state.roomFound.includes(roomTargets[state.roomIndex].shape))return;
    const target=roomTargets[state.roomIndex];
    if(shape!==target.shape){state.roomWrong=shape;render();say('Try again! '+roomPrompt());return;}
    state.roomFound.push(shape);state.roomWrong=null;persist();if(state.roomFound.length===5)hooks.markGame(4);render();say(target.model+' Great job!');
  }
  function complete(){return state.ordersDone.length===3&&state.roomFound.length===5;}
  function handle(action,data){
    if(!action.startsWith('sg-'))return false;
    if(Date.now()<suppressClickUntil&&['sg-piece','sg-drop'].includes(action))return true;
    if(action==='sg-word')say(data.shape);
    else if(action==='sg-page'){cancel();hooks.stop();state.page=Number(data.page)===1?1:0;render();window.scrollTo({top:0});}
    else if(action==='sg-activity'){cancel();hooks.stop();state.activity=Math.max(0,Math.min(2,Number(data.game)||0));state.game=null;render();if(state.activity===1)say('Find the '+state.game.order[0]+'!');}
    else if(action==='sg-restart'){state.game=null;renderGame();}
    else if(action==='sg-word-next'){if(++state.game.index===5)finishGame();else{renderGame();say(shapes[state.game.index]);}}
    else if(action==='sg-bubble-listen')say('Find the '+state.game.order[state.game.index]+'!');
    else if(action==='sg-pop')pop(data.shape);
    else if(action==='sg-bubble-next')nextBubble();
    else if(action==='sg-piece'){const g=state.game;if(g?.type==='moulds'&&!g.matched.includes(data.shape)){g.selected=data.shape;g.wrong=null;renderGame();say(data.shape);}}
    else if(action==='sg-drop')drop(data.shape);
    else if(action==='sg-tab'){cancel();hooks.stop();state.tab=data.tab==='room'?'room':'maker';state.message='';state.feedback='';render();say(state.tab==='room'?roomPrompt():state.ordersDone.length===3?'Make your own figure!':orderPrompt());}
    else if(action==='sg-choose-shape'){if(state.result&&state.ordersDone.length<3)return true;state.shape=data.shape;if(state.ordersDone.length===3)state.result=null;state.message='';state.feedback='';render();say(data.shape);}
    else if(action==='sg-choose-colour'){if(state.result&&state.ordersDone.length<3)return true;state.colour=data.colour;if(state.ordersDone.length===3)state.result=null;state.message='';state.feedback='';render();say(data.colour);}
    else if(action==='sg-order-listen')say(state.ordersDone.length===3?'Choose a shape and a colour. Make your own figure!':orderPrompt());
    else if(action==='sg-make')make();
    else if(action==='sg-figure-model'){if(state.result)say(model(state.result.shape,state.result.colour));}
    else if(action==='sg-order-next')nextOrder();
    else if(action==='sg-room-listen')say(roomPrompt());
    else if(action==='sg-room-hit')roomHit(data.shape);
    else if(action==='sg-room-model')say(roomTargets[state.roomIndex].model);
    else if(action==='sg-room-next'){const next=roomTargets.findIndex(t=>!state.roomFound.includes(t.shape));if(next>=0){state.roomIndex=next;state.roomWrong=null;render();say(roomPrompt());}}
    return true;
  }
  function pointerDown(e){
    const el=e.target.closest?.('[data-piece]');
    if(!el||el.disabled||!hooks?.active()||state.page!==0||state.game?.type!=='moulds'||(e.button!==undefined&&e.button!==0))return;
    cancel();drag={shape:el.dataset.piece,x:e.clientX,y:e.clientY,id:e.pointerId,moved:false,ghost:null};el.setPointerCapture?.(e.pointerId);
  }
  function pointerMove(e){
    if(!drag||e.pointerId!==drag.id)return;
    if(!drag.moved&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<7)return;
    drag.moved=true;e.preventDefault();
    if(!drag.ghost){const node=document.createElement('div');node.className='shape-drag-ghost';node.innerHTML=art(drag.shape,'#77b4d2');document.body.append(node);drag.ghost=node;}
    drag.ghost.style.transform=`translate(${e.clientX-50}px,${e.clientY-45}px)`;
  }
  function pointerUp(e){
    if(!drag||e.pointerId!==drag.id)return;
    const pending=drag;
    if(pending.moved){const target=document.elementFromPoint?.(e.clientX,e.clientY)?.closest?.('[data-mould]');state.game.selected=pending.shape;suppressClickUntil=Date.now()+300;if(target&&!target.disabled)drop(target.dataset.mould);else renderGame();}
    cancel();
  }
  document.addEventListener('pointerdown',pointerDown);
  document.addEventListener('pointermove',pointerMove,{passive:false});
  document.addEventListener('pointerup',pointerUp);
  document.addEventListener('pointercancel',cancel);
  window.LUMI_SHAPES={configure:value=>{hooks=value;},reset,resetGame,cancel,render,handle,complete,art,
    state,shapes,colours,orders,roomTargets,model};
})();
