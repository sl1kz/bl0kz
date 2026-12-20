/* bl0kz – Designer für den Streamplan-Export (Story 9:16, Beitrag 4:5, Quadrat 1:1)
   Die Vorschau und das fertige Bild werden mit derselben Zeichen-Funktion gemalt – so sieht das Bild genau so aus wie die Vorschau.
   Aufruf: window.BL0KZ_Designer.open({ days, week, imgs, design, covers, onDesign, onImg, onSave, onClose }) */
(function () {
  'use strict';
  const SYSF = ['Montserrat', 'Inter', 'Arial', 'Arial Black', 'Impact', 'Segoe UI', 'Verdana', 'Tahoma', 'Trebuchet MS', 'Georgia', 'Comic Sans MS', 'Courier New'];
  const GF = ['Anton', 'Archivo Black', 'Audiowide', 'Bangers', 'Barlow Condensed', 'Bebas Neue', 'Black Han Sans', 'Black Ops One', 'Bowlby One', 'Bungee', 'Bungee Shade', 'Caveat', 'Chakra Petch', 'Chewy', 'Comfortaa', 'Creepster', 'Dancing Script', 'DM Sans', 'Exo 2', 'Faster One', 'Fira Sans', 'Fredoka', 'Indie Flower', 'JetBrains Mono', 'Josefin Sans', 'Kanit', 'Knewave', 'Lato', 'Lexend', 'Lilita One', 'Lobster', 'Luckiest Guy', 'Manrope', 'Merriweather', 'Monoton', 'Nosifer', 'Noto Sans', 'Nunito', 'Open Sans', 'Orbitron', 'Oswald', 'Outfit', 'Pacifico', 'Passion One', 'Paytone One', 'Permanent Marker', 'Playfair Display', 'Plus Jakarta Sans', 'Poppins', 'Press Start 2P', 'PT Sans', 'Quicksand', 'Rajdhani', 'Raleway', 'Righteous', 'Roboto', 'Roboto Condensed', 'Rubik', 'Rubik Glitch', 'Rubik Mono One', 'Russo One', 'Satisfy', 'Shadows Into Light', 'Sigmar One', 'Silkscreen', 'Source Sans 3', 'Space Grotesk', 'Teko', 'Titan One', 'Ubuntu', 'VT323', 'Work Sans'];
  const GRADS = [['Sonnenuntergang', ['#1b0f4a', '#8a2b8f', '#ff7a45']], ['Nachtblau', ['#050a1f', '#0f2a5c', '#1e5aa8']], ['Neon-Stadt', ['#12002b', '#6a00f4', '#ff00c8']], ['Ozean', ['#001a33', '#006d9c', '#00d4c8']], ['Wald', ['#04140a', '#0f4d2a', '#7bd34a']], ['Lava', ['#1a0000', '#8f0b0b', '#ff8a1f']], ['Bonbon', ['#ff6fb5', '#b06bff', '#5ad2ff']], ['Mitternacht', ['#000000', '#14102e', '#2b1f5e']], ['Aurora', ['#031b34', '#0a7e6e', '#7bf2a6', '#6a4cff']], ['Rosé', ['#2a0a1e', '#c2417d', '#ffc2a1']], ['Gold', ['#1a1205', '#8a5a10', '#ffd24a']], ['Eis', ['#08202e', '#4aa3d8', '#e8faff']], ['Dämmerung', ['#0b1030', '#5b3f8f', '#f0937b']], ['Toxic', ['#0a1a05', '#3fae1c', '#e9ff3a']], ['Blutmond', ['#0a0008', '#4a0c2e', '#d13a3a']], ['Pazifik', ['#0a1f4a', '#2b6fe0', '#6fe0d2']], ['Kirschblüte', ['#3a0f2e', '#e56aa6', '#ffe0ec']], ['Stahl', ['#0c0d10', '#2c3038', '#6b7280']], ['Retro-Sonne', ['#2b0a3d', '#d9318c', '#ffb400']], ['Dschungelnacht', ['#02110f', '#0b4f45', '#c1f23d']]];
  const fontLoads = {};
  function loadFont(name) {
    if (!name || SYSF.indexOf(name) >= 0) return Promise.resolve(); if (fontLoads[name]) return fontLoads[name];
    const fam = encodeURIComponent(name).replace(/%20/g, '+'), base = 'https://fonts.googleapis.com/css2?family=';
    const lk = (href, onerr) => { const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = href; if (onerr) l.onerror = onerr; document.head.appendChild(l); };
    lk(base + fam + '&display=swap'); lk(base + fam + ':wght@800&display=swap');
    /* Alle Stufen: erst als variable Schrift (100–900); gibt es die nicht, dann die vorhandenen Stufen einzeln (alte Schnittstelle lässt fehlende einfach weg) */
    lk(base + fam + ':wght@100..900&display=swap', () => lk('https://fonts.googleapis.com/css?family=' + fam + ':100,200,300,400,500,600,700,800,900&display=swap'));
    fontLoads[name] = new Promise((ok) => setTimeout(ok, 300)).then(() => Promise.all([100, 200, 300, 400, 500, 600, 700, 800, 900].map((w) => document.fonts.load(w + ' 40px "' + name + '"')))).catch(() => {});
    setTimeout(() => { if (cur) refont(cur); }, 1800);
    return fontLoads[name];
  }
  /* Welche Schriftstufen gibt es wirklich? (aus den geladenen Schriftschnitten) */
  function weightsOf(name) {
    const set = {}; let found = false;
    try { document.fonts.forEach((f) => { if (String(f.family).replace(/["']/g, '') !== name) return; found = true; const m = String(f.weight).trim().split(/\s+/).map((x) => (x === 'normal' ? 400 : x === 'bold' ? 700 : +x)); if (m.length === 2) { for (let w = 100; w <= 900; w += 100) if (w >= m[0] && w <= m[1]) set[w] = 1; } else if (m[0]) set[m[0]] = 1; }); } catch (e) { /* egal */ }
    const L = Object.keys(set).map(Number).sort((x, y) => x - y); return found && L.length ? L : [100, 200, 300, 400, 500, 600, 700, 800, 900];
  }
  const FMT = { '9:16': { w: 360, h: 640, ex: 1080, ey: 1920, safe: 127 / 1456 }, '4:5': { w: 360, h: 450, ex: 1080, ey: 1350, safe: 0 }, '1:1': { w: 360, h: 360, ex: 1080, ey: 1080, safe: 0 } };
  const DEF = { fmt: '9:16', ht: 'STREAMPLAN', hf: 'Montserrat', hc: '#ffffff', hal: 'left', ds: 'long', bf: 'Inter', bc: '#ffffff', ac: '#ff0082', kc: '#0c0720', kw: 320, dim: 30, auto: true, grad: 0, gs: '#6a4cff', bgz: 100, bgx: 0, bgy: 0, tf: 'Inter', tc: '#ffffff', cf: 'Inter', cc: '#ffffff', cv: true, ko: 68, bdw: 1, bdc: '#ffffff', bdo: 18, sh: 'round', kf: 'solid', k2: '#3a0b2e', so: false, sc: '#d7ff00', ts: 'pill', tt: '#ffffff', cs: 100, vb: 'normal', vo: 70, vz: 100, vx: 0, vy: 0, vs: 0, vl: 60, vloop: false, hid: null, hfree: false, dl: 'row', dz1: 13, dz2: 10, gc1: '#ff0082', gc2: '#6a4cff', ga: 180, hb: true, hi: false, hu: false, bb: true, bi: false, tb: true, ti: false, cb: true, ci: false, tz: 13, cz: 12, kp: 8, zh: 36, bs: 'pill', bo: 100, hz: 25, zz: 12, zb: true, zi: false, zx: false, hx: false, tu: false, tx: false, cu: false, cx: false, tsh: false, tsc: '#000000', tsd: 2, tsb: 3, csh: false, csc: '#000000', csd: 2, csb: 3, gl: false, glc: '#2f7bff', glo: 60, glx: 88, gly: 100, glw: 45, glh: 140, hk: 0, hkc: '#0c0720', hv: false, zk: 0, zkc: '#0c0720', zv: false, bk: 0, bkc: '#0c0720', bv: false, zc: '#ffffff', bgw: 60, bgf: 75, bgo: 100, bgb: 0, cvm: 'stack',
    zf: '', zal: '', zu: false, bu: false, bx: true, bz: 10.5,
    xl: [], un: 0, lb: [], lbn: 0, ov: {}, rg: 0, kt: 0, kb: 0, tpx: 0, tpy: 0, cpx: 0, cpy: 0, dlh: 0, tpos: 'mid', dtm: false, frei: 'Frei', tbx: false, tbsh: 'pill', tbc: '#ff0082', tbo: 100, tpre: '', tsuf: '', cw: 1080, ch: 1350,
    ibm: 'normal', iop: 100, ibl: 0, vbl: 0, zpos: 'under',
    fon: true, ff: 'Inter', fc: '#ffffffd9', fz: 12, fb: false, fi: false, fu: false, fx: false, fpx: 0, fpy: 0, fk: 0, fkc: '#0c0720', fvf: false, fvc: '#0c0720', fva: 45, fvl: 3, fsh: false, fsc: '#000000', fsd: 2, fsb: 3, fsa: 45, wf: 500,
    non: false, nf: 'Inter', nc: '#d9d5f5', nz: 9, nb: false, ni: false, nu: false, nx: false, nal: 'left', npos: 'over', npx: 0, npy: 0, nk: 0, nkc: '#0c0720', nvf: false, nvc: '#0c0720', nva: 45, nvl: 3, nsh: false, nsc: '#000000', nsd: 2, nsb: 3, nsa: 45,
    hon: true, zon: true, bon: true, ton: true, con: true, hvl: 3, zvl: 3, bvl: 3, tvl: 3, cvl: 3, cvr: 0,
    hvc: '#0c0720', hva: 45, hsh: false, hsc: '#000000', hsd: 3, hsb: 4, hsa: 45,
    zvc: '#0c0720', zva: 45, zsh: false, zsc: '#000000', zsd: 3, zsb: 4, zsa: 45,
    bvc: '#0c0720', bva: 45, bsh: false, bsc: '#000000', bsd: 2, bsb: 3, bsa: 45,
    tk: 0, tkc: '#0c0720', tvf: false, tvc: '#0c0720', tva: 45, tsa: 45,
    ck: 0, ckc: '#0c0720', cvf: false, cvc: '#0c0720', cva: 45, csa: 45,
    kgl: false, kgc: '#ff2bd6', kgb: 18, kgo: 80, bxo: false, bxoc: '#d7ff00', bxoa: 51, bxs: false, bxsc: '#000000', bxsd: 4, bxsb: 8, bxsa: 90, bxg: false, bxgc: '#ff2bd6', bxgb: 16, bxgo: 80, bxw: 0, bxh: 0,
    soa: 51, ksh: false, ksc: '#000000', ksd: 6, ksb: 10, ksa: 90, dtx: 0, dty: 0, cvx: 0, cvy: 0, cvs: 'r', cvlb: 'f', cvli: 'f', cvld: 'f', cvlt: 'f',
    cvbw: 1, cvbc: '#ffffff8c', cvbr: 10, cvsh: true, cvsc: '#00000080', cvsd: 2, cvsb: 6, cvsa: 90, cvo: false, cvoc: '#d7ff00', cvol: 4, cvoa: 45, cvg: false, cvgc: '#ff2bd6', cvgb: 14, cvgo: 80 };
  /* Text-Effekte je Text: h Überschrift, z Zeitraum, b Datum, t Uhrzeit, c Kategorie (Kontur, Versatz, Schatten) */
  const FX = {
    h: { k: 'hk', kc: 'hkc', v: 'hv', vl: 'hvl', vc: 'hvc', va: 'hva', sh: 'hsh', sc: 'hsc', sd: 'hsd', sb: 'hsb', sa: 'hsa' },
    z: { k: 'zk', kc: 'zkc', v: 'zv', vl: 'zvl', vc: 'zvc', va: 'zva', sh: 'zsh', sc: 'zsc', sd: 'zsd', sb: 'zsb', sa: 'zsa' },
    b: { k: 'bk', kc: 'bkc', v: 'bv', vl: 'bvl', vc: 'bvc', va: 'bva', sh: 'bsh', sc: 'bsc', sd: 'bsd', sb: 'bsb', sa: 'bsa' },
    t: { k: 'tk', kc: 'tkc', v: 'tvf', vl: 'tvl', vc: 'tvc', va: 'tva', sh: 'tsh', sc: 'tsc', sd: 'tsd', sb: 'tsb', sa: 'tsa' },
    c: { k: 'ck', kc: 'ckc', v: 'cvf', vl: 'cvl', vc: 'cvc', va: 'cva', sh: 'csh', sc: 'csc', sd: 'csd', sb: 'csb', sa: 'csa' },
    n: { k: 'nk', kc: 'nkc', v: 'nvf', vl: 'nvl', vc: 'nvc', va: 'nva', sh: 'nsh', sc: 'nsc', sd: 'nsd', sb: 'nsb', sa: 'nsa' },
    f: { k: 'fk', kc: 'fkc', v: 'fvf', vl: 'fvl', vc: 'fvc', va: 'fva', sh: 'fsh', sc: 'fsc', sd: 'fsd', sb: 'fsb', sa: 'fsa' } };
  /* Glow je Text: p+'gw' an/aus, p+'gc' Farbe, p+'gb' Weichheit, p+'go' Stärke */
  Object.keys(FX).forEach((p) => { DEF[p + 'gw'] = false; DEF[p + 'gc'] = '#ff2bd6'; DEF[p + 'gb'] = 10; DEF[p + 'go'] = 80; });
  /* Ältere Designs/Vorlagen: neue Einstellungen so füllen, dass alles wie vorher aussieht */
  function mig(cfg, src) {
    src = src || {};
    if (src.zc == null) cfg.zc = cfg.hc;
    if (!cfg.zf) cfg.zf = cfg.hf; if (!cfg.zal) cfg.zal = cfg.hal;
    Object.keys(FX).forEach((p) => { const F = FX[p]; if (src[F.vc] == null) cfg[F.vc] = cfg[F.kc];
      if (src[F.vl] == null && Object.keys(src).length) cfg[F.vl] = cfg[F.v] ? cfg[F.k] : Math.max(3, cfg[F.k]); }); /* früher war die Länge des Versatzes = Dicke der Kontur */
    if (src.ff == null && src.fc == null) { /* früher übernahm „Frei“ die Kategorie-Einstellungen – alte Designs sehen gleich aus */
      cfg.ff = cfg.cf; cfg.fc = withA(cfg.cc, 0.85 * alphaOf(cfg.cc)); cfg.fz = cfg.cz; cfg.fi = !!cfg.ci; cfg.fu = !!cfg.cu; cfg.fx = !!cfg.cx; cfg.wf = 500; cfg.fon = cfg.con !== false; cfg.fpx = cfg.cpx || 0; cfg.fpy = cfg.cpy || 0;
      ['k', 'kc', 'v', 'vl', 'vc', 'va', 'sh', 'sc', 'sd', 'sb', 'sa'].forEach((x) => { cfg[FX.f[x]] = cfg[FX.c[x]]; });
    }
    if (src.ds === 'none') { cfg.zon = false; cfg.ds = 'kw'; } /* „Kein Zeitraum“ ist jetzt der An/Aus-Schalter beim Zeitraum */
    ['t', 'c'].forEach((p) => { const F = FX[p]; if (src[F.sa] == null) { if (src[F.sd] != null) cfg[F.sd] = Math.round(src[F.sd] * 1.12); cfg[F.sa] = 63; } });
  }
  const fonts = (c) => [c.hf, c.zf, c.bf, c.tf, c.cf, c.nf, c.ff].concat((c.xl || []).map((n) => c['u' + n + 'f']).filter(Boolean));
  const PAL = ['#ffffff', '#e9e3ff', '#ffd28a', '#ffb703', '#ff8c1a', '#ff3b30', '#ff0082', '#ff6fb5', '#b06bff', '#6a4cff', '#00b7ff', '#00e5ff', '#3ad17a', '#d7ff00', '#2a2447', '#3a0b2e', '#1b2a6b', '#0f3d2e', '#0c0720', '#000000'];
  const DK = ['d0', 'd1', 'd2', 'd3', 'd4', 'd5', 'd6'];
  const hidden = (S, k) => !!(S.cfg.hid && S.cfg.hid[k]) || (!!S.cfg.hfree && !(((S.o.days[+k.slice(1)] || {}).segs) || []).length);
  const vis = (S) => DK.filter((k) => !hidden(S, k));
  const xKeys = (S) => (S.cfg.xl || []).filter((n) => S.cfg['u' + n + 'on'] !== false).map((n) => 'x' + n);
  /* Ebene von Logo und eigenen Texten: 'u' = unter Überschrift und Banner, 'o' = darüber (Logo normal unter, Texte normal darüber) */
  /* Eigene Bilder: Schlüssel 'm'+Nummer, Liste in cfg.ml; Bilddaten in S.imgs['m'+n], Seitenverhältnis in S.mAR[n] */
  const mKeys = (S) => (S.cfg.ml || []).filter((n) => S.cfg['m' + n + 'on'] !== false && S.imgs['m' + n]).map((n) => 'm' + n);
  const lay = (S, k) => (k === 'L' ? S.cfg.lgy || 'u' : k[0] === 'm' ? S.cfg['m' + k.slice(1) + 'y'] || 'u' : S.cfg['u' + k.slice(1) + 'y'] || 'o');
  const logoOn = (S) => !!S.imgs.logo && S.cfg.lgon !== false;
  const ik = (S) => { const lo = [], hi = []; (logoOn(S) ? ['L'] : []).concat(mKeys(S), xKeys(S)).forEach((k) => (lay(S, k) === 'u' ? lo : hi).push(k)); return lo.concat(['T'], vis(S), hi); };
  const ikAll = (S) => (logoOn(S) ? ['T', 'L'] : ['T']).concat(DK).concat(mKeys(S), xKeys(S));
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
  /* Schrift: kd = h (Überschrift), b (Datum), t (Uhrzeit), c (Kategorie); Fett/Kursiv kommen aus den Stil-Knöpfen */
  const FK2 = { h: ['hf', 900], z: ['zf', 700], b: ['bf', 900], t: ['tf', 800], c: ['cf', 700], n: ['nf', 500], f: ['ff', 500] };
  const wOf = (S, kd) => { const c = S.cfg; return c['w' + kd] != null ? c['w' + kd] : (c[kd + 'b'] !== false ? FK2[kd][1] : 500); };
  const SUPS = 0.58; /* Hoch-/Tiefgestellt: Schrift auf 58 % */
  const fnt = (S, kd, px) => { const c = S.cfg, f = FK2[kd]; return (c[kd + 'i'] ? 'italic ' : '') + (c[kd + 'K'] ? 'small-caps ' : '') + wOf(S, kd) + ' ' + (c[kd + 'H'] || c[kd + 'T'] ? Math.round(px * SUPS * 100) / 100 : px) + 'px ' + ff(c[f[0]]); };
  /* Text mit Kontur, Versatz (Kopie von Text + Kontur in eigener Farbe, frei wählbare Länge und Richtung) und Schatten */
  function txFx(c, t, x, y, fill, ow, oc, vs, vc, va, sh, vl, fb) {
    fb = fb || 0;
    const sdw = () => { if (sh) shd(c, true, sh.col, sh.dx, sh.dy, sh.bl); };
    const L = vs ? (vl == null ? ow : vl) : 0; let shDone = false;
    if (L > 0) {
      const a = (va == null ? 45 : va) * Math.PI / 180, ca = Math.cos(a), sa = Math.sin(a), n = Math.max(1, Math.ceil(L / 0.7));
      for (let i = n; i >= 1; i--) { const d = L * i / n; c.save(); c.lineJoin = 'round'; c.miterLimit = 2; c.strokeStyle = vc || oc; c.fillStyle = vc || oc; c.translate(ca * d, sa * d); if (i === n) { sdw(); shDone = true; } if (ow > 0 || fb > 0) { c.lineWidth = ow * 2 + fb; c.strokeText(t, x, y); } c.fillText(t, x, y); c.restore(); }
    }
    if (ow > 0) { c.save(); c.lineJoin = 'round'; c.miterLimit = 2; c.lineWidth = ow * 2 + fb; c.strokeStyle = oc; c.fillStyle = oc; if (!shDone) sdw(); c.strokeText(t, x, y); shd(c, false); c.restore(); }
    c.fillStyle = fill; if (ow <= 0 && !shDone) sdw(); c.fillText(t, x, y); shd(c, false);
    if (fb > 0) { c.save(); c.lineJoin = 'round'; c.miterLimit = 2; c.lineWidth = fb; c.strokeStyle = fill; c.strokeText(t, x, y); c.restore(); }
  }
  function fx(S, c, p, t, x, y, fill) {
    const g = S.cfg, F = FX[p], a = g[F.sa] * Math.PI / 180, d = g[F.sd];
    const m = /([\d.]+)px/.exec(c.font), sz = m ? +m[1] : 16, sup = !!g[p + 'H'], sub = !!g[p + 'T'], mid = c.textBaseline === 'middle', base = sz / ((sup || sub) ? SUPS : 1);
    if (sup) y -= base * (mid ? 0.18 : 0.33); else if (sub) y += base * (mid ? 0.3 : 0.15);
    const sh = g[F.sh] ? { col: g[F.sc], dx: Math.cos(a) * d, dy: Math.sin(a) * d, bl: g[F.sb] } : null, fbw = g[p + 'B'] ? Math.max(0.5, sz * 0.045) : 0;
    if (g[p + 'gw'] && String(t).trim()) { /* Glow: Kopie des Textes mit weichem Schein, liegt unter dem eigentlichen Text */
      c.save(); shd(c, true, rgba(g[p + 'gc'], Math.max(0, Math.min(1, g[p + 'go'] / 100))), 0, 0, g[p + 'gb']); c.fillStyle = fill;
      for (let i = 0; i < 2; i++) { if (g[F.k] > 0) { c.lineJoin = 'round'; c.miterLimit = 2; c.lineWidth = g[F.k] * 2; c.strokeStyle = g[F.kc]; c.strokeText(t, x, y); } c.fillText(t, x, y); }
      c.restore();
    }
    txFx(c, t, x, y, fill, g[F.k], g[F.kc], g[F.v], g[F.vc], g[F.va], sh, g[F.vl], fbw);
    if ((g[p + 'u'] || g[p + 'D']) && String(t).trim()) {
      const w = c.measureText(t).width, al = c.textAlign, x0 = al === 'center' ? x - w / 2 : al === 'right' || al === 'end' ? x - w : x, th = Math.max(1, sz / 12), bl = mid ? y + sz * 0.35 : y;
      const line = (ly) => { c.save(); c.fillStyle = fill; if (sh) shd(c, true, sh.col, sh.dx, sh.dy, sh.bl); if (g[F.k] > 0) { c.lineJoin = 'round'; c.lineWidth = g[F.k] * 2; c.strokeStyle = g[F.kc]; c.strokeRect(x0, ly, w, th); } c.fillRect(x0, ly, w, th); shd(c, false); c.restore(); };
      if (g[p + 'u']) line(bl + sz * 0.1);
      if (g[p + 'D']) line(bl - sz * 0.33 - th / 2);
    }
  }

  const txU = (S, kd, t) => (S.cfg[kd + 'x'] ? String(t).toUpperCase() : String(t));
  /* Schatten: Leinwand-Schatten ignoriert Skalierung/Drehung – deshalb hier umgerechnet (gleiches Aussehen in Vorschau und Export) */
  function shd(c, on, col, dx, dy, bl) {
    if (!on) { c.shadowColor = 'transparent'; c.shadowBlur = 0; c.shadowOffsetX = 0; c.shadowOffsetY = 0; return; }
    const m = c.getTransform(), sc = Math.hypot(m.a, m.b);
    c.shadowColor = col; c.shadowBlur = bl * sc; c.shadowOffsetX = m.a * dx + m.c * dy; c.shadowOffsetY = m.b * dx + m.d * dy;
  }
  const isI = (k) => !!k && (k[0] === 'i' || k[0] === 'g');
  const dkOf = (k) => 'd' + k.slice(1);
  const pmap = (S, key) => (key[0] === 'g' ? (S.gp = S.gp || {}) : (S.dp = S.dp || {}));
  const dpOf = (S, key) => { const o = pmap(S, key)['d' + key.slice(1)] || {}; return { x: o.x || 0, y: o.y || 0, s: o.s || 1, r: o.r || 0 }; };
  const dpRef = (S, key) => { const m = pmap(S, key), dk = 'd' + key.slice(1); return (m[dk] = m[dk] || { x: 0, y: 0, s: 1, r: 0 }); };
  const dsg = (S) => ({ cfg: S.cfg, B: S.B, dp: S.dp, gp: S.gp });
  const headBase = (S) => Math.round(S.cfg.hz * 0.92);
  const hLines = (S) => String(S.cfg.ht == null ? '' : S.cfg.ht).split(/\r?\n/).slice(0, 4); /* Überschrift mit Zeilenumbrüchen (Enter) */
  const hPitch = (S) => Math.round(S.cfg.hz * 1.05); /* Abstand von Zeile zu Zeile */
  const hExt = (S) => (hOn(S) ? (hLines(S).length - 1) * hPitch(S) : 0);
  const hOn = (S) => S.cfg.hon !== false, zOn = (S) => S.cfg.zon !== false && S.cfg.ds !== 'none';
  const headH0 = (S) => (hOn(S) ? headBase(S) + 5 + hExt(S) : 0) + (zOn(S) ? S.cfg.zz + 4 : 0); /* Höhe der Texte selbst */
  const headH = (S) => { const t = bset(S).T; return Math.max(16, t && t.h != null ? t.h : headH0(S)); }; /* Höhe des Kastens (mit Griffen änderbar) */

  /* ---------- Zustand ---------- */
  function mk(o) {
    const D = o.design || {};
    const S = { o: o, cfg: Object.assign({}, DEF, D.cfg || {}), B: JSON.parse(JSON.stringify(D.B || {})), sel: null, tab: 'gen', imgs: Object.assign({}, o.imgs || {}), pics: {}, gifs: {}, clk: 0, t0: performance.now(), dp: JSON.parse(JSON.stringify(D.dp || {})), gp: JSON.parse(JSON.stringify(D.gp || {})), drag: null, guides: [], note: '', showSafe: false };
    S.cfg.ov = JSON.parse(JSON.stringify(S.cfg.ov || {})); S.od = o.days; S.o = Object.assign({}, o); applyOv(S);
    regAll(S); mig(S.cfg, D.cfg);
    return S;
  }
  /* „Eigene Maße“: Breite und Höhe in Pixel; die Zeichenfläche ist immer 360 breit, die Höhe folgt dem Seitenverhältnis */
  const fm = (S) => { if (S.cfg.fmt === 'custom') { const cw = clamp(Math.round(+S.cfg.cw || 1080), 100, 4096), ch = clamp(Math.round(+S.cfg.ch || 1350), 100, 4096); return { w: 360, h: Math.round(360 * ch / cw * 100) / 100, ex: cw, ey: ch, safe: 0 }; } return FMT[S.cfg.fmt] || FMT['9:16']; };
  const TOP = (S) => fm(S).h * fm(S).safe;
  const BOT = (S) => fm(S).h - fm(S).h * fm(S).safe;
  const RH = (S) => Math.max(8, S.cfg.zh);
  const LB = 56;
  const lAR = (S) => S.logoAR || 1;
  const lw = (S) => (lAR(S) >= 1 ? LB : LB * lAR(S));
  const lh = (S) => (lAR(S) >= 1 ? LB / lAR(S) : LB);
  const mAr = (S, n) => (S.mAR && S.mAR[n]) || 1;
  const mw = (S, n) => (mAr(S, n) >= 1 ? LB : LB * mAr(S, n));
  const mh = (S, n) => (mAr(S, n) >= 1 ? LB / mAr(S, n) : LB);
  const Wk = (S, k) => (k[0] === 'x' ? xDim(S, k.slice(1)).w : k[0] === 'm' ? mw(S, k.slice(1)) : k === 'L' ? lw(S) : k === 'T' ? ((bset(S).T && bset(S).T.w) || S.cfg.kw) : (bset(S)[k] && bset(S)[k].w) || S.cfg.kw);
  const Hk = (S, k) => (k[0] === 'x' ? xDim(S, k.slice(1)).h : k[0] === 'm' ? mh(S, k.slice(1)) : k === 'L' ? lh(S) : k === 'T' ? headH(S) : layDay(S, k).H);
  function bset(S) { const f = S.cfg.fmt; S.B[f] = S.B[f] || {}; return S.B[f]; }

  function placeLogo(S) { bset(S).L = { x: 360 - SIDE - lw(S), y: TOP(S) + 6, r: 0, s: 1 }; }
  /* Ausgeblendete Tage: Sie bekommen beim Anordnen trotzdem ihren Platz (Reihenfolge bleibt), werden aber um ihre Höhe + Abstand „weggeschoben“ (hp). So rutschen die sichtbaren Tage mit den vorherigen Abständen zusammen, und beim Wieder-Einblenden ist alles wie vorher. */
  const shiftOf = (S, k) => { if (!isD(k)) return 0; const hp = bset(S).hp; if (!hp) return 0; let s = 0; for (let j = 0; j < dn(k); j++) if (hidden(S, 'd' + j)) s += hp[j] || 0; return s; };
  function auto(S) {
    const B = bset(S), top = TOP(S) + 6, bot = BOT(S) - 6; const x0 = (360 - S.cfg.kw) / 2;
    const vs = vis(S), gaps = Math.max(0, vs.length - 1);
    const dTop = top + Hk(S, 'T') + 14; const sum = vs.reduce((a, k) => a + Hk(S, k), 0);
    const avail = bot - dTop; const s = Math.min(1, avail / (sum + GAP * gaps)); const gp = s < 1 ? GAP * s : (gaps ? Math.min(16, (avail - sum) / gaps) : 0);
    const total = Hk(S, 'T') + 14 + sum * s + gp * gaps; const y0 = TOP(S) + (BOT(S) - TOP(S) - total) / 2;
    const oT = B.T || {}; B.T = { x: x0, y: y0, r: 0, s: 1 }; if (oT.w != null) B.T.w = oT.w; if (oT.h != null) B.T.h = oT.h; B.hp = {};
    let y = y0 + Hk(S, 'T') + 14;
    DK.forEach((k) => { const hs = Hk(S, k) * s; B[k] = { x: x0, y: y - (Hk(S, k) - hs) / 2, r: 0, s: s }; if (hidden(S, k)) B.hp[dn(k)] = hs + gp; y += hs + gp; });
    if (S.imgs.logo && !B.L) placeLogo(S);
    S.cfg.auto = true;
  }
  /* Behält die vorhandenen Abstände und zentriert alles so, dass oben und unten gleich viel Rand bleibt.
     „Automatisch anordnen“: gleicher (mittlerer) Abstand zwischen den Tagen, der Abstand Überschrift → erster Banner bleibt, wie er ist.
     Wird es zu eng, schrumpfen nur die Banner (Überschrift und ihr Abstand bleiben).
     Mit oldH (alte Höhen, nach einer Größenänderung): jeder einzelne Abstand bleibt, der Block bleibt an seiner Mitte – die Banner ziehen sich zusammen bzw. rücken auseinander. */
  function autoKeep(S, oldH) {
    const B = bset(S), vs = vis(S), order = ['T'].concat(vs); if (['T'].concat(DK).some((k) => !B[k])) { if (!oldH) auto(S); return; }
    const keep = !!oldH, bbs = order.map((k) => bboxH(S, k, keep ? oldH[k] : Hk(S, k))), ng = Math.max(0, vs.length - 1);
    let hs = keep ? order.map((k) => { const x = bbox(S, k); return x.b - x.t; }) : bbs.map((x) => x.b - x.t);
    const med = (a) => { a = a.slice().sort((x, y) => x - y); return a.length ? a[Math.floor(a.length / 2)] : null; };
    let tg = order.length > 1 ? bbs[1].t - bbs[0].b : 14; if (!(tg >= -40 && tg <= 300)) tg = 14;
    let dg;
    if (keep) { dg = []; for (let i = 2; i < order.length; i++) dg.push(bbs[i].t - bbs[i - 1].b); }
    else { const g0 = []; for (let i = 2; i < order.length; i++) { const g = bbs[i].t - bbs[i - 1].b; if (g >= 0 && g <= 80) g0.push(g); } const m = med(g0); dg = []; for (let i = 0; i < ng; i++) dg.push(m == null ? GAP + 4 : m); }
    let gHid = med(dg); if (gHid == null || !(gHid >= 0)) gHid = GAP + 4;
    const avail = BOT(S) - TOP(S) - 12;
    if (!keep) { const need = hs.slice(1).reduce((a, x) => a + x, 0) + dg.reduce((a, x) => a + x, 0), room = avail - hs[0] - (vs.length ? tg : 0);
      if (need > room && need > 0 && room > 0) { const f = room / need; vs.forEach((k) => { B[k].s *= f; }); hs = hs.map((x, i) => (i ? x * f : x)); dg = dg.map((x) => x * f); gHid *= f; } }
    const total = hs.reduce((a, x) => a + x, 0) + (vs.length ? tg : 0) + dg.reduce((a, x) => a + x, 0);
    let y = keep ? (bbs[0].t + bbs[bbs.length - 1].b) / 2 - total / 2 : TOP(S) + (BOT(S) - TOP(S) - total) / 2;
    B.T.y = y + hs[0] / 2 - Hk(S, 'T') / 2; y += hs[0] + tg; B.hp = {}; let vi = 0;
    DK.forEach((k) => { if (hidden(S, k)) { const hh = Hk(S, k) * B[k].s; B[k].y = y + hh / 2 - Hk(S, k) / 2; B.hp[dn(k)] = hh + gHid; y += hh + gHid; } else { const h1 = hs[order.indexOf(k)]; B[k].y = y + h1 / 2 - Hk(S, k) / 2; y += h1 + (dg[vi] == null ? 0 : dg[vi]); vi++; } });
    if (S.imgs.logo && !B.L) placeLogo(S);
    if (!keep) { S.cfg.auto = false; S.note = Math.round((dg.length ? dg[0] : 0) * 10) / 10 + ' px Abstand'; }
  }
  /* Ändert sich die Höhe eines Banners oder der Überschrift (Banner-Größe, Schriftgröße, mehr/weniger Streams …), rücken alle Banner mit ihren bisherigen Abständen zusammen bzw. auseinander – ohne neu nachjustieren zu müssen */
  function keepStack(S) {
    if (!S.cv || !S.o) return; const f = S.cfg.fmt, B = bset(S), ks = ['T'].concat(DK); S._oh = S._oh || {};
    const now = {}; ks.forEach((k) => { now[k] = Hk(S, k); }); const old = S._oh[f]; S._oh[f] = now;
    if (!old || S.drag || !ks.every((k) => B[k] && old[k] != null)) return;
    if (!ks.some((k) => Math.abs(now[k] - old[k]) > 0.01)) return;
    if (S.cfg.auto) { auto(S); return; }
    autoKeep(S, old);
  }
  /* Fehlt nur das Logo (z. B. gerade hochgeladen), wird nur das Logo gesetzt – Überschrift und Banner behalten ihre Positionen */
  function ensure(S) { const B = bset(S); placeX(S); placeM(S); if (S.cfg.auto || ['T'].concat(DK).some((k) => !B[k])) auto(S); else if (S.imgs.logo && !B.L) placeLogo(S); fitLogo(S); }
  /* Manuelles Layout: beim Aus-/Einblenden die Verschiebung für alle Formate merken bzw. vergessen */
  function setHp(S, j, on) {
    Object.keys(S.B).forEach((fk) => { const B = S.B[fk]; if (!B) return; B.hp = B.hp || {}; if (!on) { delete B.hp[j]; return; }
      const a = B['d' + j], b = B['d' + (j + 1)]; if (!a || !b) { B.hp[j] = 0; return; } const tp = (o, k) => o.y + Hk(S, k) / 2 - Hk(S, k) * o.s / 2; B.hp[j] = tp(b, 'd' + (j + 1)) - tp(a, 'd' + j); });
  }
  function relayoutHidden(S, before) {
    if (S.sel && (isD(S.sel) ? hidden(S, S.sel) : isI(S.sel) && hidden(S, dkOf(S.sel)))) S.sel = null;
    if (S.cfg.auto) { auto(S); return; }
    DK.forEach((k) => { const was = before.indexOf(k) >= 0, now = hidden(S, k); if (now && !was) setHp(S, dn(k), true); else if (!now && was) setHp(S, dn(k), false); });
  }
  const geom = (S, k) => { const b = bset(S)[k]; return { cx: b.x + Wk(S, k) / 2, cy: b.y + Hk(S, k) / 2 - shiftOf(S, k), w: Wk(S, k) * b.s, h: Hk(S, k) * b.s }; };
  function bboxH(S, k, hh0) { const b = bset(S)[k], w = Wk(S, k) * b.s, h = hh0 * b.s, cx = b.x + Wk(S, k) / 2, cy = b.y + hh0 / 2 - shiftOf(S, k), r = b.r * Math.PI / 180; const bw = Math.abs(w * Math.cos(r)) + Math.abs(h * Math.sin(r)), bh = Math.abs(w * Math.sin(r)) + Math.abs(h * Math.cos(r)); return { t: cy - bh / 2, b: cy + bh / 2, l: cx - bw / 2, r: cx + bw / 2 }; }
  function bbox(S, k) { return bboxH(S, k, Hk(S, k)); }
  function fitLogo(S) {
    if (!S.imgs.logo || !bset(S).L) return; const b = bset(S).L, F = fm(S); const mw = F.w, mh = F.h;
    for (let i = 0; i < 80; i++) { const bb = bbox(S, 'L'); if (bb.r - bb.l <= mw + 0.01 && bb.b - bb.t <= mh + 0.01) break; b.s *= 0.97; }
    const bb = bbox(S, 'L'); let dx = 0, dy = 0; if (bb.l < 0) dx = -bb.l; else if (bb.r > F.w) dx = F.w - bb.r; if (bb.t < 0) dy = -bb.t; else if (bb.b > F.h) dy = F.h - bb.b; b.x += dx; b.y += dy;
  }
  const outside = (S, k) => { if (k === 'L' || k[0] === 'x' || k[0] === 'm') return false; const b = bbox(S, k); return b.t < TOP(S) - 0.5 || b.b > BOT(S) + 0.5 || b.l < -0.5 || b.r > 360.5; };

  /* ---------- Bilder ---------- */
  const isGif = (src) => /^data:image\/gif/i.test(String(src || ''));
  function gifFrame(g, t) { let tt = g.total ? t % g.total : 0; for (let i = 0; i < g.frames.length; i++) { if (tt < g.frames[i].dur) return g.frames[i].bmp; tt -= g.frames[i].dur; } return g.frames[g.frames.length - 1].bmp; }
  function gifLoad(S, src) {
    if (S.gifs[src]) return S.gifs[src]; const g = S.gifs[src] = { ok: false, fail: false, frames: [], total: 0 };
    (async () => {
      if (typeof ImageDecoder === 'undefined') throw new Error('kein ImageDecoder');
      const bin = atob(src.slice(src.indexOf(',') + 1)), u8 = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
      const dec = new ImageDecoder({ data: u8, type: 'image/gif' }); await dec.tracks.ready; const n = Math.min(dec.tracks.selectedTrack.frameCount, 400);
      for (let i = 0; i < n; i++) {
        const r = await dec.decode({ frameIndex: i }), im = r.image, w = im.displayWidth, h = im.displayHeight, k = Math.min(1, 720 / Math.max(w, h), Math.sqrt(1e8 / (n * w * h)));
        const bmp = await createImageBitmap(im, { resizeWidth: Math.max(1, Math.round(w * k)), resizeHeight: Math.max(1, Math.round(h * k)), resizeQuality: 'high' });
        g.frames.push({ bmp: bmp, dur: Math.max(0.02, (im.duration || 100000) / 1e6) }); im.close();
      }
      g.total = g.frames.reduce((a, f) => a + f.dur, 0); if (!g.frames.length) throw new Error('leer'); g.ok = true; S.redraw && S.redraw();
    })().catch(() => { g.fail = true; S.redraw && S.redraw(); });
    return g;
  }
  const gifSrcs = (S) => { const o = []; ['dimg', 'dbg'].forEach((m) => { const mm = S.imgs[m] || {}; vis(S).forEach((k) => { if (mm[k] && isGif(mm[k]) && o.indexOf(mm[k]) < 0) o.push(mm[k]); }); }); return o; };
  const hasGif = (S) => gifSrcs(S).some((src) => !(S.gifs[src] && S.gifs[src].fail));
  const picNow = (S, src) => { if (isGif(src)) { const g = S.gifs[src]; if (g && g.ok) return gifFrame(g, S.clk || 0); } return S.pics[src] && S.pics[src].ok ? S.pics[src].img : null; };
  function pic(S, src, cb) {
    if (!src) return null;
    if (isGif(src)) { const g = gifLoad(S, src); if (g.ok) return gifFrame(g, S.clk || 0); if (!g.fail) return null; } const P = S.pics; if (P[src]) return P[src].ok ? P[src].img : null;
    const img = new Image(); P[src] = { img: img, ok: false }; if (!/^data:/.test(src)) img.crossOrigin = 'anonymous';
    img.onload = () => { P[src].ok = true; cb && cb(); }; img.onerror = () => { if (big !== src) { big = src; img.onerror = () => { P[src].ok = false; }; img.src = src; } else P[src].ok = false; };
    /* Twitch-Cover kommen aus der Liste nur als 52×72 – hier die große Fassung (285×380) laden, damit sie scharf sind */
    let big = String(src).replace(/(ttv-boxart\/[^\/?]*?)-\d+x\d+(\.(?:jpg|jpeg|png|webp))/i, '$1-285x380$2');
    img.src = big; return null;
  }

  /* ---------- Zeichnen (Vorschau und Export) ---------- */
  /* Bild in mehreren Halbierungs-Schritten auf (fast) die Zielgröße verkleinern – so wird nichts „zu scharf“ oder treppig; für Bilder wird das Ergebnis gemerkt */
  const SMALL = new WeakMap();
  function scaleDown(img, tw, th) {
    let cv = img, w = img.width, h = img.height;
    while (w / 2 >= tw && h / 2 >= th) { const nw = Math.ceil(w / 2), nh = Math.ceil(h / 2), t = document.createElement('canvas'); t.width = nw; t.height = nh; const g = t.getContext('2d'); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; g.drawImage(cv, 0, 0, nw, nh); cv = t; w = nw; h = nh; }
    return cv;
  }
  function drawCover(c, img, x, y, w, h) {
    const r = Math.max(w / img.width, h / img.height), iw = img.width * r, ih = img.height * r, m = c.getTransform(), sc = Math.hypot(m.a, m.b) || 1, tw = Math.max(1, Math.round(iw * sc)), th = Math.max(1, Math.round(ih * sc));
    let src = img;
    if (img.width >= tw * 2 && img.height >= th * 2) {
      if (img instanceof HTMLImageElement) { let M = SMALL.get(img); if (!M) SMALL.set(img, M = {}); const key = tw + 'x' + th; src = M[key] || (M[key] = scaleDown(img, tw, th)); } else src = scaleDown(img, tw, th);
    }
    c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high'; c.drawImage(src, x + (w - iw) / 2, y + (h - ih) / 2, iw, ih);
  }
  const COVA = [-6, 5, -3, 7, -5, 4];
  /* Drehung der Cover: Standard ist eine feste Reihenfolge; „Neu würfeln“ setzt eine Zufallszahl (cvr), aus der jedes Cover seinen eigenen Winkel (−8° bis 8°) bekommt */
  const covAng = (cfg, di, i, j) => { const sd = cfg.cvr | 0; if (!sd) return COVA[(di + i + j) % COVA.length]; const v = Math.sin(sd * 12.9898 + (di * 7 + i * 3 + j) * 78.233) * 43758.5453; return Math.round(((v - Math.floor(v)) * 2 - 1) * 80) / 10; };
  const SHAPES = [['round', 'Rund'], ['pill', 'Kapsel'], ['slant', 'Schräg'], ['rough', 'Unruhig'], ['chamfer', 'Ecken ab'], ['ticket', 'Ticket'], ['arrow', 'Pfeil'],
    ['brush', 'Pinselstrich'], ['dry', 'Trockenpinsel'], ['torn', 'Zerrissen'], ['wave', 'Welle'], ['burst', 'Zackig'], ['stamp', 'Briefmarke'], ['hex', 'Sechseck'], ['ribbon', 'Banderole'], ['trap', 'Trapez'], ['slantr', 'Schräg links'], ['notch', 'Ecken innen'], ['bubble', 'Sprechblase'], ['stroke', 'Farbstrich'], ['blob', 'Blob'], ['drip', 'Tropfen'], ['cyber', 'Cyber'], ['tech', 'Tech'], ['hud', 'HUD'], ['stairs', 'Stufen'],
    ['camo', 'Tarnfleck'], ['camoa', 'Tarn eckig'], ['tribal', 'Tribal'], ['tribal2', 'Tribal Haken'], ['thorn', 'Dornen'], ['flame', 'Flammen'], ['bolt', 'Blitz'], ['saw', 'Säge'], ['scallop', 'Bogenkante'], ['cloud', 'Wolke'], ['castle', 'Zinnen'], ['diamond', 'Rauten'], ['pixel', 'Pixel'],
    ['splat', 'Farbklecks'], ['splat2', 'Farbspritzer'], ['drip', 'Farbläufer'], ['retro', 'Retro Ticket'], ['retro2', 'Retro Kapsel'], ['spray', 'Sprühfarbe'], ['grunge', 'Grunge'], ['aqua', 'Aquarell'], ['lens', 'Linse'], ['swoosh', 'Schwung'], ['tape', 'Klebeband'], ['sticker', 'Aufkleber'], ['concave', 'Eingedellt']];
  function shapePath(c, W, H, sh, sd) {
    const poly = (p) => { p.forEach((a, i) => (i ? c.lineTo(a[0], a[1]) : c.moveTo(a[0], a[1]))); c.closePath(); };
    const nz = (i, k) => { const v = Math.sin(((sd || 0) + 1) * 12.9898 + i * 78.233 + (k || 0) * 37.719) * 43758.5453; return v - Math.floor(v); }; /* 0..1, bei gleichem Seed immer gleich */
    const hz = Math.max(3, Math.min(H * 0.16, 5));
    if (sh === 'pill') { rrectP(c, 0, 0, W, H, Math.min(H / 2, 24)); return; }
    if (sh === 'brush' || sh === 'dry') { /* Pinselstrich: Ober- und Unterkante leicht unruhig, die Enden laufen in Borsten aus */
      const dry = sh === 'dry', n = Math.max(8, Math.round(W / 14)), A = dry ? hz * 1.2 : hz * 0.8, B = Math.min(dry ? 22 : 12, W * 0.14), rows = dry ? 7 : 5; const p = [];
      for (let i = 0; i <= n; i++) p.push([W * i / n, A * nz(i, 1) * (i % 2 ? 1 : 0.6)]);
      for (let r = 1; r < rows; r++) p.push([W - B * (0.15 + 0.85 * nz(r, 2)) * (dry ? 1 : (r === 1 || r === rows - 1 ? 0.4 : 1)), H * r / rows]);
      for (let i = n; i >= 0; i--) p.push([W * i / n, H - A * nz(i, 3) * (i % 2 ? 1 : 0.6)]);
      for (let r = rows - 1; r >= 1; r--) p.push([B * (0.15 + 0.85 * nz(r, 4)) * (dry ? 1 : (r === 1 || r === rows - 1 ? 0.4 : 1)), H * r / rows]);
      poly(p); return; }
    if (sh === 'torn') { const n = Math.max(10, Math.round(W / 9)), p = []; for (let i = 0; i <= n; i++) p.push([W * i / n, hz * nz(i, 1)]); for (let i = n; i >= 0; i--) p.push([W * i / n, H - hz * nz(i, 2)]); poly(p); return; }
    if (sh === 'wave') { const A = Math.min(4, H * 0.14), n = 48, ph = (sd || 0) * 0.9, lam = Math.max(40, W / 3); const p = []; for (let i = 0; i <= n; i++) { const x = W * i / n; p.push([x, A + A * Math.sin(x / lam * 2 * Math.PI + ph)]); } for (let i = n; i >= 0; i--) { const x = W * i / n; p.push([x, H - A + A * Math.sin(x / lam * 2 * Math.PI + ph + 2)]); } poly(p); return; }
    if (sh === 'burst') { const A = Math.min(4, H * 0.16), st = Math.max(5, Math.min(9, W / 22)), p = []; const nx = Math.max(4, Math.round(W / st)), ny = Math.max(2, Math.round(H / st));
      for (let i = 0; i < nx; i++) { p.push([W * i / nx, 0]); p.push([W * (i + 0.5) / nx, A]); }
      for (let i = 0; i < ny; i++) { p.push([W, H * i / ny]); p.push([W - A, H * (i + 0.5) / ny]); }
      for (let i = 0; i < nx; i++) { p.push([W - W * i / nx, H]); p.push([W - W * (i + 0.5) / nx, H - A]); }
      for (let i = 0; i < ny; i++) { p.push([0, H - H * i / ny]); p.push([A, H - H * (i + 0.5) / ny]); } poly(p); return; }
    if (sh === 'stamp') { const r = Math.min(3.2, H * 0.12), step = r * 2.6; const nx = Math.max(3, Math.round(W / step)), ny = Math.max(2, Math.round(H / step)); c.moveTo(0, 0);
      for (let i = 0; i < nx; i++) c.quadraticCurveTo(W * (i + 0.5) / nx, r * 2, W * (i + 1) / nx, 0);
      for (let i = 0; i < ny; i++) c.quadraticCurveTo(W - r * 2, H * (i + 0.5) / ny, W, H * (i + 1) / ny);
      for (let i = 0; i < nx; i++) c.quadraticCurveTo(W - W * (i + 0.5) / nx, H - r * 2, W - W * (i + 1) / nx, H);
      for (let i = 0; i < ny; i++) c.quadraticCurveTo(r * 2, H - H * (i + 0.5) / ny, 0, H - H * (i + 1) / ny); c.closePath(); return; }
    if (sh === 'hex') { const e = Math.min(14, H / 2); poly([[e, 0], [W - e, 0], [W, H / 2], [W - e, H], [e, H], [0, H / 2]]); return; }
    if (sh === 'ribbon') { const e = Math.min(14, H / 2); poly([[0, 0], [W, 0], [W - e, H / 2], [W, H], [0, H], [e, H / 2]]); return; }
    if (sh === 'trap') { poly([[12, 0], [W - 12, 0], [W, H], [0, H]]); return; }
    if (sh === 'slantr') { poly([[0, 0], [W - 12, 0], [W, H], [12, H]]); return; }
    if (sh === 'notch') { const r = Math.min(8, H / 3); c.moveTo(r, 0); c.lineTo(W - r, 0); c.arc(W, 0, r, Math.PI, Math.PI / 2, true); c.lineTo(W, H - r); c.arc(W, H, r, Math.PI * 1.5, Math.PI, true); c.lineTo(r, H); c.arc(0, H, r, 0, -Math.PI / 2, true); c.lineTo(0, r); c.arc(0, 0, r, Math.PI / 2, 0, true); c.closePath(); return; }
    /* ---- Wilde Formen: Tarnmuster, Tribal, Flammen, Blitz, Säge, Wolke, Zinnen, Rauten, Pixel ---- */
    if (['camo', 'camoa', 'tribal', 'tribal2', 'thorn', 'flame', 'bolt', 'saw', 'scallop', 'cloud', 'castle', 'diamond', 'pixel'].indexOf(sh) >= 0) {
      const A = Math.max(3, Math.min(H * 0.2, 8)), p = [], m = Math.max(4, Math.round(W / (sh === 'thorn' ? 20 : sh === 'flame' ? 22 : sh === 'castle' || sh === 'diamond' ? 16 : 26))), w1 = W / m;
      const bumps = (ax, ay, bx, by, nb, amp) => { const dx = bx - ax, dy = by - ay, L = Math.hypot(dx, dy) || 1, nx = dy / L, ny = -dx / L; for (let j = 0; j < nb; j++) for (let k = 0; k <= 6; k++) { const t = (j + k / 6) / nb, v = Math.sin(Math.PI * k / 6) * amp; p.push([ax + dx * t + nx * v, ay + dy * t + ny * v]); } };
      if (sh === 'camo') { /* Tarnfleck: weiche, unregelmäßige Lappen */
        const A2 = A * 1.7, n = Math.max(24, Math.round(W / 5)), f = (t, k) => { let v = 0; [[2, 0.55], [5, 0.3], [9, 0.15]].forEach((a, j) => { v += a[1] * Math.sin(t * a[0] * 6.2832 + nz(j, k) * 6.2832); }); return 0.5 + 0.5 * v; };
        for (let i = 0; i <= n; i++) p.push([W * i / n, A2 * f(i / n, 1)]);
        p.push([W - A2 * f(0.3, 2), H * 0.3], [W - A2 * f(0.7, 2), H * 0.7]);
        for (let i = n; i >= 0; i--) p.push([W * i / n, H - A2 * f(i / n, 3)]);
        p.push([A2 * f(0.7, 4), H * 0.7], [A2 * f(0.3, 4), H * 0.3]);
      } else if (sh === 'camoa') { /* Tarn eckig: wie ein digitales Tarnmuster, Kanten in unterschiedlich hohen Stufen */
        const q = Math.max(6, Math.round(W / 14));
        for (let i = 0; i < q; i++) { const y = A * 1.1 * nz(i, 1); p.push([W * i / q, y], [W * (i + 1) / q, y]); }
        for (let i = q - 1; i >= 0; i--) { const y = H - A * 1.1 * nz(i, 2); p.push([W * (i + 1) / q, y], [W * i / q, y]); }
      } else if (sh === 'tribal' || sh === 'tribal2' || sh === 'thorn') { /* Tribal: geschwungene Dornen oben und unten, Enden laufen spitz zu */
        const AA = sh === 'thorn' ? Math.min(H * 0.28, 11) : Math.min(H * 0.26, 10);
        for (let k = 0; k < m; k++) { const x = w1 * k;
          if (sh === 'tribal') p.push([x, AA], [x + w1 * 0.35, AA * 0.5], [x + w1 * 0.9, 0], [x + w1 * 0.72, AA * 0.62]);
          else if (sh === 'tribal2') p.push([x, AA], [x + w1 * 0.3, AA * 0.72], [x + w1 * 0.82, 0], [x + w1 * 0.55, AA * 0.55]);
          else p.push([x, AA], [x + w1 * 0.5, 0]); }
        p.push([W, AA], [W - A * 1.5, H * 0.3], [W, H / 2], [W - A * 1.5, H * 0.7], [W, H - AA]);
        for (let k = m - 1; k >= 0; k--) { const x = w1 * k;
          if (sh === 'tribal') p.push([x + w1, H - AA], [x + w1 * 0.65, H - AA * 0.5], [x + w1 * 0.1, H], [x + w1 * 0.28, H - AA * 0.62]);
          else if (sh === 'tribal2') p.push([x + w1, H - AA], [x + w1 * 0.7, H - AA * 0.72], [x + w1 * 0.18, H], [x + w1 * 0.45, H - AA * 0.55]);
          else p.push([x + w1, H - AA], [x + w1 * 0.5, H]); }
        p.push([0, H - AA], [A * 1.5, H * 0.7], [0, H / 2], [A * 1.5, H * 0.3]);
      } else if (sh === 'flame') { /* Flammen: züngelnde Spitzen am oberen Rand */
        const AA = Math.min(H * 0.34, 13); p.push([0, H]);
        for (let k = 0; k < m; k++) { const x = w1 * k, hv = 0.45 + 0.55 * nz(k, 1); p.push([x, AA], [x + w1 * 0.3, AA * 0.5], [x + w1 * 0.8, AA * (1 - hv)], [x + w1 * 0.62, AA * 0.7]); }
        p.push([W, AA], [W, H]);
      } else if (sh === 'bolt') { /* Blitz: Enden als Zickzack */
        p.push([A * 2, 0], [W - A * 2, 0], [W, H * 0.2], [W - A * 1.4, H * 0.4], [W, H * 0.6], [W - A * 1.4, H * 0.8], [W - A * 2, H], [A * 2, H], [0, H * 0.8], [A * 1.4, H * 0.6], [0, H * 0.4], [A * 1.4, H * 0.2]);
      } else if (sh === 'saw') { /* Säge: Sägezähne oben und unten */
        const AA = Math.min(H * 0.24, 9);
        for (let k = 0; k < m; k++) p.push([w1 * k, AA], [w1 * (k + 1), 0], [w1 * (k + 1), AA]);
        for (let k = m - 1; k >= 0; k--) p.push([w1 * (k + 1), H - AA], [w1 * k, H], [w1 * k, H - AA]);
      } else if (sh === 'scallop') { /* Bogenkante: Halbkreise oben und unten */
        const am = Math.min(H * 0.17, 7); p.push([0, am]); bumps(0, am, W, am, Math.max(4, Math.round(W / 22)), am); p.push([W, am], [W, H - am]); bumps(W, H - am, 0, H - am, Math.max(4, Math.round(W / 22)), am); p.push([0, H - am]);
      } else if (sh === 'cloud') { /* Wolke: Wölbungen rundherum */
        const am = Math.min(H * 0.2, 9), nb = Math.max(3, Math.round(W / 34)); p.push([am, am]); bumps(am, am, W - am, am, nb, am); bumps(W - am, am, W - am, H - am, 2, am); bumps(W - am, H - am, am, H - am, nb, am); bumps(am, H - am, am, am, 2, am);
      } else if (sh === 'castle') { /* Zinnen */
        const AA = Math.min(H * 0.22, 9); p.push([0, H]);
        for (let k = 0; k < m; k++) { const x = w1 * k; if (k % 2 === 0) p.push([x, AA], [x, 0], [x + w1, 0], [x + w1, AA]); else p.push([x, AA], [x + w1, AA]); }
        p.push([W, H]);
      } else if (sh === 'diamond') { /* Rauten: Zickzack-Kanten */
        const AA = Math.min(H * 0.24, 9);
        for (let k = 0; k < m; k++) p.push([w1 * k, AA], [w1 * (k + 0.5), 0]); p.push([W, AA], [W, H - AA]);
        for (let k = m - 1; k >= 0; k--) p.push([w1 * (k + 1), H - AA], [w1 * (k + 0.5), H]); p.push([0, H - AA]);
      } else { /* Pixel: Kanten in klobigen Stufen */
        const u = Math.max(3, Math.round(H / 9)), q = Math.max(8, Math.round(W / (u * 2.2)));
        for (let i = 0; i < q; i++) { const y = u * Math.floor(nz(i, 1) * 3); p.push([W * i / q, y], [W * (i + 1) / q, y]); }
        for (let i = q - 1; i >= 0; i--) { const y = H - u * Math.floor(nz(i, 2) * 3); p.push([W * (i + 1) / q, y], [W * i / q, y]); }
      }
      poly(p); return; }
    /* ---- Noch mehr Formen: Farbklecks, Farbspritzer, Farbläufer, Retro, Sprühfarbe, Grunge, Aquarell, Linse, Schwung, Klebeband, Aufkleber, Eingedellt ---- */
    if (['splat', 'splat2', 'drip', 'retro', 'retro2', 'spray', 'grunge', 'aqua', 'lens', 'swoosh', 'tape', 'sticker', 'concave'].indexOf(sh) >= 0) {
      const A = Math.max(3, Math.min(H * 0.2, 8)), p = [], PI = Math.PI, N = (n) => Math.max(8, n | 0);
      const rrPts = (rad, step) => { /* Punkte rund um ein abgerundetes Rechteck: [x, y, Normale x, Normale y] */
        const o = [], r = Math.max(0.01, Math.min(rad, H / 2, W / 2));
        const side = (x0, y0, x1, y1, nx, ny) => { const Ln = Math.hypot(x1 - x0, y1 - y0), n = Math.max(1, Math.round(Ln / step)); for (let i = 0; i < n; i++) o.push([x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * i / n, nx, ny]); };
        const arc = (cx, cy, a0, a1) => { const n = Math.max(2, Math.round(r * Math.abs(a1 - a0) / step)); for (let i = 0; i < n; i++) { const a = a0 + (a1 - a0) * i / n; o.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r, Math.cos(a), Math.sin(a)]); } };
        side(r, 0, W - r, 0, 0, -1); arc(W - r, r, -PI / 2, 0); side(W, r, W, H - r, 1, 0); arc(W - r, H - r, 0, PI / 2); side(W - r, H, r, H, 0, 1); arc(r, H - r, PI / 2, PI); side(0, H - r, 0, r, -1, 0); arc(r, r, PI, PI * 1.5); return o; };
      const wob = (t, k) => 0.5 + 0.5 * (0.5 * Math.sin(t * 2 * PI * 2 + nz(k, 1) * 6.28) + 0.3 * Math.sin(t * 2 * PI * 5 + nz(k, 2) * 6.28) + 0.2 * Math.sin(t * 2 * PI * 9 + nz(k, 3) * 6.28));
      const inward = (pts, fn) => { const n = pts.length; pts.forEach((a, i) => { const d = fn(i / n, i, a); p.push([a[0] - a[2] * d, a[1] - a[3] * d]); }); };
      if (sh === 'splat' || sh === 'splat2') { /* Klecks: Umriss als verformte Ellipse; beim Spritzer mit spitzen Ausläufern */
        const n = sh === 'splat' ? 120 : 140, ex = 3;
        for (let i = 0; i < n; i++) { const th = i / n * 2 * PI, cx = Math.cos(th), sy = Math.sin(th), px = Math.sign(cx) * Math.pow(Math.abs(cx), 2 / ex), py = Math.sign(sy) * Math.pow(Math.abs(sy), 2 / ex);
          let r; if (sh === 'splat') r = 0.8 + 0.2 * wob(i / n, 7); else { const spike = Math.pow(Math.abs(Math.sin(th * 6.5 + nz(1, 5) * 6)), 5) * (0.7 + 0.3 * nz(Math.floor(th * 6.5 / PI), 6)); r = 0.78 + 0.22 * spike; }
          p.push([W / 2 + px * W / 2 * r, H / 2 + py * H / 2 * r]); } }
      else if (sh === 'drip') { /* Farbläufer: oben glatt, unten laufen Tropfen unterschiedlich weit herunter */
        const by = H * 0.7, nd = Math.max(5, Math.round(W / 24)), seg = W / nd; p.push([0, 0], [W, 0], [W, by]);
        for (let k = nd - 1; k >= 0; k--) { const x1 = seg * (k + 1), x0 = seg * k, has = nd > 1 && nz(k, 1) > 0.35, dw = seg * (0.34 + 0.2 * nz(k, 2)), cx = x0 + seg * (0.3 + 0.4 * nz(k, 3)), len = by + (H - by) * (0.45 + 0.55 * nz(k, 4));
          if (has) { p.push([Math.min(x1, cx + dw / 2 + 3), by]); for (let a = 0; a <= 8; a++) { const th = a / 8 * PI; p.push([cx + Math.cos(th) * dw / 2, len - dw / 2 + Math.sin(th) * dw / 2]); } p.push([Math.max(x0, cx - dw / 2 - 3), by]); } else p.push([x0 + seg * 0.5, by - 1 - 2 * nz(k, 5)]); }
        p.push([0, by]); }
      else if (sh === 'retro') { /* Retro-Ticket: abgerundet mit halbrunden Einkerbungen links und rechts in der Mitte */
        const r = Math.min(H * 0.18, 8), nr = Math.min(H * 0.28, 11);
        p.push([r, 0], [W - r, 0]); for (let a = 0; a <= 6; a++) { const th = -PI / 2 + a / 6 * PI / 2; p.push([W - r + Math.cos(th) * r, r + Math.sin(th) * r]); } p.push([W, H / 2 - nr]);
        for (let a = 0; a <= 12; a++) { const th = -PI / 2 + a / 12 * PI; p.push([W - Math.cos(th) * nr * 0.9, H / 2 + Math.sin(th) * nr]); } p.push([W, H - r]);
        for (let a = 0; a <= 6; a++) { const th = a / 6 * PI / 2; p.push([W - r + Math.cos(th) * r, H - r + Math.sin(th) * r]); } p.push([r, H]);
        for (let a = 0; a <= 6; a++) { const th = PI / 2 + a / 6 * PI / 2; p.push([r + Math.cos(th) * r, H - r + Math.sin(th) * r]); } p.push([0, H / 2 + nr]);
        for (let a = 0; a <= 12; a++) { const th = PI / 2 + a / 12 * PI; p.push([-Math.cos(th) * nr * 0.9, H / 2 + Math.sin(th) * nr]); } p.push([0, r]);
        for (let a = 0; a <= 6; a++) { const th = PI + a / 6 * PI / 2; p.push([r + Math.cos(th) * r, r + Math.sin(th) * r]); } }
      else if (sh === 'retro2') { /* Retro-Kapsel: links halbrund, rechts eine weiche Spitze */
        const r = H / 2, tip = Math.min(H * 0.55, W * 0.2); p.push([r, 0], [W - tip - r * 0.2, 0]);
        p.push([W - tip, 0]); for (let a = 0; a <= 10; a++) { const u = a / 10; p.push([W - tip + tip * Math.sin(u * PI / 2), H / 2 * (1 - Math.cos(u * PI / 2))]); }
        for (let a = 10; a >= 0; a--) { const u = a / 10; p.push([W - tip + tip * Math.sin(u * PI / 2), H - H / 2 * (1 - Math.cos(u * PI / 2))]); }
        p.push([W - tip, H], [r, H]); for (let a = 0; a <= 10; a++) { const th = PI / 2 + a / 10 * PI; p.push([r + Math.cos(th) * r, H / 2 + Math.sin(th) * r]); } }
      else if (sh === 'spray') inward(rrPts(H * 0.42, 2), (t, i) => A * 0.55 * nz(i, 1) + A * 0.45 * wob(t, 2) * 0.8);
      else if (sh === 'grunge') inward(rrPts(6, 3), (t, i) => A * 1.5 * (0.45 * nz(i, 3) + 0.55 * wob(t, 4)));
      else if (sh === 'aqua') inward(rrPts(H * 0.3, 3), (t) => H * 0.17 * wob(t, 9));
      else if (sh === 'lens') { const n = N(W / 6); for (let i = 0; i <= n; i++) { const u = i / n; p.push([W * u, H / 2 - H / 2 * Math.pow(Math.sin(PI * u), 0.55)]); } for (let i = n; i >= 0; i--) { const u = i / n; p.push([W * u, H / 2 + H / 2 * Math.pow(Math.sin(PI * u), 0.55)]); } }
      else if (sh === 'swoosh') { const n = N(W / 6); for (let i = 0; i <= n; i++) { const u = i / n; p.push([W * u, H * 0.55 * Math.pow(1 - u, 1.7)]); } for (let i = n; i >= 0; i--) { const u = i / n; p.push([W * u, H - H * 0.55 * Math.pow(u, 1.7)]); } }
      else if (sh === 'tape') { const m = Math.max(3, Math.round(H / 5)), th = Math.min(5, W * 0.03); p.push([0, 0], [W, 0]); for (let k = 0; k < m; k++) p.push([W - (k % 2 ? 0 : th), H * (k + 0.5) / m]); p.push([W, H], [0, H]); for (let k = m - 1; k >= 0; k--) p.push([(k % 2 ? 0 : th), H * (k + 0.5) / m]); }
      else if (sh === 'sticker') { const f = Math.min(H * 0.45, 22), r = Math.min(8, H * 0.18); p.push([r, 0], [W - r, 0], [W, r], [W, H - f], [W - f, H], [r, H], [0, H - r], [0, r]); }
      else if (sh === 'concave') { const cr = Math.min(H * 0.5, 22); p.push([0, 0], [W, 0]); for (let a = 0; a <= 12; a++) { const th = -PI / 2 + a / 12 * PI; p.push([W - Math.cos(th) * cr * 0.55, H / 2 + Math.sin(th) * H / 2]); } p.push([W, H], [0, H]); for (let a = 0; a <= 12; a++) { const th = PI / 2 + a / 12 * PI; p.push([-Math.cos(th) * cr * 0.55, H / 2 + Math.sin(th) * H / 2]); } }
      poly(p); return; }
    if (sh === 'bubble') { /* ein durchgehender Umriss: Rechteck mit abgerundeten Ecken, unten links ein Zipfel */
      const tl = Math.min(8, H * 0.25), bh = H - tl, r = Math.min(10, bh / 2), tb = Math.min(34, W * 0.3), ta = Math.min(14, W * 0.12), tt = Math.min(7, W * 0.05);
      c.moveTo(r, 0); c.arcTo(W, 0, W, bh, r); c.arcTo(W, bh, 0, bh, r); c.lineTo(ta + tb, bh); c.lineTo(tt, H); c.lineTo(ta, bh); c.arcTo(0, bh, 0, 0, r); c.arcTo(0, 0, W, 0, r); c.closePath(); return; }
    if (sh === 'stroke') { /* Farbstrich: ein breiter Pinselzug – runder Anfang, leicht wellige Kanten mit Borstenspuren, rechts in einzelnen Borsten auslaufend */
      const n = Math.max(10, Math.round(W / 12)), endX = W * 0.9, env = (t) => 1 - 0.16 * t * t, cl = (v) => Math.max(0, Math.min(H, v)), p = [];
      const yT = (i, t) => cl(H * (1 - env(t)) / 2 + H * 0.07 * Math.sin(t * 6 + (sd || 0)) + hz * 0.55 * nz(i, 1) * (i % 2 ? 1 : 0.45)), yB = (i, t) => cl(H - H * (1 - env(t)) / 2 + H * 0.07 * Math.sin(t * 5 + 1 + (sd || 0)) - hz * 0.55 * nz(i, 3) * (i % 2 ? 1 : 0.45));
      p.push([W * 0.02, H * 0.78], [0, H * 0.62], [0, H * 0.38], [W * 0.02, H * 0.22]);
      for (let i = 0; i <= n; i++) p.push([endX * i / n, yT(i, i / n)]);
      const t0 = yT(n, 1), b0 = yB(n, 1), R = 6; for (let r = 0; r < R; r++) { const ya = t0 + (b0 - t0) * r / R, yb = t0 + (b0 - t0) * (r + 1) / R, xr = endX + (W - endX) * (0.2 + 0.8 * nz(r, 5)), gp = (yb - ya) * 0.16; p.push([xr, ya + gp], [xr, yb - gp], [endX - (W - endX) * 0.25 * nz(r, 6), yb]); }
      for (let i = n; i >= 0; i--) p.push([endX * i / n, yB(i, i / n)]);
      poly(p); return; }
    if (sh === 'blob') { const A = Math.min(5, H * 0.18); const q = [[W * 0.1, A * nz(1)], [W * 0.38, A * nz(2) * 0.6], [W * 0.68, A * nz(3)], [W * 0.94, A * nz(4) * 0.8], [W - A * nz(5), H * 0.5], [W * 0.92, H - A * nz(6)], [W * 0.62, H - A * nz(7) * 0.6], [W * 0.3, H - A * nz(8)], [W * 0.05, H - A * nz(9) * 0.8], [A * nz(10), H * 0.5]];
      const m = (a2, b2) => [(a2[0] + b2[0]) / 2, (a2[1] + b2[1]) / 2]; let st = m(q[q.length - 1], q[0]); c.moveTo(st[0], st[1]); for (let i = 0; i < q.length; i++) { const e = m(q[i], q[(i + 1) % q.length]); c.quadraticCurveTo(q[i][0], q[i][1], e[0], e[1]); } c.closePath(); return; }
    if (sh === 'drip') { const base = H * 0.72, p = [[0, 0], [W, 0]]; const n = Math.max(3, Math.round(W / 34)); const xs = []; for (let i = 0; i < n; i++) xs.push(W * (i + 0.2 + 0.6 * nz(i, 5)) / n);
      p.push([W, base]); for (let i = n - 1; i >= 0; i--) { const x = xs[i], w = 3 + 2 * nz(i, 6), l = base + (H - base) * (0.35 + 0.65 * nz(i, 7)); p.push([x + w + 4, base], [x + w, l - 2], [x - w, l - 2], [x - w - 4, base]); } p.push([0, base]); poly(p); return; }
    if (sh === 'cyber') { /* Futuristisch: Ecken abgeschrägt, Ober- und Unterkante mit kleiner Stufe */
      const e = Math.min(24, H * 0.5), s2 = Math.min(7, H * 0.15); poly([[e, 0], [W * 0.62, 0], [W * 0.62 + s2 * 1.6, s2], [W, s2], [W, H - e], [W - e, H], [W * 0.38, H], [W * 0.38 - s2 * 1.6, H - s2], [0, H - s2], [0, e]]); return; }
    if (sh === 'tech') { const e = Math.min(22, H * 0.45); poly([[0, 0], [W - e, 0], [W, e], [W, H], [e, H], [0, H - e]]); return; }
    if (sh === 'hud') { /* Anzeige-Rahmen: je ein Reiter oben links und unten rechts, abgeschrägte Ecken rechts oben und links unten */
      const s2 = Math.min(7, H * 0.15), e = Math.min(12, H * 0.25); poly([[0, s2], [W * 0.08, s2], [W * 0.08 + s2 * 1.5, 0], [W * 0.3, 0], [W * 0.3 + s2 * 1.5, s2], [W - e, s2], [W, s2 + e], [W, H - s2], [W * 0.92, H - s2], [W * 0.92 - s2 * 1.5, H], [W * 0.7, H], [W * 0.7 - s2 * 1.5, H - s2], [e, H - s2], [0, H - s2 - e]]); return; }
    if (sh === 'stairs') { /* Pixel-Treppe an den Ecken links oben und rechts unten */
      const c0 = Math.min(5, H * 0.12); poly([[c0 * 2, 0], [W, 0], [W, H - c0 * 2], [W - c0, H - c0 * 2], [W - c0, H - c0], [W - c0 * 2, H - c0], [W - c0 * 2, H], [0, H], [0, c0 * 2], [c0, c0 * 2], [c0, c0], [c0 * 2, c0]]); return; }
    if (sh === 'slant') { poly([[12, 0], [W, 0], [W - 12, H], [0, H]]); return; }
    if (sh === 'chamfer') { const e = Math.min(16, H / 3); poly([[e, 0], [W, 0], [W, H - e], [W - e, H], [0, H], [0, e]]); return; }
    if (sh === 'arrow') { const e = Math.min(18, H / 2); poly([[0, 0], [W - e, 0], [W, H / 2], [W - e, H], [0, H]]); return; }
    if (sh === 'ticket') { c.moveTo(0, 0); c.lineTo(W, 0); c.lineTo(W, H / 2 - 7); c.arc(W, H / 2, 7, -Math.PI / 2, Math.PI / 2, true); c.lineTo(W, H); c.lineTo(0, H); c.lineTo(0, H / 2 + 7); c.arc(0, H / 2, 7, Math.PI / 2, -Math.PI / 2, true); c.closePath(); return; }
    if (sh === 'rough') { const j = (i) => { const v = Math.sin((sd + 1) * 12.9898 + i * 78.233) * 43758.5453; return (v - Math.floor(v) - 0.5) * 5; };
      poly([[0, 6 + j(0)], [6, j(1)], [W * 0.3, 1 + j(2)], [W * 0.62, j(3)], [W - 5, 2 + j(4)], [W, H * 0.3 + j(5)], [W - 3, H * 0.62 + j(6)], [W, H - 3 + j(7)], [W * 0.7, H - 1 + j(8)], [W * 0.33, H + j(9)], [6, H - 2 + j(10)], [0, H * 0.55 + j(11)]]); return; }
    rrectP(c, 0, 0, W, H, Math.min(12, H / 2));
  }
  const THUMB = {};
  function shapeThumb(sh) { if (THUMB[sh]) return THUMB[sh]; const cv = document.createElement('canvas'); cv.width = 108; cv.height = 52; const c = cv.getContext('2d'); c.scale(2, 2); c.translate(3, 3); c.beginPath(); shapePath(c, 48, 20, sh, 2); c.fillStyle = 'rgba(255,255,255,.9)'; c.fill(); return (THUMB[sh] = cv.toDataURL()); }
  /* ---------- Layout eines Tages (Tag-Kasten, Zeilen, Zeilenumbruch) ---------- */
  const TAGOV = 7, LH = 14;
  const BX = { slant: 14, arrow: 16, chamfer: 8, ticket: 10, rough: 4, brush: 14, dry: 24, torn: 4, wave: 4, burst: 8, stamp: 6, hex: 18, ribbon: 18, trap: 12, slantr: 14, notch: 6, bubble: 0, blob: 8, drip: 4 }; /* Zuschlag an der Breite des Kastens je Form */
  function mctx(S) { return S._mc || (S._mc = document.createElement('canvas').getContext('2d')); }
  /* Bricht einen Text in höchstens maxL Zeilen um; die letzte Zeile wird mit „…“ gekürzt */
  function wrapLines(c, text, maxW, maxL) {
    const words = String(text || '').split(/\s+/).filter(Boolean); if (!words.length) return [''];
    const out = []; let line = ''; const push = () => { out.push(line); line = ''; };
    words.forEach((w0) => { let w = w0;
      while (c.measureText(w).width > maxW && w.length > 1) { if (line) push(); let n = w.length; while (n > 1 && c.measureText(w.slice(0, n)).width > maxW) n--; out.push(w.slice(0, n)); w = w.slice(n); }
      const tt = line ? line + ' ' + w : w; if (c.measureText(tt).width <= maxW) line = tt; else { push(); line = w; } });
    if (line) out.push(line);
    if (out.length <= maxL) return out;
    return out.slice(0, maxL - 1).concat([fit(c, out.slice(maxL - 1).join(' '), maxW)]);
  }
  /* Breite des Datum-Kastens eines Tages (ohne Angleichen an die anderen) */
  function badgeW(S, c, di) {
    const cfg = S.cfg, d = S.o.days[di], segs = d.segs || [], p2 = cfg.dtm ? ((segs.find((s) => !s.cont) || {}).time || '') : d.d + '.' + d.m + '.'; let bw;
    if (cfg.dl === 'stack') { c.font = fnt(S, 'b', cfg.dz1); const w1 = c.measureText(txU(S, 'b', d.name)).width; c.font = fnt(S, 'b', cfg.dz2); const w2 = c.measureText(p2).width; bw = Math.max(40, Math.max(w1, w2) + 20); }
    else { c.font = fnt(S, 'b', cfg.bz); bw = Math.max(62, c.measureText(txU(S, 'b', d.name + (p2 ? ' ' + p2 : ''))).width + 22); }
    return Math.max(30, bw + (BX[cfg.bs] || 0) + (+cfg.bxw || 0));
  }
  function layDay(S, k) {
    const cfg = S.cfg, W = Wk(S, k), di = dn(k), d = S.o.days[di], segs = d.segs || [];
    const sig = [W, cfg.rg, cfg.kt, cfg.kb, cfg.cs, cfg.cv, cfg.ton, cfg.cf, cfg.tf, cfg.bf, cfg.dl, cfg.dz1, cfg.dz2, cfg.tz, cfg.cz, cfg.clh, cfg.kp, cfg.cvm, cfg.cva, cfg.cvs, ['b', 't', 'c', 'n', 'f'].map((k) => ['B', 'K', 'H', 'T', 'D'].map((x) => cfg[k + x] ? 1 : 0).join('')).join(), cfg.tpos, cfg.dtm, cfg.non, cfg.nz, cfg.nf, cfg.nb, cfg.ni, cfg.nx, cfg.nal, cfg.npos, cfg.tbx, cfg.tbsh, cfg.tpre, cfg.tsuf, cfg.dlh, cfg.zh, cfg.bs, cfg.bxw, cfg.bxh, cfg.bb, cfg.bi, cfg.tb, cfg.ti, cfg.cb, cfg.ci, cfg.wb, cfg.wt, cfg.wc, cfg.bz, cfg.bx, cfg.tx, cfg.cx, cfg.tu, cfg.cu, S.ftick || 0, di, S.o.days.map((dd, i) => (hidden(S, 'd' + i) ? '' : dd.name + dd.d + dd.m + ((dd.segs || []).find((x) => !x.cont) || {}).time + '~' + (dd.segs || []).map((x) => [x.time, x.title, x.cat, x.open ? 1 : 0, x.cont ? 1 : 0, x.img ? 1 : 0].join('\u0001')).join('\u0002'))).join(',')].join('|');
    S._lay = S._lay || {}; const hv = S._lay[k]; if (hv && hv.sig === sig) return hv;
    const c = mctx(S), RHh = RH(S); const dtm = !!cfg.dtm, p2 = dtm ? ((segs.find((s) => !s.cont) || {}).time || '') : d.d + '.' + d.m + '.'; /* im Kasten: Datum – oder (Schalter) die Uhrzeit */
    const lab = txU(S, 'b', d.name + (p2 ? ' ' + p2 : '')); let bw, bh;
    if (cfg.dl === 'stack') bh = cfg.dz1 + cfg.dz2 + 12 + (cfg.dlh || 0); else bh = Math.round(Math.max(20, cfg.bz * 1.9)) + (cfg.dlh || 0);
    bh = Math.max(14, bh + (+cfg.bxh || 0));
    bw = badgeW(S, c, di); S.o.days.forEach((dd, i) => { if (i !== di && !hidden(S, 'd' + i)) bw = Math.max(bw, badgeW(S, c, i)); }); /* alle Datum-Kästen gleich breit → Texte stehen untereinander bündig */
    const LHh = Math.max(4, Math.round((cfg.cz * 1.17 + (+cfg.clh || 0)) * 10) / 10); /* Zeilenabstand der Kategorie (clh = Zusatz in px) */
    const bx = -TAGOV + bw / 2, x0 = -TAGOV + bw + 10;
    const cs = cfg.cs / 100, covW = 22 * cs; const nImg = (s) => (s.imgs && s.imgs.length ? s.imgs.length : 1);
    /* Verhalten „Nebeneinander“: alle Cover des Tages liegen als überlappende Reihe am rechten Rand, mittig im Banner */
    let clu = null;
    if (cfg.cv && cfg.cvm === 'row' && segs.length) { const nC = segs.reduce((n, s) => n + nImg(s), 0), rgv = +cfg.rg || 0, Hest = Math.max(16, cfg.kp * 2 + (+cfg.kt || 0) + (+cfg.kb || 0) + segs.length * RHh + (segs.length - 1) * rgv), cH = Math.max(24, Hest * (nC > 1 ? 0.5 : 0.78)) * cs, cW = cH * 22 / 30, Hone = Math.max(16, cfg.kp * 2 + (+cfg.kt || 0) + (+cfg.kb || 0) + RHh); /* ein Cover: wie bisher; mehrere nebeneinander: kleiner. f = Größe im Verhältnis zu einem einzelnen Cover – Position X/Y wachsen damit mit */ clu = { n: nC, h: cH, w: cW, f: cH / (Hone * 0.78 * cs), step: cW * (cfg.cva == null ? 55 : +cfg.cva) / 100 }; }
    const cov = clu ? clu.w - 3 + 6 + (clu.n - 1) * clu.step : (cfg.cv && segs.length ? covW - 3 + 6 + (Math.max.apply(null, segs.map(nImg)) - 1) * 15 * cs : 0);
    const tMid = (cfg.tpos || 'mid') === 'mid', tStr = (s) => txU(S, 't', (cfg.tpre || '') + s.time + (cfg.tsuf || '')); c.font = fnt(S, 't', cfg.tz);
    const tbp = cfg.tbx ? 14 + (BX[cfg.tbsh] || 0) : 0; /* Platz für den Uhrzeit-Kasten links und rechts vom Text */
    const tw = segs.length && cfg.ton !== false && tMid && !dtm ? Math.max.apply(null, segs.filter((s) => !s.cont).map((s) => c.measureText(tStr(s)).width).concat([0])) + 10 + tbp : 0;
    const tEdge = txU(S, 't', (cfg.tpre || '') + segs.filter((s) => !s.cont).map((s) => s.time).join(' · ') + (cfg.tsuf || ''));
    const covLeft = cfg.cvs === 'l' && cov > 0, cshift = covLeft ? cov + 2 : 0; /* Cover links vom Titel: der Titel rückt um die Cover-Breite nach rechts */
    const avail = Math.max(30, W - 10 - (covLeft ? 0 : cov) - (x0 + tw + cshift)); c.font = fnt(S, 'c', cfg.cz);
    const rows = []; let tot = 0;
    if (!segs.length) rows.push({ lines: [txU(S, 'c', cfg.frei == null ? 'Frei' : String(cfg.frei))], h: RHh });
    else segs.forEach((s) => { const lines = wrapLines(c, txU(S, 'c', s.cat || s.title || 'Stream'), avail, 2); const r = { lines: lines, h: RHh + (lines.length - 1) * LHh };
      /* Streamtitel (klein, über oder unter der Kategorie) – nur wenn es einen gibt und er nicht gleich der Kategorie ist */
      if (cfg.non === true && s.title && s.cat && s.title !== s.cat) { c.font = fnt(S, 'n', cfg.nz); r.tl = fit(c, txU(S, 'n', s.title), avail); r.nh = Math.round(cfg.nz * 1.25) + 2; r.h = Math.max(r.h, lines.length * LHh + r.nh + 14); c.font = fnt(S, 'c', cfg.cz); }
      rows.push(r); });
    const rg = +cfg.rg || 0; rows.forEach((r) => { tot += r.h; }); tot += Math.max(0, rows.length - 1) * rg; const kt = +cfg.kt || 0, kb = +cfg.kb || 0; const H = Math.max(16, cfg.kp * 2 + kt + kb + tot); let y = (H - tot) / 2 + (kt - kb) / 2; /* rg = Abstand zwischen mehreren Streams eines Tages (minus = enger) */
    rows.forEach((r) => { r.cy = y + r.h / 2; y += r.h + rg; });
    return (S._lay[k] = { sig: sig, p2: p2, tMid: tMid, tbp: tbp, tStr: tStr, tEdge: tEdge, W: W, H: H, bw: bw, bh: bh, bx: bx, x0: x0, tw: tw, avail: avail, cov: covLeft ? 0 : cov, cL: covLeft ? cov : 0, cshift: cshift, clu: clu, rows: rows, lab: lab, lh: LHh });
  }
  /* Wurf nach außen: Schatten (mit Versatz) oder Glow (ohne), nur außerhalb der Form sichtbar */
  function castFx(c, path, W, H, col, dx, dy, bl, al, ps) {
    c.save(); c.globalAlpha = al; c.beginPath(); c.rect(-140, -140, W + 280, H + 280); path(); c.clip('evenodd'); shd(c, true, col, dx, dy, bl);
    for (let i = 0; i < ps; i++) { c.beginPath(); path(); c.fillStyle = '#000'; c.fill(); } shd(c, false); c.restore();
  }
  /* Alle Ebenen eines Banners ohne Text: Schatten, Glow, Versatz, Fläche, Highlights, Bilder, Innerer Glow */
  function drawBannerLayers(S, c, k, L, hk) {
    const cfg = S.cfg, W = L.W, H = L.H, di = dn(k), sh = cfg.sh || 'round', path = () => shapePath(c, W, H, sh, di), dir = (a, dd) => [Math.cos(a * Math.PI / 180) * dd, Math.sin(a * Math.PI / 180) * dd];
    if (cfg.ksh) { const o = dir(cfg.ksa, cfg.ksd); castFx(c, path, W, H, cfg.ksc, o[0], o[1], cfg.ksb, 1, 1); }
    if (cfg.kgl) castFx(c, path, W, H, rgba(cfg.kgc, 1), 0, 0, cfg.kgb, Math.max(0, Math.min(1, cfg.kgo / 100)), 2);
    if (cfg.so) { c.save(); c.beginPath(); c.rect(-40, -40, W + 80, H + 80); path(); c.clip('evenodd'); const o = dir(cfg.soa, 6.4); c.translate(o[0], o[1]); c.beginPath(); path(); c.fillStyle = cfg.sc; c.fill(); c.restore(); }
    c.save(); c.beginPath(); path();
    if (cfg.kf === 'grad') { const g = c.createLinearGradient(0, 0, W, 0); g.addColorStop(0, cfg.kc); g.addColorStop(1, cfg.k2); c.fillStyle = g; } else c.fillStyle = cfg.kc;
    c.globalAlpha = cfg.ko / 100; c.fill(); if (cfg.bdw > 0) { c.globalAlpha = cfg.bdo / 100; c.lineWidth = cfg.bdw; c.lineJoin = 'round'; c.strokeStyle = cfg.bdc; c.stroke(); } c.restore();
    drawLights(S, c, k, L, 'under'); drawBannerBg(S, c, k, L); if (hk && hk.mid) hk.mid(); drawDayImg(S, c, k, L); drawGlow(S, c, k, L); drawLights(S, c, k, L, 'over'); if (hk && hk.end) hk.end();
  }
  /* Datum-Kasten samt Text: mittig im Banner, links ein Stück überstehend (Lage frei verschiebbar) */
  function drawDateBox(S, c, k, L) {
    const cfg = S.cfg, H = L.H, di = dn(k), d = S.o.days[di];
    const tilt = cfg.ts === 'tilt'; c.save(); c.translate(L.bx + (cfg.dtx || 0), H / 2 + dtyOff(cfg, H, L.bh)); if (tilt) c.rotate(-0.05);
    c.save(); c.translate(-L.bw / 2, -L.bh / 2); const dpath = () => shapePath(c, L.bw, L.bh, cfg.bs || 'pill', di + 3), dd = (a, r) => [Math.cos(a * Math.PI / 180) * r, Math.sin(a * Math.PI / 180) * r];
    if (cfg.bxs) { const o = dd(cfg.bxsa, cfg.bxsd); castFx(c, dpath, L.bw, L.bh, cfg.bxsc, o[0], o[1], cfg.bxsb, 1, 1); }
    if (cfg.bxg) castFx(c, dpath, L.bw, L.bh, rgba(cfg.bxgc, 1), 0, 0, cfg.bxgb, Math.max(0, Math.min(1, cfg.bxgo / 100)), 2);
    if (cfg.bxo) { const o = dd(cfg.bxoa, 4.5); c.save(); c.translate(o[0], o[1]); c.beginPath(); dpath(); c.fillStyle = cfg.bxoc; c.fill(); c.restore(); }
    c.beginPath(); dpath(); c.globalAlpha = cfg.bo / 100; c.fillStyle = cfg.ac; c.fill(); c.restore();
    c.fillStyle = cfg.tt; c.textAlign = 'center'; c.textBaseline = 'middle';
    if (cfg.bon === false) { /* Datum-Text aus: nur der Kasten bleibt */ }
    else if (cfg.dl === 'stack') { const tt = cfg.dz1 + cfg.dz2 + 2 + (cfg.dlh || 0), n1 = txU(S, 'b', d.name), n2 = L.p2, y1 = n2 ? -tt / 2 + cfg.dz1 / 2 : 0, y2 = tt / 2 - cfg.dz2 / 2; c.font = fnt(S, 'b', cfg.dz1); fx(S, c, 'b', n1, 0, y1, cfg.tt); if (n2) { c.font = fnt(S, 'b', cfg.dz2); fx(S, c, 'b', n2, 0, y2, cfg.tt); } }
    else { c.font = fnt(S, 'b', cfg.bz); fx(S, c, 'b', L.lab, 0, 0.5, cfg.tt); }
    c.textAlign = 'left'; c.restore();
  }
  /* Ebene des Covers: wie viele der Teile Banner (0) < Banner-Bild (1) < Datum (2) < Titel (3) es überdeckt. 0 = ganz hinten, 4 = ganz vorn */
  function coverSlot(cfg) { return ['cvlb', 'cvli', 'cvld', 'cvlt'].reduce((n, q) => n + (cfg[q] === 'b' ? 0 : 1), 0); }
  /* Eine Cover-Karte mit Glow, Versatz (Kopie in eigener Farbe), Schatten, Bild und Rahmen. Richtungen (Schatten, Versatz) gelten für die Leinwand, nicht für die gedrehte Karte. */
  function drawCard(c, cfg, im, cx, cy, ang, w, h) {
    const rad = Math.max(0, Math.min(w / 2, h / 2, h * (cfg.cvbr == null ? 10 : cfg.cvbr) / 100)), body = () => rrect(c, -w / 2, -h / 2, w, h, rad), rot = ang * Math.PI / 180;
    const put = (dx, dy) => { c.translate(cx + dx, cy + dy); c.rotate(rot); };
    if (cfg.cvg) { c.save(); c.translate(cx, cy); shd(c, true, rgba(cfg.cvgc, Math.max(0, Math.min(1, cfg.cvgo / 100))), 0, 0, cfg.cvgb); c.rotate(rot); body(); c.fillStyle = '#2a2447'; c.fill(); c.fill(); c.restore(); }
    if (cfg.cvo && cfg.cvol > 0) { const a = cfg.cvoa * Math.PI / 180, n = Math.max(1, Math.ceil(cfg.cvol / 0.7)); for (let i = n; i >= 1; i--) { const d = cfg.cvol * i / n; c.save(); put(Math.cos(a) * d, Math.sin(a) * d); body(); c.fillStyle = cfg.cvoc; c.fill(); c.restore(); } }
    c.save(); c.translate(cx, cy); if (cfg.cvsh) { const a = cfg.cvsa * Math.PI / 180; shd(c, true, cfg.cvsc, Math.cos(a) * cfg.cvsd, Math.sin(a) * cfg.cvsd, cfg.cvsb); } c.rotate(rot);
    body(); c.fillStyle = '#2a2447'; c.fill(); shd(c, false);
    if (im) { c.save(); c.clip(); drawCover(c, im, -w / 2, -h / 2, w, h); c.restore(); }
    if (cfg.cvbw > 0) { body(); c.lineWidth = cfg.cvbw; c.strokeStyle = cfg.cvbc; c.stroke(); }
    c.restore();
  }
  /* Die Cover-Karten eines Banners; rechts oder links vom Titel */
  function drawCoverCards(S, c, k, L, redraw) {
    const cfg = S.cfg, W = L.W, H = L.H, di = dn(k), d = S.o.days[di], segs = d.segs || [], left = L.cL > 0, xL = L.x0 + L.tw;
    const cs = cfg.cs / 100, covW = 22 * cs, covH = 30 * cs, over = 3;
    if (cfg.cv && L.clu) {
      const K = L.clu, all = []; segs.forEach((s) => { const ims = s.imgs && s.imgs.length ? s.imgs : [s.img || null]; ims.forEach((u) => all.push(u)); });
      all.forEach((u, idx) => {
        const im = u ? pic(S, u, redraw) : null, rad = Math.max(3, K.h * 0.08), bx = left ? xL + K.w / 2 + (all.length - 1 - idx) * K.step : W - K.w / 2 + over - (all.length - 1 - idx) * K.step;
        drawCard(c, cfg, im, bx + (cfg.cvx || 0), H / 2 + cvyOff(cfg, H, K.h), covAng(cfg, di, 0, idx), K.w, K.h);
      });
    } else if (cfg.cv) segs.forEach((s, i) => {
      const cy = L.rows[i].cy; const ims = s.imgs && s.imgs.length ? s.imgs : [s.img || null];
      for (let j = ims.length - 1; j >= 0; j--) {
        const im = ims[j] ? pic(S, ims[j], redraw) : null, bx = left ? xL + covW / 2 + j * 15 * cs : W - covW / 2 + over - j * 15 * cs;
        drawCard(c, cfg, im, bx + (cfg.cvx || 0), cy + cvyOff(cfg, H, covH), covAng(cfg, di, i, j), covW, covH);
      }
    });
  }
  /* Cover-Position Y: in % des Wegs bis zum Banner-Rand (100 % = Cover schließt unten bündig mit dem Banner ab, −100 % = oben). So liegt es bei jedem Banner – egal wie hoch – an derselben Stelle. */
  /* Datum-Position Y: genauso berechnet wie beim Cover (in % des Wegs bis zum Banner-Rand) */
  function dtyOff(cfg, H, bh) { return (+cfg.dty || 0) / 100 * Math.max(6, H / 2 - bh / 2); }
  function cvyOff(cfg, H, covH) { return (+cfg.cvy || 0) / 100 * Math.max(6, H / 2 - covH / 2); }
  function drawDay(S, c, k) {
    const cfg = S.cfg, L = layDay(S, k), W = L.W, H = L.H, di = dn(k), d = S.o.days[di]; const redraw = S.redraw;
    const sh = cfg.sh || 'round'; const dir = (a, dd) => [Math.cos(a * Math.PI / 180) * dd, Math.sin(a * Math.PI / 180) * dd];
    const slot = coverSlot(cfg), drawCovers = () => drawCoverCards(S, c, k, L, redraw);
    if (slot === 0) drawCovers();
    drawBannerLayers(S, c, k, L, { mid: () => { if (slot === 1) drawCovers(); }, end: () => { if (slot === 2) drawCovers(); } });
    drawDateBox(S, c, k, L);
    if (slot === 3) drawCovers();
    c.textBaseline = 'middle'; const x0 = L.x0; const segs = d.segs || [];
    if (!segs.length) { if (cfg.fon === false) return; c.font = fnt(S, 'f', cfg.fz); const ft = txU(S, 'f', cfg.frei == null ? 'Frei' : String(cfg.frei)), fxp = x0 + (cfg.fpx || 0), fyp = L.rows[0].cy + (cfg.fpy || 0); if (ft) { fx(S, c, 'f', ft, fxp, fyp, cfg.fc); } return; }
    /* Uhrzeit (mit Kasten, Davor/Danach-Text) */
    const drawTime = (str, x, y) => {
      c.font = fnt(S, 't', cfg.tz); c.textBaseline = 'middle'; c.textAlign = 'left'; const w = c.measureText(str).width, bwid = w + 14 + (BX[cfg.tbsh] || 0), bhei = Math.max(14, cfg.tz * 1.7);
      if (cfg.tbx) { c.save(); c.translate(x, y - bhei / 2); c.beginPath(); shapePath(c, bwid, bhei, cfg.tbsh || 'pill', di + 5); c.globalAlpha = cfg.tbo / 100; c.fillStyle = cfg.tbc; c.fill(); c.restore(); }
      const tx = cfg.tbx ? x + (bwid - w) / 2 : x; c.font = fnt(S, 't', cfg.tz); fx(S, c, 't', str, tx, y, cfg.tc);
    };
    const cx0 = x0 + L.tw + L.cshift + (cfg.cpx || 0), cyo = cfg.cpy || 0;
    if (cfg.ton !== false && !cfg.dtm && !L.tMid && segs.some((s) => !s.cont)) drawTime(L.tEdge, x0 + (cfg.tpx || 0), (cfg.tpos === 'bot' ? H : 0) + (cfg.tpy || 0));
    segs.forEach((s, i) => {
      const R = L.rows[i];
      if (!s.cont && cfg.ton !== false && !cfg.dtm && L.tMid) drawTime(L.tStr(s), x0 + (cfg.tpx || 0), R.cy + (cfg.tpy || 0));
      c.font = fnt(S, 'c', cfg.cz);
      const tH = cfg.con !== false ? R.lines.length * L.lh : 0, nH = R.tl ? R.nh : 0, top = R.cy - (tH + nH) / 2, over = (cfg.npos || 'over') !== 'under', l0 = top + (over ? nH : 0);
      if (cfg.con !== false) R.lines.forEach((ln, j) => { const ly = l0 + (j + 0.5) * L.lh + cyo; fx(S, c, 'c', ln, cx0, ly, cfg.cc); });
      if (R.tl) { const ny = (over ? top : top + tH) + nH / 2 + (cfg.npy || 0), al = cfg.nal || 'left', aw = L.avail; c.font = fnt(S, 'n', cfg.nz); const w = c.measureText(R.tl).width, nx = x0 + L.tw + L.cshift + (cfg.npx || 0) + (al === 'center' ? (aw - w) / 2 : al === 'right' ? aw - w : 0); fx(S, c, 'n', R.tl, nx, ny, cfg.nc); c.font = fnt(S, 'c', cfg.cz); }
    });
    if (slot === 4) drawCovers();
  }
  /* Tagesbild: liegt im Banner (wandert, dreht und wächst mit), über der Fläche, unter Text und Covern; unten am Banner abgeschnitten, oben darf es herausragen */
  function dimgBox(S, L, im, dk) {
    const H = L.H, W = L.W, ar = im.width / im.height; let h0 = Math.max(H, 60) * 1.35, w0 = h0 * ar; if (w0 > W * 0.4) { w0 = W * 0.4; h0 = w0 / ar; }
    const p = dpOf(S, 'i' + dn(dk)), w = w0 * p.s, h = h0 * p.s, cx = W - 6 - 30 - w0 / 2 + p.x, /* feste Grundposition: unabhängig von Größe, Abstand und Seite der Cover */ cy = H + 0.1 * h0 - h0 / 2 + p.y;
    const a = p.r * Math.PI / 180, ca = Math.cos(a), sa = Math.sin(a), ex = (Math.abs(w * ca) + Math.abs(h * sa)) / 2, ey = (Math.abs(w * sa) + Math.abs(h * ca)) / 2; /* Hüllkasten des gedrehten Bildes */
    return { cx: cx, cy: cy, w: w, h: h, x: cx - w / 2, y: cy - h / 2, r: p.r, bx0: cx - ex, bx1: cx + ex, by0: cy - ey, by1: cy + ey };
  }
  /* Punkt um die Bildmitte drehen (ein = vorwärts, aus = zurück) und gedrehtes Bild zeichnen */
  const iRot = (b, x, y, back) => { const a = (back ? -1 : 1) * (b.r || 0) * Math.PI / 180, dx = x - b.cx, dy = y - b.cy; return [b.cx + dx * Math.cos(a) - dy * Math.sin(a), b.cy + dx * Math.sin(a) + dy * Math.cos(a)]; };
  function drawRot(c, im, b) { if (!b.r) { c.drawImage(im, b.x, b.y, b.w, b.h); return; } c.save(); c.translate(b.cx, b.cy); c.rotate(b.r * Math.PI / 180); c.drawImage(im, -b.w / 2, -b.h / 2, b.w, b.h); c.restore(); }
  /* Farben sind „#rrggbb“ oder mit Deckkraft „#rrggbbaa“ (Canvas und CSS verstehen beides) */
  const hex6 = (c) => { const m = /^#([0-9a-f]{6})/i.exec(String(c)); return m ? '#' + m[1].toLowerCase() : '#ffffff'; };
  const alphaOf = (c) => { const m = /^#[0-9a-f]{6}([0-9a-f]{2})$/i.exec(String(c)); return m ? parseInt(m[1], 16) / 255 : 1; };
  const withA = (c, a) => { const v = Math.round(Math.max(0, Math.min(1, a)) * 255); return v >= 255 ? hex6(c) : hex6(c) + (v < 16 ? '0' : '') + v.toString(16); };
  const rgba = (h, a) => { const m = /^#?([0-9a-f]{6})([0-9a-f]{2})?$/i.exec(String(h)); const n = m ? parseInt(m[1], 16) : 0xffffff; const al = m && m[2] ? parseInt(m[2], 16) / 255 : 1; return 'rgba(' + (n >> 16) + ',' + ((n >> 8) & 255) + ',' + (n & 255) + ',' + Math.round(a * al * 1000) / 1000 + ')'; };
  /* Innerer Glow: weicher, ovaler Verlauf von einem Punkt im Banner nach außen (Farbe → durchsichtig), bleibt innerhalb der Banner-Form */
  function drawGlow(S, c, k, L) {
    const cfg = S.cfg; if (!cfg.gl) return; const W = L.W, H = L.H, rx = Math.max(1, W * cfg.glw / 100), ry = Math.max(1, H * cfg.glh / 100), sh = cfg.sh || 'round';
    const grad = (g) => { g.addColorStop(0, rgba(cfg.glc, 1)); g.addColorStop(0.4, rgba(cfg.glc, 0.62)); g.addColorStop(0.75, rgba(cfg.glc, 0.18)); g.addColorStop(1, rgba(cfg.glc, 0)); return g; };
    const src = S.imgs.dimg && S.imgs.dimg[k], im = src ? pic(S, src, S.redraw) : null;
    if (!im) {
      c.save(); c.beginPath(); shapePath(c, W, H, sh, dn(k)); c.clip();
      c.translate(W * cfg.glx / 100, H * cfg.gly / 100); c.scale(1, ry / rx);
      c.globalAlpha = cfg.glo / 100; c.fillStyle = grad(c.createRadialGradient(0, 0, 0, 0, 0, rx)); c.fillRect(-rx * 3, -rx * 3, rx * 6, rx * 6); c.restore(); return;
    }
    /* Mit Tagesbild: Der Glow liegt auf Form + Bild (auch auf dem Teil, der aus der Form ragt – bei transparenten Bildern nur auf der Figur).
       Form und Bild werden erst zu EINER Maske zusammengesetzt und dann mit dem Verlauf gefüllt – so entsteht an der Formkante keine Naht. */
    const b = dimgBox(S, L, im, k);
    const X0 = Math.min(0, Math.max(b.bx0, -1200)), Y0 = Math.min(0, Math.max(b.by0, -1200)), X1 = Math.max(W, Math.min(b.bx1, W + 1200)), Y1 = H;
    const m = c.getTransform(); let sc = Math.max(0.5, Math.hypot(m.a, m.b)); const big = Math.max(X1 - X0, Y1 - Y0) * sc; if (big > 3000) sc *= 3000 / big;
    const tmp = mkc(Math.max(1, Math.ceil((X1 - X0) * sc)), Math.max(1, Math.ceil((Y1 - Y0) * sc))), t = tmp.getContext('2d');
    t.scale(sc, sc); t.translate(-X0, -Y0);
    t.beginPath(); shapePath(t, W, H, sh, dn(k)); t.fillStyle = '#000'; t.fill();
    t.save(); t.beginPath(); shapePath(t, W, H, sh, dn(k)); maskRects(t, L, S, k); t.clip(); t.imageSmoothingQuality = 'high'; drawRot(t, im, b); t.restore();
    t.globalCompositeOperation = 'source-in'; t.save(); t.translate(W * cfg.glx / 100, H * cfg.gly / 100); t.scale(1, ry / rx);
    t.fillStyle = grad(t.createRadialGradient(0, 0, 0, 0, 0, rx)); t.fillRect(-rx * 3, -rx * 3, rx * 6, rx * 6); t.restore();
    c.save(); c.globalAlpha = cfg.glo / 100; c.drawImage(tmp, X0, Y0, tmp.width / sc, tmp.height / sc); c.restore();
  }
  /* Highlights: Lichtstrahl (weiches, schräges Band), Neon-Linie (schmal, mit Leuchten) und Kantenleuchten – alle bleiben in der Banner-Form */
  const LTYPES = [['beam', 'Lichtstrahl'], ['line', 'Neon-Linie'], ['edge', 'Kantenleuchten'], ['shine', 'Glanzstreifen'], ['spark', 'Funkeln'], ['dots', 'Punkte'], ['stripes', 'Streifen'], ['spot', 'Lichtfleck'], ['fade', 'Farbschleier'], ['wave', 'Neon-Welle'], ['rim', 'Neon-Rahmen'], ['burst', 'Strahlenkranz']], LSIDES = [['a', 'Rundum'], ['o', 'Oben'], ['u', 'Unten'], ['l', 'Links'], ['r', 'Rechts']];
  const FSIDES = [['a', 'Überall'], ['o', 'Oben'], ['u', 'Unten'], ['l', 'Links'], ['r', 'Rechts']], SIDES4 = LSIDES.slice(1);
  /* Standardwerte je Typ (c = Farbe, o = Deckkraft, g = zweite Farbe); wird beim Wechseln des Typs gesetzt */
  const LDEF = {
    beam: { w: 50, s: 100, x: 85, a: 20, o: 35 }, line: { w: 3, s: 60, x: 85, a: 0, h: 100, f: 60, o: 100, c: '#8a5cff' }, edge: { w: 40, s: 60, e: 'o', o: 70 },
    shine: { w: 40, s: 60, x: 70, a: 20, o: 60 }, spark: { n: 14, w: 9, s: 60, o: 90 }, dots: { w: 3, n: 10, s: 80, e: 'r', o: 60 }, stripes: { w: 8, n: 18, a: 35, s: 0, o: 25 },
    spot: { x: 80, y: 30, w: 90, s: 100, o: 60 }, fade: { e: 'l', w: 55, s: 100, o: 45 }, wave: { w: 3, n: 3, y: 50, h: 30, s: 60, x: 0, o: 90 }, rim: { w: 3, s: 60, o: 90 }, burst: { x: 85, y: 50, n: 18, w: 260, a: 0, s: 100, o: 40 }
  };
  const LNEW = { shine: 1, spark: 1, dots: 1, stripes: 1, spot: 1, fade: 1, wave: 1, rim: 1, burst: 1 };
  /* Neue Highlight-Typen: gezeichnet in der Banner-Form (Clip ist schon gesetzt), Koordinaten 0..W × 0..H */
  function drawLightNew(S, c, t, p, W, H, sh, k, col, R) {
    const cfg = S.cfg, D = LDEF[t], v = (q) => (cfg[p + q] == null ? D[q] : +cfg[p + q]), w = Math.max(0.5, v('w')), sf = Math.max(0, Math.min(100, v('s'))) / 100, nn = v('n'), ln = +p.slice(2) || 1;
    const gc = cfg[p + 'g'] || '#ff2bd6', rn = (i, q) => { const x = Math.sin(i * 12.9898 + q * 78.233 + ln * 37.719) * 43758.5453; return x - Math.floor(x); };
    const side = (cfg[p + 'e'] || D.e || 'a'), band = (cx, bw, soft, len) => { /* senkrechtes Band mit weichen Rändern, Mitte bei cx */
      const f = 0.5 * soft, g = c.createLinearGradient(cx - bw / 2, 0, cx + bw / 2, 0); g.addColorStop(0, rgba(col, 0)); g.addColorStop(Math.max(0.001, f), rgba(col, 1)); g.addColorStop(Math.min(0.999, 1 - f), rgba(col, 1)); g.addColorStop(1, rgba(col, 0)); c.fillStyle = g; c.fillRect(cx - bw / 2, -len, bw, len * 2); };
    if (t === 'shine') { c.translate(W * v('x') / 100, H / 2); c.rotate(v('a') * Math.PI / 180); band(0, w, sf, H * 3); band(w * 0.5 + w * 0.3 + 4, Math.max(2, w * 0.22), sf, H * 3); }
    else if (t === 'stripes') { c.translate(W / 2, H / 2); c.rotate(v('a') * Math.PI / 180); const step = w + Math.max(1, nn), cnt = Math.ceil((W + H) / step) + 2; for (let i = -cnt; i <= cnt; i++) band(i * step, w, sf, W + H); }
    else if (t === 'spark') { /* vierzackige Sterne, zufällig verteilt (bei gleicher Nummer immer an derselben Stelle) */
      const cnt = Math.max(1, Math.round(nn));
      for (let i = 0; i < cnt; i++) { const x = R.x + R.w * (0.04 + 0.92 * rn(i, 1)), y = R.y + R.h * (0.12 + 0.76 * rn(i, 2)), r = w * (0.45 + 0.75 * rn(i, 3)), q = r * 0.16; c.save(); c.translate(x, y); c.rotate(rn(i, 4) * 0.4 - 0.2);
        c.globalAlpha = c.globalAlpha * (0.55 + 0.45 * rn(i, 5)); shd(c, true, rgba(col, 1), 0, 0, sf * r * 1.6);
        c.beginPath(); c.moveTo(0, -r); c.quadraticCurveTo(q, -q, r, 0); c.quadraticCurveTo(q, q, 0, r); c.quadraticCurveTo(-q, q, -r, 0); c.quadraticCurveTo(-q, -q, 0, -r); c.fillStyle = rgba(col, 1); c.fill(); shd(c, false); c.restore(); } }
    else if (t === 'dots') { const gap = Math.max(w * 1.6, nn), r = w / 2, base = c.globalAlpha;
      for (let y = Math.floor(R.y / gap) * gap + gap / 2; y < R.y + R.h + gap; y += gap) for (let x = Math.floor(R.x / gap) * gap + gap / 2 + ((Math.round(y / gap) % 2) ? gap / 2 : 0); x < R.x + R.w + gap; x += gap) {
        const tt = side === 'l' ? x / W : side === 'r' ? 1 - x / W : side === 'o' ? y / H : side === 'u' ? 1 - y / H : 0, a = Math.max(0, 1 - tt * sf * 1.15); if (a <= 0.02) continue;
        c.globalAlpha = base * a; c.beginPath(); c.arc(x, y, r * (0.4 + 0.6 * a), 0, 6.2832); c.fillStyle = rgba(col, 1); c.fill(); } }
    else if (t === 'spot') { const cx = W * v('x') / 100, cy = H * v('y') / 100, g = c.createRadialGradient(cx, cy, 0, cx, cy, w), h0 = Math.max(0, 1 - sf);
      g.addColorStop(0, rgba(col, 1)); g.addColorStop(h0 * 0.6, rgba(col, 1)); g.addColorStop(h0 * 0.6 + (1 - h0 * 0.6) * 0.4, rgba(col, 0.45)); g.addColorStop(1, rgba(col, 0)); c.fillStyle = g; c.fillRect(R.x, R.y, R.w, R.h); }
    else if (t === 'fade') { const horiz = side === 'l' || side === 'r', len = (horiz ? W : H) * Math.max(0.02, w / 100), x0 = side === 'r' ? W : 0, y0 = side === 'u' ? H : 0, x1 = side === 'l' ? len : side === 'r' ? W - len : 0, y1 = side === 'o' ? len : side === 'u' ? H - len : 0;
      const g = c.createLinearGradient(x0, y0, x1, y1), hold = (1 - sf) * 0.6; g.addColorStop(0, rgba(col, 1)); g.addColorStop(hold, rgba(col, 1)); g.addColorStop(hold + (1 - hold) * 0.5, rgba(col, 0.35)); g.addColorStop(1, rgba(col, 0)); c.fillStyle = g; c.fillRect(R.x, R.y, R.w, R.h); }
    else if (t === 'wave' || t === 'rim') {
      const g = c.createLinearGradient(0, 0, W, 0); g.addColorStop(0, rgba(col, 1)); g.addColorStop(1, rgba(gc, 1)); c.strokeStyle = g; c.lineJoin = 'round'; c.lineCap = 'round';
      if (t === 'rim') { c.lineWidth = w * 2; shd(c, true, rgba(gc, 1), 0, 0, sf * 24); c.beginPath(); shapePath(c, W, H, sh, dn(k)); c.stroke(); shd(c, false); c.beginPath(); shapePath(c, W, H, sh, dn(k)); c.stroke(); }
      else { const amp = H * v('h') / 200, cy = H * v('y') / 100, ph = v('x') / 100, cnt = Math.max(0.25, nn); c.lineWidth = w; shd(c, true, rgba(col, 1), 0, 0, sf * 22);
        for (let pass = 0; pass < 2; pass++) { c.beginPath(); for (let x = -2; x <= W + 2; x += 2) { const y = cy + Math.sin((x / W * cnt + ph) * 6.2832) * amp; if (x === -2) c.moveTo(x, y); else c.lineTo(x, y); } c.stroke(); if (!pass) shd(c, false); } shd(c, false); } }
    else if (t === 'burst') { const cx = W * v('x') / 100, cy = H * v('y') / 100, cnt = Math.max(2, Math.round(nn)), rot = v('a') * Math.PI / 180, R = Math.max(20, w), g = c.createRadialGradient(cx, cy, 0, cx, cy, R), h0 = Math.max(0, 1 - sf);
      g.addColorStop(0, rgba(col, 1)); g.addColorStop(h0 * 0.5, rgba(col, 1)); g.addColorStop(1, rgba(col, 0)); c.fillStyle = g;
      for (let i = 0; i < cnt; i++) { const a0 = rot + i * 2 * Math.PI / cnt, a1 = a0 + Math.PI / cnt * 0.8; c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx + Math.cos(a0) * R * 1.5, cy + Math.sin(a0) * R * 1.5); c.lineTo(cx + Math.cos(a1) * R * 1.5, cy + Math.sin(a1) * R * 1.5); c.closePath(); c.fill(); } }
  }
  /* mode: 'under' = nur Highlights unter dem Bild, 'over' = nur die über dem Bild (setzen sich auf dem Bild fort), ohne Angabe = alle (Vorschau) */
  function drawLights(S, c0, k, L, mode) {
    const cfg = S.cfg, list = (cfg.lb || []).filter((n) => !mode || ((cfg['lb' + n + 'l'] === 'u') === (mode === 'under'))); if (!list.length) return; const W = L.W, H = L.H, sh = cfg.sh || 'round';
    const dsrc = mode === 'over' && cfg.imon !== false && S.imgs && S.imgs.dimg && S.imgs.dimg[k], dim = dsrc ? pic(S, dsrc, S.redraw) : null, dbx = dim ? dimgBox(S, L, dim, k) : null;
    list.forEach((n) => {
      const p = 'lb' + n, col = cfg[p + 'c'] || '#ffffff', t = cfg[p + 't'] || 'beam', w = Math.max(1, +cfg[p + 'w'] || 20), sf = Math.max(0, Math.min(100, +cfg[p + 's'] || 0)) / 100;
      /* Über dem Bild: auf eigener Fläche zeichnen, die Banner-Form und das Bild umfasst; am Ende nur dort stehen lassen, wo Form oder Bild ist */
      const ext = dbx && t !== 'edge' ? { x: Math.min(0, dbx.bx0), y: Math.min(0, dbx.by0), w: 0, h: 0 } : null;
      let c = c0, T = null, sc = 1;
      if (ext) { ext.w = Math.max(W, dbx.bx1) - ext.x; ext.h = Math.max(H, dbx.by1) - ext.y; const m0 = c0.getTransform(); sc = Math.max(0.5, Math.hypot(m0.a, m0.b)); T = mkc(Math.ceil(ext.w * sc), Math.ceil(ext.h * sc)); c = T.getContext('2d'); c.scale(sc, sc); c.translate(-ext.x, -ext.y); }
      const R = ext || { x: 0, y: 0, w: W, h: H };
      c.save(); if (!ext || t === 'rim') { c.beginPath(); shapePath(c, W, H, sh, dn(k)); c.clip(); } c.globalAlpha = Math.max(0, Math.min(1, (cfg[p + 'o'] == null ? 70 : +cfg[p + 'o']) / 100));
      if (LNEW[t]) { drawLightNew(S, c, t, p, W, H, sh, k, col, R); }
      else if (t === 'edge') { /* Leuchten innen an der Kante der Form (folgt jeder Form): „Schatten“ eines Rahmens außerhalb, nach innen geworfen */
        const sd = cfg[p + 'e'] || 'o', dir = { o: [0, 1], u: [0, -1], l: [1, 0], r: [-1, 0], a: [0, 0] }[sd] || [0, 1], off = sd === 'a' ? 0 : w * 0.45, big = Math.max(W, H) + w * 4 + 300, ga = c.globalAlpha;
        const frame = () => { c.beginPath(); c.rect(-big, -big, big * 2 + W, big * 2 + H); shapePath(c, W, H, sh, dn(k)); c.fillStyle = '#000'; c.fill('evenodd'); };
        for (let pass = 0; pass < 2; pass++) { shd(c, true, rgba(col, 1), dir[0] * off, dir[1] * off, w); frame(); }
        shd(c, false);
        if (sf < 0.95) { c.globalAlpha = ga * (1 - sf); shd(c, true, rgba(col, 1), dir[0] * 2, dir[1] * 2, 2); frame(); shd(c, false); c.globalAlpha = ga; }
      } else {
        if (t !== 'line') { c.translate(W * (+cfg[p + 'x'] || 0) / 100, H / 2); c.rotate((+cfg[p + 'a'] || 0) * Math.PI / 180); }
        if (t === 'line') { /* Kern + Schein in eigenen Farben, oben und unten weich auslaufend (auf eigener Fläche, dann als Maske) */
          const gc = cfg[p + 'g'] || col, glw = sf * 40, gw = w + glw * 2, Ln = Math.max(4, H * (+cfg[p + 'h'] || 100) / 100), fd = Math.max(0, Math.min(100, cfg[p + 'f'] == null ? 60 : +cfg[p + 'f'])) / 200;
          const m = c.getTransform(), sc = Math.max(0.5, Math.hypot(m.a, m.b)), tmp = mkc(Math.max(1, Math.ceil(R.w * sc)), Math.max(1, Math.ceil(R.h * sc))), t2 = tmp.getContext('2d');
          t2.scale(sc, sc); t2.translate(-R.x, -R.y); t2.translate(W * (+cfg[p + 'x'] || 0) / 100, H / 2); t2.rotate((+cfg[p + 'a'] || 0) * Math.PI / 180);
          const cf = Math.min(0.9, w / gw), a1 = 0.5 - cf / 2, b1 = 0.5 + cf / 2, g = t2.createLinearGradient(-gw / 2, 0, gw / 2, 0);
          g.addColorStop(0, rgba(gc, 0)); g.addColorStop(a1 * 0.5, rgba(gc, 0.2)); g.addColorStop(a1, rgba(gc, 0.75)); g.addColorStop(b1, rgba(gc, 0.75)); g.addColorStop(1 - a1 * 0.5, rgba(gc, 0.2)); g.addColorStop(1, rgba(gc, 0));
          t2.fillStyle = g; t2.fillRect(-gw / 2, -Ln / 2, gw, Ln);
          t2.shadowColor = rgba(col, 1); t2.shadowBlur = Math.min(8, w * 2) * sc; t2.fillStyle = rgba(col, 1); t2.fillRect(-w / 2, -Ln / 2, w, Ln); t2.shadowBlur = 0;
          t2.globalCompositeOperation = 'destination-in'; const mk = t2.createLinearGradient(0, -Ln / 2, 0, Ln / 2);
          mk.addColorStop(0, 'rgba(0,0,0,0)'); mk.addColorStop(Math.max(0.001, fd), 'rgba(0,0,0,1)'); mk.addColorStop(Math.min(0.999, 1 - fd), 'rgba(0,0,0,1)'); mk.addColorStop(1, 'rgba(0,0,0,0)');
          t2.fillStyle = mk; t2.fillRect(-gw, -Ln / 2, gw * 2, Ln);
          c.drawImage(tmp, R.x, R.y, R.w, R.h); }
        else { const f = 0.5 * sf, g = c.createLinearGradient(-w / 2, 0, w / 2, 0); g.addColorStop(0, rgba(col, 0)); g.addColorStop(Math.max(0.001, f), rgba(col, 1)); g.addColorStop(Math.min(0.999, 1 - f), rgba(col, 1)); g.addColorStop(1, rgba(col, 0)); c.fillStyle = g; c.fillRect(-w / 2, -H * 3, w, H * 6); }
      }
      c.restore();
      if (T) {
        const M = mkc(T.width, T.height), mc = M.getContext('2d'); mc.scale(sc, sc); mc.translate(-ext.x, -ext.y); mc.fillStyle = '#000'; mc.beginPath(); shapePath(mc, W, H, sh, dn(k)); mc.fill();
        mc.save(); mc.beginPath(); shapePath(mc, W, H, sh, dn(k)); maskRects(mc, L, S, k); mc.clip(); mc.imageSmoothingQuality = 'high'; drawRot(mc, dim, dbx); mc.restore();
        c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = 'destination-in'; c.drawImage(M, 0, 0); c0.drawImage(T, ext.x, ext.y, ext.w, ext.h);
      }
    });
  }
  /* Hintergrundbild im Banner: rechts, verblasst nach links, bleibt in der Banner-Form */
  function bgBox(S, L, im, dk) {
    const rw = L.W * S.cfg.bgw / 100, p = dpOf(S, 'g' + dn(dk)), r = Math.max(rw / im.width, L.H / im.height) * p.s, w = im.width * r, h = im.height * r, cx = L.W - rw / 2 + p.x, cy = L.H / 2 + p.y;
    return { x: cx - w / 2, y: cy - h / 2, w: w, h: h, x0: L.W - rw, rw: rw };
  }
  function drawBannerBg(S, c, dk, L) {
    if (S.cfg.imon === false) return;
    const src = S.imgs.dbg && S.imgs.dbg[dk]; if (!src) return; const im = pic(S, src, S.redraw); if (!im) return;
    const cfg = S.cfg, b = bgBox(S, L, im, dk), m = c.getTransform(), sc = Math.max(0.5, Math.hypot(m.a, m.b));
    const tmp = mkc(Math.ceil(L.W * sc), Math.ceil(L.H * sc)), t = tmp.getContext('2d'); t.scale(sc, sc); t.imageSmoothingQuality = 'high'; if (cfg.bgb > 0) t.filter = 'blur(' + (cfg.bgb * sc) + 'px)'; t.drawImage(im, b.x, b.y, b.w, b.h); t.filter = 'none';
    t.globalCompositeOperation = 'destination-in'; const g = t.createLinearGradient(b.x0, 0, b.x0 + Math.max(1, b.rw * cfg.bgf / 100), 0);
    g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(0.35, 'rgba(0,0,0,.22)'); g.addColorStop(0.7, 'rgba(0,0,0,.75)'); g.addColorStop(1, 'rgba(0,0,0,1)'); t.fillStyle = g; t.fillRect(0, 0, L.W, L.H);
    c.save(); c.beginPath(); shapePath(c, L.W, L.H, cfg.sh || 'round', dn(dk)); c.clip(); c.globalAlpha = cfg.bgo / 100; c.drawImage(tmp, 0, 0, L.W, L.H); c.restore();
  }
  /* Wohin ein Bild über dem Banner ragen darf: oben frei; rechts frei, aber nur bis zur Unterkante der Form an ihrem unteren rechten Ende
     (von dort gerade nach rechts); unten begrenzt immer die Form. */
  function maskInfo(S, L, k) {
    const sh = S.cfg.sh || 'round', di = dn(k), key = sh + '|' + L.W + '|' + L.H + '|' + di; S._mk = S._mk || {}; if (S._mk[key]) return S._mk[key];
    const w = Math.max(2, Math.ceil(L.W)), h = Math.max(2, Math.ceil(L.H)), cv = mkc(w, h), t = cv.getContext('2d'); t.beginPath(); shapePath(t, L.W, L.H, sh, di); t.fillStyle = '#000'; t.fill();
    let d = null; try { d = t.getImageData(0, 0, w, h).data; } catch (e) { d = null; }
    const xr = new Array(h).fill(w); let yBR = h;
    if (d) {
      const has = (x, y) => d[(y * w + x) * 4 + 3] > 40; let colBR = -1;
      for (let y = 0; y < h; y++) { xr[y] = -1; for (let x = w - 1; x >= 0; x--) if (has(x, y)) { xr[y] = x + 1; break; } if (xr[y] < 0) xr[y] = (y > 0 ? xr[y - 1] : w); }
      for (let y = Math.floor(h * 0.6); y < h; y++) if (xr[y] > colBR && has(xr[y] - 1, y)) colBR = xr[y] - 1;
      yBR = 0; if (colBR >= 0) for (let y = h - 1; y >= 0; y--) if (has(colBR, y)) { yBR = y + 1; break; }
      if (!yBR) yBR = h;
    }
    return (S._mk[key] = { xr: xr, yBR: Math.min(yBR, L.H) });
  }
  function maskRects(c, L, S, k) {
    c.rect(-3000, -3000, 6000, 3000 + L.H * 0.5);
    /* Das Polygon überlappt oben das Rechteck und links die Form um ein paar Pixel – so bleibt zwischen den Teilen keine Naht (Antialiasing) */
    const M = S && maskInfo(S, L, k), ys = Math.max(0, Math.floor(L.H * 0.5) - 3); if (!M || M.yBR <= ys + 3) return;
    const far = L.W + 3000, ov = 3, xo = (y) => Math.max(0, M.xr[Math.max(0, Math.min(M.xr.length - 1, y))] - ov);
    c.moveTo(xo(ys), ys); c.lineTo(far, ys); c.lineTo(far, M.yBR); c.lineTo(xo(M.yBR - 1), M.yBR);
    for (let y = Math.min(M.xr.length - 1, M.yBR - 1); y >= ys; y -= 1) c.lineTo(xo(y), y); c.closePath();
  }
  function drawDayImg(S, c, dk, L) {
    if (S.cfg.imon === false) return;
    const src = S.imgs.dimg && S.imgs.dimg[dk]; if (!src) return; const im = pic(S, src, S.redraw); if (!im) return;
    const b = dimgBox(S, L, im, dk); c.save(); c.beginPath(); shapePath(c, L.W, L.H, S.cfg.sh || 'round', dn(dk)); maskRects(c, L, S, dk); c.clip(); c.imageSmoothingQuality = 'high'; drawRot(c, im, b); c.restore();
  }
  const cv2loc = (S, dk, px, py) => { const b = bset(S)[dk], g = geom(S, dk), r = -b.r * Math.PI / 180, dx = px - g.cx, dy = py - g.cy; return [(dx * Math.cos(r) - dy * Math.sin(r)) / b.s + Wk(S, dk) / 2, (dx * Math.sin(r) + dy * Math.cos(r)) / b.s + Hk(S, dk) / 2]; };
  const loc2cv = (S, dk, lx, ly) => { const b = bset(S)[dk], g = geom(S, dk), r = b.r * Math.PI / 180, rx = (lx - Wk(S, dk) / 2) * b.s, ry = (ly - Hk(S, dk) / 2) * b.s; return [g.cx + rx * Math.cos(r) - ry * Math.sin(r), g.cy + rx * Math.sin(r) + ry * Math.cos(r)]; };
  function alphaAt(S, src, im, u, v) {
    S._al = S._al || {}; let a = S._al[src];
    if (!a) { const k = Math.min(1, 96 / Math.max(im.width, im.height)), cv = mkc(im.width * k, im.height * k), cc = cv.getContext('2d'); cc.drawImage(im, 0, 0, cv.width, cv.height); try { a = { w: cv.width, h: cv.height, d: cc.getImageData(0, 0, cv.width, cv.height).data }; } catch (e) { a = { w: 0 }; } S._al[src] = a; }
    if (!a.w) return 255; const x = clamp(Math.floor(u * a.w), 0, a.w - 1), y = clamp(Math.floor(v * a.h), 0, a.h - 1); return a.d[(y * a.w + x) * 4 + 3];
  }
  function imgHit(S, dk, px, py) {
    if (S.cfg.imon === false) return false;
    const src = S.imgs.dimg && S.imgs.dimg[dk]; if (!src || !bset(S)[dk]) return false; const im = picNow(S, src); if (!im) return false;
    const L = layDay(S, dk), b = dimgBox(S, L, im, dk), l0 = cv2loc(S, dk, px, py), l = iRot(b, l0[0], l0[1], true); if (l0[1] > L.H || l[0] < b.x || l[0] > b.x + b.w || l[1] < b.y || l[1] > b.y + b.h || l[1] > L.H) return false;
    return alphaAt(S, src, im, (l[0] - b.x) / b.w, (l[1] - b.y) / b.h) > 40;
  }
  function imgHandles(S, k) {
    if (S.cfg.imon === false) return null;
    if (k[0] === 'g') { const dk = dkOf(k); if (!(S.imgs.dbg && S.imgs.dbg[dk]) || !bset(S)[dk]) return null; const L = layDay(S, dk), rw = L.W * S.cfg.bgw / 100, x0 = L.W - rw;
      return { corners: [loc2cv(S, dk, x0, 0), loc2cv(S, dk, L.W, 0), loc2cv(S, dk, L.W, L.H), loc2cv(S, dk, x0, L.H)], center: loc2cv(S, dk, L.W - rw / 2, L.H / 2), region: [x0, 0, L.W, L.H] }; }
    const dk = dkOf(k), src = S.imgs.dimg && S.imgs.dimg[dk]; if (!src || !bset(S)[dk]) return null; const im = picNow(S, src); if (!im) return null;
    const L = layDay(S, dk), b = dimgBox(S, L, im, dk), y2 = b.r ? b.y + b.h : Math.min(b.y + b.h, L.H), P = (x, y) => { const q2 = iRot(b, x, y); return loc2cv(S, dk, q2[0], q2[1]); };
    const tm = iRot(b, b.cx, b.y), up = (b.r || 0) * Math.PI / 180; /* Dreh-Griff: 26 Einheiten über der Mitte der Oberkante (mit dem Bild gedreht) */
    return { corners: [P(b.x, b.y), P(b.x + b.w, b.y), P(b.x + b.w, y2), P(b.x, y2)], center: loc2cv(S, dk, b.cx, b.cy), top: loc2cv(S, dk, tm[0], tm[1]), rot: loc2cv(S, dk, tm[0] + Math.sin(up) * 26, tm[1] - Math.cos(up) * 26) };
  }
  function drawHead(S, c) {
    const cfg = S.cfg, W = Wk(S, 'T'), al = cfg.hal, ho = hOn(S), zo = zOn(S); const xf = (a2) => (a2 === 'center' ? W / 2 : a2 === 'right' ? W : 0); const x = xf(al), by = headBase(S);
    const zTop = zo && ho && cfg.zpos === 'over'; /* Zeitraum über der Überschrift */
    c.save(); c.translate(0, (Hk(S, 'T') - headH0(S)) / 2 + (zTop ? cfg.zz + 4 : 0));
    if (ho) {
      c.textAlign = al; c.textBaseline = 'alphabetic'; c.fillStyle = cfg.hc; const raws = hLines(S).map((l) => txU(S, 'h', l)); if (!raws.some((l) => l)) raws[0] = ' ';
      /* wird der Kasten schmaler als die längste Zeile, schrumpft die Schrift mit (bis 40 %), erst danach wird gekürzt */
      c.font = fnt(S, 'h', cfg.hz); const w0 = Math.max.apply(null, raws.map((l) => c.measureText(l).width)); const px = w0 > W ? Math.max(cfg.hz * 0.4, cfg.hz * W / w0) : cfg.hz; c.font = fnt(S, 'h', px);
      raws.forEach((raw, i) => { const ly = by + i * hPitch(S), txt = fit(c, raw, W); fx(S, c, 'h', txt, x, ly, cfg.hc); });
    }
    const dt = zo ? weekText(S.o.week, cfg.ds) : '';
    if (dt) { const za = cfg.zal || al, zx = xf(za), zy = zTop ? cfg.zz - (cfg.zz + 4) : (ho ? by + 5 + hExt(S) : 0) + cfg.zz; c.textAlign = za; c.textBaseline = 'alphabetic'; c.globalAlpha = cfg.zk > 0 ? 1 : 0.9; c.font = fnt(S, 'z', cfg.zz); const zt = txU(S, 'z', dt); fx(S, c, 'z', zt, zx, zy, cfg.zc); c.globalAlpha = 1; }
    c.textAlign = 'left'; c.restore();
  }
  /* ---------- Eigene Bilder: Bild mit Deckkraft, Glow, Versatz (Kopie in eigener Farbe) und Schatten ---------- */
  const MD = (n) => { const p = 'm' + n; return { [p + 'on']: true, [p + 'y']: 'u', [p + 'op']: 100, [p + 'sh']: false, [p + 'sc']: '#000000b3', [p + 'sd']: 8, [p + 'sb']: 14, [p + 'sa']: 90, [p + 'gl']: false, [p + 'gc']: '#ff2bd6', [p + 'gb']: 24, [p + 'go']: 80, [p + 'vs']: false, [p + 'vc']: '#d7ff00', [p + 'vl']: 8, [p + 'va']: 45 }; };
  function mTint(S, n, im, col) {
    S._mt = S._mt || {}; const w = Math.min(512, im.naturalWidth || im.width || 1), h = Math.max(1, Math.round(w * (im.naturalHeight || im.height || 1) / (im.naturalWidth || im.width || 1))), key = (im instanceof HTMLImageElement ? im.src.length + im.src.slice(-24) : 'f' + (S.clk || 0)) + '|' + col + '|' + w + 'x' + h;
    const o = S._mt[n]; if (o && o.key === key) return o.cv;
    const cv = document.createElement('canvas'); cv.width = w; cv.height = h; const g = cv.getContext('2d'); g.drawImage(im, 0, 0, w, h); g.globalCompositeOperation = 'source-in'; g.fillStyle = col; g.fillRect(0, 0, w, h); S._mt[n] = { key: key, cv: cv }; return cv;
  }
  /* sc = Größenfaktor und rot = Drehung des Bildes im Plakat: Abstände gelten in Plakat-Pixeln, die Richtung (Schatten, Versatz) bleibt auf dem Plakat gleich */
  function mFx(S, c, n, im, sc, rot, w, h) {
    const p = 'm' + n, g = S.cfg, op = Math.max(0, Math.min(1, (g[p + 'op'] == null ? 100 : g[p + 'op']) / 100)), inv = 1 / (sc || 1);
    const dir = (a, d) => { const r = (a - (rot || 0)) * Math.PI / 180; return [Math.cos(r) * d * inv, Math.sin(r) * d * inv]; };
    if (g[p + 'gl']) { c.save(); c.globalAlpha = op; shd(c, true, rgba(g[p + 'gc'], Math.max(0, Math.min(1, g[p + 'go'] / 100))), 0, 0, g[p + 'gb'] * inv); c.drawImage(im, 0, 0, w, h); c.drawImage(im, 0, 0, w, h); c.restore(); }
    if (g[p + 'vs'] && g[p + 'vl'] > 0) { const t = mTint(S, n, im, g[p + 'vc']), L = g[p + 'vl'], st = Math.max(1, Math.min(60, Math.ceil(L / 1.2))); for (let i = st; i >= 1; i--) { const o = dir(g[p + 'va'], L * i / st); c.save(); c.globalAlpha = op; c.drawImage(t, o[0], o[1], w, h); c.restore(); } }
    c.save(); c.globalAlpha = op; if (g[p + 'sh']) { const o = dir(g[p + 'sa'], g[p + 'sd']); shd(c, true, g[p + 'sc'], o[0], o[1], g[p + 'sb'] * inv); } c.drawImage(im, 0, 0, w, h); c.restore();
  }
  function drawMy(S, c, n) { const im = pic(S, S.imgs['m' + n], S.redraw); if (!im) return; const b = bset(S)['m' + n]; mFx(S, c, n, im, b ? b.s : 1, b ? b.r : 0, mw(S, n), mh(S, n)); }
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
  /* Bild/Video als Ebene zeichnen, optional weichgezeichnet (Unschärfe in Bildpunkten des Formats); der Rand wird etwas größer gezogen, damit er nicht ausfranst */
  function drawLayer(c, im, F, k, z, px, py, blur) {
    if (!(blur > 0)) { coverZoom(c, im, F, z, px, py); return; }
    const pad = Math.ceil(blur * 1.5); c.save(); c.filter = 'blur(' + (blur * k) + 'px)'; c.translate(-pad, -pad); coverZoom(c, im, { w: F.w + 2 * pad, h: F.h + 2 * pad }, z, px, py); c.restore();
  }
  function coverZoom(c, im, F, z, px, py) { const w0 = im.videoWidth || im.width, h0 = im.videoHeight || im.height; const r = Math.max(F.w / w0, F.h / h0) * (z / 100); const iw = w0 * r, ih = h0 * r; const ox = Math.abs(iw - F.w) / 2, oy = Math.abs(ih - F.h) / 2; c.drawImage(im, (F.w - iw) / 2 + ox * px / 100, (F.h - ih) / 2 + oy * py / 100, iw, ih); }
  function mkc(w, h) { const cv = document.createElement('canvas'); cv.width = Math.max(1, Math.round(w)); cv.height = Math.max(1, Math.round(h)); return cv; }
  function gradFor(c, cfg, F) {
    if (cfg.grad === 's') return cfg.gs || '#6a4cff';
    if (cfg.grad === 'c') { const a = cfg.ga * Math.PI / 180, dx = Math.sin(a), dy = -Math.cos(a), len = Math.abs(F.w * dx) + Math.abs(F.h * dy), mx = F.w / 2, my = F.h / 2; const g = c.createLinearGradient(mx - dx * len / 2, my - dy * len / 2, mx + dx * len / 2, my + dy * len / 2); g.addColorStop(0, cfg.gc1); g.addColorStop(1, cfg.gc2); return g; }
    const G = GRADS[cfg.grad] || GRADS[0]; const gr = cfg.grad % 2 ? c.createLinearGradient(0, 0, F.w, F.h) : c.createLinearGradient(0, 0, 0, F.h); G[1].forEach((col, i) => gr.addColorStop(i / (G[1].length - 1), col)); return gr;
  }
  /* Verlauf + eigenes Hintergrundbild (ohne Video) */
  function bgBase(S, F, k, keep) {
    const cfg = S.cfg; const bgI = cfg.bion === false ? null : pic(S, S.imgs.bg, S.redraw);
    const sig = [F.w, F.h, k, cfg.grad, cfg.gs, cfg.gc1, cfg.gc2, cfg.ga, cfg.bgz, cfg.bgx, cfg.bgy, cfg.ibm, cfg.iop, cfg.ibl, bgI ? S.imgs.bg.length : 0].join('|');
    if (keep && S._bb && S._bb.sig === sig) return S._bb.cv;
    const cv = mkc(F.w * k, F.h * k), c = cv.getContext('2d'); c.scale(k, k); c.fillStyle = gradFor(c, cfg, F); c.fillRect(0, 0, F.w, F.h);
    if (bgI) { /* Reihenfolge der Ebenen: Verlauf → Bild (mit Mischmodus und Deckkraft) → Video */
      const bm = cfg.ibm || 'normal', ip = cfg.iop == null ? 100 : cfg.iop;
      if (bm === 'normal' && ip >= 100) drawLayer(c, bgI, F, k, cfg.bgz, cfg.bgx, cfg.bgy, cfg.ibl);
      else { const L = mkc(cv.width, cv.height), lc = L.getContext('2d'); lc.scale(k, k); drawLayer(lc, bgI, F, k, cfg.bgz, cfg.bgx, cfg.bgy, cfg.ibl); c.setTransform(1, 0, 0, 1, 0, 0); blendOnto(cv, L, bm, ip / 100); }
    }
    if (keep) S._bb = { sig: sig, cv: cv }; return cv;
  }
  /* Hintergrund (Verlauf, Bild, Video-Bild mit Mischmodus, Abdunkeln) – wird zwischengespeichert, damit das Ziehen flüssig bleibt */
  function bgLayer(S, F, k, keep) {
    const cfg = S.cfg; const vI = cfg.vion === false ? null : (S.liveVid || pic(S, S.imgs.vid, S.redraw)); const dm = cfg.dmon === false ? 0 : cfg.dim; const base = bgBase(S, F, k, keep);
    const sig = [F.w, F.h, k, dm, cfg.vb, cfg.vo, cfg.vbl, cfg.vz, cfg.vx, cfg.vy, S.liveVid ? 'L' + (S.liveN || 0) : (vI ? S.imgs.vid.length + S.imgs.vid.slice(-20) : 0), S._bb && S._bb.sig].join('|');
    if (keep && S._bg && S._bg.sig === sig) return S._bg.cv;
    const cv = mkc(F.w * k, F.h * k), c = cv.getContext('2d'); c.drawImage(base, 0, 0);
    if (vI) { const L = mkc(cv.width, cv.height), lc = L.getContext('2d'); lc.scale(k, k); drawLayer(lc, vI, F, k, cfg.vz, cfg.vx, cfg.vy, cfg.vbl); blendOnto(cv, L, cfg.vb, cfg.vo / 100); }
    c.setTransform(k, 0, 0, k, 0, 0); c.fillStyle = 'rgba(8,4,24,' + (dm / 100) + ')'; c.fillRect(0, 0, F.w, F.h);
    if (keep) S._bg = { sig: sig, cv: cv }; return cv;
  }
  function drawBg(S, c, F, k, keep) { c.drawImage(bgLayer(S, F, k, keep), 0, 0, F.w, F.h); }
  function drawItems(S, c, ui) {
    const B = bset(S);
    ik(S).forEach((key) => {
      const b = B[key]; if (!b) return; const w = Wk(S, key), h = Hk(S, key);
      c.save(); c.translate(b.x + w / 2, b.y + h / 2 - shiftOf(S, key)); c.rotate(b.r * Math.PI / 180); c.scale(b.s, b.s); c.translate(-w / 2, -h / 2);
      if (key === 'T') drawHead(S, c); else if (key === 'L') drawLogo(S, c); else if (key[0] === 'm') drawMy(S, c, key.slice(1)); else if (key[0] === 'x') drawCustom(S, c, key.slice(1)); else drawDay(S, c, key);
      if (ui && isD(key) && outside(S, key)) { rrect(c, 0, 0, w, h, 12); c.lineWidth = 2 / b.s; c.strokeStyle = '#ffb86b'; c.stroke(); }
      c.restore();
    });
  }
  function draw(S, c, k, ui) {
    keepStack(S); const F = fm(S);
    c.save(); c.scale(k, k); drawBg(S, c, F, k, ui); drawItems(S, c, ui);
    if (ui) drawUi(S, c);
    c.restore();
  }
  function handles(S, k) {
    const g = geom(S, k), b = bset(S)[k], r = b.r * Math.PI / 180, cs = Math.cos(r), sn = Math.sin(r);
    const P = (lx, ly) => [g.cx + lx * cs - ly * sn, g.cy + lx * sn + ly * cs];
    const hw = g.w / 2 + 3, hh = g.h / 2 + 3;
    return { corners: [P(-hw, -hh), P(hw, -hh), P(hw, hh), P(-hw, hh)], rot: P(0, -hh - 26), top: P(0, -hh), left: isD(k) || k === 'T' ? P(-hw, 0) : null, right: isD(k) || k === 'T' ? P(hw, 0) : null, hT: k === 'T' ? P(0, -hh) : null, hB: k === 'T' ? P(0, hh) : null };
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
    const k = S.sel;
    if (isI(k)) { const hh = imgHandles(S, k); if (!hh) return; c.strokeStyle = '#ffffff'; c.lineWidth = 1.3; c.setLineDash([4, 3]); c.beginPath(); hh.corners.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); c.closePath(); c.stroke(); c.setLineDash([]); c.fillStyle = '#ffffff'; hh.corners.forEach((p) => { c.fillRect(p[0] - 5, p[1] - 5, 10, 10); });
      if (hh.rot) { c.beginPath(); c.moveTo(hh.top[0], hh.top[1]); c.lineTo(hh.rot[0], hh.rot[1]); c.stroke(); c.beginPath(); c.arc(hh.rot[0], hh.rot[1], 9, 0, 7); c.fill(); c.fillStyle = '#171230'; c.font = '900 12px Inter, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('↻', hh.rot[0], hh.rot[1] + 0.5); c.textAlign = 'left'; }
      if (S.note) { const tx = clamp(hh.center[0], 60, F.w - 60), ty = Math.max(14, Math.min(...hh.corners.map((p) => p[1])) - 16); c.font = '800 10.5px Inter, sans-serif'; const w = c.measureText(S.note).width + 16; rrect(c, tx - w / 2, ty - 9, w, 18, 9); c.fillStyle = '#fff'; c.fill(); c.fillStyle = '#171230'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(S.note, tx, ty + 0.5); c.textAlign = 'left'; } return; }
    if (!k || !bset(S)[k]) return; const H = handles(S, k); const o = outside(S, k); const col = o ? '#ffb86b' : '#ffffff';
    c.strokeStyle = col; c.lineWidth = 1.3; c.setLineDash([4, 3]); c.beginPath(); H.corners.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); c.closePath(); c.stroke(); c.setLineDash([]);
    c.beginPath(); c.moveTo(H.top[0], H.top[1]); c.lineTo(H.rot[0], H.rot[1]); c.stroke();
    c.fillStyle = col; H.corners.forEach((p) => { c.fillRect(p[0] - 5, p[1] - 5, 10, 10); });
    [H.left, H.right].forEach((p) => { if (p) { c.save(); c.translate(p[0], p[1]); c.rotate(bset(S)[k].r * Math.PI / 180); rrect(c, -4, -9, 8, 18, 4); c.fill(); c.restore(); } });
    [H.hT, H.hB].forEach((p) => { if (p) { c.save(); c.translate(p[0], p[1]); c.rotate(bset(S)[k].r * Math.PI / 180); rrect(c, -9, -4, 18, 8, 4); c.fill(); c.restore(); } });
    c.beginPath(); c.arc(H.rot[0], H.rot[1], 9, 0, 7); c.fill(); c.fillStyle = '#171230'; c.font = '900 12px Inter, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('↻', H.rot[0], H.rot[1] + 0.5); c.textAlign = 'left';
    const note = S.note || (o ? 'außerhalb des Bereichs' : ''); if (note) { const bb = bbox(S, k); const tx = clamp((bb.l + bb.r) / 2, 60, F.w - 60), ty = Math.min(F.h - 14, bb.b + 20); c.font = '800 10.5px Inter, sans-serif'; const w = c.measureText(note).width + 16; rrect(c, tx - w / 2, ty - 9, w, 18, 9); c.fillStyle = o && !S.note ? '#ffb86b' : '#ffffff'; c.fill(); c.fillStyle = '#171230'; c.textAlign = 'center'; c.fillText(note, tx, ty + 0.5); c.textAlign = 'left'; }
  }

  /* ---------- Bedienung ---------- */
  function hit(S, px, py) {
    const B = bset(S); const vd = vis(S).slice().reverse(); for (const dk of vd) if (imgHit(S, dk, px, py)) return 'i' + dn(dk);
    const order = ik(S).reverse(); const sel = S.sel; if (sel && order.indexOf(sel) >= 0) { order.splice(order.indexOf(sel), 1); order.unshift(sel); }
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
  /* ---------- Verlauf (Zurück / Wiederholen) und Speichern / Verwerfen ----------
     Änderungen werden erst mit „Speichern“ ins Programm übernommen. Jeder Schritt landet im Verlauf, bis der Designer geschlossen wird. */
  const VIDK = { vid: 1, vidName: 1 };
  const nImgs = (o) => { const r = {}; Object.keys(o || {}).forEach((k) => { if (!VIDK[k] && o[k]) r[k] = (typeof o[k] === 'object' ? JSON.parse(JSON.stringify(o[k])) : o[k]); }); return r; };
  const sameI = (a, b) => { const ka = Object.keys(a), kb = Object.keys(b); return ka.length === kb.length && ka.every((k) => (typeof a[k] === 'object' ? JSON.stringify(a[k]) === JSON.stringify(b[k]) : a[k] === b[k])); };
  const canon = (v) => JSON.stringify(v, (k, x) => (x && typeof x === 'object' && !Array.isArray(x) ? Object.keys(x).sort().reduce((r, kk) => { r[kk] = x[kk]; return r; }, {}) : x)); /* Reihenfolge der Einträge egal */
  const snapOf = (S) => ({ d: canon(dsg(S)), i: nImgs(S.imgs) });
  const sameSnap = (a, b) => !!a && !!b && a.d === b.d && sameI(a.i, b.i);
  const isDirty = (S) => !!S.H && !sameSnap(S.H.st[S.H.i], S.sv);
  function persist(S) { /* Bilder (nur was sich geändert hat) und Gestaltung wirklich ins Programm schreiben */
    const a = nImgs(S.imgs), b = S._svImgs || {}, patch = {}; Object.keys(a).concat(Object.keys(b)).forEach((k) => { const x = a[k], y = b[k]; if (typeof x === 'object' || typeof y === 'object' ? JSON.stringify(x) !== JSON.stringify(y) : x !== y) patch[k] = x || null; });
    S._svImgs = a; if (Object.keys(patch).length && S.real.onImg) S.real.onImg(patch); S.real.onDesign && S.real.onDesign(dsg(S));
  }
  function dirtyUi(S) {
    const r = S.root; if (!r || !S.H) return; const d = isDirty(S);
    const set = (id, dis) => { const e = q(r, id); if (e) { e.disabled = dis; e.style.opacity = dis ? '.4' : '1'; e.style.cursor = dis ? 'default' : 'pointer'; } };
    set('#dsUndo', S.H.i <= 0); set('#dsRedo', S.H.i >= S.H.st.length - 1); set('#dsDiscard', !d); set('#dsSave', !d);
    const t = q(r, '#dsDirty'); if (t) { t.textContent = d ? '● Ungespeicherte Änderungen' : 'Alles gespeichert'; t.style.color = d ? '#ffb86b' : '#9d98c9'; }
  }
  function hPush(S) {
    if (!S.H) return; const sn = snapOf(S), top = S.H.st[S.H.i], now = performance.now();
    if (now < (S._warm || 0)) { S.H = { st: [sn], i: 0 }; S.sv = sn; persist(S); dirtyUi(S); return; } /* gleich nach dem Öffnen (Bild-Maße laden, Logo übernehmen …): kein echter Schritt */
    if (sameSnap(top, sn)) { dirtyUi(S); return; }
    if (S.H.i === S.H.st.length - 1 && S.H.i > 0 && S._hLast && now - S._hLast < 700) S.H.st[S.H.i] = sn; /* schnelle Folge (z. B. Regler ziehen) = ein Schritt */
    else { S.H.st.length = S.H.i + 1; S.H.st.push(sn); S.H.i++; if (S.H.st.length > 200) { S.H.st.shift(); S.H.i--; } }
    S._hLast = now; dirtyUi(S);
  }
  function save(S) { clearTimeout(S._t); S._t = setTimeout(() => { S._t = 0; hPush(S); }, 250); }
  const flushSave = (S) => { if (S._t) { clearTimeout(S._t); S._t = 0; hPush(S); } };
  function applySnap(S, sn) {
    const d = JSON.parse(sn.d); S.cfg = Object.assign({}, DEF, d.cfg); S.B = d.B || {}; S.dp = d.dp || {}; S.gp = d.gp || {};
    const keep = {}; Object.keys(S.imgs).forEach((k) => { if (VIDK[k]) keep[k] = S.imgs[k]; }); S.imgs = Object.assign(keep, JSON.parse(JSON.stringify(sn.i)));
    applyOv(S); regAll(S); S._lay = {}; S._mt = {}; S.pics = S.pics || {};
    if (S.sel && S.sel[0] === 'm' && mKeys(S).indexOf(S.sel) < 0) S.sel = null; if (S.sel && S.sel[0] === 'x' && xKeys(S).indexOf(S.sel) < 0) S.sel = null;
    fonts(S.cfg).forEach((f) => loadFont(f).then(() => refont(S)));
    mLoadAR(S); fit2(S); paint(S); controls(S); dirtyUi(S);
  }
  function hGo(S, di) {
    flushSave(S); const j = S.H.i + di; if (j < 0 || j >= S.H.st.length) return; S.H.i = j; S._hLast = 0; applySnap(S, S.H.st[j]); toast(S, di < 0 ? 'Schritt zurück' : 'Schritt wiederholt');
  }
  function doSave(S) { flushSave(S); persist(S); S.sv = S.H.st[S.H.i]; dirtyUi(S); toast(S, 'Gespeichert'); }
  function doDiscard(S) { flushSave(S); if (!isDirty(S)) return; S.H.st.length = S.H.i + 1; S.H.st.push(S.sv); S.H.i++; S._hLast = 0; applySnap(S, S.sv); toast(S, 'Änderungen verworfen – mit „Zurück“ kannst du sie wiederholen'); }
  function tryClose(S) {
    flushSave(S); if (!isDirty(S)) { close(); return; }
    toast(S, 'Du hast ungespeicherte Änderungen – bitte „Speichern“ oder „Verwerfen“ wählen.');
    ['#dsSave', '#dsDiscard'].forEach((id) => { const e = q(S.root, id); if (e && e.animate) e.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.12)' }, { transform: 'scale(1)' }, { transform: 'scale(1.12)' }, { transform: 'scale(1)' }], { duration: 700 }); });
  }

  function open(o) {
    close();
    const S = mk(o); S.tpls = JSON.parse(JSON.stringify(o.tpls || [])); cur = S;
    S.real = { onImg: o.onImg, onDesign: o.onDesign }; S._svImgs = nImgs(S.imgs); S._warm = performance.now() + 2500;
    S.o.onDesign = null; S.o.onImg = (pp) => { const q2 = {}; Object.keys(pp || {}).forEach((k) => { if (VIDK[k]) q2[k] = pp[k]; }); if (Object.keys(q2).length && S.real.onImg) S.real.onImg(q2); }; /* Video-Standbild sofort, alles andere erst mit „Speichern“ */
    S.H = { st: [snapOf(S)], i: 0 }; S.sv = S.H.st[0]; const lg0 = !!S.imgs.logo; if (lg0) { logoAR(S, () => { migrateLogo(S); ensure(S); paint(S); controls(S); save(S); }); } mLoadAR(S); ensure(S); restoreVid(S);
    const root = document.createElement('div'); S.root = root; root.id = 'blDesigner';
    root.style.cssText = 'position:fixed;inset:0;z-index:9000;background:rgba(8,5,22,.82);display:flex;padding:16px;overflow:auto;font-family:Inter,sans-serif;color:#ffffff';
    { /* Farben des Programms übernehmen (das Fenster hängt außerhalb des Hauptbereichs) */
      const ar = document.querySelector('[data-approot]'); const cs = ar ? getComputedStyle(ar) : null; const lt = !!(ar && ar.classList.contains('lt')); const g = (n, d) => (!lt && cs && cs.getPropertyValue(n).trim()) || d; /* helles Theme: der Designer bleibt dunkel */
      root.style.setProperty('--bg0', g('--bg0', '#0b0820')); root.style.setProperty('--bg1', g('--bg1', '#14102e')); root.style.setProperty('--bg2', g('--bg2', '#1e1941')); root.style.setProperty('--btn', g('--btn', '#2a2358')); ['--mut', '--mut2', '--dim', '--lnk', '--tint'].forEach((n) => { const v = g(n, ''); if (v) root.style.setProperty(n, v); }); root.style.setProperty('--trk', 'color-mix(in srgb,var(--btn) 86%,#fff)'); root.style.setProperty('--ln', 'color-mix(in srgb,var(--btn) 94%,#fff)');
      if (ar && ar.classList.contains('noglowbtn')) root.classList.add('noglowbtn'); root.style.setProperty('--hl', g('--hl', '#ff0082')); root.style.setProperty('--qi', g('--qi', '#ffffff')); root.style.setProperty('--hover', g('--hover', '#ff0082'));
    }
    root.innerHTML = '<style>#blDesigner #dsTab>*{flex:none}</style>' + html(S); document.body.appendChild(root);
    const cv = q(root, '#dsCv'); S.cv = cv; S.c = cv.getContext('2d'); S.redraw = () => paint(S);
    root.addEventListener('mousedown', (e) => { if (e.target === root) tryClose(S); });
    S.hkFn = (e) => { if (cur !== S || !(e.ctrlKey || e.metaKey)) return; const tg = e.target; if (tg && /^(INPUT|SELECT|TEXTAREA)$/.test(tg.tagName)) return; const k = String(e.key).toLowerCase(); if (k === 'z' && !e.shiftKey) { hGo(S, -1); e.preventDefault(); } else if (k === 'y' || (k === 'z' && e.shiftKey)) { hGo(S, 1); e.preventDefault(); } };
    document.addEventListener('keydown', S.hkFn);
    wire(S); fit2(S); controls(S); try { if (window.ResizeObserver) { S.ro = new ResizeObserver(() => { if (S.cv && S.cv.isConnected) fitCss(S); }); S.ro.observe(cv.parentNode.parentNode); } } catch (e) { /* egal */ }
    fonts(S.cfg).forEach((f) => loadFont(f).then(() => refont(S)));
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => refont(S));
    S._cvTm = setInterval(() => covTick(S), 10000);
    if (!(o.cats && o.cats.length) && typeof o.loadCats === 'function') { try { Promise.resolve(o.loadCats()).then((l) => { if (cur === S && l && l.length) { S.o.cats = l; covRedraw(S); } }).catch(() => { /* ohne Twitch bleiben Plan-Cover bzw. Platzhalter */ }); } catch (e) { /* egal */ } }
    paint(S);
    S.H = { st: [snapOf(S)], i: 0 }; S.sv = S.H.st[0]; dirtyUi(S); /* Ausgangszustand: erst jetzt sind alle Banner angeordnet */
    S._anim = setInterval(() => { if (cur !== S || S.rec || S.drag || !hasGif(S) || (S.pv && (S.pv.live || S.pv.gpaused))) return; S.clk = (performance.now() - S.t0) / 1000; paint(S); }, 100);
  }
  function logoAR(S, cb) { const im = new Image(); im.onload = () => { S.logoAR = im.width / im.height; cb && cb(); }; im.src = S.imgs.logo; }
  function close() { if (!cur) return; const S = cur; cur = null; clearTimeout(S._t); clearInterval(S._anim); clearInterval(S._cvTm); if (S.keyFn) document.removeEventListener('keydown', S.keyFn); if (S.rec) { S.rec.cancel = true; try { if (S.rec.mr.state !== 'inactive') S.rec.mr.stop(); } catch (e) { /* egal */ } } if (S.vid) { try { S.vid.el.pause(); URL.revokeObjectURL(S.vid.url); } catch (e) { /* egal */ } } if (S.hkFn) document.removeEventListener('keydown', S.hkFn); if (S.root.parentNode) S.root.parentNode.removeChild(S.root); S.o.onClose && S.o.onClose(); }

  /* Vorschau passt sich dem freien Platz an (kein Scrollen): nur die Anzeigegröße ändert sich, die Zeichnung bleibt gleich */
  function fitCss(S) {
    const F = fm(S), cv = S.cv, wr = cv && cv.parentNode && cv.parentNode.parentNode; if (!wr) return; const h = wr.clientHeight; if (!(h > 0)) return;
    /* Die rechte Spalte und die Vorschau-Breite richten sich immer nach dem Format 9:16 – bei Beitrag, Quadrat und Eigene bleibt die Breite gleich, das Bild sitzt mittig (nur die Höhe ändert sich) */
    const bx = S.root && S.root.querySelector('#dsBox'), R = FMT['9:16']; let scR = Math.min(2, h / R.h);
    if (bx) { const maxCol = Math.max(380, bx.clientWidth - 760); scR = Math.min(scR, (maxCol - 36) / R.w); const col = Math.max(380, Math.ceil(R.w * scR) + 36); if (bx._col !== col) { bx._col = col; bx.style.gridTemplateColumns = 'minmax(0,1fr) ' + col + 'px'; } }
    const sc = Math.min(scR * R.w / F.w, h / F.h);
    cv.style.width = Math.floor(F.w * sc) + 'px'; cv.style.height = Math.floor(F.h * sc) + 'px';
  }
  function fit2(S) { const F = fm(S), cv = S.cv; fitCss(S); cv.width = F.w * 2; cv.height = Math.ceil(F.h * 2); }
  function paint(S) { if (!S.cv || cur !== S) return; const c = S.c; c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, S.cv.width, S.cv.height); draw(S, c, 2, true); info(S); pvUi(S); pvCards(S); if (S.lupeRefresh) S.lupeRefresh(); }
  const selName = (r, t) => { const el = q(r, '#dsSelName'); el.textContent = t || 'nichts angeklickt'; el.style.cssText = t ? 'color:#fff;background:var(--hl,#ff0082);padding:3px 10px;border-radius:8px;letter-spacing:0;text-transform:none;font-size:12.5px;font-weight:800' : 'color:var(--mut,#9d98c9);letter-spacing:0;text-transform:none;font-size:12px;font-weight:600'; };
  function info(S) {
    const k = S.sel, isi = isI(k), b = isi ? null : bset(S)[k]; const r = S.root; const on = !!b && isD(k); const sb = q(r, '#dsSameBtn'); if (sb) { sb.disabled = !on; sb.style.opacity = on ? '1' : '.45'; sb.style.cursor = on ? 'pointer' : 'default'; q(r, '#dsSameTx').textContent = on ? 'Überträgt Größe, Breite, Drehung und waagerechte Lage von „' + nameOf(S, k) + '“ auf alle anderen Tage.' : 'Banner anklicken – dann kannst du seine Einstellungen auf alle anderen Tage übertragen.'; }
    const setv = (id, v, dis) => { const el = q(r, id); if (!el) return; el.disabled = dis; if (document.activeElement !== el) el.value = v; };
    (S.cfg.ml || []).forEach((n) => { const e = q(r, '#dsMS_' + n), bb = bset(S)['m' + n]; if (e && bb && document.activeElement !== e) e.value = Math.round(bb.s * 100); });
    const sz = q(r, '#dsSz'); if (sz) { sz.min = isi ? 10 : k && k[0] === 'm' ? 5 : 30; sz.max = isi ? 400 : k && k[0] === 'm' ? 2000 : k && k[0] === 'x' ? 1000 : 150; }
    if (!b && !isi) { selName(r, ''); setv('#dsSz', '', true); setv('#dsRt', '', true); return; }
    selName(r, nameOf(S, k));
    if (isi) { setv('#dsSz', Math.round(dpOf(S, k).s * 100), false); setv('#dsRt', k[0] === 'i' ? Math.round(dpOf(S, k).r) : '', k[0] !== 'i'); return; }
    setv('#dsSz', Math.round(b.s * 100), false); setv('#dsRt', Math.round(b.r), false);
  }
  function nameOf(S, k) { if (isI(k)) { const d0 = S.o.days[dn(dkOf(k))]; return (k[0] === 'g' ? 'Hintergrund · ' : 'Bild · ') + d0.name + ' ' + d0.d + '.' + d0.m + '.'; } if (k === 'L') return 'Logo'; if (k[0] === 'm') return 'Bild ' + ((S.cfg.ml || []).indexOf(+k.slice(1)) + 1) + (S.imgs[k + 'Name'] ? ' · ' + S.imgs[k + 'Name'] : ''); if (k === 'T') return 'Überschrift'; if (k[0] === 'x') return 'Eigener Text ' + ((S.cfg.xl || []).indexOf(+k.slice(1)) + 1); const d = S.o.days[dn(k)]; return d.name + ' ' + d.d + '.' + d.m + '.' + (d.segs.length > 1 ? ' (' + d.segs.length + ' Streams)' : ''); }

  function wire(S) {
    const cv = S.cv, r = S.root;
    const pt = (e) => { const b = cv.getBoundingClientRect(); return [(e.clientX - b.left) * fm(S).w / b.width, (e.clientY - b.top) * fm(S).h / b.height]; };
    cv.addEventListener('pointerdown', (e) => {
      const p = pt(e); const B = bset(S); const prevSel = S.sel;
      if (isI(S.sel)) { const hh = imgHandles(S, S.sel); if (hh && hh.rot && Math.hypot(p[0] - hh.rot[0], p[1] - hh.rot[1]) < 13) { S.drag = { m: 'irot', k: S.sel }; cv.setPointerCapture(e.pointerId); e.preventDefault(); return; } if (hh && hh.corners.some((cc) => Math.hypot(p[0] - cc[0], p[1] - cc[1]) < 11)) { S.drag = { m: 'iscl', k: S.sel, s0: dpOf(S, S.sel).s, d0: Math.max(4, Math.hypot(p[0] - hh.center[0], p[1] - hh.center[1])) }; cv.setPointerCapture(e.pointerId); e.preventDefault(); return; } }
      if (S.sel && S.sel[0] === 'g') { const dk = dkOf(S.sel), hh = imgHandles(S, S.sel); if (hh) { const l = cv2loc(S, dk, p[0], p[1]), R = hh.region; if (l[0] >= R[0] && l[0] <= R[2] && l[1] >= R[1] && l[1] <= R[3]) { const o = dpOf(S, S.sel); S.drag = { m: 'imov', k: S.sel, l0: l, x0: o.x, y0: o.y }; cv.setPointerCapture(e.pointerId); e.preventDefault(); return; } } }
      if (S.sel && B[S.sel]) { const H = handles(S, S.sel), g = geom(S, S.sel);
        if (Math.hypot(p[0] - H.rot[0], p[1] - H.rot[1]) < 13) { S.drag = { m: 'rot', k: S.sel }; cv.setPointerCapture(e.pointerId); e.preventDefault(); return; }
        const sd = [['L', H.left], ['R', H.right]].find((x) => x[1] && Math.hypot(p[0] - x[1][0], p[1] - x[1][1]) < 12);
        if (sd) { S.drag = { m: 'wid', k: S.sel, side: sd[0] }; cv.setPointerCapture(e.pointerId); e.preventDefault(); return; }
        const sv = [['T', H.hT], ['B', H.hB]].find((x) => x[1] && Math.hypot(p[0] - x[1][0], p[1] - x[1][1]) < 12);
        if (sv) { S.drag = { m: 'hgt', k: S.sel, side: sv[0] }; cv.setPointerCapture(e.pointerId); e.preventDefault(); return; }
        if (H.corners.some((c) => Math.hypot(p[0] - c[0], p[1] - c[1]) < 11)) { S.drag = { m: 'scl', k: S.sel, s0: B[S.sel].s, d0: Math.hypot(p[0] - g.cx, p[1] - g.cy) }; cv.setPointerCapture(e.pointerId); e.preventDefault(); return; } }
      const k = hit(S, p[0], p[1]);
      if (k && isI(k)) { const dk = dkOf(k), o = dpOf(S, k), l0 = cv2loc(S, dk, p[0], p[1]); S.sel = k; if (S.tab !== 'img') S.tab = 'img'; controls(S); const le = q(S.root, '#dsImgSec'); if (le) le.scrollIntoView({ block: 'nearest' }); S.drag = { m: 'imov', k: k, l0: l0, x0: o.x, y0: o.y }; cv.setPointerCapture(e.pointerId); paint(S); e.preventDefault(); return; }
      if (k) { S.sel = k; const tg = k === 'T' || k[0] === 'x' ? 'txt' : k === 'L' || k[0] === 'm' ? 'img' : 'card'; if (S.tab !== tg) { S.tab = tg; controls(S); } if (k[0] === 'm') { const le = q(S.root, '#dsMy_' + k.slice(1)); if (le) le.scrollIntoView({ block: 'nearest' }); } if (k[0] === 'x') { const le = q(S.root, '#dsUs_' + k.slice(1)); if (le) le.scrollIntoView({ block: 'nearest' }); } const b = B[k]; S.drag = { m: 'mov', k: k, ox: p[0] - b.x, oy: p[1] - (b.y - shiftOf(S, k)) }; cv.setPointerCapture(e.pointerId); } else S.sel = null;
      if (isI(prevSel) && !isI(S.sel)) controls(S);
      paint(S); e.preventDefault();
    });
    cv.addEventListener('pointermove', (e) => {
      const D = S.drag; if (!D) return; const p = pt(e);
      if (D.m === 'imov' || D.m === 'iscl' || D.m === 'irot') { const dk = dkOf(D.k); const o = dpRef(S, D.k);
        if (D.m === 'imov') { const l = cv2loc(S, dk, p[0], p[1]); o.x = D.x0 + (l[0] - D.l0[0]); o.y = D.y0 + (l[1] - D.l0[1]); S.note = ''; }
        else if (D.m === 'irot') { const hh = imgHandles(S, D.k); if (!hh) return; const bb = bset(S)[dk]; let a = Math.atan2(p[1] - hh.center[1], p[0] - hh.center[0]) * 180 / Math.PI + 90 - (bb ? bb.r : 0); a = ((a + 180) % 360 + 360) % 360 - 180; const nn = Math.round(a / 90) * 90; if (!(e.ctrlKey || e.metaKey) && Math.abs(a - nn) <= 4) { a = nn; S.note = 'gerade ✓'; } else S.note = Math.round(a) + '°'; o.r = Math.round(a * 10) / 10; }
        else { const hh = imgHandles(S, D.k); if (!hh) return; o.s = clamp(D.s0 * Math.hypot(p[0] - hh.center[0], p[1] - hh.center[1]) / D.d0, 0.1, 4); S.note = Math.round(o.s * 100) + ' %'; }
        paint(S); return; }
      const b = bset(S)[D.k]; S.cfg.auto = false; S.note = '';
      const free = e.ctrlKey || e.metaKey;
      if (D.m === 'mov') { const rr = snapMove(S, D.k, p[0] - D.ox, p[1] - D.oy, free); if (free) S.note = 'frei – ohne Einrasten'; b.x = rr[0]; b.y = rr[1] + shiftOf(S, D.k); if (rr[2]) S.note = 'ausgerichtet'; }
      else if (D.m === 'rot') { const g = geom(S, D.k); let a = Math.atan2(p[1] - g.cy, p[0] - g.cx) * 180 / Math.PI + 90; a = ((a + 180) % 360 + 360) % 360 - 180; const n = Math.round(a / 90) * 90; S.guides = []; if (!free && Math.abs(a - n) <= 4) { a = n; S.note = 'gerade ✓'; S.guides = [{ v: g.cy, h: true, c: '#00e5ff', dash: true }]; } else S.note = Math.round(a) + '°'; b.r = Math.round(a * 10) / 10; }
      else if (D.m === 'wid') { const g = geom(S, D.k), r = b.r * Math.PI / 180, ux = Math.cos(r), uy = Math.sin(r); const lx = ((p[0] - g.cx) * ux + (p[1] - g.cy) * uy) / b.s; const W0 = Wk(S, D.k); let W1 = D.side === 'R' ? lx + W0 / 2 : W0 / 2 - lx; W1 = clamp(W1, D.k === 'T' ? 60 : 180, 360); const dW = (W1 - W0) * (D.side === 'R' ? 1 : -1) / 2 * b.s; const H0 = Hk(S, D.k); const ncx = g.cx + ux * dW, ncy = g.cy + uy * dW; b.w = Math.round(W1); b.x = ncx - W1 / 2; b.y = ncy - H0 / 2 + shiftOf(S, D.k); S.note = Math.round(W1) + ' breit'; }
      else if (D.m === 'hgt') { const g = geom(S, D.k), r = b.r * Math.PI / 180, ux = Math.cos(r), uy = Math.sin(r); const ly = (-(p[0] - g.cx) * uy + (p[1] - g.cy) * ux) / b.s; const H0 = Hk(S, D.k); let H1 = D.side === 'B' ? ly + H0 / 2 : H0 / 2 - ly; H1 = clamp(H1, 16, 240); const dH = (H1 - H0) * (D.side === 'B' ? 1 : -1) / 2 * b.s; const W0 = Wk(S, D.k); b.h = Math.round(H1); b.x = g.cx - uy * dH - W0 / 2; b.y = g.cy + ux * dH - H1 / 2; S.note = Math.round(H1) + ' hoch'; }
      else { const g = geom(S, D.k); let s = D.s0 * Math.hypot(p[0] - g.cx, p[1] - g.cy) / D.d0; s = clamp(s, D.k[0] === 'm' ? 0.05 : D.k[0] === 'x' ? 0.1 : 0.3, D.k[0] === 'm' ? 20 : D.k[0] === 'x' ? 12 : 1.5); if (!free && Math.abs(s - 1) < 0.03) { s = 1; S.note = '100 %'; } else S.note = Math.round(s * 100) + ' %'; b.s = s; }
      if (D.k === 'L') fitLogo(S);
      paint(S);
    });
    S.keyFn = (e) => {
      if (cur !== S || !S.sel || (!bset(S)[S.sel] && !isI(S.sel))) return; const tg = e.target; if (tg && /^(INPUT|SELECT|TEXTAREA)$/.test(tg.tagName)) return;
      const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]; if (!d || e.ctrlKey && false) return;
      const st = e.shiftKey ? 10 : 1;
      if (isI(S.sel)) { const dk = dkOf(S.sel), g = geom(S, dk), a = cv2loc(S, dk, g.cx, g.cy), bb = cv2loc(S, dk, g.cx + d[0] * st, g.cy + d[1] * st); const o2 = dpRef(S, S.sel); o2.x += bb[0] - a[0]; o2.y += bb[1] - a[1]; paint(S); save(S); e.preventDefault(); return; }
      const b = bset(S)[S.sel]; b.x += d[0] * st; b.y += d[1] * st; if (S.sel === 'L') fitLogo(S); S.cfg.auto = false; paint(S); save(S); e.preventDefault();
    };
    document.addEventListener('keydown', S.keyFn);
    /* Lupe: zeigt den Bereich unter der Maus in Export-Auflösung, Pixel für Pixel vergrößert */
    S.lz = 4; S.lp = false;
    const lbx = q(S.root, '#dsLoupe'), lcv = q(S.root, '#dsLoupeCv'); let lev = null, lraf = 0;
    const lupe = () => {
      lraf = 0; if (!S.lp || !lev || cur !== S) { lbx.style.display = 'none'; return; }
      const bb = cv.getBoundingClientRect(), F = fm(S), px = (lev.clientX - bb.left) / bb.width * F.w, py = (lev.clientY - bb.top) / bb.height * F.h;
      if (px < 0 || py < 0 || px > F.w || py > F.h) { lbx.style.display = 'none'; return; }
      const k = F.ex / F.w, n = Math.max(8, Math.round(200 / S.lz)), tmp = mkc(n, n), t = tmp.getContext('2d');
      t.translate(-Math.round(px * k - n / 2), -Math.round(py * k - n / 2)); draw(S, t, k, false);
      const L2 = lcv.getContext('2d'), side = lcv.width; L2.imageSmoothingEnabled = false; L2.fillStyle = '#0b0820'; L2.fillRect(0, 0, side, side); L2.drawImage(tmp, 0, 0, n, n, 0, 0, n * S.lz, n * S.lz);
      const m = Math.floor(n / 2) * S.lz; L2.strokeStyle = 'rgba(255,255,255,.9)'; L2.lineWidth = 1; L2.strokeRect(m + 0.5, m + 0.5, S.lz - 1, S.lz - 1); L2.strokeStyle = 'rgba(0,0,0,.6)'; L2.strokeRect(m - 0.5, m - 0.5, S.lz + 1, S.lz + 1);
      q(S.root, '#dsLoupeZ').textContent = S.lz + '×';
      lbx.style.display = 'block'; const w = 208; let x = lev.clientX + 26, y = lev.clientY - w - 18; if (x + w > window.innerWidth - 6) x = lev.clientX - w - 26; if (y < 6) y = lev.clientY + 22; lbx.style.left = x + 'px'; lbx.style.top = y + 'px';
    };
    const lsched = () => { if (!lraf) lraf = requestAnimationFrame(lupe); };
    S.lupeToggle = () => { S.lp = !S.lp; const b0 = q(S.root, '#dsLupe'); b0.style.background = S.lp ? 'var(--hl,#ff0082)' : 'var(--btn)'; b0.style.color = S.lp ? 'var(--qi,#fff)' : '#fff'; cv.style.cursor = S.lp ? 'crosshair' : 'default'; if (!S.lp) lbx.style.display = 'none'; else lsched(); };
    cv.addEventListener('pointermove', (e) => { lev = e; if (S.lp) lsched(); });
    cv.addEventListener('pointerleave', () => { lev = null; lbx.style.display = 'none'; });
    cv.addEventListener('wheel', (e) => { if (!S.lp) return; e.preventDefault(); lev = e; S.lz = clamp(S.lz + (e.deltaY < 0 ? 1 : -1), 2, 10); lsched(); }, { passive: false });
    S.lupeRefresh = () => { if (S.lp && lev) lsched(); };
    const up = () => { if (!S.drag) return; S.drag = null; S.guides = []; S.note = ''; paint(S); save(S); };
    cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
    { const box = q(r, '#dsCv').parentNode; const mv = () => { S.pvHov = true; S.pvMv = Date.now(); pvUi(S); clearTimeout(S._pvHt); S._pvHt = setTimeout(() => pvUi(S), 2050); }; box.addEventListener('mouseenter', mv); box.addEventListener('mousemove', mv); box.addEventListener('mouseleave', () => { S.pvHov = false; clearTimeout(S._pvHt); pvUi(S); }); }
    { const bar = q(r, '#dsPvBar'); if (bar) { let dn = false; const go = (e) => { const b = bar.getBoundingClientRect(); pvSeek(S, (e.clientX - b.left) / Math.max(1, b.width)); }; bar.addEventListener('pointerdown', (e) => { dn = true; try { bar.setPointerCapture(e.pointerId); } catch (x) { /* egal */ } go(e); e.preventDefault(); }); bar.addEventListener('pointermove', (e) => { if (dn) go(e); }); bar.addEventListener('pointerup', () => { dn = false; }); bar.addEventListener('pointercancel', () => { dn = false; }); } }
    r.addEventListener('mousedown', (e) => { const ip = q(r, '#dsInfoPop'); if (ip && ip.style.display === 'block' && !e.target.closest('#dsInfoPop') && !e.target.closest('[data-act=info]')) ip.style.display = 'none'; });
    /* Mausrad über einem Zahlenfeld ändert den Wert (Umschalt = ×10, Alt/Strg = fein) */
    r.addEventListener('wheel', (e) => {
      const inp = e.target.closest && e.target.closest('input[type=number]'); if (!inp || inp.disabled || inp.readOnly || !e.deltaY) return; e.preventDefault();
      const st = +inp.step || 1, mn = inp.min === '' ? -Infinity : +inp.min, mx = inp.max === '' ? Infinity : +inp.max, dec = (String(st).split('.')[1] || '').length, fine = e.altKey || e.ctrlKey ? 0.1 : e.shiftKey ? 10 : 1;
      let v = (parseFloat(inp.value) || 0) + (e.deltaY < 0 ? 1 : -1) * st * fine; v = +Math.max(mn, Math.min(mx, v)).toFixed(Math.max(dec, fine === 0.1 ? 1 : 0)); if (parseFloat(inp.value) === v) return;
      const id = inp.id; inp.value = v; inp.dispatchEvent(new Event('input', { bubbles: true })); const cur = id ? document.getElementById(id) : inp; if (cur) cur.dispatchEvent(new Event('change', { bubbles: true }));
    }, { passive: false });
    /* Werte wie in Photoshop ziehen: auf den Feldnamen drücken, halten und die Maus nach links/rechts bewegen */
    r.addEventListener('pointerdown', (e) => {
      const lab = e.target.closest && e.target.closest('[data-sc]'); if (!lab || e.button) return;
      let box = lab, inp = null; for (let i = 0; i < 4 && box && !inp; i++) { box = box.parentElement; const f = box && box.querySelectorAll('input[type=number]'); if (f && f.length === 1) inp = f[0]; else if (f && f.length > 1) break; }
      if (!inp || inp.disabled) return; e.preventDefault();
      const id = inp.id, mn = +inp.min, mx = +inp.max, st = +inp.step || 1, x0 = e.clientX, v0 = parseFloat(inp.value) || 0, range = mx - mn, per = range <= 40 ? 6 : range <= 150 ? 3 : 1.5, dec = (String(st).split('.')[1] || '').length;
      const prev = document.body.style.cursor; document.body.style.cursor = 'ew-resize'; let moved = false;
      const mv = (ev) => {
        const cur = id ? document.getElementById(id) : inp; if (!cur) return; moved = true;
        const fine = ev.altKey || ev.ctrlKey ? 0.1 : ev.shiftKey ? 10 : 1;
        let v = v0 + Math.round((ev.clientX - x0) / per * fine) * st; if (fine === 0.1) v = v0 + (ev.clientX - x0) / per * 0.1 * st;
        v = Math.max(mn, Math.min(mx, v)); v = +v.toFixed(dec); if (parseFloat(cur.value) === v) return;
        cur.value = v; cur.dispatchEvent(new Event('input', { bubbles: true }));
      };
      const up = () => { window.removeEventListener('pointermove', mv); window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', up); document.body.style.cursor = prev; if (moved) { const cur = id ? document.getElementById(id) : inp; if (cur) cur.dispatchEvent(new Event('change', { bubbles: true })); } };
      window.addEventListener('pointermove', mv); window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up);
    });
    r.addEventListener('click', (e) => {
      const t = e.target.closest('[data-tab],[data-sw],[data-al],[data-fmt],[data-cv],[data-gr],[data-gs],[data-sh],[data-kf],[data-so],[data-ts],[data-dl],[data-st],[data-bsh],[data-tbsh],[data-fl],[data-tpl],[data-act]'); if (!t) return; const d = t.dataset;
      { const ip = q(r, '#dsInfoPop'); if (ip && d.act !== 'info') ip.style.display = 'none'; }
      if (d.act === 'pvplay') { pvPlay(S); return; }
      if (d.act === 'info') { const ip = q(r, '#dsInfoPop'); if (ip) ip.style.display = ip.style.display === 'block' ? 'none' : 'block'; return; }
      if (d.tab) { S.tab = d.tab; controls(S); return; }
      if (d.sw) { S.cfg[d.sw] = d.v; const Z = ['cvlb', 'cvli', 'cvld', 'cvlt'], zp = Z.indexOf(d.sw); if (zp >= 0) Z.forEach((q, zi) => { if (d.v === 'f' && zi < zp) S.cfg[q] = 'f'; if (d.v === 'b' && zi > zp) S.cfg[q] = 'b'; }); /* hinter einem Teil = auch hinter allem, was darüber liegt; davor = auch vor allem darunter */ chg(S); return; }
      if (d.al) { S.cfg[d.ak || 'hal'] = d.al; chg(S); return; }
      if (d.gs) { S.cfg.gs = d.gs; S.cfg.grad = 's'; chg(S); return; }
      if (d.gr) { S.cfg.grad = d.gr === 'c' ? 'c' : +d.gr; chg(S); return; }
      if (d.dl) { S.cfg.dl = d.dl; chg(S); return; }
      if (d.st) { S.cfg[d.st] = d.st.length === 2 && d.st[1] === 'b' ? S.cfg[d.st] === false : !S.cfg[d.st]; if (S.cfg[d.st]) { const k0 = d.st.slice(0, -1), sf = d.st.slice(-1), ex = { H: 'T', T: 'H', x: 'K', K: 'x' }[sf]; if (ex) S.cfg[k0 + ex] = false; } chg(S); return; }
      if (d.bsh) { S.cfg.bs = d.bsh; chg(S); return; }
      if (d.tbsh) { S.cfg.tbsh = d.tbsh; chg(S); return; }
      if (d.fl) { S.cfg[d.fl] = d.v === '1'; chg(S); return; }
      if (d.tpl) { tplAct(S, d.tpl, d.id); return; }
      if (d.sh) { S.cfg.sh = d.sh; chg(S); return; }
      if (d.kf) { S.cfg.kf = d.kf; chg(S); return; }
      if (d.so) { S.cfg.so = d.so === '1'; chg(S); return; }
      if (d.ts) { S.cfg.ts = d.ts; chg(S); return; }
      if (d.cv) { S.cfg.cv = d.cv === '1'; chg(S); return; }
      if (d.fmt) { S.cfg.fmt = d.fmt; if (!bset(S).T) S.cfg.auto = true; ensure(S); fit2(S); chg(S); return; }
      const a = d.act;
      if (a === 'oxadd' || a === 'oxdel' || a === 'ovrst') { ovAct(S, a, +d.n, +d.i); return; }
      if (a === 'lyr') { if (d.k === 'L') S.cfg.lgy = d.v; else if (d.k[0] === 'm') S.cfg['m' + d.k.slice(1) + 'y'] = d.v; else S.cfg['u' + d.k.slice(1) + 'y'] = d.v; chg(S); return; }
      if (a === 'madd') { upMy(S, 0); return; }
      if (a === 'mup') { upMy(S, +d.n); return; }
      if (a === 'mdel') { delMy(S, +d.n); return; }
      if (a === 'msel') { S.sel = 'm' + d.n; paint(S); controls(S); return; }
      if (a === 'col') { S.col = S.col || {}; const key = S.tab + ':' + d.t, bx = q(S.root, '#dsTab'), y = bx.scrollTop; S.col[key] = !S.col[key]; bx.innerHTML = tabHtml(S); pvCards(S); bx.scrollTop = y; return; }
      if (a === 'lbadd') { lbAdd(S); return; }
      if (a === 'lbdel') { lbDel(S, +d.n); return; }
      if (a === 'lbt') { const p = 'lb' + d.n; if (d.v) { S.cfg[p + 't'] = d.v; const D = LDEF[d.v] || {}; Object.keys(D).forEach((q) => { S.cfg[p + q] = D[q]; }); } if (d.e) S.cfg[p + 'e'] = d.e; if (d.l) S.cfg[p + 'l'] = d.l; chg(S); return; }
      if (a === 'xadd') { xAdd(S); return; }
      if (a === 'xdel') { xDel(S, +d.n); return; }
      if (a === 'xsel') { S.sel = 'x' + d.n; paint(S); controls(S); return; }
      if (a === 'covrnd') { S.cfg.cvr = 1 + Math.floor(Math.random() * 99999); chg(S); return; }
      if (a === 'covrst') { S.cfg.cvr = 0; chg(S); return; }
      if (a === 'close') tryClose(S);
      else if (a === 'undo') hGo(S, -1);
      else if (a === 'redo') hGo(S, 1);
      else if (a === 'dgsave') doSave(S);
      else if (a === 'discard') doDiscard(S);
      else if (a === 'lupe') S.lupeToggle();
      else if (a === 'dimg') { const kd = d.kd || 'i', mp = kd === 'g' ? 'dbg' : 'dimg'; if (S.imgs[mp] && S.imgs[mp][d.k]) { S.sel = kd + dn(d.k); chg(S); } else upDay(S, d.k, kd); }
      else if (a === 'dimgup') upDay(S, d.k, d.kd || 'i');
      else if (a === 'dimgdel') { const kd = d.kd || 'i', mp = kd === 'g' ? 'dbg' : 'dimg'; const m = Object.assign({}, S.imgs[mp]); delete m[d.k]; S.imgs[mp] = m; delete pmap(S, kd + '0')[d.k]; if (S.sel === kd + dn(d.k)) S.sel = null; S.o.onImg && S.o.onImg({ [mp]: m }); chg(S); }
      else if (a === 'dimgreset') { if (isI(S.sel)) { delete pmap(S, S.sel)[dkOf(S.sel)]; chg(S); } else toast(S, 'Tippe zuerst das Bild in der Vorschau an'); }
      else if (a === 'straight' && S.sel && S.sel[0] === 'i') { dpRef(S, S.sel).r = 0; chg(S); }
      else if ((a === 'straight' || a === 'center') && (!S.sel || isI(S.sel))) toast(S, 'Tippe zuerst einen Banner oder die Überschrift in der Vorschau an');
      else if (a === 'straight') { bset(S)[S.sel].r = 0; S.cfg.auto = false; chg(S); }
      else if (a === 'center') { const k = S.sel; bset(S)[k].x = fm(S).w / 2 - Wk(S, k) / 2; S.cfg.auto = false; chg(S); }
      else if (a === 'same') { const k = S.sel; if (k && isD(k)) { const b0 = bset(S)[k]; DK.forEach((x) => { if (x !== k) { const o = bset(S)[x]; o.s = b0.s; o.w = b0.w; o.r = b0.r; o.x = b0.x; } }); S.cfg.auto = false; chg(S); toast(S, 'Auf alle Tage übernommen: Größe, Breite, Drehung und Lage'); } }
      else if (a === 'auto') { autoKeep(S); chg(S); toast(S, S.note); S.note = ''; }
      else if (a === 'vdup') uploadVid(S);
      else if (a === 'vddel') { pvEnd(S, true); VDB.del('vid').catch(() => { /* egal */ }); S.cfg.vbl = 0; delete S.imgs.vid; delete S.imgs.vidName; if (S.vid) { try { S.vid.el.pause(); URL.revokeObjectURL(S.vid.url); } catch (e) { /* egal */ } } S.vid = null; S.o.onImg && S.o.onImg({ vid: null, vidName: null }); chg(S); }
      else if (a === 'bgup' || a === 'lgup') upload(S, a === 'bgup' ? 'bg' : 'logo');
      else if (a === 'bgdel') { delete S.imgs.bg; S.cfg.bgz = 100; S.cfg.bgx = 0; S.cfg.bgy = 0; S.cfg.ibm = 'normal'; S.cfg.iop = 100; S.cfg.ibl = 0; S.o.onImg && S.o.onImg({ bg: null }); chg(S); controls(S); }
      else if (a === 'lgdel') { delete S.imgs.logo; if (S.sel === 'L') S.sel = null; S.o.onImg && S.o.onImg({ logo: null }); chg(S); controls(S); }
      else if (a === 'png') { if (S.vid && S.cfg.vion !== false) recordVid(S); else if (hasGif(S)) recordGif(S); else render(S, 'save'); } else if (a === 'pngimg') { if (!S.rec) render(S, 'save'); } else if (a === 'copy') render(S, 'copy');
      else if (a === 'reccancel') { if (S.rec) S.rec.cancel = true; }
    });
    const NUM = { dsKo: ['ko', 0, 100], dsBw: ['bdw', 0, 6], dsBo: ['bdo', 0, 100], dsCs: ['cs', 60, 180], dsVo: ['vo', 0, 100], dsVz: ['vz', 50, 300], dsVx: ['vx', -100, 100], dsVy: ['vy', -100, 100], dsIop: ['iop', 0, 100], dsIbl: ['ibl', 0, 40], dsVbl: ['vbl', 0, 40], dsBgz: ['bgz', 50, 300], dsBgx: ['bgx', -100, 100], dsBgy: ['bgy', -100, 100], dsDim: ['dim', 0, 100], dsBgb: ['bgb', 0, 40], dsKw: ['kw', 240, 360], dsGa: ['ga', 0, 360], dsDz1: ['dz1', 8, 30], dsDz2: ['dz2', 7, 24], dsTz: ['tz', 8, 30], dsCz: ['cz', 8, 30], dsKp: ['kp', -12, 30], dsZh: ['zh', 14, 60], dsAo: ['bo', 0, 100], dsHz: ['hz', 10, 60], dsZz: ['zz', 7, 30], dsTsd: ['tsd', 0, 12], dsTsb: ['tsb', 0, 20], dsCsd: ['csd', 0, 12], dsCsb: ['csb', 0, 20], dsGlo: ['glo', 0, 100], dsGlx: ['glx', 0, 100], dsGly: ['gly', 0, 100], dsGlw: ['glw', 10, 200], dsGlh: ['glh', 10, 300], dsHk: ['hk', 0, 12], dsZk: ['zk', 0, 12], dsBk: ['bk', 0, 6], dsBgw: ['bgw', 20, 100], dsBgf: ['bgf', 10, 100], dsBgo: ['bgo', 0, 100] };
    const RG = '0 0 0 2px var(--bg0),0 0 0 4px #fff'; const rings = () => { r.querySelectorAll('[data-gr]').forEach((el) => { el.style.boxShadow = String(S.cfg.grad) === el.dataset.gr ? RG : 'none'; }); r.querySelectorAll('[data-gs]').forEach((el) => { el.style.boxShadow = S.cfg.grad === 's' && String(S.cfg.gs).toLowerCase() === el.dataset.gs ? RG : 'none'; }); const t0 = q(r, '#dsGsT'); if (t0) t0.style.boxShadow = S.cfg.grad === 's' ? RG : 'none'; };
    const gcTile = () => { const el = q(r, '#dsGcT'); if (el) el.style.background = 'linear-gradient(' + S.cfg.ga + 'deg,' + S.cfg.gc1 + ',' + S.cfg.gc2 + ')'; };
    const vInfo = () => { const el = q(r, '#dsVinfo'); if (el) el.textContent = vidInfo(S); };
    r.addEventListener('input', (e) => {
      const t = e.target, id = t.id; if (!id) return;
      if (t.type === 'number' && (t.value === '' || isNaN(+t.value))) return;
      if (id === 'dsVs') { pvEnd(S, true); const V = S.vid; S.cfg.vs = clamp(+t.value, 0, V ? V.el.duration : 0); if (V) vidSeek(S, S.cfg.vs); vInfo(); save(S); return; }
      if (id === 'dsVl') { S.cfg.vl = clamp(+t.value, 10, 60); vInfo(); save(S); return; }
      if (id === 'dsVb') { S.cfg.vb = t.value; paint(S); save(S); return; }
      if (id === 'dsIbm') { S.cfg.ibm = t.value; paint(S); save(S); return; }
      if (/^dsW_/.test(id)) { S.cfg['w' + id.slice(4)] = +t.value; if (S.cfg.auto) auto(S); S.ftick = (S.ftick || 0) + 1; paint(S); save(S); return; }
      if (/^dsN_/.test(id)) { const key = id.slice(4); S.cfg[key] = clamp(+t.value, +t.min, +t.max); if (key === 'kw') { S.cfg.auto = true; ensure(S); } if (key === 'cw' || key === 'ch') { S.cfg.auto = true; fit2(S); } if (S.cfg.auto) auto(S); if (key === 'ko') { const kp = q(r, '#dsKprev'); if (kp) kp.style.opacity = Math.max(8, S.cfg.ko) / 100; } paint(S); save(S); return; }
      const N = NUM[id]; const FK = { dsHf: 'hf', dsZf: 'zf', dsBf: 'bf', dsTf: 'tf', dsCf: 'cf', dsNf: 'nf', dsFf: 'ff' }; if (/^dsUf_/.test(id)) FK[id] = 'u' + id.slice(5) + 'f';
      if (FK[id]) { S.cfg[FK[id]] = t.value; loadFont(t.value).then(() => refont(S)); }
      else if (N) { S.cfg[N[0]] = clamp(+t.value, N[1], N[2]); if (id === 'dsKw') { S.cfg.auto = true; ensure(S); } if (id === 'dsGa') { S.cfg.grad = 'c'; rings(); gcTile(); } if (id === 'dsDim') { const dv = q(r, '#dsDimV'); if (dv) dv.textContent = S.cfg.dim + ' %'; } }
      else if (id === 'dsFrei') S.cfg.frei = t.value; else if (id === 'dsTpre') S.cfg.tpre = t.value; else if (id === 'dsTsuf') S.cfg.tsuf = t.value;
      else if (/^dsO[vx]_/.test(id)) { if (id[3] === 'x') { const m2 = /^dsOx_(\d+)_(\d+)_([tnc])$/.exec(id); if (m2) { const W2 = ovWeek(S, true), L2 = (W2.x[+m2[1]] = W2.x[+m2[1]] || []); if (L2[+m2[2]]) L2[+m2[2]][{ t: 'time', n: 'title', c: 'cat' }[m2[3]]] = t.value; applyOv(S); } } else ovInput(S, t); }
      else if (/^dsUt_/.test(id)) S.cfg['u' + id.slice(5) + 't'] = t.value; else if (id === 'dsHt') S.cfg.ht = t.value; else if (id === 'dsDs') S.cfg.ds = t.value;
      else if (/^dsMS_/.test(id)) { const b = bset(S)['m' + id.slice(5)]; if (!b) return; b.s = clamp(+t.value, 5, 2000) / 100; S.cfg.auto = false; }
      else if (id === 'dsSz') { if (isI(S.sel)) { dpRef(S, S.sel).s = clamp(+t.value, 10, 400) / 100; } else { if (!S.sel || !bset(S)[S.sel]) return; bset(S)[S.sel].s = clamp(+t.value, S.sel[0] === 'm' ? 5 : 30, S.sel[0] === 'm' ? 2000 : S.sel[0] === 'x' ? 1000 : 150) / 100; S.cfg.auto = false; } }
      else if (id === 'dsRt') { if (S.sel && S.sel[0] === 'i') { dpRef(S, S.sel).r = clamp(+t.value, -180, 180); } else { if (!S.sel || !bset(S)[S.sel]) return; bset(S)[S.sel].r = clamp(+t.value, -180, 180); S.cfg.auto = false; } }
      else if (/^dsCol_/.test(id)) { const key = id.slice(6); S.cfg[key] = withA(t.value, t.dataset.a !== undefined ? (+t.dataset.a) / 100 : alphaOf(S.cfg[key])); const lab = t.parentNode; const dot = lab && lab.firstElementChild; if (dot && dot.tagName === 'SPAN') dot.style.background = S.cfg[key]; if (lab) lab.title = S.cfg[key] + ' · Deckkraft ' + Math.round(alphaOf(S.cfg[key]) * 100) + ' %'; const kp = q(r, '#dsKprev'); if (kp && (key === 'kc' || key === 'k2')) kp.style.background = kprev(S.cfg); if (key === 'gc1' || key === 'gc2') { S.cfg.grad = 'c'; rings(); gcTile(); } if (key === 'gs') { S.cfg.grad = 's'; const gt = q(r, '#dsGsT'); if (gt) { gt.style.background = S.cfg.gs; gt.dataset.gs = S.cfg.gs; } rings(); } }
      else return;
      if (S.cfg.auto) auto(S);
      paint(S); save(S);
      if (id === 'dsDs') controls(S);
      if ((id === 'dsSz' || id === 'dsRt') && S.sel === 'L') { fitLogo(S); paint(S); }
    });
    r.addEventListener('change', (e) => {
      const t = e.target;
      if (t.type === 'number') { const mn = +t.min, mx = +t.max; let v = +t.value; if (t.value === '' || isNaN(v)) v = mn; t.value = clamp(v, mn, mx); return; }
      const before = DK.filter((k) => hidden(S, k));
      if (t.dataset && t.dataset.hd) { S.cfg.hid = S.cfg.hid || {}; if (t.checked) delete S.cfg.hid[t.dataset.hd]; else S.cfg.hid[t.dataset.hd] = true; relayoutHidden(S, before); chg(S); return; }
      if (t.id === 'dsHfree') { S.cfg.hfree = t.checked; relayoutHidden(S, before); chg(S); return; }
      if (t.id === 'dsVloop') { S.cfg.vloop = t.checked; pvUi(S); const el = q(r, '#dsVinfo'); if (el) el.textContent = vidInfo(S); save(S); }
    });
  }
  function tplAct(S, a, id) {
    const L = S.tpls = S.tpls || []; const push = () => { S.o.onTpl && S.o.onTpl(L.slice()); };
    const snap = (v) => { v.cfg = JSON.parse(JSON.stringify(S.cfg)); delete v.cfg.ov; v.B = JSON.parse(JSON.stringify(S.B)); v.bg = S.imgs.bg || null; v.bgName = S.imgs.bgName || null; v.logo = null; v.logoName = null; v.mi = {}; (S.cfg.ml || []).forEach((n) => { if (S.imgs['m' + n]) v.mi[n] = { src: S.imgs['m' + n], name: S.imgs['m' + n + 'Name'] || '' }; }); v.vid = S.imgs.vid || null; v.vidName = S.imgs.vidName || null; return v; };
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
      const ov0 = S.cfg.ov; S.cfg = Object.assign({}, DEF, JSON.parse(JSON.stringify(v.cfg))); S.cfg.ov = ov0 || {}; applyOv(S); S.B = JSON.parse(JSON.stringify(v.B)); S.sel = null; regAll(S); mig(S.cfg, v.cfg);
      const im = { bg: v.bg || null, bgName: v.bgName || null, logo: v.logo || null, logoName: v.logoName || null, vid: v.vid || null, vidName: v.vidName || null };
      Object.keys(S.imgs).forEach((k) => { if (/^m\d+(Name)?$/.test(k)) { delete S.imgs[k]; im[k] = null; } }); S.mAR = {}; S._mt = {};
      Object.keys(v.mi || {}).forEach((n) => { im['m' + n] = v.mi[n].src; im['m' + n + 'Name'] = v.mi[n].name; S.imgs['m' + n] = v.mi[n].src; S.imgs['m' + n + 'Name'] = v.mi[n].name; });
      if (S.vid) { try { S.vid.el.pause(); URL.revokeObjectURL(S.vid.url); } catch (e) { /* egal */ } S.vid = null; }
      ['bg', 'logo', 'vid'].forEach((k) => { if (im[k]) { S.imgs[k] = im[k]; S.imgs[k + 'Name'] = im[k + 'Name']; } else { delete S.imgs[k]; delete S.imgs[k + 'Name']; } });
      S.o.onImg && S.o.onImg(im);
      fonts(S.cfg).forEach((f) => loadFont(f).then(() => refont(S)));
      const fin = () => { ensure(S); fit2(S); chg(S); toast(S, 'Vorlage „' + v.name + '“ geladen'); };
      if (im.logo) logoAR(S, () => { migrateLogo(S); mLoadAR(S, fin); }); else mLoadAR(S, fin);
    }
  }
  function chg(S) { if (S.sel && S.sel[0] === 'x' && xKeys(S).indexOf(S.sel) < 0) S.sel = null; if (S.sel && S.sel[0] === 'm' && mKeys(S).indexOf(S.sel) < 0) S.sel = null; if (S.cfg.auto) auto(S); paint(S); controls(S); save(S); }
  function refont(S) { if (cur !== S) return; S.ftick = (S.ftick || 0) + 1; if (S.cfg.auto) auto(S); paint(S); const ae = document.activeElement; if (!(ae && /^(INPUT|SELECT|TEXTAREA)$/.test(ae.tagName)) && S.root && q(S.root, '#dsTab')) controls(S); }

  /* Die Videodatei selbst bleibt im Speicher der App (IndexedDB), damit der Player nach dem erneuten Öffnen wieder bereit ist; gespeichert im Plan ist sonst nur das Standbild */
  const VDB = {
    db: null,
    open() { return new Promise((ok, no) => { if (VDB.db) { ok(VDB.db); return; } try { const r = indexedDB.open('bl0kz-designer', 1); r.onupgradeneeded = () => { r.result.createObjectStore('files'); }; r.onsuccess = () => { VDB.db = r.result; ok(VDB.db); }; r.onerror = () => no(r.error); } catch (e) { no(e); } }); },
    tx(mode, fn) { return VDB.open().then((db) => new Promise((ok, no) => { const t = db.transaction('files', mode); const rq = fn(t.objectStore('files')); t.oncomplete = () => ok(rq ? rq.result : undefined); t.onerror = () => no(t.error); t.onabort = () => no(t.error); })); },
    put(k, v) { return VDB.tx('readwrite', (st) => st.put(v, k)); },
    get(k) { return VDB.tx('readonly', (st) => st.get(k)); },
    del(k) { return VDB.tx('readwrite', (st) => st.delete(k)); },
  };
  function vidGrab(S) {
    const V = S.vid; if (!V) return; const v = V.el; const k = Math.min(1, 1080 / Math.max(v.videoWidth, v.videoHeight)); const cv = document.createElement('canvas'); cv.width = Math.round(v.videoWidth * k); cv.height = Math.round(v.videoHeight * k); cv.getContext('2d').drawImage(v, 0, 0, cv.width, cv.height);
    if (S.imgs.vid) delete S.pics[S.imgs.vid]; S.imgs.vid = cv.toDataURL('image/jpeg', 0.88); paint(S); clearTimeout(S._vt); S._vt = setTimeout(() => { S.o.onImg && S.o.onImg({ vid: S.imgs.vid, vidName: S.imgs.vidName }); }, 500);
  }
  /* ---------- Vorschau abspielen (Video / GIF): Knopf und Leiste unten auf dem Vorschaubild ---------- */
  const PV_PLAY = '<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z"/></svg>';
  const PV_PAUSE = '<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4.2" height="14" rx="1.2"/><rect x="13.8" y="5" width="4.2" height="14" rx="1.2"/></svg>';
  const pvMode = (S) => (S.vid ? 'vid' : (hasGif(S) ? 'gif' : ''));
  function pvLen(S) {
    if (S.vid) { const V = S.vid, c = S.cfg, want = clamp(c.vl, 10, 60), avail = Math.max(0.1, (V.el.duration || 0) - c.vs); return c.vloop ? want : Math.min(want, avail); }
    const gs = gifSrcs(S).map((x) => S.gifs[x]).filter((g) => g && g.ok); return gs.length ? clamp(Math.max.apply(null, gs.map((g) => g.total)), 1, 60) : 0;
  }
  function pvPos(S, len) { if (S.vid) return S.pv && S.pv.live ? clamp(S.vid.el.currentTime - S.cfg.vs, 0, len) : 0; return (S.clk || 0) % (len || 1); }
  function pvUi(S) {
    const bx = S.root && q(S.root, '#dsPv'); if (!bx) return; const m = S.rec ? '' : pvMode(S), sh = m ? 'flex' : 'none'; if (bx.style.display !== sh) bx.style.display = sh; if (!m) return;
    const len = pvLen(S) || 1, pos = pvPos(S, len), P = S.pv || {}, playing = m === 'vid' ? !!P.playing : !P.gpaused;
    const vis = !!S.pvHov && (!playing || Date.now() - (S.pvMv || 0) < 2000), op = vis ? '1' : '0'; if (bx.style.opacity !== op) { bx.style.opacity = op; q(bx, '#dsPvBtn').style.pointerEvents = q(bx, '#dsPvBar').style.pointerEvents = vis ? 'auto' : 'none'; }
    const btn = q(bx, '#dsPvBtn'), k = playing ? 'q' : 'p'; if (btn.dataset.k !== k) { btn.dataset.k = k; btn.innerHTML = playing ? PV_PAUSE : PV_PLAY; btn.setAttribute('aria-label', playing ? 'Anhalten' : 'Abspielen'); }
    q(bx, '#dsPvFill').style.width = Math.min(100, pos / len * 100).toFixed(1) + '%';
    const tx = Math.floor(pos + 1e-6) + ' / ' + Math.round(len) + ' s', te = q(bx, '#dsPvT'); if (te.textContent !== tx) te.textContent = tx;
  }
  function pvLive(S) { const V = S.vid, P = S.pv = S.pv || {}; if (P.live) return; P.live = true; S.liveVid = V.el; V.el.muted = true; V.el.loop = false; V.el.onseeked = () => { S.liveN = (S.liveN || 0) + 1; paint(S); }; }
  /* zurück zum Standbild an der Stelle „Start“ (quiet = nur aufräumen, nicht neu greifen) */
  function pvEnd(S, quiet) {
    cancelAnimationFrame(S._pvRaf); const P = S.pv; if (P) { P.playing = false; if (P.live) { P.live = false; const V = S.vid; S.liveVid = null; if (V) { try { V.el.pause(); } catch (e) { /* egal */ } V.el.onseeked = V.onseek; V.busy = false; if (!quiet) vidSeek(S, S.cfg.vs); } } }
    if (cur === S) { paint(S); pvUi(S); }
  }
  function pvTick(S) {
    const P = S.pv; if (cur !== S || !P || !P.playing || !S.vid || S.rec) return; const v = S.vid.el, len = pvLen(S), st = S.cfg.vs; let el = v.currentTime - st;
    if (el >= len - 0.03 || v.ended) { if (S.cfg.vloop) { v.currentTime = st; v.play().catch(() => {}); el = 0; } else { pvEnd(S); return; } }
    S.clk = Math.max(0, el); S.liveN = (S.liveN || 0) + 1; paint(S); S._pvRaf = requestAnimationFrame(() => pvTick(S));
  }
  function pvPlay(S) {
    if (S.rec) return; const m = pvMode(S); const P = S.pv = S.pv || {};
    if (m === 'vid') {
      const v = S.vid.el; pvLive(S);
      if (P.playing) { P.playing = false; cancelAnimationFrame(S._pvRaf); try { v.pause(); } catch (e) { /* egal */ } pvUi(S); return; }
      const len = pvLen(S), el = v.currentTime - S.cfg.vs; if (el >= len - 0.05 || el < -0.05) v.currentTime = S.cfg.vs;
      v.play().then(() => { P.playing = true; pvTick(S); pvUi(S); }, () => toast(S, 'Das Video lässt sich hier nicht abspielen'));
    } else if (m === 'gif') { if (P.gpaused) { P.gpaused = false; S.t0 = performance.now() - (S.clk || 0) * 1000; } else P.gpaused = true; pvUi(S); }
  }
  function pvSeek(S, frac) {
    const m = pvMode(S); if (!m || S.rec) return; const len = pvLen(S); if (!len) return; const t = clamp(frac, 0, 1) * len;
    if (m === 'vid') { const v = S.vid.el; pvLive(S); S.clk = t; v.currentTime = clamp(S.cfg.vs + t, 0, Math.max(0, (v.duration || 0) - 0.05)); }
    else { S.clk = t; S.t0 = performance.now() - t * 1000; paint(S); }
    pvUi(S);
  }
  function vidSeek(S, sec) {
    const V = S.vid; if (!V) return; if (V.busy) { V.pending = sec; return; } V.busy = true; V.el.currentTime = sec;
  }
  const r1 = (x) => Math.round(x * 10) / 10;
  function vidInfo(S) {
    const V = S.vid; if (!V) return 'Zum Aufnehmen das Video noch einmal hochladen – gespeichert ist nur das Standbild.';
    const dur = V.el.duration, c = S.cfg, want = clamp(c.vl, 10, 60), avail = Math.max(0.1, dur - c.vs); const len = c.vloop ? want : Math.min(want, avail);
    return 'Das Video ist ' + r1(dur) + ' s lang. Gespeichert werden ' + r1(len) + ' s' + (c.vloop && avail < want ? ' (mit Wiederholung)' : '') + '.';
  }
  /* Video einhängen: neu hochgeladen (fresh) oder aus dem Speicher der App wiederhergestellt */
  function attachVid(S, f, fresh) {
    if (S.vid) { try { URL.revokeObjectURL(S.vid.url); } catch (e) { /* egal */ } }
    const url = URL.createObjectURL(f); const v = document.createElement('video'); v.muted = true; v.playsInline = true; v.preload = 'auto';
    const V = { el: v, url: url, busy: true, pending: null, skip: !fresh };
    V.onseek = () => { if (cur !== S) return; if (!V.skip) vidGrab(S); V.skip = false; V.busy = false; if (V.pending != null) { const tm = V.pending; V.pending = null; V.busy = true; v.currentTime = tm; } else if (!V.shown) { V.shown = true; controls(S); paint(S); pvUi(S); } };
    v.onerror = () => { if (fresh) toast(S, 'Dieses Video lässt sich hier nicht lesen (am besten MP4 oder WebM)'); };
    v.onloadedmetadata = () => { if (cur !== S) { try { URL.revokeObjectURL(url); } catch (e) { /* egal */ } return; } S.vid = V; if (fresh) { S.imgs.vidName = f.name; S.cfg.vs = 0; v.currentTime = 0.01; } else v.currentTime = Math.max(0.01, +S.cfg.vs || 0); };
    v.onseeked = V.onseek; v.src = url;
  }
  function uploadVid(S) {
    const inp = document.createElement('input'); inp.type = 'file'; inp.accept = 'video/*';
    inp.onchange = () => {
      const f = inp.files && inp.files[0]; if (!f) return; pvEnd(S, true);
      VDB.put('vid', { blob: f, name: f.name }).catch(() => { /* ohne Ablage geht es trotzdem, nur nach dem Schließen nicht mehr */ });
      attachVid(S, f, true);
    };
    inp.click();
  }
  /* Beim Öffnen: gehört zum gespeicherten Standbild noch die Videodatei? Dann wieder einhängen. */
  function restoreVid(S) {
    if (!S.imgs.vid || S.vid) return;
    VDB.get('vid').then((rec) => { if (!rec || !rec.blob || cur !== S || S.vid || !S.imgs.vid) return; if (S.imgs.vidName && rec.name && S.imgs.vidName !== rec.name) return; attachVid(S, rec.blob, false); }).catch(() => { /* egal */ });
  }
  function recUi(S, on, frac, txt) {
    pvUi(S);
    const el = q(S.root, '#dsRec'); if (!el) return; el.style.display = on ? 'flex' : 'none';
    if (on) { q(el, '#dsRecT').textContent = txt; q(el, '#dsRecB').style.width = Math.round(frac * 100) + '%'; }
  }
  /* Nimmt den Ausschnitt in Echtzeit auf (Bild für Bild aus der Zeichen-Funktion) – max. 60 Sekunden */
  function recordVid(S) {
    const V = S.vid; if (!V || S.rec) return; pvEnd(S, true);
    const types = ['video/mp4;codecs=avc1.640028', 'video/mp4;codecs=avc1', 'video/mp4', 'video/webm;codecs=vp9', 'video/webm;codecs=vp8', 'video/webm'];
    const mt = window.MediaRecorder && types.find((x) => MediaRecorder.isTypeSupported(x));
    if (!mt) { toast(S, 'Video-Aufnahme geht hier leider nicht – bitte „Kopieren“ für das Standbild nutzen'); return; }
    const cfg = S.cfg, F = fm(S), v = V.el, dur = v.duration; const start = clamp(cfg.vs, 0, Math.max(0, dur - 0.2)); const want = clamp(cfg.vl, 10, 60);
    const len = cfg.vloop ? want : Math.min(want, dur - start);
    Promise.all(fonts(cfg).map(loadFont)).then(() => {
      if (cur !== S) return; S.ftick = (S.ftick || 0) + 1;
      const out = mkc(F.ex, F.ey), oc = out.getContext('2d'), k = F.ex / F.w, kb = BM[cfg.vb] && BM[cfg.ibm || 'normal'] ? k : k / 2;
      const R = { base: bgBase(S, F, kb, false), cc: mkc(F.w * kb, F.h * kb), L: mkc(F.w * kb, F.h * kb) };
      const mr = new MediaRecorder(out.captureStream(60), { mimeType: mt, videoBitsPerSecond: 12000000 }); const chunks = []; const rec = S.rec = { mr: mr, cancel: false, t0: 0 };
      mr.ondataavailable = (e) => { if (e.data && e.data.size) chunks.push(e.data); };
      const done = () => { try { v.pause(); } catch (e) { /* egal */ } v.onseeked = V.onseek; V.busy = false; vidSeek(S, cfg.vs); };
      mr.onstop = () => {
        S.rec = null; if (cur === S) recUi(S, false); done(); if (rec.cancel) { toast(S, 'Aufnahme abgebrochen'); return; }
        const bl = new Blob(chunks, { type: mt.split(';')[0] }); const name = 'Streamplan ' + S.o.week.key + ' ' + cfg.fmt.replace(':', 'x') + (/mp4/.test(mt) ? '.mp4' : '.webm');
        const fr = new FileReader(); fr.onload = () => { const b64 = String(fr.result).split(',')[1]; if (S.o.onSave) S.o.onSave(name, b64, bl, (m) => toast(S, m)); }; fr.readAsDataURL(bl);
      };
      const frame = () => {
        const cc = R.cc.getContext('2d'); cc.setTransform(1, 0, 0, 1, 0, 0); cc.globalCompositeOperation = 'source-over'; cc.globalAlpha = 1; cc.drawImage(R.base, 0, 0);
        const lc = R.L.getContext('2d'); lc.setTransform(1, 0, 0, 1, 0, 0); lc.clearRect(0, 0, R.L.width, R.L.height); lc.scale(kb, kb); drawLayer(lc, v, F, kb, cfg.vz, cfg.vx, cfg.vy, cfg.vbl);
        blendOnto(R.cc, R.L, cfg.vb, cfg.vo / 100);
        cc.setTransform(kb, 0, 0, kb, 0, 0); cc.fillStyle = 'rgba(8,4,24,' + ((cfg.dmon === false ? 0 : cfg.dim) / 100) + ')'; cc.fillRect(0, 0, F.w, F.h);
        oc.setTransform(1, 0, 0, 1, 0, 0); oc.drawImage(R.cc, 0, 0, out.width, out.height); oc.save(); oc.scale(k, k); drawItems(S, oc, false); oc.restore();
      };
      const stop = () => { try { if (mr.state !== 'inactive') mr.stop(); } catch (e) { /* egal */ } };
      const tick = () => {
        if (cur !== S || rec.cancel) { stop(); return; }
        const el = (performance.now() - rec.t0) / 1000;
        if ((v.ended || v.currentTime >= dur - 0.04) && cfg.vloop) { v.currentTime = start; v.play(); }
        S.clk = el; frame(); const fr2 = Math.min(1, el / len); recUi(S, true, fr2, 'Video wird aufgenommen … ' + Math.round(fr2 * 100) + ' % (Fenster bitte offen lassen)');
        if (el >= len) { stop(); return; }
        requestAnimationFrame(tick);
      };
      V.busy = true; v.onseeked = null; v.muted = true; v.loop = false;
      const go = () => { v.removeEventListener('seeked', go); v.play().then(() => { rec.t0 = performance.now(); mr.start(1000); recUi(S, true, 0, 'Video wird aufgenommen …'); tick(); }, () => { S.rec = null; done(); toast(S, 'Das Video lässt sich nicht abspielen'); }); };
      if (Math.abs(v.currentTime - start) < 0.01) go(); else { v.addEventListener('seeked', go); v.currentTime = start; }
    });
  }
  /* Aufnahme ohne Hintergrund-Video: spielt die GIFs in Echtzeit ab und nimmt Bild für Bild auf (Länge = längstes GIF, höchstens 60 s) */
  function recordGif(S) {
    if (S.rec) return; const types = ['video/mp4;codecs=avc1.640028', 'video/mp4;codecs=avc1', 'video/mp4', 'video/webm;codecs=vp9', 'video/webm;codecs=vp8', 'video/webm'];
    const mt = window.MediaRecorder && types.find((x) => MediaRecorder.isTypeSupported(x));
    if (!mt) { toast(S, 'Video-Aufnahme geht hier leider nicht – bitte „Kopieren“ für das Standbild nutzen'); return; }
    const gs = gifSrcs(S).map((x) => S.gifs[x]).filter((g) => g && g.ok); if (!gs.length) { toast(S, 'Das GIF wird noch geladen – bitte gleich noch einmal'); return; }
    const len = clamp(Math.max.apply(null, gs.map((g) => g.total)), 1, 60), cfg = S.cfg, F = fm(S);
    Promise.all(fonts(cfg).map(loadFont)).then(() => {
      if (cur !== S) return; S.ftick = (S.ftick || 0) + 1;
      const out = mkc(F.ex, F.ey), oc = out.getContext('2d'), k = F.ex / F.w;
      const mr = new MediaRecorder(out.captureStream(60), { mimeType: mt, videoBitsPerSecond: 12000000 }); const chunks = []; const rec = S.rec = { mr: mr, cancel: false, t0: 0 };
      mr.ondataavailable = (e) => { if (e.data && e.data.size) chunks.push(e.data); };
      mr.onstop = () => {
        S.rec = null; if (cur === S) recUi(S, false); if (rec.cancel) { toast(S, 'Aufnahme abgebrochen'); return; }
        const bl = new Blob(chunks, { type: mt.split(';')[0] }), name = 'Streamplan ' + S.o.week.key + ' ' + cfg.fmt.replace(':', 'x') + (/mp4/.test(mt) ? '.mp4' : '.webm');
        const fr = new FileReader(); fr.onload = () => { const b64 = String(fr.result).split(',')[1]; if (S.o.onSave) S.o.onSave(name, b64, bl, (m) => toast(S, m)); }; fr.readAsDataURL(bl);
      };
      const stop = () => { try { if (mr.state !== 'inactive') mr.stop(); } catch (e) { /* egal */ } };
      const tick = () => {
        if (cur !== S || rec.cancel) { stop(); return; }
        const el = (performance.now() - rec.t0) / 1000; S.clk = el;
        oc.setTransform(1, 0, 0, 1, 0, 0); oc.clearRect(0, 0, out.width, out.height); oc.save(); oc.scale(k, k); drawBg(S, oc, F, k, true); drawItems(S, oc, false); oc.restore();
        const fr2 = Math.min(1, el / len); recUi(S, true, fr2, 'Video wird aufgenommen … ' + Math.round(fr2 * 100) + ' % (Fenster bitte offen lassen)');
        if (el >= len) { stop(); return; }
        requestAnimationFrame(tick);
      };
      rec.t0 = performance.now(); mr.start(1000); recUi(S, true, 0, 'Video wird aufgenommen …'); tick();
    });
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
  /* Eigene Bilder: Seitenverhältnis laden, altes Logo übernehmen, hinzufügen / ersetzen / entfernen */
  function mLoadAR(S, cb) {
    const todo = (S.cfg.ml || []).filter((n) => S.imgs['m' + n] && !(S.mAR && S.mAR[n])); S.mAR = S.mAR || {}; if (!todo.length) { cb && cb(); return; }
    let left = todo.length; todo.forEach((n) => { const im = new Image(); const done = () => { if (--left === 0) { ensure(S); paint(S); cb && cb(); } }; im.onload = () => { S.mAR[n] = im.width / Math.max(1, im.height); done(); }; im.onerror = () => { S.mAR[n] = 1; done(); }; im.src = S.imgs['m' + n]; });
  }
  function migrateLogo(S) { /* das frühere einzelne Logo wird zu „Bild“ in der neuen Liste (gleiche Größe, Lage und Ebene) */
    if (!S.imgs.logo) return false; const c = S.cfg, n = (c.mn || 0) + 1, p = 'm' + n; c.mn = n; c.ml = (c.ml || []).concat([n]); Object.assign(c, MD(n)); c[p + 'y'] = c.lgy || 'u'; c[p + 'on'] = c.lgon !== false;
    S.imgs[p] = S.imgs.logo; S.imgs[p + 'Name'] = S.imgs.logoName || 'Logo'; S.mAR = S.mAR || {}; if (S.logoAR) S.mAR[n] = S.logoAR;
    Object.keys(S.B).forEach((fk) => { const B = S.B[fk]; if (B && B.L) { B[p] = B.L; delete B.L; } });
    delete S.imgs.logo; delete S.imgs.logoName; S.o.onImg && S.o.onImg({ logo: null, logoName: null, [p]: S.imgs[p], [p + 'Name']: S.imgs[p + 'Name'] }); return true;
  }
  function upMy(S, n0) {
    const inp = document.createElement('input'); inp.type = 'file'; inp.accept = 'image/*';
    inp.onchange = () => { const f = inp.files && inp.files[0]; if (!f) return; const fr = new FileReader(); fr.onload = () => { const im = new Image(); im.onload = () => {
      const k = Math.min(1, 1800 / Math.max(im.width, im.height)); const cv = document.createElement('canvas'); cv.width = Math.round(im.width * k); cv.height = Math.round(im.height * k); cv.getContext('2d').drawImage(im, 0, 0, cv.width, cv.height);
      let url = cv.toDataURL('image/webp', 0.92); if (url.indexOf('data:image/webp') !== 0) url = cv.toDataURL('image/png');
      const c = S.cfg, n = n0 || (c.mn || 0) + 1, p = 'm' + n; S.mAR = S.mAR || {}; const oW = n0 ? mw(S, n) : 0, oH = n0 ? mh(S, n) : 0; S.mAR[n] = cv.width / cv.height; S.imgs[p] = url; S.imgs[p + 'Name'] = f.name; if (S._mt) delete S._mt[n];
      if (!n0) { c.mn = n; Object.assign(c, MD(n)); c.ml = (c.ml || []).concat([n]); Object.keys(S.B).forEach((fk) => { if (S.B[fk]) delete S.B[fk][p]; }); } else { Object.keys(S.B).forEach((fk) => { const b = S.B[fk] && S.B[fk][p]; if (b) { b.x += (oW - mw(S, n)) / 2; b.y += (oH - mh(S, n)) / 2; } }); }
      ensure(S); S.sel = p; S.o.onImg && S.o.onImg({ [p]: url, [p + 'Name']: f.name }); chg(S);
      const le = q(S.root, '#dsMy_' + n); if (le) le.scrollIntoView({ block: 'nearest' }); }; im.src = fr.result; }; fr.readAsDataURL(f); };
    inp.click();
  }
  function delMy(S, n) {
    const c = S.cfg, p = 'm' + n; c.ml = (c.ml || []).filter((x) => x !== n); delete S.imgs[p]; delete S.imgs[p + 'Name']; if (S._mt) delete S._mt[n]; Object.keys(S.B).forEach((fk) => { if (S.B[fk]) delete S.B[fk][p]; });
    if (S.sel === p) S.sel = null; S.o.onImg && S.o.onImg({ [p]: null, [p + 'Name']: null }); chg(S);
  }
  function upDay(S, dk, kd) {
    kd = kd || 'i'; const mp = kd === 'g' ? 'dbg' : 'dimg', mx = kd === 'g' ? 1400 : 1000;
    const inp = document.createElement('input'); inp.type = 'file'; inp.accept = 'image/*';
    const fin = (url) => { const m = Object.assign({}, S.imgs[mp]); m[dk] = url; S.imgs[mp] = m; pmap(S, kd + '0')[dk] = { x: 0, y: 0, s: 1 }; S.sel = kd + dn(dk); S.o.onImg && S.o.onImg({ [mp]: m }); chg(S); };
    inp.onchange = () => { const f = inp.files && inp.files[0]; if (!f) return; const fr = new FileReader(); fr.onload = () => {
      if (/gif$/i.test(f.type) || /\.gif$/i.test(f.name)) { if (f.size > 15 * 1024 * 1024) { toast(S, 'Das GIF ist zu groß (höchstens 15 MB)'); return; } fin(String(fr.result)); return; }
      const im = new Image(); im.onload = () => {
        const k = Math.min(1, mx / Math.max(im.width, im.height)); const cv = document.createElement('canvas'); cv.width = Math.round(im.width * k); cv.height = Math.round(im.height * k); cv.getContext('2d').drawImage(im, 0, 0, cv.width, cv.height);
        let url = cv.toDataURL('image/webp', 0.92); if (url.indexOf('data:image/webp') !== 0) url = cv.toDataURL('image/png'); fin(url); }; im.src = fr.result; }; fr.readAsDataURL(f); };
    inp.click();
  }
  function render(S, mode) {
    Promise.all(fonts(S.cfg).map(loadFont)).then(() => {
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
  const inpCss = 'padding:7px 10px;border-radius:10px;border:1px solid rgba(255,255,255,.14);background:var(--bg1);color:#fff;font-size:13px;font-family:inherit;box-sizing:border-box';
  const btnCss = 'padding:7px 12px;border-radius:10px;border:0;background:var(--btn);color:#fff;font-size:13px;font-weight:600;cursor:pointer;font-family:inherit';
  /* Ein Raster für alles: links die Beschriftung, rechts das Bedienelement – in jedem Abschnitt an derselben Stelle.
     Mehrere Werte in einer Zeile (Farbe, Größe …) werden zu eigenen Zeilen darunter. Abschnitte werden zu Karten. */
  const HDEND = '\u0007', SEC = '\u0001', CTL0 = '\u0002', CTL1 = '\u0003', FULL = '\u0004', SEP = '\u0006';
  const LBL = 'font-size:13.5px;font-weight:600;color:#ffffff';
  const R1 = (l, c, o) => { o = o || {}; return '<div' + (o.tip ? ' title="' + String(o.tip).replace(/"/g, '&quot;') + '"' : '') + ' style="display:flex;align-items:center;gap:' + (o.wide ? 10 : 16) + 'px;min-height:44px' + (o.sub ? ';padding-left:14px' : '') + '"><div style="' + (o.wide ? 'flex:1 0 auto' : 'flex:1;min-width:0') + ';display:flex;flex-direction:column;gap:2px"><span style="' + (o.sub ? 'font-size:13px;font-weight:500;color:var(--mut,#9d98c9)' : LBL) + (o.wide ? ';white-space:nowrap' : '') + '">' + l + '</span>' + (o.hint ? '<span style="font-size:12px;color:var(--mut,#9d98c9);line-height:1.4">' + o.hint + '</span>' : '') + '</div><div class="' + (o.wide ? 'dsw' : '') + '" style="' + (o.wide ? 'flex:0 1 auto;min-width:0' : 'flex:none') + ';max-width:' + (o.wide ? 'none' : '62%') + ';display:flex;align-items:center;justify-content:flex-end;flex-wrap:wrap;gap:8px">' + c + '</div></div>'; };
  const RF = (l, c, hint) => '<div style="display:flex;flex-direction:column;gap:10px;padding:6px 0 4px">' + (l ? '<div style="display:flex;flex-direction:column;gap:2px"><span style="' + LBL + '">' + l + '</span>' + (hint ? '<span style="font-size:12px;color:var(--mut,#9d98c9);line-height:1.4">' + hint + '</span>' : '') + '</div>' : '') + c + '</div>';
  const CTLRE = /\u0002([\s\S]*?)\u0006([\s\S]*?)\u0006([\s\S]*?)\u0003/g;
  const ctlRows = (t) => String(t).replace(CTLRE, (m, l, c, tip) => R1(l, c, { sub: true, tip: tip }));
  const HINTRE = /<span style="font-size:11\.5px;color:var(--mut,#9d98c9);align-self:center">([\s\S]*?)<\/span>/g;
  function ln(l, c) {
    c = String(c); let hint = '';
    c = c.replace(HINTRE, (m, t) => { hint += (hint ? ' ' : '') + t; return ''; });
    let full = '';
    if (c.charAt(0) === FULL) { const m = c.indexOf(CTL0); full = m < 0 ? c.slice(1) : c.slice(1, m); c = m < 0 ? '' : c.slice(m); }
    if (full) return RF(l, full, hint) + ctlRows(c);
    const ctls = c.match(/\u0002[\s\S]*?\u0003/g) || [];
    const lead = c.replace(/\u0002[\s\S]*?\u0003/g, '').trim();
    if (!ctls.length) return R1(l, lead, { hint: hint });
    if (lead) return R1(l, lead, { hint: hint }) + ctlRows(ctls.join(''));
    if (ctls.length === 1) { const m = new RegExp(CTLRE.source).exec(ctls[0]); return R1(l, m[2], { tip: m[3], hint: hint }); }
    return '<span style="font-size:12.5px;font-weight:700;color:var(--mut,#9d98c9);padding:12px 0 2px">' + l + '</span>' + ctlRows(ctls.join(''));
  }
  const row = ln;
  const sec = (t0) => secT(t0);
  const cardify = (h, S) => { const p = String(h).split(SEC); return ctlRows(p[0]) + p.slice(1).map((x) => { const e = x.indexOf(HDEND), hd0 = e < 0 ? '' : x.slice(0, e), body = e < 0 ? x : x.slice(e + 1), m = /data-hd="([^"]*)"/.exec(hd0), off = !!(m && S && S.col && S.col[S.tab + ':' + m[1]]), hd = off ? hd0.replace('rotate(0deg)', 'rotate(-90deg)') : hd0;
    return '<div style="background:var(--bg0);border-radius:16px;padding:14px 14px 16px;display:flex;flex-direction:column">' + hd + (off ? '' : '<div style="display:flex;flex-direction:column;gap:4px;margin-top:12px;padding:0 6px">' + ctlRows(body) + '</div>') + '</div>'; }).join(''); };
  /* Schalter (wie in den Einstellungen) und Power-Symbol für ganze Abschnitte */
  const tg = (attrs, on) => '<span role="switch" aria-checked="' + (on ? 'true' : 'false') + '" ' + attrs + ' style="position:relative;width:46px;height:26px;border-radius:999px;flex:none;cursor:pointer;display:inline-block;background:' + (on ? 'var(--hl,#ff0082)' : '#43356f') + '"><span style="position:absolute;top:3px;left:' + (on ? '23px' : '3px') + ';width:20px;height:20px;border-radius:50%;background:#fff;transition:left .15s"></span></span>';
  const pwA = (attrs, on) => '<span role="switch" aria-checked="' + (on ? 'true' : 'false') + '" ' + attrs + ' title="' + (on ? 'Ausblenden' : 'Einblenden') + '" style="width:30px;height:30px;border-radius:9px;flex:none;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;background:' + (on ? 'var(--hl,#ff0082)' : 'var(--btn)') + ';color:' + (on ? 'var(--qi,#ffffff)' : '#9d98c9') + '"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M12 3v8"/><path d="M6.3 6.8a8 8 0 1 0 11.4 0"/></svg></span>';
  const pw = (key, on) => pwA('data-fl="' + key + '" data-v="' + (on ? '0' : '1') + '"', on);
  const secP = (t0, key, on) => secT(t0, false, pw(key, !!on));
  /* Überschrift eines Abschnitts: eigener Balken, rechts Ein-/Ausklappen und (je nach Abschnitt) Power-Knopf */
  const secT = (t0, first, right) => SEC + '<div data-hd="' + t0 + '" style="display:flex;align-items:center;gap:8px;background:var(--bg1);border-radius:12px;padding:7px 8px 7px 14px;min-height:44px"><span style="flex:1;min-width:0;font-size:15px;font-weight:800;color:#ffffff">' + t0 + '</span><span data-act="col" data-t="' + t0 + '" title="Ein- oder ausklappen" style="width:30px;height:30px;border-radius:9px;flex:none;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;background:var(--btn);color:var(--mut,#9d98c9)"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="transform:rotate(0deg);transition:transform .15s;pointer-events:none"><path d="M6 9l6 6 6-6"/></svg></span>' + (right || '') + '</div>' + HDEND;

  const note = (t0) => '<span style="font-size:12px;color:var(--mut,#9d98c9);line-height:1.5;padding:2px 0 6px">' + t0 + '</span>';
  const sel = (id, opts, v) => '<select id="' + id + '" style="' + inpCss + ';width:200px">' + opts.map((o) => { const a = Array.isArray(o) ? o : [o, o]; return '<option value="' + a[0] + '"' + (a[0] === v ? ' selected' : '') + '>' + a[1] + '</option>'; }).join('') + '</select>';
  /* Zahlenfeld mit Pfeilen hoch/runter (statt Regler) */
  /* Zahlenfeld: Einheit steht direkt hinter dem Wert im Feld, das Feld sitzt so immer ganz rechts */
  const UNIT_W = { '%': 22, '°': 14, 'px': 24, 's': 14 };
  const numF = (idAttr, mn, mx, st, v, u, dis) => '<span style="position:relative;display:inline-flex;align-items:center;flex:none"><input type="number" ' + idAttr + ' min="' + mn + '" max="' + mx + '" step="' + (st || 1) + '" value="' + v + '"' + (dis ? ' disabled' : '') + ' style="' + inpCss + ';width:92px;text-align:right;padding-right:' + (u ? 12 + (UNIT_W[u] || 18) : 10) + 'px">' + (u ? '<span style="position:absolute;right:11px;top:50%;transform:translateY(-50%);font-size:13px;color:var(--mut,#9d98c9);pointer-events:none">' + u + '</span>' : '') + '</span>';
  const num = (id, mn, mx, v, u, st, dis) => numF('id="' + id + '"', mn, mx, st, v, u, dis);

  const inl = (l, c) => CTL0 + l + SEP + c + SEP + CTL1;
  const chk = (attr, on, label) => '<label style="display:inline-flex;align-items:center;gap:8px;font-size:13px;cursor:pointer;white-space:nowrap"><input type="checkbox" ' + attr + (on ? ' checked' : '') + ' style="width:16px;height:16px;accent-color:var(--hl,#ff0082);cursor:pointer">' + label + '</label>';
  const RING = '0 0 0 2px var(--bg0),0 0 0 4px #fff';
  /* Farbkachel mit eigenem Farbwähler (Hex-Code) */
  /* Farbwähler: eine Kachel in der aktuellen Farbe, Klick öffnet den Farbwähler (mit Hex-Code) */
  const CHK = 'repeating-conic-gradient(#8f8bad 0 25%,#f2f1fa 0 50%) 0 0/8px 8px';
  const ctile = (S, key) => { const v = S.cfg[key], pc = Math.round(alphaOf(v) * 100); return '<label title="' + v + ' · Deckkraft ' + pc + ' %" style="position:relative;width:44px;height:28px;border-radius:9px;flex:none;cursor:pointer;display:block;overflow:hidden;border:1px solid rgba(255,255,255,.34);box-sizing:border-box;background:' + CHK + '"><span style="position:absolute;inset:0;background:' + v + '"></span><input type="color" id="dsCol_' + key + '" data-a="' + pc + '" value="' + hex6(v) + '" style="position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:pointer;border:0;padding:0"></label>'; };

  /* Eingerahmte Schalter (wie Lokal/Twitch im Content Creator) */
  const FR = 'display:inline-flex;gap:2px;padding:3px;border-radius:12px;background:var(--bg1);border:0;flex:none';
  const fb = (on, extra) => 'display:inline-flex;align-items:center;justify-content:center;min-width:28px;height:28px;box-sizing:border-box;padding:0 10px;border-radius:9px;cursor:pointer;font-size:12.5px;font-weight:700;user-select:none;' + (on ? 'background:var(--hl,#ff0082);color:var(--qi,#fff)' : 'color:var(--mut,#9d98c9)') + (extra ? ';' + extra : '');
  const seg = (items, cur0, attr) => '<div style="' + FR + '">' + items.map((a) => '<span data-' + attr + '="' + a[0] + '" style="' + fb(cur0 === a[0]) + '">' + a[1] + '</span>').join('') + '</div>';
  const stBtn = (key, label, on, extra, tip) => '<span data-st="' + key + '" title="' + tip + '" style="' + fb(on, 'padding:0;width:28px;font-size:14px;' + extra) + '">' + label + '</span>';
  /* Format-Knöpfe wie in Photoshop: Fett, Kursiv, GROSS, Kapitälchen, Hoch-, Tiefgestellt, Unterstrichen, Durchgestrichen */
  const styBtns = (S, kd) => { const c = S.cfg, T = (t, st) => '<span style="' + (st || '') + '">' + t + '</span>';
    return '<div style="' + FR + '">' + stBtn(kd + 'B', T('T', 'font-weight:900;-webkit-text-stroke:.6px currentColor'), !!c[kd + 'B'], '', 'Fett (verdickt die Schrift zusätzlich zur Schriftdicke)') + stBtn(kd + 'i', 'T', !!c[kd + 'i'], 'font-style:italic;font-family:Georgia,serif', 'Kursiv')
      + stBtn(kd + 'x', 'TT', !!c[kd + 'x'], 'font-size:12px;letter-spacing:-.03em', 'Alles GROSS schreiben') + stBtn(kd + 'K', 'T' + T('T', 'font-size:9.5px'), !!c[kd + 'K'], '', 'Kapitälchen – Kleinbuchstaben als kleine Großbuchstaben')
      + stBtn(kd + 'H', 'T' + T('1', 'font-size:9px;vertical-align:super;line-height:0'), !!c[kd + 'H'], '', 'Hochgestellt') + stBtn(kd + 'T', 'T' + T('1', 'font-size:9px;vertical-align:sub;line-height:0'), !!c[kd + 'T'], '', 'Tiefgestellt')
      + stBtn(kd + 'u', 'T', !!c[kd + 'u'], 'text-decoration:underline', 'Unterstrichen') + stBtn(kd + 'D', 'T', !!c[kd + 'D'], 'text-decoration:line-through', 'Durchgestrichen') + '</div>'; };
  const WL = [[100, 'Haarfein'], [200, 'Extradünn'], [300, 'Dünn'], [400, 'Normal'], [500, 'Mittel'], [600, 'Halbfett'], [700, 'Fett'], [800, 'Extrafett'], [900, 'Schwarz']];
  const wSel = (S, kd) => { const av = weightsOf(S.cfg[FK2[kd][0]]), v0 = wOf(S, kd); let v = av[0]; av.forEach((w) => { if (Math.abs(w - v0) < Math.abs(v - v0)) v = w; }); return '<select id="dsW_' + kd + '" title="Schriftdicke – es gibt nur die Stufen, die die Schrift hat" style="' + inpCss + ';width:114px">' + WL.filter((w) => av.indexOf(w[0]) >= 0).map((w) => '<option value="' + w[0] + '"' + (w[0] === v ? ' selected' : '') + '>' + w[0] + ' · ' + w[1] + '</option>').join('') + '</select>'; };

  const segV = (key, items, cur) => '<div style="' + FR + '">' + items.map((a) => '<span data-sw="' + key + '" data-v="' + a[0] + '" style="' + fb(cur === a[0]) + '">' + a[1] + '</span>').join('') + '</div>';
  const segF = (key, on) => tg('data-fl="' + key + '" data-v="' + (on ? '0' : '1') + '"', !!on);

  const alBtns = (cur0, key) => '<div style="' + FR + '">' + [['left', 'M3 5h14M3 9h9M3 13h12', 'Linksbündig'], ['center', 'M3 5h14M6 9h8M4 13h12', 'Zentriert'], ['right', 'M3 5h14M8 9h9M5 13h12', 'Rechtsbündig']].map((a) => '<span data-al="' + a[0] + '" data-ak="' + (key || 'hal') + '" title="' + a[2] + '" style="' + fb(cur0 === a[0], 'padding:0;width:28px') + '"><svg width="16" height="14" viewBox="0 0 20 18" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"><path d="' + a[1] + '"/></svg></span>').join('') + '</div>';
  /* Formen-Kacheln: nur das Formbild (1:1), der Name erscheint beim Darüberfahren; 13 pro Zeile (26 Formen = 2 volle Zeilen) */
  const NSH = 13;
  const shapeTile = (attr, x, on, i, fh) => '<span class="dsTile' + (i % NSH < 3 ? ' dsTL' : i % NSH > NSH - 4 ? ' dsTR' : '') + '" data-tip="' + x[1] + '" data-' + attr + '="' + x[0] + '" style="cursor:pointer;' + (fh ? 'min-height:0' : 'aspect-ratio:1/1') + ';min-width:0;box-sizing:border-box;display:flex;align-items:center;justify-content:center;padding:4px;border-radius:10px;background:' + (on ? 'var(--hl,#ff0082)' : 'var(--bg1)') + '"><img src="' + shapeThumb(x[0]) + '" style="width:84%;height:auto;pointer-events:none" alt="' + x[1] + '"></span>';
  const shGrid = (attr, cur0, fh) => '<div style="display:grid;grid-template-columns:repeat(' + NSH + ',minmax(0,1fr));' + (fh ? 'grid-template-rows:repeat(' + Math.ceil(SHAPES.length / NSH) + ',minmax(0,1fr));height:200px;' : '') + 'gap:6px">' + SHAPES.map((x, i) => shapeTile(attr, x, cur0 === x[0], i, fh)).join('') + '</div>';
  const shapeTiles = (attr, cur0) => FULL + shGrid(attr, cur0);
  const shapeSq = (attr, cur0) => '<div style="padding-bottom:6px">' + shGrid(attr, cur0, true) + '</div>';
  const mn2 = (l, c) => '<span style="display:inline-flex;align-items:center;gap:6px"><span' + (/type="number"/.test(c) ? ' class="dsSc" data-sc="1" title="Zum Ändern gedrückt halten und die Maus bewegen"' : '') + ' style="font-size:12.5px;color:var(--mut,#9d98c9)">' + l + '</span>' + c + '</span>';
  const btnS = btnCss.replace('padding:7px 12px', 'padding:9px 12px');
  const mini = (l, c) => '<div style="display:flex;align-items:center;gap:8px;min-width:0"><span style="width:62px;flex:none;font-size:12.5px;color:var(--mut,#9d98c9)">' + l + '</span>' + c + '</div>';
  function selF(id, v) {
    const g = GF.slice().sort((a, b2) => a.localeCompare(b2)); const has = SYSF.indexOf(v) >= 0 || g.indexOf(v) >= 0; const o = (f) => '<option' + (f === v ? ' selected' : '') + '>' + f + '</option>';
    return '<select id="' + id + '" style="' + inpCss + ';width:136px">' + (has ? '' : o(v)) + '<optgroup label="Auf dem PC">' + SYSF.map(o).join('') + '</optgroup><optgroup label="Google Fonts">' + g.map(o).join('') + '</optgroup></select>';
  }
  function blendSel(id, v) {
    const G = [['Normal', [['normal', 'Normal']]], ['Abdunkeln', [['darken', 'Abdunkeln'], ['multiply', 'Multiplizieren'], ['color-burn', 'Farbig nachbelichten'], ['linear-burn', 'Linear nachbelichten'], ['darker-color', 'Dunklere Farbe']]], ['Aufhellen', [['lighten', 'Aufhellen'], ['screen', 'Negativ multiplizieren'], ['color-dodge', 'Farbig abwedeln'], ['linear-dodge', 'Linear abwedeln (Add.)'], ['lighter-color', 'Hellere Farbe']]], ['Kontrast', [['overlay', 'Ineinanderkopieren'], ['soft-light', 'Weiches Licht'], ['hard-light', 'Hartes Licht'], ['vivid-light', 'Strahlendes Licht'], ['linear-light', 'Lineares Licht'], ['pin-light', 'Lichtpunkt'], ['hard-mix', 'Hart mischen']]], ['Differenz', [['difference', 'Differenz'], ['exclusion', 'Ausschluss'], ['subtract', 'Subtrahieren'], ['divide', 'Dividieren']]], ['Farbe', [['hue', 'Farbton'], ['saturation', 'Sättigung'], ['color', 'Farbe'], ['luminosity', 'Luminanz']]]];
    return '<select id="' + id + '" style="' + inpCss + ';width:210px">' + G.map((g) => '<optgroup label="' + g[0] + '">' + g[1].map((o) => '<option value="' + o[0] + '"' + (o[0] === v ? ' selected' : '') + '>' + o[1] + '</option>').join('') + '</optgroup>').join('') + '</select>';
  }
  const ni = (l, S, key, mn, mx, st, tip) => { let u = ''; const m = /^(.*\S)\s+(%|px|s|°)$/.exec(l); if (m) { l = m[1]; u = m[2]; } else if (/^(Winkel|Drehung)$/.test(l)) u = '°'; else if (l === 'Deckkraft') u = '%'; return CTL0 + l + SEP + numF('id="dsN_' + key + '"', mn, mx, st, S.cfg[key], u) + SEP + (tip || '') + CTL1; };

  const ci = (l, S, key, tip) => CTL0 + l + SEP + ctile(S, key) + SEP + (tip || '') + CTL1;
  const FONTID = { h: 'dsHf', z: 'dsZf', b: 'dsBf', t: 'dsTf', c: 'dsCf', n: 'dsNf', f: 'dsFf' }, FONTK = { h: 'hf', z: 'zf', b: 'bf', t: 'tf', c: 'cf', n: 'nf', f: 'ff' }, COLK = { h: 'hc', z: 'zc', b: 'tt', t: 'tc', c: 'cc', n: 'nc', f: 'fc' }, SZK = { h: 'hz', z: 'zz', b: 'bz', t: 'tz', c: 'cz', n: 'nz', f: 'fz' };
  /* Ein Text-Element: Kopfzeile mit An/Aus-Schalter, dann Schrift, Stil (Farbe, Größe), Format (kursiv/unterstrichen/GROSS + Ausrichtung), Kontur, Versatz, Schatten – bei allen gleich */
  const ONK = { h: 'hon', z: 'zon', b: 'bon', t: 'ton', c: 'con', n: 'non', f: 'fon' };
  /* Zahlenfelder in einer Zeile: pr(S, 'Position', [['X', 'cpx', -200, 200, 1, 'px'], ['Y', 'cpy', -60, 60]]) – Beschriftung, Schlüssel, Min, Max, Schritt, Einheit */
  const pr = (S, label, items, o) => R1(label, items.map((a) => bgPair(a[0] + ':', num('dsN_' + a[1], a[2], a[3], S.cfg[a[1]], a[5] || '', a[4]))).join(''), Object.assign({ wide: true }, o || {}));
  function txtBlock(S, p, title, o) {
    o = o || {}; const c = S.cfg, F = FX[p], on = c[ONK[p]] !== false && !(p === 'z' && c.ds === 'none');
    let h = secP(title, ONK[p], on);
    if (!on) return h;
    h += (o.extra || '');
    const sz = o.sz || [['Größe', SZK[p], o.mn || 8, o.mx || 30, 1]];
    h += R1('Schrift', selF(FONTID[p], c[FONTK[p]]) + wSel(S, p) + sz.map((a) => bgPair(a[0] + ':', num('dsN_' + a[1], a[2], a[3], c[a[1]], 'px', a[4]))).join(''), { wide: true });
    h += R1('Format', bgPair('Farbe:', ctile(S, COLK[p])) + styBtns(S, p) + (o.al ? alBtns(c[o.al], o.al) : ''), { wide: true });
    h += R1('Kontur', bgPair('Farbe:', ctile(S, F.kc)) + bgPair('Stärke:', num('dsN_' + F.k, 0, 12, c[F.k], 'px')), { wide: true });
    h += R1('Versatz', (c[F.v] ? bgPair('Farbe:', ctile(S, F.vc)) + bgPair('Länge:', num('dsN_' + F.vl, 0, 40, c[F.vl], 'px', 0.5)) + bgPair('Winkel:', num('dsN_' + F.va, 0, 360, c[F.va], '°', 5)) : '') + segF(F.v, c[F.v]), { wide: true, tip: 'Eine Kopie des Textes, um die Länge in die Richtung verschoben (0° = nach rechts, 90° = nach unten)' });
    h += R1('Schatten', (c[F.sh] ? bgPair('Farbe:', ctile(S, F.sc)) + bgPair('Abstand:', num('dsN_' + F.sd, 0, 20, c[F.sd], 'px')) + bgPair('Weichheit:', num('dsN_' + F.sb, 0, 30, c[F.sb], 'px')) + bgPair('Winkel:', num('dsN_' + F.sa, 0, 360, c[F.sa], '°', 5)) : '') + segF(F.sh, c[F.sh]), { wide: true, tip: '0° = nach rechts, 90° = nach unten' });
    h += R1('Glow', (c[p + 'gw'] ? bgPair('Farbe:', ctile(S, p + 'gc')) + bgPair('Weichheit:', num('dsN_' + p + 'gb', 0, 40, c[p + 'gb'], 'px')) + bgPair('Stärke:', num('dsN_' + p + 'go', 0, 100, c[p + 'go'], '%')) : '') + segF(p + 'gw', c[p + 'gw']), { wide: true, tip: 'Weicher Schein in einer Farbe rund um den Text' });
    return h + (o.post || '');
  }
  /* ---------- Streams von Hand ändern (gilt nur im Bild, bei Twitch ändert sich nichts) ----------
     Je Woche und Tag: Änderungen an den Twitch-Streams (e: Uhrzeit, Titel, Kategorie) und zusätzliche Zeilen (x). S.od = Originaldaten, S.o.days = was gezeichnet wird. */
  const ovWeek = (S, mk0) => { const k = (S.o.week || {}).key || '', O = S.cfg.ov = S.cfg.ov || {}; if (mk0) O[k] = O[k] || { e: {}, x: {} }; const w = O[k]; if (w && mk0) { w.e = w.e || {}; w.x = w.x || {}; } return w || { e: {}, x: {} }; };
  const segTime0 = (g) => (g.open ? 'ab ' : '') + (g.time || '');
  function applyOv(S) {
    const W = ovWeek(S, false), E = W.e || {}, X = W.x || {};
    S.o.days = S.od.map((d, n) => { const ed = E[n] || {}, xs = X[n] || [];
      const segs = (d.segs || []).map((g, i) => { const e = ed[i]; if (!e) return g; const r = Object.assign({}, g); if (e.time != null) { r.time = e.time; r.open = false; } if (e.title != null) r.title = e.title; if (e.cat != null) { r.cat = e.cat; if (e.cat !== g.cat) r.img = ''; } return r; })
        .concat(xs.map((x) => ({ time: x.time || '', open: false, title: x.title || '', cat: x.cat || '', img: '', cont: false })));
      return Object.assign({}, d, { segs: segs }); });
  }
  function ovInput(S, t) {
    const m = /^dsO([vx])_(\d+)_(\d+)_([tnc])$/.exec(t.id); if (!m) return; const n = +m[2], i = +m[3], f = { t: 'time', n: 'title', c: 'cat' }[m[4]], W = ovWeek(S, true);
    if (m[1] === 'x') { const L = (W.x[n] = W.x[n] || []); if (L[i]) L[i][f] = t.value; }
    else { const g = ((S.od[n] || {}).segs || [])[i]; if (!g) return; const orig = { time: segTime0(g), title: g.title || '', cat: g.cat || '' }; const e = (W.e[n] = W.e[n] || {}); const r = (e[i] = e[i] || {});
      if (t.value === orig[f]) delete r[f]; else r[f] = t.value; if (!Object.keys(r).length) delete e[i]; if (!Object.keys(e).length) delete W.e[n];
      const reset = q(S.root, '[data-act=ovrst][data-n="' + n + '"][data-i="' + i + '"]'); if (reset) reset.style.display = r && Object.keys(r).length ? 'inline-flex' : 'none';
      t.style.borderColor = r[f] != null ? 'var(--hl,#ff0082)' : ''; }
    applyOv(S);
  }
  function ovAct(S, a, n, i) {
    const before = DK.filter((k) => hidden(S, k)); const W = ovWeek(S, true);
    if (a === 'oxadd') { const L = (W.x[n] = W.x[n] || []); L.push({ time: '', title: '', cat: '' }); }
    else if (a === 'oxdel') { const L = W.x[n] || []; L.splice(i, 1); if (!L.length) delete W.x[n]; }
    else if (a === 'ovrst') { if (W.e[n]) { delete W.e[n][i]; if (!Object.keys(W.e[n]).length) delete W.e[n]; } }
    applyOv(S); relayoutHidden(S, before); chg(S);
  }
  function dayRows(S) {
    const c = S.cfg, hd = c.hid || {}, W = ovWeek(S, false), E = W.e || {}, X = W.x || {};
    const fld = (id, v, ph, w, mod, tip) => '<input id="' + id + '" value="' + String(v).replace(/&/g, '&amp;').replace(/"/g, '&quot;') + '" placeholder="' + ph + '" maxlength="120"' + (tip ? ' title="' + String(tip).replace(/&/g, '&amp;').replace(/"/g, '&quot;') + '"' : '') + ' style="' + inpCss + ';' + w + (mod ? ';border-color:var(--hl,#ff0082)' : '') + '">';
    const head = '<div style="display:flex;gap:6px;padding:0 0 2px;font-size:11px;font-weight:700;color:var(--mut,#9d98c9)"><span style="width:86px;flex:none">Uhrzeit</span><span style="flex:1;min-width:0">Titel</span><span style="flex:1;min-width:0">Kategorie</span><span style="width:26px;flex:none"></span></div>';
    return S.od.map((d, n) => {
      const segs = d.segs || [], xs = X[n] || [], ed = E[n] || {};
      let h = '<div style="padding:12px 14px 10px;margin-top:8px;border-radius:12px;background:var(--bg1)"><div style="display:flex;align-items:center;gap:10px;margin-bottom:6px">' + chk('data-hd="d' + n + '"', !hd['d' + n], '<b style="font-size:13px">' + d.name + ' ' + d.d + '.' + d.m + '.</b>') + (!segs.length && !xs.length ? '<span style="font-size:12px;color:var(--mut,#9d98c9)">kein Stream bei Twitch</span>' : '') + '</div>';
      segs.forEach((g, i) => { const e = ed[i] || {}, mod = Object.keys(e).length > 0;
        h += '<div style="display:flex;gap:6px;margin-top:5px;align-items:center">' + fld('dsOv_' + n + '_' + i + '_t', e.time != null ? e.time : segTime0(g), 'Uhrzeit', 'width:86px;flex:none', e.time != null, e.time != null ? 'Twitch: ' + segTime0(g) : '')
          + fld('dsOv_' + n + '_' + i + '_n', e.title != null ? e.title : (g.title || ''), 'Titel', 'flex:1;min-width:0;width:auto', e.title != null, e.title != null ? 'Twitch: ' + (g.title || '') : '')
          + fld('dsOv_' + n + '_' + i + '_c', e.cat != null ? e.cat : (g.cat || ''), 'Kategorie', 'flex:1;min-width:0;width:auto', e.cat != null, e.cat != null ? 'Twitch: ' + (g.cat || '') : '')
          + '<span data-act="ovrst" data-n="' + n + '" data-i="' + i + '" title="Zurück auf die Werte von Twitch" style="width:26px;height:26px;flex:none;display:' + (mod ? 'inline-flex' : 'none') + ';align-items:center;justify-content:center;border-radius:8px;cursor:pointer;color:var(--mut,#9d98c9);background:var(--btn)">↺</span></div>'; });
      xs.forEach((x, j) => { h += '<div style="display:flex;gap:6px;margin-top:5px;align-items:center">' + fld('dsOx_' + n + '_' + j + '_t', x.time || '', 'Uhrzeit', 'width:86px;flex:none') + fld('dsOx_' + n + '_' + j + '_n', x.title || '', 'Titel', 'flex:1;min-width:0;width:auto') + fld('dsOx_' + n + '_' + j + '_c', x.cat || '', 'Kategorie', 'flex:1;min-width:0;width:auto')
        + '<span data-act="oxdel" data-n="' + n + '" data-i="' + j + '" title="Diese Zeile entfernen" style="width:26px;height:26px;flex:none;display:inline-flex;align-items:center;justify-content:center;border-radius:8px;cursor:pointer;color:#ffc2cd;background:rgba(255,80,110,.12)">✕</span></div>'; });
      return h + '<span data-act="oxadd" data-n="' + n + '" title="Eine weitere Zeile für diesen Tag (z. B. eine Kategorie, die es bei Twitch nicht gibt)" style="display:inline-block;margin-top:7px;padding:4px 12px;border:1.5px dashed rgba(255,255,255,.3);border-radius:9px;font-size:12.5px;font-weight:600;color:var(--mut,#9d98c9);cursor:pointer">＋ Stream</span></div>'; }).join('') ;
  }
  /* ---------- Eigene Texte ----------
     Jeder eigene Text hat einen eigenen Satz Einstellungen mit dem Vorsatz „u<N>“ (u1t = Text, u1f = Schrift, u1c = Farbe, u1z = Größe, u1k = Kontur …),
     genau wie die festen Texte, und ist ein frei verschiebbares Element im Bild (Schlüssel „x<N>“): ziehen, drehen, Größe über die Ecken. */
  function regU(n) { const p = 'u' + n; FX[p] = { k: p + 'k', kc: p + 'kc', v: p + 'v', vl: p + 'vl', vc: p + 'vc', va: p + 'va', sh: p + 'sh', sc: p + 'sc', sd: p + 'sd', sb: p + 'sb', sa: p + 'sa' };
    FK2[p] = [p + 'f', 700]; FONTID[p] = 'dsUf_' + n; FONTK[p] = p + 'f'; COLK[p] = p + 'c'; SZK[p] = p + 'z'; ONK[p] = p + 'on'; }
  function regAll(S) { (S.cfg.xl || []).forEach(regU); }
  const xLines = (S, n) => String(S.cfg['u' + n + 't'] == null ? '' : S.cfg['u' + n + 't']).split(/\r?\n/).slice(0, 8);
  function xDim(S, n) {
    regU(n); const p = 'u' + n, c = S.cfg, z = +c[p + 'z'] || 18, ctx = mctx(S); ctx.font = fnt(S, p, z); const pitch = Math.round(z * 1.2); const L = xLines(S, n).map((l) => txU(S, p, l));
    const w = Math.max(8, Math.ceil(Math.max.apply(null, L.map((l) => ctx.measureText(l).width)))); return { w: w + 12, h: Math.max(1, L.length) * pitch + 8, pitch: pitch, L: L, z: z };
  }
  function placeM(S) { const B = bset(S), F = fm(S); (S.cfg.ml || []).forEach((n, i) => { const k = 'm' + n; if (B[k] || !S.imgs[k] || !(S.mAR && S.mAR[n])) return; B[k] = { x: (360 - mw(S, n)) / 2, y: (F.h - mh(S, n)) / 2 + (i % 6) * 20, r: 0, s: S.mNew || 1.8 }; }); }
  function placeX(S) { const B = bset(S), F = fm(S); (S.cfg.xl || []).forEach((n, i) => { const k = 'x' + n; if (B[k]) return; const D = xDim(S, n); B[k] = { x: (360 - D.w) / 2, y: (F.h - D.h) / 2 + (i % 8) * 30, r: 0, s: 1 }; }); }
  function drawCustom(S, c, n) {
    const p = 'u' + n, cfg = S.cfg, D = xDim(S, n), al = cfg[p + 'al'] || 'center', x = al === 'left' ? 6 : al === 'right' ? D.w - 6 : D.w / 2;
    c.font = fnt(S, p, D.z); c.textAlign = al; c.textBaseline = 'alphabetic';
    D.L.forEach((raw, i) => { const y = 4 + i * D.pitch + D.pitch / 2 + D.z * 0.33; fx(S, c, p, raw, x, y, cfg[p + 'c']) });
    c.textAlign = 'left';
  }
  function xAdd(S) {
    const n = (S.cfg.un || 0) + 1, p = 'u' + n, c = S.cfg; regU(n); const font = c.hf || 'Montserrat';
    Object.assign(c, { un: n, [p + 't']: 'Neuer Text', [p + 'on']: true, [p + 'f']: font, ['w' + p]: 800, [p + 'c']: '#ffffff', [p + 'z']: 22, [p + 'i']: false, [p + 'u']: false, [p + 'x']: false, [p + 'al']: 'center', [p + 'y']: 'o',
      [p + 'k']: 0, [p + 'kc']: '#0c0720', [p + 'v']: false, [p + 'vc']: '#0c0720', [p + 'va']: 45, [p + 'vl']: 3, [p + 'sh']: false, [p + 'sc']: '#000000', [p + 'sd']: 2, [p + 'sb']: 3, [p + 'sa']: 45 });
    c.xl = (c.xl || []).concat([n]); Object.keys(S.B).forEach((fk) => { if (S.B[fk]) delete S.B[fk]['x' + n]; }); loadFont(font).then(() => refont(S)); placeX(S); S.sel = 'x' + n; S.tab = 'txt'; chg(S);
    const le = q(S.root, '#dsUs_' + n); if (le) le.scrollIntoView({ block: 'nearest' });
  }
  function xDel(S, n) {
    const re = new RegExp('^u' + n + '[a-z]*$'); Object.keys(S.cfg).forEach((k) => { if (re.test(k)) delete S.cfg[k]; }); delete S.cfg['wu' + n];
    S.cfg.xl = (S.cfg.xl || []).filter((m) => m !== n); Object.keys(S.B).forEach((fk) => { if (S.B[fk]) delete S.B[fk]['x' + n]; }); if (S.sel === 'x' + n) S.sel = null; chg(S);
  }
  function xSection(S) {
    const L = S.cfg.xl || []; const esc = (v) => String(v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
    let h = secT('Eigene Texte', false, '') + '<span style="font-size:12px;color:var(--mut,#9d98c9);line-height:1.5">Freie Texte, so viele du willst – jeder mit eigener Schrift, Farbe, Kontur und Schatten. Im Bild verschiebst du ihn per Ziehen, drehst ihn am Griff oben und änderst die Größe an den Ecken.</span>';
    L.forEach((n, i) => {
      const p = 'u' + n;
      h += '<span id="dsUs_' + n + '"></span>' + txtBlock(S, p, 'Eigener Text ' + (i + 1), { sz: [['Größe', p + 'z', 6, 300, 0.5]], al: p + 'al',
        extra: ln('Text', '<textarea id="dsUt_' + n + '" rows="2" maxlength="300" title="Enter = neue Zeile" style="' + inpCss + ';width:260px;height:54px;resize:vertical;line-height:1.3;font-family:inherit">' + esc(S.cfg[p + 't'] == null ? '' : S.cfg[p + 't']) + '</textarea>'),
        post: ln('Ebene', lyrSeg(S, 'x' + n)) + ln('Im Bild', '<button type="button" data-act="xsel" data-n="' + n + '" style="' + btnCss + '">Auswählen</button><button type="button" data-act="xdel" data-n="' + n + '" style="' + btnCss + ';color:#ffc2cd">Text löschen</button>') });
      if (S.cfg[p + 'on'] === false) h += ln('Im Bild', '<button type="button" data-act="xdel" data-n="' + n + '" style="' + btnCss + ';color:#ffc2cd">Text löschen</button>');
    });
    return h + '<div data-act="xadd" title="Neuen Text hinzufügen" style="margin-top:' + (L.length ? 16 : 10) + 'px;border:1.5px dashed rgba(255,255,255,.3);border-radius:12px;padding:15px;text-align:center;cursor:pointer;font-size:13.5px;font-weight:800;color:var(--mut,#9d98c9);background:transparent">＋ Text hinzufügen</div>';
  }
  const lyrSeg = (S, k) => '<div style="' + FR + '">' + [['u', 'Unter dem Streamplan'], ['o', 'Über dem Streamplan']].map((a) => '<span data-act="lyr" data-k="' + k + '" data-v="' + a[0] + '" style="' + fb(lay(S, k) === a[0]) + '">' + a[1] + '</span>').join('') + '</div>';
  function lbAdd(S) {
    const c = S.cfg, n = (c.lbn || 0) + 1, p = 'lb' + n;
    Object.assign(c, { lbn: n, [p + 't']: 'beam', [p + 'c']: '#ffffff', [p + 'o']: 35, [p + 'x']: 85, [p + 'a']: 20, [p + 'w']: 50, [p + 's']: 100, [p + 'e']: 'o', [p + 'g']: '#ff2bd6', [p + 'h']: 100, [p + 'f']: 60 }); c.lb = (c.lb || []).concat([n]); chg(S);
  }
  function lbDel(S, n) { const re = new RegExp('^lb' + n + '[a-z]$'); Object.keys(S.cfg).forEach((k) => { if (re.test(k)) delete S.cfg[k]; }); S.cfg.lb = (S.cfg.lb || []).filter((m) => m !== n); chg(S); }
  /* Quadratische Vorschau (160 × 160) für Banner-Elemente: Form, Datum, Highlight, Glow, Schatten */
  const pvBox = (kind, n) => '<canvas data-pv="' + kind + '"' + (n == null ? '' : ' data-n="' + n + '"') + ' width="400" height="400" style="width:200px;height:200px;flex:none;border-radius:14px;background:var(--bg1)"></canvas>';
  const pvRow = (pv, right) => '<div style="display:flex;align-items:flex-start;gap:16px;padding:6px 0 10px">' + pv + right + '</div>';
  const pvCol = (rows) => '<div style="flex:1;min-width:0;display:flex;flex-direction:column;gap:2px">' + rows + '</div>';
  /* Bilder für die Cover-Vorschau: echte Twitch-Kategorien (vom Programm geliefert), sonst die Cover aus dem Plan, sonst Platzhalter */
  function covPool(S) {
    const l = (S.o.cats || []).map((x) => x && x.img).filter(Boolean); if (l.length) return l;
    const u = []; (S.o.days || []).forEach((d) => (d.segs || []).forEach((sg) => (sg.imgs && sg.imgs.length ? sg.imgs : [sg.img]).forEach((x) => { if (x && u.indexOf(x) < 0) u.push(x); }))); return u;
  }
  const covRedraw = (S) => { if (cur !== S || !S.root) return; S.root.querySelectorAll('canvas[data-pv="cov"]').forEach((cv) => { try { cv.style.background = pvBg(S.cfg); drawPv(S, cv); } catch (e) { /* Vorschau ist nur Beiwerk */ } }); };
  /* alle 10 s: nächstes Bilderpaar laden (sobald es da ist) und 1,5 s weich einblenden */
  function covTick(S) {
    if (cur !== S || !S.root || !S.root.isConnected) { clearInterval(S._cvTm); return; }
    const pool = covPool(S), n = pool.length; if (n < 3) return;
    const I = (S._cvI || 0) + 1, ok = [0, 1].map((sl) => pic(S, pool[(2 * I + sl) % n], S.redraw)); if (!ok[0] || !ok[1]) { if ((S._cvRe = (S._cvRe || 0) + 1) <= 8) setTimeout(() => covTick(S), 1000); return; } S._cvRe = 0;
    const cv = S.root.querySelector('canvas[data-pv="cov"]'); if (!cv || !cv.offsetParent) { S._cvI = I; S._cvT = 1; return; }
    S._cvI = I; S._cvT = 0; const t0 = performance.now();
    const step = () => { if (cur !== S) return; const x = Math.min(1, (performance.now() - t0) / 1500); S._cvT = x * x * (3 - 2 * x); covRedraw(S); if (x < 1) requestAnimationFrame(step); else { S._cvT = 1; covRedraw(S); [0, 1].forEach((sl) => pic(S, pool[(2 * (I + 1) + sl) % n], S.redraw)); } };
    requestAnimationFrame(step);
  }
  function drawPv(S, cv) {
    const cfg = S.cfg, c = cv.getContext('2d'), kind = cv.dataset.pv, sh = cfg.sh || 'round', w = 140, h = 54;
    const zk = cv.width / 160; c.setTransform(zk, 0, 0, zk, 0, 0); c.clearRect(0, 0, 160, 160); c.save();
    if (kind === 'lbt') { /* Typ-Kachel: das Highlight mit eigener Farbe, aber typischen Werten dieses Typs */
      const n = +cv.dataset.n, t = cv.dataset.t, p = 'lb' + n, KS = ['t', 'w', 's', 'o', 'a', 'x', 'y', 'n', 'e', 'h', 'f', 'g'], bk = {}; KS.forEach((k) => { bk[k] = cfg[p + k]; });
      const D = Object.assign({}, LDEF[t], t === 'beam' ? { o: 55 } : t === 'line' ? { w: 4, s: 70 } : t === 'edge' ? { w: 22, o: 95, e: 'a' } : { o: Math.max(LDEF[t].o, 70) }); delete D.c;
      Object.assign(cfg, Object.keys(D).reduce((r, k) => { r[p + k] = D[k]; return r; }, {}), { [p + 't']: t });
      const old = cfg.lb; cfg.lb = [n];
      try { c.translate(80 - 68, 80 - 36); const hw = 136, hh = 72; c.beginPath(); shapePath(c, hw, hh, sh, 2); c.fillStyle = cfg.kc; c.fill(); drawLights(S, c, 'd0', { W: hw, H: hh }); }
      finally { cfg.lb = old; KS.forEach((k) => { if (bk[k] === undefined) delete cfg[p + k]; else cfg[p + k] = bk[k]; }); }
      c.restore(); return;
    }
    if (kind === 'mimg') { /* Vorschau eines eigenen Bildes mit seinen Effekten */
      const n = +cv.dataset.n, src = S.imgs['m' + n], im = src ? pic(S, src, S.redraw) : null;
      if (im) { const ar = mAr(S, n), W = ar >= 1 ? 104 : 104 * ar, H = ar >= 1 ? 104 / ar : 104; c.translate(80 - W / 2, 80 - H / 2); mFx(S, c, n, im, 1, 0, W, H); }
      c.restore(); return;
    }
    if (kind === 'cov') { /* Cover-Vorschau: zwei Karten mit allen Einstellungen; die Bilder (echte Twitch-Kategorien) wechseln alle 10 s mit weichem Übergang, die Effekte bleiben stehen */
      const cs = cfg.cs / 100, cw = 22 * cs, ch = 30 * cs, f = 96 / ch, pool = covPool(S), n = pool.length;
      const ph = (i) => { const k = '_cvph' + i; if (!S[k]) { const q2 = document.createElement('canvas'); q2.width = 285; q2.height = 380; const g = q2.getContext('2d'), gr = g.createLinearGradient(0, 0, 285, 380); gr.addColorStop(0, i ? '#2f7bff' : '#ff7a2f'); gr.addColorStop(1, i ? '#7a2fff' : '#ff2f8a'); g.fillStyle = gr; g.fillRect(0, 0, 285, 380); g.fillStyle = 'rgba(255,255,255,.85)'; g.font = '800 46px Inter, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(i ? 'JC' : 'GTA', 142, 190); S[k] = q2; } return S[k]; };
      const get = (I, slot) => (n ? pic(S, pool[(((2 * I + slot) % n) + n) % n], S.redraw) : ph(slot));
      const I = S._cvI || 0, t = S._cvT == null ? 1 : S._cvT;
      const im = (slot) => {
        const nw = get(I, slot); if (t >= 1 || !n) return nw; const od = get(I - 1, slot); if (!od || !nw) return nw || od;
        const k = '_cvb' + slot; if (!S[k]) { S[k] = document.createElement('canvas'); S[k].width = 285; S[k].height = 380; }
        const g = S[k].getContext('2d'); g.clearRect(0, 0, 285, 380); g.globalAlpha = 1; g.drawImage(od, 0, 0, 285, 380); g.globalAlpha = t; g.drawImage(nw, 0, 0, 285, 380); g.globalAlpha = 1; return S[k];
      };
      c.translate(80, 80); c.scale(f, f);
      drawCard(c, cfg, im(1), -cw * 0.3, 0, 5, cw, ch); drawCard(c, cfg, im(0), cw * 0.3, 0, -6, cw, ch);
      c.restore(); return;
    }
    /* Ab hier zeigen die Vorschauen den echten Banner / das echte Datum eines Tages mit allen aktuellen Einstellungen */
    const pk = pvDay(S), L = layDay(S, pk);
    if (kind === 'date') {
      const s0 = Math.min(2.4, 128 / Math.max(L.bw, L.bh * 1.7)); c.translate(80, 80); c.scale(s0, s0); c.translate(-(L.bx + (cfg.dtx || 0)), -(L.H / 2 + dtyOff(cfg, L.H, L.bh)));
      try { drawDateBox(S, c, pk, L); } finally { c.restore(); } return;
    }
    const s1 = Math.min(1.8, 146 / L.W), old = cfg.lb; c.translate(80 - L.W * s1 / 2, 80 - L.H * s1 / 2); c.scale(s1, s1);
    if (kind === 'lb') cfg.lb = [+cv.dataset.n];
    try { drawBannerLayers(S, c, pk, L); } finally { cfg.lb = old; c.restore(); }
  }
  /* Tag, dessen Banner in den Vorschauen gezeigt wird: der erste mit Streams, sonst der erste sichtbare */
  function pvDay(S) { const ds = S.o.days; let f = -1; for (let i = 0; i < ds.length; i++) { if (hidden(S, 'd' + i)) continue; if (f < 0) f = i; if ((ds[i].segs || []).length) return 'd' + i; } return 'd' + Math.max(0, f); }
  /* Hintergrund der Vorschau-Felder = Hintergrund des Streamplans, damit Banner, Glow und Schatten so wirken wie im Bild */
  const pvBg = (cfg) => (cfg.grad === 'c' ? 'linear-gradient(' + cfg.ga + 'deg,' + cfg.gc1 + ',' + cfg.gc2 + ')' : 'linear-gradient(180deg,' + (GRADS[cfg.grad] || GRADS[0])[1].join(',') + ')');
  function pvCards(S) { if (!S.root) return; const bg = pvBg(S.cfg); S.root.querySelectorAll('canvas[data-pv]').forEach((cv) => { try { if (cv.dataset.pv !== 'lbt') cv.style.background = bg; drawPv(S, cv); } catch (e) { /* Vorschau ist nur Beiwerk */ } }); }
  function lbSection(S) {
    const L = S.cfg.lb || [], c = S.cfg; let h = sec('Highlights') + '<span style="font-size:12px;color:var(--mut,#9d98c9);line-height:1.5">Leuchtende Akzente in der Banner-Fläche: Lichtstrahl, Neon-Linie, Kantenleuchten, Glanzstreifen, Funkeln, Punkte, Streifen, Lichtfleck, Farbschleier, Neon-Welle, Neon-Rahmen oder Strahlenkranz – alles bleibt in der Banner-Form. So viele du willst, auch kombiniert.</span>';
    const B = (p, k, l, mn, mx, u, st) => bgPair(l + ':', num('dsN_' + p + k, mn, mx, c[p + k], u, st));
    L.forEach((n, i) => {
      const p = 'lb' + n, t = c[p + 't'] || 'beam', op = c[p + 'o'] == null ? 70 : c[p + 'o'];
      const rows = '<div style="display:flex;align-items:center;justify-content:space-between;min-height:30px"><span style="font-size:13.5px;font-weight:800;color:#fff">Highlight ' + (i + 1) + '</span><span data-act="lbdel" data-n="' + n + '" title="Highlight löschen" style="width:30px;height:30px;border-radius:9px;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;background:var(--btn);color:var(--mut,#9d98c9)">' + TRASH + '</span></div>'
        + R1('Typ', '<div style="display:grid;grid-template-columns:repeat(6,84px);gap:6px">' + LTYPES.map((a, ti) => '<span class="dsTile' + (ti % 6 === 0 ? ' dsTL' : ti % 6 === 5 ? ' dsTR' : '') + '" data-tip="' + a[1] + '" data-act="lbt" data-n="' + n + '" data-v="' + a[0] + '" style="cursor:pointer;width:84px;height:84px;box-sizing:border-box;padding:4px;border-radius:10px;background:' + (t === a[0] ? 'var(--hl,#ff0082)' : 'var(--bg1)') + '"><canvas data-pv="lbt" data-n="' + n + '" data-t="' + a[0] + '" width="160" height="160" style="width:100%;height:100%;pointer-events:none;border-radius:7px"></canvas></span>').join('') + '</div>', { wide: true })
        + R1('Ebene', '<div style="' + FR + '">' + [['u', 'Unter dem Bild'], ['o', 'Über dem Bild']].map((a) => '<span data-act="lbt" data-n="' + n + '" data-l="' + a[0] + '" style="' + fb((c[p + 'l'] || 'o') === a[0]) + '">' + a[1] + '</span>').join('') + '</div>', { wide: true, tip: 'Über dem Bild setzt sich der Effekt auf dem Tag-Bild fort (z. B. wenn es über den Banner ragt)' })
        + R1('Farbe', bgPair(t === 'line' ? 'Linie:' : t === 'wave' || t === 'rim' ? 'Farbe 1:' : 'Farbe:', ctile(S, p + 'c')) + (t === 'line' ? bgPair('Glow:', ctile(S, p + 'g')) : t === 'wave' || t === 'rim' ? bgPair('Farbe 2:', ctile(S, p + 'g')) : '') + bgPair('Deckkraft:', num('dsN_' + p + 'o', 0, 100, op, '%')), { wide: true })
        + (t === 'edge'
          ? R1('Kante', '<div style="' + FR + '">' + LSIDES.map((a) => '<span data-act="lbt" data-n="' + n + '" data-e="' + a[0] + '" style="' + fb((c[p + 'e'] || 'o') === a[0]) + '">' + a[1] + '</span>').join('') + '</div>', { wide: true }) + R1('Leuchten', B(p, 'w', 'Tiefe', 4, 200, 'px') + B(p, 's', 'Weichheit', 0, 100, '%'), { wide: true })
          : t === 'line' ? R1('Linie', B(p, 'w', 'Dicke', 1, 40, 'px') + B(p, 's', 'Glow', 0, 100, '%') + B(p, 'h', 'Länge', 10, 300, '%') + B(p, 'f', 'Auslaufen', 0, 100, '%'), { wide: true }) + R1('Lage', B(p, 'x', 'Waagerecht', -20, 120, '%') + B(p, 'a', 'Winkel', -80, 80, '°'), { wide: true, tip: 'Winkel: 0° = senkrecht, positiv = oben nach rechts geneigt' })
          : t === 'shine' ? R1('Streifen', B(p, 'w', 'Breite', 1, 300, 'px') + B(p, 's', 'Weichheit', 0, 100, '%'), { wide: true }) + R1('Lage', B(p, 'x', 'Waagerecht', -20, 120, '%') + B(p, 'a', 'Winkel', -80, 80, '°'), { wide: true, tip: 'Winkel: 0° = senkrecht, positiv = oben nach rechts geneigt' })
          : t === 'stripes' ? R1('Streifen', B(p, 'w', 'Breite', 1, 120, 'px') + B(p, 'n', 'Abstand', 1, 200, 'px') + B(p, 's', 'Weichheit', 0, 100, '%'), { wide: true }) + R1('Lage', B(p, 'a', 'Winkel', -80, 80, '°'), { wide: true })
          : t === 'spark' ? R1('Funkeln', B(p, 'n', 'Anzahl', 1, 80, '') + B(p, 'w', 'Größe', 2, 60, 'px') + B(p, 's', 'Glow', 0, 100, '%'), { wide: true })
          : t === 'dots' ? R1('Punkte', B(p, 'w', 'Größe', 1, 40, 'px') + B(p, 'n', 'Abstand', 2, 80, 'px'), { wide: true }) + R1('Dichte', '<div style="' + FR + '">' + FSIDES.map((a) => '<span data-act="lbt" data-n="' + n + '" data-e="' + a[0] + '" style="' + fb((c[p + 'e'] || 'r') === a[0]) + '">' + a[1] + '</span>').join('') + '</div>', { wide: true }) + R1('Auslaufen', B(p, 's', 'Auslaufen', 0, 100, '%'), { wide: true })
          : t === 'spot' ? R1('Lichtfleck', B(p, 'w', 'Radius', 5, 800, 'px') + B(p, 's', 'Weichheit', 0, 100, '%'), { wide: true }) + R1('Lage', B(p, 'x', 'Waagerecht', -20, 120, '%') + B(p, 'y', 'Senkrecht', -20, 120, '%'), { wide: true })
          : t === 'fade' ? R1('Seite', '<div style="' + FR + '">' + SIDES4.map((a) => '<span data-act="lbt" data-n="' + n + '" data-e="' + a[0] + '" style="' + fb((c[p + 'e'] || 'l') === a[0]) + '">' + a[1] + '</span>').join('') + '</div>', { wide: true }) + R1('Schleier', B(p, 'w', 'Länge', 2, 100, '%') + B(p, 's', 'Weichheit', 0, 100, '%'), { wide: true })
          : t === 'wave' ? R1('Welle', B(p, 'w', 'Dicke', 1, 40, 'px') + B(p, 'n', 'Wellen', 0.5, 20, '', 0.5) + B(p, 'h', 'Ausschlag', 0, 100, '%') + B(p, 's', 'Glow', 0, 100, '%'), { wide: true }) + R1('Lage', B(p, 'y', 'Höhe', -20, 120, '%') + B(p, 'x', 'Verschiebung', 0, 100, '%'), { wide: true })
          : t === 'rim' ? R1('Rahmen', B(p, 'w', 'Dicke', 1, 60, 'px') + B(p, 's', 'Glow', 0, 100, '%'), { wide: true })
          : t === 'burst' ? R1('Strahlen', B(p, 'n', 'Anzahl', 2, 80, '') + B(p, 'w', 'Reichweite', 20, 1500, 'px') + B(p, 's', 'Weichheit', 0, 100, '%'), { wide: true }) + R1('Lage', B(p, 'x', 'Waagerecht', -20, 120, '%') + B(p, 'y', 'Senkrecht', -20, 120, '%') + B(p, 'a', 'Drehung', -180, 180, '°'), { wide: true })
          : R1('Strahl', B(p, 'w', 'Breite', 1, 400, 'px') + B(p, 's', 'Weichheit', 0, 100, '%'), { wide: true }) + R1('Lage', B(p, 'x', 'Waagerecht', -20, 120, '%') + B(p, 'a', 'Winkel', -80, 80, '°'), { wide: true, tip: 'Winkel: 0° = senkrecht, positiv = oben nach rechts geneigt' }));
      h += '<div style="margin-top:8px;padding-top:10px">' + pvRow(pvBox('lb', n), pvCol(rows)) + '</div>';
    });
    return h + '<div data-act="lbadd" title="Neues Highlight hinzufügen" style="margin-top:' + (L.length ? 6 : 8) + 'px;border:1.5px dashed rgba(255,255,255,.3);border-radius:12px;padding:13px;text-align:center;cursor:pointer;font-size:13.5px;font-weight:800;color:var(--mut,#9d98c9);background:transparent">＋ Highlight hinzufügen</div>';
  }
  const kprev = (c) => (c.kf === 'grad' ? 'linear-gradient(90deg,' + c.kc + ',' + c.k2 + ')' : c.kc);
  const thumb = (url, fb0) => '<div style="width:30px;height:40px;border-radius:6px;flex:none;background:' + (url ? 'url(' + url + ') center/cover' : fb0) + '"></div>';
  const nm = (t0) => '<span style="font-size:12px;color:var(--mut,#9d98c9);flex:1;min-width:60px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + t0 + '</span>';
  const gTile = (bg, on, attr) => '<span ' + attr + ' style="width:22px;height:22px;border-radius:7px;flex:none;cursor:pointer;background:' + bg + ';box-shadow:' + (on ? RING : 'none') + '"></span>';
  const gTileF = (bg, on, attr) => '<span ' + attr + ' style="width:100%;aspect-ratio:1/1;border-radius:8px;cursor:pointer;background:' + bg + ';box-shadow:' + (on ? RING : 'none') + '"></span>';
  /* Hintergrund-Farben: wie im Entwurf – links die Vorschläge in einer Reihe, rechts die eigene Wahl */
  const SOLIDS = ['#ff0082','#ff4d6d','#ff7a45','#ffb400','#ffe14a','#c1f23d','#3fae1c','#00c389','#00d4c8','#2bb7ff','#2b6fe0','#6a4cff','#9b5cff','#d13aff','#ff6fb5','#ffffff','#9aa0b4','#4a4f63','#14102e','#000000'];
  const bgLbl = (t0) => '<span style="font-size:13.5px;font-weight:700;color:#ffffff">' + t0 + '</span>';
  const bgPair = (l, c) => '<span style="display:inline-flex;align-items:center;gap:8px;font-size:13px;color:var(--mut,#9d98c9);white-space:nowrap">' + (/type="number"/.test(c) ? '<span class="dsSc" data-sc="1" title="Zum Ändern gedrückt halten und die Maus bewegen">' + l + '</span>' : l) + c + '</span>';
  const bgRow = (title, sw, right) => '<div style="display:flex;flex-direction:column;gap:10px;padding:8px 0 4px">' + bgLbl(title) + '<div style="display:flex;flex-direction:column;gap:12px"><div style="display:grid;grid-template-columns:repeat(20,minmax(0,1fr));gap:6px;padding:2px 4px 2px 2px">' + sw + '</div><div style="display:flex;flex-wrap:wrap;align-items:center;gap:10px 18px">' + right + '</div></div></div>';
  /* Bild/Video: quadratische Vorschau in fester Größe, rechts „hochladen“ und der Papierkorb */
  const TRASH = '<svg width="16" height="16" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 3.5h10M5.5 3.5V2h3v1.5M3.5 3.5l.6 8.4a1 1 0 0 0 1 .9h3.8a1 1 0 0 0 1-.9l.6-8.4M6 6v4.5M8 6v4.5"/></svg>';
  const mediaTop = (url, up, del, upTxt) => '<div style="display:flex;align-items:flex-start;gap:16px;padding:6px 0 10px"><div data-act="' + up + '" title="' + (url ? 'Ersetzen' : upTxt.replace(' …', '')) + '" style="width:160px;height:160px;flex:none;border-radius:14px;box-sizing:border-box;cursor:pointer;display:flex;align-items:center;justify-content:center;' + (url ? 'background:url(' + url + ') center/cover no-repeat' : 'border:1.5px dashed rgba(255,255,255,.3)') + '">' + (url ? '' : PH) + '</div><div style="flex:1"></div><div style="display:flex;align-items:center;gap:8px"><button type="button" data-act="' + up + '" style="' + btnCss + '">' + upTxt + '</button>' + (url ? '<button type="button" data-act="' + del + '" title="Entfernen" aria-label="Entfernen" style="width:34px;height:34px;padding:0;border-radius:10px;border:0;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;background:rgba(255,92,122,.12);color:#ff8fa6">' + TRASH + '</button>' : '') + '</div></div>';
  const posRow = (S, z, x, y, c) => R1('Position und Größe', bgPair('Größe:', num(z, 50, 300, c[0], '%')) + bgPair('Horizontal:', num(x, -100, 100, c[1])) + bgPair('Vertikal:', num(y, -100, 100, c[2])), { wide: true });
  function bgRows(S, c) {
    const sol = SOLIDS.map((h0) => gTileF(h0, c.grad === 's' && String(c.gs).toLowerCase() === h0, 'data-gs="' + h0 + '" title="' + h0 + '"')).join('');
    const grd = GRADS.map((g, i) => gTileF('linear-gradient(' + (i % 2 ? '135deg' : '180deg') + ',' + g[1].join(',') + ')', c.grad === i, 'data-gr="' + i + '" title="' + (i + 1) + ' · ' + g[0] + '"')).join('');
    return bgRow('Farbe', sol, gTile(c.gs, c.grad === 's', 'data-gs="' + c.gs + '" id="dsGsT" title="Eigene Farbe"') + bgPair('Eigene Farbe:', ctile(S, 'gs')))
      + bgRow('Farbverlauf', grd, gTile('linear-gradient(' + c.ga + 'deg,' + c.gc1 + ',' + c.gc2 + ')', c.grad === 'c', 'data-gr="c" id="dsGcT" title="Eigener Verlauf"') + bgPair('Eigener Verlauf:', ctile(S, 'gc1') + '<span>+</span>' + ctile(S, 'gc2')) + bgPair('Winkel:', num('dsGa', 0, 360, c.ga, '°')));
  }

  /* Tagesbilder: je angezeigtem Tag ein Platzhalter zum Einfügen */
  const PH = '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#9d98c9" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="14" height="14" rx="2.5"/><circle cx="8" cy="9" r="1.5"/><path d="M3 15l4-4 4 4 3-3 3 3"/><path d="M19 3v6M16 6h6"/></svg>';
  const ICO_RE = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 0 1-15.5 6.2"/><path d="M3 12A9 9 0 0 1 18.5 5.8"/><path d="M18.5 2v4h-4"/><path d="M5.5 22v-4h4"/></svg>';
  /* Eigene Bilder: beliebig viele (Logo, Hintergrund-Grafik, Sticker …), jedes mit Vorschau, Größe, Ebene, Deckkraft, Schatten, Versatz und Glow */
  function myImgsHtml(S) {
    const c = S.cfg, L = c.ml || []; let h = secT('Eigene Bilder') + note('Eigene Bilder wie Logo, Grafik oder Sticker: so viele du willst, im Hintergrund hinter dem Streamplan oder davor, auch riesig groß. Im Vorschaubild anklicken, ziehen, drehen und skalieren – die Größe geht bis 2000 %.');
    L.forEach((n, i) => {
      const p = 'm' + n, B = bset(S)[p], on = c[p + 'on'] !== false, has = !!S.imgs[p], g = (k, d) => (c[p + k] == null ? d : c[p + k]);
      const head = '<div id="dsMy_' + n + '" style="display:flex;align-items:center;justify-content:space-between;gap:10px;min-height:30px"><span style="font-size:13.5px;font-weight:800;color:#fff;flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">Bild ' + (i + 1) + (S.imgs[p + 'Name'] ? ' <span style="font-weight:500;color:var(--mut,#9d98c9)">· ' + String(S.imgs[p + 'Name']).replace(/&/g, '&amp;').replace(/</g, '&lt;') + '</span>' : '') + '</span>' + pw(p + 'on', on) + '<span data-act="mdel" data-n="' + n + '" title="Bild entfernen" style="width:30px;height:30px;border-radius:9px;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;background:var(--btn);color:var(--mut,#9d98c9)">' + TRASH + '</span></div>';
      const rows = R1('Bild', '<button type="button" data-act="mup" data-n="' + n + '" style="' + btnCss + '">' + (has ? 'Ersetzen …' : 'Bild wählen …') + '</button><button type="button" data-act="msel" data-n="' + n + '" style="' + btnCss + '"' + (has && on ? '' : ' disabled') + '>Im Bild auswählen</button>', { wide: true })
        + R1('Größe', bgPair('Größe:', num('dsMS_' + n, 5, 2000, B ? Math.round(B.s * 100) : 100, '%')) + bgPair('Deckkraft:', num('dsN_' + p + 'op', 0, 100, g('op', 100), '%')), { wide: true, tip: 'Größe bis 2000 %. Das Bild lässt sich auch im Vorschaubild an den Ecken ziehen und drehen.' })
        + R1('Ebene', lyrSeg(S, p), { wide: true, tip: 'Unter dem Streamplan = hinter Überschrift und Bannern (z. B. als Hintergrund). Über dem Streamplan = davor.' })
        + R1('Schatten', (g('sh', false) ? bgPair('Farbe:', ctile(S, p + 'sc')) + bgPair('Abstand:', num('dsN_' + p + 'sd', 0, 200, g('sd', 8), 'px')) + bgPair('Weichheit:', num('dsN_' + p + 'sb', 0, 200, g('sb', 14), 'px')) + bgPair('Winkel:', num('dsN_' + p + 'sa', 0, 360, g('sa', 90), '°', 5)) : '') + segF(p + 'sh', g('sh', false)), { wide: true, tip: '0° = nach rechts, 90° = nach unten' })
        + R1('Versatz', (g('vs', false) ? bgPair('Farbe:', ctile(S, p + 'vc')) + bgPair('Länge:', num('dsN_' + p + 'vl', 0, 200, g('vl', 8), 'px', 0.5)) + bgPair('Winkel:', num('dsN_' + p + 'va', 0, 360, g('va', 45), '°', 5)) : '') + segF(p + 'vs', g('vs', false)), { wide: true, tip: 'Eine Kopie des Bildes in eigener Farbe, in die Richtung verschoben (0° = nach rechts, 90° = nach unten)' })
        + R1('Glow', (g('gl', false) ? bgPair('Farbe:', ctile(S, p + 'gc')) + bgPair('Weichheit:', num('dsN_' + p + 'gb', 0, 300, g('gb', 24), 'px')) + bgPair('Stärke:', num('dsN_' + p + 'go', 0, 100, g('go', 80), '%')) : '') + segF(p + 'gl', g('gl', false)), { wide: true, tip: 'Weicher Schein in einer Farbe rund um das Bild' });
      h += '<div style="margin-top:8px;padding-top:6px">' + head + pvRow(pvBox('mimg', n), pvCol(rows)) + '</div>';
    });
    return h + '<div data-act="madd" title="Neues Bild hinzufügen" style="margin-top:' + (L.length ? 6 : 8) + 'px;margin-bottom:6px;border:1.5px dashed rgba(255,255,255,.3);border-radius:12px;padding:13px;text-align:center;cursor:pointer;font-size:13.5px;font-weight:800;color:var(--mut,#9d98c9);background:transparent">＋ Bild hinzufügen</div>';
  }
  function dayImgsHtml(S) {
    const vd = vis(S), pill = 'width:30px;height:22px;display:inline-flex;align-items:center;justify-content:center;font-size:11px;font-weight:700;border-radius:7px;cursor:pointer;border:0;background:var(--btn)';
    const grid = (kd, mp) => vd.length ? FULL + '<div style="min-width:0;display:grid;grid-template-columns:repeat(' + vd.length + ',minmax(0,1fr));gap:8px">' + vd.map((k) => {
      const n = dn(k), d = S.o.days[n], u = S.imgs[mp] && S.imgs[mp][k], on = S.sel === kd + n;
      return '<div style="display:flex;flex-direction:column;align-items:center;gap:4px;min-width:0"><div data-act="dimg" data-k="' + k + '" data-kd="' + kd + '" title="' + (u ? 'Bild in der Vorschau auswählen' : 'Bild oder GIF einfügen') + '" style="width:100%;aspect-ratio:1/1;border-radius:12px;box-sizing:border-box;cursor:pointer;display:flex;align-items:center;justify-content:center;border:' + (u ? '1px solid ' + (on ? 'var(--hl,#ff0082)' : 'rgba(255,255,255,.2)') : '1.5px dashed rgba(255,255,255,.3)') + ';background:' + (u ? 'url(' + u + ') center/' + (kd === 'g' ? 'cover' : 'contain') + ' no-repeat,rgba(0,0,0,.3)' : 'rgba(0,0,0,.2)') + ';box-shadow:' + (on ? RING : 'none') + '">' + (u ? '' : PH) + '</div>'
        + '<span style="font-size:11px;font-weight:600;color:var(--mut,#9d98c9);white-space:nowrap">' + (d.name + ' ' + d.d + '.' + d.m + '.') + '</span>'
        + (u ? '<div style="display:flex;gap:4px"><span data-act="dimgup" data-k="' + k + '" data-kd="' + kd + '" title="Ersetzen" style="' + pill + '">' + ICO_RE + '</span><span data-act="dimgdel" data-k="' + k + '" data-kd="' + kd + '" title="Entfernen" style="' + pill + '">✕</span></div>' : '<span style="height:22px"></span>') + '</div>';
    }).join('') + '</div>' : '<span style="font-size:12px;color:var(--mut,#9d98c9)">Alle Tage sind ausgeblendet.</span>';
    const c = S.cfg;
    const on = c.imon !== false;
    if (!on) return secP('Banner-Bilder', 'imon', false) + '<span id="dsImgSec"></span>';
    return secP('Banner-Bilder', 'imon', true) + '<span id="dsImgSec"></span>'
      + row('Über Banner', grid('i', 'dimg'))
      + note('Liegt über dem Hintergrund, unter Text und Covern. Oben darf es herausragen. Drehen: Bild anklicken und am Griff ↻ ziehen oder unten bei „Drehung“ eintippen. GIFs gehen auch (dann wird als Video gespeichert).')
      + row('Hintergrund', grid('g', 'dbg'))
      + R1('Einstellung', bgPair('Deckkraft:', num('dsBgo', 0, 100, c.bgo, '%')) + bgPair('Breite:', num('dsBgw', 20, 100, c.bgw, '%')) + bgPair('Fade Out:', num('dsBgf', 10, 100, c.bgf, '%')) + bgPair('Blur:', num('dsBgb', 0, 40, c.bgb || 0, 'px')), { wide: true })
      + note('Füllt die rechte Banner-Seite und verblasst nach links. Kachel anklicken, dann in der Vorschau ziehen (Ecken = Zoom).')
      + row('Position', '<button type="button" data-act="dimgreset" style="' + btnCss + '">Ausgewähltes Bild zurücksetzen</button>');
  }

  const CHECK_SW = 'width:30px;height:30px;border-radius:9px;flex:none;box-sizing:border-box;border:1px solid rgba(255,255,255,.34);';
  function bgCard(S, c) {
    const on = c.bion !== false; let h = secP('Hintergrundbild', 'bion', on); if (!on) return h;
    h += mediaTop(S.imgs.bg, 'bgup', 'bgdel', 'Bild hochladen …');
    if (S.imgs.bg) h += row('Deckkraft', num('dsIop', 0, 100, c.iop == null ? 100 : c.iop, '%')) + posRow(S, 'dsBgz', 'dsBgx', 'dsBgy', [c.bgz, c.bgx, c.bgy]) + row('Mischmodus', blendSel('dsIbm', c.ibm || 'normal')) + row('Unschärfe', num('dsIbl', 0, 40, c.ibl || 0, 'px'));
    return h;
  }
  function vidCard(S, c) {
    const on = c.vion !== false; let h = secP('Video', 'vion', on); if (!on) return h;
    const dur = S.vid ? Math.floor(S.vid.el.duration * 10) / 10 : 0;
    h += mediaTop(S.imgs.vid, 'vdup', 'vddel', 'Video hochladen …');
    if (S.imgs.vid) h += R1('Ausschnitt', bgPair('Start:', num('dsVs', 0, dur, Math.round(c.vs), 's', 1, !S.vid)) + bgPair('Länge:', num('dsVl', 10, 60, c.vl, 's')) + chk('id="dsVloop"', c.vloop, 'Wiederholen (Loop)'), { wide: true })
      + note('<span id="dsVinfo">' + vidInfo(S) + '</span> Es werden höchstens 60 Sekunden aufgenommen. Das Vorschaubild zeigt die Stelle „Start“.')
      + row('Deckkraft', num('dsVo', 0, 100, c.vo, '%')) + posRow(S, 'dsVz', 'dsVx', 'dsVy', [c.vz, c.vx, c.vy]) + row('Mischmodus', blendSel('dsVb', c.vb)) + row('Unschärfe', num('dsVbl', 0, 40, c.vbl || 0, 'px'));
    return h;
  }
  function dimCard(S, c) {
    const on = c.dmon !== false; let h = secP('Abdunkeln (über allen Ebenen)', 'dmon', on); if (!on) return h;
    return h + '<div style="display:flex;flex-direction:column;gap:8px;padding:8px 0 4px"><div style="display:flex;align-items:center;justify-content:space-between"><span title="Durchsichtig" style="' + CHECK_SW + 'background:' + CHK + '"></span><span id="dsDimV" style="font-size:13.5px;font-weight:700;color:#ffffff">' + c.dim + ' %</span><span title="Schwarz" style="' + CHECK_SW + 'background:#000000"></span></div>'
      + '<input type="range" class="dsl" id="dsDim" min="0" max="100" step="1" value="' + c.dim + '"><div style="display:flex;justify-content:space-between;font-size:13px;color:var(--mut,#9d98c9)"><span>0</span><span>100</span></div></div>';
  }

  function tabHtml0(S) {
    const c = S.cfg;
    if (S.tab === 'gen') {
      const hd = c.hid || {};
      return sec('Angezeigte Tage und Streams', true)
        + note('Häkchen = Tag im Bild. Uhrzeit, Titel und Kategorie kannst du für das Bild von Hand ändern (z. B. eine Kategorie, die es bei Twitch nicht gibt) – bei Twitch ändert sich dadurch nichts. Mehrere Streams eines Tages stehen untereinander.')
        + dayRows(S)
        + row('Streamfrei', chk('id="dsHfree"', c.hfree, 'Tage ohne Stream ausblenden'))
        + note('Ausgeblendete Tage verschwinden aus dem Bild, die anderen rutschen mit ihren Abständen zusammen.')
        + sec('Hintergrund')
        + note('Ebenen von unten nach oben: Farbe oder Verlauf, Hintergrundbild, Video.')
        + bgRows(S, c);
    }
    if (S.tab === 'img') {
      const con = !!c.cv;
      return bgCard(S, c) + vidCard(S, c) + dimCard(S, c)
        + myImgsHtml(S)
        + dayImgsHtml(S)
        + secT('Kategorie-Cover', false, pwA('data-cv="' + (con ? '0' : '1') + '"', con))
        + (con ? pvRow(pvBox('cov'), pvCol(R1('Rahmen', bgPair('Farbe:', ctile(S, 'cvbc')) + bgPair('Stärke:', num('dsN_cvbw', 0, 10, c.cvbw, 'px', 0.5)) + bgPair('Rundung:', num('dsN_cvbr', 0, 50, c.cvbr, '%')), { wide: true, tip: 'Stärke 0 = kein Rahmen. Rundung: wie rund die Ecken des Covers sind.' })
          + R1('Schatten', (c.cvsh ? bgPair('Farbe:', ctile(S, 'cvsc')) + bgPair('Abstand:', num('dsN_cvsd', 0, 30, c.cvsd, 'px')) + bgPair('Weichheit:', num('dsN_cvsb', 0, 40, c.cvsb, 'px')) + bgPair('Winkel:', num('dsN_cvsa', 0, 360, c.cvsa, '°', 5)) : '') + segF('cvsh', c.cvsh), { wide: true, tip: '0° = nach rechts, 90° = nach unten' })
          + R1('Versatz', (c.cvo ? bgPair('Farbe:', ctile(S, 'cvoc')) + bgPair('Länge:', num('dsN_cvol', 0, 40, c.cvol, 'px', 0.5)) + bgPair('Winkel:', num('dsN_cvoa', 0, 360, c.cvoa, '°', 5)) : '') + segF('cvo', c.cvo), { wide: true, tip: 'Eine Kopie des Covers in eigener Farbe, in die Richtung verschoben (0° = nach rechts, 90° = nach unten)' })
          + R1('Glow', (c.cvg ? bgPair('Farbe:', ctile(S, 'cvgc')) + bgPair('Weichheit:', num('dsN_cvgb', 0, 50, c.cvgb, 'px')) + bgPair('Stärke:', num('dsN_cvgo', 0, 100, c.cvgo, '%')) : '') + segF('cvg', c.cvg), { wide: true, tip: 'Weicher Schein in einer Farbe rund um das Cover' })))
          + R1('Cover', bgPair('Größe:', num('dsN_cs', 60, 180, c.cs, '%')) + bgPair('Position X:', num('dsN_cvx', -400, 400, c.cvx || 0, 'px')) + bgPair('Y:', num('dsN_cvy', -500, 500, c.cvy || 0, '%')), { wide: true, tip: 'X: Verschiebung in px (plus = nach rechts). Y: 0 % = mittig, 100 % = bündig am unteren Banner-Rand, −100 % = oben' })
          + R1('Position', '', { hint: 'X: Verschiebung in px, plus = nach rechts. Y: 0 % = mittig, 100 % = Cover schließt unten bündig mit dem Banner ab, −100 % = oben. Gilt bei jedem Banner gleich, egal wie hoch er ist.' })
          + R1('Seite', segV('cvs', [['r', 'Rechts vom Titel'], ['l', 'Links vom Titel']], c.cvs || 'r'), { hint: (c.cvs === 'l') ? 'Das Cover steht links neben dem Titel, der Titel rückt nach rechts.' : 'Das Cover steht am rechten Rand des Banners.' })
          + R1('Verhalten', segV('cvm', [['row', 'Nebeneinander'], ['stack', 'Gestapelt']], c.cvm || 'stack'), { hint: (c.cvm === 'row') ? 'Alle Cover eines Tages liegen als Reihe nebeneinander ' + (c.cvs === 'l' ? 'links vom Titel.' : 'am rechten Rand des Banners.') : 'Die Cover stehen je Stream in der Kategorie-Zeile.' })
          + (c.cvm === 'row' ? R1('Abstand', num('dsN_cva', 10, 150, c.cva == null ? 55 : c.cva, '%'), { hint: 'Wie nah die Cover beieinander liegen: kleiner = sie überlappen stärker, ab 100 % liegen sie ohne Überlappung nebeneinander.' }) : '')
          + R1('Drehung', '<button type="button" data-act="covrnd" title="Würfelt die Drehung aller Cover neu – so oft du willst" style="' + btnCss + ';display:inline-flex;align-items:center;gap:7px">' + ICO_RE + 'Neu würfeln</button>' + (c.cvr ? '<button type="button" data-act="covrst" title="Zurück zur ursprünglichen Drehung" style="' + btnCss + '">Zurücksetzen</button>' : ''))  
          + R1('Ebene', '', { hint: 'Liegt das Cover hinter oder vor diesem Teil? Die Schalter passen sich gegenseitig an, damit sie sich nicht widersprechen.' })
          + R1('Banner', segV('cvlb', [['b', 'Hinter'], ['f', 'Vor']], c.cvlb || 'f'), { sub: true })
          + R1('Banner-Bild', segV('cvli', [['b', 'Hinter'], ['f', 'Vor']], c.cvli || 'f'), { sub: true, tip: 'Das Bild unter „Über Banner“' })
          + R1('Datum', segV('cvld', [['b', 'Hinter'], ['f', 'Vor']], c.cvld || 'f'), { sub: true })
          + R1('Titel', segV('cvlt', [['b', 'Hinter'], ['f', 'Vor']], c.cvlt || 'f'), { sub: true }): '');
    }
    if (S.tab === 'txt') {
      const kn = 'Der Versatz schiebt eine Kopie des Textes (mit Kontur) um die eingestellte Länge in die gewählte Richtung (0° = nach rechts, 90° = nach unten). Mit dem Schalter oben rechts blendest du einen Text ganz aus.';
      return txtBlock(S, 'h', 'Überschrift', { first: 1, mn: 10, mx: 60, al: 'hal', extra: ln('Text', '<textarea id="dsHt" rows="2" maxlength="120" title="Enter = neue Zeile" style="' + inpCss + ';width:260px;height:54px;resize:vertical;line-height:1.3;font-family:inherit">' + String(c.ht == null ? '' : c.ht).replace(/&/g, '&amp;').replace(/</g, '&lt;') + '</textarea>') })
        + txtBlock(S, 'z', 'Zeitraum', { mn: 7, mx: 30, al: 'zal', post: ln('Platz', segV('zpos', [['under', 'Unter der Überschrift'], ['over', 'Über der Überschrift']], c.zpos || 'under')), extra: ln('Anzeige', sel('dsDs', [['long', '14. – 20. Dezember'], ['short', '14.12. – 20.12.'], ['kw', 'KW 51'], ['kwlong', 'KW 51 · 14. – 20. Dezember'], ], c.ds)) })
        + txtBlock(S, 'b', 'Datum', { sz: c.dl === 'stack' ? [['Tag', 'dz1', 8, 30, 1], ['Datum', 'dz2', 7, 24, 1]] : [['Größe', 'bz', 7, 24, 0.5]], post: ln('Inhalt', segF('dtm', c.dtm) + '<span style="font-size:11.5px;color:var(--mut,#9d98c9);align-self:center">Uhrzeit statt Datum im Kasten, z. B. „MO 21:00“ – die Uhrzeit neben dem Banner entfällt</span>') + pr(S, 'Zeilenhöhe', [['Höhe', 'dlh', -12, 30, 1, 'px']], { tip: c.dl === 'stack' ? 'Mehr Abstand zwischen Tag und Datum (und höherer Kasten)' : 'Höhe des Datum-Kastens' }) })
        + txtBlock(S, 't', 'Uhrzeit', { post: ln('Platz', segV('tpos', [['top', 'Oben'], ['mid', 'Mitte'], ['bot', 'Unten']], c.tpos || 'mid') + '<span style="font-size:11.5px;color:var(--mut,#9d98c9);align-self:center">Oben/Unten = am Rand des Banners; die Kategorie rückt dann an die Stelle der Uhrzeit</span>')
          + pr(S, 'Position', [['X', 'tpx', -200, 200, 1, 'px'], ['Y', 'tpy', -60, 60, 1, 'px']])
          + ln('Text', '<span style="display:inline-flex;align-items:center;gap:6px"><span style="font-size:12px;color:var(--mut,#9d98c9)">Davor</span><input id="dsTpre" value="' + String(c.tpre || '').replace(/"/g, '&quot;') + '" maxlength="20" placeholder="z. B. Beginn:" style="' + inpCss + ';width:104px"></span><span style="display:inline-flex;align-items:center;gap:6px"><span style="font-size:12px;color:var(--mut,#9d98c9)">Danach</span><input id="dsTsuf" value="' + String(c.tsuf || '').replace(/"/g, '&quot;') + '" maxlength="20" placeholder="z. B. Uhr" style="' + inpCss + ';width:84px"></span>')
          + R1('Kasten', (c.tbx ? bgPair('Farbe:', ctile(S, 'tbc')) + bgPair('Deckkraft:', num('dsN_tbo', 0, 100, c.tbo, '%')) : '') + segF('tbx', c.tbx), { wide: true, tip: 'Farbe des Uhrzeit-Kastens' })
          + (c.tbx ? ln('Form', shapeTiles('tbsh', c.tbsh || 'pill')) : '') })
        + txtBlock(S, 'c', 'Kategorie', { post: pr(S, 'Abstand', [['Zeilenabstand', 'clh', -12, 24, 1, 'px'], ['Abstand Kategorien', 'rg', -60, 40, 1, 'px']], { tip: 'Zeilenabstand: wenn ein Kategoriename umbricht (0 = automatisch). Abstand Kategorien: mehrere Kategorien an einem Tag – kleiner = der Inhalt rückt zusammen und der Banner wird niedriger.' }) + pr(S, 'Position', [['X', 'cpx', -200, 200, 1, 'px'], ['Y', 'cpy', -60, 60, 1, 'px']]) })
        + txtBlock(S, 'f', '„Frei“ (Tage ohne Stream)', { sz: [['Größe', 'fz', 6, 40, 0.5]], extra: ln('Text', '<input id="dsFrei" value="' + String(c.frei == null ? 'Frei' : c.frei).replace(/"/g, '&quot;') + '" maxlength="30" placeholder="Frei" style="' + inpCss + ';width:190px"><span style="font-size:11.5px;color:var(--mut,#9d98c9);align-self:center">Steht an Tagen ohne Stream. Leer = nichts</span>'), post: pr(S, 'Position', [['X', 'fpx', -200, 200, 1, 'px'], ['Y', 'fpy', -60, 60, 1, 'px']]) })
        + txtBlock(S, 'n', 'Streamtitel', { sz: [['Größe', 'nz', 6, 20, 0.5]], al: 'nal', post: ln('Platz', segV('npos', [['over', 'Über der Kategorie'], ['under', 'Unter der Kategorie']], c.npos || 'over') + '<span style="font-size:11.5px;color:var(--mut,#9d98c9);align-self:center">Nur bei Streams mit eigenem Titel</span>') + pr(S, 'Position', [['X', 'npx', -200, 200, 1, 'px'], ['Y', 'npy', -60, 60, 1, 'px']]) })
        + xSection(S)
        + note(kn);
    }
    if (S.tab === 'card') {
      const B = (k, l, mn, mx, u, st) => bgPair(l + ':', num('dsN_' + k, mn, mx, c[k], u, st));
      let h = secT('Banner-Fläche', true) + pvRow(pvBox('fill'), pvCol(shapeSq('sh', c.sh)
        + R1('Füllung', seg([['solid', 'Einfarbig'], ['grad', 'Verlauf']], c.kf, 'kf') + bgPair(c.kf === 'grad' ? 'Links:' : 'Farbe:', ctile(S, 'kc')) + (c.kf === 'grad' ? bgPair('Rechts:', ctile(S, 'k2')) : '') + B('ko', 'Deckkraft', 0, 100, '%'), { wide: true })
        + R1('Kontur', bgPair('Farbe:', ctile(S, 'bdc')) + B('bdw', 'Stärke', 0, 6, 'px', 0.5) + B('bdo', 'Deckkraft', 0, 100, '%'), { wide: true })
        + R1('Versatz', (c.so ? bgPair('Farbe:', ctile(S, 'sc')) + B('soa', 'Winkel', 0, 360, '°', 5) : '') + segF('so', c.so), { wide: true, tip: '0° = nach rechts, 90° = nach unten' })
        + R1('Schatten', (c.ksh ? bgPair('Farbe:', ctile(S, 'ksc')) + B('ksd', 'Abstand', 0, 30, 'px') + B('ksb', 'Weichheit', 0, 40, 'px') + B('ksa', 'Winkel', 0, 360, '°', 5) : '') + segF('ksh', c.ksh), { wide: true, tip: 'Weicher Schatten hinter dem Banner. 0° = nach rechts, 90° = nach unten' })
        + R1('Glow', (c.kgl ? bgPair('Farbe:', ctile(S, 'kgc')) + B('kgb', 'Weichheit', 0, 60, 'px') + B('kgo', 'Deckkraft', 0, 100, '%') : '') + segF('kgl', c.kgl), { wide: true, tip: 'Leuchten rund um den Banner (außen)' })));
      h += secT('Banner-Größe') + R1('Größe', B('kw', 'Breite', 240, 360, 'px') + B('kp', 'Höhe', -12, 30, 'px') + B('zh', 'Höhe je Stream', 8, 60, 'px'), { wide: true })
        + R1('Innenabstand', B('kt', 'Oben', -30, 40, 'px') + B('kb', 'Unten', -30, 40, 'px'), { wide: true })
        + note('Einzelne Banner ziehst du an den seitlichen Griffen breiter (bis zum Bildrand). Höhe = Abstand oben und unten: kleiner = niedrigerer Banner, auch unter 0 (dann ragen Datum und Cover etwas heraus). Höhe je Stream: kleiner = die Streams eines Tages rücken näher zusammen; die Cover dürfen sich dann überlappen. Den Abstand zwischen den Kategorien und den Zeilenabstand findest du unter Texte › Kategorie. Lange Kategorien brechen nach höchstens 2 Zeilen um.');
      h += lbSection(S);
      h += secP('Innerer Glow', 'gl', !!c.gl);
      if (c.gl) h += pvRow(pvBox('gl'), pvCol(R1('Farbe', bgPair('Farbe:', ctile(S, 'glc')) + B('glo', 'Deckkraft', 0, 100, '%'), { wide: true })
        + R1('Lage', B('glx', 'Waagerecht', 0, 100, '%') + B('gly', 'Senkrecht', 0, 100, '%'), { wide: true }) + R1('Größe', B('glw', 'Breite', 10, 200, '%') + B('glh', 'Höhe', 10, 300, '%'), { wide: true })
        + note('Der Glow strahlt von diesem Punkt (0 % = links/oben, 100 % = rechts/unten) nach außen und wird dabei durchsichtig. Er liegt über dem Tagesbild, unter Text und Covern und bleibt in der Banner-Form.')));
      h += secT('Datum') + pvRow(pvBox('date'), pvCol(shapeSq('bsh', c.bs || 'pill')
        + R1('Farbe', bgPair('Farbe:', ctile(S, 'ac')) + B('bo', 'Deckkraft', 0, 100, '%'), { wide: true, tip: 'Farbe des Datum-Kastens' })
        + R1('Lage', seg([['pill', 'Gerade'], ['tilt', 'Schräg']], c.ts, 'ts') + seg([['row', 'Nebeneinander'], ['stack', 'Gestapelt']], c.dl, 'dl'), { wide: true, tip: 'Neigung des Kastens und Anordnung von Tag und Datum' })
        + R1('Größe', B('bxw', 'Breite', -40, 200, 'px') + B('bxh', 'Höhe', -10, 60, 'px'), { wide: true, tip: 'Ändert den Datum-Kasten gegenüber der automatischen Größe (0 = automatisch)' })
        + R1('Position', B('dtx', 'X', -400, 400, 'px') + B('dty', 'Y', -500, 500, '%'), { wide: true, tip: 'X: Verschiebung in px (plus = nach rechts). Y: 0 % = mittig, 100 % = Datum schließt unten bündig mit dem Banner ab, −100 % = oben – bei jedem Banner gleich' })
        + R1('Versatz', (c.bxo ? bgPair('Farbe:', ctile(S, 'bxoc')) + B('bxoa', 'Winkel', 0, 360, '°', 5) : '') + segF('bxo', c.bxo), { wide: true, tip: '0° = nach rechts, 90° = nach unten' })
        + R1('Schatten', (c.bxs ? bgPair('Farbe:', ctile(S, 'bxsc')) + B('bxsd', 'Abstand', 0, 20, 'px') + B('bxsb', 'Weichheit', 0, 30, 'px') + B('bxsa', 'Winkel', 0, 360, '°', 5) : '') + segF('bxs', c.bxs), { wide: true })
        + R1('Glow', (c.bxg ? bgPair('Farbe:', ctile(S, 'bxgc')) + B('bxgb', 'Weichheit', 0, 40, 'px') + B('bxgo', 'Deckkraft', 0, 100, '%') : '') + segF('bxg', c.bxg), { wide: true })));
      return h;
    }
    const L = S.tpls || [];
    return sec('Vorlagen') + '<span style="font-size:12px;color:var(--mut,#9d98c9);line-height:1.5">Eine Vorlage merkt sich alle Einstellungen dieses Designers (Farben, Schriften, Positionen, Größen, Verlauf, Hintergrundbild, Video-Bild und Logo). So sieht jede Woche gleich aus.</span>'
      + row('Name', '<input id="dsTn" maxlength="40" placeholder="z. B. Standard" style="' + inpCss + ';width:190px"><button type="button" data-tpl="save" style="' + btnCss + '">Als Vorlage speichern</button>')
      + (L.length ? L.map((v) => '<div style="display:flex;align-items:center;gap:8px;padding:8px 12px;margin-top:6px;border-radius:12px;background:var(--bg1)"><span style="width:26px;height:26px;border-radius:8px;flex:none;background:' + (v.cfg.grad === 'c' ? 'linear-gradient(' + v.cfg.ga + 'deg,' + v.cfg.gc1 + ',' + v.cfg.gc2 + ')' : 'linear-gradient(180deg,' + (GRADS[v.cfg.grad] || GRADS[0])[1].join(',') + ')') + '"></span><span style="flex:1;min-width:0;font-size:13px;font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + String(v.name).replace(/</g, '&lt;') + '</span><button type="button" data-tpl="load" data-id="' + v.id + '" style="' + btnCss + '">Laden</button><button type="button" data-tpl="upd" data-id="' + v.id + '" title="Mit den aktuellen Einstellungen überschreiben" style="' + btnCss + '">Überschreiben</button><button type="button" data-tpl="del" data-id="' + v.id + '" style="' + btnCss + '">Löschen</button></div>').join('') : '<span style="font-size:12px;color:var(--mut,#9d98c9)">Noch keine Vorlage gespeichert.</span>');
  }
  const tabHtml = (S) => cardify(tabHtml0(S), S);
  const TABS = [['gen', 'Allgemein'], ['img', 'Bilder'], ['txt', 'Texte'], ['card', 'Banner'], ['tpl', 'Vorlagen']];
  function html(S) {
    const tabs = TABS;
    return '<style>#blDesigner #dsTab>*{flex:none}#blDesigner select{color-scheme:dark}#blDesigner .dsTile{position:relative}#blDesigner .dsTile:hover::after{content:attr(data-tip);position:absolute;bottom:calc(100% + 6px);left:50%;transform:translateX(-50%);background:#fff;color:#0b0820;font-size:11.5px;font-weight:700;padding:4px 9px;border-radius:8px;white-space:nowrap;z-index:6;pointer-events:none}#blDesigner .dsTL:hover::after{left:0;transform:none}#blDesigner .dsTR:hover::after{left:auto;right:0;transform:none}#blDesigner input[type=number]{color-scheme:dark}#blDesigner input[type=number]::-webkit-inner-spin-button,#blDesigner input[type=number]::-webkit-outer-spin-button{-webkit-appearance:none;appearance:none;display:none;width:0;margin:0;background:none}#blDesigner input[type=number]{-moz-appearance:textfield}#blDesigner .dsSc{cursor:ew-resize;user-select:none;-webkit-user-select:none}#blDesigner .dsw input[type=number]{width:72px !important}#blDesigner input[type=range].dsl{-webkit-appearance:none;appearance:none;width:100%;height:6px;border-radius:99px;background:#3a3170;outline:none;margin:0;cursor:pointer}#blDesigner input[type=range].dsl::-webkit-slider-thumb{-webkit-appearance:none;width:20px;height:20px;border-radius:50%;background:var(--hl,#ff0082);border:0;cursor:pointer}</style><div id="dsBox" style="margin:auto;width:min(max(1180px,70vw),100%);height:min(max(880px,80vh),calc(100vh - 32px));flex:none;border-radius:22px;background:var(--bg1);border:1px solid rgba(255,255,255,.14);box-shadow:0 30px 80px rgba(0,0,0,.6);display:grid;grid-template-columns:minmax(0,1fr) 420px;overflow:hidden">'
      + '<div style="padding:18px 22px 16px;display:flex;flex-direction:column;gap:8px;min-height:0;min-width:0"><div style="display:flex;align-items:center"><span style="font-size:19px;font-weight:800;flex:1">Designer</span><button type="button" data-act="close" aria-label="Schließen" style="border:0;background:none;color:var(--mut,#9d98c9);font-size:20px;cursor:pointer">✕</button></div>'
      + '<div id="dsTabs" style="display:flex;gap:4px;padding-bottom:6px">' + tabs.map((t0) => '<span data-tab="' + t0[0] + '" style="padding:7px 13px;border-radius:10px;cursor:pointer;font-size:13px;font-weight:700;background:' + (S.tab === t0[0] ? 'var(--hl,#ff0082)' : 'transparent') + ';color:' + (S.tab === t0[0] ? 'var(--qi,#fff)' : '#9d98c9') + '">' + t0[1] + '</span>').join('') + '</div>'
      + '<div id="dsTab" style="display:flex;flex-direction:column;gap:14px;flex:1;min-height:0;overflow-y:auto;overflow-anchor:none;padding:6px 10px 30px 0;-webkit-mask-image:linear-gradient(to bottom,#000 calc(100% - 30px),transparent);mask-image:linear-gradient(to bottom,#000 calc(100% - 30px),transparent)">' + tabHtml(S) + '</div>'
      + '<div style="flex:none;margin-top:6px;padding:16px 18px 18px;border-radius:16px;background:var(--bg0);display:flex;flex-direction:column;gap:14px">'
      + '<div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap"><span style="font-size:14px;font-weight:800;color:#fff">Ausgewähltes Objekt</span><span id="dsSelName"></span><span style="flex:1"></span><span style="font-size:11.5px;color:var(--mut,#9d98c9)">Das, was du in der Vorschau angeklickt hast</span></div>'
      + '<div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap">' + mn2('Größe', num('dsSz', 30, 150, 100, '%')) + mn2('Drehung', num('dsRt', -180, 180, 0, '°')) + '<button type="button" data-act="straight" style="' + btnS + ';flex:1 1 auto;padding-left:9px;padding-right:9px;white-space:nowrap">Rotation zurücksetzen</button><button type="button" data-act="center" title="Setzt das angeklickte Objekt in die Mitte des Plakats" style="' + btnS + ';flex:1 1 auto;padding-left:9px;padding-right:9px;white-space:nowrap">Vertikal zentrieren</button><button type="button" data-act="auto" title="Ordnet Überschrift und Banner automatisch an und zentriert alles" style="' + btnS + ';flex:1 1 auto;padding-left:9px;padding-right:9px;white-space:nowrap">Alles mittig zentrieren</button></div>'
      + '<div id="dsSameBox" style="display:flex;align-items:center;gap:14px;padding:0"><button type="button" id="dsSameBtn" data-act="same" style="flex:none;padding:10px 16px;border-radius:10px;border:0;background:var(--hl,#ff0082);color:var(--qi,#fff);font-size:13px;font-weight:800;cursor:pointer;font-family:inherit">Auf alle Tage übernehmen</button><span id="dsSameTx" style="flex:1;min-width:0;font-size:12px;color:var(--mut,#9d98c9);line-height:1.4"></span><span id="dsDirty" style="flex:none;font-size:12px;font-weight:700;color:var(--mut,#9d98c9);white-space:nowrap"></span><button type="button" id="dsDiscard" data-act="discard" title="Alle Änderungen seit dem letzten Speichern zurücknehmen" style="' + btnS + ';flex:none">Verwerfen</button><button type="button" id="dsSave" data-act="dgsave" title="Änderungen übernehmen" style="flex:none;padding:10px 18px;border-radius:10px;border:0;background:var(--hl,#ff0082);color:var(--qi,#fff);font-size:13px;font-weight:800;cursor:pointer;font-family:inherit">Speichern</button></div></div></div>'
      + '<div style="position:relative;padding:16px 18px;background:var(--bg0);display:flex;flex-direction:column;align-items:center;gap:10px;min-height:0;overflow:hidden">'
      + '<div id="dsCvWrap" style="flex:1 1 0;min-height:140px;width:100%;position:relative;overflow:hidden;display:flex;align-items:center;justify-content:center"><div style="position:relative;display:flex;flex:none"><canvas id="dsCv" style="border-radius:16px;touch-action:none;cursor:default"></canvas><span id="dsToast" style="position:absolute;left:8px;right:8px;top:4px;z-index:3;pointer-events:none;font-size:12.5px;font-weight:700;color:#7fe3a3;background:rgba(12,7,32,.88);padding:6px 10px;border-radius:10px;opacity:0;transition:opacity .2s;text-align:center"></span><div id=\"dsPv\" style=\"display:none;position:absolute;left:0;right:0;bottom:0;z-index:4;align-items:center;gap:12px;padding:38px 16px 12px;border-radius:0 0 16px 16px;background:linear-gradient(to top,rgba(0,0,0,.5),rgba(0,0,0,0));opacity:0;transition:opacity .25s;pointer-events:none\"><button type=\"button\" id=\"dsPvBtn\" data-act=\"pvplay\" title=\"Abspielen / anhalten\" aria-label=\"Abspielen\" style=\"flex:none;width:26px;height:26px;display:inline-flex;align-items:center;justify-content:center;border:0;background:none;color:rgba(255,255,255,.9);cursor:pointer;padding:0\"></button><div id=\"dsPvBar\" title=\"Klicken oder ziehen zum Spulen\" style=\"flex:1;min-width:0;height:20px;display:flex;align-items:center;cursor:pointer;touch-action:none\"><div style=\"position:relative;width:100%;height:4px;border-radius:2px;background:rgba(0,0,0,.9)\"><div id=\"dsPvFill\" style=\"position:absolute;left:0;top:0;bottom:0;width:0;border-radius:2px;background:#fff\"></div></div></div><span id=\"dsPvT\" style=\"flex:none;font-size:11px;font-weight:700;color:rgba(255,255,255,.9);text-shadow:0 1px 3px rgba(0,0,0,.8);font-variant-numeric:tabular-nums;text-align:right;min-width:58px\"></span></div></div></div>'
      + '<div style="position:relative;display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:10px;width:100%;flex:none"><span style="justify-self:start"><button type="button" id="dsInfo" data-act="info" title="Bedienung der Vorschau" aria-label="Bedienung der Vorschau" style="flex:none;width:36px;height:32px;display:inline-flex;align-items:center;justify-content:center;border-radius:10px;cursor:pointer;color:#fff;border:0;background:var(--btn)"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 11v6"/><circle cx="12" cy="7.6" r="0.6" fill="currentColor"/></svg></button></span><span style="display:inline-flex;gap:8px;flex:none"><button type="button" id="dsUndo" data-act="undo" title="Zurück (Strg+Z)" aria-label="Zurück" style="flex:none;width:36px;height:32px;display:inline-flex;align-items:center;justify-content:center;border-radius:10px;cursor:pointer;color:#fff;border:0;background:var(--btn)"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/></svg></button><button type="button" id="dsRedo" data-act="redo" title="Wiederholen (Strg+Y)" aria-label="Wiederholen" style="flex:none;width:36px;height:32px;display:inline-flex;align-items:center;justify-content:center;border-radius:10px;cursor:pointer;color:#fff;border:0;background:var(--btn)"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 14 5-5-5-5"/><path d="M20 9H9.5a5.5 5.5 0 0 0 0 11H13"/></svg></button></span><span style="justify-self:end"><button type="button" id="dsLupe" data-act="lupe" title="Lupe an/aus – mit der Maus über die Vorschau fahren, Mausrad = Zoom" style="flex:none;width:36px;height:32px;display:inline-flex;align-items:center;justify-content:center;border-radius:10px;cursor:pointer;color:#fff;border:0;background:var(--btn)"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/></svg></button></span><div id="dsInfoPop" style="display:none;position:absolute;z-index:6;left:0;right:0;bottom:calc(100% + 8px);padding:12px 14px;border-radius:12px;background:var(--bg2);border:1px solid rgba(255,255,255,.14);font-size:12.5px;line-height:1.6;color:var(--mut,#9d98c9)"><b style="display:block;margin-bottom:4px;color:#fff">So bedienst du die Vorschau</b>Ziehen · Ecken vergrößern · Seitengriffe = Breite (Überschrift auch Höhe) · ↻ drehen · <b>Strg</b> = ohne Einrasten · Pfeiltasten = 1 px</div></div>'
      + '<div style="width:100%;height:1px;flex:none;background:rgba(255,255,255,.14)"></div>'
      + '<div id="dsFmt" style="width:100%"></div>'
      + '<div style="display:flex;gap:8px;width:100%;flex:none"><button type="button" data-act="copy" style="display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:12px 16px;border-radius:12px;border:0;background:var(--btn);color:#fff;font-size:14px;font-weight:700;cursor:pointer;font-family:inherit"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="12" height="12" rx="2.5"/><path d="M5 15V6.5A2.5 2.5 0 0 1 7.5 4H15"/></svg>Kopieren</button><button type="button" id="dsPng" data-act="png" style="flex:1;padding:12px;border-radius:12px;border:0;background:var(--hl,#ff0082);color:var(--qi,#fff);font-size:14px;font-weight:800;cursor:pointer;font-family:inherit"><span id="dsPngT">Als Bild speichern</span></button><button type="button" id="dsPngI" data-act="pngimg" title="Speichert das Bild, das der Player gerade anzeigt (bei Pause genau dieses Standbild)" style="flex:1;display:none;padding:12px;border-radius:12px;border:0;background:var(--hl,#ff0082);color:var(--qi,#fff);font-size:14px;font-weight:800;cursor:pointer;font-family:inherit">Bild speichern</button></div>'
      + '<div id="dsLoupe" style="display:none;position:fixed;z-index:9999;pointer-events:none;width:204px;height:204px;border-radius:14px;overflow:hidden;border:2px solid var(--hl,#ff0082);box-shadow:0 14px 40px rgba(0,0,0,.65);background:#0b0820"><canvas id="dsLoupeCv" width="204" height="204" style="display:block"></canvas><span id="dsLoupeZ" style="position:absolute;right:6px;bottom:4px;font-size:10.5px;font-weight:800;color:#fff;background:rgba(0,0,0,.6);padding:1px 6px;border-radius:6px"></span></div>'
      + '<div id="dsRec" style="display:none;position:absolute;inset:0;z-index:5;background:rgba(10,6,28,.9);flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:30px;text-align:center"><span id="dsRecT" style="font-size:14px;font-weight:800"></span><div style="width:100%;height:10px;border-radius:6px;background:#2a2252;overflow:hidden"><div id="dsRecB" style="height:100%;width:0;background:var(--hl,#ff0082)"></div></div><button type="button" data-act="reccancel" style="' + btnCss + '">Abbrechen</button></div></div></div>';
  }
  function controls(S) {
    const r = S.root, tb = q(r, '#dsTab'), sy = tb.scrollTop; tb.innerHTML = tabHtml(S); pvCards(S); if (tb.scrollTop !== sy) tb.scrollTop = sy; /* Scroll-Position beim Neuzeichnen halten – sonst wandert die Leiste mit jedem Klick */
    q(r, '#dsTabs').querySelectorAll('[data-tab]').forEach((t0) => { const on = t0.dataset.tab === S.tab; t0.style.background = on ? 'var(--hl,#ff0082)' : 'transparent'; t0.style.color = on ? 'var(--qi,#fff)' : '#9d98c9'; });
    const fcard = (a, xs) => '<span data-fmt="' + a[0] + '"' + (a[3] ? ' title="' + a[3] + '"' : '') + ' style="' + (xs || '') + 'display:flex;align-items:center;justify-content:center;gap:8px;padding:9px 4px;border-radius:10px;cursor:pointer;font-size:12.5px;font-weight:700;border:0;color:' + (S.cfg.fmt === a[0] ? 'var(--qi,#fff)' : '#fff') + ';background:' + (S.cfg.fmt === a[0] ? 'var(--hl,#ff0082)' : 'var(--btn)') + '"><svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" style="flex:none"><rect x="' + (10 - a[2][0] / 2) + '" y="' + (10 - a[2][1] / 2) + '" width="' + a[2][0] + '" height="' + a[2][1] + '" rx="2.2"' + (a[0] === 'custom' ? ' stroke-dasharray="3 2.4"' : '') + '/></svg>' + a[1] + '</span>';
    q(r, '#dsFmt').innerHTML = '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px">' + [['9:16', '9:16', [10, 18], 'Story'], ['4:5', '4:5', [13, 16], 'Beitrag'], ['1:1', '1:1', [15, 15], 'Quadrat']].map((a) => fcard(a)).join('') + '</div>'
      + '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:8px;align-items:center">' + fcard(['custom', 'Eigene', [14, 12]]) + (S.cfg.fmt === 'custom' ? '<label style="display:flex;align-items:center;gap:6px;font-size:12px;color:var(--mut,#9d98c9)">Breite<input type="number" id="dsN_cw" min="100" max="4096" step="10" value="' + S.cfg.cw + '" style="' + inpCss + ';flex:1;min-width:0;width:100%"></label><label style="display:flex;align-items:center;gap:6px;font-size:12px;color:var(--mut,#9d98c9)">Höhe<input type="number" id="dsN_ch" min="100" max="4096" step="10" value="' + S.cfg.ch + '" style="' + inpCss + ';flex:1;min-width:0;width:100%"></label>' : '<span style="grid-column:span 2;font-size:11.5px;color:var(--mut,#9d98c9)">Breite und Höhe selbst eingeben (Pixel)</span>') + '</div>';
    const pb = q(r, '#dsPngT'), hasMov = (S.vid && S.cfg.vion !== false) || hasGif(S); if (pb) pb.textContent = hasMov ? 'Video speichern' : 'Als Bild speichern'; const pbi = q(r, '#dsPngI'); if (pbi) pbi.style.display = hasMov ? 'block' : 'none'; /* mit Video oder GIF: zwei Knöpfe nebeneinander – Video oder das aktuelle Standbild */
    info(S);
  }

  window.BL0KZ_Designer = { open: open, close: close, _test: { FMT: FMT, DEF: DEF, weekText: weekText, cur: () => cur, bbox: (k) => bbox(cur, k), Hk: (k) => Hk(cur, k), B: () => bset(cur) } };
})();
