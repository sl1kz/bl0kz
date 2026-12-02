// bl0kz-Extension: Spotify
// Läuft abgeschottet in bl0kz. Verfügbar ist nur das Objekt `bl0kz` (siehe extensions/README.md).

const API = 'https://api.spotify.com/v1';
const ACC = 'https://accounts.spotify.com';
const PORT = 8766;
const REDIRECT = 'http://127.0.0.1:' + PORT + '/callback';
const SCOPES = [
  'user-read-playback-state', 'user-modify-playback-state', 'user-read-currently-playing',
  'playlist-read-private', 'playlist-read-collaborative', 'playlist-modify-private', 'playlist-modify-public',
  'user-library-read', 'user-library-modify',
].join(' ');
const STD_DEVICE = 'Standard-Gerät';
const NO_PLAYLIST = '(keine)';
const LIKED = 'Lieblingssongs';

// ---------- Hilfen
const b64url = (buf) => btoa(String.fromCharCode.apply(null, new Uint8Array(buf))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const randStr = (n) => { const a = new Uint8Array(n); crypto.getRandomValues(a); return b64url(a).slice(0, n); };
const form = (o) => Object.keys(o).map((k) => encodeURIComponent(k) + '=' + encodeURIComponent(o[k])).join('&');
const pick = (L) => L[Math.floor(Math.random() * L.length)];
const fmtTime = (ms) => { const s = Math.round((ms || 0) / 1000); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };

async function clientId() {
  const c = String((await bl0kz.settings.get('clientId')) || '').trim();
  if (!c) throw new Error('Bitte zuerst in den Spotify-Einstellungen die Client ID eintragen');
  return c;
}

// ---------- Anmeldung (Authorization Code mit PKCE – kein geheimer Schlüssel nötig)
async function tokenRequest(body) {
  const r = await bl0kz.http(ACC + '/api/token', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: form(body) });
  if (!r.ok || !r.json || !r.json.access_token) {
    const e = (r.json && (r.json.error_description || r.json.error)) || ('HTTP ' + r.status);
    throw new Error('Spotify-Anmeldung fehlgeschlagen: ' + e);
  }
  const old = (await bl0kz.store.get('auth')) || {};
  const a = { access: r.json.access_token, refresh: r.json.refresh_token || old.refresh, exp: Date.now() + (r.json.expires_in || 3600) * 1000 - 60000, scope: r.json.scope || old.scope || '' };
  await bl0kz.store.set('auth', a);
  return a;
}

async function token() {
  const a = await bl0kz.store.get('auth');
  if (!a || !a.refresh) throw new Error('Spotify ist nicht verbunden – in den Spotify-Einstellungen „Mit Spotify verbinden“ klicken');
  if (a.access && a.exp > Date.now()) return a.access;
  return (await tokenRequest({ grant_type: 'refresh_token', refresh_token: a.refresh, client_id: await clientId() })).access;
}

async function api(method, path, body, retried) {
  const r = await bl0kz.http(API + path, { method: method, headers: Object.assign({ Authorization: 'Bearer ' + (await token()) }, body !== undefined ? { 'Content-Type': 'application/json' } : {}), body: body });
  if (r.status === 401 && !retried) { const a = (await bl0kz.store.get('auth')) || {}; a.exp = 0; await bl0kz.store.set('auth', a); return api(method, path, body, true); }
  if (r.status === 204 || r.status === 202) return null;
  if (r.ok) return r.json;
  const msg = (r.json && r.json.error && (r.json.error.message || r.json.error.reason)) || r.text || ('HTTP ' + r.status);
  if (r.status === 404 && /device/i.test(msg)) throw new Error('Kein aktives Spotify-Gerät – Spotify auf einem Gerät öffnen oder in den Einstellungen ein Standard-Gerät wählen');
  if (r.status === 403 && /premium/i.test(msg)) throw new Error('Dafür braucht Spotify ein Premium-Konto');
  if (r.status === 403) throw new Error('Spotify erlaubt das nicht: ' + msg);
  if (r.status === 429) throw new Error('Zu viele Anfragen an Spotify – kurz warten');
  throw new Error('Spotify: ' + msg);
}

// ---------- Geräte
async function devices() { const r = await api('GET', '/me/player/devices'); return (r && r.devices) || []; }

