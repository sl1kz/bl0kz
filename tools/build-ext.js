// Packt eine Extension aus extensions/<name>/ (manifest.json + main.js) zur Datei <name>-<version>.bl0k (z. B. spotify-1.2.0.bl0k)
// Aufruf: node tools/build-ext.js spotify  [Zielordner, Standard: dist-ext]
const fs = require('fs');
const path = require('path');
const name = process.argv[2];
if (!name) { console.error('Aufruf: node tools/build-ext.js <name> [zielordner]'); process.exit(1); }
const dir = path.join(__dirname, '..', 'extensions', name);
const out = process.argv[3] || path.join(__dirname, '..', 'dist-ext');
const m = JSON.parse(fs.readFileSync(path.join(dir, 'manifest.json'), 'utf8'));
const code = fs.readFileSync(path.join(dir, 'main.js'), 'utf8');
new Function(code); // Syntax prüfen
const blocks = Object.keys(m.blocks || {});
for (const t of blocks) { if (!t.startsWith(m.extension.id + '.')) throw new Error('Block ' + t + ' muss mit „' + m.extension.id + '.“ beginnen'); }
const data = Object.assign({}, m, { exportedAt: new Date().toISOString(), code: code, decks: [] });
fs.mkdirSync(out, { recursive: true });
const ver = String((m.extension && m.extension.version) || '').replace(/[^0-9A-Za-z.-]/g, '');
const file = path.join(out, name + (ver ? '-' + ver : '') + '.bl0k');
fs.writeFileSync(file, JSON.stringify(data, null, 2));
console.log('ok: ' + file + ' (' + blocks.length + ' Blöcke, ' + (m.settings || []).length + ' Einstellungen)');
