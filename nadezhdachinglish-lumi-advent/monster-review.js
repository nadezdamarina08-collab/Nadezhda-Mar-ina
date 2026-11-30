(() => {
 'use strict';
 const U=window.LUMI_REVIEW,{S,B,columns,lumi,isReader}=U;
 const sprite=i=>`<span class="review-monster-photo" role="img" aria-label="Friendly monster ${i+1}" style="background-position:${i*50}% 0%"></span>`;
 const data=U.bases.tr.data.monsters,n=['zero','one','two','three','four'];
 function prompt(i){const m=data[i];return `It’s got ${n[m.eyes]} ${m.eyes===1?'eye':'eyes'} and ${n[m.arms]} ${m.arms===1?'arm':'arms'}. It’s got ${n[m.legs]} ${m.legs===1?'leg':'legs'}. ${m.nose?'It’s got a nose.':'It hasn’t got a nose.'}`;}
 U.nav[10].splice(1,0,['monsterFind','Find the monster']);
 window.LUMI_REVIEW_PAGES.monsterFind=()=>columns(`<div class="review-gallery">${data.map((m,i)=>`<button class="review-card ${S().picked===String(i)?S().correct?'correct':'wrong':''}" data-action="rv-monster-find" data-key="${i}" aria-label="Monster ${i+1}">${sprite(i)}</button>`).join('')}</div>`,`${lumi()}<h2>Listen and count</h2><p>${S().index+1} / 3</p>${B('🔊 Listen','monster-find-listen','','question-button')}${isReader()?`<p>${prompt(S().index%3)}</p>`:''}${U.nextButton()}`);
 const previous=window.LUMI_REVIEW_HANDLE;
 window.LUMI_REVIEW_HANDLE=(u,a,d,el)=>{
  if(a==='monster-find-listen'){U.say(prompt(S().index%3));return true;}
  if(a==='monster-find'){U.check(d.key,String(S().index%3));return true;}
  if(a==='next'&&S().page==='monsterFind'){if(S().correct){S().index++;S().correct=false;S().picked=null;S().message='';if(S().index===3){S().index=0;U.finish();}else U.render();}return true;}
  return previous(u,a,d,el);
 };
 const previousArt=window.LUMI_TRIAL_ART;
 window.LUMI_TRIAL_ART=(key,opts={})=>{
  if(key==='monster'){const i=data.findIndex(m=>['eyes','arms','legs','nose','colour'].every(k=>m[k]===opts[k]));if(i>=0)return sprite(i);}
  return previousArt(key,opts);
 };
})();
