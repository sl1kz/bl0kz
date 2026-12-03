// bl0kz-Extension: ElevenLabs (Text to Speech)
// Läuft abgeschottet in bl0kz. Verfügbar ist nur das Objekt `bl0kz` (siehe extensions/README.md).

const BASE = 'https://api.elevenlabs.io';
const STD = 'Standard (Extension)';
const fmt = (n) => Number(n || 0).toLocaleString('de-DE');

let cache = null;            // { models, voices, sub, at }
const prepared = {};         // vorbereitete Ansagen: id → Promise<{ base64, mime, voice, text, ms, file }>
let nPrep = 0;
const lastByRun = {};        // letzte vorbereitete Ansage je Ablauf
let lastAny = '';
const LAST = 'Letzte vorbereitete Ansage', OWN = 'Eigener Name (anderer Button) …';

async function apiKey() {
  const k = String((await bl0kz.settings.get('apiKey')) || '').trim();
  if (!k) throw new Error('Kein API-Schlüssel – unter Extensions › ElevenLabs eintragen');
  if (!/^sk_/.test(k)) throw new Error('Das ist kein API-Schlüssel – echte Schlüssel beginnen mit „sk_“. Die Schlüssel-ID aus der Liste funktioniert nicht; den Schlüssel selbst zeigt ElevenLabs nur einmal beim Erstellen an.');
  return k;
}
function detail(r) {
  const j = r.json; if (!j || !j.detail) return '';
  return typeof j.detail === 'string' ? j.detail : (j.detail.message || j.detail.status || JSON.stringify(j.detail));
}
async function get(path) {
  const r = await bl0kz.http(BASE + path, { headers: { 'xi-api-key': await apiKey() } });
  if (r.status === 401) throw Object.assign(new Error('API-Schlüssel ungültig oder ohne Berechtigung' + (detail(r) ? ': ' + detail(r) : '')), { code: 401 });
  if (!r.ok) throw new Error('ElevenLabs-Fehler ' + r.status + ' bei ' + path.split('?')[0] + (detail(r) ? ': ' + detail(r) : ''));
  return r.json;
}

async function load(quiet) {
  const ms = await get('/v1/models');
  const models = (ms || []).filter((m) => m.can_do_text_to_speech !== false).map((m) => ({ id: m.model_id, name: m.name || m.model_id, max: m.maximum_text_length_per_request || 0, desc: m.description ? String(m.description).split('. ')[0] : '' }));
  const voices = []; let tok = null;
  for (let i = 0; i < 20; i++) {
    const r = await get('/v2/voices?page_size=100&include_total_count=false' + (tok ? '&next_page_token=' + encodeURIComponent(tok) : ''));
    (r.voices || []).forEach((v) => voices.push({ id: v.voice_id, name: v.name, cat: v.category || 'premade' }));
    if (!r.has_more || !r.next_page_token) break; tok = r.next_page_token;
  }
  voices.sort((a, b) => (a.cat === 'premade') - (b.cat === 'premade') || a.name.localeCompare(b.name));
  let sub = null;
  try { const u = await get('/v1/user/subscription'); sub = { tier: u.tier, used: u.character_count, limit: u.character_limit, reset: u.next_character_count_reset_unix, vUsed: u.voice_slots_used, vLimit: u.voice_limit, pUsed: u.professional_voice_slots_used, pLimit: u.professional_voice_limit, status: u.status }; } catch (e) { /* Schlüssel darf das Kontingent nicht lesen */ }
  cache = { models: models, voices: voices, sub: sub, at: Date.now() };
  await bl0kz.store.set('cache', cache);
  // Standard-Stimme/-Modell setzen, falls noch nichts (Gültiges) gewählt ist
  const curM = await bl0kz.settings.get('model'), curV = await bl0kz.settings.get('voice');
  if (!models.some((m) => m.id === curM) && models[0]) await bl0kz.settings.set('model', models[0].id);
  if (!voices.some((v) => v.name === curV) && voices[0]) await bl0kz.settings.set('voice', voices[0].name);
  bl0kz.status('Verbunden · ' + models.length + ' Modelle · ' + voices.length + ' Stimmen', 'ok');
  bl0kz.refresh();
  if (!quiet) bl0kz.log('Verbunden · ' + models.length + ' Modelle · ' + voices.length + ' Stimmen');
  return cache;
}
async function data() {
  if (cache) return cache;
  const c = await bl0kz.store.get('cache');
  if (c && c.voices) { cache = c; return cache; }
  return load(true);
}

