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
  const WERTE = {
    'obs.source': { state: { '0': 'Ausblenden', '1': 'Einblenden' } },
    'obs.filter': { state: { '0': 'Ausschalten', '1': 'Einschalten' } },
    'obs.mute': { state: { '0': 'Ton an', '1': 'Stumm' } },
    'obs.mAlpha': { ease: { '0': 'Linear', '1': 'Ease In', '2': 'Ease Out', '3': 'Ease In-Out' } },
    'obs.mFilter': { ease: { '0': 'Linear', '1': 'Ease In', '2': 'Ease Out', '3': 'Ease In-Out' } },
    'obs.mPos': { ease: { '0': 'Linear', '1': 'Ease In', '2': 'Ease Out', '3': 'Ease In-Out' } },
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
  function weitere(c) { let n = 0; for (let k = 1; k <= 19; k++) if (!leer(c['b' + 3 * k]) || !leer(c['b' + (3 * k + 2)])) n++; return n; }

  function inRange(key, spec) { // spec "b3..b59" oder "v2..v22"
    const m = /^([bv])(\d+)\.\.[bv]?(\d+)$/.exec(spec); if (!m) return false;
    const k = /^([bv])(\d+)$/.exec(key); if (!k || k[1] !== m[1]) return false;
    return +k[2] >= +m[2] && +k[2] <= +m[3];
  }

  // Alle Felder eines Befehls (außer den allgemeinen) – für Platzhalter und für Feldlisten im Bericht
  const ALLGEMEIN = { cmd: 1, obsid: 1, pos: 1, vis: 1, ms: 1, sel: 1, dis: 1, xpan: 1, comment_color: 1, response: 1 };
  function eigeneFelder(c) { const o = {}; Object.keys(c).forEach((k) => { if (!ALLGEMEIN[k]) o[k] = c[k]; }); return o; }
  function feldListe(c) { return Object.keys(eigeneFelder(c)).filter((k) => !leer(c[k]) && !(typeof c[k] === 'number' && c[k] === 0)).map((k) => k + ':' + art(c[k])).join(', '); }

  function uebersetzeButton(sb, ctx) {
    const Z = ctx.Z || {}, B = ctx.B || {};
    const rep = { name: str(sb.text).replace(/\s+/g, ' ').trim() || str(sb.button_id) || 'Button', id: str(sb.button_id), stat: { gesamt: 0, passt: 0, teilweise: 0, fehlt: 0, platzhalter: 0, unbekannt: 0 }, zeilen: [], vermutet: {}, geheimnisse: 0 };
    const blocks = [];
    const cl = Array.isArray(sb.command_list) ? sb.command_list.slice() : [];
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
        const b = ctx.mk('core.if', w); blocks.push(pos(b));
        const mehr = weitere(c);
        if (mehr) { rep.stat.teilweise++; b.title = '⚠ SAMMI: weitere Bedingungen fehlen'; Zeile(c, 'Wenn mit ' + mehr + ' weiteren Bedingung(en) (UND/ODER) – nur die erste übernommen'); } else rep.stat.passt++;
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
        let teil = false; Object.keys(m.felder || {}).forEach((sf) => { if (/^FEHLT/.test(m.felder[sf]) && Object.keys(c).some((k) => (k === sf || inRange(k, sf)) && !leer(c[k]) && !(typeof c[k] === 'number' && c[k] === 0))) teil = true; });
        if (teil) { rep.stat.teilweise++; Zeile(c, 'Felder ohne Gegenstück nicht übernommen'); } else if (m.vermutet) { rep.stat.passt++; rep.vermutet[id] = (rep.vermutet[id] || 0) + 1; } else rep.stat.passt++;
        let j = i + 1; const stop = i + 1 + n; while (j < stop) j = befehl(j, stop, b.id, null);
        return stop;
      }
      // ---- Sonderfälle ----
      if (id === '137') { const b = ctx.mk('btn.overtime', { ms: str(c.b0) }); blocks.push(pos(b)); rep.stat.teilweise++; Zeile(c, 'Abklingzeit übernommen, Einheit (ms oder s) noch nicht geprüft'); return i + 1; }
      if (id === '105' && num(c.v0) === 1) { const b = platzhalter(c, 'sammi.cmd105', 'SAMMI: Twitch-Auth-Token holen (nicht nötig)', 'Auth-Token-Abfrage – bl0kz nutzt seinen eigenen Twitch-Login', 'fehlt'); blocks.push(pos(b)); return i + 1; }
      if (id === '40') {
        const eig = str(c.b1); const lc = eig.toLowerCase();
        if (!eig || /opac|deck|alpha/.test(lc)) { /* Deckkraft → normal weiter unten */ }
        else { const b = platzhalter(c, 'sammi.cmd40', 'SAMMI: Eigenschaft überblenden', 'Eigenschaft „' + (NAME_OK.test(eig) ? eig : '(Text)') + '“ noch nicht übersetzt (bl0kz: Motion: Filter Settings)', 'fehlt'); blocks.push(pos(b)); return i + 1; }
      }
      if (!m) { const b = platzhalter(c, 'sammi.cmd' + id, 'SAMMI-Befehl ' + id + ' – nicht übersetzt', 'unbekannter Befehl', 'unbekannt'); blocks.push(pos(b)); return i + 1; }
      if (!m.block || !B[m.block]) { const b = platzhalter(c, 'sammi.cmd' + id, 'SAMMI: ' + m.name + ' – nicht übersetzt', m.hinweis ? m.hinweis : 'in bl0kz nicht vorhanden', 'fehlt'); blocks.push(pos(b)); return i + 1; }

      // ---- normaler Befehl ----
      const def = B[m.block]; const ft = {}; def.fields.forEach((f) => { ft[f.key] = f; });
      const w = {}; const probleme = [];
      Object.keys(m.felder || {}).forEach((sf) => {
        const bf = m.felder[sf]; if (!bf || bf === '-') return;
        if (/^FEHLT/.test(bf)) { const mb = /^b3\.\.b59$/.test(sf); const hat = mb ? weitere(c) > 0 : Object.keys(c).some((k) => (k === sf || inRange(k, sf)) && !leer(c[k]) && !(typeof c[k] === 'number' && c[k] === 0)); if (hat) probleme.push(sf + ' (' + bf.replace(/^FEHLT:\s*/, '') + (mb ? ', ' + weitere(c) + ' Stück' : '') + ')'); return; }
        if (/\.\./.test(sf) || !ft[bf]) return;
        let v = c[sf]; if (v === undefined) return;
        const vm = (WERTE[m.block] || {})[bf];
        if (vm) { const k = str(v); if (vm[k] !== undefined) { v = vm[k]; rep.vermutet[id] = (rep.vermutet[id] || 0) + 1; } else if (ft[bf].type === 'select' && (ft[bf].options || []).indexOf(k) < 0) { probleme.push(sf + ' (Wert ' + art(v) + ' ohne Entsprechung)'); return; } else v = k; }
        else if (ft[bf].type === 'check') v = (num(v) === 1 || v === true || str(v) === 'true') ? true : '';
        else v = str(v);
        w[bf] = v;
      });
      if (id === '40' || m.block === 'obs.mAlpha') { if (!probleme.length) probleme.push('b2 (Startwert fehlt beim Deckkraft-Block)'); }
      const b = ctx.mk(m.block, w); blocks.push(pos(b));
      if (m.block === 'core.exit' || m.block === 'core.break') { if (leer(c.b0) && leer(c.b2) && leer(c.b1)) b.values.op = 'immer'; }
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
    if (!leer(sb.button_duration) && num(sb.button_duration) > 0) { const b = ctx.mk('btn.overtime', { ms: str(sb.button_duration) }); b.parent = null; blocks.unshift(b); hinw.push('Abklingzeit des Buttons als Block „Overtime“ vorne eingefügt (Einheit nicht geprüft)'); }
    let initN = 0; if (!leer(sb.init_variable)) { try { initN = Object.keys(JSON.parse(sb.init_variable)).length; } catch (e) { initN = -1; } }
    if (initN) hinw.push('Startwerte (init_variable, ' + (initN > 0 ? initN + ' Variable(n)' : 'nicht lesbar') + ') nicht als Block übernommen, nur im Button gespeichert');
    if (!leer(sb.image)) hinw.push('Bild des Buttons nicht übernommen');
    if (num(sb.press_type) !== 0) hinw.push('press_type ' + str(sb.press_type) + ' (Drücken/Loslassen) nicht übernommen');
    if (Array.isArray(sb.release_list) && sb.release_list.length) hinw.push('Befehle beim Loslassen (' + sb.release_list.length + ') nicht übernommen');
    if (sb.functions && Object.keys(sb.functions).length) hinw.push('Funktionen des Buttons (' + Object.keys(sb.functions).length + ') nicht übernommen');

    // ---- Trigger ----
    const trigger = []; const tr = Array.isArray(sb.triggers) ? sb.triggers : [];
    tr.forEach((t) => {
      const k = str(t.trg);
      if (k === '0' && !leer(t.message)) {
        const wer = num(t.sub) === 1 ? 'Subs' : num(t.vip) === 1 ? 'VIPs' : num(t.moderator) === 1 ? 'Mods' : 'Alle';
        trigger.push({ id: 't' + ctx.uid(), type: 'tw.cmd', values: { cmd: str(t.message).replace(/\s*\*\s*$/, '').trim(), who: wer } });
        const zus = []; if (/\*/.test(str(t.message))) zus.push('Platzhalter * im Befehl entfernt'); if (!leer(t.user_name)) zus.push('Benutzer-Filter nicht übernommen'); if (num(t.case_sensitive) === 1) zus.push('Groß/Klein-Beachtung nicht übernommen'); if (wer !== 'Alle') zus.push('Wer darf: aus Rollen-Haken vermutet');
        if (zus.length) rep.zeilen.push('Trigger Chat-Befehl: ' + zus.join('; '));
      } else if (k === '3' && !leer(t.redeemname)) {
        trigger.push({ id: 't' + ctx.uid(), type: 'tw.reward', values: { reward: str(t.redeemname) } });
        if (num(t.requireinput) === 1) rep.zeilen.push('Trigger Kanalpunkte: „Eingabe verlangen“ nicht übernommen');
      } else if (k === '5') {
        trigger.push({ id: 't' + ctx.uid(), type: 'tw.bits', values: { min: str(t.minimum) || '0', max: num(t.maximum) > 0 ? str(t.maximum) : '' } });
      } else {
        rep.zeilen.push('Trigger Typ ' + k + (t.type ? ' („' + (NAME_OK.test(str(t.type)) ? str(t.type) : 'Text') + '“)' : '') + ' nicht übersetzt – Felder: ' + feldListe(t).replace(/(^|, )(group_id|button_id|trg):[^,]*/g, '').replace(/^, /, ''));
        rep.stat.fehlt += 0; rep._trigFehlt = (rep._trigFehlt || 0) + 1;
      }
    });

    const button = {
      id: 'b' + ctx.uid(), label: str(sb.text).replace(/\r/g, '').trim() || 'SAMMI-Button', color: farbe(sb.color) || '#5a3c8c', blocks: blocks, active: true, triggers: trigger,
      opts: { btnId: str(sb.button_id), groupId: str(sb.group_id), queue: num(sb.queueable) === 1, persist: true },
      bgImage: '', iconType: 'none', emoji: '⭐', iconImage: '', w: 1, h: 1,
    };
    if (initN) button.sammiInit = sb.init_variable;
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
    const n = bs.length; const flow = () => { const cols = Math.max(1, Math.min(8, n)); const rows = Math.max(1, Math.ceil(n / cols)); return { cols: cols, rows: rows, pos: bs.map((b, k) => ({ col: k % cols, row: Math.floor(k / cols), w: 1, h: 1 })) }; };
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
    const decks = r.decks.filter((dk) => dk.buttons.length).map((dk, di) => {
      const L = raster(dk.buttons); const slots = []; for (let k = 0; k < L.cols * L.rows; k++) slots.push(null);
      dk.buttons.forEach((sb, k) => { const o = uebersetzeButton(sb, ctx); o.bericht.deck = dk.name; reps.push(o.bericht); const p = L.pos[k]; o.button.w = p.w; o.button.h = p.h; slots[p.row * L.cols + p.col] = o.button; });
      const id = 'imp' + stamp + di;
      return { id: id, deckId: id, name: dk.name + (r.art === 'button' ? ' (SAMMI-Import)' : ''), iconType: 'emoji', emoji: '🎛️', image: '', cols: L.cols, rows: L.rows, active: true, slots: slots };
    });
    return { reps: reps, paket: { format: 'bl0kz-package', version: 2, name: name || 'SAMMI-Import', full: false, decks: decks, cmdGroups: [], extensions: [], files: [], obs: null, plugins: [], fonts: [] } };
  }

  // Eine ganze Datei lesen: einzelner Button, Deck-Liste, ganze decks_data.json oder Deck-Export
  function lies(text) {
    let d; try { d = JSON.parse(String(text || '').trim()); } catch (e) { return { fehler: 'Das ist kein gültiges JSON' }; }
    if (d && typeof d === 'object' && !Array.isArray(d) && Array.isArray(d.command_list)) return { art: 'button', buttons: [d], decks: [{ name: str(d.text) || 'Button', buttons: [d] }] };
    let decks = null;
    if (d && Array.isArray(d.default)) decks = d.default; else if (Array.isArray(d) && d.length && d[0] && Array.isArray(d[0].button_list)) decks = d; else if (d && Array.isArray(d.button_list)) decks = [d];
    else if (d && typeof d === 'object') { const k = Object.keys(d).find((x) => Array.isArray(d[x]) && d[x].length && d[x][0] && Array.isArray(d[x][0].button_list)); if (k) decks = d[k]; }
    if (!decks) return { fehler: 'In diesem JSON steckt weder ein SAMMI-Button noch ein SAMMI-Deck' };
    return { art: 'decks', decks: decks.map((x, n) => ({ name: str(x.deck_name) || 'Deck ' + (n + 1), buttons: (x.button_list || []).filter((b) => b && Array.isArray(b.command_list)) })) };
  }

  const api = { uebersetzeButton: uebersetzeButton, berichtText: berichtText, zusammen: zusammen, zuPaket: zuPaket, raster: raster, lies: lies, farbe: farbe };
  root.SammiImport = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
