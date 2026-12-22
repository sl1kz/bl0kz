/*
 * Eigene Fensterleiste im bl0kz-Design (statt der Windows-Leiste):
 * Leere Fläche zum Verschieben (Doppelklick = maximieren), Name in der Mitte, rechts Minimieren, Maximieren, Schließen.
 */
(function () {
  'use strict';
  const T = window.__TAURI__;
  if (!T || !T.window || !T.window.getCurrentWindow) return;
  const W = T.window.getCurrentWindow();
  const H = 32;
  const css = document.createElement('style');
  css.textContent = [
    '.b0bar{position:fixed;left:0;right:0;top:0;height:' + H + 'px;z-index:2147483000;display:flex;align-items:stretch;background:var(--bg1,#14102e);color:var(--txt,#ecebff);font-family:Inter,system-ui,sans-serif;user-select:none;-webkit-user-select:none}',
    // Leiste und linke Menüleiste sind eine Fläche, der Inhalt liegt mit runder Ecke darin (wie bei Discord)
    '.b0bar::after{content:"";position:absolute;top:100%;left:var(--b0l,0px);right:0;height:1px;background:var(--b0ln,rgba(255,255,255,.1));pointer-events:none}',
    'html.b0win .rail{border-right-color:transparent!important;padding-top:8px!important}',
    'html.b0win .rail::before{content:"";position:absolute;left:calc(100% + 1px);top:14px;bottom:0;width:1px;background:var(--ln,#2c2252);pointer-events:none}',
    'html.b0win .rail::after{content:"";position:absolute;left:calc(100% + 1px);top:0;width:14px;height:14px;pointer-events:none;background:radial-gradient(circle at 100% 100%,transparent 12.6px,var(--ln,#2c2252) 13.1px,var(--ln,#2c2252) 13.9px,var(--bg1,#14102e) 14.4px)}',
    '.b0bar .b0drag{flex:1;min-width:0}',
    '.b0bar .b0mid{position:absolute;left:150px;right:150px;top:0;bottom:0;display:flex;align-items:center;justify-content:center;gap:7px;pointer-events:none}',
    '.b0bar .b0t{font-size:12px;font-weight:800;letter-spacing:.02em;pointer-events:none;white-space:nowrap}',
    '.b0bar .b0s{font-size:11px;font-weight:600;color:var(--mut,#9d98c9);pointer-events:none;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    '.b0bar button{width:46px;border:0;background:transparent;color:var(--mut2,#c9c4ef);display:grid;place-items:center;cursor:pointer;padding:0;transition:background .12s,color .12s}',
    '.b0bar button:hover{background:rgba(var(--ovl,255,255,255),.1);color:var(--txt,#fff)}',
    '.b0bar button.b0x:hover{background:#e81147;color:#fff}',
    '.b0bar button:focus-visible{outline:2px solid var(--hl,#ff0082);outline-offset:-2px}',
    'html.b0win body{padding-top:' + H + 'px;box-sizing:border-box}',
    'html.b0win #app>div{height:calc(100vh - ' + H + 'px)!important}',
    'html.b0win [aria-label="Deck-Popout"]{top:' + H + 'px!important;height:calc(100vh - ' + H + 'px)!important}',
    '.b0bar button{position:relative;z-index:1}'
  ].join('\n');
  document.head.appendChild(css);
  document.documentElement.classList.add('b0win');
  const ic = {
    min: '<svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><path d="M1 5.5h8" stroke="currentColor" stroke-width="1.2"/></svg>',
    max: '<svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><rect x="1.1" y="1.1" width="7.8" height="7.8" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>',
    res: '<svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><rect x="1.1" y="2.9" width="6" height="6" rx="1.3" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M3 2.9V2.3c0-.7.5-1.2 1.2-1.2h3.5c.7 0 1.2.5 1.2 1.2v3.5c0 .7-.5 1.2-1.2 1.2h-.6" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>',
    x: '<svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><path d="M1.5 1.5l7 7M8.5 1.5l-7 7" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/></svg>'
  };
  const bar = document.createElement('div'); bar.className = 'b0bar'; bar.setAttribute('role', 'banner');
  const drag = document.createElement('div'); drag.className = 'b0drag';
  const mid = document.createElement('div'); mid.className = 'b0mid'; mid.innerHTML = '<span class="b0t"></span><span class="b0s"></span>';
  const title = mid.querySelector('.b0t'), sub = mid.querySelector('.b0s');
  title.textContent = window.BL0KZ_BAR_TITLE || 'bl0kz';
  const mk = (cls, label, svg, fn) => { const b = document.createElement('button'); b.type = 'button'; b.className = cls; b.setAttribute('aria-label', label); b.title = label; b.innerHTML = svg; b.addEventListener('click', (e) => { e.stopPropagation(); fn(); }); return b; };
  const bMin = mk('b0m', 'Minimieren', ic.min, () => W.minimize());
  const bMax = mk('b0M', 'Maximieren', ic.max, () => W.toggleMaximize());
  const bX = mk('b0x', 'Schließen', ic.x, () => W.close());
  bar.appendChild(drag); bar.appendChild(mid); bar.appendChild(bMin); bar.appendChild(bMax); bar.appendChild(bX);
  // Verschieben über einen eigenen Befehl (Windows direkt), Doppelklick = maximieren
  drag.addEventListener('mousedown', (e) => {
    if (e.button !== 0) return; e.preventDefault();
    if (e.detail === 2) { W.toggleMaximize(); return; }
    const inv = T.core && T.core.invoke; if (inv) inv('win_drag').catch(() => { try { W.startDragging(); } catch (x) {} }); else W.startDragging();
  });
  const put = () => { if (document.body) document.body.appendChild(bar); else document.addEventListener('DOMContentLoaded', () => document.body.appendChild(bar)); };
  put();
  let maxed = null; let lastSt = null, lastL = null;
  const upd = async () => { try { const m = await W.isMaximized(); if (m === maxed) return; maxed = m; document.documentElement.classList.toggle('b0max', m); bMax.innerHTML = m ? ic.res : ic.max; bMax.setAttribute('aria-label', m ? 'Verkleinern' : 'Maximieren'); bMax.title = m ? 'Verkleinern' : 'Maximieren'; } catch (e) {} };
  upd(); try { W.onResized(() => upd()); } catch (e) {}
  window.bl0kzBar = { setSub(t) { sub.textContent = t ? '· ' + t : ''; }, setTitle(t) { title.textContent = t; }, height: H,
    // Farben vom Theme übernehmen und wissen, wie breit die linke Leiste gerade ist
    sync(root) { if (!root) return; const k = root.getAttribute('style') || ''; if (k !== lastSt) { lastSt = k; const cs = getComputedStyle(root); ['--bg1', '--txt', '--mut', '--mut2', '--ovl', '--hl'].forEach((v) => { const x = cs.getPropertyValue(v); if (x) bar.style.setProperty(v, x); }); bar.style.setProperty('--b0ln', cs.getPropertyValue('--ln') || ''); }
      const r = root.querySelector('.rail'); const l = (r ? r.offsetWidth + 14 : 0) + 'px'; if (l !== lastL) { lastL = l; bar.style.setProperty('--b0l', l); } } };
})();
