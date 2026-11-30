(() => {
  'use strict';
  const $ = s => document.querySelector(s);
  const app = $('#app');
  const KEY = 'lumi-winter-advent-v1';
  const esc = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const shuffle = values => { const a = [...values]; for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];} return a; };
  const wait = ms => new Promise(resolve => setTimeout(resolve,ms));
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem(KEY)||'{}') || {}; } catch {}
  const state = {
    screen:'welcome', day:1, mode:saved.mode==='reader'?'reader':'listener',
    completed:Array.isArray(saved.completed)?saved.completed.filter(n=>Number.isInteger(n)&&n>=1&&n<=31):[],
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

  const colours=[
    {key:'red',ru:'red',hex:'#e75051',label:'#fff'},
    {key:'blue',ru:'blue',hex:'#4288d7',label:'#fff'},
    {key:'green',ru:'green',hex:'#52a96b',label:'#fff'},
    {key:'yellow',ru:'yellow',hex:'#f4ca48',label:'#62461d'},
    {key:'white',ru:'white',hex:'#fffdf4',label:'#425b5b'},
    {key:'orange',ru:'orange',hex:'#f29b42',label:'#673b25'},
    {key:'pink',ru:'pink',hex:'#ef94bd',label:'#6b3550'},
    {key:'purple',ru:'purple',hex:'#a18bd4',label:'#fff'}
  ];
  const winter=[
    {key:'snow',ru:'snow',icon:'snow'},
    {key:'snowflake',ru:'snowflake',icon:'snowflake'},
    {key:'snowball',ru:'snowball',icon:'snowball'},
    {key:'snowman',ru:'snowman',icon:'snowman'}
  ];
  const school=[
    {key:'book',ru:'book',colour:'red'},
    {key:'pen',ru:'pen',colour:'blue'},
    {key:'rubber',ru:'rubber',colour:'pink'},
    {key:'ruler',ru:'ruler',colour:'yellow'},
    {key:'table',ru:'table',colour:'green'},
    {key:'chair',ru:'chair',colour:'purple'},
    {key:'pencil',ru:'pencil',colour:'green'}
  ];
  const byColour=key=>colours.find(c=>c.key===key);
  const phraseFor=item=>`It's a ${item.colour} ${item.key}.`;
  function icon(kind,colour='#62a4d8'){
    const common=`viewBox="0 0 200 160" aria-hidden="true" class="illustration"`;
    const shade='<ellipse cx="100" cy="140" rx="61" ry="10" fill="#b8d2d5" opacity=".3"/>';
    let art='';
    if(kind==='snow')art=`<rect x="12" y="12" width="176" height="130" rx="27" fill="#d7edf8"/><path d="M13 110Q40 73 77 112Q118 63 186 113V142H13" fill="#fff"/><path d="M15 126Q75 108 118 129Q155 113 185 126" fill="none" stroke="#bfdeed" stroke-width="4"/>${[35,76,122,160].map((x,i)=>`<path d="M${x} ${32+i%2*15}v18m-9-9h18m-15-6l12 12m0-12l-12 12" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`).join('')}`;
    if(kind==='snowflake')art=`<circle cx="100" cy="79" r="68" fill="#e7f4fa"/>${Array.from({length:6},(_,i)=>`<g transform="rotate(${i*60} 100 80)" stroke="#56a6d1" stroke-width="6" stroke-linecap="round" fill="none"><path d="M100 80V20m0 20L85 30m15 10l15-10m-15 31L82 49m18 12l18-12"/></g>`).join('')}<circle cx="100" cy="80" r="9" fill="white"/>`;
    if(kind==='snowball')art=`${shade}<circle cx="100" cy="81" r="55" fill="#fff" stroke="#a8cedf" stroke-width="4"/><path d="M57 106Q92 132 140 102" stroke="#d0e9f1" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M71 53Q80 39 97 36" fill="none" stroke="#eaf5fa" stroke-width="10" stroke-linecap="round"/><circle cx="128" cy="56" r="3" fill="#cfdfeb"/><circle cx="75" cy="81" r="3" fill="#cfdfeb"/><path d="M145 28v15m-7-7h14" stroke="#7db5d1" stroke-width="3"/>`;
    if(kind==='snowman')art=`${shade}<path d="M62 92L28 70m110 22l31-25" stroke="#856042" stroke-width="6" stroke-linecap="round"/><circle cx="100" cy="105" r="37" fill="white" stroke="#a9d2df" stroke-width="3"/><circle cx="100" cy="57" r="27" fill="white" stroke="#a9d2df" stroke-width="3"/><path d="M72 44Q100 6 128 44" fill="#b63340"/><path d="M72 43h56" stroke="#f1d8c3" stroke-width="9" stroke-linecap="round"/><circle cx="100" cy="22" r="8" fill="#fff8e8"/><circle cx="92" cy="56" r="3" fill="#334d55"/><circle cx="108" cy="56" r="3" fill="#334d55"/><path d="M103 64l22 7-23 3" fill="#f39b42"/><path d="M87 75q13 10 24 0" stroke="#3f5559" stroke-width="2.5" fill="none"/><path d="M77 83q24 9 46 0" stroke="#b63340" stroke-width="12"/><path d="M116 85v26" stroke="#b63340" stroke-width="10"/><circle cx="99" cy="105" r="3" fill="#425b5b"/><circle cx="99" cy="120" r="3" fill="#425b5b"/>`;
    if(kind==='book')art=`${shade}<path d="M37 34h113l16 13v83H50l-13-14z" fill="${colour}" stroke="#3f515b" stroke-width="4" stroke-linejoin="round"/><path d="M50 46h113v80H50q-15-6-13-13V35q0 13 13 11" fill="${colour}"/><path d="M53 114h110v16H53q-13 0-15-8 1-8 15-8" fill="#fff8e8" stroke="#3f515b" stroke-width="3"/><path d="M55 121h102" stroke="#ccd8ce" stroke-width="2"/><path d="M104 57l8 15 17 2-13 11 4 17-16-9-15 9 3-17-13-11 17-2z" fill="#fff5bc"/><path d="M50 49v61" stroke="#ffffff66" stroke-width="5"/>`;
    if(kind==='pen')art=`${shade}<g transform="rotate(28 100 80)"><rect x="85" y="22" width="30" height="95" rx="7" fill="${colour}" stroke="#3f515b" stroke-width="3"/><path d="M85 111h30l-15 30z" fill="#bacbd3" stroke="#3f515b" stroke-width="3"/><path d="M94 23V9h12v14" fill="#657d91"/><rect x="83" y="25" width="34" height="30" rx="6" fill="${colour}" stroke="#3f515b" stroke-width="3"/><path d="M113 31v36" stroke="#eef4f3" stroke-width="5" stroke-linecap="round"/><path d="M93 60v44" stroke="#ffffff66" stroke-width="4"/><path d="M100 134v9" stroke="#3f515b" stroke-width="4"/></g>`;
    if(kind==='pencil')art=`${shade}<g transform="rotate(34 100 80)"><path d="M86 29h28v80l-14 34-14-34z" fill="${colour}" stroke="#3f515b" stroke-width="3"/><path d="M86 108h28l-14 35z" fill="#e9c293" stroke="#3f515b" stroke-width="3"/><path d="M95 132l5 12 5-12" fill="#3f515b"/><rect x="86" y="14" width="28" height="20" rx="5" fill="#ed9baf" stroke="#3f515b" stroke-width="3"/><path d="M86 35h28" stroke="#f8dfaf" stroke-width="9"/><path d="M95 44v60" stroke="#ffffff77" stroke-width="4"/></g>`;
    if(kind==='rubber')art=`${shade}<path d="M39 67l84-34 40 39-83 47-41-34z" fill="${colour}" stroke="#3f515b" stroke-width="4" stroke-linejoin="round"/><path d="M39 67l41 32 83-27v20l-83 38-41-35z" fill="${colour}" stroke="#3f515b" stroke-width="3"/><path d="M93 45l-42 18 40 35 42-17z" fill="#fff3da"/><path d="M91 98v26l43-19V81" fill="#e3d1bb"/><path d="M58 66l25-12" stroke="#fff9e9" stroke-width="5" stroke-linecap="round"/>`;
    if(kind==='ruler')art=`${shade}<g transform="rotate(-23 100 80)"><rect x="21" y="56" width="158" height="47" rx="7" fill="${colour}" stroke="#3f515b" stroke-width="3"/>${Array.from({length:14},(_,i)=>`<path d="M${34+i*10} 57v${i%5===0?24:13}" stroke="#705735" stroke-width="2"/>`).join('')}<circle cx="164" cy="89" r="5" fill="#fffae8"/></g>`;
    if(kind==='table')art=`${shade}<path d="M43 67v64m113-64v64" stroke="#617b8a" stroke-width="13" stroke-linecap="round"/><path d="M66 48v65m78-65v65" stroke="#8296a0" stroke-width="10" stroke-linecap="round"/><path d="M29 55l28-24h110l11 24-19 20H31z" fill="${colour}" stroke="#3f515b" stroke-width="4" stroke-linejoin="round"/><path d="M31 56h147v17H31z" fill="${colour}" stroke="#3f515b" stroke-width="3"/><path d="M52 44h103" stroke="#ffffff66" stroke-width="5" stroke-linecap="round"/>`;
    if(kind==='chair')art=`${shade}<path d="M66 73v65m72-65v65" stroke="#667a86" stroke-width="10" stroke-linecap="round"/><path d="M59 28v80m88-80v80" stroke="#677e8c" stroke-width="10" stroke-linecap="round"/><rect x="58" y="18" width="90" height="52" rx="12" fill="${colour}" stroke="#3f515b" stroke-width="3"/><path d="M57 84h94l7 18H49z" fill="${colour}" stroke="#3f515b" stroke-width="3" stroke-linejoin="round"/><path d="M71 30h63" stroke="#ffffff66" stroke-width="5" stroke-linecap="round"/>`;
    return `<svg ${common}>${art}</svg>`;
  }
  function paw(colour){return `<svg viewBox="0 0 140 130" aria-hidden="true"><g fill="${colour.hex}" stroke="${colour.key==='white'?'#9ab2bb':colour.hex}" stroke-width="3"><ellipse cx="30" cy="39" rx="14" ry="20" transform="rotate(-22 30 39)"/><ellipse cx="56" cy="24" rx="14" ry="21"/><ellipse cx="85" cy="24" rx="14" ry="21"/><ellipse cx="111" cy="39" rx="14" ry="20" transform="rotate(22 111 39)"/><path d="M70 55c-14-2-27 13-37 29-11 20 0 34 18 27 11 15 28 15 39 0 18 7 29-7 18-27C98 68 85 53 70 55z"/></g><path d="M46 86q15-21 25-20" stroke="#fff" stroke-opacity=".36" stroke-width="5" fill="none" stroke-linecap="round"/></svg>`;}
  function bag(){return `<svg viewBox="0 0 240 255" aria-hidden="true"><defs><linearGradient id="bag-fabric" x2=".9" y2="1"><stop stop-color="#d64d51"/><stop offset="1" stop-color="#8b1531"/></linearGradient></defs><ellipse cx="120" cy="235" rx="95" ry="13" fill="#915438" opacity=".16"/><path d="M67 51q5 39-22 77-29 48-14 79 23 36 89 34 67 2 89-34 15-32-14-79-27-39-22-77z" fill="url(#bag-fabric)" stroke="#821e30" stroke-width="5"/><path d="M65 23q26-14 55-2 29-12 55 2l-12 38H77z" fill="#b22d3d" stroke="#8d2034" stroke-width="5"/><path d="M78 57q42 14 84 0" stroke="#f5ca60" stroke-width="11" fill="none" stroke-linecap="round"/><path d="M85 65q-27 14-34 61m107-62q27 15 32 65" stroke="#eac062" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M120 103l14 29 32 4-23 22 5 32-28-15-28 15 5-32-23-22 32-4z" fill="#ffe191" stroke="#c78e35" stroke-width="4"/><path d="M57 163q-14 28-1 43" fill="none" stroke="#ed8180" stroke-width="8" stroke-linecap="round"/></svg>`;}
  const actionButton=(text,action,extra='',cls='primary')=>`<button class="${cls}" data-action="${action}" ${extra}>${text}</button>`;
  const snowParticles=()=>`<div class="snow-drift" aria-hidden="true">${Array.from({length:15},(_,i)=>`<i style="--left:${i*7}%;--delay:-${i*.71}s;--speed:${6+i%5}s"></i>`).join('')}</div>`;
  function renderHeader(){
    $('#header').innerHTML=`<button class="brand" data-action="calendar" aria-label="Lumi — open the calendar"><span class="brand-mark" aria-hidden="true"><img src="assets/lumi-hero.png" alt=""></span><span>Lumi’s Winter Adventure<small>31 DAYS OF FUN</small></span></button><div class="header-tools"><span class="header-progress">${state.completed.length} / 31 days</span><button class="icon-button" data-action="mute" aria-label="${state.muted?'Turn sound on':'Turn sound off'}" aria-pressed="${state.muted}">${state.muted?'🔇':'🔊'}</button></div>`;
  }
  function go(screen,day){
    sceneToken++;introToken++;state.storyPlaying=false;state.introPlaying=false;stopSpeech();
    window.LUMI_WINTER_DAYS?.cancel();
    window.LUMI_SHAPES?.cancel();
    window.LUMI_TOYS?.cancel();
    window.LUMI_PLAYGROUND?.cancel();
    window.LUMI_TRIALS?.cancel();
    window.LUMI_MORE_DAYS?.cancel();
    window.LUMI_EARLY_RECORDER?.cancel();
    state.screen=screen;if(day)state.day=day;state.game=null;state.activeGame=0;
    if(screen==='day'&&state.day===2)state.snowPage=0;
    if(screen==='day'&&window.LUMI_MORE_DAYS?.supports(state.day))window.LUMI_MORE_DAYS.reset(state.day);
    if(screen==='day'&&window.LUMI_TRIALS?.supports(state.day))window.LUMI_TRIALS.reset(state.day);
    if(screen==='day'&&state.day===8)window.LUMI_PLAYGROUND.reset();
    if(screen==='day'&&state.day===7)window.LUMI_TOYS.reset();
    if(screen==='day'&&state.day===6)window.LUMI_SHAPES.reset();
    if(screen==='day'&&window.LUMI_WINTER_DAYS?.supports(state.day))window.LUMI_WINTER_DAYS.reset(state.day);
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
  function renderWelcome(){
    app.innerHTML=`<div class="welcome-wrap"><section class="welcome"><div class="welcome-content"><p class="eyebrow">31 days of little wonders</p><h1>Lumi’s Winter<br>Adventure</h1><p>Open a little box each day. Play, learn and make winter magic with Lumi!</p><div class="button-row">${actionButton('Start the adventure','story')}${actionButton('My calendar','calendar','','soft-button')}</div><p class="small-note">First, a little story. Tap “Start the adventure” to listen.</p></div></section></div>`;
  }
  function paletteArt(){return `<svg class="illustration" viewBox="0 0 200 160" aria-hidden="true"><path d="M101 17c-53-1-87 39-83 81 5 38 40 51 68 36 14-8 0-20 10-28 13-10 24 12 42 7 42-12 51-45 28-71-15-17-37-25-65-25z" fill="#e8c795" stroke="#a97b48" stroke-width="4"/><ellipse cx="109" cy="57" rx="15" ry="11" fill="#fff9ed" stroke="#a97b48" stroke-width="3"/>${[['#e75051',55,58],['#f4ca48',46,91],['#52a96b',76,117],['#4288d7',143,85],['#a18bd4',147,48]].map(([c,x,y])=>`<circle cx="${x}" cy="${y}" r="12" fill="${c}"/><circle cx="${x-3}" cy="${y-4}" r="3" fill="#fff9"/>`).join('')}<g transform="rotate(25 150 110)"><path d="M145 68h11l-2 70h-7z" fill="#a96636"/><path d="M142 67h17v19h-17z" fill="#b8ccd5"/><path d="M142 67q-7-23 8-40 17 16 9 40z" fill="#e64c54"/></g></svg>`;}
  function awardArt(day){if(window.LUMI_MORE_DAYS?.supports(day))return window.LUMI_MORE_DAYS.award(day);if(window.LUMI_TRIALS?.supports(day))return window.LUMI_TRIALS.award(day);if(day===8)return window.LUMI_PLAYGROUND.crop([115,165,295,420]);if(day===7)return window.LUMI_TOYS.boxArt();if(day===6)return window.LUMI_SHAPES.art('star','#a18bd4',true);return day===1?'<img class="award-lumi" src="assets/lumi-hero.png" alt="Lumi">':day===2?`<div class="award-snow">${icon('snowman')}<span aria-hidden="true">❄</span></div>`:day===3?paletteArt():window.LUMI_WINTER_DAYS.art(day===4?'bell':'bird');}
  function renderCalendar(){
    app.innerHTML=`<div class="calendar-wrap"><section class="calendar-shell" aria-labelledby="calendar-title"><div class="calendar-title"><p class="eyebrow">One box. One little adventure.</p><h1 id="calendar-title">Lumi’s Winter Adventure</h1><p>Pick a day. Let’s play!</p></div><div class="calendar-grid">${Array.from({length:31},(_,i)=>{const n=i+1,ready=n<=31,done=state.completed.includes(n);return `<button class="day-box ${ready?'available':'locked'} ${done?'done':''}" data-action="open-day" data-day="${n}" ${ready?'':`aria-disabled="true"`} aria-label="${n} December${ready?' — open':' — coming later'}${done?', done':''}"><span class="day-number">${n}</span>${done?`<span class="day-award">${awardArt(n)}</span>`:''}</button>`;}).join('')}</div></section><div class="calendar-footer"><p class="subtle">Finish a day to find a picture!</p>${actionButton('Watch the story again','story','','text-button')}</div></div>`;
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

  const titles={1:'Hello, Lumi!',2:'Snow for Lumi',3:'Colours and secrets',4:'Winter treasures',5:'Lumi’s Frosty Garden',6:'Lumi’s Shape Workshop',7:'Toy Box and Friends',8:'Lumi’s Winter Playground'};
  const descriptions={1:'Watch Lumi. Say hello. Tell her about you.',2:'Listen, say and play. Let’s make it snow!',3:'Find the colour. What is in the magic bag?',4:'Learn the words. Find and count the winter treasures.',5:'Learn the words. Find four treasures in the garden!',6:'Learn five shapes. Make lovely figures. Find shapes in the toy room.',7:'Open the toy box. Meet four friends. Where are their toys?',8:'A snowy playground, little actions and happy toys.'};
  const activities={2:[['🔊','Listen and say'],['❄','Find the picture'],['✨','Find the pairs']],3:[['🐾','Colour paws'],['🎒','The magic bag'],['💬','Make a sentence'],['🎨','Listen and colour']]};
  const gameKey=(day,id)=>`${day}:${state.mode}:${id}`;
  const gameDone=id=>!!state.games[gameKey(state.day,id)];
  for(const [key,def] of Object.entries(window.LUMI_TRIALS?.defs||{})){titles[key]=def.title;descriptions[key]=def.description;}
  for(const [key,def] of Object.entries(window.LUMI_MORE_DAYS?.defs||{})){titles[key]=def.title;descriptions[key]=def.description;}
  function dayPrefix(){return `<div class="day-topline"><button class="back-button" data-action="calendar">My calendar</button><span class="date-label">${state.day} December</span></div><div class="day-intro"><h1>${titles[state.day]}</h1><p>${descriptions[state.day]}</p></div>`;}
  function renderDay(){
    if(window.LUMI_MORE_DAYS?.supports(state.day)){window.LUMI_MORE_DAYS.render();return;}
    if(window.LUMI_TRIALS?.supports(state.day)){window.LUMI_TRIALS.render();return;}
    if(state.day===8){window.LUMI_PLAYGROUND.render();return;}
    if(state.day===7){window.LUMI_TOYS.render();return;}
    if(state.day===6){window.LUMI_SHAPES.render();return;}
    if(state.day===1){renderDayOne();return;}
    if(window.LUMI_WINTER_DAYS?.supports(state.day)){window.LUMI_WINTER_DAYS.render();return;}
    const d=state.day,songPage=d===2&&state.snowPage===1;
    app.innerHTML=`<div class="day-layout early-day early-day-${d}">${dayPrefix()}${d===2?`<div class="page-tabs">${actionButton('1 · Learn the words','ed-snow-page','data-page="0"',!songPage?'secondary':'soft-button')}${actionButton('2 · Snow and song','ed-snow-page','data-page="1"',songPage?'secondary':'soft-button')}</div>`:''}<div class="mode-switch" role="group" aria-label="Choose how to play">${actionButton('Listen and play','mode','data-mode="listener"',state.mode==='listener'?'selected':'')}${actionButton('I can read','mode','data-mode="reader"',state.mode==='reader'?'selected':'')}</div>${songPage?renderSnowExtras():`${d===2?renderWinterShelf():renderColourShelf()}<nav class="activity-nav ${d===3?'four-activities':''}" aria-label="${d===3?'Four':'Three'} games">${activities[d].map(([emoji,title],i)=>`<button class="activity-tab ${state.activeGame===i?'selected':''}" data-action="game" data-game="${i}" aria-pressed="${state.activeGame===i}"><span class="tab-symbol" aria-hidden="true">${gameDone(i)?'★':emoji}</span><span>${d===3&&i===2&&state.mode==='listener'?'Listen and find':title}</span></button>`).join('')}</nav><section class="play-area" id="play-area" aria-label="Game"></section>${d===2?`<div class="page-bottom">${actionButton('Snow and song →','ed-snow-page','data-page="1"')}</div>`:''}`}<div class="day-completion">${actionButton('I did it!','complete-day','','primary')}</div></div>`;
    if(!songPage)renderGame();
  }
  function renderWinterShelf(){return `<div class="learning-shelf" aria-label="Snow words">${winter.map(w=>`<button class="word-card" data-action="word" data-word="${w.key}" aria-label="Listen: ${w.key}"><span class="sound-badge" aria-hidden="true">♪</span>${icon(w.icon)}${state.mode==='reader'?`<span class="en-word">${w.key}</span>`:'<span class="ru-word" aria-hidden="true">🔊</span>'}</button>`).join('')}</div><div class="button-row">${actionButton(state.mode==='reader'?'What is it? It’s snow!':'What is it? Listen to Lumi','snow-question','','soft-button')}</div>`;}
  function renderColourShelf(){return `<div class="button-row" aria-label="Listen to the colours">${colours.map(c=>`<button class="soft-button" data-action="word" data-word="${c.key}" style="padding:8px 14px;min-height:45px" aria-label="Listen: ${c.ru}"><span style="display:block;width:22px;height:22px;border-radius:7px;background:${c.hex};border:1px solid #71867c55" aria-hidden="true"></span>${state.mode==='reader'?c.key:'♪'}</button>`).join('')}</div>`;}
  function getVideo(key){return state.links[key]||window.LUMI_CONFIG?.[key]||'';}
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
  function renderColourExtras(){return '';}
  function renderPaint(area,g){
    const palette=[['black','#26292d'],['green','#52a96b'],['red','#e75051'],['blue','#4288d7'],['yellow','#f4ca48']],target=g.order[g.index];
    area.innerHTML=`<h2>Listen and colour</h2><div class="paint-layout"><div class="paint-things">${g.objects.map(key=>{const filled=g.painted[key]||(g.selected===key?g.colour:null),hex=palette.find(c=>c[0]===filled)?.[1]||'#ffffff';return `<button class="paint-thing ${filled?'':'paint-outline'} ${g.selected===key?'selected':''}" data-action="ed-paint-object" data-key="${key}" aria-label="${key}" ${g.painted[key]?'disabled':''}>${icon(key,hex)}${state.mode==='reader'?`<span>${key}</span>`:''}${g.painted[key]?'<b aria-hidden="true">✓</b>':''}</button>`;}).join('')}</div><aside class="paint-controls"><p class="game-counter">${g.index+1} / 5</p>${actionButton('🔊 Listen','ed-paint-listen','','question-button')}${state.mode==='reader'?`<p class="paint-model">It's a ${target.colour} ${target.key}.</p>`:''}<div class="paint-palette">${palette.map(([key,hex])=>`<button class="paint-colour ${g.colour===key?'selected':''}" data-action="ed-paint-colour" data-colour="${key}" style="--paint:${hex}" aria-label="${key}"><span></span>${state.mode==='reader'?key:''}</button>`).join('')}</div>${actionButton('Done','ed-paint-done','','primary')}<p class="feedback" role="status">${esc(g.message)}</p></aside></div>`;
  }
  function handlePaint(action,data){
    const g=state.game;if(!g||g.type!=='paint'||g.finished)return;
    if(action==='ed-paint-listen'){say(phraseFor(g.order[g.index]));return;}
    if(action==='ed-paint-object'&&g.objects.includes(data.key)&&!g.painted[data.key]){g.selected=data.key;g.colour=null;g.message='';renderGame();return;}
    if(action==='ed-paint-colour'){if(!g.selected){g.message='Choose a thing first.';renderGame();return;}if(['black','green','red','blue','yellow'].includes(data.colour)){g.colour=data.colour;renderGame();}return;}
    if(action==='ed-paint-done'){const target=g.order[g.index];if(g.selected!==target.key||g.colour!==target.colour){g.message='Listen and try again.';renderGame();say(phraseFor(target));return;}g.painted[target.key]=target.colour;g.index++;g.selected=null;g.colour=null;g.message='';if(g.index===5)finishGame();else{renderGame();say(phraseFor(g.order[g.index]));}}
  }
  function newGame(){
    const d=state.day,id=state.activeGame;
    if(d===2&&id===0)return{type:'flash',index:0,finished:false};
    if(d===2&&id===1)return{type:'quiz',order:shuffle([...winter,...winter]),index:0,options:shuffle(winter),answered:false,picked:null};
    if(d===2&&id===2)return{type:'pairs',cards:shuffle(winter.flatMap(w=>[{key:w.key,type:'sound',id:w.key+'-sound'},{key:w.key,type:'image',id:w.key+'-image'}])),selected:[],matched:[],finished:false};
    if(d===3&&id===0)return{type:'paws',order:shuffle(colours),index:0,options:shuffle(colours),answered:false,picked:null};
    if(d===3&&id===1)return{type:'bag',order:shuffle(school),index:0,revealed:false,finished:false};
    if(d===3&&id===3)return {type:'paint',order:[{key:'pen',colour:'black'},{key:'ruler',colour:'green'},{key:'book',colour:'red'},{key:'chair',colour:'blue'},{key:'pencil',colour:'yellow'}],objects:shuffle(['pen','ruler','book','chair','pencil']),index:0,painted:{},selected:null,colour:null,message:'',finished:false};
    return{type:'phrase',order:shuffle(school).slice(0,5),index:0,parts:[],answered:false,picked:null,options:[]};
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
    else if(g.type==='paws')renderPaws(area,g);
    else if(g.type==='bag')renderBag(area,g);
    else if(g.type==='paint')renderPaint(area,g);
    else renderPhrase(area,g);
  }
  function feedbackHTML(g){return `<div class="feedback ${g.answered?'good':g.picked?'try':''}" role="status">${g.answered?'Hooray! Correct!':g.picked?'Try again. Take your time!':'&nbsp;'}</div>${g.answered?actionButton('Next','question-next'):''}`;}
  function renderQuiz(area,g){
    const w=g.order[g.index];
    area.innerHTML=`<p class="game-counter">Round ${g.index+1} of ${g.order.length}</p><h2>Find the picture</h2><p class="instruction">Listen. Find the picture.</p>${actionButton('🔊 Listen','question-sound','','question-button')}<div class="choice-grid">${g.options.map(o=>`<button class="choice ${g.picked===o.key?(g.answered?'correct':'wrong'):''}" data-action="quiz-answer" data-key="${o.key}" aria-label="${esc(o.ru)}" ${g.answered?'disabled':''}>${icon(o.icon)}${state.mode==='reader'?`<span class="word-label">${o.key}</span>`:''}</button>`).join('')}</div>${feedbackHTML(g)}`;
  }
  function renderPairs(area,g){
    area.innerHTML=`<p class="game-counter">Pairs: ${g.matched.length} / 4</p><h2>Find the pairs</h2><p class="instruction">${state.mode==='reader'?'Tap a word. Find its picture.':'Tap a sound. Listen. Find its picture.'}</p><div class="pair-grid">${g.cards.map(card=>{const w=winter.find(w=>w.key===card.key);const done=g.matched.includes(card.key);return `<button class="pair-card ${g.selected.includes(card.id)?'selected':''} ${done?'matched':''}" data-action="pair" data-id="${card.id}" ${done?'disabled':''} aria-label="${card.type==='sound'?'Listen to a snow word':esc(w.ru)}">${card.type==='image'?icon(w.icon):state.mode==='reader'?`<span>${w.key}</span>`:'<span class="speaker-icon" aria-hidden="true">🔊</span>'}${done?'<span aria-hidden="true">★</span>':''}</button>`;}).join('')}</div><div class="feedback" role="status">${esc(g.message||'')}</div>`;
  }
  function renderPaws(area,g){
    area.innerHTML=`<p class="game-counter">Round ${g.index+1} of ${g.order.length}</p><h2>Colour paws</h2><p class="instruction">Listen. Tap the right colour.</p>${actionButton('🔊 Listen','question-sound','','question-button')}<div class="paw-field">${g.options.map((o,i)=>`<button class="paw-choice ${g.picked===o.key?(g.answered?'correct':'wrong'):''}" data-action="quiz-answer" data-key="${o.key}" style="--tilt:${[-9,7,-4,8,5,-7,4,-5][i]}deg;--lift:${i%2?8:0}px;--label-color:${o.label}" aria-label="${o.ru}" ${g.answered?'disabled':''}>${paw(o)}${state.mode==='reader'?`<span class="paw-label">${o.key}</span>`:''}</button>`).join('')}</div>${feedbackHTML(g)}`;
  }
  function renderBag(area,g){
    const o=g.order[g.index],c=byColour(o.colour);
    area.innerHTML=`<p class="game-counter">Object ${g.index+1} of ${g.order.length}</p><h2>The magic bag</h2><p class="instruction">Tap the bag. Say what you see. Say its colour, too!</p><div class="bag-stage"><button class="magic-bag" data-action="bag-open" aria-label="Open the magic bag">${bag()}</button>${g.revealed?`<div class="bag-object">${icon(o.key,c.hex)}<div class="bag-prompt">${state.mode==='reader'?`${o.colour} ${o.key}`:'What is it? What colour is it?'}</div></div>`:'<p class="bag-invitation">What is inside?</p>'}</div>${g.revealed?`${state.mode==='reader'?`<p class="phrase">${phraseFor(o)}</p>`:''}<div class="button-row">${actionButton('🔊 Listen','bag-model','','soft-button')}${actionButton('I said it!','bag-next')}</div><p class="small-help" style="margin-top:16px">Try first. Then listen to Lumi and say it again.</p>`:''}`;
  }
  function preparePhrase(g){
    const target=g.order[g.index];
    if(!g.chips)g.chips=shuffle(["It's",'a',target.colour,target.key+'.'].map((text,id)=>({text,id})));
    if(!g.options.length){
      const distract=shuffle(school.filter(s=>s.key!==target.key)).slice(0,2).map(s=>({...s,colour:shuffle(colours.filter(c=>c.key!==target.colour))[0].key}));
      g.options=shuffle([target,...distract]);
    }
  }
  function renderPhrase(area,g){
    preparePhrase(g);const target=g.order[g.index],c=byColour(target.colour);
    if(state.mode==='reader'){
      area.innerHTML=`<p class="game-counter">Sentence ${g.index+1} of ${g.order.length}</p><h2>Make a sentence</h2><p class="instruction">Look at the picture. Put the words in order. Say the sentence.</p><div class="phrase-object">${icon(target.key,c.hex)}</div><div class="phrase-slots">${[0,1,2,3].map(i=>`<span class="phrase-slot">${esc(g.parts[i]?.text||'…')}</span>`).join('')}</div><div class="chips">${g.chips.map(ch=>`<button class="chip" data-action="phrase-chip" data-id="${ch.id}" ${g.parts.some(p=>p.id===ch.id)||g.answered?'disabled':''}>${esc(ch.text)}</button>`).join('')}</div><div class="button-row">${actionButton('Start again','phrase-clear','','text-button')}${actionButton('🔊 Help','question-sound','','soft-button')}${g.parts.length===4&&!g.answered?actionButton('Check','phrase-check'):''}</div>${feedbackHTML(g)}`;
    }else{
      area.innerHTML=`<p class="game-counter">Round ${g.index+1} of ${g.order.length}</p><h2>Listen and find</h2><p class="instruction">Listen to Lumi. Find the right object and colour.</p>${actionButton('🔊 Listen','question-sound','','question-button')}<div class="choice-grid" style="grid-template-columns:repeat(3,1fr)">${g.options.map((o,i)=>`<button class="choice ${g.picked===String(i)?(g.answered?'correct':'wrong'):''}" data-action="phrase-answer" data-id="${i}" aria-label="${byColour(o.colour).ru}, ${o.ru}" ${g.answered?'disabled':''}>${icon(o.key,byColour(o.colour).hex)}</button>`).join('')}</div>${feedbackHTML(g)}`;
    }
  }
  function questionSound(){
    const g=state.game;if(!g)return;
    if(g.type==='quiz'||g.type==='paws')say(g.order[g.index].key);
    else if(g.type==='phrase')say(phraseFor(g.order[g.index]));
  }
  function answerQuiz(key){const g=state.game;if(!g||g.answered)return;g.picked=key;g.answered=key===g.order[g.index].key;renderGame();if(g.answered)celebrate();else say('Try again!','en-GB');}
  function nextQuestion(){const g=state.game;if(!g||!g.answered)return;if(++g.index>=g.order.length){finishGame();return;}g.answered=false;g.picked=null;g.parts=[];g.chips=null;g.options=g.type==='quiz'?shuffle(winter):g.type==='paws'?shuffle(colours):[];renderGame();questionSound();}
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
  function successVoice(){if(state.day===1)return Promise.resolve();if(state.day===31)return say('Great job! Thank you for playing with Lumi! Merry Christmas and Happy New Year!','en-GB');return window.LUMI_CONFIG?.praiseAudio?playRecorded(window.LUMI_CONFIG.praiseAudio):say(successText,'en-GB');}
  function markDay(){
    stopSpeech();
    document.querySelectorAll('video').forEach(v=>v.pause());
    if(!state.completed.includes(state.day))state.completed.push(state.day);
    persist();renderHeader();
    const dialog=$('#success-dialog');
    if(state.day===31&&window.LUMI_FINALE_DAYS?.complete(31)){openFinalCelebration();return;}
    dialog.classList.remove('grand-finale-dialog');
    dialog.innerHTML=`<div class="success-art"><img src="assets/lumi-hero.png" alt="Lumi is happy"></div><p class="eyebrow">A picture for your calendar!</p><h2 id="success-title">Great job!</h2><p class="success-message">${state.day===31?'Thank you for playing with Lumi!<br>Merry Christmas and Happy New Year!':'Come back tomorrow for a new adventure!'}</p><div class="button-row">${actionButton('Back to my calendar','reward-calendar')}${state.day===1?'':actionButton('🔊 Listen again','reward-repeat','','soft-button')}</div>`;
    dialog.showModal();successVoice();
  }
  function openFinalCelebration(){
    const finale=window.LUMI_FINALE_DAYS;if(!finale?.complete(31))return;
    const dialog=$('#success-dialog');dialog.classList.add('grand-finale-dialog');
    dialog.innerHTML=finale.celebrationHTML();if(!dialog.open)dialog.showModal();finale.startCelebration();
  }
  $('#success-dialog').addEventListener?.('close',()=>{stopSpeech();window.LUMI_FINALE_DAYS?.stopCelebration();});
  function routeFromHash(){
    sceneToken++;introToken++;stopSpeech();state.storyPlaying=false;state.introPlaying=false;state.game=null;state.activeGame=0;
    window.LUMI_WINTER_DAYS?.cancel();
    window.LUMI_SHAPES?.cancel();
    window.LUMI_TOYS?.cancel();
    window.LUMI_PLAYGROUND?.cancel();
    window.LUMI_TRIALS?.cancel();
    window.LUMI_MORE_DAYS?.cancel();
    window.LUMI_EARLY_RECORDER?.cancel();
    const match=location.hash.match(/^#day-(\d{1,2})$/);
    if(match&&Number(match[1])>=1&&Number(match[1])<=31){state.screen='day';state.day=Number(match[1]);}
    else if(location.hash==='#story')state.screen='story';
    else if(location.hash==='#calendar'||state.seen)state.screen='calendar';
    else state.screen='welcome';
    if(state.screen==='day'&&window.LUMI_MORE_DAYS?.supports(state.day))window.LUMI_MORE_DAYS.reset(state.day);
    if(state.screen==='day'&&window.LUMI_TRIALS?.supports(state.day))window.LUMI_TRIALS.reset(state.day);
    if(state.screen==='day'&&state.day===8)window.LUMI_PLAYGROUND.reset();
    if(state.screen==='day'&&state.day===7)window.LUMI_TOYS.reset();
    if(state.screen==='day'&&state.day===6)window.LUMI_SHAPES.reset();
    if(state.screen==='day'&&window.LUMI_WINTER_DAYS?.supports(state.day))window.LUMI_WINTER_DAYS.reset(state.day);
    render();
  }
  async function onAction(event){
    const el=event.target.closest('[data-action]');if(!el||el.disabled)return;
    const action=el.dataset.action;
    if(window.LUMI_EARLY_RECORDER?.handle(action))return;
    if(window.LUMI_WINTER_DAYS?.handle(action,el.dataset,el))return;
    if(window.LUMI_SHAPES?.handle(action,el.dataset,el))return;
    if(window.LUMI_TOYS?.handle(action,el.dataset,el))return;
    if(window.LUMI_PLAYGROUND?.handle(action,el.dataset,el))return;
    if(window.LUMI_TRIALS?.handle(action,el.dataset,el))return;
    if(window.LUMI_MORE_DAYS?.handle(action,el.dataset,el))return;
    if(action==='play-video'){
      const video=el.closest('.video-block').querySelector('video');
      stopSpeech();
      if(video.paused){try{await video.play();el.textContent='Pause video';}catch{toast('Tap the play button on the video.');}}
      else{video.pause();el.textContent='Play video';}
      return;
    }
    if(action.startsWith('ed-paint-')){handlePaint(action,el.dataset);return;}
    if(action==='ed-snow-page'){stopSpeech();state.snowPage=Number(el.dataset.page)===1?1:0;renderDay();return;}
    if(action==='lumi-mission'){if(window.LUMI_MORE_DAYS?.supports(state.day))window.LUMI_MORE_DAYS.mission();else say(descriptions[state.day]);return;}
    if(action==='calendar'){go('calendar');return;}
    if(action==='story'){state.story=0;go('story');playStory();return;}
    if(action==='open-day'){const n=Number(el.dataset.day);if(n<1||n>31){toast('The adventure for '+n+' December is coming later.');return;}go('day',n);if(n===31&&state.completed.includes(31))openFinalCelebration();return;}
    if(action==='mute'){window.LUMI_MORE_DAYS?.cancelAudio();state.muted=!state.muted;stopSpeech();persist();renderHeader();toast(state.muted?'Sound is off.':'Sound is on. Tap a word to listen.');return;}
    if(action==='story-play'){playStory();return;}
    if(action==='story-repeat'){state.storyPlaying=false;sceneToken++;const s=scenes[state.story];renderStory();sceneVoice(state.story);return;}
    if(action==='story-next'||action==='story-prev'){sceneToken++;state.storyPlaying=false;stopSpeech();if(action==='story-next'&&state.story===scenes.length-1){state.seen=true;persist();go('calendar');return;}state.story=Math.max(0,Math.min(scenes.length-1,state.story+(action==='story-next'?1:-1)));renderStory();return;}
    if(action==='mode'){stopSpeech();state.mode=el.dataset.mode;state.game=null;window.LUMI_WINTER_DAYS?.resetGame();window.LUMI_SHAPES?.resetGame();window.LUMI_TOYS?.resetGame();window.LUMI_PLAYGROUND?.resetGame();window.LUMI_TRIALS?.resetGame();window.LUMI_MORE_DAYS?.resetGame();persist();renderDay();return;}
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
    if(action==='bag-open'){state.game.revealed=true;renderGame();say('What’s this?');return;}
    if(action==='bag-model'){say(phraseFor(state.game.order[state.game.index]));return;}
    if(action==='bag-next'){if(++state.game.index>=state.game.order.length)finishGame();else{state.game.revealed=false;renderGame();}return;}
    if(action==='phrase-chip'){const g=state.game;if(g.answered)return;const ch=g.chips.find(c=>c.id===Number(el.dataset.id));if(ch&&!g.parts.some(p=>p.id===ch.id))g.parts.push(ch);renderGame();return;}
    if(action==='phrase-clear'){state.game.parts=[];state.game.picked=null;state.game.answered=false;renderGame();return;}
    if(action==='phrase-check'){const g=state.game;g.picked='check';g.answered=g.parts.map(c=>c.text).join(' ')===phraseFor(g.order[g.index]);renderGame();if(g.answered)celebrate();else say('Try again!','en-GB');return;}
    if(action==='phrase-answer'){const g=state.game;if(g.answered)return;g.picked=el.dataset.id;const o=g.options[Number(el.dataset.id)],target=g.order[g.index];g.answered=o.key===target.key&&o.colour===target.colour;renderGame();if(g.answered)celebrate();else say('Try again!','en-GB');return;}
    if(action==='make-snow'){makeSnow();return;}
    if(action==='winter-repeat'){for(const w of winter){await say(w.key);await wait(250);}return;}
    if(action==='school-repeat'){for(const w of school){await say(w.key);await wait(250);}return;}
    if(action==='reward-calendar'){$('#success-dialog').close();go('calendar');return;}
    if(action==='reward-repeat'){successVoice();return;}
    if(action==='complete-day'){if(window.LUMI_MORE_DAYS?.supports(state.day)&&!window.LUMI_MORE_DAYS.complete(state.day))return;if(window.LUMI_TRIALS?.supports(state.day)&&!window.LUMI_TRIALS.complete(state.day))return;if(state.day===8&&!window.LUMI_PLAYGROUND.complete())return;if(state.day===7&&!window.LUMI_TOYS.complete())return;if(state.day===6&&!window.LUMI_SHAPES.complete())return;if(state.day===5&&!window.LUMI_WINTER_DAYS.state.garden.finished)return;if(state.day===4&&window.LUMI_WINTER_DAYS.state.counting.answered.length!==5)return;markDay();return;}
    if(action==='intro-play'){playIntro();return;}
    if(action==='intro-restart'){introToken++;stopSpeech();state.introPlaying=false;state.intro=0;renderDayOne();return;}
    if(action==='intro-question'){say(introQuestions[Number(el.dataset.question)].en);return;}
    if(action==='hello-name'){say('I’m…');return;}
    if(action==='hello-age'){say('How old are you?');return;}
    if(action==='hello-like'){say('What do you like to do?','en-GB');return;}
  }
  document.addEventListener('play',event=>{if(event.target.tagName==='VIDEO'){stopSpeech();sceneToken++;introToken++;state.storyPlaying=false;state.introPlaying=false;}},true);
  document.addEventListener('pause',event=>{if(event.target.tagName==='VIDEO'){const b=event.target.closest('.video-block')?.querySelector('.video-control');if(b)b.textContent='Play video';}},true);
  document.addEventListener('click',onAction);
  window.addEventListener('popstate',routeFromHash);
  document.addEventListener('visibilitychange',()=>{if(document.hidden){window.LUMI_MORE_DAYS?.cancelAudio();stopSpeech();sceneToken++;introToken++;state.storyPlaying=false;state.introPlaying=false;}});
  window.addEventListener('pagehide',()=>{stopSpeech();window.LUMI_TRIALS?.cancel();
    window.LUMI_MORE_DAYS?.cancel();
    window.LUMI_EARLY_RECORDER?.cancel();});
  window.LUMI_WINTER_DAYS?.configure({
    icon,say,stop:stopSpeech,celebrate,prefix:dayPrefix,mode:()=>state.mode,
    modeButtons:()=>actionButton('Listen and play','mode','data-mode="listener"',state.mode==='listener'?'selected':'')+actionButton('I can read','mode','data-mode="reader"',state.mode==='reader'?'selected':''),
    gameDone:id=>!!state.games[gameKey(state.day,id)],
    markGame:id=>{state.games[gameKey(state.day,id)]=true;persist();},
    completeButton:enabled=>actionButton('I did it!','complete-day',enabled?'':'disabled')
  });
  window.LUMI_SHAPES?.configure({
    media:mediaHTML,say,stop:stopSpeech,celebrate,prefix:dayPrefix,mode:()=>state.mode,active:()=>state.screen==='day'&&state.day===6,
    modeButtons:()=>actionButton('Listen and play','mode','data-mode="listener"',state.mode==='listener'?'selected':'')+actionButton('I can read','mode','data-mode="reader"',state.mode==='reader'?'selected':''),
    gameDone:id=>!!state.games[gameKey(6,id)],markGame:id=>{state.games[gameKey(6,id)]=true;persist();},
    completeButton:enabled=>actionButton('I did it!','complete-day',enabled?'':'disabled')
  });
  window.LUMI_TOYS?.configure({
    media:mediaHTML,say,playRecorded,stop:stopSpeech,celebrate,prefix:dayPrefix,mode:()=>state.mode,active:()=>state.screen==='day'&&state.day===7,
    modeButtons:()=>actionButton('Listen and play','mode','data-mode="listener"',state.mode==='listener'?'selected':'')+actionButton('I can read','mode','data-mode="reader"',state.mode==='reader'?'selected':''),
    markGame:id=>{state.games[gameKey(7,id)]=true;persist();},
    completeButton:enabled=>actionButton('I did it!','complete-day',enabled?'':'disabled')
  });
  window.LUMI_PLAYGROUND?.configure({
    media:mediaHTML,say,stop:stopSpeech,celebrate,prefix:dayPrefix,mode:()=>state.mode,active:()=>state.screen==='day'&&state.day===8,
    modeButtons:()=>actionButton('Listen and play','mode','data-mode="listener"',state.mode==='listener'?'selected':'')+actionButton('I can read','mode','data-mode="reader"',state.mode==='reader'?'selected':''),
    markGame:id=>{state.games[gameKey(8,id)]=true;persist();},
    completeButton:enabled=>actionButton('I did it!','complete-day',enabled?'':'disabled')
  });
  window.LUMI_TRIALS?.configure({
    say,stop:stopSpeech,celebrate,prefix:dayPrefix,mode:()=>state.mode,active:()=>state.screen==='day'&&state.day>=9&&state.day<=17,
    modeButtons:()=>actionButton('Listen and play','mode','data-mode="listener"',state.mode==='listener'?'selected':'')+actionButton('I can read','mode','data-mode="reader"',state.mode==='reader'?'selected':''),
    markGame:id=>{state.games[gameKey(state.day,id)]=true;persist();},
    completeButton:enabled=>actionButton('I did it!','complete-day',enabled?'':'disabled')
  });
  window.LUMI_MORE_DAYS?.configure({
    say,stop:stopSpeech,celebrate,prefix:dayPrefix,mode:()=>state.mode,soundEnabled:()=>!state.muted,active:()=>state.screen==='day'&&state.day>=18&&state.day<=31,
    modeButtons:()=>actionButton('Listen and play','mode','data-mode="listener"',state.mode==='listener'?'selected':'')+actionButton('I can read','mode','data-mode="reader"',state.mode==='reader'?'selected':''),
    markGame:id=>{state.games[gameKey(state.day,id)]=true;persist();},
    completeButton:enabled=>actionButton('I did it!','complete-day',enabled?'':'disabled')
  });
  window.LUMI_EARLY_RECORDER?.configure({stop:stopSpeech,redraw:renderDay,active:()=>state.screen==='day'&&state.day===7&&window.LUMI_TOYS?.state.page===1&&window.LUMI_TOYS?.state.prepTab==='match'});
  routeFromHash();
})();
