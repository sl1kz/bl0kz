// bl0kz – Stream-Deck-Plugin
// Läuft in der Stream-Deck-App (Node.js). Spricht mit bl0kz über die lokale Schnittstelle (nur 127.0.0.1),
// die Adresse und den Schlüssel legt bl0kz in einer kleinen Kopplungsdatei ab.
'use strict';
const net = require('net');
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');
const os = require('os');
const { spawn } = require('child_process');

// ------------------------------------------------------------------ Start-Argumente der Stream-Deck-App
const arg = (n) => { const i = process.argv.indexOf('-' + n); return i >= 0 ? process.argv[i + 1] : ''; };
const SD_PORT = Number(arg('port')); const PLUGIN_UUID = arg('pluginUUID'); const REGISTER = arg('registerEvent');
const A_BUTTON = 'app.bl0kz.streamdeck.button', A_VAR = 'app.bl0kz.streamdeck.variable', A_KNOB = 'app.bl0kz.streamdeck.knob';
const A_PERF = 'app.bl0kz.streamdeck.perf', A_TRIG = 'app.bl0kz.streamdeck.trigger';

// ------------------------------------------------------------------ Kleiner WebSocket-Client (nur Text, wie ihn die Stream-Deck-App braucht)
function wsConnect(port, onOpen, onMessage, onClose) {
  const key = crypto.randomBytes(16).toString('base64');
  const sock = net.connect(port, '127.0.0.1');
  let open = false; let buf = Buffer.alloc(0); let frag = [];
  const frame = (op, payload) => {
    const data = Buffer.isBuffer(payload) ? payload : Buffer.from(String(payload), 'utf8');
    const mask = crypto.randomBytes(4); let head;
    if (data.length < 126) { head = Buffer.alloc(2); head[1] = 0x80 | data.length; }
    else if (data.length < 65536) { head = Buffer.alloc(4); head[1] = 0x80 | 126; head.writeUInt16BE(data.length, 2); }
    else { head = Buffer.alloc(10); head[1] = 0x80 | 127; head.writeBigUInt64BE(BigInt(data.length), 2); }
    head[0] = 0x80 | op;
    const out = Buffer.alloc(data.length); for (let i = 0; i < data.length; i++) out[i] = data[i] ^ mask[i & 3];
    sock.write(Buffer.concat([head, mask, out]));
  };
  sock.on('connect', () => {
    sock.write('GET / HTTP/1.1\r\nHost: 127.0.0.1:' + port + '\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Key: ' + key + '\r\nSec-WebSocket-Version: 13\r\n\r\n');
  });
  sock.on('data', (chunk) => {
    buf = Buffer.concat([buf, chunk]);
    if (!open) {
      const end = buf.indexOf('\r\n\r\n'); if (end < 0) return;
      const head = buf.slice(0, end).toString();
      if (!/^HTTP\/1\.1 101/.test(head)) { sock.destroy(); return; }
      buf = buf.slice(end + 4); open = true; onOpen();
    }
    for (;;) {
      if (buf.length < 2) return;
      const fin = (buf[0] & 0x80) !== 0, op = buf[0] & 0x0f; let len = buf[1] & 0x7f, off = 2;
      const masked = (buf[1] & 0x80) !== 0;
      if (len === 126) { if (buf.length < 4) return; len = buf.readUInt16BE(2); off = 4; }
      else if (len === 127) { if (buf.length < 10) return; len = Number(buf.readBigUInt64BE(2)); off = 10; }
      const mOff = off; if (masked) off += 4;
      if (buf.length < off + len) return;
      let data = buf.slice(off, off + len);
      if (masked) { const m = buf.slice(mOff, mOff + 4); data = Buffer.from(data.map((b, i) => b ^ m[i & 3])); }
      buf = buf.slice(off + len);
      if (op === 0x8) { sock.end(); return; }
      if (op === 0x9) { frame(0xA, data); continue; }
      if (op === 0xA) continue;
      if (op === 0x1 || op === 0x2 || op === 0x0) { frag.push(data); if (fin) { const msg = Buffer.concat(frag).toString('utf8'); frag = []; try { onMessage(JSON.parse(msg)); } catch (e) { log('Nachricht nicht lesbar: ' + e.message); } } }
    }
  });
  sock.on('close', () => onClose && onClose());
  sock.on('error', () => {});
  return { send: (o) => { if (open) frame(0x1, JSON.stringify(o)); } };
}

