/*
 * Docks im Netzwerk: /triggerlist (Aktive Trigger) und /eventlog (Event Log).
 * Zeigt genau dieselbe Oberfläche wie in der App (gleiches Stück der Vorlage) –
 * Änderungen am Fenster in der App gelten hier automatisch mit.
 */
(function () {
  'use strict';
  const DC = window.bl0kzDC;
  const qs = new URLSearchParams(location.search);
  const KEY = qs.get('k') || '';
  const VIEW = /eventlog/i.test(location.pathname) ? 'eventlog' : 'triggerlist';
  const OPEN = VIEW === 'eventlog' ? 'logOpen' : 'trigOpen';
  const CID = (() => { try { let c = sessionStorage.getItem('bl0kz.cid'); if (!c) { c = 'c' + Math.random().toString(36).slice(2, 10); sessionStorage.setItem('bl0kz.cid', c); } return c; } catch (e) { return 'c' + Math.random().toString(36).slice(2, 10); } })();
  const api = (what, body) => fetch('/api/' + what + '?k=' + encodeURIComponent(KEY) + '&c=' + CID + '&v=' + VIEW, { method: body ? 'POST' : 'GET', body: body ? JSON.stringify(body) : undefined, cache: 'no-store' }).then((r) => r.json());
  DC.helmet(window.BL0KZ_HELMET || '');
  const tpl = DC.sectionIf(window.BL0KZ_TEMPLATE || '', OPEN);
  const host = document.getElementById('r');
  const view = DC.view(tpl, host, { keepFocused: true });
  document.documentElement.style.setProperty('--hl', '#ff0082');

  function toast(t) {
    let el = document.getElementById('bz-toast');
    if (!el) { el = document.createElement('div'); el.id = 'bz-toast'; el.style.cssText = 'position:fixed;left:50%;bottom:16px;transform:translateX(-50%);max-width:90%;padding:9px 14px;border-radius:10px;background:#1f1b3f;border:1px solid #43356f;color:#ecebff;font:600 12px Inter,system-ui,sans-serif;z-index:99;transition:opacity .2s;pointer-events:none'; document.body.appendChild(el); }
    el.textContent = t; el.style.opacity = '1'; clearTimeout(el._t); el._t = setTimeout(() => { el.style.opacity = '0'; }, 2200);
  }
  // Datei auf DIESEM Gerät speichern (z. B. Log-Export im OBS-Dock oder auf dem Handy)
  function download(d) {
    try { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([d.txt], { type: 'text/plain' })); a.download = d.name || 'bl0kz-log.txt'; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 800); toast((d.n || '') + ' Einträge exportiert'); } catch (e) { toast('Export fehlgeschlagen'); }
  }

  let lastAct = 0; let pollSoon = null; let chain = Promise.resolve();
  const evData = (e) => {
    if (!e || typeof e !== 'object' || !('type' in e)) return e;
    return { __ev: 1, type: e.type, button: e.button, clientX: e.clientX, clientY: e.clientY, key: e.key, target: e.target ? { value: e.target.value, checked: e.target.checked } : null };
  };
  const send = (path, args) => {
    lastAct = Date.now();
    chain = chain.then(() => api('dockact', { path: path, args: args || [] })).then((r) => {
      if (r && r.download) download(r.download);
      if (r && r.toast) toast(r.toast);
      clearTimeout(pollSoon); pollSoon = setTimeout(poll, 40);
    }).catch(() => {});
  };
  const stub = (path) => function () { send(path, Array.prototype.map.call(arguments, evData)); };
  function revive(v) {
    if (Array.isArray(v)) return v.map(revive);
    if (v && typeof v === 'object') { if (typeof v.__fn === 'string') return stub(v.__fn); const o = {}; Object.keys(v).forEach((k) => { o[k] = revive(v[k]); }); return o; }
    return v;
  }
  let lastJson = ''; let errShown = false; let lastChange = 0;
  function show(p) {
    if (p.vars) Object.keys(p.vars).forEach((k) => { if (p.vars[k]) document.documentElement.style.setProperty(k, p.vars[k]); });
    if (p.title) document.title = p.title;
    view.render(revive(p.vals || {}));
  }
  function poll() {
    api('dock').then((p) => {
      if (p && p.error) { if (!errShown) { errShown = true; lastJson = ''; host.innerHTML = '<div style="padding:24px;font:14px Inter,system-ui,sans-serif;color:#ffc2cd">' + String(p.error).replace(/</g, '&lt;') + '</div>'; } return; }
      errShown = false; const j = JSON.stringify(p); if (j !== lastJson) { lastJson = j; lastChange = Date.now(); show(p); }
    }).catch(() => {});
  }
  poll();
  (function tick() { setTimeout(() => { poll(); tick(); }, Date.now() - lastChange < 4000 || Date.now() - lastAct < 4000 ? 250 : 700); })();
})();