// Gerät für einen Block: im Block gewählt > Standard aus den Einstellungen > aktives Gerät
async function deviceId(name) {
  let want = String(name || '').trim();
  if (!want || want === STD_DEVICE) want = String((await bl0kz.settings.get('device')) || '').trim();
  if (!want) return '';
  const L = await devices();
  const d = L.find((x) => x.name === want) || L.find((x) => x.name.toLowerCase() === want.toLowerCase());
  if (!d) throw new Error('Spotify-Gerät „' + want + '“ ist nicht da – ist Spotify dort geöffnet?');
  if (!d.is_active && (await bl0kz.settings.get('transfer')) !== false) {
    await api('PUT', '/me/player', { device_ids: [d.id], play: false });
    await new Promise((r) => setTimeout(r, 400));
  }
  return d.id;
}
const dq = (id) => (id ? '?device_id=' + encodeURIComponent(id) : '');

// ---------- Songs, Links, Suche
function parseUri(x) {
  const s = String(x || '').trim();
  let m = /^spotify:(track|album|playlist|artist|episode|show):([A-Za-z0-9]+)$/.exec(s);
  if (m) return { type: m[1], id: m[2], uri: s };
  m = /open\.spotify\.com\/(?:intl-[a-z]+\/)?(track|album|playlist|artist|episode|show)\/([A-Za-z0-9]+)/.exec(s);
  if (m) return { type: m[1], id: m[2], uri: 'spotify:' + m[1] + ':' + m[2] };
  return null;
}
function trackInfo(t) {
  if (!t) return null;
  const im = (t.album && t.album.images) || [];
  return {
    title: t.name || '', artist: (t.artists || []).map((a) => a.name).join(', '), album: (t.album && t.album.name) || '',
    url: (t.external_urls && t.external_urls.spotify) || '', uri: t.uri || '', id: t.id || '',
    cover: (im[0] && im[0].url) || '', coverSmall: (im[im.length - 1] && im[im.length - 1].url) || '',
    duration: fmtTime(t.duration_ms), durationMs: t.duration_ms || 0, explicit: !!t.explicit,
  };
}
async function search(q, n) {
  const lim = Math.max(1, Math.min(10, parseInt(n, 10) || 5));
  const r = await api('GET', '/search?type=track&limit=' + lim + '&q=' + encodeURIComponent(q));
  return ((r && r.tracks && r.tracks.items) || []).map(trackInfo);
}
async function findTrack(x) {
  const u = parseUri(x);
  if (u && u.type === 'track') return trackInfo(await api('GET', '/tracks/' + u.id));
  if (u) throw new Error('Das ist kein Song-Link (' + u.type + ')');
  const q = String(x || '').trim();
  if (!q) throw new Error('Kein Song angegeben');
  const L = await search(q, 1);
  if (!L.length) throw new Error('Kein Song gefunden für „' + q + '“');
  return L[0];
}
async function current() { const r = await api('GET', '/me/player?additional_types=track'); return r; }
async function allPages(path, max) {
  let out = []; let url = path;
  for (let i = 0; i < (max || 10) && url; i++) {
    const r = await api('GET', url);
    out = out.concat((r && r.items) || []);
    url = r && r.next ? r.next.replace(API, '') : '';
  }
  return out;
}
async function playlists() {
  return (await allPages('/me/playlists?limit=50', 6)).filter(Boolean).map((p) => ({ name: p.name, id: p.id, uri: p.uri, url: (p.external_urls || {}).spotify || '', tracks: (p.tracks || p.items || {}).total || 0, mine: true }));
}
async function playlistByName(n) {
  const L = await playlists();
  const p = L.find((x) => x.name === n) || L.find((x) => x.name.toLowerCase() === String(n).toLowerCase());
  if (!p) throw new Error('Playlist „' + n + '“ nicht gefunden');
  return p;
}

// ---------- Warten auf Song-Start / -Ende (Spotify meldet das nicht von selbst – bl0kz fragt alle 1,5 s nach)
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function waitStart(uri) {
  for (let i = 0; i < 20; i++) { const c = await current(); if (c && c.item && c.item.uri === uri && c.is_playing) return true; await sleep(500); }
  return false;
}
async function waitEnd(maxMs) {
  const t0 = Date.now(); let c = await current();
  if (!c || !c.item) return { none: true };
  const uri = c.item.uri; let last = c.progress_ms || 0;
  for (;;) {
    if (maxMs && Date.now() - t0 >= maxMs) return { timeout: true };
    const left = (c.item.duration_ms || 0) - (c.progress_ms || 0);
    await sleep(c.is_playing && left > 0 && left < 1500 ? left + 300 : 1500);
    c = await current();
    if (!c || !c.item || c.item.uri !== uri) return { ended: true };                     // anderer Song oder nichts mehr
    if ((c.progress_ms || 0) + 3000 < last) return { ended: true };                       // von vorn (Wiederholen)
    if (!c.is_playing && (c.progress_ms || 0) === 0) return { ended: true };              // gestoppt am Anfang
    last = c.progress_ms || 0;
  }
}

