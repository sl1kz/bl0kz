// Liest CHANGELOG.md.
//   node tools/changelog.js js          -> src/changelog.js (für die App)
//   node tools/changelog.js notes <N>   -> Text für das GitHub-Release der Version 0.1.N
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const md = fs.readFileSync(path.join(root, 'CHANGELOG.md'), 'utf8');
const entries = [];
let cur = null;
md.split(/\r?\n/).forEach((line) => {
  const h = /^##\s+(?:Build\s+|Version\s+0\.1\.)(\d+)\s*(?:[–-]\s*(.+))?$/.exec(line);
  if (h) { cur = { build: Number(h[1]), title: '0.1.' + h[1], date: (h[2] || '').trim(), items: [] }; entries.push(cur); return; }
  const it = /^\s*[-*]\s+(.+)$/.exec(line);
  if (it && cur) cur.items.push(it[1].trim());
});
const mode = process.argv[2] || 'js';
if (mode === 'js') {
  fs.writeFileSync(path.join(root, 'src', 'changelog.js'), '/* Automatisch erzeugt aus CHANGELOG.md mit tools/changelog.js – nicht von Hand ändern. */\nwindow.BL0KZ_CHANGELOG = ' + JSON.stringify(entries, null, 1) + ';\n');
  console.log('ok: changelog', entries.length, 'Einträge');
} else if (mode === 'notes') {
  const n = Number(process.argv[3]);
  const e = entries.find((x) => x.build === n);
  process.stdout.write((e ? e.items.map((x) => '- ' + x).join('\n') : '- Keine Einträge im Changelog') + '\n');
}
