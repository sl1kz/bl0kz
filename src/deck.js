/*
 * Popout-Deck als eigenes Fenster.
 * Das Hauptfenster schickt fertige Werte (Ereignis „deck-data“); Funktionen
 * kommen als {__fn: "pfad"} an und werden hier zu Rückrufen ans Hauptfenster
 * (Ereignis „deck-act“). Drehregler werden hier gezogen und nur die Schritte gemeldet.
 */
(function () {
  'use strict';
  const T = window.__TAURI__;
  const DC = window.bl0kzDC;
  DC.helmet(window.BL0KZ_HELMET || '');
  const tpl = DC.sectionIf(window.BL0KZ_TEMPLATE || '', 'popOpen');
  const host = document.getElementById('r');
  const view = DC.view(tpl, host, { keepFocused: true });
  const send = (path, args) => { try { T.event.emit('deck-act', { path: path, args: args || [] }); } catch (e) { console.error(e); } };
  const PREVENT = { mousedown: 1, touchstart: 1, touchend: 1, contextmenu: 1, wheel: 1 };
  const evData = (e) => {
    if (!e || typeof e !== 'object' || !('type' in e)) return e;
    if (PREVENT[e.type] && e.cancelable && !(e.target && /^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName))) e.preventDefault();
    return { __ev: 1, type: e.type, button: e.button, clientX: e.clientX, clientY: e.clientY, deltaY: e.deltaY, key: e.key, cancelable: false,
      target: e.target ? { value: e.target.value, checked: e.target.checked } : null };
  };
  const stub = (path) => function () { send(path, Array.prototype.map.call(arguments, evData)); };

  // Drehregler: lokal ziehen, nur Schritte senden (wie im Hauptfenster: 5 Pixel = 1 Schritt)
  const knobDown = (remote) => (e) => {
    if (e.button !== 0) return;
    e.preventDefault(); e.stopPropagation();
    const x0 = e.clientX, y0 = e.clientY; let last = 0;
    remote('start');
    const mv = (ev) => { const d = (ev.clientX - x0) - (ev.clientY - y0); const st = d > 0 ? Math.floor(d / 5) : Math.ceil(d / 5); if (st !== last) { last = st; remote('move', st); } };
    const up = () => { window.removeEventListener('mousemove', mv); window.removeEventListener('mouseup', up); document.body.style.cursor = ''; remote('end'); };
    document.body.style.cursor = 'ew-resize';
    window.addEventListener('mousemove', mv); window.addEventListener('mouseup', up);
  };

  function revive(v) {
    if (Array.isArray(v)) return v.map(revive);
    if (v && typeof v === 'object') {
      if (typeof v.__fn === 'string') return stub(v.__fn);
      const o = {};
      Object.keys(v).forEach((k) => { o[k] = revive(v[k]); });
      if (o.isKnob && typeof o.kRemote === 'function') o.kDown = knobDown(o.kRemote);
      return o;
    }
    return v;
  }

  let lastSize = '';
  const sendSize = () => { const s = window.innerWidth + 'x' + window.innerHeight; if (s !== lastSize) { lastSize = s; send('__size', [window.innerWidth, window.innerHeight]); } };
  window.addEventListener('resize', sendSize);

  T.event.listen('deck-data', (ev) => {
    const p = ev.payload || {};
    if (p.vars) Object.keys(p.vars).forEach((k) => { if (p.vars[k]) document.documentElement.style.setProperty(k, p.vars[k]); });
    if (p.title) document.title = p.title;
    view.render(revive(p.vals || {}));
  });
  document.addEventListener('contextmenu', (e) => e.preventDefault());
  document.addEventListener('click', (e) => {
    const a = e.target.closest && e.target.closest('a[href]');
    if (a && /^https?:/i.test(a.href)) { e.preventDefault(); T.core.invoke('plugin:opener|open_url', { url: a.href }); }
  }, true);
  send('__ready', []);
  sendSize();
})();
