// Überträgt den Design-Entwurf (design/Main.dc.html) in die App (src/ui/).
// Aufruf: node tools/port.js
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const src = fs.readFileSync(path.join(root, 'design', 'Main.dc.html'), 'utf8');

const h0 = src.indexOf('<helmet>'), h1 = src.indexOf('</helmet>');
const x1 = src.indexOf('</x-dc>');
const s0 = src.indexOf('<script type="text/x-dc"');
const s1 = src.indexOf('>', s0) + 1, s2 = src.lastIndexOf('</script>');
if (h0 < 0 || h1 < 0 || x1 < 0 || s0 < 0) throw new Error('Entwurf hat nicht das erwartete Format');

// Hochgeladene Bilder aus dem Entwurf (/_blob/…) gibt es in der App nicht – hier eingebettet
const SPIN = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='20' viewBox='0 0 12 20'%3E%3Cpath d='M3 8l3-3 3 3M3 12l3 3 3-3' fill='none' stroke='%23c9c3ff' stroke-width='1.6' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E";
const CHEV = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath d='M2.5 4.5L6 8l3.5-3.5' fill='none' stroke='%23c9c3ff' stroke-width='1.6' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E";
// Google-Fonts-Links raus: die Schriften liegen in src/fonts (fonts.css)
const helmet = src.slice(h0 + 8, h1).replace(/<link[^>]*fonts\.(googleapis|gstatic)\.com[^>]*>\s*/g, '').replace('url(/_blob/0114bf67a4f5f6fb9f061090b38a2763)', 'url("' + SPIN + '")')
  .replace('url(/_blob/d6bd21d17ff87470c775980e24e3a985)', 'url("' + CHEV + '")');
// Versionsnummer kommt in der App aus Cargo.toml
const template = src.slice(h1 + 9, x1).replace(/\[VERSION\]/g, '{{appVersion}}');
if (/\/_blob\//.test(helmet + template)) console.warn('Achtung: weitere /_blob/-Verweise im Entwurf');
let script = src.slice(s1, s2).replace(/'\[VERSION\]/g, "(window.BL0KZ_VERSION || '') + '");
const propsAttr = (src.slice(s0, s1).match(/data-props='([^']*)'/) || [])[1] || '{}';
const propDefs = JSON.parse(propsAttr);
const defaults = {};
Object.keys(propDefs).forEach((k) => { if (k[0] !== '$' && 'default' in propDefs[k]) defaults[k] = propDefs[k].default; });

const out = path.join(root, 'src', 'ui');
fs.mkdirSync(out, { recursive: true });
const hdr = '/* Automatisch erzeugt aus design/Main.dc.html mit tools/port.js – nicht von Hand ändern. */\n';
fs.writeFileSync(path.join(out, 'template.js'), hdr + 'window.BL0KZ_TEMPLATE = ' + JSON.stringify(template) + ';\nwindow.BL0KZ_HELMET = ' + JSON.stringify(helmet) + ';\nwindow.BL0KZ_PROPS = ' + JSON.stringify(defaults) + ';\n');
fs.writeFileSync(path.join(out, 'component.js'), hdr + script.trim() + '\nwindow.Component = Component;\n');
console.log('ok: template', template.length, 'Zeichen, component', script.length, 'Zeichen');

// Changelog für die App mit erzeugen
require('./changelog.js');

// SAMMI-Prüfdaten (src/sammi/*.json) als Skript für die App bereitstellen
const sd = path.join(root, 'src', 'sammi');
const rd = (f) => JSON.stringify(JSON.parse(fs.readFileSync(path.join(sd, f), 'utf8')));
fs.writeFileSync(path.join(sd, 'daten.js'), hdr + 'window.SAMMI_KATALOG = ' + rd('befehle.json') + ';\nwindow.SAMMI_ZUORDNUNG = ' + rd('zuordnung.json') + ';\n');
console.log('ok: sammi/daten.js');
