/*
 * Startanimation: Die Knöpfe der linken Leiste (Home bis OBS Studio) fliegen groß von vorne herein,
 * kreisen räumlich gegen den Uhrzeigersinn um das Logo und springen am Ende an ihren Platz.
 *
 * Wichtig: Alle Bewegungen werden VORHER als Keyframes berechnet (nur transform/opacity/filter, Element.animate).
 * Dadurch laufen sie im Grafik-Teil des Browsers weiter, auch wenn das Programm beim Laden kurz blockiert.
 */
(function () {
  'use strict';
  const COL = ['#ff0082', '#9b5cff', '#3f8cff', '#12b5c9', '#ff7a1a', '#e0338f', '#6a5cff', '#1f9d74', '#d9480f'];
  const P = 900;                      // Abstand der „Kamera“
  const N0 = 0.2, GAP = 0.22, ENTRY = 1.0; // erster Einflug, Abstand, Dauer eines Einflugs (Sekunden)
  const SLOW = 74;                    // gemütliches Dreh-Tempo in Grad/s (am Anfang schneller, siehe S.fast)
  const MIN = 2300;                   // so lange ist die Animation mindestens zu sehen (ms)
  const rad = Math.PI / 180;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const smooth = (u) => { u = clamp(u, 0, 1); return u * u * (3 - 2 * u); };
  const A0 = 100;                     // hier (vorne, knapp links der Mitte) kommen die Knöpfe auf die Kreisbahn – und fliegen gleich nach rechts weiter
  const WOB = 2.8;                    // Dauer einer Logo-Schaukelbewegung (s)
  let S = null; // laufende Animation

  const el = (cls, parent) => { const d = document.createElement('div'); d.className = cls; if (parent) parent.appendChild(d); return d; };
  const css = [
    '#boot.b3{background:none}',
    '#boot .bfbg{position:absolute;inset:0;background:radial-gradient(120% 90% at 50% 0%,#1d1446 0%,#0b0820 70%)}',
    '#boot.fly{pointer-events:none}',
    '#boot .bfcam{position:absolute;width:0;height:0;perspective:' + P + 'px;perspective-origin:0 0}',
    '#boot .bf3d{position:absolute;left:0;top:0;width:0;height:0;transform-style:preserve-3d}',
    '#boot .bf3d .logo{left:0;top:0;transform-origin:0 0;transform:translate(-50%,-50%)}',
    '#boot .bfi{position:absolute;left:-24px;top:-24px;width:48px;height:48px;will-change:transform,opacity,filter;color:#fff;display:grid;place-items:center;opacity:0}',
    '#boot .bfi i{position:absolute;inset:0;border-radius:14px}',
    '#boot .bfi svg{position:relative;width:24px;height:24px}'
  ].join('\n');

  // Dreh-Winkel nach t Sekunden: erst schnell (bis alle da sind), dann gemütlich
  function spin(t) {
    const L = S.last, f = S.fast; if (t <= L) return f * t;
    const D = 0.9, u = Math.min(t - L, D) / D; // Tempo fällt weich von f auf SLOW (Integral von smoothstep)
    const drop = (f - SLOW) * D * (u * u * u - u * u * u * u / 2);
    return f * L + f * (u * D) - drop + (t - L > D ? SLOW * (t - L - D) : 0);
  }
  const land = (i) => N0 + ENTRY + i * GAP;
  const theta = (i, t) => A0 - (spin(t) - spin(land(i)));
  // Tiefenunschärfe: ganz nah stark, hinter dem Logo leicht, dazwischen scharf
  const dof = (z) => (z > S.rz * 1.02 ? clamp((z - S.rz * 1.02) / (660 - S.rz), 0, 1) * 6.5 : z < -S.rz * 0.3 ? smooth((-z - S.rz * 0.3) / (S.rz * 0.7)) * 1.7 : 0);
  function onOrbit(i, th) {
    const a = th * rad, w = i * 1.7;
    return { x: S.rx * Math.cos(a), y: S.ry * Math.sin(a) - 0.1 * S.rx * Math.cos(a) + 9 * Math.sin(2 * a + w), z: S.rz * Math.sin(a),
      r: 9 * Math.cos(a) + 6 * Math.sin(2 * a + w), sx: 1.3 * (1 + 0.05 * Math.sin(3 * a + w)), sy: 1.3 * (1 - 0.05 * Math.sin(3 * a + w)), o: 1 };
  }
  function pose(i, t) {
    const L = land(i), t0 = L - ENTRY; const E = { x: -S.rx * 1.05, y: S.ry * 2.5, z: 660, r: -30, sx: 1.2, sy: 1.42, o: 0 };
    if (t <= t0) return E;
    if (t >= L) { const O = onOrbit(i, theta(i, t)); const v = (t - L) / 0.6; if (v < 1) { const k = Math.sin(v * Math.PI * 2) * 0.1 * (1 - v) * (1 - v); O.sx *= 1 + k; O.sy *= 1 - k; } return O; } // sanft nachwippen
    // Einflug als weicher Bogen (Hermite): kommt mit genau dem Tempo und der Richtung der Kreisbahn an, darum kein Stocken
    const u = (t - t0) / ENTRY, h = 0.02; const p1 = onOrbit(i, A0), p2 = onOrbit(i, theta(i, L + h)); const q = {};
    const a = 2 * u * u * u - 3 * u * u + 1, b = u * u * u - 2 * u * u + u, c = 1 - a, d = u * u * u - u * u;
    ['x', 'y', 'z', 'r', 'sx', 'sy'].forEach((k) => { const v1 = (p2[k] - p1[k]) / h * ENTRY; const v0 = (p1[k] - E[k]) * (k === 'z' ? 1.5 : k === 'y' ? 1.3 : 0.7); q[k] = a * E[k] + b * v0 + c * p1[k] + d * v1; });
    q.o = clamp(u * 7, 0, 1); return q;
  }
  // Logo schaukelt nur ganz leicht und beginnt aus der Ruhe heraus
  function logoPose(t) { const w = t / WOB * Math.PI * 2, A = smooth(t / 2.2); return { x: 0, y: -4 * A * Math.sin(w), z: 0, r: 1.5 * A * Math.sin(w + 0.9), sx: 1 + 0.012 * A * Math.sin(2 * w), sy: 1 - 0.012 * A * Math.sin(2 * w) }; }
  const tf = (p) => 'translate3d(' + p.x.toFixed(2) + 'px,' + p.y.toFixed(2) + 'px,' + p.z.toFixed(2) + 'px) rotate(' + p.r.toFixed(2) + 'deg) scale(' + p.sx.toFixed(3) + ',' + p.sy.toFixed(3) + ')';
  const fr = (p) => ({ transform: tf(p), opacity: p.o == null ? 1 : p.o, filter: 'blur(' + dof(p.z).toFixed(2) + 'px)' });
  const now = () => (S.t0 == null ? 0 : (document.timeline.currentTime - S.t0) / 1000);

  // Ob die Animation läuft, entscheidet nur der Schalter „Startanimation“ in bl0kz – nicht die Windows-Einstellung „Animationseffekte“.
  // Ist das Fenster noch nicht sichtbar, wird kurz gewartet. why = Grund, falls sie nicht läuft (steht dann im Event Log).
  let why = '', anz = 0, zu = false, offen = false;
  function begin(opt) {
    if (opt && opt.off) { why = 'aus'; return; }
    const t = Date.now(); offen = true; (function go() { if (zu || S) return; if (document.hidden && Date.now() - t < 6000) { why = 'Fenster war noch nicht sichtbar'; setTimeout(go, 60); return; } offen = false; why = ''; if (!los() && !why) why = 'Fehler'; })();
  }
  function los() {
    try {
      const boot = document.getElementById('boot'); const rail = document.querySelector('.rail'); if (S || !boot || !rail || !Element.prototype.animate || !document.timeline) { why = 'Leiste fehlt (' + [!!boot, !!rail, !!Element.prototype.animate, !!document.timeline].join() + ')'; return false; }
      const all = Array.from(rail.querySelectorAll('.rl')).filter((b) => (+b.style.order || 0) < 100 && b.offsetHeight && b.querySelector('svg')).sort((a, b) => (+a.style.order || 0) - (+b.style.order || 0));
      const logo = boot.querySelector('.logo'); const rl = rail.querySelector('img'); if (all.length < 3 || !logo || !rl) { why = 'zu wenig Knöpfe (' + all.length + ', ' + !!logo + ', ' + !!rl + ')'; return false; }
      const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
      const R = logo.getBoundingClientRect(); const W = window.innerWidth, H = window.innerHeight; const cx = R.left + R.width / 2, cy = R.top + R.height / 2;
      const n = all.length; const k = clamp(Math.min(W / 1250, H / 780), 0.6, 1.35);
      S = { boot: boot, rail: rail, logo: logo, railLogo: rl, cx: cx, cy: cy, n: n, rx: 270 * k, ry: 78 * k, rz: 300 * k, k: k, last: land(n - 1), fast: 360 / n / GAP, items: [], t0: null, css: st };
      S.settle = S.last + 0.9;
      boot.classList.add('b3'); const stage = boot.querySelector('.stage'); const bg = document.createElement('div'); bg.className = 'bfbg'; stage.insertBefore(bg, stage.firstChild); S.bg = bg;
      const cam = document.createElement('div'); cam.className = 'bfcam'; cam.style.left = cx + 'px'; cam.style.top = cy + 'px'; const d3 = el('bf3d', cam); stage.insertBefore(cam, logo); d3.appendChild(logo);
      S.t0 = document.timeline.currentTime;
      const loop = 360 / SLOW * 1000;
      all.forEach((b, i) => {
        const e = el('bfi', d3); e.setAttribute('aria-hidden', 'true'); const c = document.createElement('i'); c.style.background = COL[i % COL.length]; c.style.boxShadow = '0 0 9px ' + COL[i % COL.length] + 'cc,0 0 24px 2px ' + COL[i % COL.length] + '73'; e.appendChild(c); e.appendChild(b.querySelector('svg').cloneNode(true));
        const A = []; const T = S.settle, F = Math.round(T * 36); for (let j = 0; j <= F; j++) { A.push(fr(pose(i, T * j / F))); }
        const a1 = e.animate(A, { duration: T * 1000, fill: 'both' }); a1.startTime = S.t0;
        const B = []; const th0 = theta(i, T); for (let j = 0; j <= 72; j++) { B.push(fr(onOrbit(i, th0 - 5 * j))); }
        const a2 = e.animate(B, { duration: loop, iterations: Infinity, delay: T * 1000 }); a2.startTime = S.t0;
        anz++; S.items.push({ e: e, b: b, label: b.getAttribute('aria-label') || '', an: [a1, a2] });
      });
      const LT = (p) => ({ transform: tf(p) + ' translate(-50%,-50%)' }); const L1 = [], L2 = []; for (let j = 0; j <= 90; j++) L1.push(LT(logoPose(WOB * j / 90))); for (let j = 0; j <= 90; j++) L2.push(LT(logoPose(WOB * (1 + j / 90))));
      const la = logo.animate(L1, { duration: WOB * 1000, fill: 'both' }), lb = logo.animate(L2, { duration: WOB * 1000, delay: WOB * 1000, iterations: Infinity }); la.startTime = S.t0; lb.startTime = S.t0;
      return true;
    } catch (e) { console.error('[bl0kz] Startanimation', e); why = 'Fehler: ' + (e && e.message || e); return false; }
  }

  // In die linke Leiste springen: kurz ausholen, im Bogen fliegen, beim Landen federn
  function jump(from, to) {
    const K = []; const dx = to.x - from.x, dy = to.y - from.y, L = Math.hypot(dx, dy) || 1; const wx = -dx / L * 34, wy = -dy / L * 34;
    const s1 = to.s; const F = 46;
    for (let j = 0; j <= F; j++) {
      const u = j / F; let p;
      if (u < 0.22) { const q = smooth(u / 0.22); p = { x: from.x + wx * q, y: from.y + wy * q, z: from.z * (1 - 0.15 * q), r: from.r + (dx < 0 ? 12 : -12) * q, sx: from.sx * (1 + 0.16 * q), sy: from.sy * (1 - 0.12 * q) }; }
      else if (u < 0.72) { const v = (u - 0.22) / 0.5; const q = v * v * (3 - 2 * v) * 0.4 + (1 - Math.pow(1 - v, 2.2)) * 0.6; const ax = from.x + wx, ay = from.y + wy; const mx = (ax + to.x) / 2, my = Math.max(Math.min(ay, to.y) - 60 - L * 0.12, -S.cy + 70); const st = Math.sin(Math.PI * v);
        p = { x: (1 - q) * (1 - q) * ax + 2 * q * (1 - q) * mx + q * q * to.x, y: (1 - q) * (1 - q) * ay + 2 * q * (1 - q) * my + q * q * to.y, z: from.z * 0.85 * (1 - q), r: (from.r + (dx < 0 ? 12 : -12)) * (1 - q) - st * 16, sx: (from.sx * 1.16 * (1 - q) + s1 * q) * (1 + st * 0.18), sy: (from.sy * 0.88 * (1 - q) + s1 * q) * (1 - st * 0.12) }; }
      else { const v = (u - 0.72) / 0.28; const w = Math.exp(-3.6 * v) * Math.cos(v * Math.PI * 3) * (1 - v); p = { x: to.x, y: to.y + 5 * w * s1, z: 0, r: -7 * w, sx: s1 * (1 + 0.3 * w), sy: s1 * (1 - 0.26 * w) }; }
      p.o = 1; K.push(fr(p));
    }
    return K;
  }
  const wait = (ms) => new Promise((r) => setTimeout(r, Math.max(0, ms)));
  async function finish() {
    for (let i = 0; offen && i < 50; i++) await wait(60); // Fenster kommt gerade erst: Animation noch zeigen
    zu = true;
    const boot = document.getElementById('boot'); if (!boot) return;
    const plain = () => { boot.classList.remove('b3'); boot.classList.add('out'); setTimeout(() => { boot.remove(); if (window.bl0kzSky) window.bl0kzSky.stop(); }, 400); };
    if (!S) { plain(); return; }
    const s = S; const hide = document.createElement('style');
    try {
      await wait(MIN - now() * 1000);
      // Leiste noch einmal frisch nehmen (sie kann neu gezeichnet worden sein); versteckt, bis das passende Stück gelandet ist
      const rail = document.querySelector('.rail'); const li = rail && rail.querySelector('img'); if (!rail || !li || !li.offsetWidth) { plain(); return; }
      const by = {}; Array.from(rail.querySelectorAll('.rl')).forEach((b) => { by[b.getAttribute('aria-label')] = b; });
      const gone = {}; s.items.forEach((x) => { gone[x.label] = 1; }); gone.__logo = 1;
      const rules = () => { hide.textContent = Object.keys(gone).map((l) => (l === '__logo' ? '.rail>img' : '.rail .rl[aria-label="' + l.replace(/["\\]/g, '') + '"]') + '{visibility:hidden!important}').join('\n'); };
      rules(); document.head.appendChild(hide);
      const mid = (r) => ({ x: r.left + r.width / 2 - s.cx, y: r.top + r.height / 2 - s.cy });
      boot.classList.add('fly'); boot.removeAttribute('role');
      boot.querySelectorAll('.lower,.by').forEach((x) => x.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 220, fill: 'forwards' }));
      [s.bg, window.bl0kzSky && window.bl0kzSky.el].forEach((x) => { if (x) x.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 560, delay: 260, fill: 'forwards', easing: 'ease-in-out' }); });
      const t = now(); const DUR = 980, STEP = 62; const ends = [];
      s.items.forEach((x, i) => {
        const b = by[x.label]; if (!b) { x.e.remove(); return; }
        const to = Object.assign(mid(b.getBoundingClientRect()), { s: b.offsetWidth / 48 || 1 }); const dl = 90 + i * STEP; const tj = t + dl / 1000; const p = tj >= s.settle ? onOrbit(i, theta(i, tj)) : pose(i, tj); // bis zum Absprung kreist jeder weiter
        x.e.animate(jump(p, to), { duration: DUR, delay: dl, fill: 'forwards' }).startTime = s.t0 + t * 1000;
        x.e.querySelector('i').animate([{ opacity: 1 }, { opacity: 1, offset: 0.35 }, { opacity: 0 }], { duration: DUR * 0.34, delay: dl + DUR * 0.72, fill: 'both' });
        ends.push(wait(dl + DUR + 20).then(() => { delete gone[x.label]; rules(); x.e.remove(); }));
      });
      // Logo: Glow geht im Flug aus, nach der Landung blitzt er kurz auf
      const G = Array.from(s.logo.querySelectorAll('.lg')); const lr = li.getBoundingClientRect(); const sc = lr.width / (s.logo.offsetWidth || 1); const d0 = 60, DL = 1120;
      G.forEach((g) => { const o = +getComputedStyle(g).opacity || 0.8; g.style.animation = 'none'; g.animate([{ opacity: o }, { opacity: 0 }], { duration: 430, delay: d0 + 230, fill: 'both', easing: 'ease-out' }); });
      s.logo.animate(jump(logoPose(t + d0 / 1000), Object.assign(mid(lr), { s: sc })).map((f) => ({ transform: f.transform + ' translate(-50%,-50%)' })), { duration: DL, delay: d0, fill: 'forwards' }).startTime = s.t0 + t * 1000;
      ends.push(wait(d0 + DL * 0.72).then(() => { G.forEach((g, i) => g.animate([{ opacity: 0, transform: 'scale(1)' }, { opacity: 1, transform: 'scale(1.1)', offset: 0.22 }, { opacity: 0.35, transform: 'scale(1.04)', offset: 0.45 }, { opacity: 0.9, transform: 'scale(1.12)', offset: 0.62 }, { opacity: 0, transform: 'scale(1.2)' }], { duration: 760, fill: 'both', easing: 'ease-out', delay: i * 30 })); return wait(d0 + DL * 0.28); }).then(() => { delete gone.__logo; rules(); const w = s.logo.querySelector('svg:not(.lg)'); if (w) w.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 160, fill: 'forwards' }); return wait(520); }));
      await Promise.all(ends);
    } catch (e) { console.error('[bl0kz] Startanimation', e); }
    hide.remove(); boot.remove(); if (window.bl0kzSky) window.bl0kzSky.stop(); s.css.remove(); S = null;
  }
  window.bl0kzBoot = { begin: begin, finish: finish, why: () => why, zahl: () => anz };
})();
