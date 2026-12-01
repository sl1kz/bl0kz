// Gemeinsamer Code der Eigenschaften-Fenster (Property Inspector) des bl0kz-Plugins
/* global WebSocket */
const PI = { ws: null, uuid: '', action: '', s: {}, list: null, vars: {}, onList: null, onVars: null, onSettings: null };
function connectElgatoStreamDeckSocket(port, uuid, registerEvent, info, actionInfo) { // von der Stream-Deck-App aufgerufen
  PI.uuid = uuid; let ai = {}; try { ai = JSON.parse(actionInfo); } catch (e) { /* leer */ }
  PI.action = ai.action || ''; PI.s = (ai.payload && ai.payload.settings) || {};
  PI.ws = new WebSocket('ws://127.0.0.1:' + port);
  PI.ws.onopen = () => { PI.ws.send(JSON.stringify({ event: registerEvent, uuid: uuid })); if (PI.onSettings) PI.onSettings(PI.s); piLoad(); };
  PI.ws.onmessage = (ev) => { let m; try { m = JSON.parse(ev.data); } catch (e) { return; } const p = m.payload || {};
    if (m.event === 'didReceiveSettings') { PI.s = p.settings || {}; if (PI.onSettings) PI.onSettings(PI.s); }
    if (m.event === 'sendToPropertyInspector') {
      if (p.re === 'list') { status(p.ok, p.ok ? 'Verbunden mit bl0kz' : p.err); if (p.ok) { PI.list = p.list; if (PI.onList) PI.onList(p.list); } }
      if (p.re === 'vars') { if (p.ok) { PI.vars[p.b] = p.vars; if (PI.onVars) PI.onVars(p.b, p.vars); } else status(false, p.err); }
    } };
}
function toPlugin(payload) { if (PI.ws && PI.ws.readyState === 1) PI.ws.send(JSON.stringify({ event: 'sendToPlugin', action: PI.action, context: PI.uuid, payload: payload })); }
function piLoad() { status(null, 'Verbinde mit bl0kz …'); toPlugin({ req: 'list' }); }
function piVars(b) { toPlugin({ req: 'vars', b: b || 'global' }); }
function save(patch) { PI.s = Object.assign({}, PI.s, patch); if (PI.ws && PI.ws.readyState === 1) PI.ws.send(JSON.stringify({ event: 'setSettings', context: PI.uuid, payload: PI.s })); }
function status(ok, txt) { const el = document.getElementById('status'); if (!el) return; el.className = 'status ' + (ok === true ? 'ok' : ok === false ? 'err' : ''); el.querySelector('.stxt').textContent = txt || ''; }
const $ = (id) => document.getElementById(id);
function opt(sel, value, text, group) { const o = document.createElement('option'); o.value = value; o.textContent = text; (group || sel).appendChild(o); return o; }
function fillButtons(sel, list, cur, filter, emptyTxt) {
  sel.innerHTML = ''; opt(sel, '', emptyTxt || '– Button wählen –'); let found = !cur;
  ((list && list.decks) || []).forEach((d) => { const bs = (d.buttons || []).filter(filter || (() => true)); if (!bs.length) return; const g = document.createElement('optgroup'); g.label = d.name || 'Deck'; sel.appendChild(g); bs.forEach((b) => { opt(sel, b.id, (b.label || 'Button') + ' · ' + b.id, g); if (b.id === cur) found = true; }); });
  if (!found) opt(sel, cur, cur + ' (nicht gefunden)');
  sel.value = cur || '';
}
function fillVarSources(sel, list, cur) {
  sel.innerHTML = ''; opt(sel, 'global', 'Globale Variablen'); let found = !cur || cur === 'global';
  ((list && list.decks) || []).forEach((d) => { const g = document.createElement('optgroup'); g.label = 'Button-Variablen · ' + (d.name || 'Deck'); let n = 0; (d.buttons || []).forEach((b) => { opt(sel, b.id, (b.label || 'Button') + ' · ' + b.id, g); n++; if (b.id === cur) found = true; }); if (n) sel.appendChild(g); });
  if (!found) opt(sel, cur, cur + ' (nicht gefunden)');
  sel.value = cur || 'global';
}
function fillVars(sel, vars, cur) {
  sel.innerHTML = ''; opt(sel, '', vars && vars.length ? '– Variable wählen –' : '(keine Variablen)'); let found = !cur;
  (vars || []).forEach((v) => { const val = String(v.value == null ? '' : v.value); opt(sel, v.name, v.name + (val ? '  =  ' + (val.length > 24 ? val.slice(0, 24) + '…' : val) : '')); if (v.name === cur) found = true; });
  if (!found) opt(sel, cur, cur + ' (gibt es gerade nicht)');
  sel.value = cur || '';
}
function findBtn(id) { let r = null; ((PI.list && PI.list.decks) || []).forEach((d) => (d.buttons || []).forEach((b) => { if (b.id === id) r = b; })); return r; }
