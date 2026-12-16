/* bl0kz – Designer für den Streamplan-Export (Story 9:16, Beitrag 4:5, Quadrat 1:1)
   Die Vorschau und das fertige Bild werden mit derselben Zeichen-Funktion gemalt – so sieht das Bild genau so aus wie die Vorschau.
   Aufruf: window.BL0KZ_Designer.open({ days, week, imgs, design, covers, onDesign, onImg, onSave, onClose }) */
(function () {
  'use strict';
  const SYSF = ['Montserrat', 'Inter', 'Arial', 'Arial Black', 'Impact', 'Segoe UI', 'Verdana', 'Tahoma', 'Trebuchet MS', 'Georgia', 'Comic Sans MS', 'Courier New'];
  const GF = ['Anton', 'Archivo Black', 'Audiowide', 'Bangers', 'Barlow Condensed', 'Bebas Neue', 'Black Han Sans', 'Black Ops One', 'Bowlby One', 'Bungee', 'Bungee Shade', 'Caveat', 'Chakra Petch', 'Chewy', 'Comfortaa', 'Creepster', 'Dancing Script', 'DM Sans', 'Exo 2', 'Faster One', 'Fira Sans', 'Fredoka', 'Indie Flower', 'JetBrains Mono', 'Josefin Sans', 'Kanit', 'Knewave', 'Lato', 'Lexend', 'Lilita One', 'Lobster', 'Luckiest Guy', 'Manrope', 'Merriweather', 'Monoton', 'Nosifer', 'Noto Sans', 'Nunito', 'Open Sans', 'Orbitron', 'Oswald', 'Outfit', 'Pacifico', 'Passion One', 'Paytone One', 'Permanent Marker', 'Playfair Display', 'Plus Jakarta Sans', 'Poppins', 'Press Start 2P', 'PT Sans', 'Quicksand', 'Rajdhani', 'Raleway', 'Righteous', 'Roboto', 'Roboto Condensed', 'Rubik', 'Rubik Glitch', 'Rubik Mono One', 'Russo One', 'Satisfy', 'Shadows Into Light', 'Sigmar One', 'Silkscreen', 'Source Sans 3', 'Space Grotesk', 'Teko', 'Titan One', 'Ubuntu', 'VT323', 'Work Sans'];
  const GRADS = [['Sonnenuntergang', ['#1b0f4a', '#8a2b8f', '#ff7a45']], ['Nachtblau', ['#050a1f', '#0f2a5c', '#1e5aa8']], ['Neon-Stadt', ['#12002b', '#6a00f4', '#ff00c8']], ['Ozean', ['#001a33', '#006d9c', '#00d4c8']], ['Wald', ['#04140a', '#0f4d2a', '#7bd34a']], ['Lava', ['#1a0000', '#8f0b0b', '#ff8a1f']], ['Bonbon', ['#ff6fb5', '#b06bff', '#5ad2ff']], ['Mitternacht', ['#000000', '#14102e', '#2b1f5e']], ['Aurora', ['#031b34', '#0a7e6e', '#7bf2a6', '#6a4cff']], ['Rosé', ['#2a0a1e', '#c2417d', '#ffc2a1']], ['Gold', ['#1a1205', '#8a5a10', '#ffd24a']], ['Eis', ['#08202e', '#4aa3d8', '#e8faff']], ['Dämmerung', ['#0b1030', '#5b3f8f', '#f0937b']], ['Toxic', ['#0a1a05', '#3fae1c', '#e9ff3a']], ['Blutmond', ['#0a0008', '#4a0c2e', '#d13a3a']], ['Pazifik', ['#0a1f4a', '#2b6fe0', '#6fe0d2']], ['Kirschblüte', ['#3a0f2e', '#e56aa6', '#ffe0ec']], ['Stahl', ['#0c0d10', '#2c3038', '#6b7280']], ['Retro-Sonne', ['#2b0a3d', '#d9318c', '#ffb400']], ['Dschungelnacht', ['#02110f', '#0b4f45', '#c1f23d']]];
  const fontLoads = {};
  function loadFont(name) { if (!name || SYSF.indexOf(name) >= 0) return Promise.resolve(); if (fontLoads[name]) return fontLoads[name]; const fam = encodeURIComponent(name).replace(/%20/g, '+'); [fam, fam + ':wght@800'].forEach((f) => { const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = 'https://fonts.googleapis.com/css2?family=' + f + '&display=swap'; document.head.appendChild(l); }); fontLoads[name] = new Promise((ok) => setTimeout(ok, 300)).then(() => Promise.all([document.fonts.load('400 40px "' + name + '"'), document.fonts.load('800 40px "' + name + '"')])).catch(() => {}); return fontLoads[name]; }
  const FMT = { '9:16': { w: 360, h: 640, ex: 1080, ey: 1920, safe: 127 / 1456 }, '4:5': { w: 360, h: 450, ex: 1080, ey: 1350, safe: 0 }, '1:1': { w: 360, h: 360, ex: 1080, ey: 1080, safe: 0 } };
  const DEF = { fmt: '9:16', ht: 'STREAMPLAN', hf: 'Montserrat', hc: '#ffffff', hal: 'left', ds: 'long', bf: 'Inter', bc: '#ffffff', ac: '#ff0082', kc: '#0c0720', kw: 320, dim: 30, auto: true, grad: 0, bgz: 100, bgx: 0, bgy: 0, tf: 'Inter', tc: '#ffffff', cf: 'Inter', cc: '#ffffff', cv: true, ko: 68, bdw: 1, bdc: '#ffffff', bdo: 18, sh: 'round', kf: 'solid', k2: '#3a0b2e', so: false, sc: '#d7ff00', ts: 'pill', tt: '#ffffff', cs: 100, vb: 'normal', vo: 70, vz: 100, vx: 0, vy: 0 };
  const SW = { tc: ['#ffffff', '#ffd28a', '#ff0082', '#3ad17a', '#00e5ff', '#171230'], cc: ['#ffffff', '#ffd28a', '#e9e3ff', '#3ad17a', '#00e5ff', '#171230'], hc: ['#ffffff', '#ffd28a', '#ff0082', '#3ad17a', '#00e5ff', '#171230'], bc: ['#ffffff', '#ffd28a', '#e9e3ff', '#3ad17a', '#00e5ff', '#171230'], ac: ['#ff0082', '#6a4cff', '#3ad17a', '#ff8c1a', '#00b7ff', '#ffffff'], k2: ['#3a0b2e', '#1b2a6b', '#0f3d2e', '#6a1b9a', '#7a2b00', '#000000'], sc: ['#d7ff00', '#ffd28a', '#ff0082', '#00e5ff', '#6a4cff', '#ffffff'], tt: ['#ffffff', '#111111', '#ffd28a', '#00e5ff', '#3ad17a', '#171230'], bdc: ['#ffffff', '#ffd28a', '#ff0082', '#3ad17a', '#00e5ff', '#6a4cff'], kc: ['#0c0720', '#1b2a6b', '#3a0b2e', '#0f3d2e', '#2a2a2a', '#ffffff'] };
  const DK = ['d0', 'd1', 'd2', 'd3', 'd4', 'd5', 'd6'];
  const ik = (S) => (S.imgs.logo ? ['T', 'L'] : ['T']).concat(DK);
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

  function rrect(c, x, y, w, h, r) { c.beginPath(); rrectP(c, x, y, w, h, r); }
  function rrectP(c, x, y, w, h, r) { c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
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
  const RH = (S) => Math.max(ROW, Math.round(30 * S.cfg.cs / 100) + 6);
  const LB = 56;
  const lAR = (S) => S.logoAR || 1;
  const lw = (S) => (lAR(S) >= 1 ? LB : LB * lAR(S));
  const lh = (S) => (lAR(S) >= 1 ? LB / lAR(S) : LB);
  const Wk = (S, k) => (k === 'L' ? lw(S) : k === 'T' ? S.cfg.kw : (bset(S)[k] && bset(S)[k].w) || S.cfg.kw);
  const Hk = (S, k) => (k === 'L' ? lh(S) : k === 'T' ? 28 + (S.cfg.ds === 'none' ? 0 : 16) : PAD * 2 + RH(S) * rowsOf(S, k));
  function bset(S) { const f = S.cfg.fmt; S.B[f] = S.B[f] || {}; return S.B[f]; }

  function placeLogo(S) { bset(S).L = { x: 360 - SIDE - lw(S), y: TOP(S) + 6, r: 0, s: 1 }; }
  function auto(S) {
    const B = bset(S), top = TOP(S) + 6, bot = BOT(S) - 6; const x0 = (360 - S.cfg.kw) / 2;
    const dTop = top + Hk(S, 'T') + 14; const ds = DK; const sum = ds.reduce((a, k) => a + Hk(S, k), 0);
    const avail = bot - dTop; const s = Math.min(1, avail / (sum + GAP * 6)); const gp = s < 1 ? GAP * s : Math.min(16, (avail - sum) / 6);
    const total = Hk(S, 'T') + 14 + sum * s + gp * 6; const y0 = TOP(S) + (BOT(S) - TOP(S) - total) / 2;
    B.T = { x: x0, y: y0, r: 0, s: 1 };
    let y = y0 + Hk(S, 'T') + 14;
    ds.forEach((k) => { const hs = Hk(S, k) * s; B[k] = { x: x0, y: y - (Hk(S, k) - hs) / 2, r: 0, s: s }; y += hs + gp; });
    if (S.imgs.logo && !B.L) placeLogo(S);
    S.cfg.auto = true;
  }
  /* Behält die vorhandenen Abstände (häufigster/mittlerer Abstand zwischen den Tagen) und zentriert alles so, dass oben und unten gleich viel Rand bleibt */
  function autoKeep(S) {
    const B = bset(S), order = ['T'].concat(DK); if (order.some((k) => !B[k])) { auto(S); return; }
    const bbs = order.map((k) => bbox(S, k)); const gaps = [];
    for (let i = 2; i < order.length; i++) { const g = bbs[i].t - bbs[i - 1].b; if (g >= 0 && g <= 80) gaps.push(g); }
    gaps.sort((a, b) => a - b); let gp = gaps.length ? gaps[Math.floor(gaps.length / 2)] : GAP + 4;
    let tg = bbs[1].t - bbs[0].b; if (!(tg >= 0 && tg <= 80)) tg = 14;
    let hs = bbs.map((b) => b.b - b.t); let total = hs.reduce((a, x) => a + x, 0) + tg + gp * 6; const avail = BOT(S) - TOP(S) - 12;
    if (total > avail) { const f = avail / total; order.forEach((k) => { B[k].s *= f; }); hs = hs.map((x) => x * f); tg *= f; gp *= f; total *= f; }
    let y = TOP(S) + (BOT(S) - TOP(S) - total) / 2;
    order.forEach((k, i) => { B[k].y = y + hs[i] / 2 - Hk(S, k) / 2; y += hs[i] + (i === 0 ? tg : gp); });
    if (S.imgs.logo && !B.L) placeLogo(S);
    S.cfg.auto = false; S.note = Math.round(gp * 10) / 10 + ' px Abstand';
  }
  function ensure(S) { const B = bset(S); if (S.cfg.auto || ik(S).some((k) => !B[k])) auto(S); fitLogo(S); }

  const geom = (S, k) => { const b = bset(S)[k]; return { cx: b.x + Wk(S, k) / 2, cy: b.y + Hk(S, k) / 2, w: Wk(S, k) * b.s, h: Hk(S, k) * b.s }; };
  function bbox(S, k) { const g = geom(S, k), r = bset(S)[k].r * Math.PI / 180; const bw = Math.abs(g.w * Math.cos(r)) + Math.abs(g.h * Math.sin(r)), bh = Math.abs(g.w * Math.sin(r)) + Math.abs(g.h * Math.cos(r)); return { t: g.cy - bh / 2, b: g.cy + bh / 2, l: g.cx - bw / 2, r: g.cx + bw / 2 }; }
  function fitLogo(S) {
    if (!S.imgs.logo || !bset(S).L) return; const b = bset(S).L, F = fm(S); const mw = F.w, mh = F.h;
    for (let i = 0; i < 80; i++) { const bb = bbox(S, 'L'); if (bb.r - bb.l <= mw + 0.01 && bb.b - bb.t <= mh + 0.01) break; b.s *= 0.97; }
    const bb = bbox(S, 'L'); let dx = 0, dy = 0; if (bb.l < 0) dx = -bb.l; else if (bb.r > F.w) dx = F.w - bb.r; if (bb.t < 0) dy = -bb.t; else if (bb.b > F.h) dy = F.h - bb.b; b.x += dx; b.y += dy;
  }
  const outside = (S, k) => { if (k === 'L') return false; const b = bbox(S, k); return b.t < TOP(S) - 0.5 || b.b > BOT(S) + 0.5 || b.l < SIDE - 0.5 || b.r > 360 - SIDE + 0.5; };

  /* ---------- Bilder ---------- */
  function pic(S, src, cb) {
    if (!src) return null; const P = S.pics; if (P[src]) return P[src].ok ? P[src].img : null;
    const img = new Image(); P[src] = { img: img, ok: false }; if (!/^data:/.test(src)) img.crossOrigin = 'anonymous';
    img.onload = () => { P[src].ok = true; cb && cb(); }; img.onerror = () => { P[src].ok = false; };
    img.src = src; return null;
  }

  /* ---------- Zeichnen (Vorschau und Export) ---------- */
  function drawCover(c, img, x, y, w, h) { const r = Math.max(w / img.width, h / img.height); const iw = img.width * r, ih = img.height * r; c.drawImage(img, x + (w - iw) / 2, y + (h - ih) / 2, iw, ih); }
  const COVA = [-6, 5, -3, 7, -5, 4];
  const SHAPES = [['round', 'Rund'], ['pill', 'Kapsel'], ['slant', 'Schräg'], ['rough', 'Unruhig'], ['chamfer', 'Ecken ab'], ['ticket', 'Ticket'], ['arrow', 'Pfeil']];
  function shapePath(c, W, H, sh, sd) {
    const poly = (p) => { p.forEach((a, i) => (i ? c.lineTo(a[0], a[1]) : c.moveTo(a[0], a[1]))); c.closePath(); };
    if (sh === 'pill') { rrectP(c, 0, 0, W, H, Math.min(H / 2, 24)); return; }
    if (sh === 'slant') { poly([[12, 0], [W, 0], [W - 12, H], [0, H]]); return; }
    if (sh === 'chamfer') { const e = Math.min(16, H / 3); poly([[e, 0], [W, 0], [W, H - e], [W - e, H], [0, H], [0, e]]); return; }
    if (sh === 'arrow') { const e = Math.min(18, H / 2); poly([[0, 0], [W - e, 0], [W, H / 2], [W - e, H], [0, H]]); return; }
    if (sh === 'ticket') { c.moveTo(0, 0); c.lineTo(W, 0); c.lineTo(W, H / 2 - 7); c.arc(W, H / 2, 7, -Math.PI / 2, Math.PI / 2, true); c.lineTo(W, H); c.lineTo(0, H); c.lineTo(0, H / 2 + 7); c.arc(0, H / 2, 7, Math.PI / 2, -Math.PI / 2, true); c.closePath(); return; }
    if (sh === 'rough') { const j = (i) => { const v = Math.sin((sd + 1) * 12.9898 + i * 78.233) * 43758.5453; return (v - Math.floor(v) - 0.5) * 5; };
      poly([[0, 6 + j(0)], [6, j(1)], [W * 0.3, 1 + j(2)], [W * 0.62, j(3)], [W - 5, 2 + j(4)], [W, H * 0.3 + j(5)], [W - 3, H * 0.62 + j(6)], [W, H - 3 + j(7)], [W * 0.7, H - 1 + j(8)], [W * 0.33, H + j(9)], [6, H - 2 + j(10)], [0, H * 0.55 + j(11)]]); return; }
    rrectP(c, 0, 0, W, H, 12);
  }
  const THUMB = {};
  function shapeThumb(sh) { if (THUMB[sh]) return THUMB[sh]; const cv = document.createElement('canvas'); cv.width = 108; cv.height = 52; const c = cv.getContext('2d'); c.scale(2, 2); c.translate(3, 3); c.beginPath(); shapePath(c, 48, 20, sh, 2); c.fillStyle = 'rgba(255,255,255,.9)'; c.fill(); return (THUMB[sh] = cv.toDataURL()); }
  function drawDay(S, c, k) {
    const cfg = S.cfg, RHh = RH(S), W = Wk(S, k), H = Hk(S, k), di = dn(k), d = S.o.days[di]; const redraw = S.redraw;
    const sh = cfg.sh || 'round';
    if (cfg.so) { c.save(); c.beginPath(); c.rect(-40, -40, W + 80, H + 80); shapePath(c, W, H, sh, di); c.clip('evenodd'); c.translate(4, 5); c.beginPath(); shapePath(c, W, H, sh, di); c.fillStyle = cfg.sc; c.fill(); c.restore(); }
    c.save(); c.beginPath(); shapePath(c, W, H, sh, di);
    if (cfg.kf === 'grad') { const g = c.createLinearGradient(0, 0, W, 0); g.addColorStop(0, cfg.kc); g.addColorStop(1, cfg.k2); c.fillStyle = g; } else c.fillStyle = cfg.kc;
    c.globalAlpha = cfg.ko / 100; c.fill(); if (cfg.bdw > 0) { c.globalAlpha = cfg.bdo / 100; c.lineWidth = cfg.bdw; c.lineJoin = 'round'; c.strokeStyle = cfg.bdc; c.stroke(); } c.restore();
    const tilt = cfg.ts === 'tilt'; c.save(); c.translate(44, PAD + RHh / 2); if (tilt) c.rotate(-0.05); c.beginPath(); rrectP(c, -34, -10, 68, 20, tilt ? 3 : 10); c.fillStyle = cfg.ac; c.fill();
    c.fillStyle = cfg.tt; c.font = '900 10.5px ' + ff(cfg.bf); c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(dayLabel(d), 0, 0.5); c.textAlign = 'left'; c.restore();
    const x0 = 88; const segs = d.segs || [];
    if (!segs.length) { c.globalAlpha = 0.85; c.fillStyle = cfg.cc; c.font = '500 12px ' + ff(cfg.cf); c.fillText('Frei', x0, PAD + RHh / 2); c.globalAlpha = 1; return; }
    const cs = cfg.cs / 100, covW = 22 * cs, covH = 30 * cs, over = 3; const nImg = (s) => (s.imgs && s.imgs.length ? s.imgs.length : 1); const cov = cfg.cv ? covW - over + 6 + (Math.max.apply(null, segs.map(nImg)) - 1) * 15 * cs : 0;
    c.font = '800 13px ' + ff(cfg.tf); const tw = Math.max.apply(null, segs.filter((s) => !s.cont).map((s) => c.measureText(s.open ? 'ab ' + s.time : s.time).width).concat([0])) + 10;
    segs.forEach((s, i) => {
      const cy = PAD + RHh * i + RHh / 2;
      if (!s.cont) { c.fillStyle = cfg.tc; c.font = '800 13px ' + ff(cfg.tf); c.fillText(s.open ? 'ab ' + s.time : s.time, x0, cy); }
      c.fillStyle = cfg.cc; c.font = '700 12px ' + ff(cfg.cf); c.fillText(fit(c, s.cat || s.title || 'Stream', W - 10 - cov - (x0 + tw)), x0 + tw, cy);
    });
    if (cfg.cv) segs.forEach((s, i) => {
      const cy = PAD + RHh * i + RHh / 2; const ims = s.imgs && s.imgs.length ? s.imgs : [s.img || null];
      for (let j = ims.length - 1; j >= 0; j--) {
        const im = ims[j] ? pic(S, ims[j], redraw) : null;
        c.save(); c.translate(W - covW / 2 + over - j * 15 * cs, cy); c.rotate(COVA[(di + i + j) % COVA.length] * Math.PI / 180);
        c.shadowColor = 'rgba(0,0,0,.5)'; c.shadowBlur = 6; c.shadowOffsetY = 2; rrect(c, -covW / 2, -covH / 2, covW, covH, 3); c.fillStyle = '#2a2447'; c.fill(); c.shadowColor = 'transparent'; c.shadowBlur = 0; c.shadowOffsetY = 0;
        if (im) { c.save(); c.clip(); drawCover(c, im, -covW / 2, -covH / 2, covW, covH); c.restore(); }
        rrect(c, -covW / 2, -covH / 2, covW, covH, 3); c.lineWidth = 1; c.strokeStyle = 'rgba(255,255,255,.55)'; c.stroke(); c.restore();
      }
    });
  }
  function drawHead(S, c) {
    const cfg = S.cfg, W = Wk(S, 'T'), al = cfg.hal; const x = al === 'center' ? W / 2 : al === 'right' ? W : 0;
    c.textAlign = al; c.textBaseline = 'alphabetic'; c.fillStyle = cfg.hc; c.font = '900 25px ' + ff(cfg.hf); c.fillText(fit(c, cfg.ht || ' ', W), x, 23);
    const dt = weekText(S.o.week, cfg.ds); if (dt) { c.globalAlpha = 0.9; c.font = '700 12px ' + ff(cfg.hf); c.fillText(dt, x, 40); c.globalAlpha = 1; }
    c.textAlign = 'left';
  }
  function drawLogo(S, c) { const im = pic(S, S.imgs.logo, S.redraw); if (im) c.drawImage(im, 0, 0, lw(S), lh(S)); }
  const BM = { normal: 'source-over', darken: 'darken', multiply: 'multiply', 'color-burn': 'color-burn', lighten: 'lighten', screen: 'screen', 'color-dodge': 'color-dodge', overlay: 'overlay', 'soft-light': 'soft-light', 'hard-light': 'hard-light', difference: 'difference', exclusion: 'exclusion', hue: 'hue', saturation: 'saturation', color: 'color', luminosity: 'luminosity' };
  const cl01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
  const BF = { 'linear-burn': (b, s) => cl01(b + s - 1), 'linear-dodge': (b, s) => cl01(b + s), 'vivid-light': (b, s) => (s < 0.5 ? (s <= 0 ? 0 : cl01(1 - (1 - b) / (2 * s))) : (s >= 1 ? 1 : cl01(b / (2 * (1 - s))))), 'linear-light': (b, s) => cl01(b + 2 * s - 1), 'pin-light': (b, s) => (s < 0.5 ? Math.min(b, 2 * s) : Math.max(b, 2 * s - 1)), 'hard-mix': (b, s) => (b + s >= 1 ? 1 : 0), subtract: (b, s) => cl01(b - s), divide: (b, s) => (s <= 0 ? 1 : cl01(b / s)) };
  function blendOnto(base, layer, mode, op) {
    const bc = base.getContext('2d');
    if (BM[mode]) { bc.save(); bc.globalAlpha = op; bc.globalCompositeOperation = BM[mode]; bc.drawImage(layer, 0, 0); bc.restore(); return; }
    const w = base.width, h = base.height; const B = bc.getImageData(0, 0, w, h), L = layer.getContext('2d').getImageData(0, 0, w, h); const bd = B.data, ld = L.data; const f = BF[mode];
    for (let i = 0; i < bd.length; i += 4) {
      const a = ld[i + 3] / 255 * op; if (!a) continue;
      if (!f) { const lb = bd[i] * 0.3 + bd[i + 1] * 0.59 + bd[i + 2] * 0.11, ll = ld[i] * 0.3 + ld[i + 1] * 0.59 + ld[i + 2] * 0.11; if (mode === 'darker-color' ? ll < lb : ll > lb) for (let q2 = 0; q2 < 3; q2++) bd[i + q2] += (ld[i + q2] - bd[i + q2]) * a; continue; }
      for (let q2 = 0; q2 < 3; q2++) { const b = bd[i + q2] / 255, s = ld[i + q2] / 255; bd[i + q2] = (b + (f(b, s) - b) * a) * 255; }
    }
    bc.putImageData(B, 0, 0);
  }
  function coverZoom(c, im, F, z, px, py) { const r = Math.max(F.w / im.width, F.h / im.height) * (z / 100); const iw = im.width * r, ih = im.height * r; const ox = Math.abs(iw - F.w) / 2, oy = Math.abs(ih - F.h) / 2; c.drawImage(im, (F.w - iw) / 2 + ox * px / 100, (F.h - ih) / 2 + oy * py / 100, iw, ih); }
  /* Hintergrund (Verlauf, Bild, Video-Bild mit Mischmodus, Abdunkeln) – wird zwischengespeichert, damit das Ziehen flüssig bleibt */
  function bgLayer(S, F, k, keep) {
    const cfg = S.cfg; const bgI = pic(S, S.imgs.bg, S.redraw), vI = pic(S, S.imgs.vid, S.redraw);
    const sig = [F.w, F.h, k, cfg.grad, cfg.bgz, cfg.bgx, cfg.bgy, cfg.dim, cfg.vb, cfg.vo, cfg.vz, cfg.vx, cfg.vy, bgI ? S.imgs.bg.length : 0, vI ? S.imgs.vid.length + S.imgs.vid.slice(-20) : 0].join('|');
    if (keep && S._bg && S._bg.sig === sig) return S._bg.cv;
    const cv = document.createElement('canvas'); cv.width = Math.round(F.w * k); cv.height = Math.round(F.h * k); const c = cv.getContext('2d'); c.scale(k, k);
    const G = GRADS[cfg.grad] || GRADS[0]; const gr = cfg.grad % 2 ? c.createLinearGradient(0, 0, F.w, F.h) : c.createLinearGradient(0, 0, 0, F.h);
    G[1].forEach((col, i) => gr.addColorStop(i / (G[1].length - 1), col)); c.fillStyle = gr; c.fillRect(0, 0, F.w, F.h);
    if (bgI) coverZoom(c, bgI, F, cfg.bgz, cfg.bgx, cfg.bgy);
    if (vI) { const L = document.createElement('canvas'); L.width = cv.width; L.height = cv.height; const lc = L.getContext('2d'); lc.scale(k, k); coverZoom(lc, vI, F, cfg.vz, cfg.vx, cfg.vy); blendOnto(cv, L, cfg.vb, cfg.vo / 100); }
    c.fillStyle = 'rgba(8,4,24,' + (cfg.dim / 100) + ')'; c.fillRect(0, 0, F.w, F.h);
    if (keep) S._bg = { sig: sig, cv: cv };
    return cv;
  }
  function drawBg(S, c, F, k, keep) { c.drawImage(bgLayer(S, F, k, keep), 0, 0, F.w, F.h); }
  function draw(S, c, k, ui) {
    const F = fm(S), B = bset(S);
    c.save(); c.scale(k, k); drawBg(S, c, F, k, ui);
    ik(S).forEach((key) => {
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
    return { corners: [P(-hw, -hh), P(hw, -hh), P(hw, hh), P(-hw, hh)], rot: P(0, -hh - 26), top: P(0, -hh), left: isD(k) ? P(-hw, 0) : null, right: isD(k) ? P(hw, 0) : null };
  }
  function drawUi(S, c) {
    const F = fm(S);
    if (S.drag || S.showSafe || ik(S).some((k) => outside(S, k))) {
      if (F.safe) {
        const hatch = 'rgba(0,0,0,.40)'; c.fillStyle = hatch; c.fillRect(0, 0, F.w, TOP(S)); c.fillRect(0, BOT(S), F.w, F.h - BOT(S));
        c.setLineDash([5, 4]); c.strokeStyle = 'rgba(255,210,138,.95)'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(0, TOP(S)); c.lineTo(F.w, TOP(S)); c.moveTo(0, BOT(S)); c.lineTo(F.w, BOT(S)); c.stroke(); c.setLineDash([]);
        c.fillStyle = 'rgba(255,255,255,.55)'; c.font = '700 10px Inter, sans-serif'; c.textBaseline = 'middle'; c.fillText('hier liegt Instagram', 12, TOP(S) / 2); c.fillText('hier liegt Instagram', 12, BOT(S) + (F.h - BOT(S)) / 2);
      }
    }
    S.guides.forEach((g) => { if (!g.gap) return; c.strokeStyle = '#ff4fa8'; c.fillStyle = '#ff4fa8'; c.lineWidth = 1.3; c.beginPath(); c.moveTo(g.x, g.y1); c.lineTo(g.x, g.y2); c.moveTo(g.x - 4, g.y1); c.lineTo(g.x + 4, g.y1); c.moveTo(g.x - 4, g.y2); c.lineTo(g.x + 4, g.y2); c.stroke();
      const lb = String(Math.round((g.y2 - g.y1) * 10) / 10); c.font = '800 9.5px Inter, sans-serif'; const lw2 = c.measureText(lb).width + 8; rrect(c, g.x + 6, (g.y1 + g.y2) / 2 - 7, lw2, 14, 7); c.fill(); c.fillStyle = '#fff'; c.textBaseline = 'middle'; c.textAlign = 'left'; c.fillText(lb, g.x + 10, (g.y1 + g.y2) / 2 + 0.5); });
    S.guides.forEach((g) => { if (g.gap) return; c.strokeStyle = g.c; c.lineWidth = 1.2; if (g.dash) c.setLineDash([4, 4]); c.beginPath(); if (g.h) { c.moveTo(0, g.v); c.lineTo(F.w, g.v); } else { c.moveTo(g.v, 0); c.lineTo(g.v, F.h); } c.stroke(); c.setLineDash([]); });
    const k = S.sel; if (!k || !bset(S)[k]) return; const H = handles(S, k); const o = outside(S, k); const col = o ? '#ffb86b' : '#ffffff';
    c.strokeStyle = col; c.lineWidth = 1.3; c.setLineDash([4, 3]); c.beginPath(); H.corners.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); c.closePath(); c.stroke(); c.setLineDash([]);
    c.beginPath(); c.moveTo(H.top[0], H.top[1]); c.lineTo(H.rot[0], H.rot[1]); c.stroke();
    c.fillStyle = col; H.corners.forEach((p) => { c.fillRect(p[0] - 5, p[1] - 5, 10, 10); });
    [H.left, H.right].forEach((p) => { if (p) { c.save(); c.translate(p[0], p[1]); c.rotate(bset(S)[k].r * Math.PI / 180); rrect(c, -4, -9, 8, 18, 4); c.fill(); c.restore(); } });
    c.beginPath(); c.arc(H.rot[0], H.rot[1], 9, 0, 7); c.fill(); c.fillStyle = '#171230'; c.font = '900 12px Inter, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('↻', H.rot[0], H.rot[1] + 0.5); c.textAlign = 'left';
    const note = S.note || (o ? 'außerhalb des Bereichs' : ''); if (note) { const bb = bbox(S, k); const tx = clamp((bb.l + bb.r) / 2, 60, F.w - 60), ty = Math.min(F.h - 14, bb.b + 20); c.font = '800 10.5px Inter, sans-serif'; const w = c.measureText(note).width + 16; rrect(c, tx - w / 2, ty - 9, w, 18, 9); c.fillStyle = o && !S.note ? '#ffb86b' : '#ffffff'; c.fill(); c.fillStyle = '#171230'; c.textAlign = 'center'; c.fillText(note, tx, ty + 0.5); c.textAlign = 'left'; }
  }

  /* ---------- Bedienung ---------- */
  function hit(S, px, py) {
    const B = bset(S); const order = ik(S).reverse(); const sel = S.sel; if (sel && order.indexOf(sel) >= 0) { order.splice(order.indexOf(sel), 1); order.unshift(sel); }
    for (const k of order) { const b = B[k]; if (!b) continue; const g = geom(S, k), r = -b.r * Math.PI / 180; const dx = px - g.cx, dy = py - g.cy; const lx = dx * Math.cos(r) - dy * Math.sin(r), ly = dx * Math.sin(r) + dy * Math.cos(r); if (Math.abs(lx) <= g.w / 2 && Math.abs(ly) <= g.h / 2) return k; }
    return null;
  }
  /* Abstände wie in Photoshop: rastet so ein, dass der Abstand zu einem Nachbarn gleich groß ist wie ein Abstand, den andere Elemente schon haben – oder gleich groß nach oben und unten */
  function gapSnap(S, k, nx, ny) {
    const bb0 = bbox(S, k), bw = bb0.r - bb0.l, bh = bb0.b - bb0.t; const cx = nx + Wk(S, k) / 2, cy = ny + Hk(S, k) / 2; const l = cx - bw / 2, r = cx + bw / 2, t0 = cy - bh / 2;
    const O = ik(S).filter((o) => o !== k && bset(S)[o]).map((o) => ({ bb: bbox(S, o) })); const ov = (A) => Math.min(r, A.bb.r) - Math.max(l, A.bb.l) > 4;
    const col = O.slice().sort((a, b) => a.bb.t - b.bb.t); const gaps = [];
    for (let i = 0; i < col.length; i++) for (let j = i + 1; j < col.length; j++) { if (Math.min(col[i].bb.r, col[j].bb.r) - Math.max(col[i].bb.l, col[j].bb.l) <= 4) continue; const g = col[j].bb.t - col[i].bb.b; if (g >= 1 && g <= 140) gaps.push({ g: g, a: col[i], b: col[j] }); break; }
    const xm = (A, B2) => (Math.max(A.bb.l, B2.bb.l) + Math.min(A.bb.r, B2.bb.r)) / 2; let best = null;
    const tryC = (top, mk) => { const d = top - t0; if (Math.abs(d) <= 6 && (!best || Math.abs(d) < Math.abs(best.d))) best = { d: d, mk: mk, top: top }; };
    O.filter(ov).forEach((A) => gaps.forEach((G) => {
      tryC(A.bb.b + G.g, (top) => [{ y1: A.bb.b, y2: top, x: (Math.max(l, A.bb.l) + Math.min(r, A.bb.r)) / 2 }].concat(gaps.filter((H) => Math.abs(H.g - G.g) < 0.6).map((H) => ({ y1: H.a.bb.b, y2: H.b.bb.t, x: xm(H.a, H.b) }))));
      tryC(A.bb.t - G.g - bh, (top) => [{ y1: top + bh, y2: A.bb.t, x: (Math.max(l, A.bb.l) + Math.min(r, A.bb.r)) / 2 }].concat(gaps.filter((H) => Math.abs(H.g - G.g) < 0.6).map((H) => ({ y1: H.a.bb.b, y2: H.b.bb.t, x: xm(H.a, H.b) }))));
    }));
    const ab = O.filter((A) => ov(A) && A.bb.b <= cy).sort((a, b) => b.bb.b - a.bb.b)[0], be = O.filter((A) => ov(A) && A.bb.t >= cy).sort((a, b) => a.bb.t - b.bb.t)[0];
    if (ab && be) { const room = be.bb.t - ab.bb.b - bh; if (room >= 2) tryC(ab.bb.b + room / 2, (top) => [{ y1: ab.bb.b, y2: top, x: (Math.max(l, ab.bb.l) + Math.min(r, ab.bb.r)) / 2 }, { y1: top + bh, y2: be.bb.t, x: (Math.max(l, be.bb.l) + Math.min(r, be.bb.r)) / 2 }]); }
    return best ? { d: best.d, guides: best.mk(best.top).filter((g) => g.y2 - g.y1 >= 1).map((g) => ({ gap: true, x: g.x, y1: g.y1, y2: g.y2 })) } : null;
  }
  function snapMove(S, k, nx, ny, free) {
    if (free) { S.guides = []; return [nx, ny, false]; }
    const b = bset(S)[k], w = Wk(S, k) * b.s, h = Hk(S, k) * b.s, cx = nx + Wk(S, k) / 2, cy = ny + Hk(S, k) / 2; const F = fm(S);
    const tx = [[F.w / 2, 1], [SIDE, 0], [F.w - SIDE, 0]], ty = [[F.h / 2, 1], [TOP(S), 0], [BOT(S), 0]];
    ik(S).forEach((o) => { if (o !== k) { const g = geom(S, o); tx.push([g.cx - g.w / 2, 0], [g.cx, 0], [g.cx + g.w / 2, 0]); ty.push([g.cy - g.h / 2, 0], [g.cy, 0], [g.cy + g.h / 2, 0]); } });
    const best = (refs, tg) => { let bd = 1e9, res = null; refs.forEach((r) => tg.forEach((t) => { const dd = t[0] - r; if (Math.abs(dd) < Math.abs(bd) && Math.abs(dd) <= 6) { bd = dd; res = t; } })); return res ? { d: bd, t: res } : null; };
    const sx = best([cx - w / 2, cx, cx + w / 2], tx), sy = best([cy - h / 2, cy, cy + h / 2], ty); S.guides = [];
    if (sx) { nx += sx.d; S.guides.push({ v: sx.t[0], h: false, c: sx.t[1] ? '#00e5ff' : '#ff4fa8' }); }
    const gs = gapSnap(S, k, nx, ny); let ds = false;
    if (gs && (!sy || Math.abs(gs.d) <= Math.abs(sy.d))) { ny += gs.d; gs.guides.forEach((g) => S.guides.push(g)); ds = true; S.note = 'gleicher Abstand'; }
    else if (sy) { ny += sy.d; S.guides.push({ v: sy.t[0], h: true, c: sy.t[1] ? '#00e5ff' : '#ff4fa8' }); }
    return [nx, ny, (!!sx && !!sy) && !ds];
  }
  function save(S) { clearTimeout(S._t); S._t = setTimeout(() => { S.o.onDesign && S.o.onDesign({ cfg: S.cfg, B: S.B }); }, 250); }

  function open(o) {
    close();
    const S = mk(o); S.tpls = JSON.parse(JSON.stringify(o.tpls || [])); cur = S; ensure(S); if (S.imgs.logo) logoAR(S, () => { ensure(S); paint(S); });
    const root = document.createElement('div'); S.root = root; root.id = 'blDesigner';
    root.style.cssText = 'position:fixed;inset:0;z-index:9000;background:rgba(8,5,22,.82);display:flex;padding:16px;overflow:auto;font-family:Inter,sans-serif;color:#ecebff';
    root.innerHTML = '<style>#blDesigner #dsTab>*{flex:none}</style>' + html(S); document.body.appendChild(root);
    const cv = q(root, '#dsCv'); S.cv = cv; S.c = cv.getContext('2d'); S.redraw = () => paint(S);
    root.addEventListener('mousedown', (e) => { if (e.target === root) close(); });
    wire(S); fit2(S); controls(S);
    [S.cfg.hf, S.cfg.bf, S.cfg.tf, S.cfg.cf].forEach((f) => loadFont(f).then(() => paint(S)));
    paint(S);
  }
  function logoAR(S, cb) { const im = new Image(); im.onload = () => { S.logoAR = im.width / im.height; cb && cb(); }; im.src = S.imgs.logo; }
  function close() { if (!cur) return; const S = cur; cur = null; clearTimeout(S._t); if (S.keyFn) document.removeEventListener('keydown', S.keyFn); if (S.vid) { try { S.vid.el.pause(); URL.revokeObjectURL(S.vid.url); } catch (e) { /* egal */ } } S.o.onDesign && S.o.onDesign({ cfg: S.cfg, B: S.B }); if (S.root.parentNode) S.root.parentNode.removeChild(S.root); S.o.onClose && S.o.onClose(); }

  function fit2(S) { const F = fm(S), cv = S.cv; cv.style.width = F.w + 'px'; cv.style.height = F.h + 'px'; cv.width = F.w * 2; cv.height = F.h * 2; }
  function paint(S) { if (!S.cv || cur !== S) return; const c = S.c; c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, S.cv.width, S.cv.height); draw(S, c, 2, true); info(S); }
  function info(S) {
    const k = S.sel, b = bset(S)[k]; const r = S.root; const on = !!b && isD(k); const sb = q(r, '#dsSameBtn'); if (sb) { sb.disabled = !on; sb.style.opacity = on ? '1' : '.45'; sb.style.cursor = on ? 'pointer' : 'default'; q(r, '#dsSameTx').textContent = on ? 'Überträgt Größe, Breite, Drehung und waagerechte Lage von „' + nameOf(S, k) + '“ auf alle anderen Tage.' : 'Tag anklicken – dann kannst du seine Einstellungen auf alle anderen Tage übertragen.'; }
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
        const sd = [['L', H.left], ['R', H.right]].find((x) => x[1] && Math.hypot(p[0] - x[1][0], p[1] - x[1][1]) < 12);
        if (sd) { S.drag = { m: 'wid', k: S.sel, side: sd[0] }; cv.setPointerCapture(e.pointerId); e.preventDefault(); return; }
        if (H.corners.some((c) => Math.hypot(p[0] - c[0], p[1] - c[1]) < 11)) { S.drag = { m: 'scl', k: S.sel, s0: B[S.sel].s, d0: Math.hypot(p[0] - g.cx, p[1] - g.cy) }; cv.setPointerCapture(e.pointerId); e.preventDefault(); return; } }
      const k = hit(S, p[0], p[1]); if (k) { S.sel = k; const b = B[k]; S.drag = { m: 'mov', k: k, ox: p[0] - b.x, oy: p[1] - b.y }; cv.setPointerCapture(e.pointerId); } else S.sel = null;
      paint(S); e.preventDefault();
    });
    cv.addEventListener('pointermove', (e) => {
      const D = S.drag; if (!D) return; const p = pt(e), b = bset(S)[D.k]; S.cfg.auto = false; S.note = '';
      const free = e.ctrlKey || e.metaKey;
      if (D.m === 'mov') { const rr = snapMove(S, D.k, p[0] - D.ox, p[1] - D.oy, free); if (free) S.note = 'frei – ohne Einrasten'; b.x = rr[0]; b.y = rr[1]; if (rr[2]) S.note = 'ausgerichtet'; }
      else if (D.m === 'rot') { const g = geom(S, D.k); let a = Math.atan2(p[1] - g.cy, p[0] - g.cx) * 180 / Math.PI + 90; a = ((a + 180) % 360 + 360) % 360 - 180; const n = Math.round(a / 90) * 90; S.guides = []; if (!free && Math.abs(a - n) <= 4) { a = n; S.note = 'gerade ✓'; S.guides = [{ v: g.cy, h: true, c: '#00e5ff', dash: true }]; } else S.note = Math.round(a) + '°'; b.r = Math.round(a * 10) / 10; }
      else if (D.m === 'wid') { const g = geom(S, D.k), r = b.r * Math.PI / 180, ux = Math.cos(r), uy = Math.sin(r); const lx = ((p[0] - g.cx) * ux + (p[1] - g.cy) * uy) / b.s; const W0 = Wk(S, D.k); let W1 = D.side === 'R' ? lx + W0 / 2 : W0 / 2 - lx; W1 = clamp(W1, 180, 340); const dW = (W1 - W0) * (D.side === 'R' ? 1 : -1) / 2 * b.s; const H0 = Hk(S, D.k); const ncx = g.cx + ux * dW, ncy = g.cy + uy * dW; b.w = Math.round(W1); b.x = ncx - W1 / 2; b.y = ncy - H0 / 2; S.note = Math.round(W1) + ' breit'; }
      else { const g = geom(S, D.k); let s = D.s0 * Math.hypot(p[0] - g.cx, p[1] - g.cy) / D.d0; s = clamp(s, 0.3, 1.5); if (!free && Math.abs(s - 1) < 0.03) { s = 1; S.note = '100 %'; } else S.note = Math.round(s * 100) + ' %'; b.s = s; }
      if (D.k === 'L') fitLogo(S);
      paint(S);
    });
    S.keyFn = (e) => {
      if (cur !== S || !S.sel || !bset(S)[S.sel]) return; const tg = e.target; if (tg && /^(INPUT|SELECT|TEXTAREA)$/.test(tg.tagName)) return;
      const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]; if (!d || e.ctrlKey && false) return;
      const st = e.shiftKey ? 10 : 1, b = bset(S)[S.sel]; b.x += d[0] * st; b.y += d[1] * st; if (S.sel === 'L') fitLogo(S); S.cfg.auto = false; paint(S); save(S); e.preventDefault();
    };
    document.addEventListener('keydown', S.keyFn);
    const up = () => { if (!S.drag) return; S.drag = null; S.guides = []; S.note = ''; paint(S); save(S); };
    cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
    r.addEventListener('click', (e) => {
      const t = e.target.closest('[data-tab],[data-sw],[data-al],[data-fmt],[data-cv],[data-gr],[data-sh],[data-kf],[data-so],[data-ts],[data-tpl],[data-act]'); if (!t) return; const d = t.dataset;
      if (d.tab) { S.tab = d.tab; controls(S); return; }
      if (d.sw) { S.cfg[d.sw] = d.v; chg(S); return; }
      if (d.al) { S.cfg.hal = d.al; chg(S); return; }
      if (d.gr) { S.cfg.grad = +d.gr; chg(S); return; }
      if (d.tpl) { tplAct(S, d.tpl, d.id); return; }
      if (d.sh) { S.cfg.sh = d.sh; chg(S); return; }
      if (d.kf) { S.cfg.kf = d.kf; chg(S); return; }
      if (d.so) { S.cfg.so = d.so === '1'; chg(S); return; }
      if (d.ts) { S.cfg.ts = d.ts; chg(S); return; }
      if (d.cv) { S.cfg.cv = d.cv === '1'; chg(S); return; }
      if (d.fmt) { S.cfg.fmt = d.fmt; if (!bset(S).T) S.cfg.auto = true; ensure(S); fit2(S); chg(S); return; }
      const a = d.act;
      if (a === 'close') close();
      else if ((a === 'straight' || a === 'center') && !S.sel) toast(S, 'Tippe zuerst ein Element in der Vorschau an');
      else if (a === 'straight') { bset(S)[S.sel].r = 0; S.cfg.auto = false; chg(S); }
      else if (a === 'center') { const k = S.sel; bset(S)[k].x = fm(S).w / 2 - Wk(S, k) / 2; S.cfg.auto = false; chg(S); }
      else if (a === 'same') { const k = S.sel; if (k && isD(k)) { const b0 = bset(S)[k]; DK.forEach((x) => { if (x !== k) { const o = bset(S)[x]; o.s = b0.s; o.w = b0.w; o.r = b0.r; o.x = b0.x; } }); S.cfg.auto = false; chg(S); toast(S, 'Auf alle Tage übernommen: Größe, Breite, Drehung und Lage'); } }
      else if (a === 'auto') { autoKeep(S); chg(S); toast(S, S.note); S.note = ''; }
      else if (a === 'vdup') uploadVid(S);
      else if (a === 'vddel') { delete S.imgs.vid; delete S.imgs.vidName; if (S.vid) { try { S.vid.el.pause(); URL.revokeObjectURL(S.vid.url); } catch (e) { /* egal */ } } S.vid = null; S.o.onImg && S.o.onImg({ vid: null, vidName: null }); chg(S); }
      else if (a === 'bgup' || a === 'lgup') upload(S, a === 'bgup' ? 'bg' : 'logo');
      else if (a === 'bgdel') { delete S.imgs.bg; S.cfg.bgz = 100; S.cfg.bgx = 0; S.cfg.bgy = 0; S.o.onImg && S.o.onImg({ bg: null }); chg(S); controls(S); }
      else if (a === 'lgdel') { delete S.imgs.logo; if (S.sel === 'L') S.sel = null; S.o.onImg && S.o.onImg({ logo: null }); chg(S); controls(S); }
      else if (a === 'png') render(S, 'save'); else if (a === 'copy') render(S, 'copy');
    });
    r.addEventListener('input', (e) => {
      const t = e.target, id = t.id; if (!id) return;
      if (id === 'dsVt') { vidSeek(S, +t.value); return; }
      if (id === 'dsVb') { S.cfg.vb = t.value; paint(S); save(S); return; }
      const RV = { dsKo: ['ko', ' %'], dsBw: ['bdw', ' px'], dsBo: ['bdo', ' %'], dsCs: ['cs', ' %'], dsVo: ['vo', ' %'], dsVz: ['vz', ' %'], dsVx: ['vx', ''], dsVy: ['vy', ''] };
      const FK = { dsHf: 'hf', dsBf: 'bf', dsTf: 'tf', dsCf: 'cf' };
      if (FK[id]) { S.cfg[FK[id]] = t.value; loadFont(t.value).then(() => paint(S)); } else if (RV[id]) S.cfg[RV[id][0]] = +t.value; else if (id === 'dsBgz') S.cfg.bgz = +t.value; else if (id === 'dsBgx') S.cfg.bgx = +t.value; else if (id === 'dsBgy') S.cfg.bgy = +t.value;
      else if (id === 'dsHt') S.cfg.ht = t.value; else if (id === 'dsDs') { S.cfg.ds = t.value; S.cfg.auto = S.cfg.auto || false; }
      else if (id === 'dsKw') { S.cfg.kw = +t.value; S.cfg.auto = true; ensure(S); } else if (id === 'dsDim') S.cfg.dim = +t.value;
      else if (id === 'dsSz') { if (!S.sel) return; bset(S)[S.sel].s = +t.value / 100; S.cfg.auto = false; } else if (id === 'dsRt') { if (!S.sel) return; bset(S)[S.sel].r = +t.value; S.cfg.auto = false; }
      else if (/^dsCol_/.test(id)) { S.cfg[id.slice(6)] = t.value; } else return;
      if (id === 'dsDs' || id === 'dsKw' || id === 'dsCs') { if (S.cfg.auto) auto(S); } paint(S); save(S);
      if (id === 'dsSz' || id === 'dsRt') { if (S.sel === 'L') { fitLogo(S); paint(S); } }
      if (RV[id]) q(S.root, '#' + id + 'V').textContent = S.cfg[RV[id][0]] + RV[id][1];
      if (id === 'dsBgz') q(S.root, '#dsBgzV').textContent = S.cfg.bgz + ' %'; if (id === 'dsBgx') q(S.root, '#dsBgxV').textContent = S.cfg.bgx; if (id === 'dsBgy') q(S.root, '#dsBgyV').textContent = S.cfg.bgy;
      if (id === 'dsKw') q(S.root, '#dsKwV').textContent = S.cfg.kw; if (id === 'dsDim') q(S.root, '#dsDimV').textContent = S.cfg.dim + ' %';
    });
  }
  function tplAct(S, a, id) {
    const L = S.tpls = S.tpls || []; const push = () => { S.o.onTpl && S.o.onTpl(L.slice()); };
    const snap = (v) => { v.cfg = JSON.parse(JSON.stringify(S.cfg)); v.B = JSON.parse(JSON.stringify(S.B)); v.bg = S.imgs.bg || null; v.bgName = S.imgs.bgName || null; v.logo = S.imgs.logo || null; v.logoName = S.imgs.logoName || null; v.vid = S.imgs.vid || null; v.vidName = S.imgs.vidName || null; return v; };
    if (a === 'save') {
      const inp = q(S.root, '#dsTn'); const nm = (inp && inp.value || '').trim(); if (!nm) { toast(S, 'Gib der Vorlage zuerst einen Namen'); return; }
      const ex = L.find((v) => v.name.toLowerCase() === nm.toLowerCase());
      if (ex) { snap(ex); toast(S, 'Vorlage „' + ex.name + '“ aktualisiert'); } else { L.push(snap({ id: 't' + Date.now().toString(36), name: nm })); toast(S, 'Vorlage „' + nm + '“ gespeichert'); }
      push(); controls(S); return;
    }
    const v = L.find((x) => x.id === id); if (!v) return;
    if (a === 'del') { L.splice(L.indexOf(v), 1); push(); controls(S); toast(S, 'Vorlage gelöscht'); return; }
    if (a === 'upd') { snap(v); push(); controls(S); toast(S, 'Vorlage „' + v.name + '“ überschrieben'); return; }
    if (a === 'load') {
      S.cfg = Object.assign({}, DEF, JSON.parse(JSON.stringify(v.cfg))); S.B = JSON.parse(JSON.stringify(v.B)); S.sel = null;
      const im = { bg: v.bg || null, bgName: v.bgName || null, logo: v.logo || null, logoName: v.logoName || null, vid: v.vid || null, vidName: v.vidName || null };
      if (S.vid) { try { S.vid.el.pause(); URL.revokeObjectURL(S.vid.url); } catch (e) { /* egal */ } S.vid = null; }
      ['bg', 'logo', 'vid'].forEach((k) => { if (im[k]) { S.imgs[k] = im[k]; S.imgs[k + 'Name'] = im[k + 'Name']; } else { delete S.imgs[k]; delete S.imgs[k + 'Name']; } });
      S.o.onImg && S.o.onImg(im);
      [S.cfg.hf, S.cfg.bf, S.cfg.tf, S.cfg.cf].forEach((f) => loadFont(f).then(() => paint(S)));
      const fin = () => { ensure(S); fit2(S); chg(S); toast(S, 'Vorlage „' + v.name + '“ geladen'); };
      if (im.logo) logoAR(S, fin); else fin();
    }
  }
  function chg(S) { paint(S); controls(S); save(S); }

  function vidGrab(S) {
    const V = S.vid; if (!V) return; const v = V.el; const k = Math.min(1, 1080 / Math.max(v.videoWidth, v.videoHeight)); const cv = document.createElement('canvas'); cv.width = Math.round(v.videoWidth * k); cv.height = Math.round(v.videoHeight * k); cv.getContext('2d').drawImage(v, 0, 0, cv.width, cv.height);
    if (S.imgs.vid) delete S.pics[S.imgs.vid]; S.imgs.vid = cv.toDataURL('image/jpeg', 0.88); paint(S); clearTimeout(S._vt); S._vt = setTimeout(() => { S.o.onImg && S.o.onImg({ vid: S.imgs.vid, vidName: S.imgs.vidName }); }, 500);
  }
  function vidSeek(S, val) {
    const V = S.vid; if (!V) return; V.t = val; const tm = val / 1000 * V.el.duration; const lb = q(S.root, '#dsVtV'); if (lb) lb.textContent = Math.round(tm * 10) / 10 + ' s';
    if (V.busy) { V.pending = tm; return; } V.busy = true; V.el.currentTime = tm;
  }
  function uploadVid(S) {
    const inp = document.createElement('input'); inp.type = 'file'; inp.accept = 'video/*';
    inp.onchange = () => {
      const f = inp.files && inp.files[0]; if (!f) return; if (S.vid) { try { URL.revokeObjectURL(S.vid.url); } catch (e) { /* egal */ } }
      const url = URL.createObjectURL(f); const v = document.createElement('video'); v.muted = true; v.playsInline = true; v.preload = 'auto';
      const V = { el: v, url: url, t: 0, busy: true, pending: null };
      v.onerror = () => { toast(S, 'Dieses Video lässt sich hier nicht lesen (am besten MP4 oder WebM)'); };
      v.onloadedmetadata = () => { S.vid = V; S.imgs.vidName = f.name; v.currentTime = 0.01; };
      v.onseeked = () => { vidGrab(S); V.busy = false; if (V.pending != null) { const tm = V.pending; V.pending = null; V.busy = true; v.currentTime = tm; } else if (!V.shown) { V.shown = true; controls(S); } };
      v.src = url;
    };
    inp.click();
  }
  function upload(S, what) {
    const inp = document.createElement('input'); inp.type = 'file'; inp.accept = 'image/*';
    inp.onchange = () => { const f = inp.files && inp.files[0]; if (!f) return; const fr = new FileReader(); fr.onload = () => { const im = new Image(); im.onload = () => {
      const max = what === 'bg' ? 1920 : 512; const k = Math.min(1, max / Math.max(im.width, im.height)); const cv = document.createElement('canvas'); cv.width = Math.round(im.width * k); cv.height = Math.round(im.height * k); cv.getContext('2d').drawImage(im, 0, 0, cv.width, cv.height);
      const url = what === 'bg' ? cv.toDataURL('image/jpeg', 0.86) : cv.toDataURL('image/png'); S.imgs[what] = url; S.imgs[what + 'Name'] = f.name;
      if (what === 'logo') { S.logoAR = cv.width / cv.height; Object.keys(S.B).forEach((fk) => { if (S.B[fk]) delete S.B[fk].L; }); ensure(S); } else { S.cfg.bgz = 100; S.cfg.bgx = 0; S.cfg.bgy = 0; }
      S.o.onImg && S.o.onImg({ [what]: url, [what + 'Name']: f.name }); chg(S); controls(S); }; im.src = fr.result; }; fr.readAsDataURL(f); };
    inp.click();
  }
  function render(S, mode) {
    Promise.all([S.cfg.hf, S.cfg.bf, S.cfg.tf, S.cfg.cf].map(loadFont)).then(() => {
      const F = fm(S); const cv = document.createElement('canvas'); cv.width = F.ex; cv.height = F.ey; const c = cv.getContext('2d');
      draw(S, c, F.ex / F.w, false);
      cv.toBlob((bl) => {
        if (!bl) { toast(S, 'Das Bild konnte nicht erstellt werden'); return; }
        if (mode === 'copy') { try { navigator.clipboard.write([new ClipboardItem({ 'image/png': bl })]).then(() => toast(S, 'Bild in die Zwischenablage kopiert'), () => toast(S, 'Kopieren hat nicht geklappt – bitte „Als Bild speichern“ nutzen')); } catch (e) { toast(S, 'Kopieren hat nicht geklappt – bitte „Als Bild speichern“ nutzen'); } return; }
        const name = 'Streamplan ' + S.o.week.key + ' ' + S.cfg.fmt.replace(':', 'x') + '.png';
        const fr = new FileReader(); fr.onload = () => { const b64 = String(fr.result).split(',')[1]; if (S.o.onSave) S.o.onSave(name, b64, bl, (m) => toast(S, m)); }; fr.readAsDataURL(bl);
      }, 'image/png');
    });
  }
  function toast(S, m) { const t = q(S.root, '#dsToast'); if (!t) return; t.textContent = m; t.style.opacity = 1; clearTimeout(S._tt); S._tt = setTimeout(() => { t.style.opacity = 0; }, 4200); }

  /* ---------- Bedienfeld ---------- */
  const inpCss = 'padding:6px 9px;border-radius:9px;border:1px solid rgba(255,255,255,.14);background:rgba(0,0,0,.28);color:#fff;font-size:12.5px;font-family:inherit;box-sizing:border-box';
  const btnCss = 'padding:6px 10px;border-radius:9px;border:1px solid rgba(255,255,255,.16);background:rgba(132,112,255,.12);color:#fff;font-size:12.5px;font-weight:700;cursor:pointer;font-family:inherit';
  const row = (l, c) => '<div style="display:flex;align-items:center;gap:10px;min-height:30px"><span style="width:84px;flex:none;font-size:12.5px;color:#cfcaf0">' + l + '</span><div style="flex:1;min-width:0;display:flex;align-items:center;gap:8px;flex-wrap:wrap">' + c + '</div></div>';
  const sec = (t) => '<span style="font-size:10.5px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:#8d87c0;margin:8px 0 1px;padding-top:6px;border-top:1px solid rgba(255,255,255,.07)">' + t + '</span>';
  const sel = (id, opts, v) => '<select id="' + id + '" style="' + inpCss + ';min-width:150px">' + opts.map((o) => { const a = Array.isArray(o) ? o : [o, o]; return '<option value="' + a[0] + '"' + (a[0] === v ? ' selected' : '') + '>' + a[1] + '</option>'; }).join('') + '</select>';
  function swatches(S, key) { const v = String(S.cfg[key]).toLowerCase(); return '<div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap">' + SW[key].map((c) => '<span data-sw="' + key + '" data-v="' + c + '" style="width:20px;height:20px;border-radius:50%;background:' + c + ';cursor:pointer;box-sizing:border-box;border:2px solid ' + (v === c ? '#fff' : 'rgba(255,255,255,.25)') + ';box-shadow:' + (v === c ? '0 0 0 2px var(--hl,#ff0082)' : 'none') + '"></span>').join('') + '<input type="color" id="dsCol_' + key + '" value="' + S.cfg[key] + '" title="Eigene Farbe (mit Hex-Code)" style="width:24px;height:24px;padding:0;border:1px solid rgba(255,255,255,.25);border-radius:50%;background:none;cursor:pointer"></div>'; }
  const seg = (items, cur, attr) => '<div style="display:flex;gap:5px;flex-wrap:wrap">' + items.map((a) => '<span data-' + attr + '="' + a[0] + '" style="padding:5px 11px;border-radius:9px;cursor:pointer;font-size:12.5px;font-weight:700;border:1px solid ' + (cur === a[0] ? 'var(--hl,#ff0082)' : 'rgba(255,255,255,.14)') + ';background:' + (cur === a[0] ? 'color-mix(in srgb,var(--hl,#ff0082) 16%,transparent)' : 'rgba(0,0,0,.2)') + '">' + a[1] + '</span>').join('') + '</div>';
  const rng = (id, mn, mx, v, vid, vt) => '<input type="range" id="' + id + '" min="' + mn + '" max="' + mx + '" value="' + v + '" style="flex:1;min-width:90px"><span id="' + vid + '" style="width:46px;text-align:right;font-size:12px;font-weight:700">' + vt + '</span>';
  const mini = (l, c) => '<div style="display:flex;align-items:center;gap:8px;min-width:0"><span style="width:62px;flex:none;font-size:12.5px;color:#cfcaf0">' + l + '</span>' + c + '</div>';
  const pair = (a, b) => '<div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;min-height:30px;align-items:center">' + a + b + '</div>';
  function selF(id, v) {
    const g = GF.slice().sort((a, b2) => a.localeCompare(b2)); const has = SYSF.indexOf(v) >= 0 || g.indexOf(v) >= 0; const o = (f) => '<option' + (f === v ? ' selected' : '') + '>' + f + '</option>';
    return '<select id="' + id + '" style="' + inpCss + ';width:160px">' + (has ? '' : o(v)) + '<optgroup label="Auf dem PC">' + SYSF.map(o).join('') + '</optgroup><optgroup label="Google Fonts">' + g.map(o).join('') + '</optgroup></select>';
  }
  function blendSel(id, v) {
    const G = [['Normal', [['normal', 'Normal']]], ['Abdunkeln', [['darken', 'Abdunkeln'], ['multiply', 'Multiplizieren'], ['color-burn', 'Farbig nachbelichten'], ['linear-burn', 'Linear nachbelichten'], ['darker-color', 'Dunklere Farbe']]], ['Aufhellen', [['lighten', 'Aufhellen'], ['screen', 'Negativ multiplizieren'], ['color-dodge', 'Farbig abwedeln'], ['linear-dodge', 'Linear abwedeln (Add.)'], ['lighter-color', 'Hellere Farbe']]], ['Kontrast', [['overlay', 'Ineinanderkopieren'], ['soft-light', 'Weiches Licht'], ['hard-light', 'Hartes Licht'], ['vivid-light', 'Strahlendes Licht'], ['linear-light', 'Lineares Licht'], ['pin-light', 'Lichtpunkt'], ['hard-mix', 'Hart mischen']]], ['Differenz', [['difference', 'Differenz'], ['exclusion', 'Ausschluss'], ['subtract', 'Subtrahieren'], ['divide', 'Dividieren']]], ['Farbe', [['hue', 'Farbton'], ['saturation', 'Sättigung'], ['color', 'Farbe'], ['luminosity', 'Luminanz']]]];
    return '<select id="' + id + '" style="' + inpCss + ';width:200px">' + G.map((g) => '<optgroup label="' + g[0] + '">' + g[1].map((o) => '<option value="' + o[0] + '"' + (o[0] === v ? ' selected' : '') + '>' + o[1] + '</option>').join('') + '</optgroup>').join('') + '</select>';
  }
  const thumb = (url, fb) => '<div style="width:30px;height:40px;border-radius:6px;flex:none;border:1px solid rgba(255,255,255,.15);background:' + (url ? 'url(' + url + ') center/cover' : fb) + '"></div>';
  const nm = (t) => '<span style="font-size:12px;color:#a49fcf;flex:1;min-width:60px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + t + '</span>';

  function tabHtml(S) {
    const c = S.cfg;
    if (S.tab === 'img') return sec('Hintergrund').replace('margin:8px 0 1px;padding-top:6px;border-top:1px solid rgba(255,255,255,.07)', 'margin:0')
      + row('Bild', thumb(S.imgs.bg, 'linear-gradient(' + GRADS[c.grad][1].join(',') + ')') + nm(S.imgs.bg ? (S.imgs.bgName || 'Eigenes Bild') : 'Kein eigenes Bild') + '<button type="button" data-act="bgup" style="' + btnCss + '">Bild hochladen …</button>' + (S.imgs.bg ? '<button type="button" data-act="bgdel" style="' + btnCss + '">Entfernen</button>' : ''))
      + (S.imgs.bg ? row('Bildgröße', rng('dsBgz', 50, 300, c.bgz, 'dsBgzV', c.bgz + ' %')) + pair(mini('Horizontal', rng('dsBgx', -100, 100, c.bgx, 'dsBgxV', c.bgx)), mini('Vertikal', rng('dsBgy', -100, 100, c.bgy, 'dsBgyV', c.bgy))) : '')
      + row('Farbverlauf', '<div style="display:flex;flex-wrap:wrap;gap:6px;flex:1">' + GRADS.map((g, i) => '<span data-gr="' + i + '" title="' + (i + 1) + ' · ' + g[0] + '" style="width:28px;height:28px;border-radius:8px;cursor:pointer;box-sizing:border-box;background:linear-gradient(' + (i % 2 ? '135deg' : '180deg') + ',' + g[1].join(',') + ');border:2px solid ' + (c.grad === i ? '#fff' : 'rgba(255,255,255,.18)') + ';box-shadow:' + (c.grad === i ? '0 0 0 2px var(--hl,#ff0082)' : 'none') + '"></span>').join('') + '</div>')
      + row('Abdunkeln', rng('dsDim', 0, 70, c.dim, 'dsDimV', c.dim + ' %'))
      + sec('Video-Ebene (ein Bild daraus)')
      + row('Video', thumb(S.imgs.vid, 'rgba(0,0,0,.28)') + nm(S.imgs.vid ? (S.imgs.vidName || 'Video') : 'Kein Video') + '<button type="button" data-act="vdup" style="' + btnCss + '">Video hochladen …</button>' + (S.imgs.vid ? '<button type="button" data-act="vddel" style="' + btnCss + '">Entfernen</button>' : ''))
      + (S.imgs.vid ? (S.vid ? row('Zeitpunkt', rng('dsVt', 0, 1000, S.vid.t, 'dsVtV', Math.round(S.vid.t / 1000 * S.vid.el.duration * 10) / 10 + ' s')) : '<span style="font-size:11.5px;color:#8d87c0;padding-left:94px">Für einen anderen Zeitpunkt das Video noch einmal hochladen.</span>')
        + row('Mischmodus', blendSel('dsVb', c.vb)) + row('Deckkraft', rng('dsVo', 0, 100, c.vo, 'dsVoV', c.vo + ' %'))
        + row('Bildgröße', rng('dsVz', 50, 300, c.vz, 'dsVzV', c.vz + ' %')) + pair(mini('Horizontal', rng('dsVx', -100, 100, c.vx, 'dsVxV', c.vx)), mini('Vertikal', rng('dsVy', -100, 100, c.vy, 'dsVyV', c.vy))) : '')
      + sec('Logo')
      + row('Logo', thumb(S.imgs.logo, 'rgba(0,0,0,.28)').replace('center/cover', 'center/contain no-repeat') + nm(S.imgs.logo ? 'Gespeichert – bleibt, bis du ein neues hochlädst.' : 'Ohne Logo wird nichts angezeigt.') + '<button type="button" data-act="lgup" style="' + btnCss + '">' + (S.imgs.logo ? 'Neues Logo …' : 'Logo hochladen …') + '</button>' + (S.imgs.logo ? '<button type="button" data-act="lgdel" style="' + btnCss + '">Entfernen</button>' : ''));
    if (S.tab === 'head') return row('Text', '<input id="dsHt" value="' + String(c.ht).replace(/"/g, '&quot;') + '" maxlength="40" style="' + inpCss + ';width:220px">')
      + row('Schriftart', selF('dsHf', c.hf)) + row('Farbe', swatches(S, 'hc')) + row('Ausrichtung', seg([['left', 'Links'], ['center', 'Zentriert'], ['right', 'Rechts']], c.hal, 'al'))
      + row('Datum', sel('dsDs', [['long', '14. – 20. Dezember'], ['short', '14.12. – 20.12.'], ['kw', 'KW 51'], ['kwlong', 'KW 51 · 14. – 20. Dezember'], ['none', 'Kein Datum']], c.ds));
    if (S.tab === 'day') return sec('Tag-Kasten (z. B. MO 14.12.)').replace('margin:8px 0 1px;padding-top:6px;border-top:1px solid rgba(255,255,255,.07)', 'margin:0')
      + row('Schriftart', selF('dsBf', c.bf)) + row('Farbe', swatches(S, 'ac')) + row('Textfarbe', swatches(S, 'tt')) + row('Form', seg([['pill', 'Pille'], ['tilt', 'Schräg']], c.ts, 'ts'))
      + sec('Uhrzeit') + row('Schriftart', selF('dsTf', c.tf)) + row('Farbe', swatches(S, 'tc'))
      + sec('Kategorie') + row('Schriftart', selF('dsCf', c.cf)) + row('Farbe', swatches(S, 'cc'))
      + sec('Cover der Kategorien') + row('Anzeigen', seg([['1', 'An'], ['0', 'Aus']], c.cv ? '1' : '0', 'cv')) + row('Größe', rng('dsCs', 60, 180, c.cs, 'dsCsV', c.cs + ' %'));
    if (S.tab === 'card') return sec('Form').replace('margin:8px 0 1px;padding-top:6px;border-top:1px solid rgba(255,255,255,.07)', 'margin:0')
      + '<div style="display:flex;flex-wrap:wrap;gap:6px">' + SHAPES.map((x) => '<span data-sh="' + x[0] + '" style="cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:1px;padding:3px 4px;border-radius:9px;border:1px solid ' + (c.sh === x[0] ? 'var(--hl,#ff0082)' : 'rgba(255,255,255,.14)') + ';background:' + (c.sh === x[0] ? 'color-mix(in srgb,var(--hl,#ff0082) 16%,transparent)' : 'rgba(0,0,0,.2)') + '"><img src="' + shapeThumb(x[0]) + '" width="46" height="22" alt=""><span style="font-size:10.5px;font-weight:700">' + x[1] + '</span></span>').join('') + '</div>'
      + sec('Fläche') + row('Füllung', seg([['solid', 'Einfarbig'], ['grad', 'Verlauf']], c.kf, 'kf')) + row(c.kf === 'grad' ? 'Farbe links' : 'Farbe', swatches(S, 'kc')) + (c.kf === 'grad' ? row('Farbe rechts', swatches(S, 'k2')) : '') + row('Deckkraft', rng('dsKo', 0, 100, c.ko, 'dsKoV', c.ko + ' %'))
      + row('Versatz-Fläche', seg([['1', 'An'], ['0', 'Aus']], c.so ? '1' : '0', 'so')) + (c.so ? row('Versatz-Farbe', swatches(S, 'sc')) : '')
      + sec('Rahmen') + row('Stärke', rng('dsBw', 0, 6, c.bdw, 'dsBwV', c.bdw + ' px')) + row('Farbe', swatches(S, 'bdc')) + row('Deckkraft', rng('dsBo', 0, 100, c.bdo, 'dsBoV', c.bdo + ' %'))
      + sec('Größe') + row('Breite', rng('dsKw', 240, 340, c.kw, 'dsKwV', c.kw)) + '<span style="font-size:11.5px;color:#8d87c0;line-height:1.45">Einzelne Tage ziehst du an den seitlichen Griffen breiter.</span>';
    const L = S.tpls || [];
    return '<span style="font-size:12px;color:#a49fcf;line-height:1.45">Eine Vorlage merkt sich alle Einstellungen dieses Designers (Farben, Schriften, Positionen, Größen, Verlauf, Hintergrundbild, Video-Bild und Logo). So sieht jede Woche gleich aus.</span>'
      + row('Name', '<input id="dsTn" maxlength="40" placeholder="z. B. Standard" style="' + inpCss + ';width:190px"><button type="button" data-tpl="save" style="' + btnCss + '">Als Vorlage speichern</button>')
      + (L.length ? L.map((v) => '<div style="display:flex;align-items:center;gap:8px;padding:6px 0;border-top:1px solid rgba(255,255,255,.08)"><span style="width:26px;height:26px;border-radius:8px;flex:none;background:linear-gradient(180deg,' + (GRADS[v.cfg.grad] || GRADS[0])[1].join(',') + ')"></span><span style="flex:1;min-width:0;font-size:13px;font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + String(v.name).replace(/</g, '&lt;') + '</span><button type="button" data-tpl="load" data-id="' + v.id + '" style="' + btnCss + '">Laden</button><button type="button" data-tpl="upd" data-id="' + v.id + '" title="Mit den aktuellen Einstellungen überschreiben" style="' + btnCss + '">Überschreiben</button><button type="button" data-tpl="del" data-id="' + v.id + '" style="' + btnCss + '">Löschen</button></div>').join('') : '<span style="font-size:12px;color:#8d87c0">Noch keine Vorlage gespeichert.</span>');
  }
  const TABS = [['img', 'Bilder'], ['head', 'Überschrift'], ['day', 'Tage'], ['card', 'Karte'], ['tpl', 'Vorlagen']];
  function html(S) {
    const tabs = TABS;
    return '<style>#blDesigner #dsTab>*{flex:none}#blDesigner select{color-scheme:dark}</style><div style="margin:auto;width:min(1180px,100%);height:min(880px,calc(100vh - 32px));flex:none;border-radius:22px;background:#17113a;border:1px solid rgba(255,255,255,.12);box-shadow:0 30px 80px rgba(0,0,0,.6);display:grid;grid-template-columns:minmax(0,1fr) 404px;overflow:hidden">'
      + '<div style="padding:18px 22px 16px;display:flex;flex-direction:column;gap:8px;min-height:0;min-width:0"><div style="display:flex;align-items:center"><span style="font-size:19px;font-weight:800;flex:1">Designer</span><button type="button" data-act="close" aria-label="Schließen" style="border:0;background:none;color:#a49fcf;font-size:20px;cursor:pointer">✕</button></div>'
      + '<div id="dsTabs" style="display:flex;gap:4px;border-bottom:1px solid rgba(255,255,255,.1);padding-bottom:8px">' + tabs.map((t) => '<span data-tab="' + t[0] + '" style="padding:7px 13px;border-radius:10px;cursor:pointer;font-size:13px;font-weight:800;background:' + (S.tab === t[0] ? 'color-mix(in srgb,var(--hl,#ff0082) 18%,transparent)' : 'transparent') + ';color:' + (S.tab === t[0] ? '#fff' : '#a49fcf') + '">' + t[1] + '</span>').join('') + '</div>'
      + '<div id="dsTab" style="display:flex;flex-direction:column;gap:3px;flex:1;min-height:0;overflow-y:auto;padding-right:8px">' + tabHtml(S) + '</div>'
      + '<div style="border-top:1px solid rgba(255,255,255,.1);padding-top:9px;display:flex;flex-direction:column;gap:6px;flex:none"><span style="font-size:10.5px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:#8d87c0">Ausgewählt: <span id="dsSelName" style="color:#ecebff"></span></span>'
      + '<div style="display:grid;grid-template-columns:1fr 1fr;gap:14px">' + mini('Größe', rng('dsSz', 30, 150, 100, 'dsSzV', '100 %')) + mini('Drehung', rng('dsRt', -180, 180, 0, 'dsRtV', '0°')) + '</div>'
      + '<div style="display:flex;flex-wrap:wrap;gap:7px"><button type="button" data-act="straight" style="' + btnCss + '">Gerade ausrichten</button><button type="button" data-act="center" style="' + btnCss + '">Mittig</button><button type="button" data-act="auto" style="' + btnCss + '">Automatisch anordnen</button></div>'
      + '<div id="dsSameBox" style="display:flex;align-items:center;gap:12px;padding:8px 10px;border-radius:12px;border:1px solid var(--hl,#ff0082);background:color-mix(in srgb,var(--hl,#ff0082) 12%,transparent)"><button type="button" id="dsSameBtn" data-act="same" style="flex:none;padding:9px 14px;border-radius:10px;border:0;background:var(--hl,#ff0082);color:var(--qi,#fff);font-size:13px;font-weight:800;cursor:pointer;font-family:inherit">Auf alle Tage übernehmen</button><span id="dsSameTx" style="font-size:11.5px;color:#d9d3ff;line-height:1.35"></span></div></div></div>'
      + '<div style="padding:16px 18px;background:rgba(0,0,0,.28);display:flex;flex-direction:column;align-items:center;gap:10px;min-height:0;overflow-y:auto"><div style="height:640px;flex:none;display:flex;align-items:center;justify-content:center"><canvas id="dsCv" style="border-radius:16px;box-shadow:0 20px 44px rgba(0,0,0,.55);touch-action:none;cursor:default"></canvas></div>'
      + '<div id="dsFmt" style="width:100%"></div>'
      + '<div style="display:flex;gap:8px;width:100%"><button type="button" data-act="png" style="flex:1;padding:12px;border-radius:12px;border:0;background:var(--hl,#ff0082);color:var(--qi,#fff);font-size:14px;font-weight:800;cursor:pointer;font-family:inherit">Als Bild speichern</button><button type="button" data-act="copy" style="padding:12px 16px;border-radius:12px;border:1px solid rgba(255,255,255,.16);background:rgba(132,112,255,.12);color:#fff;font-size:14px;font-weight:700;cursor:pointer;font-family:inherit">Kopieren</button></div>'
      + '<span id="dsToast" style="font-size:12.5px;color:#7fe3a3;min-height:16px;opacity:0;transition:opacity .2s;text-align:center"></span>'
      + '<span style="font-size:11.5px;color:#8d87c0;text-align:center;line-height:1.4">Ziehen · Ecken vergrößern · ↻ drehen · <b>Strg</b> = ohne Einrasten · Pfeiltasten = 1 px</span></div></div>';
  }
  function controls(S) {
    const r = S.root; q(r, '#dsTab').innerHTML = tabHtml(S);
    q(r, '#dsTabs').querySelectorAll('[data-tab]').forEach((t) => { const on = t.dataset.tab === S.tab; t.style.background = on ? 'color-mix(in srgb,var(--hl,#ff0082) 18%,transparent)' : 'transparent'; t.style.color = on ? '#fff' : '#a49fcf'; });
    q(r, '#dsFmt').innerHTML = '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px">' + [['9:16', 'Story 9:16'], ['4:5', 'Beitrag 4:5'], ['1:1', 'Quadrat 1:1']].map((a) => '<span data-fmt="' + a[0] + '" style="text-align:center;padding:9px 4px;border-radius:10px;cursor:pointer;font-size:12.5px;font-weight:800;border:1px solid ' + (S.cfg.fmt === a[0] ? 'var(--hl,#ff0082)' : 'rgba(255,255,255,.14)') + ';background:' + (S.cfg.fmt === a[0] ? 'color-mix(in srgb,var(--hl,#ff0082) 16%,transparent)' : 'rgba(0,0,0,.2)') + '">' + a[1] + '</span>').join('') + '</div>';
    info(S);
  }

  window.BL0KZ_Designer = { open: open, close: close, _test: { FMT: FMT, DEF: DEF, weekText: weekText } };
})();
