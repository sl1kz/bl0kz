// bl0kz-Extension: Gemini (Antworten von Google Gemini)
// Läuft abgeschottet in bl0kz. Verfügbar ist nur das Objekt `bl0kz` (siehe extensions/README.md).

const BASE = 'https://generativelanguage.googleapis.com/v1beta';
const STD = 'Standard (Extension)';
const fmt = (n) => Number(n || 0).toLocaleString('de-DE');

let models = null;          // [{ id, name, desc }]
const bad = {};             // Modelle, die Google nicht mehr kennt
const chats = {};           // Gesprächsverläufe: Name → [{ role, parts }]

const ver = (id) => { const m = /gemini-(\d+(?:\.\d+)?)/i.exec(id || ''); return m ? parseFloat(m[1]) : 0; };
function pickDefault(L) {
  const ok = L.filter((m) => !bad[m.id]);
  const fl = ok.filter((m) => /flash/i.test(m.id) && !/lite|preview|exp|image|tts|live|audio/i.test(m.id)).sort((a, b) => ver(b.id) - ver(a.id));
  return ((fl[0] || ok[0]) || {}).id || '';
}

async function apiKey() {
  const k = String((await bl0kz.settings.get('apiKey')) || '').trim();
  if (!k) throw new Error('Kein API-Schlüssel – unter Extensions › Gemini eintragen');
  return k;
}

