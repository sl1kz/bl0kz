// bl0kz-Extension: YouTube Music (über „YouTube Music Desktop“ von ytmdesktop.app)
// Läuft abgeschottet in bl0kz. Verfügbar ist nur das Objekt `bl0kz` (siehe extensions/README.md).
// Spricht mit dem „Companion Server“ der Desktop-App auf diesem PC (127.0.0.1:9863).

const PORT = 9863;
const BASE = 'http://127.0.0.1:' + PORT + '/api/v1';
const WS = 'ws://127.0.0.1:' + PORT + '/socket.io/?EIO=4&transport=websocket';
const NS = '/api/v1/realtime';
const APP = { appId: 'bl0kz', appName: 'bl0kz', appVersion: '1.0.0' };

let state = null;          // letzter Stand von YTMD (player, video, playlistId)
let stateAt = 0;
let sock = null;           // Socket-Verbindung
let sockOk = false;
let retry = null;
let stopped = false;
let lastSong = '';
let plCache = null;        // { list, at }

const fmtTime = (s) => { s = Math.max(0, Math.round(Number(s) || 0)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
const num = (x) => { const n = parseFloat(String(x == null ? '' : x).replace(',', '.')); return isNaN(n) ? null : n; };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function token() {
  const t = await bl0kz.store.get('token');
  if (!t) throw new Error('YouTube Music ist nicht verbunden – in den Extension-Einstellungen „Verbinden“ klicken');
  return t;
}

function why(r) {
  const j = r.json || {};
  const c = j.code || j.error || '';
  const M = {
    AUTHORIZATION_DISABLED: 'In YouTube Music Desktop ist die Freigabe für neue Apps aus – unter Einstellungen › Integrationen „Enable companion authorization“ einschalten',
    AUTHORIZATION_DENIED: 'Die Verbindung wurde in YouTube Music Desktop abgelehnt',
    AUTHORIZATION_TIME_OUT: 'Zeit abgelaufen – in YouTube Music Desktop wurde nichts bestätigt',
    AUTHORIZATION_INVALID: 'Der Code ist abgelaufen – bitte nochmal verbinden',
    AUTHORIZATION_TOO_MANY: 'Zu viele offene Anfragen in YouTube Music Desktop – kurz warten',
    UNAUTHORIZED: 'Anmeldung ungültig – in den Extension-Einstellungen neu verbinden',
    UNAUTHENTICATED: 'Anmeldung ungültig – in den Extension-Einstellungen neu verbinden',
    YOUTUBE_MUSIC_UNVAILABLE: 'YouTube Music ist in der Desktop-App gerade nicht bereit',
    YOUTUBE_MUSIC_TIME_OUT: 'YouTube Music hat zu lange gebraucht',
    INVALID_QUEUE_INDEX: 'Diese Position gibt es in der Warteschlange nicht',
    INVALID_SEEK_POSITION: 'Diese Stelle gibt es im Song nicht',
  };
  if (M[c]) return M[c];
  if (r.status === 429) return 'Zu viele Befehle in kurzer Zeit – YouTube Music Desktop erlaubt nur 2 pro Sekunde';
  return (j.message || r.text || ('Fehler ' + r.status)).toString().slice(0, 200);
}

async function api(method, path, body, opts) {
  const h = { 'Content-Type': 'application/json' };
  if (!(opts && opts.noAuth)) h.Authorization = await token();
  const r = await bl0kz.http(BASE + path, { method: method, headers: h, body: body, timeout: (opts && opts.timeout) || 10 });
  if (r.status === 401) { await bl0kz.store.set('token', null); bl0kz.status('Anmeldung abgelaufen – bitte neu verbinden', 'err'); closeSock(); }
  if (!r.ok) throw new Error(why(r));
  return r.json;
}

// ---------- Befehle (YTMD erlaubt höchstens 2 pro Sekunde – hier sauber hintereinander)
let cmdChain = Promise.resolve();
let lastCmd = 0;
let volPending = null;
function cmd(command, data) {
  const run = async () => {
    const wait = 520 - (Date.now() - lastCmd); if (wait > 0) await sleep(wait);
    lastCmd = Date.now();
    await api('POST', '/command', data === undefined ? { command: command } : { command: command, data: data });
  };
  const p = cmdChain.then(run, run); cmdChain = p.catch(() => {}); return p;
}
// Lautstärke vom Drehregler: nur den jeweils letzten Wert schicken
let volBusy = false, volWant = null;
function setVolume(n) {
  volWant = n;
  if (volBusy) return Promise.resolve();
  volBusy = true;
  const p = cmdChain.then(async () => {
    while (volWant !== null) { const v = volWant; volWant = null; const w = 520 - (Date.now() - lastCmd); if (w > 0) await sleep(w); lastCmd = Date.now(); await api('POST', '/command', { command: 'setVolume', data: v }); }
  }).finally(() => { volBusy = false; volWant = null; });
  cmdChain = p.catch(() => {}); return p;
}

// ---------- Live-Verbindung (Socket.IO über WebSocket)
function closeSock() { sockOk = false; if (retry) { clearTimeout(retry); retry = null; } if (sock) { const s = sock; sock = null; s.close(); } }
async function openSock() {
  if (stopped || sock) return;
  const t = await bl0kz.store.get('token'); if (!t) return;
  if (!bl0kz.localAllowed()) { bl0kz.status('Gesperrt: Extensions dürfen gerade nicht mit Programmen auf diesem PC sprechen (Einstellungen › Allgemein)', 'err'); return; }
  let s;
  try {
    s = bl0kz.socket(WS, {
      onMessage: (m) => {
        if (m === '2') { s.send('3'); return; }
        if (m[0] === '0') { s.send('40' + NS + ',' + JSON.stringify({ token: t })); return; }
        if (m.indexOf('40' + NS) === 0) { sockOk = true; bl0kz.status('Verbunden mit YouTube Music Desktop', 'ok'); return; }
        if (m.indexOf('44' + NS) === 0) { sockOk = false; bl0kz.store.set('token', null); bl0kz.status('Anmeldung ungültig – bitte neu verbinden', 'err'); bl0kz.log('YouTube Music Desktop hat die Anmeldung abgelehnt – bitte neu verbinden'); closeSock(); return; }
        if (m.indexOf('42' + NS + ',') === 0) {
          let a; try { a = JSON.parse(m.slice(NS.length + 3)); } catch (e) { return; }
          if (a[0] === 'state-update') onState(a[1]);
          else if (a[0] === 'playlist-created' || a[0] === 'playlist-deleted') plCache = null;
        }
      },
      onClose: () => {
        const was = sockOk; sock = null; sockOk = false;
        if (stopped) return;
        if (was) { bl0kz.status('YouTube Music Desktop nicht erreichbar – versuche es weiter …', 'err'); bl0kz.log('Verbindung zu YouTube Music Desktop getrennt'); }
        retry = setTimeout(() => { retry = null; openSock(); }, 8000);
      },
    });
  } catch (e) { bl0kz.status(e.message, 'err'); return; }
  sock = s;
}

function info(st) {
  const v = (st && st.video) || {}; const p = (st && st.player) || {};
  const th = (v.thumbnails || []).slice().sort((a, b) => (b.width || 0) - (a.width || 0));
  const q = p.queue || {};
  return {
    title: v.title || '', artist: v.author || '', album: v.album || '', id: v.id || '',
    url: v.id ? 'https://music.youtube.com/watch?v=' + v.id : '',
    cover: (th[0] || {}).url || '', coverSmall: (th[th.length - 1] || {}).url || '',
    duration: fmtTime(v.durationSeconds), durationSec: Math.round(v.durationSeconds || 0),
    progress: fmtTime(p.videoProgress), progressSec: Math.round(p.videoProgress || 0),
    playing: p.trackState === 1, volume: Math.round(p.volume || 0), muted: !!p.muted,
    shuffle: !!q.shuffleEnabled, repeat: ['Aus', 'Alle', 'Einer'][q.repeatMode] || 'Unbekannt',
    liked: v.likeStatus === 2, ad: !!p.adPlaying,
  };
}

// ---------- Drehregler: Lautstärke (nur der letzte Wert wird gesendet)
const knobVol = { want: null, busy: false, last: 0, sent: null };
async function knobVolFlush() {
  if (knobVol.busy || knobVol.want === null) return;
  const wait = 150 - (Date.now() - knobVol.last);
  if (wait > 0) { setTimeout(knobVolFlush, wait); return; }
  const n = knobVol.want; knobVol.want = null; knobVol.busy = true;
  try { await setVolume(n); } catch (e) { bl0kz.log('Drehregler: ' + e.message); }
  knobVol.busy = false; knobVol.last = Date.now();
  if (knobVol.want !== null) knobVolFlush();
}

function onState(st) {
  state = st; stateAt = Date.now();
  { const p = (st && st.player) || {}; if (typeof p.volume === 'number') { const vv = Math.round(p.volume); if (vv !== knobVol.sent) { knobVol.sent = vv; bl0kz.knobValue('volume', vv); } } }
  const v = (st && st.video) || {};
  if (v.id && v.metadataFilled !== false && v.id !== lastSong) {
    const first = !lastSong; lastSong = v.id;
    if (!first) bl0kz.settings.get('trig').then((on) => { if (on === false) return; const I = info(st); bl0kz.log('Neuer Song: ' + I.artist + ' – ' + I.title); bl0kz.trigger('Song gewechselt', I); });
  }
}

async function getState(maxAge) {
  if (state && sockOk) return state;
  if (state && Date.now() - stateAt < (maxAge || 5000)) return state;
  try { onState(await api('GET', '/state')); } catch (e) { if (!state) throw e; }
  return state;
}

// Link, Video-ID oder Playlist erkennen
function parseRef(x) {
  const s = String(x || '').trim(); if (!s) return null;
  if (/^[\w-]{11}$/.test(s)) return { videoId: s };
  if (/^(PL|OLAK5uy_|RD|VL|LM)[\w-]+$/.test(s)) return { playlistId: s.replace(/^VL/, '') };
  let u; try { u = new URL(/^https?:/i.test(s) ? s : 'https://' + s); } catch (e) { return null; }
  if (/youtu\.be$/i.test(u.hostname)) return { videoId: u.pathname.slice(1, 12), playlistId: u.searchParams.get('list') || undefined };
  if (/youtube\.com$/i.test(u.hostname)) {
    const v = u.searchParams.get('v'); const l = u.searchParams.get('list');
    if (v || l) return { videoId: v || undefined, playlistId: l || undefined };
    const m = /\/(?:shorts|embed|live)\/([\w-]{11})/.exec(u.pathname); if (m) return { videoId: m[1] };
  }
  return null;
}
function needRef(x) {
  const r = parseRef(x);
  if (!r) throw new Error('„' + String(x || '').slice(0, 60) + '“ ist kein YouTube-Music-Link und keine Video-ID. Suchen kann YouTube Music Desktop leider nicht – bitte einen Link einfügen (Teilen › Link kopieren).');
  return r;
}

async function waitFor(test, maxMs) {
  const t0 = Date.now();
  for (;;) {
    let st = null; try { st = await getState(1000); } catch (e) { /* weiter versuchen */ }
    if (st && test(st)) return { ok: true };
    if (maxMs && Date.now() - t0 >= maxMs) return { timeout: true };
    if (stopped) return { timeout: true };
    await sleep(sockOk ? 250 : 5200);
  }
}
async function waitEnd(maxMs) {
  const st = await getState(); const id = ((st && st.video) || {}).id;
  if (!id) return { ok: true };
  return waitFor((s) => { const v = s.video || {}; const p = s.player || {}; return v.id !== id || (p.trackState === 0 && (p.videoProgress || 0) >= (v.durationSeconds || 0) - 1.5); }, maxMs);
}

async function playlists(fresh) {
  if (!fresh && plCache && Date.now() - plCache.at < 5 * 60000) return plCache.list;
  const L = await api('GET', '/playlists'); const list = (Array.isArray(L) ? L : []).map((p) => ({ id: p.id, title: p.title }));
  plCache = { list: list, at: Date.now() }; return list;
}

async function connect() {
  closeSock();
  bl0kz.status('Frage YouTube Music Desktop nach einem Code …');
  let c;
  try { c = await api('POST', '/auth/requestcode', APP, { noAuth: true, timeout: 15 }); }
  catch (e) { bl0kz.status(e.message, 'err'); throw e; }
  const code = c && c.code; if (!code) throw new Error('Kein Code erhalten');
  bl0kz.status('Code ' + code + ' – jetzt in YouTube Music Desktop prüfen, ob dort derselbe Code steht, und „Allow“ klicken (30 Sekunden Zeit)');
  bl0kz.notify('YouTube Music: Code ' + code + ' in der Desktop-App bestätigen');
  bl0kz.log('Verbindung angefragt – Code ' + code + ' in YouTube Music Desktop bestätigen');
  let r;
  try { r = await api('POST', '/auth/request', { appId: APP.appId, code: code }, { noAuth: true, timeout: 45 }); }
  catch (e) { bl0kz.status(e.message, 'err'); throw e; }
  if (!r || !r.token) throw new Error('Kein Zugang erhalten');
  await bl0kz.store.set('token', r.token);
  bl0kz.status('Verbunden mit YouTube Music Desktop', 'ok');
  bl0kz.log('Mit YouTube Music Desktop verbunden');
  lastSong = ''; openSock(); bl0kz.refresh();
  return 'YouTube Music verbunden';
}

bl0kz.register({
  async start() {
    stopped = false;
    if (!(await bl0kz.store.get('token'))) { bl0kz.status('Noch nicht verbunden – Anleitung oben befolgen und „Verbinden“ klicken'); return; }
    try { onState(await api('GET', '/state')); bl0kz.status('Verbunden mit YouTube Music Desktop', 'ok'); }
    catch (e) { bl0kz.status(e.message, 'err'); }
    openSock();
  },
  stop() { stopped = true; closeSock(); },

  knobs: {
    async volume(op, v) {
      if (op === 'get') { if (knobVol.want !== null) return knobVol.want; const st = await getState(); return Math.round(((st && st.player) || {}).volume || 0); }
      if (op === 'set') { knobVol.want = Math.max(0, Math.min(100, Math.round(Number(v) || 0))); knobVolFlush(); return true; }
      if (op === 'mute') { const st = await getState(); const on = !((st && st.player) || {}).muted; await cmd(on ? 'mute' : 'unmute'); return on; }
      return null;
    },
  },

  actions: {
    connect: connect,
    async disconnect() { closeSock(); await bl0kz.store.set('token', null); state = null; bl0kz.status('Abgemeldet'); bl0kz.refresh(); return 'YouTube Music abgemeldet – in der Desktop-App kannst du bl0kz unter Integrationen auch ganz entfernen'; },
    async download() { await bl0kz.openUrl('https://ytmdesktop.app/'); },
  },

  options: {
    async now() {
      if (!(await bl0kz.store.get('token'))) return [];
      let st; try { st = await getState(); } catch (e) { return [{ label: 'Nicht erreichbar', desc: e.message }]; }
      const I = info(st); if (!I.id) return [{ header: 'Gerade' }, { label: 'Es läuft nichts', desc: 'Starte in YouTube Music Desktop einen Song' }];
      return [{ header: 'Gerade' }, { label: I.artist + ' – ' + I.title, desc: (I.playing ? '▶ läuft' : '⏸ pausiert') + ' · ' + I.progress + ' / ' + I.duration + ' · Lautstärke ' + I.volume + ' %' + (I.muted ? ' (stumm)' : '') + (I.album ? ' · Album: ' + I.album : '') }];
    },
    async playlistsBlock() { try { return (await playlists()).map((p) => p.title); } catch (e) { return []; } },
  },

  blocks: {
    async playPause(v) {
      const m = v.mode || 'Umschalten';
      await cmd(m === 'Play' ? 'play' : m === 'Pause' ? 'pause' : 'playPause');
    },
    async next() { await cmd('next'); },
    async previous() { await cmd('previous'); },
    async volume(v) {
      const n = Math.max(0, Math.min(100, Math.round(num(v.vol) || 0)));
      const m = v.mode || 'Setzen';
      if (m === 'Setzen') return setVolume(n);
      const st = await getState(); const cur = ((st && st.player) || {}).volume || 0;
      return setVolume(Math.max(0, Math.min(100, m === 'Lauter um' ? cur + n : cur - n)));
    },
    async mute(v) {
      const m = v.mode || 'Umschalten'; let on = m === 'Stumm';
      if (m === 'Umschalten') { const st = await getState(); on = !((st && st.player) || {}).muted; }
      await cmd(on ? 'mute' : 'unmute');
    },
    async seek(v) { const st = await getState(); const p = (st && st.player) || {}; let s = num(v.sec) || 0; if (v.mode === 'Vor um') s = (p.videoProgress || 0) + s; else if (v.mode === 'Zurück um') s = (p.videoProgress || 0) - s; await cmd('seekTo', Math.max(0, Math.round(s))); },
    async repeat(v) { await cmd('repeatMode', { 'Aus': 0, 'Alle wiederholen': 1, 'Diesen Song wiederholen': 2 }[v.mode] ?? 0); },
    async shuffle() { await cmd('shuffle'); },
    async like(v) { await cmd(v.mode === 'Dislike umschalten' ? 'toggleDislike' : 'toggleLike'); },

    async playSong(v) {
      const ref = needRef(v.song);
      const vol = num(v.vol);
      await cmd('changeVideo', ref);
      bl0kz.log('Spiele ' + (ref.videoId ? 'Song ' + ref.videoId : 'Playlist ' + ref.playlistId));
      const want = (s) => { const x = s.video || {}; return (!ref.videoId || x.id === ref.videoId) && x.id && (s.player || {}).trackState === 1; };
      const st0 = await waitFor(want, 15000);
      if (vol !== null) await setVolume(Math.max(0, Math.min(100, Math.round(vol))));
      const start = num(v.start); if (start && st0.ok) await cmd('seekTo', Math.round(start));
      if (v.wait === 'Bis der Song zu Ende ist') { const r = await waitEnd(0); bl0kz.log(r.timeout ? 'Warten auf Song-Ende abgebrochen' : 'Song zu Ende'); }
      const I = info(await getState(1000)); return { save: I };
    },
    async playPlaylist(v) {
      const L = await playlists(); const name = String(v.playlist || '').trim();
      const p = L.find((x) => x.title === name) || L.find((x) => x.title.toLowerCase() === name.toLowerCase());
      if (!p) { const r = parseRef(name); if (r && r.playlistId) { await cmd('changeVideo', { playlistId: r.playlistId }); return; } throw new Error('Playlist „' + name + '“ nicht gefunden'); }
      await cmd('changeVideo', { playlistId: p.id });
      if (v.shuffle === 'Ja') { await sleep(1500); await cmd('shuffle'); }
    },
    async queueAdd(v) {
      const ref = needRef(v.song); const st = await getState(); const q = ((st && st.player) || {}).queue || { items: [], selectedItemIndex: -1 };
      const end = (q.items || []).length; const next = Math.min(end, (q.selectedItemIndex >= 0 ? q.selectedItemIndex : -1) + 1);
      const data = ref.videoId ? { videoId: ref.videoId, index: v.pos === 'Ans Ende' ? end : next } : { playlistId: ref.playlistId, index: v.pos === 'Ans Ende' ? end : next };
      await cmd('queueAdd', data);
      bl0kz.log('Zur Warteschlange hinzugefügt (' + (v.pos === 'Ans Ende' ? 'am Ende' : 'als Nächstes') + ')');
    },
    async waitEnd(v) {
      const r = await waitEnd((num(v.timeout) || 0) * 1000);
      if (r.timeout) bl0kz.log('Wait For Song End: Zeit abgelaufen');
    },
    async track() { const st = await getState(1000); if (!((st && st.video) || {}).id) throw new Error('In YouTube Music Desktop läuft gerade nichts'); return { save: info(st) }; },
    async queue() {
      const st = await getState(); const q = ((st && st.player) || {}).queue || {}; const sel = q.selectedItemIndex;
      const list = (q.items || []).map((x, i) => (x ? { pos: i + 1, title: x.title || '', artist: x.author || '', duration: x.duration || '', id: x.videoId || '', url: x.videoId ? 'https://music.youtube.com/watch?v=' + x.videoId : '', current: i === sel } : null)).filter(Boolean);
      const upcoming = list.filter((x) => x.pos - 1 > sel);
      return { save: upcoming };
    },
    async playlists() { return { save: (await playlists(true)).map((p) => p.title) }; },
  },
});
