/* The last three adventures. Progress stays on this device; no video is required. */
(() => {
 'use strict';
 const U=window.LUMI_REVIEW;if(!U)return;
 const storageKey='lumi-finale-v1',E=U.esc;
 let raw={};try{raw=JSON.parse(localStorage.getItem(storageKey)||'{}')||{};}catch{}
 const number=(v,max)=>Number.isInteger(v)&&v>=0&&v<=max?v:0;
 const colours={red:'#d95660',blue:'#77b8db',green:'#7bad7c',pink:'#e6a2be',white:'#fff3d6'};
 const shapes=['star','heart','circle'];
 const wishes={happiness:'Happiness',health:'Health',love:'Love',luck:'Luck',peace:'Peace',fun:'Fun'};
 const b=raw[29]||{},m=raw[30]||{},n=raw[31]||{};
 const state={
  29:{stage:['mix','roll','cut','bake','baking','decorate','packed'].includes(b.stage)?b.stage:'mix',mix:number(b.mix,8),roll:number(b.roll,6),cut:number(b.cut,3),shape:'star',colour:'red',icing:Array.from({length:3},(_,i)=>Object.hasOwn(colours,b.icing?.[i])?b.icing[i]:null),sprinkles:!!b.sprinkles,smile:!!b.smile,bakeUntil:Number(b.bakeUntil)||0},
  30:{found:number(m.found,3),joined:Array.from({length:3},(_,i)=>m.joined?.[i]===true),picked:null,opened:!!m.opened,star:!!m.star},
  31:{tab:'snow',hits:number(n.hits,5),dances:number(n.dances,3),watched:false,wish:Object.hasOwn(wishes,n.wish)?n.wish:null,wishDone:!!n.wishDone&&Object.hasOwn(wishes,n.wish),starPlaced:!!n.starPlaced}
 };
 let timer=null,gesture=null,dragKey=null,ignoreClickUntil=0,playing=false;
 const F=()=>state[U.day],save=()=>{try{localStorage.setItem(storageKey,JSON.stringify(state));}catch{}},B=(label,action,data='',cls='soft-button')=>U.B(label,'f-'+action,data,cls);
 const lines={
  mix:'Welcome to my bakery! Mix the dough. Round and round!',
  roll:'Roll the dough. Back and forth!',
  cut:'Choose the star. Cut out three stars!',
  bake:'Put the cookies in the oven. Press Bake!',
  baking:'The cookies are baking. Let’s wait!',
  decorate:'Decorate three cookies. Choose a colour. Tap a cookie!',
  packed:'What lovely cookies! A gift for our friends!',
  mystery:['Look under the chair. Find a piece of the key!','Open the blue box. Find another piece!','Look on the table. Find the last piece!'],
  key:'Put the three pieces together. Make a key!',chest:'Use the key. Open the chest!',star:'A magic star! Take it to our New Year tree!',
  snow:'Let’s play! Hit the targets. Count from one to five!',
  dance:['Clap your hands!','Jump!','Dance!'],wish:'Make a wish. What do you wish for?',
  place:'Three little lights! Put the magic star on the tree.',ready:'Our star is ready! Press I did it to light the tree!',
  finale:'Thank you for helping me! Happy New Year!'
 };
 const complete=d=>d===29?state[29].stage==='packed'&&state[29].icing.every(Boolean):d===30?state[30].star&&state[30].opened&&state[30].found===3&&state[30].joined.every(Boolean):d===31?state[31].hits===5&&state[31].dances===3&&state[31].wishDone&&!!state[31].wish&&state[31].starPlaced:false;
 const render=()=>{save();U.render();};
 function finish(){save();U.finish();}
 function feedback(ok,text){U.S().message=text||(ok?'Hooray! Correct!':'Try again!');U.S().good=ok;render();U.say(U.S().message);}
 const svg=body=>`<svg class="finale-cookie" viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${body}</svg>`;
 const starPath='M80 14 99 56 145 61 111 94 120 140 80 117 40 140 49 94 15 61 61 56Z';
 function cookie(shape='star',colour=null,sprinkles=false,smile=false){
  const path=shape==='star'?`<path d="${starPath}"/>`:shape==='heart'?'<path d="M80 140C-28 69 29-2 80 44 130-2 189 69 80 140Z"/>':'<circle cx="80" cy="80" r="62"/>';
  return svg(`<g fill="#bf824b" stroke="#8f5e36" stroke-width="4">${path}</g>${colour?`<g transform="translate(12 12) scale(.85)" fill="${colours[colour]||colours.white}" stroke="#fff1d5" stroke-width="3">${path}</g>`:''}${sprinkles?'<g stroke-width="5" stroke-linecap="round"><path d="m62 53 7 3m31 43 4 7" stroke="#fff4d8"/><path d="m99 62 7-4m-47 46 6-7" stroke="#d94f64"/><path d="m83 77 5 5" stroke="#67a5ca"/></g>':''}${smile?'<g fill="#75472e"><circle cx="65" cy="77" r="4"/><circle cx="94" cy="77" r="4"/></g><path d="M66 93q14 14 28 0" fill="none" stroke="#75472e" stroke-width="4" stroke-linecap="round"/>':''}`);
 }
 const goldStar=()=>svg(`<path d="${starPath}" fill="#f9d269" stroke="#ca9939" stroke-width="4"/><path d="M80 30 91 64 126 67 101 91 107 123 80 107 53 123 59 91 34 67 69 64Z" fill="#ffe69c"/>`);
 function keyPiece(i){return svg(i===0?'<circle cx="99" cy="80" r="42" fill="none" stroke="#d6ae55" stroke-width="23"/><circle cx="99" cy="80" r="15" fill="#fff4d9"/>':i===1?'<path d="M0 80h160" stroke="#d6ae55" stroke-width="23"/>':'<path d="M0 80h83v30h33V80h29v45" fill="none" stroke="#d6ae55" stroke-width="23"/>');}
 function chest(open=false){return svg(`<path d="M15 65h130v70H15z" fill="#a96443" stroke="#694837" stroke-width="5"/><path d="M15 65V43q65-45 130 0v22Z" fill="#bd8351" stroke="#694837" stroke-width="5" ${open?'transform="translate(0 -32) rotate(-8 80 65)"':''}/><path d="M40 35v100m80-100v100" stroke="#e3bc66" stroke-width="10"/><rect x="68" y="71" width="25" height="32" rx="5" fill="#e9c774"/><circle cx="80" cy="84" r="5" fill="#714c36"/>`);}
 function withLumi(contents,cls=''){return `<div class="finale-stage ${cls}">${contents}<div class="finale-lumi"><img src="assets/finale/lumi-alpha.png" alt="Lumi"></div></div>`;}
 function side(title,line,controls=''){return `<section class="finale-side">${U.lumi()}<h2>${title}</h2>${B('🔊 Listen','listen','','question-button')}${U.isReader()?`<p class="review-target">${E(line)}</p>`:''}${controls}</section>`;}
 function meter(value,max){return `<div class="finale-live-meter" role="progressbar" aria-label="Progress" aria-valuemin="0" aria-valuemax="${max}" aria-valuenow="${value}"><i style="--progress:${value/max*100}%"></i></div>`;}
 function bakery(){const s=state[29],st=s.stage,stages=['mix','roll','cut','bake','decorate','packed'],active=st==='baking'?'bake':st;
  let scene='',controls='',heading={mix:'Mix the dough',roll:'Roll the dough',cut:'Three star cookies',bake:'Time to bake',baking:'Baking…',decorate:'Make them lovely!',packed:'A gift for our friends'}[st];
  if(st==='mix')scene=`<div class="finale-craft-zone" data-finale-gesture="mix" role="img" aria-label="Stir the dough with a circular movement"><div class="finale-bowl">${svg('<ellipse cx="80" cy="60" rx="65" ry="34" fill="#ecd09a" stroke="#c7a16a" stroke-width="6"/><path d="M15 60q0 86 65 86t65-86q-65 50-130 0" fill="#96bec9" stroke="#547e8d" stroke-width="5"/>')}</div><div class="finale-spoon"></div></div>`;
  if(st==='roll')scene='<div class="finale-craft-zone" data-finale-gesture="roll" role="img" aria-label="Move the rolling pin back and forth"><div class="finale-dough"></div><div class="finale-rolling-pin"></div></div>';
  if(st==='mix'||st==='roll')controls=meter(s[st],st==='mix'?8:6)+B(st==='mix'?'Mix':'Roll',st,`aria-label="${st==='mix'?'Stir the dough once':'Roll the dough once'}"`,'primary');
  if(st==='cut'){
   scene=`<button class="finale-craft-zone" data-action="rv-f-cut" aria-label="Cut a cookie"><span class="finale-dough"></span>${Array.from({length:s.cut},(_,i)=>`<span class="finale-cookie-piece" style="left:${20+i*30}%">${cookie()}</span>`).join('')}</button>`;
   controls=`<p>${s.cut} / 3</p><div class="finale-shape-choices">${shapes.map(shape=>B(cookie(shape)+(U.isReader()?`<span>${shape}</span>`:''),'shape',`data-shape="${shape}" aria-label="${shape}"`,s.shape===shape?'selected':'')).join('')}</div>${B('Cut a cookie','cut','','primary')}`;
  }
  if(st==='bake'||st==='baking'){
   scene=`<div class="finale-bake-tray">${[0,1,2].map(i=>`<span class="finale-cookie-piece" style="left:${20+i*30}%">${cookie()}</span>`).join('')}</div>`;
   controls=st==='bake'?B('Bake!','bake','','primary'):'<p role="status">Baking…</p>';
  }
  if(st==='decorate'){
   scene=`<div class="finale-craft-zone">${[0,1,2].map(i=>`<button class="finale-cookie-piece" style="left:${20+i*30}%" data-action="rv-f-ice" data-index="${i}" aria-label="Decorate cookie ${i+1}">${cookie('star',s.icing[i],s.sprinkles,s.smile)}</button>`).join('')}</div>`;
   controls=`<div class="finale-topping-row">${Object.entries(colours).map(([name,c])=>B('','colour',`data-colour="${name}" style="background:${c}" aria-label="${name}"`,s.colour===name?'selected':'')).join('')}</div><div class="button-row">${B('Sprinkles','sprinkles',`aria-pressed="${s.sprinkles}"`)}${B('Smiles','smile',`aria-pressed="${s.smile}"`)}</div>${B('Pack the cookies','pack',s.icing.every(Boolean)?'':'disabled','primary')}`;
  }
  if(st==='packed'){scene=`<div class="finale-gift-box">${s.icing.map(c=>cookie('star',c,s.sprinkles,s.smile)).join('')}</div>`;controls=B('Save my cookies','save-cookies','','primary')+B('Make more cookies','restart-bakery');}
  return `<div class="finale-stepper">${stages.map((v,i)=>`<span class="${v===active?'active':i<stages.indexOf(active)?'done':''}">${['Mix','Roll','Cut','Bake','Decorate','Pack'][i]}</span>`).join('')}</div>`+U.columns(withLumi(scene,`finale-bakery ${st==='baking'?'finale-baking':''}`),side(heading,lines[st],controls));
 }
 function mystery(){const s=state[30],search=s.found<3,assemble=!search&&!s.joined.every(Boolean);let scene='',controls='',line=search?lines.mystery[s.found]:assemble?lines.key:!s.opened?lines.chest:lines.star;
  if(search){scene=[['chair',24,82,'Under the chair'],['box',24,82,'The blue box'],['table',79,65,'On the table']].filter((_,i)=>i===s.found).map(([key,x,y,label])=>`<button class="finale-search-spot" style="left:${x}%;top:${y}%" data-action="rv-f-search" data-key="${key}" aria-label="${label}"></button>`).join('')+'<div class="finale-flashlight"></div>';controls=`<div class="finale-key-collection">${[0,1,2].map(i=>`<span class="${i<s.found?'found':''}" aria-label="Key piece ${i+1}${i<s.found?', found':''}">${i<s.found?'✦':'?'}</span>`).join('')}</div>`;}
  else if(assemble){scene=`<div class="finale-key-puzzle">${[0,1,2].map(i=>`<button class="finale-key-slot ${s.joined[i]?'joined':''}" data-action="rv-f-key-slot" data-index="${i}" data-finale-slot="${i}" aria-label="Key space ${i+1}">${s.joined[i]?keyPiece(i):`<span style="opacity:.2">${keyPiece(i)}</span>`}</button>`).join('')}</div>`;controls=`<div class="finale-key-deck">${[2,0,1].filter(i=>!s.joined[i]).map(i=>B(keyPiece(i),'key-pick',`data-index="${i}" data-finale-key="${i}" draggable="true" aria-label="Key piece ${i+1}"`,s.picked===i?'selected':'')).join('')}</div>`;}
  else {scene=`<button class="finale-chest" data-action="rv-f-open-chest" aria-label="Open the chest">${chest(s.opened)}</button>${s.opened?`<div class="finale-star-found">${goldStar()}</div>`:''}`;controls=s.opened?(s.star?'<p class="finale-earned">Magic star found!</p><p>Keep it safe! Use your star on Day 31 to light our New Year tree.</p><p>Press “I did it!” below. Then go back to your calendar.</p>':B('Take the star','take-star','','primary')):B('Use my key','open-chest','','primary');}
  return `<div class="v3-mystery-steps"><span class="${s.found===3?'done':''}">1. Find three key pieces</span><span class="${s.opened?'done':''}">2. Open the chest</span><span class="${s.star?'done':''}">3. Take the magic star</span></div>`+U.columns(withLumi(scene,'finale-mystery'),side(search?'Find the missing key':assemble?'Make a key':s.opened?'A magic star!':'Open the chest',line,controls));
 }
 const targetPositions=[[18,25],[40,18],[65,28],[27,58],[65,62]],danceActions=['clap','jump','dance'];
 const sparks=()=>[state[31].hits===5,state[31].dances===3,state[31].wishDone];
 function night(){const s=state[31],all=sparks().every(Boolean),step=s.tab;let scene='',controls='',line='',title='';
  const menu=`<div class="button-row">${[['snow','Snowball fun'],['dance','Dance with Lumi'],['wish','Make a wish']].map(([key,label])=>B(label,'night-tab',`data-tab="${key}"`,step===key?'secondary':'soft-button')).join('')}${all?B('The magic star','night-tab','data-tab="star"',step==='star'?'secondary':'soft-button'):''}</div><div class="finale-earned" aria-label="${sparks().filter(Boolean).length} of 3 lights">${sparks().map(v=>`<span class="${v?'earned':''}">✦</span>`).join('')}</div>`;
  if(step==='snow'){
   title='Snowball fun';line=s.hits===5?'Five! We have our first little light!':lines.snow;
   scene=targetPositions.map(([x,y],i)=>`<button class="finale-snow-target ${i<s.hits?'hit':''}" style="left:${x}%;top:${y}%" data-action="rv-f-target" data-index="${i}" data-finale-target="${i}" aria-label="Target ${i+1}${i<s.hits?', done':''}">${i<s.hits?'✓':i+1}</button>`).join('')+'<div class="finale-snowball" draggable="true" data-finale-ball="true" role="img" aria-label="Snowball">❄</div>';
   controls=`<p>${s.hits} / 5</p>${s.hits===5?B('Dance with Lumi','night-tab','data-tab="dance"','primary'):B('🔊 Count with Lumi','count')}`;
  }else if(step==='dance'){
   title='Dance with Lumi';line=s.dances===3?'Great dancing! We have another little light!':lines.dance[s.dances];
   scene=`<div class="finale-dance-lumi ${s.watched&&s.dances<3?danceActions[s.dances]:''}"><img src="assets/finale/lumi-alpha.png" alt="Lumi">${s.watched&&s.dances===0?'<span class="finale-clap-hands" aria-hidden="true">✋<span>✋</span></span>':''}</div>`;
   controls=s.dances===3?B('Make a wish','night-tab','data-tab="wish"','primary'):`<p>${s.dances} / 3 moves completed ${'✓'.repeat(s.dances)}</p><p>Watch Lumi, copy her move, then tap “I did it!”</p>${B('Watch Lumi','watch','','primary')}${B('I did it!','danced',s.watched?'':'disabled')}`;
  }else if(step==='wish'){
   title='Make a wish';line=lines.wish;scene=`<div class="finale-work-label">${s.wishDone?'I wish you '+E(wishes[s.wish].toLowerCase())+'!':'Make a wish…'}</div>`;
   const pictures=Object.fromEntries(Object.keys(wishes).map((key,i)=>[key,window.LUMI_REVIEW_V3?.sprite('wishes',i)||U.art('star')])); if(s.wish)scene+=`<div class="v3-wish-flight" role="img" aria-label="${E(wishes[s.wish])}">${pictures[s.wish]}</div>`;
   controls=`<div class="finale-wishes">${Object.entries(wishes).map(([key,label])=>B(pictures[key]+`<span>${label}</span>`,'wish',`data-wish="${key}"`,s.wish===key?'selected':'')).join('')}</div>${B('This is my wish!','wish-done',s.wish?'':'disabled','primary')}`;
  }else {
   title='The magic star';line=s.starPlaced?lines.ready:lines.place;
   scene=`<button class="finale-tree-top ${s.starPlaced?'placed':''}" style="left:34.3%;top:21.8%" data-action="rv-f-place-star" data-finale-star-slot="true" aria-label="Put the star on the tree">${s.starPlaced?goldStar():''}</button>${s.starPlaced?'':`<button class="finale-magic-star" draggable="true" data-finale-star="true" data-action="rv-f-place-star" aria-label="The magic star">${goldStar()}</button>`}`;
   controls=s.starPlaced?'<p class="finale-completion-cue">Ready? Press “I did it!” below.</p>':B('Place the star','place-star','','primary');
  }
  if(step==='dance')controls+=`<details class="v3-dance-video"><summary>Dance along with the video</summary><video controls playsinline preload="none" src="assets/media/review-v3/dance.mp4" style="width:100%;margin-top:12px"></video></details>`;
  if(all&&step!=='star')controls+=B('Put the star on the tree','night-tab','data-tab="star"','primary');
  return menu+U.columns(withLumi(scene,'finale-night'),side(title,line,controls));
 }
 function currentLine(){const s=F();return U.day===29?lines[s.stage]:U.day===30?s.found<3?lines.mystery[s.found]:!s.joined.every(Boolean)?lines.key:!s.opened?lines.chest:lines.star:s.tab==='snow'?lines.snow:s.tab==='dance'?lines.dance[Math.min(s.dances,2)]:s.tab==='wish'?lines.wish:s.starPlaced?lines.ready:lines.place;}
 function advanceCraft(kind){const s=state[29];if(s.stage!==kind)return;const max=kind==='mix'?8:6;s[kind]=Math.min(max,s[kind]+1);if(s[kind]===max)s.stage=kind==='mix'?'roll':'cut';render();if(s[kind]===max)U.say(lines[s.stage]);}
 function bakingTick(){const s=state[29];if(U.day!==29||s.stage!=='baking')return;const remaining=s.bakeUntil-Date.now();if(remaining<=0){s.stage='decorate';render();U.say(lines.decorate);}else timer=setTimeout(bakingTick,Math.min(remaining,2500));}
 function placeKey(index){const s=state[30];if(s.found!==3||s.joined[index]||s.picked===null)return;if(s.picked!==index){feedback(false);return;}s.joined[index]=true;s.picked=null;render();U.say(s.joined.every(Boolean)?lines.chest:'Good job!');}
 function target(index){const s=state[31];if(s.tab!=='snow'||s.hits===5)return;if(index!==s.hits){feedback(false);return;}s.hits++;render();const stage=document.querySelector('.finale-night');if(stage?.append){const ball=document.createElement('i');ball.className='finale-snow-flight';ball.style.setProperty('--aim-x',targetPositions[index][0]+'%');ball.style.setProperty('--aim-y',targetPositions[index][1]+'%');stage.append(ball);setTimeout(()=>ball.remove(),800);}if(index===4)U.say('Five! We have our first little light!');else U.say(['One!','Two!','Three!','Four!'][index]);}
 const oldHandle=window.LUMI_REVIEW_HANDLE;
 window.LUMI_REVIEW_HANDLE=(api,a,data,el)=>{
  if(!a.startsWith('f-'))return oldHandle?.(api,a,data,el)||false;
  if(![29,30,31].includes(U.day))return true;
  const s=F(),v=a.slice(2),i=Number(data.index);
  if(v==='listen')U.say(currentLine());
  else if(v==='mix'||v==='roll')advanceCraft(v);
  else if(v==='shape'&&shapes.includes(data.shape)){s.shape=data.shape;render();U.say(data.shape);}
  else if(v==='cut'&&s.stage==='cut'){if(s.shape!=='star')feedback(false,'Find the star!');else{if(s.cut<3)s.cut++;if(s.cut===3)s.stage='bake';render();U.say(s.cut===3?lines.bake:['One!','Two!'][s.cut-1]);}}
  else if(v==='bake'&&s.stage==='bake'){s.stage='baking';s.bakeUntil=Date.now()+2600;render();U.say(lines.baking);}
  else if(v==='colour'&&Object.hasOwn(colours,data.colour)){s.colour=data.colour;render();U.say(data.colour);}
  else if(v==='ice'&&s.stage==='decorate'&&i>=0&&i<3){s.icing[i]=s.colour;render();U.say(`It’s a ${s.colour} star!`);}
  else if((v==='sprinkles'||v==='smile')&&s.stage==='decorate'){s[v]=!s[v];render();}
  else if(v==='pack'&&s.stage==='decorate'&&s.icing.every(Boolean)){s.stage='packed';finish();U.say(lines.packed);}
  else if(v==='restart-bakery'){Object.assign(s,{stage:'mix',mix:0,roll:0,cut:0,icing:[null,null,null]});render();}
  else if(v==='save-cookies')saveCookies();
  else if(v==='search'&&U.day===30&&s.found<3){if(data.key!==['chair','box','table'][s.found])feedback(false);else{s.found++;render();U.say(s.found===3?lines.key:'A piece of the key!');}}
  else if(v==='key-pick'&&i>=0&&i<3&&!s.joined[i]){s.picked=i;render();}
  else if(v==='key-slot')placeKey(i);
  else if(v==='open-chest'&&s.found===3&&s.joined.every(Boolean)){s.opened=true;render();U.say(lines.star);}
  else if(v==='take-star'&&s.opened){s.star=true;finish();}
  else if(v==='night-tab'&&['snow','dance','wish','star'].includes(data.tab)&&(data.tab!=='star'||sparks().every(Boolean))){s.tab=data.tab;s.watched=false;render();}
  else if(v==='target'&&Date.now()>=ignoreClickUntil)target(i);
  else if(v==='count')U.speak(['One.','Two.','Three.','Four.','Five.']);
  else if(v==='watch'&&s.dances<3){s.watched=true;render();U.say(lines.dance[s.dances]);}
  else if(v==='danced'&&s.watched&&s.dances<3){s.dances++;s.watched=false;render();U.say(s.dances===3?'Great dancing! We have another little light!':'Great job!');}
  else if(v==='wish'&&Object.hasOwn(wishes,data.wish)){s.wish=data.wish;s.wishDone=false;render();U.say('I wish you '+wishes[s.wish].toLowerCase()+'!');}
  else if(v==='wish-done'&&s.wish){s.wishDone=true;render();U.say('What a lovely wish!');}
  else if(v==='place-star'&&sparks().every(Boolean)){s.starPlaced=true;finish();U.say(lines.ready);}
  else if(v==='replay'){const d=document.querySelector('#success-dialog');d.innerHTML=celebrationHTML();startCelebration();}
  else if(v==='save-finale')saveFinale();
  return true;
 };
 const oldAfter=window.LUMI_REVIEW_AFTER_RENDER;
 window.LUMI_REVIEW_AFTER_RENDER=()=>{oldAfter?.();if(U.day===29&&F().stage==='baking'){clearTimeout(timer);timer=setTimeout(bakingTick,Math.max(1,F().bakeUntil-Date.now()));}};
 document.addEventListener('pointerdown',e=>{const zone=e.target.closest?.('[data-finale-gesture]');if(zone){const r=zone.getBoundingClientRect();gesture={zone,kind:zone.dataset.finaleGesture,lastX:e.clientX,lastAngle:Math.atan2(e.clientY-r.top-r.height/2,e.clientX-r.left-r.width/2),distance:0,angle:0,id:e.pointerId};zone.setPointerCapture?.(e.pointerId);e.preventDefault();}});
 document.addEventListener('pointermove',e=>{
  const room=e.target.closest?.('.finale-mystery');if(room&&state[30].found<3){const r=room.getBoundingClientRect();room.style.setProperty('--light-x',((e.clientX-r.left)/r.width*100)+'%');room.style.setProperty('--light-y',((e.clientY-r.top)/r.height*100)+'%');}
  if(!gesture)return;const g=gesture,r=g.zone.getBoundingClientRect();if(g.kind==='mix'){const a=Math.atan2(e.clientY-r.top-r.height/2,e.clientX-r.left-r.width/2);let delta=a-g.lastAngle;if(delta>Math.PI)delta-=2*Math.PI;if(delta< -Math.PI)delta+=2*Math.PI;g.angle+=Math.abs(delta);g.lastAngle=a;g.zone.style.setProperty('--mix-angle',(a*180/Math.PI)+'deg');if(g.angle>Math.PI/2){g.angle=0;advanceCraft('mix');g.zone=document.querySelector('[data-finale-gesture]');if(!g.zone||state[29].stage!=='mix')gesture=null;}}
  else {g.distance+=Math.abs(e.clientX-g.lastX);g.lastX=e.clientX;g.zone.style.setProperty('--roll-shift',Math.max(-50,Math.min(50,(e.clientX-r.left-r.width/2)))+'px');if(g.distance>r.width*.35){advanceCraft('roll');g.zone=document.querySelector('[data-finale-gesture]');if(!g.zone||state[29].stage!=='roll')gesture=null;}}
 });
 document.addEventListener('pointerup',()=>{gesture=null;});document.addEventListener('pointercancel',()=>{gesture=null;});
 document.addEventListener('dragstart',e=>{const key=e.target.closest?.('[data-finale-key]'),ball=e.target.closest?.('[data-finale-ball]'),star=e.target.closest?.('[data-finale-star]');dragKey=key?'key:'+key.dataset.finaleKey:ball?'ball':star?'star':null;if(dragKey)e.dataTransfer?.setData('text/plain',dragKey);});
 document.addEventListener('dragover',e=>{if(e.target.closest?.('[data-finale-slot],[data-finale-target],[data-finale-star-slot]'))e.preventDefault();});
 document.addEventListener('drop',e=>{const slot=e.target.closest?.('[data-finale-slot]'),targetEl=e.target.closest?.('[data-finale-target]'),star=e.target.closest?.('[data-finale-star-slot]');if(slot&&dragKey?.startsWith('key:')){e.preventDefault();state[30].picked=Number(dragKey.slice(4));placeKey(Number(slot.dataset.finaleSlot));}else if(targetEl&&dragKey==='ball'){e.preventDefault();target(Number(targetEl.dataset.finaleTarget));ignoreClickUntil=Date.now()+250;}else if(star&&dragKey==='star'&&sparks().every(Boolean)){e.preventDefault();state[31].starPlaced=true;finish();U.say(lines.ready);}dragKey=null;});
 const fireworkHTML=()=>Array.from({length:8},(_,j)=>`<span class="grand-burst" style="--x:${[15,65,83,48,27,75,53,91][j]}%;--y:${[24,15,37,32,12,28,10,18][j]}%">${Array.from({length:18},(_,i)=>{const a=i*Math.PI/9,r=55+j%3*22;return `<i style="--dx:${Math.cos(a)*r}px;--dy:${Math.sin(a)*r}px;--colour:${['#ffdf84','#ff9dbb','#94e3ff','#fff7d9'][j%4]};--delay:${2.8+j*.38}s"></i>`;}).join('')}</span>`).join('');
 const treeLights=()=>Array.from({length:28},(_,i)=>{const y=12+i/28*79,w=y*.47;return `<i style="left:${50+Math.sin(i*2.4)*w}%;top:${y}%"></i>`;}).join('');
 function celebrationHTML(){return `<section class="grand-finale"><div class="finale-title"><h2 id="success-title">Happy New Year!</h2><p>Thank you for helping Lumi!</p></div><div class="grand-lumi"><img src="assets/finale/lumi-alpha.png" alt="Lumi"></div><div class="grand-father" role="img" aria-label="Father Frost helps Lumi"><img src="assets/finale/father-frost-comic-alpha.png" alt="Father Frost"></div><div class="grand-bubble">I’m here, Lumi!<br>Let’s light the tree!</div><div class="grand-star" style="left:28.3%;top:11.8%">${goldStar()}</div><div class="grand-magic-beam"></div><div class="grand-tree-lights">${treeLights()}</div><div class="grand-fireworks" aria-hidden="true">${fireworkHTML()}</div><div class="finale-fireworks-static" aria-hidden="true">✦ ✧ ✦ ✧ ✦</div></section><div class="grand-controls"><p>${E(wishes[state[31].wish]||'Happy days')} · A picture for your calendar!</p><div class="button-row">${B('Watch again','replay')}${B('Save my picture','save-finale')}${'<button class="primary" data-action="reward-calendar">Back to my calendar</button>'}</div></div>`;}
 function startCelebration(){playing=true;U.speak(['I’m here, Lumi! Let’s light the tree!',lines.finale]);}
 function stopCelebration(){playing=false;}
 function cancel(){clearTimeout(timer);timer=null;gesture=null;dragKey=null;stopCelebration();}
 function download(text,name){const blob=new Blob([text],{type:'image/svg+xml;charset=utf-8'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);}
 function cookiePicture(){const s=state[29];return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800"><rect width="1200" height="800" fill="#fff4df"/><rect x="25" y="25" width="1150" height="750" rx="40" fill="none" stroke="#315c48" stroke-width="16"/><text x="600" y="120" text-anchor="middle" font-family="sans-serif" font-size="48" fill="#a84348">Lumi’s Gingerbread Bakery</text><rect x="90" y="220" width="1020" height="390" rx="35" fill="#ba5157" stroke="#853e41" stroke-width="10"/>${s.icing.map((c,i)=>`<g transform="translate(${125+i*335} 250) scale(1.8)">${cookie('star',c,s.sprinkles,s.smile).replace(/<svg[^>]*>|<\/svg>/g,'')}</g>`).join('')}<text x="600" y="700" text-anchor="middle" font-family="sans-serif" font-size="36" fill="#315c48">A gift for our friends!</text></svg>`;}
 function saveCookies(){download(cookiePicture(),'Lumi-my-gingerbread-cookies.svg');}
 function finalePicture(assets){return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="1672" height="941" viewBox="0 0 1672 941"><image href="${assets.background}" width="1672" height="941"/><text x="836" y="91" text-anchor="middle" font-family="sans-serif" font-size="64" font-weight="bold" fill="#ffedac">Happy New Year!</text><g transform="translate(490 125) scale(1.1)">${goldStar().replace(/<svg[^>]*>|<\/svg>/g,'')}</g><g transform="translate(284 240) scale(3.95 3.1)">${treeLights().replace(/<i style="left:([^%]+)%;top:([^%]+)%"><\/i>/g,(_,x,y)=>`<circle cx="${x}" cy="${y}" r="1.7" fill="#ffe18e"/>`)}</g><image href="${assets.lumi}" x="1110" y="370" width="270" height="440"/><image href="${assets.father}" x="820" y="300" width="350" height="520"/><text x="836" y="885" text-anchor="middle" font-family="sans-serif" font-size="38" fill="#305e57">${E(wishes[state[31].wish]||'Happy days')} · My adventure with Lumi</text></svg>`;}
 async function saveFinale(){if(!window.LUMI_FINALE_EXPORT){try{await new Promise((resolve,reject)=>{const script=document.createElement('script');script.src='assets/finale/export-assets.js';script.onload=resolve;script.onerror=reject;document.body.append(script);});}catch{U.say('Please try again.');return;}}download(finalePicture(window.LUMI_FINALE_EXPORT),'Lumi-Happy-New-Year.svg');}
 U.nav[29]=[['bakery','Gingerbread Bakery']];U.nav[30]=[['mystery','The Missing Present']];U.nav[31]=[['lights','Light Up the New Year!']];
 Object.assign(U.bases.nd.defs[29],{title:'Lumi’s Gingerbread Bakery',description:'Mix, roll and decorate. Make a gift for our friends!'});
 Object.assign(U.bases.nd.defs[30],{title:'The Missing Present',description:'Find the key. Open the chest. A surprise is waiting!'});
 Object.assign(U.bases.nd.defs[31],{title:'Light Up the New Year!',description:'Play with Lumi. Make a wish. Light up the tree!'});
 Object.assign(window.LUMI_REVIEW_PAGES,{bakery,mystery,lights:night});
 window.LUMI_FINALE_DAYS={supports:d=>[29,30,31].includes(Number(d)),complete,award:d=>d===29?cookie('star','pink',true,true):d===30?goldStar():svg(`<path d="${starPath}" fill="#f6d27a" stroke="#bd8e3a" stroke-width="4"/><path d="m60 76 15 16 29-33" fill="none" stroke="#46795c" stroke-width="9" stroke-linecap="round"/>`),cancel,celebrationHTML,startCelebration,stopCelebration,state,lines,cookiePicture,finalePicture};
})();
