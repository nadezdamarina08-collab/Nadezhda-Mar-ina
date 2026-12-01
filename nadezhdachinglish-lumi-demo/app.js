(() => {
  'use strict';
  const $ = s => document.querySelector(s);
  const app = $('#app');
  const KEY = 'lumi-promo-two-days-v1';
  const esc = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const shuffle = values => { const a = [...values]; for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];} return a; };
  const wait = ms => new Promise(resolve => setTimeout(resolve,ms));
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem(KEY)||'{}') || {}; } catch {}
  const state = {
    screen:'welcome', day:1, mode:saved.mode==='reader'?'reader':'listener',
    completed:Array.isArray(saved.completed)?saved.completed.filter(n=>Number.isInteger(n)&&n>=1&&n<=2):[],
    games:saved.games&&typeof saved.games==='object'?saved.games:{},
    seen:!!saved.seen, muted:!!saved.muted,
    links:saved.links&&typeof saved.links==='object'?saved.links:{},
    activeGame:0, game:null, snowPage:0, story:0, storyPlaying:false, intro:0, introPlaying:false, snow:0
  };
  const persist = () => {try{localStorage.setItem(KEY,JSON.stringify({mode:state.mode,completed:state.completed,games:state.games,seen:state.seen,muted:state.muted,links:state.links}));}catch{}};
  let sceneToken=0, introToken=0, speechResolve=null, speechTimer=null, toastTimer=null, recordedAudio=null;
  const speechSupported = 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
  const voiceKey=text=>String(text).toLowerCase().replace(/[‘’]/g,"'").replace(/favourite/g,'favorite').replace(/colour/g,'color').replace(/[^a-z0-9']+/g,' ').trim();
  const recordedLines=new Map(Object.entries(window.LUMI_RECORDED_AUDIO||{}).map(([text,url])=>[voiceKey(text),url]));
  function stopSpeech(){
    clearTimeout(speechTimer);
    if(recordedAudio){recordedAudio.pause();recordedAudio=null;}
    if(speechSupported)window.speechSynthesis.cancel();
    if(speechResolve){const resolve=speechResolve;speechResolve=null;resolve();}
  }
  function say(text,lang='en-GB',speaker='lumi'){
    const clip=window.LUMI_CONFIG?.lessonAudio?.[state.day]?.[text] || window.LUMI_FINALE_AUDIO?.[state.day]?.[voiceKey(text)] || recordedLines.get(voiceKey(text));
    if(clip){document.querySelectorAll('video').forEach(v=>v.pause());return playRecorded(clip);}
    stopSpeech();
    if(state.muted || !speechSupported) return Promise.resolve();
    return new Promise(resolve=>{
      speechResolve=resolve;
      const u=new SpeechSynthesisUtterance(text);
      u.lang=lang;u.rate=lang.startsWith('en')?.78:.94;u.pitch=1.23;
      const voices=window.speechSynthesis.getVoices();
      const candidates=voices.filter(v=>v.lang.toLowerCase().startsWith(lang.slice(0,2).toLowerCase()));
      const preferred=candidates.find(v=>/female|samantha|zira|hazel|anna|irina|microsoft.*susan|google.*english/i.test(v.name));
      if(preferred||candidates[0])u.voice=preferred||candidates[0];
      const done=()=>{clearTimeout(speechTimer);if(speechResolve===resolve)speechResolve=null;resolve();};
      u.onend=done;u.onerror=done;
      speechTimer=setTimeout(done,Math.min(24000,Math.max(6000,text.length*130)));
      window.speechSynthesis.speak(u);
    });
  }
  function playRecorded(url,start=0,end=null){
    stopSpeech();
    if(state.muted)return Promise.resolve();
    return new Promise(resolve=>{
      const a=new Audio(url);recordedAudio=a;speechResolve=resolve;
      let finished=false;
      const done=()=>{if(finished)return;finished=true;a.pause();if(recordedAudio===a)recordedAudio=null;if(speechResolve===resolve)speechResolve=null;resolve();};
      a.onended=done;a.onerror=done;
      a.ontimeupdate=()=>{if(end!==null&&a.currentTime>=end)done();};
      a.onloadedmetadata=()=>{if(start)a.currentTime=start;};
      a.play().catch(done);
    });
  }
  function sceneVoice(index){
    const cfg=window.LUMI_CONFIG||{},clip=cfg.storyClips?.[index],cue=cfg.storyCues?.[index];
    if(clip)return playRecorded(clip);
    if(cfg.storyAudio&&cue)return playRecorded(cfg.storyAudio,cue.start,cue.end);
    return say(scenes[index].text,'en-GB');
  }
  if(speechSupported)window.speechSynthesis.getVoices();
  const praise=['Hooray! Correct!','Wow! That’s great!','Good job!','Great job!'];
  function celebrate(){say(praise[Math.floor(Math.random()*praise.length)]);}
  function toast(text){clearTimeout(toastTimer);const el=$('#toast');el.textContent=text;el.classList.add('visible');toastTimer=setTimeout(()=>el.classList.remove('visible'),3300);}

  const winter=[
    {key:'snow',ru:'snow',icon:'snow'},
    {key:'snowflake',ru:'snowflake',icon:'snowflake'},
    {key:'snowball',ru:'snowball',icon:'snowball'},
    {key:'snowman',ru:'snowman',icon:'snowman'}
  ];
  function icon(kind,colour='#62a4d8'){
    const common=`viewBox="0 0 200 160" aria-hidden="true" class="illustration"`;
    const shade='<ellipse cx="100" cy="140" rx="61" ry="10" fill="#b8d2d5" opacity=".3"/>';
    let art='';
    if(kind==='snow')art=`<rect x="12" y="12" width="176" height="130" rx="27" fill="#d7edf8"/><path d="M13 110Q40 73 77 112Q118 63 186 113V142H13" fill="#fff"/><path d="M15 126Q75 108 118 129Q155 113 185 126" fill="none" stroke="#bfdeed" stroke-width="4"/>${[35,76,122,160].map((x,i)=>`<path d="M${x} ${32+i%2*15}v18m-9-9h18m-15-6l12 12m0-12l-12 12" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`).join('')}`;
    if(kind==='snowflake')art=`<circle cx="100" cy="79" r="68" fill="#e7f4fa"/>${Array.from({length:6},(_,i)=>`<g transform="rotate(${i*60} 100 80)" stroke="#56a6d1" stroke-width="6" stroke-linecap="round" fill="none"><path d="M100 80V20m0 20L85 30m15 10l15-10m-15 31L82 49m18 12l18-12"/></g>`).join('')}<circle cx="100" cy="80" r="9" fill="white"/>`;
    if(kind==='snowball')art=`${shade}<circle cx="100" cy="81" r="55" fill="#fff" stroke="#a8cedf" stroke-width="4"/><path d="M57 106Q92 132 140 102" stroke="#d0e9f1" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M71 53Q80 39 97 36" fill="none" stroke="#eaf5fa" stroke-width="10" stroke-linecap="round"/><circle cx="128" cy="56" r="3" fill="#cfdfeb"/><circle cx="75" cy="81" r="3" fill="#cfdfeb"/><path d="M145 28v15m-7-7h14" stroke="#7db5d1" stroke-width="3"/>`;
    if(kind==='snowman')art=`${shade}<path d="M62 92L28 70m110 22l31-25" stroke="#856042" stroke-width="6" stroke-linecap="round"/><circle cx="100" cy="105" r="37" fill="white" stroke="#a9d2df" stroke-width="3"/><circle cx="100" cy="57" r="27" fill="white" stroke="#a9d2df" stroke-width="3"/><path d="M72 44Q100 6 128 44" fill="#b63340"/><path d="M72 43h56" stroke="#f1d8c3" stroke-width="9" stroke-linecap="round"/><circle cx="100" cy="22" r="8" fill="#fff8e8"/><circle cx="92" cy="56" r="3" fill="#334d55"/><circle cx="108" cy="56" r="3" fill="#334d55"/><path d="M103 64l22 7-23 3" fill="#f39b42"/><path d="M87 75q13 10 24 0" stroke="#3f5559" stroke-width="2.5" fill="none"/><path d="M77 83q24 9 46 0" stroke="#b63340" stroke-width="12"/><path d="M116 85v26" stroke="#b63340" stroke-width="10"/><circle cx="99" cy="105" r="3" fill="#425b5b"/><circle cx="99" cy="120" r="3" fill="#425b5b"/>`;
    return `<svg ${common}>${art}</svg>`;
  }
  const actionButton=(text,action,extra='',cls='primary')=>`<button class="${cls}" data-action="${action}" ${extra}>${text}</button>`;
  const snowParticles=()=>`<div class="snow-drift" aria-hidden="true">${Array.from({length:15},(_,i)=>`<i style="--left:${i*7}%;--delay:-${i*.71}s;--speed:${6+i%5}s"></i>`).join('')}</div>`;
  function renderHeader(){
    $('#header').innerHTML=`<button class="brand" data-action="calendar" aria-label="Lumi — open the demo calendar"><span class="brand-mark" aria-hidden="true"><img src="assets/lumi-hero.png" alt=""></span><span>Lumi’s Winter Adventure<small>2 FREE DAYS</small></span></button><div class="header-tools"><span class="header-progress">${state.completed.length} / 2 days</span><button class="icon-button" data-action="mute" aria-label="${state.muted?'Turn sound on':'Turn sound off'}" aria-pressed="${state.muted}">${state.muted?'🔇':'🔊'}</button></div>`;
  }
  function go(screen,day){
    if(screen==='day' && ![1,2].includes(Number(day))) {screen='calendar';day=1;}
    sceneToken++;introToken++;state.storyPlaying=false;state.introPlaying=false;stopSpeech();
    state.screen=screen;if(day)state.day=day;state.game=null;state.activeGame=0;
    if(screen==='day'&&state.day===2)state.snowPage=0;
    const hash=screen==='day'?`#day-${state.day}`:screen==='story'?'#story':screen==='welcome'?'#welcome':'#calendar';
    history.pushState({},'',hash);render();window.scrollTo({top:0});app.focus({preventScroll:true});
  }
  function render(){
    renderHeader();
    if(state.screen==='welcome')renderWelcome();
    else if(state.screen==='story')renderStory();
    else if(state.screen==='calendar')renderCalendar();
    else renderDay();
  }
  function promoOffer(){return `<aside class="promo-offer" lang="ru"><div><h2>Понравилось играть с Луми?</h2><p>В полном календаре — 31 день английских приключений для детей 6–10 лет.</p></div><a class="primary" href="https://vk.ru/wall-222902070_20" target="_blank" rel="noopener noreferrer">Узнать о полном календаре</a></aside>`;}
  function renderWelcome(){
    app.innerHTML=`<div class="welcome-wrap"><section class="welcome"><div class="welcome-content"><p class="eyebrow">Try 2 free days</p><h1>Lumi’s Winter<br>Adventure</h1><p>Meet Lumi. Play with snow. Let’s start!</p><div class="button-row">${actionButton('Start the story','story')}${actionButton('Play the demo','calendar','','soft-button')}</div><p class="small-note">Listen, choose and say. You can play without reading!</p></div></section>${promoOffer()}</div>`;
  }
  function awardArt(day){return day===1?'<img class="award-lumi" src="assets/lumi-hero.png" alt="Lumi">':`<div class="award-snow">${icon('snowman')}<span aria-hidden="true">❄</span></div>`;}
  function renderCalendar(){
    app.innerHTML=`<div class="calendar-wrap"><section class="calendar-shell" aria-labelledby="calendar-title"><div class="calendar-title"><p class="eyebrow">Try 2 free days</p><h1 id="calendar-title">Lumi’s Winter Adventure</h1><p>Pick a day. Let’s play!</p></div><div class="calendar-grid promo-days">${[1,2].map(n=>`<button class="day-box available ${state.completed.includes(n)?'done':''}" data-action="open-day" data-day="${n}" aria-label="${n} December — open${state.completed.includes(n)?', done':''}"><span class="day-number">${n}</span>${state.completed.includes(n)?`<span class="day-award">${awardArt(n)}</span>`:''}</button>`).join('')}</div><p class="promo-caption">1 · Hello, Lumi! &nbsp; 2 · Snow for Lumi</p></section><div class="calendar-footer"><p class="subtle">Finish a day to find a picture!</p>${actionButton('Watch the story again','story','','text-button')}</div>${promoOffer()}</div>`;
  }
  const scenes=[{"page": 1, "panel": 0, "speaker": "lumi", "text": "Hi! I’m Lumi. I’m a little fox. I help Father Frost get ready for the New Year!"}, {"page": 1, "panel": 1, "speaker": "lumi", "text": "Yesterday, Father Frost came to my house."}, {"page": 1, "panel": 2, "speaker": "father", "text": "Lumi, I have a special job for you!"}, {"page": 1, "panel": 3, "speaker": "father", "text": "Take these boxes to our friends. Let’s draw, sing, dance and play!"}, {"page": 2, "panel": 0, "speaker": "father", "text": "Let’s learn some English, too! Listen, say and play!"}, {"page": 2, "panel": 1, "speaker": "lumi", "text": "Wow! Thirty-one boxes! One box for each day!"}, {"page": 2, "panel": 2, "speaker": "father", "text": "Open one box every day. A surprise is waiting at the end!"}, {"page": 2, "panel": 3, "speaker": "lumi", "text": "A surprise? Where is it?"}, {"page": 3, "panel": 0, "speaker": "father", "text": "It’s a secret! The last box has a clue!"}, {"page": 3, "panel": 1, "speaker": "lumi", "text": "I jumped over three big snow piles. Oops! My mitten! But look — all the boxes are here!"}, {"page": 3, "panel": 2, "speaker": "lumi", "text": "Let’s have thirty-one days of fun! Draw, make, sing and dance with me!"}, {"page": 3, "panel": 3, "speaker": "lumi", "text": "Need help? Ask a grown-up. Open box number one. Let’s go!"}];
  function renderStory(){
    const s=scenes[state.story];
    app.innerHTML=`<section class="story-layout" aria-label="A little winter story"><div class="story-picture" role="img" aria-label="${s.speaker==='father'?'Father Frost and Lumi':'Lumi the fox'} in a winter story" style="--scene:url('assets/comic-${s.page}.png');--position:${s.panel%2*100}% ${Math.floor(s.panel/2)*100}%">${snowParticles()}</div><div class="story-caption"><p class="eyebrow">The story begins</p><h1>A special job</h1><div class="speech-bubble"><span class="speaker">${s.speaker==='father'?'Father Frost':'Lumi'}</span><p>${esc(s.text)}</p></div><div class="scene-meter" aria-label="Scene ${state.story+1} of ${scenes.length}">${scenes.map((_,i)=>`<span class="${i===state.story?'active':i<state.story?'past':''}"></span>`).join('')}</div><div class="story-navigation">${actionButton(state.storyPlaying?'Pause':'Listen to the story','story-play','','secondary')}${actionButton('Listen again','story-repeat','','soft-button')}</div><div class="story-navigation" style="margin-top:12px">${actionButton('Back','story-prev',state.story===0?'disabled':'','text-button')}${actionButton(state.story===scenes.length-1?'Open my calendar':'Next','story-next','','text-button')}</div><p class="story-note">${speechSupported?'Listen, read or turn the pages.':'No sound? Ask a grown-up for help.'}</p>${actionButton('Skip the story','calendar','','text-button')}</div></section>`;
  }
  async function playStory(){
    if(state.storyPlaying){state.storyPlaying=false;sceneToken++;stopSpeech();renderStory();return;}
    state.storyPlaying=true;const token=++sceneToken;
    while(state.screen==='story'&&token===sceneToken){
      renderStory();const s=scenes[state.story];
      await sceneVoice(state.story);
      if(token!==sceneToken)return;
      await wait(state.muted||!speechSupported?Math.max(3500,s.text.length*60):950);
      if(token!==sceneToken)return;
      if(state.story===scenes.length-1){state.seen=true;persist();go('calendar');return;}
      state.story++;
    }
  }

  const titles={1:'Hello, Lumi!',2:'Snow for Lumi'};
  const descriptions={1:'Watch Lumi. Say hello. Tell her about you.',2:'Listen, say and play. Let’s make it snow!'};
  const activities={2:[['🔊','Listen and say'],['❄','Find the picture'],['✨','Find the pairs']]};
  const gameKey=(day,id)=>`${day}:${state.mode}:${id}`;
  const gameDone=id=>!!state.games[gameKey(state.day,id)];
  function dayPrefix(){return `<div class="day-topline"><button class="back-button" data-action="calendar">My calendar</button><span class="date-label">${state.day} December</span></div><div class="day-intro"><h1>${titles[state.day]}</h1><p>${descriptions[state.day]}</p></div>`;}
  function renderDay(){
    if(state.day===1){renderDayOne();return;}
    if(state.day!==2){go('calendar');return;}
    const songPage=state.snowPage===1;
    app.innerHTML=`<div class="day-layout early-day early-day-2">${dayPrefix()}<div class="page-tabs">${actionButton('1 · Learn the words','ed-snow-page','data-page="0"',!songPage?'secondary':'soft-button')}${actionButton('2 · Snow and song','ed-snow-page','data-page="1"',songPage?'secondary':'soft-button')}</div><div class="mode-switch" role="group" aria-label="Choose how to play">${actionButton('Listen and play','mode','data-mode="listener"',state.mode==='listener'?'selected':'')}${actionButton('I can read','mode','data-mode="reader"',state.mode==='reader'?'selected':'')}</div>${songPage?renderSnowExtras():`${renderWinterShelf()}<nav class="activity-nav" aria-label="Three games">${activities[2].map(([emoji,title],i)=>`<button class="activity-tab ${state.activeGame===i?'selected':''}" data-action="game" data-game="${i}" aria-pressed="${state.activeGame===i}"><span class="tab-symbol" aria-hidden="true">${gameDone(i)?'★':emoji}</span><span>${title}</span></button>`).join('')}</nav><section class="play-area" id="play-area" aria-label="Game"></section><div class="page-bottom">${actionButton('Snow and song','ed-snow-page','data-page="1"')}</div>`}<div class="day-completion">${actionButton('I did it!','complete-day','','primary')}</div></div>`;
    if(!songPage)renderGame();
  }
  function renderWinterShelf(){return `<div class="learning-shelf" aria-label="Snow words">${winter.map(w=>`<button class="word-card" data-action="word" data-word="${w.key}" aria-label="Listen: ${w.key}"><span class="sound-badge" aria-hidden="true">♪</span>${icon(w.icon)}${state.mode==='reader'?`<span class="en-word">${w.key}</span>`:'<span class="ru-word" aria-hidden="true">🔊</span>'}</button>`).join('')}</div><div class="button-row">${actionButton(state.mode==='reader'?'What is it? It’s snow!':'What is it? Listen to Lumi','snow-question','','soft-button')}</div>`;}
  function getVideo(key){return window.LUMI_CONFIG?.[key]||'';}
  function mediaHTML(url,title){
    if(!url)return '';
    try{
      const isBundled=/^assets\/media\/[a-z0-9-]+\.(mp4|webm)$/i.test(url);
      const u=new URL(url,location.href);if(u.protocol!=='https:'&&!isBundled)return '';
      let id='';
      if(u.hostname==='youtu.be')id=u.pathname.slice(1).split('/')[0];
      if(['youtube.com','www.youtube.com','m.youtube.com','www.youtube-nocookie.com'].includes(u.hostname))id=u.searchParams.get('v')||u.pathname.match(/\/(?:embed|shorts)\/([^/?]+)/)?.[1]||'';
      if(/^[a-zA-Z0-9_-]{11}$/.test(id))return `<div class="video-wrap"><iframe src="https://www.youtube-nocookie.com/embed/${id}?rel=0" title="${esc(title)}" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>`;
      if(/\.(mp4|webm|ogg)$/i.test(u.pathname))return `<div class="video-block"><div class="video-wrap"><video controls preload="metadata" playsinline aria-label="${esc(title)}" ${isBundled&&url.includes('lumi-introduction')?'poster="assets/media/lumi-poster.jpg"':''}><source src="${esc(isBundled?url:u.href)}" type="video/mp4">This video cannot play here.</video></div><div class="button-row"><button class="soft-button video-control" data-action="play-video">Play video</button></div></div>`;
    }catch{}
    return '';
  }
  function renderSnowExtras(){return `<div class="compact-snow-song"><div class="snow-song-main"><section class="snow-mini"><h2>Make snow for Lumi</h2><button class="cloud-button" data-action="make-snow" aria-label="Make it snow">☁</button><span class="snow-count" id="snow-count">${state.snow?'Snow clouds: '+state.snow:'Snow!'}</span></section><section><h2>Little Snowflake</h2>${mediaHTML(getVideo('snowVideo'),'Little Snowflake')}${actionButton('Say the words','winter-repeat','','soft-button')}</section></div><aside class="song-text-panel"><details open><summary>Song text · For parents</summary><h3>Little Snowflake</h3><pre>${esc(window.LUMI_EARLY_CONTENT?.snowLyrics||'')}</pre><a class="soft-button" href="assets/handouts/little-snowflake.html" target="_blank" rel="noopener">Print song text</a></details></aside></div>`;}
  function newGame(){
    if(state.activeGame===0)return{type:'flash',index:0,finished:false};
    if(state.activeGame===1)return{type:'quiz',order:shuffle([...winter,...winter]),index:0,options:shuffle(winter),answered:false,picked:null};
    return{type:'pairs',cards:shuffle(winter.flatMap(w=>[{key:w.key,type:'sound',id:w.key+'-sound'},{key:w.key,type:'image',id:w.key+'-image'}])),selected:[],matched:[],finished:false};
  }
  function finishGame(){state.games[gameKey(state.day,state.activeGame)]=true;persist();state.game.finished=true;renderDay();celebrate();}
  function rewardHTML(){return `<div class="reward"><span class="reward-icon" aria-hidden="true">🌟</span><h2>Great job!</h2><p>Play again or try the next game.</p><div class="button-row">${actionButton('Play again','restart-game','','soft-button')}${state.activeGame<activities[state.day].length-1?actionButton('Next game','next-game'):actionButton('I did it!','complete-day')}</div></div>`;}
  function renderGame(){
    const area=$('#play-area');if(!area)return;
    if(!state.game)state.game=newGame();const g=state.game;
    if(g.finished){area.innerHTML=rewardHTML();return;}
    if(g.type==='flash'){
      const w=winter[g.index];
      area.innerHTML=`<p class="game-counter">Word ${g.index+1} of ${winter.length}</p><h2>Listen and say</h2><p class="instruction">Tap the picture. Listen. Say the word.</p><button class="lesson-card" data-action="word" data-word="${w.key}" aria-label="Listen: ${w.key}">${icon(w.icon)}${state.mode==='reader'?`<div class="big-word">${w.key}</div>`:''}<span>🔊 Listen</span></button><div>${actionButton('I said it!','flash-next')}</div>`;
    }else if(g.type==='quiz')renderQuiz(area,g);
    else if(g.type==='pairs')renderPairs(area,g);
  }
  function feedbackHTML(g){return `<div class="feedback ${g.answered?'good':g.picked?'try':''}" role="status">${g.answered?'Hooray! Correct!':g.picked?'Try again. Take your time!':'&nbsp;'}</div>${g.answered?actionButton('Next','question-next'):''}`;}
  function renderQuiz(area,g){
    const w=g.order[g.index];
    area.innerHTML=`<p class="game-counter">Round ${g.index+1} of ${g.order.length}</p><h2>Find the picture</h2><p class="instruction">Listen. Find the picture.</p>${actionButton('🔊 Listen','question-sound','','question-button')}<div class="choice-grid">${g.options.map(o=>`<button class="choice ${g.picked===o.key?(g.answered?'correct':'wrong'):''}" data-action="quiz-answer" data-key="${o.key}" aria-label="${esc(o.ru)}" ${g.answered?'disabled':''}>${icon(o.icon)}${state.mode==='reader'?`<span class="word-label">${o.key}</span>`:''}</button>`).join('')}</div>${feedbackHTML(g)}`;
  }
  function renderPairs(area,g){
    area.innerHTML=`<p class="game-counter">Pairs: ${g.matched.length} / 4</p><h2>Find the pairs</h2><p class="instruction">${state.mode==='reader'?'Tap a word. Find its picture.':'Tap a sound. Listen. Find its picture.'}</p><div class="pair-grid">${g.cards.map(card=>{const w=winter.find(w=>w.key===card.key);const done=g.matched.includes(card.key);return `<button class="pair-card ${g.selected.includes(card.id)?'selected':''} ${done?'matched':''}" data-action="pair" data-id="${card.id}" ${done?'disabled':''} aria-label="${card.type==='sound'?'Listen to a snow word':esc(w.ru)}">${card.type==='image'?icon(w.icon):state.mode==='reader'?`<span>${w.key}</span>`:'<span class="speaker-icon" aria-hidden="true">🔊</span>'}${done?'<span aria-hidden="true">★</span>':''}</button>`;}).join('')}</div><div class="feedback" role="status">${esc(g.message||'')}</div>`;
  }
  function questionSound(){const g=state.game;if(g?.type==='quiz')say(g.order[g.index].key);}
  function answerQuiz(key){const g=state.game;if(!g||g.answered)return;g.picked=key;g.answered=key===g.order[g.index].key;renderGame();if(g.answered)celebrate();else say('Try again!','en-GB');}
  function nextQuestion(){const g=state.game;if(!g||!g.answered)return;if(++g.index>=g.order.length){finishGame();return;}g.answered=false;g.picked=null;g.parts=[];g.chips=null;g.options=shuffle(winter);renderGame();questionSound();}
  function choosePair(id){
    const g=state.game;if(!g||g.type!=='pairs')return;const card=g.cards.find(c=>c.id===id);if(!card||g.matched.includes(card.key))return;
    if(card.type==='sound')say(card.key);
    if(g.selected.includes(id)){g.selected=[];g.message='';renderGame();return;}
    if(g.selected.length===0){g.selected=[id];g.message=card.type==='sound'?'Now find the picture.':'Now find the word or sound.';renderGame();return;}
    const previous=g.cards.find(c=>c.id===g.selected[0]);
    if(previous.type===card.type){g.selected=[id];g.message=card.type==='sound'?'Now pick a picture.':'Now pick a word or sound.';renderGame();return;}
    if(previous.key===card.key){g.matched.push(card.key);g.selected=[];g.message='Hooray! A pair!';if(g.matched.length===4){finishGame();return;}renderGame();celebrate();}
    else{g.selected=[];g.message='Not a pair. Try again!';renderGame();say('Try again!','en-GB');}
  }
  function makeSnow(){state.snow++;$('#snow-count').textContent='Snow clouds: '+state.snow;say('Snow!');if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;for(let i=0;i<18;i++){const flake=document.createElement('span');flake.className='snow-particle';flake.textContent='❄';flake.style.left=Math.random()*100+'vw';flake.style.animationDelay=Math.random()*.7+'s';document.body.append(flake);setTimeout(()=>flake.remove(),4000);}}

  const introLines=[{"text": "Hi! I’m Lumi. I’m a little fox.", "lang": "en-GB", "pause": 3500}, {"text": "Hello! Wave and say hello!", "lang": "en-GB", "pause": 3500}, {"text": "What is your name?", "lang": "en-GB", "pause": 3500}, {"text": "How old are you?", "lang": "en-GB", "pause": 3500}, {"text": "What is your favourite colour?", "lang": "en-GB", "pause": 3500}, {"text": "What is your favourite toy?", "lang": "en-GB", "pause": 3500}, {"text": "It’s lovely to meet you. Bye-bye!", "lang": "en-GB", "pause": 3500}];
  const introQuestions=[
    {title:'How are you?',hint:'Show Lumi how you feel.',en:'How are you today?'},
    {title:'What is your name?',hint:'Tell Lumi your name.',en:'What is your name?'},
    {title:'How old are you?',hint:'Show your age on your fingers.',en:'How old are you?'},
    {title:'What colour do you like?',hint:'Lumi likes orange. What about you?',en:'What is your favourite colour?'},
    {title:'What is your favourite toy?',hint:'Show Lumi your favourite toy.',en:'What is your favourite toy?'}
  ];
  function renderIntroQuestions(){return `<div class="hello-answers">${introQuestions.map((q,i)=>`<div class="hello-answer"><h3>${q.title}</h3>${actionButton('🔊','intro-question',`data-question="${i}" aria-label="${q.title}"`,'soft-button')}</div>`).join('')}</div>`;}
  function renderDayOne(){
    const video=mediaHTML(getVideo('introVideo'),'Meet Lumi'),line=introLines[state.intro];
    app.innerHTML=`<div class="day-layout early-day early-day-1">${dayPrefix()}<div class="compact-intro"><section class="intro-video-column">${video||`<div class="intro-player"><div class="portrait" role="img" aria-label="Lumi"></div><div><p>${esc(line.text)}</p>${actionButton('Meet Lumi','intro-play')}</div></div>`}</section><aside class="intro-question-column"><h2>Your turn!</h2>${renderIntroQuestions()}</aside></div><div class="day-completion">${actionButton('We are friends!','complete-day')}</div></div>`;
  }
  async function playIntro(){
    if(state.introPlaying){state.introPlaying=false;introToken++;stopSpeech();renderDayOne();return;}
    state.introPlaying=true;const token=++introToken;
    while(state.screen==='day'&&state.day===1&&token===introToken){
      renderDayOne();const l=introLines[state.intro];await say(l.text,l.lang);
      if(token!==introToken)return;
      await wait(l.pause||(state.muted||!speechSupported?Math.max(2800,l.text.length*65):600));
      if(token!==introToken)return;
      if(state.intro===introLines.length-1){state.introPlaying=false;state.intro=0;renderDayOne();toast('Lumi is happy to meet you! Now it is your turn.');return;}
      state.intro++;
    }
  }
  const successText="Great job! Come back tomorrow for a new adventure!";
  function successVoice(){if(state.day===1)return Promise.resolve();return say('Great job! You finished the demo!');}
  function markDay(){
    stopSpeech();
    document.querySelectorAll('video').forEach(v=>v.pause());
    if(!state.completed.includes(state.day))state.completed.push(state.day);
    persist();renderHeader();
    const dialog=$('#success-dialog');
    dialog.classList.remove('grand-finale-dialog');
    dialog.innerHTML=`<div class="success-art"><img src="assets/lumi-hero.png" alt="Lumi is happy"></div><p class="eyebrow">A picture for your calendar!</p><h2 id="success-title">Great job!</h2><p class="success-message">${state.day===2?'You finished the demo! More adventures are waiting in the full calendar.':'Great to meet you! Try the next day!'}</p><div class="button-row">${actionButton('Back to my calendar','reward-calendar')}${state.day===1?'':actionButton('🔊 Listen again','reward-repeat','','soft-button')}</div>`;
    if(state.day===2)dialog.innerHTML+=promoOffer();
    dialog.showModal();successVoice();
  }
  $('#success-dialog').addEventListener?.('close',stopSpeech);
  function routeFromHash(){
    sceneToken++;introToken++;stopSpeech();state.storyPlaying=false;state.introPlaying=false;state.game=null;state.activeGame=0;
    const match=location.hash.match(/^#day-(\d{1,2})$/);
    if(match&&Number(match[1])>=1&&Number(match[1])<=2){state.screen='day';state.day=Number(match[1]);}
    else if(/^#day-/.test(location.hash)){state.screen='calendar';history.replaceState({},'','#calendar');}
    else if(location.hash==='#story')state.screen='story';
    else if(location.hash==='#calendar'||state.seen)state.screen='calendar';
    else state.screen='welcome';
    render();
  }
  async function onAction(event){
    const el=event.target.closest('[data-action]');if(!el||el.disabled)return;
    const action=el.dataset.action;
    if(action==='play-video'){
      const video=el.closest('.video-block').querySelector('video');
      stopSpeech();
      if(video.paused){try{await video.play();el.textContent='Pause video';}catch{toast('Tap the play button on the video.');}}
      else{video.pause();el.textContent='Play video';}
      return;
    }
    if(action==='ed-snow-page'){stopSpeech();state.snowPage=Number(el.dataset.page)===1?1:0;renderDay();return;}
    if(action==='calendar'){go('calendar');return;}
    if(action==='story'){state.story=0;go('story');playStory();return;}
    if(action==='open-day'){const n=Number(el.dataset.day);if(![1,2].includes(n)){toast('Try day 1 or day 2.');return;}go('day',n);return;}
    if(action==='mode'){stopSpeech();state.mode=el.dataset.mode==='reader'?'reader':'listener';state.game=null;persist();renderDay();return;}
    if(action==='mute'){state.muted=!state.muted;stopSpeech();persist();renderHeader();return;}
    if(action==='complete-day'){markDay();return;}
    if(action==='story-play'){playStory();return;}
    if(action==='story-repeat'){state.storyPlaying=false;sceneToken++;const s=scenes[state.story];renderStory();sceneVoice(state.story);return;}
    if(action==='story-next'||action==='story-prev'){sceneToken++;state.storyPlaying=false;stopSpeech();if(action==='story-next'&&state.story===scenes.length-1){state.seen=true;persist();go('calendar');return;}state.story=Math.max(0,Math.min(scenes.length-1,state.story+(action==='story-next'?1:-1)));renderStory();return;}
    if(action==='word'){say(el.dataset.word);return;}
    if(action==='snow-question'){say("What is it? It’s snow!");return;}
    if(action==='game'){stopSpeech();state.activeGame=Number(el.dataset.game);state.game=null;renderDay();return;}
    if(action==='restart-game'){state.game=null;renderGame();return;}
    if(action==='next-game'){state.activeGame=Math.min(activities[state.day].length-1,state.activeGame+1);state.game=null;renderDay();return;}
    if(action==='flash-next'){if(++state.game.index>=winter.length)finishGame();else{renderGame();say(winter[state.game.index].key);}return;}
    if(action==='question-sound'){questionSound();return;}
    if(action==='quiz-answer'){answerQuiz(el.dataset.key);return;}
    if(action==='question-next'){nextQuestion();return;}
    if(action==='pair'){choosePair(el.dataset.id);return;}
    if(action==='make-snow'){makeSnow();return;}
    if(action==='winter-repeat'){for(const w of winter){await say(w.key);await wait(250);}return;}
    if(action==='reward-calendar'){$('#success-dialog').close();go('calendar');return;}
    if(action==='reward-repeat'){successVoice();return;}
    if(action==='intro-play'){playIntro();return;}
    if(action==='intro-restart'){introToken++;stopSpeech();state.introPlaying=false;state.intro=0;renderDayOne();return;}
    if(action==='intro-question'){say(introQuestions[Number(el.dataset.question)].en);return;}
    if(action==='hello-name'){say('I’m…');return;}
    if(action==='hello-age'){say('How old are you?');return;}
    if(action==='hello-like'){say('What do you like to do?','en-GB');return;}
  }
  document.addEventListener('play',event=>{if(event.target.tagName==='VIDEO'){stopSpeech();sceneToken++;introToken++;state.storyPlaying=false;state.introPlaying=false;}},true);
  document.addEventListener('pause',event=>{if(event.target.tagName==='VIDEO'){const b=event.target.closest('.video-block')?.querySelector('.video-control');if(b)b.textContent='Play video';}},true);
  document.addEventListener('visibilitychange',()=>{if(document.hidden){stopSpeech();sceneToken++;introToken++;state.storyPlaying=false;state.introPlaying=false;}});
  window.addEventListener('pagehide',stopSpeech);
  document.addEventListener('click',onAction);
  window.addEventListener('popstate',routeFromHash);
  routeFromHash();
})();