// ------------------------------------------------------------------ Verbindung zur Stream-Deck-App
let sd = null;
const send = (o) => sd && sd.send(o);
const log = (m) => send({ event: 'logMessage', payload: { message: '[bl0kz] ' + m } });
const setTitle = (ctx, t) => send({ event: 'setTitle', context: ctx, payload: { title: t, target: 0 } });
const setImage = (ctx, img) => send({ event: 'setImage', context: ctx, payload: { image: img, target: 0 } });
const setFeedback = (ctx, p) => send({ event: 'setFeedback', context: ctx, payload: p });
const showAlert = (ctx) => send({ event: 'showAlert', context: ctx });
const toPI = (ctx, action, payload) => send({ event: 'sendToPropertyInspector', context: ctx, action: action, payload: payload });
const saveSettings = (ctx, s) => send({ event: 'setSettings', context: ctx, payload: s });

// ------------------------------------------------------------------ Verbindung zu bl0kz
function pairFile() {
  if (process.platform === 'win32') return path.join(process.env.APPDATA || path.join(os.homedir(), 'AppData', 'Roaming'), 'bl0kz', 'streamdeck.json');
  if (process.platform === 'darwin') return path.join(os.homedir(), 'Library', 'Application Support', 'bl0kz', 'streamdeck.json');
  return path.join(os.homedir(), '.config', 'bl0kz', 'streamdeck.json');
}
let pair = null; let pairAt = 0; let online = false; let lastErr = '';
function readPair() { try { const j = JSON.parse(fs.readFileSync(pairFile(), 'utf8')); if (j && j.port && j.key) return j; } catch (e) { /* noch nicht gekoppelt */ } return null; }
async function api(what, body, query) {
  if (!pair || Date.now() - pairAt > 5000) { pair = readPair(); pairAt = Date.now(); }
  if (!pair) { online = false; lastErr = 'bl0kz läuft nicht oder die Stream-Deck-Verbindung ist dort ausgeschaltet (bl0kz › Extensions › Stream Deck)'; throw new Error(lastErr); }
  const url = 'http://127.0.0.1:' + pair.port + '/api/' + what + '?k=' + encodeURIComponent(pair.key) + (query || '');
  const ctl = new AbortController(); const to = setTimeout(() => ctl.abort(), 4000);
  try {
    const r = await fetch(url, { method: body ? 'POST' : 'GET', body: body ? JSON.stringify(body) : undefined, signal: ctl.signal });
    const j = await r.json();
    if (r.status === 403) { pair = null; throw new Error('Schlüssel passt nicht – bl0kz einmal neu starten'); }
    if (j && j.error) throw new Error(j.error);
    online = true; lastErr = ''; return j;
  } catch (e) {
    online = false; lastErr = e.name === 'AbortError' ? 'bl0kz antwortet nicht' : (/fetch failed|ECONNREFUSED/.test(String(e.message) + String(e.cause && e.cause.code)) ? 'bl0kz läuft nicht' : e.message);
    pair = null; throw new Error(lastErr);
  } finally { clearTimeout(to); }
}

