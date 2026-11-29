/*
 * Eigenes Fenster für einen fixierten Test-Trigger.
 * Bekommt die Daten vom Hauptfenster (Ereignis „tt-data“) und schickt
 * Eingaben und Klicks zurück (Ereignis „tt-act“). Alles andere passiert im Hauptfenster.
 */
(function () {
  'use strict';
  const T = window.__TAURI__;
  const DC = window.bl0kzDC;
  const pid = decodeURIComponent((location.hash || '').slice(1));
  DC.helmet(window.BL0KZ_HELMET || '');
  const tpl = DC.section(window.BL0KZ_TEMPLATE || '', 'ttPinned', 'items');
  const host = document.getElementById('r');
  const view = DC.view(tpl, host, { keepFocused: true });
  const send = (act, i, value) => { try { T.event.emit('tt-act', { pid: pid, act: act, i: i, value: value }); } catch (e) { console.error(e); } };
  let lastH = 0;

  function fit() {
    try {
      const h = Math.ceil(host.getBoundingClientRect().height);
      if (h > 20 && Math.abs(h - lastH) > 2) {
        lastH = h;
        const W = T.window.getCurrentWindow();
        const LS = (T.dpi && T.dpi.LogicalSize) || (T.window && T.window.LogicalSize);
        if (LS) W.setSize(new LS(window.innerWidth, h));
      }
    } catch (e) { console.error(e); }
  }

  function render(it, vars) {
    if (vars) Object.keys(vars).forEach((k) => { if (vars[k]) document.documentElement.style.setProperty(k, vars[k]); });
    const item = Object.assign({}, it, {
      fire: () => send('fire'),
      unpin: () => send('unpin'),
      drag: () => {},
      fields: (it.fields || []).map((f, i) => Object.assign({}, f, {
        set: (e) => send('set', i, e.target.value),
        flip: (e) => send('flip', i, !!e.target.checked),
      })),
    });
    view.render({ items: [item] });
    if (it.name) document.title = 'bl0kz – Test-Trigger: ' + it.name;
    requestAnimationFrame(fit);
  }

  T.event.listen('tt-data', (ev) => {
    const p = ev.payload || {};
    if (p.pid !== pid || !p.item) return;
    render(p.item, p.vars);
  });
  // Links im normalen Browser öffnen
  document.addEventListener('click', (e) => {
    const a = e.target.closest && e.target.closest('a[href]');
    if (a && /^https?:/i.test(a.href)) { e.preventDefault(); T.core.invoke('plugin:opener|open_url', { url: a.href }); }
  }, true);
  send('ready');
})();
