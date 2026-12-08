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
  const NET = !T || new URLSearchParams(location.search).get('net') === '1';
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
  let actChain = Promise.resolve(); let lastAct = 0;
  const send = (path, args) => {
    if (NET) { if (path === '__ready' || path === '__size') return; lastAct = Date.now(); actChain = actChain.then(() => api('act', { path: path, args: args || [] })).then(() => { clearTimeout(pollSoon); pollSoon = setTimeout(poll, 30); }).catch(() => {}); return; }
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

  // Drehregler: lokal ziehen und sofort selbst anzeigen; Schritte nur gebündelt senden
  // (sonst wartet jede Bewegung auf das Hauptfenster bzw. den PC – das ruckelt)
  let drag = null; // { id, v }
  const knobLook = (o, v) => {
    const mn = +o.kMn, mx = +o.kMx; const p = Math.max(0, Math.min(1, (v - mn) / ((mx - mn) || 1))); const A0 = -135, A1 = 135, a = A0 + (A1 - A0) * p;
    const pt = (deg, r) => { const t = (deg - 90) * Math.PI / 180; return [Math.round((50 + r * Math.cos(t)) * 100) / 100, Math.round((50 + r * Math.sin(t)) * 100) / 100]; };
    const arc = (d0, d1) => { const x = pt(d0, 43), y = pt(d1, 43); return 'M' + x[0] + ' ' + x[1] + ' A43 43 0 ' + (d1 - d0 > 180 ? 1 : 0) + ' 1 ' + y[0] + ' ' + y[1]; };
    const dot = pt(a, 25); const txt = o.kMuted ? 'stumm' : String(Math.round(v * 1000) / 1000).replace('.', ',') + (o.kPctU ? '%' : '');
    o.kArc = arc(A0, Math.max(A0 + 0.5, a)); o.kDash = (Math.round(p * 10000) / 100) + ' 100'; o.kRot = String(Math.round((a - A0) * 100) / 100); o.kTrA = 'none'; o.kTrB = 'none'; o.kArcOp = p > 0.002 ? '1' : '0'; o.kDotX = String(dot[0]); o.kDotY = String(dot[1]); o.kText = txt; o.kTextSz = txt.length > 6 ? '11cqmin' : txt.length > 4 ? '13cqmin' : '15cqmin';
  };
  const knobDrag = (o, remote, px) => {
    const v0 = +o.kVal, st = +o.kSt || 1; let last = 0, sent = 0, tmr = null;
    drag = { id: o.kId, v: v0 };
    const flush = () => { tmr = null; if (last !== sent) { sent = last; remote('move', last); } };
    remote('start');
    return {
      step(d) { const s2 = d > 0 ? Math.floor(d / px) : Math.ceil(d / px); if (s2 === last) return; last = s2; const v = Math.min(+o.kMx, Math.max(+o.kMn, v0 + s2 * st)); drag.v = Math.round(v * 10000) / 10000; knobLook(o, drag.v); const cur = curVals && (curVals.popTiles || []).find((t) => t && t.kId === drag.id); if (cur && cur !== o) knobLook(cur, drag.v); if (curVals) view.render(curVals); if (!tmr) tmr = setTimeout(flush, 40); },
      end() { clearTimeout(tmr); flush(); remote('end'); setTimeout(() => { drag = null; }, NET ? 600 : 150); },
    };
  };
  const knobDown = (o, remote) => (e) => {
    if (e.button !== 0) return;
    e.preventDefault(); e.stopPropagation();
    const x0 = e.clientX, y0 = e.clientY; const K = knobDrag(o, remote, 5);
    const mv = (ev) => K.step((ev.clientX - x0) - (ev.clientY - y0));
    const up = () => { window.removeEventListener('mousemove', mv); window.removeEventListener('mouseup', up); document.body.style.cursor = ''; K.end(); };
    document.body.style.cursor = 'ew-resize';
    window.addEventListener('mousemove', mv); window.addEventListener('mouseup', up);
  };

  // Drehregler auf dem Handy: mit dem Finger ziehen
  const knobTouch = (o, remote) => (e) => {
    const t0 = e.touches && e.touches[0]; if (!t0) return;
    e.preventDefault(); e.stopPropagation();
    const x0 = t0.clientX, y0 = t0.clientY; const K = knobDrag(o, remote, 6);
    const mv = (ev) => { const t = ev.touches && ev.touches[0]; if (!t) return; ev.preventDefault(); K.step((t.clientX - x0) - (t.clientY - y0)); };
    const up = () => { window.removeEventListener('touchmove', mv); window.removeEventListener('touchend', up); window.removeEventListener('touchcancel', up); K.end(); };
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
          if (!u) { toast('Für den Link zuerst in bl0kz unter Einstellungen › Decks & Docks „Fernbedienung im Netzwerk“ einschalten'); return; }
          const done = () => toast('Link kopiert');
          const fb = () => { try { const ta = document.createElement('textarea'); ta.value = u; ta.style.cssText = 'position:fixed;left:-9999px'; document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove(); done(); } catch (e) { toast(u); } };
          if (!NET && T && T.core) { T.core.invoke('plugin:clipboard-manager|write_text', { text: u }).then(done, () => { try { navigator.clipboard.writeText(u).then(done, fb); } catch (e) { fb(); } }); return; }
          try { navigator.clipboard.writeText(u).then(done, fb); } catch (e) { fb(); }
        };
      }
      if (o.isKnob && typeof o.kRemote === 'function') { o.kDown = knobDown(o, o.kRemote); o.kTouch = knobTouch(o, o.kRemote); if (drag && drag.id === o.kId) knobLook(o, drag.v); }
      return o;
    }
    return v;
  }

  let lastSize = '';
  const sendSize = () => { const bh = window.bl0kzBar ? window.bl0kzBar.height : 0; const ih = window.innerHeight - bh; const s = window.innerWidth + 'x' + ih; if (s !== lastSize) { lastSize = s; send('__size', [window.innerWidth, ih]); } };
  window.addEventListener('resize', sendSize);

  let curVals = null;
  function show(p) {
    if (p.vars) Object.keys(p.vars).forEach((k) => { if (p.vars[k]) document.documentElement.style.setProperty(k, p.vars[k]); });
    if (p.title) document.title = p.title;
    curVals = revive(p.vals || {});
    view.render(curVals);
    // Lauf-Anzeige: läuft ein Button schon länger, dort weitermachen statt bei 0 anzufangen
    requestAnimationFrame(() => document.querySelectorAll('.ring[data-rs]').forEach((el) => { const rs = el.getAttribute('data-rs'); if (!rs || el._rs === rs + '|' + el.style.animationName) return; el._rs = rs + '|' + el.style.animationName; el.style.setProperty('animation-delay', '-' + Math.max(0, Date.now() - Number(rs)) + 'ms', 'important'); }));
  }
  let lastJson = ''; let errShown = false; let lastChange = 0;
  function poll() {
    api('state').then((p) => {
      if (p && p.error) { if (!errShown) { errShown = true; host.innerHTML = '<div style="padding:24px;font:14px Inter,system-ui,sans-serif;color:#ffc2cd">' + String(p.error).replace(/</g, '&lt;') + '</div>'; lastJson = ''; } return; }
      errShown = false; const j = JSON.stringify(p); if (j !== lastJson) { lastJson = j; lastChange = Date.now(); show(p); }
    }).catch(() => {});
  }
  if (NET) { const st = document.createElement('style'); st.textContent = '[aria-label^="Netzwerk-Adresse"]{display:none!important}'; document.head.appendChild(st); document.documentElement.style.setProperty('--hl', '#ff0082'); poll(); (function tick() { setTimeout(() => { poll(); tick(); }, Date.now() - lastChange < 4000 || Date.now() - lastAct < 4000 ? 150 : 500); })(); window.addEventListener('resize', poll); }
  else { let lastD = ''; T.event.listen('deck-data', (ev) => { const j = JSON.stringify(ev.payload || {}); if (j === lastD) return; lastD = j; show(ev.payload || {}); }); }
  document.addEventListener('contextmenu', (e) => e.preventDefault());
  if (!NET) document.addEventListener('click', (e) => {
    const a = e.target.closest && e.target.closest('a[href]');
    if (a && /^https?:/i.test(a.href)) { e.preventDefault(); T.core.invoke('plugin:opener|open_url', { url: a.href }); }
  }, true);
  send('__ready', []);
  sendSize();
})();
