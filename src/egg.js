/*
 * Kleines Geheimnis: Konami-Code (hoch hoch runter runter links rechts links rechts B A) auf einem verbundenen Controller,
 * nur auf der Seite „Home“. Das Logo fliegt aus der linken Leiste in die Mitte, dahinter läuft eine zufällige Startszene
 * als Endlosschleife. L3/R3 (Sticks drücken), Steuerkreuz oder Pfeiltasten wechseln die Szene (Liste bl0kzSzenen in index.html).
 * In der Szene „Drive around the bl0kz“ startet X (Controller oder Tastatur) das Spiel zum Selberfahren (spiel.js).
 * Beenden: jede andere Taste am Controller oder auf der Tastatur, oder ein Klick.
 */
(function () {
  'use strict';
  const U = 12, D = 13, L = 14, R = 15, L3 = 10, R3 = 11; // Steuerkreuz und Stick-Tasten (Standard-Belegung)
  const CODE = [U, U, D, D, L, R, L, R];
  let comp = null, iv = null, seq = [], alt = {}, X = null, zuletzt = 0;
  const css = '#b0egg{position:fixed;inset:0;z-index:2147482000;overflow:hidden;cursor:pointer}#b0egg .bg{position:absolute;inset:0;background:#0b0820;opacity:0}#b0egg .sky{position:absolute;inset:0;width:100%;height:100%;opacity:0;transition:opacity .9s ease}#b0egg .sky.an{opacity:1}#b0egg .fl{position:absolute;left:0;top:0;transform-origin:0 0;will-change:transform}#b0egg .logo{display:flex;position:relative}#b0egg .logo svg{display:block;width:auto}#b0egg .logo .lg{position:absolute;left:0;top:0;pointer-events:none;overflow:visible;mix-blend-mode:screen;opacity:0;transition:opacity .8s ease .5s}#b0egg.an .logo .lg1{filter:blur(7px);opacity:.9}#b0egg.an .logo .lg2{filter:blur(26px);opacity:.6}#b0egg .name{position:absolute;left:0;right:0;bottom:56px;text-align:center;font:700 20px Inter,sans-serif;color:#fff;opacity:0;text-shadow:0 1px 8px #000}#b0egg .tip span:not(.b0t){margin:0 12px;white-space:nowrap}#b0egg .tip{position:absolute;left:0;right:0;bottom:26px;text-align:center;font:600 14.5px Inter,sans-serif;color:#fff;opacity:0;text-shadow:0 1px 3px #000,0 0 10px #000}';
  const frei = () => { const s = comp && comp.state; return !!s && s.view === 'dash' && !s.editorOpen && !s.setup && !document.getElementById('boot') && !document.querySelector('[role="dialog"]'); };
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  // Flug zwischen Leiste und Mitte: eine einzige weiche Bewegung (langsam los, langsam ankommen) auf einem flachen Bogen.
  // Größe läuft gleichmäßig mit; r = Drehung am Anfang, sie klingt unterwegs auf 0 aus.
  const flug = (a, b) => { const K = [], N = 60, dx = b.x - a.x, dy = b.y - a.y, l = Math.hypot(dx, dy) || 1, h = Math.min(70, l * 0.1), v = dx > 0 ? 1 : -1; for (let i = 0; i <= N; i++) { const u = i / N, q = u * u * u * (u * (u * 6 - 15) + 10), z = 4 * q * (1 - q), s = a.s * Math.pow(b.s / a.s, q); K.push({ transform: 'translate(' + (a.x + dx * q + dy / l * h * z * v).toFixed(2) + 'px,' + (a.y + dy * q - dx / l * h * z * v).toFixed(2) + 'px) rotate(' + ((a.r || 0) * (1 - q) + z * v * 5).toFixed(3) + 'deg) scale(' + s.toFixed(5) + ') translate(-50%,-50%)' }); } return K; };
  const ort = () => { const li = document.querySelector('.rail img'); if (!li || !li.offsetWidth) return null; const r = li.getBoundingClientRect(); return { el: li, x: r.left + r.width / 2, y: r.top + r.height / 2, b: r.width }; };
  async function auf() {
    if (X || !window.bl0kzLogo || !window.bl0kzSkyMake) return; const o = ort(); if (!o) return;
    const box = document.createElement('div'); box.id = 'b0egg'; box.innerHTML = '<style>' + css + '</style><div class="bg"></div>' + window.bl0kzLogo.defs + '<div class="fl">' + window.bl0kzLogo.logo + '</div><div class="name"></div><div class="tip"></div>';
    document.body.appendChild(box); const fl = box.querySelector('.fl'), lw = fl.offsetWidth || 1; X = { box, fl, o, lw, zu: false, bereit: false, nr: Math.floor(Math.random() * szenen().length) };
    tipp(); X.sky = window.bl0kzSkyMake(box, box.querySelector('.fl'), szenen()[X.nr].id); o.el.style.visibility = 'hidden';
    const m = () => ({ x: innerWidth / 2, y: innerHeight * 0.46, s: 1 }); X.m = m; box.querySelector('.bg').animate([{ opacity: 0 }, { opacity: 1 }], { duration: 500, fill: 'forwards' });
    fl.animate(flug({ x: o.x, y: o.y, s: o.b / lw }, m()), { duration: 1300, fill: 'both' }); requestAnimationFrame(() => box.classList.add('an'));
    X.rs = () => { if (X && !X.zu) { const p = m(); fl.getAnimations().forEach((a) => a.cancel()); fl.style.transform = 'translate(' + p.x + 'px,' + p.y + 'px) translate(-50%,-50%)'; } }; addEventListener('resize', X.rs);
    box.addEventListener('click', zu); addEventListener('keydown', taste, true);
    zeig(1300); klang(X); { const nm = box.querySelector('.name'); nm.textContent = szenen()[X.nr].name; nm.animate([{ opacity: 0 }, { opacity: 1, offset: 0.12 }, { opacity: 1, offset: 0.75 }, { opacity: 0 }], { duration: 4200, delay: 1200, fill: 'both' }); }
    await wait(1340); if (X && !X.zu) { X.bereit = true; const lg = box.querySelector('.logo'); if (lg) X.ruhe = lg.animate([{ transform: 'translateY(0) rotate(0deg)' }, { transform: 'translateY(-5px) rotate(.9deg)' }, { transform: 'translateY(0) rotate(0deg)' }, { transform: 'translateY(4px) rotate(-.9deg)' }, { transform: 'translateY(0) rotate(0deg)' }], { duration: 5200, iterations: Infinity, easing: 'ease-in-out' }); }
  }
  // Nächste oder vorige Szene: die neue blendet über die alte, erst danach wird die alte beendet
  // Drive around the bl0kz fährt von selbst: Geräusche dazu (spiel.js), ohne Musik
  const still = (x) => { if (x && x.ton) { x.ton.zu(); x.ton = null; } }, klang = (x) => { still(x); if (X === x && x && !x.zu && !x.spiel && x.sky && x.sky.art === 'stadt' && window.bl0kzSelbstTon) x.ton = window.bl0kzSelbstTon(x.box, x.sky); };
  const szenen = () => window.bl0kzSzenen.filter((q) => !q.aus), fahrbar = () => X && szenen()[X.nr].id === 'stadt' && window.bl0kzSpiel;
  const tipp = () => { const T = window.bl0kzTasten, b = (k) => (T ? T.bild(k) : ''), a = T ? T.jetzt() : ''; X.tArt = a; X.box.querySelector('.tip').innerHTML = (T ? '<style>' + T.css + '</style>' : '') + (fahrbar() ? '<span>' + b('start') + ' Selbst fahren</span>' : '') + (szenen().length > 1 ? '<span>' + b('links') + ' ' + b('R3') + ' Szene wechseln</span>' : '') + '<span>Andere Taste: Beenden</span>'; };
  const zeig = (d) => { const e = X.box.querySelector('.tip'); e.getAnimations().forEach((a) => a.cancel()); e.animate([{ opacity: 0 }, { opacity: 0.85, offset: 0.15 }, { opacity: 0.85, offset: 0.8 }, { opacity: 0 }], { duration: 6000, delay: d, fill: 'both' }); };
  // Selbst fahren: Logo ausblenden, Spiel übernimmt die laufende Szene; danach kommt das Logo zurück
  function spiel() { const x = X; if (!x || x.zu || !x.bereit || x.spiel || x.wechselt || !fahrbar() || !x.sky || !x.sky.el.classList.contains('an')) return; x.spiel = true; still(x); x.box.style.cursor = 'default'; x.box.querySelector('.tip').getAnimations().forEach((a) => a.cancel()); x.fl.style.transition = 'opacity .45s ease'; x.fl.style.opacity = '0';
    window.bl0kzSpiel(x.box, x.sky, () => { if (X !== x) return; x.fl.style.opacity = ''; tipp(); x.box.style.cursor = ''; setTimeout(() => { x.spiel = false; klang(x); }, 350); zeig(400); }); }
  async function wechsel(d) {
    const x = X; if (!x || x.zu || !x.bereit || x.spiel) return; if (x.wechselt) { x.danach = d; return; } const L = szenen(); if (L.length < 2) return; x.wechselt = true; x.nr = (x.nr + d + L.length) % L.length;
    const neu = window.bl0kzSkyMake(x.box, x.fl, L[x.nr].id), alt0 = x.sky, nm = x.box.querySelector('.name'); x.neu = neu; nm.textContent = L[x.nr].name; tipp(); zeig(600); nm.getAnimations().forEach((a) => a.cancel()); nm.animate([{ opacity: 0 }, { opacity: 1, offset: 0.15 }, { opacity: 1, offset: 0.7 }, { opacity: 0 }], { duration: 2200 });
    still(x); for (let i = 0; i < 100 && neu && neu.el.isConnected && !neu.el.classList.contains('an'); i++) await wait(40);
    if (neu && neu.el.isConnected) { await wait(950); x.sky = neu; x.neu = null; klang(x); if (alt0) { alt0.stop(); alt0.el.remove(); } } else x.neu = null;
    x.wechselt = false; const n = x.danach; x.danach = 0; if (n) wechsel(n);
  }
  const taste = (e) => { if (X && X.spiel) return; if (X && window.bl0kzTasten) { window.bl0kzTasten.tastatur(); if (X.tArt !== 'tasten') tipp(); } if (/^(Shift|Control|Alt|Meta)$/.test(e.key)) return; e.preventDefault(); e.stopPropagation(); if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { if (!e.repeat) wechsel(e.key === 'ArrowLeft' ? -1 : 1); return; } if (e.repeat) return; if (/^x$/i.test(e.key) && fahrbar()) spiel(); else zu(); };
  async function zu() {
    const x = X; if (!x || x.zu || !x.bereit || x.spiel) return; x.zu = true; still(x); removeEventListener('keydown', taste, true); removeEventListener('resize', x.rs); x.box.classList.remove('an'); x.box.style.pointerEvents = 'none';
    const o = ort() || x.o, D = 1300, lg = x.box.querySelector('.logo'), st = x.m(); o.el.style.visibility = 'hidden';
    // Das sanfte Schaukeln genau dort übernehmen, wo es gerade steht
    if (lg) { const t = getComputedStyle(lg).transform; if (t && t !== 'none') { const m = new DOMMatrix(t); st.y += m.f; st.x += m.e; st.r = Math.atan2(m.b, m.a) * 180 / Math.PI; } if (x.ruhe) x.ruhe.cancel(); }
    const F = x.fl.animate(flug(st, { x: o.x, y: o.y, s: o.b / x.lw }), { duration: D, fill: 'both' }), S = [x.sky, x.neu].filter(Boolean);
    [x.box.querySelector('.bg'), x.box.querySelector('.name'), x.box.querySelector('.tip')].concat(S.map((q) => q.el)).forEach((e) => { e.animate([{ opacity: getComputedStyle(e).opacity }, { opacity: 0 }], { duration: 600, delay: 80, fill: 'both', easing: 'ease-in-out' }); });
    wait(720).then(() => S.forEach((q) => { q.stop(); q.el.style.display = 'none'; })); // Szene sofort beenden, damit der Rest des Flugs flüssig bleibt
    await F.finished.catch(() => {}); [o.el, x.o.el].forEach((e) => { e.style.visibility = ''; }); // Leisten-Logo steht schon darunter, das fliegende blendet weich weg
    await x.fl.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 220, fill: 'forwards', easing: 'ease-out' }).finished.catch(() => {}); x.box.remove(); X = null; seq = [];
  }
  function lesen() {
    let P = []; try { P = Array.from(navigator.getGamepads ? navigator.getGamepads() : []).filter(Boolean); } catch (e) {} if (!P.length) { clearInterval(iv); iv = null; return; }
    P.forEach((p) => { const v = alt[p.index] || [], n = p.buttons.map((b) => b.pressed); alt[p.index] = n; n.forEach((an, i) => { if (!an || v[i]) return; if (window.bl0kzTasten) window.bl0kzTasten.pad(p); if (X && !X.spiel && window.bl0kzTasten && X.tArt !== window.bl0kzTasten.jetzt()) tipp();
      if (X) { if (X.spiel) return; if (i === L || i === R || i === L3 || i === R3) wechsel(i === L || i === L3 ? -1 : 1); else if (i === 0 && fahrbar()) spiel(); else zu(); return; } if (!frei()) { seq = []; return; } const t = Date.now(); if (t - zuletzt > 2500) seq = []; zuletzt = t; seq.push(i); if (seq.length > 10) seq.shift();
      // B und A dürfen vertauscht sein (je nach Controller anders beschriftet)
      if (seq.length === 10 && CODE.every((c, k) => seq[k] === c) && ((seq[8] === 1 && seq[9] === 0) || (seq[8] === 0 && seq[9] === 1))) { seq = []; auf(); } }); });
  }
  const los = () => { if (!iv) iv = setInterval(lesen, 33); }; // läuft nur, solange ein Controller verbunden ist
  window.bl0kzEgg = { init: (c) => { comp = c; addEventListener('gamepadconnected', los); try { if (Array.from(navigator.getGamepads()).some(Boolean)) los(); } catch (e) {} }, auf: auf, zu: zu, wechsel: wechsel, spiel: spiel, name: () => { try { const s = comp.state, p = (s.profiles || []).find((q) => q.id === s.activePid); return String((p && p.name) || '').slice(0, 24); } catch (e) { return ''; } } };
})();
