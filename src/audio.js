/*
 * Audio-Ausgabe als OBS-Browserquelle (/audio?k=…): spielt Ansagen von Extensions
 * (z. B. ElevenLabs mit Ausgabe „Browserquelle“) nacheinander ab und meldet Start und Ende zurück.
 * In OBS bei der Browserquelle „Audio über OBS steuern“ anhaken – dann ist der Ton im Mixer.
 */
(function () {
  'use strict';
  const qs = new URLSearchParams(location.search);
  const KEY = qs.get('k') || '';
  const CID = 'a' + Math.random().toString(36).slice(2, 10);
  const info = document.getElementById('s');
  const say = (t) => { info.textContent = t; info.style.opacity = '1'; clearTimeout(info._t); info._t = setTimeout(() => { info.style.opacity = '0'; }, 4000); };
  const api = (what, body) => fetch('/api/' + what + '?k=' + encodeURIComponent(KEY) + '&c=' + CID, { method: body ? 'POST' : 'GET', body: body ? JSON.stringify(body) : undefined, cache: 'no-store' }).then((r) => r.json());
  const queue = []; let playing = false;
  function next() {
    if (playing || !queue.length) return;
    const it = queue.shift(); playing = true;
    let url = '';
    try { const bin = atob(it.b64); const u8 = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i); url = URL.createObjectURL(new Blob([u8], { type: it.mime || 'audio/mpeg' })); } catch (e) { done(); return; }
    const a = new Audio(url); a.volume = Math.max(0, Math.min(1, Number(it.vol) || 1));
    let fin = false;
    function done() { if (fin) return; fin = true; playing = false; api('audiodone', { id: it.id, ev: 'end' }).catch(() => {}); if (url) URL.revokeObjectURL(url); next(); }
    a.onplaying = () => api('audiodone', { id: it.id, ev: 'start' }).catch(() => {});
    a.onended = done; a.onerror = done;
    a.play().catch(() => { say('Ton blockiert – im normalen Browser einmal in die Seite klicken (in OBS passiert das nicht)'); done(); });
  }
  document.addEventListener('click', () => next());
  let errShown = false;
  function poll() {
    api('audio').then((p) => {
      if (p && p.error) { if (!errShown) { errShown = true; say(p.error); } return; }
      errShown = false; (p.items || []).forEach((x) => queue.push(x)); next();
    }).catch(() => {}).then(() => setTimeout(poll, 300));
  }
  poll();
})();