const num = (x) => { const n = parseFloat(String(x == null ? '' : x).replace(',', '.')); return isNaN(n) ? null : n; };

async function generate(v) {
  const key = await apiKey(); const D = await data();
  const vn = !v.voice || v.voice === STD ? await bl0kz.settings.get('voice') : v.voice;
  const voice = (D.voices || []).find((x) => x.name === vn || x.id === vn);
  if (!voice) throw new Error('Stimme „' + (vn || '') + '“ nicht gefunden – unter Extensions › ElevenLabs „Überprüfen“ drücken');
  const model = !v.model || v.model === STD ? await bl0kz.settings.get('model') : v.model;
  const text = String(v.text || ''); if (!text.trim()) throw new Error('Kein Text');
  const vs = {};
  if (v.adv === 'An') {
    if (num(v.stab) !== null) vs.stability = num(v.stab);
    if (num(v.sim) !== null) vs.similarity_boost = num(v.sim);
    if (num(v.style) !== null) vs.style = num(v.style);
    if (num(v.speed) !== null) vs.speed = num(v.speed);
    if (v.boost === 'An' || v.boost === 'Aus') vs.use_speaker_boost = v.boost === 'An';
  }
  const body = { text: text, model_id: model || undefined }; if (Object.keys(vs).length) body.voice_settings = vs;
  const t0 = Date.now();
  bl0kz.log('Erzeuge Ansage mit ' + voice.name + (model ? ' (' + model + ')' : '') + ': „' + (text.length > 60 ? text.slice(0, 60) + '…' : text) + '“');
  const r = await bl0kz.http(BASE + '/v1/text-to-speech/' + encodeURIComponent(voice.id) + '?output_format=mp3_44100_128', { method: 'POST', as: 'base64', headers: { 'xi-api-key': key, 'Content-Type': 'application/json', Accept: 'audio/mpeg' }, body: body });
  if (!r.ok) throw new Error('Fehler ' + r.status + (detail(r) ? ': ' + detail(r) : ' – Details im Event Log unter Debug'));
  bl0kz.log('Ansage erzeugt in ' + ((Date.now() - t0) / 1000).toFixed(1) + ' s');
  const A = { base64: r.base64, mime: r.mime || 'audio/mpeg', voice: voice.name, text: text, ms: mp3Ms(r.base64), file: '' };
  if ((await bl0kz.settings.get('history')) !== 'Aus') {
    try { A.file = (await bl0kz.audio.save(A, 'history/' + stamp() + '.mp3')) || ''; } catch (e) { bl0kz.log('Ansage konnte nicht als MP3 gespeichert werden: ' + e.message); }
  }
  return A;
}

// Länge einer MP3 mit 128 kbit/s (so liefert ElevenLabs sie an) in ms
function mp3Ms(b64) { const s = String(b64 || ''); const pad = s.endsWith('==') ? 2 : s.endsWith('=') ? 1 : 0; const bytes = Math.max(0, s.length * 3 / 4 - pad); return Math.round(bytes * 8 / 128); }
let lastStamp = '', stampN = 0;
function stamp() {
  const d = new Date(); const p = (n) => String(n).padStart(2, '0');
  const t = 'Ansage_' + d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()) + '_' + p(d.getHours()) + '-' + p(d.getMinutes()) + '-' + p(d.getSeconds());
  if (t === lastStamp) { stampN++; return t + '_' + (stampN + 1); } lastStamp = t; stampN = 0; return t;
}

// ---------- Drehregler: Gesamt-Lautstärke für alle Ansagen (wird mit der Lautstärke im Block verrechnet)
let master = null, masterMuted = null, masterSave = null;
async function getMaster() { if (master === null) { const m = await bl0kz.store.get('master'); master = typeof m === 'number' ? m : 100; } return master; }
function setMaster(n) { master = Math.max(0, Math.min(100, Math.round(Number(n) || 0))); if (masterSave) clearTimeout(masterSave); masterSave = setTimeout(() => { masterSave = null; bl0kz.store.set('master', master); }, 600); }

