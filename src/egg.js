/*
 * Kleines Geheimnis: Konami-Code (hoch hoch runter runter links rechts links rechts B A) auf einem verbundenen Controller,
 * nur auf der Seite „Home“. Das Logo fliegt aus der linken Leiste in die Mitte, dahinter läuft eine zufällige Startszene
 * als Endlosschleife. Beenden: beliebige Taste am Controller, Klick oder Taste auf der Tastatur.
 */
(function () {
  'use strict';
  const U = 12, D = 13, L = 14, R = 15; // Steuerkreuz (Standard-Belegung)
  const CODE = [U, U, D, D, L, R, L, R];
  let comp = null, iv = null, seq = [], alt = {}, X = null, zuletzt = 0;
  const css = '#b0egg{position:fixed;inset:0;z-index:2147482000;overflow:hidden;cursor:pointer}#b0egg .bg{position:absolute;inset:0;background:#0b0820;opacity:0}#b0egg .sky{position:absolute;inset:0;width:100%;height:100%;opacity:0;transition:opacity .9s ease}#b0egg .sky.an{opacity:1}#b0egg .fl{position:absolute;left:0;top:0;will-change:transform}#b0egg .logo{display:flex;position:relative}#b0egg .logo svg{display:block;width:auto}#b0egg .logo .lg{position:absolute;left:0;top:0;pointer-events:none;overflow:visible;mix-blend-mode:screen;opacity:0;transition:opacity .8s ease .5s}#b0egg.an .logo .lg1{filter:blur(7px);opacity:.9}#b0egg.an .logo .lg2{filter:blur(26px);opacity:.6}#b0egg .tip{position:absolute;left:0;right:0;bottom:26px;text-align:center;font:600 12.5px Inter,sans-serif;color:#d9d3ff;opacity:0;text-shadow:0 1px 6px #000}';
  const frei = () => { const s = comp && comp.state; return !!s && s.view === 'dash' && !s.editorOpen && !s.setup && !document.getElementById('boot') && !document.querySelector('[role="dialog"]'); };
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  // Flug zwischen Leiste und Mitte: kurz ausholen, Bogen, weich ankommen
  const flug = (a, b) => { const K = [], dx = b.x - a.x, dy = b.y - a.y; for (let i = 0; i <= 40; i++) { const u = i / 40, w = u < 0.16 ? -0.035 * Math.sin(u / 0.16 * Math.PI) : 0, v = Math.max(0, (u - 0.1) / 0.9), q = v * v * (3 - 2 * v), z = Math.sin(Math.PI * q), s = a.s + (b.s - a.s) * q; K.push({ transform: 'translate(' + (a.x + dx * (q + w)).toFixed(1) + 'px,' + (a.y + dy * (q + w) - z * 60).toFixed(1) + 'px) rotate(' + (z * (dx > 0 ? 9 : -9)).toFixed(2) + 'deg) scale(' + (s * (1 + z * 0.12)).toFixed(4) + ') translate(-50%,-50%)' }); } return K; };
  const ort = () => { const li = document.querySelector('.rail img'); if (!li || !li.offsetWidth) return null; const r = li.getBoundingClientRect(); return { el: li, x: r.left + r.width / 2, y: r.top + r.height / 2, b: r.width }; };
  async function auf() {
    if (X || !window.bl0kzLogo || !window.bl0kzSkyMake) return; const o = ort(); if (!o) return;
    const box = document.createElement('div'); box.id = 'b0egg'; box.innerHTML = '<style>' + css + '</style><div class="bg"></div>' + window.bl0kzLogo.defs + '<div class="fl">' + window.bl0kzLogo.logo + '</div><div class="tip">Beliebige Taste zum Beenden</div>';
    document.body.appendChild(box); const fl = box.querySelector('.fl'), lw = fl.offsetWidth || 1; X = { box, fl, o, lw, zu: false, bereit: false };
    X.sky = window.bl0kzSkyMake(box, box.querySelector('.fl')); o.el.style.visibility = 'hidden';
    const m = () => ({ x: innerWidth / 2, y: innerHeight * 0.46, s: 1 }); X.m = m; box.querySelector('.bg').animate([{ opacity: 0 }, { opacity: 1 }], { duration: 500, fill: 'forwards' });
    fl.animate(flug({ x: o.x, y: o.y, s: o.b / lw }, m()), { duration: 1150, fill: 'both' }); requestAnimationFrame(() => box.classList.add('an'));
    X.rs = () => { if (X && !X.zu) { const p = m(); fl.getAnimations().forEach((a) => a.cancel()); fl.style.transform = 'translate(' + p.x + 'px,' + p.y + 'px) translate(-50%,-50%)'; } }; addEventListener('resize', X.rs);
    box.addEventListener('click', zu); addEventListener('keydown', taste, true);
    box.querySelector('.tip').animate([{ opacity: 0 }, { opacity: 0.85, offset: 0.2 }, { opacity: 0.85, offset: 0.75 }, { opacity: 0 }], { duration: 5000, delay: 1300, fill: 'both' });
    await wait(1200); if (X && !X.zu) { X.bereit = true; const lg = box.querySelector('.logo'); if (lg) lg.animate([{ transform: 'translateY(0) rotate(0deg)' }, { transform: 'translateY(-5px) rotate(.9deg)' }, { transform: 'translateY(0) rotate(0deg)' }, { transform: 'translateY(4px) rotate(-.9deg)' }, { transform: 'translateY(0) rotate(0deg)' }], { duration: 5200, iterations: Infinity, easing: 'ease-in-out' }); }
  }
  const taste = (e) => { if (/^(Shift|Control|Alt|Meta)$/.test(e.key)) return; e.preventDefault(); e.stopPropagation(); zu(); };
  async function zu() {
    const x = X; if (!x || x.zu || !x.bereit) return; x.zu = true; removeEventListener('keydown', taste, true); removeEventListener('resize', x.rs); x.box.classList.remove('an'); x.box.style.pointerEvents = 'none';
    const o = ort() || x.o; o.el.style.visibility = 'hidden'; x.fl.animate(flug(x.m(), { x: o.x, y: o.y, s: o.b / x.lw }), { duration: 1000, fill: 'both' }); [x.box.querySelector('.bg'), x.sky && x.sky.el].forEach((e) => { if (e) e.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 650, delay: 200, fill: 'both' }); });
    await wait(1010); [o.el, x.o.el].forEach((e) => { e.style.visibility = ''; }); if (x.sky) x.sky.stop(); x.box.remove(); X = null; seq = [];
  }
  function lesen() {
    let P = []; try { P = Array.from(navigator.getGamepads ? navigator.getGamepads() : []).filter(Boolean); } catch (e) {} if (!P.length) { clearInterval(iv); iv = null; return; }
    P.forEach((p) => { const v = alt[p.index] || [], n = p.buttons.map((b) => b.pressed); alt[p.index] = n; n.forEach((an, i) => { if (!an || v[i]) return;
      if (X) { zu(); return; } if (!frei()) { seq = []; return; } const t = Date.now(); if (t - zuletzt > 2500) seq = []; zuletzt = t; seq.push(i); if (seq.length > 10) seq.shift();
      // B und A dürfen vertauscht sein (je nach Controller anders beschriftet)
      if (seq.length === 10 && CODE.every((c, k) => seq[k] === c) && ((seq[8] === 1 && seq[9] === 0) || (seq[8] === 0 && seq[9] === 1))) { seq = []; auf(); } }); });
  }
  const los = () => { if (!iv) iv = setInterval(lesen, 33); }; // läuft nur, solange ein Controller verbunden ist
  window.bl0kzEgg = { init: (c) => { comp = c; addEventListener('gamepadconnected', los); try { if (Array.from(navigator.getGamepads()).some(Boolean)) los(); } catch (e) {} }, auf: auf, zu: zu };
})();
