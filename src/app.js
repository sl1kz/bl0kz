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

  async function start() {
    const DC = window.bl0kzDC;
    DC.helmet(window.BL0KZ_HELMET || '');
    const saved = await loadSaved();
    try { window.BL0KZ_VERSION = invoke ? await invoke('app_version') : 'Browser'; } catch (e) { window.BL0KZ_VERSION = '?'; }

    let comp;
    try { comp = new window.Component(Object.assign({}, window.BL0KZ_PROPS || {})); }
    catch (e) { showError('Start fehlgeschlagen: ' + (e && e.stack || e)); throw e; }

    if (saved && saved.state) {
      KEEP.forEach((k) => { if (k in saved.state) comp.state[k] = saved.state[k]; });
      if (typeof saved.uid === 'number' && saved.uid > comp.uid) comp.uid = saved.uid;
    }

    const rv = comp.renderVals;
    comp.renderVals = function () { const v = rv.call(this) || {}; v.appVersion = window.BL0KZ_VERSION; return v; };

    const host = document.getElementById('app');
    const rt = DC.mount({ template: window.BL0KZ_TEMPLATE, host: host, component: comp });

    // ---- automatisch speichern (gebündelt, höchstens alle 0,8 s)
    let last = {}; KEEP.forEach((k) => { last[k] = comp.state[k]; });
    let timer = null; let busy = false; let again = false;
    async function save() {
      timer = null;
      if (busy) { again = true; return; }
      busy = true;
      try {
        const st = {}; KEEP.forEach((k) => { if (comp.state[k] !== undefined) st[k] = comp.state[k]; });
        await writeSaved({ bl0kz: FILE_VERSION, savedAt: new Date().toISOString(), uid: comp.uid, state: st });
      } catch (e) { console.error('[bl0kz] Speichern fehlgeschlagen', e); }
      busy = false;
      if (again) { again = false; save(); }
    }
    rt.onRender((s) => {
      let changed = false;
      for (const k of KEEP) { if (s[k] !== last[k]) { last[k] = s[k]; changed = true; } }
      if (changed && !timer) timer = setTimeout(save, 800);
    });
    window.addEventListener('beforeunload', () => { if (timer) { clearTimeout(timer); save(); } });
    window.bl0kz = { comp: comp, save: save };
  }

  window.addEventListener('error', (e) => { console.error(e.error || e.message); });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
