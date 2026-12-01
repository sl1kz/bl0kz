// Packt das Stream-Deck-Plugin (streamdeck/app.bl0kz.streamdeck.sdPlugin) zur Datei bl0kz.streamDeckPlugin
// (ein ZIP mit dem .sdPlugin-Ordner darin). Legt sie in dist-ext/ (für das Release) und in src/streamdeck/
// (damit bl0kz sie über „Plugin installieren“ öffnen kann).
// Aufruf: node tools/build-sd.js
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const NAME = 'app.bl0kz.streamdeck.sdPlugin';
const dir = path.join(root, 'streamdeck', NAME);

const T = new Uint32Array(256).map((_, n) => { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; return c >>> 0; });
const crc32 = (b) => { let c = 0xffffffff; for (let i = 0; i < b.length; i++) c = T[(c ^ b[i]) & 0xff] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; };

function files(d, rel) {
  let out = [];
  for (const n of fs.readdirSync(d).sort()) {
    const p = path.join(d, n); const r = rel ? rel + '/' + n : n;
    if (fs.statSync(p).isDirectory()) out = out.concat(files(p, r)); else out.push({ p: p, r: r });
  }
  return out;
}

// Plugin prüfen: Manifest lesbar, Code lädt, alle Bild- und Seitenpfade vorhanden
const man = JSON.parse(fs.readFileSync(path.join(dir, 'manifest.json'), 'utf8'));
new Function(fs.readFileSync(path.join(dir, 'bin', 'plugin.js'), 'utf8').replace(/^'use strict';/m, ''));
const need = [man.CodePath, man.Icon + '.png', man.CategoryIcon + '.png'];
(man.Actions || []).forEach((a) => { need.push(a.Icon + '.png'); if (a.PropertyInspectorPath) need.push(a.PropertyInspectorPath); (a.States || []).forEach((s) => need.push(s.Image + '.png')); });
need.forEach((f) => { if (!fs.existsSync(path.join(dir, f))) throw new Error('Fehlt im Plugin: ' + f); });

const local = []; const central = []; let off = 0;
const d0 = new Date(); const dt = ((d0.getFullYear() - 1980) << 25) | ((d0.getMonth() + 1) << 21) | (d0.getDate() << 16) | (d0.getHours() << 11) | (d0.getMinutes() << 5) | (d0.getSeconds() >> 1);
for (const f of files(dir, NAME)) {
  const data = fs.readFileSync(f.p); const name = Buffer.from(f.r, 'utf8'); const crc = crc32(data);
  const h = Buffer.alloc(30); h.writeUInt32LE(0x04034b50, 0); h.writeUInt16LE(20, 4); h.writeUInt16LE(0x0800, 6); h.writeUInt16LE(0, 8); h.writeUInt32LE(dt >>> 0, 10); h.writeUInt32LE(crc, 14); h.writeUInt32LE(data.length, 18); h.writeUInt32LE(data.length, 22); h.writeUInt16LE(name.length, 26); h.writeUInt16LE(0, 28);
  local.push(h, name, data);
  const c = Buffer.alloc(46); c.writeUInt32LE(0x02014b50, 0); c.writeUInt16LE(20, 4); c.writeUInt16LE(20, 6); c.writeUInt16LE(0x0800, 8); c.writeUInt16LE(0, 10); c.writeUInt32LE(dt >>> 0, 12); c.writeUInt32LE(crc, 16); c.writeUInt32LE(data.length, 20); c.writeUInt32LE(data.length, 24); c.writeUInt16LE(name.length, 28); c.writeUInt32LE(off, 42);
  central.push(c, name);
  off += 30 + name.length + data.length;
}
const cd = Buffer.concat(central);
const end = Buffer.alloc(22); end.writeUInt32LE(0x06054b50, 0); const n = central.length / 2; end.writeUInt16LE(n, 8); end.writeUInt16LE(n, 10); end.writeUInt32LE(cd.length, 12); end.writeUInt32LE(off, 16);
const zip = Buffer.concat(local.concat([cd, end]));
for (const out of [path.join(root, 'dist-ext'), path.join(root, 'src', 'streamdeck')]) {
  fs.mkdirSync(out, { recursive: true });
  fs.writeFileSync(path.join(out, 'bl0kz.streamDeckPlugin'), zip);
}
console.log('ok: bl0kz.streamDeckPlugin (' + n + ' Dateien, ' + Math.round(zip.length / 1024) + ' KB, Version ' + man.Version + ')');
