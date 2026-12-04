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
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const qs = (o) => Object.keys(o || {}).map((k) => '&' + k + '=' + encodeURIComponent(o[k] == null ? '' : o[k])).join('');
  const api = (p, o) => fetch('/api/cc/' + p + '?k=' + K + qs(o)).then((r) => r.json()).catch((e) => ({ error: String(e && e.message || e) }));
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
    { id: 'sub', name: 'Subs & Bits', c: '#f2c94c', tt: ['tw.sub', 'tw.giftbomb', 'tw.bits', 'tw.powerup', 'tw.combo', 'tw.watchstreak'] },
    { id: 'follow', name: 'Follows', c: '#ff5c8a', tt: ['tw.follow'] },
    { id: 'raid', name: 'Raids', c: '#4dd0e1', tt: ['tw.raid', 'tw.shoutout', 'tw.shoutoutout'] },
    { id: 'reward', name: 'Kanalpunkte', c: '#a98bff', tt: ['tw.reward', 'tw.autoreward'] },
    { id: 'hype', name: 'Hype & Umfragen', c: '#ff8a3d', tt: ['tw.hype', 'tw.poll', 'tw.prediction', 'tw.goal', 'tw.charity', 'tw.announce'] },
    { id: 'mod', name: 'Moderation', c: '#8d87c0', tt: ['tw.moderation', 'tw.ban', 'tw.shield'] },
    { id: 'run', name: 'Buttons & Commands', c: '#e4ff00', k: ['run', 'cmd'] },
    { id: 'clip', name: 'Clips', c: '#ff0082', k: ['clip', 'twclip'] },
    { id: 'other', name: 'Sonstiges', c: '#a49fcf' },
  ];
  const catOf = (it) => { if (it.k === 'msg') return 'chat'; for (const c of CATS) { if (c.k && c.k.indexOf(it.k) >= 0) return c.id; if (c.tt && it.k === 'ev' && c.tt.indexOf(it.tt) >= 0) return c.id; } return it.k === 'ev' ? 'other' : ''; };
  const CC = {}; CATS.forEach((c) => { CC[c.id] = c; });
  let filt = {}; try { filt = JSON.parse(localStorage.getItem('bl0kz.ccFilt') || '{}'); } catch (e) {}
  const filtOn = (id) => filt[id] !== false;

  let jump0 = true; try { jump0 = localStorage.getItem('bl0kz.ccJump') !== '0'; } catch (e) {}
  const S = { jump: jump0, v0: 0, v1: 1, streams: [], cur: null, items: [], del: {}, em: {}, bd: {}, vods: [], tw: null, clips: [], twClips: null, src: null, P: null, tab: 'vod', R0: 0, R1: 1, shown: -1, hi: [], follow: true };

  // ---------------------------------------------------------------- Streams laden
  async function boot(again) {
    const info = await api('info');
    if (info && !info.error) INFO = Object.assign(INFO, info);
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
    const now = new Date(); S.calY = now.getFullYear(); S.calM = now.getMonth();
    const want = Q.get('dir'); const t = Number(Q.get('t')) || 0;
    let pick = want ? out.find((x) => x.name === want) : null;
    if (!pick && t) pick = out.find((x) => t >= x.start - 60000 && t <= (x.end || Date.now()) + 60000);
    S.range = null; if (pick && pick.start < Date.now() - 7 * 864e5) { const d = new Date(pick.start); S.calY = d.getFullYear(); S.calM = d.getMonth(); const a = new Date(pick.start); a.setHours(0, 0, 0, 0); const e = new Date(a); e.setDate(e.getDate() + 1); S.range = [a.getTime(), e.getTime()]; }
    if (again) return;
    renderCal(); renderList();
    if (!pick) pick = listed()[0];
    if (pick) select(pick, t || 0, Q.get('src') || '');
    else if (!out.length) $('vid').innerHTML = '<div class="msg"><b>Noch keine Streams</b>' + (INFO.base ? 'Sobald du live gehst, legt bl0kz hier einen Ordner an.' : 'Lege unter Einstellungen › Content Creator einen Content-Ordner fest.') + '</div>';
  }
  // Woche (Montag 0:00 bis Montag 0:00) zu einem Zeitpunkt
  function weekOf(ms) { const d = new Date(ms); d.setHours(0, 0, 0, 0); const wd = (d.getDay() + 6) % 7; d.setDate(d.getDate() - wd); const a = d.getTime(); const e = new Date(a); e.setDate(e.getDate() + 7); return [a, e.getTime()]; }
  function listed() { const R = S.range || [Date.now() - 7 * 864e5, Date.now() + 864e5]; return S.streams.filter((s) => s.start < R[1] && (s.end || Date.now()) >= R[0]); }
  const MON = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];
  function renderCal() {
    const y = S.calY, m = S.calM; const now = new Date(); const minY = 2026;
    const first = new Date(y, m, 1); const start = new Date(first); start.setDate(1 - ((first.getDay() + 6) % 7));
    const cnt = (a, b) => S.streams.filter((s) => s.start >= a && s.start < b).length;
    let html = '<div class="ch"><button id="cY0" title="Jahr zurück" aria-label="Jahr zurück"' + (y <= minY ? ' disabled' : '') + '>«</button><button id="cM0" title="Monat zurück" aria-label="Monat zurück"' + (y <= minY && m <= 0 ? ' disabled' : '') + '>‹</button><b>' + MON[m] + ' ' + y + '</b><button id="cM1" title="Monat vor" aria-label="Monat vor"' + (y >= now.getFullYear() && m >= now.getMonth() ? ' disabled' : '') + '>›</button><button id="cY1" title="Jahr vor" aria-label="Jahr vor"' + (y >= now.getFullYear() ? ' disabled' : '') + '>»</button></div><div class="wd">' + ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'].map((x) => '<span>' + x + '</span>').join('') + '</div>';
    const d = new Date(start); const today = new Date(); today.setHours(0, 0, 0, 0);
    for (let w = 0; w < 6; w++) {
      const wa = d.getTime(); const we = new Date(d); we.setDate(we.getDate() + 7); const n = cnt(wa, we.getTime());
      if (w > 3 && d.getMonth() !== m) break;
      void n; html += '<div class="wk">';
      for (let i = 0; i < 7; i++) { const da = d.getTime(); const de = new Date(d); de.setDate(de.getDate() + 1); const has = cnt(da, de.getTime()); const on = S.range && S.range[0] === da; html += '<span class="d' + (d.getMonth() !== m ? ' out' : '') + (has ? ' has' : '') + (on ? ' on' : '') + (da === today.getTime() ? ' today' : '') + '" data-a="' + da + '" style="--a:' + (has ? Math.min(0.75, 0.3 + has * 0.15) : 0) + '" title="' + (has ? has + ' Stream' + (has === 1 ? '' : 's') : 'Kein Stream') + '">' + d.getDate() + '</span>'; d.setDate(d.getDate() + 1); }
      html += '</div>';
    }
    $('cal').innerHTML = html;
    const mv = (dm) => { let yy = S.calY, mm = S.calM + dm; while (mm < 0) { mm += 12; yy--; } while (mm > 11) { mm -= 12; yy++; } if (yy < minY) { yy = minY; mm = 0; } if (yy > now.getFullYear() || (yy === now.getFullYear() && mm > now.getMonth())) { yy = now.getFullYear(); mm = now.getMonth(); } S.calY = yy; S.calM = mm; renderCal(); };
    $('cY0').onclick = () => mv(-12); $('cY1').onclick = () => mv(12); $('cM0').onclick = () => mv(-1); $('cM1').onclick = () => mv(1);
    $('cal').querySelectorAll('.d').forEach((el) => { el.onclick = () => { const a = +el.dataset.a; const e = new Date(a); e.setDate(e.getDate() + 1); S.range = [a, e.getTime()]; renderCal(); renderList(); }; });
  }
  $('btnLast7').onclick = () => { S.range = null; const n = new Date(); S.calY = n.getFullYear(); S.calM = n.getMonth(); renderCal(); renderList(); };
  function renderList() {
    const L = $('list'); const items = listed();
    if (S.range) { const a = new Date(S.range[0]); $('listHead').textContent = a.toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'long' }); } else $('listHead').textContent = 'Letzte 7 Tage';
    $('btnLast7').style.display = S.range ? '' : 'none';
    if (!items.length) { L.innerHTML = '<div class="empty">' + (S.streams.length ? 'An diesem Tag gab es keinen Stream. Im Kalender sind Tage mit Streams farbig – klick einen an.' : 'Noch keine Streams. Sobald du live gehst, erscheinen sie hier.') + '</div>'; return; }
    L.innerHTML = items.map((s) => { const i = S.streams.indexOf(s); const m = s.meta || {}; const live = s.kind === 'local' && !s.end; const dur = s.end ? hms((s.end - s.start) / 1000) : 'läuft'; const tw = s.twVod || (m.twitch && m.twitch.vodId); return '<button class="st' + (S.cur === s ? ' on' : '') + '" data-i="' + i + '"><span class="ic">' + (s.kind === 'tw' && s.twVod.thumb ? '<img src="' + esc(s.twVod.thumb) + '" alt="">' : live ? '🔴' : s.kind === 'tw' ? '🟣' : '🎬') + '</span><span style="min-width:0"><b>' + esc(m.title || s.name.slice(19) || 'Stream') + '</b><small>' + esc(dayStr(s.start)) + ' · ' + clock(s.start) + ' · ' + dur + '</small><small>' + (live ? '<span class="tag live">LIVE</span>' : '') + (m.game ? '<span class="tag">' + esc(m.game) + '</span>' : '') + ((m.clips || 0) ? '<span class="tag">' + m.clips + ' Clips</span>' : '') + ((m.vods || []).length ? '<span class="tag">💾 VOD</span>' : '') + (tw ? '<span class="tag">🟣 Twitch</span>' : '') + (s.kind === 'tw' ? '<span class="tag">nicht aufgezeichnet</span>' : '') + '</small></span></button>'; }).join('');
    L.querySelectorAll('.st').forEach((b) => { b.onclick = () => select(S.streams[+b.dataset.i]); });
  }
  // ---------------------------------------------------------------- Stream öffnen
  async function select(s, at, srcWant) {
    S.cur = s; renderList(); stopPlayer();
    const m = s.meta || {};
    $('title').firstChild.textContent = m.title || s.name;
    $('subtitle').textContent = dayStr(s.start) + ' · ' + clock(s.start) + (s.end ? '–' + clock(s.end) : ' · läuft') + (m.game ? ' · ' + (m.games || []).map((g) => g.name).filter((x, i, a) => a.indexOf(x) === i).join(', ') : '');
    $('vid').innerHTML = '<div class="msg">Lädt …</div>'; S.v0 = 0; S.v1 = 1; S.cc = null;
    if (s.kind === 'tw') {
      const v = s.twVod; S.items = []; S.del = {}; S.em = {}; S.bd = {}; S.shown = -1; S.vods = []; S.clips = []; S.twClips = null;
      S.tw = { kind: 'twitch', id: v.id, t0: v.start, dur: v.dur || 0, url: v.url || '' };
      calcRange(); buildChips(); drawTimeline(); updSrcSeg();
      $('cl').innerHTML = '<div class="sys" style="margin-top:20px;line-height:1.6">Für dieses VOD hat bl0kz keinen Chat aufgezeichnet.<br><button class="btn pri" id="twChatDl" style="margin:10px auto 0">⬇ Chat von Twitch laden</button><br>Er wird mit Abzeichen und Emotes in einem eigenen Stream-Ordner gespeichert.</div>'; $('twChatDl').onclick = () => twChatLoad(v.id, '');
      if (S.tab === 'clips') renderClips(); else play(S.tw, at ? (at - S.tw.t0) / 1000 : 0);
      return;
    }
    const [chatTxt, chatTw, em, bd, vodLs, clipLs, expLs] = await Promise.all([ftext(J(s.dir, 'chat.jsonl')), ftext(J(s.dir, 'chat-twitch.jsonl')), fjson(J(s.dir, 'emotes.json')), fjson(J(s.dir, 'badges.json')), ls(J(s.dir, 'VOD')), ls(J(s.dir, 'Clips')), ls(J(s.dir, 'Exporte'))]);
    if (S.cur !== s) return;
    // Chat + Ereignisse
    const items = []; const del = {};
    String(chatTxt || '').split('\n').forEach((ln) => { if (!ln.trim()) return; try { const o = JSON.parse(ln); if (!o || !o.t) return; if (o.k === 'del') { if (o.id) del[o.id] = o.t; return; } if (o.k === 'ban') { (del['@' + String(o.u || '').toLowerCase()] = del['@' + String(o.u || '').toLowerCase()] || []).push(o.t); } items.push(o); } catch (e) {} });
    // Chat von Twitch (nachgeladen) ergänzt die eigene Aufzeichnung – eigene Nachrichten haben Vorrang
    const own = {}; items.forEach((o) => { if (o.id) own[o.id] = 1; }); let twN = 0;
    String(chatTw || '').split('\n').forEach((ln) => { if (!ln.trim()) return; try { const o = JSON.parse(ln); if (!o || !o.t || (o.id && own[o.id])) return; items.push(o); twN++; } catch (e) {} });
    S.hasOwnChat = items.length > twN; S.twChatN = twN; S.hasTwChat = !!String(chatTw || '').trim();
    items.sort((a, b) => a.t - b.t);
    S.items = items; S.del = del; S.em = (em && em.emotes) || {}; S.bd = (bd && bd.badges) || {}; S.shown = -1;
    // lokale VODs
    const mv = m.vods || [];
    S.vods = (vodLs || []).filter((f) => !f.d && VIDEXT.test(f.n)).map((f) => { const full = J(s.dir, 'VOD', f.n); const hit = mv.find((v) => String(v.file || '').split(/[\\/]/).pop() === f.n); const nm = /(\d{4})-(\d\d)-(\d\d)[ _](\d\d)-(\d\d)-(\d\d)/.exec(f.n); const t0 = hit && hit.start ? Date.parse(hit.start) : nm ? new Date(+nm[1], +nm[2] - 1, +nm[3], +nm[4], +nm[5], +nm[6]).getTime() : 0; return { kind: 'local', file: full, name: f.n, size: f.s, t0: t0, mtime: f.m, dur: hit && hit.end && hit.start ? (Date.parse(hit.end) - Date.parse(hit.start)) / 1000 : 0 }; }).sort((a, b) => a.t0 - b.t0);
    // lokale Clips (Infodatei + Video)
    const files = (clipLs || []).filter((f) => !f.d);
    const metas = await Promise.all(files.filter((f) => /\.json$/i.test(f.n)).map((f) => fjson(J(s.dir, 'Clips', f.n))));
    S.clips = metas.filter((c) => c && c.format === 'bl0kz-clip').map((c) => ({ kind: 'clip', title: c.title, by: c.by, file: J(s.dir, 'Clips', c.file), vfile: c.vertical ? J(s.dir, 'Clips', c.vertical) : '', to: Date.parse(c.to || c.savedAt), from: Date.parse(c.from || c.savedAt), len: c.length, trimmed: c.trimmed }));
    files.filter((f) => VIDEXT.test(f.n) && !S.clips.some((c) => c.file.endsWith(f.n) || c.vfile.endsWith(f.n))).forEach((f) => S.clips.push({ kind: 'clip', title: f.n.replace(/\.[^.]+$/, ''), by: '', file: J(s.dir, 'Clips', f.n), vfile: '', to: f.m, from: f.m - 30000, len: 0 }));
    S.clips.sort((a, b) => a.to - b.to);
    S.exports = (expLs || []).filter((f) => !f.d && /\.mp4$/i.test(f.n)).map((f) => ({ title: f.n.replace(/\.mp4$/i, ''), file: J(s.dir, 'Exporte', f.n), m: f.m, size: f.s })).sort((a, b) => b.m - a.m);
    S.twClips = null;
    // Twitch-VOD
    S.tw = s.twVod ? { kind: 'twitch', id: s.twVod.id, t0: s.twVod.start, dur: s.twVod.dur || 0, url: s.twVod.url || '' } : null;
    (s.twVod ? Promise.resolve({ id: s.twVod.id, start: s.twVod.start, dur: s.twVod.dur, url: s.twVod.url }) : api('vod', { dir: s.name })).then((r) => { if (S.cur !== s) return; if (r && r.id) { S.tw = { kind: 'twitch', id: r.id, t0: r.start, dur: r.dur || 0, url: r.url || '', expires: r.expires || '' }; } updSrcSeg(); calcRange(); drawTimeline(); if (!S.P && !S.vods.length && S.tw && S.tab === 'vod') play(S.tw, at ? (at - S.tw.t0) / 1000 : 0); else if (!S.P && !S.vods.length && S.tab === 'vod') noVideo(); });
    calcRange(); buildChips(); drawTimeline(); renderChat(true); updSrcSeg();
    if (S.tab === 'clips') renderClips();
    const vAt = at ? S.vods.find((v) => at >= v.t0 && (!v.dur || at <= v.t0 + v.dur * 1000)) : null;
    if (srcWant !== 'twitch' && S.vods.length) play(vAt || S.vods[0], vAt ? (at - vAt.t0) / 1000 : 0);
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
  function calcRange() {
    const s = S.cur; if (!s) return; let a = s.start, b = s.end || Date.now();
    S.vods.forEach((v) => { if (v.t0) { a = Math.min(a, v.t0); if (v.dur) b = Math.max(b, v.t0 + v.dur * 1000); } });
    if (S.items.length) { a = Math.min(a, S.items[0].t); b = Math.max(b, S.items[S.items.length - 1].t); }
    S.R0 = a; S.R1 = Math.max(a + 60000, b);
    // Highlights: 30-Sekunden-Abschnitte mit viel Chat, Ereignissen und Clips
    const BIN = 30000; const n = Math.ceil((S.R1 - S.R0) / BIN); const sc = new Array(n).fill(0);
    S.items.forEach((it) => { const i = Math.floor((it.t - S.R0) / BIN); if (i < 0 || i >= n) return; const c = catOf(it); sc[i] += c === 'chat' ? 1 : c === 'run' ? 0.5 : c === 'clip' ? 15 : c === 'other' || c === 'mod' ? 1 : 6; });
    const order = sc.map((v, i) => [v, i]).filter((x) => x[0] > 2).sort((x, y) => y[0] - x[0]); const pick = [];
    order.forEach((x) => { if (pick.length < 15 && pick.every((p) => Math.abs(p - x[1]) > 4)) pick.push(x[1]); });
    S.hi = pick.map((i) => S.R0 + i * BIN).sort((x, y) => x - y); S.bins = sc;
  }
  async function twChatLoad(vodId, dirName) {
    const r = await api('twchat', { vod: vodId, dir: dirName || '' }); if (r && r.error) { toast(r.error); return; }
    $('chatDl').disabled = true; const cl = $('cl'); const cur = S.cur;
    const show = (t) => { if (S.cur === cur) { const el = $('dlInfo') || (() => { cl.insertAdjacentHTML('beforeend', '<div class="ev" id="dlInfo" style="--c:#9146ff"></div>'); return $('dlInfo'); })(); el.textContent = t; cl.scrollTop = cl.scrollHeight; } };
    show('Chat wird von Twitch geladen …');
    for (let i = 0; i < 20000; i++) { await new Promise((ok) => setTimeout(ok, 1500)); const j = await api('job', { id: r.job }); if (j.error) { show('Ging nicht: ' + j.error); toast('Chat-Download ging nicht'); $('chatDl').disabled = false; return; } show('Chat wird geladen … ' + Math.round((j.prog || 0) * 100) + ' % · ' + (j.n || 0) + ' Nachrichten'); if (j.done) { toast((j.n || 0) + ' Nachrichten geladen'); await reload(j.dir); return; } }
  }
  async function reload(dirName) { S.streams = []; await boot(true); const s = S.streams.find((x) => x.name === dirName); if (s) { const a = new Date(s.start); a.setHours(0, 0, 0, 0); const e = new Date(a); e.setDate(e.getDate() + 1); S.range = s.start < Date.now() - 7 * 864e5 ? [a.getTime(), e.getTime()] : null; S.calY = a.getFullYear(); S.calM = a.getMonth(); renderCal(); renderList(); select(s); } }
  function updSrcSeg() {
    const dl = $('chatDl'); dl.classList.toggle('hidden', !(S.cur && S.cur.kind === 'local' && S.tw && S.tw.id && !S.hasTwChat)); dl.disabled = false;
    $('chatHead').textContent = S.hasTwChat ? (S.hasOwnChat ? 'Chat · bl0kz + Twitch' : 'Chat · von Twitch') : 'Chat';
    const seg = $('srcSeg'); const [bl, bt] = seg.querySelectorAll('button');
    bl.disabled = !S.vods.length; bt.disabled = !S.tw;
    bl.title = S.vods.length ? 'Lokale Aufnahme' : 'Keine lokale Aufnahme in diesem Stream'; bt.title = S.tw ? 'Twitch-VOD' + (S.tw.expires ? ' (läuft ab: ' + S.tw.expires + ')' : '') : 'Kein Twitch-VOD gefunden';
    const k = S.src ? S.src.kind : ''; bl.classList.toggle('on', k === 'local'); bt.classList.toggle('on', k === 'twitch');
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
    v.onloadedmetadata = () => { if (src.kind === 'clip') src.t0 = src.to - v.duration * 1000; else if (!src.t0) src.t0 = (src.mtime || Date.now()) - v.duration * 1000; src.dur = v.duration; if (atSec > 0) v.currentTime = Math.min(atSec, v.duration - 0.5); calcRange(); drawTimeline(); renderChat(true); if (autoplay) v.play().catch(() => {}); };
    v.onerror = () => { const mkv = /\.(mkv|flv)$/i.test(src.file); box.innerHTML = '<div class="msg"><b>Dieses Video kann der Player nicht abspielen</b>' + (mkv ? 'Aufnahmen im Format MKV/FLV muss bl0kz erst in MP4 umwandeln. Das geht ohne Qualitätsverlust und dauert nur Sekunden bis wenige Minuten.<button class="btn pri" id="remux">In MP4 umwandeln</button>' : esc(src.file)) + '</div>'; const r = $('remux'); if (r) r.onclick = () => remux(src); };
    v.onclick = () => (v.paused ? v.play() : v.pause());
    v.onplay = v.onpause = () => { $('bPlay').textContent = v.paused ? '▶' : '❚❚'; };
    S.P = { el: v, cur: () => v.currentTime, seek: (x) => { v.currentTime = Math.max(0, x); }, play: () => v.play().catch(() => {}), pause: () => v.pause(), paused: () => v.paused, vol: (x) => { v.volume = x; }, rate: (r) => { v.playbackRate = r; }, dur: () => v.duration || 0, destroy: () => { v.pause(); v.removeAttribute('src'); v.load(); } };
    $('quality').classList.add('hidden');
  }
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
      p.addEventListener(E.READY, () => { ready = true; try { p.setVolume(+$('vol').value); } catch (e) {} try { const qs2 = p.getQualities() || []; const sel = $('quality'); sel.innerHTML = qs2.map((q) => '<option value="' + esc(q.group || q.name) + '">' + esc(q.name) + '</option>').join(''); sel.classList.toggle('hidden', !qs2.length); } catch (e) {} drawTimeline(); renderChat(true); });
      p.addEventListener(E.PLAY, () => { paused = false; $('bPlay').textContent = '❚❚'; });
      p.addEventListener(E.PAUSE, () => { paused = true; $('bPlay').textContent = '▶'; });
      p.addEventListener(E.ENDED, () => { paused = true; $('bPlay').textContent = '▶'; });
      S.P = { tw: p, cur: () => { try { return p.getCurrentTime() || 0; } catch (e) { return 0; } }, seek: (x) => { try { p.seek(Math.max(0, x)); } catch (e) {} }, play: () => { try { p.play(); } catch (e) {} }, pause: () => { try { p.pause(); } catch (e) {} }, paused: () => { try { return p.isPaused(); } catch (e) { return paused; } }, vol: (x) => { try { p.setVolume(x); } catch (e) {} }, rate: () => {}, dur: () => { try { return p.getDuration() || src.dur; } catch (e) { return src.dur; } }, destroy: () => { try { p.pause(); } catch (e) {} box.innerHTML = ''; } };
      setTimeout(() => { if (S.src === src && !ready) { const f = box.querySelector('iframe'); if (!f) box.innerHTML = '<div class="msg"><b>Twitch-Player lädt nicht</b>Twitch erlaubt das Einbetten hier vielleicht nicht. Öffne den Player über „Popout“ oder schau das VOD auf Twitch.' + (src.url ? '<a class="btn" href="' + esc(src.url) + '" target="_blank">Auf Twitch öffnen</a>' : '') + '</div>'; } }, 12000);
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
  function seekTo(ms, auto) {
    if (!S.cur) return;
    const inSrc = (src) => src && src.t0 && ms >= src.t0 - 1000 && (!src.dur || ms <= src.t0 + src.dur * 1000 + 1000);
    if (S.src && S.src.kind !== 'none' && inSrc(S.src)) { S.P.seek((ms - S.src.t0) / 1000); return; }
    const v = S.vods.find(inSrc); if (v && S.tab === 'vod') { play(v, (ms - v.t0) / 1000, auto); return; }
    if (S.tw && inSrc(S.tw)) { play(S.tw, (ms - S.tw.t0) / 1000, auto); return; }
    if (S.src && S.src.kind === 'none') { S.P.seek((ms - S.src.t0) / 1000); if (auto) S.P.play(); S.cc = undefined; clipTick(); renderChat(true); return; }
    toast('Für diese Stelle gibt es kein Video – Chat springt trotzdem hin'); if (S.P && S.src) { stopPlayer(); } S.src = { kind: 'none', t0: S.R0, dur: (S.R1 - S.R0) / 1000 }; S.P = mkNone(); S.P.seek((ms - S.R0) / 1000); $('vid').innerHTML = '<div class="msg"><b>Kein Video an dieser Stelle</b>Chat und Timeline laufen trotzdem – mit ▶ weiter.</div>'; renderChat(true);
  }

  // ---------------------------------------------------------------- Chat
  function emImg(key, remote, alt) { const loc = furl(J(INFO.base, 'Emotes', key)); return '<img class="em" src="' + esc(loc) + '" data-r="' + esc(remote || '') + '" alt="' + esc(alt) + '" title="' + esc(alt) + '" onerror="if(this.dataset.r&&this.src!==this.dataset.r){this.src=this.dataset.r}else{this.replaceWith(document.createTextNode(this.alt))}">'; }
  function msgHtml(o, now) {
    const tw = {}; (o.fr || []).forEach((f) => { if (f.ty === 'emote' && f.e) tw[f.x] = f; });
    const words = String(o.m || '').split(/(\s+)/).map((w) => { if (!w.trim()) return w; const f = tw[w]; if (f) return emImg('tw_' + f.e + '.' + (f.a ? 'gif' : 'png'), 'https://static-cdn.jtvnw.net/emoticons/v2/' + f.e + '/' + (f.a ? 'animated' : 'static') + '/dark/2.0', w); const e = S.em[w]; if (e) return emImg(e.s + '_' + e.id + '.' + (e.x || 'png'), e.u, w); return esc(w); }).join('');
    const bd = (o.b || []).map((b) => { const k = b[0] + '/' + b[1]; const B = S.bd[k] || {}; const key = 'badge_' + String(b[0] + '_' + b[1]).replace(/[\\/:*?"<>|\s]/g, '_') + '.png'; return '<img class="bd" src="' + esc(furl(J(INFO.base, 'Emotes', key))) + '" data-r="' + esc(B.u || '') + '" alt="" title="' + esc(B.t || b[0]) + '" onerror="if(this.dataset.r&&this.src!==this.dataset.r){this.src=this.dataset.r}else{this.remove()}">'; }).join('');
    const dt = o.id && S.del[o.id]; const bans = S.del['@' + String(o.u || '').toLowerCase()]; const gone = (dt && dt <= now) || (bans && bans.some((x) => x >= o.t && x <= now));
    return '<div class="m' + (gone ? ' del' : '') + (o.ty === 'channel_points_highlighted' ? ' hi' : '') + '">' + (o.re ? '<span class="re">↪ @' + esc(o.re.u) + ': ' + esc(o.re.m) + '</span>' : '') + '<span class="ts">' + clock(o.t) + '</span>' + bd + '<span class="nm" style="color:' + esc(o.c || '#b8a9ff') + '">' + esc(o.n || o.u) + '</span>: <span class="tx">' + words + (gone ? ' <i>(gelöscht)</i>' : '') + '</span></div>';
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
    if (o.k === 'ev') return '<div class="ev" style="--c:' + (CC[c] || CC.other).c + '"><span class="ts" style="color:#8d87c0;font-size:11px;margin-right:4px">' + clock(o.t) + '</span>' + evText(o) + '</div>';
    if (o.k === 'clip') return '<div class="ev" style="--c:#ff0082">🎬 Clip „' + esc(o.title) + '“' + (o.by ? ' von <b>' + esc(o.by) + '</b>' : '') + ' (' + esc(o.len) + ' s)</div>';
    if (o.k === 'twclip') return '<div class="ev" style="--c:#9146ff">🟣 Twitch-Clip' + (o.title ? ' „' + esc(o.title) + '“' : '') + '</div>';
    if (o.k === 'clear') return '<div class="sys">Chat wurde geleert</div>';
    if (o.k === 'ban') return '<div class="sys">' + esc(o.u) + (o.dur ? ' bekam einen Timeout' : ' wurde gebannt') + '</div>';
    if (o.k === 'sys' || o.k === 'rec') return '<div class="sys">' + clock(o.t) + ' · ' + esc(o.m) + '</div>';
    return '';
  }
  function upper(ms) { let lo = 0, hi = S.items.length; while (lo < hi) { const mid = (lo + hi) >> 1; if (S.items[mid].t <= ms) lo = mid + 1; else hi = mid; } return lo; }
  function renderChat(force) {
    const cl = $('cl'); const now = nowMs(); const idx = upper(now);
    if (!force && idx === S.shown) return;
    const atBottom = cl.scrollHeight - cl.scrollTop - cl.clientHeight < 60;
    if (!force && S.shown >= 0 && idx > S.shown && idx - S.shown < 60) { cl.insertAdjacentHTML('beforeend', S.items.slice(S.shown, idx).map((o) => itemHtml(o, now)).join('')); while (cl.childElementCount > 220) cl.firstElementChild.remove(); }
    else { const from = Math.max(0, idx - 160); cl.innerHTML = S.items.slice(from, idx).map((o) => itemHtml(o, now)).join('') || '<div class="sys" style="margin-top:20px">Noch keine Nachrichten an dieser Stelle</div>'; }
    S.shown = idx;
    if (atBottom || force) cl.scrollTop = cl.scrollHeight;
  }

  // ---------------------------------------------------------------- Timeline
  function buildChips() {
    const have = {}; S.items.forEach((o) => { const c = catOf(o); if (c) have[c] = 1; }); if (S.clips.length) have.clip = 1;
    $('chips').innerHTML = CATS.filter((c) => have[c.id]).map((c) => '<button class="chip' + (filtOn(c.id) ? ' on' : '') + '" data-c="' + c.id + '" style="--c:' + c.c + '"><i></i>' + esc(c.name) + '</button>').join('') + (S.items.length ? '' : '<span style="color:#6f6a9c;font-size:12px">Für diesen Stream wurden keine Chat-Daten aufgezeichnet</span>');
    $('chips').querySelectorAll('.chip').forEach((b) => { b.onclick = () => { filt[b.dataset.c] = !filtOn(b.dataset.c); try { localStorage.setItem('bl0kz.ccFilt', JSON.stringify(filt)); } catch (e) {} buildChips(); drawTimeline(); renderChat(true); }; });
  }
  // Sichtbarer Ausschnitt der Timeline (Zoom): S.v0..S.v1 als Anteil von R0..R1
  const V0 = () => S.R0 + (S.v0 || 0) * (S.R1 - S.R0);
  const V1 = () => S.R0 + (S.v1 == null ? 1 : S.v1) * (S.R1 - S.R0);
  const X = (ms) => ((ms - V0()) / (V1() - V0())) * 100;
  const laneW = () => { const l = $('lanes').querySelector('.lane'); return (l && l.offsetWidth) || 800; };
  // Kleine Balken auf höchstens 5 Zeilen verteilen, wenn sie sich überschneiden
  function pack(list, minPx) {
    const W = laneW(); const minPct = (minPx / W) * 100; const rows = []; const out = [];
    list.forEach((it) => { const a = X(it.a); const b = Math.max(a + minPct, X(it.b)); if (b < -1 || a > 101) return; let r = rows.findIndex((end) => end <= a); if (r < 0) { if (rows.length < 5) { rows.push(0); r = rows.length - 1; } else { r = rows.indexOf(Math.min(...rows)); } } rows[r] = b + minPct * 0.3; const a2 = Math.max(0, a), b2 = Math.min(100, b); if (b2 <= a2) return; out.push({ it: it, a: a2, w: b2 - a2, r: r }); });
    return { items: out, rows: Math.max(1, rows.length) };
  }
  function drawTimeline(K) {
    if (!S.cur) { $('lanes').innerHTML = ''; return; }
    const k = K || 1; const RH = 7 * k; const lanes = [];
    const seg = (a, b, extra, title) => { const x0 = Math.max(0, X(a)), x1 = Math.min(100, Math.max(X(a) + 0.3, X(b))); return x1 > x0 ? '<div class="src" title="' + esc(title) + '" style="' + extra + 'left:' + x0 + '%;width:' + (x1 - x0) + '%"></div>' : ''; };
    const cov = S.vods.filter((v) => v.t0).map((v) => seg(v.t0, v.t0 + (v.dur || 0) * 1000, '', 'Lokal: ' + v.name)).join('') + (S.tw && S.tw.t0 ? seg(S.tw.t0, S.tw.t0 + (S.tw.dur || 0) * 1000, 'background:#4b2a8a;top:11px;', 'Twitch-VOD') : '');
    lanes.push('<div class="lane" style="height:' + 18 * k + 'px"><label>Video</label>' + cov + '</div>');
    if (filtOn('chat') && S.items.length) {
      const N = 160; const a = V0(), span = V1() - a; const cnt = new Array(N).fill(0); S.items.forEach((o) => { if (o.k !== 'msg') return; const i = Math.floor(((o.t - a) / span) * N); if (i >= 0 && i < N) cnt[i]++; }); const m2 = Math.max(1, ...cnt); const w = 100 / N;
      lanes.push('<div class="lane" style="height:' + 26 * k + 'px"><label>Chat</label>' + cnt.map((v, i) => (v ? '<div class="bar2" style="left:' + i * w + '%;width:' + w + '%;height:' + Math.max(8, (v / m2) * 100) + '%" data-tip="' + clock(a + (i * span) / N) + ' · ' + v + ' Nachrichten"></div>' : '')).join('') + '</div>');
    }
    CATS.forEach((c) => {
      if (c.id === 'chat' || c.id === 'clip' || !filtOn(c.id)) return; const its = S.items.filter((o) => catOf(o) === c.id); if (!its.length) return;
      const P = pack(its.map((o) => ({ a: o.t, b: o.t, o: o })), 7);
      lanes.push('<div class="lane" style="height:' + Math.max(15 * k, 4 + P.rows * RH) + 'px"><label>' + esc(c.name) + '</label>' + P.items.map((x) => { const o = x.it.o; return '<div class="pk" style="--c:' + c.c + ';left:' + x.a + '%;width:' + x.w + '%;top:' + (2 + x.r * RH) + 'px;height:' + Math.max(5, 5 * k) + 'px" data-t="' + o.t + '" data-tip="' + esc(clock(o.t, 1) + ' · ' + (o.k === 'ev' ? evText(o).replace(/<[^>]+>/g, '') : o.k === 'run' ? 'Button „' + (o.l || '') + '“' : o.k === 'cmd' ? 'Command ' + (o.tr || '') + (o.u ? ' von ' + o.u : '') : '')) + '"></div>'; }).join('') + '</div>');
    });
    if (filtOn('clip') && (S.clips.length || (S.twClips || []).length)) {
      const all = S.clips.map((c, i) => ({ a: clipT0(c), b: clipT1(c), loc: i })).concat((S.twClips || []).map((c, i) => ({ a: c.start, b: c.start + c.dur * 1000, tw: i })));
      all.sort((x, y) => x.a - y.a); const P = pack(all, 6);
      lanes.push('<div class="lane" style="height:' + Math.max(15 * k, 4 + P.rows * RH) + 'px"><label>Clips</label>' + P.items.map((x) => { const it = x.it; if (it.loc != null) { const c = S.clips[it.loc]; return '<div class="pk" data-clip="' + it.loc + '" style="--c:#ff0082;left:' + x.a + '%;width:' + x.w + '%;top:' + (2 + x.r * RH) + 'px;height:' + Math.max(5, 5 * k) + 'px" data-tip="' + esc('🎬 ' + c.title + (c.by ? ' · von ' + c.by : '') + ' · ' + clock(clipT0(c)) + '–' + clock(clipT1(c))) + '"></div>'; } const c = S.twClips[it.tw]; return '<div class="pk" data-twclip="' + it.tw + '" style="--c:#9146ff;left:' + x.a + '%;width:' + x.w + '%;top:' + (2 + x.r * RH) + 'px;height:' + Math.max(5, 5 * k) + 'px" data-tip="' + esc('🟣 ' + c.title + ' · ' + c.creator) + '"></div>'; }).join('') + '</div>');
    }
    $('lanes').innerHTML = lanes.join('') + '<div class="head" id="head"></div>';
    if (!K) { const avail = $('tl').clientHeight - $('chips').offsetHeight - 52; const used = $('lanes').offsetHeight; const f = used > 0 ? Math.min(4, avail / used) : 1; if (f > 1.08) { drawTimeline(f); return; } }
    updHead(); updZoom();
  }
  function updHead() { const h = $('head'); if (!h) return; const lane = $('lanes').querySelector('.lane'); if (!lane) return; const x = X(nowMs()); h.style.display = x < 0 || x > 100 ? 'none' : ''; h.style.left = (lane.offsetLeft + (x / 100) * lane.offsetWidth) + 'px'; }
  const fracAt = (e) => { const lane = $('lanes').querySelector('.lane'); if (!lane) return -1; const r = lane.getBoundingClientRect(); return (e.clientX - r.left) / r.width; };
  $('lanes').addEventListener('click', (e) => {
    const cl = e.target.closest('[data-clip]'); if (cl) { const c = S.clips[+cl.dataset.clip]; if (c) seekTo(clipT0(c), true); return; }
    const tc = e.target.closest('[data-twclip]'); if (tc) { const c = (S.twClips || [])[+tc.dataset.twclip]; if (c) seekTo(c.start, true); return; }
    const d = e.target.closest('[data-t]'); if (d) { seekTo(+d.dataset.t - 8000, true); return; }
    const f = fracAt(e); if (f < 0 || f > 1) return; seekTo(V0() + f * (V1() - V0()));
  });
  const tip = $('tip');
  $('lanes').addEventListener('mousemove', (e) => { const el = e.target.closest('[data-tip]'); if (!el) { const f = fracAt(e); if (f >= 0 && f <= 1) { tip.textContent = clock(V0() + f * (V1() - V0()), 1); tip.style.display = 'block'; tip.style.left = e.clientX + 12 + 'px'; tip.style.top = e.clientY - 34 + 'px'; return; } tip.style.display = 'none'; return; } tip.textContent = el.dataset.tip; tip.style.display = 'block'; tip.style.left = Math.min(innerWidth - 330, e.clientX + 12) + 'px'; tip.style.top = e.clientY - 34 + 'px'; });
  $('lanes').addEventListener('mouseleave', () => { tip.style.display = 'none'; });
  // Zoom: Mausrad über der Timeline, Ränder/Mitte der Zoom-Leiste ziehen
  const minWin = () => Math.min(1, 30000 / Math.max(1, S.R1 - S.R0));
  function setView(a, b) { const mw = minWin(); if (b - a < mw) { const c = (a + b) / 2; a = c - mw / 2; b = c + mw / 2; } if (a < 0) { b -= a; a = 0; } if (b > 1) { a -= b - 1; b = 1; } S.v0 = Math.max(0, a); S.v1 = Math.min(1, b); drawTimeline(); }
  function updZoom() { const w = $('zwin'); const v0 = S.v0 || 0, v1 = S.v1 == null ? 1 : S.v1; w.style.left = v0 * 100 + '%'; w.style.width = Math.max(1, (v1 - v0) * 100) + '%'; }
  $('lanes').addEventListener('wheel', (e) => { if (!S.cur) return; e.preventDefault(); const v0 = S.v0 || 0, v1 = S.v1 == null ? 1 : S.v1; const span = v1 - v0; if (e.shiftKey) { const d = (e.deltaY || e.deltaX) > 0 ? span * 0.15 : -span * 0.15; setView(v0 + d, v1 + d); return; } const f = Math.min(1, Math.max(0, fracAt(e))); const at = v0 + f * span; const k = e.deltaY > 0 ? 1.25 : 0.8; const ns = Math.min(1, span * k); setView(at - f * ns, at - f * ns + ns); }, { passive: false });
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
  async function renderClips() {
    const box = $('clips'); if (!S.cur) { box.innerHTML = ''; return; }
    const loc = S.clips.map((c, i) => '<div class="card"><div class="th"><video preload="metadata" muted src="' + esc(furl(c.file)) + '#t=1"></video><span class="dur">' + (c.len ? c.len + ' s' : '') + '</span></div><div class="bd2"><b title="' + esc(c.title) + '">🎬 ' + esc(c.title) + '</b><small>' + clock(c.from) + (c.by ? ' · von ' + esc(c.by) : '') + (c.vfile ? ' · + vertikal' : '') + '</small><div class="acts"><button class="btn pri" data-pl="' + i + '">▶ Abspielen</button>' + (c.vfile ? '<button class="btn" data-plv="' + i + '">▯ Vertikal</button>' : '') + '<button class="btn" data-ed="' + i + '" title="Im Schnitt-Fenster bearbeiten">✂</button><button class="btn" data-vod="' + i + '" title="Im VOD an dieser Stelle zeigen">Im VOD</button></div></div></div>').join('');
    const exp = (S.exports || []).map((c, i) => '<div class="card"><div class="th"><video preload="metadata" muted src="' + esc(furl(c.file)) + '#t=1"></video></div><div class="bd2"><b title="' + esc(c.title) + '">⬇ ' + esc(c.title) + '</b><small>' + new Date(c.m).toLocaleString('de-DE', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }) + ' · ' + Math.max(1, Math.round(c.size / 1048576)) + ' MB</small><div class="acts"><button class="btn pri" data-xp="' + i + '">▶ Abspielen</button><button class="btn" data-xe="' + i + '" title="Nochmal schneiden">✂</button></div></div></div>').join('');
    box.innerHTML = '<div style="grid-column:1/-1;display:flex;align-items:center;gap:10px"><b style="font-size:14px">Lokale Clips</b><span style="color:#a49fcf">' + S.clips.length + '</span></div>' + (loc || '<div style="grid-column:1/-1;color:#a49fcf">Keine lokalen Clips in diesem Stream. Lege einen Button mit dem Block „Save Clip“ an, z. B. für <b>!clip</b>.</div>') + (exp ? '<div style="grid-column:1/-1;display:flex;align-items:center;gap:10px;margin-top:10px"><b style="font-size:14px">Exporte</b><span style="color:#a49fcf">' + S.exports.length + '</span></div>' + exp : '') + '<div style="grid-column:1/-1;display:flex;align-items:center;gap:10px;margin-top:10px"><b style="font-size:14px">Twitch-Clips</b><span id="twcN" style="color:#a49fcf">lädt …</span></div><div id="twc" style="display:contents"></div>';
    box.querySelectorAll('[data-pl]').forEach((b) => { b.onclick = () => playClip(S.clips[+b.dataset.pl], false); });
    box.querySelectorAll('[data-plv]').forEach((b) => { b.onclick = () => playClip(S.clips[+b.dataset.plv], true); });
    box.querySelectorAll('[data-ed]').forEach((b) => { b.onclick = () => { const c = S.clips[+b.dataset.ed]; edOpen({ file: c.file, title: c.title, from: c.from }); }; });
    box.querySelectorAll('[data-xp]').forEach((b) => { b.onclick = () => { const c = S.exports[+b.dataset.xp]; setTab('vod', true); play({ kind: 'clip', file: c.file, to: c.m, t0: 0, dur: 0 }, 0, true); }; });
    box.querySelectorAll('[data-xe]').forEach((b) => { b.onclick = () => { const c = S.exports[+b.dataset.xe]; edOpen({ file: c.file, title: c.title }); }; });
    box.querySelectorAll('[data-vod]').forEach((b) => { b.onclick = () => { setTab('vod'); const c = S.clips[+b.dataset.vod]; setTimeout(() => seekTo(c.from, true), 300); }; });
    if (!S.twClips) { const s = S.cur; const r = await api('twclips', { from: new Date(S.R0 - 60000).toISOString(), to: new Date(S.R1 + 60000).toISOString() }); if (S.cur !== s) return; S.twClips = (r && r.clips) || []; S.twErr = (r && r.error) || ''; drawTimeline(); }
    const tw = S.twClips || []; const n = $('twcN');
    $('twc').innerHTML = tw.map((c, i) => '<div class="card"><div class="th"><img src="' + esc(c.thumb) + '" alt=""><span class="dur">' + Math.round(c.dur) + ' s</span></div><div class="bd2"><b title="' + esc(c.title) + '">🟣 ' + esc(c.title) + '</b><small>' + clock(c.start) + ' · von ' + esc(c.creator) + ' · ' + c.views + ' Aufrufe</small><div class="acts"><button class="btn pri" data-tp="' + i + '">▶ Abspielen</button><button class="btn" data-td="' + i + '" title="In den Clips-Ordner dieses Streams laden">⬇ Laden</button><button class="btn" data-te="' + i + '" title="Laden und im Schnitt-Fenster bearbeiten">✂</button></div></div></div>').join('') || '<div style="grid-column:1/-1;color:#a49fcf">Keine Twitch-Clips in diesem Zeitraum.</div>';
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
  $('srcSeg').querySelectorAll('button').forEach((b) => { b.onclick = () => { if (b.disabled) return; const ms = nowMs(); const was = S.P && !S.P.paused(); if (b.dataset.s === 'twitch' && S.tw) play(S.tw, (ms - S.tw.t0) / 1000, was); else if (b.dataset.s === 'local' && S.vods.length) { const v = S.vods.find((x) => ms >= x.t0 && (!x.dur || ms <= x.t0 + x.dur * 1000)) || S.vods[0]; play(v, (ms - v.t0) / 1000, was); } }; });
  $('bPlay').onclick = () => { if (!S.P) return; if (S.P.paused()) { S.P.play(); if (!S.P.el && !S.P.tw) $('bPlay').textContent = '❚❚'; } else { S.P.pause(); if (!S.P.el && !S.P.tw) $('bPlay').textContent = '▶'; } };
  $('bBack').onclick = () => { if (S.P) S.P.seek(S.P.cur() - 10); S.shown = -1; };
  $('bFwd').onclick = () => { if (S.P) S.P.seek(S.P.cur() + 10); };
  $('speed').onchange = () => { if (S.P) S.P.rate(+$('speed').value); const cv = $('cv'); if (cv) cv.playbackRate = +$('speed').value; };
  $('vol').oninput = () => { if (S.P) S.P.vol(+$('vol').value); const cv = $('cv'); if (cv) cv.volume = +$('vol').value; };
  $('quality').onchange = () => { if (S.P && S.P.tw) try { S.P.tw.setQuality($('quality').value); } catch (e) {} };
  $('bJump').onclick = () => { S.jump = !S.jump; try { localStorage.setItem('bl0kz.ccJump', S.jump ? '1' : '0'); } catch (e) {} toast(S.jump ? 'Springt von Clip zu Clip' : 'Läuft durch – auch zwischen den Clips (Chat, Buttons, Ereignisse)'); };
  $('chatDl').onclick = () => { if (S.cur && S.tw) twChatLoad(S.tw.id, S.cur.name); };
  // Clip an der aktuellen Stelle (lokal per ffmpeg oder als Twitch-Clip aus dem VOD)
  $('bClip').onclick = () => {
    if (!S.cur || !S.P || !S.src) { toast('Erst einen Stream abspielen'); return; }
    const k = S.src.kind; const p = $('clipPop'); p.classList.toggle('hidden'); if (p.classList.contains('hidden')) return;
    $('cpLocal').disabled = k !== 'local'; $('cpEd').disabled = k !== 'local'; $('cpTw').disabled = k !== 'twitch';
    $('cpInfo').textContent = 'Endet an der aktuellen Stelle (' + clock(nowMs(), 1) + ' Uhr). ' + (k === 'local' ? 'Lokal: wird aus deiner Aufnahme geschnitten, Länge frei.' : k === 'twitch' ? 'Twitch: 5–60 Sekunden, landet als Clip auf deinem Kanal.' : 'Clips gehen nur aus einem VOD (lokal oder Twitch).');
    $('cpTitle').focus();
  };
  $('cpX').onclick = () => $('clipPop').classList.add('hidden');
  $('cpEd').onclick = () => { if (!S.src || S.src.kind !== 'local') return; const dur = Math.max(1, +$('cpDur').value || 30); const t = S.P.cur(); $('clipPop').classList.add('hidden'); edOpen({ file: S.src.file, a: Math.max(0, t - dur), b: t, title: $('cpTitle').value || 'Clip', from: Math.round(nowMs() - dur * 1000) }); };
  $('cpLocal').onclick = async () => { const dur = Math.max(1, +$('cpDur').value || 30); const t = S.P.cur(); const at = Math.max(0, t - dur); const r = await api('localclip', { p: S.src.file, dir: S.cur.name, at: at, dur: Math.min(dur, t), title: $('cpTitle').value, to: Math.round(nowMs()) }); if (r && r.error) { toast(r.error); return; } $('clipPop').classList.add('hidden'); toast('Clip wird geschnitten …'); for (let i = 0; i < 300; i++) { await new Promise((ok) => setTimeout(ok, 1000)); const j = await api('job', { id: r.job }); if (j.done) { toast(j.error ? 'Ging nicht: ' + j.error : 'Clip gespeichert'); if (!j.error) { const ms = nowMs(); await select(S.cur, ms); } return; } } };
  $('cpTw').onclick = async () => { const dur = Math.min(60, Math.max(5, +$('cpDur').value || 30)); const off = Math.round(S.P.cur()); if (off < dur) { toast('So früh im VOD geht nur ein kürzerer Clip'); return; } const r = await api('twvodclip', { vod: S.tw.id, offset: off, dur: dur, title: $('cpTitle').value || 'Clip' }); if (r && r.error) { toast(r.error); return; } $('clipPop').classList.add('hidden'); S.twClips = null; twClipWait(r.id); };
  $('bHi').onclick = () => { if (!S.hi.length) { toast('Keine Highlights gefunden'); return; } const n = nowMs(); const nx = S.hi.find((t) => t > n + 15000) || S.hi[0]; seekTo(nx - 10000, true); toast('Highlight ' + (S.hi.indexOf(nx) + 1) + ' von ' + S.hi.length + ' · ' + clock(nx)); };
  const chatToggle = (on) => { $('chat').classList.toggle('off', !on); try { localStorage.setItem('bl0kz.ccChat', on ? '1' : '0'); } catch (e) {} if (on) renderChat(true); setTimeout(updHead, 50); };
  $('bChat').onclick = () => chatToggle($('chat').classList.contains('off'));
  $('chatClose').onclick = () => chatToggle(false);
  try { if (localStorage.getItem('bl0kz.ccChat') === '0') $('chat').classList.add('off'); } catch (e) {}
  $('bFull').onclick = () => { const el = $('stagewrap'); if (document.fullscreenElement) document.exitFullscreen(); else if (el.requestFullscreen) el.requestFullscreen().catch(() => toast('Vollbild geht hier nicht – nutze „Popout“')); };
  $('btnFolder').onclick = () => { if (S.cur) api('open', { p: S.cur.dir }); };
  $('btnPop').onclick = () => { const u = location.origin + '/player?k=' + K + '&pop=1' + (S.cur ? '&dir=' + encodeURIComponent(S.cur.name) + '&t=' + Math.round(nowMs()) + '&src=' + (S.src ? S.src.kind : '') : ''); if (S.P) S.P.pause(); api('popout', { url: u }).then((r) => { if (r && r.error) window.open(u, '_blank'); }); };
  $('btnChapters').onclick = () => {
    if (!S.cur) return; const base = S.src && S.src.t0 && S.src.kind !== 'clip' ? S.src.t0 : S.R0; const L = ['00:00:00 Start'];
    const rel = (t) => hms((t - base) / 1000).padStart(8, '0');
    S.items.forEach((o) => { if (o.t < base) return; if (o.k === 'ev' && o.tt === 'tw.update' && o.d) L.push(rel(o.t) + ' ' + (o.d.game ? o.d.game : o.d.title || 'Titel geändert')); else if (o.k === 'ev' && o.tt === 'tw.raid') L.push(rel(o.t) + ' Raid von ' + ((o.d || {}).user || '')); else if (o.k === 'ev' && o.tt === 'tw.hype' && (o.d || {}).kind === 'Gestartet') L.push(rel(o.t) + ' Hype Train'); else if (o.k === 'clip') L.push(rel(o.t - (o.len || 30) * 1000) + ' ' + o.title); });
    const txt = L.join('\n'); (navigator.clipboard ? navigator.clipboard.writeText(txt) : Promise.reject()).then(() => toast(L.length + ' Kapitel kopiert (Zeiten ab Videoanfang)')).catch(() => { prompt('Kapitelliste:', txt); });
  };
  document.addEventListener('keydown', (e) => { if (e.target.closest('input,select,textarea')) return; if (e.code === 'Space') { e.preventDefault(); $('bPlay').click(); } else if (e.code === 'ArrowLeft') $('bBack').click(); else if (e.code === 'ArrowRight') $('bFwd').click(); else if (e.key === 'f') $('bFull').click(); else if (e.key === 'c') $('bChat').click(); });
  addEventListener('resize', () => { clearTimeout(S.rz); S.rz = setTimeout(drawTimeline, 120); });

  // ---------------------------------------------------------------- Schnitt-Fenster
  // E.cuts = Schnittstellen (Sekunden), E.off = entfernte Stücke (Index), E.a/E.b = Anfang/Ende
  const E = { open: false };
  const apiPost = (p, o) => fetch('/api/cc/' + p + '?k=' + K, { method: 'POST', body: JSON.stringify(o) }).then((r) => r.json()).catch((e) => ({ error: String(e && e.message || e) }));
  function edOpen(o) {
    if (!S.cur || S.cur.kind !== 'local') { toast('Schneiden geht mit Dateien im Stream-Ordner'); return; }
    if (S.P) S.P.pause();
    Object.assign(E, { open: true, file: o.file, t0: o.t0 || 0, dur: 0, a: o.a || 0, b: o.b || 0, cuts: [], off: {}, sel: -1, title: o.title || 'Clip', from: o.from || null });
    $('edTitle').value = E.title; $('edSrc').textContent = String(o.file).split(/[\\/]/).pop(); $('edSrc').title = o.file;
    const v = $('ev'); v.src = furl(o.file); v.volume = +$('vol').value;
    v.onloadedmetadata = () => { E.dur = v.duration || 0; if (!E.b || E.b > E.dur) E.b = E.dur; E.a = Math.max(0, Math.min(E.a, E.b - 0.5)); v.currentTime = E.a; edDraw(); };
    v.onerror = () => toast(/\.(mkv|flv)$/i.test(o.file) ? 'MKV erst im Player „In MP4 umwandeln“, dann schneiden' : 'Video lässt sich nicht öffnen');
    v.ontimeupdate = edTick; v.onplay = v.onpause = () => { $('edPlay').textContent = v.paused ? '▶' : '❚❚'; };
    $('ed').classList.remove('hidden'); edDraw();
  }
  function edClose() { const v = $('ev'); v.pause(); v.removeAttribute('src'); v.load(); E.open = false; $('ed').classList.add('hidden'); }
  // Stücke zwischen Anfang, Schnitten und Ende
  function edSegs() { const pts = [E.a].concat(E.cuts.filter((c) => c > E.a + 0.05 && c < E.b - 0.05).sort((x, y) => x - y)).concat([E.b]); const out = []; for (let i = 0; i < pts.length - 1; i++) out.push({ a: pts[i], b: pts[i + 1], keep: !E.off[pts[i].toFixed(2)] }); return out; }
  const EX = (t) => (E.dur ? (t / E.dur) * 100 : 0);
  function edDraw() {
    const tr = $('edTrack'); const segs = edSegs();
    tr.innerHTML = '<div class="edmask" style="left:0;width:' + EX(E.a) + '%"></div><div class="edmask" style="left:' + EX(E.b) + '%;right:0"></div>' + segs.map((x, i) => '<div class="esg' + (x.keep ? '' : ' off') + (i === E.sel ? ' sel' : '') + '" data-i="' + i + '" style="left:' + EX(x.a) + '%;width:' + (EX(x.b) - EX(x.a)) + '%"><span>' + hms(x.b - x.a).replace(/^0:0?/, '') + (x.keep ? '' : ' · entfernt') + '</span></div>').join('');
    $('edHL').style.left = EX(E.a) + '%'; $('edHR').style.left = EX(E.b) + '%';
    const keep = segs.filter((x) => x.keep).reduce((s2, x) => s2 + (x.b - x.a), 0);
    $('edInfo').textContent = 'Ergebnis: ' + hms(keep).replace(/^0:/, '') + ' · ' + segs.length + ' Stück' + (segs.length === 1 ? '' : 'e') + (segs.some((x) => !x.keep) ? ', davon ' + segs.filter((x) => !x.keep).length + ' entfernt' : '');
    $('edDel').textContent = E.sel >= 0 && segs[E.sel] && !segs[E.sel].keep ? '↩ Stück behalten' : '🗑 Stück entfernen'; $('edDel').disabled = E.sel < 0;
    edTick();
  }
  function edTick() {
    const v = $('ev'); if (!E.open || !E.dur) return; const t = v.currentTime;
    $('edHd').style.left = 'calc(' + EX(t) + '% - 1px)'; $('edTime').textContent = hms(t).replace(/^0:/, '') + ' / ' + hms(E.dur).replace(/^0:/, '');
    if (!v.paused) { if (t >= E.b - 0.03) { v.pause(); v.currentTime = E.b; return; } const segs = edSegs(); const cur = segs.find((x) => t >= x.a && t < x.b); if (t < E.a) v.currentTime = E.a; else if (cur && !cur.keep) { const nx = segs.find((x) => x.a >= cur.b && x.keep); if (nx) v.currentTime = nx.a; else { v.pause(); v.currentTime = E.b; } } }
  }
  setInterval(() => { if (E.open && !$('ev').paused) edTick(); }, 50);
  const edT = (e) => { const r = $('edTl').getBoundingClientRect(); return Math.max(0, Math.min(E.dur, ((e.clientX - r.left) / r.width) * E.dur)); };
  (() => { let drag = null;
    $('edTl').addEventListener('pointerdown', (e) => { if (!E.dur) return; const h = e.target.id === 'edHL' ? 'a' : e.target.id === 'edHR' ? 'b' : ''; if (h) { drag = h; $('edTl').setPointerCapture(e.pointerId); e.preventDefault(); return; } const sg = e.target.closest('.esg'); if (sg) E.sel = +sg.dataset.i; $('ev').currentTime = edT(e); drag = 'p'; $('edTl').setPointerCapture(e.pointerId); edDraw(); });
    $('edTl').addEventListener('pointermove', (e) => { if (!drag) return; const t = edT(e); if (drag === 'a') { E.a = Math.min(t, E.b - 0.5); $('ev').currentTime = E.a; } else if (drag === 'b') { E.b = Math.max(t, E.a + 0.5); $('ev').currentTime = E.b; } else $('ev').currentTime = t; edDraw(); });
    $('edTl').addEventListener('pointerup', () => { drag = null; });
  })();
  $('edPlay').onclick = () => { const v = $('ev'); if (v.paused) { if (v.currentTime >= E.b - 0.05 || v.currentTime < E.a) v.currentTime = E.a; v.play().catch(() => {}); } else v.pause(); };
  $('edIn').onclick = () => { E.a = Math.min($('ev').currentTime, E.b - 0.5); edDraw(); };
  $('edOut').onclick = () => { E.b = Math.max($('ev').currentTime, E.a + 0.5); edDraw(); };
  $('edCut').onclick = () => { const t = $('ev').currentTime; if (t <= E.a + 0.05 || t >= E.b - 0.05) { toast('Schnitt nur zwischen Anfang und Ende'); return; } if (!E.cuts.some((c) => Math.abs(c - t) < 0.05)) E.cuts.push(t); const segs = edSegs(); E.sel = segs.findIndex((x) => Math.abs(x.a - t) < 0.06); edDraw(); };
  $('edDel').onclick = () => { const segs = edSegs(); const x = segs[E.sel]; if (!x) return; const k = x.a.toFixed(2); if (E.off[k]) delete E.off[k]; else { if (segs.filter((y) => y.keep).length <= 1 && x.keep) { toast('Mindestens ein Stück muss bleiben'); return; } E.off[k] = 1; } edDraw(); };
  $('edReset').onclick = () => { E.cuts = []; E.off = {}; E.sel = -1; E.a = 0; E.b = E.dur; edDraw(); };
  $('edX').onclick = $('edCancel').onclick = edClose;
  $('edExport').onclick = async () => {
    const segs = edSegs().filter((x) => x.keep).map((x) => [x.a, x.b]); if (!segs.length) { toast('Nichts zum Exportieren'); return; }
    const title = $('edTitle').value.trim() || E.title; const btn = $('edExport'); btn.disabled = true; $('ev').pause();
    const r = await apiPost('export', { src: E.file, segs: segs, title: title, dir: S.cur.name, from: E.from }); if (r && r.error) { toast(r.error); btn.disabled = false; return; }
    for (let i = 0; i < 7200; i++) { await new Promise((ok) => setTimeout(ok, 800)); const j = await api('job', { id: r.job }); btn.textContent = 'Exportiert … ' + Math.round((j.prog || 0) * 100) + ' %'; if (j.done) { btn.disabled = false; btn.textContent = '⬇ Als MP4 exportieren'; if (j.error) { toast('Export ging nicht: ' + j.error.slice(0, 160)); return; } toast('Fertig: ' + String(j.file || '').split(/[\\/]/).pop() + ' (Ordner „Exporte“)'); edClose(); select(S.cur).then(() => setTab('clips')); return; } }
  };
  document.addEventListener('keydown', (e) => { if (!E.open) return; if (e.target.closest('input,select,textarea')) { if (e.key === 'Escape') e.target.blur(); return; } const v = $('ev'); if (e.key === 'Escape') edClose(); else if (e.code === 'Space') { e.preventDefault(); $('edPlay').click(); } else if (e.key === 's' || e.key === 'S') $('edCut').click(); else if (e.key === 'i' || e.key === 'I') $('edIn').click(); else if (e.key === 'o' || e.key === 'O') $('edOut').click(); else if (e.key === 'Delete' || e.key === 'Backspace') $('edDel').click(); else if (e.code === 'ArrowLeft') v.currentTime = Math.max(0, v.currentTime - (e.shiftKey ? 1 : 1 / 30) * (e.ctrlKey ? 10 : 1) * (e.shiftKey ? 1 : 3)); else if (e.code === 'ArrowRight') v.currentTime = Math.min(E.dur, v.currentTime + (e.shiftKey ? 1 : 1 / 30) * (e.ctrlKey ? 10 : 1) * (e.shiftKey ? 1 : 3)); else return; e.stopImmediatePropagation(); }, true);

  // Takt: Zeit, Abspielkopf, Chat
  setInterval(() => {
    if (!S.cur) return;
    const n = nowMs(); const t = S.P ? S.P.cur() : 0; const d = S.P ? S.P.dur() : 0;
    $('time').textContent = (S.P ? hms(t) + (d ? ' / ' + hms(d) : '') : '–') + ' · ' + clock(n, 1) + ' Uhr';
    if (S.P && !S.P.el && !S.P.tw) $('bPlay').textContent = S.P.paused() ? '▶' : '❚❚';
    const jb = $('bJump'); const jv = !!(S.src && S.src.kind === 'none' && S.clips.length); jb.classList.toggle('hidden', !jv); jb.classList.toggle('pri', S.jump);
    clipTick();
    if (S.P && !S.P.paused() && (S.v1 - S.v0) < 0.999) { const x = X(n); if (x > 95 || x < 0) { const span = S.v1 - S.v0; const f = (n - S.R0) / (S.R1 - S.R0); S.v0 = Math.max(0, f - span * 0.1); S.v1 = Math.min(1, S.v0 + span); drawTimeline(); } }
    updHead(); renderChat(false);
  }, 250);

  boot();
})();
