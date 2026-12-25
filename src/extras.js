/* Kleine App-weite Helfer: Farbwähler mit Hex-Feld für alle Farbfelder, gefüllte Regler */
(function () {
  'use strict';
  /* ---------- Regler: gefüllte Strecke ---------- */
  function fill(el) {
    const mn = el.min === '' ? 0 : +el.min, mx = el.max === '' ? 100 : +el.max, v = +el.value;
    const p = mx > mn ? ((v - mn) / (mx - mn)) * 100 : 0; const s = Math.max(0, Math.min(100, p)) + '%';
    if (el.style.getPropertyValue('--p') !== s) el.style.setProperty('--p', s);
  }
  function fillAll() { document.querySelectorAll('input[type=range]').forEach(fill); }
  let pend = false;
  function later() { if (pend) return; pend = true; requestAnimationFrame(() => { pend = false; fillAll(); }); }
  document.addEventListener('input', (e) => { if (e.target && e.target.type === 'range') fill(e.target); }, true);
  document.addEventListener('change', later, true);
  const start = () => { fillAll(); new MutationObserver(later).observe(document.documentElement, { subtree: true, childList: true, attributes: true, attributeFilter: ['value', 'min', 'max'] }); setInterval(fillAll, 1000); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();

  /* ---------- Farbwähler ---------- */
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  function hex2rgb(h) { const m = /^#?([0-9a-f]{6})$/i.exec(String(h || '').trim()); if (!m) { const s = /^#?([0-9a-f]{3})$/i.exec(String(h || '').trim()); if (!s) return null; return s[1].split('').map((c) => parseInt(c + c, 16)); } const n = parseInt(m[1], 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; }
  const rgb2hex = (r) => '#' + r.map((x) => clamp(Math.round(x), 0, 255).toString(16).padStart(2, '0')).join('');
  function rgb2hsv(r, g, b) { r /= 255; g /= 255; b /= 255; const mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn; let h = 0; if (d) { if (mx === r) h = ((g - b) / d) % 6; else if (mx === g) h = (b - r) / d + 2; else h = (r - g) / d + 4; h *= 60; if (h < 0) h += 360; } return [h, mx ? d / mx : 0, mx]; }
  function hsv2rgb(h, s, v) { const c = v * s, x = c * (1 - Math.abs(((h / 60) % 2) - 1)), m = v - c; let r = 0, g = 0, b = 0; if (h < 60) { r = c; g = x; } else if (h < 120) { r = x; g = c; } else if (h < 180) { g = c; b = x; } else if (h < 240) { g = x; b = c; } else if (h < 300) { r = x; b = c; } else { r = c; b = x; } return [(r + m) * 255, (g + m) * 255, (b + m) * 255]; }

  let pop = null;
  function closePop() { if (!pop) return; pop.el.remove(); document.removeEventListener('pointerdown', pop.out, true); document.removeEventListener('keydown', pop.key, true); window.removeEventListener('resize', closePop); pop = null; }
  function openPop(inp) {
    closePop();
    const rgb = hex2rgb(inp.value) || [255, 0, 130]; let [h, s, v] = rgb2hsv(rgb[0], rgb[1], rgb[2]);
    const el = document.createElement('div'); el.id = 'blColorPop';
    el.innerHTML = '<canvas class="cpSv" width="208" height="130"></canvas><canvas class="cpH" width="208" height="14"></canvas>' + (inp.dataset.a !== undefined ? '<div class="cpRow cpARow"><canvas class="cpA" width="150" height="14"></canvas><span class="cpAv"></span></div>' : '') + '<div class="cpRow"><span class="cpSw"></span><input type="text" class="cpHex" maxlength="7" spellcheck="false" aria-label="Hex-Farbcode"></div>' + (window.EyeDropper ? '<div class="cpRow"><button type="button" class="cpEye" style="flex:1">Pipette – Farbe vom Bildschirm</button></div>' : '');
    document.body.appendChild(el);
    let al = inp.dataset.a !== undefined ? clamp((+inp.dataset.a || 0) / 100, 0, 1) : 1; const ac = el.querySelector('.cpA'), av = el.querySelector('.cpAv');
    const sv = el.querySelector('.cpSv'), hu = el.querySelector('.cpH'), hex = el.querySelector('.cpHex'), sw = el.querySelector('.cpSw');
    const cur = () => hsv2rgb(h, s, v);
    function drawSv() { const c = sv.getContext('2d'); const w = sv.width, ht = sv.height; c.fillStyle = rgb2hex(hsv2rgb(h, 1, 1)); c.fillRect(0, 0, w, ht); let g = c.createLinearGradient(0, 0, w, 0); g.addColorStop(0, '#fff'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(0, 0, w, ht); g = c.createLinearGradient(0, 0, 0, ht); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, '#000'); c.fillStyle = g; c.fillRect(0, 0, w, ht); const x = s * w, y = (1 - v) * ht; c.beginPath(); c.arc(x, y, 6, 0, 7); c.lineWidth = 2; c.strokeStyle = '#fff'; c.stroke(); c.beginPath(); c.arc(x, y, 7.5, 0, 7); c.lineWidth = 1; c.strokeStyle = 'rgba(0,0,0,.6)'; c.stroke(); }
    function drawH() { const c = hu.getContext('2d'); const g = c.createLinearGradient(0, 0, hu.width, 0); for (let i = 0; i <= 6; i++) g.addColorStop(i / 6, rgb2hex(hsv2rgb(i * 60, 1, 1))); c.fillStyle = g; c.fillRect(0, 0, hu.width, hu.height); const x = (h / 360) * hu.width; c.fillStyle = '#fff'; c.fillRect(x - 2, 0, 4, hu.height); c.strokeStyle = 'rgba(0,0,0,.6)'; c.strokeRect(x - 2, 0.5, 4, hu.height - 1); }
    function drawA() { if (!ac) return; const c = ac.getContext('2d'), w = ac.width, ht = ac.height; c.clearRect(0, 0, w, ht); for (let x = 0; x < w; x += 7) for (let y = 0; y < ht; y += 7) { c.fillStyle = ((x + y) / 7) % 2 ? '#f2f1fa' : '#8f8bad'; c.fillRect(x, y, 7, 7); } const g = c.createLinearGradient(0, 0, w, 0), hx = rgb2hex(cur()); g.addColorStop(0, hx + '00'); g.addColorStop(1, hx); c.fillStyle = g; c.fillRect(0, 0, w, ht); const x = al * w; c.fillStyle = '#fff'; c.fillRect(clamp(x - 2, 0, w - 4), 0, 4, ht); c.strokeStyle = 'rgba(0,0,0,.6)'; c.strokeRect(clamp(x - 2, 0, w - 4), 0.5, 4, ht - 1); av.textContent = Math.round(al * 100) + ' %'; }
    function paint(skipHex) { drawSv(); drawH(); drawA(); const hx = rgb2hex(cur()); sw.style.background = ac ? 'linear-gradient(' + hx + Math.round(al * 255).toString(16).padStart(2, '0') + ',' + hx + Math.round(al * 255).toString(16).padStart(2, '0') + '),repeating-conic-gradient(#8f8bad 0 25%,#f2f1fa 0 50%) 0 0/8px 8px' : hx; if (!skipHex) { hex.value = hx.toUpperCase(); hex.classList.remove('bad'); } }
    function apply(final) { const hx = rgb2hex(cur()); inp.value = hx; if (ac) inp.dataset.a = String(Math.round(al * 100)); inp.dispatchEvent(new Event('input', { bubbles: true })); if (final) inp.dispatchEvent(new Event('change', { bubbles: true })); }
    function drag(cv, fn) { cv.addEventListener('pointerdown', (e) => { cv.setPointerCapture(e.pointerId); const mv = (ev) => { const b = cv.getBoundingClientRect(); fn(clamp((ev.clientX - b.left) / b.width, 0, 1), clamp((ev.clientY - b.top) / b.height, 0, 1)); paint(); apply(false); }; mv(e); cv.onpointermove = mv; cv.onpointerup = (ev) => { cv.onpointermove = null; cv.onpointerup = null; apply(true); }; e.preventDefault(); }); }
    if (ac) drag(ac, (x) => { al = x; });
    drag(sv, (x, y) => { s = x; v = 1 - y; }); drag(hu, (x) => { h = x * 360 >= 360 ? 359.99 : x * 360; });
    hex.addEventListener('input', () => { const r = hex2rgb(hex.value); if (!r) { hex.classList.add('bad'); return; } hex.classList.remove('bad'); [h, s, v] = rgb2hsv(r[0], r[1], r[2]); paint(true); apply(false); });
    hex.addEventListener('change', () => { const r = hex2rgb(hex.value); if (r) { apply(true); paint(); } });
    const eye = el.querySelector('.cpEye'); if (eye) eye.addEventListener('click', async () => { try { const r = await new window.EyeDropper().open(); const q = hex2rgb(r.sRGBHex); if (q) { [h, s, v] = rgb2hsv(q[0], q[1], q[2]); paint(); apply(true); } } catch (e) { /* abgebrochen */ } });
    paint();
    // Immer ganz im Fenster: unter dem Feld, sonst darüber, sonst so weit verschoben, dass nichts übersteht (offsetWidth/-Height sind vom Zoom der Oberfläche unabhängig, deshalb durch den tatsächlichen Maßstab geteilt)
    let r = inp.getBoundingClientRect(); if (!r.width && inp.parentElement) r = inp.parentElement.getBoundingClientRect(); el.style.left = el.style.top = '0px'; const b0 = el.getBoundingClientRect(), zoom = b0.width / (el.offsetWidth || b0.width) || 1, W = b0.width, H = b0.height, R = 10, FW = window.innerWidth, FH = window.innerHeight;
    const left = clamp(r.left + r.width / 2 - W / 2, R, Math.max(R, FW - W - R)); const top = r.bottom + 8 + H <= FH - R ? r.bottom + 8 : r.top - 8 - H >= R ? r.top - 8 - H : clamp(r.top + r.height / 2 - H / 2, R, Math.max(R, FH - H - R));
    el.style.left = (left - b0.left) / zoom + 'px'; el.style.top = (top - b0.top) / zoom + 'px';
    pop = { el: el, out: (e) => { if (!el.contains(e.target) && e.target !== inp) closePop(); }, key: (e) => { if (e.key === 'Escape') { e.stopPropagation(); closePop(); } } };
    document.addEventListener('pointerdown', pop.out, true); document.addEventListener('keydown', pop.key, true); window.addEventListener('resize', closePop);
  }
  document.addEventListener('click', (e) => { const t = e.target; if (t && t.tagName === 'INPUT' && t.type === 'color') { e.preventDefault(); e.stopPropagation(); if (pop && pop.inp === t) { closePop(); return; } openPop(t); if (pop) pop.inp = t; } }, true);
})();
