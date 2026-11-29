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
    'cmdGroups', 'cgId', 'catColors', 'handleColor', 'hoverColor', 'hlColor', 'qiColor',
    'handleColorHex', 'hoverColorHex', 'hlColorHex', 'qiColorHex',
    'sideW', 'vars', 'tg', 'val', 'seTok', 'pkeys', 'pvars', 'cmdCounts', 'cmdUCounts',
    'stats', 'obsConns', 'favs0', 'knobVals', 'knobMuted', 'knobTgt', 'logFilter',
    'extRemoved', 'obsCfg', 'view', 'trigTab', 'setTab', 'libMini', 'dashShow', 'ttPins'
  ];
  const FILE_VERSION = 1;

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
  }

  // ---- Fixierte Test-Trigger als eigene Fenster (außerhalb der App)
  function popouts(comp) {
    const DC = window.bl0kzDC;
    const T = window.BL0KZ_TEMPLATE || '';
    // Den Abschnitt der fixierten Test-Trigger aus der Vorlage holen
    const i0 = T.indexOf('<sc-for list="{{ttPinned}}"');
    let tpl = '';
    if (i0 >= 0) {
      let depth = 0; const re = /<sc-for\b|<\/sc-for>/g; re.lastIndex = i0; let m;
      while ((m = re.exec(T))) { if (m[0] === '</sc-for>') { depth--; if (depth === 0) { tpl = T.slice(i0, m.index + 9); break; } } else depth++; }
      tpl = tpl.replace('{{ttPinned}}', '{{items}}');
    }
    const wins = {};      // Pin-ID -> { win, view }
    const failed = {};    // Pins, deren Fenster nicht aufging -> bleiben in der App
    let items = [];
    const CSS = '.panel[aria-label="Fixierter Test-Trigger"]{position:static!important;width:auto!important;max-width:none!important;resize:none!important;box-shadow:none!important;border-radius:0!important;animation:none!important}' +
      '.panel[aria-label="Fixierter Test-Trigger"]>div{border-radius:0!important;min-height:100vh;box-sizing:border-box}' +
      '[aria-label="Fixierter Test-Trigger"] [style*="cursor:grab"]{cursor:default!important}' +
      'html,body{margin:0;padding:0;background:#0c0a1f;color:#ecebff;font-family:Inter,system-ui,sans-serif;overflow:hidden}';

    function open(it) {
      let win = null;
      try { win = window.open('', 'bl0kz_tt_' + it.pid, 'popup=yes,width=' + Math.max(360, it.pw || 640) + ',height=150'); } catch (e) { win = null; }
      let ok = false; try { ok = !!(win && win.document); } catch (e) { ok = false; }
      if (!ok) { failed[it.pid] = true; try { win && win.close(); } catch (e) {} return null; }
      const d = win.document;
      d.open(); d.write('<!doctype html><html lang="de"><head><meta charset="utf-8"><title>bl0kz – Test-Trigger: ' + String(it.name || '').replace(/</g, '&lt;') + '</title></head><body><div id="r"></div></body></html>'); d.close();
      document.querySelectorAll('head style, head link[rel="stylesheet"]').forEach((n) => d.head.appendChild(d.importNode(n, true)));
      const st = d.createElement('style'); st.textContent = CSS; d.head.appendChild(st);
      const root = document.querySelector('#app > div');
      if (root) ['--handle', '--hover', '--hl', '--qi'].forEach((k) => { const v = root.style.getPropertyValue(k); if (v) d.documentElement.style.setProperty(k, v); });
      d.addEventListener('click', (e) => { const a = e.target.closest && e.target.closest('a[href]'); if (a && /^https?:/i.test(a.href)) { e.preventDefault(); comp.openUrl(a.href); } }, true);
      const host = d.getElementById('r');
      const w = { win: win, view: DC.view(tpl, host), sized: false, pid: it.pid };
      wins[it.pid] = w;
      return w;
    }
    function fit(w) {
      try {
        const d = w.win.document; const h = d.getElementById('r').scrollHeight;
        const chrome = (w.win.outerHeight - w.win.innerHeight) || 40;
        if (h > 20 && Math.abs(w.win.innerHeight - h) > 4) w.win.resizeTo(w.win.outerWidth, h + chrome);
      } catch (e) { /* egal */ }
    }
    setInterval(() => {
      // vom Nutzer geschlossene Fenster -> Fixierung lösen
      Object.keys(wins).forEach((id) => {
        const w = wins[id];
        if (w.win.closed && !w.closing) {
          delete wins[id];
          comp.setState((st) => ({ ttPins: (st.ttPins || []).filter((q) => q.id !== id) }));
        }
      });
    }, 700);
    window.addEventListener('beforeunload', () => { Object.keys(wins).forEach((id) => { try { wins[id].closing = true; wins[id].win.close(); } catch (e) {} }); });

    return {
      take(v) {
        if (!tpl || !Array.isArray(v.ttPinned)) return;
        items = v.ttPinned;
        v.ttPinned = items.filter((it) => failed[it.pid]);
      },
      sync() {
        if (!tpl) return;
        const want = {};
        items.forEach((it) => {
          if (failed[it.pid]) return;
          want[it.pid] = true;
          const w = wins[it.pid] || open(it);
          if (!w) { comp.forceUpdate(); comp.notify && comp.notify('Eigenes Fenster ging nicht auf – der Test-Trigger bleibt in der App'); return; }
          w.view.render({ items: [it] });
          if (!w.sized) { w.sized = true; setTimeout(() => fit(w), 60); setTimeout(() => fit(w), 400); }
          else fit(w);
        });
        Object.keys(wins).forEach((id) => { if (!want[id]) { const w = wins[id]; delete wins[id]; w.closing = true; try { w.view.clear(); w.win.close(); } catch (e) {} } });
        Object.keys(failed).forEach((id) => { if (!items.some((it) => it.pid === id)) delete failed[id]; });
      },
    };
  }

  async function start() {
    const DC = window.bl0kzDC;
    DC.helmet(window.BL0KZ_HELMET || '');
    const saved = await loadSaved();
    try { window.BL0KZ_VERSION = invoke ? await invoke('app_version') : 'Browser'; } catch (e) { window.BL0KZ_VERSION = '?'; }
    try { window.BL0KZ_BUILD = invoke ? (await invoke('app_build')) || '' : ''; } catch (e) { window.BL0KZ_BUILD = ''; }

    let comp;
    try { comp = new window.Component(Object.assign({}, window.BL0KZ_PROPS || {})); }
    catch (e) { showError('Start fehlgeschlagen: ' + (e && e.stack || e)); throw e; }

    if (saved && saved.state) {
      KEEP.forEach((k) => { if (k in saved.state) comp.state[k] = saved.state[k]; });
      if (typeof saved.uid === 'number' && saved.uid > comp.uid) comp.uid = saved.uid;
    }
    // Twitch-Anmeldungen (nur lokal auf diesem PC, nie im Export ohne Schalter)
    if (saved && saved.secrets) {
      if (saved.secrets.tw) comp.tw = saved.secrets.tw;
      if (saved.secrets.twBot) comp.twBot = saved.secrets.twBot;
    }
    const secretsJson = () => JSON.stringify({ tw: comp.tw || {}, twBot: comp.twBot || {} });

    const pop = popouts(comp);
    const rv = comp.renderVals;
    comp.renderVals = function () {
      const v = rv.call(this) || {};
      v.appVersion = window.BL0KZ_VERSION;
      pop.take(v); // fixierte Test-Trigger kommen in eigene Fenster
      return v;
    };

    const host = document.getElementById('app');
    const rt = DC.mount({ template: window.BL0KZ_TEMPLATE, host: host, component: comp });

    // ---- automatisch speichern (gebündelt, höchstens alle 0,8 s)
    let last = {}; KEEP.forEach((k) => { last[k] = comp.state[k]; });
    let lastSec = secretsJson();
    let timer = null; let busy = false; let again = false;
    async function save() {
      timer = null;
      if (busy) { again = true; return; }
      busy = true;
      try {
        const st = {}; KEEP.forEach((k) => { if (comp.state[k] !== undefined) st[k] = comp.state[k]; });
        await writeSaved({ bl0kz: FILE_VERSION, savedAt: new Date().toISOString(), uid: comp.uid, state: st, secrets: { tw: comp.tw || {}, twBot: comp.twBot || {} } });
      } catch (e) { console.error('[bl0kz] Speichern fehlgeschlagen', e); }
      busy = false;
      if (again) { again = false; save(); }
    }
    rt.onRender((s) => {
      pop.sync();
      let changed = false;
      const sec = secretsJson(); if (sec !== lastSec) { lastSec = sec; changed = true; }
      for (const k of KEEP) { if (s[k] !== last[k]) { last[k] = s[k]; changed = true; } }
      if (changed && !timer) timer = setTimeout(save, 800);
    });
    window.addEventListener('beforeunload', () => { if (timer) { clearTimeout(timer); save(); } });
    window.bl0kz = { comp: comp, save: save };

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
