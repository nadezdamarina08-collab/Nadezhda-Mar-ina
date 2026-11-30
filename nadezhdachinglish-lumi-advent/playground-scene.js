(() => {
  'use strict';
  const modes=['none','swing','slide','sandpit','seesaw','bike','kite','ball','jump','put'];
  window.LUMI_PLAYGROUND_SCENE=(motion='none')=>`<svg xmlns="http://www.w3.org/2000/svg" class="pg-scene" data-motion="${modes.includes(motion)?motion:'none'}" viewBox="0 0 1400 900" role="img" aria-label="A snowy playground with a swing, slide, sandpit and seesaw, with Lumi the fox.">
  <defs>
    <linearGradient id="pg-wood" x2=".8" y2="1"><stop stop-color="#f2c58d"/><stop offset=".45" stop-color="#d6a367"/><stop offset="1" stop-color="#9c683e"/></linearGradient>
    <linearGradient id="pg-blue" x2=".8" y2="1"><stop stop-color="#9dd7f1"/><stop offset=".45" stop-color="#4c9ac5"/><stop offset="1" stop-color="#276286"/></linearGradient>
    <linearGradient id="pg-red" x2=".7" y2="1"><stop stop-color="#f0908c"/><stop offset=".45" stop-color="#c64759"/><stop offset="1" stop-color="#902b43"/></linearGradient>
    <linearGradient id="pg-green" x2=".8" y2="1"><stop stop-color="#9bc9a0"/><stop offset=".5" stop-color="#58926e"/><stop offset="1" stop-color="#32654c"/></linearGradient>
    <linearGradient id="pg-sand" x2="0" y2="1"><stop stop-color="#ffebbb"/><stop offset="1" stop-color="#d6b278"/></linearGradient>
    <filter id="pg-shadow" x="-30%" y="-30%" width="170%" height="175%"><feDropShadow dx="0" dy="6" stdDeviation="5" flood-color="#375d74" flood-opacity=".24"/></filter>
    <g id="pg-girl">
      <path d="M-13 32l-4 32m27-32l6 32" stroke="#5a6474" stroke-width="12" stroke-linecap="round"/>
      <path d="M-23 4q22-17 46 0l6 39h-58z" fill="url(#pg-red)" stroke="#943648" stroke-width="2.5"/>
      <path d="M-23 8l-18 22m64-22l18 22" stroke="#c75969" stroke-width="13" stroke-linecap="round"/>
      <circle cx="-43" cy="32" r="8" fill="#eacdb3"/><circle cx="43" cy="32" r="8" fill="#eacdb3"/>
      <path d="M-22-37q-19 26-8 52m51-52q20 26 9 52" stroke="#8c573e" stroke-width="12" stroke-linecap="round"/>
      <ellipse cx="0" cy="-24" rx="25" ry="29" fill="#f0c5a1" stroke="#af7f60" stroke-width="2"/>
      <path d="M-26-31q0-39 27-40 29 3 27 40" fill="url(#pg-red)" stroke="#943648" stroke-width="2.5"/>
      <path d="M-26-31h54" stroke="#fff5df" stroke-width="9" stroke-linecap="round"/><circle cx="1" cy="-72" r="9" fill="#fff5df"/>
      <circle cx="-8" cy="-23" r="2.8" fill="#3e3e36"/><circle cx="9" cy="-23" r="2.8" fill="#3e3e36"/><path d="M-8-9q9 8 17 0" fill="#fff5e6" stroke="#ae695d" stroke-width="2"/>
      <path d="M-20 1q20 8 40 0" stroke="#f4ce77" stroke-width="10"/><path d="M15 3v20" stroke="#f4ce77" stroke-width="9"/>
      <path d="M-24 64h13m21 0h14" stroke="#493e38" stroke-width="9" stroke-linecap="round"/>
    </g>
    <g id="pg-boy">
      <path d="M-13 32l-4 32m27-32l6 32" stroke="#596577" stroke-width="12" stroke-linecap="round"/>
      <path d="M-23 4q22-17 46 0l6 39h-58z" fill="url(#pg-blue)" stroke="#3b738e" stroke-width="2.5"/>
      <path d="M-23 8l-18 22m64-22l18 22" stroke="#609fc0" stroke-width="13" stroke-linecap="round"/>
      <circle cx="-43" cy="32" r="8" fill="#d6ac87"/><circle cx="43" cy="32" r="8" fill="#d6ac87"/>
      <ellipse cx="0" cy="-24" rx="25" ry="29" fill="#dcaf8a" stroke="#a47456" stroke-width="2"/>
      <path d="M-26-31q0-39 27-40 29 3 27 40" fill="url(#pg-green)" stroke="#3b6e55" stroke-width="2.5"/>
      <path d="M-26-31h54" stroke="#f7d38b" stroke-width="9" stroke-linecap="round"/><circle cx="1" cy="-72" r="9" fill="#f7d38b"/>
      <circle cx="-8" cy="-23" r="2.8" fill="#39372f"/><circle cx="9" cy="-23" r="2.8" fill="#39372f"/><path d="M-8-9q9 8 17 0" fill="#fff5e6" stroke="#9b6657" stroke-width="2"/>
      <path d="M-20 1q20 8 40 0" stroke="#c54858" stroke-width="10"/><path d="M15 3v20" stroke="#c54858" stroke-width="9"/>
      <path d="M-24 64h13m21 0h14" stroke="#493e38" stroke-width="9" stroke-linecap="round"/>
    </g>
    <g id="pg-teddy">
      <ellipse cy="19" rx="27" ry="33" fill="#bf8958" stroke="#926641" stroke-width="2"/><circle cx="-23" cy="-26" r="12" fill="#bf8958"/><circle cx="23" cy="-26" r="12" fill="#bf8958"/><circle cy="-13" r="29" fill="#c99562" stroke="#926641" stroke-width="2"/>
      <ellipse cy="-4" rx="15" ry="10" fill="#edc897"/><circle cx="-10" cy="-17" r="3" fill="#43352a"/><circle cx="10" cy="-17" r="3" fill="#43352a"/><path d="M-5-7q5-5 10 0-5 8-10 0" fill="#43352a"/>
      <path d="M-24 9q24 12 48 0m-2 0v20" stroke="#c74252" stroke-width="9"/>
      <ellipse cx="-25" cy="42" rx="16" ry="12" fill="#dfae77"/><ellipse cx="25" cy="42" rx="16" ry="12" fill="#dfae77"/>
    </g>
    <g id="pg-ball-toy"><circle r="31" fill="#eaca6d" stroke="#927b4b" stroke-width="2.5"/><path d="M0-31q-25 12-25 37 20 29 25 25zM0-31q27 14 26 39Q13 29 0 31z" fill="#5a92b6"/><path d="M-17-22q-8 4-10 13" stroke="#fff5cb" stroke-width="5" fill="none" stroke-linecap="round"/></g>
  </defs>
  <style>
    .pg-scene .pg-equipment{filter:url(#pg-shadow)}
    .pg-scene[data-motion="swing"] .pg-swing-moving{transform-box:stroke-box;transform-origin:50% 0%;animation:pg-swing 2.6s ease-in-out infinite}
    .pg-scene[data-motion="seesaw"] .pg-seesaw-moving{transform-box:stroke-box;transform-origin:50% 89%;animation:pg-seesaw 2.6s ease-in-out infinite}
    .pg-scene[data-motion="slide"] .pg-slide-moving{animation:pg-slide 3s ease-in-out infinite}
    .pg-scene[data-motion="bike"] .pg-bike-moving{animation:pg-bike 3.2s ease-in-out infinite}
    .pg-scene[data-motion="bike"] .pg-wheel-back{transform-box:stroke-box;transform-origin:50% 50%;animation:pg-wheel 1.3s linear infinite}
    .pg-scene[data-motion="bike"] .pg-wheel-front{transform-box:stroke-box;transform-origin:50% 50%;animation:pg-wheel 1.3s linear infinite}
    .pg-scene[data-motion="kite"] .pg-kite-moving{transform-box:stroke-box;transform-origin:38.5% 72.3%;animation:pg-kite 2.8s ease-in-out infinite}
    .pg-scene[data-motion="ball"] .pg-ball-moving{animation:pg-ball 1.4s ease-in-out infinite}
    .pg-scene[data-motion="jump"] .pg-jump-moving{animation:pg-jump 1.5s ease-in-out infinite}
    .pg-scene[data-motion="sandpit"] .pg-shovel-moving{transform-box:stroke-box;transform-origin:0% 0%;animation:pg-shovel 1.5s ease-in-out infinite}
    .pg-scene[data-motion="put"] .pg-seat-child,.pg-scene[data-motion="put"] .pg-sand-child{display:none}
    @keyframes pg-swing{0%,100%{transform:rotate(-10deg)}50%{transform:rotate(10deg)}}
    @keyframes pg-seesaw{0%,100%{transform:rotate(-7deg)}50%{transform:rotate(7deg)}}
    @keyframes pg-slide{0%,8%{transform:translate(0,0);opacity:1}68%,82%{transform:translate(204px,222px);opacity:1}90%{opacity:0;transform:translate(213px,227px)}91%{opacity:0;transform:translate(0,0)}100%{opacity:1;transform:translate(0,0)}}
    @keyframes pg-bike{0%,100%{transform:translateX(-16px)}50%{transform:translateX(55px)}}
    @keyframes pg-wheel{to{transform:rotate(360deg)}}
    @keyframes pg-kite{0%,100%{transform:rotate(-6deg)}50%{transform:rotate(6deg)}}
    @keyframes pg-ball{0%,100%{transform:translateY(0)}50%{transform:translateY(-48px)}}
    @keyframes pg-jump{0%,100%{transform:translateY(0)}45%{transform:translateY(-40px)}70%{transform:translateY(0)}}
    @keyframes pg-shovel{0%,100%{transform:rotate(-10deg)}50%{transform:rotate(10deg)}}
    @media(prefers-reduced-motion:reduce){.pg-scene *{animation:none!important}}
  </style>
  <!-- Snow remains transparent so the established winter garden is visible underneath. -->
  <path d="M0 826q170-28 300-12t260-8q270-35 450 15t390-8v87H0z" fill="#f6fcff" opacity=".7"/>
  <path d="M65 615q170-40 335-14 300 50 514-9 198-53 408 13" fill="none" stroke="#ecf4ee" stroke-width="64" opacity=".62"/>
  <!-- Static snowdrifts keep the equipment and all animation bounds untouched. -->
  <path d="M0 664q94-28 181-7t188 1q145-29 268-1t239-1q143-27 282 0t242-2v246H0z" fill="#f1f9fd" opacity=".65"/>
  <path d="M0 521q47-29 96-9 28-17 64 0 31 13 38 31-54 16-91 7-57 17-107 6z" fill="#dcecf5" opacity=".85"/>
  <path d="M0 512q30-25 64-10 39-25 72-6 36-2 58 30-48-10-83 6-59-12-111 14z" fill="#f8fdff"/>
  <path d="M0 739q58-30 115-8 51-20 96 12 26 7 45 34-98-8-155 9-52-10-101 7z" fill="#dcecf5"/>
  <path d="M0 726q54-27 107-11 49-22 91 7 26 3 52 37-88-11-143 10-58-9-107 9z" fill="#fbfeff"/>
  <path d="M1206 590q29-28 65-18 43-27 82-6 24-9 47-4v67q-64-17-100-7-52 5-94-32z" fill="#deedf5"/>
  <path d="M1208 581q28-29 64-18 45-27 80-7 23-12 48-8v61q-57-10-100 0-54-1-92-28z" fill="#fbfeff"/>
  <path d="M1341 698q23-24 59-18v130q-35-10-66-2-28-30-5-50-12-34 12-60z" fill="#f8fdff"/>
  <path d="M54 624q31-13 57-3m104 10q28-10 51-3m849 10q37-12 63-1m185 15q35-11 64-2" fill="none" stroke="#d7e8f2" stroke-width="7" stroke-linecap="round" opacity=".75"/>
  <!-- Swing, with snow caps and warm wooden uprights. -->
  <g class="pg-equipment" stroke-linecap="round" stroke-linejoin="round">
    <path d="M144 550l49-347m187 347l-44-347" stroke="#97643e" stroke-width="26"/>
    <path d="M132 198h264" stroke="url(#pg-wood)" stroke-width="31"/>
    <path d="M132 181q132-14 264 0" stroke="#f8fdff" stroke-width="15"/>
    <path d="M140 547l10-63m225 63l-9-62" stroke="#d9ab75" stroke-width="9"/>
    <g class="pg-swing-moving">
      <path d="M224 212v241m83-241v241" stroke="#5e6267" stroke-width="4"/>
      <rect x="211" y="449" width="110" height="18" rx="7" fill="url(#pg-red)" stroke="#963d4b" stroke-width="3"/>
    </g>
    <path d="M171 227q93 21 187 0" fill="none" stroke="#3a7454" stroke-width="10"/>
    <g fill="#ffe3a0" stroke="#d2b26a" stroke-width="1.5"><circle cx="194" cy="234" r="5"/><circle cx="231" cy="241" r="5"/><circle cx="270" cy="243" r="5"/><circle cx="309" cy="241" r="5"/><circle cx="344" cy="234" r="5"/></g>
    <path d="M112 556q11-20 29-15 16-12 31 2l13 14q-40 12-73-1m228 1q10-17 27-14 19-15 34 2l12 13q-39 10-73-1" fill="#dcecf5"/>
    <path d="M113 549q12-17 28-13 15-12 30 1l12 12q-35 7-70 0m229 1q9-15 26-12 17-14 31 1l12 12q-35 6-69-1" fill="#faffff"/>
  </g>
  <!-- Slide. -->
  <g class="pg-equipment" stroke-linejoin="round" stroke-linecap="round">
    <path d="M954 512V258m68 252V250" stroke="#8b613f" stroke-width="15"/>
    <path d="M949 293h78m-78 52h78m-78 52h78m-78 52h78" stroke="url(#pg-wood)" stroke-width="11"/>
    <path d="M1013 251h58q34 63 64 120 59 107 127 123l-11 39q-89-16-149-128-34-63-89-154" fill="url(#pg-blue)" stroke="#377899" stroke-width="6"/>
    <path d="M1018 249h54q97 199 197 246" fill="none" stroke="#d35364" stroke-width="14"/>
    <path d="M1009 276q93 209 237 255" fill="none" stroke="#ba4054" stroke-width="12"/>
    <path d="M954 263v-44h110v44" fill="none" stroke="#b87c4c" stroke-width="12"/>
    <path d="M941 213h137l-69-67z" fill="url(#pg-red)" stroke="#9a344a" stroke-width="4"/>
    <path d="M949 208l60-57 59 57" fill="none" stroke="#faffff" stroke-width="12"/>
    <path d="M929 516q13-14 27-9 14-10 27 1l8 11q-34 8-62-3m287 21q15-20 35-12 19-15 40 0 21 0 26 16-52 11-101-4" fill="#deedf5"/>
    <path d="M930 510q11-13 25-9 14-10 27 1l7 10q-31 5-59-2m290 21q13-18 31-11 20-13 38 0 18-1 25 12-49 6-94-1" fill="#faffff"/>
  </g>
  <!-- Seesaw; the two riders travel with the plank. -->
  <g class="pg-equipment">
    <path d="M348 726l-31 78h65z" fill="url(#pg-wood)" stroke="#92613d" stroke-width="4"/>
    <path d="M299 807q13-14 28-9 15-12 29-3 23-9 44 14-50 12-101-2" fill="#deedf5"/>
    <path d="M302 800q12-12 26-8 15-11 28-3 23-8 41 13-47 7-95-2" fill="#faffff"/>
    <g class="pg-seesaw-moving">
      <path d="M153 732h386" stroke="#387b8f" stroke-width="25" stroke-linecap="round"/>
      <rect x="141" y="709" width="81" height="21" rx="6" fill="#d45a68" stroke="#a23d4c" stroke-width="3"/>
      <rect x="469" y="709" width="81" height="21" rx="6" fill="#d45a68" stroke="#a23d4c" stroke-width="3"/>
      <path d="M226 712v-38m-11 4h24m226 34v-38m-11 4h24" stroke="#bb9355" stroke-width="7" stroke-linecap="round"/>

    </g>
  </g>
  <!-- Sandpit, with golden sand and a winter-clad builder. -->
  <g class="pg-equipment" stroke-linejoin="round">
    <path d="M714 690h327l62 148H647z" fill="url(#pg-wood)" stroke="#9c7249" stroke-width="5"/>
    <path d="M728 707h300l44 112H678z" fill="url(#pg-sand)" stroke="#d8ac70" stroke-width="4"/>
    <!-- A little loose snow has drifted into the corners; sand and sandcastles stay visible. -->
    <path d="M729 708h70q-4 15-25 19 8 12-13 20-16-1-24 12-15 8-29 4z" fill="#d7e9f3"/>
    <path d="M731 710h56q-8 10-27 12 7 12-12 17-16-2-23 12l-15 3z" fill="#fbfeff"/>
    <path d="M978 709h48l33 85q-19 11-34-1 10-16-8-22-20-4-11-21-22-4-28-21z" fill="#d9eaf4"/>
    <path d="M982 710h42l30 77q-13 7-23 0 6-14-13-20-16-4-9-20-21-5-27-20z" fill="#fbfeff"/>
    <path d="M687 805q17-14 32-6 12-11 26-2 26-2 42 19H680z" fill="#d8eaf4"/>
    <path d="M688 802q15-13 29-6 13-10 25-1 20-2 34 17h-92z" fill="#fbfeff"/>
    <path d="M881 808q14-10 25-3 10-11 26-3 14-2 23 13h-80z" fill="#deedf5"/>
    <path d="M885 804q11-9 22-2 10-10 23-3 13-2 21 12h-73z" fill="#fbfeff"/>
    <g fill="#fbfeff"><ellipse cx="759" cy="770" rx="11" ry="4"/><ellipse cx="882" cy="747" rx="8" ry="3"/><ellipse cx="898" cy="777" rx="13" ry="4"/><ellipse cx="1019" cy="807" rx="8" ry="3"/></g>
    <path d="M648 835h455v22H648z" fill="#bb8954" stroke="#996a40" stroke-width="4"/>
    <path d="M713 688h329" stroke="#f6fcff" stroke-width="10" stroke-linecap="round"/>
    <path d="M706 688q22-10 43-3h258q21-8 39 4l-2 7q-23-4-41 0H746q-21-4-40 1z" fill="#fbfeff"/>
    <path d="M706 700l-58 131 24 5 56-130q-11-11-22-6m329-1 59 134-22 4-48-127q1-10 11-11" fill="#deedf5"/>
    <path d="M709 693l-60 137q13 7 22-1l53-125q-2-10-15-11m326 0 61 136q-10 7-19 1l-50-127q-1-10 8-10" fill="#fbfeff"/>
    <path d="M649 831q25-9 51-2 25-9 51-2 30-8 58 0 25-9 56-1 29-9 59 0 31-8 61-1 26-8 53-1 34-7 64 7v10q-27-3-47 0-33-5-64 0-36-4-66 0-34-4-64 0-33-4-63 0-33-5-63 0-30-5-58 0-17-4-38 0z" fill="#d9eaf4"/>
    <path d="M649 828q25-9 51-2 25-9 51-2 30-8 58 0 25-9 56-1 29-9 59 0 31-8 61-1 26-8 53-1 34-7 64 7v6q-25-4-47-1-33-5-64 0-36-4-66 0-34-4-64 0-33-4-63 0-33-5-63 0-30-5-58 0-17-3-38 1z" fill="#fbfeff"/>
    <path d="M774 789v-39h57v39m-45-39v-15h12v15m18 0v-15h12v15" fill="#e4bd77" stroke="#b99255" stroke-width="3"/>
    <path d="M823 790v-58h40v58m-36-58v-12h10v12m14 0v-12h10v12" fill="#efce8d" stroke="#b99255" stroke-width="3"/>
  </g>
  <!-- Foreground snow pillows frame the play area without covering the toys. -->
  <path d="M0 869q50-31 102-11 45-29 89-7 56-24 99 4 57-19 104 14 62-18 117 9 78-17 145 6 62-15 118-1 82-19 144-2 72-25 131-8 57-28 102-7 50-23 96-3 55-28 113-3 30-19 40-13v53H0z" fill="#daeaf4"/>
  <path d="M0 860q50-31 102-11 45-29 89-7 56-24 99 4 57-19 104 14 62-18 117 9 78-17 145 6 62-15 118-1 82-19 144-2 72-25 131-8 57-28 102-7 50-23 96-3 55-28 113-3 30-19 40-13v62H0z" fill="#fbfeff"/>
  <path d="M29 881q29-10 52-4m97-6q30-8 56-2m972 9q32-9 59-2m45-1q23-9 46-3" fill="none" stroke="#dfedf5" stroke-width="5" stroke-linecap="round"/>
  </svg>`;
})();
