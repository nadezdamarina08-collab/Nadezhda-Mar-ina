/* The established Lumi image and family in the same winter storybook style. */
(() => {
  'use strict';
  const cells={mum:[0,0],dad:[1,0],brother:[2,0],sister:[0,1],grandma:[1,1],grandpa:[2,1]};
  const feelings={happy:[0,0],sad:[1,0],scared:[2,0],tired:[0,1],angry:[1,1],excited:[2,1]};
  function sprite(kind,key){const [col,row]=(kind==='family'?cells[key]:feelings[key])||[0,0];return `<span class="character-sprite character-${kind}" data-character="${key}" aria-hidden="true" style="background-image:url('assets/characters/lumi-${kind==='family'?'family':'feelings'}-sheet.png');background-position:${col*50}% ${row*100}%"></span>`;}
  const previous=window.LUMI_TRIAL_ART;
  window.LUMI_TRIAL_ART=(key,opts={})=>key.startsWith('family-')&&cells[key.slice(7)]?sprite('family',key.slice(7)):key==='face'&&opts.fox?sprite('feelings',opts.feeling||'happy'):previous(key,opts);
  const friends={elf:0,snowman:1,fatherfrost:2};
  function companion(key){return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 170" class="more-illustration character-companion" aria-hidden="true" focusable="false"><svg x="0" y="0" width="200" height="170" viewBox="${friends[key]*724} 0 724 724" preserveAspectRatio="xMidYMid meet"><image href="assets/characters/lumi-friends-sheet.png" width="2172" height="724"/></svg></svg>`;}
  const previousMore=window.LUMI_MORE_ART;
  if(previousMore)window.LUMI_MORE_ART=(key,opts={})=>Object.hasOwn(friends,key)?companion(key):previousMore(key,opts);
  window.LUMI_CHARACTERS={family:key=>sprite('family',key),feeling:key=>sprite('feelings',key),companion,cells,feelings,friends};
})();
