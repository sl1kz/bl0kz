/* SAMMI-Import: übersetzt SAMMI-Buttons (command_list …) in bl0kz-Buttons.
 *
 * Reine Übersetzung ohne Oberfläche. Die App übergibt in ctx:
 *   ctx.Z   = Zuordnung (window.SAMMI_ZUORDNUNG)
 *   ctx.B   = Block-Definitionen von bl0kz (this.B)
 *   ctx.mk  = (typ, werte) => neuer Block (this.mk)
 *   ctx.uid = () => neue Nummer für Ids
 *
 * Regeln:
 *  - Alle Werte (auch Schlüssel/Tokens von Extensions) werden in den Button übernommen, damit er läuft.
 *  - Das BERICHT-Objekt (und damit das Log) enthält NIE Werte: nur Befehlsnummern, Feldnamen und Feldarten.
 *  - Alles, was sich nicht sauber übersetzen lässt, wird ein ausgeschalteter Platzhalter-Block mit den Originaldaten.
 */
(function (root) {
  'use strict';

  const NAME_OK = /^[\w .-]{1,30}$/; // darf im Log im Klartext stehen (Eigenschaftsnamen u. ä.)

  // SAMMI-Zahlenwerte → bl0kz-Auswahl. Alles hier ist aus Messungen/Katalog geschätzt und wird im Bericht als „vermutet“ geführt.
  const ZEIT = { '0': 'Sekunden', '1': 'Minuten', '2': 'Stunden', '3': 'Tage', '4': 'Monate', '5': 'Jahre' };
  const WERTE = {
    'obs.source': { state: { '0': 'Ausblenden', '1': 'Einblenden' } },
    'obs.filter': { state: { '0': 'Ausschalten', '1': 'Einschalten' } },
    'obs.mute': { state: { '0': 'Ton an', '1': 'Stumm' } },
    'obs.mAlpha': { ease: { '0': 'Linear', '1': 'Ease In', '2': 'Ease Out', '3': 'Ease In-Out' } },
    'obs.mFilter': { ease: { '0': 'Linear', '1': 'Ease In', '2': 'Ease Out', '3': 'Ease In-Out' } },
    'obs.mPos': { ease: { '0': 'Linear', '1': 'Ease In', '2': 'Ease Out', '3': 'Ease In-Out' } },
    'obs.mVol': { unit: { '0': '%', '1': 'dB' }, ease: { '0': 'Linear', '1': 'Ease In', '2': 'Ease Out', '3': 'Ease In-Out' } },
    'tw.announce': { color: { '0': 'primary', '1': 'blue', '2': 'green', '3': 'orange', '4': 'purple' } },
    'dt.math': { op: { '0': '+', '1': '-' }, unit: ZEIT },
    'dt.diff': { unit: ZEIT }, // SAMMI: erstes minus zweites Datum – darum sind Datum 1/2 in der Zuordnung vertauscht
    'dt.duration': { op: { '0': '+', '1': '-' }, unit: ZEIT, unit2: ZEIT, outFmt: ZEIT },
    'btn.deckStatus': { mode: { Enable: 'Aktivieren', Disable: 'Deaktivieren', Toggle: 'Umschalten' } },
    'data.setString': { rel: { '0': 'Ersetzen', '1': 'Anhängen' } },
    'num.random': { float: { '0': 'Nein', '1': 'Ja' } },
    'str.pos': { ci: { '0': 'Nein', '1': 'Ja' } },
    'str.count': { ci: { '0': 'Nein', '1': 'Ja' } },
    'str.replace': { ci: { '0': 'Nein', '1': 'Ja' } },
    'tw.userInfo': { what: { '0': 'ID' } },
  };

  const STRUKTUR = { '4': 'gruppe', '5': 'gruppe', '6': 'gruppe', '7': 'if', '9': 'laenge', '24': 'laenge', '26': 'laenge', '8': 'laenge' };

  const str = (v) => (v == null ? '' : typeof v === 'number' ? (Number.isFinite(v) && Math.abs(v - Math.round(v)) < 1e-9 ? String(Math.round(v)) : String(v)) : String(v));
  const leer = (v) => v == null || str(v).trim() === '';
  const num = (v) => { const n = parseFloat(v); return Number.isFinite(n) ? n : 0; };
  const art = (v) => (leer(v) ? 'leer' : typeof v === 'number' || /^-?\d+(\.\d+)?$/.test(str(v).trim()) ? 'Zahl' : typeof v === 'object' ? 'Objekt' : 'Text');
  const slug = (s) => str(s).toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '').slice(0, 40) || 'x';

  // SAMMI/GameMaker-Farben: Dezimalzahl = Blau·65536 + Grün·256 + Rot
  function farbe(v) {
    const n = Math.round(num(v)); if (!n && n !== 0) return '';
    const r = n & 255, g = (n >> 8) & 255, b = (n >> 16) & 255;
    const h = (x) => ('0' + x.toString(16)).slice(-2);
    return '#' + h(r) + h(g) + h(b);
  }

  // Weitere Bedingungen bei Wenn/Stoppen/Schleife-verlassen: Dreiergruppen b3/b4/b5 … – nur echte, wenn links oder rechts etwas steht (der Operator allein ist nur der Standardwert)
  function weitere(c) { return Math.max(0, Math.min(5, Math.round(num(c.v2) || 1) - 1)); }
  // v2 = Anzahl aktiver Bedingungen, v4, v5 … = Verknüpfung (1 = UND, 2 = ODER). Dahinter stehen oft noch alte, nicht mehr aktive Reste.
  function bedingungen(c, w) { const n = weitere(c); if (!n) return; w.cn = str(n + 1); for (let i = 1; i <= n; i++) { w['j' + (i + 1)] = num(c['v' + (3 + i)]) === 2 ? 'ODER' : 'UND'; w['a' + (i + 1)] = str(c['b' + 3 * i]); w['op' + (i + 1)] = str(c['b' + (3 * i + 1)]) || '=='; w['b' + (i + 1)] = str(c['b' + (3 * i + 2)]); } }

  // SAMMI speichert keine Textfarbe: auf hellen Buttons dunkler Text, sonst weiß
  function textfarbe(h) { const n = parseInt(String(h).slice(1), 16); return (0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) >= 150 ? '#111111' : '#ffffff'; }

  function inRange(key, spec) { // spec "b3..b59" oder "v2..v22"
    const m = /^([bv])(\d+)\.\.[bv]?(\d+)$/.exec(spec); if (!m) return false;
    const k = /^([bv])(\d+)$/.exec(key); if (!k || k[1] !== m[1]) return false;
    return +k[2] >= +m[2] && +k[2] <= +m[3];
  }

  // Alle Felder eines Befehls (außer den allgemeinen) – für Platzhalter und für Feldlisten im Bericht
  const ALLGEMEIN = { cmd: 1, obsid: 1, pos: 1, vis: 1, ms: 1, sel: 1, dis: 1, xpan: 1, comment_color: 1, response: 1 };
  function eigeneFelder(c) { const o = {}; Object.keys(c).forEach((k) => { if (!ALLGEMEIN[k]) o[k] = c[k]; }); return o; }
  function feldListe(c) { return Object.keys(eigeneFelder(c)).filter((k) => !leer(c[k]) && !(typeof c[k] === 'number' && c[k] === 0)).map((k) => k + ':' + art(c[k])).join(', '); }

  // Variablen auf ein bestimmtes OBS: global.Main.current_scene → obs.Main.current_scene (der Name wird später durch das gewählte OBS ersetzt)
  const OBSV = 'connected|current_scene|previous_scene|preview_scene|studio_mode|streaming|recording|replay_buffer|virtual_cam|stream_uptime|profile|scene_collection|transition|cpu|fps|render_lag|dropped_frames|bitrate|obs_websocket_version|obs_version';
  const rx = (x) => String(x).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  // Alle OBS-Namen in SAMMI-Buttons zählen (Feld „OBS“ und Variablen global.<Name>.…)
  function obsNamen(buttons) {
    const n = {}; const add = (k, w) => { if (!k || /[$/{}]/.test(k)) return; n[k] = n[k] || { bloecke: 0, variablen: 0 }; n[k][w]++; };
    const R = new RegExp('global\\.([A-Za-z0-9_][A-Za-z0-9_ -]*?)\\.(?:' + OBSV + ')(?![A-Za-z0-9_])', 'g');
    buttons.forEach((b) => (b.command_list || []).forEach((c) => { if (!c) return; Object.keys(c).forEach((k) => { if (typeof c[k] === 'string' && c[k].indexOf('global.') >= 0) { let m; R.lastIndex = 0; while ((m = R.exec(c[k]))) add(m[1], 'variablen'); } }); const nr = str(c.cmd); const z = (root.SAMMI_ZUORDNUNG || {})[nr]; if (!root.SAMMI_ZUORDNUNG || (z && /^obs\./.test(z.block || '')) || (z && !z.block && nr === '1')) add(str(c.obsid), 'bloecke'); }));
    return Object.keys(n).map((k) => ({ name: k, bloecke: n[k].bloecke, variablen: n[k].variablen })).sort((a, b) => (b.bloecke + b.variablen) - (a.bloecke + a.variablen));
  }
  // map: { SAMMI-Name: { name: 'S-PC', slug: 'S_PC' } }
  function obsText(t, map) { let o = String(t); if (o.indexOf('global.') < 0) return o; Object.keys(map || {}).forEach((k) => { o = o.replace(new RegExp('global\\.' + rx(k) + '\\.(?=(?:' + OBSV + ')(?![A-Za-z0-9_]))', 'g'), 'obs.' + map[k].slug + '.'); }); return o; }

  // SAMMI „Twitch Chat Message“ → Text + Ort der Nachricht
  function chatOrt(msg) {
    const t = str(msg).trim(); const a = /^\*\s+/.test(t), e = /\s+\*$/.test(t); const kern = t.replace(/^\*\s+/, '').replace(/\s+\*$/, '').trim();
    if (!kern || kern.indexOf('*') >= 0) return { msg: t, loc: 'Muster mit *' };
    return { msg: kern, loc: a && e ? 'Irgendwo in der Nachricht' : e ? 'Am Anfang der Nachricht' : a ? 'Am Ende der Nachricht' : 'Exakte Nachricht' };
  }

  // SAMMI-Liste: Vorheriges Deck, Nächstes Deck, dann die eigenen Decks (gespeichert als ID + Name)
  function deckZiel(id, name, ctx) { for (const x of [id, name]) { if (/^(next deck|nächstes deck)$/i.test(x.trim())) return 'Nächstes Deck'; if (/^(previous deck|vorheriges deck)$/i.test(x.trim())) return 'Vorheriges Deck'; } return (ctx.deckNamen || {})[id] || name || id; }

  function uebersetzeButton(sb, ctx) {
    const OM = ctx.obsMap || {}; const T = (v) => obsText(v, OM);
    const Z = ctx.Z || {}, B = ctx.B || {};
    const rep = { name: str(sb.text).replace(/\s+/g, ' ').trim() || str(sb.button_id) || 'Button', id: str(sb.button_id), stat: { gesamt: 0, passt: 0, teilweise: 0, fehlt: 0, platzhalter: 0, unbekannt: 0 }, zeilen: [], vermutet: {}, geheimnisse: 0 };
    const blocks = [];
    const cl = (Array.isArray(sb.command_list) ? sb.command_list : []).filter((c) => c && c.cmd !== undefined && c.cmd !== null).map((c) => { const o = {}; Object.keys(c).forEach((k) => { o[k] = typeof c[k] === 'string' ? T(c[k]) : c[k]; }); return o; });
    if (cl.length && cl.every((c) => c && typeof c.pos === 'number')) cl.sort((a, b) => a.pos - b.pos);
    const Zeile = (c, text) => { rep.zeilen.push('Befehl ' + str(c.cmd) + ' an Stelle ' + str(c.pos) + (Z[str(c.cmd)] ? ' „' + Z[str(c.cmd)].name + '“' : '') + ': ' + text); };

    function platzhalter(c, typ, titel, grund, stat) {
      const werte = {}; const o = eigeneFelder(c);
      Object.keys(o).forEach((k) => { werte[k] = o[k]; });
      werte.sammiBefehl = str(c.cmd);
      const b = ctx.mk(typ, werte);
      b.title = titel; b.active = false; b.delay = !leer(c.ms) && num(c.ms) > 0 ? str(c.ms) : '0';
      rep.stat[stat]++;
      Zeile(c, grund + ' – Felder: ' + (feldListe(c) || 'keine'));
      return b;
    }

    // Übersetzt cl[i] (ein Befehl) und hängt Block(s) an. Gibt die nächste Position zurück.
    function befehl(i, ende, parent, branch) {
      const c = cl[i]; const id = str(c.cmd); const m = Z[id]; rep.stat.gesamt++;
      const delay = !leer(c.ms) && num(c.ms) > 0 ? str(c.ms) : '0';
      const aus = num(c.dis) === 1 || c.dis === true;
      const pos = (b) => { b.parent = parent || null; if (branch) b.branch = branch; b.delay = b.delay && b.delay !== '0' ? b.delay : delay; if (aus) b.active = false; return b; };
      const kinder = (von, n) => Math.max(0, Math.min(n, ende - von));

      // ---- Extension-Befehl (Felder heißen hier nicht b0/v0, sondern frei) ----
      if (id === '0') {
        const titel = 'Extension fehlt: ' + str(c.ext) + (c.extcmd ? ' – ' + str(c.extcmd) : '');
        const geh = Object.keys(c).filter((k) => /oauth|token|secret|apikey|api_key|pass|auth|aws|^key$/i.test(k) && !leer(c[k])).length; rep.geheimnisse += geh;
        const b = platzhalter(c, 'sammi.ext_' + slug(str(c.ext) + '_' + str(c.extcmd)), titel, 'Extension „' + (NAME_OK.test(str(c.ext)) ? str(c.ext) : '?') + '“ Befehl „' + (/^[\w .+\-/()]{1,40}$/.test(str(c.extcmd)) ? str(c.extcmd) : '?') + '“' + (geh ? ' (' + geh + ' Geheimnis-Feld' + (geh > 1 ? 'er' : '') + ' mit übernommen, Werte nicht im Log)' : ''), 'platzhalter');
        blocks.push(pos(b)); b.active = false; return i + 1;
      }
      // ---- Gruppen / Kommentare ----
      if (STRUKTUR[id] === 'gruppe') {
        const n = kinder(i + 1, Math.round(num(c.v0)));
        const g = ctx.mk('core.group', {}); g.title = str(c.b0) || 'Kategorie'; const fc = farbe(c.comment_color); if (fc && num(c.comment_color) > 0) g.color = fc;
        blocks.push(pos(g)); rep.stat.passt++;
        let j = i + 1; const stop = i + 1 + n; while (j < stop) j = befehl(j, stop, g.id, null);
        return stop;
      }
      // ---- Wenn ----
      if (id === '7') {
        const nT = kinder(i + 1, Math.round(num(c.v0))), nE = kinder(i + 1 + nT, Math.round(num(c.v1)));
        const w = { a: str(c.b0), op: leer(c.b1) ? '>' : str(c.b1), b: str(c.b2) };
        bedingungen(c, w); const b = ctx.mk('core.if', w); blocks.push(pos(b)); rep.stat.passt++;
        let j = i + 1; const sT = i + 1 + nT, sE = sT + nE;
        while (j < sT) j = befehl(j, sT, b.id, 'then');
        while (j < sE) j = befehl(j, sE, b.id, 'else');
        return sE;
      }
      // ---- Schleife / Switch / Fall / Intervall ----
      if (STRUKTUR[id] === 'laenge') {
        const typ = m && m.block; const n = kinder(i + 1, Math.round(num(c.v0)));
        if (!typ || !B[typ]) { rep.stat.gesamt--; return befehlPlatzhalter(i, parent, branch, delay, aus); }
        const w = {}; Object.keys(m.felder || {}).forEach((sf) => { const bf = m.felder[sf]; if (bf && bf !== '-' && !/^FEHLT/.test(bf) && !/\.\./.test(sf)) w[bf] = str(c[sf]); });
        const b = ctx.mk(typ, w); blocks.push(pos(b));
        let teil = id === '26' && num(c.v2) > 1; if (id !== '26') Object.keys(m.felder || {}).forEach((sf) => { if (/^FEHLT/.test(m.felder[sf]) && Object.keys(c).some((k) => (k === sf || inRange(k, sf)) && !leer(c[k]) && !(typeof c[k] === 'number' && c[k] === 0))) teil = true; });
        if (teil) { rep.stat.teilweise++; Zeile(c, 'Felder ohne Gegenstück nicht übernommen'); } else if (m.vermutet) { rep.stat.passt++; rep.vermutet[id] = (rep.vermutet[id] || 0) + 1; } else rep.stat.passt++;
        let j = i + 1; const stop = i + 1 + n; while (j < stop) j = befehl(j, stop, b.id, null);
        return stop;
      }
      // ---- Sonderfälle ----
      if (id === '105' && num(c.v0) === 1) { const b = platzhalter(c, 'sammi.cmd105', 'SAMMI: Twitch-Auth-Token holen (nicht nötig)', 'Auth-Token-Abfrage – bl0kz nutzt seinen eigenen Twitch-Login', 'fehlt'); blocks.push(pos(b)); return i + 1; }
      if (!m) { const b = platzhalter(c, 'sammi.cmd' + id, 'SAMMI-Befehl ' + id + ' – nicht übersetzt', 'unbekannter Befehl', 'unbekannt'); blocks.push(pos(b)); return i + 1; }
      if (!m.block || !B[m.block]) { const b = platzhalter(c, 'sammi.cmd' + id, 'SAMMI: ' + m.name + ' – nicht übersetzt', m.hinweis ? m.hinweis : 'in bl0kz nicht vorhanden', 'fehlt'); blocks.push(pos(b)); return i + 1; }

      // ---- normaler Befehl ----
      const def = B[m.block]; const ft = {}; def.fields.forEach((f) => { ft[f.key] = f; });
      const w = {}; const probleme = [];
      Object.keys(m.felder || {}).forEach((sf) => {
        const bf = m.felder[sf]; if (!bf || bf === '-') return;
        if (/^FEHLT/.test(bf)) { const mb = /^b3\.\.b59$/.test(sf); const hat = mb ? false : Object.keys(c).some((k) => (k === sf || inRange(k, sf)) && !leer(c[k]) && !(typeof c[k] === 'number' && c[k] === 0)); if (hat) probleme.push(sf + ' (' + bf.replace(/^FEHLT:\s*/, '') + (mb ? ', ' + weitere(c) + ' Stück' : '') + ')'); return; }
        if (/\.\./.test(sf) || !ft[bf]) return;
        let v = c[sf]; if (v === undefined) return;
        const vm = (WERTE[m.block] || {})[bf];
        if (vm) { const k = str(v); if (vm[k] !== undefined) { v = vm[k]; rep.vermutet[id] = (rep.vermutet[id] || 0) + 1; } else if ((ft[bf].type === 'select' || m.block === 'dt.duration') && (ft[bf].options || []).indexOf(k) < 0) { probleme.push(sf + ' (Wert ' + art(v) + ' ohne Entsprechung)'); return; } else v = k; }
        else if (ft[bf].type === 'check') v = (num(v) === 1 || v === true || str(v) === 'true') ? true : '';
        else { v = str(v); if (ft[bf].type === 'select' && leer(v)) return; }
        w[bf] = v;
      });
      if (m.block === 'obs.mAlpha') ['from', 'alpha'].forEach((k) => { const t = str(w[k]).trim(); if (!t) return; const n = Number(t.replace(',', '.')); w[k] = Number.isFinite(n) ? str(Math.round(n * 10000) / 100) : '(' + t + ') * 100'; }); // SAMMI 0–1 → bl0kz Prozent
      if (m.block === 'obs.mVol' && w.unit === '%') { const a = Number(str(w.from).trim() || 0), z = Number(str(w.vol).trim() || 0); if (Number.isFinite(a) && Number.isFinite(z) && Math.max(a, z) > 0 && Math.max(a, z) <= 1) { w.from = str(Math.round(a * 10000) / 100); w.vol = str(Math.round(z * 10000) / 100); Zeile(c, 'Lautstärke 0–1 in Prozent umgerechnet'); } }
      if (id === '293' && !leer(c.b0)) Zeile(c, 'Kanalname nicht übernommen – bl0kz ändert immer deinen eigenen Kanal');
      if (ft.obs) { const on = str(c.obsid); if (OM[on]) w.obs = OM[on].name; else if (/[$]/.test(on)) w.obs = on; }
      if (/^dt\.(now|math|diff)$/.test(m.block)) ['fmt', 'inFmt', 'outFmt'].forEach((k) => { if (!w[k]) return; const un = {}; w[k] = str(w[k]).split(/(\{[A-Za-z]+\})/).filter((x) => x !== '').map((x) => { const t = /^\{(\w+)\}$/.exec(x); if (!t) return /[A-Za-z]/.test(x) && !/[$]/.test(x) ? '[' + x + ']' : x; if (!/^(YYYY|YY|MMMM|MMM|MM|M|DDDD|DDD|DD|Do|D|HH|H|mm|m|ss|s|SSS|X|x)$/.test(t[1])) { const g = { dddd: 'DDDD', ddd: 'DDD', dd: 'DDD' }[t[1]]; if (g) return g; if (/^(h|hh|k|kk|A|a|d|do|Mo|Z|ZZ)$/.test(t[1])) return '[:' + t[1] + ']'; un[t[1]] = 1; return '[' + t[1] + ']'; } return t[1]; }).join(''); if (Object.keys(un).length) probleme.push(k + ' (Formatzeichen ' + Object.keys(un).join(', ') + ' unbekannt)'); });
      if (id === '248' && !w.outFmt) w.outFmt = w.inFmt || ''; // leer = wie das Eingabe-Format
      if (m.block === 'media.sound') { w.vol = str(Math.round(num(c.v0) * 100)); if (!w.dev) delete w.dev; } // SAMMI 0–1 → Prozent
      if (/^snd\./.test(m.block)) { const sn = str(w.id).trim(); if (/^[A-Za-z_][\w.]*$/.test(sn) && sn.toLowerCase() !== 'all') w.id = '{' + sn + '}'; } // SAMMI nennt hier den Namen der Variable
      if (m.block === 'snd.speed') { const t = str(w.speed).trim(); const n = Number(t.replace(',', '.')); if (t) w.speed = Number.isFinite(n) ? str(n / 100) : '(' + t + ') / 100'; }
      if (id === '308') { w.deck = deckZiel(str(c.b1), str(c.b1Name), ctx); }
      if (m.block === 'btn.deckStatus' || m.block === 'btn.deckGet') w.deck = str(c.b0Name) || (ctx.deckNamen || {})[str(c.b0)] || str(c.b0);
      if (m.block === 'btn.modify') { if (str(w.text).trim() === '-default-') w.text = ''; if (num(c.v1) === 1) w.color = farbe(c.v2) || ''; else delete w.color; if (!leer(c.v4) && num(c.v4) !== 16777215 && farbe(c.v4)) w.font = farbe(c.v4); } // v1 = Farbe ändern, „-default-“ = Text lassen
      if (m.block === 'obs.srcCreate') { const k0 = str(c.b1); w.kind = [[/^color_source/, 'Farbquelle'], [/^text_gdiplus/, 'Text (GDI+)'], [/^browser_source/, 'Browser'], [/^image_source/, 'Bild'], [/^ffmpeg_source/, 'Medienquelle']].reduce((a, x) => (x[0].test(k0) ? x[1] : a), k0); }
      if (id === '65') { w.sammi = true; w.path = str(w.path).trim(); w.data = str(c.b0); w.req = 'Ganze Nachricht'; try { const J = JSON.parse(w.data); const q = J.d || J; const rt = q.requestType || q['request-type']; if (J.op !== 8 && typeof rt === 'string' && !/\/\$/.test(rt)) { w.req = rt; w.data = JSON.stringify(q.requestData || {}, null, 1); } } catch (e) {} }
      if (m.block === 'core.exit' || m.block === 'core.break') bedingungen(c, w);
      Object.keys(w).forEach((k) => { const f = ft[k]; if (f && f.type === 'select' && k !== 'obs' && !f.dyn && (f.options || []).length && !leer(w[k]) && (f.options || []).map(str).indexOf(str(w[k])) < 0 && !/[$]/.test(str(w[k]))) probleme.push(k + ' (' + art(w[k]) + ' passt zu keiner Auswahl)'); });
      let blk = m.block; if (blk === 'file.write' && num(c.v0) === 1 && B['file.append']) { blk = 'file.append'; w.nl = ''; } // v0 = anhängen
      const b = ctx.mk(blk, w); blocks.push(pos(b));
      if (m.block === 'core.exit' || m.block === 'core.break') { if (!weitere(c) && leer(c.b0) && leer(c.b2) && (leer(c.b1) || str(c.b1) === '==')) b.values.op = 'immer'; }
      if (probleme.length) { rep.stat.teilweise++; Zeile(c, 'teilweise übersetzt – nicht übernommen: ' + probleme.join('; ')); }
      else { rep.stat.passt++; if (m.vermutet) rep.vermutet[id] = (rep.vermutet[id] || 0) + 1; }
      if (m.teilweise && !probleme.length) { /* nur Hinweis in der Zuordnung */ }
      return i + 1;
    }
    function befehlPlatzhalter(i, parent, branch, delay, aus) { // Struktur-Befehl ohne passenden Block: Platzhalter + Kinder bleiben davor stehen
      const c = cl[i]; const b = platzhalter(c, 'sammi.cmd' + str(c.cmd), 'SAMMI-Befehl ' + str(c.cmd) + ' – nicht übersetzt', 'Struktur-Befehl ohne Gegenstück', 'fehlt'); b.parent = parent || null; if (branch) b.branch = branch; blocks.push(b); rep.stat.gesamt++; return i + 1;
    }

    let i = 0; while (i < cl.length) i = befehl(i, cl.length, null, null);

    // ---- Button selbst ----
    const hinw = [];
    const initT = leer(sb.init_variable) ? '' : str(sb.init_variable).replace(/,(\s*[}\]])/g, '$1').replace(/\s*\n\s*/g, ' ').trim(); let initOk = !initT || /^\{\s*\}$/.test(initT); if (!initOk) { try { JSON.parse(initT); initOk = true; } catch (e) { hinw.push('Startwerte sind kein gültiges JSON – bitte in den Optionen prüfen'); } }
    { const lr = (Array.isArray(sb.command_list) ? sb.command_list : []).length - cl.length; if (lr > 0) hinw.push(lr + ' Eintrag/Einträge ohne Befehlsnummer (in SAMMI wirkungslos)'); }
    if (num(sb.press_type) > 0) hinw.push('Druck-Art ' + num(sb.press_type) + ' – Bedeutung unbekannt, als normaler Druck übernommen');
    if (num(sb.is_transparent) === 1) hinw.push('durchsichtiger Hintergrund nicht übernommen');
    if (num(sb.border) > 0 && num(sb.border_color) > 0) hinw.push('Rahmenfarbe nicht übernommen');
    const sw = str(sb.switch_deck).trim(); if (sw) { const wb = ctx.mk('btn.deckGo', { deck: deckZiel(sw, '', ctx) }); wb.parent = null; blocks.unshift(wb); }
    if (Array.isArray(sb.release_list) && sb.release_list.length) hinw.push('Befehle beim Loslassen (' + sb.release_list.length + ') nicht übernommen');
    if (sb.functions && Object.keys(sb.functions).length) hinw.push('Funktionen des Buttons (' + Object.keys(sb.functions).length + ') nicht übernommen');

    // ---- Trigger ----
    const trigger = []; const tr = Array.isArray(sb.triggers) ? sb.triggers : [];
    tr.forEach((t) => {
      const k = str(t.trg);
      if (k === '0' && !leer(t.message)) {
        const o = chatOrt(t.message); const g = {}; if (num(t.moderator) === 1 || num(t.lead_moderator) === 1) g.mod = true; if (num(t.sub) === 1 || num(t.founder) === 1) g.sub = true; if (num(t.vip) === 1) g.vip = true; if (num(t.broadcaster) === 1) g.self = true;
        const T0 = { id: 't' + ctx.uid(), type: 'tw.chat', values: { msg: o.msg, loc: o.loc, cs: num(t.case_sensitive) === 1 ? '1' : '', empty: num(t.allow_empty_wildcard) === 1 ? '1' : '', other: t.only_own_chat !== undefined && num(t.only_own_chat) === 0 ? '1' : '' } }; // fehlt der Haken „Nur im eigenen Chat“ (ältere Buttons), gilt er als gesetzt
        const un = str(t.user_name).trim().replace(/^@/, ''); if (un) T0.perm = { groups: {}, users: un.split(/\s*,\s*/).filter(Boolean).map((x) => ({ name: x, mode: 'Whitelisted' })) }; else if (Object.keys(g).length) T0.perm = { groups: g, users: [] };
        trigger.push(T0); if (un && Object.keys(g).length) rep.zeilen.push('Trigger Chat-Nachricht: Benutzername und Rollen gesetzt – nur der Benutzername übernommen');
      } else if (k === '3' && !leer(t.redeemname)) {
        trigger.push({ id: 't' + ctx.uid(), type: 'tw.reward', values: { reward: str(t.redeemname) } });
      } else if (k === '5') {
        trigger.push({ id: 't' + ctx.uid(), type: 'tw.bits', values: { min: str(t.minimum) || '0', max: num(t.maximum) > 0 ? str(t.maximum) : '' } });
      } else if (k === '12' && !leer(t.message)) {
        trigger.push({ id: 't' + ctx.uid(), type: 'gen.ext', values: { v: str(t.message) } });
      } else if (k === '10' && /^(SAMMI (Startup|Reset|Deck Reload|Bridge Connected)|Lioranboard Deck Reload|Streamdeck\/Transmitter Connected)$/.test(str(t.type))) {
        if (!trigger.some((x) => x.type === 'gen.start')) trigger.push({ id: 't' + ctx.uid(), type: 'gen.start', values: {} }); else rep.zeilen.push('Trigger „' + str(t.type) + '“ mit dem vorhandenen Start-Trigger zusammengefasst'); // Neustart, Reset und Bridge/Transmitter-Verbindung gibt es in bl0kz nur als Start
      } else if (k === '10' && str(t.type) === 'OBS Connected') {
        trigger.push({ id: 't' + ctx.uid(), type: 'obs.conn', values: { kind: 'Verbunden', obsn: '' } });
      } else if (k === '9' && !leer(t.updatetype)) {
        const on = str(t.obs); const ob = /^any$/i.test(on) || !on ? '' : OM[on] ? OM[on].name : on; const ty = str(t.updatetype);
        trigger.push({ id: 't' + ctx.uid(), type: ty === 'CurrentProgramSceneChanged' ? 'gen.scene' : ty === 'StreamStateChanged' ? 'obs.stream' : 'obs.event', values: ty === 'CurrentProgramSceneChanged' ? { scene: '', obsn: ob } : ty === 'StreamStateChanged' ? { kind: 'Alle', obsn: ob } : { oev: ty, obsn: ob } });
      } else if (k === '8' && num(t.timer) > 0) {
        trigger.push({ id: 't' + ctx.uid(), type: 'gen.timer', values: { sec: str(Math.max(1, Math.round(num(t.timer) / 10) / 100)) } });
      } else if (k === '29' && !leer(t.message)) {
        trigger.push({ id: 't' + ctx.uid(), type: 'voice.cmd', values: { cmd: str(t.message), empty: num(t.allow_empty_wildcard) === 1 ? '1' : '' } }); rep.zeilen.push('Trigger SAMMI Voice: als Platzhalter übernommen – Sprachbefehle gibt es in bl0kz noch nicht');
      } else if (k === '4') { trigger.push({ id: 't' + ctx.uid(), type: 'tw.raid', values: { min: str(t.minimum) || '1' } });
      } else if (k === '6') { trigger.push({ id: 't' + ctx.uid(), type: 'tw.follow', values: {} });
      } else if (k === '1') { trigger.push({ id: 't' + ctx.uid(), type: 'tw.sub', values: { kind: 'Alle', min: '' } });
      } else if (k === '2') { trigger.push({ id: 't' + ctx.uid(), type: 'tw.giftbomb', values: { min: str(t.minimum) || '' } });
      } else if (k === '17' && { 1: 1, 2: 1, 4: 1 }[str(t.type)]) { trigger.push({ id: 't' + ctx.uid(), type: 'tw.hype', values: { kind: { 1: 'Gestartet', 2: 'Fortschritt', 4: 'Beendet' }[str(t.type)] } });
      } else {
        rep.zeilen.push('Trigger Typ ' + k + (t.type ? ' („' + (NAME_OK.test(str(t.type)) ? str(t.type) : 'Text') + '“)' : '') + ' nicht übersetzt – Felder: ' + feldListe(t).replace(/(^|, )(group_id|button_id|trg):[^,]*/g, '').replace(/^, /, ''));
        const td = {}; Object.keys(t).forEach((x) => { if (!/^(button_id|group_id|trg)$/.test(x)) td[x] = t[x]; });
        trigger.push({ id: 't' + ctx.uid(), type: 'sammi.trig', values: { nr: k, text: str(leer(t.message) ? t.type : t.message), daten: JSON.stringify(td) } });
        rep._trigFehlt = (rep._trigFehlt || 0) + 1;
      }
    });

    const button = {
      id: 'b' + ctx.uid(), label: str(sb.text).replace(/\r/g, '').trim() || 'SAMMI-Button', color: farbe(sb.color) || '#5a3c8c', textColor: textfarbe(farbe(sb.color) || '#5a3c8c'), blocks: blocks, active: true, triggers: trigger,
      opts: { btnId: str(sb.button_id), groupId: str(sb.group_id), queue: num(sb.queueable) === 1, overlap: num(sb.overlappable) === 1, persist: num(sb.persistent) !== 0, sammi: true, init: /^\{\s*\}$/.test(initT) ? '' : initT },
      bgImage: '', sammiBild: leer(sb.image) ? undefined : str(sb.image), iconType: 'none', emoji: '⭐', iconImage: '', w: 1, h: 1,
    };
    hinw.forEach((h) => rep.zeilen.push('Button: ' + h));
    if (rep.geheimnisse) rep.zeilen.push('Button enthält ' + rep.geheimnisse + ' Geheimnis-Feld(er) von Extensions – beim Teilen/Exportieren aufpassen');
    return { button: button, bericht: rep };
  }

  // Kurzer Text für das Event-Log (ohne Werte)
  function berichtText(rep) {
    const s = rep.stat; const L = [];
    L.push('Button „' + rep.name + '“ (ID ' + (rep.id || '–') + '): ' + s.gesamt + ' Befehle · ' + s.passt + ' sauber · ' + s.teilweise + ' teilweise · ' + s.fehlt + ' ohne Gegenstück · ' + s.platzhalter + ' Extension-Platzhalter · ' + s.unbekannt + ' unbekannt');
    rep.zeilen.forEach((z) => L.push('  • ' + z));
    const v = Object.keys(rep.vermutet); if (v.length) L.push('  • Werte-Zuordnung vermutet bei Befehl: ' + v.map((k) => k + ' (' + rep.vermutet[k] + '×)').join(', '));
    return L.join('\n');
  }

  // Mehrere Berichte zusammenfassen: gleiche Meldungen (ohne Stelle) werden gezählt – Grundlage für den Gesamt-Eintrag im Log
  function zusammen(reps) {
    const st = { gesamt: 0, passt: 0, teilweise: 0, fehlt: 0, platzhalter: 0, unbekannt: 0 }; const cnt = {}; const verm = {}; let geh = 0;
    reps.forEach((r) => { Object.keys(st).forEach((k) => { st[k] += r.stat[k]; }); geh += r.geheimnisse; r.zeilen.forEach((z) => { const k = z.replace(/ an Stelle \d+/, ''); cnt[k] = (cnt[k] || 0) + 1; }); Object.keys(r.vermutet).forEach((k) => { verm[k] = (verm[k] || 0) + r.vermutet[k]; }); });
    const L = ['Gesamt: ' + reps.length + ' Buttons · ' + st.gesamt + ' Befehle · ' + st.passt + ' sauber · ' + st.teilweise + ' teilweise · ' + st.fehlt + ' ohne Gegenstück · ' + st.platzhalter + ' Extension-Platzhalter · ' + st.unbekannt + ' unbekannt'];
    if (geh) L.push('Geheimnis-Felder von Extensions in die Buttons übernommen: ' + geh + ' (Werte stehen nie im Log)');
    Object.keys(cnt).sort((a, b) => cnt[b] - cnt[a]).forEach((k) => L.push(cnt[k] + '× ' + k));
    const v = Object.keys(verm); if (v.length) L.push('Werte-Zuordnung vermutet bei Befehl: ' + v.map((k) => k + ' (' + verm[k] + '×)').join(', '));
    return L.join('\n');
  }


  // Plätze der Buttons im Deck: SAMMI speichert x/y/Breite/Höhe als Bruchteil (0–1) des Decks
  function raster(bs) {
    const n = bs.length; if (!n) return { cols: 4, rows: 3, pos: [] }; const flow = () => { const cols = Math.max(1, Math.min(8, n)); const rows = Math.max(1, Math.ceil(n / cols)); return { cols: cols, rows: rows, pos: bs.map((b, k) => ({ col: k % cols, row: Math.floor(k / cols), w: 1, h: 1 })) }; };
    if (n === 1) return { cols: 3, rows: 2, pos: [{ col: 0, row: 0, w: 1, h: 1 }] };
    const ws = bs.map((b) => num(b.width)).filter((x) => x > 0.001), hs = bs.map((b) => num(b.height)).filter((x) => x > 0.001);
    if (!ws.length || !hs.length) return flow();
    const cw = Math.min.apply(null, ws), rh = Math.min.apply(null, hs); let cols = Math.round(1 / cw), rows = Math.round(1 / rh);
    if (cols < 1 || rows < 1 || cols > 24 || rows > 40) return flow();
    const occ = {}; const pos = []; let maxC = cols, maxR = 1;
    const frei = (c, r, w, h) => { for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (occ[(r + y) * 1000 + c + x] || c + x >= cols) return false; return true; };
    const beleg = (c, r, w, h) => { for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) occ[(r + y) * 1000 + c + x] = 1; };
    bs.forEach((b) => {
      let c = Math.max(0, Math.round(num(b.x) / cw)), r = Math.max(0, Math.round(num(b.y) / rh)); let w = Math.max(1, Math.round(num(b.width) / cw)), h = Math.max(1, Math.round(num(b.height) / rh));
      if (c + w > cols) w = Math.max(1, cols - c); if (c >= cols) c = cols - 1;
      if (!frei(c, r, w, h)) { w = 1; h = 1; if (!frei(c, r, 1, 1)) { let found = false; for (let rr = 0; !found && rr < 200; rr++) for (let cc = 0; cc < cols; cc++) if (frei(cc, rr, 1, 1)) { c = cc; r = rr; found = true; break; } } }
      beleg(c, r, w, h); pos.push({ col: c, row: r, w: w, h: h }); maxR = Math.max(maxR, r + h);
    });
    return { cols: Math.max(cols, maxC), rows: Math.max(rows, maxR), pos: pos };
  }

  // Ergebnis von lies() → bl0kz-Paket (wie eine Paket-Datei), plus alle Berichte
  function zuPaket(r, ctx, name) {
    const reps = []; const stamp = Date.now().toString(36);
    const dn = {}; r.decks.forEach((dk) => { if (dk.uid) dn[dk.uid] = dk.name; }); ctx = Object.assign({}, ctx, { deckNamen: dn });
    const decks = r.decks.map((dk, di) => {
      const L = raster(dk.buttons); const slots = []; for (let k = 0; k < L.cols * L.rows; k++) slots.push(null);
      dk.buttons.forEach((sb, k) => { const o = uebersetzeButton(sb, ctx); o.bericht.deck = dk.name; reps.push(o.bericht); const p = L.pos[k]; o.button.w = p.w; o.button.h = p.h; slots[p.row * L.cols + p.col] = o.button; });
      const id = 'imp' + stamp + di;
      return { id: id, deckId: id, name: dk.name + (r.art === 'button' ? ' (SAMMI-Import)' : ''), iconType: 'emoji', emoji: '🎛️', image: '', cols: L.cols, rows: L.rows, active: !dk.aus, sammiId: dk.uid || undefined, sammiAus: dk.aus ? true : undefined, slots: slots };
    });
    return { reps: reps, paket: { format: 'bl0kz-package', version: 2, name: name || 'SAMMI-Import', full: false, decks: decks, cmdGroups: [], extensions: [], files: [], obs: null, plugins: [], fonts: [] } };
  }

  // Eine ganze Datei lesen: einzelner Button, Deck-Liste, ganze decks_data.json oder Deck-Export
  function lies(text) {
    const roh = String(text || '').replace(/^\uFEFF/, '').replace(/\u0000+/g, '').trim(); let d; const isB = (x) => x && typeof x === 'object' && !Array.isArray(x) && Array.isArray(x.command_list);
    // Zeilenumbrüche/Steuerzeichen mitten in Texten (sonst ungültiges JSON) reparieren
    const flick = (t) => { let o = '', q = false, e = false; for (let i = 0; i < t.length; i++) { const ch = t[i], n = t.charCodeAt(i); if (q) { if (e) e = false; else if (ch === '\\') e = true; else if (ch === '"') q = false; else if (n < 32) { o += n === 10 ? '\\n' : n === 13 ? '' : n === 9 ? '\\t' : ' '; continue; } } else if (ch === '"') q = true; o += ch; } return o; };
    try { d = JSON.parse(roh); } catch (e) { try { d = JSON.parse(flick(roh)); } catch (e2) { const m = /position (\d+)/.exec(String(e2 && e2.message)); return { fehler: 'Das ist kein gültiges JSON' + (roh ? '' : ' (der Text ist leer)'), hinweis: 'Länge ' + roh.length + ' Zeichen, Anfang ' + JSON.stringify(roh.slice(0, 1)) + ', Ende ' + JSON.stringify(roh.slice(-1)) + (m ? ', Fehler an Stelle ' + m[1] : '') }; } }
    if (typeof d === 'string') { try { d = JSON.parse(d); } catch (e) {} }
    if (isB(d)) return { art: 'button', buttons: [d], decks: [{ name: str(d.text) || 'Button', buttons: [d] }] };
    // Decks überall in der Datei suchen (SAMMI verpackt sie je nach Export unterschiedlich)
    const decks = []; const lose = []; const liste = (x) => (Array.isArray(x) ? x : x && typeof x === 'object' ? Object.keys(x).map((k) => x[k]) : []);
    const geh = (x, t, name) => { if (!x || t > 8) return; if (typeof x === 'string') { if (x.length > 20 && /^\s*[[{]/.test(x) && x.indexOf('command_list') >= 0) { try { geh(JSON.parse(x), t + 1, name); } catch (e) {} } return; } if (typeof x !== 'object') return;
      let bl = x.button_list; if (typeof bl === 'string') { try { bl = JSON.parse(bl); } catch (e) {} } if (bl && typeof bl === 'object') { decks.push({ name: str(x.deck_name) || str(x.name) || name || 'Deck ' + (decks.length + 1), uid: str(x.unique_id), aus: x.on === false || x.on === 0, buttons: liste(bl).filter(isB) }); return; }
      if (isB(x)) { lose.push(x); return; } Object.keys(x).forEach((k) => geh(x[k], t + 1, Array.isArray(x) || /^(default|decks?|deck_data|data)$/i.test(k) ? name : k)); };
    geh(d, 0, ''); if (lose.length) decks.push({ name: decks.length ? 'Einzelne Buttons' : 'SAMMI-Import', buttons: lose });
    if (!decks.length) return { fehler: 'In diesem JSON steckt weder ein SAMMI-Button noch ein SAMMI-Deck', hinweis: 'Aufbau: ' + (Array.isArray(d) ? 'Liste mit ' + d.length + ' Einträgen' : typeof d === 'object' && d ? 'Felder ' + Object.keys(d).filter((k) => NAME_OK.test(k)).slice(0, 25).join(', ') : typeof d) };
    return { art: 'decks', decks: decks };
  }

  const api = { obsNamen: obsNamen, obsText: obsText, chatOrt: chatOrt, uebersetzeButton: uebersetzeButton, berichtText: berichtText, zusammen: zusammen, zuPaket: zuPaket, raster: raster, lies: lies, farbe: farbe };
  root.SammiImport = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
