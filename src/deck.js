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
  // Im Browser (Handy/Tablet im Heimnetz) gibt es kein __TAURI__ – dann über HTTP
  const NET = !T;
  const qs = new URLSearchParams(location.search);
  const NKEY = qs.get('k') || '';
  const CID = (() => { try { let c = sessionStorage.getItem('bl0kz.cid'); if (!c) { c = 'c' + Math.random().toString(36).slice(2, 10); sessionStorage.setItem('bl0kz.cid', c); } return c; } catch (e) { return 'c' + Math.random().toString(36).slice(2, 10); } })();
  const SLUG = decodeURIComponent((location.pathname.split('/deck/')[1] || '').replace(/\/$/, ''));
  const api = (what, body) => fetch('/api/' + what + '?k=' + encodeURIComponent(NKEY) + '&c=' + CID + '&w=' + window.innerWidth + '&h=' + window.innerHeight + '&d=' + encodeURIComponent(SLUG), { method: body ? 'POST' : 'GET', body: body ? JSON.stringify(body) : undefined, cache: 'no-store' }).then((r) => r.json());
  DC.helmet(window.BL0KZ_HELMET || '');
  const tpl = DC.sectionIf(window.BL0KZ_TEMPLATE || '', 'popOpen');
  const host = document.getElementById('r');
  const view = DC.view(tpl, host, { keepFocused: true });
  let pollSoon = null;
  const send = (path, args) => {
    if (NET) { if (path === '__ready' || path === '__size') return; api('act', { path: path, args: args || [] }).then(() => { clearTimeout(pollSoon); pollSoon = setTimeout(poll, 30); }).catch(() => {}); return; }
    try { T.event.emit('deck-act', { path: path, args: args || [] }); } catch (e) { console.error(e); }
  };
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

  // Drehregler auf dem Handy: mit dem Finger ziehen
  const knobTouch = (remote) => (e) => {
    const t0 = e.touches && e.touches[0]; if (!t0) return;
    e.preventDefault(); e.stopPropagation();
    const x0 = t0.clientX, y0 = t0.clientY; let last = 0;
    remote('start');
    const mv = (ev) => { const t = ev.touches && ev.touches[0]; if (!t) return; ev.preventDefault(); const d = (t.clientX - x0) - (t.clientY - y0); const st = d > 0 ? Math.floor(d / 6) : Math.ceil(d / 6); if (st !== last) { last = st; remote('move', st); } };
    const up = () => { window.removeEventListener('touchmove', mv); window.removeEventListener('touchend', up); window.removeEventListener('touchcancel', up); remote('end'); };
    window.addEventListener('touchmove', mv, { passive: false }); window.addEventListener('touchend', up); window.addEventListener('touchcancel', up);
  };

  function toast(t) {
    let el = document.getElementById('bz-toast');
    if (!el) { el = document.createElement('div'); el.id = 'bz-toast'; el.style.cssText = 'position:fixed;left:50%;bottom:16px;transform:translateX(-50%);max-width:90%;padding:9px 14px;border-radius:10px;background:#1f1b3f;border:1px solid #43356f;color:#ecebff;font:600 12px Inter,system-ui,sans-serif;z-index:9;transition:opacity .2s;pointer-events:none'; document.body.appendChild(el); }
    el.textContent = t; el.style.opacity = '1'; clearTimeout(el._t); el._t = setTimeout(() => { el.style.opacity = '0'; }, 1800);
  }

  function revive(v) {
    if (Array.isArray(v)) return v.map(revive);
    if (v && typeof v === 'object') {
      if (typeof v.__fn === 'string') return stub(v.__fn);
      const o = {};
      Object.keys(v).forEach((k) => { o[k] = revive(v[k]); });
      if (typeof o.popCopy === 'function' && 'popNetUrl' in o) {
        const u = o.popNetUrl;
        o.popCopy = () => {
          if (!u) { toast('Für den Link zuerst in bl0kz unter Einstellungen › Allgemeines „Deck-Fernbedienung im Netzwerk“ einschalten'); return; }
          const done = () => toast('Link kopiert');
          const fb = () => { try { const ta = document.createElement('textarea'); ta.value = u; ta.style.cssText = 'position:fixed;left:-9999px'; document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove(); done(); } catch (e) { toast(u); } };
          if (!NET && T && T.core) { T.core.invoke('plugin:clipboard-manager|write_text', { text: u }).then(done, () => { try { navigator.clipboard.writeText(u).then(done, fb); } catch (e) { fb(); } }); return; }
          try { navigator.clipboard.writeText(u).then(done, fb); } catch (e) { fb(); }
        };
      }
      if (o.isKnob && typeof o.kRemote === 'function') { o.kDown = knobDown(o.kRemote); o.kTouch = knobTouch(o.kRemote); }
      return o;
    }
    return v;
  }

  let lastSize = '';
  const sendSize = () => { const s = window.innerWidth + 'x' + window.innerHeight; if (s !== lastSize) { lastSize = s; send('__size', [window.innerWidth, window.innerHeight]); } };
  window.addEventListener('resize', sendSize);

  function show(p) {
    if (p.vars) Object.keys(p.vars).forEach((k) => { if (p.vars[k]) document.documentElement.style.setProperty(k, p.vars[k]); });
    if (p.title) document.title = p.title;
    view.render(revive(p.vals || {}));
  }
  let lastJson = ''; let errShown = false;
  function poll() {
    api('state').then((p) => {
      if (p && p.error) { if (!errShown) { errShown = true; host.innerHTML = '<div style="padding:24px;font:14px Inter,system-ui,sans-serif;color:#ffc2cd">' + String(p.error).replace(/</g, '&lt;') + '</div>'; lastJson = ''; } return; }
      errShown = false; const j = JSON.stringify(p); if (j !== lastJson) { lastJson = j; show(p); }
    }).catch(() => {});
  }
  if (NET) { const st = document.createElement('style'); st.textContent = '[aria-label^="Netzwerk-Adresse"]{display:none!important}'; document.head.appendChild(st); document.documentElement.style.setProperty('--hl', '#ff0082'); poll(); setInterval(poll, 400); window.addEventListener('resize', poll); }
  else T.event.listen('deck-data', (ev) => show(ev.payload || {}));
  document.addEventListener('contextmenu', (e) => e.preventDefault());
  if (!NET) document.addEventListener('click', (e) => {
    const a = e.target.closest && e.target.closest('a[href]');
    if (a && /^https?:/i.test(a.href)) { e.preventDefault(); T.core.invoke('plugin:opener|open_url', { url: a.href }); }
  }, true);
  send('__ready', []);
  sendSize();
})();
