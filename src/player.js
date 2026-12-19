/* bl0kz – Player für die Seite „Content Creator“ (läuft auf http://localhost:<port>/player)
 * Zeigt Streams aus dem Content-Ordner: lokales VOD oder Twitch-VOD, Clips, den aufgezeichneten Chat
 * (mit Abzeichen und Emotes) und eine Timeline mit allen Ereignissen. Alles hängt an der echten Uhrzeit. */
(() => {
  'use strict';
  const Q = new URLSearchParams(location.search);
  const K = Q.get('k') || '';
  const POP = Q.get('pop') === '1';
  if (POP) document.body.classList.add('pop');
  if (Q.get('embed') === '1') document.body.classList.add('embed');
  // Darstellung aus dem Hauptfenster: Animationen aus, Highlight-/Hover-Farbe
  try {
    const col = (v) => (/^#[0-9a-f]{6}$/i.test(v || '') ? v : '');
    const rs = document.documentElement.style;
    if (col(Q.get('hl'))) rs.setProperty('--hl', Q.get('hl'));
    if (col(Q.get('hv'))) rs.setProperty('--hover', Q.get('hv'));
    if (col(Q.get('qi'))) rs.setProperty('--qi', Q.get('qi'));
    // Flächenfarben (Theme): Hintergrund, Karten, Menüs, Buttons
    const sf = { b0: ['--bg', '--bg0'], b1: ['--bg1', '--panel'], b2: ['--bg2', '--panel2', '--ctl'], bt: ['--ctl-h'] };
    if (col(Q.get('mu'))) { rs.setProperty('--sub', Q.get('mu')); rs.setProperty('--mut', Q.get('mu')); }
    if (col(Q.get('dm'))) { rs.setProperty('--dim', Q.get('dm')); }
    Object.keys(sf).forEach((k) => { if (col(Q.get(k))) sf[k].forEach((v) => rs.setProperty(v, Q.get(k))); });
    if (Q.get('anim') === '0') document.documentElement.classList.add('noanim');
  } catch (e) { /* egal */ }
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const qs = (o) => Object.keys(o || {}).map((k) => '&' + k + '=' + encodeURIComponent(o[k] == null ? '' : o[k])).join('');
  // Eingebettet im Hauptfenster: wird die Ansicht von einem Popup verdeckt, bleibt das Layout gleich und es wird nur beschnitten
  if (/[?&]embed=1/.test(location.search)) { let ck = ''; setInterval(() => { fetch('/api/cc/crop?k=' + K).then((r) => r.json()).then((r) => { const c = r && r.v; const k = c ? [c.w, c.h, c.ox, c.oy].join() : ''; if (k === ck) return; ck = k; const d = document.documentElement.style; if (c) { d.width = c.w + 'px'; d.height = c.h + 'px'; d.transformOrigin = '0 0'; d.transform = 'translate(' + (-c.ox) + 'px,' + (-c.oy) + 'px)'; } else { ['width', 'height', 'transform', 'transformOrigin'].forEach((x) => d.removeProperty(x === 'transformOrigin' ? 'transform-origin' : x)); } }).catch(() => {}); }, 250); }
  const PLAY_I = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 4.5v15l13-7.5z" fill="currentColor"/></svg>', PAUSE_I = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 4h3.5v16H7zM13.5 4H17v16h-3.5z" fill="currentColor"/></svg>';
  function setPlay(paused) { const b = document.getElementById('bPlay'); const k = paused ? 'p' : 'q'; if (b.dataset.k !== k) { b.dataset.k = k; b.innerHTML = paused ? PLAY_I : PAUSE_I; } }
  setPlay(true);
  const apiRaw = (p, o) => fetch('/api/cc/' + p + '?k=' + K + qs(o)).then((r) => r.json()).catch((e) => ({ error: String(e && e.message || e) }));
  // Rückgängig/Wiederholen: vor jeder Änderung an den Video-Elementen wird der Stand (vods in stream.json) gemerkt
  const U = { undo: [], redo: [], dir: '', t: 0 };
  function undoUpd() { const a = $('bUndo'), b = $('bRedo'); if (a) a.disabled = !U.undo.length; if (b) b.disabled = !U.redo.length; }
  function undoReset() { U.undo = []; U.redo = []; undoUpd(); }
  async function undoSnap() { if (!S.cur || S.cur.kind !== 'local') return; if (U.dir !== S.cur.name) { U.dir = S.cur.name; U.undo = []; U.redo = []; } if (Date.now() - U.t < 800) { U.t = Date.now(); return; } const r = await apiRaw('vodset', { dir: S.cur.name }); if (r && Array.isArray(r.vods)) { U.undo.push(JSON.stringify({ vods: r.vods, sel: S.selVod })); if (U.undo.length > 60) U.undo.shift(); U.redo = []; U.t = Date.now(); undoUpd(); } }
  const api = (p, o) => ((p === 'vodsync' || p === 'vodrm') && !(o && o.noundo)) ? undoSnap().then(() => apiRaw(p, o)) : apiRaw(p, o);
  const furl = (p) => '/f?k=' + K + '&p=' + encodeURIComponent(p);
  const ls = (p) => fetch('/ls?k=' + K + '&p=' + encodeURIComponent(p)).then((r) => r.json()).catch(() => []);
  const ftext = (p) => fetch(furl(p)).then((r) => (r.ok ? r.text() : '')).catch(() => '');
  const fjson = (p) => ftext(p).then((t) => { try { return t ? JSON.parse(t) : null; } catch (e) { return null; } });
  const VIDEXT = /\.(mp4|mkv|mov|flv|webm|m4v)$/i;
  let INFO = { base: '', sep: '\\' };
  const J = (...p) => p.filter((x) => x !== '' && x != null).join(INFO.sep);
  const pad = (n) => String(n).padStart(2, '0');
  const hms = (sec) => { sec = Math.max(0, Math.floor(sec || 0)); return Math.floor(sec / 3600) + ':' + pad(Math.floor(sec / 60) % 60) + ':' + pad(sec % 60); };
  const clock = (ms, s) => { const d = new Date(ms); return pad(d.getHours()) + ':' + pad(d.getMinutes()) + (s ? ':' + pad(d.getSeconds()) : ''); };
  const dayStr = (ms) => new Date(ms).toLocaleDateString('de-DE', { weekday: 'short', day: '2-digit', month: '2-digit', year: 'numeric' });
  const toast = (m) => { const t = $('toast'); t.textContent = m; t.style.display = 'block'; clearTimeout(toast.t); toast.t = setTimeout(() => { t.style.display = 'none'; }, 2600); };

  // Ereignis-Arten (Spuren in der Timeline + Filter)
  const CATS = [
    { id: 'chat', name: 'Chat', c: '#7c6cff' },
    { id: 'sub', name: 'Sub', c: '#f2c94c', tt: ['tw.sub', 'tw.giftbomb', 'tw.watchstreak'] }, /* von Twitch registrierte Subs (neu, geschenkt) */
    { id: 'subt1', name: 'Sub T1', c: '#ffe08a' }, { id: 'subt2', name: 'Sub T2', c: '#ffb347' }, { id: 'subt3', name: 'Sub T3', c: '#ff7a59' }, /* im Chat gepostete Subs (Resub mit Nachricht), nach Stufe */
    { id: 'bits', name: 'Bits', c: '#35d07f', tt: ['tw.bits', 'tw.powerup', 'tw.combo'] },
    { id: 'follow', name: 'Follows', c: '#ff5c8a', tt: ['tw.follow'] },
    { id: 'raid', name: 'Raids', c: '#4dd0e1', tt: ['tw.raid'] },
    { id: 'shout', name: 'Shoutouts', c: '#6c8cff', tt: ['tw.shoutout', 'tw.shoutoutout'] },
    { id: 'reward', name: 'Kanalpunkte', c: '#a98bff', tt: ['tw.reward', 'tw.autoreward'] },
    { id: 'hype', name: 'Hype', c: '#ff8a3d', tt: ['tw.hype', 'tw.goal', 'tw.charity'] },
    { id: 'poll', name: 'Umfragen', c: '#ff6ad5', tt: ['tw.poll', 'tw.prediction'] },
    { id: 'mod', name: 'Moderation', c: '#8d87c0', tt: ['tw.moderation', 'tw.ban', 'tw.shield'] },
    { id: 'run', name: 'Buttons', c: '#e4ff00', k: ['run'] },
    { id: 'cmd', name: 'Commands', c: '#e8e4ff', k: ['cmd'] },
    { id: 'clip', name: 'Clips', c: '#ff0082', k: ['clip', 'twclip'] },
    { id: 'other', name: 'Sonstiges', c: '#a49fcf' },
  ];
  /* Spuren der Zeitleiste, die keine Ereignis-Art sind: eigene Ein/Aus-Knöpfe (Reihenfolge wie in der Zeitleiste) */
  const LANEC = [
    { id: 'l_tw', name: 'Twitch', c: '#9146ff' }, { id: 'l_vid', name: 'Video', c: '#ff2d95' },
    { id: 'l_ctw', name: 'Clip (Twitch)', c: '#9146ff' }, { id: 'l_clo', name: 'Clip (lokal)', c: '#ff0082' },
    { id: 'l_act', name: 'Aktivität', c: '#8b5cf6' }, { id: 'l_game', name: 'Kategorie', c: '#6c8cff' },
    { id: 'l_view', name: 'Live-Zuschauer', c: '#a98bff' }, { id: 'l_uniq', name: 'Eindeutige Chatter', c: '#35d07f' },
    { id: 'l_mark', name: 'Marker', c: '#e4ff00' }, { id: 'l_exp', name: 'Exporte', c: '#4dd0e1' },
  ];
  const catOf = (it) => { if (it.k === 'msg') return 'chat'; if (it.k === 'ev' && it.tt === 'tw.sub' && it.d && it.d.kind === 'Resub') return 'subt' + Math.min(3, Math.max(1, parseInt(it.d.tier, 10) || 1)); for (const c of CATS) { if (c.k && c.k.indexOf(it.k) >= 0) return c.id; if (c.tt && it.k === 'ev' && c.tt.indexOf(it.tt) >= 0) return c.id; } return it.k === 'ev' ? 'other' : ''; };
  const CC = {}; CATS.forEach((c) => { CC[c.id] = c; });
  /* Commands: jede Chat-Nachricht, die mit ! beginnt (auch fremde wie !followage oder !hug), plus bl0kz-Commands, die zu keiner solchen Nachricht gehören */
  const cmdWord = (o) => { const m = /^!(\S+)/.exec(String(o.m || '').trim()); return m ? m[1].toLowerCase() : ''; };
  function cmdItems() {
    const key = S.items.length + ':' + (S.cur && S.cur.name) + ':' + S.chatSrc; if (S._cm && S._cm.key === key) return S._cm.list;
    const msgs = S.items.filter((o) => o.k === 'msg' && cmdWord(o)); const list = msgs.slice();
    S.items.forEach((o) => { if (o.k !== 'cmd') return; const w = String(o.tr || '').toLowerCase().replace(/^!/, '').split(/\s+/)[0]; const dup = msgs.some((m) => Math.abs(m.t - o.t) < 6000 && (w ? cmdWord(m) === w : String(m.u || m.n || '').toLowerCase() === String(o.u || '').toLowerCase())); if (!dup) list.push(o); });
    list.sort((x, y) => x.t - y.t); S._cm = { key: key, list: list }; return list;
  }
  const inCat = (o, id) => (id === 'cmd' ? (o.k === 'cmd' || (o.k === 'msg' && !!cmdWord(o))) : catOf(o) === id);
  let filt = {}; try { filt = JSON.parse(localStorage.getItem('bl0kz.ccFilt') || '{}'); } catch (e) {}
  const filtOn = (id) => filt[id] !== false;
  /* Videos, die in der Zeitleiste ausgeblendet sind (pro Stream gemerkt) */
  const hvKey = () => 'bl0kz.ccHideV.' + ((S.cur && S.cur.name) || '');
  const hvSet = () => { const k = hvKey(); if (S._hvK !== k) { S._hvK = k; try { S._hv = new Set(JSON.parse(localStorage.getItem(k) || '[]')); } catch (e) { S._hv = new Set(); } } return S._hv; };
  const hvSave = () => { try { localStorage.setItem(hvKey(), JSON.stringify(Array.from(hvSet()))); } catch (e) {} };

  let jump0 = true;
  const S = { jump: jump0, v0: 0, v1: 1, streams: [], cur: null, items: [], del: {}, em: {}, bd: {}, vods: [], tw: null, clips: [], twClips: null, src: null, P: null, tab: 'vod', R0: 0, R1: 1, shown: -1, hi: [], follow: true, itemsOwn: [], itemsTw: [], autoChat: {} };
  try { S.chatSrc = localStorage.getItem('bl0kz.ccChatSrc') || 'own'; } catch (e) { S.chatSrc = 'own'; }
  // Simpel / Advanced (Zeitleiste) und Chat- / Aktivitäts-Ansicht (rechte Leiste) – bleiben über Neustarts
  const SIMPLE = { run: 1, cmd: 1, clip: 1 };
  try { S.adv = localStorage.getItem('bl0kz.ccAdv') === '1'; S.pan = localStorage.getItem('bl0kz.ccPan') === 'act' ? 'act' : 'chat'; } catch (e) { S.adv = false; S.pan = 'chat'; }
  S.actTab = 'all'; S.actSel = 0; S.actOpen = {};

  // ---------------------------------------------------------------- Streams laden
  // ---------------------------------------------------------------- Einstellungen, Verlauf (bleiben über Neustarts)
  const apiPost0 = (p, o) => fetch('/api/cc/' + p + '?k=' + K, { method: 'POST', body: JSON.stringify(o) }).then((r) => r.json()).catch(() => ({}));
  const DLRE = /^Twitch-VOD /i;
  const lsa = (p) => ls(p).then((r) => (Array.isArray(r) ? r : []));
  S.rk = 'week'; S.page = 0; S.per = 20; S.q = ''; S.qf = { vod: true, clips: true, maker: true }; S.mode = 'list'; S.hist = []; S.idx = {}; S.match = {}; S.twAll = null;
  const saveUi = () => apiPost0('kv', { n: 'ui', v: { per: S.per, rk: S.rk, hist: S.hist } });
  function viewMode(m) { S.mode = m; document.body.classList.toggle('pv', m === 'play'); if (m !== 'play') document.body.classList.remove('cfull'); api('mode', { m: m }); }
  const streamOf = (name) => S.streams.find((x) => x.name === name);
  const titleOf = (s) => (s.meta && s.meta.title) || (s.twVod && s.twVod.title) || s.name.slice(19) || 'Stream';
  // ---------------------------------------------------------------- Daten zu einem Stream (für die Liste)
  function infoOf(s) {
    if (s.inf) return s.inf;
    if (s.kind !== 'local') return (s.inf = Promise.resolve({ self: [], dl: [], vods: [], clips: 0, exp: 0, th: [] }));
    s.inf = Promise.all([lsa(J(s.dir, 'VOD')), lsa(J(s.dir, 'Clips')), lsa(J(s.dir, 'Exporte')), lsa(J(s.dir, 'Thumbnails'))]).then(([v, c, e, t]) => {
      const vods = v.filter((f) => !f.d && VIDEXT.test(f.n)); const cj = c.filter((f) => !f.d && /\.json$/i.test(f.n)).length;
      return { self: vods.filter((f) => !DLRE.test(f.n)), dl: vods.filter((f) => DLRE.test(f.n)), vods: vods, clips: cj || c.filter((f) => !f.d && VIDEXT.test(f.n)).length, exp: e.filter((f) => !f.d && /\.mp4$/i.test(f.n)).length, th: t.filter((f) => !f.d && /^t\d\d\.jpg$/i.test(f.n)).map((f) => f.n).sort() };
    });
    return s.inf;
  }
  // Raids, Subs (jedes Geschenk zählt einzeln) und neue Follower aus dem aufgezeichneten Protokoll
  function evCount(s) {
    if (s.evc) return s.evc; if (s.kind !== 'local') return (s.evc = Promise.resolve(null));
    s.evc = ftext(J(s.dir, 'chat.jsonl')).then((tx) => { const c = { raid: 0, sub: 0, follow: 0 }; let gb = 0, gs = 0; String(tx || '').split('\n').forEach((ln) => { if (ln.indexOf('"tw.') < 0) return; try { const o = JSON.parse(ln); const d = o.d || {}; if (o.tt === 'tw.raid') c.raid++; else if (o.tt === 'tw.follow') c.follow++; else if (o.tt === 'tw.sub') { c.sub++; if (d.kind === 'Geschenk') gs++; } else if (o.tt === 'tw.giftbomb') gb += parseInt(d.amount, 10) || 0; } catch (e) {} }); if (gb > gs) c.sub += gb - gs; return c; });
    return s.evc;
  }
  const srcOpts = (s, inf) => { const o = []; if (inf.vods.length) o.push(['local', 'Lokal']); if (s.twVod) o.push(['twitch', 'Twitch']); if (inf.self.length && inf.dl.length) o.push(['twdl', 'Twitch-Download']); return o; };
  const twCount = (s) => (S.twAll ? S.twAll.filter((c) => c.start >= s.start - 60000 && c.start <= (s.end || Date.now()) + 60000).length : null);
  async function loadTwAll() {
    if (S.twAll || S.twBusy || !S.streams.length) return; S.twBusy = true;
    const oldest = S.streams.reduce((m, s) => Math.min(m, s.start), Date.now());
    const r = await api('twclips', { from: new Date(oldest - 864e5).toISOString(), to: new Date().toISOString() });
    S.twAll = (r && r.clips) || []; S.twBusy = false; if (S.mode === 'list') renderList();
  }
  // Suche: lokale Clips aller Streams einmal einlesen
  async function loadIdx() {
    if (S.idxDone || S.idxBusy) return; S.idxBusy = true;
    const L = S.streams.filter((s) => s.kind === 'local'); let i = 0;
    const work = async () => { while (i < L.length) { const s = L[i++]; const fl = (await lsa(J(s.dir, 'Clips'))).filter((f) => !f.d && /\.json$/i.test(f.n)); const m = await Promise.all(fl.map((f) => fjson(J(s.dir, 'Clips', f.n)))); S.idx[s.name] = m.filter((c) => c && c.format === 'bl0kz-clip').map((c) => ({ title: String(c.title || ''), by: String(c.by || '') })); } };
    await Promise.all([work(), work(), work(), work()]); S.idxDone = true; S.idxBusy = false; if (S.mode === 'list') renderList();
  }
  function matchOf(s) {
    const q = S.q.trim().toLowerCase(); if (!q) return null; const hits = [];
    const games = ((s.meta && s.meta.games) || []).map((g) => g.name).join(' ') + ' ' + ((s.meta && s.meta.game) || '');
    if (S.qf.vod && (titleOf(s) + ' ' + games + ' ' + dayStr(s.start)).toLowerCase().indexOf(q) >= 0) hits.push('VOD');
    const cl = (S.idx[s.name] || []).concat((S.twAll || []).filter((c) => c.start >= s.start - 60000 && c.start <= (s.end || Date.now()) + 60000).map((c) => ({ title: c.title || '', by: c.creator || '' })));
    if (S.qf.clips) { const h = cl.find((c) => c.title.toLowerCase().indexOf(q) >= 0); if (h) hits.push('Clip: „' + h.title + '“'); }
    if (S.qf.maker) { const h = cl.find((c) => c.by.toLowerCase().indexOf(q) >= 0); if (h) hits.push('Ersteller: ' + h.by); }
    return hits;
  }
  function inRange(s) { if (S.rk === 'all') return true; if (S.rk === 'last') return s === S.streams[0]; const d = S.rk === 'week' ? 7 : S.rk === 'month' ? 30 : 365; return s.start >= Date.now() - d * 864e5; }
  function listedAll() { if (S.q.trim()) { S.match = {}; return S.streams.filter((s) => { const h = matchOf(s); if (h && h.length) { S.match[s.name] = h.join(' · '); return true; } return false; }); } return S.streams.filter(inRange); }
  function listed() { const all = listedAll(); const per = S.per || 20; const pages = Math.max(1, Math.ceil(all.length / per)); if (S.page >= pages) S.page = pages - 1; if (S.page < 0) S.page = 0; return all.slice(S.page * per, (S.page + 1) * per); }
  // ---------------------------------------------------------------- Vorschaubilder (10 pro Stream, Ordner „Thumbnails“)
  S.thQ = Promise.resolve();
  function genThumbs(s, inf) {
    if (s.kind !== 'local' || s.thTried || inf.th.length >= 10 || !s.end || !inf.vods.length) return; s.thTried = true;
    const f = (inf.self[0] || inf.dl[0]); const hit = ((s.meta && s.meta.vods) || []).find((v) => String(v.file || '').split(/[\\/]/).pop() === f.n);
    const dur = hit && hit.start && hit.end ? (Date.parse(hit.end) - Date.parse(hit.start)) / 1000 : (s.end - s.start) / 1000; if (dur < 20) return;
    S.thQ = S.thQ.then(async () => { if (S.mode !== 'list') { s.thTried = false; return; } s.thBusy = true; { const e0 = document.querySelector('.row[data-n="' + CSS.escape(s.name) + '"]'); if (e0) paintRow(e0, s, inf); } const r = await api('thumbs', { dir: s.name, file: J(s.dir, 'VOD', f.n), dur: dur }); s.thBusy = false; if (r && r.error) toast('Vorschaubilder: ' + r.error); if (r && !r.error && r.n === 0) toast('Vorschaubilder konnten nicht erstellt werden – Details im Protokoll (System)'); if (r && !r.error) { s.inf = null; const i2 = await infoOf(s); const el = document.querySelector('.row[data-n="' + CSS.escape(s.name) + '"]'); if (el) paintRow(el, s, i2); } });
  }
  const thUrls = (s, inf) => { const u = inf.th.map((n) => furl(J(s.dir, 'Thumbnails', n))); if (!u.length && s.twVod && s.twVod.thumb) u.push(s.twVod.thumb); return u; };
  // ---------------------------------------------------------------- Liste zeichnen
  const IC = { tw: '<svg width="14" height="14" viewBox="0 0 24 24" fill="#9146ff" aria-hidden="true"><path d="M4 2L2 6v14h5v3h3l3-3h4l5-5V2zm16 12l-3 3h-5l-3 3v-3H6V4h14z"/><path d="M15 8h2v5h-2zM10 8h2v5h-2z"/></svg>', fo: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>', di: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 3h12l4 4v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"/><path d="M7 3v6h8V3M7 21v-7h10v7"/></svg>' };
  function paintRow(el, s, inf) {
    const o0 = inf; inf = inf || { self: [], dl: [], vods: [], clips: 0, exp: 0, th: [] };
    const live = s.kind === 'local' && !s.end; const dur = s.end ? hms((s.end - s.start) / 1000) : 'läuft'; const o = srcOpts(s, inf); const tc = twCount(s); const th = thUrls(s, inf);
    const loaded = !!o0; if (loaded && (!s.pick || !o.some((x) => x[0] === s.pick))) s.pick = o.length === 1 ? o[0][0] : ''; else if (!loaded && !s.pick) s.pick = '';
    const games = ((s.meta && s.meta.games) || []).map((g) => g.name).filter((x, i, a) => a.indexOf(x) === i).join(', ');
    const ec = s.evcV; const noSrc = !o.length;
    el.innerHTML = '<div class="thw">' + (th.length ? '<img src="' + esc(th[0]) + '" alt="">' : '<span class="nth">' + (live ? '🔴' : '🎬') + '</span>') + '<span class="dur">' + dur + '</span>' + (s.thBusy ? '<span class="thb">Vorschau wird erstellt …</span>' : '') + '<div class="bar10"><i></i></div></div>'
      + '<div class="rb"><div class="rt" title="' + esc(titleOf(s)) + '">' + esc(titleOf(s)) + '</div><div class="rs">' + esc(dayStr(s.start)) + ' · ' + clock(s.start) + ' Uhr · ' + dur + (games ? ' · ' + esc(games) : '') + '</div>'
      + '<div class="rc"><b>Clips:</b><span title="Clips auf Twitch">' + IC.tw + 'Twitch ' + (tc == null ? '…' : tc) + '</span><span title="Lokale Clips">' + IC.fo + 'Lokal ' + inf.clips + '</span><span title="Exporte">' + IC.di + 'Exporte ' + inf.exp + '</span></div>'
      + (ec ? '<div class="rc"><span>Raids: <b>' + ec.raid + '</b></span><span>Subs: <b>' + ec.sub + '</b></span><span>Neue Follower: <b>' + ec.follow + '</b></span></div>' : '')
      + (S.match[s.name] ? '<div class="rm">' + esc(S.match[s.name]) + '</div>' : '') + '</div>'
      + '<div class="inds"><span class="ind' + (inf.vods.length ? ' on' : '') + '">Lokal</span><span class="ind tw' + (s.twVod ? ' on' : '') + '">Twitch</span>' + (inf.self.length && inf.dl.length ? '<span class="ind dl on">Twitch-Download</span>' : '') + '</div>'
      + '<div class="rr"><div class="ras"><select class="btn" data-a="src" aria-label="Quelle wählen"' + (noSrc ? ' hidden' : '') + '>' + (o.length ? '<option value="">Quelle wählen</option>' : '') + o.map((x) => '<option value="' + x[0] + '"' + (s.pick === x[0] ? ' selected' : '') + '>' + x[1] + '</option>').join('') + '</select>'
      + '<button class="btn pri" data-a="vod"' + (s.pick || (noSrc && o0) ? '' : ' disabled') + '>' + (noSrc && o0 ? 'Im Player ansehen' : 'VOD ansehen') + '</button><button class="btn" data-a="clips">Stream Clips ansehen</button></div></div>';
    const sel = el.querySelector('[data-a=src]'); sel.onchange = () => { s.pick = sel.value; el.querySelector('[data-a=vod]').disabled = !s.pick; };
    el.querySelector('[data-a=vod]').onclick = () => { if (s.pick || (!o.length && o0)) openStream(s, s.pick || '', 'vod'); };
    el.querySelector('[data-a=clips]').onclick = () => openStream(s, s.pick || '', 'clips');
    const w = el.querySelector('.thw'); const im = w.querySelector('img');
    w.onclick = () => { if (s.pick || (!o.length && o0)) openStream(s, s.pick || '', 'vod'); };
    if (th.length > 1 && im) { let last = 0; w.onmouseenter = () => th.forEach((u) => { const p = new Image(); p.src = u; }); w.onmousemove = (e) => { const r = w.getBoundingClientRect(); const i = Math.max(0, Math.min(th.length - 1, Math.floor(((e.clientX - r.left) / r.width) * th.length))); if (i !== last) { last = i; im.src = th[i]; } w.querySelector('.bar10 i').style.width = ((i + 1) / th.length) * 100 + '%'; }; w.onmouseleave = () => { last = 0; im.src = th[0]; }; }
  }
  function renderList() {
    if (S.mode !== 'list') return;
    const L = $('list'); const items = listed();
    $('lvRange').querySelectorAll('button').forEach((b) => b.classList.toggle('on', b.dataset.r === S.rk && !S.q.trim()));
    const all = listedAll(); const per = S.per || 20; const pages = Math.max(1, Math.ceil(all.length / per));
    $('pgInfo').textContent = 'Seite ' + (S.page + 1) + ' / ' + pages + ' · ' + all.length + ' Stream' + (all.length === 1 ? '' : 's'); $('pgPrev').disabled = S.page <= 0; $('pgNext').disabled = S.page >= pages - 1; $('pg').style.display = all.length > 0 ? 'flex' : 'none'; $('pgPer').value = String(S.per);
    if (S.q.trim() && (S.qf.clips || S.qf.maker)) { loadIdx(); loadTwAll(); }
    if (!items.length) { L.innerHTML = '<div class="empty">' + (S.q.trim() ? (S.idxBusy ? 'Suche läuft …' : 'Dazu wurde nichts gefunden.') : S.streams.length ? 'In diesem Zeitraum gab es keinen Stream. Wähle oben einen größeren Zeitraum.' : 'Noch keine Streams. Sobald du live gehst, erscheinen sie hier.') + '</div>'; return; }
    L.innerHTML = ''; L.scrollTop = 0;
    items.forEach((s) => { const el = document.createElement('div'); el.className = 'row'; el.dataset.n = s.name; L.appendChild(el); paintRow(el, s, null); infoOf(s).then((inf) => { if (!el.isConnected) return; paintRow(el, s, inf); genThumbs(s, inf); evCount(s).then((c) => { if (c && el.isConnected && !s.evcV) { s.evcV = c; paintRow(el, s, inf); } }); }); });
    loadTwAll();
    const hl = $('lvHist'); hl.innerHTML = '<option value="">Verlauf</option>' + S.hist.map((h, i) => { const s = streamOf(h.name); return s ? '<option value="' + i + '">' + esc(clock(s.start) + ' · ' + dayStr(s.start).replace(/^[^,]*, /, '') + ' · ' + titleOf(s)) + '</option>' : ''; }).join('');
  }
  $('lvRange').querySelectorAll('button').forEach((b) => { b.onclick = () => { S.rk = b.dataset.r; S.q = ''; $('lvQ').value = ''; S.page = 0; saveUi(); renderList(); }; });
  $('pgPer').onchange = () => { S.per = Math.min(100, Math.max(5, +$('pgPer').value || 20)); S.page = 0; saveUi(); renderList(); };
  $('pgPrev').onclick = () => { S.page = Math.max(0, S.page - 1); renderList(); }; $('pgNext').onclick = () => { S.page++; renderList(); };
  $('lvSrchBtn').onclick = () => { const sr = $('lvSr'); sr.classList.toggle('hidden'); if (!sr.classList.contains('hidden')) $('lvQ').focus(); else { S.q = ''; $('lvQ').value = ''; S.page = 0; renderList(); } };
  let qT = 0; $('lvQ').oninput = () => { clearTimeout(qT); qT = setTimeout(() => { S.q = $('lvQ').value; S.page = 0; renderList(); }, 250); };
  $('lvQf').querySelectorAll('button').forEach((b) => { b.onclick = () => { S.qf[b.dataset.f] = !S.qf[b.dataset.f]; b.classList.toggle('on', S.qf[b.dataset.f]); S.page = 0; renderList(); }; });
  $('lvSet').onclick = () => api('settings');
  $('lvFolder').onclick = () => { if (INFO.base) api('open', { p: INFO.base }); };
  $('lvHist').onchange = () => { const h = S.hist[+$('lvHist').value]; $('lvHist').value = ''; if (!h) return; const s = streamOf(h.name); if (!s) return; if (h.rk) S.rk = h.rk; S.q = h.q || ''; S.page = h.page || 0; openStream(s, h.src || '', h.tab || 'vod'); };
  // ---------------------------------------------------------------- Stream im Player öffnen / zurück zur Liste
  function tabUi(t) { S.tab = t; $('tabs').querySelectorAll('button').forEach((b) => b.classList.toggle('on', b.dataset.t === t)); $('stagewrap').classList.toggle('hidden', t !== 'vod'); $('clips').classList.toggle('hidden', t !== 'clips'); }
  /* Merkt sich pro Stream, wo man zuletzt im VOD war (Zeit + ob Twitch- oder lokales Video), damit man dort weitermachen kann */
  const POSK = 'bl0kz.ccPos';
  const posAll = () => { try { return JSON.parse(localStorage.getItem(POSK) || '{}') || {}; } catch (e) { return {}; } };
  const posGet = (name) => posAll()[name] || null;
  function posPut(name, rec) { const m = posAll(); if (rec) m[name] = rec; else delete m[name]; const ks = Object.keys(m); if (ks.length > 80) ks.sort((x, y) => (m[x].w || 0) - (m[y].w || 0)).slice(0, ks.length - 80).forEach((k) => { delete m[k]; }); try { localStorage.setItem(POSK, JSON.stringify(m)); } catch (e) {} }
  function posSave() {
    if (!S.cur || !S.src || !S.P || S.aligning) return; const ms = nowMs(), c = S.P.cur(), d = S.P.dur ? S.P.dur() : 0; if (!(ms > 0) || !(c > 3)) return;
    if (d > 0 && c > d - 20) { posPut(S.cur.name, null); return; } /* bis zum Ende geschaut: nächstes Mal wieder von vorn */
    posPut(S.cur.name, { t: Math.round(ms), k: S.src.kind === 'twitch' ? 'twitch' : 'local', w: Date.now() });
  }
  async function openStream(s, src, tab, at) {
    if (!at && (tab || 'vod') === 'vod') { const sp = posGet(s.name); if (sp && sp.t > s.start && sp.t < (s.end || Date.now()) - 20000) { at = sp.t; if (!src && sp.k === 'twitch') src = 'twitch'; setTimeout(() => toast('Weiter bei ' + hms((sp.t - s.start) / 1000)), 900); } }
    S.hist = [{ name: s.name, src: src || '', tab: tab || 'vod', rk: S.rk, q: S.q, page: S.page }].concat(S.hist.filter((h) => h.name !== s.name)).slice(0, 10); saveUi();
    viewMode('play'); tabUi(tab || 'vod'); S.srcWant = src || '';
    await select(s, at || 0, src || '');
  }
  addEventListener('pagehide', () => { posSave(); });
  function backToList() { posSave(); if (E.open) edClose(); if (T.open && !T.busy) tcClose(); stopPlayer(); S.src = null; S.cur = null; fullSet(false); viewMode('list'); renderList(); }
  $('btnBack').onclick = backToList;
  // ---------------------------------------------------------------- Vollbild (ganzes Fenster, auch über das Hauptmenü)
  S.full = false;
  function fullSet(on) { on = !!on; if (S.full === on) return; S.full = on; document.body.classList.toggle('cfull', on); $('bFullT').textContent = on ? 'Vollbild beenden' : 'Vollbild'; api('fs', { on: on ? 1 : 0 }); }
  async function boot(again) {
    const info = await api('info');
    if (info && !info.error) INFO = Object.assign(INFO, info);
    const ui = await api('kv', { n: 'ui' }).then((r) => (r && r.v) || {}); if (!again) { if (ui.per) S.per = Math.min(100, Math.max(5, +ui.per)); if (ui.rk && ['last', 'week', 'month', 'year', 'all'].indexOf(ui.rk) >= 0) S.rk = ui.rk; S.hist = Array.isArray(ui.hist) ? ui.hist.slice(0, 10) : []; }
    const out = [];
    if (INFO.base) {
      $('baseInfo').textContent = INFO.base;
      const L = await ls(INFO.base);
      const dirs = L.filter((x) => x.d && /^\d{4}-\d\d-\d\d \d\d-\d\d/.test(x.n));
      await Promise.all(dirs.map(async (d) => { const dir = J(INFO.base, d.n); const m = await fjson(J(dir, 'stream.json')); const start = m && m.start ? Date.parse(m.start) : d.m; out.push({ kind: 'local', name: d.n, dir: dir, meta: m || {}, start: start, end: m && m.end ? Date.parse(m.end) : null }); }));
    } else $('baseInfo').textContent = 'Kein Content-Ordner – nur Twitch-VODs';
    // Twitch-VODs, die noch online sind (auch ohne Aufzeichnung)
    const tv = await api('twvods');
    ((tv && tv.vods) || []).forEach((v) => {
      const a = v.start, b = v.start + (v.dur || 0) * 1000;
      const loc = out.find((s) => s.kind === 'local' && s.start <= b + 5 * 60000 && (s.end || Date.now()) >= a - 5 * 60000);
      if (loc) { loc.twVod = v; return; }
      out.push({ kind: 'tw', name: 'tw:' + v.id, dir: '', meta: { title: v.title }, start: a, end: b, twVod: v });
    });
    out.sort((a, b) => b.start - a.start);
    S.streams = out;
    const want = Q.get('dir'); const t = Number(Q.get('t')) || 0;
    let pick = want ? out.find((x) => x.name === want) : null;
    if (!pick && t) pick = out.find((x) => t >= x.start - 60000 && t <= (x.end || Date.now()) + 60000);
    if (again) return;
    setTimeout(() => api('ready'), 600); // dem Startbildschirm von bl0kz melden: Player ist fertig
    if (pick) { try { await openStream(pick, Q.get('src') || '', 'vod', t || 0); } catch (e) {} }
    else { viewMode('list'); renderList(); if (!out.length) $('list').innerHTML = '<div class="empty">' + (INFO.base ? 'Noch keine Streams. Sobald du live gehst, legt bl0kz hier einen Ordner an.' : 'Lege unter Einstellungen › Content Creator einen Content-Ordner fest.') + '</div>'; }
  }
  // ---------------------------------------------------------------- Stream öffnen
  async function select(s, at, srcWant) {
    S.cur = s; S.selVod = null; renderList(); stopPlayer();
    if (s.kind === 'local' && s.dir) { const mm = await fjson(J(s.dir, 'stream.json')); if (mm) s.meta = mm; }
    const m = s.meta || {};
    $('title').firstChild.textContent = m.title || s.name;
    $('subtitle').textContent = dayStr(s.start) + ' · ' + clock(s.start) + (s.end ? '–' + clock(s.end) : ' · läuft') + (m.game ? ' · ' + (m.games || []).map((g) => g.name).filter((x, i, a) => a.indexOf(x) === i).join(', ') : '');
    $('vid').innerHTML = '<div class="msg">Lädt …</div>'; S.v0 = 0; S.v1 = 1; S.cc = null; S.markers = [];
    if (s.kind === 'tw') {
      const v = s.twVod; S.items = []; S.itemsOwn = []; S.itemsTw = []; S.hasOwnChat = false; S.hasTwChat = false; S.del = {}; S.em = {}; S.bd = {}; S.shown = -1; S.vods = []; S.clips = []; S.twClips = null;
      S.tw = { kind: 'twitch', id: v.id, t0: v.start, dur: v.dur || 0, url: v.url || '' };
      calcRange(); buildChips(); drawTimeline(); updSrcSeg(); S.markers = []; loadMarkers(s);
      if (S.tab === 'clips') renderClips(); else play(S.tw, at ? (at - S.tw.t0) / 1000 : 0);
      return;
    }
    const [chatTxt, chatTw, em, bd, vodLs, clipLs, expLs] = await Promise.all([ftext(J(s.dir, 'chat.jsonl')), ftext(J(s.dir, 'chat-twitch.jsonl')), fjson(J(s.dir, 'emotes.json')), fjson(J(s.dir, 'badges.json')), ls(J(s.dir, 'VOD')), ls(J(s.dir, 'Clips')), ls(J(s.dir, 'Exporte'))]);
    if (S.cur !== s) return;
    // Chat + Ereignisse
    const items = []; const del = {};
    String(chatTxt || '').split('\n').forEach((ln) => { if (!ln.trim()) return; try { const o = JSON.parse(ln); if (!o || !o.t) return; if (o.k === 'del') { if (o.id) del[o.id] = o.t; return; } if (o.k === 'ban') { (del['@' + String(o.u || '').toLowerCase()] = del['@' + String(o.u || '').toLowerCase()] || []).push(o.t); } items.push(o); } catch (e) {} });
    // Chat von Twitch (nachgeladen) ergänzt die eigene Aufzeichnung – eigene Nachrichten haben Vorrang
    // (oben im Chat umschaltbar: eigener bl0kz-Chat oder Twitch-Chat)
    S.itemsOwn = items; S.itemsTw = parseTw(chatTw); S.hasOwnChat = items.some((o) => o.k === 'msg'); S.hasTwChat = S.itemsTw.length > 0;
    applyChatSrc(); S.del = del; S.em = (em && em.emotes) || {}; S.bd = (bd && bd.badges) || {}; S.shown = -1;
    // lokale VODs
    const mv = m.vods || [];
    S.vods = []; (vodLs || []).filter((f) => !f.d && VIDEXT.test(f.n)).forEach((f) => { const full = J(s.dir, 'VOD', f.n); const hits = mv.filter((v) => String(v.file || '').split(/[\\/]/).pop() === f.n); const nm = /(\d{4})-(\d\d)-(\d\d)[ _](\d\d)-(\d\d)-(\d\d)/.exec(f.n);
      (hits.length ? hits : [null]).forEach((hit) => { const t0 = hit && hit.start ? Date.parse(hit.start) : nm ? new Date(+nm[1], +nm[2] - 1, +nm[3], +nm[4], +nm[5], +nm[6]).getTime() : s.start; S.vods.push({ kind: 'local', file: full, name: f.n, id: (hit && hit.id) || f.n, size: f.s, t0: t0, mtime: f.m, dur: hit && hit.end && hit.start ? (Date.parse(hit.end) - Date.parse(hit.start)) / 1000 : 0, part: !!(hit && hit.part), lo: (hit && +hit.in) || 0, hi: (hit && +hit.out) || 0, row: (hit && +hit.row) || 0, lock: !!(hit && hit.lock) }); }); });
    S.vods.sort((a, b) => a.t0 - b.t0); compactRows();
    // lokale Clips (Infodatei + Video)
    const files = (clipLs || []).filter((f) => !f.d);
    const metas = await Promise.all(files.filter((f) => /\.json$/i.test(f.n)).map((f) => fjson(J(s.dir, 'Clips', f.n))));
    S.clips = metas.filter((c) => c && c.format === 'bl0kz-clip').map((c) => ({ kind: 'clip', title: c.title, by: c.by, file: J(s.dir, 'Clips', c.file), vfile: c.vertical ? J(s.dir, 'Clips', c.vertical) : '', to: Date.parse(c.to || c.savedAt), from: Date.parse(c.from || c.savedAt), len: c.length, trimmed: c.trimmed }));
    files.filter((f) => VIDEXT.test(f.n) && !S.clips.some((c) => c.file.endsWith(f.n) || c.vfile.endsWith(f.n))).forEach((f) => S.clips.push({ kind: 'clip', title: f.n.replace(/\.[^.]+$/, ''), by: '', file: J(s.dir, 'Clips', f.n), vfile: '', to: f.m, from: f.m - 30000, len: 0 }));
    S.clips.sort((a, b) => a.to - b.to);
    S.exports = (expLs || []).filter((f) => !f.d && /\.mp4$/i.test(f.n)).map((f) => ({ title: f.n.replace(/\.mp4$/i, ''), file: J(s.dir, 'Exporte', f.n), m: f.m, size: f.s })).sort((a, b) => b.m - a.m);
    // Export-Markierungen: kleine Info-Dateien „exp-….json“ neben den Exporten (Zeitraum im Stream)
    S.expMarks = []; { const js = (expLs || []).filter((f) => !f.d && /^exp-.*\.json$/i.test(f.n)); const rs = await Promise.all(js.map((f) => fjson(J(s.dir, 'Exporte', f.n)))); if (S.cur !== s) return; rs.forEach((r) => { if (r && +r.a > 0 && +r.b > +r.a) S.expMarks.push({ a: +r.a, b: +r.b, title: String(r.title || r.file || 'Export'), file: r.file || '', mode: r.mode || '', src: r.src || '' }); }); S.expMarks.sort((x, y) => x.a - y.a); }
    S.twClips = null; S.twP = null; setTimeout(loadTwClips, 400);
    // Twitch-VOD
    S.tw = s.twVod ? { kind: 'twitch', id: s.twVod.id, t0: s.twVod.start, dur: s.twVod.dur || 0, url: s.twVod.url || '' } : null;
    (s.twVod ? Promise.resolve({ id: s.twVod.id, start: s.twVod.start, dur: s.twVod.dur, url: s.twVod.url }) : api('vod', { dir: s.name })).then((r) => { if (S.cur !== s) return; if (r && r.id) { S.tw = { kind: 'twitch', id: r.id, t0: r.start, dur: r.dur || 0, url: r.url || '', expires: r.expires || '' }; } updSrcSeg(); autoTwChat(s); loadMarkers(s); calcRange(); drawTimeline(); if (!S.P && (!S.vods.length || srcWant === 'twitch') && S.tw && S.tab === 'vod') play(S.tw, at ? (at - S.tw.t0) / 1000 : 0); else if (!S.P && !S.vods.length && S.tab === 'vod') noVideo(); });
    calcRange(); buildChips(); drawTimeline(); renderChat(true); updSrcSeg(); autoTwChat(s); loadMarkers(s);
    if (S.tab === 'clips') renderClips();
    const vAt = at ? S.vods.find((v) => at >= v.t0 && (!v.dur || at <= v.t0 + v.dur * 1000)) : null;
    if (srcWant !== 'twitch' && S.vods.length) { const L = srcWant === 'twdl' && dlVods().length ? dlVods() : localVods(); const v0 = vAt && L.indexOf(vAt) >= 0 ? vAt : L[0]; play(v0, vAt && v0 === vAt ? (at - vAt.t0) / 1000 : 0); }
    else if (!S.vods.length) $('vid').innerHTML = '<div class="msg">Suche das Twitch-VOD …</div>';
  }
  function noVideo() {
    S.src = { kind: 'none', t0: S.R0, dur: (S.R1 - S.R0) / 1000 }; S.P = mkNone(); S.cc = null; gapMsg();
  }
  function gapMsg() {
    const nx = S.clips.length ? (S.clips.find((c) => clipT0(c) > nowMs()) || null) : null;
    $('vid').innerHTML = '<div class="msg"><b>' + (S.clips.length ? 'Kein VOD – deine Clips laufen an ihren Stellen' : 'Für diesen Stream gibt es kein Video') + '</b>' + (S.clips.length ? (S.jump ? 'Drück ▶: Der Player springt von Clip zu Clip, Chat und Timeline laufen mit.' : 'Drück ▶: Die Timeline läuft durch, an den Clips siehst du das Video.') + (nx ? '<br>Nächster Clip: „' + esc(nx.title) + '“ um ' + clock(clipT0(nx)) : '') : (S.cur && S.cur.meta && S.cur.meta.twitch ? 'Auf Twitch wurde kein VOD gefunden (abgelaufen oder „Vergangene Übertragungen speichern“ ist aus).' : 'Kein lokales VOD und kein Twitch-Konto.') + '<br>Chat und Ereignisse kannst du trotzdem durchgehen – klick in die Timeline und drück ▶.') + '</div>';
  }
  const clipT0 = (c) => (c.t0 ? c.t0 : c.from || c.to - (c.len || 30) * 1000);
  const clipT1 = (c) => (c.t0 && c.dur ? c.t0 + c.dur * 1000 : c.to);
  // Ohne VOD: Clips an ihrer Stelle abspielen und Lücken überspringen
  function clipTick() {
    if (!S.src || S.src.kind !== 'none' || !S.clips.length) return;
    const now = nowMs(); const run = !S.P.paused();
    let c = S.clips.find((x) => now >= clipT0(x) - 200 && now < clipT1(x));
    if (!c && run && S.jump) { const nx = S.clips.find((x) => clipT0(x) > now); if (nx) { S.P.seek((clipT0(nx) - S.src.t0) / 1000); c = nx; } else { S.P.pause(); toast('Letzter Clip zu Ende'); } }
    if (run && now >= S.R1) { S.P.pause(); toast('Ende des Streams'); }
    if (c !== S.cc) {
      S.cc = c || null;
      if (!c) { gapMsg(); return; }
      $('vid').innerHTML = '<video class="clipov" id="cv" preload="auto"></video><div style="position:absolute;left:12px;top:10px;padding:4px 9px;border-radius:8px;background:rgba(0,0,0,.6);font-size:12px;font-weight:700">🎬 ' + esc(c.title) + '</div>';
      const v = $('cv'); v.src = furl(c.file); v.volume = +$('vol').value; v.playbackRate = +$('speed').value;
      v.onloadedmetadata = () => { if (!c.t0 || !c.dur) { c.dur = v.duration; c.t0 = c.to - v.duration * 1000; drawTimeline(); } v.currentTime = Math.max(0, (nowMs() - c.t0) / 1000); if (!S.P.paused()) v.play().catch(() => {}); };
      v.onclick = () => $('bPlay').click();
      return;
    }
    if (!c) return;
    const v = $('cv'); if (!v || !v.duration) return;
    const want = (now - c.t0) / 1000; if (Math.abs(v.currentTime - want) > 0.6) v.currentTime = Math.max(0, want);
    if (run && v.paused) v.play().catch(() => {}); if (!run && !v.paused) v.pause();
  }
  const eLo = (v) => v.lo || 0, eHi = (v) => v.hi || v.dur || 0, eA = (v) => v.t0 + eLo(v) * 1000, eB = (v) => (eHi(v) ? v.t0 + eHi(v) * 1000 : 0);
  const byRow = (a, b) => ((b.row || 0) - (a.row || 0)) || ((eHi(a) ? 0 : 1) - (eHi(b) ? 0 : 1)) || (b.t0 - a.t0);
  function compactRows() { const rs = Array.from(new Set(S.vods.map((v) => v.row || 0))).sort((a, b) => a - b); S.vods.forEach((v) => { v.row = rs.indexOf(v.row || 0); }); }
  // Twitch-Clips dieses Streams gleich beim Öffnen suchen (nicht erst beim Klick auf „Clips“)
  async function loadTwClips() {
    const s = S.cur; if (!s || S.twClips) return; if (S.twP && S.twPs === s) return S.twP; S.twPs = s;
    S.twP = (async () => { const r = await api('twclips', { from: new Date(Math.min(S.R0 || s.start, s.start) - 60000).toISOString(), to: new Date(Math.max(S.R1 || 0, s.end || Date.now()) + 60000).toISOString() }); if (S.cur !== s) return; S.twClips = (r && r.clips) || []; S.twErr = (r && r.error) || ''; buildChips(); drawTimeline(); })();
    return S.twP;
  }
  function calcRange() {
    const s = S.cur; if (!s) return; let a = s.start, b = s.end || Date.now();
    S.vods.forEach((v) => { if (v.t0) { a = Math.min(a, eA(v)); if (eHi(v)) b = Math.max(b, eB(v)); } });
    if (S.items.length) { a = Math.min(a, S.items[0].t); b = Math.max(b, S.items[S.items.length - 1].t); }
    S.R0 = a; S.R1 = Math.max(a + 60000, b);
    // Highlights: 30-Sekunden-Abschnitte mit viel Chat, Ereignissen und Clips
    const BIN = 30000; const n = Math.ceil((S.R1 - S.R0) / BIN); const sc = new Array(n).fill(0);
    S.items.forEach((it) => { const i = Math.floor((it.t - S.R0) / BIN); if (i < 0 || i >= n) return; const c = catOf(it); sc[i] += c === 'chat' ? 1 : c === 'run' || c === 'cmd' ? 0.5 : c === 'clip' ? 15 : c === 'other' || c === 'mod' ? 1 : 6; });
    const order = sc.map((v, i) => [v, i]).filter((x) => x[0] > 2).sort((x, y) => y[0] - x[0]); const pick = [];
    order.forEach((x) => { if (pick.length < 15 && pick.every((p) => Math.abs(p - x[1]) > 4)) pick.push(x[1]); });
    S.hi = pick.map((i) => S.R0 + i * BIN).sort((x, y) => x - y); S.bins = sc;
  }
  function parseTw(txt) { const out = []; String(txt || '').split('\n').forEach((ln) => { if (!ln.trim()) return; try { const o = JSON.parse(ln); if (o && o.t) out.push(o); } catch (e) {} }); return out; }
  const chatMode = () => (S.hasOwnChat && S.hasTwChat ? S.chatSrc : S.hasTwChat ? 'tw' : 'own');
  // Twitch-Modus: Twitch-Nachrichten + eigene Ereignisse (Subs, Raids, Clips …); bl0kz-Modus: nur die eigene Aufzeichnung
  function applyChatSrc() { const m = chatMode(); S.items = (m === 'tw' ? S.itemsOwn.filter((o) => o.k !== 'msg').concat(S.itemsTw) : S.itemsOwn.slice()).sort((a, b) => a.t - b.t); S.shown = -1; }
  function setChatSrc(c) { S.chatSrc = c; try { localStorage.setItem('bl0kz.ccChatSrc', c); } catch (e) {} applyChatSrc(); calcRange(); drawTimeline(); renderChat(true); updSrcSeg(); }
  // Twitch-Chat nachgeladen: nur den Chat neu einlesen (der Player läuft weiter)
  async function reloadTwChat(s) { const [t, em] = await Promise.all([ftext(J(s.dir, 'chat-twitch.jsonl')), fjson(J(s.dir, 'emotes.json'))]); if (S.cur !== s) return; S.itemsTw = parseTw(t); S.hasTwChat = S.itemsTw.length > 0; if (em && em.emotes) S.em = em.emotes; if (S.hasTwChat && !S.hasOwnChat) S.chatSrc = 'tw'; applyChatSrc(); calcRange(); drawTimeline(); renderChat(true); updSrcSeg(); }
  // Automatisch laden, sobald der Stream zu Ende ist und es ein Twitch-VOD gibt
  // Stream-Marker vom Twitch-VOD (Dreiecke über der Timeline)
  function loadMarkers(s) { if (!S.tw || !S.tw.id || S.cur !== s) return; const tw = S.tw; api('markers', { vod: tw.id }).then((r) => { if (S.cur !== s || S.tw !== tw) return; S.markers = ((r && r.markers) || []).map((m) => ({ t: tw.t0 + m.pos * 1000, desc: m.desc })).sort((a, b) => a.t - b.t); drawTimeline(); }); }
  function autoTwChat(s) { if (S.cur !== s || s.kind !== 'local' || !s.end || Date.now() - s.end < 3 * 60000 || !S.tw || !S.tw.id || S.hasTwChat || S.autoChat[s.name]) return; S.autoChat[s.name] = 1; twChatLoad(S.tw.id, s.name, true); }
  async function twChatLoad(vodId, dirName, auto) {
    const r = await api('twchat', { vod: vodId, dir: dirName || '' }); if (r && r.error) { if (!auto) toast(r.error); return; }
    $('chatDl').disabled = true; const cl = $('cl'); const cur = S.cur; S.twLoading = true; updSrcSeg(); const done = () => { S.twLoading = false; updSrcSeg(); };
    const show = (t) => { if (S.cur === cur) { const el = $('dlInfo') || (() => { cl.insertAdjacentHTML('beforeend', '<div class="ev" id="dlInfo" style="--c:#9146ff"></div>'); return $('dlInfo'); })(); el.textContent = t; cl.scrollTop = cl.scrollHeight; } };
    show(auto ? 'Twitch-Chat wird automatisch geladen …' : 'Chat wird von Twitch geladen …');
    for (let i = 0; i < 20000; i++) { await new Promise((ok) => setTimeout(ok, 1500)); const j = await api('job', { id: r.job }); if (j.error) { done(); show('Twitch-Chat ging nicht: ' + j.error); if (!auto) toast('Chat-Download ging nicht'); $('chatDl').disabled = false; return; } show('Chat wird geladen … ' + Math.round((j.prog || 0) * 100) + ' % · ' + (j.n || 0) + ' Nachrichten'); if (j.done) { done(); toast((j.n || 0) + ' Nachrichten von Twitch geladen'); const di = $('dlInfo'); if (di) di.remove(); if (cur && cur.kind === 'local' && cur.name === j.dir) await reloadTwChat(cur); else await reload(j.dir); return; } }
  }
  async function reload(dirName) { S.streams = []; await boot(true); const s = S.streams.find((x) => x.name === dirName); if (s) select(s, 0, S.srcWant || ''); }
  const selfVods = () => S.vods.filter((v) => !DLRE.test(v.name || ''));
  const dlVods = () => S.vods.filter((v) => DLRE.test(v.name || ''));
  const localVods = () => (selfVods().length ? selfVods() : S.vods);
  const vodFor = (list, ms) => list.find((x) => ms >= x.t0 && (!x.dur || ms <= x.t0 + x.dur * 1000)) || list[0];
  function updSrcSeg() {
    const dl = $('chatDl'); dl.classList.toggle('hidden', !(S.cur && S.cur.kind === 'local' && S.tw && S.tw.id && !S.hasTwChat)); dl.disabled = false;
    // Knopf „Chat laden“ mitten im Chat, wenn es nur das Twitch-VOD gibt und noch keinen Chat
    $('chatLoad').classList.toggle('hidden', !(S.cur && S.tw && S.tw.id && !S.hasTwChat && !S.hasOwnChat && !S.twLoading));
    const both = S.hasTwChat && S.hasOwnChat; $('chatHead').textContent = both ? 'Chat' : S.hasTwChat ? 'Chat · von Twitch' : 'Chat';
    $('chatSrc').classList.toggle('hidden', !both); $('chatSrc').querySelectorAll('button').forEach((b) => b.classList.toggle('on', b.dataset.c === chatMode()));
    const seg = $('srcSeg'); const [bl, bt, bd] = seg.querySelectorAll('button');
    const hasDl = selfVods().length > 0 && dlVods().length > 0;
    bl.disabled = !localVods().length; bt.disabled = !S.tw; bd.classList.toggle('hidden', !hasDl);
    bl.title = localVods().length ? 'Lokale Aufnahme' : 'Keine lokale Aufnahme in diesem Stream'; bt.title = S.tw ? 'Twitch-VOD' + (S.tw.expires ? ' (läuft ab: ' + S.tw.expires + ')' : '') : 'Kein Twitch-VOD gefunden'; bd.title = 'Das von bl0kz heruntergeladene Twitch-VOD';
    const k = S.src ? S.src.kind : ''; const isDl = k === 'local' && DLRE.test(S.src.name || '') && hasDl;
    bl.classList.toggle('on', k === 'local' && !isDl); bt.classList.toggle('on', k === 'twitch'); bd.classList.toggle('on', isDl);
    seg.style.display = S.tab === 'vod' ? '' : 'none';
  }

  // ---------------------------------------------------------------- Player (lokal / Twitch / Clip)
  function stopPlayer() { if (S.P && S.P.destroy) try { S.P.destroy(); } catch (e) {} S.P = null; S.src = null; }
  function mkNone() { let t = 0, run = false, last = 0, rate = 1; return { cur: () => (run ? t + (performance.now() - last) / 1000 * rate : t), seek: (x) => { t = Math.max(0, x); last = performance.now(); }, play: () => { if (!run) { last = performance.now(); run = true; } }, pause: () => { if (run) { t += (performance.now() - last) / 1000 * rate; run = false; } }, paused: () => !run, vol: () => {}, rate: (r) => { if (run) { t += (performance.now() - last) / 1000 * rate; last = performance.now(); } rate = r; }, dur: () => (S.R1 - S.R0) / 1000 }; }
  function play(src, atSec, autoplay) {
    stopPlayer(); S.src = src; S.shown = -1; updSrcSeg();
    const box = $('vid');
    if (src.kind === 'twitch') { playTwitch(src, atSec, autoplay); return; }
    box.innerHTML = '<video id="v" preload="metadata"></video>';
    const v = $('v'); v.src = furl(src.file); v.volume = +$('vol').value; v.playbackRate = +$('speed').value;
    v.onloadedmetadata = () => { if (src.kind === 'clip') src.t0 = src.to - v.duration * 1000; else if (!src.t0) src.t0 = (src.mtime || Date.now()) - v.duration * 1000; src.dur = v.duration; atSec = Math.max(atSec || 0, src.lo || 0); if (atSec > 0) v.currentTime = Math.min(atSec, v.duration - 0.5); calcRange(); drawTimeline(); renderChat(true); if (autoplay) v.play().catch(() => {}); };
    v.onerror = () => { const mkv = /\.(mkv|flv)$/i.test(src.file); box.innerHTML = '<div class="msg"><b>Dieses Video kann der Player nicht abspielen</b>' + (mkv ? 'Aufnahmen im Format MKV/FLV muss bl0kz erst in MP4 umwandeln. Das geht ohne Qualitätsverlust und dauert nur Sekunden bis wenige Minuten.<button class="btn pri" id="remux">In MP4 umwandeln</button>' : esc(src.file)) + '</div>'; const r = $('remux'); if (r) r.onclick = () => remux(src); };
    v.onclick = () => (v.paused ? v.play() : v.pause());
    v.onplay = v.onpause = () => { setPlay((v.paused ? '▶' : '❚❚') === '▶'); };
    S.P = { el: v, dur: () => (isFinite(v.duration) ? v.duration : 0), cur: () => v.currentTime, seek: (x) => { v.currentTime = Math.max(0, x); }, play: () => v.play().catch(() => {}), pause: () => v.pause(), paused: () => v.paused, vol: (x) => { v.volume = x; }, rate: (r) => { v.playbackRate = r; }, dur: () => v.duration || 0, destroy: () => { v.pause(); v.removeAttribute('src'); v.load(); } };
    $('quality').classList.add('hidden');
  }
  // Twitch-Player sauber entfernen (sonst bleibt unter Windows manchmal ein Standbild stehen)
  function killFrames(el) { if (!el) return; el.querySelectorAll('iframe').forEach((f) => { try { f.src = 'about:blank'; } catch (e) {} f.style.display = 'none'; }); el.innerHTML = ''; }
  let twLoad = null;
  function twScript() { if (window.Twitch && window.Twitch.Player) return Promise.resolve(); if (!twLoad) twLoad = new Promise((ok, no) => { const s = document.createElement('script'); s.src = 'https://player.twitch.tv/js/embed/v1.js'; s.onload = ok; s.onerror = () => no(new Error('Twitch-Player konnte nicht geladen werden (Internet?)')); document.head.appendChild(s); }); return twLoad; }
  function playTwitch(src, atSec, autoplay) {
    const box = $('vid'); box.innerHTML = '<div id="tw"></div>';
    twScript().then(() => {
      if (S.src !== src) return;
      const sec = Math.max(0, Math.floor(atSec || 0));
      let p;
      try { p = new window.Twitch.Player('tw', { video: 'v' + String(src.id).replace(/^v/, ''), parent: ['localhost', 'tauri.localhost'], autoplay: !!autoplay, muted: false, width: '100%', height: '100%', time: Math.floor(sec / 3600) + 'h' + (Math.floor(sec / 60) % 60) + 'm' + (sec % 60) + 's', controls: false }); } catch (e) { box.innerHTML = '<div class="msg"><b>Twitch-Player konnte nicht starten</b>' + esc(e.message) + '</div>'; return; }
      const E = window.Twitch.Player;
      let ready = false; let paused = !autoplay;
      p.addEventListener(E.READY, () => { ready = true; try { p.setVolume(+$('vol').value); } catch (e) {} try { const qs2 = p.getQualities() || []; const sel = $('quality'); sel.innerHTML = qs2.map((q) => '<option value="' + esc(q.group || q.name) + '">' + esc(q.name) + '</option>').join(''); sel.classList.add('hidden'); } catch (e) {} drawTimeline(); renderChat(true); });
      let mutedByUs = false;
      p.addEventListener(E.PLAY, () => { paused = false; setPlay(('❚❚') === '▶'); if (mutedByUs) { mutedByUs = false; setTimeout(() => { try { p.setMuted(false); p.setVolume(+$('vol').value); } catch (e) {} }, 400); } });
      p.addEventListener(E.PAUSE, () => { paused = true; setPlay(('▶') === '▶'); });
      p.addEventListener(E.ENDED, () => { paused = true; setPlay(('▶') === '▶'); });
      let pend = null; const rep = () => { const b = $('vid'); b.style.transform = 'translateZ(0)'; requestAnimationFrame(() => { b.style.transform = ''; }); };
      S.P = { tw: p, cur: () => { let c = 0; try { c = p.getCurrentTime() || 0; } catch (e) {} if (pend) { if (Math.abs(c - pend.x) > 1.5 && Date.now() - pend.t < 5000) return pend.x; pend = null; } return c; }, seek: (x) => { pend = { x: Math.max(0, x), t: Date.now() }; try { p.seek(Math.max(0, x)); } catch (e) {} let paused0 = true; try { paused0 = p.isPaused(); } catch (e) {} if (paused0) { const f = $('vid').querySelector('iframe'); if (f) { f.style.visibility = 'hidden'; clearTimeout(S.twHide); S.twHide = setTimeout(() => { f.style.visibility = ''; rep(); }, 450); } } setTimeout(rep, 400); setTimeout(rep, 1200); }, play: () => { try { p.play(); } catch (e) {} clearTimeout(S.twPl); S.twPl = setTimeout(() => { if (S.P && S.P.tw === p && paused) { try { p.setMuted(true); mutedByUs = true; p.play(); } catch (e) {} S.twPl = setTimeout(() => { if (S.P && S.P.tw === p && paused) toast('Twitch startet das Video nicht von selbst – bitte einmal ins Video klicken'); }, 1800); } }, 1200); }, pause: () => { clearTimeout(S.twPl); try { p.pause(); } catch (e) {} }, evPaused: () => paused, paused: () => { try { return p.isPaused(); } catch (e) { return paused; } }, vol: (x) => { try { p.setVolume(x); } catch (e) {} }, rate: () => {}, dur: () => { try { return p.getDuration() || src.dur; } catch (e) { return src.dur; } }, destroy: () => { try { p.pause(); } catch (e) {} killFrames(box); } };
      setTimeout(() => { if (S.src === src && !ready) { const f = box.querySelector('iframe'); if (!f) box.innerHTML = '<div class="msg"><b>Twitch-Player lädt nicht</b>Twitch erlaubt das Einbetten hier vielleicht nicht. Schau das VOD sonst direkt auf Twitch.' + (src.url ? '<a class="btn" href="' + esc(src.url) + '" target="_blank">Auf Twitch öffnen</a>' : '') + '</div>'; } }, 12000);
    }).catch((e) => { box.innerHTML = '<div class="msg"><b>Twitch-Player nicht erreichbar</b>' + esc(e.message) + '</div>'; });
  }
  async function remux(src) {
    $('vid').innerHTML = '<div class="msg"><b>Wird in MP4 umgewandelt …</b>Das Video wird nur umverpackt, die Qualität bleibt gleich.</div>';
    const r = await api('remux', { p: src.file });
    if (r && r.error) { $('vid').innerHTML = '<div class="msg"><b>Umwandeln ging nicht</b>' + esc(r.error) + '</div>'; return; }
    const out = r.out || src.file.replace(/\.[^.\\/]+$/, '.mp4');
    for (let i = 0; i < 900; i++) { await new Promise((ok) => setTimeout(ok, 2000)); const st = await api('job', { id: r.job }); if (st && st.done) { if (st.error) { $('vid').innerHTML = '<div class="msg"><b>Umwandeln ging nicht</b>' + esc(st.error) + '</div>'; return; } break; } }
    const nm = out.split(/[\\/]/).pop(); src.file = out; src.name = nm; toast('Fertig umgewandelt'); select(S.cur, src.t0 ? src.t0 : 0);
  }
  const nowMs = () => (S.src && S.P ? S.src.t0 + S.P.cur() * 1000 : S.R0);
  function noneAt(ms) { if (S.P && S.src && S.src.kind !== 'none') stopPlayer(); if (!S.src || S.src.kind !== 'none') { S.src = { kind: 'none', t0: S.R0, dur: (S.R1 - S.R0) / 1000 }; S.P = mkNone(); $('vid').innerHTML = '<div class="msg"><b>Abgleich läuft</b>Klicke in die Zeitleiste, um die Stelle zu wählen.</div>'; } S.P.seek((ms - S.R0) / 1000); S.cc = undefined; renderChat(true); }
  function seekTo(ms, auto) {
    if (!S.cur) return;
    if (S.aligning) { S.alignMs = ms; noneAt(ms); $('syCur').textContent = 'Gewählte Stelle: ' + clock(ms, 1) + ' Uhr'; return; }
    const inSrc = (src) => src && src.t0 && ms >= src.t0 + (src.lo || 0) * 1000 - 1000 && (!(src.hi || src.dur) || ms <= src.t0 + (src.hi || src.dur) * 1000 + 1000);
    const strict = (src) => src && src.t0 && ms >= src.t0 + (src.lo || 0) * 1000 && (!(src.hi || src.dur) || ms < src.t0 + (src.hi || src.dur) * 1000);
    const top = S.vods.filter(strict).sort(byRow)[0] || S.vods.find(inSrc);
    const sIn = S.src && S.src.kind !== 'none' && inSrc(S.src);
    if (sIn && (!top || top === S.src || (strict(S.src) && (S.src.kind !== 'local' || (top.row || 0) <= (S.src.row || 0))))) { S.P.seek((ms - S.src.t0) / 1000); return; }
    if (top && S.tab === 'vod') { if (S.src && S.src.kind === 'local' && S.src.file === top.file && S.P) { S.src = top; S.shown = -1; S.P.seek((ms - top.t0) / 1000); updSrcSeg(); renderChat(true); return; } play(top, (ms - top.t0) / 1000, auto); return; }
    if (S.tw && inSrc(S.tw)) { play(S.tw, (ms - S.tw.t0) / 1000, auto); return; }
    if (S.src && S.src.kind === 'none') { S.P.seek((ms - S.src.t0) / 1000); if (auto) S.P.play(); S.cc = undefined; clipTick(); renderChat(true); return; }
    toast('Für diese Stelle gibt es kein Video – Chat springt trotzdem hin'); if (S.P && S.src) { stopPlayer(); } S.src = { kind: 'none', t0: S.R0, dur: (S.R1 - S.R0) / 1000 }; S.P = mkNone(); S.P.seek((ms - S.R0) / 1000); $('vid').innerHTML = '<div class="msg"><b>Kein Video an dieser Stelle</b>Chat und Timeline laufen trotzdem – mit ▶ weiter.</div>'; renderChat(true);
  }

  // ---------------------------------------------------------------- Chat
  function emImg(key, remote, alt) { const loc = furl(J(INFO.base, 'Emotes', key)); return '<img class="em" src="' + esc(loc) + '" data-k="' + esc(key) + '" data-r="' + esc(remote || '') + '" alt="' + esc(alt) + '" title="' + esc(alt) + '" onerror="if(this.dataset.r&&this.src!==this.dataset.r){this.src=this.dataset.r;window.__emC&&window.__emC(this)}else{this.replaceWith(document.createTextNode(this.alt))}">'; }
  const emDone = {}; window.__emC = (img) => { const k = String(img.dataset.k || '').replace(/\.gif$/, ''); if (!/^tw_\d+_/.test(k) || emDone[k] || !/jtvnw/.test(img.dataset.r || '')) return; emDone[k] = 1; api('emcache', { key: k, url: img.dataset.r }); };
  function msgHtml(o, now) {
    const tw = {}; (o.fr || []).forEach((f) => { if (f.ty === 'emote' && f.e) tw[f.x] = f; });
    const words = String(o.m || '').split(/(\s+)/).map((w) => { if (!w.trim()) return w; const f = tw[w]; if (f) { const k = 'tw_' + f.e + '_' + w.replace(/[^\w.-]/g, '_'); return emImg(k + '.gif', 'https://static-cdn.jtvnw.net/emoticons/v2/' + f.e + '/default/dark/2.0', w); } const e = S.em[w]; if (e) return emImg(e.s + '_' + e.id + '.' + (e.x || 'png'), e.u, w); return esc(w); }).join('');
    const bd = (o.b || []).map((b) => { const k = b[0] + '/' + b[1]; const B = S.bd[k] || {}; const key = 'badge_' + String(b[0] + '_' + b[1]).replace(/[\\/:*?"<>|\s]/g, '_') + '.png'; return '<img class="bd" src="' + esc(furl(J(INFO.base, 'Emotes', key))) + '" data-r="' + esc(B.u || '') + '" alt="" title="' + esc(B.t || b[0]) + '" onerror="if(this.dataset.r&&this.src!==this.dataset.r){this.src=this.dataset.r}else{this.remove()}">'; }).join('');
    const dt = o.id && S.del[o.id]; const bans = S.del['@' + String(o.u || '').toLowerCase()]; const gone = (dt && dt <= now) || (bans && bans.some((x) => x >= o.t && x <= now));
    return '<div class="m' + (gone ? ' del' : '') + (o.ty === 'channel_points_highlighted' ? ' hi' : '') + '">' + (o.re ? '<span class="re">↪ @' + esc(o.re.u) + ': ' + esc(o.re.m) + '</span>' : '') + '<span class="ts" data-ts="' + o.t + '" title="Klicken: zu dieser Stelle springen">' + clock(o.t) + '</span>' + bd + '<span class="nm" style="color:' + esc(o.c || '#b8a9ff') + '">' + esc(o.n || o.u) + '</span>: <span class="tx">' + words + (gone ? ' <i>(gelöscht)</i>' : '') + '</span></div>';
  }
  function evText(o) {
    const d = o.d || {}; const u = '<b>' + esc(d.user || '') + '</b>';
    switch (o.tt) {
      case 'tw.follow': return '❤️ ' + u + ' folgt jetzt';
      case 'tw.sub': return '⭐ ' + u + (d.kind === 'Resub' ? ' abonniert seit ' + esc(d.amount) + ' Monaten' : d.kind === 'Geschenk' ? ' hat ein Abo geschenkt bekommen' : ' hat abonniert') + (d.tier && d.tier !== '1' ? ' (Stufe ' + esc(d.tier) + ')' : '') + (d.message ? ': ' + esc(d.message) : '');
      case 'tw.giftbomb': return '🎁 ' + u + ' verschenkt ' + esc(d.amount) + ' Abos';
      case 'tw.bits': return '💎 ' + u + ' – ' + esc(d.amount) + ' Bits' + (d.message ? ': ' + esc(d.message) : '');
      case 'tw.raid': return '🚀 Raid von ' + u + ' mit ' + esc(d.amount) + ' Zuschauern';
      case 'tw.reward': return '🎯 ' + u + ' löst „' + esc(d.reward) + '“ ein' + (d.message ? ': ' + esc(d.message) : '');
      case 'tw.hype': return '🔥 Hype Train' + (d.kind ? ' · ' + esc(d.kind) : '') + (d.level ? ' · Level ' + esc(d.level) : '');
      case 'tw.update': return '✏️ ' + (d.title ? 'Titel: ' + esc(d.title) : '') + (d.game ? ' · Spiel: ' + esc(d.game) : '');
      default: return esc(o.n || o.tt) + (d.user ? ' · ' + u : '') + (d.kind ? ' · ' + esc(d.kind) : '') + (d.amount ? ' · ' + esc(d.amount) : '') + (d.message ? ': ' + esc(d.message) : '');
    }
  }
  function itemHtml(o, now) {
    if (o.k === 'msg') return filtOn('chat') ? msgHtml(o, now) : '';
    const c = catOf(o); if (c && !filtOn(c)) return '';
    if (o.k === 'ev') return '<div class="ev" style="--c:' + (CC[c] || CC.other).c + '"><span class="ts" data-ts="' + o.t + '" title="Klicken: zu dieser Stelle springen" style="color:#8d87c0;font-size:11px;margin-right:4px">' + clock(o.t) + '</span>' + evText(o) + '</div>';
    if (o.k === 'clip') return '<div class="ev" style="--c:#ff0082">🎬 Clip „' + esc(o.title) + '“' + (o.by ? ' von <b>' + esc(o.by) + '</b>' : '') + ' (' + esc(o.len) + ' s)</div>';
    if (o.k === 'twclip') return '<div class="ev" style="--c:#9146ff">🟣 Twitch-Clip' + (o.title ? ' „' + esc(o.title) + '“' : '') + '</div>';
    if (o.k === 'clear') return '<div class="sys">Chat wurde geleert</div>';
    if (o.k === 'ban') return '<div class="sys">' + esc(o.u) + (o.dur ? ' bekam einen Timeout' : ' wurde gebannt') + '</div>';
    if (o.k === 'sys' || o.k === 'rec') return '<div class="sys">' + clock(o.t) + ' · ' + esc(o.m) + '</div>';
    return '';
  }
  function upper(ms) { let lo = 0, hi = S.items.length; while (lo < hi) { const mid = (lo + hi) >> 1; if (S.items[mid].t <= ms) lo = mid + 1; else hi = mid; } return lo; }
  S.cf = { q: '', role: '' };
  const cfOn = () => !!(S.cf.q || S.cf.role);
  const cfMatch = (o, q) => { if (S.cf.role) { const has = (o.b || []).some((b) => b[0] === S.cf.role); if (!has) return false; } if (!q) return true; return (String(o.n || '') + ' ' + String(o.u || '') + ' ' + String(o.m || '')).toLowerCase().indexOf(q) >= 0; };
  function cfUpd() { S.cfKey = ''; $('chatFilt').classList.toggle('on', cfOn()); S.shown = -1; renderChat(true); }
  $('chatFilt').onclick = () => { const b = $('cfBar'); b.classList.toggle('hidden'); if (!b.classList.contains('hidden')) $('cfQ').focus(); };
  $('cfQ').oninput = () => { clearTimeout(S.cfT); S.cfT = setTimeout(() => { S.cf.q = $('cfQ').value.trim(); cfUpd(); }, 200); };
  $('cfRole').onchange = () => { S.cf.role = $('cfRole').value; cfUpd(); };
  $('cfClear').onclick = () => { $('cfQ').value = ''; $('cfRole').value = ''; S.cf.q = ''; S.cf.role = ''; cfUpd(); };
  /* Klick auf die Uhrzeit einer Nachricht: Video, Chat und Zeitleiste springen genau dorthin (Zeitleiste scrollt mit, falls die Stelle gerade nicht zu sehen ist) */
  function showMs(ms) { const span = (S.v1 == null ? 1 : S.v1) - (S.v0 || 0), fr = (ms - S.R0) / Math.max(1, S.R1 - S.R0); if (fr < (S.v0 || 0) || fr > (S.v1 == null ? 1 : S.v1)) setView(fr - span / 2, fr + span / 2); }
  $('cl').addEventListener('click', (e) => { const ts = e.target.closest('.ts[data-ts]'); if (ts && S.cur) { e.stopPropagation(); const ms = +ts.dataset.ts; setTab('vod', true); seekTo(ms, true); showMs(ms); return; }
    const m = e.target.closest('.m[data-t]'); if (m && cfOn()) { setTab('vod', true); seekTo(+m.dataset.t); } });
  function renderChat(force) {
    const cl = $('cl'); const now = nowMs(); const idx = upper(now);
    if (!force && idx === S.shown) return;
    if (cfOn()) {
      const key = S.items.length + '|' + S.cf.q + '|' + S.cf.role + '|' + S.itemsKey; if (S.cfKey !== key) { S.cfKey = key; const q = S.cf.q.toLowerCase(); S.cfAll = S.items.filter((o) => o.k === 'msg' && cfMatch(o, q)); }
      const A = S.cfAll; let lo = 0, hi = A.length; while (lo < hi) { const mid = (lo + hi) >> 1; if (A[mid].t <= now) lo = mid + 1; else hi = mid; }
      if (!force && S.cfRend === key) { S.shown = idx; return; }
      S.cfRend = key; const from = Math.max(0, lo - 750), to = Math.min(A.length, from + 1500);
      cl.innerHTML = (from > 0 ? '<div class="sys">… ' + from + ' frühere Treffer ausgeblendet (Suche eingrenzen)</div>' : '') + A.slice(from, to).map((o) => itemHtml(o, o.t).replace('<div class="m', '<div data-t="' + o.t + '" title="Klicken: dorthin springen" style="cursor:pointer" class="m')).join('') + (to < A.length ? '<div class="sys">… ' + (A.length - to) + ' weitere Treffer (Suche eingrenzen)</div>' : '') || '<div class="sys" style="margin-top:20px">Keine passenden Nachrichten im ganzen Chat</div>';
      const kids = cl.querySelectorAll('.m[data-t]'); const pos = lo - from; const el = kids[Math.max(0, Math.min(kids.length - 1, pos - 1))]; if (el) cl.scrollTop = Math.max(0, el.offsetTop - cl.clientHeight + el.offsetHeight + 8);
      S.shown = idx; return;
    }
    const atBottom = cl.scrollHeight - cl.scrollTop - cl.clientHeight < 60;
    if (!force && S.shown >= 0 && idx > S.shown && idx - S.shown < 60) { cl.insertAdjacentHTML('beforeend', S.items.slice(S.shown, idx).map((o) => itemHtml(o, now)).join('')); while (cl.childElementCount > 220) cl.firstElementChild.remove(); }
    else { const from = Math.max(0, idx - 160); cl.innerHTML = S.items.slice(from, idx).map((o) => itemHtml(o, now)).join('') || '<div class="sys" style="margin-top:20px">Noch keine Nachrichten an dieser Stelle</div>'; }
    S.shown = idx;
    if (atBottom || force) cl.scrollTop = cl.scrollHeight;
  }

  // ---------------------------------------------------------------- Timeline
  /* Welche Spuren-Knöpfe es gibt: nur für Spuren, zu denen Daten da sind */
  function laneHave() {
    const A = actData(), mt = (S.cur && S.cur.meta) || {}, h = {};
    if (S.tw && S.tw.t0) h.l_tw = 1; h.l_vid = (S.vods || []).length; h.l_ctw = (S.twClips || []).length; h.l_clo = (S.clips || []).length;
    if (A && A.max > 0) h.l_act = A.peaks.length || 1;
    h.l_game = (mt.games || []).filter((x) => x && x.name).length;
    const vw = (mt.viewers || []).filter((x) => x && x.length > 1); if (vw.length > 1) h.l_view = Math.max(...vw.map((x) => x[1] || 0)) || 1;
    if (A && A.umax > 0) { const key = S.items.length + ':' + (S.cur && S.cur.name) + ':' + S.chatSrc; if (!S._uq || S._uq.key !== key) { const u = new Set(); S.items.forEach((o) => { if (o.k === 'msg') u.add(String(o.u || o.n || '').toLowerCase()); }); S._uq = { key: key, n: u.size }; } h.l_uniq = S._uq.n || 1; }
    h.l_mark = (S.markers || []).length; h.l_exp = (S.expMarks || []).length;
    Object.keys(h).forEach((k) => { if (!h[k]) delete h[k]; }); return h;
  }
  const laneSig = () => { const h = laneHave(); return Object.keys(h).map((k) => k + h[k]).join(','); };
  const nf = (n) => n.toLocaleString('de-DE');
  const chipTxt = (hex) => { const m = /^#?([0-9a-f]{6})$/i.exec(hex); if (!m) return '#fff'; const v = parseInt(m[1], 16), l = (0.299 * (v >> 16) + 0.587 * ((v >> 8) & 255) + 0.114 * (v & 255)) / 255; return l > 0.62 ? '#14102b' : '#fff'; };
  const LTIP = { l_vid: ' Videos', l_ctw: ' Clips', l_clo: ' Clips', l_act: ' Aktivitätsanstiege', l_game: ' Kategorien', l_view: ' Zuschauer (Höchstwert)', l_uniq: ' verschiedene Chatter', l_mark: ' Marker', l_exp: ' Exporte' };
  function buildChips() {
    S.chipSig = laneSig();
    $('chips').style.display = S.adv ? '' : 'none';
    const have = {}, cnt = {}; S.items.forEach((o) => { const c = catOf(o); if (c) { have[c] = 1; cnt[c] = (cnt[c] || 0) + 1; } }); const cm = cmdItems(); if (cm.length) { have.cmd = 1; cnt.cmd = cm.length; } if (S.clips.length) have.clip = 1; cnt.clip = clipList().length;
    const lh = Object.assign({}, laneHave()); Object.assign(have, lh); Object.assign(cnt, lh); delete cnt.l_tw;
    $('chips').innerHTML = LANEC.concat(CATS).filter((c) => have[c.id]).map((c) => '<button class="chip' + (filtOn(c.id) ? ' on' : '') + '" data-c="' + c.id + '" style="--c:' + c.c + ';--t:' + chipTxt(c.c) + '"' + (cnt[c.id] ? ' title="' + nf(cnt[c.id]) + (c.id === 'chat' ? ' Nachrichten' : LTIP[c.id] || ' Einträge') + '"' : '') + '><i></i>' + esc(c.name) + (cnt[c.id] ? '<b>' + nf(cnt[c.id]) + '</b>' : '') + '</button>').join('') + (S.items.length ? '' : '<span style="color:#6f6a9c;font-size:12px">Für diesen Stream wurden keine Chat-Daten aufgezeichnet</span>');
    $('chips').querySelectorAll('.chip').forEach((b) => { b.onclick = () => { filt[b.dataset.c] = !filtOn(b.dataset.c); try { localStorage.setItem('bl0kz.ccFilt', JSON.stringify(filt)); } catch (e) {} buildChips(); drawTimeline(); renderChat(true); }; });
  }
  // ---------------------------------------------------------------- Aktivität (Anstiege wie bei Twitch)
  const ACTW = { 'tw.follow': 4, 'tw.sub': 8, 'tw.giftbomb': 12, 'tw.bits': 5, 'tw.raid': 10, 'tw.hype': 6, 'tw.reward': 1 };
  const clipList = () => (S.clips || []).map((c) => ({ a: clipT0(c), b: clipT1(c), c: c, loc: 1 })).concat((S.twClips || []).map((c) => ({ a: c.start, b: c.start + c.dur * 1000, c: c, tw: 1 })));
  function actData() {
    if (!S.cur || !S.items.length) return null;
    const key = [S.cur.name, S.items.length, S.chatSrc, S.R0, S.R1, (S.clips || []).length, (S.twClips || []).length].join('|');
    if (S.act && S.act.key === key) return S.act;
    const t0 = S.R0, span = Math.max(60000, S.R1 - S.R0), bw = (NICE.find((x) => x * 1000 >= span / 240) || 21600) * 1000, n = Math.ceil(span / bw) + 1;
    const score = new Array(n).fill(0), chat = new Array(n).fill(0), subs = new Array(n).fill(0), fol = new Array(n).fill(0), us = new Array(n).fill(null); let total = 0;
    S.items.forEach((o) => { const i = Math.floor((o.t - t0) / bw); if (i < 0 || i >= n) return; if (o.k === 'msg') { chat[i]++; score[i]++; total++; (us[i] || (us[i] = new Set())).add(o.u || o.n || ''); } else if (o.k === 'ev') { const w = ACTW[o.tt]; if (w) score[i] += w; if (o.tt === 'tw.sub') subs[i]++; else if (o.tt === 'tw.giftbomb') subs[i] += +((o.d || {}).amount) || 1; else if (o.tt === 'tw.follow') fol[i]++; } });
    const sm = score.map((v, i) => { let s = 0, c = 0; for (let q = i - 1; q <= i + 1; q++) if (q >= 0 && q < n) { s += score[q]; c++; } return s / c; });
    const mean = sm.reduce((a, b) => a + b, 0) / n, sd = Math.sqrt(sm.reduce((a, b) => a + (b - mean) * (b - mean), 0) / n), thr = mean + Math.max(0.8 * sd, 1);
    const mx = Math.max(1, ...sm), minD = Math.max(3, Math.round(300000 / bw), Math.round(n / 24)), peaks = [];
    if (total >= 10) sm.map((v, i) => [v, i]).filter((x) => x[0] > thr && x[0] >= (sm[x[1] - 1] || 0) && x[0] >= (sm[x[1] + 1] || 0)).sort((a, b) => b[0] - a[0]).forEach((x) => { if (peaks.length >= 8 || peaks.some((p) => Math.abs(p.i - x[1]) < minD)) return; peaks.push({ i: x[1], v: x[0] }); });
    const cl = clipList();
    peaks.forEach((p, k) => { p.n = k + 1; p.t = t0 + p.i * bw; p.pct = Math.round((p.v / (mean || 1) - 1) * 100); p.subs = 0; p.fol = 0; for (let q = p.i - 1; q <= p.i + 1; q++) { if (q >= 0 && q < n) { p.subs += subs[q]; p.fol += fol[q]; } } const w = Math.max(2 * bw, 60000); p.clips = cl.filter((x) => x.a <= p.t + bw + w && x.b >= p.t - w); });
    const uniq = us.map((s) => (s ? s.size : 0));
    return (S.act = { key: key, t0: t0, bw: bw, n: n, sm: sm, uniq: uniq, thr: thr, max: mx, umax: Math.max(1, ...uniq), peaks: peaks, mean: mean });
  }
  // Linie + Fläche für das Zeitleisten-Feld (Zeichenfläche 1000 × 100, nur der sichtbare Ausschnitt)
  function ptsPath(pts) { if (pts.length < 2) return null; const d = pts.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(''); return { line: d, area: d + 'L' + pts[pts.length - 1][0].toFixed(1) + ' 100L' + pts[0][0].toFixed(1) + ' 100Z' }; }
  function binPath(A, arr, mx) { const i0 = Math.max(0, Math.floor((V0() - A.t0) / A.bw) - 1), i1 = Math.min(A.n - 1, Math.ceil((V1() - A.t0) / A.bw) + 1), pts = []; for (let i = i0; i <= i1; i++) pts.push([X(A.t0 + (i + 0.5) * A.bw) * 10, 100 - (arr[i] / (mx || 1)) * 95]); return ptsPath(pts); }
  function actLanes(k, lanes) {
    const A = actData(); const sv = (id, h, top, body) => '<svg class="cv" viewBox="0 0 1000 100" preserveAspectRatio="none" style="top:' + top + 'px;height:' + (h - top) + 'px">' + body + '</svg>';
    if (A && A.max > 0 && filtOn('l_act')) {
      const H = Math.round(50 * k), top = 16, sp = binPath(A, A.sm, A.max), thY = 100 - (A.thr / A.max) * 95;
      const badges = A.peaks.map((p) => { const x = X(p.t + A.bw / 2); return x < 0 || x > 100 ? '' : '<div class="apk" data-pk="' + p.t + '" data-n="' + p.n + '" style="left:' + x + '%" data-tip="' + esc('Aktivitätsanstieg ' + p.n + ' · ' + clock(p.t, 1) + ' Uhr · Chat-Aktivität ↑' + p.pct + ' %') + '">' + p.n + '</div>'; }).join('');
      if (sp) lanes.push('<div class="lane" style="height:' + H + 'px"><label>Aktivität</label>' + sv('a', H, top, '<defs><clipPath id="actClip"><rect x="0" y="0" width="1000" height="' + thY + '"/></clipPath></defs><path d="' + sp.area + '" fill="rgba(255,255,255,.09)"/><path d="' + sp.area + '" fill="#8b5cf6" clip-path="url(#actClip)"/><line x1="0" x2="1000" y1="' + thY + '" y2="' + thY + '" stroke="#b79cff" stroke-width="1" stroke-dasharray="5 4" vector-effect="non-scaling-stroke"/><path d="' + sp.line + '" fill="none" stroke="#e8e6ff" stroke-width="1.3" vector-effect="non-scaling-stroke"/>') + badges + '</div>');
    }
    if (!S.adv) return;
    const g = ((S.cur.meta && S.cur.meta.games) || []).filter((x) => x && x.name);
    if (g.length && filtOn('l_game')) { const end = S.cur.end || S.R1; const segs = g.map((x, i) => ({ n: x.name, a: i === 0 ? S.cur.start : (Date.parse(x.at) || S.cur.start), b: i < g.length - 1 ? (Date.parse(g[i + 1].at) || end) : end })); lanes.push('<div class="lane" style="height:' + Math.round(20 * k) + 'px"><label>Kategorie</label>' + segs.map((s) => { const a = Math.max(0, X(s.a)), b = Math.min(100, X(s.b)); return b <= a ? '' : '<div class="catseg" style="left:' + a + '%;width:' + (b - a) + '%" data-tip="' + esc(s.n + ' · ' + clock(s.a) + '–' + clock(s.b)) + '"><span>' + esc(s.n) + '</span></div>'; }).join('') + '</div>'); }
    const vw = ((S.cur.meta && S.cur.meta.viewers) || []).filter((x) => x && x.length > 1);
    if (vw.length > 1 && filtOn('l_view')) { const mxv = Math.max(1, ...vw.map((x) => x[1])), H = Math.round(30 * k), sp = ptsPath(vw.map((x) => [X(x[0]) * 10, 100 - (x[1] / mxv) * 92])); if (sp) lanes.push('<div class="lane" style="height:' + H + 'px" data-tip="' + esc('Live-Zuschauer · höchstens ' + mxv) + '"><label>Live-Zuschauer</label>' + sv('v', H, 0, '<path d="' + sp.area + '" fill="rgba(169,112,255,.28)"/><path d="' + sp.line + '" fill="none" stroke="#a970ff" stroke-width="1.3" vector-effect="non-scaling-stroke"/>') + '</div>'); }
    if (A && A.umax > 0 && filtOn('l_uniq')) { const H = Math.round(28 * k), sp = binPath(A, A.uniq, A.umax); if (sp) lanes.push('<div class="lane" style="height:' + H + 'px" data-tip="' + esc('Eindeutige Chatter pro Zeitabschnitt · höchstens ' + A.umax) + '"><label style="white-space:normal;line-height:11px;top:3px">Eindeutige<br>Chatter</label>' + sv('u', H, 0, '<path d="' + sp.area + '" fill="rgba(34,197,94,.16)"/><path d="' + sp.line + '" fill="none" stroke="#22c55e" stroke-width="1.2" vector-effect="non-scaling-stroke"/>') + '</div>'); }
  }
  // Sichtbarer Ausschnitt der Timeline (Zoom): S.v0..S.v1 als Anteil von R0..R1
  const V0 = () => S.R0 + (S.v0 || 0) * (S.R1 - S.R0);
  const V1 = () => S.R0 + (S.v1 == null ? 1 : S.v1) * (S.R1 - S.R0);
  const X = (ms) => ((ms - V0()) / (V1() - V0())) * 100;
  const laneW = () => { const l = $('lanes').querySelector('.lane'); return (l && l.offsetWidth) || 800; };
  // Kleine Balken auf höchstens 5 Zeilen verteilen, wenn sie sich überschneiden
  // Zeilen werden einmal für den ganzen Stream festgelegt (wie bei vollem Rauszoomen) und ändern sich beim Zoomen/Scrollen nicht mehr
  function pack(list, minPx) {
    const W = laneW(); const minPct = (minPx / W) * 100; const R = (S.R1 - S.R0) || 1; const XF = (ms) => ((ms - S.R0) / R) * 100; const rows = []; const rowOf = new Map();
    list.slice().sort((x, y) => x.a - y.a).forEach((it) => { const a = XF(it.a), b = Math.max(a + minPct, XF(it.b)); let r = rows.findIndex((end) => end <= a); if (r < 0) { if (rows.length < 5) { rows.push(0); r = rows.length - 1; } else { r = rows.indexOf(Math.min(...rows)); } } rows[r] = b + minPct * 0.3; rowOf.set(it, r); });
    const out = []; list.forEach((it) => { const a = X(it.a), b = Math.max(a + minPct, X(it.b)); if (b < -1 || a > 101) return; const a2 = Math.max(0, a), b2 = Math.min(100, b); if (b2 <= a2) return; out.push({ it: it, a: a2, w: b2 - a2, r: rowOf.get(it) }); });
    return { items: out, rows: Math.max(1, rows.length) };
  }
  // Zeitstrahl-Striche: kleine Striche für feine Schritte, mittlere und lange Striche (mit Beschriftung) für die groben; passt sich dem Zoom an
  const NICE = [1, 2, 5, 10, 15, 30, 60, 120, 300, 600, 900, 1800, 3600, 7200, 10800, 21600];
  function rulerTicks(a, b, pps, lab, pos) {
    const L = NICE.find((x) => x * pps >= 84) || NICE[NICE.length - 1]; const dv = NICE.filter((x) => x < L && L % x === 0); let M = dv.find((x) => x * pps >= 7) || L; while ((b - a) / M > 1400) M *= 2;
    const mids = dv.filter((x) => x > M && x % M === 0); const mid = mids.length ? mids[mids.length - 1] : 0; let h = '';
    for (let q = Math.ceil(a / M); q * M <= b + 0.001; q++) { const t = q * M; const lv = t % L === 0 ? 2 : (mid && t % mid === 0 ? 1 : 0); h += '<div class="tk l' + lv + '" style="left:' + pos(t) + '%">' + (lv === 2 ? lab(t) : '') + '</div>'; }
    return h;
  }
  function drawTimeline(K) {
    if (!S.cur) { $('lanes').innerHTML = ''; return; }
    if (!K && laneSig() !== S.chipSig) buildChips(); /* Daten kommen teils später (Twitch-Clips, Marker …) */
    const k = K || 1; const RH = 7 * k; const lanes = [];
    const seg = (a, b, extra, title, vn) => { const x0 = Math.max(0, X(a)), x1 = Math.min(100, Math.max(X(a) + 0.3, X(b))); return x1 > x0 ? '<div class="src' + (vn ? ' vodseg' + (vn === S.selVod ? ' sel' : '') : '') + '"' + (vn ? ' data-vn="' + esc(vn) + '"' : '') + ' title="' + esc(title) + '" style="' + extra + 'left:' + x0 + '%;width:' + (x1 - x0) + '%">' + (vn && vn === S.selVod && !((S.vods.find((x) => x.id === vn) || {}).lock) ? '<i class="gl" title="Anfang ziehen"></i><i class="gr" title="Ende ziehen"></i>' : '') + '</div>' : ''; };
    { const rowsN = S.vods.reduce((m, v) => Math.max(m, (v.row || 0) + 1), 1); let vl = ''; for (let r = rowsN - 1; r >= 0; r--) { const cov = S.vods.filter((v) => v.t0 && (v.row || 0) === r && !hvSet().has(v.id)).map((v) => seg(eA(v), eB(v) || eA(v), '', (v.part ? 'Ausschnitt: ' : 'Lokal: ') + v.name + ' – anklicken zum Markieren', v.id)).join('') ; if (!cov) continue; vl += '<div class="lane vrow" data-row="' + r + '" style="height:' + 18 * k + 'px"><label>' + (r === 0 ? 'Video' : 'Video ' + (r + 1)) + '</label>' + cov + '</div>'; } if (S.tw && S.tw.t0 && filtOn('l_tw')) lanes.push('<div class="lane twl" style="height:' + 18 * k + 'px"><label>Twitch</label>' + seg(S.tw.t0, S.tw.t0 + (S.tw.dur || 0) * 1000, 'background:#4b2a8a;', 'Twitch-VOD') + '</div>'); if (filtOn('l_vid')) lanes.push(vl); }
    const clipL = []; /* Clip-Leisten werden unten befüllt, hier aber zwischen Video und Aktivität eingesetzt */
    const clipAt = lanes.length;
    actLanes(k, lanes);
    if (S.adv && filtOn('chat') && S.items.length) {
      const a = V0(), span = V1() - a; const bw = ((NICE.find((x) => x * 1000 >= span / 160) || 21600) * 1000); const key = bw + ':' + S.items.length + ':' + (S.cur && S.cur.name) + ':' + S.chatSrc;
      if (!S.chatBin || S.chatBin.key !== key) { const mp = new Map(); let mx = 1; S.items.forEach((o) => { if (o.k !== 'msg') return; const q = Math.floor(o.t / bw); const n = (mp.get(q) || 0) + 1; mp.set(q, n); if (n > mx) mx = n; }); S.chatBin = { key: key, mp: mp, mx: mx }; }
      let bars = ''; for (let q = Math.floor(a / bw); q * bw <= a + span; q++) { const v = S.chatBin.mp.get(q); if (!v) continue; const x0 = ((q * bw - a) / span) * 100, w = (bw / span) * 100; bars += '<div class="bar2" style="left:' + x0 + '%;width:' + w + '%;height:' + Math.max(8, (v / S.chatBin.mx) * 100) + '%" data-tip="' + clock(q * bw) + ' · ' + v + ' Nachrichten"></div>'; }
      lanes.push('<div class="lane" style="height:' + 26 * k + 'px"><label>Chat</label>' + bars + '</div>');
    }
    CATS.forEach((c) => {
      if (c.id === 'chat' || c.id === 'clip' || !filtOn(c.id) || (!S.adv && !SIMPLE[c.id])) return; const its = c.id === 'cmd' ? cmdItems() : S.items.filter((o) => catOf(o) === c.id); if (!its.length) return;
      const P = pack(its.map((o) => ({ a: o.t, b: o.t, o: o })), 7);
      lanes.push('<div class="lane" style="height:' + Math.max(15 * k, 4 + P.rows * RH) + 'px"><label>' + esc(c.name) + '</label>' + P.items.map((x) => { const o = x.it.o; return '<div class="pk" style="--c:' + c.c + ';left:' + x.a + '%;width:' + x.w + '%;top:' + (2 + x.r * RH) + 'px;height:' + Math.max(5, 5 * k) + 'px" data-t="' + o.t + '" data-tip="' + esc(clock(o.t, 1) + ' · ' + (o.k === 'ev' ? evText(o).replace(/<[^>]+>/g, '') : o.k === 'run' ? 'Button „' + (o.l || '') + '“' : o.k === 'cmd' ? 'Command ' + (o.tr || '') + (o.u ? ' von ' + o.u : '') : o.k === 'msg' ? 'Command ' + String(o.m || '').trim().split(/\s+/)[0] + ' von ' + (o.n || o.u || '') + (/\s/.test(String(o.m || '').trim()) ? ' · ' + String(o.m).trim().replace(/^\S+\s+/, '').slice(0, 60) : '') : '')) + '"></div>'; }).join('') + '</div>');
    });
    if (filtOn('l_exp') && (S.expMarks || []).length) {
      const xs = S.expMarks.map((m) => ({ a: m.a, b: m.b, m: m }));
      lanes.push('<div class="lane" style="height:' + Math.max(12 * k, 5 + 6 * k) + 'px"><label>Exporte</label>' + xs.map((x) => { const a = X(x.a), b = Math.max(a + 0.25, X(x.b)); if (b < 0 || a > 100) return ''; const a2 = Math.max(0, a), b2 = Math.min(100, b); return '<div class="expm" data-ex="' + x.a + '" style="left:' + a2 + '%;width:' + (b2 - a2) + '%;height:' + Math.round(5 * k) + 'px" data-tip="' + esc('⬇ Exportiert: ' + x.m.title + ' · ' + clock(x.a) + '–' + clock(x.b)) + '"></div>'; }).join('') + '</div>');
    }
    if (filtOn('clip') && (S.clips.length || (S.twClips || []).length)) {
      // Clips: eigene Leisten für Twitch-Clips und lokale Clips (zwischen Video und Aktivität), jeder Clip in einer eigenen Zeile mit Titel (Doppelklick = bearbeiten)
      const CH = Math.round(14 * k);
      const bar = (x, attr, col, title, tip) => '<div class="pk cl" ' + attr + ' style="--c:' + col + ';left:' + x.a + '%;width:' + x.w + '%;top:' + (2 + x.r * (CH + 2)) + 'px;height:' + CH + 'px" data-tip="' + esc(tip) + '"><span>' + esc(title) + '</span></div>';
      const clipLane = (name, list, mk) => { if (!list.length) return; const P = pack(list.sort((x, y) => x.a - y.a), 16); clipL.push('<div class="lane" style="height:' + Math.max(15 * k, 4 + P.rows * (CH + 2)) + 'px"><label>' + name + '</label>' + P.items.map((x) => mk(x)).join('') + '</div>'); };
      if (filtOn('l_ctw')) clipLane('Clip (Twitch)', (S.twClips || []).map((c, i) => ({ a: c.start, b: c.start + c.dur * 1000, tw: i })), (x) => { const c = S.twClips[x.it.tw]; return bar(x, 'data-twclip="' + x.it.tw + '"', '#9146ff', c.title, '🟣 ' + c.title + ' · ' + c.creator + ' · Doppelklick: laden und bearbeiten'); });
      if (filtOn('l_clo')) clipLane('Clip (lokal)', S.clips.map((c, i) => ({ a: clipT0(c), b: clipT1(c), loc: i })), (x) => { const c = S.clips[x.it.loc]; return bar(x, 'data-clip="' + x.it.loc + '"', '#ff0082', c.title, '🎬 ' + c.title + (c.by ? ' · von ' + c.by : '') + ' · ' + clock(clipT0(c)) + '–' + clock(clipT1(c)) + ' · Doppelklick: bearbeiten'); });
    }
    lanes.splice(clipAt, 0, ...clipL);
    if ((S.markers || []).length && filtOn('l_mark')) lanes.unshift('<div class="lane mkl"><label>Marker</label>' + S.markers.map((m, i) => { const x = X(m.t); return x < -1 || x > 101 ? '' : '<div class="mk" data-mk="' + i + '" style="left:' + x + '%" data-tip="' + esc('📍 ' + (m.desc || 'Marker') + ' · ' + clock(m.t, 1)) + '"><i></i></div>'; }).join('') + '</div>');
    { const s0 = S.cur.start, a = (V0() - s0) / 1000, b = (V1() - s0) / 1000, pps = laneW() / Math.max(1, b - a); const tk = rulerTicks(a, b, pps, (t) => { const ms = s0 + t * 1000; let el = (t < 0 ? '-' : '') + hms(Math.abs(t)); if (t % 60 === 0) el = el.replace(/:\d\d$/, ''); return '<b>' + el + '</b><i>' + clock(ms, t % 60 !== 0) + '</i>'; }, (t) => X(s0 + t * 1000)); lanes.unshift('<div class="lane ruler"><label>Zeit</label>' + tk + '</div>'); }
    $('lanes').innerHTML = lanes.join('') + '<div class="head" id="head"></div>'; $('lanes').style.setProperty('--mkh', Math.max(20, $('lanes').offsetHeight - 12) + 'px');
    if (!K) { const avail = $('lanesw').clientHeight - 6; const used = $('lanes').offsetHeight; const f = used > 0 ? Math.min(4, avail / used) : 1; if (f > 1.08) { drawTimeline(f); return; } }
    updHead(); updZoom(); renderAct();
  }
  function updHead() { const h = $('head'); if (!h) return; const lane = $('lanes').querySelector('.lane'); if (!lane) return; const x = X(nowMs()); h.style.display = x < 0 || x > 100 ? 'none' : ''; h.style.left = (lane.offsetLeft + (x / 100) * lane.offsetWidth) + 'px'; }
  const fracAt = (e) => { const lane = $('lanes').querySelector('.lane'); if (!lane) return -1; const r = lane.getBoundingClientRect(); return (e.clientX - r.left) / r.width; };
  // Ausschnitt in der Zeitleiste mit der Maus verschieben (wird gespeichert)
  const saveEl = (v, o) => api('vodsync', Object.assign({ dir: S.cur.name, file: v.name, id: v.id, start: Math.round(v.t0), end: v.dur ? Math.round(v.t0 + v.dur * 1000) : 0, in: v.lo || 0, out: v.hi || 0, row: v.row || 0, lock: v.lock ? 1 : 0 }, o || {}));
  S.link = (() => { try { return localStorage.getItem('bl0kz.ccLink') !== '0'; } catch (e) { return true; } })();
  $('lanes').addEventListener('pointerdown', (e) => {
    const el = e.target.closest('.vodseg'); if (!el || e.button !== 0) return; const v = S.vods.find((x) => x.id === el.dataset.vn); if (!v || !S.cur || S.cur.kind !== 'local' || S.selVod !== v.id || v.lock) return;
    const grip = e.target.classList.contains('gl') ? 'l' : e.target.classList.contains('gr') ? 'r' : '';
    e.preventDefault(); const keepMs = nowMs(); const x0 = e.clientX, y0 = e.clientY, mpp = (V1() - V0()) / laneW(), t00 = v.t0, lo0 = eLo(v), hi0 = eHi(v); let moved = false, nt = t00, nlo = lo0, nhi = hi0, ty = y0;
    const cands = () => { const c = [S.cur.start]; if (S.cur.end) c.push(S.cur.end); S.vods.forEach((o) => { if (o === v || !o.t0) return; c.push(eA(o)); if (eB(o)) c.push(eB(o)); }); return c; };
    const sd = (val) => { if (!S.link) return null; let best = null, bd = 9 * mpp; cands().forEach((c) => { const d = c - val; if (Math.abs(d) < bd) { bd = Math.abs(d); best = d; } }); return best; };
    const mv = (ev) => { const dx = ev.clientX - x0; ty = ev.clientY; if (!moved && Math.abs(dx) <= 3 && Math.abs(ev.clientY - y0) <= 3) return; moved = true;
      if (grip === 'l') { const a = t00 + lo0 * 1000 + dx * mpp; const d = sd(a); nlo = Math.max(0, Math.min(hi0 - 1, (a + (d || 0) - t00) / 1000)); el.style.left = X(t00 + nlo * 1000) + '%'; el.style.width = Math.max(0.3, X(t00 + hi0 * 1000) - X(t00 + nlo * 1000)) + '%'; }
      else if (grip === 'r') { const b = t00 + hi0 * 1000 + dx * mpp; const d = sd(b); nhi = Math.max(lo0 + 1, (b + (d || 0) - t00) / 1000); if (v.dur) nhi = Math.min(v.dur, nhi); el.style.width = Math.max(0.3, X(t00 + nhi * 1000) - X(t00 + lo0 * 1000)) + '%'; }
      else { const a = t00 + lo0 * 1000 + dx * mpp, b = hi0 ? t00 + hi0 * 1000 + dx * mpp : null; const da = sd(a), db = b == null ? null : sd(b); let d = 0; if (da != null && (db == null || Math.abs(da) <= Math.abs(db))) d = da; else if (db != null) d = db; nt = Math.round(t00 + dx * mpp + d); el.style.left = X(nt + lo0 * 1000) + '%'; el.style.transform = 'translateY(' + (ev.clientY - y0) + 'px)'; el.style.opacity = '.85'; } };
    const up = async () => { removeEventListener('pointermove', mv); removeEventListener('pointerup', up); if (!moved) return; S.noClick = true; setTimeout(() => { S.noClick = false; }, 50);
      if (grip === 'l') { v.lo = nlo > 0.05 ? nlo : 0; }
      else if (grip === 'r') { v.hi = v.dur && nhi >= v.dur - 0.05 ? 0 : nhi; }
      else { v.t0 = nt; const lanes = Array.from($('lanes').querySelectorAll('.lane.vrow')); const old = S.vods.map((o) => [o, o.row || 0]); if (lanes.length) { const first = lanes[0].getBoundingClientRect(); if (ty < first.top - 4) v.row = lanes.length; else { const hit = lanes.find((l) => { const r = l.getBoundingClientRect(); return ty >= r.top && ty <= r.bottom; }); if (hit) v.row = +hit.dataset.row; } } compactRows(); const ch = old.filter((x) => (x[0].row || 0) !== x[1] && x[0] !== v); for (const x of ch) await saveEl(x[0]); }
      calcRange(); if (S.src && S.src.kind === 'local') { if (S.src === v || S.P) seekTo(keepMs); }
      drawTimeline(); const r = await saveEl(v); toast(r && r.error ? r.error : grip ? 'Länge geändert' : 'Element verschoben'); };
    addEventListener('pointermove', mv); addEventListener('pointerup', up);
  });
  $('lanes').addEventListener('click', (e) => {
    if (S.noClick) return; const vs = e.target.closest('.vodseg'); if (vs && !S.aligning) { if (/^(gl|gr)$/.test(e.target.className)) return; S.selVod = S.selVod === vs.dataset.vn ? null : vs.dataset.vn; drawTimeline(); updSel(); return; }
    const mk = e.target.closest('[data-mk]'); if (mk) { const m = (S.markers || [])[+mk.dataset.mk]; if (m) seekTo(m.t, true); return; }
    const cl = e.target.closest('[data-clip]'); if (cl) { const c = S.clips[+cl.dataset.clip]; if (c) seekTo(clipT0(c), true); return; }
    const tc = e.target.closest('[data-twclip]'); if (tc) { const c = (S.twClips || [])[+tc.dataset.twclip]; if (c) seekTo(c.start, true); return; }
    const ex = e.target.closest('[data-ex]'); if (ex) { seekTo(+ex.dataset.ex, true); return; }
    const pk = e.target.closest('[data-pk]'); if (pk) { S.actSel = +pk.dataset.n; S.actKey = ''; seekTo(+pk.dataset.pk - 20000, true); renderAct(); const it = $('actList') && $('actList').querySelector('.ai.sel'); if (it) it.scrollIntoView({ block: 'nearest' }); return; }
    const d = e.target.closest('[data-t]'); if (d) { seekTo(+d.dataset.t, true); return; }
    const f = fracAt(e); if (f < 0 || f > 1) return; seekTo(V0() + f * (V1() - V0()));
  });
  const tip = $('tip');
  $('lanes').addEventListener('mousemove', (e) => { const el = e.target.closest('[data-tip]'); if (!el) { const f = fracAt(e); if (f >= 0 && f <= 1) { { const ms = V0() + f * (V1() - V0()); tip.textContent = hms((ms - S.cur.start) / 1000) + ' – ' + clock(ms, 1) + ' Uhr'; } tip.style.display = 'block'; tip.style.left = e.clientX + 12 + 'px'; tip.style.top = e.clientY - 34 + 'px'; return; } tip.style.display = 'none'; return; } tip.textContent = el.dataset.tip; tip.style.display = 'block'; tip.style.left = Math.min(innerWidth - 330, e.clientX + 12) + 'px'; tip.style.top = e.clientY - 34 + 'px'; });
  $('lanes').addEventListener('mouseleave', () => { tip.style.display = 'none'; });
  // Doppelklick auf einen Clip-Balken: direkt im Schnitt-Fenster öffnen (Twitch-Clips werden vorher geladen)
  $('lanes').addEventListener('dblclick', async (e) => {
    const cl = e.target.closest('[data-clip]'); if (cl) { const c = S.clips[+cl.dataset.clip]; if (c) edOpen({ file: c.file, title: c.title, from: c.from }); return; }
    const tc = e.target.closest('[data-twclip]'); if (tc) { const c = (S.twClips || [])[+tc.dataset.twclip]; if (!c) return; if (!S.cur || S.cur.kind !== 'local') { toast('Twitch-Clips bearbeiten geht in Streams mit Ordner'); return; } const f = await twClipFetch(c); if (f) { await select(S.cur); edOpen({ file: f, title: c.title, from: c.start }); } }
  });
  // Zoom: Mausrad über der Timeline, Ränder/Mitte der Zoom-Leiste ziehen
  const minWin = () => Math.min(1, 30000 / Math.max(1, S.R1 - S.R0));
  function setView(a, b) { const mw = minWin(); if (b - a < mw) { const c = (a + b) / 2; a = c - mw / 2; b = c + mw / 2; } if (a < 0) { b -= a; a = 0; } if (b > 1) { a -= b - 1; b = 1; } S.v0 = Math.max(0, a); S.v1 = Math.min(1, b); drawTimeline(); }
  function updZoom() { const w = $('zwin'); const v0 = S.v0 || 0, v1 = S.v1 == null ? 1 : S.v1; w.style.left = v0 * 100 + '%'; w.style.width = Math.max(1, (v1 - v0) * 100) + '%'; }
  $('lanes').addEventListener('wheel', (e) => { if (!S.cur) return; if (e.altKey || fracAt(e) < 0) return; /* Alt oder links bei den Namen: normal scrollen */ e.preventDefault(); const v0 = S.v0 || 0, v1 = S.v1 == null ? 1 : S.v1; const span = v1 - v0; if (e.shiftKey) { const d = (e.deltaY || e.deltaX) > 0 ? span * 0.15 : -span * 0.15; setView(v0 + d, v1 + d); return; } const f = Math.min(1, Math.max(0, fracAt(e))); const at = v0 + f * span; const k = e.deltaY > 0 ? 1.25 : 0.8; const ns = Math.min(1, span * k); setView(at - f * ns, at - f * ns + ns); }, { passive: false });
  (() => { const z = $('zoom'); let drag = null;
    z.addEventListener('pointerdown', (e) => { const r = z.getBoundingClientRect(); const mode = e.target.classList.contains('l') ? 'l' : e.target.classList.contains('r') ? 'r' : e.target.closest('#zwin') ? 'm' : 'jump'; const v0 = S.v0 || 0, v1 = S.v1 == null ? 1 : S.v1; if (mode === 'jump') { const f = (e.clientX - r.left) / r.width; const span = v1 - v0; setView(f - span / 2, f + span / 2); return; } drag = { mode: mode, x: e.clientX, w: r.width, v0: v0, v1: v1 }; z.setPointerCapture(e.pointerId); e.preventDefault(); });
    z.addEventListener('pointermove', (e) => { if (!drag) return; const d = (e.clientX - drag.x) / drag.w; if (drag.mode === 'l') setView(Math.min(drag.v0 + d, drag.v1 - minWin()), drag.v1); else if (drag.mode === 'r') setView(drag.v0, Math.max(drag.v1 + d, drag.v0 + minWin())); else setView(drag.v0 + d, drag.v1 + d); });
    z.addEventListener('pointerup', () => { drag = null; });
    z.addEventListener('dblclick', () => setView(0, 1));
  })();
  // Trenner zwischen Video und Timeline ziehen
  (() => { const sp = $('split'); const tl = $('tl'); let st = null;
    try { const h = +localStorage.getItem('bl0kz.ccTlH'); if (h > 60) tl.style.height = h + 'px'; } catch (e) {}
    sp.addEventListener('pointerdown', (e) => { st = { y: e.clientY, h: tl.offsetHeight }; sp.classList.add('drag'); sp.setPointerCapture(e.pointerId); e.preventDefault(); });
    sp.addEventListener('pointermove', (e) => { if (!st) return; const max = Math.max(120, $('stagewrap').offsetHeight - 160); const h = Math.min(max, Math.max(70, st.h - (e.clientY - st.y))); tl.style.height = h + 'px'; if (!st.raf) st.raf = requestAnimationFrame(() => { if (st) st.raf = 0; drawTimeline(); }); });
    sp.addEventListener('pointerup', () => { if (!st) return; st = null; sp.classList.remove('drag'); try { localStorage.setItem('bl0kz.ccTlH', String(tl.offsetHeight)); } catch (e) {} drawTimeline(); });
  })();

  // ---------------------------------------------------------------- Clips-Ansicht
  const bn = (f) => String(f || '').split(/[\\/]/).pop();
  const expInfo = (c) => (S.expMarks || []).find((m) => m.file === bn(c.file));
  const isVert = (c) => { const i = expInfo(c); return i && i.mode ? i.mode === 'v' : /\(9x16\)(\s*\(\d+\))?$/i.test(c.title); };
  const oriBadges = (hv) => '<span class="ori">' + (hv.h ? '<b>16:9</b>' : '') + (hv.v ? '<b>9:16</b>' : '') + '</span>';
  const folderBtn = (f) => '<button class="btn ib" data-rv="' + esc(f) + '" title="Im Ordner anzeigen" aria-label="Im Ordner anzeigen"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg></button>';
  async function renderClips() {
    const box = $('clips'); if (!S.cur) { box.innerHTML = ''; return; }
    const loc = S.clips.map((c, i) => '<div class="card"><div class="th"><video preload="metadata" muted src="' + esc(furl(c.file)) + '#t=1"></video>' + oriBadges({ h: true, v: !!c.vfile || (S.expMarks || []).some((m) => m.src === bn(c.file) && m.mode === 'v') }) + '<span class="dur">' + (c.len ? c.len + ' s' : '') + '</span></div><div class="bd2"><b title="' + esc(c.title) + '">🎬 ' + esc(c.title) + '</b><small>' + clock(c.from) + (c.by ? ' · von ' + esc(c.by) : '') + (c.vfile ? ' · + vertikal' : '') + '</small><div class="acts"><button class="btn pri" data-pl="' + i + '">▶ Play</button>' + (c.vfile ? '<button class="btn" data-plv="' + i + '">▯ Vertikal</button>' : '') + '<button class="btn" data-vod="' + i + '" title="Im VOD an dieser Stelle zeigen">Im VOD</button>' + folderBtn(c.file) + '<button class="btn" data-ed="' + i + '" title="Im Schnitt-Fenster bearbeiten">✂</button></div></div></div>').join('');
    const exp = (S.exports || []).map((c, i) => '<div class="card"><div class="th"><video preload="metadata" muted src="' + esc(furl(c.file)) + '#t=1"></video>' + oriBadges(isVert(c) ? { v: true } : { h: true }) + '<span class="dur"></span></div><div class="bd2"><b title="' + esc(c.title) + '">⬇ ' + esc(c.title) + '</b><small>' + new Date(c.m).toLocaleString('de-DE', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }) + ' · ' + Math.max(1, Math.round(c.size / 1048576)) + ' MB</small><div class="acts"><button class="btn pri" data-xp="' + i + '">▶ Play</button>' + (expInfo(c) ? '<button class="btn" data-xv="' + i + '" title="Im VOD an dieser Stelle zeigen">Im VOD</button>' : '') + folderBtn(c.file) + '<button class="btn" data-xe="' + i + '" title="Nochmal schneiden">✂</button></div></div></div>').join('');
    let cf = 'all'; try { cf = localStorage.getItem('bl0kz.ccClipFilter') || 'all'; } catch (e) {} if (['all', 'tw', 'loc', 'exp'].indexOf(cf) < 0) cf = 'all'; const showLoc = cf === 'all' || cf === 'loc', showExp = cf === 'all' || cf === 'exp', showTw = cf === 'all' || cf === 'tw';
    const filt = '<div class="clipfilt" style="grid-column:1/-1;display:flex;gap:6px;flex-wrap:wrap">' + [['all', 'Alle'], ['tw', 'Twitch'], ['loc', 'Lokal'], ['exp', 'Exportiert']].map((x) => '<button class="btn' + (cf === x[0] ? ' pri' : '') + '" data-cf="' + x[0] + '">' + x[1] + '</button>').join('') + '</div>';
    box.innerHTML = filt + (!showLoc ? '' : '<div style="grid-column:1/-1;display:flex;align-items:center;gap:10px"><b style="font-size:14px">Lokale Clips</b><span style="color:#a49fcf">' + S.clips.length + '</span></div>' + (loc || '<div style="grid-column:1/-1;color:#a49fcf">Keine lokalen Clips in diesem Stream. Lege einen Button mit dem Block „Save Clip“ an, z. B. für <b>!clip</b>.</div>')) + (exp && showExp ? '<div style="grid-column:1/-1;display:flex;align-items:center;gap:10px;margin-top:10px"><b style="font-size:14px">Exporte</b><span style="color:#a49fcf">' + S.exports.length + '</span></div>' + exp : '') + (!showTw ? '' : '<div style="grid-column:1/-1;display:flex;align-items:center;gap:10px;margin-top:10px"><b style="font-size:14px">Twitch-Clips</b><span id="twcN" style="color:#a49fcf">lädt …</span></div><div id="twc" style="display:contents"></div>');
    if (showExp && !exp && cf === 'exp') box.insertAdjacentHTML('beforeend', '<div style="grid-column:1/-1;color:#a49fcf">Noch keine Exporte in diesem Stream.</div>');
    box.querySelectorAll('[data-cf]').forEach((b) => { b.onclick = () => { try { localStorage.setItem('bl0kz.ccClipFilter', b.dataset.cf); } catch (e) {} renderClips(); }; });
    box.querySelectorAll('[data-pl]').forEach((b) => { b.onclick = () => playClip(S.clips[+b.dataset.pl], false); });
    box.querySelectorAll('[data-plv]').forEach((b) => { b.onclick = () => playClip(S.clips[+b.dataset.plv], true); });
    box.querySelectorAll('[data-ed]').forEach((b) => { b.onclick = () => { const c = S.clips[+b.dataset.ed]; edOpen({ file: c.file, title: c.title, from: c.from }); }; });
    box.querySelectorAll('[data-xp]').forEach((b) => { b.onclick = () => { const c = S.exports[+b.dataset.xp]; setTab('vod', true); play({ kind: 'clip', file: c.file, to: c.m, t0: 0, dur: 0 }, 0, true); }; });
    box.querySelectorAll('[data-xe]').forEach((b) => { b.onclick = () => { const c = S.exports[+b.dataset.xe]; edOpen({ file: c.file, title: c.title }); }; });
    box.querySelectorAll('[data-rv]').forEach((b) => { b.onclick = async () => { const r = await api('reveal', { p: b.dataset.rv }); if (r && r.error) toast(r.error); }; });
    box.querySelectorAll('[data-xv]').forEach((b) => { b.onclick = () => { const i = expInfo(S.exports[+b.dataset.xv]); if (!i) return; setTab('vod'); setTimeout(() => seekTo(i.a, true), 300); }; });
    box.querySelectorAll('.card .th video').forEach((v) => { v.addEventListener('loadedmetadata', () => { const d = v.parentNode.querySelector('.dur'); if (d && !d.textContent && isFinite(v.duration)) d.textContent = Math.round(v.duration) + ' s'; }); });
    box.querySelectorAll('[data-vod]').forEach((b) => { b.onclick = () => { setTab('vod'); const c = S.clips[+b.dataset.vod]; setTimeout(() => seekTo(c.from, true), 300); }; });
    if (!showTw) return;
    if (!S.twClips) { const s = S.cur; await loadTwClips(); if (S.cur !== s || !S.twClips) return; }
    const tw = S.twClips || []; const n = $('twcN');
    $('twc').innerHTML = tw.map((c, i) => '<div class="card"><div class="th"><img src="' + esc(c.thumb) + '" alt=""><span class="dur">' + Math.round(c.dur) + ' s</span></div><div class="bd2"><b title="' + esc(c.title) + '">🟣 ' + esc(c.title) + '</b><small>' + clock(c.start) + ' · von ' + esc(c.creator) + ' · ' + c.views + ' Aufrufe</small><div class="acts"><button class="btn pri" data-tp="' + i + '">▶ Play</button><button class="btn" data-tv="' + i + '" title="Im VOD an dieser Stelle zeigen">Im VOD</button><button class="btn" data-td="' + i + '" title="In den Clips-Ordner dieses Streams laden">⬇ Laden</button><button class="btn" data-te="' + i + '" title="Laden und im Schnitt-Fenster bearbeiten">✂</button></div></div></div>').join('') || '<div style="grid-column:1/-1;color:#a49fcf">Keine Twitch-Clips in diesem Zeitraum.</div>';
    $('twc').querySelectorAll('[data-tv]').forEach((b) => { b.onclick = () => { const c = tw[+b.dataset.tv]; setTab('vod'); setTimeout(() => seekTo(c.start, true), 300); }; });
    $('twc').querySelectorAll('[data-tp]').forEach((b) => { b.onclick = () => { const c = tw[+b.dataset.tp]; setTab('vod'); if (S.tw && c.vodOffset != null) setTimeout(() => play(S.tw, c.vodOffset, true), 200); else setTimeout(() => { stopPlayer(); S.src = { kind: 'none', t0: c.start, dur: c.dur }; S.P = mkNone(); $('vid').innerHTML = '<iframe src="https://clips.twitch.tv/embed?clip=' + encodeURIComponent(c.id) + '&parent=localhost&parent=tauri.localhost&autoplay=true" allowfullscreen></iframe>'; S.P.play(); }, 200); }; });
    $('twc').querySelectorAll('[data-te]').forEach((b) => { b.onclick = async () => { const c = tw[+b.dataset.te]; if (S.cur.kind !== 'local') { toast('Bearbeiten geht in Streams mit Ordner'); return; } b.disabled = true; b.textContent = '⏳'; const f = await twClipFetch(c); b.disabled = false; b.textContent = '✂'; if (f) { await select(S.cur); setTab('clips'); edOpen({ file: f, title: c.title, from: c.start }); } }; });
    $('twc').querySelectorAll('[data-td]').forEach((b) => { b.onclick = async () => { const c = tw[+b.dataset.td]; b.disabled = true; b.textContent = 'lädt …'; const r = await api('twclipdl', { id: c.id, dir: S.cur.name, title: c.title, start: c.start, dur: c.dur, creator: c.creator }); if (r && r.error) { toast(r.error); b.disabled = false; b.textContent = '⬇ Laden'; return; } toast('Clip wird geladen – er erscheint gleich bei den lokalen Clips'); setTimeout(() => select(S.cur).then(() => setTab('clips')), 6000); }; });
    if (n) n.textContent = S.twErr ? S.twErr : String(tw.length);
  }
  async function twClipFetch(c) {
    const r = await api('twclipdl', { id: c.id, dir: S.cur.name, title: c.title, start: c.start, dur: c.dur, creator: c.creator }); if (r && r.error) { toast(r.error); return ''; }
    toast('Twitch-Clip wird geladen …'); for (let i = 0; i < 240; i++) { await new Promise((ok) => setTimeout(ok, 1000)); const j = await api('job', { id: r.job }); if (j.done) { if (j.error) { toast('Laden ging nicht: ' + j.error); return ''; } toast('Twitch-Clip geladen'); return j.file || ''; } } return '';
  }
  async function twClipWait(id) {
    const s = S.cur; toast('Twitch verarbeitet den Clip … bl0kz lädt ihn gleich herunter');
    for (let i = 0; i < 40; i++) { await new Promise((ok) => setTimeout(ok, 5000)); const r = await api('twclipget', { id: id }); if (r && r.clip) { const c = r.clip; if (s.kind !== 'local') { S.twClips = null; if (S.cur === s && S.tab === 'clips') renderClips(); toast('Twitch-Clip „' + c.title + '“ ist da'); return; } const f = await twClipFetch(c); if (f && S.cur === s) { const ms = nowMs(); const was = S.tab; await select(s, ms); if (was === 'clips') setTab('clips'); } return; } }
    toast('Twitch braucht länger – der Clip erscheint später im Reiter „Clips“');
  }
  function playClip(c, vert) { setTab('vod', true); play({ kind: 'clip', file: vert ? c.vfile : c.file, to: c.to, t0: c.to - (c.len || 30) * 1000, dur: c.len }, 0, true); }

  // ---------------------------------------------------------------- Bedienung
  function setTab(t, keep) { S.tab = t; $('tabs').querySelectorAll('button').forEach((b) => b.classList.toggle('on', b.dataset.t === t)); $('stagewrap').classList.toggle('hidden', t !== 'vod'); $('clips').classList.toggle('hidden', t !== 'clips'); updSrcSeg(); if (t === 'clips') renderClips(); else if (!keep && !S.P && S.cur) { if (S.vods.length) play(S.vods[0], 0); else if (S.tw) play(S.tw, 0); } }
  $('tabs').querySelectorAll('button').forEach((b) => { b.onclick = () => setTab(b.dataset.t); });
  $('srcSeg').querySelectorAll('button').forEach((b) => { b.onclick = () => { if (b.disabled) return; const ms = nowMs(); const was = S.P && !S.P.paused(); S.srcWant = b.dataset.s; if (b.dataset.s === 'twitch' && S.tw) play(S.tw, (ms - S.tw.t0) / 1000, was); else { const L = b.dataset.s === 'twdl' ? dlVods() : localVods(); if (!L.length) return; const v = vodFor(L, ms); play(v, (ms - v.t0) / 1000, was); } }; });
  $('bPlay').onclick = () => { if (!S.P) return; if (S.P.tw ? S.P.evPaused() : S.P.paused()) { S.P.play(); if (!S.P.el && !S.P.tw) setPlay(('❚❚') === '▶'); } else { S.P.pause(); if (!S.P.el && !S.P.tw) setPlay(('▶') === '▶'); } };
  $('bBack').onclick = () => { if (S.P) S.P.seek(S.P.cur() - 10); S.shown = -1; };
  $('bFwd').onclick = () => { if (S.P) S.P.seek(S.P.cur() + 10); };
  $('speed').onchange = () => { if (S.P) S.P.rate(+$('speed').value); const cv = $('cv'); if (cv) cv.playbackRate = +$('speed').value; };
  $('vol').oninput = () => { if (S.P) S.P.vol(+$('vol').value); const cv = $('cv'); if (cv) cv.volume = +$('vol').value; };
  $('quality').onchange = () => { if (S.P && S.P.tw) try { S.P.tw.setQuality($('quality').value); } catch (e) {} };
  // Clip zu Clip: zur nächsten oder vorherigen wichtigen Stelle springen (Modus wählbar)
  try { const m = localStorage.getItem('bl0kz.ccSkip'); if (m) $('skipMode').value = m; } catch (e) {}
  $('skipMode').onchange = () => { try { localStorage.setItem('bl0kz.ccSkip', $('skipMode').value); } catch (e) {} };
  function skipPoints(mode) {
    let L = [];
    if (mode === 'clip') L = S.clips.map(clipT0).concat((S.twClips || []).map((c) => c.start));
    else if (mode === 'mark') L = (S.markers || []).map((m) => m.t);
    else if (mode === 'cmd') L = cmdItems().map((it) => it.t);
    else L = S.items.filter((it) => { const c = catOf(it); return mode === 'all' ? (c && c !== 'chat') : c === mode; }).map((it) => it.t);
    return L.filter((x) => x > 0).sort((a, b) => a - b);
  }
  function skip(dir) {
    if (!S.cur) return; const mode = $('skipMode').value; const L = skipPoints(mode);
    if (!L.length) { toast('Keine Stellen für „' + $('skipMode').selectedOptions[0].textContent + '“ in diesem Stream'); return; }
    const now = nowMs(); const tg = (x) => Math.max(S.R0, x - 3000); let t; if (dir > 0) t = L.find((x) => tg(x) > now + 800); else { const ci = L.map(tg).reduce((m, x, i) => (x <= now + 800 ? i : m), -1); t = ci < 0 ? undefined : (now - tg(L[ci]) > 45000 ? L[ci] : L[ci - 1]); }
    if (t == null) { toast(dir > 0 ? 'Das war die letzte Stelle' : 'Das ist die erste Stelle'); return; }
    seekTo(Math.max(S.R0, t - 3000), true);
  }
  $('sPrev').onclick = () => skip(-1); $('sNext').onclick = () => skip(1);
  $('chatDl').onclick = () => { if (S.cur && S.tw) twChatLoad(S.tw.id, S.cur.name); };
  $('chatLoadBtn').onclick = () => { if (S.cur && S.tw) twChatLoad(S.tw.id, S.cur.kind === 'local' ? S.cur.name : ''); };
  $('chatSrc').querySelectorAll('button').forEach((b) => { b.onclick = () => setChatSrc(b.dataset.c); });
  // Clip an der aktuellen Stelle (lokal per ffmpeg oder als Twitch-Clip aus dem VOD)
  // Eigenes Video einfügen und mit dem Chat abgleichen
  // ---------------------------------------------------------------- Eigenes Video importieren
  const probeDur = (file) => new Promise((ok) => { const v = document.createElement('video'); v.preload = 'metadata'; let d = false; const fin = (x) => { if (d) return; d = true; try { v.removeAttribute('src'); v.load(); } catch (e) {} ok(x); }; v.onloadedmetadata = () => fin(isFinite(v.duration) ? v.duration : 0); v.onerror = () => fin(0); setTimeout(() => fin(0), 10000); v.src = furl(file); });
  const parseClock = (s) => { const m = /^(\d{1,3}):(\d{1,2})(?::(\d{1,2}))?$/.exec(String(s || '').trim()); if (!m || !S.cur) return null; const sec = m[3] != null ? (+m[1]) * 3600 + (+m[2]) * 60 + (+m[3]) : (+m[1]) * 60 + (+m[2]); return S.cur.start + sec * 1000; };
  const radio = (n) => { const r = document.querySelector('input[name=' + n + ']:checked'); return r ? r.value : ''; };
  document.querySelectorAll('input[name=impKind]').forEach((r) => { r.onchange = () => $('impAtW').classList.toggle('hidden', radio('impKind') !== 'part'); });
  $('impCancel').onclick = () => { if (S.impBusy) return; $('impPop').classList.add('hidden'); };
  $('bImport').onclick = async () => {
    if (!S.cur || S.cur.kind !== 'local') { toast('Wähle zuerst einen lokal aufgezeichneten Stream (Chat und Ereignisse stehen dort).'); return; }
    toast('Wähle die Video-Datei …'); const r = await api('impfile'); if (!r || r.cancelled) return; if (r.error) { toast(r.error); return; }
    S.imp = r; $('impFile').textContent = r.name + (r.size ? ' · ' + (r.size / 1073741824 >= 1 ? (r.size / 1073741824).toFixed(2) + ' GB' : Math.round(r.size / 1048576) + ' MB') : '');
    $('impState').textContent = ''; $('impBar').classList.add('hidden'); $('impGo').disabled = false; $('impAt').value = ''; document.querySelector('input[name=impKind][value=full]').checked = true; $('impAtW').classList.add('hidden'); $('impPop').classList.remove('hidden');
  };
  $('impGo').onclick = async () => {
    if (S.impBusy || !S.imp || !S.cur) return; const kind = radio('impKind'), mode = radio('impMode'); const cur = S.cur; const at = kind === 'part' && $('impAt').value.trim() ? parseClock($('impAt').value) : 0;
    if (kind === 'part' && $('impAt').value.trim() && at === null) { $('impState').textContent = 'Bitte so schreiben: 02:00:00 (Stunden:Minuten:Sekunden nach Stream-Beginn)'; return; }
    S.impBusy = true; $('impGo').disabled = true; $('impBar').classList.remove('hidden'); $('impBar').firstChild.style.width = '0'; $('impState').textContent = mode === 'move' ? 'Video wird verschoben …' : 'Video wird kopiert …';
    const r = await api('impvod', { dir: cur.name, src: S.imp.src, mode: mode }); const fail = (m) => { $('impState').textContent = m; S.impBusy = false; $('impGo').disabled = false; };
    if (!r || r.error || !r.job) { fail((r && r.error) || 'Das ging nicht'); return; }
    let j = null; for (let i = 0; i < 200000; i++) { await new Promise((ok) => setTimeout(ok, 500)); j = await api('job', { id: r.job }); if (j && j.total && j.cur != null) { const p = Math.min(99, Math.round((j.cur / j.total) * 100)); $('impBar').firstChild.style.width = p + '%'; $('impState').textContent = (mode === 'move' ? 'Wird verschoben … ' : 'Wird kopiert … ') + p + ' %'; } if (!j || j.done) break; }
    if (!j || j.error) { fail((j && j.error) || 'Das ging nicht'); return; }
    $('impBar').firstChild.style.width = '100%'; $('impState').textContent = 'Fertig kopiert – Länge wird gelesen …';
    const dur = await probeDur(J(cur.dir, 'VOD', r.name)); const start = kind === 'full' ? cur.start : at || cur.start;
    const sv = await api('vodsync', { noundo: 1, dir: cur.name, file: r.name, start: Math.round(start), end: dur ? Math.round(start + dur * 1000) : 0, part: kind === 'part' ? 1 : 0 }); if (!sv || sv.error) { fail((sv && sv.error) || 'Position konnte nicht gespeichert werden'); return; }
    S.impBusy = false; undoReset(); $('impPop').classList.add('hidden'); await select(cur, 0, '');
    if (kind === 'part' && !at) { toast('Jetzt den Ausschnitt zeitlich einstellen'); syncOpen(r.name); } else { const nv = S.vods.find((x) => x.id === r.name); if (nv) play(nv, 0); toast(kind === 'full' ? 'Video hinzugefügt' : 'Ausschnitt hinzugefügt'); }
  };
  function syncOpen(name) {
    const v = S.vods.find((x) => x.name === name) || (S.src && S.src.kind === 'local' ? S.src : null); if (!v) { toast('Erst das Video öffnen'); return; } S.syncFile = v.id; S.aligning = true; S.alignMs = null; $('syCur').textContent = 'Klicke in die Zeitleiste an die Stelle, die du meinst.'; if (!S.src || S.src.kind !== 'none') noneAt(S.cur.start);
    $('syInfo').textContent = 'Wenn dein Video am Anfang oder Ende geschnitten wurde, passen Video und Chat nicht zusammen. Hier stellst du den Startpunkt ein. Datei: ' + v.name;
    const evs = S.items.filter((o) => { const c = catOf(o); return c && c !== 'chat'; }).slice(0, 400);
    $('syEv').innerHTML = '<option value="">– Ereignis wählen –</option>' + evs.map((o, i) => '<option value="' + o.t + '">' + clock(o.t) + ' · ' + esc(((CC[catOf(o)] || {}).name || '') + ' ' + (o.d && (o.d.user || o.d.name) || o.m || o.title || '')).slice(0, 70) + '</option>').join('');
    $('syState').textContent = ''; $('syncPop').classList.remove('hidden');
  }
  async function syncSave(start, at) {
    const v = S.vods.find((x) => x.id === S.syncFile); if (!v || !S.cur || S.cur.kind !== 'local') return; $('syState').textContent = 'Speichert …';
    const dur = v.dur || syDur() || await probeDur(v.file);
    const r = await api('vodsync', { dir: S.cur.name, file: v.name, id: v.id, start: Math.round(start), end: dur ? Math.round(start + dur * 1000) : 0 }); if (!r || r.error) { $('syState').textContent = (r && r.error) || 'Hat nicht geklappt'; return; }
    $('syState').textContent = 'Gespeichert – das Video wird neu geladen …'; const cur = S.cur; const name = v.id; S.aligning = false;
    await select(cur, 0, ''); const nv = S.vods.find((x) => x.id === name); if (nv) { const d2 = nv.dur || dur || 0; let sec = ((at == null ? nv.t0 : at) - nv.t0) / 1000; sec = Math.max(0, d2 ? Math.min(sec, d2 - 1) : sec); play(nv, sec); }
    $('syncPop').classList.add('hidden'); toast('Abgleich gespeichert');
  }
  $('bSync').onclick = () => { if (S.src && S.src.kind === 'local') syncOpen(S.src.id || S.src.name); };
  $('syClose').onclick = async () => { $('syncPop').classList.add('hidden'); if (S.aligning) { S.aligning = false; if (S.cur) await select(S.cur, 0, ''); } };
  const syDur = () => { const v = S.vods.find((x) => x.id === S.syncFile); return (v && v.dur) || (S.src && v && S.src.id === v.id && S.P && S.P.dur ? S.P.dur() : 0); };
  const delOk = (v) => !!(v && (v.part || /^Import /.test(v.name || '')));
  function updSel() { const v = S.vods.find((x) => x.id === S.selVod); if (!v) S.selVod = null; const lk = !!(v && v.lock); const b = $('bElDel'); b.disabled = !S.selVod || lk; $('bLock').innerHTML = lk ? LOCK_C : LOCK_O; $('bLock').title = lk ? 'Gesperrt – dieses Video lässt sich nicht verschieben, kürzen, schneiden oder löschen (klicken zum Entsperren; bleibt gespeichert)' : 'Entsperrt – klicken, um dieses Video zu sperren (bleibt gespeichert)'; $('bLock').classList.toggle('on', lk); $('bLock').disabled = !S.selVod; $('bCut').disabled = !S.selVod || lk; $('bCut').title = lk ? 'Gesperrt – erst entsperren, dann schneiden' : 'Das markierte Element an der Cursor-Stelle in zwei Stücke schneiden'; $('bLink').classList.toggle('on', S.link); $('bLink').title = S.link ? 'Andocken AN – Elemente rasten an anderen Elementen ein (klicken zum Ausschalten)' : 'Andocken AUS – Elemente lassen sich frei verschieben (klicken zum Einschalten)'; }
  const LOCK_O = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 7.5-2"/></svg>';
  const LOCK_C = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>';
  S.selVod = null; setTimeout(updSel, 0);
  $('bLock').onclick = async () => { const v = S.vods.find((x) => x.id === S.selVod); if (!v || !S.cur || S.cur.kind !== 'local') return; v.lock = !v.lock; updSel(); drawTimeline(); const r = await saveEl(v, { noundo: 1 }); if (r && r.error) { v.lock = !v.lock; updSel(); toast(r.error); } else toast(v.lock ? 'Video gesperrt – bleibt gespeichert' : 'Video entsperrt'); };
  $('bElDel').onclick = async () => { const v = S.vods.find((x) => x.id === S.selVod); if (!v || !S.cur || S.cur.kind !== 'local') return; if (v.lock) { toast('Das Video ist gesperrt – erst entsperren'); return; } const same = S.vods.filter((x) => x.file === v.file).length; const killFile = same <= 1; if (killFile && !delOk(v)) { toast('Nur importierte Videos lassen sich löschen'); return; } if (!confirm('Das Element „' + v.name + '“ wirklich löschen?' + (killFile ? '\n\nDie Datei wird aus dem Stream-Ordner gelöscht.' : '\n\nNur dieses Stück verschwindet aus der Timeline, die Datei bleibt erhalten.'))) return; const r = await api('vodrm', { dir: S.cur.name, file: v.name, id: v.id, del: killFile ? '1' : '0' }); if (!r || r.error) { toast((r && r.error) || 'Löschen ging nicht'); return; } if (killFile) undoReset(); const cur = S.cur; if (S.src && S.src.id === v.id) { stopPlayer(); S.src = null; } S.selVod = null; await select(cur, 0, ''); toast('Element gelöscht'); };
  $('bLink').onclick = () => { S.link = !S.link; try { localStorage.setItem('bl0kz.ccLink', S.link ? '1' : '0'); } catch (e) {} updSel(); };
  $('bCut').onclick = async () => { const v = S.vods.find((x) => x.id === S.selVod); if (!v || !S.cur || S.cur.kind !== 'local') { toast('Erst ein Video-Element markieren'); return; } if (v.lock) { toast('Das Video ist gesperrt – erst entsperren'); return; } const ms = nowMs(); const sec = (ms - v.t0) / 1000; const hi = eHi(v); if (sec < eLo(v) + 0.5 || (hi && sec > hi - 0.5)) { toast('Der Cursor muss im markierten Element stehen'); return; } const nid = v.name + '#' + Date.now().toString(36); const end = v.dur ? Math.round(v.t0 + v.dur * 1000) : 0;
    const r1 = await api('vodsync', { dir: S.cur.name, file: v.name, id: v.id, start: Math.round(v.t0), end: end, in: eLo(v), out: sec, row: v.row || 0 }); if (!r1 || r1.error) { toast((r1 && r1.error) || 'Schnitt ging nicht'); return; }
    const r2 = await api('vodsync', { dir: S.cur.name, file: v.name, id: nid, start: Math.round(v.t0), end: end, in: sec, out: v.hi || 0, row: v.row || 0, part: v.part ? '1' : '0' }); if (!r2 || r2.error) { toast((r2 && r2.error) || 'Schnitt ging nicht'); return; }
    const cur = S.cur; const keep = v.id; await select(cur, 0, ''); S.selVod = keep; seekTo(ms); drawTimeline(); updSel(); toast('Geschnitten – die Stücke lassen sich jetzt einzeln verschieben'); };
  async function undoStep(redo) {
    if (!S.cur || S.cur.kind !== 'local' || U.busy) return; const from = redo ? U.redo : U.undo, to = redo ? U.undo : U.redo; if (!from.length) { toast(redo ? 'Nichts zu wiederholen' : 'Nichts rückgängig zu machen'); return; }
    U.busy = true; try {
      const now = await apiRaw('vodset', { dir: S.cur.name }); if (!now || !Array.isArray(now.vods)) { toast('Hat nicht geklappt'); return; }
      const it = JSON.parse(from[from.length - 1]); const r = await apiPost('vodset', { dir: S.cur.name, vods: it.vods }); if (!r || r.error) { toast((r && r.error) || 'Hat nicht geklappt'); return; }
      from.pop(); to.push(JSON.stringify({ vods: now.vods, sel: S.selVod })); const ms = nowMs(), cur = S.cur; await select(cur, 0, '');
      if (S.src && !S.vods.some((x) => x.id === S.src.id)) { stopPlayer(); S.src = null; }
      S.selVod = S.vods.some((x) => x.id === it.sel) ? it.sel : (S.vods.some((x) => x.id === S.selVod) ? S.selVod : null); seekTo(ms); drawTimeline(); updSel(); U.t = 0; toast(redo ? 'Wiederholt' : 'Rückgängig gemacht');
    } finally { U.busy = false; undoUpd(); }
  }
  $('bUndo').onclick = () => undoStep(false); $('bRedo').onclick = () => undoStep(true);
  addEventListener('keydown', (e) => { if (!(e.ctrlKey || e.metaKey) || e.target.closest('input,textarea,select') || !$('ed').classList.contains('hidden')) return; const k = e.key.toLowerCase(); if (k === 'z' && !e.shiftKey) { e.preventDefault(); undoStep(false); } else if (k === 'y' || (k === 'z' && e.shiftKey)) { e.preventDefault(); undoStep(true); } });
  undoUpd();
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && S.selVod && !e.target.closest('input,textarea,select')) { S.selVod = null; drawTimeline(); updSel(); } });
  $('syCStart').onclick = () => { if (!S.alignMs) { $('syState').textContent = 'Klicke erst in die Zeitleiste an die Stelle.'; return; } syncSave(S.alignMs, S.alignMs); };
  $('syCEnd').onclick = () => { const d = syDur(); if (!S.alignMs) { $('syState').textContent = 'Klicke erst in die Zeitleiste an die Stelle.'; return; } if (!d) { $('syState').textContent = 'Die Länge des Videos ist noch nicht bekannt.'; return; } syncSave(S.alignMs - d * 1000, S.alignMs); };
  $('syStart').onclick = () => { if (S.cur) syncSave(S.cur.start, S.cur.start); };
  $('syEnd').onclick = () => { const v = S.vods.find((x) => x.id === S.syncFile); const dur = syDur(); if (!S.cur || !dur) { $('syState').textContent = 'Die Länge des Videos ist noch nicht bekannt – erst abspielen.'; return; } const en = S.cur.end || Date.now(); syncSave(en - dur * 1000, en); };
  $('syHere').onclick = () => { const t = +$('syEv').value; if (!t || !S.P) { $('syState').textContent = 'Wähle erst ein Ereignis.'; return; } syncSave(t - S.P.cur() * 1000, t); };
  $('syClockGo').onclick = () => { const m = /^(\d{1,2}):(\d{2})(?::(\d{2}))?$/.exec($('syClock').value.trim()); if (!m || !S.cur) { $('syState').textContent = 'Bitte so schreiben: 20:15:30'; return; } const d = new Date(S.cur.start); d.setHours(+m[1], +m[2], +(m[3] || 0), 0); let t = d.getTime(); if (t < S.cur.start - 6 * 3600e3) t += 864e5; syncSave(t, t); };
  // Liste der Videos des Streams mit Auge zum Ein- und Ausblenden in der Zeitleiste
  const EYE = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z"/><circle cx="12" cy="12" r="3"/></svg>';
  const EYE_OFF = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17.94 17.94A10.9 10.9 0 0 1 12 19C5 19 1 12 1 12a18.5 18.5 0 0 1 5.06-5.94M9.9 4.24A9.1 9.1 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19M14.12 14.12a3 3 0 1 1-4.24-4.24"/><path d="M1 1l22 22"/></svg>';
  function vlRender() {
    const L = S.vods.slice().sort((a, b) => a.t0 - b.t0), H = hvSet();
    $('vlList').innerHTML = L.length ? L.map((v) => { const off = H.has(v.id), a = eA(v), b = eB(v); return '<div class="vlr' + (off ? ' off' : '') + (v.id === S.selVod ? ' sel' : '') + '" data-id="' + esc(v.id) + '"><button class="btn ib" data-eye="' + esc(v.id) + '" title="' + (off ? 'In der Zeitleiste einblenden' : 'In der Zeitleiste ausblenden') + '" aria-label="' + (off ? 'Einblenden' : 'Ausblenden') + '">' + (off ? EYE_OFF : EYE) + '</button><div class="vln"><b title="' + esc(v.name) + '">' + esc(v.name) + '</b><small>' + (v.t0 ? clock(a) + (b ? '–' + clock(b) : '') : 'Zeit unbekannt') + (eHi(v) ? ' · ' + hms(eHi(v) - eLo(v)) : '') + (v.row ? ' · Ebene ' + (v.row + 1) : '') + (v.part ? ' · Ausschnitt' : '') + '</small></div></div>'; }).join('') : '<div class="sys" style="margin:8px 0">Zu diesem Stream gibt es keine Video-Dateien.</div>';
    $('vlAll').textContent = L.length && L.every((v) => H.has(v.id)) ? 'Alle einblenden' : 'Alle ausblenden'; $('vlAll').disabled = !L.length;
  }
  $('bVids').onclick = () => { vlRender(); $('vlPop').classList.toggle('hidden'); };
  $('vlClose').onclick = () => $('vlPop').classList.add('hidden');
  $('vlList').onclick = (e) => {
    const eye = e.target.closest('[data-eye]'); if (eye) { const id = eye.dataset.eye, H = hvSet(); if (H.has(id)) H.delete(id); else { H.add(id); if (S.selVod === id) { S.selVod = null; updSel(); } } hvSave(); vlRender(); drawTimeline(); return; }
    const r = e.target.closest('.vlr'); if (!r || hvSet().has(r.dataset.id)) return; const v = S.vods.find((x) => x.id === r.dataset.id); if (v && v.t0) { S.selVod = v.id; updSel(); drawTimeline(); seekTo(eA(v), true); vlRender(); }
  };
  $('vlAll').onclick = () => { const H = hvSet(), all = S.vods.length && S.vods.every((v) => H.has(v.id)); if (all) H.clear(); else S.vods.forEach((v) => H.add(v.id)); if (S.selVod && H.has(S.selVod)) { S.selVod = null; updSel(); } hvSave(); vlRender(); drawTimeline(); };
  // Twitch-VOD auf diesen PC herunterladen
  $('vdCancel').onclick = () => $('vodPop').classList.add('hidden');
  let vdAbortSure = false;
  $('vdStop').onclick = async () => { if (!S.vdJob) return; const r = await api('jobstop', { id: S.vdJob, mode: 'save' }); $('vdStop').classList.add('hidden'); $('vdState').style.color = r && r.error ? '#ff8fa6' : '#e4ff00'; if (r && r.error) $('vdState').textContent = r.error; };
  $('vdAbort').onclick = async () => { if (!S.vdJob) return; if (!vdAbortSure) { vdAbortSure = true; $('vdAbort').textContent = 'Wirklich abbrechen?'; setTimeout(() => { vdAbortSure = false; $('vdAbort').textContent = '✖ Abbrechen'; }, 5000); return; } vdAbortSure = false; $('vdAbort').textContent = '✖ Abbrechen'; const r = await api('jobstop', { id: S.vdJob, mode: 'cancel' }); if (r && r.error) { $('vdState').style.color = '#ff8fa6'; $('vdState').textContent = r.error; } };
  const fmtB = (n) => n >= 1073741824 ? (n / 1073741824).toFixed(1).replace('.', ',') + ' GB' : Math.max(1, Math.round(n / 1048576)) + ' MB';
  function vdEstUpd(srcK, real) {
    const d = (S.tw && S.tw.dur) || 0, el = $('vdEst'); if (!d) { el.textContent = 'Größe: unbekannt (Länge des VODs nicht bekannt)'; return; }
    srcK = srcK || 6000; const q = $('vdQ').value, kb = parseInt(($('vdKb').value || '').replace(/\D/g, ''), 10) || 0;
    const encK = q === 'orig' ? srcK : Math.min(srcK, kb ? kb + 128 : ({ high: srcK * 0.5, mid: 2800, low: 1200 }[q] || srcK));
    const o = d * srcK * 125, r = d * encK * 125;
    el.textContent = 'Original ca. ' + fmtB(o) + (q === 'orig' ? '' : '  ·  nach Neuberechnung ca. ' + fmtB(r)) + (real ? '' : '  (grobe Schätzung, genauer sobald der Download läuft)');
  }
  // Warnung, wenn das VOD (in dieser Qualität) schon heruntergeladen wurde – Neu laden ersetzt die Datei
  const vdTwId = () => String((S.tw && S.tw.id) || '').replace(/\D/g, '');
  const vdWant = () => { const q = $('vdQ').value; return 'Twitch-VOD ' + vdTwId() + (q && q !== 'orig' ? ' (' + q + ')' : '') + '.mp4'; };
  const vdHave = () => { const n = vdWant().toLowerCase(); const h = S.vods.find((v) => String(v.name || '').toLowerCase() === n); if (h) return h; return S.vdDone && S.vdDone[n] ? { name: vdWant(), size: S.vdDone[n] === true ? 0 : S.vdDone[n] } : null; };
  let vdSure = false;
  function vdHaveUpd() { vdSure = false; const h = vdHave(), go = $('vdGo'), st = $('vdState'); go.classList.remove('warn'); if (h) { st.style.color = '#ffb347'; st.textContent = 'Achtung: Dieses VOD ist schon heruntergeladen („' + h.name + '“' + (h.size ? ', ' + fmtB(h.size) : '') + '). Wenn du erneut lädst, wird die Datei ersetzt.'; go.textContent = 'Neu laden und ersetzen'; go.classList.add('warn'); } else { st.textContent = ''; go.textContent = 'Herunterladen'; } }
  $('vdQ').onchange = () => { vdEstUpd(0); if (!$('vdGo').disabled) vdHaveUpd(); }; $('vdKb').oninput = () => vdEstUpd(0);
  /* Hinweis zur Twitch-Anmeldung im Download-Fenster: mit Anmeldung holt bl0kz das Video wie der Video-Produzent (ohne stumme Stellen) */
  function vdWebUpd() { const on = !!S.twWeb; $('vdWebTxt').textContent = on ? 'Angemeldet: Du bekommst das Video ohne stumme Stellen. Twitch bereitet die Datei erst vor – bei langen VODs dauert das etwa 10 Minuten, dann startet das Laden.' : 'Ohne Twitch-Anmeldung wird das Video geladen, das für alle zugänglich ist. Es kann stumme Stellen enthalten. Mit Anmeldung bekommst du das Video ohne stumme Stellen.'; $('vdWebLink').classList.toggle('hidden', on); $('vdPubW').classList.toggle('hidden', !on); }
  $('vdWebLink').onclick = (e) => { e.preventDefault(); api('opensettings'); };
  async function vdWebCheck() { const r = await api('twwebstatus'); S.twWeb = !!(r && r.ok); vdWebUpd(); }
  $('bVodDl').onclick = () => { if (!S.tw || !S.tw.id) { toast('Zu diesem Stream gibt es kein Twitch-VOD'); return; } tip.style.display = 'none'; $('vdState').textContent = ''; $('vdBar').classList.add('hidden'); vdEstUpd(0); $('vdGo').disabled = false; vdHaveUpd(); vdWebUpd(); vdWebCheck(); $('vodPop').classList.remove('hidden'); };
  $('vdGo').onclick = async () => {
    if (!S.tw || !S.tw.id) return; const st = $('vdState'), bar = $('vdBar');
    const had = vdHave(); if (had && !vdSure) { vdSure = true; $('vdGo').textContent = 'Ja, Datei wirklich ersetzen'; st.style.color = '#ff8fa6'; st.textContent = 'Die vorhandene Datei „' + had.name + '“ wird gelöscht und ersetzt – das Laden dauert dann wieder von vorn. Zum Bestätigen noch einmal klicken, sonst „Schließen“.'; return; }
    $('vdGo').disabled = true; st.style.color = '#e4ff00'; st.textContent = 'Wird gestartet …';
    const r = await api('twvoddl', { vod: S.tw.id, dir: S.cur && S.cur.kind === 'local' ? S.cur.name : '', q: $('vdQ').value, kbps: ($('vdKb').value || '').replace(/\D/g, ''), dur: S.tw.dur || 0, web: S.twWeb && !$('vdPub').checked ? '1' : '', force: had || vdSure ? '1' : '' });
    if (r && r.exists) { vdSure = true; st.style.color = '#ff8fa6'; st.textContent = 'Die Datei „' + String(r.out || '').split(/[\\/]/).pop() + '“ gibt es schon. Zum Ersetzen noch einmal klicken.'; $('vdGo').textContent = 'Ja, Datei wirklich ersetzen'; $('vdGo').classList.add('warn'); $('vdGo').disabled = false; return; }
    if (!r || r.error || !r.job) { st.textContent = (r && r.error) || 'Das hat nicht geklappt'; st.style.color = '#ff8fa6'; $('vdGo').disabled = false; return; }
    await vdWait(r, st, bar);
  };
  // Wartet auf den Auftrag und zeigt den Fortschritt auf den Auftrag und zeigt den Fortschritt
  async function vdWait(r, st, bar) {
    let j = null; const t0 = Date.now(); bar.classList.remove('hidden'); bar.firstChild.style.width = '0';
    S.vdJob = r.job; vdAbortSure = false; $('vdAbort').textContent = '✖ Abbrechen'; $('vdAbort').classList.remove('hidden'); $('vdStop').classList.add('hidden');
    for (let i = 0; i < 100000; i++) {
      await new Promise((ok) => setTimeout(ok, 1500)); j = await api('job', { id: r.job }); if (!j) continue;
      if (j.srcK) vdEstUpd(j.srcK, true);
      $('vdStop').classList.toggle('hidden', !(j.out && j.total) || !!j.done);
      if (j.total && j.cur != null) { const p = Math.min(99, Math.round((j.cur / j.total) * 100)); bar.firstChild.style.width = p + '%'; st.textContent = (j.step || 'Läuft') + ' – ' + fmtB(j.cur) + ' von ca. ' + fmtB(j.total) + ' (' + p + ' %)' + (j.note ? '\n⚠ ' + j.note : ''); }
      else st.textContent = (j.step || 'Läuft') + ' … ' + Math.round((Date.now() - t0) / 1000) + ' s' + (j.note ? '\n⚠ ' + j.note : '');
      if (j.done) break;
    }
    S.vdJob = ''; $('vdAbort').classList.add('hidden'); $('vdStop').classList.add('hidden');
    if (j && j.cancelled) { st.textContent = 'Abgebrochen – die angefangene Datei wurde gelöscht.'; st.style.color = '#ff8fa6'; bar.classList.add('hidden'); $('vdGo').disabled = false; return; }
    if (j && j.partial) { st.textContent = 'Beendet und gespeichert – aber unvollständig: Das Video geht nur so weit, wie es geladen war. Es liegt im Stream-Ordner unter „VOD“ als „' + String(j.file || '').split(/[\\/]/).pop() + '“.'; st.style.color = '#e4ff00'; bar.classList.add('hidden'); $('vdGo').disabled = false; vdSure = false; toast('Teil-Download gespeichert'); return; }
    if (j && j.error) { st.textContent = j.error; st.style.color = '#ff8fa6'; bar.classList.add('hidden'); $('vdGo').disabled = false; return; }
    bar.firstChild.style.width = '100%'; st.textContent = 'Fertig – gespeichert im Stream-Ordner unter „VOD“' + (j && j.web ? ' (ohne stumme Stellen).' : '.') + (j && j.note ? '\n⚠ ' + j.note : ''); toast('VOD gespeichert');
    S.vdDone = S.vdDone || {}; S.vdDone[vdWant().toLowerCase()] = (j && j.total) || true; $('vdGo').disabled = false; $('vdGo').textContent = 'Neu laden und ersetzen'; $('vdGo').classList.add('warn'); vdSure = false;
  }
  // Clip aus dem lokalen VOD: ±2 Minuten um den Cursor; geht der Bereich in eine andere Datei über, wird ein Fenster daraus zusammengesetzt
  async function clipLocal(t) {
    const ms = nowMs(), WB = 240000, WF = 60000, step = 1000;
    const top = (x) => S.vods.filter((v) => v.t0 && x >= eA(v) && (!eHi(v) || x < eB(v))).sort(byRow)[0];
    let cs = ms, ce = ms; while (cs - step >= ms - WB && top(cs - step)) cs -= step; while (ce + step <= ms + WF && top(ce + step)) ce += step;
    const groups = []; for (let x = cs; x <= ce; x += step) { const v = top(x); if (!v) continue; const g = groups[groups.length - 1]; if (g && g.v.file === v.file && g.v.t0 === v.t0) g.e = x; else groups.push({ v: v, s: x, e: x }); }
    groups.forEach((g, i) => { g.s = i === 0 ? cs : g.s; g.e = i === groups.length - 1 ? ce : groups[i + 1].s; });
    if (groups.length <= 1) { edOpen({ file: S.src.file, a: Math.max(0, t - 30), b: t, title: 'Clip', from: Math.round(ms - 30000), ctr: t }); return; }
    const slices = groups.map((g) => ({ file: g.v.file, a: Math.max(0, (g.s - g.v.t0) / 1000), b: Math.max(0, (g.e - g.v.t0) / 1000) }));
    toast('Schnitt-Fenster über mehrere Dateien wird vorbereitet …'); if (S.P) S.P.pause();
    const r = await apiPost('clipwin', { dir: S.cur.name, slices: slices }); if (!r || r.error) { toast((r && r.error) || 'Vorbereiten ging nicht'); return; }
    for (let i = 0; i < 600; i++) { await new Promise((ok) => setTimeout(ok, 1000)); const st = await api('job', { id: r.job }); if (st && st.done) { if (st.error) { toast('Vorbereiten ging nicht: ' + st.error); return; } break; } if (i % 5 === 4) toast('Schnitt-Fenster wird vorbereitet … ' + Math.round(((st && st.prog) || 0) * 100) + ' %'); }
    const off = (ms - cs) / 1000, a = Math.max(0, off - 30); edOpen({ file: r.out, a: a, b: Math.max(a + 1, off), title: 'Clip', from: Math.round(cs + a * 1000), tmp: true });
  }
  $('bClip').onclick = () => {
    if (!S.cur || !S.P || !S.src) { toast('Erst einen Stream abspielen'); return; }
    const t = S.P.cur();
    if (S.src.kind === 'local') { clipLocal(t); return; }
    if (S.src.kind === 'twitch') { tcOpen(t, 30, 'Clip'); return; }
    toast('Clips gehen aus einem VOD (lokal oder Twitch)'); return;
    if (!S.cur || !S.P || !S.src) { toast('Erst einen Stream abspielen'); return; }
    const k = S.src.kind; const p = $('clipPop'); p.classList.toggle('hidden'); if (p.classList.contains('hidden')) return;
    $('cpLocal').disabled = k !== 'local'; $('cpEd').disabled = k !== 'local' && k !== 'twitch'; $('cpTw').disabled = k !== 'twitch';
    $('cpInfo').textContent = 'Endet an der aktuellen Stelle (' + clock(nowMs(), 1) + ' Uhr). ' + (k === 'local' ? 'Lokal: wird aus deiner Aufnahme geschnitten, Länge frei.' : k === 'twitch' ? 'Twitch: 5–60 Sekunden, landet als Clip auf deinem Kanal.' : 'Clips gehen nur aus einem VOD (lokal oder Twitch).');
    $('cpTitle').focus();
  };
  $('cpX').onclick = () => $('clipPop').classList.add('hidden');
  $('cpEd').onclick = () => { if (S.src && S.src.kind === 'twitch') { $('clipPop').classList.add('hidden'); tcOpen(S.P.cur(), +$('cpDur').value || 30, $('cpTitle').value); return; } if (!S.src || S.src.kind !== 'local') return; const dur = Math.max(1, +$('cpDur').value || 30); const t = S.P.cur(); $('clipPop').classList.add('hidden'); edOpen({ file: S.src.file, a: Math.max(0, t - dur), b: t, title: $('cpTitle').value || 'Clip', from: Math.round(nowMs() - dur * 1000) }); };
  $('cpLocal').onclick = async () => { const dur = Math.max(1, +$('cpDur').value || 30); const t = S.P.cur(); const at = Math.max(0, t - dur); const r = await api('localclip', { p: S.src.file, dir: S.cur.name, at: at, dur: Math.min(dur, t), title: $('cpTitle').value, to: Math.round(nowMs()) }); if (r && r.error) { toast(r.error); return; } $('clipPop').classList.add('hidden'); toast('Clip wird geschnitten …'); for (let i = 0; i < 300; i++) { await new Promise((ok) => setTimeout(ok, 1000)); const j = await api('job', { id: r.job }); if (j.done) { toast(j.error ? 'Ging nicht: ' + j.error : 'Clip gespeichert'); if (!j.error) { const ms = nowMs(); await select(S.cur, ms); } return; } } };
  $('cpTw').onclick = async () => { const dur = Math.min(60, Math.max(5, +$('cpDur').value || 30)); const off = Math.round(S.P.cur()); if (off < dur) { toast('So früh im VOD geht nur ein kürzerer Clip'); return; } const r = await api('twvodclip', { vod: S.tw.id, offset: off, dur: dur, title: $('cpTitle').value || 'Clip' }); if (r && r.error) { toast(r.error); return; } $('clipPop').classList.add('hidden'); S.twClips = null; twClipWait(r.id); };
  const IC_CHAT = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8 8 0 0 1-11.6 7.1L3 21l1.9-5.4A8 8 0 1 1 21 12z"/></svg>';
  const IC_ACT = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12h4l3-8 4 16 3-8h4"/></svg>';
  function panelUi() { const on = !$('chat').classList.contains('off'), ac = S.pan === 'act', nm = ac ? 'Aktivität' : 'Chat'; $('chat').classList.toggle('pact', ac); $('panSeg').querySelectorAll('button').forEach((b) => b.classList.toggle('on', b.dataset.p === S.pan)); $('chatHead').textContent = nm; $('bChatI').innerHTML = ac ? IC_ACT : IC_CHAT; $('bChatT').textContent = nm + (on ? ' EIN' : ' AUS'); $('bChat').title = nm + ' ein-/ausklappen'; $('bChat').setAttribute('aria-label', nm + ' ein- oder ausklappen'); }
  function advUi() { $('advSeg').querySelectorAll('button').forEach((b) => b.classList.toggle('on', (b.dataset.a === '1') === !!S.adv)); }
  const chatToggle = (on) => { $('chat').classList.toggle('off', !on); try { localStorage.setItem('bl0kz.ccChat', on ? '1' : '0'); } catch (e) {} panelUi(); if (on) { if (S.pan === 'act') renderAct(true); else renderChat(true); } setTimeout(updHead, 50); };
  $('bChat').onclick = () => chatToggle($('chat').classList.contains('off'));
  $('chatClose').onclick = () => chatToggle(false);
  try { if (localStorage.getItem('bl0kz.ccChat') === '0') $('chat').classList.add('off'); } catch (e) {}
  panelUi(); advUi();
  $('panSeg').onclick = (e) => { const b = e.target.closest('button[data-p]'); if (!b) return; S.pan = b.dataset.p; try { localStorage.setItem('bl0kz.ccPan', S.pan); } catch (x) {} panelUi(); if (S.pan === 'act') renderAct(true); else renderChat(true); };
  $('advSeg').onclick = (e) => { const b = e.target.closest('button[data-a]'); if (!b) return; S.adv = b.dataset.a === '1'; try { localStorage.setItem('bl0kz.ccAdv', S.adv ? '1' : '0'); } catch (x) {} advUi(); buildChips(); drawTimeline(); };
  // Aktivitäts-Liste (rechts): Anstiege und Clips, Klick springt an die Stelle
  const hmAt = (ms) => { const s = Math.max(0, Math.floor((ms - S.cur.start) / 1000)), hh = Math.floor(s / 3600), mm = Math.floor(s / 60) % 60; return (hh ? hh + ':' + pad(mm) : mm) + ':' + pad(s % 60); };
  const clipLine = (x) => { const c = x.c; return x.tw ? 'Twitch-Clip von ' + esc(c.creator || '') + ' · ' + Math.round(c.dur || 0) + ' s' : 'Clip' + (c.by ? ' von ' + esc(c.by) : '') + ' · ' + Math.round(c.len || 0) + ' s'; };
  function renderAct(force) {
    const box = $('actList'); if (!box || S.pan !== 'act' || $('chat').classList.contains('off')) return;
    const A = actData(); const key = (A ? A.key : '-') + '|' + S.actTab + '|' + S.actSel + '|' + JSON.stringify(S.actOpen) + '|' + clipList().length;
    if (!force && S.actKey === key) return; S.actKey = key;
    if (!S.cur) { box.innerHTML = ''; return; }
    const cl = clipList().sort((x, y) => x.a - y.a), peaks = A ? A.peaks : [], inPk = new Set(); peaks.forEach((p) => p.clips.forEach((x) => inPk.add(x)));
    const peakHtml = (p) => { const open = S.actOpen[p.n] !== false; return '<div class="ai' + (S.actSel === p.n ? ' sel' : '') + '" data-t="' + p.t + '" data-n="' + p.n + '"><b class="nb">' + p.n + '</b><div class="ab"><div class="at">Aktivität: ' + hmAt(p.t) + '</div><div class="am">Chat-Aktivität <span class="up">↑' + p.pct + ' %</span>' + (p.subs ? ' · Neue Subs <span class="up">+' + p.subs + '</span>' : '') + (p.fol ? ' · Follows <span class="up">+' + p.fol + '</span>' : '') + (p.clips.length ? '</div><div class="am">Erstellte Clips <span class="up">+' + p.clips.length + '</span>' : '') + '</div></div>' + (p.clips.length ? '<button class="btn tg2" data-tg="' + p.n + '">' + (open ? 'Clips ausblenden' : 'Clips anzeigen') + '</button>' : '') + '<button class="btn pri aclip" data-cp="' + p.t + '" title="Clip an dieser Stelle erstellen">Clip</button></div>' + (open ? p.clips.map((x) => '<div class="aci" data-t="' + x.a + '"><span>🎬</span><div><b>' + esc(x.c.title || 'Clip') + '</b>' + clipLine(x) + '</div></div>').join('') : ''); };
    const clipHtml = (x) => '<div class="ai" data-t="' + x.a + '"><b class="nb c">🎬</b><div class="ab"><div class="at">' + esc(x.c.title || 'Clip') + '</div><div class="am">' + clipLine(x) + ' · ' + hmAt(x.a) + '</div></div></div>';
    let h = '<div class="ah">Stream-Markierungen</div>';
    if (S.actTab !== 'clip') h += peaks.map(peakHtml).join('');
    if (S.actTab === 'all') h += cl.filter((x) => !inPk.has(x)).map(clipHtml).join('');
    if (S.actTab === 'clip') h += cl.map(clipHtml).join('');
    if (S.actTab === 'peak' && !peaks.length || S.actTab === 'all' && !peaks.length && !cl.length || S.actTab === 'clip' && !cl.length) h += '<div class="sys" style="margin:16px 8px;letter-spacing:0;text-transform:none">' + (S.actTab === 'clip' ? 'In diesem Stream gibt es noch keine Clips.' : A ? 'Keine auffälligen Anstiege in diesem Stream.' : 'Zu diesem Stream gibt es keine Aktivitätsdaten (der Chat wird nur live aufgezeichnet oder von Twitch nachgeladen).') + '</div>';
    const st = box.scrollTop; box.innerHTML = h; box.scrollTop = st;
  }
  $('actTabs').onclick = (e) => { const b = e.target.closest('button[data-a]'); if (!b) return; S.actTab = b.dataset.a; $('actTabs').querySelectorAll('button').forEach((x) => x.classList.toggle('on', x === b)); renderAct(true); };
  $('actList').addEventListener('click', (e) => {
    const cp = e.target.closest('[data-cp]'); if (cp) { e.stopPropagation(); if (!S.cur) return; setTab('vod', true); seekTo(+cp.dataset.cp + 25000, true); setTimeout(() => $('bClip').click(), 450); return; }
    const tg = e.target.closest('[data-tg]'); if (tg) { e.stopPropagation(); S.actOpen[tg.dataset.tg] = S.actOpen[tg.dataset.tg] === false; renderAct(true); return; }
    const it = e.target.closest('[data-t]'); if (!it || !S.cur) return; if (it.dataset.n) S.actSel = +it.dataset.n; setTab('vod', true); seekTo(+it.dataset.t - 20000, true); renderAct(true);
  });
  $('bFull').onclick = () => fullSet(!S.full);
  $('btnFolder').onclick = () => { if (S.cur) api('open', { p: S.cur.dir }); };
  if ($('btnPop')) $('btnPop').onclick = () => { const u = location.origin + '/player?k=' + K + '&pop=1' + (S.cur ? '&dir=' + encodeURIComponent(S.cur.name) + '&t=' + Math.round(nowMs()) + '&src=' + (S.src ? S.src.kind : '') : ''); if (S.P) S.P.pause(); api('popout', { url: u }).then((r) => { if (r && r.error) window.open(u, '_blank'); }); };
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && S.full && !E.open && !T.open) { fullSet(false); return; } if (e.target.closest('input,select,textarea')) return; if (e.code === 'Space') { e.preventDefault(); $('bPlay').click(); } else if (e.code === 'ArrowLeft') $('bBack').click(); else if (e.code === 'ArrowRight') $('bFwd').click(); else if (e.key === 'f') $('bFull').click(); else if (e.key === 'c') $('bChat').click(); });
  addEventListener('resize', () => { clearTimeout(S.rz); S.rz = setTimeout(drawTimeline, 120); });

  // ---------------------------------------------------------------- Schnitt-Fenster (16:9 / 9:16, Ebenen, Untertitel, Vorlagen)
  // Zeiten (Schnitte, Ebenen, Untertitel) sind Sekunden in der Quelldatei; beim Export werden sie auf das Ergebnis umgerechnet.
  const E = { open: false }; window.__ccE = E; window.__ccOpen = (o) => edOpen(o); window.__ccS = S; window.__ccDraw = () => drawTimeline(); window.__ccEd = () => edDraw(); window.__ccSide = (t) => setSide(t);
  // Jedes Format (16:9 / 9:16) hat eigene Ebenen und einen eigenen Untertitel-Stil
  Object.defineProperty(E, 'layers', { get() { return E.LM ? E.LM[E.mode] : []; }, set(v) { E.LM[E.mode] = v; } });
  const mkCap = () => ({ lines: [], S: { h: capDef(), v: capDef() }, get st() { return this.S[E.mode]; }, set st(v) { this.S[E.mode] = v; } });
  const layWin = (L) => [L.a == null ? E.a : L.a, L.b == null ? E.b : L.b];
  const snip = (L) => (L.type === 'logo' ? '🖼 Bild' : '🔤 ' + (String(L.text || '').split('\n')[0].slice(0, 40) || 'Text'));
  const apiPost = (p, o) => fetch('/api/cc/' + p + '?k=' + K, { method: 'POST', body: JSON.stringify(o) }).then((r) => r.json()).catch((e) => ({ error: String(e && e.message || e) }));
  const SYSF = ['Montserrat', 'Inter', 'Arial', 'Arial Black', 'Impact', 'Segoe UI', 'Verdana', 'Tahoma', 'Trebuchet MS', 'Georgia', 'Comic Sans MS', 'Courier New'];
  const GF = ['Anton', 'Archivo Black', 'Audiowide', 'Bangers', 'Barlow Condensed', 'Bebas Neue', 'Black Han Sans', 'Black Ops One', 'Bowlby One', 'Bungee', 'Bungee Shade', 'Caveat', 'Chakra Petch', 'Chewy', 'Comfortaa', 'Creepster', 'Dancing Script', 'DM Sans', 'Exo 2', 'Faster One', 'Fira Sans', 'Fredoka', 'Indie Flower', 'JetBrains Mono', 'Josefin Sans', 'Kanit', 'Knewave', 'Lato', 'Lexend', 'Lilita One', 'Lobster', 'Luckiest Guy', 'Manrope', 'Merriweather', 'Monoton', 'Nosifer', 'Noto Sans', 'Nunito', 'Open Sans', 'Orbitron', 'Oswald', 'Outfit', 'Pacifico', 'Passion One', 'Paytone One', 'Permanent Marker', 'Playfair Display', 'Plus Jakarta Sans', 'Poppins', 'Press Start 2P', 'PT Sans', 'Quicksand', 'Rajdhani', 'Raleway', 'Righteous', 'Roboto', 'Roboto Condensed', 'Rubik', 'Rubik Glitch', 'Rubik Mono One', 'Russo One', 'Satisfy', 'Shadows Into Light', 'Sigmar One', 'Silkscreen', 'Source Sans 3', 'Space Grotesk', 'Teko', 'Titan One', 'Ubuntu', 'VT323', 'Work Sans'];
  let GFX = []; try { GFX = JSON.parse(localStorage.getItem('bl0kz.ccFonts') || '[]'); } catch (e) {}
  const fontLoads = {};
  // Google-Schrift bei Bedarf laden (Systemschriften sind schon da)
  function loadFont(name) { if (!name || SYSF.indexOf(name) >= 0) return Promise.resolve(); if (fontLoads[name]) return fontLoads[name]; const fam = encodeURIComponent(name).replace(/%20/g, '+'); [fam, fam + ':wght@800'].forEach((f) => { const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = 'https://fonts.googleapis.com/css2?family=' + f + '&display=swap'; document.head.appendChild(l); });
    fontLoads[name] = new Promise((ok) => setTimeout(ok, 300)).then(() => Promise.all([document.fonts.load('400 40px "' + name + '"'), document.fonts.load('800 40px "' + name + '"')])).then((r) => { if (!r[0].length) toast('Schrift „' + name + '“ nicht gefunden (Internet? Name richtig?)'); }).catch(() => {}); return fontLoads[name]; }
  const capDef = () => ({ font: 'Montserrat', size: 0.055, color: '#ffffff', hi: '#e4ff00', stroke: '#000000', sw: 0.18, bold: true, y: 0.78, mode: 'word', bg: '', shadow: true });
  const uid = () => 'l' + Math.random().toString(36).slice(2, 8);
  function edOpen(o) {
    if (!S.cur || S.cur.kind !== 'local') { toast('Schneiden geht mit Dateien im Stream-Ordner'); return; }
    const ret0 = { ms: nowMs(), tab: S.tab }; if (S.P) S.P.pause();
    Object.assign(E, { ret: ret0, win: null, open: true, file: o.file, dur: 0, a: o.a || 0, b: o.b || 0, cuts: [], off: {}, sel: -1, title: o.title || 'Clip', from: o.from || null, mode: 'h', fmt: 'h', LM: { h: [], v: [] }, init: { h: false, v: false }, tplDone: {}, lsel: null, crop: { top: { x: 0.64, y: 0.02, w: 0.34, h: 0 }, bot: { x: 0.25, y: 0, w: 0.5, h: 1 }, split: 0.4, lay: 'stack', full: { x: 0.34, y: 0, w: 0.32, h: 1 } }, cap: mkCap(), imgs: {}, snds: [], duck: 0.25, zoom: 1, capSel: -1, auds: {} });
    try { const sc = JSON.parse(localStorage.getItem(CROPKEY) || 'null'); if (sc && sc.top && sc.bot) E.crop = sc; } catch (e) {} H.u = []; H.r = []; H.last = ''; clearTimeout(H.t); hBtn();
    E.t0ms = o.from != null ? o.from - (o.a || 0) * 1000 : null;
    $('edTitle').value = E.title; $('edSrc').textContent = String(o.file).split(/[\\/]/).pop(); $('edSrc').title = o.file; E.tmp = !!o.tmp; E.ctr = o.ctr != null ? o.ctr : null;
    const v = $('ev'); v.src = furl(o.file); v.volume = +$('vol').value;
    v.onloadedmetadata = () => { E.dur = v.duration || 0; E.sw = v.videoWidth || 1920; E.sh = v.videoHeight || 1080; if (!E.b || E.b > E.dur) E.b = E.dur; E.a = Math.max(0, Math.min(E.a, E.b - 0.5)); v.currentTime = E.a; fixCrop(); ensureMode(E.mode); edDraw(); layout(); E.win = null; if (E.ctr != null && E.dur > 320) { let lo = Math.max(0, E.ctr - 240), hi = Math.min(E.dur, E.ctr + 60); if (hi - lo < 300) { if (lo <= 0) hi = Math.min(E.dur, 300); else lo = Math.max(0, hi - 300); } E.win = [lo, hi]; E.a = Math.max(lo, Math.min(E.a, hi - 0.5)); E.b = Math.min(hi, Math.max(E.b, E.a + 0.5)); v.currentTime = E.a; setZoom(E.dur / (hi - lo), (lo + hi) / 2); edDraw(); } };
    v.onerror = () => toast(/\.(mkv|flv)$/i.test(o.file) ? 'MKV erst im Player „In MP4 umwandeln“, dann schneiden' : 'Video lässt sich nicht öffnen');
    v.onplay = v.onpause = () => { $('edPlay').textContent = v.paused ? '▶' : '❚❚'; };
    setMode('h'); setSide('lay'); setZoom(1); $('ed').classList.remove('hidden'); edDraw(); loadTpls();
    cancelAnimationFrame(E.raf); const loop = () => { if (!E.open) return; edTick(); render(); E.raf = requestAnimationFrame(loop); }; E.raf = requestAnimationFrame(loop);
  }
  function edClose() { if (E.tmp && E.file) api('tmprm', { p: E.file }); E.tmp = false; stopRec(true); Object.values(E.auds || {}).forEach((a) => { try { a.pause(); } catch (e) {} }); E.auds = {}; const v = $('ev'); v.pause(); v.removeAttribute('src'); v.load(); E.open = false; cancelAnimationFrame(E.raf); $('ed').classList.add('hidden'); }
  // ---- Stücke
  function edSegs() { const pts = [E.a].concat(E.cuts.filter((c) => c > E.a + 0.05 && c < E.b - 0.05).sort((x, y) => x - y)).concat([E.b]); const out = []; for (let i = 0; i < pts.length - 1; i++) out.push({ a: pts[i], b: pts[i + 1], keep: !E.off[pts[i].toFixed(2)] }); return out; }
  // Quellzeit-Bereich → Zeitfenster im Ergebnis
  function outWin(a, b) { const out = []; let off = 0; edSegs().filter((x) => x.keep).forEach((x) => { const s0 = Math.max(a, x.a), s1 = Math.min(b, x.b); if (s1 > s0 + 0.01) out.push([off + s0 - x.a, off + s1 - x.a]); off += x.b - x.a; }); return out; }
  const EX = (t) => (E.dur ? (t / E.dur) * 100 : 0);
  const mpx = (px) => (px / Math.max(200, ($('edZin') && $('edZin').offsetWidth) || 800)) * 100; // Mindestbreite in Pixeln, als Prozent der Zeitleiste
  // Zeitstrahl im Schnitt-Fenster: oben die Zeit ab Beginn der Auswahl (0 = hier beginnt der Clip), darunter die Zeit im VOD
  function edRuler() {
    const el = $('edRul'); if (!el || !E.dur) return; const zs = $('edZs'), W = Math.max(200, $('edZin').offsetWidth || 800), pps = W / E.dur;
    const f = (sec) => { const a = Math.abs(Math.round(sec)), h = Math.floor(a / 3600), m = Math.floor((a % 3600) / 60), q = a % 60; return (h ? h + ':' + String(m).padStart(2, '0') : m) + ':' + String(q).padStart(2, '0'); };
    const T0 = E.t0ms != null && S.cur ? (E.t0ms - S.cur.start) / 1000 : 0; const vw = zs.clientWidth / zs.scrollWidth * E.dur, v0 = zs.scrollLeft / zs.scrollWidth * E.dur; const lo = Math.max(WL(), v0 - vw * 0.1), hi = Math.min(WH(), v0 + vw * 1.1);
    el.innerHTML = rulerTicks(lo + T0, hi + T0, pps, (vt) => '<b>' + f(Math.max(0, vt)) + '</b>', (vt) => EX(vt - T0));
  }
  function edDraw() {
    hSched();
    edRuler(); const tr = $('edTrack'); const segs = edSegs();
    tr.innerHTML = '<div class="edmask" style="left:0;width:' + EX(E.a) + '%"></div><div class="edmask" style="left:' + EX(E.b) + '%;right:0"></div>' + segs.map((x, i) => '<div class="esg' + (x.keep ? '' : ' off') + (i === E.sel ? ' sel' : '') + '" data-i="' + i + '" style="left:' + EX(x.a) + '%;width:' + (EX(x.b) - EX(x.a)) + '%"><span>' + hms(x.b - x.a).replace(/^0:0?/, '') + (x.keep ? '' : ' · entfernt') + '</span></div>').join('');
    $('edCapT').innerHTML = E.cap.lines.map((l) => '<i style="left:' + EX(l.a) + '%;width:' + Math.max(mpx(2), EX(l.b) - EX(l.a)) + '%"></i>').join('');
    const LS = E.layers.slice().reverse(); $('edLW').classList.toggle('hidden', !LS.length && !E.cap.lines.length && !E.snds.length);
    const mask = '<div class="edmask" style="left:0;width:' + EX(E.a) + '%"></div><div class="edmask" style="left:' + EX(E.b) + '%;right:0"></div>';
    const capLane = E.cap.lines.length ? '<div class="elane">' + mask + E.cap.lines.map((l, i) => '<div class="ebar cap' + (i === E.capSel ? ' sel' : '') + '" data-cap="' + i + '" style="left:' + EX(l.a) + '%;width:' + Math.max(mpx(7), EX(l.b) - EX(l.a)) + '%" title="' + esc(l.text) + ' · Klick: Zeile bearbeiten · Mitte ziehen: verschieben, Enden ziehen: kürzer/länger"><i class="ebh l"></i><span>' + esc(l.text) + '</span><i class="ebh r"></i></div>').join('') + '</div>' : '';
    const sndLanes = E.snds.map((q) => { const n = q.pk.length, f0 = Math.floor(q.off / q.fdur * n), f1 = Math.max(f0 + 1, Math.ceil((q.off + q.len) / q.fdur * n)); const pk = q.pk.slice(f0, f1); let d = ''; pk.forEach((v, i) => { const h = Math.max(0.04, v) * 9; d += 'M' + (i + 0.5) + ' ' + (10 - h).toFixed(2) + 'V' + (10 + h).toFixed(2); });
      return '<div class="elane">' + mask + '<div class="ebar ' + q.type + (q.id === E.lsel ? ' sel' : '') + '" data-sid="' + q.id + '" style="left:' + EX(q.a) + '%;width:' + Math.max(mpx(7), EX(q.a + q.len) - EX(q.a)) + '%" title="' + esc(q.name) + ' · Klick: Lautstärke, Ein-/Ausblenden · Mitte ziehen: verschieben, Enden ziehen: kürzen"><svg viewBox="0 0 ' + pk.length + ' 20" preserveAspectRatio="none"><path d="' + d + '" stroke="#fff" stroke-width="1" vector-effect="non-scaling-stroke" fill="none"/></svg><i class="ebh l"></i><span>' + (q.type === 'vo' ? '🎤 ' : '🔊 ') + esc(q.name) + '</span><i class="ebh r"></i></div></div>'; }).join('');
    $('edLanes').innerHTML = capLane + sndLanes + LS.map((L) => { const w = layWin(L); return '<div class="elane"><div class="edmask" style="left:0;width:' + EX(E.a) + '%"></div><div class="edmask" style="left:' + EX(E.b) + '%;right:0"></div><div class="ebar ' + L.type + (L.id === E.lsel ? ' sel' : '') + '" data-id="' + L.id + '" style="left:' + EX(w[0]) + '%;width:' + Math.max(mpx(7), EX(w[1]) - EX(w[0])) + '%" title="' + esc(snip(L)) + ' · ' + tTxt(w[0]) + ' – ' + tTxt(w[1]) + ' · Mitte ziehen: verschieben, Enden ziehen: kürzer/länger"><i class="ebh l"></i><span>' + esc(snip(L)) + '</span><i class="ebh r"></i></div></div>'; }).join('');
    $('edHL').style.left = EX(E.a) + '%'; $('edHR').style.left = EX(E.b) + '%';
    const keep = segs.filter((x) => x.keep).reduce((s2, x) => s2 + (x.b - x.a), 0);
    $('edInfo').textContent = (E.mode === 'v' ? (E.crop.lay === 'full' ? '9:16 Vollbild · ' : '9:16 gestapelt · ') : '16:9 · ') + 'Ergebnis: ' + hms(keep).replace(/^0:/, '') + ' · ' + segs.length + ' Stück' + (segs.length === 1 ? '' : 'e') + (segs.some((x) => !x.keep) ? ', davon ' + segs.filter((x) => !x.keep).length + ' entfernt' : '') + (E.layers.length ? ' · ' + E.layers.length + ' Ebene' + (E.layers.length === 1 ? '' : 'n') : '') + (E.cap.lines.length ? ' · Untertitel' : '');
    $('edDel').textContent = E.sel >= 0 && segs[E.sel] && !segs[E.sel].keep ? '↩ Stück behalten' : '🗑 Stück entfernen'; $('edDel').disabled = E.sel < 0;
  }
  function edTick() {
    const v = $('ev'); if (!E.open || !E.dur) return; const t = v.currentTime;
    sndTick(v);
    $('edHd').style.left = $('edHd2').style.left = 'calc(' + EX(t) + '% - 1px)'; $('edTime').textContent = hms(t).replace(/^0:/, '') + ' / ' + hms(E.dur).replace(/^0:/, '');
    if (!v.paused) { if (t >= E.b - 0.03) { v.pause(); v.currentTime = E.b; return; } const segs = edSegs(); const cur = segs.find((x) => t >= x.a && t < x.b); if (v.seeking) return; if (t < E.a - 0.05) v.currentTime = E.a; else if (cur && !cur.keep) { const nx = segs.find((x) => x.a >= cur.b && x.keep); if (nx) v.currentTime = nx.a; else { v.pause(); v.currentTime = E.b; } } }
  }
  // ---- Modus 16:9 / 9:16 und Ausschnitte
  // Sichtbarkeit der Rahmen je nach Format und 9:16-Aufbau (gestapelt / Vollbild)
  function updLay() { const v = E.mode === 'v'; const full = E.crop.lay === 'full'; $('vWrap').classList.toggle('hidden', !v); $('cA').classList.toggle('hidden', !v || full); $('cB').classList.toggle('hidden', !v || full); $('cF').classList.toggle('hidden', !v || !full); $('spl').classList.toggle('hidden', full); $('edLay').classList.toggle('hidden', !v); $('eo').classList.toggle('hidden', v); $('edLay').querySelectorAll('button').forEach((b) => b.classList.toggle('on', b.dataset.l === E.crop.lay)); }
  $('edLay').querySelectorAll('button').forEach((b) => { b.onclick = () => { E.crop.lay = b.dataset.l; fixCrop(); updLay(); renderSide(); edDraw(); setTimeout(layout, 20); }; });
  function setMode(m) { E.mode = m; $('edMode').querySelectorAll('button').forEach((b) => b.classList.toggle('on', b.dataset.m === m)); updLay(); E.lsel = null; if (E.fmt !== 'hv') setFmt(m); ensureMode(m); renderSide(); edDraw(); setTimeout(layout, 30); }
  $('edMode').querySelectorAll('button').forEach((b) => { b.onclick = () => setMode(b.dataset.m); });
  const outWH = () => (E.mode === 'v' ? [1080, 1920] : [E.sw || 1920, E.sh || 1080]);
  // Höhe eines Ausschnitts aus seiner Breite: Seitenverhältnis = 1080 : (1920·Anteil)
  const aspOf = (k) => (k === 'full' ? 1080 / 1920 : 1080 / (1920 * (k === 'top' ? E.crop.split : 1 - E.crop.split)));
  function fixCrop() { const C = E.crop; if (!C.lay) C.lay = 'stack'; if (!C.full) C.full = { x: 0.34, y: 0, w: 0.32, h: 1 }; const SW = E.sw || 1920, SH = E.sh || 1080; [['top'], ['bot'], ['full']].forEach(([k]) => { const r = C[k]; const asp = aspOf(k); let wpx = r.w * SW; let hpx = wpx / asp; if (hpx > SH) { hpx = SH; wpx = hpx * asp; } if (wpx > SW) { wpx = SW; hpx = wpx / asp; } const cx = (r.x + r.w / 2) * SW, cy = r.h ? (r.y + r.h / 2) * SH : (r.y * SH + hpx / 2); r.w = wpx / SW; r.h = hpx / SH; r.x = Math.max(0, Math.min(1 - r.w, (cx - wpx / 2) / SW)); r.y = Math.max(0, Math.min(1 - r.h, (cy - hpx / 2) / SH)); }); }
  function vidRect() { const v = $('ev'); const w = v.clientWidth, h = v.clientHeight; const pr = $('srcWrap').getBoundingClientRect(); const vr = v.getBoundingClientRect(); const sw = E.sw || 16, sh = E.sh || 9; const sc = Math.min(w / sw, h / sh); const dw = sw * sc, dh = sh * sc; return { x: vr.left - pr.left + (w - dw) / 2, y: vr.top - pr.top + (h - dh) / 2, w: dw, h: dh }; }
  function layout() {
    if (!E.open) return; const R = vidRect();
    if (E.mode === 'v') { const ls = $('edLay'); const wr = $('srcWrap'); ls.style.top = Math.min(R.y + R.h + 10, wr.clientHeight - ls.offsetHeight - 4) + 'px'; [['cA', E.crop.top], ['cB', E.crop.bot], ['cF', E.crop.full]].forEach(([id, r]) => { const el = $(id); el.style.left = R.x + r.x * R.w + 'px'; el.style.top = R.y + r.y * R.h + 'px'; el.style.width = r.w * R.w + 'px'; el.style.height = r.h * R.h + 'px'; }); const c = $('evc'); $('spl').style.top = c.offsetTop + E.crop.split * c.clientHeight + 'px'; $('spl').style.left = c.offsetLeft - 6 + 'px'; $('spl').style.width = c.clientWidth + 12 + 'px'; $('spl').style.right = 'auto'; }
    else { const o = $('eo'); o.style.left = R.x + 'px'; o.style.top = R.y + 'px'; o.style.width = R.w + 'px'; o.style.height = R.h + 'px'; const d = devicePixelRatio || 1; o.width = Math.max(2, Math.round(R.w * d)); o.height = Math.max(2, Math.round(R.h * d)); }
  }
  addEventListener('resize', () => { if (E.open) layout(); });
  // Vorschau neu ausrichten, wenn sich die Bühne ändert (z. B. weil Ebenen-Spuren dazukommen)
  if (window.ResizeObserver) new ResizeObserver(() => { if (E.open) layout(); }).observe($('srcWrap'));
  // Ausschnitte ziehen / Größe ändern (Seitenverhältnis bleibt)
  ['cA', 'cB', 'cF'].forEach((id) => { const el = $(id); let d = null; const key = id === 'cA' ? 'top' : id === 'cB' ? 'bot' : 'full';
    el.addEventListener('pointerdown', (e) => { const r = E.crop[key]; d = { rz: e.target.classList.contains('rz'), x: e.clientX, y: e.clientY, r: Object.assign({}, r) }; el.setPointerCapture(e.pointerId); e.preventDefault(); e.stopPropagation(); });
    el.addEventListener('pointermove', (e) => { if (!d) return; const R = vidRect(); const r = E.crop[key]; const dx = (e.clientX - d.x) / R.w, dy = (e.clientY - d.y) / R.h; if (d.rz) { r.w = Math.max(0.05, Math.min(1, d.r.w + dx)); r.x = d.r.x; r.y = d.r.y; r.h = 0; const SH = E.sh || 1080, SW = E.sw || 1920; const asp = aspOf(key); r.h = (r.w * SW) / asp / SH; if (r.y + r.h > 1) { r.h = 1 - r.y; r.w = (r.h * SH * asp) / SW; } if (r.x + r.w > 1) r.w = 1 - r.x; fixCropKeepTL(key); } else { r.x = Math.max(0, Math.min(1 - r.w, d.r.x + dx)); r.y = Math.max(0, Math.min(1 - r.h, d.r.y + dy)); } layout(); });
    el.addEventListener('pointerup', () => { d = null; });
  });
  function fixCropKeepTL(key) { const r = E.crop[key]; const SW = E.sw || 1920, SH = E.sh || 1080; const asp = aspOf(key); r.h = (r.w * SW) / asp / SH; if (r.h > 1) { r.h = 1; r.w = (SH * asp) / SW; } if (r.y + r.h > 1) r.y = 1 - r.h; if (r.x + r.w > 1) r.x = 1 - r.w; }
  (() => { const sp = $('spl'); let d = null; sp.addEventListener('pointerdown', (e) => { d = { y: e.clientY, s: E.crop.split }; sp.setPointerCapture(e.pointerId); e.preventDefault(); });
    sp.addEventListener('pointermove', (e) => { if (!d) return; const c = $('evc'); E.crop.split = Math.max(0.15, Math.min(0.85, d.s + (e.clientY - d.y) / c.clientHeight)); fixCrop(); layout(); });
    sp.addEventListener('pointerup', () => { d = null; }); })();
  // ---- Ebenen und Untertitel zeichnen (Vorschau und Export benutzen dieselbe Funktion)
  function imgOf(path) { if (!path) return null; let im = E.imgs[path]; if (!im) { im = E.imgs[path] = new Image(); im.src = path.indexOf('data:') === 0 ? path : furl(path); } return im.complete && im.naturalWidth ? im : null; }
  function textBox(ctx, L, W, H) {
    let fs = Math.max(6, L.size * Math.min(W, H)); const setF = () => { ctx.font = (L.bold ? '800 ' : '400 ') + fs + 'px "' + L.font + '", sans-serif'; }; setF(); const lines = String(L.text || '').split('\n'); let lw = Math.max(...lines.map((x) => ctx.measureText(x).width), 1); const pad0 = L.bg ? fs * 0.7 : 0; if (lw + pad0 > W * 0.94) { fs = fs * (W * 0.94) / (lw + pad0); setF(); lw = Math.max(...lines.map((x) => ctx.measureText(x).width), 1); } const lh = fs * 1.2; const pad = L.bg ? fs * 0.35 : 0; const bw = lw + pad * 2, bh = lh * lines.length + pad * 2; return { lines: lines, fs: fs, lh: lh, pad: pad, w: bw, h: bh, x: L.x * W - bw / 2, y: L.y * H - bh / 2 };
  }
  function drawText(ctx, L, W, H, hiWord) {
    const B = textBox(ctx, L, W, H); const ga = ctx.globalAlpha; ctx.save(); ctx.textBaseline = 'top'; ctx.textAlign = 'left';
    if (L.bg) { ctx.globalAlpha = ga * (L.bga == null ? 0.85 : L.bga); ctx.fillStyle = L.bg; const r = Math.min(B.h / 2, B.fs * 0.3); ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(B.x, B.y, B.w, B.h, r); else ctx.rect(B.x, B.y, B.w, B.h); ctx.fill(); ctx.globalAlpha = ga; }
    B.lines.forEach((ln, i) => { const lw = ctx.measureText(ln).width; let x = B.x + B.pad + (B.w - B.pad * 2 - lw) / 2; const y = B.y + B.pad + i * B.lh;
      const parts = hiWord != null ? ln.split(/(\s+)/) : [ln]; let wi = 0;
      parts.forEach((p) => { if (!p) return; const pw = ctx.measureText(p).width; const isHi = hiWord != null && p.trim() && wi++ === hiWord;
        if (L.glow) { ctx.shadowColor = L.glow; ctx.shadowBlur = B.fs * 0.6; ctx.fillStyle = isHi ? L.hi : L.color; ctx.fillText(p, x, y); }
        ctx.shadowColor = L.shadow ? (L.shc || '#000000') + 'c0' : 'transparent'; ctx.shadowBlur = L.shadow ? B.fs * 0.15 : 0; ctx.shadowOffsetY = L.shadow ? B.fs * 0.06 : 0;
        if (L.sw > 0) { ctx.lineJoin = 'round'; ctx.lineWidth = L.sw * B.fs; ctx.strokeStyle = L.stroke || '#000'; ctx.strokeText(p, x, y); ctx.shadowColor = 'transparent'; }
        ctx.fillStyle = isHi ? (L.hi || L.color) : L.color; ctx.fillText(p, x, y); x += pw; }); });
    ctx.restore(); return B;
  }
  function drawLayer0(ctx, L, W, H) {
    if (L.type === 'logo') { const im = imgOf(L.src); if (!im) return null; const w = L.w * W, h = w * (im.naturalHeight / im.naturalWidth); const x = L.x * W - w / 2, y = L.y * H - h / 2; ctx.save(); ctx.globalAlpha = ctx.globalAlpha * (L.op == null ? 1 : L.op); ctx.drawImage(im, x, y, w, h); ctx.restore(); return { x: x, y: y, w: w, h: h }; }
    return drawText(ctx, L, W, H);
  }
  // Drehung um die Mitte (gilt auch im Export, weil dort dieselbe Funktion malt)
  function drawLayer(ctx, L, W, H) {
    const r = (+L.rot || 0); if (!r) return drawLayer0(ctx, L, W, H);
    const cx = L.x * W, cy = L.y * H; ctx.save(); ctx.translate(cx, cy); ctx.rotate(r * Math.PI / 180); ctx.translate(-cx, -cy); const b = drawLayer0(ctx, L, W, H); ctx.restore(); return b;
  }
  // Ein-/Ausblenden und Gleiten (nur Vorschau; der Export macht dasselbe mit ffmpeg)
  const ANI_IN = { up: [0, 1], down: [0, -1], left: [-1, 0], right: [1, 0] }, ANI_OUT = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] }, ANI_AM = 0.08;
  function animOf(L, t) {
    const w = layWin(L); let al = 1, dx = 0, dy = 0; const fi = Math.max(0.05, +L.fi || 0.4), fo = Math.max(0.05, +L.fo || 0.4);
    if (L.ain && L.ain !== 'none') { const p = Math.min(1, Math.max(0, (t - w[0]) / fi)); al *= p; const d = ANI_IN[L.ain]; if (d) { const q = (1 - p) * (1 - p); dx += d[0] * ANI_AM * q; dy += d[1] * ANI_AM * q; } }
    if (L.aout && L.aout !== 'none') { const p = Math.min(1, Math.max(0, (w[1] - t) / fo)); al *= p; const d = ANI_OUT[L.aout]; if (d) { const q = (1 - p) * (1 - p); dx += d[0] * ANI_AM * q; dy += d[1] * ANI_AM * q; } }
    return { al: al, dx: dx, dy: dy };
  }
  const capAt = (t) => E.cap.lines.find((l) => t >= l.a && t < l.b);
  function drawCap(ctx, l, W, H, wi) { const st = E.cap.st; return drawText(ctx, Object.assign({}, st, { text: l.text, x: 0.5, hi: st.hi }), W, H, st.mode === 'word' ? wi : null); }
  function capWord(l, t) { const ws = l.words || []; let k = -1; ws.forEach((w, i) => { if (t >= w.t0) k = i; }); return Math.max(0, k); }
  function drawAll(ctx, W, H, t, boxes) {
    E.layers.forEach((L) => { if (t < (L.a == null ? -1 : L.a) || t > (L.b == null ? 1e9 : L.b)) return; const an = animOf(L, t); ctx.save(); ctx.globalAlpha = an.al; ctx.translate(an.dx * W, an.dy * H); const b = drawLayer(ctx, L, W, H); ctx.restore(); if (b && boxes) boxes.push({ id: L.id, b: b }); });
    const l = capAt(t); if (l) { const b = drawCap(ctx, l, W, H, capWord(l, t)); if (boxes) boxes.push({ id: '__cap', b: b }); }
  }
  function render() {
    if (!E.open || E.busy) return; const v = $('ev'); const t = v.currentTime;
    if (E.mode === 'v') { const c = $('evc'); const ctx = c.getContext('2d'); const W = c.width, H = c.height; ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H); const th = Math.round(H * E.crop.split); const SW = E.sw || 1920, SH = E.sh || 1080; const T = E.crop.top, Bt = E.crop.bot;
      if (v.readyState >= 2 && E.crop.lay === 'full') { const F = E.crop.full; try { ctx.drawImage(v, F.x * SW, F.y * SH, F.w * SW, F.h * SH, 0, 0, W, H); } catch (e) {} }
      else if (v.readyState >= 2) { try { ctx.drawImage(v, T.x * SW, T.y * SH, T.w * SW, T.h * SH, 0, 0, W, th); ctx.drawImage(v, Bt.x * SW, Bt.y * SH, Bt.w * SW, Bt.h * SH, 0, th, W, H - th); } catch (e) {} }
      E.boxes = []; E.bw = W; E.bh = H; drawAll(ctx, W, H, t, E.boxes); drawSel(ctx); }
    else { const o = $('eo'); const ctx = o.getContext('2d'); ctx.clearRect(0, 0, o.width, o.height); E.boxes = []; E.bw = o.width; E.bh = o.height; drawAll(ctx, o.width, o.height, t, E.boxes); drawSel(ctx); }
  }
  function drawSel(ctx) { const x = (E.boxes || []).find((q) => q.id === E.lsel); if (!x) return; ctx.save(); ctx.strokeStyle = '#ff0082'; ctx.setLineDash([6, 4]); ctx.lineWidth = 2; ctx.strokeRect(x.b.x - 3, x.b.y - 3, x.b.w + 6, x.b.h + 6); ctx.restore(); }
  // Ebenen in der Vorschau verschieben
  ['eo', 'evc'].forEach((id) => { const c = $(id); let d = null;
    c.addEventListener('pointerdown', (e) => { const r = c.getBoundingClientRect(); const px = ((e.clientX - r.left) / r.width) * E.bw, py = ((e.clientY - r.top) / r.height) * E.bh; const hit = (E.boxes || []).slice().reverse().find((q) => px >= q.b.x && px <= q.b.x + q.b.w && py >= q.b.y && py <= q.b.y + q.b.h); if (!hit) { E.lsel = null; renderSide(); return; } E.lsel = hit.id; const L = hit.id === '__cap' ? E.cap.st : E.layers.find((q) => q.id === hit.id); d = { L: L, cap: hit.id === '__cap', x: e.clientX, y: e.clientY, lx: L.x, ly: L.y }; c.setPointerCapture(e.pointerId); renderSide(); });
    c.addEventListener('pointermove', (e) => { if (!d) return; const r = c.getBoundingClientRect(); const dx = (e.clientX - d.x) / r.width, dy = (e.clientY - d.y) / r.height; if (!d.cap) d.L.x = Math.max(0, Math.min(1, d.lx + dx)); d.L.y = Math.max(0.03, Math.min(0.97, d.ly + dy)); });
    c.addEventListener('pointerup', () => { if (d) renderSide(); d = null; });
  });
  // ---- Seitenleiste
  function setSide(t) { E.side = t; $('edTabs').querySelectorAll('button').forEach((b) => b.classList.toggle('on', b.dataset.t === t)); ['lay', 'cap', 'snd', 'tpl'].forEach((k) => $('p' + k[0].toUpperCase() + k.slice(1)).classList.toggle('hidden', k !== t)); renderSide(); }
  $('edTabs').querySelectorAll('button').forEach((b) => { b.onclick = () => setSide(b.dataset.t); });
  const fontSel = (v) => { const g = GF.concat(GFX.filter((x) => GF.indexOf(x) < 0)).sort((a, b) => a.localeCompare(b)); const has = SYSF.indexOf(v) >= 0 || g.indexOf(v) >= 0; return '<select class="in" data-k="font">' + (has ? '' : '<option selected>' + esc(v) + '</option>') + '<optgroup label="Auf dem PC">' + SYSF.map((f) => '<option' + (f === v ? ' selected' : '') + '>' + esc(f) + '</option>').join('') + '</optgroup><optgroup label="Google Fonts">' + g.map((f) => '<option' + (f === v ? ' selected' : '') + '>' + esc(f) + '</option>').join('') + '</optgroup></select>'; };
  const tTxt = (t) => (t == null ? '–' : hms(t).replace(/^0:/, ''));
  function styleRows(L, cap) {
    const row = (l, m, r) => '<div class="l">' + l + '</div><div class="m">' + (m || '') + '</div><div class="rr">' + (r || '') + '</div>';
    return '<div class="kv">' +
      '<div class="l">Schriftart</div><div class="m" style="grid-column:2/4">' + fontSel(L.font) + '</div>' +
      '<div class="l">Andere</div><div class="m fsearch" style="grid-column:2/4"><input class="in" data-f="name" placeholder="Google-Font-Name, z. B. Bungee Inline" style="flex:1;min-width:0"><button class="btn" data-f="go" style="padding:3px 9px">Laden</button></div>' +
      row('Fett <input type="checkbox" data-k="bold"' + (L.bold ? ' checked' : '') + '>') +
      '<div class="l">Größe</div><div class="m" style="grid-column:2/4"><input type="range" min="0.02" max="0.16" step="0.002" data-k="size" value="' + L.size + '"></div>' +
      row('Text', '', '<input type="color" data-k="color" value="' + L.color + '">') +
      (cap ? row('Wort', '', '<input type="color" data-k="hi" value="' + (L.hi || '#e4ff00') + '">') : '') +
      row('Kontur', '<input type="range" min="0" max="0.4" step="0.01" data-k="sw" value="' + (L.sw || 0) + '">', '<input type="color" data-k="stroke" value="' + (L.stroke || '#000000') + '">') +
      row('Hintergrund <input type="checkbox" data-k="bgOn"' + (L.bg ? ' checked' : '') + '>', '', '<input type="color" data-k="bg" value="' + (L.bg || '#ff0082') + '">') +
      row('Schatten <input type="checkbox" data-k="shadow"' + (L.shadow ? ' checked' : '') + '>', '', '<input type="color" data-k="shc" value="' + (L.shc || '#000000') + '">') +
      row('Leuchten <input type="checkbox" data-k="glowOn"' + (L.glow ? ' checked' : '') + '>', '', '<input type="color" data-k="glow" value="' + (L.glow || '#ff0082') + '">') +
      '</div>';
  }
  function bindStyle(box, L) {
    const fn = box.querySelector('[data-f=name]'); const go = box.querySelector('[data-f=go]');
    if (go) go.onclick = () => { const n = fn.value.trim().replace(/\s+/g, ' '); if (!n) return; L.font = n; if (GF.indexOf(n) < 0 && GFX.indexOf(n) < 0) { GFX.push(n); try { localStorage.setItem('bl0kz.ccFonts', JSON.stringify(GFX)); } catch (e) {} } loadFont(n).then(() => { renderSide(); edDraw(); }); };
    if (fn) fn.onkeydown = (e) => { if (e.key === 'Enter') go.click(); };
    box.querySelectorAll('[data-k]').forEach((el) => { const k = el.dataset.k; const upd = () => { if (k === 'bgOn') L.bg = el.checked ? (box.querySelector('[data-k=bg]').value) : ''; else if (k === 'glowOn') L.glow = el.checked ? box.querySelector('[data-k=glow]').value : ''; else if (k === 'bg') { if (L.bg) L.bg = el.value; } else if (k === 'glow') { if (L.glow) L.glow = el.value; } else if (el.type === 'checkbox') L[k] = el.checked; else if (el.type === 'range') L[k] = +el.value; else L[k] = el.value; if (k === 'font') loadFont(L.font); if (k === 'text') { const lt = box.querySelector('.lyt'); if (lt) lt.textContent = snip(L); } edDraw(); }; el.oninput = upd; el.onchange = upd; });
  }
  const AIN = [['none', 'Keine'], ['fade', 'Einblenden'], ['up', 'Von unten'], ['down', 'Von oben'], ['left', 'Von links'], ['right', 'Von rechts']];
  const AOUT = [['none', 'Keine'], ['fade', 'Ausblenden'], ['up', 'Nach oben'], ['down', 'Nach unten'], ['left', 'Nach links'], ['right', 'Nach rechts']];
  const fxRows = (L) => '<div class="kv"><div class="l">Drehung</div><div class="m" style="grid-column:2/4"><input type="range" min="-180" max="180" step="1" data-k="rot" value="' + (+L.rot || 0) + '" title="Doppelklick: zurück auf 0" ondblclick="this.value=0;this.dispatchEvent(new Event(\'input\'))"></div>' +
    '<div class="l">Rein</div><div class="m"><select class="in" data-k="ain" style="width:100%">' + AIN.map((o) => '<option value="' + o[0] + '"' + ((L.ain || 'none') === o[0] ? ' selected' : '') + '>' + o[1] + '</option>').join('') + '</select></div><div class="m"><input class="in" type="number" min="0.1" max="3" step="0.1" data-k="fi" value="' + (+L.fi || 0.4) + '" title="Dauer in Sekunden" style="width:58px"> s</div>' +
    '<div class="l">Raus</div><div class="m"><select class="in" data-k="aout" style="width:100%">' + AOUT.map((o) => '<option value="' + o[0] + '"' + ((L.aout || 'none') === o[0] ? ' selected' : '') + '>' + o[1] + '</option>').join('') + '</select></div><div class="m"><input class="in" type="number" min="0.1" max="3" step="0.1" data-k="fo" value="' + (+L.fo || 0.4) + '" title="Dauer in Sekunden" style="width:58px"> s</div></div>';
  function renderSide() {
    if (!E.open) return;
    if (E.side === 'lay') {
      const P = $('pLay'); const LS = E.layers.slice().reverse();
      P.innerHTML = '<div class="r" style="display:flex;gap:6px"><button class="btn" id="addTxt">＋ Text</button><button class="btn" id="addLogo">＋ Bild</button><span style="flex:1"></span>' + (LS.length > 1 ? '<button class="btn" id="foldAll" style="padding:3px 8px" title="Alle ein- oder ausklappen">' + (LS.every((L) => L.fold) ? '▾ Alle' : '▸ Alle') + '</button>' : '') + '</div>' + (E.mode === 'v' ? '<small style="color:#a49fcf;line-height:1.5">' + (E.crop.lay === 'full' ? 'Links verschiebst du den gelben Rahmen und änderst seine Größe am Punkt – genau dieser Ausschnitt wird zum Hochkant-Video.' : 'Links ziehst du die beiden Ausschnitte (Oben/Unten) und änderst ihre Größe am weißen Punkt. Rechts verschiebst du mit dem gelben Balken die Aufteilung.') + ' Unter dem Video wechselst du zwischen „Gestapelt“ und „Vollbild“.</small>' : '') +
        '<div class="laylist" id="layList">' + LS.map((L) => { const w = layWin(L); const all = L.a == null && L.b == null; return '<div class="lay' + (L.id === E.lsel ? ' sel' : '') + '" data-id="' + L.id + '"><div class="lyh"><span class="grip" title="Ziehen: Reihenfolge ändern (oben = vorne im Bild)">⠿</span><span class="lyt" title="Ein-/Ausklappen">' + esc(snip(L)) + '</span><small>' + (all ? 'ganzer Clip' : tTxt(w[0]) + '–' + tTxt(w[1])) + '</small><button class="btn" data-a="fold" style="padding:2px 7px" title="Ein-/Ausklappen">' + (L.fold ? '▸' : '▾') + '</button><button class="btn" data-a="del" style="padding:2px 7px" title="Ebene löschen">🗑</button></div>' +
          (L.fold ? '' : '<div class="lb">' + (L.type === 'text' ? '<textarea class="in" data-k="text" rows="2">' + esc(L.text) + '</textarea>' + styleRows(L) + fxRows(L) : '<div class="kv"><div class="l">Größe</div><div class="m" style="grid-column:2/4"><input type="range" min="0.03" max="0.9" step="0.005" data-k="w" value="' + L.w + '"></div><div class="l">Deckkraft</div><div class="m" style="grid-column:2/4"><input type="range" min="0.1" max="1" step="0.05" data-k="op" value="' + (L.op == null ? 1 : L.op) + '"></div></div>' + fxRows(L)) + '</div>') + '</div>'; }).join('') + '</div>' +
        (LS.length ? '<small style="color:#6f6a9c;line-height:1.5">Wann eine Ebene sichtbar ist, stellst du unten in der Zeitleiste ein: Balken in der Mitte ziehen = verschieben, an den Enden ziehen = kürzer/länger.</small>' : '<small style="color:#a49fcf">Noch keine Ebenen. Texte und Logos verschiebst du direkt in der Vorschau mit der Maus.</small>');
      const foldOthers = () => E.layers.forEach((q) => { q.fold = true; });
      $('addTxt').onclick = () => { foldOthers(); const L = Object.assign(capDef(), { id: uid(), type: 'text', text: S.cur && S.cur.meta && S.cur.meta.twitch ? S.cur.meta.twitch.login : 'Dein Name', x: 0.5, y: E.mode === 'v' ? 0.12 : 0.88, size: E.mode === 'v' ? 0.06 : 0.045, bg: '#ff0082', sw: 0, shadow: false, a: null, b: null }); E.layers.push(L); E.lsel = L.id; renderSide(); edDraw(); };
      $('addLogo').onclick = () => { $('logoFile').value = ''; $('logoFile').click(); };
      const fa = $('foldAll'); if (fa) fa.onclick = () => { const open = LS.every((L) => L.fold); LS.forEach((L) => { L.fold = !open; }); renderSide(); };
      P.querySelectorAll('.lay').forEach((box) => { const L = E.layers.find((q) => q.id === box.dataset.id); box.onpointerdown = () => { E.selKind = 'lay'; if (E.lsel !== L.id) { E.lsel = L.id; P.querySelectorAll('.lay').forEach((x) => x.classList.toggle('sel', x === box)); edDraw(); } };
        bindStyle(box, L); box.querySelector('.lyt').onclick = () => { L.fold = !L.fold; renderSide(); };
        box.querySelectorAll('[data-a]').forEach((b) => { b.onclick = () => { if (b.dataset.a === 'del') { E.layers = E.layers.filter((q) => q !== L); if (E.lsel === L.id) E.lsel = null; } else L.fold = !L.fold; renderSide(); edDraw(); }; });
        // Greifer: Ebene nach oben/unten ziehen
        // (am Fenster lauschen: beim Umhängen der Karte geht sonst die Maus verloren)
        const g = box.querySelector('.grip'); g.onpointerdown = (e) => { const list = $('layList'); box.classList.add('drag'); e.preventDefault(); e.stopPropagation();
          const mv = (ev) => { const nx = [...list.children].filter((c) => c !== box).find((c) => { const r = c.getBoundingClientRect(); return ev.clientY < r.top + r.height / 2; }); if (nx) { if (box.nextSibling !== nx) list.insertBefore(box, nx); } else if (list.lastChild !== box) list.appendChild(box); };
          const up = () => { removeEventListener('pointermove', mv); removeEventListener('pointerup', up); removeEventListener('pointercancel', up); box.classList.remove('drag'); const ids = [...list.children].map((c) => c.dataset.id).reverse(); const cur = E.layers; E.layers = ids.map((id) => cur.find((q) => q.id === id)).filter(Boolean); edDraw(); };
          addEventListener('pointermove', mv); addEventListener('pointerup', up); addEventListener('pointercancel', up); }; });
      const sl = P.querySelector('.lay.sel'); if (sl && sl.scrollIntoView) sl.scrollIntoView({ block: 'nearest' });
    } else if (E.side === 'cap') {
      const P = $('pCap'); const st = E.cap.st; const tab = E.capTab === 'sty' ? 'sty' : 'txt'; let vadOn = true, alOn = true; try { vadOn = localStorage.getItem('bl0kz.ccVad') !== '0'; alOn = localStorage.getItem('bl0kz.ccAlign') !== '0'; } catch (e) {}
      const styleHtml = '<div class="lay"><div class="kv"><div class="l"><b style="color:#fff">Stil</b></div><div class="m" style="grid-column:2/4"><select class="in" data-k="mode" style="width:100%"><option value="word"' + (st.mode === 'word' ? ' selected' : '') + '>Wort für Wort leuchtet</option><option value="line"' + (st.mode === 'line' ? ' selected' : '') + '>Ganze Zeile</option></select></div></div>' + styleRows(st, true) + '<small style="color:#a49fcf">Position: Untertitel in der Vorschau hoch/runter ziehen.</small></div>';
      const textHtml = E.cap.lines.length ? '<div class="r" style="display:flex;gap:6px;align-items:center"><b style="flex:1;color:#fff">' + E.cap.lines.length + ' Zeilen</b><button class="btn" id="capClr" style="padding:2px 8px">Alle löschen</button></div>' + E.cap.lines.map((l, i) => '<div class="capg' + (i === E.capSel ? ' sel' : '') + '"><div class="capl" data-i="' + i + '"><small title="Hierhin springen">' + tTxt(l.a - E.a) + '</small><input class="in" value="' + esc(l.text) + '"><button class="btn" data-p="' + i + '" style="padding:2px 6px" title="Neuen Satz darunter einfügen">＋</button><button class="btn" data-x="' + i + '" style="padding:2px 6px" title="Zeile löschen">✕</button></div><div class="capt" data-ti="' + i + '">Start <input class="in" type="number" step="0.1" min="0" data-ta value="' + Math.max(0, l.a - E.a).toFixed(1) + '"> Länge <input class="in" type="number" step="0.1" min="0.2" data-tl value="' + (l.b - l.a).toFixed(1) + '"> s</div></div>').join('') : '<small style="color:#a49fcf">Noch keine Texte. Oben „Untertitel erzeugen“ drücken oder mit ＋ einen Satz anlegen.</small>';
      P.innerHTML = '<button class="btn pri" id="capGen">🎙 Untertitel erzeugen</button><label class="vadl" title="Whisper hört nur dort hin, wo wirklich gesprochen wird. Weniger Zufallswörter bei Musik und Spielsound, aber sehr leise Sprache kann fehlen."><input type="checkbox" id="capVad"' + (vadOn ? ' checked' : '') + '> Nur Sprache erkennen (VAD)</label><label class="vadl" title="Die Wortzeiten von Whisper werden mit dem echten Ton verglichen: Wörter, die in Stille stehen, rücken dorthin, wo wirklich gesprochen wird. Aus = reine Whisper-Zeiten."><input type="checkbox" id="capAl"' + (alOn ? ' checked' : '') + '> Mit Ton abgleichen</label><small style="color:#a49fcf;line-height:1.5">Erkennt die Sprache im Bereich zwischen Anfang und Ende – offline auf deinem PC. Beim ersten Mal lädt bl0kz das Werkzeug und ein Sprachmodell (ca. 500 MB, einstellbar unter Einstellungen › Content Creator); mit VAD kommt noch ein kleines Modell dazu.</small><div id="capProg" style="color:#e4ff00;font-size:12px"></div>' +
        '<div class="seg captabs"><button data-ct="txt" class="' + (tab === 'txt' ? 'on' : '') + '">Texte</button><button data-ct="sty" class="' + (tab === 'sty' ? 'on' : '') + '">Stil</button></div>' + (tab === 'sty' ? styleHtml : textHtml);
      P.querySelectorAll('[data-ct]').forEach((b) => { b.onclick = () => { E.capTab = b.dataset.ct; renderSide(); }; }); $('capVad').onchange = (e) => { try { localStorage.setItem('bl0kz.ccVad', e.target.checked ? '1' : '0'); } catch (x) {} }; $('capAl').onchange = (e) => { try { localStorage.setItem('bl0kz.ccAlign', e.target.checked ? '1' : '0'); } catch (x) {} };
      $('capGen').onclick = capGen; if (tab === 'sty') bindStyle(P.querySelector('.lay'), st); const md = P.querySelector('[data-k=mode]'); if (md) md.onchange = () => { st.mode = md.value; };
      const cc = $('capClr'); if (cc) cc.onclick = () => { E.cap.lines = []; renderSide(); edDraw(); };
      P.querySelectorAll('.capl').forEach((row) => { const i = +row.dataset.i; const l = E.cap.lines[i]; const tr = P.querySelector('.capt[data-ti="' + i + '"]'); row.querySelector('small').onclick = () => { $('ev').currentTime = l.a; E.capSel = i; P.querySelectorAll('.capl').forEach((x) => x.parentNode.classList.toggle('sel', x === row)); edDraw(); }; row.querySelector('input').oninput = (e) => { l.text = e.target.value; l.own = true; capEven(l); edDraw(); }; row.querySelector('input').onfocus = () => { E.capSel = i; edDraw(); };
        row.querySelector('[data-x]').onclick = () => { E.cap.lines.splice(i, 1); E.capSel = -1; renderSide(); edDraw(); };
        row.querySelector('[data-p]').onclick = () => { const a = Math.min(E.b - 0.5, l.b), b = Math.min(E.b, a + 2); const n = { a: a, b: Math.max(a + 0.5, b), text: 'Neuer Satz', own: true }; capEven(n); E.cap.lines.splice(i + 1, 0, n); capFix(); E.capSel = E.cap.lines.indexOf(n); renderSide(); edDraw(); const inp = P.querySelector('.capl[data-i="' + (i + 1) + '"] input'); if (inp) { inp.focus(); inp.select(); } };
        const ta = tr.querySelector('[data-ta]'), tl = tr.querySelector('[data-tl]'); const fin = () => { l.own = true; row.querySelector('small').textContent = tTxt(l.a - E.a); ta.value = Math.max(0, l.a - E.a).toFixed(1); tl.value = (l.b - l.a).toFixed(1); edDraw(); };
          const onA = () => { const lim = capLim(l, l.a, l.b), len = l.b - l.a; let a = E.a + Math.max(0, +ta.value || 0); a = Math.max(lim[0], Math.min(lim[1] - len, a)); capRetime(l, a, a + len); fin(); };
          const onL = () => { const lim = capLim(l, l.a, l.b); const len = Math.max(0.1, Math.min(lim[1] - l.a, +tl.value || 0.2)); capRetime(l, l.a, l.a + len); fin(); };
          ta.onchange = onA; tl.onchange = onL; });
    } else if (E.side === 'snd') renderSnd();
    else renderTpl();
  }
  $('logoFile').onchange = () => { const f = $('logoFile').files[0]; if (!f) return; const rd = new FileReader(); rd.onload = async () => { const r = await apiPost('asset', { name: f.name, data: rd.result }); if (r.error) { toast('Bild: ' + r.error); return; } E.layers.forEach((q) => { q.fold = true; }); const L = { id: uid(), type: 'logo', src: r.path, x: E.mode === 'v' ? 0.82 : 0.9, y: E.mode === 'v' ? 0.06 : 0.12, w: E.mode === 'v' ? 0.22 : 0.12, op: 1, a: null, b: null }; E.layers.push(L); E.lsel = L.id; renderSide(); edDraw(); }; rd.readAsDataURL(f); };
  // ---- Untertitel erzeugen (whisper.cpp in bl0kz)
  // Bekannte Whisper-Fehltexte (stammen aus Fernseh-Abspännen) bei Musik oder Stille
  const CAPJUNK = /^(\s*(copyright|©)\b|untertitel(ung)?\b|amara\.org|vielen dank f(ü|ue)rs? (das )?zuschauen|danke f(ü|ue)rs? (das )?zuschauen|\[?musik\]?\.?$|\(?musik\)?\.?$)/i;
  async function capGen() {
    const b = $('capGen'); b.disabled = true; const pr = $('capProg'); pr.textContent = 'Startet …';
    const r = await apiPost('captions', { src: E.file, a: E.a, b: E.b, lang: 'de', vad: !!($('capVad') && $('capVad').checked), align: !($('capAl') && !$('capAl').checked) }); if (r.error) { pr.textContent = r.error; b.disabled = false; return; }
    for (let i = 0; i < 3600; i++) { await new Promise((ok) => setTimeout(ok, 1000)); const j = await api('job', { id: r.job }); if (!E.open) return; pr.textContent = (j.step || '') + ' … ' + Math.round((j.prog || 0) * 100) + ' %'; if (j.done) { b.disabled = false; if (j.error) { pr.textContent = 'Ging nicht: ' + j.error; return; } const keep = E.cap.lines.filter((l) => l.own); const fresh = toLines(j.words || []).filter((l) => !CAPJUNK.test(l.text)); if (keep.length && confirm('Du hast ' + keep.length + ' eigene oder geänderte Sätze.\n\nOK = eigene Sätze behalten (neu erkannte Sätze kommen dazu, überlappende fallen weg)\nAbbrechen = alles neu erzeugen')) E.cap.lines = fresh.filter((f) => !keep.some((k) => f.a < k.b && f.b > k.a)).concat(keep).sort((x, y) => x.a - y.a); else E.cap.lines = fresh; E.cap.raw = j.raw || null; E.cap.meta = j.info || null; E.cap.genA = E.a; E.cap.genB = E.b; capFix(); pr.textContent = (j.words || []).length + ' Wörter erkannt'; renderSide(); edDraw(); return; } }
  }
  // Untertitel: Wörter gleichmäßig verteilen / Zeitraum ändern (Wörter werden mitgestreckt)
  function capEven(l) { const ws = String(l.text || '').split(/\s+/).filter(Boolean); const d = (l.b - l.a) / Math.max(1, ws.length); l.words = ws.map((w, k) => ({ w: w, t0: l.a + k * d, t1: l.a + (k + 1) * d })); }
  // Untertitel dürfen sich nie überlappen: Grenzen = Ende des Vorgängers / Anfang des Nachfolgers (nach Mitte der Zeile bestimmt)
  function capLim(l, a0, b0) { let lo = E.a, hi = E.b; const m = (a0 + b0) / 2; E.cap.lines.forEach((q) => { if (q === l) return; if ((q.a + q.b) / 2 <= m) lo = Math.max(lo, q.b); else hi = Math.min(hi, q.a); }); return [Math.min(lo, a0), Math.max(hi, b0)]; }
  // alle Zeilen der Reihe nach sortieren und Überlappungen abschneiden
  function capFix() { const L = E.cap.lines; L.sort((x, y) => x.a - y.a); for (let i = 0; i < L.length - 1; i++) { const x = L[i], y = L[i + 1]; if (x.b > y.a) { const nb = Math.max(x.a + 0.05, y.a); if (nb !== x.b) capRetime(x, x.a, nb); if (x.b > y.a) capRetime(y, x.b, Math.max(x.b + 0.05, y.b)); } } }
  function capRetime(l, a, b) { const oa = l.a, ol = Math.max(0.01, l.b - l.a), nl = Math.max(0.05, b - a); (l.words || []).forEach((w) => { w.t0 = a + (w.t0 - oa) / ol * nl; w.t1 = a + (w.t1 - oa) / ol * nl; }); l.a = a; l.b = a + nl; }
  // Klick auf einen Untertitel in der Zeitleiste: Reiter „Untertitel“ öffnen und die Zeile zeigen
  function openCapRow(i) { E.capTab = 'txt'; E.capSel = i; const l = E.cap.lines[i]; if (l) $('ev').currentTime = l.a; setSide('cap'); const row = $('pCap').querySelector('.capl[data-i="' + i + '"]'); if (row) { row.scrollIntoView({ block: 'center' }); const inp = row.querySelector('input'); if (inp) inp.focus(); } edDraw(); }
  function toLines(words) { const out = []; let cur = null; words.forEach((w) => { const gap = cur ? w.t0 - cur.words[cur.words.length - 1].t1 : 0; const len = cur ? cur.text.length + 1 + w.w.length : 0; if (!cur || cur.words.length >= 4 || gap > 0.6 || len > 26 || /[.!?]$/.test(cur.text)) { cur = { a: w.t0, b: w.t1, text: w.w, words: [w] }; out.push(cur); } else { cur.text += ' ' + w.w; cur.words.push(w); cur.b = w.t1; } }); out.forEach((l, i) => { const nx = out[i + 1]; if (nx && nx.a - l.b < 0.35) l.b = nx.a; else l.b += 0.25; }); return out; }
  // ---- Sounds und Sprachaufnahme (Voice-over)
  async function peaksOf(buf) { const AC = window.AudioContext || window.webkitAudioContext; const ac = new AC(); try { const ab = await ac.decodeAudioData(buf); const ch = ab.getChannelData(0); const n = Math.max(40, Math.min(400, Math.round(ab.duration * 8))); const step = Math.max(1, Math.floor(ch.length / n)); const pk = []; let mx = 0.0001; for (let i = 0; i < n; i++) { let m = 0; for (let k = i * step; k < Math.min(ch.length, (i + 1) * step); k += 7) m = Math.max(m, Math.abs(ch[k])); pk.push(m); mx = Math.max(mx, m); } return { pk: pk.map((x) => x / mx), dur: ab.duration }; } finally { try { ac.close(); } catch (e) {} } }
  const blobData = (b) => new Promise((ok) => { const r = new FileReader(); r.onload = () => ok(r.result); r.readAsDataURL(b); });
  async function addSound(blob, name, type) {
    try { const buf = await blob.arrayBuffer(); const pe = await peaksOf(buf.slice(0)); const data = await blobData(blob); const r = await apiPost('asset', { sub: 'Audio', name: name, data: data }); if (r.error) { toast('Sound: ' + r.error); return null; }
      const a = Math.max(E.a, Math.min(E.b - 0.5, $('ev').currentTime)); const q = { id: uid(), type: type || 'snd', name: String(name).replace(/\.[^.]+$/, ''), path: r.path, a: a, off: 0, len: Math.max(0.3, Math.min(pe.dur, E.b - a)), fdur: pe.dur, vol: 1, fi: 0, fo: 0, dk: type === 'vo', dko: false, pk: pe.pk };
      E.snds.forEach((x) => { x.fold = true; }); E.snds.push(q); E.lsel = q.id; setSide('snd'); edDraw(); return q; } catch (e) { toast('Sound ließ sich nicht lesen (' + (e && e.message || e) + ')'); return null; }
  }
  const pickSnd = () => { $('sndFile').value = ''; $('sndFile').click(); };
  $('sndFile').onchange = () => { const f = $('sndFile').files[0]; if (f) addSound(f, f.name, 'snd'); };
  const REC = { mr: null, st: null, ch: [], t0: 0, dev: '' };
  api('kv', { n: 'mic' }).then((r) => { if (r && r.v) REC.dev = String(r.v); });
  async function startRec() {
    if (REC.mr || REC.wait) return; let st; REC.wait = true;
    const to = setTimeout(() => toast('Windows fragt nach der Mikrofon-Erlaubnis – bitte bestätigen. Solange passiert nichts.'), 3000);
    try { st = await navigator.mediaDevices.getUserMedia({ audio: REC.dev ? { deviceId: { exact: REC.dev } } : true }); }
    catch (e) { clearTimeout(to); REC.wait = false; const n = e && e.name; toast('Mikrofon: ' + (n === 'NotAllowedError' ? 'keine Erlaubnis (Windows › Einstellungen › Datenschutz › Mikrofon: Zugriff für Desktop-Apps erlauben)' : n === 'NotFoundError' || n === 'OverconstrainedError' ? 'das gewählte Mikrofon wurde nicht gefunden' : String(e && e.message || e))); return; }
    clearTimeout(to); REC.wait = false;
    let mime = ''; ['audio/webm;codecs=opus', 'audio/webm', 'audio/ogg;codecs=opus'].some((m) => { try { if (MediaRecorder.isTypeSupported(m)) { mime = m; return true; } } catch (e) {} return false; });
    let mr; try { mr = mime ? new MediaRecorder(st, { mimeType: mime }) : new MediaRecorder(st); } catch (e) { st.getTracks().forEach((x) => x.stop()); toast('Aufnahme nicht möglich: ' + (e && e.message || e)); return; }
    REC.mr = mr; REC.st = st; REC.ch = []; REC.peak = 0; REC.t0 = Math.max(E.a, Math.min(E.b - 0.5, $('ev').currentTime));
    // Pegelanzeige: zeigt, ob das Mikrofon etwas hört
    try { const AC = window.AudioContext || window.webkitAudioContext; const ac = new AC(); const an = ac.createAnalyser(); an.fftSize = 512; ac.createMediaStreamSource(st).connect(an); REC.ac = ac; const buf = new Uint8Array(an.fftSize); const tick = () => { if (REC.mr !== mr) return; an.getByteTimeDomainData(buf); let m = 0; for (let i = 0; i < buf.length; i++) m = Math.max(m, Math.abs(buf[i] - 128) / 128); REC.peak = Math.max(REC.peak, m); const el = $('sLvl'); if (el) el.style.width = Math.min(100, m * 160) + '%'; requestAnimationFrame(tick); }; tick(); } catch (e) {}
    mr.ondataavailable = (e) => { if (e.data && e.data.size) REC.ch.push(e.data); };
    mr.onerror = (e) => toast('Aufnahmefehler: ' + ((e && e.error && e.error.message) || 'unbekannt'));
    mr.onstop = async () => { const keep = REC.keep; const ch = REC.ch; const peak = REC.peak; REC.st.getTracks().forEach((x) => x.stop()); try { REC.ac && REC.ac.close(); } catch (e) {} REC.mr = null; updRec(); if (keep) return; if (!ch.length) { toast('Die Aufnahme ist leer – es kam nichts vom Mikrofon an'); return; }
      const b = new Blob(ch, { type: mr.mimeType || 'audio/webm' }); const t0 = REC.t0; $('ev').currentTime = t0; const q = await addSound(b, 'Sprachaufnahme ' + new Date().toLocaleTimeString('de-DE').replace(/:/g, '-') + '.webm', 'vo'); if (q) { q.a = t0; q.name = 'Sprachaufnahme'; edDraw(); if (peak < 0.02) toast('Aufnahme eingefügt – aber sie ist fast stumm. Ist das richtige Mikrofon gewählt?'); else toast('Sprachaufnahme eingefügt'); } };
    REC.keep = false; REC.began = Date.now(); try { mr.start(250); } catch (e) { toast('Aufnahme startet nicht: ' + (e && e.message || e)); REC.mr = null; return; } updRec(); const v = $('ev'); v.currentTime = REC.t0; v.play().catch(() => {});
  }
  function stopRec(discard) { if (!REC.mr) return; REC.keep = !!discard; try { REC.mr.stop(); } catch (e) {} $('ev').pause(); }
  const updRec = () => { if (E.open && E.side === 'snd') renderSnd(); };
  const toggleRec = () => { if (REC.mr) stopRec(false); else startRec(); };
  // Vorschau: Sounds im Takt des Videos abspielen, Clip-Ton bei „leiser“ absenken
  function sndTick(v) {
    const t = v.currentTime; const base = +$('vol').value; let duck = 1; const playing = !v.paused; if (REC.mr && !playing && Date.now() - REC.began > 1500) stopRec(false);
    E.snds.forEach((q) => { let au = E.auds[q.id]; const inside = t >= q.a && t < q.a + q.len;
      if (inside && q.dk && playing && !(REC.mr && q.type === 'vo')) duck = Math.min(duck, E.duck);
      if (!playing || !inside || (REC.mr)) { if (au && !au.paused) au.pause(); return; }
      if (!au) { au = E.auds[q.id] = new Audio(furl(q.path)); au.preload = 'auto'; }
      let f = 1; if (q.fi > 0) f = Math.min(f, (t - q.a) / q.fi); if (q.fo > 0) f = Math.min(f, (q.a + q.len - t) / q.fo); f = Math.max(0, Math.min(1, f));
      let od = 1; E.snds.forEach((o) => { if (o !== q && o.dko && t >= o.a && t < o.a + o.len) od = Math.min(od, E.duck); });
      au.volume = Math.max(0, Math.min(1, q.vol * f * od)); const pos = q.off + (t - q.a); if (au.paused) { try { au.currentTime = pos; } catch (e) {} au.play().catch(() => {}); } else if (Math.abs(au.currentTime - pos) > 0.35) { try { au.currentTime = pos; } catch (e) {} } });
    v.volume = Math.max(0, Math.min(1, base * duck));
  }
  function renderSnd() {
    const P = $('pSnd'); const sel = E.lsel;
    P.innerHTML = '<div class="r" style="display:flex;gap:6px;flex-wrap:wrap"><button class="btn" id="sAdd">＋ Sound-Datei einfügen</button><button class="btn mic' + (REC.mr ? ' rec' : '') + '" id="sRec" title="Sprachaufnahme: startet an der Stelle des Cursors, das Video läuft mit und die Aufnahme endet am Ende des Videos (oder mit Klick auf Stopp)"><span class="micd"></span>' + (REC.mr ? 'Stopp' : 'Aufnehmen') + '</button></div>' +
      '<div class="kv"><div class="l">Mikrofon</div><div class="m" style="grid-column:2/4"><select id="sDev" class="btn"><option value="">Standard von Windows</option></select></div><div class="l">Pegel</div><div class="m" style="grid-column:2/4"><div class="lvl"><i id="sLvl"></i></div></div></div>' +
      '<small style="color:#a49fcf;line-height:1.5">Der Sound startet an der Stelle, an der das Video gerade steht. In der Zeitleiste verschiebst du ihn mit der Maus und kürzt ihn an den Enden. Aufnahme: Das Video läuft mit, du sprichst – nochmal klicken beendet.</small>' +
      '<div class="kv"><div class="l">Clip leiser auf</div><div class="m" style="grid-column:2/4"><input type="range" min="0" max="1" step="0.05" id="sDuck" value="' + E.duck + '" title="So laut bleibt der Clip-Ton (bzw. andere Sounds), wenn „leiser“ angehakt ist"> <span id="sDuckT">' + Math.round(E.duck * 100) + ' %</span></div></div>' +
      '<div class="laylist" id="sndList">' + E.snds.map((q) => '<div class="lay' + (q.id === sel ? ' sel' : '') + '" data-id="' + q.id + '"><div class="lyh"><span class="grip" title="Ziehen: Reihenfolge ändern (oben = obere Spur)">⠿</span><span class="lyt" title="Ein-/Ausklappen">' + (q.type === 'vo' ? '🎤 ' : '🔊 ') + esc(q.name) + '</span><small>' + tTxt(q.a) + '–' + tTxt(q.a + q.len) + '</small><button class="btn" data-a="fold" style="padding:2px 7px" title="Ein-/Ausklappen">' + (q.fold ? '▸' : '▾') + '</button><button class="btn" data-a="del" style="padding:2px 7px" title="Sound löschen">🗑</button></div>' + (q.fold ? '' : '<div class="lb"><div class="kv"><div class="l">Lautstärke</div><div class="m" style="grid-column:2/4"><input type="range" min="0" max="2" step="0.05" data-k="vol" value="' + q.vol + '"> <span data-t="vol">' + Math.round(q.vol * 100) + ' %</span></div><div class="l">Einblenden</div><div class="m"><input class="in" type="number" min="0" max="30" step="0.1" data-k="fi" value="' + q.fi + '" style="width:64px"> s</div><div class="m"></div><div class="l">Ausblenden</div><div class="m"><input class="in" type="number" min="0" max="30" step="0.1" data-k="fo" value="' + q.fo + '" style="width:64px"> s</div><div class="m"></div></div>' +
        '<label style="display:block;font-size:12px;margin-top:4px"><input type="checkbox" data-k="dk"' + (q.dk ? ' checked' : '') + '> Clip-Ton (Video) leiser, solange dieser Sound läuft</label><label style="display:block;font-size:12px"><input type="checkbox" data-k="dko"' + (q.dko ? ' checked' : '') + '> Andere Sounds leiser, solange dieser läuft</label></div>') + '</div>').join('') + '</div>' + (E.snds.length ? '' : '<small style="color:#6f6a9c">Noch keine Sounds.</small>');
    $('sAdd').onclick = pickSnd; $('sRec').onclick = toggleRec;
    navigator.mediaDevices.enumerateDevices().then((L) => { const sel = $('sDev'); if (!sel) return; L.filter((d) => d.kind === 'audioinput' && d.deviceId !== 'default' && d.deviceId !== 'communications').forEach((d, i) => { const o = document.createElement('option'); o.value = d.deviceId; o.textContent = d.label || 'Mikrofon ' + (i + 1); sel.appendChild(o); }); sel.value = REC.dev; if (sel.value !== REC.dev) sel.value = ''; }).catch(() => {});
    $('sDev').onchange = () => { REC.dev = $('sDev').value; apiPost('kv', { n: 'mic', v: REC.dev }); };
    $('sDuck').oninput = (e) => { E.duck = +e.target.value; $('sDuckT').textContent = Math.round(E.duck * 100) + ' %'; };
    P.querySelectorAll('.lay').forEach((box) => { const q = E.snds.find((x) => x.id === box.dataset.id); box.onpointerdown = () => { E.selKind = 'snd'; if (E.lsel !== q.id) { E.lsel = q.id; P.querySelectorAll('.lay').forEach((x) => x.classList.toggle('sel', x === box)); edDraw(); } };
      box.querySelector('.lyt').onclick = () => { q.fold = !q.fold; renderSnd(); };
      box.querySelector('[data-a=fold]').onclick = () => { q.fold = !q.fold; renderSnd(); };
      { const g = box.querySelector('.grip'); g.onpointerdown = (e) => { const list = $('sndList'); box.classList.add('drag'); e.preventDefault(); e.stopPropagation();
          const mv = (ev) => { const nx = [...list.children].filter((c) => c !== box).find((c) => { const r = c.getBoundingClientRect(); return ev.clientY < r.top + r.height / 2; }); if (nx) { if (box.nextSibling !== nx) list.insertBefore(box, nx); } else if (list.lastChild !== box) list.appendChild(box); };
          const up = () => { removeEventListener('pointermove', mv); removeEventListener('pointerup', up); removeEventListener('pointercancel', up); box.classList.remove('drag'); const ids = [...list.children].map((c) => c.dataset.id); const cur = E.snds; E.snds = ids.map((id) => cur.find((x) => x.id === id)).filter(Boolean); edDraw(); };
          addEventListener('pointermove', mv); addEventListener('pointerup', up); addEventListener('pointercancel', up); }; }
      box.querySelector('[data-a=del]').onclick = () => { const au = E.auds[q.id]; if (au) { au.pause(); delete E.auds[q.id]; } E.snds = E.snds.filter((x) => x !== q); if (E.lsel === q.id) E.lsel = null; renderSnd(); edDraw(); };
      box.querySelectorAll('[data-k]').forEach((el) => { const k = el.dataset.k; el.oninput = el.onchange = () => { if (el.type === 'checkbox') q[k] = el.checked; else q[k] = Math.max(0, +el.value || 0); if (k === 'vol') box.querySelector('[data-t=vol]').textContent = Math.round(q.vol * 100) + ' %'; }; }); });
  }
  // ---- Zeitleiste vergrößern / verkleinern
  // Bei Clips aus einem langen VOD ist nur das Fenster (4 Min vor, 1 Min nach dem Cursor) sichtbar und bearbeitbar
  const WL = () => (E.win ? E.win[0] : 0), WH = () => (E.win ? E.win[1] : E.dur);
  const zMin = () => (E.win ? E.dur / Math.max(1, E.win[1] - E.win[0]) : 1);
  const zMax = () => (E.win ? zMin() * 15 : 200); // im 5-Min-Fenster bis 15x hineinzoomen
  // Eigener Scrollbalken: bezieht sich nur auf den bearbeitbaren Bereich (5-Min-Fenster bzw. ganzes Video) und erscheint nur beim Hineinzoomen
  function zbUpd() { const zs = $('edZs'), zb = $('edZb'), th = $('edZt'); if (!zb || !E.dur) return; const sw = zs.scrollWidth, cw = zs.clientWidth, lo = (WL() / E.dur) * sw, span = Math.max(1, ((WH() - WL()) / E.dur) * sw), vis = Math.min(1, cw / span); zb.classList.toggle('hidden', vis > 0.995); th.style.width = vis * 100 + '%'; const mx = Math.max(0, span - cw); th.style.left = (mx ? Math.max(0, Math.min(1, (zs.scrollLeft - lo) / mx)) * (100 - vis * 100) : 0) + '%'; }
  (() => { let g = null; const zb = $('edZb'), th = $('edZt'); const mv = (e) => { const zs = $('edZs'), r = zb.getBoundingClientRect(), sw = zs.scrollWidth, cw = zs.clientWidth, lo = (WL() / E.dur) * sw, span = ((WH() - WL()) / E.dur) * sw, tw = th.offsetWidth; const pos = r.width - tw > 0 ? Math.max(0, Math.min(1, (e.clientX - r.left - g) / (r.width - tw))) : 0; zs.scrollLeft = lo + pos * Math.max(0, span - cw); zbUpd(); };
    zb.addEventListener('pointerdown', (e) => { const tr = th.getBoundingClientRect(); g = e.target === th ? e.clientX - tr.left : tr.width / 2; zb.setPointerCapture(e.pointerId); e.preventDefault(); mv(e); });
    zb.addEventListener('pointermove', (e) => { if (g != null && e.buttons) mv(e); }); zb.addEventListener('pointerup', () => { g = null; }); })();
  function clampScroll() { zbUpd(); edRuler(); if (!E.win || !E.dur) return; const zs = $('edZs'); const lo = (E.win[0] / E.dur) * zs.scrollWidth, hi = (E.win[1] / E.dur) * zs.scrollWidth - zs.clientWidth; const v = Math.max(lo, Math.min(Math.max(lo, hi), zs.scrollLeft)); if (Math.abs(v - zs.scrollLeft) > 0.5) { zs.scrollLeft = v; zbUpd(); } }
  function setZoom(z, ctr) { E.zoom = Math.max(zMin(), Math.min(zMax(), z)); $('edZin').style.width = (E.zoom * 100) + '%'; $('edZl').textContent = E.win ? '5-Min-Fenster ' + (Math.round((E.zoom / zMin()) * 10) / 10) + '×' : (Math.round(E.zoom * 10) / 10) + '×'; const zs = $('edZs'); const t = $('ev').currentTime; if (E.dur) { const c = ctr != null ? ctr : t; zs.scrollLeft = Math.max(0, (c / E.dur) * zs.scrollWidth - zs.clientWidth / 2); clampScroll(); } edDraw(); }
  $('edZp').onclick = () => setZoom(E.zoom * 2); $('edZm').onclick = () => setZoom(E.zoom / 2);
  $('edZs').addEventListener('scroll', clampScroll);
  $('edZs').addEventListener('wheel', (e) => { if (!e.ctrlKey) { if (e.shiftKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) { e.preventDefault(); $('edZs').scrollLeft += e.deltaX || e.deltaY; clampScroll(); } return; } e.preventDefault(); const zs = $('edZs'); const r = zs.getBoundingClientRect(); const fr = (zs.scrollLeft + e.clientX - r.left) / zs.scrollWidth; E.zoom = Math.max(zMin(), Math.min(zMax(), E.zoom * (e.deltaY < 0 ? 1.25 : 0.8))); $('edZin').style.width = (E.zoom * 100) + '%'; $('edZl').textContent = E.win ? '5-Min-Fenster ' + (Math.round((E.zoom / zMin()) * 10) / 10) + '×' : (Math.round(E.zoom * 10) / 10) + '×'; zs.scrollLeft = fr * zs.scrollWidth - (e.clientX - r.left); clampScroll(); edDraw(); }, { passive: false });
  // ---- Vorlagen
  let TPL = []; let TPLok = false;
  async function loadTpls() { const r = await api('tpl'); TPL = (r && r.list) || []; TPLok = true; if (E.side === 'tpl') renderTpl(); if (E.open) tplDefault(E.mode); }
  const saveTpls = () => apiPost('tpl', { list: TPL });
  function snap() { return { mode: E.mode, crop: JSON.parse(JSON.stringify(E.crop)), layers: JSON.parse(JSON.stringify(E.layers.map((L) => Object.assign({}, L, { a: null, b: null })))), cap: JSON.parse(JSON.stringify(E.cap.st)) }; }
  // Vorlage in ein Format laden (auch wenn gerade das andere angezeigt wird)
  function applyInto(m, T) { const old = E.mode; E.mode = m; if (T.crop) { E.crop = JSON.parse(JSON.stringify(T.crop)); fixCrop(); } E.layers = (T.layers || []).map((L) => Object.assign({}, L, { id: uid() })); if (T.cap) E.cap.st = Object.assign(capDef(), T.cap); E.layers.forEach((L) => loadFont(L.font)); loadFont(E.cap.st.font); E.mode = old; E.init[m] = true; E.tplDone[m] = true; }
  function applyTpl(T) { if (!T) return; const m = T.mode || E.mode; if (m !== E.mode) setMode(m); applyInto(m, T); updLay(); E.lsel = null; renderSide(); edDraw(); setTimeout(layout, 30); }
  function tplDefault(m) { m = m || E.mode; if (!E.open || !E.dur || !TPLok || E.tplDone[m]) return; E.tplDone[m] = true; const T = TPL.find((x) => x.def === m); if (!T) return; applyInto(m, T); if (m === E.mode) { updLay(); E.lsel = null; renderSide(); edDraw(); setTimeout(layout, 30); toast('Vorlage „' + T.name + '“ angewendet'); } }
  // Format zum ersten Mal benutzt: Standard-Vorlage laden, sonst Ebenen und Stil vom anderen Format übernehmen
  function ensureMode(m) { if (!E.init[m]) { E.init[m] = true; const o = m === 'h' ? 'v' : 'h'; if (E.init[o] && !TPL.some((x) => x.def === m)) { E.LM[m] = E.LM[o].map((L) => Object.assign(JSON.parse(JSON.stringify(L)), { id: uid() })); E.cap.S[m] = JSON.parse(JSON.stringify(E.cap.S[o])); } } tplDefault(m); }
  function renderTpl() {
    const P = $('pTpl'); P.innerHTML = '<div class="r" style="display:flex;gap:6px"><input class="in" id="tplName" placeholder="Name, z. B. Gaming 9:16" style="flex:1"><button class="btn pri" id="tplSave">Speichern</button></div><small style="color:#a49fcf;line-height:1.5">Speichert Format, Ausschnitte, Ebenen (Texte, Bilder) und den Untertitel-Stil. Mit ★ wird eine Vorlage automatisch geladen, wenn du das Format wählst.</small>' +
      TPL.map((T, i) => '<div class="lay"><div class="r"><b style="color:#fff;flex:1">' + esc(T.name) + '</b><span>' + (T.mode === 'v' ? '9:16' : '16:9') + '</span></div><div class="r"><button class="btn pri" data-l="' + i + '" style="padding:3px 9px">Laden</button><button class="btn" data-d="' + i + '" style="padding:3px 9px" title="Beim Öffnen dieses Formats automatisch laden">' + (T.def ? '★ Standard' : '☆ Standard') + '</button><button class="btn" data-u="' + i + '" style="padding:3px 9px" title="Mit dem aktuellen Stand überschreiben">⟳</button><button class="btn" data-x="' + i + '" style="padding:3px 9px">🗑</button></div></div>').join('') + (TPL.length ? '' : '<small style="color:#6f6a9c">Noch keine Vorlagen.</small>');
    $('tplSave').onclick = () => { const n = $('tplName').value.trim() || ((E.mode === 'v' ? '9:16' : '16:9') + ' Vorlage ' + (TPL.length + 1)); TPL.push(Object.assign({ name: n }, snap())); saveTpls(); renderTpl(); toast('Vorlage gespeichert'); };
    P.querySelectorAll('[data-l]').forEach((b) => { b.onclick = () => applyTpl(TPL[+b.dataset.l]); });
    P.querySelectorAll('[data-u]').forEach((b) => { b.onclick = () => { const T = TPL[+b.dataset.u]; Object.assign(T, snap()); saveTpls(); toast('Vorlage aktualisiert'); renderTpl(); }; });
    P.querySelectorAll('[data-x]').forEach((b) => { b.onclick = () => { TPL.splice(+b.dataset.x, 1); saveTpls(); renderTpl(); }; });
    P.querySelectorAll('[data-d]').forEach((b) => { b.onclick = () => { const T = TPL[+b.dataset.d]; const on = !T.def; TPL.forEach((x) => { if (x.mode === T.mode) delete x.def; }); if (on) T.def = T.mode; saveTpls(); renderTpl(); }; });
  }
  // ---- Zeitleiste: ziehen, Schnitte
  const edT = (e) => { const r = $('edTl').getBoundingClientRect(); return Math.max(WL(), Math.min(WH(), ((e.clientX - r.left) / r.width) * E.dur)); };
  (() => { let drag = null, mv0 = null;
    $('edTl').addEventListener('pointerdown', (e) => { if (!E.dur) return; const h = e.target.id === 'edHL' ? 'a' : e.target.id === 'edHR' ? 'b' : ''; if (h) { drag = h; $('edTl').setPointerCapture(e.pointerId); e.preventDefault(); return; } E.selKind = 'seg'; const sg = e.target.closest('.esg'); if (sg) E.sel = +sg.dataset.i; $('ev').currentTime = edT(e); drag = sg ? 'mv' : 'p'; mv0 = { t: edT(e), x: e.clientX, a: E.a, b: E.b, moved: false }; $('edTl').setPointerCapture(e.pointerId); edDraw(); });
    $('edTl').addEventListener('pointermove', (e) => { if (!drag) return; if (drag === 'mv') { if (!mv0.moved && Math.abs(e.clientX - mv0.x) < 5) return; mv0.moved = true; const len = mv0.b - mv0.a; const na = Math.max(WL(), Math.min(WH() - len, mv0.a + edT(e) - mv0.t)); const ka = E.a.toFixed(2), was = E.off[ka]; E.a = na; E.b = na + len; if (was && ka !== na.toFixed(2)) { delete E.off[ka]; E.off[na.toFixed(2)] = true; } edDraw(); return; } const t = edT(e); if (drag === 'a') { E.a = Math.max(WL(), Math.min(t, E.b - 0.5)); $('ev').currentTime = E.a; } else if (drag === 'b') { E.b = Math.min(WH(), Math.max(t, E.a + 0.5)); $('ev').currentTime = E.b; } else $('ev').currentTime = t; edDraw(); });
    $('edTl').addEventListener('pointerup', () => { if (drag === 'mv' && mv0 && mv0.moved) $('ev').currentTime = E.a; drag = null; mv0 = null; });
  })();
  // Spuren: Balken verschieben, Enden ziehen = kürzer/länger (Ebenen, Untertitel, Sounds)
  (() => { let d = null; const box = $('edLanes'); const lt = (e) => { const r = box.getBoundingClientRect(); return Math.max(0, Math.min(E.dur, ((e.clientX - r.left) / r.width) * E.dur)); };
    const find = (bar) => { if (bar.dataset.id) { const L = E.layers.find((q) => q.id === bar.dataset.id); return L && { t: 'lay', o: L, w: layWin(L) }; } if (bar.dataset.cap != null) { const l = E.cap.lines[+bar.dataset.cap]; return l && { t: 'cap', o: l, i: +bar.dataset.cap, w: [l.a, l.b] }; } if (bar.dataset.sid) { const q = E.snds.find((x) => x.id === bar.dataset.sid); return q && { t: 'snd', o: q, w: [q.a, q.a + q.len] }; } return null; };
    box.addEventListener('pointerdown', (e) => { if (!E.dur) return; const bar = e.target.closest('.ebar'); const t = lt(e); if (!bar) { $('ev').currentTime = t; return; } const it = find(bar); if (!it) return; d = { it: it, k: e.target.classList.contains('l') ? 'l' : e.target.classList.contains('r') ? 'r' : 'm', t0: t, a0: it.w[0], b0: it.w[1], moved: false, off0: it.t === 'snd' ? it.o.off : 0 };
      E.selKind = it.t; if (it.t === 'cap') E.capSel = it.i; if (it.t === 'lay') { E.lsel = it.o.id; renderSide(); } else if (it.t === 'snd') { E.lsel = it.o.id; if (E.side !== 'snd') setSide('snd'); else renderSide(); }
      box.setPointerCapture(e.pointerId); e.preventDefault(); edDraw(); });
    box.addEventListener('pointermove', (e) => { if (!d) return; const dt = lt(e) - d.t0; if (Math.abs(dt) > 0.02) d.moved = true; const it = d.it; const v = $('ev'); let a = d.a0, b = d.b0; let lo = E.a, hi = E.b;
      let sn = []; if (it.t === 'cap') { const lm = capLim(it.o, d.a0, d.b0); lo = lm[0]; hi = lm[1]; sn = E.cap.lines.filter((q) => q !== it.o).flatMap((q) => [q.a, q.b]); const r = box.getBoundingClientRect(); d.snap = 10 / Math.max(1, r.width) * E.dur; }
      const snapTo = (x) => { let best = x, bd = d.snap || 0; sn.forEach((p) => { const dd = Math.abs(p - x); if (dd < bd) { bd = dd; best = p; } }); return best; };
      if (d.k === 'm') { const len = d.b0 - d.a0; a = Math.max(lo, Math.min(Math.max(lo, hi - len), d.a0 + dt)); if (it.t === 'cap') { const sa = snapTo(a), sb = snapTo(a + len); if (sa !== a) a = sa; else if (sb !== a + len) a = sb - len; a = Math.max(lo, Math.min(Math.max(lo, hi - len), a)); } b = a + len; }
      else if (d.k === 'l') { a = Math.max(lo, Math.min(d.b0 - 0.2, d.a0 + dt)); if (it.t === 'cap') a = Math.max(lo, Math.min(d.b0 - 0.05, snapTo(a))); if (it.t === 'snd') a = Math.max(a, d.a0 - d.off0); v.currentTime = a; }
      else { b = Math.min(hi, Math.max(d.a0 + 0.2, d.b0 + dt)); if (it.t === 'cap') b = Math.min(hi, Math.max(d.a0 + 0.05, snapTo(b))); if (it.t === 'snd') b = Math.min(b, d.a0 + it.o.fdur - d.off0); v.currentTime = Math.max(a, b - 0.02); }
      if (it.t === 'lay') { it.o.a = a; it.o.b = b; } else if (it.t === 'cap') capRetime(it.o, a, b); else { const q = it.o; if (d.k === 'l') q.off = d.off0 + (a - d.a0); q.a = a; q.len = b - a; }
      edDraw(); });
    const up = () => { if (!d) return; const it = d.it; if (it.t === 'lay') { const L = it.o; if (L.a != null && L.a <= E.a + 0.05) L.a = null; if (L.b != null && L.b >= E.b - 0.05) L.b = null; renderSide(); } else if (it.t === 'cap') { if (!d.moved) openCapRow(it.i); else { it.o.own = true; E.capSel = it.i; if (E.side === 'cap') renderSide(); } } else if (E.side === 'snd') renderSide(); d = null; edDraw(); };
    box.addEventListener('pointerup', up); box.addEventListener('pointercancel', up);
  })();
  $('edPlay').onclick = () => { const v = $('ev'); if (!v.paused) { v.pause(); return; }
    // Nach Änderung des Bereichs (oder wenn der Cursor außerhalb steht) beginnt die Vorschau immer am Anfangsmarker
    const chg = E.pa !== E.a || E.pb !== E.b; E.pa = E.a; E.pb = E.b; let started = false; const go = () => { if (started) return; started = true; v.play().catch((e) => toast('Abspielen ging nicht' + (e && e.name ? ' (' + e.name + ')' : ''))); };
    if (chg || v.currentTime >= E.b - 0.05 || v.currentTime < E.a - 0.05) { v.addEventListener('seeked', go, { once: true }); v.currentTime = E.a; setTimeout(go, 800); } else go(); };
  $('edIn').onclick = () => { E.a = Math.max(WL(), Math.min($('ev').currentTime, E.b - 0.5)); edDraw(); };
  $('edOut').onclick = () => { E.b = Math.min(WH(), Math.max($('ev').currentTime, E.a + 0.5)); edDraw(); };
  $('edCut').onclick = () => { const t = $('ev').currentTime; if (t <= E.a + 0.05 || t >= E.b - 0.05) { toast('Schnitt nur zwischen Anfang und Ende'); return; } if (!E.cuts.some((c) => Math.abs(c - t) < 0.05)) E.cuts.push(t); const segs = edSegs(); E.sel = segs.findIndex((x) => Math.abs(x.a - t) < 0.06); edDraw(); };
  $('edDel').onclick = () => { const segs = edSegs(); const x = segs[E.sel]; if (!x) return; const k = x.a.toFixed(2); if (E.off[k]) delete E.off[k]; else { if (segs.filter((y) => y.keep).length <= 1 && x.keep) { toast('Mindestens ein Stück muss bleiben'); return; } E.off[k] = 1; } edDraw(); };
  // ---- Rückgängig / Wiederholen im Schnitt-Fenster (Bereich, Schnitte, Ebenen, Untertitel, Sounds, 9:16-Ausschnitt)
  const CROPKEY = 'bl0kz.ccCrop'; const H = { u: [], r: [], last: '', t: 0, busy: false };
  const hState = () => JSON.stringify({ a: E.a, b: E.b, cuts: E.cuts, off: E.off, mode: E.mode, crop: E.crop, LM: E.LM, cl: E.cap.lines, cS: E.cap.S, snds: E.snds, duck: E.duck });
  function hBtn() { const u = $('edUndo'), r = $('edRedo'); if (u) u.disabled = !H.u.length; if (r) r.disabled = !H.r.length; }
  function hCommit() { clearTimeout(H.t); H.t = 0; if (!E.open || H.busy || !E.dur) return; let sg; try { sg = hState(); } catch (e) { return; } if (!H.last) { H.last = sg; return; } if (sg === H.last) return; H.u.push(H.last); if (H.u.length > 150) H.u.shift(); H.r = []; H.last = sg; try { localStorage.setItem(CROPKEY, JSON.stringify(E.crop)); } catch (e) {} hBtn(); }
  function hSched() { if (H.busy || !E.open) return; clearTimeout(H.t); H.t = setTimeout(hCommit, 350); }
  function hApply(sg) { const T = JSON.parse(sg); H.busy = true; try { E.a = T.a; E.b = T.b; E.cuts = T.cuts; E.off = T.off; E.crop = T.crop; E.LM = T.LM; E.cap.lines = T.cl; E.cap.S = T.cS; E.snds = T.snds; E.duck = T.duck; E.sel = -1; E.lsel = null; E.capSel = -1; Object.keys(E.auds || {}).forEach((k) => { if (!E.snds.some((q) => q.id === k)) { try { E.auds[k].pause(); } catch (e) {} delete E.auds[k]; } }); fixCrop(); if (T.mode !== E.mode) setMode(T.mode); else updLay(); renderSide(); edDraw(); setTimeout(layout, 20); H.last = sg; try { localStorage.setItem(CROPKEY, JSON.stringify(E.crop)); } catch (e) {} } finally { H.busy = false; } hBtn(); }
  function hUndo() { hCommit(); if (!H.u.length) return; H.r.push(H.last); hApply(H.u.pop()); }
  function hRedo() { hCommit(); if (!H.r.length) return; H.u.push(H.last); hApply(H.r.pop()); }
  $('edUndo').onclick = hUndo; $('edRedo').onclick = hRedo;
  document.addEventListener('keydown', (e) => { if (!E.open || !(e.ctrlKey || e.metaKey) || e.target.closest('input,textarea,select')) return; const k = e.key.toLowerCase(); if (k === 'z' && !e.shiftKey) hUndo(); else if (k === 'y' || (k === 'z' && e.shiftKey)) hRedo(); else return; e.preventDefault(); e.stopImmediatePropagation(); }, true);
  $('edX').onclick = $('edCancel').onclick = edClose;
  // ---- Export: Ebenen und Untertitel als Bilder in voller Größe, ffmpeg legt sie zu den richtigen Zeiten darüber
  async function pngOf(drawFn) { const [W, H] = outWH(); const c = document.createElement('canvas'); c.width = W; c.height = H; const ctx = c.getContext('2d'); drawFn(ctx, W, H); return c.toDataURL('image/png'); }
  // Export-Auswahl: 16:9, 9:16 oder beide
  const expLabel = () => (E.fmt === 'hv' ? '⬇ Beide exportieren' : E.fmt === 'v' ? '⬇ 9:16 exportieren' : '⬇ 16:9 exportieren');
  function setFmt(f) { E.fmt = f; $('edFmt').querySelectorAll('button').forEach((b) => b.classList.toggle('on', b.dataset.f === f)); $('edExport').textContent = expLabel(); }
  $('edFmt').querySelectorAll('button').forEach((b) => { b.onclick = () => setFmt(b.dataset.f); });
  // Sounds für den Export: Startzeit im Ergebnis (nach den Schnitten), Ausschnitt, Lautstärke, Ein-/Ausblenden, Absenken
  function soundList() { const kept = edSegs().filter((x) => x.keep); return E.snds.map((q) => { const win = outWin(q.a, q.a + q.len); if (!win.length) return null; const sg = kept.find((x) => Math.min(q.a + q.len, x.b) > Math.max(q.a, x.a) + 0.01); const s0 = sg ? Math.max(q.a, sg.a) : q.a; const len = win.reduce((t, w) => t + (w[1] - w[0]), 0);
    return { path: q.path, at: win[0][0], off: Math.max(0, q.off + (s0 - q.a)), len: len, vol: q.vol, fi: q.fi, fo: q.fo, dk: !!q.dk, dko: !!q.dko }; }).filter(Boolean); }
  async function exportOne(m, segs, title, btn, tag) {
    ensureMode(m); const old = E.mode; E.busy = true; E.mode = m; const ov = [];
    try {
      await Promise.all(E.layers.filter((L) => L.font).map((L) => loadFont(L.font)).concat([loadFont(E.cap.st.font)])); await document.fonts.ready; const jobs = [];
      E.layers.forEach((L) => { const win = outWin(L.a == null ? -1 : L.a, L.b == null ? 1e9 : L.b); if (win.length) jobs.push({ draw: (ctx, W, H) => drawLayer(ctx, L, W, H), win: win, an: (L.ain && L.ain !== 'none') || (L.aout && L.aout !== 'none') ? { s: win[0][0], e: win[win.length - 1][1], ain: L.ain || 'none', aout: L.aout || 'none', fi: +L.fi || 0.4, fo: +L.fo || 0.4 } : null }); });
      E.cap.lines.forEach((l) => { if (E.cap.st.mode === 'word' && (l.words || []).length > 1) l.words.forEach((w, k) => { const a = k ? w.t0 : l.a, b = k < l.words.length - 1 ? l.words[k + 1].t0 : l.b; const win = outWin(a, b); if (win.length) jobs.push({ draw: (ctx, W, H) => drawCap(ctx, l, W, H, k), win: win }); }); else { const win = outWin(l.a, l.b); if (win.length) jobs.push({ draw: (ctx, W, H) => drawCap(ctx, l, W, H, null), win: win }); } });
      for (let i = 0; i < jobs.length; i++) { btn.textContent = tag + 'Ebenen vorbereiten ' + (i + 1) + '/' + jobs.length; const data = await pngOf(jobs[i].draw); const r = await apiPost('asset', { sub: '.tmp', name: 'ov-' + Date.now() + '-' + m + i + '.png', data: data }); if (r.error) throw new Error(r.error); ov.push({ path: r.path, win: jobs[i].win, an: jobs[i].an || null }); }
    } finally { E.mode = old; E.busy = false; }
    const r = await apiPost('export', { src: E.file, segs: segs, title: title + (m === 'v' ? ' (9x16)' : ''), dir: S.cur.name, from: E.from, mode: m, crop: m === 'v' ? E.crop : null, srcW: E.sw, srcH: E.sh, overlays: ov, sounds: soundList(), duck: E.duck });
    if (r && r.error) throw new Error(r.error);
    for (let i = 0; i < 7200; i++) { await new Promise((ok) => setTimeout(ok, 800)); const j = await api('job', { id: r.job }); btn.textContent = tag + 'Exportiert … ' + Math.round((j.prog || 0) * 100) + ' %'; if (j.done) { if (j.error) throw new Error(j.error.slice(0, 200)); try { if (E.t0ms != null && segs.length && j.file) { const info = { file: String(j.file).split(/[\\/]/).pop(), title: title, mode: m, src: String(E.file).split(/[\\/]/).pop(), a: Math.round(E.t0ms + segs[0][0] * 1000), b: Math.round(E.t0ms + segs[segs.length - 1][1] * 1000) }; await apiPost('asset', { sub: 'Exporte', name: 'exp-' + Date.now() + '-' + m + '.json', dir: S.cur.name, data: 'data:application/json;base64,' + btoa(unescape(encodeURIComponent(JSON.stringify(info)))) }); } } catch (e) {}
        try { if (E.cap.lines.length && j.file) { const dbg = { exportFile: String(j.file).split(/[\\/]/).pop(), clipTitle: E.title, exportTitle: title, source: String(E.file).split(/[\\/]/).pop(), format: m, area: { a: E.a, b: E.b }, cuts: E.cuts, removed: E.off, generated: { a: E.cap.genA, b: E.cap.genB, info: E.cap.meta }, whisperRaw: E.cap.raw, lines: E.cap.lines.map((l) => ({ a: +l.a.toFixed(3), b: +l.b.toFixed(3), text: l.text, own: !!l.own, words: (l.words || []).map((w) => ({ w: w.w, t0: +w.t0.toFixed(3), t1: +w.t1.toFixed(3) })) })) }; await apiPost('asset', { sub: 'Exporte', name: String(j.file).split(/[\\/]/).pop().replace(/\.mp4$/i, '') + '.untertitel.json', dir: S.cur.name, data: 'data:application/json;base64,' + btoa(unescape(encodeURIComponent(JSON.stringify(dbg, null, 1)))) }); } } catch (e) {}
        return j.file || ''; } }
    throw new Error('dauert zu lange');
  }
  // ---------------------------------------------------------------- Export-Fenster (Vorschau + Social-Media-Texte)
  const XP = { items: [], on: {}, d: { t: '', d: '' } };
  const XPS = {
    ig: { name: 'Instagram', max: 2200, fmt: 'v', svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r="1" fill="currentColor"/></svg>' },
    yt: { name: 'YouTube', max: 5000, fmt: 'h', svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="2.5" y="5.5" width="19" height="13" rx="4"/><path d="M10 9l5 3-5 3z" fill="currentColor"/></svg>' },
    tt: { name: 'TikTok', max: 4000, fmt: 'v', svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5"/><path d="M14 3c.4 2.6 2.2 4.4 5 4.6"/></svg>' }
  };
  function xpFile() { return XP.items[0]; }
  // Vorschau: je Format ein Video (bei beiden nebeneinander). Abspielen, Pause und Springen laufen gemeinsam; nur das erste Video hat Ton
  function xpShow() {
    const box = $('xpVids'); box.innerHTML = XP.items.map((x, k) => '<figure><figcaption>' + (x.mode === 'v' ? '9:16' : '16:9') + '</figcaption><video data-xk="' + k + '" controls preload="metadata"' + (k ? ' muted' : '') + ' src="' + esc(furl(x.file)) + '"></video></figure>').join('');
    const nm = XP.items.map((x) => '„' + String(x.file).split(/[\\/]/).pop() + '“'); $('xpHead').textContent = nm.length > 1 ? nm.join(' und ') + ' wurden exportiert!' : nm[0] + ' wurde exportiert!';
    const vs = [...box.querySelectorAll('video')]; let lock = false; const others = (v) => vs.filter((o) => o !== v);
    const sync = (fn) => { if (lock) return; lock = true; try { fn(); } finally { setTimeout(() => { lock = false; }, 60); } };
    vs.forEach((v, k) => { v.muted = k > 0; if (vs.length < 2) return;
      v.addEventListener('play', () => sync(() => others(v).forEach((o) => { o.currentTime = v.currentTime; o.play().catch(() => {}); })));
      v.addEventListener('pause', () => sync(() => others(v).forEach((o) => o.pause())));
      v.addEventListener('seeked', () => sync(() => others(v).forEach((o) => { if (Math.abs(o.currentTime - v.currentTime) > 0.25) o.currentTime = v.currentTime; })));
      v.addEventListener('ended', () => sync(() => others(v).forEach((o) => o.pause()))); });
  }
  function xpOn() { return Object.keys(XPS).filter((k) => XP.on[k]); }
  function xpUpd() {
    const on = xpOn(); const up = $('xpUp'); up.textContent = '⬆ ' + (on.length === 1 ? 'Auf ' + XPS[on[0]].name + ' hochladen' : 'Auf Plattformen hochladen'); up.disabled = !on.length; up.style.opacity = on.length ? '1' : '.5';
    const lim = on.length ? Math.min(...on.map((k) => XPS[k].max)) : 5000; const who = on.length ? on.filter((k) => XPS[k].max === lim).map((k) => XPS[k].name).join('/') : '';
    const d = $('xpD'), n = $('xpDN'); n.textContent = d.value.length + ' / ' + lim + (who ? ' (' + who + ')' : ''); n.classList.toggle('full', d.value.length > lim);
    const yt = !!XP.on.yt; $('xpT').style.opacity = yt ? '1' : '.45'; $('xpTL').style.opacity = yt ? '1' : '.45'; $('xpTL').textContent = 'Titel (YouTube)';
    try { localStorage.setItem('bl0kz.ccSocial', JSON.stringify(XP.on)); } catch (e) {}
  }
  function xpForm() {
    $('xpTabs').innerHTML = Object.keys(XPS).map((k) => '<button type="button" data-xt="' + k + '" class="' + (XP.on[k] ? 'on' : '') + '" title="Auf ' + XPS[k].name + ' hochladen, wenn angehakt">' + XPS[k].svg + '<span class="nm">' + XPS[k].name + '</span><input type="checkbox"' + (XP.on[k] ? ' checked' : '') + '></button>').join('');
    $('xpTabs').querySelectorAll('[data-xt]').forEach((b) => { const k = b.dataset.xt, cb = b.querySelector('input'); const set = (v) => { XP.on[k] = v; cb.checked = v; b.classList.toggle('on', v); xpUpd(); }; cb.onclick = (e) => { e.stopPropagation(); set(cb.checked); }; b.onclick = () => set(!XP.on[k]); });
    $('xpPanel').innerHTML = '<label id="xpTL" for="xpT">Titel (YouTube)</label><input class="in" id="xpT" maxlength="100"><span class="cnt" id="xpTN"></span><label for="xpD">Beschreibung</label><textarea class="in" id="xpD"></textarea><span class="cnt" id="xpDN"></span>';
    const t = $('xpT'), d = $('xpD'); t.value = XP.d.t; d.value = XP.d.d;
    const ut = () => { XP.d.t = t.value; $('xpTN').textContent = t.value.length + ' / 100'; $('xpTN').classList.toggle('full', t.value.length >= 100); };
    t.oninput = ut; ut(); d.oninput = () => { XP.d.d = d.value; xpUpd(); }; xpUpd();
    $('xpUp').onclick = () => { const on = xpOn(); if (!on.length) return; toast('Hochladen geht noch nicht – kommt später (Einstellungen › Social Media). Ausgewählt: ' + on.map((k) => XPS[k].name).join(', ')); };
  }
  function xpOpen(items, title) { XP.items = items; XP.d = { t: title || '', d: '' }; XP.on = { ig: true, yt: true, tt: true }; try { const o = JSON.parse(localStorage.getItem('bl0kz.ccSocial') || 'null'); if (o) XP.on = { ig: !!o.ig, yt: !!o.yt, tt: !!o.tt }; } catch (e) {} $('xp').classList.remove('hidden'); xpShow(); xpForm(); }
  window.__ccXp = (a, b) => xpOpen(a, b);
  function xpClose() { $('xpVids').querySelectorAll('video').forEach((v) => { try { v.pause(); } catch (e) {} v.removeAttribute('src'); v.load(); }); $('xpVids').innerHTML = ''; $('xp').classList.add('hidden'); }
  $('xpDone').onclick = xpClose; $('xp').addEventListener('mousedown', (e) => { if (e.target === $('xp')) xpClose(); });
  $('xpDir').onclick = async () => { const f = xpFile(); if (!f) return; const r = await api('reveal', { p: f.file }); if (r && r.error) toast(r.error); };
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !$('xp').classList.contains('hidden') && !e.target.closest('input,textarea')) { e.stopImmediatePropagation(); xpClose(); } }, true);
  $('edExport').onclick = async () => {
    const segs = edSegs().filter((x) => x.keep).map((x) => [x.a, x.b]); if (!segs.length) { toast('Nichts zum Exportieren'); return; }
    const title = $('edTitle').value.trim() || E.title; const btn = $('edExport'); btn.disabled = true; $('ev').pause();
    const modes = E.fmt === 'hv' ? ['h', 'v'] : [E.fmt || E.mode]; const files = [];
    try {
      for (let i = 0; i < modes.length; i++) files.push(await exportOne(modes[i], segs, title, btn, modes.length > 1 ? (modes[i] === 'v' ? '9:16 · ' : '16:9 · ') : ''));
      btn.disabled = false; btn.textContent = expLabel(); const ret = E.ret || { ms: nowMs(), tab: S.tab }; edClose(); const items = files.map((f, i) => ({ file: f, mode: modes[i] })).filter((x) => x.file); await select(S.cur, ret.ms); if (ret.tab === 'clips') setTab('clips'); if (items.length) xpOpen(items, title); else toast('Fertig (Ordner „Exporte“)'); return;
    } catch (e) { toast('Export ging nicht: ' + (e && e.message || e)); }
    btn.disabled = false; btn.textContent = expLabel();
  };
  document.addEventListener('keydown', (e) => { if (!E.open) return; if (e.target.closest('input,select,textarea')) { if (e.key === 'Escape') e.target.blur(); e.stopImmediatePropagation(); return; } const v = $('ev'); if (e.key === 'Escape') edClose(); else if (e.code === 'Space') { e.preventDefault(); $('edPlay').click(); } else if (e.key === 's' || e.key === 'S') $('edCut').click(); else if (e.key === 'i' || e.key === 'I') $('edIn').click(); else if (e.key === 'o' || e.key === 'O') $('edOut').click(); else if (e.key === 'Delete' || e.key === 'Backspace') { const k = E.selKind; if (k === 'lay' && E.lsel && E.layers.some((q) => q.id === E.lsel)) { E.layers = E.layers.filter((q) => q.id !== E.lsel); E.lsel = null; E.selKind = ''; renderSide(); edDraw(); } else if (k === 'snd' && E.lsel && E.snds.some((q) => q.id === E.lsel)) { const au = E.auds[E.lsel]; if (au) { au.pause(); delete E.auds[E.lsel]; } E.snds = E.snds.filter((q) => q.id !== E.lsel); E.lsel = null; E.selKind = ''; renderSide(); edDraw(); } else if (k === 'cap' && E.capSel >= 0 && E.cap.lines[E.capSel]) { E.cap.lines.splice(E.capSel, 1); E.capSel = -1; E.selKind = ''; renderSide(); edDraw(); } else $('edDel').click(); } else if (e.code === 'ArrowLeft') v.currentTime = Math.max(0, v.currentTime - (e.shiftKey ? 1 : 0.1)); else if (e.code === 'ArrowRight') v.currentTime = Math.min(E.dur, v.currentTime + (e.shiftKey ? 1 : 0.1)); else return; e.stopImmediatePropagation(); }, true);

  // ---------------------------------------------------------------- Twitch-Clip-Fenster (ohne eigenes VOD)
  // Bereich im Twitch-VOD wählen (5–60 s) → Twitch-Clip erstellen → herunterladen → im Schnitt-Fenster öffnen
  const T = { open: false }; window.__ccT = T; T.openAt = (...x) => tcOpen(...x);
  const fmtT = (sec) => Math.floor(sec / 3600) + 'h' + (Math.floor(sec / 60) % 60) + 'm' + Math.floor(sec % 60) + 's';
  function tcOpen(endSec, len, title) {
    if (!S.tw || !S.tw.id) { toast('Kein Twitch-VOD'); return; } if (S.P) S.P.pause();
    const D = S.tw.dur || (S.P && S.P.dur()) || 0; len = Math.min(60, Math.max(5, len || 30));
    T.b = Math.max(len, endSec || 0); if (D) T.b = Math.min(T.b, D); T.a = Math.max(0, T.b - len); T.D = D; tcWin(T.a - 60);
    if (!S.P || !S.P.tw) { toast('Erst das Twitch-VOD abspielen'); return; } Object.assign(T, { open: true, ready: false, cur: T.a, P: null, busy: false }); $('tcTitle').value = title || 'Clip'; $('tcBusy').classList.add('hidden'); $('tc').classList.remove('hidden'); document.body.classList.add('tcmode'); $('tcPlay').textContent = '▶'; tcDraw();
    // kein zweiter Twitch-Player (der hinterließ unter Windows ein Standbild) – die Leiste steuert den normalen Player
    const P0 = S.P; T.P = { pause: () => P0.pause(), play: () => P0.play(), seek: (x) => P0.seek(x), getCurrentTime: () => P0.cur(), isPaused: () => P0.paused() }; T.ready = true; tcSeek(T.a);
    cancelAnimationFrame(T.raf); const loop = () => { if (!T.open) return; tcTick(); T.raf = requestAnimationFrame(loop); }; T.raf = requestAnimationFrame(loop);
  }
  function tcClose() { document.body.classList.remove('tcmode'); T.open = false; cancelAnimationFrame(T.raf); try { if (T.P) T.P.pause(); } catch (e) {} T.P = null; $('tc').classList.add('hidden'); }
  // Sichtbares Zeitfenster: 3 Minuten, mit „früher/später“ verschiebbar
  function tcWin(w0) { const W = 180; T.w0 = Math.max(0, w0); if (T.D) T.w0 = Math.max(0, Math.min(T.w0, T.D - W)); T.w1 = T.D ? Math.min(T.D, T.w0 + W) : T.w0 + W; }
  const TX = (t) => ((t - T.w0) / (T.w1 - T.w0)) * 100;
  const tcPlaying = () => { try { return T.P && !T.P.isPaused(); } catch (e) { return false; } };
  const tcSeek = (t) => { T.cur = t; try { if (T.P) T.P.seek(Math.max(0, t)); } catch (e) {} };
  function tcDraw() {
    { const el = $('tcRul'); if (el) { const W = Math.max(200, $('tcTl').offsetWidth || 600), pps = W / Math.max(1, T.w1 - T.w0); const f = (sec) => { const a = Math.abs(Math.round(sec)), h = Math.floor(a / 3600), m = Math.floor((a % 3600) / 60), q = a % 60; return (h ? h + ':' + String(m).padStart(2, '0') : m) + ':' + String(q).padStart(2, '0'); }; el.innerHTML = rulerTicks(T.w0, T.w1, pps, (t) => '<b>' + f(t) + '</b>', (t) => TX(t)); } }
    $('tcM1').style.cssText = 'left:0;width:' + Math.max(0, TX(T.a)) + '%'; $('tcM2').style.cssText = 'left:' + Math.min(100, TX(T.b)) + '%;right:0';
    $('tcSel').style.left = TX(T.a) + '%'; $('tcSel').style.width = (TX(T.b) - TX(T.a)) + '%'; $('tcLen').textContent = Math.round(T.b - T.a) + ' s';
    $('tcHL').style.left = TX(T.a) + '%'; $('tcHR').style.left = TX(T.b) + '%'; $('tcHL').style.display = T.a >= T.w0 && T.a <= T.w1 ? '' : 'none'; $('tcHR').style.display = T.b >= T.w0 && T.b <= T.w1 ? '' : 'none';
    $('tcW').textContent = hms(T.w0) + ' – ' + hms(T.w1);
    const n = Math.round(T.b - T.a); $('tcInfo').textContent = 'Clip ' + hms(T.a) + ' – ' + hms(T.b) + ' · ' + n + ' Sekunden' + (S.tw && S.tw.t0 ? ' · ' + clock(S.tw.t0 + T.a * 1000) + ' Uhr' : '') + ' · Twitch-Clips: 5–60 Sekunden';
    $('tcGo').disabled = T.busy || n < 5 || n > 60;
  }
  function tcTick() { if (T.P && T.ready) { try { T.cur = T.P.getCurrentTime() || T.cur; } catch (e) {} } if (tcPlaying() && T.cur >= T.b - 0.15) { try { T.P.pause(); } catch (e) {} } $('tcPlay').textContent = tcPlaying() ? '❚❚' : '▶'; const x = TX(T.cur); $('tcHd').style.display = x >= 0 && x <= 100 ? '' : 'none'; $('tcHd').style.left = 'calc(' + x + '% - 1px)'; $('tcTime').textContent = hms(T.cur) + ' · Auswahl ' + Math.round(T.b - T.a) + ' s'; }
  $('tcPlay').onclick = () => { if (!T.P) return; if (tcPlaying()) { T.P.pause(); return; } if (T.cur < T.a - 0.3 || T.cur >= T.b - 0.3) tcSeek(T.a); try { T.P.play(); } catch (e) {} };
  $('tcIn').onclick = () => { T.a = Math.max(T.w0, Math.min(T.cur, T.b - 5)); if (T.b - T.a > 60) T.b = T.a + 60; tcDraw(); };
  $('tcOut').onclick = () => { T.b = Math.max(T.cur, T.a + 5); if (T.D) T.b = Math.min(T.b, T.D); T.b = Math.min(T.b, T.w1); if (T.b - T.a > 60) T.a = T.b - 60; tcDraw(); };
  $('tcPrev').onclick = () => { tcWin(Math.max(T.w0 - 120, T.b - 180)); tcDraw(); }; $('tcNext').onclick = () => { tcWin(Math.min(T.w0 + 120, T.a)); tcDraw(); };
  $('tcX').onclick = $('tcCancel').onclick = () => { if (!T.busy) tcClose(); };
  (() => { let d = null; const tl = $('tcTl'); const tAt = (e) => { const r = tl.getBoundingClientRect(); return Math.max(T.w0, Math.min(T.w1, T.w0 + ((e.clientX - r.left) / r.width) * (T.w1 - T.w0))); };
    tl.addEventListener('pointerdown', (e) => { if (T.busy) return; const t = tAt(e); const k = e.target.id === 'tcHL' ? 'a' : e.target.id === 'tcHR' ? 'b' : e.target.closest('#tcSel') ? 'm' : 'p'; d = { k: k, t0: t, a: T.a, b: T.b }; tl.setPointerCapture(e.pointerId); e.preventDefault(); if (k === 'p') tcSeek(t); });
    tl.addEventListener('pointermove', (e) => { if (!d) return; const t = tAt(e); const D = T.D || 1e9;
      if (d.k === 'a') { T.a = Math.max(T.w0, Math.min(t, T.b - 5)); if (T.b - T.a > 60) T.b = T.a + 60; }
      else if (d.k === 'b') { T.b = Math.min(D, T.w1, Math.max(t, T.a + 5)); if (T.b - T.a > 60) T.a = T.b - 60; }
      else if (d.k === 'm') { const len = d.b - d.a; T.a = Math.max(T.w0, Math.min(Math.min(D, T.w1) - len, d.a + t - d.t0)); T.b = T.a + len; }
      else T.cur = t; tcDraw(); });
    const up = () => { if (!d) return; if (d.k === 'a' || d.k === 'm') tcSeek(T.a); else if (d.k === 'b') tcSeek(Math.max(T.a, T.b - 2)); else tcSeek(T.cur); d = null; };
    tl.addEventListener('pointerup', up); tl.addEventListener('pointercancel', up); })();
  // Erstellen → Twitch verarbeitet → Download → bearbeiten
  function tcSteps(i, txt, err) { const st = ['Clip wird auf Twitch erstellt', 'Twitch verarbeitet den Clip', 'Clip wird heruntergeladen']; $('tcBusy').classList.remove('hidden'); $('tcSteps').innerHTML = st.map((x, k) => '<div class="' + (k < i ? 'ok' : k === i ? (err ? 'err' : 'on') : '') + '">' + (k < i ? '✓' : k === i ? (err ? '✕' : '⏳') : '·') + ' ' + x + '</div>').join(''); $('tcStep').textContent = txt || ''; }
  function tcBtns(list) { $('tcBtns').innerHTML = list.map((b, i) => '<button class="btn' + (b.pri ? ' pri' : '') + '" data-i="' + i + '">' + b.t + '</button>').join(''); $('tcBtns').querySelectorAll('button').forEach((el) => { el.onclick = () => list[+el.dataset.i].f(); }); }
  $('tcGo').onclick = async () => {
    const dur = Math.round(T.b - T.a); if (dur < 5 || dur > 60) return; const title = $('tcTitle').value.trim() || 'Clip'; const s = S.cur; const tw = S.tw; const from = tw.t0 ? Math.round(tw.t0 + T.a * 1000) : Date.now();
    try { if (T.P) T.P.pause(); } catch (e) {} T.busy = true; tcDraw(); tcBtns([]);
    const fail = (i, msg) => { T.busy = false; tcSteps(i, msg, true); tcDraw(); tcBtns([{ t: 'Zurück', f: () => $('tcBusy').classList.add('hidden') }, { t: 'Schließen', f: tcClose }]); };
    tcSteps(0, 'Twitch bekommt den Auftrag …');
    const r = await api('twvodclip', { vod: tw.id, offset: Math.round(T.b), dur: dur, title: title }); if (!r || r.error || !r.id) return fail(0, (r && r.error) || 'Twitch hat keinen Clip erstellt');
    tcSteps(1, 'Das dauert meist 15–60 Sekunden …'); let c = null;
    for (let i = 0; i < 60 && !c; i++) { await new Promise((ok) => setTimeout(ok, 3000)); const q = await api('twclipget', { id: r.id }); if (q && q.clip) c = q.clip; }
    if (!c) { T.busy = false; tcSteps(1, 'Twitch braucht länger. Der Clip ist auf deinem Kanal und erscheint später im Reiter „Clips“ – dort kannst du ihn laden.', true); tcBtns([{ t: 'Schließen', pri: true, f: tcClose }]); S.twClips = null; return; }
    tcSteps(2, 'Wird in den Stream-Ordner gespeichert …');
    const dl = await api('twclipdl', { id: c.id, dir: s && s.kind === 'local' ? s.name : '', vod: tw.id, title: title, start: from, dur: c.dur || dur, creator: c.creator || '' }); if (!dl || dl.error) return fail(2, (dl && dl.error) || 'Download ging nicht');
    let j = null; for (let i = 0; i < 300; i++) { await new Promise((ok) => setTimeout(ok, 1000)); j = await api('job', { id: dl.job }); if (j.done) break; }
    if (!j || !j.done || j.error) return fail(2, (j && j.error) || 'Download dauert zu lange');
    T.busy = false; tcSteps(3, 'Fertig! „' + title + '“ ist auf deinem Twitch-Kanal und liegt jetzt auch auf deinem PC.'); tcDraw(); S.twClips = null;
    tcBtns([{ t: '✂ Jetzt bearbeiten', pri: true, f: async () => { tcClose(); if (s && s.kind === 'local' && s.name === j.dir) await select(s); else await reload(j.dir); setTab('clips'); edOpen({ file: j.file, title: title, from: from }); } }, { t: 'Schließen', f: async () => { tcClose(); if (s && s.kind === 'local' && s.name === j.dir) { await select(s); setTab('clips'); } else await reload(j.dir); } }]);
  };
  document.addEventListener('keydown', (e) => { if (!T.open) return; if (e.target.closest('input,select,textarea')) { if (e.key === 'Escape') e.target.blur(); e.stopImmediatePropagation(); return; } if (e.key === 'Escape') { if (!T.busy) tcClose(); } else if (e.code === 'Space') { e.preventDefault(); $('tcPlay').click(); } else if (e.key === 'i' || e.key === 'I') $('tcIn').click(); else if (e.key === 'o' || e.key === 'O') $('tcOut').click(); else return; e.stopImmediatePropagation(); }, true);

  // Takt: Zeit, Abspielkopf, Chat
  setInterval(() => {
    if (!S.cur) return; if (Date.now() - (S._posT || 0) > 4000) { S._posT = Date.now(); posSave(); }
    if (S.selVod && !S.vods.some((x) => x.id === S.selVod)) { S.selVod = null; updSel(); }
    if (S.src && S.src.kind === 'local' && S.P && !S.aligning && S.P.dur && S.P.dur() > 0) { const hi = eHi(S.src); if (hi && S.P.cur() >= hi - 0.03) { const ms = S.src.t0 + hi * 1000; const cand = S.vods.filter((x) => x !== S.src && x.t0 && ms + 50 >= eA(x) && (!eHi(x) || ms + 50 < eB(x))).sort(byRow)[0]; const was = !S.P.paused() || !!(S.P.el && S.P.el.ended); if (cand && cand.file === S.src.file) { S.src = cand; S.shown = -1; S.P.seek((ms + 1 - cand.t0) / 1000); if (was) S.P.play(); updSrcSeg(); renderChat(true); } else if (cand) play(cand, Math.max(0, (ms + 1 - cand.t0) / 1000), was); else if (!S.P.paused()) S.P.pause(); } }
    const n = nowMs(); const t = S.P ? S.P.cur() : 0; const d = S.P ? S.P.dur() : 0;
    const sl = ((S.cur.end || S.R1) - S.cur.start) / 1000; $('time').innerHTML = S.P ? '<span><b>' + hms((n - S.cur.start) / 1000) + '</b> / ' + hms(sl) + '</span><small>' + clock(n, 1) + ' Uhr</small>' : '–'; void t; void d;
    if (S.P && !S.P.el && !S.P.tw) setPlay((S.P.paused() ? '▶' : '❚❚') === '▶');
    $('bVodDl').classList.toggle('hidden', !(S.tw && S.tw.id && S.src && S.src.kind === 'twitch'));
    { const idn = vdTwId(); const got = !!(idn && (S.vods.some((v) => DLRE.test(v.name || '') && String(v.name).indexOf(' ' + idn) > 0) || (S.vdDone && Object.keys(S.vdDone).some((k) => k.indexOf(' ' + idn) > 0)))); $('bVodDl').classList.toggle('dldone', got); $('bVodDl').title = got ? 'Dieses Twitch-VOD ist schon heruntergeladen – Klick zeigt Details (erneut laden ersetzt die Datei)' : 'Twitch-VOD auf diesen PC herunterladen'; }
    $('bSync').classList.toggle('hidden', !(S.src && S.src.kind === 'local' && S.cur && S.cur.kind === 'local'));
    clipTick();
    if (S.P && !S.P.paused() && (S.v1 - S.v0) < 0.999) { const x = X(n); if (x > 95 || x < 0) { const span = S.v1 - S.v0; const f = (n - S.R0) / (S.R1 - S.R0); S.v0 = Math.max(0, f - span * 0.1); S.v1 = Math.min(1, S.v0 + span); drawTimeline(); } }
    updHead(); renderChat(false);
  }, 250);

  boot();
})();
