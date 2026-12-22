/*
 * Himmel für den Ladescreen: echtes 3D-Netz aus wenigen Dreiecken, nur die Ecken haben Farben (weiche Verläufe dazwischen).
 * Läuft in einem eigenen Faden (Worker + OffscreenCanvas) – bleibt also flüssig, während das Programm lädt.
 */
'use strict';
let seed = 7; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
const rr = (a, b) => a + (b - a) * rnd();
const hex = (h) => [parseInt(h.slice(1, 3), 16) / 255, parseInt(h.slice(3, 5), 16) / 255, parseInt(h.slice(5, 7), 16) / 255];
const mix = (a, b, t) => { t = Math.max(0, Math.min(1, t)); return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; };
const V = []; // x y z r g b a
const put = (p, c, a) => { V.push(p[0], p[1], p[2], c[0], c[1], c[2], a == null ? 1 : a); };
const tri = (a, b, c) => { put(a.p, a.c, a.a); put(b.p, b.c, b.a); put(c.p, c.c, c.a); };
const quad = (a, b, c, d) => { tri(a, b, c); tri(a, c, d); };
const pol = (az, el, r) => [Math.sin(az) * Math.cos(el) * r, Math.sin(el) * r, -Math.cos(az) * Math.cos(el) * r];
const C = { top: hex('#0c0626'), night: hex('#150a38'), vio: hex('#3f1a86'), blue: hex('#16297c'), teal: hex('#0f5068'), mag: hex('#7a1460'), pink: hex('#d61c7c'), hot: hex('#ff5a9a'), peach: hex('#ff9a6a'), dark: hex('#10061f'), gr0: hex('#5a1260'), gr1: hex('#1d0c3a'), gr2: hex('#0b0520') };
const TAU = Math.PI * 2;
function build() {
  // Himmelskuppel: grobes Netz, Ecken leicht verschoben, Farben in Schwaden
  const NA = 30, EL = [-0.03, 0.05, 0.13, 0.24, 0.38, 0.56, 0.8, 1.1, 1.57]; const g = [];
  EL.forEach((e, j) => { const row = []; for (let i = 0; i < NA; i++) { const a = (i + (j % 2) * 0.5 + (j ? rr(-0.28, 0.28) : 0)) / NA * TAU; const el = j === 0 || j === EL.length - 1 ? e : e + rr(-0.035, 0.035); const s1 = Math.sin(a * 3 + j * 0.9), s2 = Math.sin(a * 5 - j * 1.3 + 2);
    let c = j === 0 ? mix(C.pink, C.mag, 0.35 + 0.3 * s1) : j === 1 ? mix(C.mag, C.vio, 0.35 + 0.35 * s2) : j === 2 ? mix(C.vio, C.blue, 0.4 + 0.5 * s1) : j === 3 ? mix(C.night, s1 > 0 ? C.vio : C.teal, 0.25 + 0.5 * Math.abs(s2)) : mix(C.top, s2 > 0.2 ? C.vio : s1 > 0.4 ? C.blue : C.night, 0.62 * Math.max(0, 1 - (j - 3) * 0.13) * (0.55 + 0.45 * Math.sin(a * 2 + j * 1.9)) + 0.3 * Math.max(0, s1 * s2));
    row.push({ p: pol(a, el, 100), c: c }); } g.push(row); });
  for (let j = 0; j < g.length - 1; j++) for (let i = 0; i < NA; i++) { const k = (i + 1) % NA; if (j % 2) quad(g[j][i], g[j][k], g[j + 1][k], g[j + 1][i]); else { tri(g[j][i], g[j][k], g[j + 1][i]); tri(g[j][k], g[j + 1][k], g[j + 1][i]); } }
  // Sterne: kleine schiefe Rauten
  for (let i = 0; i < 90; i++) { const a = rnd() * TAU, e = rr(0.28, 1.2), s = rr(0.08, 0.24), q = rnd() * 3; const m = pol(a, e, 96); const ux = [Math.cos(a), 0, Math.sin(a)], uy = [-Math.sin(a) * Math.sin(e), Math.cos(e), Math.cos(a) * Math.sin(e)]; const P = (x, y) => { const cx = x * Math.cos(q) - y * Math.sin(q), cy = x * Math.sin(q) + y * Math.cos(q); return [m[0] + ux[0] * cx + uy[0] * cy, m[1] + ux[1] * cx + uy[1] * cy, m[2] + ux[2] * cx + uy[2] * cy]; }; const c = mix(hex('#ffe9d0'), hex('#a9c4ff'), rnd()), al = rr(0.35, 0.9);
    quad({ p: P(-s * 1.7, 0), c: c, a: al * 0.4 }, { p: P(0, -s), c: c, a: al }, { p: P(s * 1.7, 0), c: c, a: al * 0.4 }, { p: P(0, s), c: c, a: al }); }
  // Wolken: lang gezogene Bänder, in der Mitte leuchtend, am Rand durchsichtig
  for (let w = 0; w < 24; w++) { const a0 = w / 24 * TAU + rr(-0.12, 0.12), e0 = rr(0.09, 0.4), len = rr(0.35, 0.95), th = rr(0.014, 0.044), sl = rr(-0.1, 0.1), n = 7; const hi = e0 > 0.27; const c1 = hi ? mix(C.mag, C.blue, rnd() * 0.7) : mix(C.pink, C.peach, rnd() * 0.75), c2 = hi ? C.vio : C.mag, al = hi ? rr(0.3, 0.5) : rr(0.45, 0.75); const T = [], M = [], B = [];
    for (let i = 0; i <= n; i++) { const u = i / n, f = Math.sin(Math.PI * u), a = a0 + (u - 0.5) * len, e = e0 + sl * (u - 0.5) + Math.sin(u * 5 + w) * 0.012, h = th * f * rr(0.6, 1.5); T.push({ p: pol(a + 0.02, e + h * 1.3, 92), c: c2, a: 0 }); M.push({ p: pol(a, e, 92), c: mix(c2, c1, f * rr(0.5, 1.1)), a: al * f }); B.push({ p: pol(a - 0.03, e - h, 92), c: c2, a: 0 }); }
    for (let i = 0; i < n; i++) { quad(T[i], T[i + 1], M[i + 1], M[i]); quad(M[i], M[i + 1], B[i + 1], B[i]); } }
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
let gl = null, U = null, N = 0, cv = null, t0 = 0, still = false;
function start(canvas) {
  cv = canvas; gl = cv.getContext('webgl', { antialias: true, alpha: false, powerPreference: 'low-power' }); if (!gl) return false; build(); N = V.length / 7;
  const sh = (t, s) => { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); return x; }; const pr = gl.createProgram();
  gl.attachShader(pr, sh(gl.VERTEX_SHADER, 'attribute vec3 p;attribute vec4 c;uniform mat4 m;varying vec4 v;void main(){v=c;gl_Position=m*vec4(p,1.);}'));
  gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, 'precision mediump float;varying vec4 v;uniform float d;float h(vec2 q){return fract(sin(dot(mod(q,512.),vec2(12.9898,78.233)))*43758.5453);}void main(){vec3 k=v.rgb*d+(h(gl_FragCoord.xy)-.5)/170.;gl_FragColor=vec4(k,v.a);}'));
  gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return false; gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(V), gl.STATIC_DRAW);
  const P = gl.getAttribLocation(pr, 'p'), Cc = gl.getAttribLocation(pr, 'c'); gl.enableVertexAttribArray(P); gl.vertexAttribPointer(P, 3, gl.FLOAT, false, 28, 0); gl.enableVertexAttribArray(Cc); gl.vertexAttribPointer(Cc, 4, gl.FLOAT, false, 28, 12);
  U = { m: gl.getUniformLocation(pr, 'm'), d: gl.getUniformLocation(pr, 'd') }; gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA); return true;
}
function draw(t) {
  const yaw = 0.35 + t * 0.028 + Math.sin(t * 0.4) * 0.012, pitch = 0.235 + Math.sin(t * 0.33) * 0.01; const cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
  const Ry = [cy, 0, -sy, 0, 0, 1, 0, 0, sy, 0, cy, 0, 0, 0, 0, 1], Rx = [1, 0, 0, 0, 0, cp, -sp, 0, 0, sp, cp, 0, 0, 0, 0, 1];
  gl.viewport(0, 0, cv.width, cv.height); gl.uniformMatrix4fv(U.m, false, new Float32Array(mul(persp(1.55, cv.width / cv.height, 0.5, 300), mul(Rx, Ry)))); gl.uniform1f(U.d, 0.72);
  gl.drawArrays(gl.TRIANGLES, 0, N);
}
const raf = self.requestAnimationFrame ? (f) => self.requestAnimationFrame(f) : (f) => setTimeout(() => f(performance.now()), 16);
function loop(n) { if (!gl) return; if (!t0) t0 = n; draw((n - t0) / 1000); if (!still) raf(loop); }
self.onmessage = (e) => { const d = e.data || {}; try { if (d.canvas) { still = !!d.still; if (start(d.canvas)) { loop(performance.now()); self.postMessage('ok'); } } else if (d.w && cv) { cv.width = d.w; cv.height = d.h; if (still) draw(0); } } catch (x) { self.postMessage('err'); } };