// ---------- Drehregler: Lautstärke (nur der letzte Wert wird gesendet, höchstens ~4× pro Sekunde)
const knobVol = { want: null, busy: false, last: 0, muted: null };
async function knobVolFlush() {
  if (knobVol.busy || knobVol.want === null) return;
  const wait = 250 - (Date.now() - knobVol.last);
  if (wait > 0) { setTimeout(knobVolFlush, wait); return; }
  const n = knobVol.want; knobVol.want = null; knobVol.busy = true;
  try { await api('PUT', '/me/player/volume?volume_percent=' + n); } catch (e) { bl0kz.log('Drehregler: ' + e.message); }
  knobVol.busy = false; knobVol.last = Date.now();
  if (knobVol.want !== null) knobVolFlush();
}
async function currentVolume() { const r = await api('GET', '/me/player'); return r && r.device && typeof r.device.volume_percent === 'number' ? r.device.volume_percent : null; }

// ---------- Registrieren
bl0kz.register({
  async start() {
    const a = await bl0kz.store.get('auth');
    if (!a || !a.refresh) { bl0kz.status('Nicht verbunden – Client ID eintragen und „Mit Spotify verbinden“ klicken'); return; }
    try { const me = await api('GET', '/me'); bl0kz.status('Verbunden als ' + (me.display_name || me.id) + (me.product && me.product !== 'premium' ? ' – ohne Premium lässt sich die Wiedergabe nicht steuern' : ''), me.product && me.product !== 'premium' ? 'err' : 'ok'); }
    catch (e) { bl0kz.status(e.message, 'err'); }
  },

  knobs: {
    async volume(op, v) {
      if (op === 'get') return knobVol.want !== null ? knobVol.want : await currentVolume();
      if (op === 'set') { knobVol.want = Math.max(0, Math.min(100, Math.round(Number(v) || 0))); if (knobVol.want > 0) knobVol.muted = null; knobVolFlush(); return true; }
      if (op === 'mute') {
        if (knobVol.muted !== null) { const back = knobVol.muted; knobVol.muted = null; await api('PUT', '/me/player/volume?volume_percent=' + back); bl0kz.knobValue('volume', back); return false; }
        const cur = await currentVolume(); knobVol.muted = cur || 50; await api('PUT', '/me/player/volume?volume_percent=0'); bl0kz.knobValue('volume', 0); return true;
      }
      return null;
    },
  },

  actions: {
    async dashboard() { await bl0kz.openUrl('https://developer.spotify.com/dashboard'); },
    async connect() {
      const cid = await clientId();
      const verifier = randStr(64);
      const challenge = b64url(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(verifier)));
      const state = randStr(16);
      const url = ACC + '/authorize?' + form({ client_id: cid, response_type: 'code', redirect_uri: REDIRECT, code_challenge_method: 'S256', code_challenge: challenge, scope: SCOPES, state: state });
      bl0kz.status('Warte auf die Anmeldung im Browser …');
      await bl0kz.openUrl(url);
      const q = await bl0kz.waitForLogin(PORT, 300);
      if (q.error) throw new Error(q.error === 'access_denied' ? 'Anmeldung abgebrochen' : 'Spotify meldet: ' + q.error);
      if (q.state !== state) throw new Error('Anmeldung passt nicht zusammen – bitte nochmal versuchen');
      await tokenRequest({ grant_type: 'authorization_code', code: q.code, redirect_uri: REDIRECT, client_id: cid, code_verifier: verifier });
      const me = await api('GET', '/me');
      const prem = !me.product || me.product === 'premium';
      bl0kz.status('Verbunden als ' + (me.display_name || me.id) + (prem ? '' : ' – ohne Premium lässt sich die Wiedergabe nicht steuern'), prem ? 'ok' : 'err');
      bl0kz.log('Verbunden als ' + (me.display_name || me.id));
      return 'Spotify verbunden';
    },
    async disconnect() { await bl0kz.store.set('auth', null); bl0kz.status('Nicht verbunden'); return 'Spotify abgemeldet'; },
    async refreshDevices() { const L = await devices(); bl0kz.refresh(); return L.length ? L.length + ' Gerät(e) gefunden: ' + L.map((d) => d.name).join(', ') : 'Kein Gerät gefunden – Spotify auf dem Gerät öffnen'; },
  },

  options: {
    async devices() { return (await devices()).map((d) => d.name); },
    async devicesBlock() { return [STD_DEVICE].concat((await devices()).map((d) => d.name)); },
    async playlistsOpt() { return [NO_PLAYLIST].concat((await playlists()).map((p) => p.name)); },
    async playlistsLiked() { return [LIKED].concat((await playlists()).map((p) => p.name)); },
  },

  blocks: {
    async play(v) { const id = await deviceId(v.device); await api('PUT', '/me/player/play' + dq(id)); },
    async playSong(v) {
      const raw = String(v.song || '').trim(); if (!raw) throw new Error('Kein Song angegeben');
      const id = await deviceId(v.device); const u = parseUri(raw);
      let t = null; let body;
      if (u && u.type !== 'track' && u.type !== 'episode') body = { context_uri: u.uri };
      else { t = await findTrack(raw); body = { uris: [t.uri] }; }
      const startMs = Math.max(0, Math.round((parseFloat(String(v.start || '0').replace(',', '.')) || 0) * 1000));
      if (startMs) body.position_ms = startMs;
      const vol = String(v.vol == null ? '' : v.vol).trim();
      if (vol !== '') await api('PUT', '/me/player/volume?volume_percent=' + Math.max(0, Math.min(100, Math.round(parseFloat(vol.replace(',', '.')) || 0))) + (id ? '&device_id=' + encodeURIComponent(id) : ''));
      await api('PUT', '/me/player/play' + dq(id), body);
      if (v.repeat === 'Diesen Song wiederholen') await api('PUT', '/me/player/repeat?state=track' + (id ? '&device_id=' + encodeURIComponent(id) : ''));
      else if (v.repeat === 'Aus') await api('PUT', '/me/player/repeat?state=off' + (id ? '&device_id=' + encodeURIComponent(id) : ''));
      if (t) bl0kz.log('Spiele „' + t.title + '“ von ' + t.artist + (startMs ? ' ab ' + fmtTime(startMs) : ''));
      if (v.wait === 'Bis der Song startet' && t) await waitStart(t.uri);
      else if (v.wait === 'Bis der Song zu Ende ist') { if (t) await waitStart(t.uri); const r = await waitEnd(0); bl0kz.log(r.timeout ? 'Warten auf Song-Ende abgebrochen (Zeit)' : 'Song zu Ende'); }
      return { save: t || { title: '', uri: body.context_uri || '' } };
    },
    async waitEnd(v) {
      const r = await waitEnd((parseFloat(String(v.timeout || '').replace(',', '.')) || 0) * 1000);
      bl0kz.log(r.none ? 'Wait For Song End: gerade läuft kein Song – geht sofort weiter' : r.timeout ? 'Wait For Song End: Zeit abgelaufen' : 'Wait For Song End: Song zu Ende');
    },
    async pause() { await api('PUT', '/me/player/pause'); },
    async stop() { await api('PUT', '/me/player/pause'); await api('PUT', '/me/player/seek?position_ms=0'); },
    async next() { await api('POST', '/me/player/next'); },
    async back() { await api('POST', '/me/player/previous'); },
    async volume(v) { const n = Math.max(0, Math.min(100, Math.round(parseFloat(String(v.vol).replace(',', '.')) || 0))); await api('PUT', '/me/player/volume?volume_percent=' + n); },
    async shuffle(v) {
      const c = await current(); let on = v.mode === 'An';
      if (v.mode === 'Umschalten' || !v.mode) on = !(c && (c.shuffle_state || c.smart_shuffle));
      await api('PUT', '/me/player/shuffle?state=' + on);
      if (!on && c && c.smart_shuffle) bl0kz.log('Smart Shuffle ist an – das lässt sich nur in der Spotify-App ausschalten (Spotify erlaubt das nicht von außen)');
    },
    async repeat(v) {
      const M = { Aus: 'off', Song: 'track', 'Playlist/Album': 'context' };
      let st = M[v.mode];
      if (!st) { const c = await current(); const cur = (c && c.repeat_state) || 'off'; st = cur === 'off' ? 'context' : cur === 'context' ? 'track' : 'off'; }
      await api('PUT', '/me/player/repeat?state=' + st);
    },
    async device(v) {
      const L = await devices(); const want = String(v.device || '').trim() || String((await bl0kz.settings.get('device')) || '').trim();
      const d = L.find((x) => x.name === want); if (!d) throw new Error('Spotify-Gerät „' + want + '“ ist nicht da');
      await api('PUT', '/me/player', { device_ids: [d.id], play: v.play !== 'Nein' });
    },
    async devices() { return { save: (await devices()).map((d) => ({ name: d.name, type: d.type, active: d.is_active, volume: d.volume_percent })) }; },
    async track() {
      const c = await current();
      if (!c || !c.item) return { save: { playing: false, title: '', artist: '' } };
      return { save: Object.assign(trackInfo(c.item), { playing: !!c.is_playing, progress: fmtTime(c.progress_ms), progressMs: c.progress_ms || 0, device: (c.device && c.device.name) || '', shuffle: !!c.shuffle_state, smartShuffle: !!c.smart_shuffle, repeat: c.repeat_state || 'off' }) };
    },
    async cover(v) {
      const c = await current(); const im = (c && c.item && c.item.album && c.item.album.images) || [];
      const i = /Klein/.test(v.size || '') ? im.length - 1 : /Mittel/.test(v.size || '') ? Math.min(1, im.length - 1) : 0;
      return { save: (im[i] && im[i].url) || '' };
    },
    async queue() { const r = await api('GET', '/me/player/queue'); return { save: ((r && r.queue) || []).map(trackInfo) }; },
    async addQueue(v) {
      const t = await findTrack(v.song); const id = await deviceId('');
      await api('POST', '/me/player/queue?uri=' + encodeURIComponent(t.uri) + (id ? '&device_id=' + encodeURIComponent(id) : ''));
      return { save: t };
    },
    async search(v) { const L = await search(v.query, v.count); return { save: { count: L.length, first: L[0] || null, list: L, title: L[0] ? L[0].title : '', artist: L[0] ? L[0].artist : '' } }; },
    async request(v) {
      const t = await findTrack(v.query);
      const max = parseFloat(String(v.maxMin || '0').replace(',', '.')) || 0;
      if (max > 0 && t.durationMs > max * 60000) throw new Error('„' + t.title + '“ ist länger als ' + max + ' Minuten');
      if (v.explicit === 'Nein' && t.explicit) throw new Error('„' + t.title + '“ ist als explizit markiert');
      const id = await deviceId('');
      await api('POST', '/me/player/queue?uri=' + encodeURIComponent(t.uri) + (id ? '&device_id=' + encodeURIComponent(id) : ''));
      return { save: Object.assign({ ok: true }, t) };
    },
    async save(v) {
      const c = await current(); const t = c && c.item; if (!t) throw new Error('Gerade läuft kein Song');
      await api('PUT', '/me/library?uris=' + encodeURIComponent(t.uri));
      const pl = String(v.playlist || '').trim(); let inPl = '';
      if (pl && pl !== NO_PLAYLIST) { const p = await playlistByName(pl); await api('POST', '/playlists/' + p.id + '/items', { uris: [t.uri] }); inPl = p.name; }
      return { save: Object.assign(trackInfo(t), { playlist: inPl }) };
    },
    async playlists() { return { save: await playlists() }; },
    async randTrack(v) {
      const from = String(v.from || LIKED);
      let items;
      if (from === LIKED) items = (await allPages('/me/tracks?limit=50', 6)).map((x) => x.track || x.item);
      else { const p = await playlistByName(from); items = (await allPages('/playlists/' + p.id + '/items?limit=50', 6)).map((x) => x.track || x.item); }
      items = items.filter((x) => x && x.uri && /^spotify:track:/.test(x.uri));
      if (!items.length) throw new Error('Keine Songs gefunden in „' + from + '“');
      const t = pick(items); const id = await deviceId('');
      await api('PUT', '/me/player/play' + dq(id), { uris: [t.uri] });
      return { save: trackInfo(t) };
    },
    async randPlaylist() {
      const L = await playlists(); if (!L.length) throw new Error('Keine Playlists gefunden');
      const p = pick(L); const id = await deviceId('');
      await api('PUT', '/me/player/play' + dq(id), { context_uri: p.uri });
      return { save: p };
    },
    async randAlbum() {
      const L = (await allPages('/me/albums?limit=50', 6)).map((x) => x.album || x.item).filter((a) => a && a.uri);
      if (!L.length) throw new Error('Keine gespeicherten Alben gefunden');
      const a = pick(L); const id = await deviceId('');
      await api('PUT', '/me/player/play' + dq(id), { context_uri: a.uri });
      return { save: { name: a.name, artist: (a.artists || []).map((x) => x.name).join(', '), url: (a.external_urls || {}).spotify || '', uri: a.uri, cover: ((a.images || [])[0] || {}).url || '' } };
    },
  },
});
