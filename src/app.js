/*
 * bl0kz – Start der Oberfläche
 * Lädt gespeicherte Daten, startet den Entwurf und speichert Änderungen
 * automatisch in eine Datei im App-Datenordner (%APPDATA%\app.bl0kz.desktop).
 */
(function () {
  'use strict';
  const T = window.__TAURI__;
  const invoke = T && T.core ? T.core.invoke : null;

  // Diese Teile des Zustands werden dauerhaft gespeichert.
  // (Alles andere – offene Menüs, Popups, Suchfelder – startet jedes Mal frisch.)
  const KEEP = [
    'decks', 'deckId', 'profiles', 'activePid', 'lastPid', 'setup',
    'cmdGroups', 'cgId', 'sideGrp', 'catColors', 'handleColor', 'hoverColor', 'hlColor', 'qiColor',
    'handleColorHex', 'hoverColorHex', 'hlColorHex', 'qiColorHex',
    'bg0Color', 'bg1Color', 'bg2Color', 'surfBtn', 'thMut', 'thMut2', 'thDim', 'thLnk', 'thTint', 'thShape', 'noise', 'railOrder', 'uiScale', 'uiDens', 'uiRad', 'uiGlow', 'thHead', 'thBody', 'customThemes', 'thActive', 'thTxt', 'thOvl', 'bg0ColorHex', 'bg1ColorHex', 'bg2ColorHex', 'surfBtnHex',
    'sideW', 'vars', 'tg', 'val', 'seTok', 'pkeys', 'pvars', 'cmdCounts', 'cmdUCounts', 'cdStore',
    'stats', 'obsConns', 'favs0', 'knobVals', 'knobMuted', 'knobTgt', 'logFilter',
    'extRemoved', 'secOpen', 'ccLive', 'ccTpl', 'ccKv', 'obsCfg', 'view', 'trigTab', 'setTab', 'libMini', 'dashShow', 'ttPins', 'updDone', 'extInst', 'extSet', 'extStore', 'extKnown', 'extKnownTrig', 'bvSize', 'extPh', 'lgHide', 'chatEver', 'remoteDecks', 'rdSel', 'plan', 'planDsg', 'planImg', 'planTpl', 'sammiObs', 'deckScroll', 'gamepads', 'padSend', 'padVorl', 'padSpieler'
  ];
  const FILE_VERSION = 1;
  window.BL0KZ_KEEP = KEEP; // für Backups

  async function loadSaved() {
    try {
      if (invoke) { const txt = await invoke('load_state'); return txt ? JSON.parse(txt) : null; }
      const txt = localStorage.getItem('bl0kz.state'); return txt ? JSON.parse(txt) : null;
    } catch (e) { console.error('[bl0kz] Laden fehlgeschlagen', e); return null; }
  }
  async function writeSaved(obj) {
    const txt = JSON.stringify(obj);
    if (invoke) await invoke('save_state', { data: txt });
    else localStorage.setItem('bl0kz.state', txt);
  }

  function showError(msg) {
    const d = document.createElement('pre');
    d.style.cssText = 'position:fixed;inset:auto 12px 12px 12px;z-index:99999;max-height:40vh;overflow:auto;background:#2a0d18;color:#ffd6e0;border:1px solid #ff4d7d;border-radius:10px;padding:10px 12px;font:12px ui-monospace,Consolas,monospace;white-space:pre-wrap';
    d.textContent = 'bl0kz – Fehler: ' + msg;
    document.body.appendChild(d);
    try { if (invoke) invoke('app_ready', { show: true }); } catch (e) {}
    bootDone();
  }

  // ---- Fixierte Test-Trigger als eigene Windows-Fenster (außerhalb der App)
  function popouts(comp) {
    const DC = window.bl0kzDC;
    const tpl = DC.section(window.BL0KZ_TEMPLATE || '', 'ttPinned', 'items');
    const WV = T && T.webviewWindow && T.webviewWindow.WebviewWindow;
    const can = !!(tpl && WV && T.event);
    const wins = {};      // Pin-ID -> { w, closing }
    const failed = {};    // Fenster ging nicht auf -> Pin bleibt in der App
    let items = [];
    const label = (pid) => 'tt-' + String(pid).replace(/[^a-zA-Z0-9_-]/g, '_');
    const vars = () => { const root = document.querySelector('#app > div'); const o = {}; if (root) ['--handle', '--hover', '--hl', '--qi'].forEach((k) => { o[k] = root.style.getPropertyValue(k); }); return o; };
    const plain = (it) => JSON.parse(JSON.stringify(it)); // ohne Funktionen
    const sendOne = (it) => { try { T.event.emit('tt-data', { pid: it.pid, item: plain(it), vars: vars() }); } catch (e) { console.error(e); } };

    if (can) {
      T.event.listen('tt-act', (ev) => {
        const p = ev.payload || {};
        const it = items.find((x) => x.pid === p.pid);
        if (!it) return;
        if (p.act === 'ready') sendOne(it);
        else if (p.act === 'fire') it.fire();
        else if (p.act === 'unpin') it.unpin();
        else if (p.act === 'set' && it.fields[p.i]) it.fields[p.i].set({ target: { value: p.value } });
        else if (p.act === 'flip' && it.fields[p.i]) it.fields[p.i].flip({ target: { checked: !!p.value } });
      });
    }
    function open(it) {
      try {
        const w = new WV(label(it.pid), {
          url: 'popout.html#' + encodeURIComponent(it.pid),
          title: 'bl0kz – Test-Trigger: ' + (it.name || ''),
          width: Math.max(380, Math.min(1200, it.pw || 640)), height: 150,
          resizable: true, focus: true, center: true, dragDropEnabled: false,
        });
        const rec = { w: w, closing: false };
        wins[it.pid] = rec;
        w.once('tauri://error', (e) => { console.error('[bl0kz] Fenster', e); delete wins[it.pid]; failed[it.pid] = true; comp.forceUpdate(); comp.notify && comp.notify('Eigenes Fenster ging nicht auf – der Test-Trigger bleibt in der App'); });
        w.once('tauri://destroyed', () => {
          if (wins[it.pid] !== rec) return;
          delete wins[it.pid];
          if (!rec.closing) comp.setState((st) => ({ ttPins: (st.ttPins || []).filter((q) => q.id !== it.pid) }));
        });
        return rec;
      } catch (e) { console.error(e); failed[it.pid] = true; return null; }
    }
    return {
      take(v) {
        if (!can || !Array.isArray(v.ttPinned)) return;
        items = v.ttPinned;
        v.ttPinned = items.filter((it) => failed[it.pid]);
      },
      sync() {
        if (!can) return;
        const want = {};
        items.forEach((it) => {
          if (failed[it.pid]) return;
          want[it.pid] = true;
          if (!wins[it.pid]) open(it); else sendOne(it);
        });
        Object.keys(wins).forEach((id) => { if (!want[id]) { const r = wins[id]; delete wins[id]; r.closing = true; try { r.w.close(); } catch (e) {} } });
        Object.keys(failed).forEach((id) => { if (!items.some((it) => it.pid === id)) delete failed[id]; });
      },
    };
  }

  // ---- Content Creator: Player-Server (nur dieser PC) und Player-Fenster
  function ccHost(comp) {
    if (!invoke) return;
    const a = '23456789abcdefghjkmnpqrstuvwxyz'; let key = ''; const r = new Uint32Array(20); crypto.getRandomValues(r); r.forEach((x) => { key += a[x % a.length]; });
    let port = 0; let win = null;
    // Animationen aus: gilt für die ganze Seite (auch Menüs und Hinweise außerhalb der Hauptfläche)
    setInterval(() => { const off = !((comp.state.tg || {}).anim); if (document.documentElement.classList.contains('noanim') !== off) document.documentElement.classList.toggle('noanim', off); }, 400);
    comp.ccServe = () => invoke('cc_serve', { base: String((comp.state.val || {}).ccDir || ''), key: key }).then((p) => { port = p; return 'http://localhost:' + p + '/player?k=' + key; });
    // Player als eigene Webansicht über dem Platzhalter #ccHost (Twitch erlaubt das Einbetten nur, wenn oben „localhost“ steht)
    let last = ''; let busy = 0; let cropKey = ''; let cropT = 0;
    setInterval(() => {
      const host = document.getElementById('ccHost'); const url = ((comp.state.view === 'cc' || comp._ccPreload) && comp.state.ccUrl) || '';
      let r = host && host.getClientRects().length ? host.getBoundingClientRect() : { x: 0, y: 0, width: 0, height: 0, left: 0, top: 0, right: 0, bottom: 0 };
      const R0 = { x: r.x, y: r.y, w: r.width, h: r.height }; let cut = { x: r.x, y: r.y, w: r.width, h: r.height }; let hide = !(host && url && host.getClientRects().length);
      if (!hide) {
        // Popups (Menüs, Fenster) liegen unter der Player-Ansicht: der Player weicht ihnen aus, statt zu verschwinden
        const pops = Array.from(document.querySelectorAll('[role="dialog"],[role="menu"],[role="listbox"],[role="alertdialog"],.twpop,.obspop')).filter((e) => e.getClientRects().length && !(host && host.contains(e)) && (!/twpop|obspop/.test(e.className) || parseFloat(getComputedStyle(e).opacity) > 0.3));
        for (const e of pops) {
          const q = e.getBoundingClientRect(); const L = cut.x, T0 = cut.y, R = cut.x + cut.w, B = cut.y + cut.h;
          if (q.right <= L || q.left >= R || q.bottom <= T0 || q.top >= B) continue;
          const area = cut.w * cut.h; const ov = (Math.min(R, q.right) - Math.max(L, q.left)) * (Math.min(B, q.bottom) - Math.max(T0, q.top));
          if (ov > area * 0.6 || !comp.state.ccPlayer) { hide = true; break; } // in der Liste: Popups liegen immer ganz oben, die Liste verschwindet kurz
          const opts = [{ x: L, y: Math.max(T0, q.bottom), w: cut.w, h: B - Math.max(T0, q.bottom) }, { x: L, y: T0, w: cut.w, h: Math.min(B, q.top) - T0 }, { x: Math.max(L, q.right), y: T0, w: R - Math.max(L, q.right), h: cut.h }, { x: L, y: T0, w: Math.min(R, q.left) - L, h: cut.h }];
          const best = opts.filter((o) => o.w > 0 && o.h > 0).sort((m, n) => n.w * n.h - m.w * m.h)[0]; if (!best) { hide = true; break; } cut = best;
        }
        if (cut.w < 160 || cut.h < 90) hide = true;
      }
      const show = !hide;
      // Der Inhalt behält seine volle Größe; die Ansicht wird nur beschnitten (der Player wird nicht zusammengequetscht)
      const cropped = show && (Math.abs(cut.w - R0.w) > 1 || Math.abs(cut.h - R0.h) > 1 || Math.abs(cut.x - R0.x) > 1 || Math.abs(cut.y - R0.y) > 1);
      const ck = cropped ? [Math.round(R0.w), Math.round(R0.h), Math.round(cut.x - R0.x), Math.round(cut.y - R0.y)].join(',') : '';
      if (ck !== cropKey) { cropKey = ck; cropT = Date.now(); comp._ccView = cropped ? { w: Math.round(R0.w), h: Math.round(R0.h), ox: Math.round(cut.x - R0.x), oy: Math.round(cut.y - R0.y) } : null; }
      if (show && Date.now() - cropT < 450) return;
      r = show ? { x: cut.x, y: cut.y, width: cut.w, height: cut.h } : { x: 0, y: 0, width: 0, height: 0 };
      const Z = (comp.state.uiScale || 100) / 100; // Programmgröße: Maße in Fenster-Punkte umrechnen
      const k = show ? [Z, url, Math.round(r.x), Math.round(r.y), Math.round(r.width), Math.round(r.height)].join('|') : 'aus|' + url;
      if (k === last || busy || comp.state.ccViewFail) return; last = k; busy = Date.now();
      const fail = (why) => { busy = 0; if (comp.state.ccViewFail) return; console.error('[bl0kz] Player-Ansicht', why); comp.log && comp.log('Content', 'Player-Ansicht geht nicht (' + why + ') – Player läuft eingebettet, Twitch-VODs gehen dann evtl. nicht'); comp.setState({ ccViewFail: true }); invoke('cc_view', { url: '', x: 0, y: 0, w: 0, h: 0, show: false }).catch(() => {}); };
      const to = setTimeout(() => fail('keine Antwort'), 6000);
      invoke('cc_view', { url: url ? url + (url.indexOf('?') < 0 ? '?' : '&') + 'embed=1' : url, x: r.x * Z, y: r.y * Z, w: r.width * Z, h: r.height * Z, show: show, zoom: Z }).then(() => { clearTimeout(to); busy = 0; comp._ccViewOk = true; }).catch((e) => { clearTimeout(to); fail(String(e && e.message || e)); });
    }, 200);
    comp.ccPopWin = (url) => {
      const WV = T && T.webviewWindow && T.webviewWindow.WebviewWindow; if (!WV) { window.open(url, '_blank'); return; }
      if (win) { try { win.close(); } catch (e) {} win = null; }
      try { win = new WV('ccplayer', { url: url, title: 'bl0kz – Player', width: 1280, height: 760, resizable: true, focus: true, dragDropEnabled: false }); win.once('tauri://destroyed', () => { win = null; }); win.once('tauri://error', (e) => { console.error('[bl0kz] Player-Fenster', e); win = null; comp.notify && comp.notify('Player-Fenster ging nicht auf'); }); } catch (e) { console.error(e); }
    };
  }

  // ---- Popout-Deck als eigenes Windows-Fenster
  function deckWin(comp) {
    const WV = T && T.webviewWindow && T.webviewWindow.WebviewWindow;
    const can = !!(WV && T.event && window.bl0kzDC.sectionIf(window.BL0KZ_TEMPLATE || '', 'popOpen'));
    if (!can) return { sync() {} };
    window.bl0kzDeckWin = true;
    let rec = null;          // { w, closing }
    let size = null;         // [breite, höhe] des Fensters
    let lastVals = null;
    let sendT = null;       // Änderungen gebündelt ans Deck-Fenster schicken
    const vars = () => { const root = document.querySelector('#app > div'); const o = {}; if (root) ['--handle', '--hover', '--hl', '--qi'].forEach((k) => { o[k] = root.style.getPropertyValue(k); }); return o; };
    // Funktionen in {__fn: pfad} verwandeln
    function plain(v, path, depth) {
      if (typeof v === 'function') return { __fn: path };
      if (depth > 6 || v == null || typeof v !== 'object') return v;
      if (Array.isArray(v)) return v.map((x, i) => plain(x, path + '.' + i, depth + 1));
      const o = {};
      Object.keys(v).forEach((k) => { if (k === 'popDeck') return; o[k] = plain(v[k], path ? path + '.' + k : k, depth + 1); });
      return o;
    }
    function resolve(path) { let cur = lastVals; for (const k of String(path).split('.')) { if (cur == null) return null; cur = cur[k]; } return cur; }
    const fakeEv = (a) => (a && a.__ev ? Object.assign({}, a, { preventDefault() {}, stopPropagation() {}, currentTarget: a.target }) : a);
    T.event.listen('deck-act', (ev) => {
      const p = ev.payload || {};
      if (p.path === '__ready') { send(); return; }
      if (p.path === '__size') { size = [p.args[0], p.args[1]]; send(); return; }
      const f = resolve(p.path);
      if (typeof f === 'function') { try { f.apply(null, (p.args || []).map(fakeEv)); } catch (e) { console.error('[bl0kz] Deck', e); } }
    });
    function send() {
      const P = comp.state.pop;
      if (!P || !P.win || !rec) return;
      const v = comp.popVals(comp.state, { W: size ? size[0] : P.w, H: size ? size[1] : P.h });
      if (!v || !v.popDeck) return;
      v.popOpen = true;
      lastVals = v;
      try { T.event.emit('deck-data', { vals: plain(v, '', 0), vars: vars(), title: 'bl0kz – ' + (v.popDeck.name || 'Deck') }); } catch (e) { console.error(e); }
    }
    function open(P) {
      const w = new WV('deck', { url: 'deck.html', title: 'bl0kz – Deck', decorations: false, shadow: true, width: Math.max(260, P.w || 520), height: Math.max(240, P.h || 420), resizable: true, focus: true, dragDropEnabled: false });
      const r = { w: w, closing: false };
      w.once('tauri://error', (e) => { console.error('[bl0kz] Deck-Fenster', e); rec = null; comp.notify && comp.notify('Deck-Fenster ging nicht auf'); comp.setState((st) => ({ pop: st.pop ? Object.assign({}, st.pop, { win: false, x: 80, y: 80 }) : null })); });
      w.once('tauri://destroyed', () => {
        if (rec !== r) return; rec = null; size = null;
        if (!r.closing && lastVals && typeof lastVals.popClose === 'function') lastVals.popClose();
        else if (!r.closing) comp.setState({ pop: null });
      });
      rec = r;
    }
    return {
      sync() {
        const P = comp.state.pop;
        if (P && P.win) { if (!rec) open(P); else if (!sendT) sendT = setTimeout(() => { sendT = null; send(); }, comp._kBusy && Date.now() - comp._kBusy < 600 ? 16 : 60); }
        else if (rec) { const r = rec; rec = null; r.closing = true; try { r.w.close(); } catch (e) {} }
      },
    };
  }

  // ---- Deck im Heimnetz (Handy, Tablet, OBS-Dock): Antworten auf Anfragen vom eingebauten Webserver
  function netDeck(comp) {
    if (!invoke || !T.event) return { sync() {} };
    const PORT = 8765;
    let key = ''; try { key = localStorage.getItem('bl0kz.netkey') || ''; } catch (e) {}
    const newKey = () => { const a = '23456789abcdefghjkmnpqrstuvwxyz'; let k = ''; const r = new Uint32Array(14); crypto.getRandomValues(r); r.forEach((x) => { k += a[x % a.length]; }); return k; };
    if (!key) { key = newKey(); try { localStorage.setItem('bl0kz.netkey', key); } catch (e) {} }
    const clients = {}; // cid -> { deckId, vals, at }
    let netRev = 0; // zählt jedes Neuzeichnen – unverändert = alte Antwort wiederverwenden
    let running = null; let busy = false; let lastShare = ''; let failAt = 0;
    const slugOf = (d) => String(d.name || 'deck').toLowerCase().replace(/\s+/g, '-');
    const vars = () => { const root = document.querySelector('#app > div'); const o = {}; if (root) ['--handle', '--hover', '--hl', '--qi'].forEach((k) => { o[k] = root.style.getPropertyValue(k); }); return o; };
    function plain(v, path, depth) {
      if (typeof v === 'function') return { __fn: path };
      if (depth > 6 || v == null || typeof v !== 'object') return v;
      if (Array.isArray(v)) return v.map((x, i) => plain(x, path + '.' + i, depth + 1));
      const o = {}; Object.keys(v).forEach((k) => { if (k === 'popDeck') return; o[k] = plain(v[k], path ? path + '.' + k : k, depth + 1); }); return o;
    }
    function client(cid, slug) {
      const decks = comp.state.decks || [];
      let c = clients[cid];
      if (!c) { const sl = String(slug || '').toLowerCase(); const d = decks.find((x) => String(x.id).toLowerCase() === sl) || decks.find((x) => slugOf(x) === sl) || decks[0]; c = clients[cid] = { deckId: d ? d.id : null }; }
      if (!decks.some((x) => x.id === c.deckId) && decks[0]) c.deckId = decks[0].id;
      c.at = Date.now();
      return c;
    }
    // Docks (/triggerlist, /eventlog): dasselbe Stück Oberfläche wie in der App, nur mit den nötigen Werten
    const dockKeys = {}; const docks = {};
    function dockVals(vw) {
      const open = vw === 'eventlog' ? 'logOpen' : 'trigOpen';
      if (!dockKeys[vw]) { const sec = window.bl0kzDC.sectionIf(window.BL0KZ_TEMPLATE || '', open); const ks = {}; sec.replace(/\{\{\s*([A-Za-z_$][\w$]*)/g, (m, k) => { ks[k] = 1; return m; }); dockKeys[vw] = Object.keys(ks); }
      const saved = comp.state; let v = {};
      try { comp.state = Object.assign({}, saved, { [open]: true }); v = (comp._rvRaw || comp.renderVals).call(comp) || {}; } finally { comp.state = saved; }
      const o = { [open]: true }; dockKeys[vw].forEach((k) => { if (k in v) o[k] = v[k]; }); return o;
    }
    function dockReq(p, q, reply) {
      const vw = q.get('v') === 'eventlog' ? 'eventlog' : 'triggerlist'; const cid = (q.get('c') || 'x') + '|' + vw;
      const D = docks[cid] || (docks[cid] = {}); D.at = Date.now();
      if (p.path === '/api/dock') {
        const ck = netRev + '|' + vw;
        if (D.body && D.ck === ck && Date.now() - D.bodyAt < 1000) { invoke('net_reply', { id: p.id, body: D.body }).catch(() => {}); return; }
        D.vals = dockVals(vw);
        D.body = JSON.stringify({ vals: plain(D.vals, '', 0), vars: vars(), title: 'bl0kz – ' + (vw === 'eventlog' ? 'Event Log' : 'Aktive Trigger') }); D.ck = ck; D.bodyAt = Date.now();
        invoke('net_reply', { id: p.id, body: D.body }).catch(() => {});
        return;
      }
      const b = JSON.parse(p.body || '{}');
      if (b.path === 'exportLog') { const X = comp.logExportText ? comp.logExportText() : null; reply(X ? { ok: true, download: X } : { ok: true, toast: 'Keine Einträge zum Exportieren' }); return; }
      if (b.path === 'toggleTrig' || b.path === 'toggleLog' || b.path === 'trigLink' || b.path === 'logLink') { reply({ ok: true }); return; }
      if (!D.vals) D.vals = dockVals(vw);
      let f = D.vals; for (const k of String(b.path || '').split('.')) { if (f == null) break; f = f[k]; }
      if (typeof f === 'function') { const args = (b.args || []).map((a) => (a && a.__ev ? Object.assign({}, a, { preventDefault() {}, stopPropagation() {}, currentTarget: a.target }) : a)); f.apply(null, args); }
      D.ck = ''; reply({ ok: true });
    }
    T.event.listen('net-req', (ev) => {
      const p = ev.payload || {};
      const q = new URLSearchParams((p.url || '').split('?')[1] || '');
      const reply = (o) => invoke('net_reply', { id: p.id, body: JSON.stringify(o) }).catch(() => {});
      try {
        // Remote-Deck von einem anderen bl0kz: nur geteilte Decks anzeigen und drücken – sonst nichts
        if (p.remote) {
          if (p.path === '/api/plogo') { const id = String((JSON.parse(p.body || '{}') || {}).id || ''), g = comp.state.padSend ? (comp.state.gamepads || []).find((x) => x && x.logo && x.logo.id === id) : null; reply(g ? { d: g.logo.d } : { error: 'Kein Logo' }); return; } // Logo zum mitgeschickten Aussehen
          const b0 = JSON.parse(p.body || '{}'); const sd = (comp.state.decks || []).find((x) => String(x.id) === String(b0.d) && x.share);
          if (p.path !== '/api/rdeck' && p.path !== '/api/rpress' && p.path !== '/api/rknob') { reply({ error: 'Nicht erlaubt' }); return; }
          if (!sd) { reply({ error: 'Dieses Deck wird nicht mehr geteilt' }); return; }
          if (p.path === '/api/rdeck') { reply({ deck: comp.rdBuild(sd) }); return; }
          const bt = (sd.slots || []).find((x) => x && x.id === b0.b);
          if (p.path === '/api/rknob') { if (bt && bt.kind === 'knob' && bt.active !== false) { try { const v = Number(b0.v); if (isFinite(v)) { const o = comp.knobVal(bt); const nv = comp.knobSet(bt, v, true); comp.knobEnd(bt, nv - o, 'turn'); } } catch (e) { console.error(e); } } setTimeout(() => { try { reply({ ok: true, deck: comp.rdBuild((comp.state.decks || []).find((x) => x.id === sd.id) || sd) }); } catch (e) { reply({ ok: true }); } }, 40); return; }
          if (bt && bt.active !== false) { try { if (bt.kind === 'knob') comp.knobClick(bt); else comp.run(bt.id, 'Remote'); } catch (e) { console.error(e); } }
          reply({ ok: true }); return;
        }
        if (String(p.path || '').indexOf('/api/cc/') === 0) { Promise.resolve(comp.ccApi ? comp.ccApi(p.path.slice(8), q, p.body) : { error: 'nicht bereit' }).then((o) => reply(o || {})).catch((e) => reply({ error: String(e && e.message || e) })); return; }
        if (p.path === '/api/dock' || p.path === '/api/dockact') { dockReq(p, q, reply); return; }
        if (p.path === '/api/audio') { reply({ items: comp.ovPoll ? comp.ovPoll(q.get('c') || 'x') : [] }); return; }
        if (p.path === '/api/audiodone') { const b = JSON.parse(p.body || '{}'); if (comp.ovDone) comp.ovDone(String(b.id || ''), b.ev); reply({ ok: true }); return; }
        const c = client(q.get('c') || 'x', q.get('d'));
        const W = Number(q.get('w')) || 400, H = Number(q.get('h')) || 600;
        if (p.path === '/api/state') {
          const ck = netRev + '|' + c.deckId + '|' + W + 'x' + H;
          if (c.body && c.ck === ck && Date.now() - c.bodyAt < 1000) { invoke('net_reply', { id: p.id, body: c.body }).catch(() => {}); return; }
          const st = Object.assign({}, comp.state, { pop: { deckId: c.deckId, x: 0, y: 0, w: W, h: H, down: (comp.state.pop || {}).down || null, win: true } });
          const v = comp.popVals(st, { W: W, H: H });
          if (!v || !v.popDeck) { reply({ error: 'Kein Deck vorhanden' }); return; }
          v.popOpen = true; c.vals = v;
          c.body = JSON.stringify({ vals: plain(v, '', 0), vars: vars(), title: 'bl0kz – ' + (v.popDeck.name || 'Deck') }); c.ck = ck; c.bodyAt = Date.now();
          invoke('net_reply', { id: p.id, body: c.body }).catch(() => {});
          return;
        }
        if (p.path === '/api/act') {
          const b = JSON.parse(p.body || '{}'); const decks = comp.state.decks || [];
          if (b.path === 'popPrev' || b.path === 'popNext') { const i = Math.max(0, decks.findIndex((x) => x.id === c.deckId)); const n = decks[(i + (b.path === 'popPrev' ? -1 : 1) + decks.length) % decks.length]; if (n) c.deckId = n.id; reply({ ok: true }); return; }
          if (b.path === 'popClose' || b.path === 'popCopy') { reply({ ok: true }); return; }
          let f = c.vals; for (const k of String(b.path || '').split('.')) { if (f == null) break; f = f[k]; }
          if (typeof f === 'function') { const args = (b.args || []).map((a) => (a && a.__ev ? Object.assign({}, a, { preventDefault() {}, stopPropagation() {}, currentTarget: a.target }) : a)); comp._cli = c; try { f.apply(null, args); } finally { comp._cli = null; } }
          reply({ ok: true });
          return;
        }
        reply({ error: 'Unbekannt' });
      } catch (e) { console.error('[bl0kz] Netz', e); reply({ error: String(e && e.message || e) }); }
    });
    comp.dockUrl = (vw) => (running ? 'http://' + running + '/' + vw + '?k=' + key : '');
    comp.netUrl = (deck) => (running ? 'http://' + running + '/deck/' + encodeURIComponent(slugOf(deck || (comp.state.decks || [])[0] || {})) + '?k=' + key : '');
    comp.netNewKey = () => { key = newKey(); try { localStorage.setItem('bl0kz.netkey', key); } catch (e) {} running = null; Object.keys(clients).forEach((k) => delete clients[k]); Object.keys(docks).forEach((k) => delete docks[k]); comp.forceUpdate(); };
    return {
      sync() {
        netRev++;
        const tg = comp.state.tg || {}; const shared = (comp.state.decks || []).filter((d) => d.share);
        // Webserver läuft für die Fernbedienung – oder wenn im bl0kz-Netzwerk Decks geteilt werden
        const on = !!(tg.remote || (tg.lnk && (shared.length || (comp.state.padSend && (comp.state.gamepads || []).some((g) => g && g.logo))))); // auch für das Gamepad-Logo, das andere PCs hier abholen
        const sj = JSON.stringify([on && running ? PORT : 0, tg.lnk ? shared.map((d) => [d.id, d.name, d.emoji || '']) : []]);
        if (sj !== lastShare) { lastShare = sj; invoke('link_share', { decks: tg.lnk ? shared.map((d) => ({ id: d.id, name: d.name, emoji: d.iconType === 'emoji' ? (d.emoji || '') : '' })) : [], http: on && running ? PORT : 0 }).catch(() => {}); }
        if (busy) return;
        if (on && !running && Date.now() - failAt > 30000) { busy = true; invoke('net_start', { port: PORT, key: key }).then((addr) => { running = addr; comp._netInfo = { addr: addr, err: '' }; busy = false; comp.log && comp.log('System', (tg.remote ? 'Fernbedienung im Netzwerk an: http://' + addr + '/deck' : 'Deck-Webserver für geteilte Decks an: ' + addr)); comp.forceUpdate(); }).catch((e) => { busy = false; failAt = Date.now(); comp._netInfo = { addr: '', err: String(e) }; comp.notify && comp.notify('Webserver für Decks: ' + e); if (tg.remote) comp.setState((st) => ({ tg: Object.assign({}, st.tg, { remote: false }) })); }); }
        else if (!on && running) { running = null; comp._netInfo = null; invoke('net_stop').catch(() => {}); comp.forceUpdate(); }
      },
    };
  }


  // ---- Gamepad (Rust: pad.rs und padserver.rs): Server für OBS, Controller lesen, Modellpakete
  function padHost(comp) {
    comp.padMods = [];
    const datei = () => { const i = document.createElement('input'); i.type = 'file'; i.accept = '.json,application/json'; i.multiple = true; i.onchange = async () => { for (const f of i.files) { try { const t = await f.text(); await invoke('pad_model_save', { data: t }); comp.notify('Modellpaket geladen'); } catch (e) { comp.notify(String((e && e.message) || e)); } } comp.padLade(); }; i.click(); };
    if (!invoke || !T.event) { // Entwurf/Test ohne App: Controller direkt im Browser lesen
      comp.padLade = () => {}; const war = {}; comp.padSp = []; comp.padZuweisen = (p, n) => { const L = comp.padSp.slice(); while (L.length < 4) L.push(null); const a = L.findIndex((x) => x && x.n === n); if (a < 0) return; const t = L[p - 1]; L[p - 1] = L[a]; L[a] = t; comp.padSp = L; comp.forceUpdate(); };
      setInterval(() => { if (comp.state.view !== 'pad') return; for (const g of navigator.getGamepads ? navigator.getGamepads() : []) { if (!g) continue; let p = comp.padSp.findIndex((x) => x && x.n === g.index); if (p < 0) { p = [0, 1, 2, 3].find((i) => !comp.padSp[i]); if (p != null) comp.padSp[p] = { n: g.index, name: g.id }; } const m = { q: 'lokal', n: g.index, s: p == null ? null : p + 1, name: g.id, b: g.buttons.map((x) => x.value), a: Array.from(g.axes) }; const j = JSON.stringify(m), t = Date.now(); if (j !== (war[g.index] || {}).j || t - war[g.index].t > 250) { war[g.index] = { j: j, t: t }; comp.padIn(m); } } }, 16);
      return { sync() {} };
    }
    let port = 0, failAt = 0, ein = null, gyAn = false, wiiAn = false, cfg = '', gezeigt = false; const obsWar = {};
    T.event.listen('pad-in', (ev) => { try { const p = ev.payload || {}; comp.padIn(p); const m = p.k && p.q !== 'lokal' && /(?:^|&)logo=([\w-]+)/.exec(p.k); if (m) logoHol(p.q, m[1]); } catch (e) {} });
    // Spieler 1–4: Rust vergibt die Plätze; die Namen werden gemerkt, damit nach einem Neustart jeder seinen Platz behält
    T.event.listen('pad-spieler', (ev) => { const p = ev.payload || {}; comp.padSp = p.jetzt || []; const m = p.merk || []; if (JSON.stringify(m) !== JSON.stringify(comp.state.padSpieler || [])) comp.setState({ padSpieler: m }); else comp.forceUpdate(); });
    comp.padZuweisen = (platz, n) => invoke('pad_spieler', { platz: platz, n: n }).catch(() => {});
    let merk = false;
    comp.padShow = (g, an, art, ms) => invoke('pad_show', { id: g.id, an: !!an, art: art || 'Blende', ms: ms | 0 }).catch(() => {});
    comp.padLade = () => invoke('pad_models').then((L) => { const j = JSON.stringify(L); if (j !== JSON.stringify(comp.padMods)) { comp.padMods = L || []; comp.forceUpdate(); comp.padObsAktuell(true); } }).catch(() => {});
    // Logos: eigene an den Server geben, fremde (mitgeschickte Einstellungen) einmal vom anderen PC holen
    const logoWar = {}, logoNr = {}; comp.padLogos = {}; const logoAn = (id, d) => { if (logoWar[id]) return; logoWar[id] = 1; invoke('pad_logo', { id: id, data: String(d).replace(/^data:image\/png;base64,/, '') }).catch(() => { delete logoWar[id]; }); };
    const logoHol = (peer, id) => { if (comp.padLogos[id] || Date.now() - (logoNr[id] || 0) < 10000) return; logoNr[id] = Date.now(); invoke('link_fetch', { peer: peer, path: '/api/plogo', body: JSON.stringify({ id: id }) }).then((t) => { const j = JSON.parse(t); if (!/^data:image\/png;base64,/.test(j.d || '')) return; comp.padLogos[id] = j.d; logoAn(id, j.d); comp.forceUpdate(); }).catch(() => {}); };
    setInterval(() => { if (comp.state.view !== 'pad') return; invoke('pad_stand').then((L) => { const j = JSON.stringify(L); if (j !== comp._padStJ) { comp._padStJ = j; comp.padStand = L || []; comp.forceUpdate(); } }).catch(() => {}); }, 2000);
    const gyroIst = (g) => (g.gyro == null ? !!(((window.PADFORM || { nach: {} }).nach[g.typ] || {}).getrennt) : !!g.gyro);
    comp.padModLade = datei; comp.padModWeg = (id) => invoke('pad_model_delete', { id: id }).then(comp.padLade).catch((e) => comp.notify(String(e)));
    return {
      sync() {
        const s = comp.state, L = (s.gamepads || []).filter(Boolean), seite = s.view === 'pad', senden = !!(s.padSend && (s.tg || {}).lnk); const brauch = L.length > 0 || seite;
        if (brauch && !port && Date.now() - failAt > 15000) { failAt = Date.now(); invoke('pad_start').then((p) => { port = p; comp._padErr = ''; comp.padLade(); comp.forceUpdate(); }).catch((e) => { comp._padErr = String(e); comp.forceUpdate(); }); }
        if (port && !gezeigt) { gezeigt = true; L.forEach((g) => comp.padShow(g, g.an !== false, 'Hart', 0)); }
        if (port) L.forEach((g) => { if (g.logo && g.logo.d) logoAn(g.logo.id, g.logo.d); }); const mitlesen = seite || L.some((g) => g.fnetz && /^netz/.test(g.eingabe || ''));
        const e = seite || senden || L.some((g) => !/^netz/.test(g.eingabe || 'lokal')); if (!merk) { merk = true; if ((s.padSpieler || []).length) invoke('pad_spieler_merk', { namen: s.padSpieler }).catch(() => {}); }
        if (e !== ein) { ein = e; invoke('pad_input', { on: e }).catch((x) => { comp._padErr = 'Controller können nicht gelesen werden: ' + x; comp.forceUpdate(); }); }
        const gy = e && L.some((g) => gyroIst(g) && !/^netz/.test(g.eingabe || 'lokal')); const gL = L.filter((g) => gyroIst(g) && !/^netz/.test(g.eingabe || 'lokal')), gJ = gy && gL.some((g) => g.joyAn), gQ = gL.some((g) => /^joycon[lr]$/.test(g.typ)), gK = [gy, gJ, gQ].join(), wA = !!e && L.some((g) => g.wiiAn && !/^netz/.test(g.eingabe || 'lokal')); if (wA !== wiiAn) { wiiAn = wA; invoke('pad_wii', { on: wA }).catch(() => {}); } if (gK !== gyAn) { gyAn = gK; invoke('pad_gyro', { on: gy, joycon: gJ, quer: gQ }).catch(() => {}); }
        const fa = senden ? L.map((g) => { const m = /^lokal(?:-(s?)(\d+))?$/.exec(g.eingabe || 'lokal'); return m && { s: m[1] ? +m[2] : null, n: m[2] && !m[1] ? +m[2] - 1 : null, f: g.farben || {}, k: comp.padQueryNetz(g) }; }).filter(Boolean) : []; // eigenes Aussehen mitschicken: f = Farben (für ältere Versionen), k = alle Einstellungen
        const c = senden + '|' + mitlesen + JSON.stringify(fa); if (c !== cfg) { cfg = c; invoke('pad_cfg', { senden: senden, live: mitlesen, farben: fa }).catch(() => {}); }
        // Neu verbundenes OBS: Links abgleichen und Quellen einmal frisch laden (falls OBS vor bl0kz gestartet wurde)
        if (port && L.length) (s.obsConns || []).forEach((o) => { const w = comp.obsW && comp.obsW[o.id], ok = !!(w && w.ok); if (ok && obsWar[o.id] !== w) { obsWar[o.id] = w; setTimeout(() => comp.padObsAktuell(true, o.id), 1500); } });
      },
    };
  }

  // ---- bl0kz-Netzwerk, Sound Link und Remote-Decks (Rust: link.rs, Block-Programme: linkworker.rs)
  function linkHost(comp) {
    if (!invoke || !T.event) return { sync() {} };
    comp.lk = { on: false, sound: false, id: '', name: '', code: '', deckKey: '', blocks: [], manual: [], peers: [], status: [], err: '' };
    comp.lkDev = { inputs: [], outputs: [], cables: 0 };
    let ready = false; let lastPow = ''; let lastKey = null;
    const set = (v) => { if (v && typeof v === 'object') { comp.lk = Object.assign({}, comp.lk, v); comp.forceUpdate(); } };
    let lastSt = '', lastPe = '';
    T.event.listen('link-state', (ev) => { const j = JSON.stringify(ev.payload || {}); if (j === lastSt) return; lastSt = j; set(ev.payload); });
    T.event.listen('link-peers', (ev) => { const j = JSON.stringify(ev.payload || []); if (j === lastPe) return; lastPe = j; comp.lk = Object.assign({}, comp.lk, { peers: ev.payload || [] }); comp.forceUpdate(); });
    T.event.listen('link-status', (ev) => {
      const p = ev.payload || {}; const i = p.slot; if (typeof i !== 'number') return;
      const st = (comp.lk.status || []).slice(); const cur = Object.assign({}, st[i] || {});
      if (p.reset) { st[i] = {}; comp.lk = Object.assign({}, comp.lk, { status: st }); comp.forceUpdate(); return; }
      // Pegel und kbps kommen mehrmals pro Sekunde: nur die Anzeige direkt ändern, die Oberfläche nicht neu zeichnen
      const fast = Object.keys(p).every((k) => k === 'slot' || k === 'lvl' || k === 'kbps');
      Object.keys(p).forEach((k) => { if (k !== 'slot') cur[k] = p[k]; }); st[i] = cur; comp.lk.status = st;
      if (fast) {
        const bar = document.querySelector('[data-lvl="' + i + '"]'); if (bar) bar.style.width = Math.round(Math.min(1, Math.sqrt(cur.lvl || 0)) * 100) + '%';
        if (p.kbps != null) { const kb = document.querySelector('[data-kbps="' + i + '"]'); if (kb) kb.textContent = cur.kbps ? ' · ' + cur.kbps + ' kbps' : ''; }
        return;
      }
      comp.forceUpdate();
    });
    invoke('link_state').then((v) => { set(v); ready = true; comp.lkDevices(); }).catch(() => { ready = true; });
    comp.lkDevices = () => invoke('link_devices').then((d) => { comp.lkDev = d || comp.lkDev; comp.forceUpdate(); return d; }).catch(() => {});
    comp.lkName = (n) => invoke('link_name', { name: String(n || '') }).catch(() => {});
    comp.lkCode = (c) => invoke('link_code', { code: c == null ? null : String(c) }).then((r) => { lastKey = null; return r; });
    comp.lkManual = (list) => invoke('link_manual', { list: list });
    comp.lkBlock = (slot, b) => invoke('link_block', { slot: slot, block: b }).then((r) => { if (r && r.note) comp.notify && comp.notify(r.note); comp.lkDevices(); return r; }).catch((e) => { comp.notify && comp.notify(String(e && e.message || e)); throw e; });
    comp.rdData = {}; let rdBusy = false;
    comp.rdFetch = (r) => { if (rdBusy) return; rdBusy = true; invoke('link_fetch', { peer: r.pid, path: '/api/rdeck', body: JSON.stringify({ d: r.did }) }).then((txt) => { const j = JSON.parse(txt); const nv = j.error ? { err: j.error } : { deck: j.deck }; const a = JSON.stringify(nv), b = JSON.stringify(comp.rdData[r.id] || null); comp.rdData[r.id] = nv; if (a !== b) comp.forceUpdate(); }).catch((e) => { const nv = { err: String(e && e.message || e) }; const same = JSON.stringify(comp.rdData[r.id]) === JSON.stringify(nv); comp.rdData[r.id] = nv; if (!same) comp.forceUpdate(); }).then(() => { rdBusy = false; }); };
    comp.rdKnob = (r, bid, v) => invoke('link_fetch', { peer: r.pid, path: '/api/rknob', body: JSON.stringify({ d: r.did, b: bid, v: v }) }).then((txt) => { try { const j = JSON.parse(txt); if (j && j.deck) { comp.rdData[r.id] = { deck: j.deck }; comp.forceUpdate(); } } catch (e) {} }).catch(() => {});
    comp.rdPress = (r, bid) => invoke('link_fetch', { peer: r.pid, path: '/api/rpress', body: JSON.stringify({ d: r.did, b: bid }) }).catch((e) => comp.notify && comp.notify(String(e && e.message || e)));
    setInterval(() => { const st = comp.state; if (!st || st.view !== 'remote' || !(st.tg || {}).lnk) return; const r = (st.remoteDecks || []).find((x) => x.id === st.rdSel); if (r) comp.rdFetch(r); }, 250);
    comp.invokeLk = (cmd, args) => invoke(cmd, args).catch(() => {});
    comp.lkVol = (slot, v) => invoke('link_vol', { slot: slot, vol: v }).catch(() => {});
    // Fahrspiel über das Netzwerk (spiel.js): Nachrichten an einen anderen PC, der gerade verbunden ist
    let gerufen = 0; const SN = (window.bl0kzNetz = { peers: () => ((comp.state.tg || {}).lnk ? (comp.lk.peers || []).map((p) => ({ id: p.id, name: p.name })) : []), id: () => comp.lk.id || '', name: () => comp.lk.name || 'Dieser PC', sende: (id, v) => { invoke('link_game', { peer: id, data: JSON.stringify(v) }).catch(() => {}); }, auf: null });
    T.event.listen('spiel-netz', (ev) => { const p = ev.payload || {}; let v; try { v = JSON.parse(p.d); } catch (e) { return; } if (SN.auf) { SN.auf(p.id, p.name, v); return; } if (v && v.t === 'da' && Date.now() - gerufen > 120000) { gerufen = Date.now(); comp.notify && comp.notify('„' + p.name + '“ wartet auf dich: Drive around the bl0kz › Zu zweit fahren'); } });
    return {
      sync() {
        if (!ready) return;
        const tg = comp.state.tg || {}; const pw = (tg.lnk ? '1' : '0') + (tg.lnk && tg.lnkSound ? '1' : '0');
        if (pw !== lastPow) { lastPow = pw; invoke('link_power', { on: !!tg.lnk, sound: !!(tg.lnk && tg.lnkSound) }).then((v) => set(v)).catch(() => {}); }
        const kk = (tg.lnk ? '1' : '0') + '|' + (comp.lk.deckKey || '');
        if (kk !== lastKey && comp.lk.deckKey) { lastKey = kk; invoke('net_key2', { on: !!tg.lnk }).catch(() => {}); }
      },
    };
  }

  // ---- Eigener Sound-Player (snd.rs): spielt aus bl0kz.exe selbst, damit Wave Link bl0kz als App zeigt
  function sndHost(comp) {
    if (!invoke || !T.event) return;
    comp.nAud = {};
    comp.nativeSnd = true;
    T.event.listen('snd', (ev) => {
      const p = ev.payload || {}; const a = comp.nAud[p.id]; if (!a) return;
      if (p.ev === 'start') { a._ms = p.ms || 0; if (a.onplaying) a.onplaying(); }
      else if (p.ev === 'end') { delete comp.nAud[p.id]; a.ended = true; if (a.onended) a.onended(); }
      else if (p.ev === 'error') { delete comp.nAud[p.id]; if (a._fb) a._fallback(); else if (a.onerror) a.onerror(); }
    });
    // Sieht aus wie ein Audio-Objekt (volume, playbackRate, play, pause, onended …), spielt aber über Rust.
    comp.nativeAu = (o, fbUrl) => {
      const id = 'n' + (comp.uid++); let vol = 1, rate = 1, dev = '', fb = null;
      const a = { ended: false, duration: NaN, onended: null, onerror: null, onplaying: null, onpause: null, _ms: 0, _fb: !!fbUrl };
      Object.defineProperty(a, 'volume', { get: () => vol, set: (v) => { vol = v; invoke('snd_set', { id: id, vol: v, speed: null }).catch(() => {}); } });
      Object.defineProperty(a, 'playbackRate', { get: () => rate, set: (v) => { rate = v; invoke('snd_set', { id: id, vol: null, speed: v }).catch(() => {}); } });
      a.setSinkId = (devId) => { const d = ((comp.state.audioDevs || {}).out || []).find((x) => x.id === devId); dev = d ? d.label : ''; return Promise.resolve(); };
      a._fallback = () => { fb = new Audio(fbUrl); fb.volume = vol; fb.playbackRate = rate; fb.onended = () => { a.ended = true; if (a.onended) a.onended(); }; fb.onerror = () => { if (a.onerror) a.onerror(); }; fb.onplaying = () => { if (a.onplaying) a.onplaying(); }; fb.play().catch(() => { if (a.onerror) a.onerror(); }); };
      a.play = () => { comp.nAud[id] = a; return invoke('snd_play', { id: id, path: o.path || null, b64: o.b64 || null, mime: o.mime || null, dev: dev || null, vol: vol, speed: rate }).then((ms) => { a._ms = ms; a.duration = ms / 1000; }).catch((e) => { delete comp.nAud[id]; if (fbUrl) { a._fallback(); return; } throw new Error(String(e && e.message || e)); }); };
      a.pause = () => { if (fb) { fb.pause(); return; } invoke('snd_stop', { id: id }).catch(() => {}); };
      return a;
    };
  }

  // ---- Echte System-Befehle für Blöcke (Dateien, Programme, Fenster, Tastatur, Maus, Lautstärke)
  function sysHost(comp) {
    if (!invoke) return;
    comp.ufs = {
      read: (path, stat) => invoke('ufile_read', { path: String(path == null ? '' : path), stat: !!stat }),
      write: (path, text, append) => invoke('ufile_write', { path: String(path == null ? '' : path), text: String(text), append: !!append }),
      del: (path) => invoke('ufile_delete', { path: String(path == null ? '' : path) }),
      list: (root) => invoke('fs_list', { root: String(root == null ? '' : root), skip: [] }),
      copy: (from, to, overwrite) => invoke('ufile_copy', { from: String(from == null ? '' : from), to: String(to == null ? '' : to), overwrite: !!overwrite }),
      move: (from, to) => invoke('ufile_move', { from: String(from == null ? '' : from), to: String(to == null ? '' : to) }),
      mkdir: (path) => invoke('ufile_mkdir', { path: String(path == null ? '' : path) }),
      stat: (paths) => invoke('fs_stat', { paths: (paths || []).map(String) }),
      newest: (dir, sinceMs, exts) => invoke('ufile_newest', { dir: String(dir == null ? '' : dir), sinceMs: +sinceMs || 0, exts: exts || [] }),
    };
    comp.sysx = {
      exec: (file, args, show) => invoke('sys_exec', { file: file, args: args, show: show }),
      cmd: (cmd, timeoutMs) => invoke('sys_cmd', { cmd: cmd, timeoutMs: timeoutMs }),
      udp: (host, port, msg, hex) => invoke('udp_send', { host: String(host), port: port, msg: String(msg), hex: !!hex }),
      download: (url, path) => invoke('ufile_download', { url: url, path: path }),
      openFolder: (path) => invoke('ufile_open_folder', { path: path }),
      winFind: (by, q) => invoke('win_find', { by: by, q: q }),
      winActive: () => invoke('win_active'),
      winAction: (win, act) => invoke('win_action', { win: win, act: act }),
      winPlace: (win, x, y, w, h) => invoke('win_place', { win: win, x: x, y: y, w: w, h: h }),
      running: (name) => invoke('proc_running', { name: name }),
      kill: (name) => invoke('proc_kill', { name: name }),
      volume: (volume, mute) => invoke('sys_volume', { volume: volume, mute: mute }),
      appVolume: (process, volume) => invoke('sys_app_volume', { process: process, volume: volume }),
      keys: (vks, holdMs) => invoke('kb_send', { vks: vks, holdMs: holdMs }),
      kbState: (vk) => invoke('kb_state', { vk: vk }),
      click: (btn, holdMs) => invoke('mouse_click', { btn: btn, holdMs: holdMs }),
      move: (x, y) => invoke('mouse_move', { x: x, y: y }),
      clipRead: () => invoke('plugin:clipboard-manager|read_text'),
    };
  }

  // ---- Eingangs-Trigger: Tastenkürzel, Webhooks, Programme, Dateien, Zwischenablage, MIDI
  function sysInputs(comp) {
    if (!invoke || !T.event) return { sync() {} };
    const lc = (x) => String(x == null ? '' : x).trim().toLowerCase();
    let hkSig = null; let hkBusy = false;
    comp._hkErr = []; comp._hkList = [];
    T.event.listen('hotkey', (ev) => {
      const acc = String(ev.payload || '');
      const n = comp.fireTrig('in.hotkey', { combo: acc }, 'Tastenkürzel', null, (x) => { const c = comp.hkCanon((x.values || {}).combo); return c.acc === acc; });
      if (!n) comp.dbg && comp.dbg('System', 'Tastenkürzel ' + acc + ' gedrückt – kein Button reagiert');
    });
    // Webhooks
    let hookKey = ''; try { hookKey = localStorage.getItem('bl0kz.hookkey') || ''; } catch (e) {}
    const newKey = () => { const a = '23456789abcdefghjkmnpqrstuvwxyz'; const r = new Uint32Array(20); crypto.getRandomValues(r); let k = ''; r.forEach((x) => { k += a[x % a.length]; }); return k; };
    if (!hookKey) { hookKey = newKey(); try { localStorage.setItem('bl0kz.hookkey', hookKey); } catch (e) {} }
    let hookRun = 0, hookLan = null, hookBusy = false, lanIp = '';
    invoke('lan_addr').then((a) => { lanIp = a; }).catch(() => {});
    comp.hookInfo = () => ({ port: hookRun, key: hookKey, lan: !!hookLan, ip: lanIp, err: comp._hookErr || '' });
    comp.hookNewKey = () => { hookKey = newKey(); try { localStorage.setItem('bl0kz.hookkey', hookKey); } catch (e) {} if (hookRun) invoke('hook_start', { port: hookRun, key: hookKey, lan: !!hookLan }).catch(() => {}); comp.forceUpdate(); };
    T.event.listen('hook-req', (ev) => {
      const p = ev.payload || {};
      const data = { name: String(p.name || ''), method: String(p.method || 'GET'), body: String(p.body || ''), query: String(p.query || '') };
      try { new URLSearchParams(data.query).forEach((v, k) => { if (k !== 'k' && !(k in data)) data[k] = v; }); } catch (e) {}
      try { const j = data.body.trim() ? JSON.parse(data.body) : null; if (j && typeof j === 'object' && !Array.isArray(j)) Object.keys(j).forEach((k) => { if (!(k in data)) data[k] = j[k] && typeof j[k] === 'object' ? JSON.stringify(j[k]) : j[k]; }); } catch (e) {}
      let n = 0;
      try { n = comp.fireTrig('in.webhook', data, 'Webhook', null, (x) => lc((x.values || {}).name) === lc(data.name)); } catch (e) {}
      comp.log && comp.log('System', 'Webhook „' + data.name + '“ (' + data.method + ')' + (n ? ' → ' + n + ' Button' + (n === 1 ? '' : 's') : ' – kein Button hat diesen Webhook-Trigger'));
      invoke('net_reply', { id: p.id, body: JSON.stringify({ ok: true, name: data.name, buttons: n }) }).catch(() => {});
    });
    // Programme, Dateien, Zwischenablage: alle 2 s nachsehen (nur wenn ein Trigger das braucht)
    let want = { proc: [], file: [], clip: false };
    let procPrev = null, filePrev = {}, clipPrev = null, ticking = false;
    const tick = async () => {
      if (ticking) return; ticking = true;
      try {
        if (want.proc.length) {
          const L = await invoke('proc_list'); const now = {}; L.forEach((n) => { now[lc(n)] = n; });
          if (procPrev) {
            const fire = (name, kind) => comp.fireTrig('in.process', { process: name, kind: kind }, 'Programm', null, (x) => { const q = lc((x.values || {}).proc).replace(/\.exe$/, ''); return q && q === lc(name).replace(/\.exe$/, ''); });
            Object.keys(now).forEach((k) => { if (!procPrev[k]) fire(now[k], 'Gestartet'); });
            Object.keys(procPrev).forEach((k) => { if (!now[k]) fire(procPrev[k], 'Beendet'); });
          }
          procPrev = now;
        } else procPrev = null;
        if (want.file.length) {
          const R = await invoke('watch_scan', { paths: want.file });
          want.file.forEach((path, i) => {
            const cur = {}; (R[i] || []).forEach((e) => { cur[e[0]] = e[1] + ':' + e[2]; });
            const old = filePrev[path];
            if (old) {
              const fire = (file, kind) => comp.fireTrig('in.file', { file: file, path: path, kind: kind }, 'Datei', null, (x) => lc((x.values || {}).path) === lc(path));
              Object.keys(cur).forEach((f) => { if (!(f in old)) fire(f, 'Neu'); else if (old[f] !== cur[f]) fire(f, 'Geändert'); });
              Object.keys(old).forEach((f) => { if (!(f in cur)) fire(f, 'Gelöscht'); });
            }
            filePrev[path] = cur;
          });
        }
        if (want.clip) {
          let t = null; try { t = await invoke('plugin:clipboard-manager|read_text'); } catch (e) { t = null; }
          if (t != null && clipPrev != null && t !== clipPrev) comp.fireTrig('in.clip', { text: t }, 'Zwischenablage');
          if (t != null) clipPrev = t;
        } else clipPrev = null;
      } catch (e) { comp.dbg && comp.dbg('System', 'Beobachten: ' + (e && e.message || e)); }
      ticking = false;
    };
    let timer = null;
    let lastDecks = null, lastTg = null;
    return {
      sync() {
        const s = comp.state;
        // Webhooks an/aus
        const tg = s.tg || {}; const on = !!tg.hooks; const lan = !!tg.hooksLan;
        if (!hookBusy) {
          if (on && (!hookRun || hookLan !== lan)) {
            hookBusy = true;
            const start = () => invoke('hook_start', { port: 47830, key: hookKey, lan: lan }).then((pt) => { hookRun = pt; hookLan = lan; comp._hookErr = ''; hookBusy = false; comp.log && comp.log('System', 'Webhooks an (Port ' + pt + (lan ? ', auch im Heimnetz' : ', nur dieser PC') + ')'); comp.forceUpdate(); }).catch((e) => { hookBusy = false; comp._hookErr = String(e); hookRun = 0; comp.forceUpdate(); });
            if (hookRun) { invoke('hook_stop').catch(() => {}); hookRun = 0; setTimeout(start, 800); } else start();
          } else if (!on && hookRun) { hookRun = 0; invoke('hook_stop').catch(() => {}); comp.forceUpdate(); }
        }
        if (s.decks === lastDecks && s.tg === lastTg) return;
        lastDecks = s.decks; lastTg = s.tg;
        const I = comp.inTrigs ? comp.inTrigs() : null; if (!I) return;
        // Tastenkürzel
        const accs = []; I.hotkey.forEach((h) => { if (h.acc && accs.indexOf(h.acc) < 0) accs.push(h.acc); });
        comp._hkList = I.hotkey;
        const sig = accs.join('|');
        if (sig !== hkSig && hkBusy) lastDecks = null; // später nochmal
        if (sig !== hkSig && !hkBusy) { hkSig = sig; hkBusy = true; invoke('hotkeys_set', { keys: accs }).then((errs) => { comp._hkErr = errs || []; hkBusy = false; if (errs && errs.length) comp.log && comp.log('System', 'Tastenkürzel nicht möglich: ' + errs.join(' · ')); comp.forceUpdate(); }).catch((e) => { hkBusy = false; comp._hkErr = [String(e)]; }); }
        // Beobachten
        want = { proc: I.proc, file: I.file.filter((x, i, a) => a.indexOf(x) === i), clip: I.clip };
        Object.keys(filePrev).forEach((p) => { if (want.file.indexOf(p) < 0) delete filePrev[p]; });
        const need = want.proc.length || want.file.length || want.clip;
        if (need && !timer) { timer = setInterval(tick, 2000); tick(); }
        else if (!need && timer) { clearInterval(timer); timer = null; }
        if (I.midi && comp.midiOn && !comp._midiP) comp.midiOn().catch((e) => comp.log && comp.log('System', String(e && e.message || e)));
      },
    };
  }

  // ---- Stream Deck: lokale Schnittstelle für das bl0kz-Plugin (nur dieser PC)
  function sdApi(comp) {
    if (!invoke || !T.event) return { sync() {} };
    const PORT = 47815;
    let key = ''; try { key = localStorage.getItem('bl0kz.sdkey') || ''; } catch (e) {}
    if (!key) { const a = '23456789abcdefghjkmnpqrstuvwxyz'; const r = new Uint32Array(24); crypto.getRandomValues(r); r.forEach((x) => { key += a[x % a.length]; }); try { localStorage.setItem('bl0kz.sdkey', key); } catch (e) {} }
    let running = 0; let busy = false;
    const allBtns = () => { const out = []; (comp.state.decks || []).forEach((d) => (d.slots || []).forEach((b) => { if (b && b.opts && b.opts.btnId) out.push({ b: b, d: d }); })); return out; };
    const byId = (id) => { const L = allBtns(); const k = String(id || '').toLowerCase(); return L.find((x) => String(x.b.opts.btnId).toLowerCase() === k) || null; };
    const str = (v) => (v == null ? '' : typeof v === 'object' ? JSON.stringify(v) : String(v));
    const varsOf = (src) => {
      if (!src || src === 'global') return (comp.state.vars || []).map((v) => ({ name: v.name, value: str(v.value) }));
      const hit = byId(src); const k = hit ? String(hit.b.opts.btnId) : String(src);
      const o = Object.assign({}, (comp.state.pvars || {})[k] || {}, (comp.btnVars || {})[k] || {});
      return Object.keys(o).filter((n) => n.indexOf('__') !== 0).sort().map((n) => ({ name: n, value: str(o[n]) }));
    };
    const knobW = {};
    T.event.listen('sd-req', (ev) => {
      const p = ev.payload || {};
      const reply = (o) => invoke('net_reply', { id: p.id, body: JSON.stringify(o) }).catch(() => {});
      comp._sdSeen = Date.now();
      try {
        const body = p.body ? JSON.parse(p.body) : {};
        if (p.path === '/api/list') {
          reply({ decks: (comp.state.decks || []).map((d) => ({ name: d.name, buttons: (d.slots || []).filter((b) => b && b.opts && b.opts.btnId).map((b) => ({ id: String(b.opts.btnId), label: b.label || '', color: b.color || '', knob: b.kind === 'knob', hold: (b.opts || {}).press === 'long' })) })) });
          return;
        }
        if (p.path === '/api/vars') { const q = new URLSearchParams((p.url || '').split('?')[1] || ''); reply({ vars: varsOf(q.get('b') || 'global') }); return; }
        if (p.path === '/api/watch') {
          const out = {}; const rings = comp.state.rings || {};
          (body.items || []).slice(0, 300).forEach((it) => {
            if (it.t === 'btn' || it.t === 'knob') { const h = byId(it.id); if (!h) return; const b = h.b;
              if (it.t === 'btn') out['btn:' + it.id] = { label: b.label || '', color: b.color || '', running: !!rings[b.id], off: b.active === false || h.d.active === false, hold: (b.opts || {}).press === 'long' };
              else { const k = comp.knobCfg(b); const v = comp.knobVal(b); out['knob:' + it.id] = { label: b.label || '', value: v, min: k.mn, max: k.mx, text: comp.knobFmt(v) + (k.unit ? ' ' + k.unit : ''), muted: !!(comp.state.knobMuted || {})[b.id], ring: k.ring || '' }; } }
            if (it.t === 'obs' && !out.obs) { const P = comp.perf || {}; const B = P.buf || []; const L = B[B.length - 1] || null; const W = comp.obsW || {}; const con = Object.keys(W).some((k) => W[k] && W[k].ok);
              out.obs = { con: con, fresh: !!(L && Date.now() - L.t < 5000), s: L ? { cpu: L.cpu, mem: L.mem, fps: L.fps, render: L.render, lag: L.lag, enc: L.enc, net: L.net, kbps: L.kbps, live: L.live, cong: L.cong } : null, target: comp.perfTarget ? comp.perfTarget(B.slice(-120)) : 60 }; }
            if (it.t === 'var') { const L = varsOf(it.b); const x = L.find((y) => y.name === it.name); out['var:' + it.b + ':' + it.name] = { value: x ? x.value : '' }; }
          });
          reply({ items: out }); return;
        }
        if (p.path === '/api/act' && (body.do === 'trig' || body.do === 'dial')) {
          const lc = (x) => String(x == null ? '' : x).trim().toLowerCase(); const name = String(body.name == null ? '' : body.name).trim() || '1';
          let n = 0;
          if (body.do === 'trig') n = comp.fireTrig('sd.key', { key: name }, 'Stream Deck', null, (x) => lc((x.values || {}).key == null ? '1' : x.values.key) === lc(name));
          else { const dir = body.dir === 'left' ? 'Nach links' : body.dir === 'right' ? 'Nach rechts' : 'Drücken';
            n = comp.fireTrig('sd.dial', { dial: name, dir: dir, ticks: Number(body.ticks) || 0 }, 'Stream Deck', null, (x) => { const v = x.values || {}; const d = v.dir || 'Drücken'; return lc(v.dial == null ? '1' : v.dial) === lc(name) && (d === 'Alle' || d === dir); }); }
          if (!n) comp.log && comp.log('System', 'Stream Deck: kein Button reagiert auf ' + (body.do === 'trig' ? '„Taste gedrückt“' : '„Drehregler“') + ' mit dem Namen „' + name + '“');
          reply({ ok: true, n: n }); return;
        }
        if (p.path === '/api/act') {
          const h = byId(body.id); if (!h) { reply({ error: 'Button ' + body.id + ' gibt es nicht' }); return; } const b = h.b;
          if (b.active === false || h.d.active === false) { reply({ error: '„' + (b.label || body.id) + '“ ist deaktiviert' }); return; }
          if (body.do === 'press') comp.run(b.id, 'Stream Deck');
          else if (body.do === 'down') { comp.popStop(b.id); comp.run(b.id, 'Stream Deck · gehalten'); }
          else if (body.do === 'up') comp.popStop(b.id);
          else if (body.do === 'turn') { const k = comp.knobCfg(b); const before = comp.knobVal(b); const after = comp.knobSet(b, before + (Number(body.ticks) || 0) * k.st * Math.max(1, Number(body.mult) || 1), true); const w = knobW[b.id] || (knobW[b.id] = { d: 0, t: null }); w.d += after - before; clearTimeout(w.t); w.t = setTimeout(() => { const d = w.d; w.d = 0; if (d) comp.knobEnd(b, d, 'turn'); }, 400); }
          else if (body.do === 'click') comp.knobClick(b);
          else if (body.do === 'reset') { if (comp.knobLong) comp.knobLong(b); else { const k = comp.knobCfg(b); comp.knobSet(b, k.sv); comp.knobEnd(b, 0, 'reset'); } }
          reply({ ok: true }); return;
        }
        reply({ error: 'Unbekannt' });
      } catch (e) { console.error('[bl0kz] Stream Deck', e); reply({ error: String(e && e.message || e) }); }
    });
    comp.sdInfo = () => ({ port: running, busy: busy, seen: comp._sdSeen || 0, err: comp._sdErr || '' });
    comp.sdInstall = async () => {
      try {
        const r = await fetch('streamdeck/bl0kz.streamDeckPlugin'); if (!r.ok) throw new Error('nicht gefunden');
        const u8 = new Uint8Array(await r.arrayBuffer()); let bin = ''; for (let i = 0; i < u8.length; i += 32768) bin += String.fromCharCode.apply(null, u8.subarray(i, i + 32768));
        await invoke('sd_plugin_open', { base64: btoa(bin) });
        comp.notify('Stream-Deck-App öffnet sich und fragt, ob das Plugin installiert werden soll');
      } catch (e) { comp.notify('Plugin konnte nicht geöffnet werden: ' + (e && e.message || e)); }
    };
    return {
      sync() {
        const on = !(comp.extOff && comp.extOff('Elgato Stream Deck'));
        if (busy) return;
        if (on && !running) { busy = true; invoke('sd_start', { port: PORT, key: key }).then((pt) => { running = pt; busy = false; comp._sdErr = ''; comp.log && comp.log('System', 'Stream-Deck-Schnittstelle an (Port ' + pt + ', nur dieser PC)'); comp.forceUpdate(); }).catch((e) => { busy = false; running = -1; comp._sdErr = String(e); comp.log && comp.log('System', 'Stream-Deck-Schnittstelle: ' + e); comp.forceUpdate(); }); }
        else if (!on && running) { running = 0; invoke('sd_stop').catch(() => {}); comp.forceUpdate(); }
      },
    };
  }

  // ---- Echte Dateizugriffe in der App (statt „Dateien hochladen“ im Browser)
  function native(comp) {
    if (!invoke) return { boot() {} };
    const LSK = { main: 'bl0kz.obsdir.path.main', cfg: 'bl0kz.obsdir.path.cfg', local: 'bl0kz.localdirs' };
    const get = (k) => { try { return localStorage.getItem(k) || ''; } catch (e) { return ''; } };
    const put = (k, v) => { try { if (v) localStorage.setItem(k, v); else localStorage.removeItem(k); } catch (e) {} };
    const base = (p) => String(p).replace(/[\\/]+$/, '').split(/[\\/]/).pop() || p;
    const win = (window.BL0KZ_OS || 'windows') === 'windows';
    const join = (a, b) => win
      ? String(a).replace(/[\\/]+$/, '') + '\\' + String(b).replace(/\//g, '\\')
      : String(a).replace(/[\\/]+$/, '') + '/' + String(b).replace(/\\/g, '/');
    const fake = (full, relPath, size) => ({
      name: relPath.split('/').pop(), size: size || 0, webkitRelativePath: relPath, path: full,
      text: () => invoke('fs_read_text', { path: full }),
      arrayBuffer: () => invoke('fs_read', { path: full }),
    });
    async function pickFolder(title) {
      try { const r = await invoke('plugin:dialog|open', { options: { directory: true, multiple: false, title: title || 'Ordner wählen' } }); return r ? String(r) : ''; }
      catch (e) { comp.notify('Ordnerauswahl nicht möglich: ' + e); return ''; }
    }
    async function listAs(root, prefix, skip) {
      const L = await invoke('fs_list', { root: root, skip: skip || [] });
      return L.map((x) => fake(join(root, x.rel), prefix + '/' + x.rel, x.size));
    }

    // OBS-Ordner
    async function obsRead(path, kind, quiet) {
      try {
        if (comp.odProg) comp.odProg(1, 'Dateien werden aufgelistet · ' + path);
        const files = await listAs(path, base(path), kind === 'cfg' ? ['crashes', 'updates', 'plugin_manager'] : []);
        if (!files.length) { if (!quiet) comp.notify('Der Ordner ist leer'); return; }
        await comp.obsDirRead(files, kind);
        const od = comp.obsDirLoad();
        if (od) {
          if (od.root && kind !== 'cfg') { od.root = path; od.rootPath = path; put(LSK.main, path); }
          else if (kind === 'cfg' || (od.cfg && od.cfg !== 'appdata')) { od.cfgName = path; put(LSK.cfg, path); }
          comp.obsDirSave(Object.assign({}, od));
        }
      } catch (e) {
        if (!quiet) comp.notify('OBS-Ordner konnte nicht gelesen werden: ' + e);
        comp.dbg && comp.dbg('OBS', 'OBS-Ordner lesen fehlgeschlagen', String(e));
        comp.setState({ odBusy: false });
      }
    }
    comp.obsDirPick = async (kind) => {
      const path = await pickFolder(kind === 'cfg' ? 'OBS-Konfig-Ordner (obs-studio) wählen' : 'OBS-Hauptordner wählen');
      if (path) obsRead(path, kind || 'main');
    };
    comp.obsDirLoadPath = (path) => obsRead(path, 'main');
    comp.obsFindAppdata = async () => {
      try {
        // je nach System: %APPDATA%\obs-studio, ~/.config/obs-studio, Flatpak, Snap, macOS
        const L = await invoke('obs_config_dirs');
        const hit = (L || []).find((x) => x.exists);
        if (!hit) return [];
        const dir = hit.path;
        return await listAs(dir, 'obs-studio', ['crashes', 'updates', 'plugin_manager']);
      } catch (e) { return null; }
    };
    // Startordner für Auswahl-Fenster: 'exports', 'root' usw. aus BL0KZ_PATHS oder ein fester Pfad
    const startDir = (d) => { const P = window.BL0KZ_PATHS || {}; return d ? (P[d] || (/[\\/]/.test(d) ? d : '')) : ''; };
    const acceptFilters = (acc) => { const ex = String(acc || '').split(',').map((x) => x.trim()).filter((x) => x[0] === '.').map((x) => x.slice(1)); return ex.length ? [{ name: ex.map((x) => '.' + x).join(', '), extensions: ex }, { name: 'Alle Dateien', extensions: ['*'] }] : undefined; };
    document.addEventListener('click', (ev) => {
      const el = ev.target && ev.target.closest ? ev.target.closest('input[type=file][data-dir]') : null;
      if (!el || typeof DataTransfer === 'undefined') return;
      ev.preventDefault(); ev.stopPropagation();
      comp.pickPath('file', async (path) => {
        try {
          // ZIP-Pakete (neue OBS-Exporte) nie als Text lesen – die können mehrere GB groß sein
          let pr = null; try { pr = await invoke('pack_probe', { path: path }); } catch (x) {}
          if (pr && pr.zip) {
            let L0 = []; try { L0 = await invoke('pack_list', { path: path }); } catch (x) {}
            if (L0.some((x) => x.name === 'bl0kz-deck.txt') && comp.pkZipPicked) { comp.setState({ xfer: null, ob: null }); comp.pkZipPicked(path); return; }
            if (comp.obOpenImport && comp.obLoadFile) { comp.setState({ xfer: null, pk: null }); comp.notify('Das ist ein OBS-Export – er wird im OBS-Import geöffnet'); comp.obOpenImport(); setTimeout(() => comp.obLoadFile(path), 0); }
            else comp.notify('Das ist ein OBS-Export – bitte unter OBS-Performance › OBS & Medien importieren öffnen');
            return;
          }
          if (pr && pr.size > 64 * 1024 * 1024) { comp.notify('Die Datei ist zu groß für diesen Import'); return; }
          const txt = await invoke('fs_read_text', { path: path });
          const dt = new DataTransfer(); dt.items.add(new File([txt], String(path).split(/[\\/]/).pop(), { type: 'application/json' }));
          el.files = dt.files; el.dispatchEvent(new Event('change', { bubbles: true }));
        } catch (e) { comp.notify('Datei konnte nicht gelesen werden: ' + e); }
      }, { dir: el.getAttribute('data-dir'), accept: el.getAttribute('accept') });
    }, true);
    comp.pickPath = (kind, cb, opt) => {
      const o = { directory: kind === 'folder', multiple: false };
      const dp = startDir(opt && opt.dir); if (dp) o.defaultPath = dp;
      if (opt && opt.accept && kind !== 'folder') { const f = acceptFilters(opt.accept); if (f) o.filters = f; }
      invoke('plugin:dialog|open', { options: o })
        .then((r) => { if (r) cb(String(r)); })
        .catch((e) => comp.notify('Auswahl nicht möglich: ' + e));
    };

    // Lokale Dateien
    // Freigegebene Ordner sind entfernt (Build 54): nur noch volle Pfade. Alte Freigaben werden vergessen.
    const roots = []; try { put(LSK.local, ''); } catch (e) {}
    const isAbs = (p) => /^[a-zA-Z]:[\\/]|^\\\\/.test(p);
    const clean = (p) => String(p || '').trim().replace(/^"|"$/g, '').replace(/^file:\/\/\/?/i, '');
    async function showRoots() {
      let n = 0;
      for (const r of roots) { try { n += (await invoke('fs_list', { root: r, skip: [] })).length; } catch (e) { /* Ordner fehlt */ } }
      comp.setState({ localN: n, localRootsTxt: roots.join(', ') });
    }
    async function resolve(p) {
      const q = clean(p); if (!q) return '';
      if (isAbs(q)) return (await invoke('fs_exists', { path: q })) ? q : '';
      for (const r of roots) {
        const a = join(r, q.replace(/^[\\/]+/, '')); if (await invoke('fs_exists', { path: a })) return a;
        const rb = base(r).toLowerCase(); const ql = q.replace(/\\/g, '/'); const k = ql.toLowerCase().indexOf(rb + '/');
        if (k >= 0) { const b = join(r, ql.slice(k + rb.length + 1)); if (await invoke('fs_exists', { path: b })) return b; }
      }
      return '';
    }
    comp.localPick = async () => {
      const path = await pickFolder('Ordner für lokale Dateien wählen');
      if (!path) return;
      if (roots.indexOf(path) < 0) roots.push(path);
      put(LSK.local, JSON.stringify(roots));
      await showRoots();
      comp.log('System', 'Ordner freigegeben: ' + path); comp.notify('Ordner freigegeben');
    };
    comp.localClear = () => { roots.length = 0; put(LSK.local, ''); comp.setState({ localN: 0, localRootsTxt: '' }); comp.notify('Freigaben entfernt'); };
    // gibt ein „Datei“-Objekt zurück; ob es sie wirklich gibt, klärt localUrl/localPull
    comp.localFind = (p) => { const q = clean(p); return q ? { path: q, text: async () => { const a = await resolve(q); if (!a) throw new Error('nicht gefunden'); return invoke('fs_read_text', { path: a }); } } : null; };
    comp.localUrl = async (f) => {
      const a = await resolve(f);
      if (!a) { comp.log('Medien', 'Datei nicht gefunden: ' + f); return ''; }
      return T.core.convertFileSrc(a);
    };
    comp.localPull = async (paths) => {
      const fs2 = comp.vfsLoad(); comp.vfsDisk = comp.vfsDisk || {};
      for (const p of paths) {
        const key = comp.vfsKey(p); if (!key || key in fs2) continue;
        const a = await resolve(p); if (!a) continue;
        try { const t = await invoke('fs_read_text', { path: a }); fs2[key] = t; comp.vfsDisk[key] = t; } catch (e) { /* weiter */ }
      }
    };

    comp.obsDirRescan = () => { const pm = get(LSK.main); if (pm) obsRead(pm, 'main', true); };
    return {
      async boot() {
        if (roots.length) showRoots();
        if (comp._safe) return;
        const pm = get(LSK.main), pc = get(LSK.cfg);
        try { if (pm && await invoke('fs_exists', { path: pm })) await obsRead(pm, 'main', true); } catch (e) {}
        try { if (pc && await invoke('fs_exists', { path: pc })) await obsRead(pc, 'cfg', true); } catch (e) {}
      },
    };
  }

  // Startbildschirm: Fortschritt melden
  // Startbildschirm in der App (#boot in index.html) – liegt über allem, bis alles geladen ist
  const bootT0 = performance.now(); const bootSteps = [];
  // Zwischenspeicher: gespeicherte Teile als Text (für Speichern und Backup – große Decks nur einmal umwandeln)
  const jcache = {};
  const splash = (text, pct) => { try { bootSteps.push([Math.round(performance.now() - bootT0), text]); } catch (e) {} try { const s = document.getElementById('bootStep'); if (s && text) s.textContent = text; const b = document.getElementById('bootBar'); if (b && pct != null) b.style.width = Math.max(6, Math.min(100, pct)) + '%'; } catch (e) {} };
  const bootDone = () => { if (window.bl0kzBoot) { window.bl0kzBoot.finish(); return; } const b = document.getElementById('boot'); if (!b) return; b.classList.add('out'); setTimeout(() => b.remove(), 400); };
  async function start() {
    const DC = window.bl0kzDC;
    splash('Daten werden geladen …', 15);
    DC.helmet(window.BL0KZ_HELMET || '');
    const saved = await loadSaved();
    try { window.BL0KZ_VERSION = invoke ? await invoke('app_version') : 'Browser'; } catch (e) { window.BL0KZ_VERSION = '?'; }
    try { window.BL0KZ_BUILD = invoke ? (await invoke('app_build')) || '' : ''; } catch (e) { window.BL0KZ_BUILD = ''; }
    if (window.BL0KZ_BUILD) window.BL0KZ_VERSION = '0.1.' + window.BL0KZ_BUILD; // Version = 0.1.<Build-Nummer>
    try { document.getElementById('bootVer').textContent = 'Version ' + window.BL0KZ_VERSION; } catch (e) {}
    // Hauptfenster gleich zeigen – der Startbildschirm liegt darin, bis alles fertig ist
    let autoStart = false, toTray = false;
    if (invoke) { autoStart = await invoke('started_by_autostart').catch(() => false); toTray = !!(autoStart && saved && saved.state && saved.state.tg && saved.state.tg.minimize); invoke('app_ready', { show: !toTray }).catch(() => {}); }
    try { if (invoke) { const o = await invoke('os_info'); window.BL0KZ_OS = o.os; window.BL0KZ_SEP = o.sep; } } catch (e) {}
    // Ordner von bl0kz (normalerweise neben bl0kz.exe: Daten, Backups, Exporte)
    try { if (invoke) window.BL0KZ_PATHS = await invoke('app_paths'); } catch (e) { console.error('[bl0kz] Ordner', e); }

    let safe = false; try { safe = localStorage.getItem('bl0kz.safe') === '1'; localStorage.removeItem('bl0kz.safe'); } catch (e) {}
    splash('Oberfläche wird aufgebaut …', 40);
    let comp;
    try { comp = new window.Component(Object.assign({}, window.BL0KZ_PROPS || {})); }
    catch (e) { showError('Start fehlgeschlagen: ' + (e && e.stack || e)); throw e; }

    if (!invoke) window.__bl0kzComp = comp; // nur im Browser (Tests), nie in der App
    if (safe) comp._safe = true; // abgesicherter Modus: kein OBS-Ordner, keine OBS-Verbindung, kein Twitch
    const tgDef = Object.assign({}, comp.state.tg || {});
    if (saved && saved.state) {
      KEEP.forEach((k) => { if (k in saved.state) comp.state[k] = saved.state[k]; });
      // Ansichten aus den Testbuilds 126–128 (neues Menü) gibt es hier nicht: zurück zum Dashboard
      if (['dash', 'stats', 'cc', 'lk', 'pad', 'perf', 'decks', 'cmds', 'settings', 'extensions', 'remote', 'sb'].indexOf(comp.state.view) < 0) comp.state.view = 'dash';
      // neue Schalter aus späteren Builds bekommen ihren Standardwert, wenn sie in der gespeicherten Datei noch fehlen
      // Version 0.1.168: „Updates automatisch installieren“ ist ab jetzt standardmäßig aus – einmalig auch bei bestehenden Einstellungen (danach gilt wieder, was du einstellst)
      if (saved.state.tg && typeof saved.state.tg === 'object' && !('autoUpdOff' in saved.state.tg)) { const m = { autoUpdate: false, autoUpdOff: true }; saved.state.tg = Object.assign({}, saved.state.tg, m); comp.state.tg = Object.assign({}, comp.state.tg, m); }
      if (saved.state.tg && typeof saved.state.tg === 'object') { const add = {}; Object.keys(tgDef).forEach((k) => { if (!(k in saved.state.tg)) add[k] = tgDef[k]; }); if (Object.keys(add).length) comp.state.tg = Object.assign({}, comp.state.tg, add); }
      // Version 0.1.201: Standard-Theme wieder mit Montserrat und runden Formen – einmalig auch bei bestehenden Einstellungen (nur wenn das Standard-Theme aktiv ist)
      if (!(comp.state.tg && comp.state.tg.stdMig201)) { const st = comp.state; if ((st.bg0Color || '#0b0820') === '#0b0820' && (st.bg1Color || '#14102e') === '#14102e' && !st.thActive) { if (st.thHead === 'Society') st.thHead = 'Montserrat'; if (st.thShape === 'rough') st.thShape = 'round'; } st.tg = Object.assign({}, st.tg, { stdMig201: true }); }
      if (typeof saved.uid === 'number' && saved.uid > comp.uid) comp.uid = saved.uid;
    }
    // Veraltetes WebView2 (Windows-Bauteil für die Anzeige) melden
    const wvFrage = () => { try { const v = comp.wvAlt && comp.wvAlt(); if (!v) return; comp.log('System', 'Microsoft WebView2 auf diesem PC ist veraltet (Version ' + v + ')', navigator.userAgent); let bis = 0; try { bis = +localStorage.getItem('bl0kz.wvLater') || 0; } catch (e) {} if (!toTray && Date.now() > bis) comp.wvAsk(); } catch (e) {} };
    if (comp.state.tg && comp.state.tg.quitWarn === undefined) comp.state.tg = Object.assign({}, comp.state.tg, { quitWarn: true }); // neu seit Build 44: Standard an
    // Twitch-Anmeldungen (nur lokal auf diesem PC, nie im Export ohne Schalter)
    if (saved && saved.secrets) {
      if (saved.secrets.tw) comp.tw = saved.secrets.tw;
      if (saved.secrets.twBot) comp.twBot = saved.secrets.twBot;
    }
    const secretsJson = () => JSON.stringify({ tw: comp.tw || {}, twBot: comp.twBot || {} });

    const pop = popouts(comp);
    const nat = native(comp);
    const deck = deckWin(comp);
    const net = netDeck(comp);
    const lnk = linkHost(comp); const pad = padHost(comp);
    sndHost(comp);
    const sdk = sdApi(comp);
    sysHost(comp);
    ccHost(comp);
    // Wave Link (Extension): Verbindung läuft im Rust-Teil, die Logik in der Oberfläche
    if (invoke && T && T.event) {
      comp.wlx = {
        detect: (dir) => invoke('wl_detect', { dir: dir || null }),
        connect: (ver) => invoke('wl_connect', { ver: ver }),
        send: (text) => invoke('wl_send', { text: text }),
        close: () => invoke('wl_close'),
        launch: (ver, exe) => invoke('wl_launch', { ver: ver, exe: exe || null }),
      };
      T.event.listen('wl-msg', (ev) => { try { comp.wlMsg(String(ev.payload || '')); } catch (e) {} });
      T.event.listen('wl-closed', () => { try { comp.wlClosed(); } catch (e) {} });
      setTimeout(() => { comp.wlTick && comp.wlTick(); setInterval(() => { comp.wlTick && comp.wlTick(); }, 5000); }, 2500);
    }
    const inp = sysInputs(comp);
    const rv = comp.renderVals; comp._rvRaw = rv;
    comp.renderVals = function () {
      const v = rv.call(this) || {};
      v.appVersion = window.BL0KZ_VERSION;
      pop.take(v); // fixierte Test-Trigger kommen in eigene Fenster
      return v;
    };

    splash('Fenster werden vorbereitet …', 65);
    const host = document.getElementById('app');
    let rt;
    let slowAt = 0;
    const onSlow = (ms, vms) => {
      // langsames Neuzeichnen ins Debug-Log (höchstens alle 3 s), danach messen, wann es sichtbar ist
      const now = Date.now(); if (now - slowAt < 3000) return; slowAt = now;
      const t = performance.now();
      requestAnimationFrame(() => setTimeout(() => {
        const vis = Math.round(performance.now() - t);
        const n = document.getElementsByTagName('*').length;
        comp.dbg && comp.dbg('Leistung', 'Langsames Neuzeichnen: ' + (ms + vis) + ' ms bis sichtbar', 'Berechnen: ' + vms + ' ms\nAufbauen: ' + (ms - vms) + ' ms\nZeichnen (Browser): ' + vis + ' ms\nElemente auf der Seite: ' + n + '\nAnsicht: ' + (comp.state.view || '') + (comp.state.editorOpen ? ' (Block-Editor)' : '') + '\nGrafik: ' + (window.BL0KZ_GPU || 'unbekannt'));
      }, 0));
    };
    try { rt = DC.mount({ template: window.BL0KZ_TEMPLATE, host: host, component: comp, onSlow: onSlow }); }
    catch (e) { showError('Die Oberfläche konnte nicht starten. Deine Daten sind sicher (Ordner „Daten“ neben bl0kz). Bitte diesen Text als Screenshot schicken:\n\n' + (e && e.stack || e)); throw e; }

    // Startanimation: Knöpfe der linken Leiste kreisen um das Logo (aus, wenn „Animationen“ aus ist)
    try { if (window.bl0kzBoot && !toTray) { await new Promise((r) => { requestAnimationFrame(() => r()); setTimeout(r, 250); }); window.bl0kzBoot.begin({ off: safe || (comp.state.tg || {}).anim === false || (comp.state.tg || {}).bootAnim === false || !(comp.state.profiles || []).length }); } } catch (e) {}
    // Liste „schon mal im Chat geschrieben“ des aktiven Profils laden
    try { if (comp.ceLoad) comp.ceLoad(); } catch (e) {}
    // Content Creator: laufende Stream-Aufzeichnung nach einem Neustart fortsetzen
    try { if (comp.ccResume) comp.ccResume(); } catch (e) {}
    // Von Windows beim Anmelden gestartet: gleich klein machen (bzw. in den Infobereich, wenn so eingestellt)
    splash('Verbindungen werden gestartet …', 85);
    const waitFor = async (ok, ms) => { const t = Date.now(); while (!ok() && Date.now() - t < ms) await new Promise((r) => setTimeout(r, 150)); };
    splash(safe ? 'Abgesicherter Modus …' : 'OBS-Ordner und OBS-Logs werden eingelesen …', 55);
    // Fortschritt beim OBS-Einlesen im Startbildschirm zeigen (und mit Zeiten ins Start-Protokoll)
    const odOrig = comp.odProg; comp.odProg = function (p, t) { splash('OBS · ' + t, 55 + Math.round((p || 0) * 0.15)); return odOrig ? odOrig.apply(this, arguments) : undefined; };
    await new Promise((r) => setTimeout(r, 30)); try { await nat.boot(); } catch (e) {} comp.odProg = odOrig;
    if (!safe) {
      const autoObs = () => (comp.state.obsConns || []).filter((o) => o.auto);
      if (autoObs().length) { splash('Verbindung zu OBS …', 70); await waitFor(() => autoObs().every((o) => { const L = (comp.state.obsLive || {})[o.id] || {}; return L.status && L.status !== 'connecting'; }), 10000); }
      const pid = comp.state.activePid; if (pid && (comp.tw || {})[pid]) { splash('Twitch wird verbunden …', 80); await waitFor(() => comp._twDone, 15000); }
    }
    // Player („Content Creator“) immer einmal unsichtbar vorladen – egal auf welcher Seite bl0kz startet.
    // Danach läuft alles flüssig und das Fenster lässt sich normal verschieben.
    if (invoke && comp.ccBase && comp.ccBase() && comp.ccOpen) {
      splash('Player wird geladen …', 92);
      try { comp._ccPreload = true; if (!comp.state.ccUrl) comp.ccOpen(0); } catch (e) {}
      for (let i = 0; i < 160 && !(comp._ccViewOk && comp._ccPlayerReady) && !comp.state.ccViewFail; i++) await new Promise((ok) => setTimeout(ok, 150));
      await new Promise((ok) => setTimeout(ok, 600));
    }
    // Daten einmal für Speichern/Backup vorbereiten – noch hinter dem Startbildschirm, damit es danach nicht ruckelt
    splash('Daten werden vorbereitet …', 96); const warm = [];
    for (const k of KEEP) { const v = comp.state[k]; if (v === undefined) continue; const t = performance.now(); try { jcache[k] = { v: v, j: JSON.stringify(v) }; } catch (e) { continue; } warm.push([k, jcache[k].j.length, performance.now() - t]); await new Promise((ok) => setTimeout(ok, 0)); }
    comp.keepJson = (k) => { const v = comp.state[k]; let c = jcache[k]; if (!c || c.v !== v) c = jcache[k] = { v: v, j: JSON.stringify(v) }; return c.j; };
    splash('Fertig', 100);
    await new Promise((ok) => requestAnimationFrame(() => setTimeout(ok, 150)));
    bootDone();
    if (safe) { try { comp.log('System', 'Abgesicherter Modus: OBS-Ordner, OBS-Verbindung (WebSocket) und Twitch wurden nicht gestartet'); const bar = document.createElement('div'); bar.style.cssText = 'position:fixed;left:50%;bottom:14px;transform:translateX(-50%);z-index:2147482500;display:flex;align-items:center;gap:12px;padding:9px 12px 9px 16px;border-radius:12px;background:#2a0d22;border:1px solid #ff0082;color:#ffd6e8;font:600 12.5px Inter,sans-serif;box-shadow:0 8px 28px rgba(0,0,0,.5)'; bar.innerHTML = '<span>🛟 Abgesicherter Modus – OBS-Ordner, OBS-Verbindung und Twitch sind aus.</span><button style="font:700 12px Inter,sans-serif;color:#fff;background:#ff0082;border:0;border-radius:8px;padding:6px 12px;cursor:pointer">Normal neu starten</button>'; bar.querySelector('button').onclick = () => { if (comp.saveNow) comp.saveNow().finally(() => invoke && invoke('app_restart')); else if (invoke) invoke('app_restart'); }; document.body.appendChild(bar); } catch (e) {} }
    // Diagnose: Startzeiten, Fenster-Verschieben und blockierte Momente ins Event Log (Bereich „System“)
    try {
      comp.log('System', 'Start fertig nach ' + (Math.round(performance.now() - bootT0) / 1000).toFixed(1) + ' s', bootSteps.map((x) => (x[0] / 1000).toFixed(1) + ' s · ' + x[1]).join('\n'));
      setTimeout(wvFrage, 3000);
      setTimeout(() => { try { const B = window.bl0kzBoot, w = B.why(), n = B.zahl(); if (w === 'aus' || toTray) return; const cr = (/Chrome\/([\d.]+)/.exec(navigator.userAgent) || [])[1] || '?'; const rm = !!(window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches);
        comp.log('System', w ? 'Startanimation lief nicht: ' + w : 'Startanimation: ' + n + ' Icons', 'WebView2: ' + cr + '\nWindows-Animationseffekte: ' + (rm ? 'aus' : 'an') + '\nGrafik: ' + (window.BL0KZ_GPU || 'unbekannt')); } catch (e) {} }, 5000);
      const big = warm.slice().sort((a, b) => b[1] - a[1]).slice(0, 6); const tot = warm.reduce((a, x) => a + x[1], 0);
      comp.log('System', 'Gespeicherte Daten: ' + (tot / 1048576).toFixed(1) + ' MB', big.map((x) => x[0] + ': ' + (x[1] / 1048576).toFixed(2) + ' MB (' + Math.round(x[2]) + ' ms)').join('\n'));
      window.__b0diagFn = (t) => { try { comp.log('System', t); } catch (e) {} }; (window.__b0diag || []).forEach((x) => window.__b0diagFn(x[1]));
      const tStart = performance.now(); let nLong = 0;
      if (window.PerformanceObserver) new PerformanceObserver((L) => { L.getEntries().forEach((en) => { if (en.duration < 400 || nLong > 40) return; nLong++; comp.log('System', 'Oberfläche blockiert: ' + Math.round(en.duration) + ' ms (' + ((en.startTime - tStart) / 1000).toFixed(1) + ' s nach dem Startbildschirm)'); }); }).observe({ entryTypes: ['longtask'] });
    } catch (e) {}
    if (invoke) {
      invoke('win_nudge').catch(() => {});
      if (autoStart) { comp.log && comp.log('System', 'Mit Windows gestartet'); if (!toTray && T.window && T.window.getCurrentWindow) T.window.getCurrentWindow().minimize().catch(() => {}); }
    }

    // ---- automatisch speichern (gebündelt, höchstens alle 0,8 s)
    let last = {}; KEEP.forEach((k) => { last[k] = comp.state[k]; });
    let lastSec = secretsJson();
    let timer = null; let busy = false; let again = false; let lastSaveAt = 0;
    let saveErr = false;
    async function save(sofort) {
      timer = null;
      if (window.__bl0kzNoSave) return; // gerade wird ein Backup wiederhergestellt
      if (busy) { again = true; return; }
      if (comp.drag && sofort !== true) { timer = setTimeout(save, 800); return; } // erst nach dem Ziehen speichern
      // höchstens alle 4 s auf die Platte schreiben (Variablen ändern sich beim Streamen ständig)
      const since = Date.now() - lastSaveAt; if (since < 4000 && sofort !== true) { timer = setTimeout(save, 4000 - since); return; }
      busy = true;
      try {
        // nur Teile neu in Text umwandeln, die sich geändert haben (Decks mit Bildern bleiben meist gleich)
        const parts = [];
        KEEP.forEach((k) => { const v = comp.state[k]; if (v === undefined) return; let c = jcache[k]; if (!c || c.v !== v) c = jcache[k] = { v: v, j: JSON.stringify(v) }; parts.push(JSON.stringify(k) + ':' + c.j); });
        const txt = '{"bl0kz":' + FILE_VERSION + ',"savedAt":' + JSON.stringify(new Date().toISOString()) + ',"uid":' + JSON.stringify(comp.uid) + ',"state":{' + parts.join(',') + '},"secrets":' + JSON.stringify({ tw: comp.tw || {}, twBot: comp.twBot || {} }) + '}';
        lastSaveAt = Date.now();
        if (invoke) await invoke('save_state', { data: txt }); else localStorage.setItem('bl0kz.state', txt);
        if (saveErr) { saveErr = false; comp.log && comp.log('System', 'Speichern klappt wieder'); }
      } catch (e) { console.error('[bl0kz] Speichern fehlgeschlagen', e); if (!saveErr) { saveErr = true; comp.notify && comp.notify('Deine Änderungen konnten nicht gespeichert werden: ' + (e && e.message || e)); } }
      busy = false;
      if (again) { again = false; save(); }
    }
    let trayOn = null; let quitOn = null; let autoOn = null;
    // sofort und vollständig speichern (vor Beenden, Neustart, Update) – wartet auch auf einen laufenden Speichervorgang
    comp.saveNow = async () => { for (let i = 0; busy && i < 100; i++) await new Promise((r) => setTimeout(r, 50)); again = false; if (timer) { clearTimeout(timer); timer = null; } await save(true); };
    comp.quitApp = async () => { try { if (comp.perfFinish) await comp.perfFinish(); } catch (e) {} try { await comp.saveNow(); } catch (e) {} if (invoke) invoke('app_quit').catch(() => window.close()); };
    // Fenster wird geschlossen: Rust wartet, bis hier gespeichert ist
    if (T && T.event && invoke) T.event.listen('save-quit', () => { comp.quitApp(); }).then(() => invoke('save_guard')).catch(() => {});
    if (T && T.event) T.event.listen('quit-ask', () => { comp.setState({ quitDlg: { dont: false } }); });
    const barSync = () => { try { if (window.bl0kzBar && window.bl0kzBar.sync) window.bl0kzBar.sync(document.querySelector('#app > div')); } catch (e) {} }; barSync();
    // für den nächsten Start merken (der Himmel beginnt, bevor die Daten geladen sind)
    let bootA = null; const bootSync = (s) => { const v = !(s.tg && (s.tg.bootAnim === false || s.tg.anim === false)); if (v === bootA) return; bootA = v; try { if (v) localStorage.removeItem('bl0kz.bootAnim'); else localStorage.setItem('bl0kz.bootAnim', '0'); } catch (e) {} }; bootSync(comp.state);
    rt.onRender((s) => {
      barSync(); bootSync(s);
      pop.sync();
      deck.sync();
      net.sync(); lnk.sync(); pad.sync();
      sdk.sync();
      inp.sync();
      const tr = !!(s.tg && s.tg.minimize);
      if (invoke && tr !== trayOn) { trayOn = tr; invoke('set_close_to_tray', { on: tr }).catch(() => {}); }
      // Mit Windows starten (Eintrag wird bei jedem Start erneuert, damit der Pfad nach Updates stimmt)
      const au = !!(s.tg && s.tg.autostart);
      if (invoke && au !== autoOn) { autoOn = au; invoke('autostart_set', { on: au }).then(() => { if (au) comp.log && comp.log('System', 'bl0kz startet jetzt mit Windows'); }).catch((e) => { comp.notify && comp.notify('Mit Windows starten: ' + e); comp.log && comp.log('System', 'Autostart fehlgeschlagen: ' + e); }); }
      // Beenden-Nachfrage: nur wenn eine Performance-Session läuft oder gestreamt wird
      const P = comp.perf || {}; const qg = !!(s.tg && s.tg.quitWarn !== false) && !!(P.sess || (P.liveMs && Date.now() - (P.liveAt || 0) < 5000));
      if (invoke && qg !== quitOn) { quitOn = qg; invoke('quit_guard', { on: qg }).catch(() => {}); }
      let changed = false;
      const sec = secretsJson(); if (sec !== lastSec) { lastSec = sec; changed = true; }
      for (const k of KEEP) { if (s[k] !== last[k]) { last[k] = s[k]; changed = true; } }
      if (changed && !timer) timer = setTimeout(save, 800);
    });
    window.addEventListener('beforeunload', () => { if (timer) { clearTimeout(timer); save(true); } });
    window.bl0kz = { comp: comp, save: comp.saveNow };
    try { if (window.bl0kzEgg) window.bl0kzEgg.init(comp); } catch (e) {}
    // Läuft die Oberfläche auf der Grafikkarte oder nur in Software?
    try {
      const gl = document.createElement('canvas').getContext('webgl');
      const ext = gl && gl.getExtension('WEBGL_debug_renderer_info');
      const r = gl ? String(ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER)) : '';
      const soft = !gl || /swiftshader|basic render|llvmpipe|software|microsoft basic/i.test(r);
      window.BL0KZ_GPU = (r || 'kein WebGL') + (soft ? ' – OHNE Grafikbeschleunigung' : ' – Grafikbeschleunigung aktiv');
      setTimeout(() => {
        comp.dbg && comp.dbg('System', 'Grafik: ' + window.BL0KZ_GPU);
        if (soft) comp.log && comp.log('System', 'bl0kz läuft ohne Grafikbeschleunigung (' + (r || 'kein WebGL') + ') – die Oberfläche kann dadurch langsam sein. Häufige Ursachen: Fernsteuerung per Remote Desktop, sehr alter Grafiktreiber oder Grafikkarte in Windows für bl0kz auf „Energiesparen“ gestellt.');
      }, 3000);
    } catch (e) {}
    // automatisches Backup (je nach Einstellung bei jedem Start, täglich oder wöchentlich)
    // automatisches Backup erst, wenn bl0kz eine Weile ruhig läuft
    if (invoke && window.BL0KZ_PATHS) setTimeout(() => { const go = () => { comp.backupAuto && comp.backupAuto().catch(() => {}); }; if (window.requestIdleCallback) requestIdleCallback(go, { timeout: 20000 }); else go(); }, 30000);

    // Exporte (Profil, OBS, Extensions, Buttons …) landen im Ordner „Exporte“ neben bl0kz.exe
    if (invoke && window.BL0KZ_PATHS) {
      const origClick = HTMLAnchorElement.prototype.click;
      HTMLAnchorElement.prototype.click = function () {
        const name = this.getAttribute('download'); const href = this.href || '';
        if (!name || !/^blob:/.test(href)) return origClick.call(this);
        (async () => {
          try {
            const txt = await (await fetch(href)).text();
            const dir = window.BL0KZ_PATHS.exports; const sep = window.BL0KZ_SEP || '\\';
            const safe = String(name).replace(/[\\/:*?"<>|]+/g, '_');
            const dot = safe.lastIndexOf('.'); const base = dot > 0 ? safe.slice(0, dot) : safe; const ext = dot > 0 ? safe.slice(dot) : '';
            let path = dir + sep + safe; let n = 2;
            while (await invoke('fs_exists', { path: path })) path = dir + sep + base + ' (' + (n++) + ')' + ext;
            await invoke('fs_write_text', { path: path, content: txt });
            comp.log && comp.log('System', 'Exportiert nach ' + path);
            comp.notify && comp.notify('Gespeichert im Ordner „Exporte“: ' + path.slice(dir.length + 1));
          } catch (e) { console.error('[bl0kz] Export', e); origClick.call(this); }
        })();
      };
    }

    // Links (<a href="https://…">) im normalen Browser öffnen statt in der App
    document.addEventListener('click', (e) => {
      const a = e.target && e.target.closest && e.target.closest('a[href]');
      if (!a) return;
      const href = a.getAttribute('href') || '';
      if (/^https?:\/\//i.test(href)) { e.preventDefault(); comp.openUrl(href); }
    }, true);
  }

  window.addEventListener('error', (e) => { console.error(e.error || e.message); });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
