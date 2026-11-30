// bl0kz-Extension: StreamElements (Spenden, Store-Einlösungen, Raids fürs Dashboard)
// Läuft abgeschottet in bl0kz. Verfügbar ist nur das Objekt `bl0kz` (siehe extensions/README.md).

const API = 'https://api.streamelements.com/kappa/v2';
let me = null;          // { channel, name }
let sock = null, live = 'off', retry = null, stopped = false;

async function tok() {
  const t = String((await bl0kz.settings.get('token')) || '').trim();
  if (!t) throw new Error('Kein JWT-Token – unter Extensions › StreamElements eintragen');
  return t;
}
function jwtChannel(t) { try { const p = JSON.parse(atob(t.split('.')[1].replace(/-/g, '+').replace(/_/g, '/'))); return p.channel || p.channel_id || null; } catch (e) { return null; } }

async function connect(quiet) {
  closeSock();
  const t = await tok();
  bl0kz.status('Verbinde …');
  const r = await bl0kz.http(API + '/channels/me', { headers: { Authorization: 'Bearer ' + t, Accept: 'application/json' } });
  if (!r.ok) { const m = r.status === 401 || r.status === 403 ? 'Token ungültig oder abgelaufen – bitte neu kopieren' : 'StreamElements antwortet mit Fehler ' + r.status; me = null; bl0kz.status(m, 'err'); throw new Error(m); }
  const j = r.json || {};
  me = { channel: j._id || jwtChannel(t), name: j.displayName || j.username || 'StreamElements' };
  bl0kz.status(me.name + ' · verbunden · Live-Events verbinden …', 'ok');
  if (!quiet) bl0kz.log('Verbunden als ' + me.name);
  openSock(t);
  bl0kz.refresh();
  return 'StreamElements verbunden als ' + me.name;
}

function closeSock() { if (retry) { clearTimeout(retry); retry = null; } if (sock) { const s = sock; sock = null; s.close(); } live = 'off'; }

function openSock(t) {
  if (stopped || !me) return;
  const s = bl0kz.socket('wss://astro.streamelements.com', {
    onOpen: () => s.send({ type: 'subscribe', nonce: 'bl0kz' + Date.now(), data: { topic: 'channel.activities', room: me.channel, token: t, token_type: 'jwt' } }),
    onMessage: (txt) => {
      let m; try { m = JSON.parse(txt); } catch (e) { return; }
      if (m.type === 'response') { live = m.error ? 'off' : 'on'; bl0kz.status(me.name + ' · verbunden' + (live === 'on' ? ' · Live-Events aktiv' : ' · Live-Events abgelehnt'), live === 'on' ? 'ok' : 'err'); bl0kz.refresh(); return; }
      if (m.type === 'message' && m.topic === 'channel.activities') onActivity(m.data || {});
    },
    onClose: () => {
      if (sock !== s) return; sock = null; live = 'off';
      if (stopped || !me) return;
      bl0kz.status(me.name + ' · verbunden · Live-Events getrennt – neuer Versuch in 10 s', 'err');
      retry = setTimeout(() => { retry = null; tok().then(openSock).catch(() => {}); }, 10000);
    },
  });
  sock = s;
}

async function onActivity(a, test) {
  const d = a.data || {}; const who = d.displayName || d.username || 'Jemand';
  const txt = { raid: who + ' raidet mit ' + (d.amount || 0) + ' Zuschauern', tip: who + ' hat ' + (d.amount || 0) + ' ' + (d.currency || '') + ' gespendet', follower: who + ' folgt jetzt', subscriber: who + ' hat abonniert', cheer: who + ' hat ' + (d.amount || 0) + ' Bits gecheert', redemption: who + ' hat „' + (d.redemption || d.item || '') + '“ eingelöst' }[a.type] || (a.type + ' von ' + who);
  bl0kz.log((test ? '(Test) ' : '') + txt);
  const map = { tip: 'streamelements.tip', redemption: 'streamelements.store', follower: 'tw.follow', subscriber: 'tw.sub', cheer: 'tw.bits', raid: 'tw.raid' };
  const tt = map[a.type]; if (!tt) return;
  if (/^tw\./.test(tt) && (await bl0kz.settings.get('mirror')) === false) return;
  const loc = { user: who, amount: d.amount !== undefined ? String(d.amount) : '', currency: String(d.currency || '').toUpperCase(), message: d.message || '', item: d.redemption || d.item || '', tier: d.tier ? String(d.tier) : '' };
  if (tt === 'tw.sub') loc.kind = d.gifted ? 'Geschenk' : (parseInt(d.amount, 10) > 1 ? 'Resub' : 'Neu');
  try { await bl0kz.trigger(tt, loc); } catch (e) { bl0kz.log('Trigger konnte nicht ausgelöst werden: ' + e.message); }
}

bl0kz.register({
  async start() {
    stopped = false;
    const t = String((await bl0kz.settings.get('token')) || '').trim();
    if (!t) { bl0kz.status('Noch kein Token eingetragen'); return; }
    try { await connect(true); } catch (e) { /* Status steht schon */ }
  },
  stop() { stopped = true; closeSock(); },

  actions: {
    async connect() { return connect(false); },
    async disconnect() { me = null; closeSock(); bl0kz.status('Getrennt'); bl0kz.log('Getrennt'); bl0kz.refresh(); return 'StreamElements getrennt'; },
    async tokenPage() { await bl0kz.openUrl('https://streamelements.com/dashboard/account/channels'); },
  },

  options: {
    async state() {
      if (!me) return [];
      return [{ header: 'Verbindung' }, { label: me.name, desc: 'Kanal-ID ' + me.channel + ' · ' + (live === 'on' ? 'Live-Events aktiv (Spenden, Store, Follows …)' : 'Live-Events nicht verbunden') }];
    },
    // Für das Dashboard von bl0kz: Raids und Spenden ab einem Zeitpunkt
    async dash(fromIso) {
      if (!me) throw new Error('nicht verbunden');
      const t = await tok();
      const q = 'after=' + encodeURIComponent(fromIso) + '&before=' + encodeURIComponent(new Date().toISOString()) + '&limit=500&mincheer=0&minhost=0&minsub=0&mintip=0&origin=feed&types=raid&types=tip';
      const r = await bl0kz.http(API + '/activities/' + me.channel + '?' + q, { headers: { Authorization: 'Bearer ' + t, Accept: 'application/json' } });
      if (!r.ok) throw new Error(r.status === 401 ? 'Token abgelaufen' : 'Fehler ' + r.status);
      const list = r.json; const arr = Array.isArray(list) ? list : ((list && (list.docs || list.data)) || []);
      let raids = 0, rv = 0, tips = 0; const cur = {}; let topRaid = null;
      arr.forEach((a) => { const d = a.data || {}; const amt = +d.amount || 0; if (a.type === 'raid') { raids++; rv += amt; if (!topRaid || amt > topRaid.amount) topRaid = { amount: amt, name: d.displayName || d.username }; } else if (a.type === 'tip') { tips++; const c = String(d.currency || 'EUR').toUpperCase(); cur[c] = (cur[c] || 0) + amt; } });
      return { raids: raids, raidViewers: rv, topRaid: topRaid, tips: tips, cur: cur, more: arr.length >= 500 };
    },
  },

  blocks: {},
});
