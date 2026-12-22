/*
 * bl0kz – kleiner Vorlagen-Motor
 *
 * Führt den Design-Entwurf (Vorlage mit {{…}}, <sc-if>, <sc-for> und einer
 * Component-Klasse mit renderVals/setState) direkt in der App aus.
 * Eigenständig geschrieben, ohne fremde Bibliotheken.
 */
(function () {
  'use strict';

  // ---------------------------------------------------------------- Parser
  const VOID = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr']);
  const ENT = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', hellip: '…', mdash: '—', ndash: '–', middot: '·', times: '×', copy: '©', bull: '•', laquo: '«', raquo: '»', rarr: '→', larr: '←', uarr: '↑', darr: '↓', check: '✓', euro: '€', shy: '­', zwj: '‍', thinsp: ' ' };
  function decode(s) {
    if (s.indexOf('&') < 0) return s;
    return s.replace(/&(#x[0-9a-f]+|#[0-9]+|[a-z]+);/gi, (m, e) => {
      if (e[0] === '#') { const n = e[1] === 'x' || e[1] === 'X' ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10); return isNaN(n) ? m : String.fromCodePoint(n); }
      return Object.prototype.hasOwnProperty.call(ENT, e.toLowerCase()) ? ENT[e.toLowerCase()] : m;
    });
  }

  // Text mit {{…}} in Teile zerlegen: Strings bleiben, Löcher werden {e:'pfad'}
  const HOLE = /\{\{([^}]*)\}\}/g;
  function compileText(raw, isAttr) {
    const parts = []; let last = 0; let m; HOLE.lastIndex = 0;
    while ((m = HOLE.exec(raw))) {
      if (m.index > last) parts.push(decode(raw.slice(last, m.index)));
      parts.push(compileExpr(m[1]));
      last = m.index + m[0].length;
    }
    if (last < raw.length) parts.push(decode(raw.slice(last)));
    if (!parts.length) return '';
    if (parts.length === 1 && typeof parts[0] === 'string') return parts[0];
    if (isAttr && parts.length === 1) return { one: parts[0] };
    return { parts: parts };
  }
  function compileExpr(src) {
    const s = src.trim();
    if (s === 'true') return { lit: true };
    if (s === 'false') return { lit: false };
    if (s === 'null') return { lit: null };
    if (s === '') return { lit: '' };
    if (/^-?\d+(\.\d+)?$/.test(s)) return { lit: Number(s) };
    if (/^'.*'$|^".*"$/.test(s)) return { lit: s.slice(1, -1) };
    return { path: s.split('.') };
  }

  function parse(html) {
    const root = { tag: '#root', attrs: [], kids: [] };
    const stack = [root];
    let i = 0; const n = html.length;
    const top = () => stack[stack.length - 1];
    while (i < n) {
      if (html.startsWith('<!--', i)) { const e = html.indexOf('-->', i + 4); i = e < 0 ? n : e + 3; continue; }
      if (html[i] === '<' && html[i + 1] === '/') {
        const e = html.indexOf('>', i); const name = html.slice(i + 2, e).trim();
        // bis zum passenden offenen Element schließen
        for (let k = stack.length - 1; k > 0; k--) { if (stack[k].tag === name) { stack.length = k; break; } }
        i = e + 1; continue;
      }
      if (html[i] === '<' && /[a-zA-Z]/.test(html[i + 1] || '')) {
        let j = i + 1; while (j < n && /[^\s/>]/.test(html[j])) j++;
        const tag = html.slice(i + 1, j);
        const attrs = [];
        let selfClose = false;
        while (j < n) {
          while (j < n && /\s/.test(html[j])) j++;
          if (html[j] === '>') { j++; break; }
          if (html[j] === '/' && html[j + 1] === '>') { selfClose = true; j += 2; break; }
          let k = j; while (k < n && /[^\s=>/]/.test(html[k])) k++;
          const name = html.slice(j, k); j = k;
          while (j < n && /\s/.test(html[j])) j++;
          let val = '';
          if (html[j] === '=') {
            j++; while (j < n && /\s/.test(html[j])) j++;
            const q = html[j];
            if (q === '"' || q === "'") { const e = html.indexOf(q, j + 1); val = html.slice(j + 1, e); j = e + 1; }
            else { let e = j; while (e < n && /[^\s>]/.test(html[e])) e++; val = html.slice(j, e); j = e; }
          }
          if (name) attrs.push([name, val]);
        }
        const node = { tag: tag, attrs: attrs, kids: [] };
        top().kids.push(node);
        const lt = tag.toLowerCase();
        if (lt === 'style' || lt === 'script') {
          const e = html.toLowerCase().indexOf('</' + lt, j);
          node.kids.push({ text: html.slice(j, e < 0 ? n : e) });
          i = e < 0 ? n : html.indexOf('>', e) + 1; continue;
        }
        if (!selfClose && !VOID.has(lt)) stack.push(node);
        i = j; continue;
      }
      let e = html.indexOf('<', i + 1); if (e < 0) e = n;
      const t = html.slice(i, e);
      top().kids.push({ text: t });
      i = e;
    }
    return root;
  }

  // Vorlagenbaum vorbereiten (Löcher übersetzen, SVG merken)
  function prep(node, svg) {
    if (node.text != null) { const c = compileText(node.text, false); return c === '' ? null : { t: 'x', c: c }; }
    const tag = node.tag;
    if (tag === 'sc-if' || tag === 'sc-for') {
      const a = {}; node.attrs.forEach(([k, v]) => { a[k] = v; });
      const kids = node.kids.map((k) => prep(k, svg)).filter(Boolean);
      if (tag === 'sc-if') return { t: 'if', v: compileText(a.value || '', true), kids: kids };
      return { t: 'for', l: compileText(a.list || '', true), as: a.as || 'item', idx: a.index || null, kids: kids };
    }
    const isSvg = svg || tag.toLowerCase() === 'svg';
    const attrs = []; const ev = [];
    let ref = null;
    node.attrs.forEach(([k, v]) => {
      if (/^hint-placeholder/.test(k)) return;
      if (k === 'ref') { ref = compileText(v, true); return; }
      if (/^on[A-Z]/.test(k)) { ev.push([k, compileText(v, true)]); return; }
      attrs.push([k, compileText(v, true)]);
    });
    const kids = (tag === 'style' || tag === 'script') ? [] : node.kids.map((k) => prep(k, isSvg && tag.toLowerCase() !== 'foreignobject')).filter(Boolean);
    return { t: 'e', tag: tag, svg: isSvg, a: attrs, ev: ev, ref: ref, kids: kids, raw: (tag === 'style' || tag === 'script') ? (node.kids[0] || {}).text || '' : null };
  }

  // ---------------------------------------------------------------- Auswerten
  function look(path, scope, vals) {
    let v; const h = path[0];
    let found = false;
    for (let s = scope; s; s = s.up) { if (s.name === h) { v = s.val; found = true; break; } if (s.idx === h) { v = s.i; found = true; break; } }
    if (!found) v = vals == null ? undefined : vals[h];
    for (let k = 1; k < path.length; k++) { if (v == null) return undefined; v = v[path[k]]; }
    return v;
  }
  function ev1(x, scope, vals) { return 'lit' in x ? x.lit : look(x.path, scope, vals); }
  function evalC(c, scope, vals) {
    if (typeof c === 'string') return c;
    if (c.one) return ev1(c.one, scope, vals);
    let s = '';
    for (const p of c.parts) { if (typeof p === 'string') s += p; else { const v = ev1(p, scope, vals); if (v != null && v !== false && v !== true) s += v; } }
    return s;
  }
  const truthy = (v) => !!v && !(Array.isArray(v) && v.length === 0);

  // ---------------------------------------------------------------- Virtuelle Knoten
  // {k:'t', s} Text  |  {k:'e', tag, svg, a:{}, ev:{}, ref, kids}  |  {k:'f', kids} Fragment
  function build(tn, scope, vals) {
    if (tn.t === 'x') { const v = evalC(tn.c, scope, vals); return { k: 't', s: v == null || v === false || v === true ? '' : String(v) }; }
    if (tn.t === 'if') return { k: 'f', kids: truthy(evalC(tn.v, scope, vals)) ? tn.kids.map((c) => build(c, scope, vals)) : [] };
    if (tn.t === 'for') {
      const L = evalC(tn.l, scope, vals);
      const out = [];
      if (L && typeof L.length === 'number') {
        for (let i = 0; i < L.length; i++) {
          const sc = { name: tn.as, val: L[i], idx: tn.idx, i: i, up: scope };
          out.push({ k: 'f', kids: tn.kids.map((c) => build(c, sc, vals)) });
        }
      }
      return { k: 'f', kids: out };
    }
    const a = {};
    for (const [k, c] of tn.a) a[k] = evalC(c, scope, vals);
    const ev = {};
    for (const [k, c] of tn.ev) { const f = evalC(c, scope, vals); if (typeof f === 'function') ev[k] = f; }
    return { k: 'e', tag: tn.tag, svg: tn.svg, a: a, ev: ev, ref: tn.ref ? evalC(tn.ref, scope, vals) : null, raw: tn.raw, kids: tn.kids.map((c) => build(c, scope, vals)) };
  }

  // ---------------------------------------------------------------- DOM
  const SVGNS = 'http://www.w3.org/2000/svg';
  const BOOL = new Set(['disabled', 'checked', 'selected', 'readonly', 'required', 'multiple', 'hidden', 'autofocus', 'open', 'novalidate', 'draggable_']);
  function evType(name, el) {
    if (name === 'onChange') {
      const tag = el.tagName.toLowerCase();
      if (tag === 'select') return 'change';
      if (tag === 'input') { const ty = (el.getAttribute('type') || 'text').toLowerCase(); return ty === 'checkbox' || ty === 'radio' || ty === 'file' ? 'change' : 'input'; }
      if (tag === 'textarea') return 'input';
      return 'change';
    }
    if (name === 'onDoubleClick') return 'dblclick';
    return name.slice(2).toLowerCase();
  }
  const NONPASSIVE = { wheel: 1, touchstart: 1, touchmove: 1 };
  // Farbwähler liefern beim Ziehen sehr viele Ereignisse – höchstens alle 60 ms weitergeben
  // (das letzte kommt immer an), sonst ruckelt die ganze Oberfläche.
  function dispatch(e) {
    const h = this.__h && this.__h[e.type]; if (!h) return;
    if (e.type === 'input' && this.type === 'color') {
      const el = this; const now = Date.now();
      clearTimeout(el.__ct);
      const fire = () => { el.__cl = Date.now(); const hh = el.__h && el.__h.input; if (hh) hh.call(null, { type: 'input', target: el, currentTarget: el, preventDefault() {}, stopPropagation() {} }); };
      if (!el.__cl || now - el.__cl > 60) fire(); else el.__ct = setTimeout(fire, 60 - (now - el.__cl));
      return;
    }
    h.call(null, e);
  }

  function setAttr(el, k, v, svg) {
    if (k === 'value' || k === 'checked') return; // als Eigenschaft, siehe props()
    if (k === 'className') k = 'class';
    // Wahr/falsch-Attribute: auch "false"/"true" als Text verstehen (z. B. disabled="{{x}}" mit x = 'false')
    if (BOOL.has(k) && v === 'false') v = false; else if (BOOL.has(k) && v === 'true') v = true;
    if (v == null || v === false) {
      if (/^(aria|data)-/.test(k) && v === false) el.setAttribute(k, 'false'); else el.removeAttribute(k);
      return;
    }
    if (v === true) { el.setAttribute(k, /^(aria|data)-/.test(k) ? 'true' : ''); return; }
    el.setAttribute(k, k === 'style' && window.blCss ? window.blCss.style(el, String(v)) : String(v));
  }
  function props(el, nv, ov) {
    const a = nv.a;
    if ('checked' in a) { const c = !!a.checked && a.checked !== 'false'; if (el.checked !== c) el.checked = c; }
    if ('value' in a && el.tagName !== 'OPTION' && el.tagName !== 'BUTTON' && el.tagName !== 'LI' && !nv.svg) {
      const v = a.value == null ? '' : String(a.value);
      const changed = !ov || ov.a.value !== a.value;
      const focused = (el.ownerDocument || document).activeElement === el;
      if (el.value !== v && (!focused || (changed && !KEEP_FOCUS))) {
        if (el.type !== 'file') el.value = v;
      }
    } else if ('value' in a && (el.tagName === 'OPTION' || el.tagName === 'BUTTON' || el.tagName === 'LI')) {
      el.setAttribute('value', a.value == null ? '' : String(a.value));
    }
  }
  function bindEv(el, nv) {
    const h = el.__h || (el.__h = {});
    const seen = {};
    for (const k in nv.ev) {
      const t = evType(k, el); seen[t] = 1;
      if (!(t in h)) el.addEventListener(t, dispatch, NONPASSIVE[t] ? { passive: false } : false);
      h[t] = nv.ev[k];
    }
    for (const t in h) if (!seen[t]) h[t] = null;
  }
  function create(v, svgParent) {
    if (v.k === 't') { v.dom = document.createTextNode(v.s); return [v.dom]; }
    if (v.k === 'f') { const out = []; for (const c of v.kids) out.push.apply(out, create(c)); return out; }
    const el = v.svg ? document.createElementNS(SVGNS, v.tag) : document.createElement(v.tag);
    v.dom = el;
    for (const k in v.a) setAttr(el, k, v.a[k], v.svg);
    if (v.raw != null) el.textContent = window.blCss ? window.blCss.sheet(el, v.raw) : v.raw;
    for (const c of v.kids) for (const d of create(c)) el.appendChild(d);
    props(el, v, null);
    bindEv(el, v);
    if (typeof v.ref === 'function') pendingRefs.push([v.ref, el]);
    return [el];
  }
  function doms(v, out) {
    out = out || [];
    if (v.k === 'f') { for (const c of v.kids) doms(c, out); } else if (v.dom) out.push(v.dom);
    return out;
  }
  function firstDom(v) {
    if (v.k !== 'f') return v.dom || null;
    for (const c of v.kids) { const d = firstDom(c); if (d) return d; }
    return null;
  }
  function unref(v) {
    if (v.k === 'e') { if (typeof v.ref === 'function') pendingRefs.push([v.ref, null]); for (const c of v.kids) unref(c); }
    else if (v.k === 'f') for (const c of v.kids) unref(c);
  }
  function remove(v) { unref(v); for (const d of doms(v)) if (d.parentNode) d.parentNode.removeChild(d); }
  function insert(parent, nodes, before) { for (const d of nodes) parent.insertBefore(d, before); }

  function same(o, n) { return o.k === n.k && (o.k !== 'e' || (o.tag === n.tag && o.svg === n.svg)); }

  function patch(parent, o, n, next) {
    if (!o) { insert(parent, create(n), next); return; }
    if (!same(o, n)) { const at = firstDom(o) || next; insert(parent, create(n), at); remove(o); return; }
    if (n.k === 't') { n.dom = o.dom; if (o.s !== n.s) o.dom.nodeValue = n.s; return; }
    if (n.k === 'f') { patchKids(parent, o.kids, n.kids, next); return; }
    const el = n.dom = o.dom;
    for (const k in n.a) if (n.a[k] !== o.a[k]) setAttr(el, k, n.a[k], n.svg);
    for (const k in o.a) if (!(k in n.a)) el.removeAttribute(k);
    if (n.raw != null && n.raw !== o.raw) el.textContent = window.blCss ? window.blCss.sheet(el, n.raw) : n.raw;
    patchKids(el, o.kids, n.kids, null);
    props(el, n, o);
    bindEv(el, n);
    if (n.ref !== o.ref) {
      if (typeof o.ref === 'function') pendingRefs.push([o.ref, null]);
      if (typeof n.ref === 'function') pendingRefs.push([n.ref, el]);
    }
  }
  function patchKids(parent, olds, news, next) {
    for (let i = olds.length - 1; i >= news.length; i--) remove(olds[i]);
    for (let i = news.length - 1; i >= 0; i--) {
      patch(parent, olds[i], news[i], next);
      next = firstDom(news[i]) || next;
    }
  }

  let pendingRefs = [];
  let KEEP_FOCUS = false; // in Zusatzfenstern: Eingabe im aktiven Feld nie überschreiben
  function flushRefs() {
    const R = pendingRefs; pendingRefs = [];
    for (const [f, el] of R) { try { f(el); } catch (e) { console.error('[bl0kz] ref', e); } }
  }

  // ---------------------------------------------------------------- Component-Basis
  class DCLogic {
    constructor(props) { this.props = props || {}; this.state = {}; }
    setState(u, cb) { if (this.__rt) this.__rt.enqueue(this, u, cb); else Object.assign(this.state, typeof u === 'function' ? u(this.state, this.props) : u); }
    forceUpdate(cb) { if (this.__rt) this.__rt.enqueue(this, null, cb); }
    renderVals() { return {}; }
  }

  // ---------------------------------------------------------------- Laufzeit
  function mount(opts) {
    const tree = prep(parse(opts.template), false);
    const host = opts.host;
    const comp = opts.component;
    let vroot = { k: 'f', kids: [] };
    let queue = []; let cbs = []; let scheduled = false; let rendering = false; let chain = 0;
    const listeners = [];

    const rt = {
      // Wie im Entwurf: der neue Zustand gilt sofort (this.state ist direkt danach aktuell),
      // gezeichnet wird gebündelt kurz danach.
      enqueue(c, u, cb) { if (u) { queue.push(u); applyQueue(); } if (cb) cbs.push(cb); schedule(); },
      render: renderNow,
      onRender(f) { listeners.push(f); },
    };
    let lastDur = 0;
    function schedule() {
      if (scheduled) return; scheduled = true;
      chain++;
      // War das letzte Neuzeichnen teuer, kurz sammeln: viele Änderungen kurz hintereinander
      // (OBS-Ereignisse, Log-Zeilen, Ablauf eines Buttons) ergeben dann nur ein Neuzeichnen.
      if (lastDur > 40) setTimeout(flush, Math.min(250, Math.round(lastDur)));
      else if (chain > 25) setTimeout(flush, 0); else Promise.resolve().then(flush);
    }
    function flush() {
      scheduled = false;
      if (rendering) { schedule(); return; }
      renderNow();
      setTimeout(() => { if (!scheduled) chain = 0; }, 0);
    }
    function applyQueue() {
      if (!queue.length) return;
      const Q = queue; queue = [];
      let s = comp.state;
      for (const u of Q) {
        let p;
        try { p = typeof u === 'function' ? u(s, comp.props) : u; } catch (e) { console.error('[bl0kz] setState', e); continue; }
        if (p && typeof p === 'object') s = Object.assign({}, s, p);
      }
      comp.state = s;
    }
    function renderNow() {
      rendering = true;
      const t0 = performance.now(); let t1 = t0;
      try {
        applyQueue();
        let vals;
        try { vals = comp.renderVals() || {}; } catch (e) { console.error('[bl0kz] renderVals', e); rendering = false; return; }
        t1 = performance.now();
        applyQueue(); // falls renderVals selbst setState aufgerufen hat, im nächsten Durchlauf
        rt.vals = vals;
        const nv = build(tree, null, vals);
        patchKids(host, vroot.kids, nv.kids, null);
        vroot = nv;
      } finally { rendering = false; }
      const t2 = performance.now(); lastDur = t2 - t0;
      if (opts.onSlow && t2 - t0 > 150) { try { opts.onSlow(Math.round(t2 - t0), Math.round(t1 - t0)); } catch (e) {} }
      flushRefs();
      const C = cbs; cbs = [];
      for (const f of C) { try { f(); } catch (e) { console.error(e); } }
      for (const f of listeners) { try { f(comp.state); } catch (e) { console.error(e); } }
    }
    comp.__rt = rt;
    renderNow();
    return rt;
  }

  // Zusätzliche Ansicht (z. B. ein eigenes Fenster), die mit fertigen Werten gezeichnet wird
  function view(template, host, opts) {
    const tree = prep(parse(template), false);
    let vroot = { k: 'f', kids: [] };
    return {
      render(vals) {
        const nv = build(tree, null, vals || {});
        KEEP_FOCUS = !!(opts && opts.keepFocused);
        try { patchKids(host, vroot.kids, nv.kids, null); } finally { KEEP_FOCUS = false; }
        vroot = nv;
        flushRefs();
      },
      clear() { for (const c of vroot.kids) remove(c); vroot = { k: 'f', kids: [] }; flushRefs(); },
    };
  }

  // Einen <sc-for list="{{name}}">…</sc-for>-Abschnitt aus der Vorlage holen
  function section(T, listName, newName) {
    const i0 = T.indexOf('<sc-for list="{{' + listName + '}}"');
    if (i0 < 0) return '';
    let depth = 0; const re = /<sc-for\b|<\/sc-for>/g; re.lastIndex = i0; let m;
    while ((m = re.exec(T))) {
      if (m[0] === '</sc-for>') { depth--; if (depth === 0) return T.slice(i0, m.index + 9).replace('{{' + listName + '}}', '{{' + (newName || listName) + '}}'); }
      else depth++;
    }
    return '';
  }

  function sectionIf(T, name) {
    const i0 = T.indexOf('<sc-if value="{{' + name + '}}"');
    if (i0 < 0) return '';
    let depth = 0; const re = /<sc-if\b|<\/sc-if>/g; re.lastIndex = i0; let m;
    while ((m = re.exec(T))) {
      if (m[0] === '</sc-if>') { depth--; if (depth === 0) return T.slice(i0, m.index + 8); }
      else depth++;
    }
    return '';
  }

  // Helmet (<link>, <style>) in den <head> übernehmen
  function helmet(html) {
    const root = parse(html);
    for (const n of root.kids) {
      if (!n.tag) continue;
      const t = n.tag.toLowerCase();
      if (t === 'style') { const s = document.createElement('style'); s.textContent = window.blCss ? window.blCss.sheet(s, (n.kids[0] || {}).text || '') : (n.kids[0] || {}).text || ''; document.head.appendChild(s); }
      else if (t === 'link' || t === 'meta') { const el = document.createElement(t); n.attrs.forEach(([k, v]) => el.setAttribute(k, decode(v))); document.head.appendChild(el); }
    }
  }

  window.DCLogic = DCLogic;
  window.bl0kzDC = { mount: mount, view: view, section: section, sectionIf: sectionIf, helmet: helmet, parse: parse, _prep: prep, _build: build };
})();
