/* Ältere WebView2-Versionen (vor 111) kennen die CSS-Funktion color-mix() nicht. Dann fehlen Linien, Schalter-Schienen und
   Hervorhebungen. Dieses Skript rechnet die Farben selbst aus. In aktuellen Versionen tut es nichts (window.blCss = null). */
(function () {
  'use strict';
  var ok = false; try { ok = !!(window.CSS && CSS.supports('color', 'color-mix(in srgb,red 50%,blue)')); } catch (e) {}
  if (/[?&]altcss=1/.test(location.search)) ok = false; // nur zum Testen
  if (ok) { window.blCss = null; return; }
  var V = {}, sheets = [], key = '';
  function ende(s, i) { var t = 0; for (; i < s.length; i++) { if (s[i] === '(') t++; else if (s[i] === ')' && --t === 0) return i; } return -1; }
  function teile(s) { var o = [], t = 0, a = 0; for (var i = 0; i < s.length; i++) { if (s[i] === '(') t++; else if (s[i] === ')') t--; else if (s[i] === ',' && !t) { o.push(s.slice(a, i)); a = i + 1; } } o.push(s.slice(a)); return o.map(function (x) { return x.trim(); }); }
  function vars(s, n) { var i; while (n < 20 && (i = s.indexOf('var(')) >= 0) { var e = ende(s, i + 3); if (e < 0) break; var p = teile(s.slice(i + 4, e)); var w = V[p[0]]; if (w == null || w === '') w = p.slice(1).join(','); s = s.slice(0, i) + w + s.slice(e + 1); n++; } return s; }
  function farbe(s) { s = s.trim().toLowerCase(); var m; if (s === 'transparent') return [0, 0, 0, 0]; if (s === 'white') return [255, 255, 255, 1]; if (s === 'black') return [0, 0, 0, 1];
    if ((m = /^#([0-9a-f]{3,8})$/.exec(s))) { var h = m[1]; if (h.length < 5) h = h.replace(/./g, '$&$&'); return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16), h.length > 6 ? parseInt(h.slice(6, 8), 16) / 255 : 1]; }
    if ((m = /^rgba?\(([^)]*)\)$/.exec(s))) { var q = m[1].split(/[\s,\/]+/).filter(Boolean).map(parseFloat); if (q.length >= 3 && !q.some(isNaN)) return [q[0], q[1], q[2], q.length > 3 ? q[3] : 1]; } return null; }
  function prozent(s) { var m = /^calc\((.*)\)$/.exec(s); if (!m) return parseFloat(s) / 100; var f = m[1].split('*').map(function (x) { return /%/.test(x) ? parseFloat(x) / 100 : parseFloat(x); }); return f.reduce(function (a, b) { return a * b; }, 1); }
  function anteil(s) { var m = /\s+(calc\(.*\)|[\d.]+%)$/.exec(s); return m ? { f: farbe(s.slice(0, m.index)), p: prozent(m[1]) } : { f: farbe(s), p: null }; }
  function mix(innen) { var p = teile(vars(innen, 0)); if (p.length < 3) return null; for (var i = 1; i < 3; i++) p[i] = fix(p[i]); var a = anteil(p[1]), b = anteil(p[2]); if (!a.f || !b.f) return null; var x = a.p != null ? a.p : b.p != null ? 1 - b.p : 0.5; if (isNaN(x)) x = 0.5; x = Math.max(0, Math.min(1, x)); var y = 1 - x; var al = a.f[3] * x + b.f[3] * y; var c = [0, 1, 2].map(function (k) { return al ? Math.round((a.f[k] * a.f[3] * x + b.f[k] * b.f[3] * y) / al) : 0; }); return 'rgba(' + c.join(',') + ',' + Math.round(al * 1000) / 1000 + ')'; }
  function fix(s) { var i, from = 0; while ((i = s.indexOf('color-mix(', from)) >= 0) { var e = ende(s, i + 9); if (e < 0) break; var r = mix(s.slice(i + 10, e)); if (r == null) { from = i + 10; continue; } s = s.slice(0, i) + r + s.slice(e + 1); from = i + r.length; } return s; }
  function alles() { sheets.forEach(function (x) { x.el.textContent = fix(x.t); }); document.querySelectorAll('[data-mx]').forEach(function (el) { if (el.__mx) el.setAttribute('style', fix(el.__mx)); }); }
  window.blCss = {
    fix: fix,
    style: function (el, s) {
      if (el.hasAttribute('data-approot')|| /--bg0:/.test(s)) { var k = s.slice(0, s.indexOf('height:')); if (k !== key) { key = k; k.split(';').forEach(function (d) { var i = d.indexOf(':'); if (i < 1 || d.trim().slice(0, 2) !== '--') return; var n = d.slice(0, i).trim(), w = d.slice(i + 1).trim(); var m = new RegExp('^var\\(' + n + ',(.*)\\)$').exec(w); V[n] = m ? m[1] : fix(w); }); setTimeout(alles, 0); } }
      if (s.indexOf('color-mix(') < 0) { if (el.__mx) { el.__mx = null; el.removeAttribute('data-mx'); } return s; }
      el.__mx = s; el.setAttribute('data-mx', ''); return fix(s);
    },
    sheet: function (el, t) { if (t.indexOf('color-mix(') < 0) return t; sheets = sheets.filter(function (x) { return x.el !== el; }); sheets.push({ el: el, t: t }); return fix(t); }
  };
})();