// ------------------------------------------------------------------ Tasten, Drehregler, Anzeige
const C = {}; // context -> { action, s (settings), last: {}, down, timer, longDone }
const esc = (t) => String(t).replace(/[&<>"]/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[m]);
function keyImage(col, opts) {
  const o = opts || {}; const bg = /^#[0-9a-f]{3,8}$/i.test(String(col || '')) ? col : '#1a1335';
  const ring = o.running ? '<rect x="5" y="5" width="134" height="134" rx="22" fill="none" stroke="#ff0082" stroke-width="10"/>' : '';
  const off = o.off ? '<rect width="144" height="144" rx="26" fill="#000" opacity=".55"/><path d="M46 46l52 52M98 46l-52 52" stroke="#ffffff" stroke-width="9" stroke-linecap="round" opacity=".7"/>' : '';
  const warn = o.warn ? '<circle cx="122" cy="22" r="13" fill="#ff3b5c"/><text x="122" y="28" font-size="18" font-family="Arial" font-weight="700" fill="#fff" text-anchor="middle">!</text>' : '';
  const shade = '<rect width="144" height="144" rx="26" fill="url(#g)"/>';
  const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="144" height="144" viewBox="0 0 144 144"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".10"/><stop offset="1" stop-color="#000" stop-opacity=".28"/></linearGradient></defs><rect width="144" height="144" rx="26" fill="' + esc(bg) + '"/>' + shade + ring + off + warn + '</svg>';
  return 'data:image/svg+xml;base64,' + Buffer.from(svg).toString('base64');
}
function upd(ctx, key, val, fn) { const c = C[ctx]; if (!c) return; const k = JSON.stringify(val); if (c.last[key] === k) return; c.last[key] = k; fn(val); }

// ------------------------------------------------------------------ Leistungswerte (OBS über bl0kz, PC direkt hier gemessen)
const PV = {
  cpu: { src: 'obs', label: 'OBS CPU', unit: '%', col: '#7aa7ff', warn: 85, max: 100 },
  fps: { src: 'obs', label: 'FPS', unit: '', col: '#3ddc84', low: true },
  render: { src: 'obs', label: 'Render', unit: 'ms', col: '#c59cff' },
  kbps: { src: 'obs', label: 'Upload', unit: 'kbit/s', col: '#ffb86b' },
  net: { src: 'obs', label: 'Frames Netz', unit: '%', col: '#ff6b86', warn: 1, max: 5 },
  lag: { src: 'obs', label: 'Frames Render', unit: '%', col: '#ff9ec4', warn: 1, max: 5 },
  enc: { src: 'obs', label: 'Frames Encoder', unit: '%', col: '#ffd24d', warn: 1, max: 5 },
  mem: { src: 'obs', label: 'OBS RAM', unit: 'MB', col: '#6fd3c1' },
  cong: { src: 'obs', label: 'Netz-Stau', unit: '%', col: '#ff8f6b', warn: 30, max: 100 },
  live: { src: 'obs', label: 'Stream', unit: '', col: '#ff3b5c' },
  pccpu: { src: 'pc', label: 'PC CPU', unit: '%', col: '#7aa7ff', warn: 90, max: 100 },
  gpu: { src: 'pc', label: 'GPU', unit: '%', col: '#c59cff', warn: 95, max: 100 },
  gtemp: { src: 'pc', label: 'GPU Temp', unit: '°C', col: '#ff9e6b', warn: 83, max: 100 },
  ram: { src: 'pc', label: 'PC RAM', unit: '%', col: '#6fd3c1', warn: 90, max: 100 },
};
const PC = { cpu: null, ram: null, gpu: null, gtemp: null, at: 0 };
let cpuPrev = null;
function pcSample() {
  const L = os.cpus() || []; let idle = 0, tot = 0;
  L.forEach((c) => { const t = c.times || {}; idle += t.idle || 0; tot += (t.user || 0) + (t.nice || 0) + (t.sys || 0) + (t.idle || 0) + (t.irq || 0); });
  if (cpuPrev && tot > cpuPrev.t) PC.cpu = Math.max(0, Math.min(100, 100 * (1 - (idle - cpuPrev.i) / (tot - cpuPrev.t))));
  cpuPrev = { i: idle, t: tot };
  const tm = os.totalmem(); PC.ram = tm ? 100 * (1 - os.freemem() / tm) : null; PC.at = Date.now();
}
// Grafikkarte: zuerst nvidia-smi (Auslastung + Temperatur), sonst Windows-Leistungsindikatoren (nur Auslastung, jede Marke)
const GPU = { proc: null, mode: '', nvFail: false, winFail: false, want: 0, got: 0, lines: '' };
function gpuLine(line) {
  line = String(line).trim(); if (!line) return;
  if (GPU.mode === 'nv') { const p = line.split(','); const u = parseFloat(p[0]), t = parseFloat(p[1]); if (!isNaN(u)) { PC.gpu = u; GPU.got = Date.now(); } if (!isNaN(t)) PC.gtemp = t; }
  else { const v = parseFloat(line.replace(',', '.')); if (!isNaN(v)) { PC.gpu = Math.max(0, Math.min(100, v)); GPU.got = Date.now(); } }
}
function gpuStart() {
  if (GPU.proc) return;
  let cmd, args, mode;
  if (!GPU.nvFail) { mode = 'nv'; cmd = 'nvidia-smi'; args = ['--query-gpu=utilization.gpu,temperature.gpu', '--format=csv,noheader,nounits', '-l', '1']; }
  else if (process.platform === 'win32' && !GPU.winFail) {
    mode = 'win'; cmd = 'powershell.exe';
    const ps = "$ErrorActionPreference='SilentlyContinue'; while ($true) { $s = (Get-CimInstance Win32_PerfFormattedData_GPUPerformanceCounters_GPUEngine | Where-Object { $_.Name -like '*engtype_3D' } | Measure-Object UtilizationPercentage -Sum).Sum; if ($s -eq $null) { $s = 'x' }; [Console]::Out.WriteLine([string]$s); [Console]::Out.Flush(); Start-Sleep -Milliseconds 1500 }";
    args = ['-NoProfile', '-NonInteractive', '-ExecutionPolicy', 'Bypass', '-Command', ps];
  } else return;
  GPU.mode = mode; GPU.got = 0; GPU.lines = '';
  let p; try { p = spawn(cmd, args, { windowsHide: true, stdio: ['ignore', 'pipe', 'ignore'] }); } catch (e) { if (mode === 'nv') GPU.nvFail = true; else GPU.winFail = true; return; }
  GPU.proc = p; const t0 = Date.now();
  p.stdout.on('data', (b) => { GPU.lines += b.toString(); const L = GPU.lines.split(/\r?\n/); GPU.lines = L.pop(); L.forEach(gpuLine); });
  p.on('error', () => { if (mode === 'nv') GPU.nvFail = true; else GPU.winFail = true; });
  p.on('exit', () => { if (GPU.proc === p) GPU.proc = null; if (!GPU.got && Date.now() - t0 < 15000) { if (mode === 'nv') GPU.nvFail = true; else GPU.winFail = true; } });
  setTimeout(() => { if (GPU.proc === p && !GPU.got) { if (mode === 'nv') GPU.nvFail = true; else GPU.winFail = true; try { p.kill(); } catch (e) { /* schon weg */ } } }, 20000);
}
function gpuStop() { if (GPU.proc) { try { GPU.proc.kill(); } catch (e) { /* schon weg */ } GPU.proc = null; } }
const HIST = {}; // Wert -> [{t, v}]
function hist(k, v, t) { const H = HIST[k] || (HIST[k] = []); if (v == null || isNaN(v)) return; if (H.length && t - H[H.length - 1].t < 900) return; H.push({ t: t, v: +v }); if (H.length > 40) H.shift(); }
function perfWanted() { const w = { obs: false, pc: false, gpu: false }; Object.keys(C).forEach((ctx) => { const c = C[ctx]; if (c.action !== A_PERF) return; const d = PV[(c.s || {}).v || 'cpu']; if (!d) return; w[d.src] = true; if ((c.s.v || '') === 'gpu' || c.s.v === 'gtemp') w.gpu = true; }); return w; }
function perfTick(obs) {
  const now = Date.now(); const w = perfWanted();
  if (w.pc && now - PC.at > 950) { pcSample(); hist('pccpu', PC.cpu, now); hist('ram', PC.ram, now); }
  if (w.gpu) { GPU.want = now; gpuStart(); if (GPU.got && now - GPU.got < 5000) { hist('gpu', PC.gpu, now); hist('gtemp', PC.gtemp, now); } } else if (GPU.proc && now - GPU.want > 10000) gpuStop();
  if (obs && obs.s && obs.fresh) Object.keys(PV).forEach((k) => { if (PV[k].src === 'obs' && k !== 'live') hist(k, k === 'cong' ? obs.s.cong * 100 : obs.s[k], now); });
}
function perfValue(k, obs) {
  const d = PV[k];
  if (d.src === 'pc') {
    if (k === 'gpu' || k === 'gtemp') { if (GPU.nvFail && (process.platform !== 'win32' || GPU.winFail || k === 'gtemp')) return { miss: k === 'gtemp' ? 'nur NVIDIA' : 'nicht messbar' }; if (!GPU.got || Date.now() - GPU.got > 5000) return { wait: true }; return { v: k === 'gpu' ? PC.gpu : PC.gtemp }; }
    const v = k === 'pccpu' ? PC.cpu : PC.ram; return v == null ? { wait: true } : { v: v };
  }
  if (!obs || !obs.con) return { miss: 'OBS fehlt' };
  if (!obs.s || !obs.fresh) return { wait: true };
  if (k === 'live') return { live: !!obs.s.live };
  return { v: k === 'cong' ? obs.s.cong * 100 : obs.s[k], target: obs.target };
}
function fmtNum(k, v) { if (v == null || isNaN(v)) return '–'; const d = PV[k]; let n;
  if (k === 'kbps' || k === 'mem') n = Math.round(v).toLocaleString('de-DE');
  else if (k === 'render' || k === 'net' || k === 'lag' || k === 'enc') n = (Math.round(v * 100) / 100).toLocaleString('de-DE');
  else if (k === 'fps') n = (Math.round(v * 10) / 10).toLocaleString('de-DE');
  else n = String(Math.round(v));
  return [n, d.unit || '']; }
function perfImage(s, k, val) {
  const d = PV[k]; const bgc = /^#[0-9a-f]{3,8}$/i.test(String(s.color || '')) ? s.color : '#1a1335';
  const label = s.label != null && s.label !== '' ? String(s.label) : d.label;
  let main = '', unit = '', sub = '', warn = false, bg = bgc, line = s.graph !== false;
  if (val.miss) { main = '–'; sub = val.miss; line = false; }
  else if (val.wait) { main = '…'; line = false; }
  else if (k === 'live') { main = val.live ? 'LIVE' : 'offline'; if (val.live) bg = '#b3122e'; line = false; }
  else {
    const f = fmtNum(k, val.v); main = f[0]; unit = f[1];
    const th = s.warn != null && String(s.warn).trim() !== '' ? parseFloat(String(s.warn).replace(',', '.')) : (k === 'render' && val.target ? 1000 / val.target * 0.8 : k === 'fps' && val.target ? val.target * 0.9 : d.warn);
    if (th != null && !isNaN(th)) warn = d.low ? val.v < th : val.v > th;
  }
  if (warn) bg = '#5c1020';
  const len = main.length + (unit.length > 2 ? 0 : unit.length * 0.6); const fs = len <= 4 ? 44 : len <= 5.5 ? 38 : len <= 7 ? 31 : 25;
  let poly = '';
  const H = HIST[k] || [];
  if (line && H.length > 1) {
    const vs = H.map((x) => x.v); const hi = Math.max.apply(null, vs), lo = Math.min.apply(null, vs);
    let mn = d.max ? 0 : Math.max(0, lo - (hi - lo) * 0.3), mx = d.max ? Math.min(d.max, Math.max(hi * 1.2, d.max * 0.1)) : hi + (hi - lo) * 0.15;
    if (mx - mn < 1e-6) { mx = mn + Math.max(1, Math.abs(mn) * 0.1); }
    const pts = H.map((x, i) => (8 + i / (H.length - 1) * 128).toFixed(1) + ',' + (134 - (x.v - mn) / (mx - mn) * 26).toFixed(1)).join(' ');
    poly = '<polyline points="8,134 ' + pts + ' 136,134" fill="' + esc(d.col) + '" opacity=".18"/><polyline points="' + pts + '" fill="none" stroke="' + esc(d.col) + '" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>';
  }
  const ring = warn ? '<rect x="4" y="4" width="136" height="136" rx="23" fill="none" stroke="#ff3b5c" stroke-width="7"/>' : '';
  const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="144" height="144" viewBox="0 0 144 144"><rect width="144" height="144" rx="26" fill="' + esc(bg) + '"/>' + poly + ring +
    '<text x="72" y="32" font-family="Arial,Helvetica,sans-serif" font-size="19" font-weight="700" fill="#c9c4ef" text-anchor="middle">' + esc(label.slice(0, 14)) + '</text>' +
    '<text x="72" y="' + ((line && poly ? 88 : 92) - (unit.length > 2 ? 12 : 0)) + '" font-family="Arial,Helvetica,sans-serif" font-size="' + fs + '" font-weight="800" fill="#ffffff" text-anchor="middle">' + esc(main) + (unit ? '<tspan font-size="' + Math.round(unit.length > 2 ? fs * 0.42 : fs * 0.6) + '" font-weight="700" fill="#e6e2ff"' + (unit.length > 2 ? ' x="72" dy="' + Math.round(fs * 0.62) + '"' : '') + '>' + esc(unit) + '</tspan>' : '') + '</text>' +
    (sub ? '<text x="72" y="122" font-family="Arial,Helvetica,sans-serif" font-size="16" fill="#a49fcf" text-anchor="middle">' + esc(sub) + '</text>' : '') + '</svg>';
  return 'data:image/svg+xml;base64,' + Buffer.from(svg).toString('base64');
}

function watchItems() {
  const items = []; const seen = {};
  Object.keys(C).forEach((ctx) => { const c = C[ctx]; const s = c.s || {};
    if (c.action === A_BUTTON && s.btn) { if (!seen['b' + s.btn]) { seen['b' + s.btn] = 1; items.push({ t: 'btn', id: s.btn }); } if (s.show === 'var' && s.vsrc && s.vname) items.push({ t: 'var', b: s.vsrc, name: s.vname }); }
    if (c.action === A_VAR && s.vsrc && s.vname) items.push({ t: 'var', b: s.vsrc, name: s.vname });
    if (c.action === A_VAR && s.btn && !seen['b' + s.btn]) { seen['b' + s.btn] = 1; items.push({ t: 'btn', id: s.btn }); }
    if (c.action === A_KNOB && s.btn && !seen['k' + s.btn]) { seen['k' + s.btn] = 1; items.push({ t: 'knob', id: s.btn }); }
    if (c.action === A_PERF && (PV[s.v || 'cpu'] || {}).src === 'obs' && !seen.obs) { seen.obs = 1; items.push({ t: 'obs' }); }
    if (c.action === A_PERF && s.btn && !seen['b' + s.btn]) { seen['b' + s.btn] = 1; items.push({ t: 'btn', id: s.btn }); }
  });
  return items;
}
const fmtVar = (s, v) => String(s.prefix || '') + (v == null || v === '' ? (s.empty != null && s.empty !== '' ? s.empty : '–') : String(v)) + String(s.suffix || '');

function paint(states, asked) {
  const st = (states && states.items) || {};
  Object.keys(C).forEach((ctx) => { const c = C[ctx]; const s = c.s || {};
    if (asked && online && !asked[ctx]) return; // erst beim nächsten Abruf zeichnen
    if (c.action === A_TRIG) { const nm = String(s.name || '').trim() || '1'; if (c.controller === 'Encoder') upd(ctx, 'fb', [online, nm], () => setFeedback(ctx, { title: 'bl0kz-Trigger', value: online ? nm : 'nicht verbunden', indicator: { value: 0 } })); return; }
    if (c.action === A_PERF) { const k = PV[s.v] ? s.v : 'cpu'; const val = !online && PV[k].src === 'obs' ? { miss: 'bl0kz offline' } : perfValue(k, st.obs);
      upd(ctx, 'img', [k, s.label, s.color, s.warn, s.graph, val, (HIST[k] || []).length, (HIST[k] || []).slice(-1)[0]], () => setImage(ctx, perfImage(s, k, val))); upd(ctx, 'title', '', (t) => setTitle(ctx, t)); return; }
    if (!online) {
      if (c.action === A_KNOB) upd(ctx, 'fb', 'off', () => setFeedback(ctx, { title: 'bl0kz', value: 'nicht verbunden', indicator: { value: 0 } }));
      else { upd(ctx, 'img', 'off', () => setImage(ctx, keyImage('#1a1335', { warn: true }))); upd(ctx, 'title', 'bl0kz\noffline', (t) => setTitle(ctx, t)); }
      return;
    }
    if (c.action === A_BUTTON) {
      const b = s.btn ? st['btn:' + s.btn] : null;
      if (!s.btn) { upd(ctx, 'title', 'Button\nwählen', (t) => setTitle(ctx, t)); upd(ctx, 'img', 'none', () => setImage(ctx, keyImage('#1a1335'))); return; }
      if (!b) { upd(ctx, 'title', s.btn + '\nfehlt', (t) => setTitle(ctx, t)); upd(ctx, 'img', 'miss', () => setImage(ctx, keyImage('#1a1335', { warn: true }))); return; }
      c.hold = !!b.hold;
      upd(ctx, 'img', [b.color, b.running, b.off], () => setImage(ctx, keyImage(b.color, { running: b.running, off: b.off })));
      let t = ''; if (s.show === 'var' && s.vsrc && s.vname) t = fmtVar(s, (st['var:' + s.vsrc + ':' + s.vname] || {}).value); else if (s.show !== 'none') t = b.label || '';
      upd(ctx, 'title', t, (x) => setTitle(ctx, x));
    } else if (c.action === A_VAR) {
      if (!s.vname) { upd(ctx, 'title', 'Variable\nwählen', (t) => setTitle(ctx, t)); return; }
      const v = (st['var:' + s.vsrc + ':' + s.vname] || {}).value;
      upd(ctx, 'title', fmtVar(s, v), (t) => setTitle(ctx, t));
      const col = s.color || '#1a1335'; upd(ctx, 'img', col, () => setImage(ctx, keyImage(col)));
    } else if (c.action === A_KNOB) {
      const k = s.btn ? st['knob:' + s.btn] : null;
      if (!s.btn) { upd(ctx, 'fb', 'none', () => setFeedback(ctx, { title: 'bl0kz', value: 'Regler wählen', indicator: { value: 0 } })); return; }
      if (!k) { upd(ctx, 'fb', 'miss', () => setFeedback(ctx, { title: s.btn, value: 'fehlt', indicator: { value: 0 } })); return; }
      const pct = k.max > k.min ? Math.round((k.value - k.min) / (k.max - k.min) * 100) : 0;
      upd(ctx, 'fb', [k.label, k.text, pct, k.muted], () => setFeedback(ctx, { title: k.label || 'Regler', value: k.muted ? 'stumm' : k.text, indicator: { value: pct, bar_fill_c: k.muted ? '#5a5480' : (k.ring || '#7c6cff') } }));
    }
  });
}

let polling = false; let again = false;
async function poll() {
  if (polling) { again = true; return; } polling = true;
  try {
    const asked = {}; Object.keys(C).forEach((ctx) => { asked[ctx] = JSON.stringify(C[ctx].s || {}); });
    const items = watchItems();
    let r = null; try { r = await api('watch', { items: items }); } catch (e) { r = null; }
    const ok = {}; Object.keys(asked).forEach((ctx) => { if (C[ctx] && JSON.stringify(C[ctx].s || {}) === asked[ctx]) ok[ctx] = 1; });
    perfTick(r && r.items ? r.items.obs : null);
    paint(r, ok);
  } finally { polling = false; if (again) { again = false; setTimeout(poll, 0); } }
}

async function act(ctx, body) { try { await api('act', body); poll(); } catch (e) { showAlert(ctx); log(e.message); } }

async function trig(ctx, body) { try { const r = await api('act', body); if (r && r.n === 0) showAlert(ctx); } catch (e) { showAlert(ctx); log(e.message); } }
const trigName = (ctx) => String(((C[ctx] || {}).s || {}).name || '').trim() || '1';
function keyDown(ctx) {
  const c = C[ctx]; if (!c) return; const s = c.s || {}; const id = s.btn;
  if (c.action === A_TRIG) { trig(ctx, { do: 'trig', name: trigName(ctx) }); return; }
  if (c.action === A_PERF) { if (id) act(ctx, { do: 'press', id: id }); return; }
  if (!id) { if (c.action !== A_VAR) showAlert(ctx); return; }
  c.down = Date.now(); c.longDone = false; clearTimeout(c.timer);
  const hold = !!c.hold; const longOn = (s.long || 'none') !== 'none';
  if (hold) { act(ctx, { do: 'down', id: id }); return; }
  if (!longOn) { act(ctx, { do: 'press', id: id }); return; }
  c.timer = setTimeout(() => { c.longDone = true; if (s.long === 'other' && s.btn2) act(ctx, { do: 'press', id: s.btn2 }); }, Math.max(250, Number(s.longMs) || 500));
}
function keyUp(ctx) {
  const c = C[ctx]; if (!c) return; const s = c.s || {}; const id = s.btn; clearTimeout(c.timer);
  if (c.action === A_TRIG || c.action === A_PERF) return;
  if (c.hold) { act(ctx, { do: 'up', id: id }); return; }
  if ((s.long || 'none') !== 'none' && !c.longDone && id) act(ctx, { do: 'press', id: id });
}

// ------------------------------------------------------------------ Eigenschaften-Fenster (Property Inspector)
async function piRequest(ctx, action, p) {
  try {
    if (p.req === 'list') { const L = await api('list'); toPI(ctx, action, { re: 'list', ok: true, list: L }); }
    else if (p.req === 'vars') { const L = await api('vars', null, '&b=' + encodeURIComponent(p.b || 'global')); toPI(ctx, action, { re: 'vars', ok: true, b: p.b, vars: L.vars || [] }); }
  } catch (e) { toPI(ctx, action, { re: p.req, ok: false, err: e.message }); }
}

// ------------------------------------------------------------------ Ereignisse der Stream-Deck-App
function onMessage(m) {
  const ctx = m.context; const p = m.payload || {};
  switch (m.event) {
    case 'willAppear': C[ctx] = { action: m.action, s: p.settings || {}, last: {}, controller: p.controller }; poll(); break;
    case 'willDisappear': delete C[ctx]; break;
    case 'didReceiveSettings': if (C[ctx]) { C[ctx].s = p.settings || {}; C[ctx].last = {}; } poll(); break;
    case 'keyDown': keyDown(ctx); break;
    case 'keyUp': keyUp(ctx); break;
    case 'dialRotate': if ((C[ctx] || {}).action === A_TRIG) { const t = Number(p.ticks) || 0; trig(ctx, { do: 'dial', name: trigName(ctx), dir: t < 0 ? 'left' : 'right', ticks: t }); break; } { const s = (C[ctx] || {}).s || {}; if (!s.btn) { showAlert(ctx); break; } act(ctx, { do: 'turn', id: s.btn, ticks: Number(p.ticks) || 0, mult: Number(s.mult) || 1 }); break; }
    case 'dialDown': { const c = C[ctx]; if (c) c.dd = Date.now(); break; }
    case 'dialUp': { const c = C[ctx]; if (!c) break; if (c.action === A_TRIG) { trig(ctx, { do: 'dial', name: trigName(ctx), dir: 'press' }); break; } const s = c.s || {}; if (!s.btn) { showAlert(ctx); break; } const long = Date.now() - (c.dd || Date.now()) > 500; act(ctx, { do: long ? 'reset' : 'click', id: s.btn }); break; }
    case 'touchTap': if ((C[ctx] || {}).action === A_TRIG) { trig(ctx, { do: 'dial', name: trigName(ctx), dir: 'press' }); break; } { const s = (C[ctx] || {}).s || {}; if (!s.btn) { showAlert(ctx); break; } act(ctx, { do: p.hold ? 'reset' : 'click', id: s.btn }); break; }
    case 'sendToPlugin': piRequest(ctx, m.action, p); break;
    case 'propertyInspectorDidAppear': break;
    default: break;
  }
}

function start() {
  if (!SD_PORT) { console.log('bl0kz-Plugin: ohne Stream-Deck-App gestartet'); return; }
  sd = wsConnect(SD_PORT, () => send({ event: REGISTER, uuid: PLUGIN_UUID }), onMessage, () => process.exit(0));
  setInterval(poll, 400);
}
process.on('exit', gpuStop);
module.exports = { keyImage, wsConnect, _test: { C, onMessage, paint: paint, poll: poll, perfImage: perfImage, PV: PV, PC: PC, HIST: HIST, GPU: GPU, setOnline: (v) => { online = v; } } };
start();
