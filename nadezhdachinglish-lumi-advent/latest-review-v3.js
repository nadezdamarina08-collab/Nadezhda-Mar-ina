/* Verified video activities and the second visual review. Buildless, local HTML. */
(() => {
 'use strict';
 const U=window.LUMI_REVIEW, V=window.LUMI_VIDEO_LESSONS, A=window.LUMI_VIDEO_AUDIT;
 if(!U||!V||!A)return;
 const {S,B,esc:E}=U, P=window.LUMI_REVIEW_PAGES, memory={}, savedKey='lumi-video-review-v3';
 let saved={};try{saved=JSON.parse(localStorage.getItem(savedKey)||'{}')||{};}catch{}
 const T=()=>memory[U.day]||(memory[U.day]={orders:{},watched:{},video:{},answers:{},round:0,locked:false,selected:null,seasons:{},weather:{},invites:{},snacks:{},guest:'Lumi',day:null,hour:null,accepted:false,helpers:{},helpStep:0,busy:null,busyCorrect:false,helperFound:false,freeze:0});
 const persist=()=>{try{localStorage.setItem(savedKey,JSON.stringify(saved));}catch{}};
 function finish(){saved[U.day]=true;persist();U.finish();}
 const nbutton=(label,a,data='',cls='soft-button')=>B(label,'v3-'+a,data,cls);
 const sprite=(file,i,cols=3,rows=2)=>`<span class="v3-sprite" aria-hidden="true" style="background-image:url('assets/review-v3/${file==='winter-actions'?'winter-actions-v4':file}-sheet.png');background-size:${cols*100}% ${rows*100}%;background-position:${cols===1?0:i%cols/(cols-1)*100}% ${rows===1?0:Math.floor(i/cols)/(rows-1)*100}%"></span>`;
 const oldArt=window.LUMI_REVIEW_ART;
 const decor=['bell','star','bauble','lights','bow','garland','candycane','tinsel','stockings'], home=['stockings','wreath','candle','cushion'],places=['park','shop','postoffice','cinema','stadium','bank'],party=['invitation','clock','gift','chocolate','juice','salad','cake','balloons','bell'];
 window.LUMI_REVIEW_ART=(key,opts)=>{
  if([19,23].includes(U.day)&&decor.includes(key))return sprite('decorations-alpha',decor.indexOf(key),3,3).replace('v3-sprite','v3-sprite v3-alpha');
  if(U.day===19&&key==='tree')return '<span class="v3-tree-word" role="img" aria-label="Christmas tree"></span>';
  if(U.day===19&&home.includes(key))return sprite('home-decorations',home.indexOf(key),2,2);
  if(U.day===20&&places.includes(key))return sprite('places',places.indexOf(key));
  if(U.day===22&&party.includes(key))return sprite('party-items',party.indexOf(key),3,3);
  if(U.day===21&&U.parkActions.some(x=>x[0]===key))return sprite('winter-actions',U.parkActions.findIndex(x=>x[0]===key),3,3);
  if(U.day===27&&['skating','blizzard','walking','fire'].includes(key))return `<span class="v3-sound-word"><img src="assets/review-v3/video-stills/sounds-${key}.jpg" alt="${key==='walking'?'walking in snow':key}"></span>`;
  return oldArt?.(key,opts)||null;
 };
 const oldMoreArt=window.LUMI_MORE_ART;
 window.LUMI_MORE_ART=(key,opts)=>U.day===20&&places.includes(key)?sprite('places',places.indexOf(key)):oldMoreArt(key,opts);
 function order(key,n){return T().orders[key]||(T().orders[key]=U.shuffle(Array.from({length:n},(_,i)=>i)));}
 function target(key,n){return order(key,n)[S().index%n];}
 function advance(n){if(!S().correct)return;S().index++;S().correct=false;S().picked=null;S().message='';if(S().index===n){S().index=0;finish();}else U.render();}
 const soundButton=text=>nbutton('🔊 Listen','speak',`data-text="${E(text)}"`,'question-button');
 function answerCard(key,label,action,picture){return nbutton(picture+(U.isReader()?`<span>${E(label)}</span>`:''),action,`data-key="${E(key)}" aria-label="${E(label)}"`,'review-card '+(S().picked===key?(S().correct?'correct':'wrong'):''));}
 function video(key,extra=''){const m=V[key];return `<div class="v3-video"><video id="v3-video" data-video-key="${key}" controls playsinline preload="metadata" controlsList="nodownload" aria-label="${E(m.title)}"><source src="${m.file}" type="video/mp4"></video>${extra}</div>`;}
 const follow={body:['words','Body words'],seasons:['words','The seasons'],tree:['words','Christmas decorations'],peppa:['peppaQuiz','Let’s play!'],reindeer:['storyTransport','Santa’s journey'],cocoa:['recipe','Make cocoa']};
 function watch(key){const next=follow[key];return U.columns(video(key),`${U.lumi()}<h2>${E(V[key].title)}</h2><p>Watch, listen and join in.</p>${B(next[1],'page',`data-page="${next[0]}"`,'primary')}`);}
 for(const [d,key] of [[10,'body'],[16,'seasons'],[23,'tree'],[24,'peppa'],[25,'reindeer']]){
  if(!U.nav[d])U.nav[d]=[];
  U.nav[d].unshift(['watch-'+key,'Watch the video']);P['watch-'+key]=()=>watch(key);
 }
 U.nav[24]=[['watch-peppa','Watch the cartoon'],['peppaQuiz','Play with Peppa']];
 U.bases.nd.defs[24]={title:'Peppa’s Christmas',description:'Watch the cartoon. Listen and find.',award:'gift'};
 U.nav[25].splice(1,0,['storyTransport','Santa’s journey'],['reindeerWords','Meet the reindeer'],['reindeerMatch','Find the reindeer']);
 U.nav[26].splice(1,0,['watch-cocoa','Watch the recipe']);P['watch-cocoa']=()=>watch('cocoa');
 U.vocabulary[27]=[['skating','ice skating'],['blizzard','a blizzard'],['walking','walking in snow'],['fire','a fire']];
 U.nav[27]=[['words','Winter sound words'],['winterSounds','Listen and find']];
 U.bases.nd.defs[27].description='Learn the words. Listen to the winter sounds.';
 function familyPage(clothes=false){const i=target(S().page,6),role=U.family[i][0],line=(clothes?U.outfitClues:U.familyLines)[role];return U.columns(`<div class="review-gallery">${order('family-cards',6).map(j=>{const[k,n]=U.family[j];return `<button class="review-card ${S().picked===k?(S().correct?'correct':'wrong'):''}" data-action="rv-family-answer" data-role="${k}">${U.art('family-'+k)}${U.isReader()?`<span>${n}</span>`:''}</button>`;}).join('')}</div>`,`${U.lumi()}<p>${S().index+1} / 6</p>${soundButton(line)}${U.isReader()?`<p>${E(line)}</p>`:''}${U.nextButton()}`);}
 P.family=()=>familyPage();P.clothes=()=>familyPage(true);
 const oldOutfits=P.outfits;
 P.outfits=()=>{const index=S().index;S().index=target('outfits',3);const html=oldOutfits();S().index=index;return html;};
 P.forecast=()=>{const t=T(),c=U.cities[S().index%3],choice=(k,kind)=>nbutton(U.art(k)+`<span>${k}</span>`,'forecast-pick',`data-key="${k}" data-kind="${kind}" draggable="true" data-v3-drag="${kind}:${k}"`,'review-card '+(t.selected===kind+':'+k?'selected':''));return `<div class="review-columns v3-forecast"><section class="review-side">${U.lumi()}<h2>${c.name}</h2>${soundButton(`In ${c.name}, it’s ${c.weather} in ${c.season}.`)}<h3>A season</h3><div class="v3-small-deck">${U.seasons.map(k=>choice(k,'season')).join('')}</div><h3>The weather</h3><div class="v3-small-deck">${['snowy','rainy','sunny','cloudy','windy'].map(k=>choice(k,'weather')).join('')}</div>${nbutton('Check the towns','forecast-check','','primary')}</section><aside class="v3-town-column">${U.cities.map((city,i)=>`<section class="v3-town ${S().index===i?'selected':''}"><button data-action="rv-v3-city" data-index="${i}" aria-label="${city.name}">${sprite('towns',i,3,1)}<strong>${city.name}</strong></button><div class="v3-town-slots">${['season','weather'].map(kind=>`<button data-action="rv-v3-forecast-place" data-index="${i}" data-kind="${kind}" data-v3-drop="${kind}:${i}" aria-label="${kind} in ${city.name}">${(kind==='season'?t.seasons:t.weather)[city.name]?U.art((kind==='season'?t.seasons:t.weather)[city.name]):'+'}<span>${kind}</span></button>`).join('')}</div></section>`).join('')}</aside></div>`;};
 function peppaQuiz(){const i=target('peppa',A.day24.questions.length),q=A.day24.questions[i];return U.columns(`<img class="v3-scene" src="assets/review-v3/video-stills/${q.evidence}" alt="A scene from Peppa’s Christmas">`,`${U.lumi()}<h2>${S().index+1} / 5</h2>${soundButton(q.question)}${U.isReader()?`<p>${E(q.question)}</p>`:''}<div class="review-options">${order('peppa-options-'+i,q.choices.length).map(j=>{const label=q.choices[j];return nbutton(`${soundGlyph(label)}<span>${E(label)}</span>`,'peppa-answer',`data-key="${E(label)}"`,'soft-button');}).join('')}</div>${U.nextButton()}`);}
 const soundGlyph=text=>`<span aria-hidden="true">${({snowy:'❄',rainy:'🌧',sunny:'☀',red:'🔴',blue:'🔵',green:'🟢','a train':'🚂','a ball':'⚽','a kite':'🪁','a yo-yo':'🪀','a book':'📘','a teddy bear':'🧸','on the tree':'🎄','under the bed':'🛏','in the car':'🚗'})[text]||'🔊'}</span>`;
 P.peppaQuiz=peppaQuiz;
 const reindeer=A.day25.reindeer;
 function reindeerPic(r){return `<span class="v3-reindeer-frame"><img class="v3-reindeer" src="assets/review-v3/video-stills/${r.reference}" alt="${E(r.name)}"></span>`;}
 P.reindeerWords=()=>U.columns(`<div class="review-gallery">${reindeer.map(r=>nbutton(reindeerPic(r)+`<span>${r.name}</span>`,'speak',`data-text="${r.name}"`,'review-card')).join('')}</div>`,`${U.lumi()}<h2>Meet Santa’s reindeer</h2><p>Tap, listen and say.</p>${B('Find the reindeer','page','data-page="reindeerMatch"','primary')}`);
 P.reindeerMatch=()=>{const i=target('reindeer',9),r=reindeer[i];return U.columns(`<div class="review-gallery">${order('reindeer-cards',9).map(j=>answerCard(reindeer[j].name,reindeer[j].name,'reindeer-answer',reindeerPic(reindeer[j]))).join('')}</div>`,`${U.lumi()}<h2>Find the reindeer</h2><p>${S().index+1} / 9</p>${soundButton('Where is '+r.name+'?')}${U.isReader()?`<p>Where is ${r.name}?</p>`:''}${U.nextButton()}`);};
 const travel=[{q:'How did Santa deliver presents before?',answer:'on foot',options:['on foot','by bus','by sleigh'],image:'santa-on-foot.jpg'},{q:'How does Santa travel now?',answer:'by sleigh',options:['by train','by sleigh','by bike'],image:'santa-sleigh.jpg'}];
 P.storyTransport=()=>{const q=travel[S().index%2];return U.columns(`<img class="v3-scene" src="assets/review-v3/video-stills/${q.image}" alt="Santa’s journey">`,`${U.lumi()}<h2>Before and now</h2>${soundButton(q.q)}${U.isReader()?`<p>${q.q}</p>`:''}${q.options.map(k=>nbutton(U.art(k==='on foot'?'running':k.replace('by ','')==='sleigh'?'sleigh':k.replace('by ',''))+`<span>${k}</span>`,'travel-answer',`data-key="${k}"`,'review-card')).join('')}${U.nextButton()}`);};
 P.tickets=()=>{const base=U.bases.nd,{tickets,transportQuestions}=base.data,s=base.state,q=transportQuestions[Math.min(s.q.index,5)],person=tickets.find(t=>t.name===q.person);return U.columns(`<div class="v3-people-row">${tickets.map(t=>`<button class="review-card ${s.ticketSeen.includes(t.name)?'selected':''}" data-action="nd-ticket" data-key="${t.name}">${U.art(t.art)}<span>${t.name}</span><strong>${s.ticketSeen.includes(t.name)?t.hour+':00':'?'}</strong><span>🔊</span></button>`).join('')}</div>`,`${soundButton(q.text)}${U.isReader()?`<h2>${q.text}</h2>`:''}<p>${s.q.index+1} / 6</p><div class="v3-ticket-options">${q.kind==='vehicle'?['bus','train','sleigh'].map(k=>`<button class="review-card" data-action="nd-transport-answer" data-key="${k}">${U.art(k)}<span>${k}</span></button>`).join(''):[9,10,11].map(h=>`<button class="review-card" data-action="nd-transport-answer" data-key="${h}">${U.art('clock',{hour:h})}<strong>${h}:00</strong></button>`).join('')}</div>${s.q.answered?`<p>${q.model}</p><button class="primary" data-action="nd-transport-next">Next</button>`:''}`);};
 const soundRounds=A.day27.rounds;
 function soundPicture(label){if(label==='walking in snow')return '<span class="v3-sound-emoji" aria-hidden="true">🥾❄️</span>';const keys={'ice skating':'skating',fox:'lumi',shoveling:'snowman','frozen river':'snowy',owl:'bird',blizzard:'windy','polar bear':'polarbear','snow falling':'snowflake',fire:'fireplace',penguin:'penguin',snowball:'snowball'};return U.art(keys[label]||label);}
 const soundChoices=q=>q.choices.map(k=>nbutton(soundPicture(k)+(U.isReader()?`<span>${k}</span>`:''),'sound-answer',`data-key="${k}" aria-label="${k}"`,'review-card')).join('');
 P.winterSounds=()=>{const t=T(),q=soundRounds[Math.min(t.round,3)],done=t.round===4;return U.columns(video('sounds'),`${U.lumi()}<h2>What can you hear?</h2><p id="v3-sound-count">${done?'4 / 4':t.round+1+' / 4'}</p><div id="v3-sound-options" class="v3-ticket-options" ${!t.locked?'hidden':''}>${soundChoices(q)}</div><p id="v3-sound-status" role="status">${done?'All four sounds found!':t.locked?'Choose a picture.':'Listen…'}</p>${nbutton('Hear the sound again','sound-replay',done?'disabled':'')}`);};
 const guests={Lumi:{art:'lumi',day:'Saturday',hour:3,snack:'cake'},Elf:{art:'elf',day:'Saturday',hour:5,snack:'juice'},Snowman:{art:'snowman',day:'Sunday',hour:4,snack:'chocolate'}};
 function invite(){const t=T(),g=guests[t.guest],line=`I’m free on ${g.day} at ${g.hour}.`;return U.columns(`<section class="v3-party-card"><h2>You’re invited!</h2>${U.art('invitation')}<p>${t.guest}</p><div class="button-row">${U.weekdays.map(k=>nbutton(k,'invite-day',`data-key="${k}"`,t.day===k?'secondary':'soft-button')).join('')}</div><div class="button-row">${Array.from({length:12},(_,i)=>nbutton((i+1)+':00','invite-hour',`data-key="${i+1}"`,t.hour===i+1?'secondary':'soft-button')).join('')}</div>${nbutton('Send my invitation','invite-send',t.day&&t.hour?'':'disabled','primary')}${t.accepted?`<p>Yes, I can! Thank you!</p><h3>A treat for ${t.guest}</h3>${soundButton('I’d like some '+g.snack+', please.')}<div class="v3-small-deck">${['cake','juice','chocolate'].map(k=>nbutton(U.art(k)+`<span>${k}</span>`,'invite-snack',`data-key="${k}"`,'review-card')).join('')}</div>`:''}</section><div class="v3-party-arrivals">${Object.keys(t.invites).map(k=>`<span>${U.art(guests[k].art)}<strong>${k} ✓</strong></span>`).join('')}</div>`,`${U.lumi()}<h2>Invite three friends</h2><p>${Object.keys(t.invites).length} / 3 guests ready</p><div class="v3-guests-column">${Object.entries(guests).map(([k,v])=>nbutton(U.art(v.art)+`<span>${k}${t.invites[k]?' ✓':''}</span>`,'invite-guest',`data-key="${k}"`,'review-card '+(t.guest===k?'selected':''))).join('')}</div>${soundButton(line)}${U.isReader()?`<p>${line}</p>`:''}`);}
 P.invite=invite;
 const jobs=[{key:'settable',request:'set the table',doing:'setting the table'},{key:'washcups',request:'wash the cups',doing:'washing the cups'},{key:'tidy',request:'tidy the room',doing:'tidying the room'}],helpers=['Lumi','Elf','Max','Snowman'],hero={Lumi:'lumi',Elf:'elf',Max:'family-brother',Snowman:'snowman'};
 P.helping=()=>{const t=T(),j=jobs[t.helpStep%3];return U.columns(`<div class="v3-helper-grid">${helpers.map(k=>nbutton(U.art(hero[k])+`<span>${k}</span>`,'ask-helper',`data-key="${k}"`,'review-card')).join('')}</div>`,`${U.lumi()}<h2>Can you help me?</h2>${U.art(j.key)}${soundButton('Can you '+j.request+', please?')}<p>Helper ${t.helperFound?'✓':'?'} · Busy friend ${t.busyCorrect?'✓':'?'}</p>${t.busy?`<h3>What is ${t.busy} doing?</h3><div class="review-options">${jobs.map(v=>nbutton(U.art(v.key)+(U.isReader()?`<span>${v.doing}</span>`:''),'busy-answer',`data-key="${v.key}" aria-label="${v.doing}"`,'review-card')).join('')}</div>`:''}${nbutton(t.helpStep===2?'Ready for our guests!':'Next job','help-next',t.helperFound&&t.busyCorrect?'':'disabled','primary')}`);};
 P.park=()=>{const s=S(),line=U.parkActions[target('park',9)][2];return U.columns(`<div class="review-gallery ${s.frozen?'frozen':'review-park-moving'}">${order('park-cards',9).map(i=>{const[k,label,phrase]=U.parkActions[i];return `<button class="review-card" data-action="rv-park-answer" data-key="${k}" data-motion="${k}" aria-label="${label}" ${s.frozen?'':'disabled'}>${sprite('winter-actions',i,3,3)}${U.isReader()&&s.frozen?`<span>${phrase}</span>`:''}</button>`;}).join('')}</div>`,`${U.lumi()}<h2>Freeze and find</h2><p>${s.index+1} / 9</p>${B(s.frozen?'Play!':'Freeze!','park-freeze','','primary')}${s.frozen?soundButton(line):''}${s.frozen&&U.isReader()?`<p>${line}</p>`:''}${U.nextButton()}`);};
 const oldHandle=window.LUMI_REVIEW_HANDLE;
 function handle(a,d){const t=T(),s=S(),day=U.day;
  if(a==='page'){saveVideo();if(d.page!==s.page){t.selected=null;t.locked=false;if(['family','clothes','outfits','park','peppaQuiz','reindeerMatch'].includes(d.page))delete t.orders[d.page==='reindeerMatch'?'reindeer':d.page==='peppaQuiz'?'peppa':d.page];}return false;}
  if(day===9&&['family-listen','family-answer'].includes(a)){const role=U.family[target(s.page,6)][0];if(a==='family-listen')U.say((s.page==='clothes'?U.outfitClues:U.familyLines)[role]);else U.check(d.role,role);return true;}
  if(day===15&&s.page==='outfits'&&['outfit-listen','outfit-answer'].includes(a)){const i=target('outfits',3);if(a==='outfit-listen')U.say(['She’s wearing a red hat and blue boots.','He’s wearing a blue hat and red boots.','He’s wearing a green hat and yellow boots.'][i]);else U.check(d.key,String(i));return true;}
  if(day===21&&s.page==='park'&&['park-freeze','park-listen','park-answer'].includes(a)){const q=U.parkActions[target('park',U.parkActions.length)];if(a==='park-answer'){if(s.frozen)U.check(d.key,q[0]);}else{if(a==='park-freeze'){s.frozen=!s.frozen;U.render();}if(s.frozen)U.say(q[2]);}return true;}
  if(a==='next'&&['peppaQuiz','reindeerMatch','storyTransport'].includes(s.page)){advance(s.page==='peppaQuiz'?5:s.page==='reindeerMatch'?9:2);return true;}
  if(!a.startsWith('v3-'))return false;
  const v=a.slice(3);
  if(v==='speak')U.say(d.text);
  else if(v==='city'){s.index=Number(d.index)%3;U.render();}
  else if(v==='forecast-pick'){t.selected=d.kind+':'+d.key;U.render();U.say(d.key);}
  else if(v==='forecast-place'){if(t.selected){const[kind,key]=t.selected.split(':');if(kind===d.kind){(kind==='season'?t.seasons:t.weather)[U.cities[Number(d.index)].name]=key;t.selected=null;U.render();}}}
  else if(v==='forecast-check'){if(U.cities.every(c=>t.seasons[c.name]===c.season&&t.weather[c.name]===c.weather))finish();else U.msg(false);}
  else if(v==='peppa-answer')U.check(d.key,A.day24.questions[target('peppa',5)].answer);
  else if(v==='reindeer-answer')U.check(d.key,reindeer[target('reindeer',9)].name);
  else if(v==='travel-answer')U.check(d.key,travel[s.index%2].answer);
  else if(v==='sound-replay'){const q=soundRounds[Math.min(t.round,3)],el=document.querySelector('#v3-video');if(el){t.locked=false;el.currentTime=q.listenFrom;document.querySelector('#v3-sound-options').hidden=true;el.play()?.catch(()=>{});}}
  else if(v==='sound-answer'&&t.locked&&t.round<4){const el=document.querySelector('#v3-video');if(d.key!==soundRounds[t.round].answer){document.querySelector('#v3-sound-status').textContent='Try again!';U.say('Try again!');}else{t.round++;t.locked=false;document.querySelector('#v3-sound-options').hidden=true;document.querySelector('#v3-sound-status').textContent=t.round===4?'All four sounds found!':'Hooray! Correct!';if(t.round===4){saved[27]=true;persist();s.done=true;finish();const fresh=document.querySelector('#v3-video');if(fresh){fresh.currentTime=116;fresh.play()?.catch(()=>{});}}else{document.querySelector('#v3-sound-options').innerHTML=soundChoices(soundRounds[t.round]);document.querySelector('#v3-sound-count').textContent=(t.round+1)+' / 4';el.play()?.catch(()=>{});}}}
  else if(v==='froze'){t.freeze=Math.min(3,t.freeze+1);if(t.freeze===3)finish();else document.querySelector('#v3-freeze-count').textContent=t.freeze+' / 3 freezes';}
  else if(v==='invite-guest'&&guests[d.key]){t.guest=d.key;t.accepted=false;t.day=null;t.hour=null;U.render();}
  else if(v==='invite-day'){t.day=d.key;t.accepted=false;U.render();}
  else if(v==='invite-hour'){t.hour=Number(d.key);t.accepted=false;U.render();}
  else if(v==='invite-send'){const g=guests[t.guest];t.accepted=t.day===g.day&&t.hour===g.hour;U.render();U.speak([`Come to my party on ${t.day}! It starts at ${t.hour}. Can you come?`,t.accepted?'Yes, I can! Thank you!':`Sorry, I can’t. I’m free on ${g.day} at ${g.hour}.`]);}
  else if(v==='invite-snack'&&t.accepted){if(d.key!==guests[t.guest].snack)U.msg(false);else{t.invites[t.guest]=true;if(Object.keys(t.invites).length===3)finish();else{U.render();U.say('Thank you! See you at the party!');}}}
  else if(v==='ask-helper'&&helpers.includes(d.key)){const j=jobs[t.helpStep%3];if(d.key===helpers[(t.helpStep+1)%4]){t.helperFound=true;U.render();U.say('Yes, of course!');}else{t.busy=d.key;t.busyCorrect=false;U.render();U.say('I’m busy. I’m '+jobs[(t.helpStep+1)%3].doing+'.');}}
  else if(v==='busy-answer'&&t.busy){t.busyCorrect=d.key===jobs[(t.helpStep+1)%3].key;U.msg(t.busyCorrect);}
  else if(v==='help-next'&&t.helperFound&&t.busyCorrect){if(t.helpStep===2)finish();else{t.helpStep++;t.helperFound=false;t.busyCorrect=false;t.busy=null;U.render();}}
  return true;
 }
 window.LUMI_REVIEW_HANDLE=(u,a,d,el)=>handle(a,d,el)||oldHandle?.(u,a,d,el)||false;
 let activeVideo=null,activeKey=null,drag=null;
 function saveVideo(){if(activeVideo&&activeKey&&Number.isFinite(activeVideo.currentTime))T().video[activeKey]=activeVideo.currentTime;}
 function cancel(){saveVideo();activeVideo?.pause();activeVideo=null;activeKey=null;}
 const oldAfter=window.LUMI_REVIEW_AFTER_RENDER;
 window.LUMI_REVIEW_AFTER_RENDER=()=>{oldAfter?.();const el=document.querySelector('#v3-video');if(!el?.dataset?.videoKey){activeVideo=null;activeKey=null;return;}activeVideo=el;activeKey=el.dataset.videoKey;const t=T(),key=activeKey;
  const restore=()=>{const at=t.video[key]||0;if(at>0&&Math.abs(el.currentTime-at)>1)el.currentTime=at;};el.addEventListener('loadedmetadata',restore,{once:true});
  const gate=()=>{if(key!=='sounds'||t.round>=4)return;const q=soundRounds[t.round],limit=q.pauseAt-.25;if(t.locked||el.currentTime>=limit){t.locked=true;if(el.currentTime>limit+.1)el.currentTime=limit;el.pause();const choices=document.querySelector('#v3-sound-options');if(choices)choices.hidden=false;const status=document.querySelector('#v3-sound-status');if(status)status.textContent='Choose a picture.';}};
  el.addEventListener('timeupdate',()=>{t.video[key]=el.currentTime;gate();});el.addEventListener('seeking',gate);el.addEventListener('play',gate);el.addEventListener('ended',()=>{t.watched[key]=true;});
 };
 document.addEventListener('dragstart',e=>{const n=e.target.closest?.('[data-v3-drag]');if(n){drag=n.dataset.v3Drag;e.dataTransfer?.setData('text/plain',drag);}});
 document.addEventListener('dragover',e=>{if(e.target.closest?.('[data-v3-drop]'))e.preventDefault();});
 document.addEventListener('drop',e=>{const n=e.target.closest?.('[data-v3-drop]');if(n&&drag){e.preventDefault();const[kind,index]=n.dataset.v3Drop.split(':');T().selected=drag;handle('v3-forecast-place',{kind,index});drag=null;}});
 window.LUMI_REVIEW_V3={T,handle,cancel,hasCompletion:d=>[22,24,27,28].includes(d),complete:d=>!!saved[d],sprite};
})();
