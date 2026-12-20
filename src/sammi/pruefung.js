// SAMMI-Prüfung: vergleicht jeden SAMMI-Befehl aus befehle.json (gezählt in echten Decks)
// mit den bl0kz-Blöcken (B) über die Übersetzungstabelle zuordnung.json.
// Rein rechnerisch, ohne Oberfläche – läuft in Node und später auch in der App (Event Log „SAMMI-Import“).
//
// Aufruf (Node):  node src/sammi/pruefung.js <blocks.json> [--csv datei.csv]
//   blocks.json = Liste aller bl0kz-Blöcke: { "obs.scene": { fields: [{key:"scene"}, …] }, … }
//
// Status je Befehl:
//   passt        Block und alle benutzten Felder sind vorhanden
//   teilweise    Block da, aber Felder oder Funktionen fehlen (steht in „Probleme“)
//   fehlt        kein passender bl0kz-Block
//   platzhalter  Extension-Befehl (cmd 0): wird ein markierter Platzhalter-Block
//   unbekannt    Befehlsnummer noch nicht entschlüsselt
// „vermutet“ = die Zuordnung ist noch nicht an einem echten Button bestätigt.

const IGNORIERT = new Set(['async', 'response', 'visible']); // gelten für alle Befehle

function feldAbbildung(felder, name) {
  if (!felder) return undefined;
  if (Object.prototype.hasOwnProperty.call(felder, name)) return felder[name];
  const m = /^([bv])(\d+)$/.exec(name);
  if (!m) return undefined;
  const n = parseInt(m[2], 10);
  for (const k of Object.keys(felder)) {
    const r = /^([bv])(\d+)\.\.[bv]?(\d+)$/.exec(k);
    if (r && r[1] === m[1] && n >= parseInt(r[2], 10) && n <= parseInt(r[3], 10)) return felder[k];
  }
  return undefined;
}

function pruefe(B, katalog, zuordnung) {
  const zeilen = [];
  Object.keys(katalog.befehle).forEach((id) => {
    const k = katalog.befehle[id];
    const z = zuordnung[id];
    const zeile = { id: id, anzahl: k.anzahl, buttons: k.buttons, name: z ? z.name : '(noch nicht entschlüsselt)', block: z && z.block || '', status: '', vermutet: !!(z && z.vermutet), probleme: [], hinweis: z && z.hinweis || '' };
    if (!z) { zeile.status = 'unbekannt'; zeilen.push(zeile); return; }
    if (z.platzhalter) { zeile.status = 'platzhalter'; zeilen.push(zeile); return; }
    if (z.eigenschaft) { zeile.status = 'passt'; zeile.hinweis = z.eigenschaft; zeilen.push(zeile); return; }
    if (!z.block) { zeile.status = 'fehlt'; zeile.probleme.push(z.hinweis || 'kein passender Block'); zeilen.push(zeile); return; }
    const d = B[z.block];
    if (!d) { zeile.status = 'fehlt'; zeile.probleme.push('Block „' + z.block + '“ gibt es in bl0kz nicht'); zeilen.push(zeile); return; }
    const keys = new Set((d.fields || []).map((f) => f.key));
    Object.keys(k.felder).forEach((f) => {
      if (IGNORIERT.has(f)) return;
      const ab = feldAbbildung(z.felder, f);
      if (ab === undefined) { zeile.probleme.push('Feld ' + f + ' nicht zugeordnet (' + k.felder[f] + '×)'); return; }
      if (ab === '-') return;
      if (ab.indexOf('FEHLT: ') === 0) { const t = ab.slice(7); if (zeile.probleme.indexOf(t) < 0) zeile.probleme.push(t); return; }
      if (!keys.has(ab)) zeile.probleme.push('Feld „' + ab + '“ fehlt im Block ' + z.block + ' (für ' + f + ')');
    });
    if (z.teilweise) zeile.probleme.push(z.teilweise);
    zeile.status = zeile.probleme.length ? 'teilweise' : 'passt';
    zeilen.push(zeile);
  });
  zeilen.sort((a, b) => b.anzahl - a.anzahl);
  const sum = { gesamt: 0 }; const cnt = {};
  zeilen.forEach((r) => { sum.gesamt += r.anzahl; sum[r.status] = (sum[r.status] || 0) + r.anzahl; cnt[r.status] = (cnt[r.status] || 0) + 1; if (r.vermutet) sum.vermutet = (sum.vermutet || 0) + r.anzahl; });
  return { zeilen: zeilen, summe: sum, arten: cnt, extensions: katalog.extensions || [] };
}

function bericht(e) {
  const s = e.summe, p = (n) => (100 * (n || 0) / s.gesamt).toFixed(1).replace('.', ',') + ' %';
  const L = [];
  L.push('SAMMI-Prüfung: ' + s.gesamt + ' Befehle aus den Decks, ' + e.zeilen.length + ' verschiedene Befehlsnummern');
  ['passt', 'teilweise', 'fehlt', 'platzhalter', 'unbekannt'].forEach((st) => L.push('  ' + st.padEnd(12) + String(s[st] || 0).padStart(6) + ' Befehle (' + p(s[st]) + ') in ' + (e.arten[st] || 0) + ' Nummern'));
  L.push('  davon noch nicht an echten Buttons bestätigt („vermutet“): ' + (s.vermutet || 0) + ' Befehle (' + p(s.vermutet) + ')');
  L.push('');
  e.zeilen.forEach((r) => {
    L.push(String(r.id).padStart(4) + ' ×' + String(r.anzahl).padEnd(5) + ' ' + r.status.padEnd(11) + (r.vermutet ? ' (vermutet) ' : ' ') + r.name + (r.block ? '  → ' + r.block : ''));
    r.probleme.forEach((x) => L.push('        – ' + x));
  });
  return L.join('\n');
}

function csv(e) {
  const q = (t) => '"' + String(t == null ? '' : t).replace(/"/g, '""') + '"';
  const out = [['Nummer', 'Anzahl', 'in Buttons', 'Name', 'Status', 'vermutet', 'bl0kz-Block', 'Probleme / Hinweis'].join(';')];
  e.zeilen.forEach((r) => out.push([r.id, r.anzahl, r.buttons, q(r.name), r.status, r.vermutet ? 'ja' : '', r.block, q(r.probleme.concat(r.hinweis ? ['Hinweis: ' + r.hinweis] : []).join(' | '))].join(';')));
  return '\ufeff' + out.join('\n');
}

if (typeof module !== 'undefined' && module.exports) module.exports = { pruefe, bericht, csv };
if (typeof window !== 'undefined') window.SammiPruefung = { pruefe, bericht, csv };

if (typeof require !== 'undefined' && typeof module !== 'undefined' && require.main === module) {
  const fs = require('fs'), path = require('path');
  const a = process.argv.slice(2);
  if (!a[0]) { console.error('Aufruf: node src/sammi/pruefung.js <blocks.json> [--csv datei.csv]'); process.exit(1); }
  const B = JSON.parse(fs.readFileSync(a[0], 'utf8'));
  const katalog = JSON.parse(fs.readFileSync(path.join(__dirname, 'befehle.json'), 'utf8'));
  const zuordnung = JSON.parse(fs.readFileSync(path.join(__dirname, 'zuordnung.json'), 'utf8'));
  const e = pruefe(B, katalog, zuordnung);
  const i = a.indexOf('--csv');
  if (i >= 0 && a[i + 1]) fs.writeFileSync(a[i + 1], csv(e), 'utf8');
  console.log(bericht(e));
}
