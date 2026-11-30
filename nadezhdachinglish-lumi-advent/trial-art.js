/* Original vector artwork for the Lumi trial lessons. No external assets. */
(() => {
  'use strict';
  const C = { ink: '#234a40', cream: '#fff9ed', pine: '#397560', red: '#b54848', blue: '#a7d3df', gold: '#dcaf57', orange: '#e79a56', peach: '#f5c596', white: '#fffdf7', grey: '#a6b8b5', pink: '#e7a6a1' };
  const path = (d, fill = 'none', extra = '') => `<path d="${d}" fill="${fill}" ${extra}/>`;
  const ellipse = (cx, cy, rx, ry, fill, extra = '') => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}" ${extra}/>`;
  const circle = (cx, cy, r, fill, extra = '') => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" ${extra}/>`;
  const rect = (x, y, w, h, r, fill, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" ${extra}/>`;
  const line = (x1, y1, x2, y2, colour = C.ink, width = 3) => `<path d="M${x1} ${y1}L${x2} ${y2}" fill="none" stroke="${colour}" stroke-width="${width}"/>`;
  const eyes = (x = 100, y = 74, space = 17, r = 3) => circle(x - space, y, r, C.ink) + circle(x + space, y, r, C.ink);
  const smile = (x = 100, y = 90) => path(`M${x - 9} ${y}q9 9 18 0`, 'none', `stroke="${C.ink}" stroke-width="2.5"`);
  const ground = ellipse(100, 151, 65, 7, '#d9e5da');
  const snowflake = (x, y, s = 9) => [0, 60, 120].map(a => `<g transform="rotate(${a} ${x} ${y})">${line(x - s, y, x + s, y, '#6aadc4', 2.5)}</g>`).join('');
  const sun = (x = 100, y = 71, r = 30) => Array.from({ length: 10 }, (_, i) => `<g transform="rotate(${i * 36} ${x} ${y})">${line(x, y - r - 9, x, y - r - 18, C.gold, 4)}</g>`).join('') + circle(x, y, r, C.gold) + eyes(x, y - 2, r * .34, 2.5) + smile(x, y + 8);
  const cloud = (x = 100, y = 75, fill = '#c8dfe5') => path(`M${x - 48} ${y + 23}a22 22 0 0 1 -1 -44 30 30 0 0 1 55 -7 24 24 0 0 1 32 23 15 15 0 0 1 -1 28Z`, fill);
  const leaf = (x, y, rot = 0) => `<g transform="rotate(${rot} ${x} ${y})">${path(`M${x} ${y}q-3 -24 25 -24q0 24 -25 24`, C.pine)}${path(`M${x} ${y}l18 -17`, 'none', 'stroke="#659276" stroke-width="2"')}</g>`;
  const apple = (x = 100, y = 91, scale = 1) => `<g transform="translate(${x} ${y}) scale(${scale})">${path('M0 -28C-43 -51 -57 8 -30 36Q-15 49 0 39Q21 51 36 29C61 -10 31 -46 0 -28Z', C.red)}${path('M0 -29q-6 -15 3 -24', 'none', 'stroke="#8b6342" stroke-width="5"')}${leaf(3, -39)}${path('M-29 -16q-11 10 -9 24', 'none', 'stroke="#f0b5a2" stroke-width="5"')}</g>`;
  const cup = (x = 100, y = 92, fill = C.gold) => path(`M${x - 23} ${y - 25}h46l-5 58h-36Z`, fill) + path(`M${x - 24} ${y - 25}h48`, 'none', `stroke="${C.cream}" stroke-width="5"`) + path(`M${x + 5} ${y - 10}v-41l18 -9`, 'none', `stroke="${C.pine}" stroke-width="5"`);
  const scarf = (x = 100, y = 78) => rect(x - 48, y - 15, 96, 28, 12, C.red) + path(`M${x + 7} ${y + 7}h25l7 61h-28Z`, C.red) + line(x + 13, y + 53, x + 35, y + 51, C.gold, 4) + line(x - 24, y - 13, x - 24, y + 11, '#d77c6c', 4) + line(x - 8, y - 13, x - 8, y + 11, '#d77c6c', 4);
  const fox = (role = 'sister') => {
    const grown = ['mum', 'dad', 'grandma', 'grandpa'].includes(role);
    const elder = role.startsWith('grand');
    const top = { mum: C.red, dad: C.pine, brother: C.blue, sister: '#c68c9b', grandma: '#899779', grandpa: '#879ea4' }[role];
    let out = path('M143 140Q191 126 170 92Q164 117 141 111Z', C.orange) + path('M170 92q10 17 3 28l-14 -10Z', C.cream);
    out += ellipse(100, 147, 46, 7, '#d7dfd1') + rect(70, 120, 24, 28, 9, '#795c49') + rect(106, 120, 24, 28, 9, '#795c49');
    out += path(grown ? 'M73 95Q100 79 127 95L143 135Q100 150 57 135Z' : 'M76 98Q100 89 124 98L137 136Q100 145 63 136Z', top);
    out += ellipse(65, 114, 10, 20, top, 'transform="rotate(22 65 114)"') + ellipse(135, 114, 10, 20, top, 'transform="rotate(-22 135 114)"') + circle(59, 130, 8, C.orange) + circle(141, 130, 8, C.orange);
    out += path('M57 58L54 20Q74 25 84 45M116 45Q129 24 147 20L143 61', C.orange) + path('M61 43L60 30L77 47M124 47L140 30L139 48', '#d87f6b');
    out += path('M53 61Q57 35 100 39Q142 35 148 62Q148 90 100 107Q52 91 53 61Z', C.orange) + path('M55 69Q72 62 100 88Q125 61 146 69Q139 94 100 107Q61 93 55 69Z', C.cream);
    if (role === 'mum') out += path('M69 43Q91 18 126 42Q109 52 94 37Q88 50 69 49', '#b96c3c') + path('M69 47q-16 14 -10 28', 'none', 'stroke="#b96c3c" stroke-width="9"');
    if (role === 'brother') out += path('M72 43q0 -24 28 -24q28 0 28 24Z', C.blue) + rect(69, 39, 62, 11, 5, C.cream) + circle(100, 18, 8, C.cream);
    if (role === 'sister') out += path('M130 46q-20 -24 -23 -5q-1 15 23 5q24 15 23 -3q-2 -18 -23 3Z', C.red) + circle(130, 46, 5, C.gold);
    if (elder) out += path('M67 47q10 -23 34 -12q24 -10 34 12q-17 6 -34 -4q-16 10 -34 4', '#e2dfcc');
    out += eyes(100, 65, 22, 3.2) + ellipse(100, 87, 7, 5, C.ink) + smile(100, 94);
    if (elder) out += circle(78, 67, 12, 'none', `stroke="${C.ink}" stroke-width="2"`) + circle(122, 67, 12, 'none', `stroke="${C.ink}" stroke-width="2"`) + line(90, 67, 110, 67, C.ink, 2);
    if (role === 'dad') out += path('M82 90q9 -7 18 -1q9 -6 18 1q-11 9 -18 1q-8 8 -18 -1Z', '#ad673a') + path('M91 102l9 9 9 -9 -9 25Z', C.gold);
    if (role === 'grandpa') out += path('M70 43q0 -19 28 -19q28 0 33 19Z', C.pine) + rect(65, 40, 71, 9, 4, C.pine) + line(100, 110, 100, 137, '#607d83', 3) + circle(108, 119, 2, C.gold) + circle(108, 130, 2, C.gold);
    if (role === 'grandma') out += circle(63, 45, 13, '#e2dfcc') + path('M73 107l27 17 27 -17 -4 31H77Z', C.cream) + path('M84 111q16 9 32 0', 'none', `stroke="${C.gold}" stroke-width="3"`);
    if (role === 'brother') out += path('M79 109h42v17H79Z', C.cream) + line(88, 110, 88, 125, C.gold, 3) + line(109, 110, 109, 125, C.gold, 3);
    if (role === 'sister') out += circle(100, 117, 7, C.gold) + circle(100, 117, 3, C.cream);
    return out;
  };
  const face = (feeling, fox = false) => {
    let out = fox
      ? path('M46 68L39 15L79 42Q100 33 122 42L161 15L154 68Z', C.orange) + path('M49 44l-3 -16 23 20M130 48l24 -20 -4 19', C.pink) + path('M43 73Q43 40 100 40Q157 40 157 73Q156 125 100 143Q44 125 43 73Z', C.orange) + path('M45 85Q70 76 100 106Q131 76 155 85Q145 124 100 143Q55 124 45 85', C.cream) + path('M61 47q2 -35 47 -32q24 0 29 24l-13 8Z', C.red) + path('M116 20q16 -7 21 18l-21 -3Z', C.red) + circle(139, 38, 9, C.cream) + rect(60, 38, 75, 14, 7, C.cream)
      : circle(100, 82, 58, '#f1c578') + ellipse(63, 94, 9, 5, '#e6a087') + ellipse(137, 94, 9, 5, '#e6a087');
    if (feeling === 'tired') out += path('M69 76q12 8 23 0M109 76q12 8 23 0', 'none', `stroke="${C.ink}" stroke-width="3"`) + ellipse(101, 105, 6, 10, C.ink) + path('M133 50q14 -20 21 -3q5 13 -10 15', C.blue);
    else if (feeling === 'excited') out += path('M68 75q12 -17 23 0M109 75q12 -17 23 0', 'none', `stroke="${C.ink}" stroke-width="4"`) + path('M77 98h46q-3 33 -23 29q-18 -1 -23 -29', C.ink) + path('M88 119q13 -12 25 0', C.pink);
    else if (feeling === 'scared') out += eyes(100, 74, 23, 5) + ellipse(100, 108, 10, 14, C.ink) + path('M68 59l20 -5M112 54l20 5', 'none', `stroke="${C.ink}" stroke-width="3"`);
    else if (feeling === 'sad') out += eyes(100, 76, 23, 3.5) + path('M86 112q14 -15 28 0M69 61l18 -7M114 54l18 7', 'none', `stroke="${C.ink}" stroke-width="3"`) + path('M135 83q-10 15 0 17q11 -2 0 -17', C.blue);
    else if (feeling === 'angry') out += eyes(100, 79, 23, 3.5) + path('M67 63l20 7M113 70l20 -7M88 110q12 -9 24 0', 'none', `stroke="${C.ink}" stroke-width="4"`);
    else out += eyes(100, 75, 23, 3.5) + path('M79 98q21 29 42 0', 'none', `stroke="${C.ink}" stroke-width="4"`);
    if (fox) out = out.replace(/fill="#234a40"/g, 'fill="#397560"') + ellipse(100, 92, 6, 4, C.ink);
    return out;
  };
  const child = (action) => {
    const head = (x, y, r = 20) => circle(x, y, r, C.peach) + path(`M${x - r} ${y - 2}q-3 -26 24 -22q22 3 16 23q-6 -18 -17 -14q-6 11 -23 13`, '#866047') + eyes(x, y + 2, 7, 1.8) + path(`M${x - 4} ${y + 10}q4 4 8 0`, 'none', `stroke="${C.ink}" stroke-width="2"`);
    if (action === 'bed' || action === 'getup') {
      let out = rect(30, 103, 142, 31, 8, '#b98d62') + rect(30, 81, 10, 67, 4, '#b98d62') + rect(161, 104, 10, 44, 4, '#b98d62') + rect(40, 94, 121, 25, 8, C.cream) + rect(41, 85, 37, 25, 10, C.white);
      if (action === 'bed') out += circle(60, 92, 17, C.peach) + path('M51 91q5 4 10 0', 'none', `stroke="${C.ink}" stroke-width="2"`) + path('M79 91Q129 83 162 102v25H78Z', C.blue) + path('M76 91v35', 'none', `stroke="${C.cream}" stroke-width="4"`) + path('M137 25a21 21 0 1 0 25 27a21 21 0 0 1 -25 -27', C.gold) + snowflake(174, 33, 5);
      else out += rect(70, 77, 37, 41, 12, C.red) + head(90, 58) + path('M76 85L56 62L51 42M103 85l22 -23 4 -20', 'none', `stroke="${C.peach}" stroke-width="9"`) + sun(155, 36, 13);
      return out;
    }
    if (action === 'brush') return rect(47, 25, 58, 68, 13, C.blue, 'stroke="#8cb5bd" stroke-width="5"') + head(118, 62) + rect(99, 82, 42, 51, 13, C.pine) + path('M139 97l14 -19 -22 -8', 'none', `stroke="${C.peach}" stroke-width="10"`) + line(128, 68, 147, 57, C.red, 4) + rect(123, 62, 12, 6, 2, C.white, 'transform="rotate(-30 123 62)"') + ellipse(75, 126, 39, 10, C.white) + path('M39 126q8 23 72 0', '#c2dbe1') + path('M69 118V98q0 -12 13 -9', 'none', 'stroke="#9bb5ba" stroke-width="6"');
    if (action === 'breakfast' || action === 'lunch') return head(100, 50) + rect(76, 72, 48, 48, 14, C.pine) + path('M79 87l-19 24M121 87l19 24', 'none', `stroke="${C.peach}" stroke-width="10"`) + rect(33, 109, 134, 13, 5, '#c1986c') + line(46, 122, 46, 148, '#a47b53', 8) + line(154, 122, 154, 148, '#a47b53', 8) + ellipse(99, 110, 32, 7, C.white) + (action === 'breakfast' ? path('M77 108q-9 -28 20 -24q20 -6 21 24Z', '#dfae70') + ellipse(97, 101, 13, 6, '#fff0c6') + circle(97, 101, 5, C.gold) + rect(135, 86, 16, 22, 3, C.blue) : path('M77 106l22 -28 23 28Z', '#eac28a') + path('M81 102h36l-4 5H85Z', C.pine) + apple(144, 98, .25));
    return head(91, 46) + path('M80 68h24l10 49H67Z', C.red) + path('M80 77L53 95M103 77l25 15', 'none', `stroke="${C.peach}" stroke-width="10"`) + path('M79 116l-9 28M100 116l13 28', 'none', `stroke="${C.pine}" stroke-width="12"`) + circle(145, 126, 22, C.gold) + path('M124 122q26 -7 37 20M135 107q-6 23 6 40', 'none', `stroke="${C.cream}" stroke-width="3"`) + rect(28, 120, 20, 24, 4, C.blue) + rect(35, 97, 20, 23, 4, C.pine);
  };
  const art = {
    penguin: () => ground + ellipse(100, 97, 42, 52, C.ink) + ellipse(100, 106, 30, 37, C.cream) + ellipse(58, 101, 10, 30, C.ink, 'transform="rotate(20 58 101)"') + ellipse(142, 101, 10, 30, C.ink, 'transform="rotate(-20 142 101)"') + ellipse(79, 147, 19, 7, C.gold) + ellipse(121, 147, 19, 7, C.gold) + circle(83, 68, 13, C.cream) + circle(117, 68, 13, C.cream) + eyes(100, 68, 17, 3) + path('M91 78h18l-9 13Z', C.gold) + rect(65, 87, 70, 13, 6, C.red) + rect(115, 94, 13, 29, 5, C.red),
    polarbear: () => ground + ellipse(103, 108, 55, 33, C.white) + rect(63, 117, 21, 31, 9, C.white) + rect(123, 116, 21, 32, 9, C.white) + circle(57, 50, 15, C.white) + circle(110, 48, 15, C.white) + circle(57, 50, 8, '#e5c7bd') + circle(110, 48, 8, '#e5c7bd') + ellipse(83, 77, 42, 36, C.white) + eyes(83, 70, 17, 3) + ellipse(83, 87, 21, 15, '#e9e9dd') + ellipse(83, 84, 9, 6, C.ink) + smile(83, 93) + circle(157, 108, 10, C.white),
    reindeer: () => ground + path('M75 53L61 29V15M62 32L46 23M125 53l14 -24V15M138 32l16 -9', 'none', 'stroke="#946e48" stroke-width="7"') + ellipse(100, 113, 35, 31, '#bc8d60') + rect(76, 128, 14, 22, 6, '#946e48') + rect(110, 128, 14, 22, 6, '#946e48') + ellipse(61, 58, 23, 10, '#bc8d60', 'transform="rotate(25 61 58)"') + ellipse(139, 58, 23, 10, '#bc8d60', 'transform="rotate(-25 139 58)"') + ellipse(100, 76, 34, 38, '#c89a6a') + eyes(100, 70, 16) + ellipse(100, 92, 22, 15, C.peach) + circle(100, 86, 9, C.red) + smile(100, 98) + rect(77, 109, 46, 10, 5, C.pine) + circle(100, 119, 7, C.gold),
    cat: () => ground + path('M136 129Q177 131 167 92', 'none', 'stroke="#d5a56b" stroke-width="14"') + ellipse(101, 118, 34, 30, '#d5a56b') + ellipse(83, 145, 18, 7, '#d5a56b') + ellipse(119, 145, 18, 7, '#d5a56b') + path('M61 72L61 28L87 48Q102 42 115 48L141 28L140 74Z', '#d5a56b') + path('M68 51V39l13 14M120 53l13 -14v13', C.pink) + ellipse(101, 78, 41, 32, '#d5a56b') + eyes(101, 72, 18) + path('M95 84h12l-6 7Z', C.pink) + smile(101, 94) + path('M71 86L44 82M71 94L46 99M131 86l25 -4M131 94l25 5', 'none', 'stroke="#8e744e" stroke-width="2"') + path('M87 49l3 13M101 47v14M114 49l-3 13', 'none', 'stroke="#a67b49" stroke-width="4"'),
    dog: () => ground + path('M137 120q35 -15 23 -33', 'none', 'stroke="#b88960" stroke-width="13"') + ellipse(103, 118, 38, 29, '#cda67a') + rect(72, 127, 21, 23, 9, '#cda67a') + rect(113, 127, 21, 23, 9, '#cda67a') + ellipse(65, 69, 16, 35, '#916a4a', 'transform="rotate(12 65 69)"') + ellipse(135, 69, 16, 35, '#916a4a', 'transform="rotate(-12 135 69)"') + ellipse(100, 73, 36, 37, '#cda67a') + ellipse(114, 64, 15, 20, C.cream) + eyes(100, 68, 17) + ellipse(100, 88, 24, 18, C.cream) + ellipse(100, 83, 10, 6, C.ink) + path('M95 95h11v9q-5 9 -11 0Z', C.pink) + rect(76, 107, 48, 10, 4, C.red) + circle(100, 120, 6, C.gold),
    rabbit: () => ground + ellipse(100, 118, 34, 31, '#d6d0bf') + circle(137, 128, 13, C.white) + ellipse(76, 146, 22, 8, '#d6d0bf') + ellipse(119, 146, 22, 8, '#d6d0bf') + ellipse(80, 43, 13, 34, '#d6d0bf', 'transform="rotate(-12 80 43)"') + ellipse(120, 43, 13, 34, '#d6d0bf', 'transform="rotate(12 120 43)"') + ellipse(80, 43, 6, 25, C.pink, 'transform="rotate(-12 80 43)"') + ellipse(120, 43, 6, 25, C.pink, 'transform="rotate(12 120 43)"') + ellipse(100, 85, 38, 32, '#d6d0bf') + eyes(100, 78, 17) + ellipse(100, 92, 6, 4, C.pink) + smile(100, 98) + rect(95, 103, 10, 9, 2, C.white),
    apple: () => ground + apple(),
    banana: () => ground + path('M52 42Q46 109 146 107Q114 158 68 127Q27 102 43 43Z', C.gold) + path('M50 51Q53 120 136 113', 'none', 'stroke="#f5d787" stroke-width="9"') + line(43, 43, 49, 31, '#8a7148', 7) + path('M140 105l11 -7 2 9 -9 8Z', '#8a7148'),
    carrot: () => ground + path('M87 53Q119 42 135 71Q126 101 63 145Q69 77 87 53Z', C.orange) + path('M109 54Q81 22 97 19Q114 24 117 49Q119 17 136 23Q143 33 122 54Q151 29 159 44Q158 56 129 63', C.pine) + path('M87 80l16 11M80 102l14 8M113 66l12 9', 'none', 'stroke="#c97b44" stroke-width="4"'),
    cheese: () => ground + path('M48 85L111 39L153 89v47H48Z', '#e7b951') + path('M48 85l63 -46 42 50Z', '#f6d680') + path('M48 85l105 4', 'none', 'stroke="#c99b43" stroke-width="3"') + circle(71, 105, 9, '#cb9840') + circle(120, 116, 11, '#cb9840') + circle(103, 95, 5, '#cb9840') + ellipse(108, 66, 8, 5, '#e2b55a'),
    sandwich: () => ground + path('M41 123L100 39L162 123q-60 22 -121 0Z', '#b78955') + path('M45 112l55 -78 57 78q-56 20 -112 0Z', C.pine) + path('M44 106l56 -79 57 79q-56 20 -113 0Z', C.red) + path('M44 99l56 -79 57 79q-56 20 -113 0Z', '#f4cc73') + path('M41 94L100 14L162 94q-60 22 -121 0Z', '#d5ad78') + path('M53 91l47 -64 49 64q-48 16 -96 0Z', '#f9e6bb') + circle(91, 69, 3, '#dfc791') + circle(112, 84, 3, '#dfc791'),
    juice: () => ground + cup(100, 91) + ellipse(100, 102, 12, 15, '#f4cf7d') + path('M100 89q13 -16 21 -7q-9 10 -21 7', C.pine) + path('M84 76l-2 39', 'none', 'stroke="#fff2bd" stroke-width="4"'),
    hat: () => ground + path('M51 112Q50 36 100 34Q151 36 150 112Z', C.red) + path('M69 99q-5 -35 15 -53M99 42v58M120 47q17 24 13 53', 'none', 'stroke="#cb7366" stroke-width="5"') + rect(42, 102, 116, 31, 12, C.cream) + circle(100, 30, 18, C.cream) + path('M54 116h92', 'none', `stroke="${C.gold}" stroke-width="4"`),
    coat: () => ground + path('M75 32l-24 14 -24 54 24 12 14 -27 -5 63h80l-5 -63 14 27 24 -12 -24 -54 -24 -14Z', C.pine) + path('M76 32l24 24 24 -24 -9 -11H85Z', '#bfd1b8') + line(100, 57, 100, 147, C.gold, 3) + rect(68, 103, 23, 23, 5, '#55907a') + rect(109, 103, 23, 23, 5, '#55907a') + circle(107, 73, 2.5, C.gold) + circle(107, 88, 2.5, C.gold),
    scarf: () => ground + scarf(100, 61) + path('M112 126l2 10M122 125l2 10M132 125l2 10', 'none', `stroke="${C.red}" stroke-width="4"`),
    gloves: () => ground + `<g transform="rotate(-16 65 95)">${path('M43 119V62q0 -18 19 -18q21 0 21 20v21l9 -10q12 -10 17 2q3 5 -5 16l-21 29Z', C.red)}${rect(41, 116, 44, 22, 6, C.cream)}${snowflake(63, 83, 12)}</g>` + `<g transform="translate(200 0) scale(-1 1) rotate(-16 65 95)">${path('M43 119V62q0 -18 19 -18q21 0 21 20v21l9 -10q12 -10 17 2q3 5 -5 16l-21 29Z', C.pine)}${rect(41, 116, 44, 22, 6, C.cream)}${snowflake(63, 83, 12)}</g>`,
    boots: () => ground + path('M38 45h44v61q22 0 24 21v12H33V118l5 -10Z', C.gold) + path('M112 36h43v61q22 0 24 21v12H106v-21l6 -10Z', C.pine) + rect(34, 39, 51, 19, 5, C.cream) + rect(108, 30, 51, 19, 5, C.cream) + rect(31, 132, 77, 10, 4, '#8c6c47') + rect(104, 123, 77, 10, 4, '#425f53') + path('M49 67v37M123 59v35', 'none', 'stroke="#fff9ed" stroke-width="4"'),
    sunny: () => ground + sun(100, 78, 34),
    cloudy: () => ground + cloud(113, 66, '#dee8e5') + cloud(88, 88, C.blue),
    rainy: () => ground + cloud(100, 57, '#b8ced3') + [58, 87, 116, 145].map((x, i) => path(`M${x} ${104 + i % 2 * 9}q-13 18 -4 20q12 2 4 -20`, '#73aec5')).join('') + ellipse(101, 147, 43, 4, '#c0dde4'),
    snowy: () => ground + cloud(100, 53, '#d1e3e7') + snowflake(62, 113, 11) + snowflake(103, 130, 13) + snowflake(144, 107, 10) + path('M31 149q26 -15 51 0q36 -15 87 0', C.white),
    windy: () => ground + path('M32 61h100q34 -1 25 -22q-9 -16 -22 -1M25 85h129q25 0 18 18q-7 15 -21 4M45 110h63q25 0 20 19q-6 13 -19 4', 'none', 'stroke="#7aafbe" stroke-width="6"') + leaf(56, 37, 55) + leaf(139, 138, -125),
    cold: () => ground + path('M91 34a13 13 0 0 1 26 0v73a25 25 0 1 1 -26 0Z', C.white, 'stroke="#83afbd" stroke-width="5"') + circle(104, 126, 15, '#78b7cb') + rect(98, 79, 12, 47, 6, '#78b7cb') + path('M119 48h12M119 65h10M119 82h12', 'none', `stroke="${C.ink}" stroke-width="3"`) + snowflake(54, 65, 19) + snowflake(154, 110, 13),
    skate: () => ground + path('M52 34h47v52q38 4 40 24v15H46V98l6 -10Z', C.cream, 'stroke="#cbbda2" stroke-width="2"') + rect(48, 29, 55, 18, 5, C.red) + path('M62 65h32M62 77h32M62 89h36', 'none', `stroke="${C.pine}" stroke-width="4"`) + line(60, 126, 60, 140, '#849fa1', 6) + line(122, 126, 122, 140, '#849fa1', 6) + path('M42 140h103q12 0 13 -12', 'none', 'stroke="#849fa1" stroke-width="6"'),
    ski: () => ground + `<g transform="rotate(18 100 84)">${rect(65, 18, 18, 132, 9, C.red)}${rect(103, 14, 18, 132, 9, C.pine)}${rect(65, 88, 18, 25, 3, C.cream)}${rect(103, 84, 18, 25, 3, C.cream)}${line(139, 21, 139, 139, '#9b8261', 4)}${ellipse(139, 130, 10, 3, 'none', 'stroke="#9b8261" stroke-width="3"')}${rect(134, 14, 10, 22, 4, C.gold)}</g>`,
    bike: () => ground + circle(49, 114, 32, 'none', `stroke="${C.ink}" stroke-width="5"`) + circle(151, 114, 32, 'none', `stroke="${C.ink}" stroke-width="5"`) + path('M49 114l33 -52 31 52H49l49 -35h37l16 35M135 79l-9 -34h18M82 62l-6 -17', 'none', `stroke="${C.red}" stroke-width="5"`) + line(65, 44, 88, 44, C.ink, 6) + circle(113, 114, 7, C.gold) + path('M113 114l10 13h10', 'none', `stroke="${C.ink}" stroke-width="3"`),
    jump: () => ground + circle(100, 45, 21, C.peach) + path('M80 40q0 -25 23 -19q21 0 18 22q-10 -19 -19 -10q-6 9 -22 7', '#866047') + eyes(100, 46, 8, 2) + smile(100, 53) + path('M85 69h30l8 41H77Z', C.red) + path('M85 76L63 58L53 35M115 76l22 -18 10 -23', 'none', `stroke="${C.peach}" stroke-width="9"`) + path('M86 111l-18 9 -13 -11M112 111l19 9 14 -11', 'none', `stroke="${C.pine}" stroke-width="11"`) + path('M78 139l-5 -8M124 139l5 -8', 'none', `stroke="${C.gold}" stroke-width="3"`),
    face: o => ground + face(o.feeling, o.fox === true),
    clock: o => {
      const hour = Math.max(1, Math.min(12, Math.trunc(Number(o.hour) || 12)));
      const a = (hour * 30 - 90) * Math.PI / 180;
      return ground + circle(100, 82, 64, C.pine) + circle(100, 82, 56, C.cream) + Array.from({ length: 12 }, (_, i) => `<g transform="rotate(${i * 30} 100 82)">${line(100, 34, 100, 40, C.gold, 3)}</g>`).join('') + line(100, 82, 100, 39, C.red, 5) + line(100, 82, (100 + Math.cos(a) * 31).toFixed(2), (82 + Math.sin(a) * 31).toFixed(2), C.ink, 7) + circle(100, 82, 6, C.gold);
    },
    monster: o => {
      const count = (value, fallback, min) => Math.max(min, Math.min(4, Math.trunc(Number.isFinite(Number(value)) ? Number(value) : fallback)));
      const ne = count(o.eyes, 2, 1), na = count(o.arms, 2, 0), nl = count(o.legs, 2, 0);
      const colours = { red: C.red, green: C.pine, blue: C.blue, yellow: C.gold, orange: C.orange, pink: C.pink, purple: '#ac97bf', white: C.cream, brown: '#b08b68', black: '#4c6862' };
      const fill = colours[o.colour] || (/^#[0-9a-f]{3}([0-9a-f]{3})?$/i.test(o.colour || '') ? o.colour : C.pine);
      let out = ground;
      for (let i = 0; i < nl; i++) { const x = 100 + (i - (nl - 1) / 2) * 22; out += path(`M${x} 121v21l${i % 2 ? 7 : -7} 3`, 'none', `stroke="${fill}" stroke-width="12"`); }
      for (let i = 0; i < na; i++) { const side = i % 2 ? 1 : -1, row = Math.floor(i / 2), x = 100 + side * 39, y = 77 + row * 27; out += path(`M${x} ${y}q${side * 27} ${row ? 12 : -3} ${side * 31} ${row ? -2 : -24}`, 'none', `stroke="${fill}" stroke-width="11"`) + circle(x + side * 31, y + (row ? -2 : -24), 7, fill); }
      out += path('M58 110V67Q58 35 100 35Q142 35 142 67v43q-1 25 -42 25q-41 0 -42 -25', fill) + ellipse(80, 109, 7, 4, '#ffffff40') + ellipse(124, 109, 7, 4, '#ffffff40');
      for (let i = 0; i < ne; i++) { const x = 100 + (i - (ne - 1) / 2) * (ne > 3 ? 20 : 25); out += circle(x, 70, ne > 3 ? 9 : 11, C.white) + circle(x, 71, 3.5, C.ink); }
      if (o.nose !== false) out += ellipse(100, 90, 6, 5, C.gold);
      return out + path('M86 106q14 19 28 0', C.white, `stroke="${C.ink}" stroke-width="2"`);
    },
    'snow-door': () => ground + path('M43 148V57Q43 16 100 16Q157 16 157 57v91Z', '#c4d9d8') + path('M55 148V59Q55 29 100 29Q145 29 145 59v89Z', C.pine) + path('M67 146V62q0 -22 33 -22q33 0 33 22v84', 'none', 'stroke="#62927b" stroke-width="3"') + line(100, 111, 100, 146, '#62927b', 3) + circle(100, 78, 21, '#6d9468') + circle(100, 78, 12, C.pine) + [0, 60, 120, 180, 240, 300].map(a => `<g transform="rotate(${a} 100 78)">${circle(100, 59, 3, C.red)}</g>`).join('') + path('M98 97q-18 -11 -17 2q2 9 17 1q17 8 20 -1q0 -12 -17 -2', C.red) + circle(127, 112, 5, C.gold) + path('M42 60Q34 26 68 21Q98 -2 132 22Q162 27 159 60q-9 5 -16 -3q-3 -23 -43 -25q-40 2 -44 25q-6 8 -14 3', C.white) + rect(44, 143, 112, 10, 5, C.white)
  };
  art.gift=()=>ground+rect(42,66,116,79,9,C.red)+rect(36,55,128,25,7,'#cf6860')+rect(90,55,20,90,2,C.gold)+path('M100 56Q38 51 60 28Q78 12 100 56Q125 10 143 30Q158 52 100 56Z',C.gold)+path('M48 92h34M120 104h30M48 122h34','none','stroke="#f5d3bb" stroke-width="3"');
  for (const role of ['mum', 'dad', 'brother', 'sister', 'grandma', 'grandpa']) art[`family-${role}`] = () => fox(role);
  for (const action of ['getup', 'brush', 'breakfast', 'lunch', 'play', 'bed']) art[action] = () => ground + child(action);
  window.LUMI_TRIAL_ART = (key, opts = {}) => {
    const o = opts || {};
    const count = (v, min) => Math.max(min, Math.min(4, Math.trunc(Number.isFinite(Number(v)) ? Number(v) : 2)));
    const metadata = key === 'monster' ? ` data-eyes="${count(o.eyes, 1)}" data-arms="${count(o.arms, 0)}" data-legs="${count(o.legs, 0)}" data-nose="${o.nose !== false}"` : '';
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 170" aria-hidden="true" focusable="false" class="trial-illustration" stroke-linecap="round" stroke-linejoin="round"${metadata}>${(art[key] || art['snow-door'])(o)}</svg>`;
  };
})();
