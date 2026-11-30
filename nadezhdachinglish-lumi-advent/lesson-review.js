/* The November review: vocabulary first, then compact tasks. Existing media and
   legacy creative games remain available through the same calendar. */
(() => {
 'use strict';
 const $=s=>document.querySelector(s),esc=x=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
 const B=(label,action,data='',cls='soft-button')=>`<button class="${cls}" data-action="rv-${action}" ${data}>${label}</button>`;
 const lumi=()=>'<img class="review-lumi" src="assets/lumi-hero.png" alt="Lumi">';
 const colours={red:'#c54d59',blue:'#639dc6',green:'#6ca678',yellow:'#edc660',pink:'#df9ab4',purple:'#aa91c5',orange:'#eca568',white:'#fff9e8',brown:'#986e4f',black:'#364947'};
 const family=[['mum','Mum'],['dad','Dad'],['brother','Max'],['sister','Lily'],['grandma','Grandma'],['grandpa','Grandpa']];
 const familyLines={mum:'This is Lumi’s mum.',dad:'This is Lumi’s dad.',brother:'This is her brother. His name is Max. Where’s Max?',sister:'This is her sister. Her name is Lily. Where’s Lily?',grandma:'This is Lumi’s grandma.',grandpa:'This is Lumi’s grandpa.'};
 const outfitClues={mum:'She is wearing a red coat and a white hat. Who is it?',dad:'He is wearing a green coat and a brown hat. Who is it?',brother:'He is wearing a blue coat and a blue hat. Who is it?',sister:'She is wearing a pink coat and a pink hat. Who is it?',grandma:'She is wearing a green coat and glasses. Who is it?',grandpa:'He is wearing a blue coat and a grey scarf. Who is it?'};
 const moods=['happy','sad','scared','tired','angry','excited'];
 const sportData=[['skiing','skiing','winter','I can ski.'],['sledding','sledding','winter','I can go sledding.'],['skating','ice skating','winter','I can skate.'],['snowballs','a snowball fight','winter','I can throw snowballs.'],['swimming','swimming','summer','I can swim.'],['football','football','summer','I can play football.'],['cycling','cycling','summer','I can ride a bike.'],['volleyball','volleyball','summer','I can play volleyball.']];
 const routines=[['getup','get up'],['brush','brush my teeth'],['breakfast','have breakfast'],['lunch','have lunch'],['play','play with my toys'],['bed','go to bed']];
 const routineLines=['I get up at seven.','I brush my teeth.','I have breakfast.','I have lunch at one.','I play.','I go to bed at nine.'];
 const foods=[['apple','apples'],['banana','bananas'],['carrot','carrots'],['cheese','cheese'],['sandwich','sandwiches'],['juice','juice'],['chicken','chicken'],['fish','fish']];
 const foodFriends={Lumi:{role:'lumi',likes:['apple','carrot','cheese']},Max:{role:'family-brother',likes:['banana','sandwich','juice']},Dad:{role:'family-dad',likes:['chicken','fish','carrot']}};
 const seasons=['winter','spring','summer','autumn'];
 const weatherCards=[['snowy','snowy','winter'],['cold','cold','winter'],['rainy','rainy','spring'],['warm','warm','spring'],['sunny','sunny','summer'],['hot','hot','summer'],['windy','windy','autumn'],['cloudy','cloudy','autumn']];
 const cities=[{name:'Maple Hill',season:'winter',weather:'snowy'},{name:'Oakbridge',season:'spring',weather:'rainy'},{name:'Pineford',season:'summer',weather:'sunny'}];
 const weekdays=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
 const clubActions=[['football','play football'],['skating','go ice skating'],['listenmusic','listen to music'],['music','play music'],['cinema','go to the cinema'],['homework','do my homework'],['toys','play with my toys'],['phone','use my phone']];
 const weekPlan=['football','music','homework','skating','cinema','toys','listenmusic'];
 const homeWords=[['tree','decorate the Christmas tree'],['lights','lights'],['stockings','stockings'],['fireplace','fireplace'],['sofa','sofa'],['chimney','chimney'],['wreath','wreath'],['candle','candle'],['cushion','cushion']];
 const townWords=[['park','park'],['shop','shop'],['postoffice','post office'],['cinema','cinema'],['stadium','stadium'],['bank','bank'],['straight','go straight'],['left','turn left'],['right','turn right'],['stop','stop']];
 const parkActions=[['running','run','She’s running.'],['snowman','make a snowman','He’s making a snowman.'],['ball','play with a ball','They’re playing with a ball.'],['cutflake','cut out a snowflake','She’s cutting out a snowflake.'],['snowballs','have a snowball fight','They’re having a snowball fight.'],['snowtower','build a snow tower','He’s building a snow tower.'],['decorate','decorate the house','She’s decorating the house.'],['cocoa','make hot chocolate','He’s making hot chocolate.'],['sledding','go sledding','She’s going sledding.']];
 const partyWords=[['party','party'],['clock','time'],['gift','present'],['chocolate','chocolate'],['bell','bells'],['juice','juice'],['salad','salad'],['cake','cake'],['invitation','invitation'],['balloons','balloons']];
 const decorationWords=[['bell','bell'],['star','star'],['bauble','bauble'],['lights','lights'],['bow','bow'],['garland','garland']];
 const transportWords=[['train','train'],['bus','bus'],['sleigh','sleigh'],['car','car'],['bike','bike'],['plane','plane'],['boat','boat']];
 const cocoaWords=[['milk','milk'],['cocoa','cocoa'],['hotwater','hot water'],['spoon','stir'],['marshmallows','marshmallows']];
 const chores=[['settable','set the table'],['washcups','wash the cups'],['washdishes','wash the dishes'],['tidy','tidy the room'],['wrap','wrap the presents'],['tree','decorate the Christmas tree'],['vacuum','vacuum the floor'],['costume','put on costumes']];
 const vocabulary={9:family.map(([k,n])=>['family-'+k,k==='brother'||k==='sister'?k:k]),10:['head','shoulders','knees','toes','eyes','ears','mouth','nose','arms','legs'].map(k=>[k,k]),11:[['penguin','penguin'],['polarbear','polar bear'],['reindeer','reindeer'],['cat','cat'],['dog','dog'],['rabbit','rabbit']],12:sportData.map(a=>[a[0],a[1]]),13:moods.map(k=>['mood-'+k,k]),14:foods,15:['hat','coat','scarf','gloves','boots','dress','bow'].map(k=>[k,k]),16:seasons.map(k=>[k,k]),17:routines,18:clubActions,19:homeWords,20:townWords,21:parkActions.map(a=>[a[0],a[1]]),22:partyWords,23:decorationWords,25:transportWords,26:cocoaWords,28:chores};
 const nav={9:[['words','Meet the family'],['family','Listen and find'],['clothes','Who is wearing it?']],10:[['words','Body words'],['monsters','Build a monster'],['draw','Draw a monster']],11:[['words','Animal words'],['animals','Guess the animal'],['blur','A secret picture']],12:[['words','Winter and summer'],['seasonQuiz','Winter or summer?'],['sportSort','Sort the sports'],['sportRiddle','I can…']],13:[['comic','Lumi’s little comic'],['mirror','My feelings mirror'],['moodQuiz','Find the feeling'],['cloud','Word cloud'],['help','Help Lumi']],14:[['words','Food words'],['likes','I like / I don’t like'],['lunch','Pack a lunchbox']],15:[['words','Clothes words'],['missing','What is missing?'],['puzzle','Picture puzzle'],['outfits','Find a fox'],['dress','Dress a friend']],16:[['words','The seasons'],['weatherSort','Season pictures'],['forecast','Three towns']],17:[['words','My day words'],['routine','Lumi’s day']],18:[['weekWords','Your week'],['week','Lumi’s week']],19:[['words','Christmas at home'],['uncover','What is it?'],['missing','What is missing?'],['room','Decorate the room']],20:[['words','Places and directions'],['map','Deliver the letter']],21:[['words','Winter actions'],['park','Freeze and find']],22:[['words','Party words'],['invite','Invite a friend']],23:[['words','Christmas decorations'],['lumiTree','Lumi’s tree'],['myTree','My Christmas tree']],25:[['words','Transport words'],['tickets','Tickets, please!']],26:[['words','Cocoa words'],['recipe','Make cocoa']],27:[['sounds','Listen and find'],['soundRiddle','My sound riddle']],28:[['words','Get ready!'],['helping','Can you help me?']]};
 let day=9,hooks=null,voiceToken=0,drag=null,suppressClick=0,legacyRendering=false;
 const bases={tr:window.LUMI_TRIALS,nd:window.LUMI_MORE_DAYS},baseHooks={},baseDay={tr:9,nd:18},mem={};
 Object.assign(bases.tr.defs[10],{description:'Listen, draw or build a friendly little monster.'});
 Object.assign(bases.tr.defs[12],{title:'Lumi’s Sports Games',description:'Learn the sports. Sort winter and summer games.'});
 Object.assign(bases.tr.defs[13],{description:'Watch Lumi. Listen and play with feelings.'});
 Object.assign(bases.tr.defs[16],{description:'Learn the seasons. Listen to the weather in three towns.'});
 Object.assign(bases.tr.defs[17],{description:'Listen to Lumi’s day. Put the pictures in order.'});
 Object.assign(bases.nd.defs[18],{description:'Learn the days. Tell Lumi about your week.'});
 Object.assign(bases.nd.defs[19],{title:'Lumi’s Christmas Living Room',description:'Learn the Christmas words. Decorate a cosy room.'});
 Object.assign(bases.nd.defs[20],{title:'A Letter for the Post Office',description:'Learn the places. Help Lumi deliver a letter.'});
 Object.assign(bases.nd.defs[23],{description:'Find Lumi’s decorations. Make your own Christmas tree.'});
 let saved={};try{saved=JSON.parse(localStorage.getItem('lumi-review-20261130')||'{}')||{};}catch{}
 const S=()=>mem[day]||(mem[day]={page:nav[day][0][0],practice:'study',index:0,picked:null,correct:false,selected:null,message:'',good:false,done:!!saved[day],seen:[],sort:{},likes:{},packed:[],friend:'Lumi',mood:'happy',found:[],reveal:0,missingHidden:false,weather:{},week:{},ownWeek:{},order:Array(6).fill(null),tree:{bell:0,star:0,bauble:0,lights:0,bow:0,garland:0},treePicked:[],room:[],chefStep:0,recipePicked:[],costume:'coat',character:'Lumi',hat:'red',boots:'red',coat:'blue',bow:true,puzzle:[3,0,4,1,5,2],puzzlePick:null});
 const isReader=()=>hooks.mode()==='reader';
 const say=text=>hooks.say(text);
 function speak(lines){const token=++voiceToken,current=day;(async()=>{for(const line of lines){if(token!==voiceToken||day!==current||!hooks.active())return;await say(line);}})();}
 function finish(){S().done=true;saved[day]=true;try{localStorage.setItem('lumi-review-20261130',JSON.stringify(saved));}catch{}hooks.markGame(50);S().message='Great job!';S().good=true;render();say('Great job!');}
 function msg(correct){S().message=correct?'Hooray! Correct!':'Try again!';S().good=correct;render();say(S().message);}
 function svg(body){return `<svg class="trial-illustration" viewBox="0 0 200 170" aria-hidden="true"><rect x="3" y="3" width="194" height="164" rx="25" fill="#f8f3e5"/>${body}</svg>`;}
 function actionPicture(key){
  const fox='<image href="assets/lumi-hero.png" x="62" y="14" width="76" height="120"/>';
  const snow='<path d="M0 138q45-18 98 0t102 0v32H0" fill="#e5f2f8"/><path d="M10 137h180" stroke="#c5e1ed" stroke-width="3"/>';
  const props={skiing:'<path d="M37 142h126M43 150h126M45 68l-11 81m122-81l10 81" stroke="#b75851" stroke-width="5" stroke-linecap="round"/>',skating:'<path d="M67 135h33m5 0h31m-67-8v8m45-8v8" stroke="#718995" stroke-width="5"/>',sledding:'<path d="M34 132h133m-121 0 8 16m91-16-8 16M29 151h140q12 0 12-13" fill="none" stroke="#aa774d" stroke-width="6"/>',snowballs:'<g fill="white" stroke="#9dbfd0" stroke-width="2"><circle cx="35" cy="90" r="14"/><circle cx="158" cy="117" r="17"/><circle cx="163" cy="58" r="12"/></g>',swimming:'<path d="M0 105q25-18 50 0t50 0t50 0t50 0v65H0" fill="#73bad5"/><path d="M10 127q18-12 36 0t36 0t36 0t36 0t36 0" fill="none" stroke="white" stroke-width="5"/>',football:'<circle cx="151" cy="135" r="24" fill="#f5df97" stroke="#627e8b" stroke-width="3"/><path d="m151 120 12 8-5 14h-14l-5-14z" fill="#547e99"/>',volleyball:'<path d="M25 58v100m147-100v100M25 67h147m-147 14h147m-147 14h147" stroke="#8eab9d" stroke-width="2"/><circle cx="151" cy="39" r="20" fill="#efd899" stroke="#65869a" stroke-width="3"/>',cycling:'<g fill="none" stroke="#4e7c6a" stroke-width="5"><circle cx="53" cy="134" r="25"/><circle cx="146" cy="134" r="25"/><path d="m53 134 28-42 33 42H53l50-5 30-39 13 44M81 92h53"/></g>'};
  if(props[key])return svg(snow+fox+props[key]);
  return null;
 }
 function art(key,opts={}){
  const override=window.LUMI_REVIEW_ART?.(key,opts);if(override)return override;
  if(key==='lumi')return lumi();
  if(key.startsWith('mood-'))return window.LUMI_CHARACTERS.feeling(key.slice(5));
  if(key.startsWith('family-'))return window.LUMI_TRIAL_ART(key);
  if(actionPicture(key))return actionPicture(key);
  if(['winter','spring','summer','autumn'].includes(key))return window.LUMI_TRIAL_ART({winter:'snowy',spring:'rainy',summer:'sunny',autumn:'windy'}[key]);
  if(['cold','warm','hot'].includes(key))return svg(`<path d="M90 35a10 10 0 0 1 20 0v68a22 22 0 1 1-20 0z" fill="white" stroke="#6d9aa7" stroke-width="4"/><path d="M100 ${key==='cold'?92:key==='warm'?65:35}v60" stroke="${key==='cold'?'#79b2d2':'#cf5a54'}" stroke-width="8"/><circle cx="100" cy="125" r="14" fill="${key==='cold'?'#79b2d2':'#cf5a54'}"/>`);
  const basic={chicken:'<path d="M63 51q50-20 66 25l-21 38q-58 27-65-16 0-25 20-47" fill="#c48d53" stroke="#98613c" stroke-width="3"/><path d="m118 99 35 28m-7-9 6-10m-4 11 11-3" stroke="#f5ead0" stroke-width="15" stroke-linecap="round"/>',fish:'<path d="M32 88q55-67 113 0-58 64-113 0m104-1 38-30v60z" fill="#84b5c2" stroke="#527f8f" stroke-width="3"/><circle cx="61" cy="80" r="5" fill="#284a42"/>',bow:'<path d="M98 85Q34 24 37 67t61 18q68-66 65-17T98 85" fill="#c74d53" stroke="#a13944" stroke-width="3"/><circle cx="100" cy="84" r="14" fill="#db6863"/><path d="m93 93-20 44m34-44 20 44" stroke="#c74d53" stroke-width="18"/>',dress:'<path d="m68 29-19 24 18 15-18 71q52 18 102 0l-18-71 19-15-20-24q-32 23-64 0" fill="#83b6ce" stroke="#4e7f95" stroke-width="3"/><path d="M69 77h63" stroke="#eaa8bb" stroke-width="8"/>',lights:'<path d="M10 45q90 70 180 0" fill="none" stroke="#4f7765" stroke-width="4"/>'+[25,55,85,115,145,175].map((x,i)=>`<ellipse cx="${x}" cy="${63+Math.sin(i/5*Math.PI)*25}" rx="9" ry="14" fill="${i%2?'#eac56e':'#c75b62'}"/>`).join(''),stockings:'<path d="M65 30h56v65q44 2 40 25-2 22-32 22H65z" fill="#c7555b" stroke="#943e47" stroke-width="3"/><path d="M58 32h70" stroke="#fff6e1" stroke-width="18"/>',fireplace:'<path d="M34 53h132v97H34z" fill="#bd8765" stroke="#8c634c" stroke-width="4"/><path d="M62 145V94q38-39 76 0v51z" fill="#6b5144"/><path d="M82 137q-23-27 8-51 2 26 20 4 37 32 10 50" fill="#ed9a4d"/><path d="M24 49h152" stroke="#d6b38c" stroke-width="15"/>',chimney:'<path d="M64 42h71v99H64z" fill="#b9775b" stroke="#98624d" stroke-width="3"/><path d="M55 42h88" stroke="#cc9b79" stroke-width="18"/><path d="M91 26q-23-17 0-27m25 28q-20-18 0-27" fill="none" stroke="#cad7d4" stroke-width="7"/>',wreath:'<circle cx="100" cy="86" r="48" fill="none" stroke="#578768" stroke-width="25"/><g fill="#c45454"><circle cx="64" cy="58" r="7"/><circle cx="140" cy="65" r="7"/><circle cx="137" cy="115" r="7"/></g><path d="m85 120 15-13 18 13-18 7z" fill="#c45454"/>',candle:'<rect x="77" y="66" width="47" height="79" rx="5" fill="#d3665f"/><path d="M100 60q-31-20 1-48 31 30-1 48" fill="#ebbb58"/><path d="M62 148h77" stroke="#b89559" stroke-width="9"/>',cushion:'<rect x="43" y="42" width="114" height="100" rx="20" fill="#b65d65" stroke="#e0a79c" stroke-width="7"/><path d="m70 69 61 46m-61 0 61-46" stroke="#e6b986" stroke-width="5"/>',chocolate:'<rect x="50" y="30" width="100" height="117" rx="7" fill="#80563f" stroke="#5e4332" stroke-width="4"/><path d="M83 30v117m34-117v117M50 69h100m-100 39h100" stroke="#b08865" stroke-width="5"/>',salad:'<path d="M34 80h132q-5 72-66 72-61 0-66-72" fill="#98bac2"/><g fill="#6c9b63"><circle cx="61" cy="72" r="23"/><circle cx="100" cy="64" r="26"/><circle cx="140" cy="73" r="22"/></g><g fill="#cb6260"><circle cx="76" cy="76" r="12"/><circle cx="127" cy="72" r="12"/></g>',cake:'<rect x="37" y="81" width="126" height="65" rx="8" fill="#dfa4af"/><path d="M37 89h126" stroke="#fff3d7" stroke-width="17"/><path d="M68 75V49m31 26V45m32 30V49" stroke="#78a8b4" stroke-width="8"/><g fill="#e6b44e"><ellipse cx="68" cy="38" rx="5" ry="10"/><ellipse cx="99" cy="34" rx="5" ry="10"/><ellipse cx="131" cy="38" rx="5" ry="10"/></g>',balloons:'<ellipse cx="71" cy="61" rx="30" ry="39" fill="#ca6670"/><ellipse cx="131" cy="57" rx="30" ry="39" fill="#85acbf"/><path d="m71 100 28 57m32-60-32 60" stroke="#ac9c77" stroke-width="2"/>',hotwater:'<path d="M56 73h86l-9 72H65z" fill="#83acba" stroke="#547c8c" stroke-width="3"/><path d="M139 83q45-8 18 38h-19" fill="none" stroke="#547c8c" stroke-width="8"/><path d="M77 58q-17-17 0-34m25 34q-17-17 0-34m25 34q-17-17 0-34" fill="none" stroke="#b3cbd0" stroke-width="5"/>'};
  if(basic[key])return svg(basic[key]);
  if(key==='party')return svg('<path d="M15 32q85 46 170 0" fill="none" stroke="#718d6c" stroke-width="3"/><path d="m25 39 10 26 18-18m23 8 12 26 13-24m26-5 13 22 12-26" fill="#c76369"/><path d="M36 116h128v34H36z" fill="#d7b07c"/><rect x="75" y="86" width="52" height="31" rx="5" fill="#d591a8"/><path d="M88 83V68m25 15V68" stroke="#73a4b2" stroke-width="5"/><ellipse cx="33" cy="80" rx="18" ry="25" fill="#94b9c6"/><path d="m33 104 10 44" stroke="#9a805b" stroke-width="2"/>');
  const more={phone:'<rect x="60" y="18" width="80" height="136" rx="12" fill="#46687a"/><rect x="68" y="34" width="64" height="97" rx="5" fill="#b9d7dc"/><circle cx="100" cy="142" r="5" fill="#f4dfb9"/>',plane:'<path d="m97 20 10 0 7 53 64 35v14l-64-17-3 34 17 13v9l-27-6-27 6v-9l17-13-3-34-64 17v-14l64-35z" fill="#8eb8ca" stroke="#567e91" stroke-width="3"/>',boat:'<path d="M32 114h137l-25 38H57z" fill="#b8665c" stroke="#804f45" stroke-width="3"/><path d="M100 24v90M100 28 49 103h51m9-66 44 66h-44" fill="#f0cf83" stroke="#7e7861" stroke-width="3"/><path d="M15 157q23-10 46 0t46 0t46 0t46 0" fill="none" stroke="#8abace" stroke-width="5"/>',vacuum:'<ellipse cx="85" cy="124" rx="41" ry="26" fill="#bf6264"/><circle cx="62" cy="145" r="12" fill="#536e73"/><circle cx="107" cy="145" r="12" fill="#536e73"/><path d="M108 109q43 0 19-48l23-25m0 0-5 65m-18 49h54" fill="none" stroke="#78999e" stroke-width="10" stroke-linecap="round"/>',washdishes:'<path d="M25 101h150v51H25z" fill="#99bdc6"/><ellipse cx="92" cy="100" rx="46" ry="16" fill="#d6e8e4"/><ellipse cx="93" cy="87" rx="32" ry="27" fill="#fff8e5" stroke="#bdc9ad" stroke-width="5"/><path d="M128 64V35q0-23-28-11v15" fill="none" stroke="#6f8e99" stroke-width="7"/><path d="M100 42v27" stroke="#81c0d9" stroke-width="5" stroke-dasharray="4 6"/>',snowtower:'<g fill="#fffefa" stroke="#a8cbdc" stroke-width="3"><path d="M48 91h104v62H48zM68 53h64v38H68zM88 24h24v29H88z"/><path d="M48 122h104M100 91v62M68 74h64M100 53v38"/></g>',cutflake:'<g stroke="#8ba7af" stroke-width="7" fill="none"><path d="m61 103 95-72m-79 72 69-69"/><circle cx="54" cy="121" r="21"/><circle cx="92" cy="124" r="20"/></g><g stroke="#78b5d1" stroke-width="4"><path d="M146 85v62m-29-47 58 32m0-32-58 32"/></g>',garland:'<path d="M19 75q81 72 162 0" fill="none" stroke="#50785e" stroke-width="18"/><g fill="#7b9f6c">'+Array.from({length:8},(_,i)=>`<ellipse cx="${25+i*21}" cy="${83+Math.sin(i/7*Math.PI)*36}" rx="13" ry="6" transform="rotate(${i%2?30:-30} ${25+i*21} ${83+Math.sin(i/7*Math.PI)*36})"/>`).join('')+'</g><g fill="#c25e58"><circle cx="56" cy="103" r="6"/><circle cx="116" cy="119" r="6"/><circle cx="159" cy="97" r="6"/></g>'};
  if(more[key])return svg(more[key]);
  if(['straight','left','right','stop'].includes(key))return svg(key==='stop'?'<rect x="53" y="39" width="94" height="94" rx="15" fill="#bf5a58"/><path d="M73 86h54" stroke="#fff7e7" stroke-width="14"/>':`<g transform="rotate(${key==='left'?-90:key==='right'?90:0} 100 85)"><path d="m100 24-45 47h30v74h30V71h30z" fill="#4e896f" stroke="#386453" stroke-width="3"/></g>`);
  if(['cinema','bank','stadium','postoffice','shop','park'].includes(key)){
   if(key==='park')return window.LUMI_MORE_ART('tree');
   if(key==='stadium')return svg('<ellipse cx="100" cy="93" rx="86" ry="56" fill="#c4b495"/><ellipse cx="100" cy="93" rx="66" ry="36" fill="#76a475"/><path d="M100 58v71m-50-54h100v39H50z" fill="none" stroke="#f6f2dc" stroke-width="3"/>');
   return svg(`<path d="M34 68h132v83H34z" fill="#d4b68a" stroke="#947a59" stroke-width="3"/><path d="m24 66 76-42 76 42z" fill="#648a75"/><path d="M47 79h20v59H47m86-59h20v59h-20" fill="#f5e2b6"/><rect x="82" y="107" width="36" height="44" fill="#82634c"/>${key==='cinema'?'<path d="M74 72h51v29H74z" fill="#3f5964"/><path d="m94 77 16 10-16 10z" fill="#f9e8c0"/>':key==='postoffice'?'<rect x="75" y="75" width="48" height="29" rx="3" fill="#fff5dd"/><path d="m75 76 24 17 24-17" fill="none" stroke="#b75c59" stroke-width="3"/>':key==='bank'?'<circle cx="99" cy="86" r="18" fill="#e0b960"/><path d="M99 74v24m-8-19q21-7 14 6-25-1-12 9h15" fill="none" stroke="#9c763f" stroke-width="3"/>':'<path d="M31 69h138l-14 27-20-12-18 12-17-12-18 12-17-12-19 12z" fill="#bf5f61"/>'}`);
  }
  if(['head','shoulders','knees','toes','eyes','ears','mouth','nose','arms','legs'].includes(key)){
   const point={head:[100,48,32],shoulders:[100,89,34],knees:[100,130,18],toes:[100,150,22],eyes:[100,51,12],ears:[100,30,29],mouth:[101,70,11],nose:[102,60,8],arms:[100,106,36],legs:[100,139,24]}[key];
   return svg(`<image href="assets/lumi-hero.png" x="40" y="4" width="120" height="158"/><ellipse cx="${point[0]}" cy="${point[1]}" rx="${point[2]}" ry="${Math.min(18,point[2])}" fill="none" stroke="#c25054" stroke-width="4"/>`);
  }
  const alias={snowballs:'snowball',decorate:'tree',toys:'teddy',homework:'book',listenmusic:'music',wrap:'gift',costume:'coat',skating:'skate'};
  if(alias[key])return art(alias[key],opts);
  return window.LUMI_MORE_ART(key,opts);
 }
 function card(key,label,action='word',data='',extra=''){return `<button class="review-card ${extra}" data-action="rv-${action}" data-key="${esc(key)}" ${data} aria-label="${esc(label)}">${art(key)}${isReader()?`<span class="review-word-label">${esc(label)}</span>`:'<span aria-hidden="true">🔊</span>'}</button>`;}
 function columns(left,right){return `<div class="review-columns"><section>${left}</section><aside class="review-side">${right}</aside></div>`;}
 function options(items,action){return `<div class="review-options">${items.map(([key,label])=>isReader()?B(esc(label),action,`data-key="${esc(key)}"`):`<div class="review-option-row">${B('🔊','option-sound',`data-text="${esc(label)}" aria-label="Listen to this answer"`)}${B('✓',action,`data-key="${esc(key)}" aria-label="Choose this answer"`)}</div>`).join('')}</div>`;}
 function feedback(){return `<p class="review-feedback ${S().good?'good':'try'}" role="status">${esc(S().message)}</p>`;}
 function nextButton(){return S().correct?B('Next','next','','primary'):'';}
 function selectedVocabulary(){return vocabulary[day]||[];}
 function practice(){
  const s=S(),list=selectedVocabulary(),item=list[s.index%list.length];
  const modes=[['study','Listen and say'],['listen','Listen and find'],['read',isReader()?'Choose the word':'Listen and choose'],['halves',isReader()?'Word halves':'Listen and match']];
  const menu=`<div class="review-practice-nav">${modes.map(([k,t])=>B(t,'practice',`data-mode="${k}"`,s.practice===k?'secondary':'soft-button')).join('')}</div>`;
  if(s.practice==='study'){
   const grouped=day===12?`<div class="review-columns">${['winter','summer'].map(season=>`<section class="review-side"><h2>${season==='winter'?'Winter sports':'Summer sports'}</h2><div class="review-sort-deck">${sportData.filter(a=>a[2]===season).map(a=>card(a[0],a[1])).join('')}</div></section>`).join('')}</div>`:`<div class="review-gallery">${list.map(([k,t])=>card(k,t)).join('')}</div>`;
   return menu+grouped;
  }
  const picks=shuffleStable(list,item[0]);
  if(s.practice==='listen'||!isReader()&&['read','halves'].includes(s.practice))return menu+columns(`<div class="review-gallery">${picks.map(([k,t])=>card(k,t,'practice-answer','',''+(s.picked===k?(s.correct?'correct':'wrong'):''))).join('')}</div>`,`${lumi()}<p class="review-counter">${s.index%list.length+1} / ${list.length}</p>${B('🔊 Listen','practice-listen','','question-button')}${nextButton()}`);
  if(s.practice==='read')return menu+columns(`<div class="review-picture">${art(item[0])}</div>`,`${lumi()}<h2>Choose the word</h2>${options(picks,'practice-answer')}${B('🔊 Listen','practice-listen')}${nextButton()}`);
  const split=Math.max(1,Math.floor(item[1].length/2)),left=item[1].slice(0,split),right=item[1].slice(split),tails=shuffleStable(list,item[0]).map(([k,t])=>[k,t.slice(Math.max(1,Math.floor(t.length/2)))]);
  return menu+columns(`<div class="review-picture">${art(item[0])}</div>`,`${lumi()}<h2>Join the word</h2><p class="review-target">${esc(left)}…</p>${options(tails,'practice-answer')}${s.correct?`<p>${esc(left+right)}</p>`:''}${B('🔊 Listen','practice-listen')}${nextButton()}`);
 }
 function shuffleStable(list,target){const s=S(),key=[s.page,s.practice,s.index,target].join(':');if(s.choiceKey!==key){s.choiceKey=key;s.choices=shuffle([list.find(x=>x[0]===target),...shuffle(list.filter(x=>x[0]!==target)).slice(0,3)]);}return s.choices;}
 function title(){return (day<=17?bases.tr:bases.nd).defs[day];}
 function render(){
  if(!nav[day]||!hooks)return;
  const s=S(),body=window.LUMI_REVIEW_PAGES?.[s.page]?.(api)||pages[s.page]?.()||practice();
  $('#app').innerHTML=`<div class="day-layout review-lesson review-day-${day}">${hooks.prefix()}<div class="mode-switch" role="group" aria-label="Choose how to play">${hooks.modeButtons()}</div><nav class="review-nav" aria-label="Lesson pages">${nav[day].map(([key,label])=>B(label,'page',`data-page="${key}" aria-pressed="${s.page===key}"`,s.page===key?'secondary':'soft-button')).join('')}</nav>${body}${feedback()}<div class="day-completion">${hooks.completeButton(complete(day))}</div></div>`;
  if(s.page==='draw')bases.tr.renderDrawing?.();
  window.LUMI_REVIEW_AFTER_RENDER?.();
 }
 function legacy(kind,variant){
  const b=bases[kind];if(variant!==undefined){if(kind==='tr')b.state.variant=variant;else b.state.tab=variant;}
  legacyRendering=true;try{b.render();}finally{legacyRendering=false;}const html=$('#app').innerHTML;
  return `<section class="review-legacy" data-review-legacy="${kind}">${html}</section>`;
 }
 function complete(value){if(window.LUMI_REVIEW_V3?.hasCompletion(value))return window.LUMI_REVIEW_V3.complete(value);if(window.LUMI_FINALE_DAYS?.supports(value))return window.LUMI_FINALE_DAYS.complete(value);return !!saved[value]||(value<=17?bases.tr:bases.nd).complete(value);}
 function check(key,target){if(S().correct)return;S().picked=key;S().correct=key===target;msg(S().correct);}
 const familyCards=action=>`<div class="review-gallery">${family.map(([k,n])=>card('family-'+k,n,action,`data-role="${k}"`,S().picked===k?(S().correct?'correct':'wrong'):'')).join('')}</div>`;
 function familyTask(clothes=false){const [role]=family[S().index%family.length],text=clothes?outfitClues[role]:familyLines[role];return columns(familyCards('family-answer'),`${lumi()}<p class="review-counter">${S().index+1} / ${family.length}</p>${B('🔊 Listen','family-listen','','question-button')}${isReader()?`<p class="review-target">${esc(text)}</p>`:''}${nextButton()}`);}
 const animalDefs=()=>Object.entries(bases.tr.data.animalData);
 function animalsTask(blur=false){const list=animalDefs(),[key,data]=list[S().index%list.length],line=data.clues.join(' ')+' What is it?';return columns(blur?`<button class="review-picture" data-action="rv-reveal" aria-label="Make the picture clearer"><div class="review-blur" style="filter:blur(${Math.max(0,4-S().reveal)*6}px)">${art(key)}</div></button><p class="review-counter">Picture ${Math.min(S().reveal,4)} / 4 · Tap to see more</p>`:`<div class="review-gallery">${list.map(([k,d])=>card(k,d.label,'animal-answer','',''+(S().picked===k?(S().correct?'correct':'wrong'):''))).join('')}</div>`,`${lumi()}${B('🔊 Listen to the clues','animal-listen','','question-button')}${isReader()?`<p class="review-target">${esc(line)}</p>`:''}${blur?options(shuffleStable(list.map(([k,d])=>[k,d.label]),key),'animal-answer'):''}${nextButton()}`);}
 function sportQuiz(riddle=false){const a=sportData[S().index%sportData.length];return columns(`<div class="review-picture">${riddle?lumi():art(a[0])}</div>`,`${riddle?'':lumi()}${B('🔊 Listen','sport-listen','','question-button')}${riddle?(isReader()?`<p>${a[3]}</p>`:''):'<h2>Winter or summer?</h2>'}${riddle?`<div class="review-sort-deck">${shuffleStable(sportData.map(x=>[x[0],x[1]]),a[0]).map(([k,t])=>card(k,t,'sport-answer')).join('')}</div>`:options([['winter','Winter'],['summer','Summer']],'sport-season')}${nextButton()}`);}
 function sortPage(list,groups,prompt){return columns(`<div>${groups.map(([key,label])=>`<section class="review-bin" data-review-drop="${key}" data-action="rv-sort-bin" data-key="${key}"><h3>${art(key)}${label}</h3>${list.filter(x=>S().sort[x[0]]===key).map(x=>card(x[0],x[1],'sort-remove')).join('')}</section>`).join('')}</div>`,`${lumi()}<h2>${prompt}</h2><div class="review-sort-deck">${list.filter(x=>!S().sort[x[0]]).map(x=>card(x[0],x[1],'sort-pick','draggable="true" data-review-drag="'+x[0]+'"',S().selected===x[0]?'selected':'')).join('')}</div>${B('Check','sort-check','','primary')}`);}
 function comicPage(){const frames=bases.tr.data.comic;return columns(`<div class="trial-comic-strip">${frames.map((f,i)=>`<button class="trial-comic-panel ${i===S().index?'current':''}" data-action="rv-comic" data-index="${i}" aria-label="Comic picture ${i+1}">${art('mood-'+f.feeling)}<span class="trial-comic-prop">${art(f.prop)}</span></button>`).join('')}</div>`,`${lumi()}${B('🔊 Listen','comic-listen','','question-button')}${isReader()?`<p>${esc(frames[S().index%3].text)}</p>`:''}${B('Next picture','comic-next','','primary')}`);}
 function mirrorPage(){return columns(`<div class="review-gallery">${moods.map(k=>card('mood-'+k,k,'mood',`data-mood="${k}"`,S().mood===k?'selected':'')).join('')}</div>`,`${art('mood-'+S().mood)}<h2>How do you feel today?</h2><p>I’m ${S().mood}.</p>${B('🔊 Listen','mood-listen')}${B('I said it!','finish','','primary')}`);}
 function moodQuiz(){const mood=moods[(S().index+2)%moods.length];return columns(`<div class="review-picture">${art('mood-'+mood)}</div>`,`${lumi()}<p class="review-counter">${S().index+1} / 5</p><h2>How does Lumi feel?</h2>${options(shuffleStable(moods.map(k=>[k,k]),mood),'mood-answer')}${B('🔊 Listen','mood-question')}${nextButton()}`);}
 const cloudWords=shuffle(moods.flatMap((key,i)=>Array.from({length:[4,4,6,2,5,3][i]},(_,n)=>({key,id:key+'-'+n}))));
 function cloudPage(){const mood=moods[S().index%moods.length],total=cloudWords.filter(w=>w.key===mood).length;return columns(`<div class="review-cloud" aria-label="Feeling word cloud">${cloudWords.map((w,i)=>B(w.key,'cloud-word',`data-key="${w.key}" data-id="${w.id}" style="font-size:${18+i%4*4}px"`,S().found.includes(w.id)?'found':'')).join('')}</div>`,`${art('mood-'+mood)}<h2>Find every “${mood}”</h2><p>${S().found.length} / ${total}</p>${B('🔊 Listen','cloud-listen')}${S().found.length===total?B('Next feeling','next','','primary'):''}`);}
 function helpPage(){const tasks=[['tired','bed','Lumi is tired. Find her bed.'],['sad','cat','Lumi is sad. Find her kitten.'],['scared','family-mum','Lumi is scared. Find her mum.']],t=tasks[S().index%3];return columns(`<div class="review-gallery">${['bed','cat','family-mum'].map(k=>card(k,k==='family-mum'?'mum':k,'help-answer')).join('')}</div>`,`${art('mood-'+t[0])}${B('🔊 Listen','help-listen','','question-button')}${isReader()?`<p>${t[2]}</p>`:''}${nextButton()}`);}
 const pages={words:practice,family:()=>familyTask(),clothes:()=>familyTask(true),monsters:()=>legacy('tr','main'),draw:()=>`<div class="button-row">${[0,1,2].map(i=>B('Monster '+(i+1),'draw-description',`data-index="${i}"`,bases.tr.state.monsterIndex===i?'secondary':'soft-button')).join('')}</div>`+legacy('tr','draw'),animals:()=>animalsTask(),blur:()=>animalsTask(true),seasonQuiz:()=>sportQuiz(),sportRiddle:()=>sportQuiz(true),sportSort:()=>sortPage(sportData,[['winter','Winter sports'],['summer','Summer sports']],'Sort the sports'),comic:comicPage,mirror:mirrorPage,moodQuiz,cloud:cloudPage,help:helpPage};
 function handle(action,data,el){
  if(!action.startsWith('rv-'))return false;
  if(Date.now()<suppressClick)return true;
  voiceToken++;hooks.stop();const s=S(),a=action.slice(3),list=selectedVocabulary();
  if(window.LUMI_REVIEW_HANDLE?.(api,a,data,el))return true;
  if(a==='page'){if(nav[day].some(x=>x[0]===data.page)){s.page=data.page;s.index=0;s.picked=null;s.correct=false;s.selected=null;s.message='';s.practice='study';s.found=[];s.reveal=0;render();}}
  else if(a==='option-sound')say(data.text);
  else if(a==='word'){const w=list.find(x=>x[0]===data.key);if(w)say(w[1]);}
  else if(a==='practice'){s.practice=data.mode;s.index=0;s.correct=false;s.picked=null;s.message='';render();if(data.mode==='listen')say(list[0][1]);}
  else if(a==='practice-listen')say(list[s.index%list.length][1]);
  else if(a==='practice-answer')check(data.key,list[s.index%list.length][0]);
  else if(a==='next'){
   const totals={family:6,clothes:6,animals:6,blur:6,seasonQuiz:8,sportRiddle:8,moodQuiz:5,cloud:6,help:3};
   if(s.page==='cloud'&&s.found.length!==cloudWords.filter(w=>w.key===moods[s.index%6]).length)return true;
   if(!s.correct&&s.page!=='cloud')return true;
   s.index++;s.correct=false;s.picked=null;s.found=[];s.reveal=0;s.message='';
   if(totals[s.page]&&s.index>=totals[s.page]){s.index=0;finish();}else{if(s.page==='words'&&s.index>=list.length){s.index=0;s.message='Great job!';}render();}
  }
  else if(a==='family-listen')say((s.page==='clothes'?outfitClues:familyLines)[family[s.index%6][0]]);
  else if(a==='family-answer')check(data.role,family[s.index%6][0]);
  else if(a==='animal-listen')speak([...animalDefs()[s.index%6][1].clues,'What is it?']);
  else if(a==='animal-answer')check(data.key,animalDefs()[s.index%6][0]);
  else if(a==='reveal'){s.reveal=Math.min(4,s.reveal+1);render();}
  else if(a==='sport-listen')say(s.page==='sportRiddle'?sportData[s.index%8][3]:sportData[s.index%8][1]);
  else if(a==='sport-answer')check(data.key,sportData[s.index%8][0]);
  else if(a==='sport-season')check(data.key,sportData[s.index%8][2]);
  else if(a==='sort-pick'){s.selected=data.key;render();}
  else if(a==='sort-remove'){delete s.sort[data.key];render();}
  else if(a==='sort-bin'){if(s.selected){s.sort[s.selected]=data.key;s.selected=null;render();}else say(data.key);}
  else if(a==='sort-check'){const items=s.page==='sportSort'?sportData:weatherCards;if(items.every(x=>s.sort[x[0]]===x[2]))finish();else msg(false);}
  else if(a==='comic'){s.index=Number(data.index)%3;render();say(bases.tr.data.comic[s.index].text);}
  else if(a==='comic-listen')say(bases.tr.data.comic[s.index%3].text);
  else if(a==='comic-next'){s.index++;if(s.index>=3){s.index=0;finish();}else{render();say(bases.tr.data.comic[s.index].text);}}
  else if(a==='mood'){if(moods.includes(data.mood)){s.mood=data.mood;render();say('I’m '+s.mood+'.');}}
  else if(a==='mood-listen')say('I’m '+s.mood+'.');
  else if(a==='mood-question')say('How does Lumi feel?');
  else if(a==='mood-answer')check(data.key,moods[(s.index+2)%6]);
  else if(a==='cloud-listen')say(moods[s.index%6]);
  else if(a==='cloud-word'){if(data.key===moods[s.index%6]){if(!s.found.includes(data.id))s.found.push(data.id);render();say('Good job!');}else msg(false);}
  else if(a==='help-listen')say(['Lumi is tired. Find her bed.','Lumi is sad. Find her kitten.','Lumi is scared. Find her mum.'][s.index%3]);
  else if(a==='help-answer')check(data.key,['bed','cat','family-mum'][s.index%3]);
  else if(a==='finish')finish();
  return true;
 }
 function wrap(kind){const b=bases[kind],copy={...b};Object.defineProperty(copy,'state',{get:()=>b.state});
  copy.configure=h=>{baseHooks[kind]=h;b.configure({...h,afterRender(){if(!legacyRendering&&nav[baseDay[kind]]&&h.active()){day=baseDay[kind];hooks=h;render();}}});};
  copy.reset=n=>{b.reset(n);baseDay[kind]=Number(n);if(nav[n]){day=Number(n);hooks=baseHooks[kind];S().message='';}};
  copy.render=()=>{const n=baseDay[kind];if(nav[n]){day=n;hooks=baseHooks[kind];render();}else b.render();};
  copy.handle=(action,data,el)=>{const n=baseDay[kind];if(!baseHooks[kind]?.active())return false;if(nav[n]){day=n;hooks=baseHooks[kind];if(handle(action,data,el))return true;const result=b.handle(action,data,el);if(result)render();return result;}return b.handle(action,data,el);};
  copy.complete=n=>nav[n]?complete(Number(n)):b.complete(n);
  copy.cancel=()=>{voiceToken++;window.LUMI_REVIEW_V3?.cancel();window.LUMI_FINALE_DAYS?.cancel();b.cancel();};
  copy.resetGame=()=>{voiceToken++;window.LUMI_REVIEW_V3?.cancel();window.LUMI_FINALE_DAYS?.cancel();b.resetGame();};
  copy.award=n=>window.LUMI_FINALE_DAYS?.supports(n)?window.LUMI_FINALE_DAYS.award(n):b.award(n);
  return copy;
 }
 const api={get day(){return day;},S,render,finish,say,speak,esc,B,art,card,columns,options,nextButton,legacy,isReader,check,msg,lumi,shuffle,shuffleStable,vocabulary,nav,family,familyLines,outfitClues,moods,sportData,routines,routineLines,foods,foodFriends,seasons,weatherCards,cities,weekdays,clubActions,weekPlan,homeWords,townWords,parkActions,partyWords,decorationWords,transportWords,cocoaWords,chores,colours,bases};
 window.LUMI_REVIEW=api;
 window.LUMI_TRIALS=wrap('tr');window.LUMI_MORE_DAYS=wrap('nd');
 document.addEventListener('dragstart',e=>{const node=e.target.closest?.('[data-review-drag]');if(node){drag=node.dataset.reviewDrag;e.dataTransfer?.setData('text/plain',drag);}});
 document.addEventListener('dragover',e=>{if(e.target.closest?.('[data-review-drop]'))e.preventDefault();});
 document.addEventListener('drop',e=>{const zone=e.target.closest?.('[data-review-drop]');if(zone&&drag){e.preventDefault();S().selected=drag;const key=zone.dataset.reviewDrop;if(key.startsWith('week-'))handle('rv-week-place',{index:key.slice(5)});else handle(S().page==='likes'?'rv-like-bin':'rv-sort-bin',{key});drag=null;suppressClick=Date.now()+200;}});
})();