async function play(A, v, ctx) {
  const out = v.out === 'OBS-Medienquelle' ? 'obs' : v.out === 'Overlay (Browserquelle)' ? 'overlay' : 'device';
  const wait = v.wait === 'Nicht warten' ? 'none' : v.wait === 'Bis die Ansage startet' ? 'start' : 'end';
  bl0kz.log('Spiele Ansage ab (' + A.voice + ')');
  const r = await bl0kz.audio.play({ base64: A.base64, mime: A.mime, file: A.file || '' }, { volume: Math.round((num(v.vol) == null ? 100 : num(v.vol)) * (await getMaster()) / 100), device: v.dev || '', out: out, obs: v.obs || '', source: v.source || '', wait: wait, run: ctx && ctx.run });
  if (wait === 'end') bl0kz.log('Ansage fertig');
  return { save: r && r.ms != null ? r.ms : 0 };
}

bl0kz.register({
  async start() {
    const k = String((await bl0kz.settings.get('apiKey')) || '').trim();
    if (!k) { bl0kz.status('Noch kein API-Schlüssel eingetragen'); return; }
    try { await load(true); } catch (e) { bl0kz.status(e.message, 'err'); }
  },

  knobs: {
    async volume(op, v) {
      if (op === 'get') return await getMaster();
      if (op === 'set') { setMaster(v); if (master > 0) masterMuted = null; return true; }
      if (op === 'mute') {
        if (masterMuted !== null) { setMaster(masterMuted); masterMuted = null; bl0kz.knobValue('volume', master); bl0kz.log('Ansagen wieder laut (' + master + ' %)'); return false; }
        masterMuted = (await getMaster()) || 100; setMaster(0); bl0kz.knobValue('volume', 0); bl0kz.log('Ansagen stumm'); return true;
      }
      return null;
    },
  },

  actions: {
    async check() { try { const c = await load(false); return 'ElevenLabs: ' + c.models.length + ' Modelle und ' + c.voices.length + ' Stimmen gefunden'; } catch (e) { bl0kz.status(e.message, 'err'); throw e; } },
    async historyOpen() { await bl0kz.files.openFolder('history'); return ''; },
  },

  options: {
    async voices() { return ((await data()).voices || []).map((v) => v.name); },
    async voicesBlock() { return [STD].concat(((await data()).voices || []).map((v) => v.name)); },
    async models() { return ((await data()).models || []).map((m) => m.id); },
    async modelsBlock() { return [STD].concat(((await data()).models || []).map((m) => m.id)); },
    async quota() {
      let D; try { D = await data(); } catch (e) { return []; }
      const Q = D.sub; const out = [{ header: 'Kontingent' }];
      if (!Q) { out.push({ label: 'Nicht lesbar', desc: 'Dein API-Schlüssel darf die Kontodaten nicht lesen. Bei ElevenLabs unter API Keys beim Schlüssel „User“ auf Lesen erlauben und hier erneut „Überprüfen“ drücken.' }); return out; }
      const lim = Number(Q.limit) || 0, used = Number(Q.used) || 0, pct = lim ? Math.min(100, used / lim * 100) : 0;
      const rd = Q.reset ? new Date(Q.reset * 1000) : null; const days = rd ? Math.max(0, Math.ceil((rd - Date.now()) / 86400000)) : null;
      out.push({ label: fmt(used) + ' von ' + fmt(lim) + ' Zeichen verbraucht', bar: { pct: pct, desc: fmt(Math.max(0, lim - used)) + ' Zeichen übrig' + (rd ? ' · wird am ' + rd.toLocaleDateString('de-DE') + ' zurückgesetzt' + (days !== null ? ' (in ' + days + (days === 1 ? ' Tag)' : ' Tagen)') : '') : '') } });
      out.push({ label: 'Tarif', desc: String(Q.tier || '–') + (Q.status ? ' · Status: ' + Q.status : '') });
      if (Q.vLimit != null) out.push({ label: 'Stimmen-Plätze', desc: fmt(Q.vUsed) + ' von ' + fmt(Q.vLimit) + ' belegt' });
      if (Q.pLimit) out.push({ label: 'Professionelle Stimmen', desc: fmt(Q.pUsed) + ' von ' + fmt(Q.pLimit) + ' belegt' });
      return out;
    },
    async voiceList() {
      let D; try { D = await data(); } catch (e) { return []; }
      const CAT = { cloned: 'Geklont', generated: 'Generiert', professional: 'Professionell', premade: 'Standard' };
      const own = D.voices.filter((v) => v.cat !== 'premade'), pre = D.voices.filter((v) => v.cat === 'premade');
      const out = [{ header: 'Modelle (' + D.models.length + ')' }];
      D.models.forEach((m) => out.push({ label: m.name, desc: m.id + (m.max ? ' · bis ' + fmt(m.max) + ' Zeichen pro Anfrage' : '') + (m.desc ? ' · ' + m.desc : '') }));
      out.push({ header: 'Eigene Stimmen (' + own.length + ')' });
      if (!own.length) out.push({ label: 'Keine eigenen Stimmen', desc: 'Geklonte oder generierte Stimmen aus deinem ElevenLabs-Konto erscheinen hier' });
      own.forEach((v) => out.push({ label: v.name, desc: v.id, tag: CAT[v.cat] || v.cat }));
      out.push({ header: 'Standard-Stimmen (' + pre.length + ')' }, { label: pre.length + ' Stimmen von ElevenLabs', desc: pre.map((v) => v.name).join(', ') });
      return out;
    },
  },

  blocks: {
    async speak(v, ctx) { return play(await generate(v), v, ctx); },
    async prepare(v, ctx) {
      const name = String(v.var || 'Ansage').replace(/^\{|\}$/g, '').trim() || 'Ansage';
      const id = 'tts:' + (++nPrep);
      const p = generate(v); prepared[id] = p;
      const run = String((ctx && ctx.run) || ''); if (run) lastByRun[run] = id; lastAny = id;
      p.catch((e) => bl0kz.log('Ansage „' + name + '“ konnte nicht erzeugt werden: ' + e.message));
      setTimeout(() => { delete prepared[id]; if (run && lastByRun[run] === id) delete lastByRun[run]; }, 15 * 60000);
      const out = { vars: { [name]: id } };
      if (v.wait === 'Bis sie fertig erzeugt ist') { try { const A = await p; if (String(v.save || '').trim()) out.save = A.ms; } catch (e) { /* oben geloggt */ } }
      return out;
    },
    async play(v, ctx) {
      const sel = String(v.var || '').trim(); const run = String((ctx && ctx.run) || '');
      const h = !sel || sel === LAST ? (lastByRun[run] || lastAny) : sel === OWN ? String(v.own || '').trim() : sel; const p = prepared[h];
      if (!p) throw new Error(sel === OWN && !String(v.own || '').trim() ? 'Kein Name der Ansage eingetragen' : 'Keine vorbereitete Ansage gefunden – vorher „ElevenLabs: Prepare Speech“ ausführen');
      let A; const t0 = Date.now();
      try { A = await p; } catch (e) { throw new Error('Die vorbereitete Ansage ist fehlgeschlagen'); }
      if (Date.now() - t0 > 200) bl0kz.log('Auf die Ansage ' + ((Date.now() - t0) / 1000).toFixed(1) + ' s gewartet');
      return play(A, v, ctx);
    },
    async wait(v, ctx) {
      const scope = v.mode === 'Alle Ansagen (alle Buttons)' ? 'all' : v.mode === 'Letzte Ansage dieses Ablaufs' ? 'last' : 'run';
      const r = await bl0kz.audio.wait({ scope: scope, run: ctx && ctx.run, timeout: num(v.timeout) || 0 });
      if (!r.waited) bl0kz.log('Wait For Speech: keine laufende Ansage – geht sofort weiter');
      else if (r.timeout) bl0kz.log('Wait For Speech: Timeout nach ' + v.timeout + ' ms');
      else bl0kz.log('Wait For Speech: Ansage fertig');
    },
  },
});