async function load(quiet) {
  const key = await apiKey(); const L = []; let tok = '';
  for (let i = 0; i < 10; i++) {
    const r = await bl0kz.http(BASE + '/models?pageSize=200' + (tok ? '&pageToken=' + encodeURIComponent(tok) : ''), { headers: { 'x-goog-api-key': key } });
    const j = r.json || {};
    if (!r.ok) throw new Error((r.status === 400 || r.status === 403 ? 'API-Schlüssel ungültig oder ohne Berechtigung' : 'Google antwortet mit Fehler ' + r.status) + (j.error && j.error.message ? ': ' + j.error.message : ''));
    (j.models || []).filter((m) => (m.supportedGenerationMethods || []).indexOf('generateContent') >= 0 && !/embedding|aqa|imagen|tts|image|veo/i.test(m.name))
      .forEach((m) => L.push({ id: String(m.name).replace(/^models\//, ''), name: m.displayName || m.name, desc: m.description ? String(m.description).split('. ')[0] : '' }));
    tok = j.nextPageToken || ''; if (!tok) break;
  }
  L.sort((a, b) => ver(b.id) - ver(a.id) || a.id.localeCompare(b.id));
  models = L; await bl0kz.store.set('models', L);
  const cur = await bl0kz.settings.get('model');
  if (!L.some((m) => m.id === cur) || bad[cur]) await bl0kz.settings.set('model', pickDefault(L));
  bl0kz.status('Verbunden · ' + L.length + ' Modelle verfügbar', 'ok');
  if (!quiet) bl0kz.log('Verbunden · ' + L.length + ' Modelle');
  bl0kz.refresh();
  return L;
}
async function list() {
  if (models) return models;
  const c = await bl0kz.store.get('models'); if (Array.isArray(c) && c.length) { models = c; return c; }
  return load(true);
}

// ---------- Nutzung mitzählen (Google zeigt sie nur in AI Studio)
async function count(meta, blocked) {
  const day = new Date().toISOString().slice(0, 10), mon = day.slice(0, 7);
  const U = (await bl0kz.store.get('usage')) || {};
  const D = U.day === day ? U : Object.assign({}, U, { day: day, req: 0, inTok: 0, outTok: 0, blocked: 0 });
  const M = D.mon === mon ? D : Object.assign(D, { mon: mon, mReq: 0, mTok: 0 });
  const m = meta || {}; const it = m.promptTokenCount || 0, ot = (m.candidatesTokenCount || 0) + (m.thoughtsTokenCount || 0);
  if (blocked) M.blocked = (M.blocked || 0) + 1; else { M.req = (M.req || 0) + 1; M.inTok = (M.inTok || 0) + it; M.outTok = (M.outTok || 0) + ot; M.mReq = (M.mReq || 0) + 1; M.mTok = (M.mTok || 0) + it + ot; }
  await bl0kz.store.set('usage', M);
}

async function ask(v, retried) {
  const key = await apiKey();
  const model = !v.model || v.model === STD ? await bl0kz.settings.get('model') : v.model;
  if (!model) throw new Error('Kein Modell – unter Extensions › Gemini „Überprüfen“ drücken');
  const prompt = String(v.prompt || ''); if (!prompt.trim()) throw new Error('Keine Frage');
  const maxLen = Math.max(0, parseInt(v.maxLen, 10) || 0);
  const persona = String(v.persona || '').trim() + (maxLen ? ' Deine Antwort darf höchstens ' + maxLen + ' Zeichen lang sein.' : '');
  const chat = String(v.chat || '').trim(); const hist = chat ? (chats[chat] = chats[chat] || []) : [];
  const body = { contents: hist.concat([{ role: 'user', parts: [{ text: prompt }] }]), generationConfig: { temperature: parseFloat(v.temp) || 0.5 } };
  if (persona) body.systemInstruction = { parts: [{ text: persona }] };
  const t0 = Date.now();
  bl0kz.log('Frage an ' + model + ': „' + (prompt.length > 70 ? prompt.slice(0, 70) + '…' : prompt) + '“');
  const r = await bl0kz.http(BASE + '/models/' + encodeURIComponent(model) + ':generateContent', { method: 'POST', headers: { 'x-goog-api-key': key, 'Content-Type': 'application/json' }, body: body });
  const j = r.json;
  if (r.status === 404 && !retried) {
    const msg = (j && j.error && j.error.message) || ''; const sug = (/use models\/([\w.\-]+)/i.exec(msg) || [])[1];
    bad[model] = true; let L = []; try { L = await list(); } catch (e) { /* egal */ }
    const next = sug || pickDefault(L);
    if (next && next !== model) {
      bl0kz.log('Modell „' + model + '“ ist nicht mehr verfügbar – wechsle auf „' + next + '“');
      if ((await bl0kz.settings.get('model')) === model) await bl0kz.settings.set('model', next);
      return ask(Object.assign({}, v, { model: next }), true);
    }
  }
  if (r.status === 429) { await count(null, true); throw new Error('Limit bei Google erreicht (429) – zu viele Anfragen in kurzer Zeit oder Tageskontingent aufgebraucht'); }
  if (!r.ok) throw new Error('Fehler ' + r.status + (j && j.error && j.error.message ? ': ' + j.error.message : ' – Details unter Debug'));
  await count(j && j.usageMetadata, false);
  const cand = ((j && j.candidates) || [])[0];
  let text = cand && cand.content && cand.content.parts ? cand.content.parts.map((x) => x.text || '').join('').trim() : '';
  if (!text) bl0kz.log('Keine Antwort (Grund: ' + ((j && j.promptFeedback && j.promptFeedback.blockReason) || (cand && cand.finishReason) || 'unbekannt') + ')');
  if (maxLen && text.length > maxLen) { const cut = text.slice(0, maxLen); const sp = cut.lastIndexOf(' '); text = (sp > maxLen * 0.6 ? cut.slice(0, sp) : cut).replace(/[\s,;:]+$/, '') + '…'; }
  if (chat && text) { hist.push({ role: 'user', parts: [{ text: prompt }] }, { role: 'model', parts: [{ text: text }] }); while (hist.length > 40) hist.shift(); }
  bl0kz.log('Antwort in ' + ((Date.now() - t0) / 1000).toFixed(1) + ' s: „' + (text.length > 90 ? text.slice(0, 90) + '…' : text) + '“');
  return text;
}

bl0kz.register({
  async start() {
    const k = String((await bl0kz.settings.get('apiKey')) || '').trim();
    if (!k) { bl0kz.status('Noch kein API-Schlüssel eingetragen'); return; }
    try { await load(true); } catch (e) { bl0kz.status(e.message, 'err'); }
  },

  actions: {
    async check() { try { const L = await load(false); return 'Gemini: ' + L.length + ' Modelle gefunden'; } catch (e) { bl0kz.status(e.message, 'err'); throw e; } },
    async limits() { await bl0kz.openUrl('https://ai.dev/usage?tab=rate-limit'); },
    async studio() { await bl0kz.openUrl('https://aistudio.google.com/apikey'); },
  },

  options: {
    async models() { try { return (await list()).map((m) => m.id); } catch (e) { return []; } },
    async modelsBlock() { let L = []; try { L = await list(); } catch (e) { /* noch nicht verbunden */ } return [STD].concat(L.map((m) => m.id)); },
    async usage() {
      if (!models) return [];
      const day = new Date().toISOString().slice(0, 10), mon = day.slice(0, 7);
      const U = (await bl0kz.store.get('usage')) || {};
      const req = U.day === day ? U.req || 0 : 0, inT = U.day === day ? U.inTok || 0 : 0, outT = U.day === day ? U.outTok || 0 : 0, bl = U.day === day ? U.blocked || 0 : 0;
      const mReq = U.mon === mon ? U.mReq || 0 : 0, mTok = U.mon === mon ? U.mTok || 0 : 0;
      const lim = parseInt(await bl0kz.settings.get('dayLimit'), 10) || 0;
      const out = [{ header: 'Nutzung (von bl0kz mitgezählt)' }];
      if (lim) { const pct = Math.min(100, req / lim * 100); out.push({ label: fmt(req) + ' von ' + fmt(lim) + ' Anfragen heute', bar: { pct: pct, desc: fmt(Math.max(0, lim - req)) + ' übrig bis zu deinem Tageslimit · setzt sich um Mitternacht zurück' } }); }
      out.push({ label: 'Heute', desc: fmt(req) + ' Anfragen · ' + fmt(inT + outT) + ' Tokens (' + fmt(inT) + ' Frage, ' + fmt(outT) + ' Antwort)' + (bl ? ' · ' + bl + '× Limit erreicht' : '') });
      out.push({ label: 'Dieser Monat', desc: fmt(mReq) + ' Anfragen · ' + fmt(mTok) + ' Tokens' });
      return out;
    },
    async modelList() {
      if (!models) return [];
      return [{ header: 'Modelle (' + models.length + ')' }].concat(models.map((m) => ({ label: m.name, desc: m.id + (m.desc ? ' · ' + m.desc : '') })));
    },
  },

  blocks: {
    async ask(v) {
      if (v.wait === 'Nicht warten') {
        ask(v).catch((e) => bl0kz.log('Frage fehlgeschlagen: ' + e.message));
        return null;
      }
      return { save: await ask(v) };
    },
    async reset(v) { const c = String(v.chat || '').trim(); if (c === '*') { Object.keys(chats).forEach((k) => delete chats[k]); bl0kz.log('Alle Gespräche vergessen'); return; } delete chats[c]; bl0kz.log('Gespräch „' + c + '“ vergessen'); },
  },
});
