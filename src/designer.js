/* bl0kz – Designer für den Streamplan-Export (Story 9:16, Beitrag 4:5, Quadrat 1:1)
   Die Vorschau und das fertige Bild werden mit derselben Zeichen-Funktion gemalt – so sieht das Bild genau so aus wie die Vorschau.
   Aufruf: window.BL0KZ_Designer.open({ days, week, imgs, design, covers, onDesign, onImg, onSave, onClose }) */
(function () {
  'use strict';
  const FONTS = ['Montserrat', 'Inter', 'Arial', 'Arial Black', 'Impact', 'Segoe UI', 'Bahnschrift', 'Trebuchet MS', 'Verdana', 'Georgia', 'Times New Roman', 'Courier New', 'Comic Sans MS'];
  const FMT = { '9:16': { w: 360, h: 640, ex: 1080, ey: 1920, safe: 127 / 1456 }, '4:5': { w: 360, h: 450, ex: 1080, ey: 1350, safe: 0 }, '1:1': { w: 360, h: 360, ex: 1080, ey: 1080, safe: 0 } };
  const DEF = { fmt: '9:16', ht: 'STREAMPLAN', hf: 'Montserrat', hc: '#ffffff', hal: 'left', ds: 'long', bf: 'Inter', bc: '#ffffff', ac: '#ff0082', kc: '#0c0720', kw: 320, dim: 30, auto: true };
  const SW = { hc: ['#ffffff', '#ffd28a', '#ff0082', '#3ad17a', '#00e5ff', '#171230'], bc: ['#ffffff', '#ffd28a', '#e9e3ff', '#3ad17a', '#00e5ff', '#171230'], ac: ['#ff0082', '#6a4cff', '#3ad17a', '#ff8c1a', '#00b7ff', '#ffffff'], kc: ['#0c0720', '#1b2a6b', '#3a0b2e', '#0f3d2e', '#2a2a2a', '#ffffff'] };
  const KEYS = ['T', 'L', 'd0', 'd1', 'd2', 'd3', 'd4', 'd5', 'd6'];
  const SIDE = 20, GAP = 8, ROW = 34, PAD = 8;
  let cur = null;

  const isD = (k) => k[0] === 'd';
  const dn = (k) => +k.slice(1);
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const q = (el, s) => el.querySelector(s);

  function weekText(week, style) {
    const a = new Date(week.mon); const b = new Date(week.mon); b.setDate(b.getDate() + 6);
    const mo = (d, l) => d.toLocaleDateString('de-DE', { month: l });
    const z = (n) => String(n).padStart(2, '0');
    const long = a.getMonth() === b.getMonth() ? a.getDate() + '. – ' + b.getDate() + '. ' + mo(a, 'long') : a.getDate() + '. ' + mo(a, 'short') + ' – ' + b.getDate() + '. ' + mo(b, 'short');
    const short = z(a.getDate()) + '.' + z(a.getMonth() + 1) + '. – ' + z(b.getDate()) + '.' + z(b.getMonth() + 1) + '.';
    if (style === 'none') return '';
    if (style === 'short') return short;
    if (style === 'kw') return 'KW ' + week.kw;
    if (style === 'kwlong') return 'KW ' + week.kw + ' · ' + long;
    return long;
  }
  const dayLabel = (d) => (d.name + ' ' + d.d + '.' + d.m + '.').toUpperCase();

  function rrect(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
  function fit(c, t, maxW) { if (c.measureText(t).width <= maxW) return t; let s = t; while (s.length > 1 && c.measureText(s + '…').width > maxW) s = s.slice(0, -1); return s + '…'; }
  const ff = (f) => "'" + f + "', Montserrat, Inter, sans-serif";

  /* ---------- Zustand ---------- */
  function mk(o) {
    const D = o.design || {};
    const S = { o: o, cfg: Object.assign({}, DEF, D.cfg || {}), B: JSON.parse(JSON.stringify(D.B || {})), sel: null, tab: 'img', imgs: Object.assign({}, o.imgs || {}), pics: {}, drag: null, guides: [], note: '', showSafe: false };
    return S;
  }
  const fm = (S) => FMT[S.cfg.fmt] || FMT['9:16'];
  const TOP = (S) => fm(S).h * fm(S).safe;
  const BOT = (S) => fm(S).h - fm(S).h * fm(S).safe;
  const rowsOf = (S, k) => { const d = S.o.days[dn(k)]; return Math.max(1, d && d.segs ? d.segs.length : 0); };
  const Wk = (S, k) => (k === 'L' ? 50 : k === 'T' ? (S.cfg.hal === 'center' ? S.cfg.kw : S.cfg.kw - 58) : S.cfg.kw);
  const Hk = (S, k) => (k === 'L' ? 50 : k === 'T' ? 28 + (S.cfg.ds === 'none' ? 0 : 16) : PAD * 2 + ROW * rowsOf(S, k));
  function bset(S) { const f = S.cfg.fmt; S.B[f] = S.B[f] || {}; return S.B[f]; }

  function auto(S) {
    const F = fm(S), B = bset(S), top = TOP(S) + 6, bot = BOT(S) - 6; const al = S.cfg.hal;
    const lg = { left: [SIDE, top], center: [(360 - 50) / 2, top], right: [360 - SIDE - 50, top] }[al];
    const tt = { left: [SIDE + 58, top + 2], center: [(360 - S.cfg.kw) / 2, top + 54], right: [SIDE, top + 2] }[al];
    const hdr = (al === 'center' ? 54 : 0) + Math.max(50, Hk(S, 'T') + 4);
    const dTop = top + hdr + 10; const ds = KEYS.filter(isD); const sum = ds.reduce((a, k) => a + Hk(S, k), 0);
    const avail = bot - dTop; const s = Math.min(1, avail / (sum + GAP * 6)); const gp = s < 1 ? GAP * s : Math.min(16, (avail - sum) / 6);
    let y = dTop; const x0 = (360 - S.cfg.kw) / 2;
    ds.forEach((k) => { const hs = Hk(S, k) * s; B[k] = { x: x0, y: y - (Hk(S, k) - hs) / 2, r: 0, s: s }; y += hs + gp; });
    B.L = { x: lg[0], y: lg[1], r: 0, s: 1 }; B.T = { x: tt[0], y: tt[1], r: 0, s: 1 };
    S.cfg.auto = true;
  }
  function ensure(S) { const B = bset(S); if (S.cfg.auto || KEYS.some((k) => !B[k])) auto(S); }

  const geom = (S, k) => { const b = bset(S)[k]; return { cx: b.x + Wk(S, k) / 2, cy: b.y + Hk(S, k) / 2, w: Wk(S, k) * b.s, h: Hk(S, k) * b.s }; };
  function bbox(S, k) { const g = geom(S, k), r = bset(S)[k].r * Math.PI / 180; const bw = Math.abs(g.w * Math.cos(r)) + Math.abs(g.h * Math.sin(r)), bh = Math.abs(g.w * Math.sin(r)) + Math.abs(g.h * Math.cos(r)); return { t: g.cy - bh / 2, b: g.cy + bh / 2, l: g.cx - bw / 2, r: g.cx + bw / 2 }; }
  const outside = (S, k) => { const b = bbox(S, k); return b.t < TOP(S) - 0.5 || b.b > BOT(S) + 0.5 || b.l < SIDE - 0.5 || b.r > 360 - SIDE + 0.5; };

  /* ---------- Bilder ---------- */
  function pic(S, src, cb) {
    if (!src) return null; const P = S.pics; if (P[src]) return P[src].ok ? P[src].img : null;
    const img = new Image(); P[src] = { img: img, ok: false }; if (!/^data:/.test(src)) img.crossOrigin = 'anonymous';
    img.onload = () => { P[src].ok = true; cb && cb(); }; img.onerror = () => { P[src].ok = false; };
    img.src = src; return null;
  }

  /* ---------- Zeichnen (Vorschau und Export) ---------- */
  function drawCover(c, img, x, y, w, h) { const r = Math.max(w / img.width, h / img.height); const iw = img.width * r, ih = img.height * r; c.drawImage(img, x + (w - iw) / 2, y + (h - ih) / 2, iw, ih); }
  function drawDay(S, c, k) {
    const cfg = S.cfg, W = Wk(S, k), H = Hk(S, k), d = S.o.days[dn(k)]; const redraw = S.redraw;
    c.save(); rrect(c, 0, 0, W, H, 12); c.globalAlpha = 0.68; c.fillStyle = cfg.kc; c.fill(); c.globalAlpha = 1; c.lineWidth = 1; c.strokeStyle = 'rgba(255,255,255,.18)'; c.stroke(); c.restore();
    // Tag-Feld
    rrect(c, 10, PAD + 7, 68, 20, 10); c.fillStyle = cfg.ac; c.fill();
    c.fillStyle = '#fff'; c.font = '900 10.5px ' + ff(cfg.bf); c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(dayLabel(d), 44, PAD + 17.5); c.textAlign = 'left';
    const x0 = 88; const segs = d.segs || [];
    if (!segs.length) { c.globalAlpha = 0.8; c.fillStyle = cfg.bc; c.font = '500 12px ' + ff(cfg.bf); c.fillText('Frei', x0, PAD + ROW / 2); c.globalAlpha = 1; return; }
    c.font = '800 13px ' + ff(cfg.bf); const tw = Math.max.apply(null, segs.map((s) => c.measureText(s.open ? 'ab ' + s.time : s.time).width)) + 8;
    segs.forEach((s, i) => {
      const cy = PAD + ROW * i + ROW / 2;
      c.fillStyle = cfg.bc; c.font = '800 13px ' + ff(cfg.bf); c.fillText(s.open ? 'ab ' + s.time : s.time, x0, cy);
      const cx = x0 + tw; rrect(c, cx, cy - 11, 16, 22, 3);
      const im = s.img ? pic(S, s.img, redraw) : null;
      if (im) { c.save(); c.clip(); drawCover(c, im, cx, cy - 11, 16, 22); c.restore(); } else { c.fillStyle = 'rgba(255,255,255,.18)'; c.fill(); }
      c.fillStyle = cfg.bc; c.font = '700 12px ' + ff(cfg.bf); c.fillText(fit(c, s.cat || s.title || 'Stream', W - 10 - (cx + 24)), cx + 24, cy);
    });
  }
  function drawHead(S, c) {
    const cfg = S.cfg, W = Wk(S, 'T'), al = cfg.hal; const x = al === 'center' ? W / 2 : al === 'right' ? W : 0;
    c.textAlign = al; c.textBaseline = 'alphabetic'; c.fillStyle = cfg.hc; c.font = '900 25px ' + ff(cfg.hf); c.fillText(fit(c, cfg.ht || ' ', W), x, 23);
    const dt = weekText(S.o.week, cfg.ds); if (dt) { c.globalAlpha = 0.9; c.font = '700 12px ' + ff(cfg.bf); c.fillText(dt, x, 40); c.globalAlpha = 1; }
    c.textAlign = 'left';
  }
  function drawLogo(S, c) { const im = pic(S, S.imgs.logo, S.redraw); rrect(c, 0, 0, 50, 50, 11); if (im) { c.save(); c.clip(); drawCover(c, im, 0, 0, 50, 50); c.restore(); } else { c.fillStyle = '#0e0a20'; c.fill(); c.fillStyle = '#fff'; c.font = '900 15px ' + ff('Montserrat'); c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('LOGO', 25, 25); c.textAlign = 'left'; } }
  function draw(S, c, k, ui) {
    const F = fm(S), B = bset(S);
    c.save(); c.scale(k, k);
    const bg = pic(S, S.imgs.bg, S.redraw);
    if (bg) drawCover(c, bg, 0, 0, F.w, F.h); else { const g = c.createLinearGradient(0, 0, 0, F.h); g.addColorStop(0, '#1b0f4a'); g.addColorStop(0.55, '#8a2b8f'); g.addColorStop(1, '#ff7a45'); c.fillStyle = g; c.fillRect(0, 0, F.w, F.h); }
    c.fillStyle = 'rgba(8,4,24,' + (S.cfg.dim / 100) + ')'; c.fillRect(0, 0, F.w, F.h);
    ['T', 'L'].concat(KEYS.filter(isD)).forEach((key) => {
      const b = B[key]; if (!b) return; const w = Wk(S, key), h = Hk(S, key);
      c.save(); c.translate(b.x + w / 2, b.y + h / 2); c.rotate(b.r * Math.PI / 180); c.scale(b.s, b.s); c.translate(-w / 2, -h / 2);
      if (key === 'T') drawHead(S, c); else if (key === 'L') drawLogo(S, c); else drawDay(S, c, key);
      if (ui && isD(key) && outside(S, key)) { rrect(c, 0, 0, w, h, 12); c.lineWidth = 2 / b.s; c.strokeStyle = '#ffb86b'; c.stroke(); }
      c.restore();
    });
    if (ui) drawUi(S, c);
    c.restore();
  }
  function handles(S, k) {
    const g = geom(S, k), b = bset(S)[k], r = b.r * Math.PI / 180, cs = Math.cos(r), sn = Math.sin(r);
    const P = (lx, ly) => [g.cx + lx * cs - ly * sn, g.cy + lx * sn + ly * cs];
    const hw = g.w / 2 + 3, hh = g.h / 2 + 3;
    return { corners: [P(-hw, -hh), P(hw, -hh), P(hw, hh), P(-hw, hh)], rot: P(0, -hh - 26), top: P(0, -hh) };
  }
  function drawUi(S, c) {
    const F = fm(S);
    if (S.drag || S.showSafe || KEYS.some((k) => outside(S, k))) {
      if (F.safe) {
        const hatch = 'rgba(0,0,0,.40)'; c.fillStyle = hatch; c.fillRect(0, 0, F.w, TOP(S)); c.fillRect(0, BOT(S), F.w, F.h - BOT(S));
        c.setLineDash([5, 4]); c.strokeStyle = 'rgba(255,210,138,.95)'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(0, TOP(S)); c.lineTo(F.w, TOP(S)); c.moveTo(0, BOT(S)); c.lineTo(F.w, BOT(S)); c.stroke(); c.setLineDash([]);
        c.fillStyle = 'rgba(255,255,255,.55)'; c.font = '700 10px Inter, sans-serif'; c.textBaseline = 'middle'; c.fillText('hier liegt Instagram', 12, TOP(S) / 2); c.fillText('hier liegt Instagram', 12, BOT(S) + (F.h - BOT(S)) / 2);
      }
    }
    S.guides.forEach((g) => { c.strokeStyle = g.c; c.lineWidth = 1.2; if (g.dash) c.setLineDash([4, 4]); c.beginPath(); if (g.h) { c.moveTo(0, g.v); c.lineTo(F.w, g.v); } else { c.moveTo(g.v, 0); c.lineTo(g.v, F.h); } c.stroke(); c.setLineDash([]); });
    const k = S.sel; if (!k || !bset(S)[k]) return; const H = handles(S, k); const o = outside(S, k); const col = o ? '#ffb86b' : '#ffffff';
    c.strokeStyle = col; c.lineWidth = 1.3; c.setLineDash([4, 3]); c.beginPath(); H.corners.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); c.closePath(); c.stroke(); c.setLineDash([]);
    c.beginPath(); c.moveTo(H.top[0], H.top[1]); c.lineTo(H.rot[0], H.rot[1]); c.stroke();
    c.fillStyle = col; H.corners.forEach((p) => { c.fillRect(p[0] - 5, p[1] - 5, 10, 10); });
    c.beginPath(); c.arc(H.rot[0], H.rot[1], 9, 0, 7); c.fill(); c.fillStyle = '#171230'; c.font = '900 12px Inter, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('↻', H.rot[0], H.rot[1] + 0.5); c.textAlign = 'left';
    const note = S.note || (o ? 'außerhalb des Bereichs' : ''); if (note) { const bb = bbox(S, k); const tx = clamp((bb.l + bb.r) / 2, 60, F.w - 60), ty = Math.min(F.h - 14, bb.b + 20); c.font = '800 10.5px Inter, sans-serif'; const w = c.measureText(note).width + 16; rrect(c, tx - w / 2, ty - 9, w, 18, 9); c.fillStyle = o && !S.note ? '#ffb86b' : '#ffffff'; c.fill(); c.fillStyle = '#171230'; c.textAlign = 'center'; c.fillText(note, tx, ty + 0.5); c.textAlign = 'left'; }
  }

  /* ---------- Bedienung ---------- */
  function hit(S, px, py) {
    const B = bset(S); const order = ['T', 'L'].concat(KEYS.filter(isD)).reverse(); const sel = S.sel; if (sel && order.indexOf(sel) >= 0) { order.splice(order.indexOf(sel), 1); order.unshift(sel); }
    for (const k of order) { const b = B[k]; if (!b) continue; const g = geom(S, k), r = -b.r * Math.PI / 180; const dx = px - g.cx, dy = py - g.cy; const lx = dx * Math.cos(r) - dy * Math.sin(r), ly = dx * Math.sin(r) + dy * Math.cos(r); if (Math.abs(lx) <= g.w / 2 && Math.abs(ly) <= g.h / 2) return k; }
    return null;
  }
  function snapMove(S, k, nx, ny) {
    const b = bset(S)[k], w = Wk(S, k) * b.s, h = Hk(S, k) * b.s, cx = nx + Wk(S, k) / 2, cy = ny + Hk(S, k) / 2; const F = fm(S);
    const tx = [[F.w / 2, 1], [SIDE, 0], [F.w - SIDE, 0]], ty = [[F.h / 2, 1], [TOP(S), 0], [BOT(S), 0]];
    KEYS.forEach((o) => { if (o !== k) { const g = geom(S, o); tx.push([g.cx - g.w / 2, 0], [g.cx, 0], [g.cx + g.w / 2, 0]); ty.push([g.cy - g.h / 2, 0], [g.cy, 0], [g.cy + g.h / 2, 0]); } });
    const best = (refs, tg) => { let bd = 1e9, res = null; refs.forEach((r) => tg.forEach((t) => { const dd = t[0] - r; if (Math.abs(dd) < Math.abs(bd) && Math.abs(dd) <= 6) { bd = dd; res = t; } })); return res ? { d: bd, t: res } : null; };
    const sx = best([cx - w / 2, cx, cx + w / 2], tx), sy = best([cy - h / 2, cy, cy + h / 2], ty); S.guides = [];
    if (sx) { nx += sx.d; S.guides.push({ v: sx.t[0], h: false, c: sx.t[1] ? '#00e5ff' : '#ff4fa8' }); } if (sy) { ny += sy.d; S.guides.push({ v: sy.t[0], h: true, c: sy.t[1] ? '#00e5ff' : '#ff4fa8' }); }
    return [nx, ny, !!sx && !!sy];
  }
  function save(S) { clearTimeout(S._t); S._t = setTimeout(() => { S.o.onDesign && S.o.onDesign({ cfg: S.cfg, B: S.B }); }, 250); }

  function open(o) {
    close();
    const S = mk(o); cur = S; ensure(S);
    const root = document.createElement('div'); S.root = root; root.id = 'blDesigner';
    root.style.cssText = 'position:fixed;inset:0;z-index:9000;background:rgba(8,5,22,.82);display:flex;padding:16px;overflow:auto;font-family:Inter,sans-serif;color:#ecebff';
    root.innerHTML = html(S); document.body.appendChild(root);
    const cv = q(root, '#dsCv'); S.cv = cv; S.c = cv.getContext('2d'); S.redraw = () => paint(S);
    root.addEventListener('mousedown', (e) => { if (e.target === root) close(); });
    wire(S); fit2(S); controls(S);
    const fl = ['900 25px ' + ff(S.cfg.hf), '700 12px ' + ff(S.cfg.bf)]; Promise.all(fl.map((f) => (document.fonts && document.fonts.load ? document.fonts.load(f).catch(() => {}) : null))).then(() => paint(S));
    paint(S);
  }
  function close() { if (!cur) return; const S = cur; cur = null; clearTimeout(S._t); S.o.onDesign && S.o.onDesign({ cfg: S.cfg, B: S.B }); if (S.root.parentNode) S.root.parentNode.removeChild(S.root); S.o.onClose && S.o.onClose(); }

  function fit2(S) { const F = fm(S), cv = S.cv; cv.style.width = F.w + 'px'; cv.style.height = F.h + 'px'; cv.width = F.w * 2; cv.height = F.h * 2; }
  function paint(S) { if (!S.cv || cur !== S) return; const c = S.c; c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, S.cv.width, S.cv.height); draw(S, c, 2, true); info(S); }
  function info(S) {
    const k = S.sel, b = bset(S)[k]; const r = S.root;
    if (!b) { q(r, '#dsSelName').textContent = 'nichts – tippe ein Element in der Vorschau an'; ['#dsSz', '#dsRt'].forEach((i) => { q(r, i).disabled = true; }); q(r, '#dsSzV').textContent = ''; q(r, '#dsRtV').textContent = ''; return; }
    ['#dsSz', '#dsRt'].forEach((i) => { q(r, i).disabled = false; });
    q(r, '#dsSelName').textContent = nameOf(S, k); q(r, '#dsSz').value = Math.round(b.s * 100); q(r, '#dsSzV').textContent = Math.round(b.s * 100) + ' %'; q(r, '#dsRt').value = Math.round(b.r); q(r, '#dsRtV').textContent = Math.round(b.r) + '°';
  }
  function nameOf(S, k) { if (k === 'L') return 'Logo'; if (k === 'T') return 'Überschrift'; const d = S.o.days[dn(k)]; return d.name + ' ' + d.d + '.' + d.m + '.' + (d.segs.length > 1 ? ' (' + d.segs.length + ' Streams)' : ''); }

  function wire(S) {
    const cv = S.cv, r = S.root;
    const pt = (e) => { const b = cv.getBoundingClientRect(); return [(e.clientX - b.left) * fm(S).w / b.width, (e.clientY - b.top) * fm(S).h / b.height]; };
    cv.addEventListener('pointerdown', (e) => {
      const p = pt(e); const B = bset(S);
      if (S.sel && B[S.sel]) { const H = handles(S, S.sel), g = geom(S, S.sel);
        if (Math.hypot(p[0] - H.rot[0], p[1] - H.rot[1]) < 13) { S.drag = { m: 'rot', k: S.sel }; cv.setPointerCapture(e.pointerId); e.preventDefault(); return; }
        if (H.corners.some((c) => Math.hypot(p[0] - c[0], p[1] - c[1]) < 11)) { S.drag = { m: 'scl', k: S.sel, s0: B[S.sel].s, d0: Math.hypot(p[0] - g.cx, p[1] - g.cy) }; cv.setPointerCapture(e.pointerId); e.preventDefault(); return; } }
      const k = hit(S, p[0], p[1]); if (k) { S.sel = k; const b = B[k]; S.drag = { m: 'mov', k: k, ox: p[0] - b.x, oy: p[1] - b.y }; cv.setPointerCapture(e.pointerId); } else S.sel = null;
      paint(S); e.preventDefault();
    });
    cv.addEventListener('pointermove', (e) => {
      const D = S.drag; if (!D) return; const p = pt(e), b = bset(S)[D.k]; S.cfg.auto = false; S.note = '';
      if (D.m === 'mov') { const rr = snapMove(S, D.k, p[0] - D.ox, p[1] - D.oy); b.x = rr[0]; b.y = rr[1]; if (rr[2]) S.note = 'ausgerichtet'; }
      else if (D.m === 'rot') { const g = geom(S, D.k); let a = Math.atan2(p[1] - g.cy, p[0] - g.cx) * 180 / Math.PI + 90; a = ((a + 180) % 360 + 360) % 360 - 180; const n = Math.round(a / 90) * 90; S.guides = []; if (Math.abs(a - n) <= 4) { a = n; S.note = 'gerade ✓'; S.guides = [{ v: g.cy, h: true, c: '#00e5ff', dash: true }]; } else S.note = Math.round(a) + '°'; b.r = Math.round(a * 10) / 10; }
      else { const g = geom(S, D.k); let s = D.s0 * Math.hypot(p[0] - g.cx, p[1] - g.cy) / D.d0; s = clamp(s, 0.3, 1.5); if (Math.abs(s - 1) < 0.03) { s = 1; S.note = '100 %'; } else S.note = Math.round(s * 100) + ' %'; b.s = s; }
      paint(S);
    });
    const up = () => { if (!S.drag) return; S.drag = null; S.guides = []; S.note = ''; paint(S); save(S); };
    cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
    r.addEventListener('click', (e) => {
      const t = e.target.closest('[data-tab],[data-sw],[data-al],[data-fmt],[data-act]'); if (!t) return; const d = t.dataset;
      if (d.tab) { S.tab = d.tab; controls(S); return; }
      if (d.sw) { S.cfg[d.sw] = d.v; chg(S); return; }
      if (d.al) { S.cfg.hal = d.al; S.cfg.auto = true; ensure(S); chg(S); return; }
      if (d.fmt) { S.cfg.fmt = d.fmt; if (!bset(S).T) S.cfg.auto = true; ensure(S); fit2(S); chg(S); return; }
      const a = d.act;
      if (a === 'close') close();
      else if ((a === 'straight' || a === 'center') && !S.sel) toast(S, 'Tippe zuerst ein Element in der Vorschau an');
      else if (a === 'straight') { bset(S)[S.sel].r = 0; S.cfg.auto = false; chg(S); }
      else if (a === 'center') { const k = S.sel; bset(S)[k].x = fm(S).w / 2 - Wk(S, k) / 2; S.cfg.auto = false; chg(S); }
      else if (a === 'same') { const k = isD(S.sel) ? S.sel : 'd0'; const s = bset(S)[k].s; KEYS.filter(isD).forEach((x) => { bset(S)[x].s = s; }); S.cfg.auto = false; chg(S); }
      else if (a === 'auto') { auto(S); chg(S); }
      else if (a === 'bgup' || a === 'lgup') upload(S, a === 'bgup' ? 'bg' : 'logo');
      else if (a === 'bgdel') { delete S.imgs.bg; S.o.onImg && S.o.onImg({ bg: null }); chg(S); controls(S); }
      else if (a === 'lgdel') { delete S.imgs.logo; S.o.onImg && S.o.onImg({ logo: null }); chg(S); controls(S); }
      else if (a === 'png') render(S, 'save'); else if (a === 'copy') render(S, 'copy');
    });
    r.addEventListener('input', (e) => {
      const t = e.target, id = t.id; if (!id) return;
      if (id === 'dsHt') S.cfg.ht = t.value; else if (id === 'dsHf') S.cfg.hf = t.value; else if (id === 'dsBf') S.cfg.bf = t.value; else if (id === 'dsDs') { S.cfg.ds = t.value; S.cfg.auto = S.cfg.auto || false; }
      else if (id === 'dsKw') { S.cfg.kw = +t.value; S.cfg.auto = true; ensure(S); } else if (id === 'dsDim') S.cfg.dim = +t.value;
      else if (id === 'dsSz') { if (!S.sel) return; bset(S)[S.sel].s = +t.value / 100; S.cfg.auto = false; } else if (id === 'dsRt') { if (!S.sel) return; bset(S)[S.sel].r = +t.value; S.cfg.auto = false; }
      else if (/^dsCol_/.test(id)) { S.cfg[id.slice(6)] = t.value; } else return;
      if (id === 'dsDs' || id === 'dsKw') { if (S.cfg.auto) auto(S); } paint(S); save(S);
      if (id === 'dsKw') q(S.root, '#dsKwV').textContent = S.cfg.kw; if (id === 'dsDim') q(S.root, '#dsDimV').textContent = S.cfg.dim + ' %';
    });
  }
  function chg(S) { paint(S); controls(S); save(S); }

  function upload(S, what) {
    const inp = document.createElement('input'); inp.type = 'file'; inp.accept = 'image/*';
    inp.onchange = () => { const f = inp.files && inp.files[0]; if (!f) return; const fr = new FileReader(); fr.onload = () => { const im = new Image(); im.onload = () => {
      const max = what === 'bg' ? 1920 : 512; const k = Math.min(1, max / Math.max(im.width, im.height)); const cv = document.createElement('canvas'); cv.width = Math.round(im.width * k); cv.height = Math.round(im.height * k); cv.getContext('2d').drawImage(im, 0, 0, cv.width, cv.height);
      const url = what === 'bg' ? cv.toDataURL('image/jpeg', 0.86) : cv.toDataURL('image/png'); S.imgs[what] = url; S.imgs[what + 'Name'] = f.name; S.o.onImg && S.o.onImg({ [what]: url, [what + 'Name']: f.name }); chg(S); controls(S); }; im.src = fr.result; }; fr.readAsDataURL(f); };
    inp.click();
  }
  function render(S, mode) {
    const F = fm(S); const cv = document.createElement('canvas'); cv.width = F.ex; cv.height = F.ey; const c = cv.getContext('2d'); const sel = S.sel; S.sel = null;
    const wait = Object.keys(S.pics).filter((k) => !S.pics[k].ok && S.pics[k].img && !S.pics[k].img.complete).length;
    draw(S, c, F.ex / F.w, false); S.sel = sel;
    cv.toBlob((bl) => {
      if (!bl) { toast(S, 'Das Bild konnte nicht erstellt werden'); return; }
      if (mode === 'copy') { try { navigator.clipboard.write([new ClipboardItem({ 'image/png': bl })]).then(() => toast(S, 'Bild in die Zwischenablage kopiert'), () => toast(S, 'Kopieren hat nicht geklappt – bitte „Als Bild speichern“ nutzen')); } catch (e) { toast(S, 'Kopieren hat nicht geklappt – bitte „Als Bild speichern“ nutzen'); } return; }
      const name = 'Streamplan ' + S.o.week.key + ' ' + S.cfg.fmt.replace(':', 'x') + '.png';
      const fr = new FileReader(); fr.onload = () => { const b64 = String(fr.result).split(',')[1]; if (S.o.onSave) S.o.onSave(name, b64, bl, (m) => toast(S, m)); }; fr.readAsDataURL(bl);
    }, 'image/png');
  }
  function toast(S, m) { const t = q(S.root, '#dsToast'); if (!t) return; t.textContent = m; t.style.opacity = 1; clearTimeout(S._tt); S._tt = setTimeout(() => { t.style.opacity = 0; }, 4200); }

  /* ---------- Bedienfeld ---------- */
  const inpCss = 'padding:7px 10px;border-radius:10px;border:1px solid rgba(255,255,255,.14);background:rgba(0,0,0,.28);color:#fff;font-size:12.5px;font-family:inherit;box-sizing:border-box';
  const btnCss = 'padding:7px 11px;border-radius:10px;border:1px solid rgba(255,255,255,.16);background:rgba(132,112,255,.12);color:#fff;font-size:12.5px;font-weight:700;cursor:pointer;font-family:inherit';
  const row = (l, c) => '<div style="display:flex;align-items:center;gap:10px;min-height:32px"><span style="width:92px;flex:none;font-size:12.5px;color:#ecebff">' + l + '</span><div style="flex:1;min-width:0;display:flex;align-items:center;gap:8px;flex-wrap:wrap">' + c + '</div></div>';
  const sel = (id, opts, v) => '<select id="' + id + '" style="' + inpCss + ';min-width:170px">' + opts.map((o) => { const a = Array.isArray(o) ? o : [o, o]; return '<option value="' + a[0] + '"' + (a[0] === v ? ' selected' : '') + '>' + a[1] + '</option>'; }).join('') + '</select>';
  function swatches(S, key) { const v = String(S.cfg[key]).toLowerCase(); return '<div style="display:flex;gap:7px;align-items:center;flex-wrap:wrap">' + SW[key].map((c) => '<span data-sw="' + key + '" data-v="' + c + '" style="width:22px;height:22px;border-radius:50%;background:' + c + ';cursor:pointer;box-sizing:border-box;border:2px solid ' + (v === c ? '#fff' : 'rgba(255,255,255,.25)') + ';box-shadow:' + (v === c ? '0 0 0 2px var(--hl,#ff0082)' : 'none') + '"></span>').join('') + '<input type="color" id="dsCol_' + key + '" value="' + S.cfg[key] + '" title="Eigene Farbe" style="width:26px;height:26px;padding:0;border:1px solid rgba(255,255,255,.25);border-radius:50%;background:none;cursor:pointer"></div>'; }
  const seg = (items, cur, attr) => '<div style="display:flex;gap:6px;flex-wrap:wrap">' + items.map((a) => '<span data-' + attr + '="' + a[0] + '" style="padding:7px 12px;border-radius:10px;cursor:pointer;font-size:12.5px;font-weight:700;border:1px solid ' + (cur === a[0] ? 'var(--hl,#ff0082)' : 'rgba(255,255,255,.14)') + ';background:' + (cur === a[0] ? 'color-mix(in srgb,var(--hl,#ff0082) 16%,transparent)' : 'rgba(0,0,0,.2)') + '">' + a[1] + '</span>').join('') + '</div>';
  const rng = (id, mn, mx, v, vid, vt) => '<input type="range" id="' + id + '" min="' + mn + '" max="' + mx + '" value="' + v + '" style="flex:1;accent-color:var(--hl,#ff0082)"><span id="' + vid + '" style="width:48px;text-align:right;font-size:12.5px;font-weight:700">' + vt + '</span>';

  function tabHtml(S) {
    const c = S.cfg;
    if (S.tab === 'img') return row('Hintergrund', '<div style="width:34px;height:46px;border-radius:7px;flex:none;background:' + (S.imgs.bg ? 'url(' + S.imgs.bg + ') center/cover' : 'linear-gradient(#1b0f4a,#8a2b8f,#ff7a45)') + '"></div><span style="font-size:12px;color:#a49fcf;flex:1;min-width:80px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + (S.imgs.bg ? (S.imgs.bgName || 'Eigenes Bild') : 'Farbverlauf (Standard)') + '</span><button type="button" data-act="bgup" style="' + btnCss + '">Bild hochladen …</button>' + (S.imgs.bg ? '<button type="button" data-act="bgdel" style="' + btnCss + '">Entfernen</button>' : ''))
      + row('Abdunkeln', rng('dsDim', 0, 70, c.dim, 'dsDimV', c.dim + ' %'))
      + row('Logo', '<div style="width:46px;height:46px;border-radius:10px;flex:none;background:' + (S.imgs.logo ? 'url(' + S.imgs.logo + ') center/cover' : '#0e0a20') + ';display:grid;place-items:center;font-size:10px;font-weight:900;color:#fff">' + (S.imgs.logo ? '' : 'LOGO') + '</div><span style="font-size:12px;color:#a49fcf;flex:1;min-width:80px">Gespeichert – bleibt, bis du ein neues hochlädst.</span><button type="button" data-act="lgup" style="' + btnCss + '">Neues Logo hochladen …</button>' + (S.imgs.logo ? '<button type="button" data-act="lgdel" style="' + btnCss + '">Entfernen</button>' : ''));
    if (S.tab === 'head') return row('Text', '<input id="dsHt" value="' + String(c.ht).replace(/"/g, '&quot;') + '" maxlength="40" style="' + inpCss + ';width:210px">')
      + row('Schriftart', sel('dsHf', FONTS, c.hf)) + row('Farbe', swatches(S, 'hc')) + row('Ausrichtung', seg([['left', 'Links'], ['center', 'Zentriert'], ['right', 'Rechts']], c.hal, 'al'))
      + row('Datum', sel('dsDs', [['long', '14. – 20. Dezember'], ['short', '14.12. – 20.12.'], ['kw', 'KW 51'], ['kwlong', 'KW 51 · 14. – 20. Dezember'], ['none', 'Kein Datum']], c.ds));
    return row('Schriftart', sel('dsBf', FONTS, c.bf)) + row('Textfarbe', swatches(S, 'bc')) + row('Tag-Farbe', swatches(S, 'ac')) + row('Kartenfarbe', swatches(S, 'kc')) + row('Breite der Tage', rng('dsKw', 240, 340, c.kw, 'dsKwV', c.kw))
      + '<span style="font-size:11.5px;color:#8d87c0;line-height:1.45">Tage und Tags stehen immer linksbündig.</span>';
  }
  function html(S) {
    const tabs = [['img', 'Bilder'], ['head', 'Überschrift'], ['str', 'Streams']];
    return '<div style="margin:auto;width:min(1040px,100%);flex:none;border-radius:22px;background:#17113a;border:1px solid rgba(255,255,255,.12);box-shadow:0 30px 80px rgba(0,0,0,.6);display:grid;grid-template-columns:420px 1fr;overflow:hidden">'
      + '<div style="padding:24px 0;background:rgba(0,0,0,.28);display:flex;flex-direction:column;align-items:center;gap:10px"><canvas id="dsCv" style="border-radius:16px;box-shadow:0 20px 44px rgba(0,0,0,.55);touch-action:none;cursor:default"></canvas><span style="font-size:12px;color:#8d87c0;text-align:center;padding:0 16px">Alles anfassen: ziehen · Ecken vergrößern · ↻ drehen</span></div>'
      + '<div style="padding:22px 26px;display:flex;flex-direction:column;gap:12px"><div style="display:flex;align-items:center"><span style="font-size:20px;font-weight:800;flex:1">Designer</span><button type="button" data-act="close" aria-label="Schließen" style="border:0;background:none;color:#a49fcf;font-size:20px;cursor:pointer">✕</button></div>'
      + '<div id="dsTabs" style="display:flex;gap:6px;border-bottom:1px solid rgba(255,255,255,.1);padding-bottom:10px">' + tabs.map((t) => '<span data-tab="' + t[0] + '" style="padding:8px 16px;border-radius:10px;cursor:pointer;font-size:13px;font-weight:800;background:' + (S.tab === t[0] ? 'color-mix(in srgb,var(--hl,#ff0082) 18%,transparent)' : 'transparent') + ';color:' + (S.tab === t[0] ? '#fff' : '#a49fcf') + '">' + t[1] + '</span>').join('') + '</div>'
      + '<div id="dsTab" style="display:flex;flex-direction:column;gap:4px;min-height:230px">' + tabHtml(S) + '</div>'
      + '<div style="border-top:1px solid rgba(255,255,255,.1);padding-top:12px;display:flex;flex-direction:column;gap:6px"><span style="font-size:11px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:#a49fcf">Ausgewählt: <span id="dsSelName"></span></span>'
      + row('Größe', rng('dsSz', 30, 150, 100, 'dsSzV', '100 %')) + row('Drehung', rng('dsRt', -180, 180, 0, 'dsRtV', '0°'))
      + '<div style="display:flex;flex-wrap:wrap;gap:8px"><button type="button" data-act="straight" style="' + btnCss + '">Gerade ausrichten</button><button type="button" data-act="center" style="' + btnCss + '">Mittig</button><button type="button" data-act="same" style="' + btnCss + '">Alle Tage gleich groß</button><button type="button" data-act="auto" style="' + btnCss + '">Automatisch anordnen</button></div></div>'
      + '<div style="border-top:1px solid rgba(255,255,255,.1);padding-top:12px;display:flex;flex-direction:column;gap:10px"><div id="dsFmt"></div><div style="display:flex;gap:10px"><button type="button" data-act="png" style="flex:1;padding:12px;border-radius:12px;border:0;background:var(--hl,#ff0082);color:var(--qi,#fff);font-size:14px;font-weight:800;cursor:pointer;font-family:inherit">Als Bild speichern</button><button type="button" data-act="copy" style="padding:12px 16px;border-radius:12px;border:1px solid rgba(255,255,255,.16);background:rgba(132,112,255,.12);color:#fff;font-size:14px;font-weight:700;cursor:pointer;font-family:inherit">Kopieren</button></div><span id="dsToast" style="font-size:12.5px;color:#7fe3a3;min-height:16px;opacity:0;transition:opacity .2s"></span></div></div></div>';
  }
  function controls(S) {
    const r = S.root; q(r, '#dsTab').innerHTML = tabHtml(S);
    q(r, '#dsTabs').querySelectorAll('[data-tab]').forEach((t) => { const on = t.dataset.tab === S.tab; t.style.background = on ? 'color-mix(in srgb,var(--hl,#ff0082) 18%,transparent)' : 'transparent'; t.style.color = on ? '#fff' : '#a49fcf'; });
    q(r, '#dsFmt').innerHTML = seg([['9:16', 'Story 9:16'], ['4:5', 'Beitrag 4:5'], ['1:1', 'Quadrat 1:1']], S.cfg.fmt, 'fmt');
    info(S);
  }

  window.BL0KZ_Designer = { open: open, close: close, _test: { FMT: FMT, DEF: DEF, weekText: weekText } };
})();
