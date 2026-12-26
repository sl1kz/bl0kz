/*
 * bl0kz – Gamepad: Formen und Tasten aller Controller (für 2D, 3D und die Felder in der App)
 * Eigene, vereinfachte Zeichnungen – keine Logos, keine fremden Modelle.
 * Maße: x nach rechts, y nach oben (Oberkante ≈ 0, Griffe bis ≈ -10), Vorderseite z = 1,3.
 */
(function (root) {
  'use strict';
  // Umrisse: rechte Hälfte von oben Mitte bis unten Mitte (wird gespiegelt), weiche Kurve durch die Punkte
  const U = {
    ps: [[0, -.95], [2.7, -.95], [3.5, -.72], [5.1, -.72], [6.1, -1.25], [6.75, -3.2], [7.2, -6], [7.25, -8.2], [6.6, -9.75], [5.4, -9.7], [4.5, -8], [3.75, -6.8], [2.6, -6.35], [0, -6.3]],
    ps5: [[0, -.85], [3, -.85], [4.9, -.78], [6.2, -1.3], [6.95, -3.4], [7.5, -6.2], [7.45, -8.6], [6.6, -9.9], [5.3, -9.5], [4.55, -8], [3.6, -7], [2.2, -6.7], [0, -6.7]],
    ps1: [[0, -1.05], [2.4, -1.1], [3.2, -.75], [5.3, -.75], [6.3, -1.6], [6.7, -3.4], [7.05, -6], [7.1, -8], [6.45, -9.4], [5.35, -9.3], [4.6, -7.6], [3.7, -5.9], [2.6, -5.2], [0, -5.15]],
    xbox: [[0, -.95], [2.2, -.95], [3.6, -.8], [5.2, -.95], [6.35, -2], [7.05, -4.4], [7.45, -7], [7.15, -9.1], [6.1, -9.9], [4.95, -9], [4, -7.6], [2.7, -6.95], [0, -6.9]],
    pro: [[0, -.75], [3.2, -.75], [5.1, -.9], [6.4, -1.9], [7, -4.2], [7.3, -6.8], [7, -8.9], [6, -9.7], [4.95, -8.9], [4.15, -7.4], [2.9, -6.7], [0, -6.65]],
    gc: [[0, -1.25], [2.4, -1.15], [4.2, -.65], [6, -1.2], [7.1, -3], [7.25, -5], [7, -7.2], [6.6, -9.2], [5.7, -9.8], [4.9, -8.8], [4.4, -7.2], [3.6, -6.5], [2.2, -6.4], [0, -5.7]],
    n64: [[0, -.8], [2.6, -.9], [4.6, -.7], [6.4, -1.2], [7.2, -2.8], [7.1, -5], [6.9, -7.2], [6.2, -8.4], [5.2, -7.9], [4.6, -6.2], [3.3, -5.1], [2.1, -5.4], [1.5, -7.2], [1.15, -9.6], [0, -10.1]],
    dc: [[0, -.7], [2.6, -.7], [4.9, -.95], [6.6, -2], [7.2, -4], [7.05, -6.4], [6.4, -8.4], [5.2, -8.7], [4.1, -7.6], [2.6, -7], [0, -6.9]],
    md: [[0, -1.35], [2.4, -1.25], [4.6, -.95], [6.3, -1.4], [7.25, -3], [7.3, -5], [6.5, -7], [5, -7.6], [3.6, -6.8], [2, -6], [0, -5.75]],
    sat: [[0, -1.2], [2.6, -1.1], [4.8, -.9], [6.6, -1.6], [7.4, -3.4], [7.1, -5.8], [5.9, -7.2], [4.4, -6.8], [2.6, -5.9], [0, -5.7]],
    snes: [[0, -1.75], [2.5, -1.6], [3.7, -1.05], [4.6, -.95], [5.9, -1.3], [6.9, -2.3], [7.2, -3.6], [6.9, -4.9], [5.9, -5.9], [4.6, -6.25], [3.5, -6.05], [2.4, -5.35], [0, -5.2]],
    wii: [[0, -1.2], [3, -1.2], [5.3, -1.1], [6.7, -1.8], [7.2, -3.6], [6.8, -5.4], [5.4, -6.3], [3, -6.35], [0, -6.35]]
  };
  const box = (w, h, r, cy) => ({ box: [w, h, r, cy] });
  // Taste: k = Name, x/y = Mitte, r = Radius oder w/h/rot, t = Beschriftung, f = eigene Farbe
  const R = (k, x, y, r, t, f, o) => Object.assign({ a: 'rund', k: k, x: x, y: y, r: r, t: t || '', f: f || '' }, o);
  const P = (k, x, y, w, h, rot, t, f, o) => Object.assign({ a: 'pille', k: k, x: x, y: y, w: w, h: h, rot: rot || 0, t: t || '', f: f || '' }, o);
  const K = (x, y, s, o) => Object.assign({ a: 'kreuz', x: x, y: y, s: s }, o);
  const S = (k, x, y, r, o) => Object.assign({ a: 'stick', k: k, x: x, y: y, r: r }, o);
  const SH = (y1, x, w, o) => [Object.assign({ a: 'schulter', k: 'l1', x: -x, y: y1, w: w, h: .95 }, o), Object.assign({ a: 'schulter', k: 'r1', x: x, y: y1, w: w, h: .95 }, o)];
  const TR = (x, w, o) => [Object.assign({ a: 'trigger', k: 'l2', x: -x, y: -.35, w: w, h: 1.5 }, o), Object.assign({ a: 'trigger', k: 'r2', x: x, y: -.35, w: w, h: 1.5 }, o)];
  const raute = (cx, cy, d, r, t, f) => [R('b0', cx, cy - d, r, t[0], f && f[0]), R('b1', cx + d, cy, r, t[1], f && f[1]), R('b2', cx - d, cy, r, t[2], f && f[2]), R('b3', cx, cy + d, r, t[3], f && f[3])];
  const PSZ = ['✕', '○', '□', '△'], PSF = ['#6f9bff', '#ff6b6b', '#e98be0', '#4fd1a5'], XF = ['#5fcf5a', '#e8524a', '#4b8df0', '#f0c23c'];
  const A = [
    { id: 'ps5', name: 'PlayStation 5', kurz: 'PS5', u: U.ps5, innen: '#2b2d38', g: '#eceef2', s: '#22242c', th: '#e2e5ec', teile: [K(-4.45, -3.35, 2.35, { vier: 1 })].concat(raute(4.45, -3.35, 1.08, .56, PSZ), S('ls', -2.35, -5.3, 1.02), S('rs', 2.35, -5.3, 1.02), P('touch', 0, -2.35, 5.1, 2.35, 0, '', '', { flach: 1, ecke: .45 }), P('sel', -3.1, -1.75, .32, .85, .22), P('start', 3.1, -1.75, .32, .85, -.22), R('home', 0, -5.05, .34), SH(-.72, 4.6, 2.3), TR(4.65, 2.1)) },
    { id: 'ps4', name: 'PlayStation 4', kurz: 'PS4', u: U.ps, g: '#2a2d36', s: '#15161c', th: '#3a3e4b', teile: [K(-4.45, -3.39, 2.3, { vier: 1 })].concat(raute(4.45, -3.39, 1.05, .56, PSZ, PSF), S('ls', -2.3, -5.34, 1), S('rs', 2.3, -5.34, 1), P('touch', 0, -2.4, 4.9, 2.3, 0, '', '', { flach: 1, ecke: .3 }), P('sel', -3.05, -1.7, .32, .85, 0), P('start', 3.05, -1.7, .32, .85, 0), R('home', 0, -5.3, .38), SH(-.72, 4.45, 2.2), TR(4.5, 1.95)) },
    { id: 'ps3', name: 'PlayStation 3', kurz: 'PS3', u: U.ps1, g: '#33363f', s: '#191a20', th: '#4a4e5b', teile: [K(-4.55, -3.05, 2.35, { vier: 1 })].concat(raute(4.55, -3.05, 1.08, .56, PSZ, PSF), S('ls', -2.15, -4.95, 1.08), S('rs', 2.15, -4.95, 1.08), P('sel', -1.05, -2.75, .85, .36, 0, '', ''), P('start', 1.05, -2.75, .85, .36, 0), R('home', 0, -3.75, .3), SH(-.72, 4.6, 2), TR(4.6, 1.8)) },
    { id: 'ps1', name: 'PlayStation 1', kurz: 'PS1', u: U.ps1, g: '#b9bcc4', s: '#8d909a', th: '#6d7079', teile: [K(-4.55, -3.05, 2.35, { vier: 1 })].concat(raute(4.55, -3.05, 1.08, .56, PSZ, PSF), P('sel', -1.05, -3.2, .85, .36, 0), P('start', 1.05, -3.2, .85, .36, 0), SH(-.72, 4.6, 2), TR(4.6, 1.8)) },
    { id: 'xbox', name: 'Xbox One S / One X', kurz: 'Xbox One', u: U.xbox, innen: '#1d1e24', g: '#23262e', s: '#101116', th: '#343844', teile: [K(-2.35, -5.35, 2.2, { teller: 1 })].concat(raute(4.35, -3.15, 1.02, .58, ['A', 'B', 'X', 'Y'], XF), S('ls', -4.4, -3.1, 1.08), S('rs', 2.35, -5.35, 1.08), R('sel', -1.05, -3.1, .27), R('start', 1.05, -3.1, .27), R('home', 0, -1.95, .5, '', '#dfe6ee'), SH(-.78, 4.5, 2.9), TR(4.7, 2)) },
    { id: 'xboxs', name: 'Xbox One S (weiß)', kurz: 'Xbox One S', u: U.xbox, innen: '#1d1e24', g: '#eceef2', s: '#2b2d34', th: '#23252c', teile: [K(-2.35, -5.35, 2.2, { teller: 1 })].concat(raute(4.35, -3.15, 1.02, .58, ['A', 'B', 'X', 'Y'], XF), S('ls', -4.4, -3.1, 1.08), S('rs', 2.35, -5.35, 1.08), R('sel', -1.05, -3.1, .27), R('start', 1.05, -3.1, .27), R('home', 0, -1.95, .5, '', '#dfe6ee'), SH(-.78, 4.5, 2.9), TR(4.7, 2)) },
    { id: 'elite', name: 'Xbox Elite Series 2', kurz: 'Elite 2', u: U.xbox, g: '#23262e', s: '#101116', th: '#343844', teile: [K(-2.35, -5.35, 2.2, { teller: 1 })].concat(raute(4.35, -3.15, 1.02, .58, ['A', 'B', 'X', 'Y'], XF), S('ls', -4.4, -3.1, 1.08), S('rs', 2.35, -5.35, 1.08), R('sel', -1.05, -3.1, .27), R('start', 1.05, -3.1, .27), P('touch', 0, -4.3, .55, .25, 0), R('home', 0, -1.95, .5, '', '#dfe6ee'), SH(-.78, 4.5, 2.9), TR(4.7, 2)) },
    { id: 'x360', name: 'Xbox 360', kurz: 'Xbox 360', u: U.xbox, g: '#e4e6ea', s: '#6e7480', th: '#c9ced8', teile: [K(-2.35, -5.35, 2.2, { teller: 1 })].concat(raute(4.35, -3.15, 1.02, .58, ['A', 'B', 'X', 'Y'], XF), S('ls', -4.4, -3.1, 1.08), S('rs', 2.35, -5.35, 1.08), P('sel', -1.3, -3.1, .72, .4, 0), P('start', 1.3, -3.1, .72, .4, 0), R('home', 0, -3.1, .62, '', '#9fd35b'), SH(-.78, 4.5, 2.9), TR(4.7, 2)) },
    { id: 'switch', name: 'Nintendo Switch Pro', kurz: 'Switch', u: U.pro, g: '#2c2e35', s: '#17181d', th: '#4a4d58', teile: [K(-2.45, -5.1, 2.2)].concat(raute(4.45, -3, 1.05, .6, ['B', 'A', 'Y', 'X']), S('ls', -4.45, -2.9, 1.08), S('rs', 2.45, -5, 1.08), P('sel', -2, -1.95, .55, .2, 0, '', ''), P('start', 2, -1.95, .55, .55, 0), P('touch', -.95, -3.1, .5, .5, 0, '', '', { ecke: .1 }), R('home', .95, -3.1, .33), SH(-.72, 4.5, 2.9), TR(4.65, 2.3)) },
    { id: 'joycon', name: 'Nintendo Switch 1 – Joy-Cons im Griff', kurz: 'Joy-Con', u: U.pro, g: '#33363f', s: '#17181d', th: '#4a4d58', seiten: ['#22b8d6', '#ff5a4d'], teile: [R('up', -4.75, -4.35, .42, '▲'), R('down', -4.75, -6.05, .42, '▼'), R('left', -5.6, -5.2, .42, '◀'), R('right', -3.9, -5.2, .42, '▶'), S('ls', -4.75, -2.55, .92), S('rs', 4.75, -5.2, .92)].concat(raute(4.75, -2.6, .85, .44, ['B', 'A', 'Y', 'X']), P('sel', -3.6, -1.45, .5, .18, 0), P('start', 3.6, -1.45, .5, .5, 0), P('touch', -3.8, -6.9, .42, .42, 0, '', '', { ecke: .06 }), R('home', 3.8, -6.9, .26), SH(-.72, 4.9, 2.4), TR(4.95, 2)) },
    { id: 'joyconl', name: 'Nintendo Switch 1 – Joy-Con links (einzeln)', kurz: 'Joy-Con L', schlaufe: 1, roll: 'r', rollX: 1.21, u: { joy: 1 }, g: '#22b8d6', s: '#17181d', th: '#4a4d58', teile: [S('ls', -1.89, -3.65, .92)].concat(raute(1.22, -3.65, .83, .39, ['▼', '▶', '◀', '▲']), P('start', -3.64, -2.55, .2, .6, 0), P('sel', 3.3, -3.06, .65, .65, 0, '', '', { ecke: .08 }), P('l1', -1.79, -1.69, .88, .28, 0, '', '', { hinten: 1 }), P('r1', 2.66, -1.69, .88, .28, 0, '', '', { hinten: 1 })) },
    { id: 'joyconr', name: 'Nintendo Switch 1 – Joy-Con rechts (einzeln)', kurz: 'Joy-Con R', schlaufe: 1, roll: 'l', rollX: -1.21, u: { joy: -1 }, g: '#ff5a4d', s: '#17181d', th: '#4a4d58', teile: [S('ls', -1.22, -3.65, .92)].concat(raute(1.89, -3.65, .83, .39, ['A', 'X', 'B', 'Y']), P('start', 3.64, -2.55, .54, .54, 0), R('home', -3.3, -3.06, .35), P('l1', -2.66, -1.69, .88, .28, 0, '', '', { hinten: 1 }), P('r1', 1.79, -1.69, .88, .28, 0, '', '', { hinten: 1 })) },
    { id: 'gc', name: 'Nintendo GameCube', kurz: 'GameCube', u: U.gc, g: '#5b4fa8', s: '#8b8f9c', th: '#c9ccd6', teile: [S('ls', -4.6, -2.9, 1.15), K(-2.35, -5.15, 1.75), S('rs', 2.35, -5.15, .85, { f: '#f2c94c' }), R('b0', 4.6, -3, .92, 'A', '#3fbf8f'), R('b2', 3.15, -3.95, .5, 'B', '#e8524a'), P('b1', 6.05, -2.6, .62, 1.3, -.35, 'X', '#c9ccd6'), P('b3', 4.2, -1.55, 1.3, .62, .3, 'Y', '#c9ccd6'), R('start', 0, -3.1, .32), P('r1', 4.9, -.75, 2.3, .5, 0, '', '#6b5fd0', { hinten: 1 })].concat(TR(4.9, 2.4)) },
    { id: 'n64', name: 'Nintendo 64', kurz: 'N64', u: U.n64, g: '#8f939c', s: '#5b5f69', th: '#d5d8df', mittelhand: 1, teile: [K(-4.75, -2.95, 2.1), S('ls', 0, -5.35, 1), R('b0', 3.65, -4.05, .52, 'A', '#4b7bec'), R('b2', 2.75, -3.15, .52, 'B', '#3fbf6f'), R('cu', 5.35, -2.05, .38, '▲', '#f2c94c'), R('cd', 5.35, -3.65, .38, '▼', '#f2c94c'), R('cl', 4.55, -2.85, .38, '◀', '#f2c94c'), R('cr', 6.15, -2.85, .38, '▶', '#f2c94c'), R('start', 0, -2.9, .45, '', '#e8524a')].concat(SH(-.72, 4.7, 2.4), [{ a: 'trigger', k: 'l2', x: 0, y: -.35, w: 1.5, h: 1.2 }]) },
    { id: 'snes', name: 'Super Nintendo', kurz: 'SNES', u: U.snes, g: '#d6d8df', s: '#b3b6c2', th: '#4a4c57', teller: [4.6, -3.6, 2.15], flachhand: 1, teile: [K(-4.6, -3.6, 2.35, { f: '#4a4c57' })].concat(raute(4.6, -3.6, 1.1, .6, ['B', 'A', 'Y', 'X'], ['#f0c23c', '#e8524a', '#3fbf6f', '#4b7bec']), P('sel', -1, -4, 1.05, .38, .6, '', '#6d707c'), P('start', .75, -4, 1.05, .38, .6, '', '#6d707c'), SH(-1.02, 4.5, 3)) },
    { id: 'nes', name: 'Nintendo Entertainment System', kurz: 'NES', u: box(14, 5.7, .4, -3.65), g: '#cfd1d6', s: '#2b2c32', th: '#1e1f24', platte: [13, 4.3, .25, -3.8], flachhand: 1, teile: [K(-4.6, -3.7, 2.4), R('b1', 5.2, -4.15, .72, 'A', '#e8483f'), R('b0', 3.35, -4.15, .72, 'B', '#e8483f'), P('sel', -1, -4.2, 1.1, .38, 0, '', '#55565e'), P('start', .8, -4.2, 1.1, .38, 0, '', '#55565e')] },
    { id: 'wii', name: 'Nintendo Wii – Fernbedienung + Nunchuk', kurz: 'Wii', u: U.wii, g: '#eceef2', s: '#c9ced8', th: '#c9ced8', getrennt: { vor: .6, drehpunkt: [[-6.6, -11, -.6], [6.6, -11, -.6]], hand: [[-.1, -2.4], [-.55, -3.8]], daumen: { ab: -5.2, weg: 5.1, dreh: .66, rollen: .5, knoechel: [6.1, -3.2, -1], zeig: .43, kurz: .86, tief: .7 } }, teile: [S('ls', -3.6, -5, .62), P('l1', -3.6, -3.1, .84, .3, 0, '', '', { hinten: 1 }), P('l2', -3.6, -3.2, 1.4, .3, 0, '', '', { hinten: 1 }), K(3.6, -3.09, 1.35), R('b0', 3.6, -5, .44, 'A'), P('r2', 3.6, -4.1, 1, 1.4, 0, '', '', { hinten: 1 }), R('sel', 2.8, -6.96, .18, '−'), R('home', 3.6, -6.96, .18), R('start', 4.4, -6.96, .18, '+'), R('b2', 3.6, -9.79, .23, '1'), R('b3', 3.6, -10.7, .23, '2')] },
    { id: 'wiiclassic', name: 'Nintendo Wii Classic', kurz: 'Wii', u: U.wii, g: '#eceef2', s: '#b9bdc8', th: '#cfd3dc', flachhand: 1, teile: [K(-4.75, -3.05, 2.2)].concat(raute(4.75, -3.05, 1, .54, ['b', 'a', 'y', 'x']), S('ls', -2.1, -5, .95), S('rs', 2.1, -5, .95), R('sel', -.85, -3, .27, '−'), R('start', .85, -3, .27, '+'), R('home', 0, -3, .3), SH(-1.0, 4.9, 2.6), TR(2.4, 1.1)) },
    { id: 'md3', name: 'Sega Mega Drive (3 Tasten)', kurz: 'Mega Drive', u: U.md, g: '#26272d', s: '#131419', th: '#3b3d47', flachhand: 1, teile: [K(-4.65, -3.55, 2.4, { teller: 1 }), R('b2', 3.15, -4.35, .62, 'A'), R('b0', 4.6, -3.75, .62, 'B'), R('b1', 6, -3.1, .62, 'C'), P('start', 3, -2.6, 1.15, .42, .25, '', '#d9dbe2')] },
    { id: 'md6', name: 'Sega Mega Drive (6 Tasten)', kurz: 'Mega Drive 6', u: U.md, g: '#26272d', s: '#131419', th: '#3b3d47', flachhand: 1, teile: [K(-4.65, -3.55, 2.4, { teller: 1 }), R('b2', 3.4, -4.75, .56, 'A'), R('b0', 4.7, -4.2, .56, 'B'), R('b1', 5.95, -3.6, .56, 'C'), R('l1', 2.95, -3.5, .42, 'X'), R('b3', 4.1, -2.95, .42, 'Y'), R('r1', 5.25, -2.4, .42, 'Z'), P('start', .8, -3.2, 1, .4, .1, '', '#d9dbe2'), P('sel', -.9, -3.2, .8, .32, 0)] },
    { id: 'saturn', name: 'Sega Saturn', kurz: 'Saturn', u: U.sat, g: '#26272d', s: '#131419', th: '#3b3d47', flachhand: 1, teile: [K(-4.7, -3.45, 2.4, { teller: 1 }), R('b2', 3.3, -4.6, .56, 'A'), R('b0', 4.6, -4.05, .56, 'B'), R('b1', 5.85, -3.4, .56, 'C'), R('l1', 2.95, -3.35, .42, 'X'), R('b3', 4.1, -2.8, .42, 'Y'), R('r1', 5.25, -2.25, .42, 'Z'), P('start', 0, -4.2, 1, .45, 0, '', '#d9dbe2')].concat([{ a: 'schulter', k: 'l2', x: -4.8, y: -.98, w: 2.6, h: .95 }, { a: 'schulter', k: 'r2', x: 4.8, y: -.98, w: 2.6, h: .95 }]) },
    { id: 'dreamcast', name: 'Sega Dreamcast', kurz: 'Dreamcast', u: U.dc, g: '#e6e7ea', s: '#b2b5bf', th: '#c5c8d0', teile: [S('ls', -4.7, -2.75, 1.1), K(-4.55, -5.35, 1.8)].concat(raute(4.6, -3.1, 1.05, .6, ['A', 'B', 'X', 'Y'], ['#e8524a', '#4b8df0', '#f0c23c', '#5fcf5a']), P('start', 0, -5.75, .75, .7, 0, '▲', '', { ecke: .15 }), P('schirm', 0, -2.6, 3.6, 2.3, 0, '', '#1b1c22', { flach: 1, ecke: .3 }), TR(4.7, 2.2)) }
  ];
  { // PS1 mit Sticks (grau) und PS2 (schwarz) haben dieselbe Form
    const i = A.findIndex((t) => t.id === 'ps3'), v = A[i], T2 = v.teile.filter((e) => e.k !== 'home').concat([P('analog', 0, -3.95, .7, .34, 0, '', '', { deko: 1 })]);
    A.splice(i + 1, 0, Object.assign({}, v, { id: 'ps2', name: 'PlayStation 2', kurz: 'PS2', g: '#24262d', teile: T2 }), Object.assign({}, v, { id: 'ps1d', name: 'PlayStation 1 (mit Sticks)', kurz: 'PS1 Sticks', g: '#b9bcc4', s: '#5d606a', th: '#6d7079', teile: T2 }));
  }
  // Mitgelieferte 3D-Modelle (src/pad/modelle, Namensnennung siehe QUELLEN.md dort)
  const MODELLE = [['ps5', 'ps5', 'PlayStation 5', '„Playstation 5 Dualsense“ von AHarmlessPotato'], ['ps4', 'ps4', 'PlayStation 4', '„Game Controller - Version 1“ von Reality_3D'], ['ps3', 'ps3', 'PlayStation 3', '„SixAxis“ von JVaughan'], ['ps2', 'ps3', 'PlayStation 2', ''], ['ps1d', 'ps3', 'PlayStation 1 mit Sticks', ''], ['xbox', 'xbox', 'Xbox One S / One X', '„Xbox controller free“ von AT design studio'], ['xboxs', 'xboxs', 'Xbox One S (weiß)', '„White XBOX Controller“ von CREATRBOI'], ['elite', 'elite', 'Xbox Elite Series 2', '„Xbox Elite Controller“ von Rusfort'], ['x360', 'x360', 'Xbox 360', '„XBox 360 controller“ von Carlos Nava (CC BY-SA 4.0)'], ['wii', 'wii', 'Nintendo Wii – Fernbedienung + Nunchuk', '„Nintendo Wii“ von MacDrawz'], ['ps1', 'ps1', 'PlayStation 1', '„Sony Playstation One Controller“ und „Nintendo 64 Controller“ von synthetic worlds'], ['n64', 'n64', 'Nintendo 64', ''], ['joycon', 'joycon', 'Nintendo Switch 1 – Joy-Cons im Griff', '„Left Joy-Con“ von face3d'], ['joyconl', 'joyconl', 'Nintendo Switch 1 – Joy-Con links', ''], ['joyconr', 'joyconr', 'Nintendo Switch 1 – Joy-Con rechts', ''], ['gc', 'gc', 'Nintendo GameCube', '„Nintendo GameCube Controller“ von Josevan Danusastra']].map((m) => ({ typ: m[0], id: 'std-' + m[1], name: m[2], quelle: m[3] }));
  const nach = {}; A.forEach((t) => { nach[t.id] = t; });

  // Lichter, die der echte Controller auch hat: f = Farbe, e = Formen (rand = nur Umriss, h = hell ohne Hof, home = Home-Taste leuchtet)
  const LED = (x, y, n, d, an) => Array.from({ length: n }, (q, i) => ({ x: x + (i - (n - 1) / 2) * d, y: y, w: .16, h: .16, r: .08, aus: an.indexOf(i) < 0 }));
  const LI = {
    ps5: { f: '#2f7bff', e: [{ x: 0, y: -2.35, w: 5.2, h: 2.45, r: .48, rand: 1 }].concat(LED(0, -3.85, 5, .32, [2]).map((q) => Object.assign(q, { f: '#ffffff' }))) },
    ps4: { f: '#2f6bff', e: [{ x: 0, y: -1.42, w: 4.2, h: .13, r: .06, oben: 1 }] },
    ps3: { f: '#ff3b3b', reihe: 1, e: LED(-1.3, -1.6, 4, .4, [0]) },
    ps2: { f: '#ff3b3b', e: LED(0, -3.55, 1, 0, [0]) },
    ps1d: { f: '#ff3b3b', e: LED(0, -3.55, 1, 0, [0]) },
    xbox: { f: '#ffffff', home: 1, e: [{ x: 0, y: -1.95, w: 1.06, h: 1.06, r: .53, rand: 1 }] },
    xboxs: { f: '#ffffff', home: 1, e: [{ x: 0, y: -1.95, w: 1.06, h: 1.06, r: .53, rand: 1 }] },
    elite: { f: '#ffffff', home: 1, e: [{ x: 0, y: -1.95, w: 1.06, h: 1.06, r: .53, rand: 1 }] },
    x360: { f: '#7dff3a', home: 1, e: [{ x: 0, y: -3.1, w: 1.3, h: 1.3, r: .65, rand: 1 }] },
    switch: { f: '#3dff7a', reihe: 1, e: LED(0, -6.2, 4, .36, [0]) },
    joycon: { f: '#3dff7a', reihe: 1, e: LED(-3.35, -3.6, 4, .3, [0]).map((q, i) => Object.assign(q, { x: -2.75, y: -3 - i * .4, r: .02 })).concat(LED(3.35, -3.6, 4, .3, [0]).map((q, i) => Object.assign(q, { x: 2.75, y: -3 - i * .4, r: .02 }))) },
    wii: { f: '#4aa8ff', reihe: 1, e: LED(3.6, -12, 4, .36, [0]) },
    wiiclassic: { f: '#4aa8ff', home: 1, e: [{ x: 0, y: -3, w: .66, h: .66, r: .33, rand: 1 }] }
  };
  /** Lichter eines Controllers: { f, e, home } oder null (gibt es nicht / ausgeschaltet) */
  // sp = Spieler 1–4: bei Controllern mit einer Reihe Spieler-Lichter leuchtet das passende
  const lichter = (typ, c, an, sp) => (an === false || !LI[typ] ? null : Object.assign({}, LI[typ], (c || {}).licht ? { f: c.licht } : {}, LI[typ].reihe && sp > 1 ? { e: LI[typ].e.map((q, i) => Object.assign({}, q, { aus: i % 4 !== sp - 1 })) } : {}));

  // Standard-Zuordnung (Reihenfolge wie im Browser: b = Taste, a = Achse)
  const STD = { b0: 'b0', b1: 'b1', b2: 'b2', b3: 'b3', l1: 'b4', r1: 'b5', l2: 'b6', r2: 'b7', sel: 'b8', start: 'b9', l3: 'b10', r3: 'b11', up: 'b12', down: 'b13', left: 'b14', right: 'b15', home: 'b16', touch: 'b17', cu: 'a3-', cd: 'a3+', cl: 'a2-', cr: 'a2+', lx: 'a0', ly: 'a1', rx: 'a2', ry: 'a3' };
  const NAMEN = { up: 'Steuerkreuz hoch', down: 'Steuerkreuz runter', left: 'Steuerkreuz links', right: 'Steuerkreuz rechts', l1: 'L1 / LB', r1: 'R1 / RB', l2: 'L2 / LT', r2: 'R2 / RT', l3: 'Linker Stick gedrückt', r3: 'Rechter Stick gedrückt', sel: 'Select / Share / Minus', start: 'Start / Options / Plus', home: 'Home-Taste', touch: 'Touchpad / Aufnahme', cu: 'C hoch', cd: 'C runter', cl: 'C links', cr: 'C rechts', lx: 'Linker Stick links/rechts', ly: 'Linker Stick hoch/runter', rx: 'Rechter Stick links/rechts', ry: 'Rechter Stick hoch/runter' };
  const LAGE = { b0: 'unten', b1: 'rechts', b2: 'links', b3: 'oben' };
  /** Alle Tasten eines Controllers mit lesbarem Namen */
  function tasten(typ) {
    const t = nach[typ] || A[0]; const L = []; const da = {}; const add = (k, n) => { if (!da[k]) { da[k] = 1; L.push({ k: k, n: n }); } };
    t.teile.forEach((e) => {
      if (e.k === 'schirm' || e.deko) return;
      if (e.a === 'kreuz') ['up', 'down', 'left', 'right'].forEach((k) => add(k, NAMEN[k]));
      else if (e.a === 'stick') { const s = e.k[0]; add(s + 'x', NAMEN[s + 'x']); add(s + 'y', NAMEN[s + 'y']); if (!/^(gc|n64|dreamcast|wiiclassic|wii)$/.test(t.id)) add(s + '3', NAMEN[s + '3']); }
      else if (/^b\d$/.test(e.k) || (/^[A-Z]$/.test(e.t) && !NAMEN[e.k])) add(e.k, 'Taste ' + (e.t || e.k) + (LAGE[e.k] && t.teile.filter((q) => /^b\d$/.test(q.k || '')).length === 4 ? ' (' + LAGE[e.k] + ')' : ''));
      else add(e.k, t.id === 'wii' && { l1: 1, l2: 1, r2: 1 }[e.k] ? { l1: 'C-Taste (Nunchuk)', l2: 'Z-Taste (Nunchuk)', r2: 'B-Taste (hinten)' }[e.k] : /^[A-Z]$/.test(e.t) ? 'Taste ' + e.t : t.id === 'n64' && e.k === 'l2' ? 'Z-Taste (hinten)' : t.id === 'gc' && e.k === 'r1' ? 'Z-Taste' : NAMEN[e.k] || e.k);
    });
    return L;
  }
  const hat = (v) => (v < -1.05 || v > 1.05 ? -1 : Math.round((v + 1) * 3.5));
  /** Wert einer Quelle: 'b3' Taste, 'a2+' halbe Achse, 'a2' / '-a2' ganze Achse, 'h9:2' Steuerkreuz als Achse */
  function wert(q, st) {
    if (!q || q === '-' || !st) return 0; let m;
    if ((m = /^b(\d+)$/.exec(q))) return +(st.b || [])[+m[1]] || 0;
    if ((m = /^a(\d+)([+-])$/.exec(q))) { const v = (+(st.a || [])[+m[1]] || 0) * (m[2] === '+' ? 1 : -1); return v > .14 ? Math.min(1, (v - .14) / .8) : 0; }
    if ((m = /^(-?)a(\d+)$/.exec(q))) return (+(st.a || [])[+m[2]] || 0) * (m[1] ? -1 : 1);
    if ((m = /^h(\d+):(\d)$/.exec(q))) { const v = (st.a || [])[+m[1]]; if (v == null) return 0; const i = hat(+v); if (i < 0) return 0; const d = Math.abs(i - +m[2]) % 8; return Math.min(d, 8 - d) <= 1 ? 1 : 0; }
    return 0;
  }
  /** Rohdaten + Zuordnung → Zustand aller Tasten (0…1) und Sticks (-1…1) */
  function lies(st, map) {
    const o = {}; map = map || {};
    Object.keys(STD).forEach((k) => { const q = map[k] == null || map[k] === '' ? STD[k] : map[k]; o[k] = wert(q, st); });
    [['lx', 'ly'], ['rx', 'ry']].forEach((p) => { const x = o[p[0]], y = -o[p[1]]; const h = Math.hypot(x, y); if (h < .12) { o[p[0]] = 0; o[p[1]] = 0; return; } const f = Math.min(1, (h - .12) / .84) / h; o[p[0]] = x * f; o[p[1]] = y * f; });
    if (st && Array.isArray(st.bw)) o.bw = st.bw; return o;
  }

  // ---- Umriss als dichte Punktliste
  function umriss(u, n) {
    n = n || 10;
    if (u.joy) { const L = []; [[1.39, 4.67, .15, 90], [1.39, -4.67, .2, 0], [-1.66, -4.67, 1.9, -90], [-1.66, 4.67, 2.1, -180]].forEach((q) => { const x = q[0] - Math.sign(q[0]) * q[2], y = q[1] - Math.sign(q[1]) * q[2]; for (let i = 0; i <= n; i++) { const a = (q[3] - i / n * 90) * Math.PI / 180; L.push([u.joy * (.8 - (y + Math.sin(a) * q[2]) * 1.18), (x + Math.cos(a) * q[2]) * 1.18 - 3.6]); } }); return L; } // ein einzelner Joy-Con, quer gehalten (Schiene oben)
    if (u.box) { const w = u.box[0] / 2, h = u.box[1] / 2, r = u.box[2], cy = u.box[3] || 0, L = []; [[1, 1, 0], [1, -1, -90], [-1, -1, -180], [-1, 1, -270]].forEach((q) => { for (let i = 0; i <= n; i++) { const a = (90 - i / n * 90 + q[2]) * Math.PI / 180; L.push([q[0] * (w - r) + Math.cos(a) * r, cy + q[1] * (h - r) + Math.sin(a) * r]); } }); return L; }
    const V = u.concat(u.slice(1, -1).reverse().map((p) => [-p[0], p[1]])); const m = V.length, L = [];
    for (let i = 0; i < m; i++) { const a = V[(i + m - 1) % m], b = V[i], c = V[(i + 1) % m], d = V[(i + 2) % m]; for (let j = 0; j < n; j++) { const t = j / n, q = (k) => .5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t * t * t); L.push([q(0), q(1)]); } }
    return L;
  }
  const f2 = (x) => Math.round(x * 100) / 100;
  const hex = (h) => { const m = /^#?([0-9a-f]{6})$/i.exec(h || ''); const n = m ? parseInt(m[1], 16) : 0x888888; return [n >> 16, (n >> 8) & 255, n & 255]; };
  const mix = (a, b, k) => { const x = hex(a), y = hex(b); return '#' + x.map((v, i) => Math.round(v + (y[i] - v) * k).toString(16).padStart(2, '0')).join(''); };
  const hell = (h) => { const c = hex(h); return (c[0] * .299 + c[1] * .587 + c[2] * .114) / 255; };
  const F0 = { haut: '#ffb491', aermel: '#1b1c22', druck: '#ff0082', nagel: '#e0185e', band: '#3b3e46' };
  /** Farben eines Controllers: eigene Wahl oder Vorgabe */
  /** Eigene Farbe für diese Taste (oder leer = Original): einzelne Tasten, Steuerkreuz, Sticks und Schultertasten haben eigene Felder, sonst gilt „Alle Tasten“ */
  const TASTFARBEN = ['tasten', 'fb0', 'fb1', 'fb2', 'fb3', 'fkreuz', 'fstick', 'fschulter'];
  const tastFarbe = (c, k, nur) => { c = c || {}; const g = /^b[0-3]$/.test(k) ? 'f' + k : /^(up|down|left|right)$/.test(k) ? 'fkreuz' : /^[lr]s$/.test(k) ? 'fstick' : /^[lr][12]$/.test(k) ? 'fschulter' : ''; return g && c[g] || !nur && c.tasten || ''; }; /* nur = ohne „Alle Tasten“ */
  function farben(typ, c) { const t = nach[typ] || A[0]; c = c || {}; const g = c.gehaeuse || t.g; return { gehaeuse: g, seiten: t.seiten ? [c.links || t.seiten[0], c.rechts || t.seiten[1]] : null, tasten: c.tasten || (c.gehaeuse && !t.seiten ? (hell(g) > .5 ? '#2a2d36' : '#dfe3ea') : t.th), stick: c.tasten ? mix(c.tasten, '#000000', .25) : t.s, mulde: t.seiten ? '#24262d' : mix(g, '#000000', .28), eigen: !!c.tasten, druck: c.druck || F0.druck, haut: c.haut || F0.haut, aermel: c.aermel || F0.aermel, band: c.band || F0.band, nagel: c.nagel || F0.nagel, innen: c.innen || t.innen || '' }; }

  // ---- 2D-Zeichnung als SVG-Text
  function kreuzPfad(s, b, r) { const e = s / 2, u = b / 2; const P = [[u, e], [u, u], [e, u], [e, -u], [u, -u], [u, -e], [-u, -e], [-u, -u], [-e, -u], [-e, u], [-u, u], [-u, e]]; let d = ''; P.forEach((g, i) => { const v = P[(i + 11) % 12], n = P[(i + 1) % 12]; const z = (q) => { const l = Math.hypot(q[0] - g[0], q[1] - g[1]); return [f2(g[0] + (q[0] - g[0]) / l * r), f2(g[1] + (q[1] - g[1]) / l * r)]; }; const a = z(v), c = z(n); d += (i ? 'L' : 'M') + a[0] + ' ' + a[1] + 'Q' + g[0] + ' ' + g[1] + ' ' + c[0] + ' ' + c[1]; }); return d + 'Z'; }
  const PF = { up: 0, right: -90, down: 180, left: 90 };
  function zeichen(t, x, y, g, f) { // Beschriftung: Symbole als Formen, Buchstaben als Text
    const s = g, w = f2(g * .24); const L = (d, o) => '<path d="' + d + '" fill="' + (o || 'none') + '" stroke="' + f + '" stroke-width="' + w + '" stroke-linejoin="round" stroke-linecap="round" transform="translate(' + f2(x) + ' ' + f2(-y) + ')"/>';
    if (t === '✕') return L('M' + -s * .55 + ' ' + -s * .55 + 'L' + s * .55 + ' ' + s * .55 + 'M' + s * .55 + ' ' + -s * .55 + 'L' + -s * .55 + ' ' + s * .55);
    if (t === '○') return '<circle cx="' + x + '" cy="' + -y + '" r="' + s * .62 + '" fill="none" stroke="' + f + '" stroke-width="' + w + '"/>';
    if (t === '□') return L('M' + -s * .55 + ' ' + -s * .55 + 'h' + s * 1.1 + 'v' + s * 1.1 + 'h' + -s * 1.1 + 'z');
    if (t === '△') return L('M0 ' + -s * .7 + 'L' + s * .65 + ' ' + s * .45 + 'H' + -s * .65 + 'z');
    const d = { '▲': 0, '▶': 90, '▼': 180, '◀': 270 }[t]; if (d != null) return '<path d="M0 ' + -s * .5 + 'L' + s * .5 + ' ' + s * .38 + 'H' + -s * .5 + 'z" fill="' + f + '" transform="translate(' + x + ' ' + -y + ') rotate(' + d + ')"/>';
    return '<text x="' + f2(x) + '" y="' + f2(-y + s * .7) + '" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-weight="800" font-size="' + f2(s * 1.95) + '" fill="' + f + '">' + t + '</text>';
  }
  const KANTE = 9.6;
  // ---- Richtungspfeil am Stick: zeigt nach außen, sitzt am Rand des Leuchtkreises (R) und wächst mit dem Ausschlag
  const PFEIL = 'M-.44 .03Q-.52 -.02 -.44 -.05Q0 -.13 .44 -.05Q.52 -.02 .44 .03L.07 .74Q0 .84 -.07 .74Z'; // Grundseite bei 0, Spitze nach +y
  /** x, y = Stick (−1 … 1, y nach oben), g = Größe, ab = Abstand der Grundseite zum Rand (minus = ragt in den Kreis) → { w: Winkel ab +y gegen den Uhrzeiger, s: Maßstab, d: Deckkraft, x, y: Lage zur Stickmitte } oder null */
  function pfeil(x, y, R, g, ab) { const l = Math.min(1, Math.hypot(x, y)); if (l < .1) return null; const k = Math.min(1, (l - .1) / .8), s = (.34 + .28 * k) * (g || 1), r = Math.max(.2, R + (ab == null ? -.3 : ab)); return { w: Math.atan2(-x, y), s: s, d: Math.min(1, (l - .1) / .1), x: x / Math.hypot(x, y) * r, y: y / Math.hypot(x, y) * r }; }
  // ---- Eigenes Logo: Platz je Controller [x, y, Breite bei 100 %], dazu die Anpassung an die Gehäusefarbe
  const LOGO = { ps5: [0, -2.35, 1.7], ps4: [0, -2.4, 1.7], ps3: [0, -2.05, 1.05], ps2: [0, -1.9, 1.2], ps1d: [0, -1.9, 1.2], ps1: [0, -2.6, 1.35], xbox: [0, -6.6, 1.4], xboxs: [0, -6.6, 1.4], elite: [0, -6.6, 1.4], x360: [0, -1.68, .85], switch: [0, -5, 1.4], joycon: [0, -3.4, 3], joyconl: [4.9, -3.6, 1.45], joyconr: [-4.9, -3.6, 1.45], gc: [0, -1.8, 1.4], n64: [0, -1.55, 1.4], wii: [3.6, -10.9, .72], snes: [0, -2.4, 1.2], nes: [0, -2.65, 1.5], wiiclassic: [0, -1.8, .95], md3: [0, -2.7, 2.2], md6: [0, -2, 1.15], saturn: [0, -2.15, 1.6], dreamcast: [0, -4.55, 1.2] };
  /** lo = { g: Größe in %, x, y: Verschiebung, wi: Drehung in Grad (im Uhrzeigersinn), art: 'logo' oder 'skin' } → Mitte, Rahmen und Drehung; hv = Höhe durch Breite des Bilds. Ein Skin deckt bei 100 % den ganzen Controller ab */
  function logoPlatz(typ, lo, hv) { if (lo.art === 'skin') { const w = Math.max(15.6, 12.4 / (hv || 1)) * (lo.g || 100) / 100; return { x: (lo.x || 0) / 10, y: -5.6 + (lo.y || 0) / 10, w: w, h: w * (hv || 1), dreh: lo.wi || 0, skin: 1 }; } const p = LOGO[typ] || [0, -2, 1.7], k = p[2] * (lo.g || 100) / 100, q = Math.sqrt(hv || 1); return { x: p[0] + (lo.x || 0) / 10, y: p[1] + (lo.y || 0) / 10, w: k / q, h: k * q, dreh: lo.wi || 0 }; }
  const luma = (c) => { const f = (v) => { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }; return .2126 * f(c[0]) + .7152 * f(c[1]) + .0722 * f(c[2]); }, abst = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]), kontr = (a, b) => { const x = luma(a), y = luma(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); };
  /** Farben des Logos zählen (glatte Kanten zählen nicht mit). Mehr als 3 → null */
  function logoFarben(D) { const G = [], L = []; for (let i = 0; i < D.length; i += 4) { if (D[i + 3] < 200) continue; const k = (D[i] >> 4) << 8 | (D[i + 1] >> 4) << 4 | D[i + 2] >> 4, e = G[k] || (G[k] = [0, 0, 0, 0]); e[0] += D[i]; e[1] += D[i + 1]; e[2] += D[i + 2]; e[3]++; } let n = 0; for (const k in G) { const e = G[k]; n += e[3]; L.push([e[0] / e[3], e[1] / e[3], e[2] / e[3], e[3]]); } L.sort((a, b) => b[3] - a[3]); const F = []; L.forEach((e) => { const f = F.find((q) => abst(q, e) < 60); if (f) f[3] += e[3]; else F.push(e); }); const mix2 = (e) => F.some((a) => a !== e && a[3] > e[3] && F.some((b) => { if (b === e || b === a || b[3] < e[3]) return false; const l = abst(a, b); return Math.abs(abst(a, e) + abst(e, b) - l) < l * .08; })); /* Mischfarbe an der Kante zwischen zwei anderen */ const R = F.filter((e) => e[3] > n * .02 && !(e[3] < n * .12 && mix2(e))); return n && R.length <= 3 ? R : null; }
  /** Hell und dunkel tauschen, bis die Farbe auf dem Grund gut zu sehen ist */
  function logoDreh(c, g) { const m = Math.max(c[0], c[1], c[2]) + Math.min(c[0], c[1], c[2]), r = [255 - m + c[0], 255 - m + c[1], 255 - m + c[2]].map((v) => Math.max(0, Math.min(255, v))); const ziel = luma(g) > .2 ? 0 : 255; for (let i = 0; i < 20 && kontr(r, g) < 3.6; i++) for (let k = 0; k < 3; k++) r[k] += (ziel - r[k]) * .15; return r; }
  /** Bild (Image/Canvas) → { bild: Canvas, farben: Anzahl oder 0 (mehr als 3), neu: angepasst? } */
  function logoBild(im, grund, auto) {
    const b = im.naturalWidth || im.width || 256, h = im.naturalHeight || im.height || 256, c = document.createElement('canvas'); c.width = b; c.height = h; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(im, 0, 0, b, h); let I; try { I = x.getImageData(0, 0, b, h); } catch (e) { return { bild: c, farben: 0 }; } const D = I.data, F = logoFarben(D); if (!F || !auto) return { bild: c, farben: F ? F.length : 0 };
    const g = [1, 3, 5].map((i) => parseInt(grund.substr(i, 2), 16)); // Nur Farben, die am Rand des Logos liegen, müssen sich vom Gehäuse abheben; was auf einer eigenen Fläche im Logo liegt, sieht man ohnehin
    const R = F.map(() => 0), A3 = (q, y) => (q < 0 || y < 0 || q >= b || y >= h ? 0 : D[(y * b + q) * 4 + 3]); let rs = 0; for (let y = 0; y < h; y++) for (let q = 0; q < b; q++) { const i = (y * b + q) * 4; if (D[i + 3] < 200 || Math.min(A3(q - 2, y), A3(q + 2, y), A3(q, y - 2), A3(q, y + 2)) > 100) continue; const p = [D[i], D[i + 1], D[i + 2]]; let a = 0; for (let k = 1; k < F.length; k++) if (abst(p, F[k]) < abst(p, F[a])) a = k; R[a]++; rs++; }
    const schlecht = F.map((f, i) => R[i] > rs * .08 && kontr(f, g) < 3.1); if (!schlecht.some(Boolean)) return { bild: c, farben: F.length };
    // Erst nur die schlecht sichtbaren Farben tauschen; werden sich zwei dadurch zu ähnlich, alle zusammen
    const eng = (N) => N.some((a, i) => N.some((q, j) => j > i && abst(a, q) < 90)); let N = F.map((f, i) => (schlecht[i] ? logoDreh(f, g) : f.slice(0, 3))); if (eng(N)) { const A = F.map((f) => { const m = Math.max(f[0], f[1], f[2]) + Math.min(f[0], f[1], f[2]); return [0, 1, 2].map((k) => Math.max(0, Math.min(255, 255 - m + f[k]))); }); if (!eng(A)) N = A; }
    for (let i = 0; i < D.length; i += 4) { if (!D[i + 3]) continue; const p = [D[i], D[i + 1], D[i + 2]]; let a = 0, e = -1; for (let k = 1; k < F.length; k++) if (abst(p, F[k]) < abst(p, F[a])) a = k; for (let k = 0; k < F.length; k++) if (k !== a && (e < 0 || abst(p, F[k]) < abst(p, F[e]))) e = k; let t = 0; if (e >= 0) { const l = abst(F[a], F[e]) || 1; t = Math.max(0, Math.min(1, [0, 1, 2].reduce((s, k) => s + (p[k] - F[a][k]) * (F[e][k] - F[a][k]), 0) / (l * l))); if (t < .12) t = 0; } for (let k = 0; k < 3; k++) D[i + k] = N[a][k] + (t ? (N[e][k] - N[a][k]) * t : 0); }
    x.putImageData(I, 0, 0); return { bild: c, farben: F.length, neu: true };
  }
  /** Farbe, auf der das Logo liegt */
  const logoGrund = (typ, eigen, d2) => { const F = farben(typ, eigen); if (d2 && typ === 'ps4') return '#1c1e25'; /* Touchpad */ return (nach[typ] || {}).platte ? F.stick : F.gehaeuse; };
  /** opt: { farben, schrift, haende, klein } → SVG. Bewegliche Teile tragen data-k, Leuchten data-l. */
  /** Wii in der einfachen Zeichnung: Fernbedienung und Nunchuk als zwei Teile */
  const WIIFORM = 'M2.9 2.35L4.4 2.35Q4.75 2.35 4.75 2.7L4.75 11.68Q4.75 12.03 4.4 12.03L2.9 12.03Q2.55 12.03 2.55 11.68L2.55 2.7Q2.55 2.35 2.9 2.35ZM-3.6 3.7C-2.75 3.7 -2.45 4.4 -2.5 5.4C-2.55 7 -2.9 8.2 -2.95 9.3C-3 10 -3.2 10.15 -3.6 10.15C-4 10.15 -4.2 10 -4.25 9.3C-4.3 8.2 -4.65 7 -4.7 5.4C-4.75 4.4 -4.45 3.7 -3.6 3.7Z';
  /** Platz, den der Controller in der 2D-Ansicht braucht: [links, rechts, oben, unten] (y nach unten) */
  function kasten(t, M) {
    if (M && M.kasten) return M.kasten; const B = [1e9, -1e9, 1e9, -1e9], nimm = (x, y) => { if (x < B[0]) B[0] = x; if (x > B[1]) B[1] = x; if (y < B[2]) B[2] = y; if (y > B[3]) B[3] = y; };
    if (M) { M.teile.forEach((e) => { const L = (e.d || '').match(/-?\d*\.?\d+/g) || []; for (let i = 0; i + 1 < L.length; i += 2) nimm(+L[i], +L[i + 1]); }); M.kasten = B; return B; }
    if (t.id === 'wii') { nimm(-4.7, 2.35); nimm(4.75, 12.03); } else umriss(t.u, 4).forEach((p) => nimm(p[0], -p[1])); t.teile.forEach((e) => { const w = (e.w || 2 * (e.r || 0)) / 2, h = (e.h || 2 * (e.r || 0)) / 2; nimm(e.x - w, -e.y - h); nimm(e.x + w, -e.y + h); }); return B;
  }
  /** Bildausschnitt ohne Hände: Controller genau in der Mitte */
  const ausschnitt = (B) => { const w = Math.max(16.8, (B[1] - B[0]) * 1.08), h = Math.max(12.4, (B[3] - B[2]) * 1.08); return f2((B[0] + B[1] - w) / 2) + ' ' + f2((B[2] + B[3] - h) / 2) + ' ' + f2(w) + ' ' + f2(h); };
  function svg(typ, opt) {
    const t = nach[typ] || A[0]; opt = opt || {}; if (opt.flach) return svgFlach(typ, opt, opt.flach); const F = farben(typ, opt.farben); const G = F.gehaeuse, dunkel = mix(G, '#000000', .35), licht = mix(G, '#ffffff', hell(G) > .7 ? .5 : .14); let hint = '', vorn = '', mitte = '', feld = ''; /* feld = Touchpad, Bildschirm: darauf darf das Logo */
    const Li = lichter(t.id, opt.farben, opt.licht, opt.spieler); const D = t.id === 'wii' ? WIIFORM : umriss(t.u, 8).map((p, i) => (i ? 'L' : 'M') + f2(p[0]) + ' ' + f2(-p[1])).join('') + 'Z';
    const txt = (f) => (hell(f) > .55 ? '#16171d' : '#ffffff');
    const glanz = (k, x, y, r, ry) => '<ellipse data-l="' + k + '" cx="' + f2(x) + '" cy="' + f2(-y) + '" rx="' + f2(r) + '" ry="' + f2(ry || r) + '" fill="url(#gl)" opacity="0"/>';
    t.teile.forEach((e) => {
      const eT = tastFarbe(opt.farben, e.a === 'kreuz' ? 'up' : e.a === 'stick' ? 'ls' : e.k); const c = eT || (e.f && !/^[✕○□△]$/.test(e.t || '') ? e.f : F.tasten); const zf = /^[✕○□△]$/.test(e.t || '') && !eT && e.f && hell(e.f) > hell(c) - .1 ? e.f : txt(c);
      if (e.a === 'rund') { vorn += glanz(e.k, e.x, e.y, e.r * 2.3) + '<circle cx="' + e.x + '" cy="' + f2(-e.y + .08) + '" r="' + f2(e.r * 1.12) + '" fill="' + F.mulde + '"/><g data-k="' + e.k + '"><circle data-f="' + e.k + '" cx="' + e.x + '" cy="' + -e.y + '" r="' + e.r + '" fill="' + c + '"/>' + (e.t && opt.schrift !== false ? zeichen(e.t, e.x, e.y, e.r * .62, zf) : '') + '</g>'; }
      else if (e.a === 'pille') { const r = e.ecke || Math.min(e.w, e.h) / 2; const q = '<g transform="translate(' + e.x + ' ' + -e.y + ') rotate(' + f2(-e.rot * 57.3) + ')">'; const fl = e.flach ? (e.k === 'schirm' ? e.f : mix(G, hell(G) > .5 ? '#ffffff' : '#000000', .35)) : c; const s = q + '<rect x="' + f2(-e.w / 2 - .07) + '" y="' + f2(-e.h / 2) + '" width="' + f2(e.w + .14) + '" height="' + f2(e.h + .1) + '" rx="' + f2(r + .05) + '" fill="' + F.mulde + '"/><g data-k="' + e.k + '"><rect data-f="' + e.k + '" x="' + f2(-e.w / 2) + '" y="' + f2(-e.h / 2) + '" width="' + e.w + '" height="' + e.h + '" rx="' + r + '" fill="' + fl + '"/></g></g>' + (e.t && opt.schrift !== false && e.t.length < 2 ? zeichen(e.t, e.x, e.y, .3, txt(c)) : ''); if (e.hinten) hint += s; else { const g = glanz(e.k, e.x, e.y, e.w * .5 + .8, e.h * .5 + .8) + s; if (/^(touch|schirm)$/.test(e.k)) feld += g; else vorn += g; } }
      else if (e.a === 'kreuz') {
        const b = e.s * .33, kf = eT || e.f || F.tasten; ['up', 'down', 'left', 'right'].forEach((k) => { const o = e.s * .36, dx = k === 'left' ? -o : k === 'right' ? o : 0, dy = k === 'up' ? o : k === 'down' ? -o : 0; mitte += glanz(k, e.x + dx, e.y + dy, e.s * .55); });
        if (e.teller) mitte += '<circle cx="' + e.x + '" cy="' + -e.y + '" r="' + f2(e.s * .62) + '" fill="' + F.mulde + '"/>';
        mitte += '<g transform="translate(' + e.x + ' ' + -e.y + ')"><path d="' + kreuzPfad(e.s + .16, b + .16, .14) + '" fill="' + F.mulde + '" transform="translate(0 .06)"/>';
        const arm = (k, w) => { const l = e.vier ? e.s * .13 : 0; return '<g transform="rotate(' + w + ')"><path data-k="' + k + '" data-f="' + k + '" d="M' + -b / 2 + ' ' + f2(-e.s / 2 + .1) + 'q0 -.1 .1 -.1h' + f2(b - .2) + 'q.1 0 .1 .1V' + f2(-l - b * .3) + 'L0 ' + f2(-l * .4) + 'L' + -b / 2 + ' ' + f2(-l - b * .3) + 'z" fill="' + kf + '"/>' + (opt.schrift !== false ? '<path d="M0 ' + f2(-e.s * .4) + 'l.16 .22h-.32z" fill="' + txt(kf) + '" opacity=".4"/>' : '') + '</g>'; };
        if (!e.vier) mitte += '<path d="' + kreuzPfad(e.s, b, .1) + '" fill="' + kf + '"/>';
        mitte += arm('up', 0) + arm('right', 90) + arm('down', 180) + arm('left', 270) + '</g>';
      } else if (e.a === 'stick') { const sf = eT ? ((opt.farben || {}).fstick || F.stick) : e.f || F.stick; vorn += glanz(e.k, e.x, e.y, e.r * 1.9) + '<circle cx="' + e.x + '" cy="' + -e.y + '" r="' + f2(e.r * 1.14) + '" fill="' + F.mulde + '"/><circle cx="' + e.x + '" cy="' + -e.y + '" r="' + f2(e.r * 1.02) + '" fill="' + mix(sf, '#000000', .45) + '"/><g data-k="' + e.k + '"><circle data-f="' + e.k + '" cx="' + e.x + '" cy="' + -e.y + '" r="' + f2(e.r * .82) + '" fill="' + sf + '"/><circle cx="' + e.x + '" cy="' + -e.y + '" r="' + f2(e.r * .56) + '" fill="' + mix(sf, '#ffffff', .12) + '"/></g>'; }
      else { const tr = e.a === 'trigger'; const y = tr ? e.y + .15 : e.y + .22, h = tr ? 1.5 : 1.05; const cf = tr ? mix(eT || F.tasten, '#000000', .25) : eT || F.tasten; hint = tr ? '<g data-k="' + e.k + '"><rect data-f="' + e.k + '" x="' + f2(e.x - e.w / 2) + '" y="' + f2(-y - h / 2) + '" width="' + e.w + '" height="' + h + '" rx=".5" fill="' + cf + '"/></g>' + hint : hint + '<g data-k="' + e.k + '"><rect data-f="' + e.k + '" x="' + f2(e.x - e.w / 2) + '" y="' + f2(-y - h / 2) + '" width="' + e.w + '" height="' + h + '" rx=".42" fill="' + cf + '"/></g>'; }
    });
    let ex = ''; if (t.platte) ex += '<rect x="' + -t.platte[0] / 2 + '" y="' + f2(-t.platte[3] - t.platte[1] / 2) + '" width="' + t.platte[0] + '" height="' + t.platte[1] + '" rx="' + t.platte[2] + '" fill="' + F.stick + '"/>';
    if (F.innen) ex += '<clipPath id="ki"><path d="' + D + '"/></clipPath><path clip-path="url(#ki)" d="M-2.5 3.500H2.500Q3.300 4.100 3.700 5.200Q4.500 7.600 6 10.500H-6Q-4.500 7.600 -3.700 5.200Q-3.300 4.100 -2.500 3.500z" fill="' + F.innen + '"/>';
    if (t.schlaufe && opt.schlaufe) { const m = t.u.joy * .8, a = f2(m - 5.46), b = f2(m + 5.46); hint = hint.replace(/translate\((-?[\d.]+) 1\.69\)/g, 'translate($1 .48)') + '<path d="M' + a + ' 2.05V1.65Q' + a + ' .63 ' + f2(m - 4.44) + ' .63H' + f2(m + 4.44) + 'Q' + b + ' .63 ' + b + ' 1.65V2.05z" fill="' + F.band + '"/>'; }
    if (t.teller) ex += '<circle cx="' + t.teller[0] + '" cy="' + -t.teller[1] + '" r="' + t.teller[2] + '" fill="' + mix(G, '#000000', .13) + '"/>';
    if (F.seiten) ex += '<clipPath id="kl"><path d="' + D + '"/></clipPath><g clip-path="url(#kl)"><rect x="-9" y="0" width="5.9" height="7.6" fill="' + F.seiten[0] + '"/><rect x="3.1" y="0" width="5.9" height="7.6" fill="' + F.seiten[1] + '"/></g>';
    let lh = '', lv = ''; if (Li) Li.e.forEach((q) => { const f = q.aus ? '#0c0d12' : q.f || Li.f; const r = (g, o) => '<rect x="' + f2(q.x - q.w / 2) + '" y="' + f2(-q.y - q.h / 2) + '" width="' + q.w + '" height="' + q.h + '" rx="' + q.r + '" ' + (q.rand ? 'fill="none" stroke="' + f + '" stroke-width="' + g + '"' : 'fill="' + f + '"') + ' ' + o + '/>'; if (!q.aus) lh += r(.55, 'filter="url(#lb)" opacity=".95"') + (q.oben || !q.rand ? '' : r(.2, '')); if (!q.rand) lv += (q.aus ? '' : r(0, 'filter="url(#lb)"')) + r(0, 'opacity="' + (q.aus ? .55 : 1) + '"'); });
    if (Li && Li.home) { const h = t.teile.find((e) => e.k === 'home'); vorn = vorn.replace('data-f="home" cx="' + h.x + '" cy="' + -h.y + '" r="' + h.r + '" fill="' + (!F.eigen && h.f ? h.f : F.tasten) + '"', 'data-f="home" cx="' + h.x + '" cy="' + -h.y + '" r="' + h.r + '" fill="' + mix(Li.f, '#ffffff', .35) + '"'); }
    const vb = opt.haende ? '-13 -2.6 26 16' : ausschnitt(kasten(t));
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="' + vb + '" width="100%" height="100%"><defs><filter id="lb" filterUnits="userSpaceOnUse" x="-9" y="-2" width="18" height="14"><feGaussianBlur stdDeviation=".22"/></filter><radialGradient id="gl"><stop offset="0" stop-color="' + F.druck + '"/><stop offset=".5" stop-color="' + F.druck + '" stop-opacity=".8"/><stop offset="1" stop-color="' + F.druck + '" stop-opacity="0"/></radialGradient></defs><g data-rig="1"><g data-h="hinten"></g>' + hint + '<path d="' + D + '" fill="' + dunkel + '" transform="translate(0 .22)"/><path d="' + D + '" fill="' + licht + '"/><path d="' + D + '" fill="' + G + '" transform="translate(0 .09)"/>' + ex + lh + feld + (opt.logo ? '<clipPath id="kg"><path d="' + D + '"/></clipPath><g clip-path="url(#kg)">' + logoSvg(opt.logo) + '</g>' : '') + mitte + vorn + lv + '<g data-h="vorn"></g></g></svg>';
  }

  // ---- 2D-Fassung aus dem 3D-Modell (modelle/flach-<typ>.json, erzeugt mit tools/flach.py): genaue Umrisse von vorn, dazu eine weiche Schattierung je Teil
  const FLACH = ['ps5', 'ps4', 'ps3', 'ps2', 'ps1d', 'ps1', 'xbox', 'xboxs', 'elite', 'x360', 'wii', 'joycon', 'joyconl', 'joyconr', 'gc', 'n64'];
  /** Tastenplätze wie auf dem Modell (für Daumen, Kippen und Pfeile) */
  function flachTyp(typ, M) { const t = nach[typ]; if (!M) return t; const Q = {}; M.teile.forEach((e) => { Q[e.k] = e; }); return Object.assign({}, t, { teile: t.teile.map((e) => { if (e.a === 'kreuz' && Q.left && Q.right && Q.left.m) return Object.assign({}, e, { x: (Q.left.m[0] + Q.right.m[0]) / 2, y: (Q.up.m[1] + Q.down.m[1]) / 2, s: (Q.right.m[0] - Q.left.m[0]) / .72 }); const q = Q[e.k]; return q && q.m ? Object.assign({}, e, { x: q.m[0], y: q.m[1] }) : e; }) }); }
  /** Darf hier das eigene Logo hin? Nur echte Gehäuseflächen, nie Tasten, Ringe, Symbole oder Lichter */
  const gehaeuseTeil = (k, rolle) => /^(body|touch|schirm)$/.test(k) || !STD[k] && !/^[lr]s$/.test(k) && /^(gehaeuse|seite|rille|kante|innen)$/.test(rolle || '');
  const logoBildSvg = (l) => '<image data-logo="1" href="' + l.d + '" x="' + f2(l.x - l.w / 2) + '" y="' + f2(-l.y - l.h / 2) + '" width="' + f2(l.w) + '" height="' + f2(l.h) + '" preserveAspectRatio="none"/>';
  /** Skin: rundherum gespiegelt wiederholt, damit auch verkleinert oder verschoben alles bedeckt bleibt */
  const logoSvg = (l) => { let q = logoBildSvg(l); if (l.skin) { q = '<g id="lgs">' + q + '</g>'; const n = Math.min(5, Math.ceil(12 / Math.min(l.w, l.h) + Math.max(Math.abs(l.x) / l.w, Math.abs(l.y + 5.6) / l.h))); for (let i = -n; i <= n; i++) for (let j = -n; j <= n; j++) if (i || j) { const a = i & 1 ? -1 : 1, b = j & 1 ? -1 : 1; q += '<use href="#lgs" transform="translate(' + f2(l.x + i * l.w - a * l.x) + ' ' + f2(-l.y + j * l.h + b * l.y) + ') scale(' + a + ' ' + b + ')"/>'; } } return l.dreh ? '<g transform="rotate(' + l.dreh + ' ' + f2(l.x) + ' ' + f2(-l.y) + ')">' + q + '</g>' : q; };
  function svgFlach(typ, opt, M) {
    const t = flachTyp(typ, M), F = farben(typ, opt.farben), eig = opt.farben || {}, G = F.gehaeuse, Fi = eig.innen || M.innen || F.tasten, hG = hell(G); const teile = opt.schlaufe && M.schlaufe ? M.schlaufe : M.teile; let Li = M.licht ? lichter(typ, opt.farben, opt.licht, opt.spieler) : null; if (Li && !M.licht.leds) Li = Object.assign({}, Li, { e: [Object.assign({}, M.licht)] });
    const licht = opt.licht === false ? Fi : eig.licht || M.lichtrand || '#2f7bff';
    const farb = (e, eg) => (e.k === 'body' || e.rolle === 'gehaeuse' ? G : e.rolle === 'seite' ? (F.seiten ? F.seiten[e.seite] : G) : e.rolle === 'band' ? F.band : e.rolle === 'rille' ? mix(G, '#000000', hG > .55 ? .42 : .62) : e.rolle === 'kante' ? mix(G, '#ffffff', hG > .55 ? .5 : .2) : e.rolle === 'innen' ? tastFarbe(eig, e.k, 1) || Fi : e.rolle === 'licht' ? licht : e.rolle === 'taste' ? eg || G : e.stick && !e.farbe && !eg ? F.stick : e.farbe && !eg ? e.farbe : eg || M.akzent || F.tasten);
    const T = {}; t.teile.forEach((e) => { if (e.k) T[e.k] = e; }); const pfw = { up: 0, right: 90, down: 180, left: 270 }; let s = '', unten = '', nl = 0;
    teile.forEach((e) => {
      const eg = tastFarbe(eig, e.k), f = farb(e, eg), fest = e.fest || e.k === 'body', bild = e.s ? '<image href="' + e.s.d + '" x="' + e.s.x + '" y="' + e.s.y + '" width="' + e.s.w + '" height="' + e.s.h + '" preserveAspectRatio="none"/>' : '';
      let druck = ''; if (opt.logo && !e.hinten && gehaeuseTeil(e.k, e.rolle)) druck = '<clipPath id="kg' + ++nl + '"><path clip-rule="evenodd" d="' + e.d + '"/></clipPath><g clip-path="url(#kg' + nl + ')"><use href="#lgb"/></g>'; /* Logo nur auf das Gehäuse und unter die Schattierung, Tasten kommen darüber */
      let q = e.rolle === 'licht' && opt.licht !== false ? '<path d="' + e.d + '" fill="' + f + '" stroke="' + f + '" stroke-width=".3" filter="url(#lb)" opacity=".9"/><path d="' + e.d + '" fill="' + mix(f, '#ffffff', .25) + '" fill-rule="evenodd"/>' : '<path ' + (fest ? '' : 'data-f="' + e.k + '" ') + 'd="' + e.d + '" fill="' + f + '" fill-rule="evenodd"'  + '/>' + druck + bild;
      if (!fest) { const v = T[e.k], x = e.m && e.m[0], y = e.m && e.m[1]; let z = '';
        if (opt.schrift !== false && e.m) { const h = hell(f) > .55 ? '#16171d' : '#ffffff'; if (pfw[e.k] != null && !(v && v.t)) z = '<path d="M0 -.17l.15 .24h-.3z" fill="' + h + '" opacity=".45" transform="translate(' + x + ' ' + -y + ') rotate(' + pfw[e.k] + ')"/>'; else if (v && v.t) { const sym = /^[✕○□△]$/.test(v.t); z = zeichen(v.t, x, y, e.zeichen ? .3 : v.a === 'rund' ? (typ === 'joycon' || typ === 'joyconl' || typ === 'joyconr' ? .22 : typ === 'n64' ? v.r * .55 : typ === 'gc' ? v.r * .55 : .27) : .3, e.zeichen && !eg ? e.zeichen : sym && !eg && v.f && hell(v.f) > hell(f) - .1 ? v.f : h); } }
        q = (e.boden ? '<circle cx="' + e.boden[0] + '" cy="' + -e.boden[1] + '" r="' + e.boden[2] + '" fill="' + F.mulde + '"/>' : '') + '<g data-k="' + e.k + '">' + q + z + '</g>'; }
      if (t.getrennt) q = '<g data-teil="' + (e.hand || 0) + '">' + q + '</g>'; /* zwei Teile, die sich einzeln bewegen */
      if (e.hinten) unten += q; else s += q;
    });
    let lh = ''; if (Li) { const pk = M.licht.punkte; Li.e.forEach((q, i) => { const p = pk && pk.length === Li.e.length ? { x: pk[i][0], y: pk[i][1], w: .17, h: .17, r: M.licht.eckig ? .02 : .085 } : q, c = q.aus ? (hG < .5 ? M.licht.aus : M.licht.ausHell) || '#0c0d12' : q.f || Li.f, r = (o) => '<rect x="' + f2(p.x - p.w / 2) + '" y="' + f2(-p.y - p.h / 2) + '" width="' + p.w + '" height="' + p.h + '" rx="' + p.r + '" ' + (q.rand ? 'fill="none" stroke="' + c + '" stroke-width=".13"' : 'fill="' + c + '" ' + o) + '/>'; lh += (q.aus ? '' : '<g filter="url(#lb)">' + r('stroke="' + c + '" stroke-width=".2"') + '</g>') + r(q.aus ? 'opacity=".7"' : '') + (q.aus ? '' : r('').replace(c, mix(c, '#ffffff', .3))); }); }
    const vb = opt.haende ? '-13 -2.6 26 16' : ausschnitt(kasten(t, M));
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="' + vb + '" width="100%" height="100%"><defs><filter id="lb" filterUnits="userSpaceOnUse" x="-9" y="-2" width="18" height="14"><feGaussianBlur stdDeviation=".16"/></filter>' + (opt.logo ? '<g id="lgb">' + logoSvg(opt.logo) + '</g>' : '') + '</defs><g data-rig="1"><g data-h="hinten"></g>' + unten + s + (t.getrennt ? '<g data-teil="1">' + lh + '</g>' : lh) + '<g data-h="vorn"></g></g></svg>';
  }

  // ---- Daumen: wohin zeigen sie gerade?  mem merkt sich den letzten Ort je Seite
  function daumen(typ, z, mem) {
    const t = (typ && typ.teile ? typ : nach[typ]) || A[0]; const L = { l: [], r: [] }; const st = {};
    t.teile.forEach((e) => {
      if (e.a === 'schulter' || e.a === 'trigger' || e.hinten || e.deko || e.k === 'schirm') return; const seite = e.x < -.01 ? 'l' : 'r';
      if (e.a === 'stick') { const s = e.k[0]; st[t.id === 'n64' ? 'l' : seite] = e; if (Math.hypot(z[s + 'x'], z[s + 'y']) > .05 || z[s + '3'] > .3) (t.id === 'n64' ? L.l : L[seite]).push({ x: e.x + z[s + 'x'] * .42, y: e.y + z[s + 'y'] * .42, h: .8 - .12 * z[s + '3'], stick: 1, d: z[s + '3'], z: e.top }); return; }
      if (e.a === 'kreuz') { const x = (z.right > .4 ? 1 : 0) - (z.left > .4 ? 1 : 0), y = (z.up > .4 ? 1 : 0) - (z.down > .4 ? 1 : 0); if (x || y) { const q = e.s * (t.getrennt ? .16 : .36) * (x && y ? .76 : 1); L[seite].push({ x: e.x + x * q, y: e.y + y * q, h: .3, d: 1, z: e.top }); } return; }
      if (z[e.k] > .4) L[t.id === 'n64' && e.k === 'start' ? 'l' : seite].push({ x: e.x, y: e.y, h: e.flach ? .1 : .25, d: 1, z: e.top, mitte: !t.getrennt && /^(sel|start|home|touch)$/.test(e.k), k: e.k });
    });
    // Tasten in der Mitte drückt die freie Hand: Ist die eine gerade am Steuerkreuz, Stick, an den Tasten oder Schultertasten, greift die andere hinüber. Die Wahl bleibt, solange die Taste gedrückt ist
    const wer = mem.wer || (mem.wer = {}), arbeit = (s) => L[s].some((q) => !q.mitte) || Math.max(z[s + '1'] || 0, z[s + '2'] || 0) > .3; const M = L.l.concat(L.r).filter((q) => q.mitte), eig = new Map(M.map((q) => [q, L.l.includes(q) ? 'l' : 'r'])), besetzt = { l: arbeit('l'), r: arbeit('r') };
    Object.keys(wer).forEach((k) => { if (!M.some((q) => q.k === k)) delete wer[k]; }); L.l = L.l.filter((q) => !q.mitte); L.r = L.r.filter((q) => !q.mitte); M.forEach((q) => { const s = eig.get(q), o = s === 'l' ? 'r' : 'l'; if (!wer[q.k]) wer[q.k] = besetzt[s] && !besetzt[o] && !M.some((p) => p !== q && (wer[p.k] || eig.get(p)) === o) ? o : s; L[wer[q.k]].push(q); });
    const ruhe = { l: () => { const k = t.teile.find((e) => e.a === 'kreuz' && e.x < 0) || t.teile.find((e) => e.k === 'down'); return st.l ? { x: st.l.x, y: st.l.y, h: .8, d: 0 } : { x: k.x, y: k.y, h: .5, d: 0 }; }, r: () => { const q = (k) => t.teile.find((e) => e.k === k), B = [q('b0'), t.getrennt ? q('b0') : q('b1') || q('b2')]; return { x: (B[0].x + B[1].x) / 2, y: (B[0].y + B[1].y) / 2, h: .5, d: 0 }; } };
    if (t.id === 'n64' && z.l1 > .4 && !L.l.length) { const k = t.teile.find((e) => e.a === 'kreuz'); mem.l = { x: k.x, y: k.y, h: .5, d: 0, z: k.top }; } // L liegt außen: linke Hand an den linken Griff
    if (t.id === 'n64' && z.l2 > .4 && !L.l.length && st.l) mem.l = { x: st.l.x, y: st.l.y, h: .8, d: 0, z: st.l.top }; // Z liegt hinten in der Mitte: linke Hand an den mittleren Griff
    const o = {}; ['l', 'r'].forEach((s) => { const T = L[s].filter((q) => !q.stick), Q = T.length ? T : L[s]; if (Q.length) { const m = { x: 0, y: 0, h: 0, d: 1, z: Q[0].z, mitte: Q.some((q) => q.mitte) }; Q.forEach((q) => { m.x += q.x / Q.length; m.y += q.y / Q.length; m.h = Math.max(m.h, q.h); }); if (Q[0].stick) m.d = Q[0].d; o[s] = m; const e = Q[0].stick ? st[s] : null; if (Q[0].mitte) { mem[s] = mem[s] || ruhe[s](); return; } mem[s] = e ? { x: e.x, y: e.y, h: .8, d: 0, z: e.top } : { x: m.x, y: m.y, h: .5, d: 0, z: m.z }; } else o[s] = mem[s] || (mem[s] = ruhe[s]()); });
    o.li = Math.max(z.l1, z.l2); o.ri = Math.max(z.r1, z.r2); return o;
  }
  /** Bewegungssteuerung: [neigen, rollen, schwenken] im Bogenmaß (vorne hoch, rechts herunter, nach links = plus).
   *  Kommen echte Sensordaten (z.bw = drei Werte in Grad), gelten die. Sonst wird eine leichte Bewegung aus den Sticks abgeleitet */
  function gyro(z) { const k = (n, m) => Math.max(-m, Math.min(m, n)), g = Math.PI / 180; if (z.bw && z.bw.length > 3) { /* Joy-Con-Paar in einem Stück: Mitte aus beiden */ const b = z.bw; return gyro({ bw: [0, 1, 2].map((i) => ((+b[i] || 0) + (+b[i + 3] || 0)) / 2) }); } if (z.bw) return [k(+z.bw[0] || 0, 40) * g, k(+z.bw[1] || 0, 50) * g, k(+z.bw[2] || 0, 35) * g]; const x = k((z.rx || 0) + .5 * (z.lx || 0), 1), y = k((z.ry || 0) + .5 * (z.ly || 0), 1); return [.13 * y, .16 * x, -.09 * x]; }
  /** Dasselbe für zwei getrennte Teile (Wii), je Hand: Der Sensor gilt für die Fernbedienung. Ohne Sensor ist der rechte Stick der Zeiger. z.bw darf auch sechs Werte haben (links, rechts) */
  function bewegung(z) {
    const kx = (z.right || 0) - (z.left || 0), ky = (z.up || 0) - (z.down || 0), l = [.07 * z.ly + .02 * (z.l1 + z.l2), .1 * z.lx, -.04 * z.lx]; if (z.bw) return z.bw.length > 3 ? [gyro({ bw: z.bw.slice(0, 3) }), gyro({ bw: z.bw.slice(3) })] : [l, gyro(z)];
    return [l, [.2 * z.ry + .02 * ky - .02 * z.r2 - .02 * z.b0, .16 * z.rx + .02 * kx, -.18 * z.rx - .01 * kx]];
  }
  /** Zielwerte für das Kippen: [vor/zurück, links/rechts, drehen, einsinken, absenken] */
  function kippen(typ, z) {
    const t = (typ && typ.teile ? typ : nach[typ]) || A[0]; const a = (n) => Math.max(-1, Math.min(1, n)); let l = 0, r = 0, vx = 0, vy = 0;
    t.teile.forEach((e) => { const g = e.a === 'stick' ? .7 * Math.hypot(z[e.k[0] + 'x'], z[e.k[0] + 'y']) + .5 * z[e.k[0] + '3'] : e.a === 'kreuz' ? Math.max(z.up, z.down, z.left, z.right) : /^[lr][12]$/.test(e.k) ? .7 * z[e.k] : z[e.k] || 0; if (e.x < -.01) l = Math.max(l, g); else if (e.x > .01) r = Math.max(r, g); });
    vx = (z.right - z.left) + .6 * (z.lx + z.rx) + (z.b1 - z.b2); vy = (z.up - z.down) + .7 * (z.ly + z.ry) + (z.b3 - z.b0);
    const B = a(vy), d = a(r - l + .45 * vx), y = Math.min(1.5, l + r), I = Math.max(z.l1, z.l2) + Math.max(z.r1, z.r2), D = Math.PI / 180; return [-6 * B * D, 5.5 * d * D, -2.4 * d * D, -.16 * y, -.11 * I];
  }
  root.PADFORM = { bewegung: bewegung, gyro: gyro, flach: FLACH, flachTyp: flachTyp, liste: A.map((t) => ({ id: t.id, name: t.name, kurz: t.kurz })), nach: nach, STD: STD, NAMEN: NAMEN, tasten: tasten, wert: wert, hat: hat, lies: lies, umriss: umriss, farben: farben, mix: mix, hell: hell, modelle: MODELLE, nurModell: { ps5: 1, wii: 1, xboxs: 1, elite: 1, joyconl: 1, joyconr: 1 }, innen: { ps5: '#2b2d38', xbox: '#1d1e24', xboxs: '#1d1e24', x360: '#8d9698' }, // nurModell: in 3D keine gezeichnete Fassung anbieten; innen: Modelle mit zweiter Gehäusefarbe
     PFEIL: PFEIL, pfeil: pfeil, gehaeuseTeil: gehaeuseTeil, kasten: kasten, tastFarbe: tastFarbe, TASTFARBEN: TASTFARBEN, logoPlatz: logoPlatz, logoBild: logoBild, logoGrund: logoGrund, svg: svg, licht: lichter, daumen: daumen, kippen: kippen, zeichen: zeichen, F0: F0 };
})(typeof window !== 'undefined' ? window : globalThis);
