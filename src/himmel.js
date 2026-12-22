/*
 * Himmel für den Ladescreen: echtes 3D-Netz aus wenigen Dreiecken, nur die Ecken haben Farben (weiche Verläufe dazwischen).
 * Läuft in einem eigenen Faden (Worker + OffscreenCanvas) – bleibt also flüssig, während das Programm lädt.
 */
'use strict';
let seed = 7; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
const rr = (a, b) => a + (b - a) * rnd();
const hex = (h) => [parseInt(h.slice(1, 3), 16) / 255, parseInt(h.slice(3, 5), 16) / 255, parseInt(h.slice(5, 7), 16) / 255];
const mix = (a, b, t) => { t = Math.max(0, Math.min(1, t)); return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; };
let V = []; // x y z r g b a
const put = (p, c, a) => { V.push(p[0], p[1], p[2], c[0], c[1], c[2], a == null ? 1 : a); };
const tri = (a, b, c) => { put(a.p, a.c, a.a); put(b.p, b.c, b.a); put(c.p, c.c, c.a); };
const quad = (a, b, c, d) => { tri(a, b, c); tri(a, c, d); };
const pol = (az, el, r) => [Math.sin(az) * Math.cos(el) * r, Math.sin(el) * r, -Math.cos(az) * Math.cos(el) * r];
const C = { top: hex('#0c0626'), night: hex('#150a38'), vio: hex('#3f1a86'), blue: hex('#16297c'), teal: hex('#0f5068'), mag: hex('#7a1460'), pink: hex('#d61c7c'), hot: hex('#ff5a9a'), peach: hex('#ff9a6a'), dark: hex('#10061f'), gr0: hex('#5a1260'), gr1: hex('#1d0c3a'), gr2: hex('#0b0520') };
const TAU = Math.PI * 2;
const add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]], scl = (a, k) => [a[0] * k, a[1] * k, a[2] * k], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], len3 = (a) => Math.sqrt(dot(a, a)), nrm = (a) => scl(a, 1 / (len3(a) || 1)), crs = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
// Achsen am Himmelspunkt: rechts, oben, zu mir
const frame = (az, el) => { const n = nrm(scl(pol(az, el, 1), -1)); const r = [Math.cos(az), 0, Math.sin(az)]; return { r: r, u: crs(n, r), n: n }; };
// Würfelplanet mit Ring – ein bl0k am Himmel
function planet(az, el, R, S) {
  const F = frame(az, el), O = pol(az, el, R), at = (x, y, z) => add(O, add(add(scl(F.r, x), scl(F.u, y)), scl(F.n, z)));
  const rot = (v) => { let [x, y, z] = v; const a = 0.5, b = 0.34, c = 0.2; let t = x * Math.cos(a) + z * Math.sin(a); z = -x * Math.sin(a) + z * Math.cos(a); x = t; t = y * Math.cos(b) - z * Math.sin(b); z = y * Math.sin(b) + z * Math.cos(b); y = t; t = x * Math.cos(c) - y * Math.sin(c); y = x * Math.sin(c) + y * Math.cos(c); return [t, y, z]; };
  const L = nrm([-0.75, 0.6, 0.35]); const vtx = (v) => { const sp = nrm(v), q = rot([v[0] * 0.5 + sp[0] * 0.62, v[1] * 0.5 + sp[1] * 0.62, v[2] * 0.5 + sp[2] * 0.62]); const l = Math.max(0, dot(nrm(q), L)), bd = 0.5 + 0.5 * Math.sin(v[1] * 5 + v[0] * 1.5 + v[2]); return { p: at(q[0] * S, q[1] * S, q[2] * S), c: mix(mix(C.night, C.vio, 0.5), mix(hex('#8f63ff'), hex('#ff7ab8'), bd), 0.3 + 0.55 * l), a: 1, z: q[2] }; };
  const ring = (front) => { const n = 40; for (let i = 0; i < n; i++) { const t0 = i / n * TAU, t1 = (i + 1) / n * TAU; if ((Math.sin((t0 + t1) / 2) > 0) !== front) continue; const P = (t, r, al, c) => { const x = Math.cos(t) * r, z = Math.sin(t) * r; return { p: at(x * S, (-z * 0.2 + x * 0.22) * S, z * S * 0.9), c: c, a: al }; }; const c1 = hex('#7fd8ea'), c2 = hex('#c86bd8'); quad(P(t0, 1.55, 0.1, c1), P(t1, 1.55, 0.1, c1), P(t1, 1.85, 0.6, c1), P(t0, 1.85, 0.6, c1)); quad(P(t0, 1.85, 0.6, c1), P(t1, 1.85, 0.6, c1), P(t1, 2.3, 0.05, c2), P(t0, 2.3, 0.05, c2)); } };
  ring(false); const T = []; const K = 6; [[0, 1, 2], [1, 2, 0], [2, 0, 1]].forEach((ax) => [-1, 1].forEach((sg) => { const g = []; for (let i = 0; i <= K; i++) { const r = []; for (let j = 0; j <= K; j++) { const v = [0, 0, 0]; v[ax[0]] = sg; v[ax[1]] = i / K * 2 - 1; v[ax[2]] = j / K * 2 - 1; r.push(vtx(v)); } g.push(r); } for (let i = 0; i < K; i++) for (let j = 0; j < K; j++) { const a = g[i][j], b = g[i + 1][j], c = g[i + 1][j + 1], d = g[i][j + 1]; T.push([a, b, c, d]); } }));
  const tz = (q) => q[0].z + q[1].z + q[2].z + q[3].z; T.sort((x, y) => tz(x) - tz(y)).forEach((q) => quad(q[0], q[1], q[2], q[3])); ring(true); // von hinten nach vorne
}
function mond(az, el, R, S) { const F = frame(az, el), O = pol(az, el, R), n = 16; const at = (x, y) => add(O, add(scl(F.r, x * S), scl(F.u, y * S))); const col = (x, y) => mix(hex('#3c2f7a'), hex('#ffd9c4'), 0.5 + 0.75 * (-x * 0.7 + y * 0.45) + 0.12 * Math.sin(x * 7 + y * 5)); for (let i = 0; i < n; i++) { const a = i / n * TAU, b = (i + 1) / n * TAU; const P = (t, r, al) => { const x = Math.cos(t) * r, y = Math.sin(t) * r; return { p: at(x, y), c: col(x, y), a: al }; }; tri({ p: at(0, 0), c: col(0, 0), a: 0.95 }, P(a, 0.55, 0.95), P(b, 0.55, 0.95)); quad(P(a, 0.55, 0.95), P(b, 0.55, 0.95), P(b, 1, 0.95), P(a, 1, 0.95)); quad({ p: at(Math.cos(a), Math.sin(a)), c: C.vio, a: 0.35 }, { p: at(Math.cos(b), Math.sin(b)), c: C.vio, a: 0.35 }, { p: at(Math.cos(b) * 2.1, Math.sin(b) * 2.1), c: C.vio, a: 0 }, { p: at(Math.cos(a) * 2.1, Math.sin(a) * 2.1), c: C.vio, a: 0 }); } }
// Easter Egg: ein leuchtender Himmelsrochen zieht mit Flügelschlag und einer Rolle durchs Bild
const EGG = { at: 1.6, dur: 5.2 };
function rochen(t, yaw) {
  const u = (t - EGG.at) / EGG.dur; if (u <= 0 || u >= 1) return 0; V = []; const pos = (k) => pol(yaw - 1.05 + 2.1 * k, 0.585 + 0.075 * Math.sin(k * Math.PI * 2 + 0.4) - 0.03 * k, 26 - 5 * Math.sin(Math.PI * k)); const O = pos(u); const f = nrm(add(pos(u + 0.01), scl(O, -1))); const me = nrm(scl(O, -1));
  const roll = smooth3((u - 0.44) / 0.2) * TAU, bank = 0.75 + 0.22 * Math.sin(t * 1.3); const up0 = nrm(add(scl([0, 1, 0], Math.cos(bank)), scl(me, Math.sin(bank)))); let r = nrm(crs(f, up0)), up = crs(r, f); const r2 = add(scl(r, Math.cos(roll)), scl(up, Math.sin(roll))); up = add(scl(up, Math.cos(roll)), scl(r, -Math.sin(roll))); r = r2; const at = (x, y, z) => add(O, add(add(scl(r, x), scl(up, y)), scl(f, z)));
  const ph = t * 6.2, amp = 0.95 - 0.55 * Math.sin(Math.PI * Math.max(0, Math.min(1, (u - 0.4) / 0.28))); const N1 = 7; const c0 = hex('#ff4fa0'), c1 = hex('#7a5cff'), c2 = hex('#39d6e8');
  const col = (s) => { const w = Math.abs(s); return { front: 1.25 - 1.15 * Math.pow(w, 1.25), back: -1.05 + 0.75 * Math.pow(w, 0.8), y: Math.sin(ph - w * 1.9) * amp * Math.pow(w, 1.5) * 1.35 + 0.1 }; };
  for (let sd = -1; sd <= 1; sd += 2) for (let i = 0; i < N1; i++) { const a = i / N1, b = (i + 1) / N1, A = col(a), Bb = col(b); const X = 3.1; const P = (s, Q, m) => { const z = Q.front + (Q.back - Q.front) * m; const th = 0.34 * (1 - s) * Math.sin(Math.PI * Math.min(1, m * 1.15)); return { p: at(sd * s * X, Q.y + th, z), c: mix(mix(c1, c0, (1 - s) * 0.85), c2, Math.pow(s, 1.6) * 0.9 + (m < 0.05 ? 0.25 : 0)), a: 0.96 }; }; [0, 0.35, 0.7].forEach((m, k) => { const m2 = [0.35, 0.7, 1][k]; quad(P(a, A, m), P(b, Bb, m), P(b, Bb, m2), P(a, A, m2)); }); }
  // zwei kleine Kopfflossen und der lange Schweif
  for (let sd = -1; sd <= 1; sd += 2) tri({ p: at(sd * 0.18, 0.12, 1.15), c: c0, a: 1 }, { p: at(sd * 0.62, 0.1, 0.95), c: c1, a: 1 }, { p: at(sd * 0.52, 0.02 + 0.08 * Math.sin(ph), 1.95), c: c2, a: 1 });
  const n = 9; for (let i = 0; i < n; i++) { const T = (k) => { const w = k / n; return [Math.sin(ph * 0.55 - k * 0.75) * 0.5 * w, 0.1 + Math.sin(ph * 0.8 - k * 0.6) * 0.45 * w, -0.95 - k * 0.52]; }; const q0 = T(i), q1 = T(i + 1), w0 = 0.17 * (1 - i / n) + 0.02, w1 = 0.17 * (1 - (i + 1) / n) + 0.02; const cc = (k) => mix(c0, c2, k / n), al = (k) => 0.95 - 0.8 * k / n; quad({ p: at(q0[0] - w0, q0[1], q0[2]), c: cc(i), a: al(i) }, { p: at(q0[0] + w0, q0[1], q0[2]), c: cc(i), a: al(i) }, { p: at(q1[0] + w1, q1[1], q1[2]), c: cc(i + 1), a: al(i + 1) }, { p: at(q1[0] - w1, q1[1], q1[2]), c: cc(i + 1), a: al(i + 1) }); }
  // Funkeln hinter ihm
  for (let i = 1; i < 26; i++) { const k = u - i * 0.0085; if (k <= 0) break; const q = pos(k), o = Math.sin(i * 12.9) * 1.1, o2 = Math.sin(i * 78.2) * 0.8, s = (0.1 + 0.08 * Math.sin(i * 5 + t * 9)) * (1 - i / 26); const m = [q[0], q[1] + o2 - i * 0.02, q[2] + o * 0.4], c = mix(c2, c0, (i % 5) / 4), w = [0, 1, 0], al = 0.85 * (1 - i / 26); const rx = nrm(crs(me, w)); quad({ p: add(m, scl(rx, -s)), c: c, a: al }, { p: add(m, scl(w, -s * 1.7)), c: c, a: al }, { p: add(m, scl(rx, s)), c: c, a: al }, { p: add(m, scl(w, s * 1.7)), c: c, a: al }); }
  return V.length / 7;
}
const smooth3 = (x) => { x = Math.max(0, Math.min(1, x)); return x * x * x * (x * (x * 6 - 15) + 10); };
function build() {
  // Himmelskuppel: grobes Netz, Ecken leicht verschoben, Farben in Schwaden
  const NA = 44, EL = [-0.03, 0.05, 0.13, 0.24, 0.38, 0.56, 0.8, 1.1, 1.57]; const g = [];
  EL.forEach((e, j) => { const row = []; for (let i = 0; i < NA; i++) { const a = (i + (j % 2) * 0.5 + (j ? rr(-0.28, 0.28) : 0)) / NA * TAU; const el = j === 0 || j === EL.length - 1 ? e : e + rr(-0.035, 0.035); const s1 = Math.sin(a * 3 + el * 5.5 + 0.6), s2 = Math.sin(a * 5 + el * 8 + 2.2);
    let c = j === 0 ? mix(C.pink, C.mag, 0.35 + 0.3 * s1) : j === 1 ? mix(C.mag, C.vio, 0.35 + 0.35 * s2) : j === 2 ? mix(C.vio, C.blue, 0.4 + 0.5 * s1) : j === 3 ? mix(C.night, s1 > 0 ? C.vio : C.teal, 0.25 + 0.5 * Math.abs(s2)) : mix(C.top, s2 > 0.35 ? C.vio : s1 > 0.1 ? C.blue : s2 < -0.5 ? C.teal : C.night, 0.62 * Math.max(0, 1 - (j - 3) * 0.13) * (0.55 + 0.45 * Math.sin(a * 2 + j * 1.9)) + 0.3 * Math.max(0, s1 * s2));
    row.push({ p: pol(a, el, 100), c: c }); } g.push(row); });
  for (let j = 0; j < g.length - 1; j++) for (let i = 0; i < NA; i++) { const k = (i + 1) % NA; if (j % 2) quad(g[j][i], g[j][k], g[j + 1][k], g[j + 1][i]); else { tri(g[j][i], g[j][k], g[j + 1][i]); tri(g[j][k], g[j + 1][k], g[j + 1][i]); } }
  // Sterne: kleine schiefe Rauten
  for (let i = 0; i < 90; i++) { const a = rnd() * TAU, e = rr(0.28, 1.2), s = rr(0.08, 0.24), q = rnd() * 3; const m = pol(a, e, 96); const ux = [Math.cos(a), 0, Math.sin(a)], uy = [-Math.sin(a) * Math.sin(e), Math.cos(e), Math.cos(a) * Math.sin(e)]; const P = (x, y) => { const cx = x * Math.cos(q) - y * Math.sin(q), cy = x * Math.sin(q) + y * Math.cos(q); return [m[0] + ux[0] * cx + uy[0] * cy, m[1] + ux[1] * cx + uy[1] * cy, m[2] + ux[2] * cx + uy[2] * cy]; }; const c = mix(hex('#ffe9d0'), hex('#a9c4ff'), rnd()), al = rr(0.35, 0.9);
    quad({ p: P(-s * 1.7, 0), c: c, a: al * 0.4 }, { p: P(0, -s), c: c, a: al }, { p: P(s * 1.7, 0), c: c, a: al * 0.4 }, { p: P(0, s), c: c, a: al }); }
  // Polarlicht: wehende Vorhänge, unten hell, nach oben auslaufend
  [[0.72, 1.5, 0.3, C.teal, C.vio, 0.5], [-0.35, 1.2, 0.36, hex('#1c8f8a'), C.blue, 0.42], [2.6, 1.7, 0.32, C.mag, C.vio, 0.45], [4.2, 1.6, 0.3, hex('#1c8f8a'), C.vio, 0.45]].forEach(([a0, len, e0, c1, c2, al], q) => { const n = 22, lo = [], md = [], up = []; for (let i = 0; i <= n; i++) { const u = i / n, f = Math.sin(Math.PI * u), a = a0 + (u - 0.5) * len, e = e0 + Math.sin(u * 7 + q) * 0.05 + u * 0.12, k = 0.55 + 0.45 * Math.sin(u * 23 + q * 2); lo.push({ p: pol(a, e - 0.035, 95), c: c1, a: 0 }); md.push({ p: pol(a + 0.01, e, 95), c: c1, a: al * f * (0.55 + 0.45 * k) }); up.push({ p: pol(a + 0.09, e + 0.16 + 0.12 * k, 95), c: c2, a: 0 }); } for (let i = 0; i < n; i++) { quad(lo[i], lo[i + 1], md[i + 1], md[i]); quad(md[i], md[i + 1], up[i + 1], up[i]); } });
  planet(-0.2, 0.5, 90, 7.2); mond(1.0, 0.56, 90, 2.9);
  // Wolken: lang gezogene Bänder, in der Mitte leuchtend, am Rand durchsichtig
  for (let w = 0; w < 24; w++) { const a0 = w / 24 * TAU + rr(-0.12, 0.12), e0 = rr(0.09, 0.4), len = rr(0.35, 0.95), th = rr(0.014, 0.044), sl = rr(-0.1, 0.1), n = 7; const hi = e0 > 0.27; const c1 = hi ? mix(C.mag, C.blue, rnd() * 0.7) : mix(C.pink, C.peach, rnd() * 0.75), c2 = hi ? C.vio : C.mag, al = hi ? rr(0.3, 0.5) : rr(0.45, 0.75); const T = [], M = [], B = [];
    for (let i = 0; i <= n; i++) { const u = i / n, f = Math.sin(Math.PI * u), a = a0 + (u - 0.5) * len, e = e0 + sl * (u - 0.5) + Math.sin(u * 5 + w) * 0.012, h = th * f * rr(0.6, 1.5); T.push({ p: pol(a + 0.02, e + h * 1.3, 92), c: c2, a: 0 }); M.push({ p: pol(a, e, 92), c: mix(c2, c1, f * rr(0.5, 1.1)), a: al * f }); B.push({ p: pol(a - 0.03, e - h, 92), c: c2, a: 0 }); }
    for (let i = 0; i < n; i++) { quad(T[i], T[i + 1], M[i + 1], M[i]); quad(M[i], M[i + 1], B[i + 1], B[i]); } }
  // Wolkenbänke am Horizont: bauschige Oberkante, innen Pfirsich und Pink, außen blau-violett
  for (let w = 0; w < 13; w++) { const a0 = w / 13 * TAU + rr(-0.13, 0.13), len = rr(0.3, 0.62), e0 = rr(0.055, 0.12), n = 9, al = rr(0.45, 0.72), T = [], M = [], B = []; for (let i = 0; i <= n; i++) { const u = i / n, f = Math.pow(Math.sin(Math.PI * u), 0.7), h = rr(0.03, 0.095) * f, a = a0 + (u - 0.5) * len; T.push({ p: pol(a + rr(-0.012, 0.012), e0 + h, 91), c: mix(C.blue, C.vio, rnd()), a: i && i < n ? al * 0.4 : 0 }); M.push({ p: pol(a, e0 + h * 0.35, 91), c: mix(C.mag, rnd() < 0.5 ? C.peach : C.hot, 0.25 + 0.5 * rnd()), a: al * f }); B.push({ p: pol(a + 0.02, e0 - 0.028, 91), c: C.mag, a: 0 }); } for (let i = 0; i < n; i++) { quad(T[i], T[i + 1], M[i + 1], M[i]); quad(M[i], M[i + 1], B[i + 1], B[i]); } }
  // Berge: Spitzen mit geschwungenen Flanken, oben dunkel, unten im Dunst glühend
  const peak = (a, r, h, w, tint) => { const cx = Math.sin(a) * r, cz = -Math.cos(a) * r, S = 7, L = [[1, 0], [0.62, 0.16], [0.36, 0.38], [0.17, 0.66], [0, 1]]; const lean = rr(-0.14, 0.14) * w; const ro = rr(0, 1); const R = L.map((l, li) => { const row = []; for (let i = 0; i < S; i++) { const b = (i + ro) / S * TAU, k = w * l[0] * (li && li < 4 ? rr(0.82, 1.2) : 1); const lit = 0.5 + 0.5 * Math.cos(b - a - 1.1); const y = l[1] * h - 1.4; const c = li === 0 ? mix(C.pink, tint, 0.35) : li === 1 ? mix(mix(C.mag, tint, 0.4), C.hot, 0.18 * lit) : li === 2 ? mix(C.gr0, tint, 0.35 + 0.35 * lit) : mix(C.dark, C.vio, li === 3 ? 0.4 + 0.45 * lit : 0.2); row.push({ p: [cx + Math.cos(b) * k + lean * l[1] * l[1] * 1.6, y, cz + Math.sin(b) * k], c: c }); } return row; });
    for (let j = 0; j < R.length - 1; j++) for (let i = 0; i < S; i++) { const k = (i + 1) % S; quad(R[j][i], R[j][k], R[j + 1][k], R[j + 1][i]); } };
  const B = []; for (let i = 0; i < 22; i++) B.push({ a: i / 22 * TAU + rr(-0.1, 0.1), r: rr(62, 80), h: rr(5, 11), w: rr(5, 9), t: C.vio }); for (let i = 0; i < 11; i++) B.push({ a: i / 11 * TAU + rr(-0.16, 0.16) + 0.2, r: rr(40, 54), h: rr(8, 15), w: rr(5, 8.5), t: mix(C.mag, C.blue, rnd() * 0.8) }); B.sort((x, y) => y.r - x.r).forEach((b) => peak(b.a, b.r, b.h, b.w, b.t));
  // Boden: glühender Rand, nach vorne dunkel
  const RR = [100, 52, 30, 17, 9, 3], GN = 26, G = RR.map((r, j) => { const row = []; for (let i = 0; i < GN; i++) { const a = (i + (j % 2) * 0.5) / GN * TAU, s = Math.sin(a * 4 + j * 1.7); const c = j === 0 ? mix(C.pink, C.peach, 0.2 + 0.25 * s) : j === 1 ? mix(C.mag, C.gr0, 0.45 + 0.4 * s) : j === 2 ? mix(C.gr0, s > 0 ? C.blue : C.gr1, 0.45 + 0.4 * Math.abs(s)) : j === 3 ? mix(C.gr1, s > 0.2 ? C.gr0 : C.blue, 0.2 + 0.4 * Math.abs(s)) : j === 4 ? mix(C.gr2, C.gr0, 0.12 + 0.22 * Math.max(0, s)) : C.gr2; row.push({ p: [Math.sin(a) * r * rr(0.92, 1.06), -2.2 + (j > 0 && j < 4 ? rr(-0.35, 0.5) : 0), -Math.cos(a) * r], c: c }); } return row; });
  for (let j = 0; j < G.length - 1; j++) for (let i = 0; i < GN; i++) { const k = (i + 1) % GN; quad(G[j][i], G[j][k], G[j + 1][k], G[j + 1][i]); }
  // Dunst am Horizont
  const H = 34, hz = (r, y0, y1, col, al) => { const lo = [], md = [], up = []; for (let i = 0; i < H; i++) { const a = i / H * TAU, k = 0.6 + 0.4 * Math.sin(a * 5 + r); const x = Math.sin(a) * r, z = -Math.cos(a) * r; lo.push({ p: [x, y0, z], c: col, a: 0 }); md.push({ p: [x, y0 + (y1 - y0) * 0.35, z], c: col, a: al * k }); up.push({ p: [x, y1 * (0.7 + 0.5 * k), z], c: col, a: 0 }); } for (let i = 0; i < H; i++) { const k = (i + 1) % H; quad(lo[i], lo[k], md[k], md[i]); quad(md[i], md[k], up[k], up[i]); } };
  hz(58, -2.6, 5.2, C.hot, 0.4); hz(38, -2.4, 2.2, C.mag, 0.5);
}
const persp = (f, asp, n, z) => [f / asp, 0, 0, 0, 0, f, 0, 0, 0, 0, (z + n) / (n - z), -1, 0, 0, 2 * z * n / (n - z), 0];
const mul = (a, b) => { const o = new Array(16).fill(0); for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) for (let k = 0; k < 4; k++) o[c * 4 + r] += a[k * 4 + r] * b[c * 4 + k]; return o; };
let gl = null, U = null, N = 0, cv = null, t0 = 0, still = false, B1 = null, B2 = null, use = null, egg = false, speed = 1, cnt = 0, slow = 0, lastN = 0;
function start(canvas) {
  cv = canvas; gl = cv.getContext('webgl', { antialias: true, alpha: false, powerPreference: 'low-power' }); if (!gl) return false; build(); N = V.length / 7;
  const sh = (t, s) => { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); return x; }; const pr = gl.createProgram();
  gl.attachShader(pr, sh(gl.VERTEX_SHADER, 'attribute vec3 p;attribute vec4 c;uniform mat4 m;varying vec4 v;void main(){v=c;gl_Position=m*vec4(p,1.);}'));
  gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, 'precision mediump float;varying vec4 v;uniform float d;float h(vec2 q){return fract(sin(dot(mod(q,512.),vec2(12.9898,78.233)))*43758.5453);}void main(){vec3 k=v.rgb*d+(h(gl_FragCoord.xy)-.5)/170.;gl_FragColor=vec4(k,v.a);}'));
  gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return false; gl.useProgram(pr);
  const P = gl.getAttribLocation(pr, 'p'), Cc = gl.getAttribLocation(pr, 'c'); B1 = gl.createBuffer(); B2 = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, B1); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(V), gl.STATIC_DRAW); V = []; gl.enableVertexAttribArray(P); gl.enableVertexAttribArray(Cc); use = (b) => { gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.vertexAttribPointer(P, 3, gl.FLOAT, false, 28, 0); gl.vertexAttribPointer(Cc, 4, gl.FLOAT, false, 28, 12); };
  U = { m: gl.getUniformLocation(pr, 'm'), d: gl.getUniformLocation(pr, 'd') }; gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA); return true;
}
function draw(t) {
  const yaw = 0.35 + t * 0.028 + Math.sin(t * 0.4) * 0.012, pitch = 0.235 + Math.sin(t * 0.33) * 0.01; const cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
  const Ry = [cy, 0, -sy, 0, 0, 1, 0, 0, sy, 0, cy, 0, 0, 0, 0, 1], Rx = [1, 0, 0, 0, 0, cp, -sp, 0, 0, sp, cp, 0, 0, 0, 0, 1];
  gl.viewport(0, 0, cv.width, cv.height); gl.uniformMatrix4fv(U.m, false, new Float32Array(mul(persp(1.55, cv.width / cv.height, 0.5, 300), mul(Rx, Ry)))); gl.uniform1f(U.d, 0.72); use(B1);
  gl.drawArrays(gl.TRIANGLES, 0, N);
  if (egg) { const n = rochen(t, yaw); if (n) { use(B2); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(V), gl.DYNAMIC_DRAW); gl.uniform1f(U.d, 0.86); gl.drawArrays(gl.TRIANGLES, 0, n); V = []; } }
}
const raf = self.requestAnimationFrame ? (f) => self.requestAnimationFrame(f) : (f) => setTimeout(() => f(performance.now()), 16);
// Schafft der PC die Bilder nicht, wird der Himmel gröber gezeichnet (fällt bei den weichen Verläufen kaum auf) statt zu ruckeln
function loop(n) { if (!gl) return; if (!t0) t0 = n; if (lastN) { const d = n - lastN; cnt++; if (d > 24) slow++; if (cnt >= 40) { if (slow > 14 && cv.width > 640) { cv.width = Math.round(cv.width * 0.7); cv.height = Math.round(cv.height * 0.7); } cnt = 0; slow = 0; } } lastN = n; draw((n - t0) / 1000 * speed); if (!still) raf(loop); }
self.onmessage = (e) => { const d = e.data || {}; try { if (d.canvas) { still = !!d.still; egg = !!d.egg; speed = d.speed || 1; if (start(d.canvas)) { loop(performance.now()); self.postMessage('ok'); } } else if (d.w && cv) { cv.width = d.w; cv.height = d.h; if (still) draw(0); } } catch (x) { self.postMessage('err'); } };
