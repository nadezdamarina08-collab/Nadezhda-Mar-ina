/* Original, self-contained illustrations for the later Lumi lessons. */
(() => {
  'use strict';
  const C = { ink: '#234a40', cream: '#fff9ed', pine: '#397560', red: '#b54848', blue: '#a7d3df', gold: '#dcaf57', orange: '#e79a56', peach: '#f5c596', white: '#fffdf7', grey: '#a6b8b5', pink: '#e7a6a1', wood: '#b98d62', brown: '#805f49' };
  const p = (d, fill = 'none', extra = '') => `<path d="${d}" fill="${fill}" ${extra}/>`;
  const e = (x, y, rx, ry, fill, extra = '') => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" ${extra}/>`;
  const c = (x, y, r, fill, extra = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${extra}/>`;
  const r = (x, y, w, h, radius, fill, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${radius}" fill="${fill}" ${extra}/>`;
  const l = (x1, y1, x2, y2, fill = C.ink, width = 3) => p(`M${x1} ${y1}L${x2} ${y2}`, 'none', `stroke="${fill}" stroke-width="${width}"`);
  const g = (shape, x = 0, y = 0, scale = 1, rotate = 0) => `<g transform="translate(${x} ${y}) scale(${scale}) rotate(${rotate})">${shape}</g>`;
  const shadow = e(100, 151, 65, 7, '#d9e5da');
  const flake = (x, y, size = 10, colour = C.cream) => [0, 60, 120].map(a => g(l(-size, 0, size, 0, colour, 2), x, y, 1, a)).join('');
  const steam = () => p('M76 54q-12 -13 0 -25M99 48q-12 -13 0 -25M122 54q-12 -13 0 -25', 'none', 'stroke="#c3d6d4" stroke-width="4"');
  const star = (x = 100, y = 83, size = 53, colour = C.gold) => {
    const points = Array.from({ length: 10 }, (_, i) => {
      const a = (i * 36 - 90) * Math.PI / 180, rr = i % 2 ? size * .46 : size;
      return `${(x + Math.cos(a) * rr).toFixed(2)} ${(y + Math.sin(a) * rr).toFixed(2)}`;
    });
    return p(`M${points.join('L')}Z`, colour);
  };
  const bell = () => p('M64 111q13 -15 13 -40q0 -29 23 -29q23 0 23 29q0 25 13 40Z', C.gold) + r(61, 106, 78, 13, 6, '#c99742') + c(100, 124, 9, '#c99742') + p('M91 42q0 -19 9 -19q9 0 9 19', 'none', `stroke="${C.gold}" stroke-width="6"`) + p('M87 63q-7 12 -6 26', 'none', 'stroke="#ffe9a7" stroke-width="5"') + p('M98 36q-22 -16 -25 -1q-1 13 25 4q24 9 26 -4q-3 -15 -23 1', C.red);
  const bauble = () => l(100, 21, 100, 46, C.gold, 3) + r(89, 42, 22, 12, 4, C.gold) + c(100, 94, 43, C.red) + p('M60 87q40 21 80 0M62 107q38 18 76 0', 'none', 'stroke="#f2d29e" stroke-width="6"') + p('M73 76q-9 11 -8 21', 'none', 'stroke="#e7a6a1" stroke-width="5"');
  const mug = (drink = false) => p('M138 77h13q27 0 22 25q-4 20 -35 15', 'none', `stroke="${C.red}" stroke-width="12"`) + p('M55 68h88v44q0 28 -44 28q-44 0 -44 -28Z', C.red) + e(99, 69, 44, 10, '#d7756b') + e(99, 70, 36, 6, drink ? '#805f49' : '#f6e8cd') + flake(99, 105, 15) + (drink ? steam() + r(82, 62, 15, 12, 4, C.white, 'transform="rotate(-14 82 62)"') + r(103, 64, 16, 11, 4, C.white, 'transform="rotate(12 103 64)"') : '') + e(100, 144, 55, 5, '#d4dcd0');
  const plate = () => e(100, 93, 65, 45, C.white, 'stroke="#b7cfd1" stroke-width="3"') + e(100, 93, 47, 30, '#e5eff0', 'stroke="#b7cfd1" stroke-width="2"') + e(100, 93, 37, 22, C.cream);
  const book = () => p('M36 47q34 -15 64 1q31 -16 64 -1v84q-32 -13 -64 1q-32 -14 -64 -1Z', C.pine) + p('M44 38q31 -12 56 3q27 -14 56 -3v84q-29 -9 -56 5q-26 -14 -56 -5Z', C.cream) + l(100, 43, 100, 126, '#d5c6a6', 3) + p('M54 63q17 -5 34 2M54 78q17 -5 34 2M112 64q17 -6 34 -2M112 79q17 -6 34 -2M54 94q17 -5 34 2M112 95q17 -6 34 -2', 'none', 'stroke="#d7c8aa" stroke-width="3"') + p('M120 37v36l8 -6 8 6V35Z', C.red);
  const ball = () => c(100, 85, 54, C.gold) + p('M48 82q54 -20 103 21M76 37q-22 53 24 102M121 36q-4 42 30 49', 'none', `stroke="${C.cream}" stroke-width="5"`);
  const football = () => c(100, 86, 55, C.white, 'stroke="#b8ccc6" stroke-width="3"') + p('M100 61l24 17 -9 27H85l-9 -27Z', C.ink) + p('M76 38l8 17 -8 23 -28 -1M124 38l-8 17 8 23 28 -1M51 111l25 -4 9 29M149 111l-25 -4 -9 29', 'none', `stroke="${C.ink}" stroke-width="5"`);
  const table = () => r(31, 65, 138, 18, 7, C.wood) + l(48, 83, 42, 145, '#99754f', 11) + l(153, 83, 159, 145, '#99754f', 11) + l(49, 105, 153, 105, '#99754f', 6);
  const chair = () => r(61, 27, 78, 61, 10, C.pine) + r(54, 86, 92, 19, 6, '#66947b') + l(65, 103, 60, 147, C.wood, 9) + l(135, 103, 140, 147, C.wood, 9) + l(77, 42, 77, 72, '#86ab91', 4) + l(99, 42, 99, 72, '#86ab91', 4) + l(121, 42, 121, 72, '#86ab91', 4);
  const bag = () => p('M65 64V48q0 -29 35 -29q35 0 35 29v16', 'none', `stroke="${C.wood}" stroke-width="10"`) + p('M51 57h98l10 88H41Z', C.red) + p('M53 58h94l-5 14H58Z', '#cb7366') + flake(100, 106, 20) + l(53, 133, 147, 133, '#d98c72', 3);
  const spoon = () => e(100, 49, 21, 29, '#b9cdd0') + p('M91 70h18l-3 70q-6 13 -12 0Z', '#9bb9bf') + p('M90 36q-7 13 -1 24', 'none', 'stroke="#edf5ef" stroke-width="4"');
  const envelope = (fill = C.cream) => r(32, 48, 136, 86, 8, fill, 'stroke="#d1b789" stroke-width="2"') + p('M34 54l66 48 66 -48M34 130l45 -40M166 130l-45 -40', 'none', 'stroke="#d1b789" stroke-width="3"') + c(100, 99, 12, C.red) + star(100, 99, 6, C.gold);
  const pine = () => r(92, 117, 16, 31, 4, C.wood) + p('M100 20L64 71h18l-32 38h21l-32 32h122l-32 -32h21l-32 -38h18Z', C.pine) + p('M100 31L78 64h18M77 95l-12 10h25M67 131h24', 'none', 'stroke="#62967e" stroke-width="4"');
  const hand = () => p('M65 137l-9 -38q-2 -10 6 -12q8 -2 12 14l1 2V49q0 -12 10 -12q8 0 8 12v33V33q0 -12 10 -12q9 0 9 12v49V42q0 -12 9 -12q9 0 9 12v42V59q0 -10 8 -10q9 0 9 10v49q0 20 -16 29Z', C.peach) + r(67, 131, 66, 17, 5, C.pine);
  const motion = () => p('M36 43l12 8M42 26l8 14M163 43l-12 8M157 26l-8 14', 'none', `stroke="${C.gold}" stroke-width="4"`);
  const music = () => p('M73 116V43l71 -14v76', 'none', `stroke="${C.pine}" stroke-width="9"`) + p('M73 43l71 -14v21L73 64Z', C.pine) + e(57, 119, 19, 13, C.red, 'transform="rotate(-16 57 119)"') + e(128, 108, 19, 13, C.red, 'transform="rotate(-16 128 108)"');
  const art = {
    football,
    painting: () => p('M65 45q48 -32 89 6q32 31 0 64q-18 19 -35 5q-11 -11 -21 1q-20 23 -47 -2q-38 -39 14 -74', '#dfbd83') + e(125, 79, 13, 11, C.cream) + c(73, 63, 10, C.red) + c(105, 49, 9, C.blue) + c(58, 94, 10, C.pine) + c(85, 116, 9, C.gold) + g(p('M-5 39l-3 -83q8 -13 16 0l-3 83Z', C.wood) + r(-8, 29, 16, 19, 3, '#b9cdd0') + p('M-8 47q-5 15 8 27q13 -12 8 -27Z', C.pine), 139, 87, 1, 30),
    swimming: () => p('M25 115q13 -12 25 0t25 0t25 0t25 0t25 0t25 0M25 137q13 -12 25 0t25 0t25 0t25 0t25 0', 'none', 'stroke="#7fb5c6" stroke-width="6"') + c(123, 65, 20, C.peach) + p('M103 62q0 -25 23 -23q22 3 18 27l-41 -4', C.red) + r(111, 62, 22, 8, 4, C.blue, `stroke="${C.ink}" stroke-width="2"`) + p('M51 104l39 -24 28 12M88 81L66 57L47 67', 'none', `stroke="${C.peach}" stroke-width="13"`) + p('M95 95l-26 16', 'none', `stroke="${C.pine}" stroke-width="16"`),
    reading: () => book() + g(c(0, 0, 14, 'none', `stroke="${C.ink}" stroke-width="3"`) + c(38, 0, 14, 'none', `stroke="${C.ink}" stroke-width="3"`) + l(14, -1, 24, -1) + l(-14, -3, -23, -11) + l(52, -3, 60, -11), 80, 85, .8, -8),
    dancing: () => music() + g(p('M47 91q-11 34 7 48q15 8 21 -10l20 -48 -24 -10Z', C.pink) + p('M54 96l18 15M58 85l19 14', 'none', `stroke="${C.cream}" stroke-width="4"`) + p('M105 77l10 47q6 24 22 16q14 -10 4 -38l-14 -36Z', C.red) + p('M113 91l21 -6M118 105l21 -6', 'none', `stroke="${C.cream}" stroke-width="4"`), -11, 8, .94),
    music,
    bath: () => p('M39 84h124l-10 43q-4 17 -52 17q-49 0 -53 -17Z', C.blue) + r(31, 78, 140, 16, 8, C.white) + l(56, 140, 50, 151, C.grey, 6) + l(146, 140, 152, 151, C.grey, 6) + p('M52 77V52q0 -19 20 -18q16 0 16 16', 'none', 'stroke="#9ab4b9" stroke-width="8"') + c(89, 79, 15, C.white) + c(112, 75, 21, C.white) + c(139, 81, 13, C.white) + c(126, 39, 8, '#d9e9e8') + c(151, 58, 6, '#d9e9e8') + c(102, 49, 4, '#d9e9e8'),
    sofa: () => r(43, 47, 114, 70, 19, C.pine) + r(27, 77, 32, 57, 14, '#62967e') + r(141, 77, 32, 57, 14, '#62967e') + r(51, 105, 98, 32, 9, '#62967e') + l(100, 58, 100, 105, '#83ab90', 3) + l(49, 137, 47, 149, C.wood, 8) + l(151, 137, 153, 149, C.wood, 8) + r(65, 66, 29, 28, 7, C.gold, 'transform="rotate(-12 65 66)"'),
    lamp: () => e(101, 147, 42, 7, C.pine) + l(101, 72, 101, 145, C.wood, 8) + p('M69 27h64l21 58H48Z', C.gold) + e(101, 85, 53, 7, '#e8c779') + p('M74 38l-9 32M89 34l-3 39', 'none', 'stroke="#f8dfa0" stroke-width="4"') + l(135, 86, 135, 112, C.wood, 2) + c(135, 115, 4, C.red),
    table,
    chair,
    cup: () => mug(false),
    plate,
    book,
    ball,
    teddy: () => c(66, 47, 18, C.wood) + c(134, 47, 18, C.wood) + c(66, 47, 10, C.peach) + c(134, 47, 10, C.peach) + e(100, 112, 34, 33, C.wood) + e(100, 118, 21, 22, C.peach) + e(59, 111, 15, 24, C.wood, 'transform="rotate(23 59 111)"') + e(141, 111, 15, 24, C.wood, 'transform="rotate(-23 141 111)"') + e(74, 145, 20, 13, C.wood) + e(126, 145, 20, 13, C.wood) + c(100, 67, 39, C.wood) + c(84, 62, 3, C.ink) + c(116, 62, 3, C.ink) + e(100, 79, 20, 15, C.peach) + e(100, 74, 8, 5, C.ink) + p('M91 84q9 9 18 0', 'none', `stroke="${C.ink}" stroke-width="2"`) + p('M99 104q-24 -19 -26 -2q-1 16 26 4q25 12 28 -4q-3 -17 -25 2', C.red),
    train: () => l(20, 147, 180, 147, C.wood, 5) + r(29, 76, 92, 51, 7, C.red) + r(91, 43, 58, 81, 6, C.pine) + r(84, 36, 73, 13, 5, C.pine) + r(104, 56, 30, 31, 4, C.blue) + r(42, 55, 20, 26, 3, C.ink) + r(36, 51, 32, 10, 4, C.ink) + p('M148 100l26 27h-29Z', C.gold) + [48, 81, 130].map(x => c(x, 130, 17, C.ink) + c(x, 130, 9, C.gold)).join('') + c(49, 34, 9, '#d0e0da') + c(67, 20, 12, '#d0e0da'),
    bus: () => r(24, 46, 152, 86, 15, C.gold) + r(35, 59, 27, 31, 4, C.blue) + r(69, 59, 27, 31, 4, C.blue) + r(103, 59, 27, 31, 4, C.blue) + r(138, 59, 25, 58, 4, '#f9e4b5') + r(142, 63, 17, 28, 2, C.blue) + l(25, 102, 132, 102, C.cream, 5) + c(59, 133, 18, C.ink) + c(59, 133, 9, '#b8c6bb') + c(143, 133, 18, C.ink) + c(143, 133, 9, '#b8c6bb') + r(25, 113, 9, 7, 2, C.red) + r(167, 111, 9, 9, 3, C.cream),
    sleigh: () => p('M39 90q39 19 79 0V59h24v62H54Z', C.red) + p('M124 59V42q0 -16 17 -16h13', 'none', `stroke="${C.red}" stroke-width="12"`) + p('M47 91V70q-27 7 -23 -15', 'none', `stroke="${C.red}" stroke-width="10"`) + l(64, 122, 64, 140, C.gold, 6) + l(130, 122, 130, 140, C.gold, 6) + p('M27 140h121q32 0 24 -26', 'none', `stroke="${C.gold}" stroke-width="7"`) + p('M55 109h70', 'none', 'stroke="#d98c72" stroke-width="4"'),
    cocoa: () => mug(true),
    milk: () => p('M67 49l12 -23h40l15 23v96H67Z', C.cream, 'stroke="#a7c3c9" stroke-width="2"') + p('M79 26v22h55l-15 -22Z', '#c5dfe2') + p('M67 49h43v96H67Z', '#dbeaec') + p('M79 26h40v-8H79Z', C.blue) + p('M67 84h67v37H67Z', C.blue) + p('M106 88q-18 22 -8 27q20 13 23 -5q0 -7 -15 -22', C.white) + r(75, 57, 5, 18, 2, C.white),
    marshmallows: () => r(42, 79, 47, 53, 12, C.cream, 'stroke="#e8d8bc" stroke-width="2" transform="rotate(-17 42 79)"') + e(65, 78, 23, 9, C.white, 'transform="rotate(-17 65 78)"') + r(107, 81, 46, 53, 12, '#f4ded5', 'stroke="#e2c5bc" stroke-width="2" transform="rotate(12 107 81)"') + e(130, 85, 23, 9, '#fff1eb', 'transform="rotate(12 130 85)"') + r(80, 36, 44, 49, 11, C.cream, 'stroke="#e8d8bc" stroke-width="2"') + e(102, 37, 22, 8, C.white),
    spoon,
    bell,
    drum: () => p('M48 68h104v60q-51 29 -104 0Z', C.red) + e(100, 67, 53, 19, C.cream, 'stroke="#d3b77d" stroke-width="5"') + p('M48 128q51 24 104 0', 'none', `stroke="${C.gold}" stroke-width="7"`) + p('M52 82l15 53 18 -48 17 54 18 -54 17 47 13 -52', 'none', `stroke="${C.gold}" stroke-width="3"`) + l(57, 21, 130, 61, C.wood, 5) + l(143, 20, 77, 61, C.wood, 5) + c(132, 62, 7, C.gold) + c(76, 62, 7, C.gold),
    clap: () => g(hand(), -7, 0, .87, -13) + g(hand(), 91, 40, .68, 18) + motion(),
    knock: () => r(110, 26, 61, 125, 7, C.pine) + r(119, 37, 43, 73, 4, '#5b9178') + c(153, 122, 5, C.gold) + p('M37 139V96q0 -10 10 -11V64q0 -11 10 -11q10 0 10 11v17 -28q0 -11 10 -11q10 0 10 11v29 -16q0 -10 10 -10q10 0 10 10v38q0 15 -22 24v11Z', C.peach) + r(31, 132, 61, 17, 5, C.red) + p('M104 41l-10 -11M111 34v-15M119 42l10 -10', 'none', `stroke="${C.gold}" stroke-width="3"`),
    shake: () => g(p('M-9 26v51q9 13 18 0V26Z', C.wood) + e(0, 0, 26, 35, C.red) + p('M-24 -10q24 15 48 0M-25 7q25 15 50 0', 'none', `stroke="${C.gold}" stroke-width="5"`), 98, 66, 1, 22) + motion() + p('M68 127q-15 -19 -23 -9q-8 11 8 27h50q16 -1 16 -16q-3 -14 -15 -11l-12 7Z', C.peach),
    settable: () => l(45, 100, 40, 147, '#99754f', 9) + l(155, 100, 160, 147, '#99754f', 9) + e(100, 96, 76, 20, C.wood) + e(100, 90, 76, 20, '#cba779') + e(96, 89, 31, 13, C.white, 'stroke="#b7cfd1" stroke-width="2"') + e(96, 89, 23, 8, '#e5eff0') + g(mug(false), 111, 44, .32) + g(spoon(), 11, 52, .36, 0) + g(p('M0 0h24v30L0 0Z', C.red), 57, 75),
    washcups: () => p('M37 100h127l-14 41H51Z', '#b4d2d7') + e(100, 100, 64, 12, '#d9e9e8') + p('M139 94V48q0 -24 -23 -24q-21 0 -21 20', 'none', 'stroke="#9ab4b9" stroke-width="8"') + p('M95 54v22M89 62v12M101 62v12', 'none', 'stroke="#a7d3df" stroke-width="3"') + g(mug(false), 42, 41, .53, -15) + c(57, 103, 11, C.white) + c(79, 104, 14, C.white) + c(112, 112, 10, C.white) + c(138, 88, 5, '#d9e9e8') + c(159, 68, 8, '#d9e9e8'),
    tidy: () => r(48, 84, 104, 62, 9, C.wood) + r(42, 79, 116, 15, 5, '#ccaa79') + star(100, 118, 18, C.cream) + g(ball(), 49, 34, .39) + g(book(), 70, 24, .38, 13) + p('M58 38h52l-8 -7M110 38l-8 7', 'none', `stroke="${C.pine}" stroke-width="4"`) + p('M146 48v22l-7 -8M146 70l7 -8', 'none', `stroke="${C.pine}" stroke-width="4"`),
    bag,
    blanket: () => p('M43 43h103v99H43q-13 -4 -13 -15V59q0 -13 13 -16', C.blue) + p('M43 43v84q0 15 15 15h88', 'none', 'stroke="#7ba8b6" stroke-width="4"') + p('M49 58h91M49 78h91M49 98h91M49 118h91M65 47v87M91 47v87M117 47v87', 'none', 'stroke="#d4e9e7" stroke-width="5"') + [54, 72, 90, 108, 126, 143].map(x => l(x, 143, x, 152, '#7ba8b6', 3)).join(''),
    thermos: () => r(71, 34, 59, 113, 15, C.red) + r(75, 20, 51, 29, 8, '#c3d7d8') + r(76, 20, 49, 8, 4, '#dce9e7') + r(70, 50, 61, 8, 3, '#e5bfb0') + flake(100, 96, 18) + p('M81 65v30', 'none', 'stroke="#d88278" stroke-width="5"'),
    postoffice: () => r(40, 61, 120, 88, 7, '#e8d2aa') + p('M26 62L100 18L174 62Z', C.pine) + r(48, 70, 37, 36, 4, C.blue) + l(66, 71, 66, 106, C.cream, 3) + l(49, 88, 84, 88, C.cream, 3) + r(111, 97, 34, 52, 4, C.red) + c(138, 125, 3, C.gold) + g(envelope(), 70, 46, .4) + r(61, 121, 22, 29, 4, C.red) + r(63, 126, 18, 4, 2, C.ink) + p('M45 62h110', 'none', 'stroke="#fff9ed" stroke-width="6"'),
    shop: () => r(40, 66, 120, 83, 6, '#e8d2aa') + r(50, 91, 55, 43, 4, C.blue) + r(119, 91, 29, 58, 4, C.pine) + c(141, 123, 3, C.gold) + p('M48 34h104l16 33H32Z', C.cream) + [35, 62, 89, 116, 143].map((x, i) => p(`M${x + 7} 34h14l${i < 2 ? -2 : 2} 33h-24Z`, C.red)).join('') + p('M32 67h136v10q-14 12 -27 0q-14 12 -27 0q-14 12 -27 0q-14 12 -27 0q-14 12 -28 0Z', C.red) + g(bag(), 55, 83, .24),
    park: () => g(pine(), -10, 10, .8) + g(pine(), 106, 30, .65) + p('M56 151q67 -49 77 -27q10 14 -34 30', '#e4d0a8') + r(62, 95, 83, 12, 4, C.wood) + r(62, 112, 83, 10, 4, C.wood) + l(72, 105, 69, 141, C.ink, 5) + l(135, 105, 138, 141, C.ink, 5) + p('M31 144h25M146 145h28', 'none', 'stroke="#fffdf7" stroke-width="7"'),
    letter: () => envelope(),
    elf: () => p('M74 103q26 -14 52 0l13 31H61Z', C.pine) + l(81, 133, 77, 146, C.red, 12) + l(119, 133, 123, 146, C.red, 12) + p('M77 145l-18 6h25M123 145l18 6h-25', C.pine, `stroke="${C.pine}" stroke-width="6"`) + p('M63 69L44 59q-2 26 23 26M137 69l19 -10q2 26 -23 26', C.peach) + e(100, 75, 38, 34, C.peach) + p('M63 67q0 -22 35 -25q35 0 39 25q-22 -17 -36 -9q-12 9 -38 9', C.brown) + p('M60 48L110 10q4 28 30 39Z', C.red) + r(61, 44, 79, 13, 6, C.cream) + c(111, 12, 8, C.cream) + c(85, 74, 3, C.ink) + c(115, 74, 3, C.ink) + e(100, 85, 5, 4, '#dc9c7e') + p('M90 93q10 9 20 0', 'none', `stroke="${C.ink}" stroke-width="2"`) + p('M77 102l23 15 23 -15', C.cream) + c(100, 125, 3, C.gold),
    snowman: () => l(65, 104, 35, 81, C.wood, 5) + l(135, 104, 165, 81, C.wood, 5) + p('M36 81l-5 -12M36 81l-14 -2M164 81l5 -12M164 81l14 -2', 'none', `stroke="${C.wood}" stroke-width="3"`) + e(100, 118, 43, 33, C.white) + c(100, 65, 31, C.white) + r(76, 26, 48, 29, 6, C.pine) + r(66, 48, 68, 10, 5, C.pine) + r(76, 40, 48, 8, 2, C.red) + c(89, 65, 3, C.ink) + c(111, 65, 3, C.ink) + p('M100 70l24 6 -24 5Z', C.orange) + p('M88 82q12 10 24 0', 'none', `stroke="${C.ink}" stroke-width="2"`) + r(71, 88, 58, 12, 6, C.red) + r(112, 94, 13, 26, 4, C.red) + c(100, 113, 3, C.ink) + c(100, 128, 3, C.ink),
    tree: opts => {
      const d = opts.decorations || { bell: 1, star: 1, bauble: 3 };
      const locations = { bell: [[78, 80], [124, 111], [70, 133]], star: [[100, 25], [121, 66], [90, 111]], bauble: [[78, 105], [126, 132], [105, 82]] };
      let out = pine();
      for (const type of ['bell', 'star', 'bauble']) {
        const n = Math.max(0, Math.min(3, Math.trunc(Number(d[type]) || 0)));
        locations[type].slice(0, n).forEach(([x, y]) => {
          const marker = type === 'star' ? star(100, 85, 42) : type === 'bell' ? bell() : bauble();
          out += `<g data-decoration="${type}">${g(marker, x - 100 * .18, y - 85 * .18, .18)}</g>`;
        });
      }
      return out;
    },
    star: () => star() + p('M85 48l-10 27', 'none', 'stroke="#f6d791" stroke-width="5"'),
    bauble,
    candycane: () => p('M82 139V53q0 -33 28 -33q29 0 29 28v14', 'none', `stroke="${C.cream}" stroke-width="24"`) + p('M82 139V53q0 -33 28 -33q29 0 29 28v14', 'none', `stroke="${C.red}" stroke-width="24" stroke-dasharray="13 15"`) + p('M82 95q-24 -19 -27 -3q-1 15 27 7q27 9 29 -6q-3 -16 -26 2', C.pine),
    coin: () => c(100, 85, 54, '#c89945') + c(100, 81, 54, C.gold) + c(100, 81, 44, 'none', 'stroke="#f5d791" stroke-width="3"') + star(100, 81, 29, '#f5d791') + p('M62 59q-8 12 -8 27', 'none', 'stroke="#fff0bb" stroke-width="4"'),
    invitation: () => g(r(47, 22, 105, 123, 8, C.cream, 'stroke="#d1b789" stroke-width="2"') + r(55, 30, 89, 107, 5, 'none', 'stroke="#d8c18f" stroke-width="2"') + star(100, 65, 22) + g(bell(), 70, 86, .3) + p('M69 101l-4 18M131 101l4 18', 'none', `stroke="${C.red}" stroke-width="4"`) + c(73, 46, 3, C.red) + c(129, 83, 3, C.pine), 0, 0, 1, -5)
  };
  window.LUMI_MORE_ART = (key, opts = {}) => {
    if (!art[key] && typeof window.LUMI_TRIAL_ART === 'function') return window.LUMI_TRIAL_ART(key, opts).replace('class="trial-illustration"', 'class="more-illustration"');
    const picture = (art[key] || art.star)(opts || {});
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 170" aria-hidden="true" focusable="false" class="more-illustration" stroke-linecap="round" stroke-linejoin="round">${shadow}${picture}</svg>`;
  };
})();
