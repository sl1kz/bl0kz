/*
 * bl0kz – Gamepad-Anzeige für OBS (und Vorschau in der App).
 * Alle Einstellungen stehen im Link; Tastendrücke und Ein-/Ausblenden kommen live von bl0kz.
 */
(function () {
  'use strict';
  const P = window.PADFORM, B = document.getElementById('b'), Z = document.getElementById('z'); const eingebettet = window.parent !== window;
  let cfg = {}, d3 = null, d2 = null, z = P.lies(null, {}), roh = null, sichtbar = true, demo = false, demoT = 0; const test = {}; const quellen = {}; let zuletzt = '';
  const farbe = (s) => (/^[0-9a-f]{6}$/i.test(s || '') ? '#' + s : '');
  function lies(q) {
    const u = new URLSearchParams(q), an = (k, v) => (u.has(k) ? /^(an|1|ja|true)$/i.test(u.get(k)) : v), c = { id: u.get('id') || '', typ: P.nach[u.get('typ')] ? u.get('typ') : 'ps5', d3: (u.get('ansicht') || '3d') === '3d', haende: an('haende', true), tilt: an('tilt', true), leuchten: an('leuchten', true), schrift: an('beschriftung', true), naegel: an('naegel', false), fnetz: u.get('farben') === 'netz', licht: u.get('licht') !== 'aus', nagellaenge: u.get('nagellaenge') || 'mittel', blick: u.get('blick') || 'oben', modell: (u.get('modell') || '').replace(/[^\w-]/g, ''), eingabe: u.get('eingabe') || 'lokal', farben: {}, map: {} };
    const s = parseFloat(u.get('tiltstaerke')); c.tiltStaerke = isNaN(s) ? 1 : s / 100; const pz = (k) => { const x = parseFloat(u.get(k)); return isNaN(x) ? 1 : Math.max(0, Math.min(4, x / 100)); }; c.leuchtStaerke = pz('leuchtstaerke'); c.leuchtRadius = pz('leuchtradius'); c.leuchtVorn = an('leuchtvorn', false); { const x = parseFloat(u.get('leuchtweich')); c.leuchtWeich = isNaN(x) ? .6 : Math.max(0, Math.min(1, x / 100)); } ['gehaeuse', 'tasten', 'druck', 'haut', 'aermel', 'nagel', 'licht', 'innen'].forEach((k) => { const f = farbe(u.get(k)); if (f) c.farben[k] = f; });
    (u.get('map') || '').split(',').forEach((e) => { const m = /^(\w+)~(.+)$/.exec(e); if (m) c.map[m[1]] = m[2]; }); c.obs = !!window.obsstudio; return c;
  }
  const pakete = {}; const holen = (id) => pakete[id] || (pakete[id] = fetch(/^std-/.test(id) ? 'modelle/' + id.slice(4) + '.json' : 'modell/' + encodeURIComponent(id) + '.json').then((r) => (r.ok ? r.json() : null)).catch(() => null));
  let nr = 0, geladen = {}, eigen = {}, fText = '', kText = '', linkQ = '';
  /** Alle Einstellungen vom sendenden PC (k, im Format des Links). Nummer, Eingabe und der Schalter bleiben die eigenen; ohne gesendete Einstellungen gilt der Link */
  const mitNetz = (c) => { if (!c.fnetz || !kText) return c; const n = lies(kText); return Object.assign(n, { id: c.id, eingabe: c.eingabe, fnetz: true, obs: c.obs }); };
  /** Farben vom sendenden PC übernehmen (Schalter „farben=netz“ im Link); ohne gesendete Farben gelten die eigenen */
  function netzFarben() { if (!cfg.fnetz) return false; const k = roh && typeof roh.k === 'string' ? roh.k : ''; if (k && k !== kText) { kText = k; setTimeout(() => setze(linkQ), 0); return false; } if (kText) return false; const t = roh && roh.f && typeof roh.f === 'object' ? JSON.stringify(roh.f) : ''; if (t === fText) return false; fText = t; const F = {}; if (t) for (const k in roh.f) if (/^#[0-9a-f]{6}$/i.test(roh.f[k])) F[k] = roh.f[k]; cfg.farben = t ? F : eigen; return true; }
  function neuFaerben() { if (cfg.d3 && d3) d3.bauen(cfg, geladen.pk, geladen.hp); else if (!cfg.d3) zweid(); }
  async function setze(q) {
    const alt = cfg; linkQ = q; cfg = lies(q); if (!cfg.fnetz || cfg.eingabe !== alt.eingabe) kText = ''; cfg = mitNetz(cfg); eigen = cfg.farben; fText = ''; const n = ++nr; if (cfg.eingabe !== alt.eingabe) { roh = null; z = P.lies(null, {}); neueEingabe(); }
    if (cfg.d3) {
      let pk = null, hp = null; if (cfg.modell) { const eig = P.modelle.filter((m) => m.id === cfg.modell); if (eig.length && !eig.some((m) => m.typ === cfg.typ)) cfg.typ = eig[0].typ; pk = await holen(cfg.modell); if (n === nr && pk && !eig.length && P.nach[pk.typ]) cfg.typ = pk.typ; } /* das Modell bestimmt, welcher Controller gezeigt wird */ if (cfg.haende) { if (pk && pk.hand) hp = pk.hand; else { const h = await holen('std-hand'); if (h && h.hand) hp = h.hand; } } if (n !== nr) return; geladen = { pk: pk, hp: hp }; netzFarben();
      try { if (!d3) { d3 = window.PAD3D.start(Z); } d3.el.style.display = 'block'; if (d2) { d2.remove(); d2 = null; } d3.bauen(cfg, pk, hp); hinweis(''); } catch (e) { console.error(e); d3 = null; cfg.d3 = false; zweid(); hinweis(''); }
    } else { netzFarben(); zweid(); }
    wecken();
  }
  function hinweis(t) { const h = document.getElementById('h'); h.textContent = t; h.style.display = t ? 'grid' : 'none'; }

  // ---- 2D
  let teile2 = [], sp = [0, 0, 0, 0, 0], sv = [0, 0, 0, 0, 0], v = {}, mem = {}, hd = null, rig = null;
  function zweid() {
    if (d3) d3.el.style.display = 'none'; if (d2) d2.remove(); const t = document.createElement('div'); t.innerHTML = P.svg(cfg.typ, { farben: cfg.farben, schrift: cfg.schrift, haende: cfg.haende, licht: cfg.licht }); d2 = t.firstChild; d2.removeAttribute('width'); d2.removeAttribute('height'); rig = d2.querySelector('[data-rig]'); Z.appendChild(d2); teile2 = []; mem = {}; hd = null;
    const F = P.farben(cfg.typ, cfg.farben); d2.querySelectorAll('[data-k]').forEach((e) => { const k = e.getAttribute('data-k'); const f = e.hasAttribute('data-f') ? e : e.querySelector('[data-f]'); teile2.push({ k: k, e: e, f: f, c: f && f.getAttribute('fill'), stick: /^[lr]s$/.test(k), schulter: /^[lr][12]$/.test(k) && !!f && f.tagName === 'rect', w: -1 }); }); d2.querySelectorAll('[data-l]').forEach((e) => teile2.push({ k: e.getAttribute('data-l'), licht: 1, e: e, w: -1 }));
    if (cfg.leuchten) { // Schein um gedrückte Tasten: runder Farbverlauf unter dem Daumen, auf Wunsch darüber
      const NS = 'http://www.w3.org/2000/svg', G = document.createElementNS(NS, 'g'), vo = d2.querySelector('[data-h=vorn]'), id = 'sch' + Math.random().toString(36).slice(2, 8); G.setAttribute('pointer-events', 'none'); const kern = (1 - cfg.leuchtWeich) * .96, st = (o, a) => '<stop offset="' + o.toFixed(3) + '" stop-color="' + (cfg.farben.druck || P.F0.druck) + '" stop-opacity="' + a + '"/>'; G.innerHTML = '<radialGradient id="' + id + '">' + st(0, 1) + st(kern, 1) + st(kern + (1 - kern) * .5, .45) + st(1, 0) + '</radialGradient>';
      if (cfg.leuchtVorn || !vo) rig.appendChild(G); else vo.parentNode.insertBefore(G, vo); const inv = G.getCTM() && G.getCTM().inverse(); teile2.forEach((e) => { if (e.licht || !e.f || !inv) return; const b = e.f.getBBox(), m = inv.multiply(e.f.getCTM()), x = b.x + b.width / 2, y = b.y + b.height / 2, c = document.createElementNS(NS, 'circle'); c.setAttribute('cx', (m.a * x + m.c * y + m.e).toFixed(3)); c.setAttribute('cy', (m.b * x + m.d * y + m.f).toFixed(3)); c.setAttribute('r', ((Math.max(b.width, b.height) / 2 + .35) * 1.15 * cfg.leuchtRadius).toFixed(3)); c.setAttribute('fill', 'url(#' + id + ')'); c.setAttribute('opacity', 0); G.appendChild(c); e.sch = c; }); }
    if (cfg.haende) {
      const NS = 'http://www.w3.org/2000/svg', H = F.haut, D = P.mix(H, '#8a2a2a', .32); const el = (p, n, a) => { const e = document.createElementNS(NS, n); for (const k in a) e.setAttribute(k, a[k]); p.appendChild(e); return e; }; const hi = d2.querySelector('[data-h=hinten]'), vo = d2.querySelector('[data-h=vorn]'); hd = {};
      ['l', 'r'].forEach((s) => { const g = el(hi, 'g', {}), m = s === 'l' ? 1 : -1; const g1 = el(g, 'g', { transform: 'scale(' + m + ' 1)' }); const st = { fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' };
        el(g1, 'path', Object.assign({ d: 'M-8.7 8.6L-11 14.5', stroke: P.mix(F.aermel, '#ffffff', .1), 'stroke-width': 3.9 }, st)); el(g1, 'path', Object.assign({ d: 'M-8.8 8.8L-11 14.5', stroke: F.aermel, 'stroke-width': 3.5 }, st));
        el(g1, 'path', Object.assign({ d: 'M-7.2 5.2C-7.9 6.2 -8.1 7 -8.4 8.1', stroke: D, 'stroke-width': 3.5 }, st)); el(g1, 'path', Object.assign({ d: 'M-7.2 5.2C-7.9 6.2 -8.1 7 -8.4 8.1', stroke: H, 'stroke-width': 3.2 }, st)); const zf = el(g1, 'g', {}); el(zf, 'path', Object.assign({ d: 'M-7.7 5C-7.7 2.6 -6.9 .6 -4.7 -.15', stroke: D, 'stroke-width': 1.55 }, st)); el(zf, 'path', Object.assign({ d: 'M-7.7 5C-7.7 2.6 -6.9 .6 -4.7 -.15', stroke: H, 'stroke-width': 1.25 }, st));
        const g2 = el(vo, 'g', {}); const a = el(g2, 'path', Object.assign({ stroke: D, 'stroke-width': 2 }, st)), b = el(g2, 'path', Object.assign({ stroke: H, 'stroke-width': 1.7 }, st)), nl = { kurz: .62, mittel: .8, lang: 1.1 }[cfg.nagellaenge] || .8, n = el(g2, 'ellipse', { rx: .47, ry: nl, cy: .5 - nl, fill: F.nagel, visibility: cfg.naegel ? 'visible' : 'hidden' }); if (cfg.naegel) el(zf, 'ellipse', { cx: -4.45, cy: -.32, rx: nl * .8, ry: .36, fill: F.nagel }); hd[s] = { g: g, g2: g2, zf: zf, a: a, b: b, n: n, x: null, y: 0, o: 0, m: m }; });
    }
  }
  function schritt2(dt, zi) {
    let an = false; const k1 = 1 - Math.exp(-dt * 38), k2 = 1 - Math.exp(-dt * 30); for (const k in zi) { const c = v[k] || 0, d = zi[k] - c; if (Math.abs(d) > .002) { v[k] = c + d * k1; an = true; } else v[k] = zi[k]; }
    const F = cfg.farben.druck || P.F0.druck;
    teile2.forEach((e) => { let w; if (e.k === 'ls' || e.k === 'rs') { const s = e.k[0]; w = Math.min(1, Math.max(1.3 * Math.hypot(v[s + 'x'] || 0, v[s + 'y'] || 0), v[s + '3'] || 0)); if (e.stick) { const t = 'translate(' + ((v[s + 'x'] || 0) * .42).toFixed(3) + ' ' + (-(v[s + 'y'] || 0) * .42).toFixed(3) + ')'; if (t !== e.t) { e.t = t; e.e.setAttribute('transform', t); } } } else w = Math.min(1, v[e.k] || 0);
      if (Math.abs(w - e.w) < .004) return; e.w = w; const g = cfg.leuchten ? Math.min(1, w * cfg.leuchtStaerke) : 0; if (e.sch) e.sch.setAttribute('opacity', cfg.leuchten ? Math.min(1, w * .6 * cfg.leuchtStaerke).toFixed(3) : 0); if (e.licht) e.e.setAttribute('opacity', (g * .8).toFixed(3)); else { if (e.f) e.f.setAttribute('fill', g > .01 ? P.mix(e.c, F, g) : e.c); if (!e.stick && !/^(up|down|left|right)$/.test(e.k)) e.e.setAttribute('transform', 'translate(0 ' + (w * (e.schulter ? .22 : .07)).toFixed(3) + ')'); } });
    const st = cfg.tilt ? cfg.tiltStaerke : 0, K = P.kippen(cfg.typ, zi); for (let i = 0; i < 5; i++) { const y = K[i] * st; for (let q = 0; q < 2; q++) { sv[i] += ((y - sp[i]) * 210 - sv[i] * 15) * dt / 2; sp[i] += sv[i] * dt / 2; } if (Math.abs(sv[i]) > 6e-4 || Math.abs(y - sp[i]) > 2e-4) an = true; else { sp[i] = y; sv[i] = 0; } }
    { // Kippen als flache Verzerrung direkt in der Zeichnung (bleibt gestochen scharf)
      const rx = sp[0] * 2.2, ry = sp[1] * 2.2, rz = -sp[2], g = 1 + sp[3] * .12, c = Math.cos(rz) * g, s = Math.sin(rz) * g, kx = Math.cos(ry), ky = Math.cos(rx), sch = rx * ry * .5 + ry * .1, m = [c * kx, s * kx + sch, -s * ky, c * ky], mx = ry * 2.2, my = 4.2; rig.setAttribute('transform', 'matrix(' + m.map((x) => x.toFixed(5)).join(' ') + ' ' + (mx - m[2] * my).toFixed(4) + ' ' + (my + rx * 2.2 - sp[4] * 2.5 - m[3] * my).toFixed(4) + ')'); }
    if (hd) { const d = P.daumen(cfg.typ, zi, mem), mi = P.nach[cfg.typ].mittelhand; [['l', d.l, v.l1, v.l2], ['r', d.r, v.r1, v.r2]].forEach((q) => { const h = hd[q[0]], m = q[1]; const mh = mi && q[0] === 'l' && m.x > -2, o = mh ? 3.9 : 0, u = mh ? 2.6 : 0; if (h.x == null) { h.x = m.x; h.y = m.y; h.o = o; h.u = u; } const dx = m.x - h.x, dy = m.y - h.y, dq = o - h.o; if (Math.abs(dx) + Math.abs(dy) + Math.abs(dq) + Math.abs(u - h.u) > .004) an = true; h.u += (u - h.u) * k2 * .5; h.x += dx * k2; h.y += dy * k2; h.o += dq * k2 * .5; const s = -h.m; const bx = s * 7.5 + h.o, by = 6.7 + h.u, x = h.x, y = -h.y; const L = Math.hypot(x - bx, y - by), f = Math.max(0, 1 - L / 8) * 2.6 + .5; const nx = -(y - by) / (L || 1) * -s, ny = (x - bx) / (L || 1) * -s; const cx = (bx + x) / 2 + nx * f * .8 , cy = (by + y) / 2 + ny * f * .8; const p = 'M' + bx.toFixed(2) + ' ' + by + 'Q' + cx.toFixed(2) + ' ' + cy.toFixed(2) + ' ' + x.toFixed(2) + ' ' + y.toFixed(2); h.a.setAttribute('d', p); h.b.setAttribute('d', p); const w = Math.atan2(y - cy, x - cx); h.n.setAttribute('transform', 'translate(' + (x + Math.cos(w) * .22).toFixed(2) + ' ' + (y + Math.sin(w) * .22).toFixed(2) + ') rotate(' + (w * 57.3 + 90).toFixed(1) + ')'); h.g.setAttribute('transform', 'translate(' + h.o.toFixed(2) + ' ' + h.u.toFixed(2) + ')'); h.zf.setAttribute('transform', 'translate(0 ' + (Math.max(q[2] || 0, q[3] || 0) * .28).toFixed(3) + ')'); }); }
    return an;
  }

  // ---- Eingabe: „lokal“ = der zuletzt benutzte Controller an diesem PC, „lokal-2“ = der zweite, „netz-<PC>-1“ = anderer PC
  function passt(m) { const e = /^(lokal|netz-(.+?))(?:-(s?)(\d+))?$/.exec(cfg.eingabe); if (!e) return false; const q = e[2] || 'lokal'; if (m.q !== q) return false; return !e[4] ? true : e[3] ? m.s === +e[4] : m.n === +e[4] - 1; }
  const ruhig = (m) => !(m.b || []).some((x) => x > .3) && !(m.a || []).slice(0, 4).some((x) => Math.abs(x) > .4);
  function neueEingabe() { zuletzt = ''; for (const k in quellen) if (!quellen[k].weg && passt(quellen[k])) { eingabe(quellen[k]); break; } }
  function eingabe(m) { const k = m.q + '/' + m.n; if (m.weg && m.s == null && quellen[k]) m.s = quellen[k].s; quellen[k] = m; if (!passt(m)) { if (zuletzt === k) { zuletzt = ''; roh = null; neueEingabe(); wecken(); } return; } if (zuletzt && zuletzt !== k && !(roh && roh.weg)) { if (ruhig(m)) return; } zuletzt = k; roh = m; if (netzFarben()) neuFaerben(); wecken(); }
  function verbinden() {
    if (!/^http/.test(location.protocol)) { direkt(); return; } let s; try { s = new WebSocket('ws://' + location.host + '/ws?id=' + encodeURIComponent(cfg.id || '')); } catch (e) { setTimeout(verbinden, 2000); return; }
    let da = false; s.onmessage = (e) => { let m; try { m = JSON.parse(e.data); } catch (x) { return; } da = true; if (m.t === 'e') eingabe(m); else if (m.t === 's' && m.id === cfg.id && !eingebettet) zeigen(m.an, m.art, m.ms); };
    s.onclose = () => { for (const k in quellen) delete quellen[k]; roh = null; wecken(); if (!da && !verbinden.war && /localhost|127\.0/.test(location.host) && location.port !== '47890') { direkt(); return; } setTimeout(verbinden, 1500); }; s.onopen = () => { verbinden.war = true; };
  }
  function direkt() { setInterval(() => { for (const g of navigator.getGamepads ? navigator.getGamepads() : []) if (g) eingabe({ q: 'lokal', n: g.index, b: g.buttons.map((x) => x.value), a: Array.from(g.axes) }); }, 16); }

  // ---- Ein- und Ausblenden
  const VON = { Blende: '', 'Von unten': 'translateY(110%)', 'Von oben': 'translateY(-110%)', 'Von links': 'translateX(-110%)', 'Von rechts': 'translateX(110%)', Zoom: 'scale(.2)', Umdrehen: 'perspective(1200px) rotateY(90deg)', Hart: '' };
  let anim = null;
  function zeigen(an, art, ms) { if (an === sichtbar && !anim) { B.classList.toggle('aus', !an); return; } sichtbar = an; if (anim) { anim.onfinish = null; anim.cancel(); anim = null; } B.classList.remove('aus'); ms = ms == null ? 400 : +ms; if (!ms || art === 'Hart') { B.classList.toggle('aus', !an); if (an) wecken(); return; } const w = VON[art] || '', schub = /^Von/.test(art || ''); const da = { transform: 'none', opacity: 1 }, weg = { transform: w || 'none', opacity: schub ? 1 : 0 }; anim = B.animate(an ? [weg, da] : [da, weg], { duration: ms, easing: an ? 'cubic-bezier(.16,1,.3,1)' : 'cubic-bezier(.6,0,.85,.3)', fill: 'both' }); anim.onfinish = () => { anim.cancel(); anim = null; B.classList.toggle('aus', !sichtbar); }; if (an) wecken(); }

  // ---- Vorschau in der App (nur vom umgebenden Fenster)
  if (eingebettet) addEventListener('message', (e) => { if (e.source !== window.parent) return; const m = e.data || {}; if (m.pad === 'cfg') setze(m.q); else if (m.pad === 'test') { test[m.k] = m.an; if (!m.an) delete test[m.k]; wecken(); } else if (m.pad === 'demo') { demo = !!m.an; demoT = performance.now(); wecken(); } else if (m.pad === 'zeigen') zeigen(m.an, m.art, m.ms); });
  function demoZustand(t) { const s = t / 1000, o = {}; const L = P.tasten(cfg.typ).map((x) => x.k).filter((k) => !/^[lr][xy3]$/.test(k)); const stick = P.nach[cfg.typ].teile.some((e) => e.a === 'stick'); const i = Math.floor(s / .55) % (L.length + (stick ? 6 : 0)); if (i < L.length) { if (s / .55 % 1 < .72) o[L[i]] = 1; } else { const a = s * 5; o.lx = Math.cos(a); o.ly = Math.sin(a); o.rx = Math.cos(-a); o.ry = Math.sin(-a); } return o; }

  // ---- Bildschleife: läuft nur, solange sich etwas bewegt
  let laeuft = false, letzt = 0, steht = false; function wecken() { if (!laeuft) { laeuft = true; letzt = performance.now(); requestAnimationFrame(bild); } }
  function bild(t) {
    if (steht) return;
    const dt = Math.min(.05, Math.max(.001, (t - letzt) / 1000)); letzt = t; z = P.lies(roh && !roh.weg ? roh : null, cfg.map); if (demo) Object.assign(z, demoZustand(t - demoT)); for (const k in test) z[k] = test[k] === true ? 1 : test[k];
    let an = false; if (sichtbar || anim) { if (cfg.d3 && d3) an = d3.schritt(dt, z); else if (d2) an = schritt2(dt, z); } if (an || demo) requestAnimationFrame(bild); else laeuft = false;
  }
  addEventListener('resize', wecken);
  window.PADTEST = { z: (o, halt) => { for (const k in test) delete test[k]; Object.assign(test, o); if (halt) { steht = true; laeuft = true; } for (let i = 0; i < 90; i++) { z = Object.assign(P.lies(null, {}), o); if (cfg.d3) d3.schritt(.02, z, true); else schritt2(.02, z); } if (cfg.d3) { d3.neu(); d3.schritt(.001, z); } }, zeigen: zeigen };
  setze(location.search).then(verbinden);
})();
