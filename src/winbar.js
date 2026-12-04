/*
 * Eigene Fensterleiste im bl0kz-Design (statt der Windows-Leiste):
 * Symbol + Name zum Verschieben (Doppelklick = maximieren), rechts Minimieren, Maximieren, Schließen.
 */
(function () {
  'use strict';
  const T = window.__TAURI__;
  if (!T || !T.window || !T.window.getCurrentWindow) return;
  const W = T.window.getCurrentWindow();
  const H = 32;
  const css = document.createElement('style');
  css.textContent = [
    '.b0bar{position:fixed;left:0;right:0;top:0;height:' + H + 'px;z-index:2147483000;display:flex;align-items:stretch;background:#0d0920;border-bottom:1px solid #241c47;color:#ecebff;font-family:Inter,system-ui,sans-serif;user-select:none;-webkit-user-select:none}',
    '.b0bar .b0drag{flex:1;display:flex;align-items:center;gap:8px;padding-left:10px;min-width:0}',
    '.b0bar img{width:18px;height:18px;border-radius:5px;pointer-events:none}',
    '.b0bar .b0t{font-size:12px;font-weight:800;letter-spacing:.02em;pointer-events:none;white-space:nowrap}',
    '.b0bar .b0s{font-size:11px;font-weight:600;color:#7d77ad;pointer-events:none;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    '.b0bar button{width:46px;border:0;background:transparent;color:#c9c4ef;display:grid;place-items:center;cursor:pointer;padding:0;transition:background .12s,color .12s}',
    '.b0bar button:hover{background:#231b45;color:#fff}',
    '.b0bar button.b0x:hover{background:#e81147;color:#fff}',
    '.b0bar button:focus-visible{outline:2px solid var(--hl,#ff0082);outline-offset:-2px}',
    'html.b0win body{padding-top:' + H + 'px;box-sizing:border-box}',
    'html.b0win #app>div{height:calc(100vh - ' + H + 'px)!important}',
    'html.b0win [aria-label="Deck-Popout"]{top:' + H + 'px!important;height:calc(100vh - ' + H + 'px)!important}',
    'html.b0max .b0bar{border-bottom-color:#1a1435}'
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
  drag.innerHTML = '<img src="/img/icon.png" alt=""><span class="b0t"></span><span class="b0s"></span>';
  const title = drag.querySelector('.b0t'), sub = drag.querySelector('.b0s');
  title.textContent = window.BL0KZ_BAR_TITLE || 'bl0kz';
  const mk = (cls, label, svg, fn) => { const b = document.createElement('button'); b.type = 'button'; b.className = cls; b.setAttribute('aria-label', label); b.title = label; b.innerHTML = svg; b.addEventListener('click', (e) => { e.stopPropagation(); fn(); }); return b; };
  const bMin = mk('b0m', 'Minimieren', ic.min, () => W.minimize());
  const bMax = mk('b0M', 'Maximieren', ic.max, () => W.toggleMaximize());
  const bX = mk('b0x', 'Schließen', ic.x, () => W.close());
  bar.appendChild(drag); bar.appendChild(bMin); bar.appendChild(bMax); bar.appendChild(bX);
  // Verschieben: zuerst Windows fragen (mit Einrasten an Bildschirmrändern). Kommen danach trotzdem Mausbewegungen hier an,
  // hat Windows nicht übernommen (passiert mit eingebettetem Player) – dann schiebt bl0kz das Fenster selbst.
  const diag = (t) => { try { (window.__b0diag = window.__b0diag || []).push([Date.now(), t]); if (window.__b0diagFn) window.__b0diagFn(t); } catch (e) {} };
  const D = T.dpi || T.window; let st = null; let lastDown = 0; let raf = 0; let want = null;
  drag.addEventListener('pointerdown', async (e) => {
    if (e.button !== 0) return; const now = Date.now();
    if (now - lastDown < 350) { lastDown = 0; st = null; W.toggleMaximize(); return; } lastDown = now;
    st = { sx: e.screenX, sy: e.screenY, man: false, pos: null, max: false, t: now };
    try { drag.setPointerCapture(e.pointerId); } catch (x) {}
    const s = st; try { s.max = await W.isMaximized(); s.pos = await W.outerPosition(); } catch (x) {}
    if (st === s) { try { await W.startDragging(); } catch (x) { diag('Verschieben: Windows-Ziehen ging nicht (' + (x && x.message || x) + ')'); } }
  });
  drag.addEventListener('pointermove', (e) => {
    if (!st || !(e.buttons & 1) || !st.pos || st.max) return; const dx = e.screenX - st.sx, dy = e.screenY - st.sy;
    if (!st.man) { if (Math.abs(dx) + Math.abs(dy) < 6) return; st.man = true; diag('Verschieben: Windows hat nicht übernommen – bl0kz schiebt selbst (nach ' + (Date.now() - st.t) + ' ms)'); }
    const r = window.devicePixelRatio || 1; want = [Math.round(st.pos.x + dx * r), Math.round(st.pos.y + dy * r)];
    if (!raf) raf = requestAnimationFrame(() => { raf = 0; if (want && D && D.PhysicalPosition) W.setPosition(new D.PhysicalPosition(want[0], want[1])).catch(() => {}); });
  });
  const end = () => { st = null; }; drag.addEventListener('pointerup', end); drag.addEventListener('pointercancel', end);
  const put = () => { if (document.body) document.body.appendChild(bar); else document.addEventListener('DOMContentLoaded', () => document.body.appendChild(bar)); };
  put();
  let maxed = null;
  const upd = async () => { try { const m = await W.isMaximized(); if (m === maxed) return; maxed = m; document.documentElement.classList.toggle('b0max', m); bMax.innerHTML = m ? ic.res : ic.max; bMax.setAttribute('aria-label', m ? 'Verkleinern' : 'Maximieren'); bMax.title = m ? 'Verkleinern' : 'Maximieren'; } catch (e) {} };
  upd(); try { W.onResized(() => upd()); } catch (e) {}
  window.bl0kzBar = { setSub(t) { sub.textContent = t ? '· ' + t : ''; }, setTitle(t) { title.textContent = t; }, height: H };
})();
