/* Automatisch erzeugt aus design/Main.dc.html mit tools/port.js – nicht von Hand ändern. */
class Component extends DCLogic {
constructor(props) {
super(props);
const C = ['#6d4aff', '#3d63e0', '#b0306a', '#18765f', '#a8520f', '#5a3fb0'];
this.C = C;
this.PAL = ['#6d4aff', '#3d63e0', '#13a3b5', '#18915f', '#e06a12', '#d62839', '#d9468f', '#b0306a', '#5a3fb0', '#151320'];
this.uid = 100;
const E = (name, s) => ({ name: name, list: s.split(' ') });
this.EMOJI = [
E('Zuletzt verwendet', '🥀 ♥️ 🤯 🫨 💸'),
E('Smileys', '😀 😃 😄 😁 😆 😅 🤣 😂 🙂 😉 😊 😇 🥰 😍 🤩 😘 😋 😛 😜 🤪 🤑 🤗 🤭 🤫 🤔 🤐 🤨 😐 😑 😶 😏 😒 🙄 😬 😴 🤤 😷 🤒 🤕 🤢 🤮 🥵 🥶 🥴 😵 🤯 🤠 🥳 😎 🤓 😕 😟 😮 😲 😳 🥺 😨 😰 😢 😭 😱 😖 😤 😡 🤬 😈 👿 💀 ☠️ 💩 🤡 👹 👻 👽 🤖 🫨'),
E('Gesten & Herzen', '👋 🤚 ✋ 👌 🤌 ✌️ 🤞 🤟 🤘 🤙 👈 👉 👆 👇 👍 👎 ✊ 👊 👏 🙌 🙏 💪 ❤️ 🧡 💛 💚 💙 💜 🖤 🤍 💔 ❤️‍🔥 💕 💖 💯 ♥️'),
E('Tiere & Natur', '🐶 🐱 🦊 🐻 🐼 🐸 🐵 🦁 🐯 🐮 🐷 🐔 🐧 🦄 🐝 🦋 🐍 🐢 🦖 🐙 🦈 🐳 🌵 🌲 🌴 🍀 🍁 🌸 🌹 🥀 🌻 🌙 ⭐ 🌟 ⚡ 🔥 🌈 ☀️ ❄️ 🌊'),
E('Essen & Trinken', '🍎 🍌 🍉 🍓 🍒 🍑 🥑 🌶️ 🍕 🍔 🍟 🌭 🌮 🍜 🍣 🍩 🍪 🎂 🍫 🍿 ☕ 🍺 🍻 🥤 🧃'),
E('Gaming & Aktivitäten', '🎮 🕹️ 👾 🎲 ♟️ 🎯 🏆 🥇 ⚽ 🏀 🏈 🎾 🏓 🥊 🎸 🎹 🥁 🎤 🎧 🎬 🎨 🎭 🚀 🏎️ 🛸'),
E('Objekte', '💸 💰 💎 📱 💻 🖥️ ⌨️ 🖱️ 📷 🎥 📺 📻 🔊 🔇 🔔 📢 💡 🔦 🔑 🔒 🧨 💣 ⏰ ⌛ 📦 🎁 📌 ✏️ 🛠️'),
E('Symbole', '✅ ❌ ⚠️ ⛔ 🚫 ❓ ❗ 💤 💥 💫 💬 💭 🔴 🟠 🟡 🟢 🔵 🟣 ⚫ ⚪ ▶️ ⏸️ ⏹️ ⏺️ ⏭️ 🔁 🔀 ➕ ➖ 🆗 🆕 🔝')
];
this.TABICON = ['🕘', '😀', '👍', '🐶', '🍕', '🎮', '💡', '✅'];
this.TW_CLIENT_ID = 'gp8t39f3kpppjh4hbqtcq54n7ziedl';
this.PCOL = { tw: '#a970ff', yt: '#ff4d5e', kick: '#53fc18' };
this.TWX = {
'tw.rwCreate': async (v, H) => { const r = await H.post('/channel_points/custom_rewards', { broadcaster_id: H.me }, { title: v.title, cost: parseInt(v.cost, 10) || 1, prompt: v.prompt || undefined, is_user_input_required: v.input === 'Ja' }); return r.data[0].id; },
'tw.rwDelete': async (v, H) => { const id = await H.rewardId(v.reward); await H.del('/channel_points/custom_rewards', { broadcaster_id: H.me, id: id }); },
'tw.rwEditAll': async (v, H) => { const r = await H.get('/channel_points/custom_rewards', { broadcaster_id: H.me, only_manageable_rewards: 'true' }); const b = {}; if (v.enabled !== 'Unverändert') b.is_enabled = v.enabled === 'An'; if (v.paused !== 'Unverändert') b.is_paused = v.paused === 'An'; for (const x of r.data) await H.patch('/channel_points/custom_rewards', { broadcaster_id: H.me, id: x.id }, b); return r.data.length; },
'tw.rwEdit': async (v, H) => { const id = await H.rewardId(v.reward); const b = {}; if (v.title) b.title = v.title; if (v.cost) b.cost = parseInt(v.cost, 10); if (v.enabled !== 'Unverändert') b.is_enabled = v.enabled === 'An'; if (v.paused !== 'Unverändert') b.is_paused = v.paused === 'An'; if (v.cooldown !== '') { b.is_global_cooldown_enabled = parseInt(v.cooldown, 10) > 0; if (b.is_global_cooldown_enabled) b.global_cooldown_seconds = parseInt(v.cooldown, 10); } await H.patch('/channel_points/custom_rewards', { broadcaster_id: H.me, id: id }, b); },
'tw.rwEditX': async (v, H) => { const id = await H.rewardId(v.reward); const b = {}; if (v.title) b.title = v.title; if (v.cost) b.cost = parseInt(v.cost, 10); await H.patch('/channel_points/custom_rewards', { broadcaster_id: H.me, id: id }, b); },
'tw.rwStatus': async (v, H) => { const id = await H.rewardId(v.reward); await H.patch('/channel_points/custom_rewards/redemptions', { broadcaster_id: H.me, reward_id: id, id: v.redemption }, { status: v.status === 'Erledigt' ? 'FULFILLED' : 'CANCELED' }); },
'tw.delMsg': async (v, H) => { const q = { broadcaster_id: H.me, moderator_id: H.me }; if (v.msg) q.message_id = v.msg; await H.del('/moderation/chat', q); },
'tw.getPinned': null,
'tw.join': null,
'tw.leave': null,
'tw.pin': null,
'tw.reply': async (v, H) => { await H.chat(v.text, v.msg, { acct: v.acct }); },
'tw.apiChat': async (v, H) => { await H.chat(v.text, null, { acct: v.acct, chan: v.chan }); },
'tw.announce': async (v, H) => { const S = H.pick(v.acct); const bc = await H.chanId(v.chan); await H.as(S, 'POST', '/chat/announcements', { broadcaster_id: bc, moderator_id: S.user.id }, { message: v.text, color: v.color }); },
'twitch.chat': async (v, H) => { await H.chat(v.text, null, { acct: v.acct, chan: v.chan }); },
'tw.whisper': async (v, H) => { const S = H.pick(v.acct); await H.as(S, 'POST', '/whispers', { from_user_id: S.user.id, to_user_id: await H.uid(v.user) }, { message: v.text }); },
'tw.shoutout': async (v, H) => { await H.post('/chat/shoutouts', { from_broadcaster_id: H.me, to_broadcaster_id: await H.uid(v.user), moderator_id: H.me }); },
'tw.unpin': null,
'tw.updPinned': null,
'tw.allSubs': async (v, H) => { const all = await H.all('/subscriptions', { broadcaster_id: H.me }); return all.map((x) => x.user_login).join(', '); },
'tw.banned': async (v, H) => { const all = await H.all('/moderation/banned', { broadcaster_id: H.me }); return all.map((x) => x.user_login).join(', '); },
'tw.blockedTerms': async (v, H) => { const all = await H.all('/moderation/blocked_terms', { broadcaster_id: H.me, moderator_id: H.me }); return all.map((x) => x.text).join(', '); },
'tw.channelInfo': async (v, H) => { const id = v.user ? await H.uid(v.user) : H.me; const c = (await H.get('/channels', { broadcaster_id: id })).data[0] || {}; return ({ Titel: c.title, Kategorie: c.game_name, Sprache: c.broadcaster_language, Tags: (c.tags || []).join(', ') })[v.what]; },
'tw.rewards': async (v, H) => { const r = await H.get('/channel_points/custom_rewards', { broadcaster_id: H.me }); return r.data.map((x) => x.title + ' (' + x.cost + ')').join(', '); },
'tw.teams': async (v, H) => { const id = v.user ? await H.uid(v.user) : H.me; const r = await H.get('/teams/channel', { broadcaster_id: id }); return (r.data || []).map((x) => x.team_display_name).join(', '); },
'tw.chatSettings': async (v, H) => { const c = (await H.get('/chat/settings', { broadcaster_id: H.me, moderator_id: H.me })).data[0]; return JSON.stringify(c); },
'tw.chatters': async (v, H) => { const all = await H.all('/chat/chatters', { broadcaster_id: H.me, moderator_id: H.me }); return all.map((x) => x.user_login).join(', '); },
'tw.connInfo': async (v, H) => { return 'Verbunden als ' + H.login + ' (ID ' + H.me + ')'; },
'tw.emotes': async (v, H) => { const r = await H.get('/chat/emotes', { broadcaster_id: H.me }); return r.data.map((x) => x.name).join(' '); },
'tw.followerCount': async (v, H) => { const id = v.user ? await H.uid(v.user) : H.me; return (await H.get('/channels/followers', { broadcaster_id: id, first: '1' })).total; },
'tw.game': async (v, H) => { let g; if (v.game) g = (await H.get('/games', { name: v.game })).data[0]; else { const ch = (await H.get('/channels', { broadcaster_id: H.me })).data[0] || {}; if (ch.game_id) g = (await H.get('/games', { id: ch.game_id })).data[0]; } if (!g) throw new Error(v.game ? 'Spiel „' + v.game + '“ nicht gefunden' : 'Keine Kategorie gesetzt'); return ({ ID: g.id, Name: g.name, 'Cover-Bild': (g.box_art_url || '').replace('{width}', '285').replace('{height}', '380') })[v.what || 'ID']; },
'tw.hype': async (v, H) => { const r = await H.get('/hypetrain/events', { broadcaster_id: H.me, first: '1' }); const e = (r.data || [])[0]; if (!e) return 'kein Hype Train'; const d = e.event_data; return new Date(d.expires_at) > new Date() ? 'Level ' + d.level + ' · ' + d.total + '/' + d.goal : 'beendet'; },
'tw.latestFollowers': async (v, H) => { const r = await H.get('/channels/followers', { broadcaster_id: H.me, first: String(Math.min(100, parseInt(v.count, 10) || 5)) }); return r.data.map((x) => x.user_login).join(', '); },
'tw.mods': async (v, H) => { const all = await H.all('/moderation/moderators', { broadcaster_id: H.me }); return all.map((x) => x.user_login).join(', '); },
'tw.randomViewer': async (v, H) => { const all = await H.all('/chat/chatters', { broadcaster_id: H.me, moderator_id: H.me }); const o = all.filter((x) => x.user_id !== H.me); return o.length ? o[Math.floor(Math.random() * o.length)].user_login : ''; },
'tw.sharedChat': async (v, H) => { const r = await H.get('/shared_chat/session', { broadcaster_id: H.me }); const x = (r.data || [])[0]; return x ? x.participants.length + ' Kanäle' : 'kein geteilter Chat'; },
'tw.streamInfo': async (v, H) => { const q = v.user ? { user_login: v.user } : { user_id: H.me }; const st = (await H.get('/streams', q)).data[0]; if (!st) return v.what === 'Live?' ? 'nein' : ''; const up = Math.floor((Date.now() - new Date(st.started_at)) / 60000); return ({ 'Live?': 'ja', Zuschauer: st.viewer_count, Titel: st.title, Kategorie: st.game_name, Uptime: Math.floor(up / 60) + 'h ' + (up % 60) + 'm' })[v.what]; },
'tw.subCount': async (v, H) => { return (await H.get('/subscriptions', { broadcaster_id: H.me, first: '1' })).total; },
'tw.subStatus': async (v, H) => { const r = await H.get('/subscriptions', { broadcaster_id: H.me, user_id: await H.uid(v.user) }); const x = r.data[0]; return x ? 'Tier ' + (parseInt(x.tier, 10) / 1000) : 'kein Sub'; },
'tw.teamInfo': async (v, H) => { const x = (await H.get('/teams', { name: v.team })).data[0]; return x ? x.team_display_name + ' · ' + x.users.length + ' Mitglieder' : ''; },
'tw.userColor': async (v, H) => { const r = await H.get('/chat/color', { user_id: await H.uid(v.user) }); return (r.data[0] || {}).color || ''; },
'tw.userInfo': async (v, H) => { const u = (await H.get('/users', { login: v.user.replace(/^@/, '') })).data[0]; if (!u) return ''; return ({ ID: u.id, Anzeigename: u.display_name, Beschreibung: u.description, Profilbild: u.profile_image_url, 'Erstellt am': new Date(u.created_at).toLocaleDateString('de-DE') })[v.what]; },
'tw.vips': async (v, H) => { const all = await H.all('/channels/vips', { broadcaster_id: H.me }); return all.map((x) => x.user_login).join(', '); },
'tw.powerups': null,
'tw.api': async (v, H) => { const p = v.path.replace(/^https:\/\/api\.twitch\.tv\/helix/, ''); const r = await H.raw(v.method, p, v.body ? JSON.parse(v.body) : undefined); return JSON.stringify(r); },
'tw.apiHeader': async (v, H) => { return JSON.stringify({ 'Client-Id': H.clientId, Authorization: 'Bearer ***' }); },
'twitch.clip': async (v, H) => { const r = await H.post('/clips', { broadcaster_id: H.me }); return 'https://clips.twitch.tv/' + r.data[0].id; },
'tw.esCreate': null,
'tw.marker': async (v, H) => { await H.post('/streams/markers', {}, { user_id: H.me, description: v.desc || undefined }); },
'tw.esDelete': async (v, H) => { await H.del('/eventsub/subscriptions', { id: v.id }); },
'tw.esList': async (v, H) => { const r = await H.get('/eventsub/subscriptions', {}); return r.data.map((x) => x.type + ' (' + x.status + ')').join(', '); },
'tw.adSchedule': async (v, H) => { const a = (await H.get('/channels/ads', { broadcaster_id: H.me })).data[0] || {}; return a.next_ad_at ? 'nächste Werbung ' + new Date(a.next_ad_at * 1000).toLocaleTimeString('de-DE') + ' · ' + a.snooze_count + ' Snoozes übrig' : 'keine geplante Werbung'; },
'tw.userStatus': async (v, H) => { const st = (await H.get('/streams', { user_login: v.user.replace(/^@/, '') })).data[0]; return st ? 'live' : 'offline'; },
'tw.videos': async (v, H) => { const r = await H.get('/videos', { user_id: H.me, type: v.kind, first: String(parseInt(v.count, 10) || 5) }); return r.data.map((x) => x.url).join(' '); },
'tw.snooze': async (v, H) => { await H.post('/channels/ads/schedule/snooze', { broadcaster_id: H.me }); },
'tw.addMod': async (v, H) => { await H.post('/moderation/moderators', { broadcaster_id: H.me, user_id: await H.uid(v.user) }); },
'tw.addSus': async (v, H) => { await H.post('/moderation/suspicious_users', { broadcaster_id: H.me, moderator_id: H.me }, { user_id: await H.uid(v.user), status: v.mode === 'Überwachen' ? 'ACTIVE_MONITORING' : 'RESTRICTED' }); },
'tw.addVip': async (v, H) => { await H.post('/channels/vips', { broadcaster_id: H.me, user_id: await H.uid(v.user) }); },
'tw.ban': async (v, H) => { await H.post('/moderation/bans', { broadcaster_id: H.me, moderator_id: H.me }, { data: { user_id: await H.uid(v.user), reason: v.reason || undefined } }); },
'tw.block': async (v, H) => { await H.put('/users/blocks', { target_user_id: await H.uid(v.user) }); },
'tw.cancelRaid': async (v, H) => { await H.del('/raids', { broadcaster_id: H.me }); },
'tw.automodGet': async (v, H) => { const a = (await H.get('/moderation/automod/settings', { broadcaster_id: H.me, moderator_id: H.me })).data[0]; return a ? 'Stufe ' + (a.overall_level === null ? 'individuell' : a.overall_level) : ''; },
'tw.modifyChannel': async (v, H) => { const b = {}; if (v.title) b.title = v.title; if (v.game) { const g = (await H.get('/games', { name: v.game })).data[0]; if (!g) throw new Error('Kategorie „' + v.game + '“ nicht gefunden'); b.game_id = g.id; } if (v.tags) b.tags = v.tags.split(',').map((x) => x.trim()).filter(Boolean); await H.patch('/channels', { broadcaster_id: H.me }, b); },
'tw.unblockTerm': async (v, H) => { const all = await H.all('/moderation/blocked_terms', { broadcaster_id: H.me, moderator_id: H.me }); const x = all.find((y) => y.text.toLowerCase() === v.term.toLowerCase()); if (!x) throw new Error('Begriff nicht gefunden'); await H.del('/moderation/blocked_terms', { broadcaster_id: H.me, moderator_id: H.me, id: x.id }); },
'tw.removeMod': async (v, H) => { await H.del('/moderation/moderators', { broadcaster_id: H.me, user_id: await H.uid(v.user) }); },
'tw.removeSus': async (v, H) => { await H.del('/moderation/suspicious_users', { broadcaster_id: H.me, moderator_id: H.me, user_id: await H.uid(v.user) }); },
'tw.removeVip': async (v, H) => { await H.del('/channels/vips', { broadcaster_id: H.me, user_id: await H.uid(v.user) }); },
'tw.ad': async (v, H) => { await H.post('/channels/commercial', {}, { broadcaster_id: H.me, length: parseInt(v.len, 10) }); },
'tw.automodSet': async (v, H) => { await H.put('/moderation/automod/settings', { broadcaster_id: H.me, moderator_id: H.me }, { overall_level: parseInt(v.level, 10) }); },
'tw.blockTerm': async (v, H) => { await H.post('/moderation/blocked_terms', { broadcaster_id: H.me, moderator_id: H.me }, { text: v.term }); },
'tw.emoteMode': async (v, H) => { await H.chatSet({ emote_mode: v.state === 'An' }); },
'tw.followerMode': async (v, H) => { await H.chatSet(v.state === 'An' ? { follower_mode: true, follower_mode_duration: parseInt(v.min, 10) || 0 } : { follower_mode: false }); },
'tw.shield': async (v, H) => { await H.put('/moderation/shield_mode', { broadcaster_id: H.me, moderator_id: H.me }, { is_active: v.state === 'An' }); },
'tw.slowMode': async (v, H) => { await H.chatSet(v.state === 'An' ? { slow_mode: true, slow_mode_wait_time: Math.max(3, parseInt(v.sec, 10) || 10) } : { slow_mode: false }); },
'tw.subMode': async (v, H) => { await H.chatSet({ subscriber_mode: v.state === 'An' }); },
'tw.uniqueChat': async (v, H) => { await H.chatSet({ unique_chat_mode: v.state === 'An' }); },
'tw.setColor': async (v, H) => { await H.put('/chat/color', { user_id: H.me, color: v.color }); },
'tw.raid': async (v, H) => { await H.post('/raids', { from_broadcaster_id: H.me, to_broadcaster_id: await H.uid(v.user) }); },
'tw.timeout': async (v, H) => { await H.post('/moderation/bans', { broadcaster_id: H.me, moderator_id: H.me }, { data: { user_id: await H.uid(v.user), duration: Math.max(1, parseInt(v.sec, 10) || 600), reason: v.reason || undefined } }); },
'tw.unban': async (v, H) => { await H.del('/moderation/bans', { broadcaster_id: H.me, moderator_id: H.me, user_id: await H.uid(v.user) }); },
'tw.unblock': async (v, H) => { await H.del('/users/blocks', { target_user_id: await H.uid(v.user) }); },
'tw.warn': async (v, H) => { await H.post('/moderation/warnings', { broadcaster_id: H.me, moderator_id: H.me }, { data: { user_id: await H.uid(v.user), reason: v.reason || 'Verwarnung' } }); },
'tw.poll': async (v, H) => { const ch = v.choices.split(',').map((x) => x.trim()).filter(Boolean).slice(0, 5).map((x) => ({ title: x })); const r = await H.post('/polls', {}, { broadcaster_id: H.me, title: v.title, choices: ch, duration: Math.max(15, Math.min(1800, parseInt(v.sec, 10) || 60)) }); H.state.poll = r.data[0].id; return r.data[0].id; },
'tw.prediction': async (v, H) => { const oc = v.outcomes.split(',').map((x) => x.trim()).filter(Boolean).slice(0, 10).map((x) => ({ title: x })); const r = await H.post('/predictions', {}, { broadcaster_id: H.me, title: v.title, outcomes: oc, prediction_window: Math.max(30, Math.min(1800, parseInt(v.sec, 10) || 120)) }); return r.data[0].id; },
'tw.prediction2': async (v, H) => { const r = await H.post('/predictions', {}, { broadcaster_id: H.me, title: v.title, outcomes: [{ title: v.a }, { title: v.b }], prediction_window: Math.max(30, Math.min(1800, parseInt(v.sec, 10) || 120)) }); return r.data[0].id; },
'tw.endPoll': async (v, H) => { const p = (await H.get('/polls', { broadcaster_id: H.me, first: '1' })).data[0]; if (!p) throw new Error('Keine Umfrage gefunden'); await H.patch('/polls', {}, { broadcaster_id: H.me, id: p.id, status: v.mode === 'Anzeigen' ? 'TERMINATED' : 'ARCHIVED' }); },
'tw.endPrediction': async (v, H) => { const p = (await H.get('/predictions', { broadcaster_id: H.me, first: '1' })).data[0]; if (!p) throw new Error('Keine Vorhersage gefunden'); const b = { broadcaster_id: H.me, id: p.id, status: v.mode === 'Sperren' ? 'LOCKED' : v.mode === 'Abbrechen' ? 'CANCELED' : 'RESOLVED' }; if (b.status === 'RESOLVED') { const o = p.outcomes.find((x) => x.title.toLowerCase() === v.winner.toLowerCase()); if (!o) throw new Error('Ausgang „' + v.winner + '“ nicht gefunden'); b.winning_outcome_id = o.id; } await H.patch('/predictions', {}, b); },
'tw.latestPP': async (v, H) => { const r = await H.get(v.kind === 'Umfrage' ? '/polls' : '/predictions', { broadcaster_id: H.me, first: '1' }); return (r.data[0] || {}).id || ''; },
'tw.ppResult': async (v, H) => { const x = (await H.get(v.kind === 'Umfrage' ? '/polls' : '/predictions', { broadcaster_id: H.me, first: '1' })).data[0]; if (!x) return ''; if (v.kind === 'Umfrage') return x.choices.map((c) => c.title + ': ' + c.votes).join(', '); const w = x.outcomes.find((o) => o.id === x.winning_outcome_id); return (w ? 'Gewinner: ' + w.title + ' · ' : '') + x.outcomes.map((o) => o.title + ': ' + (o.channel_points || 0) + ' Punkte').join(', '); },
};
this.SW = ['#8b7bff', '#4f8cff', '#ff5c93', '#2fcf96', '#ff9a3d', '#e3c84a'];
this.CATS = [
{ name: 'OBS', color: '#a99cff', bg: 'rgba(169,156,255,.14)', ext: 'eingebaut' },
{ name: 'Ablauf', color: '#c3c9df', bg: 'rgba(195,201,223,.12)', ext: 'eingebaut' },
{ name: 'Medien', color: '#6fd3c1', bg: 'rgba(111,211,193,.13)', ext: 'eingebaut' },
{ name: 'Twitch', color: '#c59cff', bg: 'rgba(197,156,255,.13)', ext: 'eingebaut' },
{ name: 'Commands', color: '#7fd1ff', bg: 'rgba(127,209,255,.12)', ext: 'eingebaut' },
{ name: 'Daten', color: '#ff9ec4', bg: 'rgba(255,158,196,.12)', ext: 'eingebaut' },
{ name: 'Buttons', color: '#ffd36b', bg: 'rgba(255,211,107,.12)', ext: 'eingebaut' },
{ name: 'System', color: '#9fc3d8', bg: 'rgba(159,195,216,.12)', ext: 'eingebaut' }
];
this.B = {
'core.group': { cat: 'Ablauf', name: 'Category', de: 'Kategorie', group: true, fields: [] },
'obs.scene': {"cat": "OBS", "sub": "Szenen", "name": "Switch Scene", "en": "Switch Scene", "fields": [{"key": "obs", "label": "OBS", "type": "select", "dyn": "obs", "options": [], "def": "Streaming-PC"}, {"key": "scene", "label": "Szene", "type": "select", "options": [], "def": ""}], "de": "Szene wechseln"},
'obs.sceneTrans': {"cat": "OBS", "sub": "Szenen", "name": "Change Scene Transition", "en": "Change Scene Transition", "fields": [{"key": "obs", "label": "OBS", "type": "select", "dyn": "obs", "options": [], "def": "Streaming-PC"}, {"key": "scene", "label": "Szene", "type": "select", "options": [], "def": ""}, {"key": "trans", "label": "Übergang", "type": "select", "options": ["Fade", "Cut", "Swipe", "Slide", "Stinger"], "def": "Fade"}, {"key": "dur", "label": "Dauer ms", "type": "number", "def": "300"}], "de": "Szenen-Übergang ändern"},
'obs.sceneTransRm': {"cat": "OBS", "sub": "Szenen", "name": "Remove Scene Transition", "en": "Remove Scene Transition", "fields": [{"key": "obs", "label": "OBS", "type": "select", "dyn": "obs", "options": [], "def": "Streaming-PC"}, {"key": "scene", "label": "Szene", "type": "select", "options": [], "def": ""}], "de": "Szenen-Übergang entfernen"},
'obs.transSet': {"cat": "OBS", "sub": "Szenen", "name": "Set Transition", "en": "Set Transition", "fields": [{"key": "obs", "label": "OBS", "type": "select", "dyn": "obs", "options": [], "def": "Streaming-PC"}, {"key": "trans", "label": "Übergang", "type": "select", "options": ["Fade", "Cut", "Swipe", "Slide", "Stinger"], "def": "Fade"}], "de": "Übergang festlegen"},
'obs.transSettings': {"cat": "OBS", "sub": "Szenen", "name": "Set Transition Settings", "en": "Set Transition Settings", "fields": [{"key": "obs", "label": "OBS", "type": "select", "dyn": "obs", "options": [], "def": "Streaming-PC"}, {"key": "trans", "label": "Übergang", "type": "select", "options": ["Fade", "Cut", "Swipe", "Slide", "Stinger"], "def": "Fade"}, {"key": "data", "label": "Einstellungen (JSON)", "type": "json", "def": "{ }", "wide": true}], "de": "Übergangs-Einstellungen"},
'obs.transDur': {"cat": "OBS", "sub": "Szenen", "name": "Set Transition Duration", "en": "Set Transition Duration", "fields": [{"key": "obs", "label": "OBS", "type": "select", "dyn": "obs", "options": [], "def": "Streaming-PC"}, {"key": "dur", "label": "Dauer ms", "type": "number", "def": "300"}], "de": "Übergangsdauer festlegen"},
'obs.sceneCreate': {"cat": "OBS", "sub": "Szenen", "name": "Create Scene", "en": "Create Scene", "fields": [{"key": "obs", "label": "OBS", "type": "select", "dyn": "obs", "options": [], "def": "Streaming-PC"}, {"key": "name", "label": "Name", "type": "text", "def": "Neue Szene"}], "de": "Szene erstellen"},
'obs.sceneList': {"cat": "OBS", "sub": "Szenen", "name": "OBS Get Scene List", "en": "OBS Get Scene List", "fields": [{"key": "obs", "label": "OBS", "type": "select", "dyn": "obs", "options": [], "def": "Streaming-PC"}, {"key": "var", "label": "Variable", "type": "text", "def": "szenen"}], "de": "Szenenliste abrufen"},
'obs.studioGet': {"cat": "OBS", "sub": "Szenen", "name": "Get Studio Mode Scene", "en": "Get Studio Mode Scene", "fields": [{"key": "obs", "label": "OBS", "type": "select", "dyn": "obs", "options": [], "def": "Streaming-PC"}, {"key": "var", "label": "Variable", "type": "text", "def": "vorschau"}], "de": "Studio-Modus-Szene abrufen"},
'obs.studioSet': {"cat": "OBS", "sub": "Szenen", "name": "Set Studio Mode Scene", "en": "Set Studio Mode Scene", "fields": [{"key": "obs", "label": "OBS", "type": "select", "dyn": "obs", "options": [], "def": "Streaming-PC"}, {"key": "scene", "label": "Szene", "type": "select", "options": [], "def": ""}], "de": "Studio-Modus-Szene festlegen"},
'obs.studioAct': {"cat": "OBS", "sub": "Szenen", "name": "Activate Studio Mode Scene", "en": "Activate Studio Mode Scene", "fields": [{"key": "obs", "label": "OBS", "type": "select", "dyn": "obs", "options": [], "def": "Streaming-PC"}], "de": "Studio-Modus-Szene aktivieren"},
'obs.srcPull': {"cat": "OBS", "sub": "Quellen", "name": "OBS Pull Source Value", "en": "Pull Source Value", "fields": [{"key": "obs", "label": "OBS", "type": "select", "dyn": "obs", "options": [], "def": "Streaming-PC"}, {"key": "scene", "label": "Szene", "type": "select", "options": [], "def": ""}, {"key": "source", "label": "Quelle", "type": "select", "options": [], "def": ""}, {"key": "prop", "label": "Wert", "type": "select", "options": ["Sichtbarkeit", "Position X", "Position Y", "Skalierung", "Rotation", "Lautstärke", "Stumm"], "def": "Sichtbarkeit"}, {"key": "var", "label": "Variable", "type": "text", "def": "wert"}], "de": "Quellenwert abrufen"},
'obs.source': {"cat": "OBS", "sub": "Quellen", "name": "Source Change Visibility", "en": "Change Visibility", "fields": [{"key": "obs", "label": "OBS", "type": "select", "dyn": "obs", "options": [], "def": "Streaming-PC"}, {"key": "scene", "label": "Szene", "type": "select", "options": [], "def": ""}, {"key": "source", "label": "Quelle", "type": "select", "options": [], "def": ""}, {"key": "state", "label": "Aktion", "type": "select", "options": ["Einblenden", "Ausblenden"], "def": "Einblenden"}], "de": "Sichtbarkeit ändern"},
'obs.srcToggle': {"cat": "OBS", "sub": "Quellen", "name": "Source Toggle Visibility", "en": "Toggle Visibility", "fields": [{"key": "obs", "label": "OBS", "type": "select", "dyn": "obs", "options": [], "def": "Streaming-PC"}, {"key": "scene", "label": "Szene", "type": "select", "options": [], "def": ""}, {"key": "source", "label": "Quelle", "type": "select", "options": [], "def": ""}], "de": "Sichtbarkeit umschalten"},
'obs.srcPos': {"cat": "OBS", "sub": "Quellen", "name": "Source Change Position", "en": "Change Position", "fields": [{"key": "obs", "label": "OBS", "type": "select", "dyn": "obs", "options": [], "def": "Streaming-PC"}, {"key": "scene", "label": "Szene", "type": "select", "options": [], "def": ""}, {"key": "source", "label": "Quelle", "type": "select", "options": [], "def": ""}, {"key": "x", "label": "X", "type": "number", "def": "0"}, {"key": "y", "label": "Y", "type": "number", "def": "0"}], "de": "Position ändern"},
'obs.srcScale': {"cat": "OBS", "sub": "Quellen", "name": "Source Change Scale", "en": "Change Scale", "fields": [{"key": "obs", "label": "OBS", "type": "select", "dyn": "obs", "options": [], "def": "Streaming-PC"}, {"key": "scene", "label": "Szene", "type": "select", "options": [], "def": ""}, {"key": "source", "label": "Quelle", "type": "select", "options": [], "def": ""}, {"key": "sx", "label": "Skal. X", "type": "number", "def": "1"}, {"key": "sy", "label": "Skal. Y", "type": "number", "def": "1"}], "de": "Skalierung ändern"},
'obs.srcRot': {"cat": "OBS", "sub": "Quellen", "name": "Source Change Rotation", "en": "Change Rotation", "fields": [{"key": "obs", "label": "OBS", "type": "select", "dyn": "obs", "options": [], "def": "Streaming-PC"}, {"key": "scene", "label": "Szene", "type": "select", "options": [], "def": ""}, {"key": "source", "label": "Quelle", "type": "select", "options": [], "def": ""}, {"key": "deg", "label": "Grad", "type": "number", "def": "0"}], "de": "Rotation ändern"},
'obs.srcVol': {"cat": "OBS", "sub": "Quellen", "name": "Source Change Volume", "en": "Change Volume", "fields": [{"key": "obs", "label": "OBS", "type": "select", "dyn": "obs", "options": [], "def": "Streaming-PC"}, {"key": "source", "label": "Audio-Quelle", "type": "select", "options": [], "def": ""}, {"key": "vol", "label": "Lautstärke %", "type": "number", "def": "80"}], "de": "Lautstärke ändern"},
'obs.srcCenter': {"cat": "OBS", "sub": "Quellen", "name": "Source Change Center Point", "en": "Change Center Point", "fields": [{"key": "obs", "label": "OBS", "type": "select", "dyn": "obs", "options": [], "def": "Streaming-PC"}, {"key": "scene", "label": "Szene", "type": "select", "options": [], "def": ""}, {"key": "source", "label": "Quelle", "type": "select", "options": [], "def": ""}, {"key": "align", "label": "Ausrichtung", "type": "select", "options": ["Mitte", "Oben links", "Oben", "Oben rechts", "Links", "Rechts", "Unten links", "Unten", "Unten rechts"], "def": "Mitte"}], "de": "Mittelpunkt ändern"},
'obs.srcCrop': {"cat": "OBS", "sub": "Quellen", "name": "Source Change Cropping", "en": "Change Cropping", "fields": [{"key": "obs", "label": "OBS", "type": "select", "dyn": "obs", "options": [], "def": "Streaming-PC"}, {"key": "scene", "label": "Szene", "type": "select", "options": [], "def": ""}, {"key": "source", "label": "Quelle", "type": "select", "options": [], "def": ""}, {"key": "l", "label": "Links", "type": "number", "def": "0"}, {"key": "r", "label": "Rechts", "type": "number", "def": "0"}, {"key": "t", "label": "Oben", "type": "number", "def": "0"}, {"key": "b", "label": "Unten", "type": "number", "def": "0"}], "de": "Zuschneiden"},
'obs.textGdi': {"cat": "OBS", "sub": "Quellen", "name": "Source Change Text (GDI+)", "en": "Source Change Text (GDI+)", "fields": [{"key": "obs", "label": "OBS", "type": "select", "dyn": "obs", "options": [], "def": "Streaming-PC"}, {"key": "source", "label": "Text-Quelle", "type": "select", "options": [], "def": ""}, {"key": "text", "label": "Text", "type": "text", "def": "Deaths: {deaths}", "wide": true}], "de": "Text ändern (GDI+)"},
'obs.textFt2': {"cat": "OBS", "sub": "Quellen", "name": "Source Change Text (FT2)", "en": "Source Change Text (FT2)", "fields": [{"key": "obs", "label": "OBS", "type": "select", "dyn": "obs", "options": [], "def": "Streaming-PC"}, {"key": "source", "label": "Text-Quelle", "type": "select", "options": [], "def": ""}, {"key": "text", "label": "Text", "type": "text", "def": "Deaths: {deaths}", "wide": true}], "de": "Text ändern (FT2)"},
'obs.srcSettings': {"cat": "OBS", "sub": "Quellen", "name": "Source Change Settings", "en": "Change Settings", "fields": [{"key": "obs", "label": "OBS", "type": "select", "dyn": "obs", "options": [], "def": "Streaming-PC"}, {"key": "source", "label": "Quelle", "type": "select", "options": [], "def": "", "pick": "srcopts"}, {"key": "data", "label": "Einstellungen (JSON)", "type": "json", "def": "{ }", "wide": true}], "de": "Quellen-Einstellungen ändern"},
'obs.mute': {"cat": "OBS", "sub": "Quellen", "name": "Source Mute", "en": "Mute", "fields": [{"key": "obs", "label": "OBS", "type": "select", "dyn": "obs", "options": [], "def": "Streaming-PC"}, {"key": "source", "label": "Audio-Quelle", "type": "select", "options": [], "def": ""}, {"key": "state", "label": "Aktion", "type": "select", "options": ["Stumm", "Ton an"], "def": "Stumm"}], "de": "Stummschalten"},
'obs.muteToggle': {"cat": "OBS", "sub": "Quellen", "name": "Source Toggle Mute", "en": "Toggle Mute", "fields": [{"key": "obs", "label": "OBS", "type": "select", "dyn": "obs", "options": [], "def": "Streaming-PC"}, {"key": "source", "label": "Audio-Quelle", "type": "select", "options": [], "def": ""}], "de": "Stumm umschalten"},
'obs.monitor': {"cat": "OBS", "sub": "Quellen", "name": "Source Audio Monitor Type", "en": "Audio Monitor Type", "fields": [{"key": "obs", "label": "OBS", "type": "select", "dyn": "obs", "options": [], "def": "Streaming-PC"}, {"key": "source", "label": "Audio-Quelle", "type": "select", "options": [], "def": ""}, {"key": "mon", "label": "Monitoring", "type": "select", "options": ["Aus", "Nur Monitor", "Monitor und Ausgabe"], "def": "Aus"}], "de": "Audio-Monitoring"},
'obs.srcCreate': {"cat": "OBS", "sub": "Quellen", "name": "Create Source", "en": "Create Source", "fields": [{"key": "obs", "label": "OBS", "type": "select", "dyn": "obs", "options": [], "def": "Streaming-PC"}, {"key": "scene", "label": "Szene", "type": "select", "options": [], "def": ""}, {"key": "name", "label": "Name", "type": "text", "def": "Neue Quelle"}, {"key": "kind", "label": "Typ", "type": "select", "options": ["Bild", "Medienquelle", "Text (GDI+)", "Browser", "Farbquelle"], "def": "Bild"}], "de": "Quelle erstellen"},
'obs.srcDelete': {"cat": "OBS", "sub": "Quellen", "name": "Delete Source", "en": "Delete Source", "fields": [{"key": "obs", "label": "OBS", "type": "select", "dyn": "obs", "options": [], "def": "Streaming-PC"}, {"key": "scene", "label": "Szene", "type": "select", "options": [], "def": ""}, {"key": "source", "label": "Quelle", "type": "select", "options": [], "def": ""}], "de": "Quelle löschen"},
'obs.srcDup': {"cat": "OBS", "sub": "Quellen", "name": "Duplicate Source", "en": "Duplicate Source", "fields": [{"key": "obs", "label": "OBS", "type": "select", "dyn": "obs", "options": [], "def": "Streaming-PC"}, {"key": "scene", "label": "Szene", "type": "select", "options": [], "def": ""}, {"key": "source", "label": "Quelle", "type": "select", "options": [], "def": ""}, {"key": "to", "label": "Ziel-Szene", "type": "select", "options": [], "def": ""}], "de": "Quelle duplizieren"},
'obs.blend': {"cat": "OBS", "sub": "Quellen", "name": "Source Change Blend Mode", "en": "Change Blend Mode", "fields": [{"key": "obs", "label": "OBS", "type": "select", "dyn": "obs", "options": [], "def": "Streaming-PC"}, {"key": "scene", "label": "Szene", "type": "select", "options": [], "def": ""}, {"key": "source", "label": "Quelle", "type": "select", "options": [], "def": ""}, {"key": "blend", "label": "Mischmodus", "type": "select", "options": ["Normal", "Addieren", "Subtrahieren", "Bildschirm", "Multiplizieren", "Aufhellen", "Abdunkeln"], "def": "Normal"}], "de": "Mischmodus ändern"},
'obs.shot': {"cat": "OBS", "sub": "Quellen", "name": "Source Save Screenshot", "en": "Source Save Screenshot", "fields": [{"key": "obs", "label": "OBS", "type": "select", "dyn": "obs", "options": [], "def": "Streaming-PC"}, {"key": "source", "label": "Quelle", "type": "select", "options": [], "def": ""}, {"key": "path", "label": "Speicherort", "type": "text", "def": "C:\\Stream\\screenshot.png", "wide": true}], "de": "Screenshot speichern"},
'obs.srcGetSet': {"cat": "OBS", "sub": "Quellen", "name": "Source Get Settings", "en": "Source Get Settings", "fields": [{"key": "obs", "label": "OBS", "type": "select", "dyn": "obs", "options": [], "def": "Streaming-PC"}, {"key": "source", "label": "Quelle", "type": "select", "options": [], "def": ""}, {"key": "var", "label": "Variable", "type": "text", "def": "einstellungen"}], "de": "Quellen-Einstellungen abrufen"},
'obs.srcList': {"cat": "OBS", "sub": "Quellen", "name": "OBS Get Source List", "en": "OBS Get Source List", "fields": [{"key": "obs", "label": "OBS", "type": "select", "dyn": "obs", "options": [], "def": "Streaming-PC"}, {"key": "scene", "label": "Szene", "type": "select", "options": [], "def": ""}, {"key": "var", "label": "Variable", "type": "text", "def": "quellen"}], "de": "Quellenliste abrufen"},
'obs.srcTransform': {"cat": "OBS", "sub": "Quellen", "name": "Source Get Transform", "en": "Source Get Transform", "fields": [{"key": "obs", "label": "OBS", "type": "select", "dyn": "obs", "options": [], "def": "Streaming-PC"}, {"key": "scene", "label": "Szene", "type": "select", "options": [], "def": ""}, {"key": "source", "label": "Quelle", "type": "select", "options": [], "def": ""}, {"key": "var", "label": "Variable", "type": "text", "def": "transform"}], "de": "Transformation abrufen"},
'obs.filterSettings': {"cat": "OBS", "sub": "Filter", "name": "Filter Change Settings", "en": "Filter Change Settings", "fields": [{"key": "obs", "label": "OBS", "type": "select", "dyn": "obs", "options": [], "def": "Streaming-PC"}, {"key": "source", "label": "Quelle", "type": "select", "options": [], "def": ""}, {"key": "filter", "label": "Filter", "type": "select", "options": [], "def": "", "pick": "filteropts"}, {"key": "data", "label": "Einstellungen (JSON)", "type": "json", "def": "{ }", "wide": true}], "de": "Filter-Einstellungen ändern"},
'obs.filter': {"cat": "OBS", "sub": "Filter", "name": "Filter Change Visibility", "en": "Filter Change Visibility", "fields": [{"key": "obs", "label": "OBS", "type": "select", "dyn": "obs", "options": [], "def": "Streaming-PC"}, {"key": "source", "label": "Quelle", "type": "select", "options": [], "def": ""}, {"key": "filter", "label": "Filter", "type": "select", "options": [], "def": ""}, {"key": "state", "label": "Aktion", "type": "select", "options": ["Einschalten", "Ausschalten"], "def": "Einschalten"}], "de": "Filter an/aus"},
'obs.filterToggle': {"cat": "OBS", "sub": "Filter", "name": "Filter Toggle Visibility", "en": "Filter Toggle Visibility", "fields": [{"key": "obs", "label": "OBS", "type": "select", "dyn": "obs", "options": [], "def": "Streaming-PC"}, {"key": "source", "label": "Quelle", "type": "select", "options": [], "def": ""}, {"key": "filter", "label": "Filter", "type": "select", "options": [], "def": ""}], "de": "Filter umschalten"},
'obs.filterGet': {"cat": "OBS", "sub": "Filter", "name": "Filter Get Settings", "en": "Filter Get Settings", "fields": [{"key": "obs", "label": "OBS", "type": "select", "dyn": "obs", "options": [], "def": "Streaming-PC"}, {"key": "source", "label": "Quelle", "type": "select", "options": [], "def": ""}, {"key": "filter", "label": "Filter", "type": "select", "options": [], "def": ""}, {"key": "var", "label": "Variable", "type": "text", "def": "filter"}], "de": "Filter-Einstellungen abrufen"},
'obs.mediaPlay': {"cat": "OBS", "sub": "Medien", "name": "Media Resume/Pause", "en": "Media Resume/Pause", "fields": [{"key": "obs", "label": "OBS", "type": "select", "dyn": "obs", "options": [], "def": "Streaming-PC"}, {"key": "source", "label": "Medienquelle", "type": "select", "options": [], "def": ""}], "de": "Wiedergabe / Pause"},
'obs.mediaRestart': {"cat": "OBS", "sub": "Medien", "name": "Media Restart", "en": "Media Restart", "fields": [{"key": "obs", "label": "OBS", "type": "select", "dyn": "obs", "options": [], "def": "Streaming-PC"}, {"key": "source", "label": "Medienquelle", "type": "select", "options": [], "def": ""}], "de": "Medium neu starten"},
'obs.mediaStop': {"cat": "OBS", "sub": "Medien", "name": "Media Stop", "en": "Media Stop", "fields": [{"key": "obs", "label": "OBS", "type": "select", "dyn": "obs", "options": [], "def": "Streaming-PC"}, {"key": "source", "label": "Medienquelle", "type": "select", "options": [], "def": ""}], "de": "Medium stoppen"},
'obs.mediaNext': {"cat": "OBS", "sub": "Medien", "name": "Media Next", "en": "Media Next", "fields": [{"key": "obs", "label": "OBS", "type": "select", "dyn": "obs", "options": [], "def": "Streaming-PC"}, {"key": "source", "label": "Medienquelle", "type": "select", "options": [], "def": ""}], "de": "Nächstes Medium"},
'obs.mediaPrev': {"cat": "OBS", "sub": "Medien", "name": "Media Previous", "en": "Media Previous", "fields": [{"key": "obs", "label": "OBS", "type": "select", "dyn": "obs", "options": [], "def": "Streaming-PC"}, {"key": "source", "label": "Medienquelle", "type": "select", "options": [], "def": ""}], "de": "Vorheriges Medium"},
'obs.mediaTime': {"cat": "OBS", "sub": "Medien", "name": "Media Set Time", "en": "Media Set Time", "fields": [{"key": "obs", "label": "OBS", "type": "select", "dyn": "obs", "options": [], "def": "Streaming-PC"}, {"key": "source", "label": "Medienquelle", "type": "select", "options": [], "def": ""}, {"key": "ms", "label": "Zeit ms", "type": "number", "def": "0"}], "de": "Medienzeit setzen"},
'obs.mPos': {"cat": "OBS", "sub": "Animation", "name": "Motion: Source Position", "en": "Motion: Source Position", "fields": [{"key": "obs", "label": "OBS", "type": "select", "dyn": "obs", "options": [], "def": "Streaming-PC"}, {"key": "scene", "label": "Szene", "type": "select", "options": [], "def": ""}, {"key": "source", "label": "Quelle", "type": "select", "options": [], "def": ""}, {"key": "x", "label": "X", "type": "number", "def": "0"}, {"key": "y", "label": "Y", "type": "number", "def": "0"}, {"key": "dur", "label": "Dauer ms", "type": "number", "def": "500"}, {"key": "ease", "label": "Kurve", "type": "select", "options": ["Linear", "Ease In", "Ease Out", "Ease In-Out"], "def": "Ease In-Out"}], "de": "Position animieren"},
'obs.mCurve': {"cat": "OBS", "sub": "Animation", "name": "Motion: Position Curve", "en": "Motion: Position Curve", "fields": [{"key": "obs", "label": "OBS", "type": "select", "dyn": "obs", "options": [], "def": "Streaming-PC"}, {"key": "scene", "label": "Szene", "type": "select", "options": [], "def": ""}, {"key": "source", "label": "Quelle", "type": "select", "options": [], "def": ""}, {"key": "x", "label": "X", "type": "number", "def": "0"}, {"key": "y", "label": "Y", "type": "number", "def": "0"}, {"key": "curve", "label": "Bogen", "type": "number", "def": "50"}, {"key": "dur", "label": "Dauer ms", "type": "number", "def": "500"}], "de": "Positionskurve"},
'obs.mScale': {"cat": "OBS", "sub": "Animation", "name": "Motion: Source Scale", "en": "Motion: Source Scale", "fields": [{"key": "obs", "label": "OBS", "type": "select", "dyn": "obs", "options": [], "def": "Streaming-PC"}, {"key": "scene", "label": "Szene", "type": "select", "options": [], "def": ""}, {"key": "source", "label": "Quelle", "type": "select", "options": [], "def": ""}, {"key": "sx", "label": "Skal. X", "type": "number", "def": "1"}, {"key": "sy", "label": "Skal. Y", "type": "number", "def": "1"}, {"key": "dur", "label": "Dauer ms", "type": "number", "def": "500"}, {"key": "ease", "label": "Kurve", "type": "select", "options": ["Linear", "Ease In", "Ease Out", "Ease In-Out"], "def": "Ease In-Out"}], "de": "Skalierung animieren"},
'obs.mRot': {"cat": "OBS", "sub": "Animation", "name": "Motion: Source Rotation", "en": "Motion: Source Rotation", "fields": [{"key": "obs", "label": "OBS", "type": "select", "dyn": "obs", "options": [], "def": "Streaming-PC"}, {"key": "scene", "label": "Szene", "type": "select", "options": [], "def": ""}, {"key": "source", "label": "Quelle", "type": "select", "options": [], "def": ""}, {"key": "deg", "label": "Grad", "type": "number", "def": "360"}, {"key": "dur", "label": "Dauer ms", "type": "number", "def": "500"}, {"key": "ease", "label": "Kurve", "type": "select", "options": ["Linear", "Ease In", "Ease Out", "Ease In-Out"], "def": "Ease In-Out"}], "de": "Rotation animieren"},
'obs.mVol': {"cat": "OBS", "sub": "Animation", "name": "Motion: Source Volume", "en": "Motion: Source Volume", "fields": [{"key": "obs", "label": "OBS", "type": "select", "dyn": "obs", "options": [], "def": "Streaming-PC"}, {"key": "source", "label": "Audio-Quelle", "type": "select", "options": [], "def": ""}, {"key": "unit", "label": "Einheit", "type": "select", "options": ["%", "dB"], "def": "%"}, {"key": "from", "label": "Start-Lautstärke (leer = aktuelle)", "type": "number", "def": ""}, {"key": "vol", "label": "Ziel-Lautstärke", "type": "number", "def": "0"}, {"key": "dur", "label": "Dauer ms", "type": "number", "def": "500"}, {"key": "ease", "label": "Kurve", "type": "select", "options": ["Linear", "Ease In", "Ease Out", "Ease In-Out"], "def": "Ease In-Out"}], "de": "Lautstärke von Start- zu Zielwert animieren (in % oder dB)"},
'obs.mCrop': {"cat": "OBS", "sub": "Animation", "name": "Motion: Change Cropping", "en": "Motion: Change Cropping", "fields": [{"key": "obs", "label": "OBS", "type": "select", "dyn": "obs", "options": [], "def": "Streaming-PC"}, {"key": "scene", "label": "Szene", "type": "select", "options": [], "def": ""}, {"key": "source", "label": "Quelle", "type": "select", "options": [], "def": ""}, {"key": "l", "label": "Links", "type": "number", "def": "0"}, {"key": "r", "label": "Rechts", "type": "number", "def": "0"}, {"key": "t", "label": "Oben", "type": "number", "def": "0"}, {"key": "b", "label": "Unten", "type": "number", "def": "0"}, {"key": "dur", "label": "Dauer ms", "type": "number", "def": "500"}], "de": "Zuschneiden animieren"},
'obs.mAlpha': {"cat": "OBS", "sub": "Animation", "name": "Motion: Alpha Filter", "en": "Motion: Alpha Filter", "fields": [{"key": "obs", "label": "OBS", "type": "select", "dyn": "obs", "options": [], "def": "Streaming-PC"}, {"key": "source", "label": "Quelle", "type": "select", "options": [], "def": ""}, {"key": "filter", "label": "Filter", "type": "select", "options": [], "def": ""}, {"key": "alpha", "label": "Deckkraft %", "type": "number", "def": "100"}, {"key": "dur", "label": "Dauer ms", "type": "number", "def": "500"}, {"key": "ease", "label": "Kurve", "type": "select", "options": ["Linear", "Ease In", "Ease Out", "Ease In-Out"], "def": "Ease In-Out"}], "de": "Deckkraft animieren"},
'obs.mFilter': {"cat": "OBS", "sub": "Animation", "name": "Motion: Filter Settings", "en": "Motion: Filter Settings", "fields": [{"key": "obs", "label": "OBS", "type": "select", "dyn": "obs", "options": [], "def": "Streaming-PC"}, {"key": "source", "label": "Quelle", "type": "select", "options": [], "def": ""}, {"key": "filter", "label": "Filter", "type": "select", "options": [], "def": ""}, {"key": "setting", "label": "Einstellung", "type": "select", "options": [], "def": "", "pick": "filter"}, {"key": "from", "label": "Startwert", "type": "number", "def": "0"}, {"key": "to", "label": "Endwert", "type": "number", "def": "100"}, {"key": "dur", "label": "Dauer ms", "type": "number", "def": "500"}, {"key": "ease", "label": "Kurve", "type": "select", "options": ["Linear", "Ease In", "Ease Out", "Ease In-Out"], "def": "Ease In-Out"}], "de": "Filter-Einstellungen animieren"},
'obs.recToggle': {"cat": "OBS", "sub": "Aufnahme", "name": "Toggle Recording", "en": "Toggle Recording", "fields": [{"key": "obs", "label": "OBS", "type": "select", "dyn": "obs", "options": [], "def": "Streaming-PC"}], "de": "Aufnahme umschalten"},
'obs.recChapter': {"cat": "OBS", "sub": "Aufnahme", "name": "Create Record Chapter", "en": "Create Record Chapter", "de": "Kapitelmarke in Aufnahme setzen", "fields": [{"key": "obs", "label": "OBS", "type": "select", "dyn": "obs", "options": [], "def": "Streaming-PC"}, {"key": "chapter", "label": "Kapitelname", "type": "text", "wide": true, "def": "Kapitel {zeit}"}]},
'obs.curScene': {"cat": "OBS", "sub": "Szenen", "name": "Get Current Scene", "en": "Get Current Scene", "de": "Aktive Szene abrufen", "fields": [{"key": "obs", "label": "OBS", "type": "select", "dyn": "obs", "options": [], "def": "Streaming-PC"}, {"key": "var", "label": "Variable", "type": "text", "def": "aktuelleSzene"}]},
'obs.hideSceneSrc': {"cat": "OBS", "sub": "Szenen", "name": "Hide Scene's Sources", "en": "Hide Scene's Sources", "de": "Alle Quellen einer Szene ausblenden", "fields": [{"key": "obs", "label": "OBS", "type": "select", "dyn": "obs", "options": [], "def": "Streaming-PC"}, {"key": "scene", "label": "Szene", "type": "select", "options": [], "def": ""}]},
'obs.randSceneSrc': {"cat": "OBS", "sub": "Szenen", "name": "Set Random Scene Source Visible", "en": "Set Random Scene Source Visible", "de": "Zufällige Quelle einer Szene einblenden", "fields": [{"key": "obs", "label": "OBS", "type": "select", "dyn": "obs", "options": [], "def": "Streaming-PC"}, {"key": "scene", "label": "Szene", "type": "select", "options": [], "def": ""}, {"key": "others", "label": "Andere Quellen", "type": "select", "options": ["Ausblenden", "Lassen"], "def": "Ausblenden"}]},
'obs.flip': {"cat": "OBS", "sub": "Quellen", "name": "Flip Source", "en": "Flip Source", "de": "Quelle spiegeln", "fields": [{"key": "obs", "label": "OBS", "type": "select", "dyn": "obs", "options": [], "def": "Streaming-PC"}, {"key": "scene", "label": "Szene", "type": "select", "options": [], "def": ""}, {"key": "source", "label": "Quelle", "type": "select", "options": [], "def": ""}, {"key": "dir", "label": "Richtung", "type": "select", "options": ["Horizontal", "Vertikal", "Beide"], "def": "Horizontal"}]},
'obs.audioTrack': {"cat": "OBS", "sub": "Quellen", "name": "Set Source Audio Track State", "en": "Set Source Audio Track State", "de": "Audiospur einer Quelle an/aus", "fields": [{"key": "obs", "label": "OBS", "type": "select", "dyn": "obs", "options": [], "def": "Streaming-PC"}, {"key": "source", "label": "Audio-Quelle", "type": "select", "options": [], "def": ""}, {"key": "track", "label": "Spur", "type": "select", "options": ["1", "2", "3", "4", "5", "6"], "def": "1"}, {"key": "state", "label": "Aktion", "type": "select", "options": ["An", "Aus", "Umschalten"], "def": "An"}]},
'obs.hideGroupSrc': {"cat": "OBS", "sub": "Quellen", "name": "Hide Group's Sources", "en": "Hide Group's Sources", "de": "Alle Quellen einer Gruppe ausblenden", "fields": [{"key": "obs", "label": "OBS", "type": "select", "dyn": "obs", "options": [], "def": "Streaming-PC"}, {"key": "group", "label": "Gruppe", "type": "select", "options": [], "def": ""}]},
'obs.randGroupSrc': {"cat": "OBS", "sub": "Quellen", "name": "Set Random Group Source Visible", "en": "Set Random Group Source Visible", "de": "Zufällige Quelle einer Gruppe einblenden", "fields": [{"key": "obs", "label": "OBS", "type": "select", "dyn": "obs", "options": [], "def": "Streaming-PC"}, {"key": "group", "label": "Gruppe", "type": "select", "options": [], "def": ""}, {"key": "others", "label": "Andere Quellen", "type": "select", "options": ["Ausblenden", "Lassen"], "def": "Ausblenden"}]},
'obs.browserUrl': {"cat": "OBS", "sub": "Quellen", "name": "Set Browser Source URL", "en": "Set Browser Source URL", "de": "URL einer Browserquelle ändern", "fields": [{"key": "obs", "label": "OBS", "type": "select", "dyn": "obs", "options": [], "def": "Streaming-PC"}, {"key": "source", "label": "Browserquelle", "type": "select", "options": [], "def": ""}, {"key": "url", "label": "URL", "type": "text", "wide": true, "def": "https://"}]},
'obs.imageFile': {"cat": "OBS", "sub": "Quellen", "name": "Set Image Source File", "en": "Set Image Source File", "de": "Bild einer Bildquelle tauschen", "fields": [{"key": "obs", "label": "OBS", "type": "select", "dyn": "obs", "options": [], "def": "Streaming-PC"}, {"key": "source", "label": "Bildquelle", "type": "select", "options": [], "def": ""}, {"key": "file", "label": "Datei", "type": "text", "wide": true, "def": "C:\\Bilder\\bild.png"}]},
'obs.mediaFile': {"cat": "OBS", "sub": "Quellen", "name": "Set Media Source File", "en": "Set Media Source File", "de": "Datei einer Medienquelle tauschen", "fields": [{"key": "obs", "label": "OBS", "type": "select", "dyn": "obs", "options": [], "def": "Streaming-PC"}, {"key": "source", "label": "Medienquelle", "type": "select", "options": [], "def": ""}, {"key": "file", "label": "Datei", "type": "text", "wide": true, "def": "C:\\Videos\\clip.mp4"}]},
'obs.colorSrc': {"cat": "OBS", "sub": "Quellen", "name": "Set Color Source Color", "en": "Set Color Source Color", "de": "Farbe einer Farbquelle ändern", "fields": [{"key": "obs", "label": "OBS", "type": "select", "dyn": "obs", "options": [], "def": "Streaming-PC"}, {"key": "source", "label": "Farbquelle", "type": "select", "options": [], "def": ""}, {"key": "color", "label": "Farbe (#RRGGBB)", "type": "text", "def": "#ff0082"}, {"key": "alpha", "label": "Deckkraft %", "type": "number", "def": "100"}]},
'obs.hideFilters': {"cat": "OBS", "sub": "Filter", "name": "Hide Source's Filters", "en": "Hide Source's Filters", "de": "Alle Filter einer Quelle ausschalten", "fields": [{"key": "obs", "label": "OBS", "type": "select", "dyn": "obs", "options": [], "def": "Streaming-PC"}, {"key": "source", "label": "Quelle", "type": "select", "options": [], "def": ""}]},
'obs.randFilter': {"cat": "OBS", "sub": "Filter", "name": "Set State of a Random Filter", "en": "Set State of a Random Filter", "de": "Zufälligen Filter schalten", "fields": [{"key": "obs", "label": "OBS", "type": "select", "dyn": "obs", "options": [], "def": "Streaming-PC"}, {"key": "source", "label": "Quelle", "type": "select", "options": [], "def": ""}, {"key": "state", "label": "Aktion", "type": "select", "options": ["Einschalten", "Ausschalten", "Umschalten"], "def": "Einschalten"}]},
'obs.recStart': {"cat": "OBS", "sub": "Aufnahme", "name": "Start Recording", "en": "Start Recording", "fields": [{"key": "obs", "label": "OBS", "type": "select", "dyn": "obs", "options": [], "def": "Streaming-PC"}], "de": "Aufnahme starten"},
'obs.recStop': {"cat": "OBS", "sub": "Aufnahme", "name": "Stop Recording", "en": "Stop Recording", "fields": [{"key": "obs", "label": "OBS", "type": "select", "dyn": "obs", "options": [], "def": "Streaming-PC"}], "de": "Aufnahme stoppen"},
'obs.recPause': {"cat": "OBS", "sub": "Aufnahme", "name": "Pause Recording", "en": "Pause Recording", "fields": [{"key": "obs", "label": "OBS", "type": "select", "dyn": "obs", "options": [], "def": "Streaming-PC"}], "de": "Aufnahme pausieren"},
'obs.recResume': {"cat": "OBS", "sub": "Aufnahme", "name": "Resume Recording", "en": "Resume Recording", "fields": [{"key": "obs", "label": "OBS", "type": "select", "dyn": "obs", "options": [], "def": "Streaming-PC"}], "de": "Aufnahme fortsetzen"},
'obs.replay': {"cat": "OBS", "sub": "Aufnahme", "name": "Control Replay Buffer", "en": "Control Replay Buffer", "fields": [{"key": "obs", "label": "OBS", "type": "select", "dyn": "obs", "options": [], "def": "Streaming-PC"}, {"key": "state", "label": "Aktion", "type": "select", "options": ["Starten", "Stoppen", "Umschalten"], "def": "Starten"}], "de": "Replay-Buffer steuern"},
'obs.replaySave': {"cat": "OBS", "sub": "Aufnahme", "name": "Save Replay Buffer", "en": "Save Replay Buffer", "fields": [{"key": "obs", "label": "OBS", "type": "select", "dyn": "obs", "options": [], "def": "Streaming-PC"}], "de": "Replay speichern"},
'obs.replayLast': {"cat": "OBS", "sub": "Aufnahme", "name": "Get Last Replay Buffer", "en": "Get Last Replay Buffer", "fields": [{"key": "obs", "label": "OBS", "type": "select", "dyn": "obs", "options": [], "def": "Streaming-PC"}, {"key": "var", "label": "Variable", "type": "text", "def": "replay"}], "de": "Letztes Replay abrufen"},
'obs.replayStatus': {"cat": "OBS", "sub": "Aufnahme", "name": "Get Replay Buffer Status", "en": "Get Replay Buffer Status", "fields": [{"key": "obs", "label": "OBS", "type": "select", "dyn": "obs", "options": [], "def": "Streaming-PC"}, {"key": "var", "label": "Variable", "type": "text", "def": "replay_aktiv"}], "de": "Replay-Buffer-Status"},
'obs.recStatus': {"cat": "OBS", "sub": "Aufnahme", "name": "Get Recording Status", "en": "Get Recording Status", "fields": [{"key": "obs", "label": "OBS", "type": "select", "dyn": "obs", "options": [], "def": "Streaming-PC"}, {"key": "var", "label": "Variable", "type": "text", "def": "aufnahme"}], "de": "Aufnahme-Status abrufen"},
'obs.streamToggle': {"cat": "OBS", "sub": "Streaming", "name": "Toggle Streaming", "en": "Toggle Streaming", "fields": [{"key": "obs", "label": "OBS", "type": "select", "dyn": "obs", "options": [], "def": "Streaming-PC"}], "de": "Stream umschalten"},
'obs.streamStart': {"cat": "OBS", "sub": "Streaming", "name": "Start Streaming", "en": "Start Streaming", "fields": [{"key": "obs", "label": "OBS", "type": "select", "dyn": "obs", "options": [], "def": "Streaming-PC"}], "de": "Stream starten"},
'obs.streamStop': {"cat": "OBS", "sub": "Streaming", "name": "Stop Streaming", "en": "Stop Streaming", "fields": [{"key": "obs", "label": "OBS", "type": "select", "dyn": "obs", "options": [], "def": "Streaming-PC"}], "de": "Stream stoppen"},
'obs.streamStatus': {"cat": "OBS", "sub": "Streaming", "name": "Get Stream Status", "en": "Get Stream Status", "fields": [{"key": "obs", "label": "OBS", "type": "select", "dyn": "obs", "options": [], "def": "Streaming-PC"}, {"key": "var", "label": "Variable", "type": "text", "def": "live"}], "de": "Stream-Status abrufen"},
'obs.caption': {"cat": "OBS", "sub": "Streaming", "name": "Set Stream Caption", "en": "Set Stream Caption", "fields": [{"key": "obs", "label": "OBS", "type": "select", "dyn": "obs", "options": [], "def": "Streaming-PC"}, {"key": "text", "label": "Untertitel", "type": "text", "def": "Hallo Chat!", "wide": true}], "de": "Untertitel senden"},
'obs.request': {"cat": "OBS", "sub": "Allgemein", "name": "Send OBS Request", "en": "Send OBS Request", "fields": [{"key": "obs", "label": "OBS", "type": "select", "dyn": "obs", "options": [], "def": "Streaming-PC"}, {"key": "req", "label": "Request", "type": "text", "def": "GetVersion"}, {"key": "data", "label": "Daten (JSON)", "type": "json", "def": "{ }", "wide": true}, {"key": "var", "label": "Variable", "type": "text", "def": "antwort"}], "de": "OBS-Request senden"},
'obs.eventPull': {"cat": "OBS", "sub": "Allgemein", "name": "Event Pull", "en": "Event Pull", "fields": [{"key": "obs", "label": "OBS", "type": "select", "dyn": "obs", "options": [], "def": "Streaming-PC"}, {"key": "event", "label": "Event", "type": "select", "options": ["Szene gewechselt", "Stream gestartet", "Aufnahme gestartet", "Quelle sichtbar"], "def": "Szene gewechselt"}, {"key": "var", "label": "Variable", "type": "text", "def": "event"}], "de": "Event abrufen"},
'obs.studio': {"cat": "OBS", "sub": "Allgemein", "name": "Change Studio Mode", "en": "Change Studio Mode", "fields": [{"key": "obs", "label": "OBS", "type": "select", "dyn": "obs", "options": [], "def": "Streaming-PC"}, {"key": "state", "label": "Aktion", "type": "select", "options": ["An", "Aus", "Umschalten"], "def": "An"}], "de": "Studio-Modus ändern"},
'obs.hotkey': {"cat": "OBS", "sub": "Allgemein", "name": "Trigger OBS Hotkey Name", "en": "Trigger OBS Hotkey Name", "fields": [{"key": "obs", "label": "OBS", "type": "select", "dyn": "obs", "options": [], "def": "Streaming-PC"}, {"key": "name", "label": "Hotkey-Name", "type": "text", "def": "OBSBasic.StartStreaming", "wide": true}], "de": "Hotkey auslösen (Name)"},
'obs.hotkeySeq': {"cat": "OBS", "sub": "Allgemein", "name": "Trigger OBS Hotkey Sequence", "en": "Trigger OBS Hotkey Sequence", "fields": [{"key": "obs", "label": "OBS", "type": "select", "dyn": "obs", "options": [], "def": "Streaming-PC"}, {"key": "keys", "label": "Tasten", "type": "text", "def": "Strg+Shift+F1"}], "de": "Hotkey auslösen (Tasten)"},
'obs.vcam': {"cat": "OBS", "sub": "Allgemein", "name": "Control Virtual Camera", "en": "Control Virtual Camera", "fields": [{"key": "obs", "label": "OBS", "type": "select", "dyn": "obs", "options": [], "def": "Streaming-PC"}, {"key": "state", "label": "Aktion", "type": "select", "options": ["Starten", "Stoppen", "Umschalten"], "def": "Starten"}], "de": "Virtuelle Kamera steuern"},
'obs.vcamStatus': {"cat": "OBS", "sub": "Allgemein", "name": "Get Virtual Camera Status", "en": "Get Virtual Camera Status", "fields": [{"key": "obs", "label": "OBS", "type": "select", "dyn": "obs", "options": [], "def": "Streaming-PC"}, {"key": "var", "label": "Variable", "type": "text", "def": "vcam"}], "de": "Virtuelle Kamera Status"},
'obs.stats': {"cat": "OBS", "sub": "Allgemein", "name": "Get Stats", "en": "Get Stats", "fields": [{"key": "obs", "label": "OBS", "type": "select", "dyn": "obs", "options": [], "def": "Streaming-PC"}, {"key": "var", "label": "Variable", "type": "text", "def": "stats"}], "de": "Statistiken abrufen"},
'obs.eventSub': {"cat": "OBS", "sub": "Allgemein", "name": "Event Subscription", "en": "Event Subscription", "fields": [{"key": "obs", "label": "OBS", "type": "select", "dyn": "obs", "options": [], "def": "Streaming-PC"}, {"key": "group", "label": "Events", "type": "select", "options": ["Alle", "Allgemein", "Szenen", "Eingänge", "Ausgaben", "Medien"], "def": "Alle"}, {"key": "state", "label": "Aktion", "type": "select", "options": ["Abonnieren", "Abbestellen"], "def": "Abonnieren"}], "de": "Event-Abo"},
'core.wait': { hidden: true, cat: 'Ablauf', name: 'Timer', de: 'Warten', fields: [{ key: 'ms', label: 'ms', type: 'number', def: '2000' }] },
'core.waitMotion': { hidden: true, cat: 'Ablauf', name: 'Wait for Motion', de: 'Auf Animationen warten', wm: true, fields: [] },
'core.if': { cat: 'Ablauf', name: 'If Statement', de: 'If Statement', group: true, branches: true, fields: [{ key: 'a', label: 'Wert', type: 'text', def: '{deaths}' }, { key: 'op', label: 'Vergleich', type: 'select', options: ['==', '!=', '>', '<', '>=', '<=', 'enthält'], def: '>' }, { key: 'b', label: 'Wert', type: 'text', def: '10' }, { key: 'ci', label: 'Groß/Klein ignorieren', type: 'select', options: ['Nein', 'Ja'], def: 'Nein' }] },
'core.local': { cat: 'Ablauf', name: 'Local Variable', de: 'Lokale Variable', fields: [{ key: 'name', label: 'Variablen-Name', type: 'text', def: 'zaehler' }, { key: 'op', label: 'Operator', type: 'select', options: ['=', '+=', '-=', '*=', '/=', 'mod', 'div', 'concat', '&=', '^=', '|=', '<<', '>>', 'sin', 'cos', 'tan', 'log10', 'sqrt'], def: '=' }, { key: 'val', label: "Variable / Nummer / 'String'", type: 'text', def: '0', wide: true }] },
'core.var': { cat: 'Ablauf', name: 'Set Variable', de: 'Variable setzen', fields: [{ key: 'name', label: 'Name', type: 'text', def: 'deaths' }, { key: 'val', label: 'Wert', type: 'text', def: '{deaths} + 1' }] },
'core.switch': {"cat": "Ablauf", "sub": "Logik & Schleifen", "name": "Switch", "de": "Mehrfach-Verzweigung: führt den passenden Case aus", "fields": [{"key": "val", "label": "Wert", "type": "text", "def": "{x}"}, {"key": "ci", "label": "Groß/Klein ignorieren", "type": "select", "options": ["Nein", "Ja"], "def": "Nein"}], "group": true, "ctl": "SWITCH"},
'core.case': {"cat": "Ablauf", "sub": "Logik & Schleifen", "name": "Case", "de": "Fall innerhalb eines Switch („default“ = wenn nichts passt)", "fields": [{"key": "text", "label": "Wert", "type": "text", "def": "1"}], "group": true, "ctl": "CASE"},
'core.repeat': {"cat": "Ablauf", "sub": "Logik & Schleifen", "name": "Repeat", "de": "Befehle sofort X-mal wiederholen", "fields": [{"key": "n", "label": "Anzahl", "type": "number", "def": "3"}, {"key": "var", "label": "Zähler-Variable", "type": "text", "def": "i"}], "group": true, "ctl": "REPEAT"},
'core.reenable': {"cat": "Ablauf", "sub": "Logik & Schleifen", "name": "Re-enable", "de": "Befehle X-mal mit Pause wiederholen", "fields": [{"key": "ms", "label": "Pause (ms)", "type": "number", "def": "1000"}, {"key": "n", "label": "Anzahl", "type": "number", "def": "3"}, {"key": "var", "label": "Zähler-Variable", "type": "text", "def": "i"}], "group": true, "ctl": "LOOP"},
'core.while': {"cat": "Ablauf", "sub": "Logik & Schleifen", "name": "While", "de": "Wiederholen, solange die Bedingung zutrifft", "fields": [{"key": "a", "label": "Wert", "type": "text", "def": "{i}"}, {"key": "op", "label": "Vergleich", "type": "select", "options": ["==", "!=", ">", "<", ">=", "<=", "enthält"], "def": "<"}, {"key": "b", "label": "Wert", "type": "text", "def": "5"}, {"key": "ci", "label": "Groß/Klein ignorieren", "type": "select", "options": ["Nein", "Ja"], "def": "Nein"}, {"key": "max", "label": "Max. Durchläufe", "type": "number", "def": "1000"}], "group": true, "ctl": "WHILE"},
'core.try': {"cat": "Ablauf", "sub": "Logik & Schleifen", "name": "Try Block", "de": "Fehler im Block abfangen, statt den Button abzubrechen", "fields": [], "group": true, "ctl": "TRY"},
'core.break': {"cat": "Ablauf", "sub": "Logik & Schleifen", "name": "Break", "de": "Schleife oder Switch verlassen", "fields": [{"key": "op", "label": "Bedingung", "type": "select", "options": ["immer", "==", "!=", ">", "<", ">=", "<=", "enthält"], "def": "immer"}, {"key": "a", "label": "Wert", "type": "text", "def": "{x}"}, {"key": "b", "label": "Wert", "type": "text", "def": "0"}, {"key": "ci", "label": "Groß/Klein ignorieren", "type": "select", "options": ["Nein", "Ja"], "def": "Nein"}]},
'core.continue': {"cat": "Ablauf", "sub": "Logik & Schleifen", "name": "Continue", "de": "Zum nächsten Schleifendurchlauf springen", "fields": [{"key": "op", "label": "Bedingung", "type": "select", "options": ["immer", "==", "!=", ">", "<", ">=", "<=", "enthält"], "def": "immer"}, {"key": "a", "label": "Wert", "type": "text", "def": "{x}"}, {"key": "b", "label": "Wert", "type": "text", "def": "0"}, {"key": "ci", "label": "Groß/Klein ignorieren", "type": "select", "options": ["Nein", "Ja"], "def": "Nein"}]},
'core.exit': {"cat": "Ablauf", "sub": "Logik & Schleifen", "name": "Exit", "de": "Restliche Befehle dieses Buttons überspringen", "fields": [{"key": "op", "label": "Bedingung", "type": "select", "options": ["immer", "==", "!=", ">", "<", ">=", "<=", "enthält"], "def": "immer"}, {"key": "a", "label": "Wert", "type": "text", "def": "{x}"}, {"key": "b", "label": "Wert", "type": "text", "def": "0"}, {"key": "ci", "label": "Groß/Klein ignorieren", "type": "select", "options": ["Nein", "Ja"], "def": "Nein"}]},
'core.waitFor': {"cat": "Ablauf", "sub": "Warten", "name": "Wait For", "de": "Warten auf Zeit, Animationen, Medien, Sounds oder Variablen", "wm": true, "fields": [{"key": "mode", "label": "Warten auf", "type": "select", "options": ["Zeit", "Animationen", "Medienquelle (OBS)", "Sound", "Variable existiert", "Variable hat Wert"], "def": "Zeit"}, {"key": "ms", "label": "Dauer (ms)", "type": "number", "def": "2000", "when": ["mode", ["Zeit"]]}, {"key": "obs", "label": "OBS", "type": "select", "dyn": "obs", "options": [], "def": "Streaming-PC", "when": ["mode", ["Medienquelle (OBS)"]]}, {"key": "source", "label": "Medienquelle", "type": "select", "options": [], "def": "", "when": ["mode", ["Medienquelle (OBS)"]]}, {"key": "save", "label": "Länge speichern als (Variable, ms, optional)", "type": "text", "def": "", "when": ["mode", ["Medienquelle (OBS)"]]}, {"key": "name", "label": "Variable", "type": "text", "def": "antwort", "when": ["mode", ["Variable existiert", "Variable hat Wert"]]}, {"key": "op", "label": "Vergleich", "type": "select", "options": ["==", "!=", ">", "<", ">=", "<=", "enthält"], "def": "==", "when": ["mode", ["Variable hat Wert"]]}, {"key": "val", "label": "Wert", "type": "text", "def": "fertig", "when": ["mode", ["Variable hat Wert"]]}, {"key": "ci", "label": "Groß/Klein ignorieren", "type": "select", "options": ["Nein", "Ja"], "def": "Nein", "when": ["mode", ["Variable hat Wert"]]}, {"key": "timeout", "label": "Timeout (ms, 0 = 60 s)", "type": "number", "def": "0", "when": ["mode", ["Medienquelle (OBS)", "Sound", "Variable existiert", "Variable hat Wert"]]}]},
'core.waitVarExists': { "hidden": true,"cat": "Ablauf", "sub": "Warten", "name": "Wait Until Variable Exists", "de": "Warten, bis eine Variable existiert", "fields": [{"key": "name", "label": "Variable", "type": "text", "def": "antwort"}, {"key": "timeout", "label": "Timeout (ms, 0 = nie)", "type": "number", "def": "0"}]},
'core.waitVarIs': { "hidden": true,"cat": "Ablauf", "sub": "Warten", "name": "Wait Until Variable Is", "de": "Warten, bis eine Variable einen Wert hat", "fields": [{"key": "name", "label": "Variable", "type": "text", "def": "status"}, {"key": "op", "label": "Vergleich", "type": "select", "options": ["==", "!=", ">", "<", ">=", "<=", "enthält"], "def": "=="}, {"key": "val", "label": "Wert", "type": "text", "def": "fertig"}, {"key": "ci", "label": "Groß/Klein ignorieren", "type": "select", "options": ["Nein", "Ja"], "def": "Nein"}, {"key": "timeout", "label": "Timeout (ms, 0 = nie)", "type": "number", "def": "0"}]},
'core.askChoice': {"cat": "Ablauf", "sub": "Warten", "name": "Wait For User Choice", "de": "Ja/Nein-Abfrage anzeigen und warten", "fields": [{"key": "msg", "label": "Nachricht", "type": "text", "def": "Weitermachen?", "wide": true}, {"key": "save", "label": "Speichern als (Variable)", "type": "text", "def": "auswahl"}]},
'core.askInput': {"cat": "Ablauf", "sub": "Warten", "name": "Wait For User Input", "de": "Texteingabe anzeigen und warten", "fields": [{"key": "msg", "label": "Nachricht", "type": "text", "def": "Bitte Text eingeben", "wide": true}, {"key": "def", "label": "Standardwert", "type": "text", "def": ""}, {"key": "save", "label": "Speichern als (Variable)", "type": "text", "def": "eingabe"}]},
'core.askDialog': {"cat": "Ablauf", "sub": "Warten", "name": "Wait for Dialog", "de": "Auswahl mit eigenen Optionen anzeigen und warten", "fields": [{"key": "msg", "label": "Nachricht", "type": "text", "def": "Was soll passieren?", "wide": true}, {"key": "opts", "label": "Optionen (mit Komma)", "type": "text", "def": "Szene A, Szene B, Abbrechen", "wide": true}, {"key": "save", "label": "Speichern als (Variable)", "type": "text", "def": "auswahl"}]},
'data.sanitize': {"cat": "Daten", "sub": "Utilities", "name": "Sanitizer", "de": "Text bereinigen: Emojis, Cheers, Zahlen … entfernen", "fields": [{"key": "mode", "label": "Entfernen", "type": "select", "options": ["Emojis", "Cheers (Bits)", "Emojis + Cheers", "Für TTS (Emojis, Cheers, Links)", "Links (URLs)", "@Erwähnungen", "Zahlen", "Buchstaben", "Sonderzeichen", "Alle Leerzeichen", "Doppelte Leerzeichen", "Zeilenumbrüche", "Nur Buchstaben und Zahlen behalten"], "def": "Emojis"}, {"key": "text", "label": "Text", "type": "text", "def": "{message}", "wide": true}, {"key": "save", "label": "Speichern als (Variable)", "type": "text", "def": "bereinigt"}]},
'data.script': {"cat": "Daten", "sub": "Erweitert", "name": "Run Script", "de": "JavaScript-Code ausführen", "fields": [{"key": "code", "label": "JavaScript", "type": "code", "def": "// Beispiel: Zufallszahl für den Zuschauer\nconst user = getVar('user') || 'Chat';\nconst zahl = Math.floor(Math.random() * 100) + 1;\nsetVar('zahl', zahl);\nlog('Zahl für ' + user + ': ' + zahl);\nreturn 'Hallo ' + user + ', deine Zahl ist ' + zahl + '!';"}, {"key": "save", "label": "Rückgabe speichern als (Variable)", "type": "text", "def": "ergebnis"}, {"key": "timeout", "label": "Zeitlimit ms", "type": "number", "def": "5000"}]},
'data.setString': {"cat": "Daten", "sub": "Variablen", "name": "Set String Variable", "de": "Textvariable setzen oder anhängen", "fields": [{"key": "name", "label": "Variable", "type": "text", "def": "text"}, {"key": "rel", "label": "Modus", "type": "select", "options": ["Ersetzen", "Anhängen"], "def": "Ersetzen"}, {"key": "text", "label": "Text", "type": "text", "def": "Hallo {user}", "wide": true}]},
'data.setBtnVar': {"cat": "Daten", "sub": "Variablen", "name": "Set Button Variable", "de": "Button-Variable setzen", "fields": [{"key": "btn", "label": "Button-ID (leer = dieser Button)", "type": "text", "def": ""}, {"key": "name", "label": "Variable", "type": "text", "def": "zaehler"}, {"key": "op", "label": "Operator", "type": "select", "options": ["=", "+=", "-=", "*=", "/=", "concat"], "def": "="}, {"key": "val", "label": "Wert", "type": "text", "def": "1"}]},
'data.setBool': {"cat": "Daten", "sub": "Variablen", "name": "Set Boolean", "de": "Wahr/Falsch-Variable setzen (1/0)", "fields": [{"key": "save", "label": "Variable", "type": "text", "def": "aktiv"}, {"key": "val", "label": "Wert", "type": "select", "options": ["true", "false"], "def": "true"}]},
'data.getBtnVar': {"cat": "Daten", "sub": "Variablen", "name": "Get Button Variable", "de": "Button-Variable lesen", "fields": [{"key": "btn", "label": "Button-ID (leer = dieser Button)", "type": "text", "def": ""}, {"key": "name", "label": "Variable", "type": "text", "def": "zaehler"}, {"key": "save", "label": "Speichern als (Variable)", "type": "text", "def": "wert"}]},
'data.getGlobal': {"cat": "Daten", "sub": "Variablen", "name": "Get Global Variable", "de": "Globale Variable in lokale Variable lesen", "fields": [{"key": "name", "label": "Globale Variable", "type": "text", "def": "deaths"}, {"key": "save", "label": "Speichern als (Variable)", "type": "text", "def": "wert"}]},
'data.varType': {"cat": "Daten", "sub": "Variablen", "name": "Get Variable Type", "de": "Typ einer Variable abfragen (number, string, array, object)", "fields": [{"key": "save", "label": "Speichern als (Variable)", "type": "text", "def": "typ"}, {"key": "name", "label": "Variable", "type": "text", "def": "x"}]},
'data.varTrans': {"cat": "Daten", "sub": "Variablen", "name": "Variable Transition", "de": "Zahl über eine Dauer von Start zu Ende verändern", "fields": [{"key": "name", "label": "Variable", "type": "text", "def": "wert"}, {"key": "start", "label": "Startwert", "type": "text", "def": "0"}, {"key": "end", "label": "Endwert", "type": "text", "def": "100"}, {"key": "ms", "label": "Dauer (ms)", "type": "number", "def": "2000"}, {"key": "dec", "label": "Kommazahlen", "type": "select", "options": ["Nein", "Ja"], "def": "Nein"}, {"key": "smooth", "label": "Weich", "type": "select", "options": ["Nein", "Ja"], "def": "Nein"}]},
'data.delVar': {"cat": "Daten", "sub": "Variablen", "name": "Delete Variable", "de": "Variable löschen", "fields": [{"key": "name", "label": "Variablen (Komma getrennt · leer oder all = alle dieses Buttons)", "type": "text", "def": "", "wide": true, "pick": "vars"}]},
'data.setHidden': {"cat": "Daten", "sub": "Variablen", "name": "Set Hidden Variable", "de": "Text speichern, der in der Oberfläche verdeckt ist", "fields": [{"key": "name", "label": "Variable", "type": "text", "def": "geheim"}, {"key": "text", "label": "Text", "type": "text", "def": ""}], "secret": true},
'num.clamp': {"cat": "Daten", "sub": "Zahlen", "name": "Clamp", "de": "Zahl auf Minimum und Maximum begrenzen", "fields": [{"key": "name", "label": "Variable", "type": "text", "def": "x"}, {"key": "min", "label": "Minimum", "type": "text", "def": "0"}, {"key": "max", "label": "Maximum", "type": "text", "def": "100"}]},
'num.random': {"cat": "Daten", "sub": "Zahlen", "name": "Random", "de": "Zufallszahl zwischen Minimum und Maximum", "fields": [{"key": "name", "label": "Variable", "type": "text", "def": "zufall"}, {"key": "min", "label": "Minimum", "type": "text", "def": "1"}, {"key": "max", "label": "Maximum", "type": "text", "def": "6"}, {"key": "float", "label": "Kommazahlen", "type": "select", "options": ["Nein", "Ja"], "def": "Nein"}]},
'num.hexToNum': {"cat": "Daten", "sub": "Zahlen", "name": "Hex String to Number", "de": "Hex-Text in Zahl umwandeln", "fields": [{"key": "save", "label": "Speichern als (Variable)", "type": "text", "def": "zahl"}, {"key": "hex", "label": "Hex-Text", "type": "text", "def": "ff"}]},
'num.numToHex': {"cat": "Daten", "sub": "Zahlen", "name": "Number to Hex String", "de": "Zahl in Hex-Text umwandeln", "fields": [{"key": "save", "label": "Speichern als (Variable)", "type": "text", "def": "hex"}, {"key": "val", "label": "Zahl", "type": "text", "def": "255"}, {"key": "bytes", "label": "Byte-Anzahl (0 = auto)", "type": "number", "def": "0"}]},
'num.strToNum': {"cat": "Daten", "sub": "Zahlen", "name": "String to Number", "de": "Text in Zahl umwandeln", "fields": [{"key": "save", "label": "Speichern als (Variable)", "type": "text", "def": "zahl"}, {"key": "str", "label": "Text", "type": "text", "def": "42 Punkte"}]},
'num.numToStr': {"cat": "Daten", "sub": "Zahlen", "name": "Number to String", "de": "Zahl in Text umwandeln", "fields": [{"key": "save", "label": "Speichern als (Variable)", "type": "text", "def": "text"}, {"key": "val", "label": "Zahl", "type": "text", "def": "42"}]},
'num.swapRB': {"cat": "Daten", "sub": "Zahlen", "name": "Swap Red & Blue", "de": "Rot und Blau einer Dezimalfarbe tauschen", "fields": [{"key": "name", "label": "Variable", "type": "text", "def": "farbe"}]},
'num.remap': {"cat": "Daten", "sub": "Zahlen", "name": "Remap", "de": "Zahl von einem Bereich in einen anderen übertragen", "fields": [{"key": "val", "label": "Zahl", "type": "text", "def": "{x}"}, {"key": "inMin", "label": "Eingang Min", "type": "text", "def": "0"}, {"key": "inMax", "label": "Eingang Max", "type": "text", "def": "100"}, {"key": "outMin", "label": "Ausgang Min", "type": "text", "def": "0"}, {"key": "outMax", "label": "Ausgang Max", "type": "text", "def": "1"}, {"key": "save", "label": "Speichern als (Variable)", "type": "text", "def": "wert"}]},
'num.lerp': {"cat": "Daten", "sub": "Zahlen", "name": "Lerp", "de": "Zwischen Start- und Endwert interpolieren", "fields": [{"key": "a", "label": "Startwert", "type": "text", "def": "0"}, {"key": "b", "label": "Endwert", "type": "text", "def": "100"}, {"key": "t", "label": "Anteil (0–1)", "type": "text", "def": "0.5"}, {"key": "save", "label": "Speichern als (Variable)", "type": "text", "def": "wert"}]},
'str.pos': {"cat": "Daten", "sub": "Text", "name": "String Position", "de": "Position eines Textes finden (0 = nicht gefunden)", "fields": [{"key": "save", "label": "Speichern als (Variable)", "type": "text", "def": "pos"}, {"key": "str", "label": "Text", "type": "text", "def": "{text}", "wide": true}, {"key": "find", "label": "Suchen nach", "type": "text", "def": "a"}, {"key": "from", "label": "Ab Position", "type": "number", "def": "1"}, {"key": "ci", "label": "Groß/Klein ignorieren", "type": "select", "options": ["Nein", "Ja"], "def": "Nein"}]},
'str.len': {"cat": "Daten", "sub": "Text", "name": "String Get Length", "de": "Anzahl Zeichen", "fields": [{"key": "save", "label": "Speichern als (Variable)", "type": "text", "def": "laenge"}, {"key": "str", "label": "Text", "type": "text", "def": "{text}", "wide": true}]},
'str.count': {"cat": "Daten", "sub": "Text", "name": "String Count", "de": "Wie oft kommt etwas vor", "fields": [{"key": "save", "label": "Speichern als (Variable)", "type": "text", "def": "anzahl"}, {"key": "str", "label": "Text", "type": "text", "def": "{text}", "wide": true}, {"key": "find", "label": "Zeichen/Text", "type": "text", "def": "a"}, {"key": "ci", "label": "Groß/Klein ignorieren", "type": "select", "options": ["Nein", "Ja"], "def": "Nein"}]},
'str.clamp': {"cat": "Daten", "sub": "Text", "name": "String Clamp", "de": "Teil eines Textes ausschneiden", "fields": [{"key": "save", "label": "Speichern als (Variable)", "type": "text", "def": "teil"}, {"key": "str", "label": "Text", "type": "text", "def": "{text}", "wide": true}, {"key": "start", "label": "Start-Position", "type": "number", "def": "1"}, {"key": "len", "label": "Anzahl Zeichen", "type": "number", "def": "5"}]},
'str.removeSec': {"cat": "Daten", "sub": "Text", "name": "String Remove Section", "de": "Teil eines Textes entfernen", "fields": [{"key": "save", "label": "Speichern als (Variable)", "type": "text", "def": "rest"}, {"key": "str", "label": "Text", "type": "text", "def": "{text}", "wide": true}, {"key": "start", "label": "Start-Position", "type": "number", "def": "1"}, {"key": "len", "label": "Anzahl Zeichen", "type": "number", "def": "5"}]},
'str.trim': {"cat": "Daten", "sub": "Text", "name": "String Trim", "de": "Leerzeichen oder Zeichen am Rand entfernen", "fields": [{"key": "save", "label": "Speichern als (Variable)", "type": "text", "def": "text"}, {"key": "str", "label": "Text", "type": "text", "def": "{text}", "wide": true}, {"key": "chars", "label": "Zu entfernende Zeichen (leer = Leerzeichen)", "type": "text", "def": ""}]},
'str.replaceAll': {"cat": "Daten", "sub": "Text", "name": "String Replace All", "de": "Alle Vorkommen ersetzen", "fields": [{"key": "save", "label": "Speichern als (Variable)", "type": "text", "def": "text"}, {"key": "str", "label": "Text", "type": "text", "def": "{text}", "wide": true}, {"key": "find", "label": "Ersetze", "type": "text", "def": "a"}, {"key": "repl", "label": "Durch", "type": "text", "def": "b"}, {"key": "ci", "label": "Groß/Klein ignorieren", "type": "select", "options": ["Nein", "Ja"], "def": "Nein"}]},
'str.replace': {"cat": "Daten", "sub": "Text", "name": "String Replace", "de": "Erstes Vorkommen ersetzen", "fields": [{"key": "save", "label": "Speichern als (Variable)", "type": "text", "def": "text"}, {"key": "str", "label": "Text", "type": "text", "def": "{text}", "wide": true}, {"key": "find", "label": "Ersetze", "type": "text", "def": "a"}, {"key": "repl", "label": "Durch", "type": "text", "def": "b"}, {"key": "ci", "label": "Groß/Klein ignorieren", "type": "select", "options": ["Nein", "Ja"], "def": "Nein"}]},
'str.lower': {"cat": "Daten", "sub": "Text", "name": "String Lower Case", "de": "In Kleinbuchstaben", "fields": [{"key": "save", "label": "Speichern als (Variable)", "type": "text", "def": "text"}, {"key": "str", "label": "Text", "type": "text", "def": "{text}", "wide": true}]},
'str.upper': {"cat": "Daten", "sub": "Text", "name": "String Upper Case", "de": "In Großbuchstaben", "fields": [{"key": "save", "label": "Speichern als (Variable)", "type": "text", "def": "text"}, {"key": "str", "label": "Text", "type": "text", "def": "{text}", "wide": true}]},
'str.cap': {"cat": "Daten", "sub": "Text", "name": "String Capitalize", "de": "Ersten Buchstaben groß", "fields": [{"key": "save", "label": "Speichern als (Variable)", "type": "text", "def": "text"}, {"key": "str", "label": "Text", "type": "text", "def": "{text}", "wide": true}]},
'str.alnum': {"cat": "Daten", "sub": "Text", "name": "String Letters & Digits Only", "de": "Nur Buchstaben und Ziffern behalten", "fields": [{"key": "save", "label": "Speichern als (Variable)", "type": "text", "def": "text"}, {"key": "str", "label": "Text", "type": "text", "def": "{text}", "wide": true}]},
'str.digits': {"cat": "Daten", "sub": "Text", "name": "String Digits Only", "de": "Nur Ziffern behalten", "fields": [{"key": "save", "label": "Speichern als (Variable)", "type": "text", "def": "text"}, {"key": "str", "label": "Text", "type": "text", "def": "{text}", "wide": true}]},
'str.letters': {"cat": "Daten", "sub": "Text", "name": "String Letters Only", "de": "Nur Buchstaben behalten", "fields": [{"key": "save", "label": "Speichern als (Variable)", "type": "text", "def": "text"}, {"key": "str", "label": "Text", "type": "text", "def": "{text}", "wide": true}]},
'str.format': {"cat": "Daten", "sub": "Text", "name": "String Format", "de": "Text nach Zeichenzahl in Zeilen umbrechen", "fields": [{"key": "save", "label": "Speichern als (Variable)", "type": "text", "def": "text"}, {"key": "str", "label": "Text", "type": "text", "def": "{text}", "wide": true}, {"key": "cpl", "label": "Zeichen pro Zeile", "type": "number", "def": "30"}, {"key": "min", "label": "Min. Länge zum Trennen", "type": "number", "def": "0"}]},
'str.hash': {"cat": "Daten", "sub": "Text", "name": "String Hash", "de": "Text hashen", "fields": [{"key": "text", "label": "Text", "type": "text", "def": "{text}", "wide": true}, {"key": "save", "label": "Speichern als (Variable)", "type": "text", "def": "hash"}, {"key": "algo", "label": "Verfahren", "type": "select", "options": ["SHA-1", "SHA-256", "SHA-512"], "def": "SHA-256"}]},
'str.subst': {"cat": "Daten", "sub": "Text", "name": "String Substitute Variables", "de": "Platzhalter {schlüssel} aus einem Objekt einsetzen", "fields": [{"key": "tpl", "label": "Vorlage-Variable", "type": "text", "def": "vorlage"}, {"key": "obj", "label": "Objekt", "type": "text", "def": "werte"}, {"key": "save", "label": "Speichern als (Variable)", "type": "text", "def": "text"}]},
'str.urlenc': {"cat": "Daten", "sub": "Text", "name": "URL Encode String", "de": "Text für URLs kodieren", "fields": [{"key": "save", "label": "Speichern als (Variable)", "type": "text", "def": "url"}, {"key": "str", "label": "Text", "type": "text", "def": "{text}", "wide": true}]},
'str.split': {"cat": "Daten", "sub": "Text", "name": "String Split to Array", "de": "Text an Trennzeichen in Liste aufteilen", "fields": [{"key": "str", "label": "Text", "type": "text", "def": "{text}", "wide": true}, {"key": "sep", "label": "Trennzeichen", "type": "text", "def": ","}, {"key": "arr", "label": "Listen-Name", "type": "text", "def": "teile"}]},
'str.reMatch': {"cat": "Daten", "sub": "Text", "name": "Regex: Is Match", "de": "Passt der Text auf den Regex? (1/0)", "fields": [{"key": "str", "label": "Text", "type": "text", "def": "{text}", "wide": true}, {"key": "re", "label": "Regex", "type": "text", "def": "^!\\w+"}, {"key": "save", "label": "Speichern als (Variable)", "type": "text", "def": "treffer"}]},
'str.reReplace': {"cat": "Daten", "sub": "Text", "name": "Regex: Replace String", "de": "Regex-Treffer ersetzen", "fields": [{"key": "str", "label": "Text", "type": "text", "def": "{text}", "wide": true}, {"key": "re", "label": "Regex", "type": "text", "def": "\\d+"}, {"key": "repl", "label": "Ersetzung", "type": "text", "def": "#"}, {"key": "save", "label": "Speichern als (Variable)", "type": "text", "def": "text"}]},
'str.reCaptures': {"cat": "Daten", "sub": "Text", "name": "Regex: Get Captures", "de": "Gruppen des ersten Treffers als Liste", "fields": [{"key": "str", "label": "Text", "type": "text", "def": "{text}", "wide": true}, {"key": "re", "label": "Regex", "type": "text", "def": "(\\w+)@(\\w+)"}, {"key": "save", "label": "Speichern als (Variable)", "type": "text", "def": "gruppen"}]},
'arr.create': {"cat": "Daten", "sub": "Listen", "name": "Create Array", "de": "Neue leere Liste", "fields": [{"key": "name", "label": "Liste", "type": "text", "def": "liste"}]},
'arr.insert': {"cat": "Daten", "sub": "Listen", "name": "Array Insert", "de": "Wert einfügen (Ende, Anfang oder Position)", "fields": [{"key": "name", "label": "Liste", "type": "text", "def": "liste"}, {"key": "pos", "label": "Position (end/start/Zahl)", "type": "text", "def": "end"}, {"key": "val", "label": "Wert", "type": "text", "def": "{x}"}]},
'arr.replace': {"cat": "Daten", "sub": "Listen", "name": "Array Replace", "de": "Wert an Position ersetzen", "fields": [{"key": "name", "label": "Liste", "type": "text", "def": "liste"}, {"key": "pos", "label": "Position", "type": "number", "def": "0"}, {"key": "val", "label": "Wert", "type": "text", "def": "{x}"}]},
'arr.pull': {"cat": "Daten", "sub": "Listen", "name": "Array Pull", "de": "Wert herausnehmen und speichern", "fields": [{"key": "name", "label": "Liste", "type": "text", "def": "liste"}, {"key": "pos", "label": "Position", "type": "number", "def": "0"}, {"key": "save", "label": "Speichern als (Variable)", "type": "text", "def": "wert"}]},
'arr.remove': {"cat": "Daten", "sub": "Listen", "name": "Array Remove", "de": "Wert an Position löschen", "fields": [{"key": "name", "label": "Liste", "type": "text", "def": "liste"}, {"key": "pos", "label": "Position", "type": "number", "def": "0"}]},
'arr.find': {"cat": "Daten", "sub": "Listen", "name": "Array Find Value", "de": "Position eines Wertes (-1 = nicht gefunden)", "fields": [{"key": "name", "label": "Liste", "type": "text", "def": "liste"}, {"key": "save", "label": "Speichern als (Variable)", "type": "text", "def": "pos"}, {"key": "val", "label": "Wert", "type": "text", "def": "a"}, {"key": "ci", "label": "Groß/Klein ignorieren", "type": "select", "options": ["Nein", "Ja"], "def": "Nein"}]},
'arr.random': {"cat": "Daten", "sub": "Listen", "name": "Array Random", "de": "Zufälliger Wert (optional gewichtet über <Liste>_weight)", "fields": [{"key": "name", "label": "Liste", "type": "text", "def": "liste"}, {"key": "save", "label": "Speichern als (Variable)", "type": "text", "def": "wert"}, {"key": "savePos", "label": "Position speichern als (Variable, optional)", "type": "text", "def": ""}]},
'arr.sort': {"cat": "Daten", "sub": "Listen", "name": "Array Sort", "de": "Sortieren", "fields": [{"key": "name", "label": "Liste", "type": "text", "def": "liste"}, {"key": "asc", "label": "Reihenfolge", "type": "select", "options": ["Aufsteigend", "Absteigend"], "def": "Aufsteigend"}]},
'arr.shuffle': {"cat": "Daten", "sub": "Listen", "name": "Array Shuffle", "de": "Reihenfolge mischen", "fields": [{"key": "name", "label": "Liste", "type": "text", "def": "liste"}]},
'arr.reverse': {"cat": "Daten", "sub": "Listen", "name": "Array Reverse", "de": "Reihenfolge umdrehen", "fields": [{"key": "name", "label": "Liste", "type": "text", "def": "liste"}]},
'arr.unique': {"cat": "Daten", "sub": "Listen", "name": "Array Unique", "de": "Doppelte Werte entfernen", "fields": [{"key": "name", "label": "Liste", "type": "text", "def": "liste"}, {"key": "ci", "label": "Groß/Klein ignorieren", "type": "select", "options": ["Nein", "Ja"], "def": "Nein"}]},
'arr.size': {"cat": "Daten", "sub": "Listen", "name": "Array Get Size", "de": "Anzahl der Einträge", "fields": [{"key": "name", "label": "Liste", "type": "text", "def": "liste"}, {"key": "save", "label": "Speichern als (Variable)", "type": "text", "def": "anzahl"}]},
'arr.concat': {"cat": "Daten", "sub": "Listen", "name": "Array Concat", "de": "Zweite Liste anhängen", "fields": [{"key": "name", "label": "Liste", "type": "text", "def": "liste"}, {"key": "other", "label": "Anzuhängende Liste", "type": "text", "def": "liste2"}, {"key": "del", "label": "Zweite Liste löschen", "type": "select", "options": ["Nein", "Ja"], "def": "Nein"}]},
'arr.slice': {"cat": "Daten", "sub": "Listen", "name": "Array Slice", "de": "Bereich in neue Liste kopieren", "fields": [{"key": "name", "label": "Liste", "type": "text", "def": "liste"}, {"key": "start", "label": "Start", "type": "number", "def": "0"}, {"key": "end", "label": "Ende (-1 = bis Ende)", "type": "number", "def": "-1"}, {"key": "newName", "label": "Neue Liste", "type": "text", "def": "teil"}]},
'arr.stringify': {"cat": "Daten", "sub": "Listen", "name": "Stringify Array", "de": "Liste als JSON-Text", "fields": [{"key": "save", "label": "Speichern als (Variable)", "type": "text", "def": "json"}, {"key": "name", "label": "Liste", "type": "text", "def": "liste"}]},
'data.parse': {"cat": "Daten", "sub": "Listen", "name": "Parse Array/Object", "de": "JSON-Text in Liste oder Objekt umwandeln", "fields": [{"key": "name", "label": "Listen-/Objekt-Name", "type": "text", "def": "daten"}, {"key": "json", "label": "JSON-Text", "type": "json", "def": "[1,2,3]", "wide": true}]},
'arr.join': {"cat": "Daten", "sub": "Listen", "name": "Array Format to String", "de": "Einträge mit Trennzeichen zu Text verbinden", "fields": [{"key": "name", "label": "Liste", "type": "text", "def": "liste"}, {"key": "sep", "label": "Trennzeichen", "type": "text", "def": ", "}, {"key": "save", "label": "Speichern als (Variable)", "type": "text", "def": "text"}]},
'arr.filter': {"cat": "Daten", "sub": "Listen", "name": "Array Filter", "de": "Zahlen herausfiltern, die eine Bedingung erfüllen", "fields": [{"key": "newName", "label": "Neue Liste", "type": "text", "def": "gefiltert"}, {"key": "name", "label": "Liste", "type": "text", "def": "liste"}, {"key": "op", "label": "Vergleich", "type": "select", "options": [">", "<", ">=", "<=", "==", "!="], "def": ">"}, {"key": "val", "label": "Wert", "type": "text", "def": "0"}]},
'arr.map': {"cat": "Daten", "sub": "Listen", "name": "Array Map", "de": "Rechnung auf jeden Eintrag anwenden", "fields": [{"key": "newName", "label": "Neue Liste", "type": "text", "def": "ergebnis"}, {"key": "name", "label": "Liste", "type": "text", "def": "liste"}, {"key": "op", "label": "Operator", "type": "select", "options": ["+", "-", "*", "/", "mod"], "def": "+"}, {"key": "val", "label": "Wert", "type": "text", "def": "1"}]},
'arr.get': {"cat": "Daten", "sub": "Listen", "name": "Array Get Value", "de": "Wert an Position lesen", "fields": [{"key": "name", "label": "Liste", "type": "text", "def": "liste"}, {"key": "pos", "label": "Position", "type": "number", "def": "0"}, {"key": "save", "label": "Speichern als (Variable)", "type": "text", "def": "wert"}]},
'arr.math': {"cat": "Daten", "sub": "Listen", "name": "Array Math", "de": "Summe, Mittelwert, Max oder Min", "fields": [{"key": "name", "label": "Liste", "type": "text", "def": "liste"}, {"key": "op", "label": "Rechnung", "type": "select", "options": ["Summe", "Mittelwert", "Max", "Min"], "def": "Summe"}, {"key": "save", "label": "Speichern als (Variable)", "type": "text", "def": "wert"}]},
'arr.clear': {"cat": "Daten", "sub": "Listen", "name": "Array Clear", "de": "Liste leeren", "fields": [{"key": "name", "label": "Liste", "type": "text", "def": "liste"}]},
'obj.create': {"cat": "Daten", "sub": "Objekte", "name": "Create Object", "de": "Neues leeres Objekt", "fields": [{"key": "name", "label": "Objekt", "type": "text", "def": "daten"}]},
'obj.set': {"cat": "Daten", "sub": "Objekte", "name": "Set Object Variable", "de": "Schlüssel setzen oder ändern", "fields": [{"key": "name", "label": "Objekt", "type": "text", "def": "daten"}, {"key": "key", "label": "Schlüssel", "type": "text", "def": "name"}, {"key": "val", "label": "Wert", "type": "text", "def": "{user}"}]},
'obj.get': {"cat": "Daten", "sub": "Objekte", "name": "Get Object Variable", "de": "Wert eines Schlüssels lesen", "fields": [{"key": "name", "label": "Objekt", "type": "text", "def": "daten"}, {"key": "key", "label": "Schlüssel", "type": "text", "def": "name"}, {"key": "save", "label": "Speichern als (Variable)", "type": "text", "def": "wert"}]},
'obj.firstKey': {"cat": "Daten", "sub": "Objekte", "name": "Object Get First Key", "de": "Ersten Schlüssel lesen", "fields": [{"key": "name", "label": "Objekt", "type": "text", "def": "daten"}, {"key": "save", "label": "Speichern als (Variable)", "type": "text", "def": "key"}]},
'obj.nextKey': {"cat": "Daten", "sub": "Objekte", "name": "Object Get Next Key", "de": "Nächsten Schlüssel nach einem Schlüssel lesen", "fields": [{"key": "name", "label": "Objekt", "type": "text", "def": "daten"}, {"key": "key", "label": "Schlüssel", "type": "text", "def": "{key}"}, {"key": "save", "label": "Speichern als (Variable)", "type": "text", "def": "key"}]},
'obj.size': {"cat": "Daten", "sub": "Objekte", "name": "Object Get Size", "de": "Anzahl der Schlüssel", "fields": [{"key": "name", "label": "Objekt", "type": "text", "def": "daten"}, {"key": "save", "label": "Speichern als (Variable)", "type": "text", "def": "anzahl"}]},
'obj.stringify': {"cat": "Daten", "sub": "Objekte", "name": "Stringify Object", "de": "Objekt als JSON-Text", "fields": [{"key": "save", "label": "Speichern als (Variable)", "type": "text", "def": "json"}, {"key": "name", "label": "Objekt", "type": "text", "def": "daten"}]},
'obj.toArray': {"cat": "Daten", "sub": "Objekte", "name": "Object to Array", "de": "Schlüssel oder Werte als Liste", "fields": [{"key": "type", "label": "Umwandeln", "type": "select", "options": ["Schlüssel", "Werte"], "def": "Schlüssel"}, {"key": "name", "label": "Objekt", "type": "text", "def": "daten"}, {"key": "arr", "label": "Listen-Name", "type": "text", "def": "liste"}]},
'obj.jsonGet': {"cat": "Daten", "sub": "Objekte", "name": "JSON: Get Value", "de": "Wert per Pfad aus JSON-Text holen (z. B. data[0].name)", "fields": [{"key": "json", "label": "JSON-Text", "type": "json", "def": "{antwort}", "wide": true}, {"key": "path", "label": "Pfad", "type": "text", "def": "data[0].name"}, {"key": "save", "label": "Speichern als (Variable)", "type": "text", "def": "wert"}]},
'dt.now': {"cat": "Daten", "sub": "Datum & Zeit", "name": "Get Date/Time", "de": "Aktuelles Datum/Uhrzeit im gewünschten Format", "fields": [{"key": "fmt", "label": "Format", "type": "text", "def": "DD.MM.YYYY HH:mm:ss"}, {"key": "save", "label": "Variable", "type": "text", "def": "jetzt"}]},
'dt.math': {"cat": "Daten", "sub": "Datum & Zeit", "name": "Date/Time Math", "de": "Zeit zu einem Datum addieren oder abziehen", "fields": [{"key": "save", "label": "Variable", "type": "text", "def": "datum"}, {"key": "inFmt", "label": "Eingabe-Format (leer = automatisch)", "type": "text", "def": "DD.MM.YYYY HH:mm:ss"}, {"key": "date", "label": "Datum/Zeit", "type": "text", "def": "{jetzt}"}, {"key": "op", "label": "Operator", "type": "select", "options": ["+", "-"], "def": "+"}, {"key": "n", "label": "Anzahl", "type": "text", "def": "1"}, {"key": "unit", "label": "Einheit", "type": "select", "options": ["Millisekunden", "Sekunden", "Minuten", "Stunden", "Tage", "Wochen", "Monate", "Jahre"], "def": "Stunden"}, {"key": "outFmt", "label": "Ausgabe-Format", "type": "text", "def": "DD.MM.YYYY HH:mm:ss"}]},
'dt.diff': {"cat": "Daten", "sub": "Datum & Zeit", "name": "Date/Time Diff", "de": "Abstand zwischen zwei Daten", "fields": [{"key": "save", "label": "Variable", "type": "text", "def": "abstand"}, {"key": "fmt", "label": "Format (leer = automatisch)", "type": "text", "def": "DD.MM.YYYY HH:mm:ss"}, {"key": "d1", "label": "Datum 1", "type": "text", "def": "{start}"}, {"key": "d2", "label": "Datum 2", "type": "text", "def": "{jetzt}"}, {"key": "unit", "label": "Einheit", "type": "select", "options": ["Millisekunden", "Sekunden", "Minuten", "Stunden", "Tage", "Wochen", "Monate", "Jahre"], "def": "Minuten"}]},
'dt.duration': {"cat": "Daten", "sub": "Datum & Zeit", "name": "Date/Time Duration", "de": "Dauer in Tage, Stunden, Minuten … zerlegen", "fields": [{"key": "save", "label": "Variable", "type": "text", "def": "dauer"}, {"key": "dur", "label": "Dauer", "type": "text", "def": "3725"}, {"key": "unit", "label": "Einheit", "type": "select", "options": ["Millisekunden", "Sekunden", "Minuten", "Stunden", "Tage", "Wochen", "Monate", "Jahre"], "def": "Sekunden"}, {"key": "op", "label": "Operator", "type": "select", "options": ["keiner", "+", "-"], "def": "keiner"}, {"key": "n", "label": "Anzahl", "type": "text", "def": "0"}, {"key": "unit2", "label": "Einheit", "type": "select", "options": ["Millisekunden", "Sekunden", "Minuten", "Stunden", "Tage", "Wochen", "Monate", "Jahre"], "def": "Sekunden"}, {"key": "outFmt", "label": "Ausgabe-Format", "type": "text", "def": "H:mm:ss"}]},
'dt.convert': {"cat": "Daten", "sub": "Datum & Zeit", "name": "Convert Time", "de": "Zeitwert in formatierte Dauer umwandeln", "fields": [{"key": "val", "label": "Zeit", "type": "text", "def": "90"}, {"key": "inUnit", "label": "Eingabe-Einheit", "type": "select", "options": ["Millisekunden", "Sekunden", "Minuten", "Stunden", "Tage", "Wochen", "Monate", "Jahre"], "def": "Sekunden"}, {"key": "outFmt", "label": "Ausgabe-Format", "type": "text", "def": "m:ss"}, {"key": "save", "label": "Speichern als (Variable)", "type": "text", "def": "zeit"}]},
'media.sound': { cat: 'Medien', name: 'Play Sound', de: 'Sound direkt abspielen (ohne OBS)', fields: [{ key: 'file', label: 'Datei', type: 'text', def: 'wasted.mp3' }, { key: 'vol', label: 'Lautstärke %', type: 'number', def: '80' }, { key: 'dev', label: 'Ausgabegerät', type: 'select', dyn: 'audioOut', options: [], def: 'Standard (Einstellungen)' }, { key: 'sid', label: 'Sound-ID speichern als (Variable, optional)', type: 'text', def: '' }] },
'tw.rwCreate': { cat: 'Twitch', sub: "Kanalpunkte", name: "Create Reward", de: "Belohnung erstellen", tw: true, out: true, fields: [{ key: 'title', label: 'Titel', type: 'text', def: 'Neue Belohnung' }, { key: 'cost', label: 'Kosten', type: 'number', def: '100' }, { key: 'prompt', label: 'Beschreibung', type: 'text', def: '', wide: true }, { key: 'input', label: 'Eingabe nötig', type: 'select', options: ['Nein', 'Ja'], def: 'Nein' }, { key: 'var', label: 'Variable', type: 'text', def: 'reward_id' }] },
'tw.rwDelete': { cat: 'Twitch', sub: "Kanalpunkte", name: "Delete Reward", de: "Belohnung löschen", tw: true, fields: [{ key: 'reward', label: 'Belohnung (Titel oder ID)', type: 'text', def: '' }] },
'tw.rwEditAll': { cat: 'Twitch', sub: "Kanalpunkte", name: "Edit All Rewards", de: "Alle Belohnungen bearbeiten", tw: true, fields: [{ key: 'enabled', label: 'Aktiv', type: 'select', options: ['Unverändert', 'An', 'Aus'], def: 'Unverändert' }, { key: 'paused', label: 'Pausiert', type: 'select', options: ['Unverändert', 'An', 'Aus'], def: 'Unverändert' }] },
'tw.rwEdit': { cat: 'Twitch', sub: "Kanalpunkte", name: "Edit Reward", de: "Belohnung bearbeiten", tw: true, fields: [{ key: 'reward', label: 'Belohnung (Titel oder ID)', type: 'text', def: '' }, { key: 'title', label: 'Neuer Titel', type: 'text', def: '' }, { key: 'cost', label: 'Kosten (leer = gleich)', type: 'number', def: '' }, { key: 'enabled', label: 'Aktiv', type: 'select', options: ['Unverändert', 'An', 'Aus'], def: 'Unverändert' }, { key: 'paused', label: 'Pausiert', type: 'select', options: ['Unverändert', 'An', 'Aus'], def: 'Unverändert' }, { key: 'cooldown', label: 'Cooldown Sek. (leer = gleich)', type: 'number', def: '' }] },
'tw.rwEditX': { cat: 'Twitch', sub: "Kanalpunkte", name: "Extra Edit Reward (Deprecated)", de: "Belohnung bearbeiten (alt)", tw: true, fields: [{ key: 'reward', label: 'Belohnung (Titel oder ID)', type: 'text', def: '' }, { key: 'title', label: 'Neuer Titel', type: 'text', def: '' }, { key: 'cost', label: 'Kosten (leer = gleich)', type: 'number', def: '' }] },
'tw.rwStatus': { cat: 'Twitch', sub: "Kanalpunkte", name: "Update Redemption Status", de: "Einlösung abschließen", tw: true, fields: [{ key: 'reward', label: 'Belohnung (Titel oder ID)', type: 'text', def: '' }, { key: 'redemption', label: 'Einlösungs-ID', type: 'text', def: '' }, { key: 'status', label: 'Status', type: 'select', options: ['Erledigt', 'Abgebrochen (Punkte zurück)'], def: 'Erledigt' }] },
'tw.delMsg': { cat: 'Twitch', sub: "Chat & Nachrichten", name: "Delete Chat Message", de: "Chat-Nachricht löschen", tw: true, fields: [{ key: 'msg', label: 'Nachrichten-ID (leer = ganzen Chat leeren)', type: 'text', def: '' }] },
'tw.getPinned': { cat: 'Twitch', sub: "Chat & Nachrichten", name: "Get Pinned Chat Message", de: "Angepinnte Nachricht abrufen", tw: true, out: true, nyi: true, fields: [{ key: 'var', label: 'Variable', type: 'text', def: 'pinned' }] },
'tw.join': { cat: 'Twitch', sub: "Chat & Nachrichten", name: "Join Channel", de: "Kanal beitreten", tw: true, nyi: true, fields: [{ key: 'channel', label: 'Kanal', type: 'text', def: '' }] },
'tw.leave': { cat: 'Twitch', sub: "Chat & Nachrichten", name: "Leave Channel", de: "Kanal verlassen", tw: true, nyi: true, fields: [{ key: 'channel', label: 'Kanal', type: 'text', def: '' }] },
'tw.pin': { cat: 'Twitch', sub: "Chat & Nachrichten", name: "Pin Chat Message", de: "Nachricht anpinnen", tw: true, nyi: true, fields: [{ key: 'msg', label: 'Nachrichten-ID', type: 'text', def: '' }] },
'tw.reply': { cat: 'Twitch', sub: "Chat & Nachrichten", name: "Reply to Message", de: "Auf Nachricht antworten", tw: true, fields: [{ key: 'msg', label: 'Nachrichten-ID', type: 'text', def: '' }, { key: 'text', label: 'Antwort', type: 'text', def: '', wide: true }, { key: 'acct', label: 'Konto', type: 'select', dyn: 'twAcct', options: ['Automatisch'], def: 'Automatisch' }] },
'tw.apiChat': { cat: 'Twitch', sub: "Chat & Nachrichten", name: "Send API Chat Message", de: "API-Chat-Nachricht", tw: true, fields: [{ key: 'text', label: 'Nachricht', type: 'text', def: '', wide: true }, { key: 'acct', label: 'Konto', type: 'select', dyn: 'twAcct', options: ['Automatisch'], def: 'Automatisch' }, { key: 'chan', label: 'Kanal (leer = dein Kanal)', type: 'text', def: '' }] },
'tw.announce': { cat: 'Twitch', sub: "Chat & Nachrichten", name: "Send Announcement", de: "Ankündigung senden", tw: true, fields: [{ key: 'text', label: 'Nachricht', type: 'text', def: '', wide: true }, { key: 'color', label: 'Farbe', type: 'select', options: ['primary', 'blue', 'green', 'orange', 'purple'], def: 'primary' }, { key: 'acct', label: 'Konto', type: 'select', dyn: 'twAcct', options: ['Automatisch'], def: 'Automatisch' }, { key: 'chan', label: 'Kanal (leer = dein Kanal)', type: 'text', def: '' }] },
'twitch.chat': { cat: 'Twitch', sub: "Chat & Nachrichten", name: "Send Chat Message", de: "Chat-Nachricht", tw: true, fields: [{ key: 'text', label: 'Nachricht', type: 'text', def: '', wide: true }, { key: 'acct', label: 'Konto', type: 'select', dyn: 'twAcct', options: ['Automatisch'], def: 'Automatisch' }, { key: 'chan', label: 'Kanal (leer = dein Kanal)', type: 'text', def: '' }] },
'tw.whisper': { cat: 'Twitch', sub: "Chat & Nachrichten", name: "Send Whisper", de: "Flüstern", tw: true, fields: [{ key: 'user', label: 'Nutzer (Login)', type: 'text', def: '' }, { key: 'text', label: 'Nachricht', type: 'text', def: '', wide: true }, { key: 'acct', label: 'Konto', type: 'select', dyn: 'twAcct', options: ['Automatisch'], def: 'Automatisch' }] },
'tw.shoutout': { cat: 'Twitch', sub: "Chat & Nachrichten", name: "Shoutout User", de: "Shoutout", tw: true, fields: [{ key: 'user', label: 'Kanal (Login)', type: 'text', def: '' }] },
'tw.unpin': { cat: 'Twitch', sub: "Chat & Nachrichten", name: "Unpin Chat Message", de: "Nachricht lösen", tw: true, nyi: true, fields: [{ key: 'msg', label: 'Nachrichten-ID', type: 'text', def: '' }] },
'tw.updPinned': { cat: 'Twitch', sub: "Chat & Nachrichten", name: "Update Pinned Chat Message", de: "Angepinnte Nachricht ändern", tw: true, nyi: true, fields: [{ key: 'msg', label: 'Nachrichten-ID', type: 'text', def: '' }, { key: 'dur', label: 'Dauer Sek.', type: 'number', def: '60' }] },
'tw.allSubs': { cat: 'Twitch', sub: "Informationen", name: "Get All Subscribers Info", de: "Alle Subscriber abrufen", tw: true, out: true, fields: [{ key: 'var', label: 'Variable', type: 'text', def: 'subs' }] },
'tw.banned': { cat: 'Twitch', sub: "Informationen", name: "Get Banned Users", de: "Gebannte Nutzer abrufen", tw: true, out: true, fields: [{ key: 'var', label: 'Variable', type: 'text', def: 'banned' }] },
'tw.blockedTerms': { cat: 'Twitch', sub: "Informationen", name: "Get Blocked Terms", de: "Gesperrte Begriffe abrufen", tw: true, out: true, fields: [{ key: 'var', label: 'Variable', type: 'text', def: 'terms' }] },
'tw.channelInfo': { cat: 'Twitch', sub: "Informationen", name: "Get Channel Info", de: "Kanal-Info abrufen", tw: true, out: true, fields: [{ key: 'user', label: 'Kanal (leer = eigener)', type: 'text', def: '' }, { key: 'what', label: 'Wert', type: 'select', options: ['Titel', 'Kategorie', 'Sprache', 'Tags'], def: 'Titel' }, { key: 'var', label: 'Variable', type: 'text', def: 'kanal' }] },
'tw.rewards': { cat: 'Twitch', sub: "Informationen", name: "Get Channel Point Rewards", de: "Belohnungen abrufen", tw: true, out: true, fields: [{ key: 'var', label: 'Variable', type: 'text', def: 'rewards' }] },
'tw.teams': { cat: 'Twitch', sub: "Informationen", name: "Get Channel Teams", de: "Teams des Kanals abrufen", tw: true, out: true, fields: [{ key: 'user', label: 'Kanal (leer = eigener)', type: 'text', def: '' }, { key: 'var', label: 'Variable', type: 'text', def: 'teams' }] },
'tw.chatSettings': { cat: 'Twitch', sub: "Informationen", name: "Get Chat Settings", de: "Chat-Einstellungen abrufen", tw: true, out: true, fields: [{ key: 'var', label: 'Variable', type: 'text', def: 'chat_settings' }] },
'tw.chatters': { cat: 'Twitch', sub: "Informationen", name: "Get Chatters", de: "Chatter abrufen", tw: true, out: true, fields: [{ key: 'var', label: 'Variable', type: 'text', def: 'chatters' }] },
'tw.connInfo': { cat: 'Twitch', sub: "Informationen", name: "Get Connection Info", de: "Verbindungs-Info abrufen", tw: true, out: true, fields: [{ key: 'var', label: 'Variable', type: 'text', def: 'verbindung' }] },
'tw.emotes': { cat: 'Twitch', sub: "Informationen", name: "Get Emotes", de: "Emotes abrufen", tw: true, out: true, fields: [{ key: 'var', label: 'Variable', type: 'text', def: 'emotes' }] },
'tw.followerCount': { cat: 'Twitch', sub: "Informationen", name: "Get Follower Count", de: "Follower-Anzahl abrufen", tw: true, out: true, fields: [{ key: 'user', label: 'Kanal (leer = eigener)', type: 'text', def: '' }, { key: 'var', label: 'Variable', type: 'text', def: 'follower' }] },
'tw.game': { cat: 'Twitch', sub: "Informationen", name: "Get Game Info", de: "Spiel-Info abrufen", tw: true, out: true, fields: [{ key: 'game', label: 'Spielname (leer = aktuelles)', type: 'text', def: '' }, { key: 'what', label: 'Wert', type: 'select', options: ['ID', 'Name', 'Cover-Bild'], def: 'ID' }, { key: 'var', label: 'Variable', type: 'text', def: 'game' }] },
'tw.hype': { cat: 'Twitch', sub: "Informationen", name: "Get Hype Train Status", de: "Hype-Train-Status abrufen", tw: true, out: true, fields: [{ key: 'var', label: 'Variable', type: 'text', def: 'hypetrain' }] },
'tw.latestFollowers': { cat: 'Twitch', sub: "Informationen", name: "Get Latest Followers", de: "Letzte Follower abrufen", tw: true, out: true, fields: [{ key: 'count', label: 'Anzahl', type: 'number', def: '5' }, { key: 'var', label: 'Variable', type: 'text', def: 'follower_neu' }] },
'tw.mods': { cat: 'Twitch', sub: "Informationen", name: "Get Moderators", de: "Moderatoren abrufen", tw: true, out: true, fields: [{ key: 'var', label: 'Variable', type: 'text', def: 'mods' }] },
'tw.randomViewer': { cat: 'Twitch', sub: "Informationen", name: "Get Random Viewer", de: "Zufälligen Zuschauer wählen", tw: true, out: true, fields: [{ key: 'var', label: 'Variable', type: 'text', def: 'zufall' }] },
'tw.sharedChat': { cat: 'Twitch', sub: "Informationen", name: "Get Shared Chat Session", de: "Geteilten Chat abrufen", tw: true, out: true, fields: [{ key: 'var', label: 'Variable', type: 'text', def: 'shared_chat' }] },
'tw.streamInfo': { cat: 'Twitch', sub: "Informationen", name: "Get Stream Info", de: "Stream-Info abrufen", tw: true, out: true, fields: [{ key: 'user', label: 'Kanal (leer = eigener)', type: 'text', def: '' }, { key: 'what', label: 'Wert', type: 'select', options: ['Live?', 'Zuschauer', 'Titel', 'Kategorie', 'Uptime'], def: 'Live?' }, { key: 'var', label: 'Variable', type: 'text', def: 'stream' }] },
'tw.subCount': { cat: 'Twitch', sub: "Informationen", name: "Get Subscriber Count", de: "Sub-Anzahl abrufen", tw: true, out: true, fields: [{ key: 'var', label: 'Variable', type: 'text', def: 'subs' }] },
'tw.subStatus': { cat: 'Twitch', sub: "Informationen", name: "Get Subscription Status", de: "Sub-Status prüfen", tw: true, out: true, fields: [{ key: 'user', label: 'Nutzer (Login)', type: 'text', def: '' }, { key: 'var', label: 'Variable', type: 'text', def: 'sub_status' }] },
'tw.teamInfo': { cat: 'Twitch', sub: "Informationen", name: "Get Team Info", de: "Team-Info abrufen", tw: true, out: true, fields: [{ key: 'team', label: 'Team-Name', type: 'text', def: '' }, { key: 'var', label: 'Variable', type: 'text', def: 'team' }] },
'tw.userColor': { cat: 'Twitch', sub: "Informationen", name: "Get User Color", de: "Nutzer-Farbe abrufen", tw: true, out: true, fields: [{ key: 'user', label: 'Nutzer (Login)', type: 'text', def: '' }, { key: 'var', label: 'Variable', type: 'text', def: 'farbe' }] },
'tw.userInfo': { cat: 'Twitch', sub: "Informationen", name: "Get User Info", de: "Nutzer-Info abrufen", tw: true, out: true, fields: [{ key: 'user', label: 'Nutzer (Login)', type: 'text', def: '' }, { key: 'what', label: 'Wert', type: 'select', options: ['ID', 'Anzeigename', 'Beschreibung', 'Profilbild', 'Erstellt am'], def: 'ID' }, { key: 'var', label: 'Variable', type: 'text', def: 'nutzer' }] },
'tw.vips': { cat: 'Twitch', sub: "Informationen", name: "Get VIPs", de: "VIPs abrufen", tw: true, out: true, fields: [{ key: 'var', label: 'Variable', type: 'text', def: 'vips' }] },
'tw.powerups': { cat: 'Twitch', sub: "Informationen", name: "Twitch: Get Custom Power-ups", de: "Power-ups abrufen", tw: true, out: true, nyi: true, fields: [{ key: 'var', label: 'Variable', type: 'text', def: 'powerups' }] },
'tw.api': { cat: 'Twitch', sub: "Sonstiges", name: "API Call", de: "API-Aufruf", tw: true, out: true, fields: [{ key: 'method', label: 'Methode', type: 'select', options: ['GET', 'POST', 'PATCH', 'PUT', 'DELETE'], def: 'GET' }, { key: 'path', label: 'Endpunkt', type: 'text', def: '/users', wide: true }, { key: 'body', label: 'Body (JSON)', type: 'json', def: '', wide: true }, { key: 'var', label: 'Variable', type: 'text', def: 'antwort' }] },
'tw.apiHeader': { cat: 'Twitch', sub: "Sonstiges", name: "Create API Header", de: "API-Header erstellen", tw: true, out: true, fields: [{ key: 'var', label: 'Variable', type: 'text', def: 'header' }] },
'twitch.clip': { cat: 'Twitch', sub: "Sonstiges", name: "Create Clip", de: "Clip erstellen", tw: true, out: true, fields: [{ key: 'var', label: 'Variable', type: 'text', def: 'clip_url' }] },
'tw.esCreate': { cat: 'Twitch', sub: "Sonstiges", name: "Create EventSub Subscription", de: "EventSub abonnieren", tw: true, nyi: true, fields: [{ key: 'type', label: 'Event-Typ', type: 'text', def: 'channel.follow' }] },
'tw.marker': { cat: 'Twitch', sub: "Sonstiges", name: "Create Marker", de: "Stream-Marker setzen", tw: true, fields: [{ key: 'desc', label: 'Beschreibung', type: 'text', def: '' }] },
'tw.esDelete': { cat: 'Twitch', sub: "Sonstiges", name: "Delete EventSub Subscription", de: "EventSub löschen", tw: true, fields: [{ key: 'id', label: 'Abo-ID', type: 'text', def: '' }] },
'tw.esList': { cat: 'Twitch', sub: "Sonstiges", name: "Get Active EventSub Subscriptions", de: "Aktive EventSubs abrufen", tw: true, out: true, fields: [{ key: 'var', label: 'Variable', type: 'text', def: 'eventsubs' }] },
'tw.adSchedule': { cat: 'Twitch', sub: "Sonstiges", name: "Get Ad Schedule", de: "Werbeplan abrufen", tw: true, out: true, fields: [{ key: 'var', label: 'Variable', type: 'text', def: 'werbung' }] },
'tw.userStatus': { cat: 'Twitch', sub: "Sonstiges", name: "Get User Status", de: "Nutzer-Status abrufen", tw: true, out: true, fields: [{ key: 'user', label: 'Nutzer (Login)', type: 'text', def: '' }, { key: 'var', label: 'Variable', type: 'text', def: 'status' }] },
'tw.videos': { cat: 'Twitch', sub: "Sonstiges", name: "Get Videos", de: "Videos abrufen", tw: true, out: true, fields: [{ key: 'kind', label: 'Art', type: 'select', options: ['archive', 'highlight', 'upload'], def: 'archive' }, { key: 'count', label: 'Anzahl', type: 'number', def: '5' }, { key: 'var', label: 'Variable', type: 'text', def: 'videos' }] },
'tw.snooze': { cat: 'Twitch', sub: "Sonstiges", name: "Snooze Next Ad", de: "Werbung verschieben", tw: true, fields: [] },
'tw.addMod': { cat: 'Twitch', sub: "Moderation", name: "Add Moderator", de: "Moderator hinzufügen", tw: true, fields: [{ key: 'user', label: 'Nutzer (Login)', type: 'text', def: '' }] },
'tw.addSus': { cat: 'Twitch', sub: "Moderation", name: "Add Suspicious User", de: "Verdächtig markieren", tw: true, fields: [{ key: 'user', label: 'Nutzer (Login)', type: 'text', def: '' }, { key: 'mode', label: 'Modus', type: 'select', options: ['Überwachen', 'Eingeschränkt'], def: 'Überwachen' }] },
'tw.addVip': { cat: 'Twitch', sub: "Moderation", name: "Add VIP", de: "VIP hinzufügen", tw: true, fields: [{ key: 'user', label: 'Nutzer (Login)', type: 'text', def: '' }] },
'tw.ban': { cat: 'Twitch', sub: "Moderation", name: "Ban User", de: "Nutzer bannen", tw: true, fields: [{ key: 'user', label: 'Nutzer (Login)', type: 'text', def: '' }, { key: 'reason', label: 'Grund', type: 'text', def: '', wide: true }] },
'tw.block': { cat: 'Twitch', sub: "Moderation", name: "Block User", de: "Nutzer blockieren", tw: true, fields: [{ key: 'user', label: 'Nutzer (Login)', type: 'text', def: '' }] },
'tw.cancelRaid': { cat: 'Twitch', sub: "Moderation", name: "Cancel Raid", de: "Raid abbrechen", tw: true, fields: [] },
'tw.automodGet': { cat: 'Twitch', sub: "Moderation", name: "Get Automod Settings", de: "AutoMod-Einstellungen abrufen", tw: true, out: true, fields: [{ key: 'var', label: 'Variable', type: 'text', def: 'automod' }] },
'tw.modifyChannel': { cat: 'Twitch', sub: "Moderation", name: "Modify Channel Information", de: "Kanal-Info ändern", tw: true, fields: [{ key: 'title', label: 'Titel (leer = gleich)', type: 'text', def: '', wide: true }, { key: 'game', label: 'Kategorie (leer = gleich)', type: 'text', def: '' }, { key: 'tags', label: 'Tags, mit Komma (leer = gleich)', type: 'text', def: '' }] },
'tw.unblockTerm': { cat: 'Twitch', sub: "Moderation", name: "Remove Blocked Term", de: "Gesperrten Begriff entfernen", tw: true, fields: [{ key: 'term', label: 'Begriff', type: 'text', def: '' }] },
'tw.removeMod': { cat: 'Twitch', sub: "Moderation", name: "Remove Moderator", de: "Moderator entfernen", tw: true, fields: [{ key: 'user', label: 'Nutzer (Login)', type: 'text', def: '' }] },
'tw.removeSus': { cat: 'Twitch', sub: "Moderation", name: "Remove Suspicious Users", de: "Verdacht aufheben", tw: true, fields: [{ key: 'user', label: 'Nutzer (Login)', type: 'text', def: '' }] },
'tw.removeVip': { cat: 'Twitch', sub: "Moderation", name: "Remove VIP", de: "VIP entfernen", tw: true, fields: [{ key: 'user', label: 'Nutzer (Login)', type: 'text', def: '' }] },
'tw.ad': { cat: 'Twitch', sub: "Moderation", name: "Run Ad (Commercial)", de: "Werbung starten", tw: true, fields: [{ key: 'len', label: 'Länge Sek.', type: 'select', options: ['30', '60', '90', '120', '150', '180'], def: '30' }] },
'tw.automodSet': { cat: 'Twitch', sub: "Moderation", name: "Set Automod Settings", de: "AutoMod einstellen", tw: true, fields: [{ key: 'level', label: 'Stufe', type: 'select', options: ['0', '1', '2', '3', '4'], def: '1' }] },
'tw.blockTerm': { cat: 'Twitch', sub: "Moderation", name: "Set Blocked Term", de: "Begriff sperren", tw: true, fields: [{ key: 'term', label: 'Begriff', type: 'text', def: '' }] },
'tw.emoteMode': { cat: 'Twitch', sub: "Moderation", name: "Set Emote Mode", de: "Emote-Modus", tw: true, fields: [{ key: 'state', label: 'Modus', type: 'select', options: ['An', 'Aus'], def: 'An' }] },
'tw.followerMode': { cat: 'Twitch', sub: "Moderation", name: "Set Follower Mode", de: "Follower-Modus", tw: true, fields: [{ key: 'state', label: 'Modus', type: 'select', options: ['An', 'Aus'], def: 'An' }, { key: 'min', label: 'Follow seit Min.', type: 'number', def: '0' }] },
'tw.shield': { cat: 'Twitch', sub: "Moderation", name: "Set Shield Mode", de: "Schutzmodus", tw: true, fields: [{ key: 'state', label: 'Modus', type: 'select', options: ['An', 'Aus'], def: 'An' }] },
'tw.slowMode': { cat: 'Twitch', sub: "Moderation", name: "Set Slow Mode", de: "Slow-Modus", tw: true, fields: [{ key: 'state', label: 'Modus', type: 'select', options: ['An', 'Aus'], def: 'An' }, { key: 'sec', label: 'Sekunden', type: 'number', def: '10' }] },
'tw.subMode': { cat: 'Twitch', sub: "Moderation", name: "Set Subscriber Mode", de: "Nur-Subs-Modus", tw: true, fields: [{ key: 'state', label: 'Modus', type: 'select', options: ['An', 'Aus'], def: 'An' }] },
'tw.uniqueChat': { cat: 'Twitch', sub: "Moderation", name: "Set Unique Chat", de: "Einzigartiger Chat", tw: true, fields: [{ key: 'state', label: 'Modus', type: 'select', options: ['An', 'Aus'], def: 'An' }] },
'tw.setColor': { cat: 'Twitch', sub: "Moderation", name: "Set User Color", de: "Eigene Chat-Farbe", tw: true, fields: [{ key: 'color', label: 'Farbe', type: 'select', options: ['blue', 'blue_violet', 'cadet_blue', 'chocolate', 'coral', 'dodger_blue', 'firebrick', 'golden_rod', 'green', 'hot_pink', 'orange_red', 'red', 'sea_green', 'spring_green', 'yellow_green'], def: 'blue_violet' }] },
'tw.raid': { cat: 'Twitch', sub: "Moderation", name: "Start Raid", de: "Raid starten", tw: true, fields: [{ key: 'user', label: 'Ziel-Kanal (Login)', type: 'text', def: '' }] },
'tw.timeout': { cat: 'Twitch', sub: "Moderation", name: "Timeout User", de: "Timeout", tw: true, fields: [{ key: 'user', label: 'Nutzer (Login)', type: 'text', def: '' }, { key: 'sec', label: 'Sekunden', type: 'number', def: '600' }, { key: 'reason', label: 'Grund', type: 'text', def: '', wide: true }] },
'tw.unban': { cat: 'Twitch', sub: "Moderation", name: "Unban User", de: "Bann aufheben", tw: true, fields: [{ key: 'user', label: 'Nutzer (Login)', type: 'text', def: '' }] },
'tw.unblock': { cat: 'Twitch', sub: "Moderation", name: "Unblock User", de: "Blockierung aufheben", tw: true, fields: [{ key: 'user', label: 'Nutzer (Login)', type: 'text', def: '' }] },
'tw.warn': { cat: 'Twitch', sub: "Moderation", name: "Warn User", de: "Nutzer verwarnen", tw: true, fields: [{ key: 'user', label: 'Nutzer (Login)', type: 'text', def: '' }, { key: 'reason', label: 'Grund', type: 'text', def: '', wide: true }] },
'tw.poll': { cat: 'Twitch', sub: "Umfragen & Vorhersagen", name: "Create Poll", de: "Umfrage starten", tw: true, fields: [{ key: 'title', label: 'Frage', type: 'text', def: '', wide: true }, { key: 'choices', label: 'Antworten, mit Komma', type: 'text', def: 'Ja, Nein', wide: true }, { key: 'sec', label: 'Dauer Sek.', type: 'number', def: '60' }] },
'tw.prediction': { cat: 'Twitch', sub: "Umfragen & Vorhersagen", name: "Create Prediction", de: "Vorhersage starten", tw: true, fields: [{ key: 'title', label: 'Frage', type: 'text', def: '', wide: true }, { key: 'outcomes', label: 'Ausgänge, mit Komma', type: 'text', def: 'Ja, Nein', wide: true }, { key: 'sec', label: 'Wettzeit Sek.', type: 'number', def: '120' }] },
'tw.prediction2': { cat: 'Twitch', sub: "Umfragen & Vorhersagen", name: "Create Prediction 2 Outcomes", de: "Vorhersage (2 Ausgänge)", tw: true, fields: [{ key: 'title', label: 'Frage', type: 'text', def: '', wide: true }, { key: 'a', label: 'Ausgang 1', type: 'text', def: 'Ja' }, { key: 'b', label: 'Ausgang 2', type: 'text', def: 'Nein' }, { key: 'sec', label: 'Wettzeit Sek.', type: 'number', def: '120' }] },
'tw.endPoll': { cat: 'Twitch', sub: "Umfragen & Vorhersagen", name: "End Poll", de: "Umfrage beenden", tw: true, fields: [{ key: 'mode', label: 'Ergebnis', type: 'select', options: ['Anzeigen', 'Verstecken'], def: 'Anzeigen' }] },
'tw.endPrediction': { cat: 'Twitch', sub: "Umfragen & Vorhersagen", name: "End Prediction", de: "Vorhersage beenden", tw: true, fields: [{ key: 'mode', label: 'Aktion', type: 'select', options: ['Gewinner festlegen', 'Sperren', 'Abbrechen'], def: 'Gewinner festlegen' }, { key: 'winner', label: 'Gewinner-Ausgang (Titel)', type: 'text', def: '' }] },
'tw.latestPP': { cat: 'Twitch', sub: "Umfragen & Vorhersagen", name: "Get Latest Poll/Prediction ID", de: "Letzte Umfrage/Vorhersage-ID", tw: true, out: true, fields: [{ key: 'kind', label: 'Art', type: 'select', options: ['Umfrage', 'Vorhersage'], def: 'Umfrage' }, { key: 'var', label: 'Variable', type: 'text', def: 'pp_id' }] },
'tw.ppResult': { cat: 'Twitch', sub: "Umfragen & Vorhersagen", name: "Get Poll/Prediction Result", de: "Ergebnis abrufen", tw: true, out: true, fields: [{ key: 'kind', label: 'Art', type: 'select', options: ['Umfrage', 'Vorhersage'], def: 'Umfrage' }, { key: 'var', label: 'Variable', type: 'text', def: 'ergebnis' }] },
'cmd.run': { cat: 'Commands', name: 'Run Command', de: 'Command ausführen', fields: [{ key: 'cmd', label: 'Command-ID', type: 'select', dyn: 'cmds', options: [], def: 'followage' }, { key: 'out', label: 'Ausgabe', type: 'select', options: ['In Variable', 'In den Chat', 'Beides'], def: 'In Variable' }, { key: 'var', label: 'Variable', type: 'text', def: 'antwort' }] },
'info.get': { cat: 'Commands', name: 'Get Stream Info', de: 'Stream-Info abrufen', fields: [{ key: 'info', label: 'Info', type: 'select', options: ['Titel', 'Kategorie / Game', 'Uptime', 'Zuschauer', 'Follower-Anzahl'], def: 'Titel' }, { key: 'pf', label: 'Plattform', type: 'select', options: ['Twitch'], def: 'Twitch' }, { key: 'var', label: 'Variable', type: 'text', def: 'titel' }] }
};
Object.assign(this.B, (() => { const C = (k, n, de, f) => [k, { cat: 'System', sub: 'CSV-Dateien', name: 'CSV: ' + n, de: de, fields: f }]; const nm = { key: 'csv', label: 'CSV-Name', type: 'text', kind: 'txt', def: '' }; const col = (k, l) => ({ key: k || 'col', label: l || 'Spalte (Name oder Nummer)', type: 'text', kind: 'val', def: '' }); const row = (k, l) => ({ key: k || 'row', label: l || 'Zeile (Name oder Nummer)', type: 'text', kind: 'val', def: '' }); const save = { key: 'save', label: 'Speichern als (Variable)', type: 'text', def: '' }; const file = { key: 'file', label: 'Datei', type: 'text', def: '', wide: true };
return Object.fromEntries([
C('csv.create', 'Create', 'Neue Tabelle anlegen (wird erst mit CSV: Save gespeichert)', [nm, { key: 'first', label: 'Erste Spalte (Name)', type: 'text', def: '' }]),
C('csv.save', 'Save', 'Tabelle als .csv-Datei speichern', [nm, file]),
C('csv.load', 'Load', 'Gespeicherte .csv-Datei laden', [nm, file]),
C('csv.unload', 'Unload', 'Tabelle aus dem Speicher entfernen (Datei bleibt)', [nm]),
C('csv.exists', 'Exists', 'Prüfen, ob die Tabelle geladen ist (1/0)', [nm, save]),
C('csv.colExists', 'Column Exists', 'Spaltennummer speichern, -1 wenn es sie nicht gibt', [nm, col(), save]),
C('csv.size', 'Get Size', 'Anzahl Zeilen oder Spalten speichern', [nm, save, { key: 'what', label: 'Art', type: 'select', options: ['Zeilen', 'Spalten'], def: 'Zeilen' }]),
C('csv.addCols', 'Add Columns', 'Bis zu drei Spalten mit Startwert anlegen', [nm, { key: 'c1', label: 'Neue Spalte', type: 'text', def: '' }, { key: 'd1', label: 'Startwert', type: 'text', def: '' }, { key: 'c2', label: 'Neue Spalte 2 (optional)', type: 'text', def: '' }, { key: 'd2', label: 'Startwert 2', type: 'text', def: '' }, { key: 'c3', label: 'Neue Spalte 3 (optional)', type: 'text', def: '' }, { key: 'd3', label: 'Startwert 3', type: 'text', def: '' }]),
C('csv.addRow', 'Add Row', 'Zeile mit eindeutigem Namen hinzufügen (z. B. Username)', [nm, { key: 'first', label: 'Erster Wert (Name)', type: 'text', def: '' }]),
C('csv.delCol', 'Delete Column', 'Spalte löschen', [nm, col()]),
C('csv.delRow', 'Delete Row', 'Zeile löschen', [nm, row()]),
C('csv.get', 'Get Box', 'Wert einer Zelle lesen', [nm, col(), row(), save, { key: 'asNum', label: 'Als Zahl speichern', type: 'check', def: '' }]),
C('csv.set', 'Set Box', 'Wert in eine Zelle schreiben', [nm, col(), row(), { key: 'val', label: 'Wert', type: 'text', kind: 'txt', def: '' }]),
C('csv.colFind', 'Column Find Value', 'Position eines Werts in einer Spalte, -1 wenn nicht gefunden', [nm, col(), { key: 'find', label: 'Suchen', type: 'text', def: '' }, save]),
C('csv.rowFind', 'Row Find Value', 'Position eines Werts in einer Zeile, -1 wenn nicht gefunden', [nm, row(), { key: 'find', label: 'Suchen', type: 'text', def: '' }, save]),
C('csv.sort', 'Sort', 'Tabelle nach einer Spalte sortieren', [nm, col(), { key: 'asc', label: 'Aufsteigend', type: 'check', def: '' }, { key: 'num', label: 'Als Zahlen sortieren', type: 'check', def: '' }]),
C('csv.moveCol', 'Move Column', 'Zwei Spalten tauschen (Spalte 0 bleibt)', [nm, col('a', 'Spalte'), col('b', 'Mit Spalte')]),
C('csv.moveRow', 'Move Row', 'Zwei Zeilen tauschen', [nm, row('a', 'Zeile'), row('b', 'Mit Zeile')]),
C('csv.math', 'Math', 'Summe, Durchschnitt, Max oder Min einer Zeile/Spalte', [nm, { key: 'ori', label: 'Richtung', type: 'select', options: ['Spalte', 'Zeile'], def: 'Spalte' }, { key: 'ref', label: 'Spalte/Zeile (Name oder Nummer)', type: 'text', kind: 'val', def: '' }, { key: 'op', label: 'Rechnung', type: 'select', options: ['Summe', 'Durchschnitt', 'Maximum', 'Minimum'], def: 'Summe' }, save])
]); })());
Object.assign(this.B, {
'core.trigPull': { cat: 'Ablauf', sub: 'Trigger', name: 'Trigger Pull Data', de: 'Wert aus dem auslösenden Trigger holen (z. B. Name, Nachricht, Betrag)', fields: [{ key: 'save', label: 'Speichern als (Variable)', type: 'text', def: '' }, { key: 'key', label: 'Wert', type: 'text', kind: 'txt', def: '', wide: true }] },
'core.wildcard': { cat: 'Ablauf', sub: 'Trigger', name: 'Pull Wildcard', de: 'Platzhalter (*) aus der Chat-Nachricht holen', fields: [{ key: 'save', label: 'Speichern als (Variable)', type: 'text', def: '' }, { key: 'n', label: 'Platzhalter-Nummer (ab 1)', type: 'number', def: '' }, { key: 'asNum', label: 'Als Zahl speichern', type: 'check', def: '' }] },
'core.extTrig': { cat: 'Ablauf', sub: 'Trigger', name: 'Trigger Extension Triggers', de: 'Eigenen Trigger mit Daten auslösen – andere Buttons reagieren darauf', fields: [{ key: 'name', label: 'Extension-Trigger', type: 'text', kind: 'txt', def: '' }, { key: 'obj', label: 'Daten-Objekt (optional)', type: 'text', kind: 'name', def: '' }] },
'btn.trigger': { cat: 'Buttons', name: 'Trigger Button', de: 'Anderen Button per ID ausführen', fields: [{ key: 'btn', label: 'Button-ID', type: 'text', kind: 'txt', def: '' }, { key: 'delay', label: 'Verzögerung (ms)', type: 'number', def: '' }] },
'btn.modify': { cat: 'Buttons', name: 'Modify Button/Group', de: 'Text und Farben eines Buttons ändern (leere Felder bleiben unverändert)', fields: [{ key: 'btn', label: 'Button-ID (leer = dieser Button)', type: 'text', kind: 'txt', def: '' }, { key: 'text', label: 'Text', type: 'text', def: '' }, { key: 'color', label: 'Farbe (#hex)', type: 'text', def: '' }, { key: 'border', label: 'Randfarbe (#hex)', type: 'text', def: '' }, { key: 'font', label: 'Schriftfarbe (#hex)', type: 'text', def: '' }] },
'btn.modifyObj': { cat: 'Buttons', name: 'Modify Button/Group From Object', de: 'Aussehen aus einem Objekt übernehmen (text, color, border_color, font_color)', fields: [{ key: 'btn', label: 'Button-ID (leer = dieser Button)', type: 'text', kind: 'txt', def: '' }, { key: 'obj', label: 'Objekt', type: 'text', kind: 'name', def: '' }] },
'btn.stop': { cat: 'Buttons', name: 'Stop Button/Group', de: 'Laufenden Button stoppen („all“ = alle)', fields: [{ key: 'btn', label: 'Button-ID', type: 'text', kind: 'txt', def: '' }, { key: 'self', label: 'Auch diesen Button', type: 'check', def: '' }] },
'btn.block': { cat: 'Buttons', name: 'Block Button/Group', de: 'Button sperren oder entsperren (läuft er gerade, wird er nicht abgebrochen)', fields: [{ key: 'btn', label: 'Button-ID', type: 'text', kind: 'txt', def: '' }, { key: 'mode', label: 'Aktion', type: 'select', options: ['Sperren', 'Entsperren', 'Umschalten'], def: 'Sperren' }] },
'btn.ownId': { cat: 'Buttons', name: 'Button Get Own ID', de: 'ID dieses Buttons speichern', fields: [{ key: 'save', label: 'Speichern als (Variable)', type: 'text', def: '' }] },
'btn.getColor': { cat: 'Buttons', name: 'Get Button Color', de: 'Aktuelle Farbe eines Buttons speichern', fields: [{ key: 'btn', label: 'Button-ID (leer = dieser Button)', type: 'text', kind: 'txt', def: '' }, { key: 'save', label: 'Speichern als (Variable)', type: 'text', def: '' }] },
'btn.getText': { cat: 'Buttons', name: 'Get Button Text', de: 'Aktuellen Text eines Buttons speichern', fields: [{ key: 'btn', label: 'Button-ID (leer = dieser Button)', type: 'text', kind: 'txt', def: '' }, { key: 'save', label: 'Speichern als (Variable)', type: 'text', def: '' }] },
'btn.reinit': { cat: 'Buttons', name: 'Reinitialize Button Variables', de: 'Button-Variablen auf den Anfangszustand zurücksetzen', fields: [{ key: 'btn', label: 'Button-ID (leer = dieser Button)', type: 'text', kind: 'txt', def: '' }] },
'btn.deckStatus': { cat: 'Buttons', name: 'Deck: Change Status', de: 'Deck aktivieren, deaktivieren oder umschalten', fields: [{ key: 'deck', label: 'Deck', type: 'select', dyn: 'decks', options: [], def: '' }, { key: 'mode', label: 'Status', type: 'select', options: ['Aktivieren', 'Deaktivieren', 'Umschalten'], def: 'Aktivieren' }] },
'btn.deckGet': { cat: 'Buttons', name: 'Deck: Get Status', de: 'Status eines Decks speichern (1 = aktiv, 0 = aus)', fields: [{ key: 'deck', label: 'Deck', type: 'select', dyn: 'decks', options: [], def: '' }, { key: 'save', label: 'Speichern als (Variable)', type: 'text', def: '' }] },
'btn.overtime': { cat: 'Buttons', name: 'Overtime', de: 'Abklingzeit: Button bleibt nach dem Ende noch so lange gesperrt', fields: [{ key: 'ms', label: 'Dauer (ms)', type: 'number', def: '' }] },
'data.setPath': { cat: 'Daten', sub: 'Variablen', name: 'Set Filepath Variable', de: 'Dateipfad als Textvariable speichern', fields: [{ key: 'name', label: 'Variable', type: 'text', def: '' }, { key: 'path', label: 'Dateipfad', type: 'text', def: '', wide: true }] },
'snd.stop': { cat: 'Medien', name: 'Stop Sound Effect', de: 'Sound per ID stoppen („all“ = alle)', fields: [{ key: 'id', label: 'Sound-ID', type: 'text', kind: 'txt', def: '' }] },
'snd.vol': { cat: 'Medien', name: 'Sound Effect Change Volume', de: 'Lautstärke eines laufenden Sounds ändern', fields: [{ key: 'id', label: 'Sound-ID', type: 'text', kind: 'txt', def: '' }, { key: 'vol', label: 'Lautstärke %', type: 'number', def: '' }, { key: 'ms', label: 'Dauer (ms)', type: 'number', def: '' }] },
'snd.speed': { cat: 'Medien', name: 'Sound Effect Change Speed', de: 'Abspielgeschwindigkeit eines Sounds ändern', fields: [{ key: 'id', label: 'Sound-ID', type: 'text', kind: 'txt', def: '' }, { key: 'speed', label: 'Geschwindigkeit (1 = normal)', type: 'number', def: '' }] },
'sys.clipSet': { cat: 'System', sub: 'Sonstiges', name: 'Set Clipboard', de: 'Text in die Zwischenablage kopieren', fields: [{ key: 'text', label: 'Text', type: 'text', def: '', wide: true }] },
'sys.clipGet': { cat: 'System', sub: 'Sonstiges', name: 'Load Clipboard', de: 'Zwischenablage in eine Variable laden', fields: [{ key: 'save', label: 'Speichern als (Variable)', type: 'text', def: '' }] },
'sys.openUrl': { cat: 'System', sub: 'Sonstiges', name: 'Open URL', de: 'Webseite im Standard-Browser öffnen', fields: [{ key: 'url', label: 'URL', type: 'text', def: '', wide: true }] },
'sys.exec': { cat: 'System', sub: 'Sonstiges', name: 'Execute Program', de: 'Programm auf dem PC starten (echte App)', fields: [{ key: 'file', label: 'Programm-Pfad', type: 'text', def: '', wide: true }, { key: 'args', label: 'Parameter', type: 'text', def: '' }, { key: 'show', label: 'Anzeigen als', type: 'select', options: ['Normal', 'Minimiert', 'Maximiert', 'Versteckt'], def: 'Normal' }] },
'sys.cmd': { cat: 'System', sub: 'Sonstiges', name: 'Command Line', de: 'Befehl in der Kommandozeile ausführen (echte App)', fields: [{ key: 'cmd', label: 'Befehl', type: 'text', def: '', wide: true }, { key: 'save', label: 'Ausgabe speichern als (Variable, optional)', type: 'text', def: '' }] },
'sys.comment': { cat: 'System', sub: 'Sonstiges', name: 'Comment', de: 'Notiz – macht nichts, hilft beim Ordnen', fields: [{ key: 'text', label: 'Kommentar', type: 'text', kind: 'lit', def: '', wide: true }] },
'sys.alert': { cat: 'System', sub: 'Sonstiges', name: 'Alert Message', de: 'Kurze Meldung unten im Fenster', fields: [{ key: 'msg', label: 'Nachricht', type: 'text', def: '', wide: true }] },
'sys.popup': { cat: 'System', sub: 'Sonstiges', name: 'Popup Message', de: 'Popup-Fenster anzeigen, optional warten bis OK', fields: [{ key: 'msg', label: 'Nachricht', type: 'text', def: '', wide: true }, { key: 'pause', label: 'Button pausieren bis OK', type: 'check', def: '' }] },
'sys.notify': { cat: 'System', sub: 'Sonstiges', name: 'Notification Message', de: 'Windows-Benachrichtigung anzeigen', fields: [{ key: 'title', label: 'Titel', type: 'text', def: '' }, { key: 'msg', label: 'Nachricht', type: 'text', def: '', wide: true }] },
'sys.http': { cat: 'System', sub: 'Internet', name: 'HTTP Request', de: 'Web-Anfrage senden und Antwort speichern', fields: [{ key: 'url', label: 'URL', type: 'text', def: '', wide: true }, { key: 'method', label: 'Methode', type: 'select', options: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'], def: 'GET' }, { key: 'hdr', label: 'Header-Objekt (optional)', type: 'text', kind: 'name', def: '' }, { key: 'body', label: 'Body (JSON, optional)', type: 'json', def: '', wide: true }, { key: 'save', label: 'Speichern als (Variable, optional)', type: 'text', def: '' }] },
'sys.download': { cat: 'System', sub: 'Internet', name: 'HTTP Download File', de: 'Datei aus dem Internet herunterladen (echte App)', fields: [{ key: 'url', label: 'URL', type: 'text', def: '', wide: true }, { key: 'path', browse: 'folder', label: 'Speicherort', type: 'text', def: '', wide: true }, { key: 'save', label: 'Speichern als (Variable, optional)', type: 'text', def: '' }] },
'sys.randColor': { cat: 'System', sub: 'Sonstiges', name: 'Get Random Color', de: 'Zufällige Farbe als #hex speichern', fields: [{ key: 'save', label: 'Speichern als (Variable)', type: 'text', def: '' }] },
'file.append': { cat: 'System', sub: 'Dateien', name: 'File: Append Text', de: 'Text an Datei anhängen (wird angelegt, falls nicht vorhanden)', fields: [{ key: 'file', label: 'Datei', type: 'text', def: '', wide: true }, { key: 'text', label: 'Text', type: 'text', def: '', wide: true }] },
'file.write': { cat: 'System', sub: 'Dateien', name: 'File: Write Text', de: 'Datei mit Text überschreiben', fields: [{ key: 'file', label: 'Datei', type: 'text', def: '', wide: true }, { key: 'text', label: 'Text', type: 'text', def: '', wide: true }] },
'file.readLine': { cat: 'System', sub: 'Dateien', name: 'File: Read Line', de: 'Eine Zeile aus einer Datei lesen (erste Zeile = 1)', fields: [{ key: 'file', label: 'Datei', type: 'text', def: '', wide: true }, { key: 'line', label: 'Zeile', type: 'text', kind: 'val', def: '' }, { key: 'save', label: 'Speichern als (Variable)', type: 'text', def: '' }] },
'file.randLine': { cat: 'System', sub: 'Dateien', name: 'File: Random Line', de: 'Zufällige Zeile aus einer Datei lesen', fields: [{ key: 'file', label: 'Datei', type: 'text', def: '', wide: true }, { key: 'save', label: 'Speichern als (Variable)', type: 'text', def: '' }, { key: 'savePos', label: 'Position speichern als (Variable, optional)', type: 'text', def: '' }] },
'file.readAll': { cat: 'System', sub: 'Dateien', name: 'File: Read All', de: 'Ganze Datei als Text oder als Liste (eine Zeile pro Eintrag) lesen', fields: [{ key: 'file', label: 'Datei', type: 'text', def: '', wide: true }, { key: 'as', label: 'Als', type: 'select', options: ['Text', 'Liste'], def: 'Text' }, { key: 'save', label: 'Speichern als (Variable)', type: 'text', def: '' }] },
'file.json': { cat: 'System', sub: 'Dateien', name: 'File: JSON to Object', de: 'JSON-Datei als Objekt/Liste laden', fields: [{ key: 'file', label: 'Datei', type: 'text', def: '', wide: true }, { key: 'save', label: 'Speichern als (Variable)', type: 'text', def: '' }] },
'file.exists': { cat: 'System', sub: 'Dateien', name: 'File: File Exists', de: 'Prüfen, ob eine Datei existiert (true/false)', fields: [{ key: 'file', label: 'Datei', type: 'text', def: '', wide: true }, { key: 'save', label: 'Speichern als (Variable)', type: 'text', def: '' }] },
'file.delete': { cat: 'System', sub: 'Dateien', name: 'File: Delete File', de: 'Datei löschen', fields: [{ key: 'file', label: 'Datei', type: 'text', def: '', wide: true }] },
'file.copy': { cat: 'System', sub: 'Dateien', name: 'File: Copy File', de: 'Datei kopieren (vorhandenes Ziel wird nicht ersetzt)', fields: [{ key: 'from', label: 'Von', type: 'text', def: '', wide: true }, { key: 'to', label: 'Nach', type: 'text', def: '', wide: true }] },
'file.openFolder': { cat: 'System', sub: 'Dateien', name: 'Open Folder', de: 'Ordner im Explorer öffnen (echte App)', fields: [{ key: 'path', label: 'Ordner', type: 'text', def: '', wide: true }] },
'ini.saveNum': { cat: 'System', sub: 'INI-Dateien', name: 'INI: Save Number', de: 'Zahl in INI-Datei speichern', fields: [{ key: 'file', label: 'Datei', type: 'text', def: '' }, { key: 'sec', label: 'Abschnitt', type: 'text', def: '' }, { key: 'key', label: 'Schlüssel', type: 'text', def: '' }, { key: 'val', label: 'Zahl', type: 'text', kind: 'val', def: '' }] },
'ini.saveText': { cat: 'System', sub: 'INI-Dateien', name: 'INI: Save Text', de: 'Text in INI-Datei speichern', fields: [{ key: 'file', label: 'Datei', type: 'text', def: '' }, { key: 'sec', label: 'Abschnitt', type: 'text', def: '' }, { key: 'key', label: 'Schlüssel', type: 'text', def: '' }, { key: 'text', label: 'Text', type: 'text', def: '', wide: true }] },
'ini.saveBool': { cat: 'System', sub: 'INI-Dateien', name: 'INI: Save Boolean', de: 'Wahr/Falsch in INI-Datei speichern', fields: [{ key: 'file', label: 'Datei', type: 'text', def: '' }, { key: 'sec', label: 'Abschnitt', type: 'text', def: '' }, { key: 'key', label: 'Schlüssel', type: 'text', def: '' }, { key: 'val', label: 'Wert (1/0, true/false)', type: 'text', kind: 'val', def: '' }] },
'ini.load': { cat: 'System', sub: 'INI-Dateien', name: 'INI: Load Value', de: 'Zahl, Text oder Boolean aus INI-Datei laden', fields: [{ key: 'file', label: 'Datei', type: 'text', def: '' }, { key: 'sec', label: 'Abschnitt', type: 'text', def: '' }, { key: 'key', label: 'Schlüssel', type: 'text', def: '' }, { key: 'as', label: 'Als', type: 'select', options: ['Zahl', 'Text', 'Boolean'], def: 'Zahl' }, { key: 'save', label: 'Speichern als (Variable)', type: 'text', def: '' }] },
'ini.delKey': { cat: 'System', sub: 'INI-Dateien', name: 'INI: Delete Key', de: 'Schlüssel aus INI-Datei löschen', fields: [{ key: 'file', label: 'Datei', type: 'text', def: '' }, { key: 'sec', label: 'Abschnitt', type: 'text', def: '' }, { key: 'key', label: 'Schlüssel', type: 'text', def: '' }] },
'ini.delSec': { cat: 'System', sub: 'INI-Dateien', name: 'INI: Delete Section', de: 'Ganzen Abschnitt löschen', fields: [{ key: 'file', label: 'Datei', type: 'text', def: '' }, { key: 'sec', label: 'Abschnitt', type: 'text', def: '' }] },
'ini.keyExists': { cat: 'System', sub: 'INI-Dateien', name: 'INI: Key Exists', de: 'Prüfen, ob ein Schlüssel existiert (1/0)', fields: [{ key: 'file', label: 'Datei', type: 'text', def: '' }, { key: 'sec', label: 'Abschnitt', type: 'text', def: '' }, { key: 'key', label: 'Schlüssel', type: 'text', def: '' }, { key: 'save', label: 'Speichern als (Variable)', type: 'text', def: '' }] },
'ini.secExists': { cat: 'System', sub: 'INI-Dateien', name: 'INI: Section Exists', de: 'Prüfen, ob ein Abschnitt existiert (1/0)', fields: [{ key: 'file', label: 'Datei', type: 'text', def: '' }, { key: 'sec', label: 'Abschnitt', type: 'text', def: '' }, { key: 'save', label: 'Speichern als (Variable)', type: 'text', def: '' }] },
'ini.leader': { cat: 'System', sub: 'INI-Dateien', name: 'INI: Create Leaderboard', de: 'Rangliste aus einem Abschnitt bauen (z. B. Punkte pro Zuschauer)', fields: [{ key: 'file', label: 'Datei', type: 'text', def: '' }, { key: 'sec', label: 'Abschnitt', type: 'text', def: '' }, { key: 'fmt', label: 'Format', type: 'text', def: '', kind: 'lit' }, { key: 'max', label: 'Maximal', type: 'number', def: '' }, { key: 'asc', label: 'Aufsteigend sortieren', type: 'check', def: '' }, { key: 'asArr', label: 'Als Liste ausgeben', type: 'check', def: '' }, { key: 'save', label: 'Speichern als (Variable)', type: 'text', def: '' }] },
'ini.toObj': { cat: 'System', sub: 'INI-Dateien', name: 'INI: INI to Object', de: 'INI-Datei in ein Objekt umwandeln', fields: [{ key: 'obj', label: 'Objekt', type: 'text', kind: 'name', def: '' }, { key: 'file', label: 'Datei', type: 'text', def: '' }] },
'ini.fromObj': { cat: 'System', sub: 'INI-Dateien', name: 'INI: Object to INI', de: 'Objekt als INI-Datei speichern', fields: [{ key: 'obj', label: 'Objekt', type: 'text', kind: 'name', def: '' }, { key: 'file', label: 'Datei', type: 'text', def: '' }] },
'win.find': { cat: 'System', sub: 'Fenster & Prozesse', name: 'Window: Find', de: 'Fenster per Titel oder Prozess finden (echte App)', fields: [{ key: 'by', label: 'Suchen nach', type: 'select', options: ['Titel', 'Prozessname'], def: 'Titel' }, { key: 'q', label: 'Suche', type: 'text', def: '' }, { key: 'save', label: 'Speichern als (Variable)', type: 'text', def: '' }] },
'win.action': { cat: 'System', sub: 'Fenster & Prozesse', name: 'Window: Action', de: 'Fenster minimieren, maximieren, schließen … (echte App)', fields: [{ key: 'win', label: 'Fenster (Titel oder Handle)', type: 'text', def: '' }, { key: 'act', label: 'Aktion', type: 'select', options: ['Minimieren', 'Maximieren', 'Wiederherstellen', 'Schließen', 'Fokussieren', 'Verstecken', 'Anzeigen', 'Immer oben an', 'Immer oben aus', 'Immer oben umschalten'], def: 'Minimieren' }] },
'win.pos': { cat: 'System', sub: 'Fenster & Prozesse', name: 'Window: Set Position/Size', de: 'Fenster verschieben oder Größe ändern (echte App)', fields: [{ key: 'win', label: 'Fenster (Titel oder Handle)', type: 'text', def: '' }, { key: 'x', label: 'X', type: 'number', def: '' }, { key: 'y', label: 'Y', type: 'number', def: '' }, { key: 'w', label: 'Breite', type: 'number', def: '' }, { key: 'h', label: 'Höhe', type: 'number', def: '' }] },
'win.active': { cat: 'System', sub: 'Fenster & Prozesse', name: 'Window: Get Active', de: 'Titel des aktiven Fensters speichern (echte App)', fields: [{ key: 'save', label: 'Speichern als (Variable)', type: 'text', def: '' }] },
'win.procRunning': { cat: 'System', sub: 'Fenster & Prozesse', name: 'Process: Is Running', de: 'Prüfen, ob ein Programm läuft (echte App)', fields: [{ key: 'proc', label: 'Prozessname', type: 'text', def: '' }, { key: 'save', label: 'Speichern als (Variable)', type: 'text', def: '' }] },
'win.procKill': { cat: 'System', sub: 'Fenster & Prozesse', name: 'Process: Kill', de: 'Programm beenden (echte App)', fields: [{ key: 'proc', label: 'Prozessname oder PID', type: 'text', def: '' }] },
'win.volume': { cat: 'System', sub: 'Fenster & Prozesse', name: 'System: Set Master Volume', de: 'Windows-Lautstärke setzen (echte App)', fields: [{ key: 'vol', label: 'Lautstärke 0–100', type: 'number', def: '' }] },
'win.mute': { cat: 'System', sub: 'Fenster & Prozesse', name: 'System: Set Master Mute', de: 'Windows stumm schalten (echte App)', fields: [{ key: 'act', label: 'Aktion', type: 'select', options: ['Stumm', 'Laut', 'Umschalten'], def: 'Umschalten' }] },
'win.appVol': { cat: 'System', sub: 'Fenster & Prozesse', name: 'System: Set Application Audio Level', de: 'Lautstärke eines Programms setzen (echte App)', fields: [{ key: 'proc', label: 'Prozessname', type: 'text', def: '' }, { key: 'vol', label: 'Lautstärke 0–100', type: 'number', def: '' }] },
'kb.press': { cat: 'System', sub: 'Maus & Tastatur', name: 'Keyboard Simulate Press', de: 'Tastendruck simulieren (echte App)', fields: [{ key: 'key', label: 'Taste', type: 'text', def: '' }, { key: 'ctrl', label: 'Strg', type: 'check', def: '' }, { key: 'alt', label: 'Alt', type: 'check', def: '' }, { key: 'shift', label: 'Shift', type: 'check', def: '' }, { key: 'ms', label: 'Halten (ms)', type: 'number', def: '' }] },
'kb.status': { cat: 'System', sub: 'Maus & Tastatur', name: 'Check Keyboard Button Status', de: 'Prüfen, ob eine Taste gedrückt ist (1/0, echte App)', fields: [{ key: 'save', label: 'Speichern als (Variable)', type: 'text', def: '' }, { key: 'key', label: 'Taste', type: 'text', def: '' }] },
'kb.wait': { cat: 'System', sub: 'Maus & Tastatur', name: 'Wait For Keyboard Button Status', de: 'Warten, bis eine Taste gedrückt oder losgelassen wird (echte App)', fields: [{ key: 'key', label: 'Taste', type: 'text', def: '' }, { key: 'press', label: 'Auf Drücken warten (aus = Loslassen)', type: 'check', def: '' }, { key: 'timeout', label: 'Timeout (ms)', type: 'number', def: '' }] },
'kb.click': { cat: 'System', sub: 'Maus & Tastatur', name: 'Mouse Simulate Click', de: 'Mausklick simulieren (echte App)', fields: [{ key: 'btn', label: 'Maustaste', type: 'select', options: ['Links', 'Rechts', 'Mitte'], def: 'Links' }, { key: 'ms', label: 'Dauer (ms)', type: 'number', def: '' }] },
'kb.move': { cat: 'System', sub: 'Maus & Tastatur', name: 'Mouse Change Position', de: 'Mauszeiger bewegen (echte App)', fields: [{ key: 'x', label: 'X', type: 'number', def: '' }, { key: 'y', label: 'Y', type: 'number', def: '' }] }
});
this.PRESETS = [
{ t: '!followage', r: '{user} folgt {channel} seit {user.followage}.', d: 'Wie lange folgt jemand?' },
{ t: '!datum', r: 'Heute ist {datum}.', d: 'Aktuelles Datum' },
{ t: '!uhrzeit', r: 'Bei mir ist es gerade {uhrzeit} Uhr.', d: 'Deine lokale Uhrzeit' },
{ t: '!titel', r: 'Aktueller Titel: {stream.title}', d: 'Streamtitel' },
{ t: '!game', r: 'Gerade läuft: {stream.game}', d: 'Kategorie / Spiel' },
{ t: '!uptime', r: 'Der Stream läuft seit {stream.uptime}.', d: 'Wie lange bist du live?' },
{ t: '!so', r: 'Schaut bei {target} vorbei – zuletzt gespielt: {target.game}', d: 'Shoutout für andere Streamer', perm: 'Mods' },
{ t: '!discord', r: 'Unser Discord: [DISCORD-LINK]', d: 'Fester Text' },
{ t: '!lurk', r: '{user} macht es sich im Hintergrund gemütlich – danke fürs Dableiben!', d: 'Zuschauer schaut nur zu' },
{ t: '!socials', r: 'Folge mir auch hier: [INSTAGRAM] · [TIKTOK] · [YOUTUBE]', d: 'Links zu deinen Kanälen' },
{ t: '!commands', r: 'Verfügbare Commands: !uptime !followage !discord !socials !lurk', d: 'Liste der Commands' },
{ t: '!neu', r: '', d: 'Eigener Command' }
];
this.TORD = { Twitch: [['tw.adbreak', 'Ad Break'], ['tw.announce', 'Announcement'], ['tw.autoreward', 'Automatic Reward Redemption'], ['tw.bits', 'Bits'], ['tw.combo', 'Combo'], ['tw.esstatus', 'EventSub Status Changed'], ['tw.update', 'Channel Information Updated'], ['tw.reward', 'Channel Point Redemption'], ['tw.charity', 'Charity'], ['tw.custom', 'Custom EventSub Subscription'], ['tw.chat', 'Chat Message'], ['tw.cmd', 'Chat Message mit !befehl'], ['tw.gueststar', 'Guest Star'], ['tw.hype', 'Hype Train'], ['tw.moderation', 'Moderation'], ['tw.follow', 'New Follower'], ['tw.poll', 'Poll'], ['tw.powerup', 'Power-ups'], ['tw.prediction', 'Prediction'], ['tw.raid', 'Raid'], ['tw.shoutoutout', 'Shoutout - Created'], ['tw.shoutout', 'Shoutout - Received'], ['tw.online', 'Stream'], ['tw.sub', 'Subscription'], ['tw.giftbomb', 'Subscription - Community Gift'], ['tw.watchstreak', 'Watch Streak'], ['tw.whisper', 'Whisper']] };
this.TCATS = [
{ name: 'Allgemein', color: '#c3c9df' },
{ name: 'Twitch', color: '#b98cff' },
{ name: 'Elgato Stream Deck', color: '#7fb6ff' }
];
const cmd = { key: 'cmd', label: 'Befehl', type: 'text', def: '!befehl' };
this.TRIG = {
'gen.start': { cat: 'Allgemein', name: 'Beim Start des Tools', fields: [], sample: {} },
'gen.timer': { cat: 'Allgemein', name: 'Timer', hint: 'wiederholt', fields: [{ key: 'sec', label: 'Alle … Sekunden', type: 'number', def: '300' }] },
'gen.scene': { cat: 'Allgemein', name: 'OBS: Szene gewechselt', fields: [{ key: 'scene', label: 'Szene (leer = jede)', type: 'text', def: '' }], vars: ['scene'], sample: { scene: 'Gameplay' } },
'gen.ext': { cat: 'Allgemein', name: 'Extension-Trigger', fields: [{ key: 'v', label: 'Trigger-Name', type: 'text', def: '' }], vars: ['name'], sample: { name: 'MeinTrigger' } },
'gen.var': { cat: 'Allgemein', name: 'Variable geändert', fields: [{ key: 'v', label: 'Variable', type: 'text', def: 'deaths' }], vars: ['name', 'value'], sample: { name: 'deaths', value: '13' } },
'tw.cmd': { cat: 'Twitch', name: 'Chat-Befehl', hint: 'z. B. !wasted', live: 'tw', fields: [cmd, { key: 'who', label: 'Wer darf', type: 'select', options: ['Alle', 'Subs', 'VIPs', 'Mods'], def: 'Alle' }], vars: ['user', 'message', 'args', 'arg1', 'arg2'], sample: { user: 'Testzuschauer', message: '!befehl hallo welt', args: 'hallo welt', arg1: 'hallo', arg2: 'welt' } },
'tw.chat': { cat: 'Twitch', name: 'Chat-Nachricht', live: 'tw', fields: [{ key: 'msg', label: 'Nachricht (* = beliebiger Text)', type: 'text', def: '*', wide: true }, { key: 'uname', label: 'Benutzername (leer = alle)', type: 'text', def: '' }, { key: 'cs', label: 'Groß-/Kleinschreibung beachten', type: 'check', def: '' }, { key: 'empty', label: 'Leere Wildcard erlauben', type: 'check', def: '' }, { key: '_n', label: 'Nur erlauben (nichts angehakt = alle)', type: 'note' }, { key: 'rBc', label: 'Broadcaster', type: 'check', def: '' }, { key: 'rFounder', label: 'Founder', type: 'check', def: '' }, { key: 'rSub', label: 'Sub', type: 'check', def: '' }, { key: 'rLead', label: 'Lead Mod', type: 'check', def: '' }, { key: 'rMod', label: 'Mod', type: 'check', def: '' }, { key: 'rVip', label: 'VIP', type: 'check', def: '' }], vars: ['user', 'message', 'wildcard', 'wild1', 'wild2'], sample: { user: 'Testzuschauer', message: 'Hallo Chat!', wildcard: 'Hallo Chat!', wild1: 'Hallo Chat!' } },
'tw.reward': { cat: 'Twitch', name: 'Kanalpunkte-Belohnung', reward: true, live: 'tw', fields: [], vars: ['user', 'userLogin', 'userId', 'message', 'wildcard', 'reward', 'rewardId', 'rewardPrompt', 'cost', 'redeemId', 'redeemedAt', 'status', 'channelId', 'raw'], sample: { user: 'Testzuschauer', userLogin: 'testzuschauer', userId: '123456', message: 'Wird das ein guter Stream?', wildcard: 'Wird das ein guter Stream?', reward: 'Test-Belohnung', rewardId: 'abc-123', rewardPrompt: 'Stell der Muschel eine Frage', cost: '500', redeemId: 'r-789', redeemedAt: '2026-11-27T00:00:00Z', status: 'unfulfilled', channelId: '987654', raw: { user_input: 'Wird das ein guter Stream?' } } },
'tw.follow': { cat: 'Twitch', name: 'Neuer Follower', live: 'tw', fields: [], vars: ['user'], sample: { user: 'Neuer_Follower' } },
'tw.sub': { cat: 'Twitch', name: 'Abo', live: 'tw', fields: [{ key: 'kind', label: 'Art', type: 'select', options: ['Alle', 'Neu', 'Resub', 'Geschenk'], def: 'Alle' }, { key: 'min', label: 'Ab Anzahl / Monaten', type: 'number', def: '' }], vars: ['user', 'kind', 'amount', 'tier', 'message'], sample: { user: 'Testzuschauer', kind: 'Resub', amount: '6', tier: '1', message: 'Schon 6 Monate dabei!' } },
'tw.giftbomb': { cat: 'Twitch', name: 'Abo – Community-Geschenk', live: 'tw', fields: [{ key: 'min', label: 'Ab Anzahl Abos', type: 'number', def: '' }], vars: ['user', 'amount', 'tier', 'total'], sample: { user: 'Großzügiger_Zuschauer', amount: '5', tier: '1', total: '25' } },
'tw.bits': { cat: 'Twitch', name: 'Bits', live: 'tw', fields: [{ key: 'min', label: 'Ab Bits', type: 'number', def: '100' }, { key: 'max', label: 'Bis Bits (leer = egal)', type: 'text', def: '' }], vars: ['user', 'amount', 'message'], sample: { user: 'Testzuschauer', amount: '500', message: 'Cheer500 GG' } },
'tw.raid': { cat: 'Twitch', name: 'Raid', live: 'tw', fields: [{ key: 'min', label: 'Ab Zuschauern', type: 'number', def: '1' }], vars: ['user', 'amount'], sample: { user: 'Befreundeter_Streamer', amount: '42' } },
'tw.online': { cat: 'Twitch', name: 'Stream gestartet / beendet', hint: '', live: 'tw', fields: [{ key: 'kind', label: 'Wann', type: 'select', options: ['Gestartet', 'Beendet'], def: 'Gestartet' }], vars: ['kind'], sample: { kind: 'Gestartet' } },
'tw.update': { cat: 'Twitch', name: 'Kanalinfos geändert', live: 'tw', fields: [], vars: ['title', 'game'], sample: { title: 'Neuer Titel', game: 'Grand Theft Auto V' } },
'tw.poll': { cat: 'Twitch', name: 'Umfrage', live: 'tw', fields: [{ key: 'kind', label: 'Wann', type: 'select', options: ['Alle', 'Gestartet', 'Beendet'], def: 'Alle' }], vars: ['kind', 'title', 'winner'], sample: { kind: 'Beendet', title: 'Nächstes Spiel?', winner: 'GTA' } },
'tw.prediction': { cat: 'Twitch', name: 'Vorhersage', live: 'tw', fields: [{ key: 'kind', label: 'Wann', type: 'select', options: ['Alle', 'Gestartet', 'Gesperrt', 'Beendet'], def: 'Alle' }], vars: ['kind', 'title', 'winner'], sample: { kind: 'Beendet', title: 'Schaffe ich den Boss?', winner: 'Ja' } },
'tw.hype': { cat: 'Twitch', name: 'Hype Train', live: 'tw', fields: [{ key: 'kind', label: 'Wann', type: 'select', options: ['Alle', 'Gestartet', 'Fortschritt', 'Beendet'], def: 'Alle' }], vars: ['kind', 'level', 'amount'], sample: { kind: 'Gestartet', level: '1', amount: '0' } },
'tw.goal': { cat: 'Twitch', name: 'Ziel (Follower/Subs)', live: 'tw', fields: [{ key: 'kind', label: 'Wann', type: 'select', options: ['Alle', 'Gestartet', 'Fortschritt', 'Beendet'], def: 'Alle' }], vars: ['kind', 'amount', 'target'], sample: { kind: 'Fortschritt', amount: '95', target: '100' } },
'tw.adbreak': { cat: 'Twitch', name: 'Werbepause', live: 'tw', fields: [], vars: ['amount'], sample: { amount: '90' } },
'tw.shoutout': { cat: 'Twitch', name: 'Shoutout erhalten', live: 'tw', fields: [], vars: ['user', 'amount'], sample: { user: 'Befreundeter_Streamer', amount: '120' } },
'tw.ban': { cat: 'Twitch', name: 'Bann / Timeout', live: 'tw', fields: [{ key: 'kind', label: 'Art', type: 'select', options: ['Alle', 'Bann', 'Timeout'], def: 'Alle' }], vars: ['user', 'kind', 'message'], sample: { user: 'Spammer123', kind: 'Timeout', message: 'Spam' } },
'tw.charity': { cat: 'Twitch', name: 'Charity', live: 'tw', fields: [{ key: 'min', label: 'Ab Betrag', type: 'number', def: '' }], vars: ['user', 'amount', 'currency'], sample: { user: 'Testzuschauer', amount: '10', currency: 'EUR' } },
'tw.shield': { cat: 'Twitch', name: 'Shield Mode', live: 'tw', fields: [{ key: 'kind', label: 'Wann', type: 'select', options: ['Alle', 'An', 'Aus'], def: 'Alle' }], vars: ['kind'], sample: { kind: 'An' } },
'tw.whisper': { cat: 'Twitch', name: 'Whisper', live: 'tw', fields: [{ key: 'contains', label: 'Enthält (leer = alle)', type: 'text', def: '' }], vars: ['user', 'message'], sample: { user: 'Testzuschauer', message: 'Hi!' } },
'tw.announce': { cat: 'Twitch', name: 'Ankündigung', live: 'tw', fields: [{ key: 'contains', label: 'Enthält (leer = alle)', type: 'text', def: '' }], vars: ['user', 'message', 'color'], sample: { user: 'sl1kz', message: 'Gleich gehts los!', color: 'PRIMARY' } },
'tw.autoreward': { cat: 'Twitch', name: 'Automatische Belohnung', live: 'tw', fields: [{ key: 'kind', label: 'Belohnung', type: 'select', options: ['Alle', 'Nachricht hervorheben', 'Sub-Modus umgehen', 'Zufälliges Emote', 'Emote auswählen', 'Emote verändern', 'Nachrichten-Effekt', 'Riesiges Emote', 'Feier-Effekt'], def: 'Alle' }], vars: ['user', 'kind', 'cost', 'message'], sample: { user: 'Testzuschauer', kind: 'Riesiges Emote', cost: '1000', message: 'Kappa' } },
'tw.powerup': { cat: 'Twitch', name: 'Power-ups', live: 'tw', fields: [{ key: 'kind', label: 'Art', type: 'select', options: ['Alle', 'Nachrichten-Effekt', 'Riesiges Emote', 'Feier-Effekt'], def: 'Alle' }, { key: 'min', label: 'Ab Bits', type: 'number', def: '' }], vars: ['user', 'kind', 'amount', 'message'], sample: { user: 'Testzuschauer', kind: 'Riesiges Emote', amount: '100', message: 'PogChamp' } },
'tw.combo': { cat: 'Twitch', name: 'Combo', live: 'tw', fields: [{ key: 'min', label: 'Ab Bits', type: 'number', def: '' }], vars: ['user', 'amount'], sample: { user: 'Testzuschauer', amount: '50' } },
'tw.watchstreak': { cat: 'Twitch', name: 'Watch Streak', live: 'tw', fields: [{ key: 'min', label: 'Ab Streams in Folge', type: 'number', def: '' }], vars: ['user', 'amount', 'message'], sample: { user: 'Testzuschauer', amount: '10', message: '10 Streams am Stück!' } },
'tw.shoutoutout': { cat: 'Twitch', name: 'Shoutout gegeben', live: 'tw', fields: [], vars: ['user', 'amount'], sample: { user: 'Befreundeter_Streamer', amount: '12' } },
'tw.moderation': { cat: 'Twitch', name: 'Moderation', live: 'tw', fields: [{ key: 'kind', label: 'Aktion', type: 'select', options: ['Alle', 'Nachricht gelöscht', 'Chat geleert', 'Slow Mode', 'Emote-Modus', 'Follower-Modus', 'Sub-Modus', 'Unique Chat', 'VIP hinzugefügt', 'VIP entfernt', 'Mod hinzugefügt', 'Mod entfernt', 'Bann', 'Timeout', 'Unban', 'Warnung', 'Raid gestartet'], def: 'Alle' }], vars: ['user', 'kind', 'target', 'message'], sample: { user: 'ModName', kind: 'Slow Mode', target: '', message: '' } },
'tw.gueststar': { cat: 'Twitch', name: 'Guest Star', live: 'tw', fields: [{ key: 'kind', label: 'Wann', type: 'select', options: ['Alle', 'Gast ist live', 'Gast entfernt'], def: 'Alle' }], vars: ['user', 'kind'], sample: { user: 'Gast123', kind: 'Gast ist live' } },
'tw.esstatus': { cat: 'Twitch', name: 'EventSub-Status geändert', live: 'tw', fields: [{ key: 'kind', label: 'Wann', type: 'select', options: ['Alle', 'Verbunden', 'Getrennt'], def: 'Alle' }], vars: ['kind'], sample: { kind: 'Getrennt' } },
'tw.custom': { cat: 'Twitch', name: 'Eigenes EventSub-Abo', live: 'tw', fields: [{ key: 'etype', label: 'Ereignis-Typ', type: 'text', def: 'channel.vip.add', wide: true }, { key: 'ever', label: 'Version', type: 'text', def: '1' }], vars: ['type', 'data', 'user'], sample: { type: 'channel.vip.add', data: '{"user_name":"Testzuschauer"}', user: 'Testzuschauer' } },
'sd.key': { cat: 'Elgato Stream Deck', name: 'Taste gedrückt', fields: [{ key: 'key', label: 'Taste', type: 'text', def: '1' }] },
'sd.dial': { cat: 'Elgato Stream Deck', name: 'Drehregler', hint: 'Stream Deck +', fields: [{ key: 'dial', label: 'Regler', type: 'select', options: ['1', '2', '3', '4'], def: '1' }, { key: 'dir', label: 'Aktion', type: 'select', options: ['Drücken', 'Nach links', 'Nach rechts'], def: 'Drücken' }] }
};
this.EXTS = [
{ id: 'obs', key: 'extObs', name: 'OBS', cat: 'OBS', builtin: true, emoji: '🎥', col: '#2b2f4a', author: 'bl0kz', ver: '1.0.0', desc: 'Szenen, Quellen, Filter und Medien in OBS steuern' },
{ id: 'twitch', key: 'extTwitch', name: 'Twitch', cat: 'Twitch', builtin: true, emoji: '💜', col: '#3a2366', author: 'bl0kz', ver: '1.0.0', desc: 'Chat, Kanalpunkte, Clips, Moderation und Events' },
{ id: 'media', key: 'extMedia', name: 'Medien', cat: 'Medien', builtin: true, emoji: '🔊', col: '#203a4a', author: 'bl0kz', ver: '1.0.0', desc: 'Sounds und Videos direkt aus bl0kz abspielen' },
];
this.EXTS.filter((e) => !e.builtin).forEach((e) => Object.keys(this.B).forEach((t) => { const d = this.B[t]; if (d.cat !== e.cat) return; const pf = e.name + ': '; if (d.name.indexOf(pf) !== 0) d.name = pf + d.name; if (d.de && d.de.indexOf(pf) !== 0) d.de = pf + d.de; }));
this.TABS = [
{ id: 'profile', name: 'Profile und Accounts', desc: 'Profil öffnen, um Namen, Bild und verbundene Konten zu ändern' },
{ id: 'obs', name: 'OBS verbinden', desc: 'Ein oder mehrere OBS-Programme über WebSocket verbinden, z. B. Streaming- und Aufnahme-PC' },
{ id: 'audio', name: 'Audio', desc: 'Ein- und Ausgabegerät sowie Standards für Sounds und Text to Speech' },
{ id: 'general', name: 'Allgemeines', desc: 'OBS-Ordner, lokale Dateien, Sprache und Start' },
{ id: 'decks', name: 'Decks', desc: 'Fernbedienung im Netzwerk und Links zu deinen Decks (Handy, Tablet, OBS-Dock)' },
{ id: 'interface', name: 'Interface', desc: 'Aussehen der App' },
{ id: 'backup', name: 'Backups', desc: 'Sicherungen deiner Profile, Decks und Buttons' },
{ id: 'updates', name: 'Updates', desc: 'Version und Update-Verhalten' },
{ id: 'changelog', name: 'Changelog', desc: 'Was sich in jeder Version geändert hat' },
{ id: 'logs', name: 'Logs', desc: 'Protokolle für die Fehlersuche' },
{ id: 'about', name: 'Über', desc: 'Version, Lizenzen und Kontakt' }
];
const blk = (type, vals, extra) => Object.assign(this.mk(type, vals), extra || {});
const btn = (label, color, blocks, extra) => Object.assign({ id: 'b' + (this.uid++), label: label, color: color, blocks: blocks || [], active: true, triggers: [], opts: { btnId: 'ID' + (this.sampleIdN = (this.sampleIdN || 0) + 1), groupId: '', queue: false, persist: true }, bgImage: '', iconType: 'none', emoji: '⭐', iconImage: '' }, extra || {});
this.newBtn = btn;
const pad = (arr, n) => { const a = arr.slice(); while (a.length < n) a.push(null); return a; };
const g1 = blk('core.group', {}, { title: 'Wasted-Effekt', color: '#ff5c93' });
const wasted = btn('Wasted', '#b0306a', [
g1,
blk('obs.source', { state: 'Einblenden' }, { parent: g1.id }),
blk('obs.filter', {}, { parent: g1.id, delay: '200' }),
blk('media.sound', { file: 'wasted.mp3' }, { parent: g1.id }),
blk('core.wait', { ms: '4000' }),
blk('obs.source', { state: 'Ausblenden' })
], { iconType: 'emoji', emoji: '💀', w: 2, h: 2, triggers: [{ id: 't1', type: 'tw.reward', values: { reward: 'Wasted auslösen' } }, { id: 't2', type: 'tw.cmd', values: { cmd: '!wasted', who: 'Mods' } }] });
const meme = (label, color, emoji, file) => btn(label, color, [blk('media.sound', { file: file, vol: '80' })], { iconType: 'emoji', emoji: emoji });
const scene = (label, color) => btn(label, color, [blk('obs.scene', { scene: label })]);
const mslots = new Array(15).fill(null);
mslots[0] = wasted; mslots[3] = meme('Vine Boom', '#5a3fb0', '💥', 'vine-boom.mp3'); mslots[7] = meme('Bruh', '#3d63e0', '😑', 'bruh.mp3'); mslots[9] = meme('Airhorn', '#e06a12', '📯', 'airhorn.mp3');
mslots[10] = meme('Sad Violin', '#13a3b5', '🎻', 'sad-violin.mp3'); mslots[12] = meme('Emotional Damage', '#d62839', '💔', 'emotional-damage.mp3'); mslots[14] = meme('Nope', '#18915f', '🙅', 'nope.mp3');
const decks = [{ id: 'd1', deckId: 'DECK1', name: 'Deck 1', iconType: 'preview', emoji: '🎛️', image: '', cols: 4, rows: 3, active: true, slots: new Array(12).fill(null) }];
{ let n = 0; decks.forEach((d) => d.slots.forEach((b) => { if (b) { b.opts.btnId = 'ID' + (++n); b.blocks.forEach((x) => { if (x.type === 'core.wait') { x.type = 'core.waitFor'; x.values = { mode: 'Zeit', ms: x.values.ms, obs: 'Streaming-PC', source: '', save: '', name: 'antwort', op: '==', val: 'fertig', ci: 'Nein', timeout: '0' }; } else if (x.type === 'core.waitMotion') { x.type = 'core.waitFor'; x.values = { mode: 'Animationen', ms: '2000', obs: 'Streaming-PC', source: '', save: '', name: 'antwort', op: '==', val: 'fertig', ci: 'Nein', timeout: '0' }; } }); } })); }
this.drag = null;
this.state = {
decks: decks, deckId: 'd1', btnId: null, over: null, runId: null, litIds: {}, fadeIds: {}, view: 'dash', perfSessions: [], perfSum: null, editorOpen: false, shrinkBlocked: false,
obsLive: {}, obsConns: [{ id: 'o1', name: 'Streaming-PC', host: 'localhost', port: '4455', pass: '', connected: false, auto: true }], obsOpen: null,
secOpen: { decks: true, cmds: true }, handleColor: '#ffffff', hoverColor: '#e4ff00', hlColor: '#ff0082', qiColor: '#ffffff', activeRuns: [], trigOpen: false, trigTab: 'buttons',
clip: null, blockSet: null, search: null, sel: [], libOpen: {}, libMini: false, catColors: {}, editSnap: '', btnMenu: null, bm: null, trigPick: false, trigCat: 1, hexText: '', rewardsLoading: false,
rewards: [], rewardsReal: false,
profiles: [], activePid: null, lastPid: null, openPid: null, setup: { step: 1, name: '', avatar: '', backup: true },
cmdGroups: [
{ id: 'c1', name: 'Chat-Commands', iconType: 'emoji', emoji: '💬', image: '', active: true, cmds: ['!followage', '!datum', '!titel', '!game', '!uptime', '!discord'].map((t) => this.mkCmd(t)) },
{ id: 'c2', name: 'Mod-Commands', iconType: 'emoji', emoji: '🛠️', image: '', active: true, cmds: [this.mkCmd('!so')] }
],
cgId: 'c1', cplusMenu: false, presetMenu: false, cgMenu: null, cmdOpen: null, cmdClip: null, userDraft: {}, sideW: 360,
knobVals: {}, knobMuted: {}, knobTgt: {}, rzOff: null, logOpen: false, varsOpen: false, logFilter: 'Alle', logSel: [], unlocked: {}, unlockDlg: null, emptyMenu: null, jsonDlg: null, extImport: null, extExport: null, lockDraft: '', varQ: '', updateAvailable: false,
logs: [['System', 'App gestartet']].map((x, i) => ({ id: 'l' + i, time: new Date().toLocaleTimeString('de-DE'), type: x[0], msg: x[1] })),
vars: [{ name: 'deaths', value: '0', src: 'Button · Death +1' }, { name: 'stream.title', value: '[STREAMTITEL]', src: 'Twitch' }, { name: 'stream.game', value: '[KATEGORIE]', src: 'Twitch' }, { name: 'stream.uptime', value: 'offline', src: 'Twitch' }, { name: 'stream.viewers', value: '0', src: 'Twitch' }, { name: 'user', value: '(letzte Person im Chat)', src: 'Chat' }],
profileMenu: false, plusMenu: false, menuId: null, modal: null, emojiCat: 0, confirm: null, toast: '', setTab: 'profile', se: {}, seTok: {}, seShow: {}, seDash: {}, ask: null,
tg: { obsAuto: true, botChat: false, extObs: true, extTwitch: true, extMedia: true, extGemini: true, autostart: true, remote: false, minimize: false, autoBackup: true, autoUpdate: true, logs: true, glass: true, anim: true, glow: true, newGlow: true, selGlow: true },
val: { host: 'localhost', port: '4455', pass: '', lang: 'Deutsch', interval: 'Täglich', keep: '10', channel: 'Testbuilds', mediaFolder: '', elKey: '', elModel: '', elVoice: '', gmKey: '', gmModel: '', gmDayLimit: '', audioOut: 'Systemstandard', audioIn: 'Systemstandard', ttsOut: 'OBS-Medienquelle', ttsObs: '', ttsSource: 'TTS', soundVol: '80', obsLogPath: '%APPDATA%\\obs-studio\\logs', logPath: '%APPDATA%\\bl0kz\\logs', backupPath: '' }
};
}
mk(type, vals) {
const def = this.B[type];
const values = {};
def.fields.forEach((f) => { values[f.key] = (f.type === 'select' || f.type === 'check') ? f.def : ''; });
return { id: 'k' + (this.uid++), type: type, title: def.group && !def.branches && !def.ctl ? 'Neue Kategorie' : '', color: '', active: true, delay: '0', parent: null, collapsed: false, values: Object.assign(values, vals || {}) };
}
mkCmd(t, extra) {
const pz = (this.PRESETS || []).find((x) => x.t === t) || { t: t, r: '' };
this.cmdIdsUsed = this.cmdIdsUsed || {};
let base = (pz.t || 'cmd').replace(/^!/, '').toLowerCase().replace(/[^a-z0-9]+/g, '_') || 'cmd';
let id = base; let n = 2;
while (this.cmdIdsUsed[id]) { id = base + '_' + n; n++; }
this.cmdIdsUsed[id] = true;
return Object.assign({ id: 'm' + (this.uid++), trigger: pz.t, cmdId: id, response: pz.r, active: true, delay: '0', loc: 'Am Anfang der Nachricht', permTab: 'groups', groups: pz.perm === 'Mods' ? { all: false, mod: true, sub: false, vip: false } : { all: true, mod: false, sub: false, vip: false }, users: [], opts: { ignoreBots: true, ignoreInternal: true, perUser: false, persist: false, caseSens: false }, gcd: '10', ucd: '0', src: { twMsg: true, twWhisper: false, twBot: false, twResub: false, yt: false, kick: false } }, extra || {});
}
logJump(r) { if (!r) return; this.setState({ logOpen: false });
if (r.cmd) { const g = (this.state.cmdGroups || []).find((x) => x.id === r.cg) || (this.state.cmdGroups || []).find((x) => (x.cmds || []).some((c) => c.id === r.cmd)); if (!g) { this.notify('Command nicht mehr vorhanden'); return; } this.guard(() => this.setState({ view: 'cmds', cgId: g.id, editorOpen: false })); return; }
const d = (this.state.decks || []).find((x) => (x.slots || []).some((y) => y && y.id === r.bid)); if (!d) { this.notify('Button nicht mehr vorhanden'); return; } const b = d.slots.find((y) => y && y.id === r.bid);
if (!r.kid) { this.guard(() => this.setState({ view: 'decks', deckId: d.id, btnId: b.id, editorOpen: false, runId: null })); return; }
if (!(b.blocks || []).some((x) => x.id === r.kid)) { this.notify('Block nicht mehr vorhanden'); return; }
const byId = {}; b.blocks.forEach((x) => { byId[x.id] = x; }); const open = {}; let p = byId[r.kid].parent; while (p && byId[p]) { if (byId[p].collapsed) open[p] = 1; p = byId[p].parent; }
const go = () => { if (Object.keys(open).length) this.setState((st) => ({ decks: st.decks.map((x) => (x.id !== d.id ? x : Object.assign({}, x, { slots: x.slots.map((y) => (y && y.id === b.id ? Object.assign({}, y, { blocks: y.blocks.map((q) => (open[q.id] ? Object.assign({}, q, { collapsed: false }) : q)) }) : y)) }))) })); this.H = { past: [], future: [], last: 0 }; const nb = ((this.state.decks.find((x) => x.id === d.id) || d).slots.find((y) => y && y.id === b.id)) || b; this.setState({ view: 'decks', deckId: d.id, btnId: b.id, editorOpen: true, sel: [r.kid], edFilter: [], efOpen: false, editSnap: JSON.stringify(nb), histN: 0, futN: 0, runId: null }); setTimeout(() => { try { const el = document.querySelector('[data-kid="' + r.kid + '"]'); if (el) el.scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (e) {} }, 120); };
if (this.state.editorOpen && this.state.btnId === b.id) go(); else this.guard(go); }
log2(ref, type, msg, detail) { this.log(type, msg, detail, ref); }
log(type, msg, detail, ref) { const d = new Date(); const R = ref || (this._logRef && /^(Button|OBS|Attrappe|ElevenLabs|Gemini|Medien)$/.test(type) ? this._logRef : null); const e = { id: 'l' + (this.uid++), ts: d.toISOString(), time: d.toLocaleTimeString('de-DE'), type: type, msg: msg, detail: detail || '', ref: R || null }; (this._logQ = this._logQ || []).push(e); this.logFile(e); this.logFlushSoon(); }
logFlushSoon() { if (this._logT) return; const open = !!this.state.logOpen; this._logT = setTimeout(() => this.logFlush(), open ? 120 : 4000); }
logFlush() { clearTimeout(this._logT); this._logT = null; const Q = this._logQ || []; if (!Q.length) return; this._logQ = []; const add = Q.slice().reverse(); this.setState((st) => ({ logs: add.concat(st.logs).slice(0, 1000) })); }
logFile(e) { const TA = typeof window !== 'undefined' && window.__TAURI__; if (!TA || !TA.core) return; (this._lfQ = this._lfQ || []).push(e.ts.slice(0, 19).replace('T', ' ') + ' [' + e.type + '] ' + String(e.msg).replace(/\n/g, ' ') + (e.detail ? '\n    ' + String(e.detail).slice(0, 4000).replace(/\n/g, '\n    ') : '')); if (this._lfT) return; this._lfT = setTimeout(() => { this._lfT = null; const L = this._lfQ; this._lfQ = []; const d = new Date(); const day = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); TA.core.invoke('log_append', { day: day, lines: L }).catch(() => {}); }, 1000); }
dbg(src, msg, detail) { if (this.drag) { (this._dbgQ = this._dbgQ || []).push([src, msg, detail]); return; } this.log('Debug', src + ' · ' + msg, detail); }
logGroup(t) { return ['ElevenLabs', 'StreamElements', 'Gemini'].indexOf(t) >= 0 || (this.EXTS || []).some((e) => e.code && e.name === t) ? 'Extensions' : t; }
maskKey(k) { k = String(k || ''); return k.length > 8 ? k.slice(0, 4) + '…' + k.slice(-4) : '••••'; }
async dfetch(src, url, opts) {
const o = opts || {}; const hd = Object.assign({}, o.headers || {}); Object.keys(hd).forEach((h) => { if (/key|auth|token/i.test(h)) hd[h] = /^bearer /i.test(hd[h]) ? 'Bearer ' + this.maskKey(hd[h].slice(7)) : this.maskKey(hd[h]); });
const t0 = Date.now(); this.dbg(src, '→ ' + (o.method || 'GET') + ' ' + url, 'Header: ' + JSON.stringify(hd) + (o.body ? '\nBody: ' + String(o.body).slice(0, 2000) : ''));
let r; try { r = await fetch(url, o); } catch (e) { this.dbg(src, '✕ Keine Antwort nach ' + (Date.now() - t0) + ' ms', String(e && e.message || e) + (e instanceof TypeError ? '\nMögliche Ursache: Der Browser blockiert die Anfrage (CORS) oder es gibt keine Internetverbindung.' : '')); throw e; }
let txt = ''; const ct = (r.headers && r.headers.get ? r.headers.get('content-type') : '') || ''; if (/audio|octet|image|video/i.test(ct)) { try { const bl = await r.clone().blob(); txt = '(' + ct + ', ' + bl.size + ' Bytes)'; } catch (e) { txt = '(' + ct + ')'; } } else { try { txt = await r.clone().text(); } catch (e) { /* kein Text */ } }
this.dbg(src, '← ' + r.status + ' ' + (r.statusText || '') + ' · ' + (Date.now() - t0) + ' ms · ' + url.replace(/^https?:\/\/[^/]+/, ''), txt ? txt.slice(0, 3000) + (txt.length > 3000 ? '\n… (' + txt.length + ' Zeichen, gekürzt)' : '') : '(leere Antwort)');
r.bodyText = txt; return r;
}
logShown() { const sel = this.state.logSel || []; const L = this.state.logs; if (!sel.length) return L.filter((l) => this.logGroup(l.type) !== 'Debug'); if (sel.indexOf('Debug') >= 0) return L; return L.filter((l) => sel.indexOf(this.logGroup(l.type)) >= 0); }
exportLog() { const L = this.logShown(); if (!L.length) { this.notify('Keine Einträge zum Exportieren'); return; } const sel = this.state.logSel || [];
const txt = ['bl0kz Event Log · exportiert ' + new Date().toLocaleString('de-DE') + ' · Filter: ' + (sel.length ? sel.join(', ') : 'Alle') + ' · ' + L.length + ' Einträge', ''].concat(L.slice().reverse().map((l) => '[' + (l.ts ? new Date(l.ts).toLocaleString('de-DE') + '.' + String(new Date(l.ts).getMilliseconds()).padStart(3, '0') : l.time) + '] ' + l.type.toUpperCase() + ' · ' + l.msg + (l.detail ? '\n    ' + String(l.detail).split('\n').join('\n    ') : ''))).join('\n');
try { const blob = new Blob([txt], { type: 'text/plain' }); const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'bl0kz-log-' + new Date().toISOString().slice(0, 19).replace(/[:T]/g, '-') + '.txt'; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500); this.notify(L.length + ' Einträge exportiert'); } catch (e) { this.notify('Export fehlgeschlagen: ' + e.message); } }
activeProfile() { return this.state.profiles.find((x) => x.id === this.state.activePid) || null; }
updProfile(id, patch) { this.setState((st) => ({ profiles: st.profiles.map((x) => (x.id === id ? Object.assign({}, x, patch) : x)) })); }
cg() { return this.state.cmdGroups.find((g) => g.id === this.state.cgId) || this.state.cmdGroups[0] || null; }
setCmds(gid, fn) { this.setState((st) => ({ cmdGroups: st.cmdGroups.map((g) => (g.id === gid ? Object.assign({}, g, { cmds: fn(g.cmds) }) : g)) })); }
updCmd(gid, cid, patch) { this.setCmds(gid, (a) => a.map((x) => (x.id === cid ? Object.assign({}, x, patch) : x))); }
deckLinkCopy(d) { const u = this.netUrl ? this.netUrl(d) : ''; if (!u) { this.notify('Für den Deck-Link zuerst unter Einstellungen › Decks „Deck-Fernbedienung im Netzwerk“ einschalten'); return; } this.copyText(u); this.notify('Link zu „' + d.name + '“ kopiert'); this.log('System', 'Deck-Link für „' + d.name + '“: ' + u); }
copyFlash(ctx, t) { if (!t) return; this.copyText(t); this.notify('Schlüssel kopiert'); this.setState({ keyCopied: ctx }); clearTimeout(this._cpyT); this._cpyT = setTimeout(() => { if (this.state.keyCopied === ctx) this.setState({ keyCopied: '' }); }, 1800); }
copyText(t) { const TA = typeof window !== 'undefined' && window.__TAURI__; if (TA && TA.core && !this._clipNo) { TA.core.invoke('plugin:clipboard-manager|write_text', { text: String(t) }).catch(() => { this._clipNo = true; this.copyText(t); }); return; } const fb = () => { try { const ta = document.createElement('textarea'); ta.value = t; ta.style.cssText = 'position:fixed;left:-9999px;top:0'; document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove(); } catch (x) {} }; try { const p = navigator.clipboard && navigator.clipboard.writeText(t); if (p && p.catch) p.catch(fb); else if (!p) fb(); } catch (x) { fb(); } }
componentWillUnmount() { clearTimeout(this.timer); clearTimeout(this.tt); clearTimeout(this.rt); }
obsSlug(n) { return String(n || '').trim().replace(/[^A-Za-z0-9_]+/g, '_').replace(/^_+|_+$/g, '') || 'OBS'; }
sysObs() { const s = this.state; const one = (o) => { const L = (s.obsLive || {})[o.id] || {}; return { current_scene: L.current || '', previous_scene: L.previous || '', connected: L.status === 'ok' ? 1 : 0, name: o.name }; }; const cs = s.obsConns || []; const out = cs.length ? one(cs[0]) : { current_scene: '', previous_scene: '', connected: 0, name: '' }; cs.forEach((o) => { out[this.obsSlug(o.name)] = one(o); }); return out; }
SYS_ALIAS = { current_scene: { sammi: 'global.Main.current_scene', sb: 'currentScene (nach „Get Current Scene“)' }, previous_scene: { sammi: '–', sb: 'oldScene (im Trigger „Scene Changed“)' }, connected: { sammi: '–', sb: '–' } };
sysVarList() { const O = this.sysObs(); const org = ''; const al = (k) => { const a = this.SYS_ALIAS[k] || {}; return org === 'SAMMI' ? (a.sammi && a.sammi !== '–' ? 'in SAMMI: ' + a.sammi : '') : org === 'Streamer.bot' ? (a.sb && a.sb !== '–' ? 'in Streamer.bot: ' + a.sb : '') : ''; }; const out = []; ['current_scene', 'previous_scene', 'connected'].forEach((k) => out.push({ name: 'obs.' + k, value: String(O[k]), src: 'OBS · automatisch', alias: al(k) })); const cs = this.state.obsConns || []; if (cs.length > 1) cs.forEach((o) => { const sl = this.obsSlug(o.name); ['current_scene', 'previous_scene', 'connected'].forEach((k) => out.push({ name: 'obs.' + sl + '.' + k, value: String(O[sl][k]), src: o.name + ' · automatisch', alias: '' })); }); return out; }
obsSet(id, patch) { this.setState((st) => ({ obsLive: Object.assign({}, st.obsLive, { [id]: Object.assign({}, st.obsLive[id] || {}, patch) }) })); }
obsUpd(id, patch) { this.setState((st) => ({ obsConns: st.obsConns.map((x) => (x.id === id ? Object.assign({}, x, patch) : x)) })); }
async obsSha(str) { const d = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(str)); let b = ''; new Uint8Array(d).forEach((x) => { b += String.fromCharCode(x); }); return btoa(b); }
obsConnect(o) {
this.obsW = this.obsW || {};
this.obsDisconnect(o.id, true);
const url = 'ws://' + (o.host || 'localhost').trim() + ':' + (o.port || '4455').trim();
this.obsSet(o.id, { status: 'connecting', err: '', scenes: [], current: '' });
let ws;
try { ws = new WebSocket(url, 'obswebsocket.json'); } catch (e) { this.obsSet(o.id, { status: 'error', err: 'Der Browser hat die Verbindung blockiert (' + (e && e.message ? e.message : 'unbekannt') + ').' }); return; }
const c = { ws: ws, pend: {}, n: 0, ok: false, manual: false };
this.obsW[o.id] = c;
c.to = setTimeout(() => { if (c.ok || this.obsW[o.id] !== c) return; c.manual = true; try { ws.close(); } catch (e) {} delete this.obsW[o.id]; this.obsSet(o.id, { status: 'error', err: 'Keine Antwort nach 8 Sekunden. Wahrscheinlich blockiert die Artifact-Seite Verbindungen zu deinem PC – nimm die OBS-Test-Datei aus dem Chat, die du direkt von deinem PC öffnest.' }); }, 8000);
c.req = (type, data) => new Promise((res, rej) => { const rid = 'q' + (c.n++); c.pend[rid] = { res: res, rej: rej }; ws.send(JSON.stringify({ op: 6, d: { requestType: type, requestId: rid, requestData: data || {} } })); });
ws.onmessage = async (ev) => {
let m; try { m = JSON.parse(ev.data); } catch (e) { return; }
if (m.op === 0) {
const d = { rpcVersion: 1, eventSubscriptions: 2047 };
const au = m.d.authentication;
if (au) { if (!o.pass) { this.obsSet(o.id, { status: 'error', err: 'OBS verlangt ein Passwort – trag es oben ein.' }); c.manual = true; ws.close(); return; } d.authentication = await this.obsSha((await this.obsSha(o.pass + au.salt)) + au.challenge); }
ws.send(JSON.stringify({ op: 1, d: d }));
} else if (m.op === 2) {
c.ok = true; clearTimeout(c.to); this.obsSet(o.id, { status: 'ok', err: '', ver: m.d.negotiatedRpcVersion }); this.obsUpd(o.id, { connected: true });
this.log('OBS', 'Echt verbunden mit ' + o.name + ' (' + url + ')'); this.obsRefresh(o.id); this.perfPollStart(o.id); c.req('GetStreamStatus').then((r) => { if (r.outputActive && !(this.perf && this.perf.sess)) this.perfStart('Stream läuft bereits', true); }).catch(() => {});
} else if (m.op === 7) {
const pr = c.pend[m.d.requestId]; if (!pr) return; delete c.pend[m.d.requestId];
if (m.d.requestStatus && m.d.requestStatus.result) pr.res(m.d.responseData || {}); else pr.rej(new Error((m.d.requestStatus && m.d.requestStatus.comment) || 'Fehler'));
} else if (m.op === 5) {
const t = m.d.eventType; const ed = m.d.eventData || {}; { const st2 = ed.outputState || ''; const W = { OBS_WEBSOCKET_OUTPUT_STARTED: 'gestartet', OBS_WEBSOCKET_OUTPUT_STOPPED: 'gestoppt', OBS_WEBSOCKET_OUTPUT_PAUSED: 'pausiert', OBS_WEBSOCKET_OUTPUT_RESUMED: 'fortgesetzt' }[st2]; const pre = (this.state.obsConns || []).length > 1 ? o.name + ' · ' : ''; const L2 = (x) => this.log('OBS', pre + x); const N = { RecordStateChanged: 'Aufnahme', StreamStateChanged: 'Stream', ReplayBufferStateChanged: 'Replay-Puffer', VirtualcamStateChanged: 'Virtuelle Kamera' }[t];
if (N && W) L2(N + ' ' + W + (t === 'RecordStateChanged' && st2 === 'OBS_WEBSOCKET_OUTPUT_STOPPED' && ed.outputPath ? ' – gespeichert unter ' + ed.outputPath : ''));
else if (t === 'ReplayBufferSaved') L2('Replay gespeichert: ' + (ed.savedReplayPath || ''));
else if (t === 'RecordFileChanged') L2('Aufnahme läuft in neue Datei: ' + (ed.newOutputPath || ''));
else if (t === 'CurrentProgramSceneChanged') L2('Szene gewechselt → ' + ed.sceneName);
else if (t === 'CurrentPreviewSceneChanged') L2('Studio-Modus: Vorschau → ' + ed.sceneName);
else if (t === 'StudioModeStateChanged') L2('Studio-Modus ' + (ed.studioModeEnabled ? 'an' : 'aus'));
else if (t === 'CurrentSceneCollectionChanged') L2('Szenensammlung gewechselt → ' + ed.sceneCollectionName);
else if (t === 'CurrentProfileChanged') L2('Profil gewechselt → ' + ed.profileName);
else if (t === 'CurrentSceneTransitionChanged') L2('Übergang gewechselt → ' + ed.transitionName);
else if (t === 'ExitStarted') L2('OBS wird beendet'); } if (this.obsEvWait && this.obsEvWait.length) { const okE = (w) => w.id === o.id && w.t === t && (t !== 'StreamStateChanged' && t !== 'RecordStateChanged' || ed.outputActive) && (t !== 'SceneItemEnableStateChanged' || ed.sceneItemEnabled); const hit = this.obsEvWait.filter(okE); this.obsEvWait = this.obsEvWait.filter((w) => !okE(w)); hit.forEach((w) => { try { w.cb(ed); } catch (e) {} }); }
if (t === 'StreamStateChanged') { if (ed.outputState === 'OBS_WEBSOCKET_OUTPUT_STARTED') this.perfStart('Stream', true); else if (ed.outputState === 'OBS_WEBSOCKET_OUTPUT_STOPPED' && this.perf && this.perf.sess && this.perf.sess.auto) this.perfStop(true); }
if (t === 'CurrentProgramSceneChanged') { this.perfMark('Szene', ed.sceneName); const prevS = ((this.state.obsLive || {})[o.id] || {}).current || ''; this.obsSet(o.id, { current: ed.sceneName, previous: prevS }); this.fireTrig('gen.scene', { scene: ed.sceneName }, 'OBS'); setTimeout(() => { const first = (this.state.obsConns || [])[0]; const nmv = first && first.id === o.id ? 'obs.current_scene' : 'obs.' + this.obsSlug(o.name) + '.current_scene'; this.fireTrig('gen.var', { name: nmv, value: ed.sceneName }, 'Variable'); }, 0); }
else if (t === 'SourceFilterCreated' || t === 'SourceFilterRemoved') { const h = this.obsW[o.id]; if (h) h.req('GetSourceFilterList', { sourceName: ed.sourceName }).then((r) => this.obsFixCount(o.id, ed.sourceName, (r.filters || []).length)).catch(() => {}); if ((this.state.obsFilters || {})[o.id + '|' + ed.sourceName]) this.obsLoadFilters(o.id, ed.sourceName); }
else if (t === 'SourceFilterEnableStateChanged') { const key = o.id + '|' + ed.sourceName; this.setState((st) => { const F = (st.obsFilters || {})[key]; if (!F || !F.list) return {}; return { obsFilters: Object.assign({}, st.obsFilters, { [key]: Object.assign({}, F, { list: F.list.map((f) => (f.name === ed.filterName ? Object.assign({}, f, { on: ed.filterEnabled }) : f)) }) }) }; }); }
else if (t === 'SceneItemEnableStateChanged') this.setState((st) => { const L = st.obsLive[o.id]; if (!L || !L.scenes) return {}; return { obsLive: Object.assign({}, st.obsLive, { [o.id]: Object.assign({}, L, { scenes: L.scenes.map((sc) => (sc.name !== ed.sceneName ? sc : Object.assign({}, sc, { items: sc.items.map((it) => (it.id === ed.sceneItemId ? Object.assign({}, it, { on: ed.sceneItemEnabled }) : it)) }))) }) }) }; });
else if (/^(Scene(Created|Removed|NameChanged|ListChanged)|SceneItem(Created|Removed|ListReindexed)|Input(Created|Removed|NameChanged))$/.test(t)) { clearTimeout(c.rt); c.rt = setTimeout(() => this.obsRefresh(o.id), 250); }
}
};
ws.onerror = () => {};
ws.onclose = (ev) => {
Object.keys(c.pend).forEach((k) => c.pend[k].rej(new Error('Verbindung getrennt')));
if (this.obsW[o.id] !== c) return;
delete this.obsW[o.id];
this.obsUpd(o.id, { connected: false });
if (c.manual) { if (!(this.state.obsLive[o.id] || {}).err) this.obsSet(o.id, { status: 'off' }); return; }
const why = ev.code === 4009 ? 'Passwort falsch.' : c.ok ? 'Verbindung zu OBS verloren.' : 'Keine Verbindung zu ' + url + '. Läuft OBS, ist der WebSocket-Server aktiviert (Werkzeuge › WebSocket-Servereinstellungen) und stimmen Adresse/Port?';
this.obsSet(o.id, { status: 'error', err: why });
this.log('OBS', o.name + ': ' + why);
};
}
async readObsLogs(files, onProg) {
const logs = files.filter((f) => /\.txt$/i.test(f.name) && /^\d{4}-\d{2}-\d{2}/.test(f.name)).sort((a, b) => b.name.localeCompare(a.name)); if (!logs.length) { this.setState({ obsLogs: { status: 'err', msg: files.length ? 'In diesem Ordner sind keine OBS-Logs (Dateien wie „2026-11-26 21-03-12.txt“)' : 'Kein Ordner gewählt', results: [], total: 0 } }); return; }
this.setState({ obsLogs: { status: 'loading', results: [], total: logs.length } }); const out = [];
const L10 = logs.slice(0, 10); for (let i = 0; i < L10.length; i++) { const f = L10[i]; if (onProg) { onProg(i, L10.length, f.name); await new Promise((r) => setTimeout(r, 0)); } try { out.push(this.parseObsLog(f.name, await f.text())); } catch (e) { /* Datei übersprungen */ } }
this.setState({ obsLogs: { status: 'ok', results: out, total: logs.length } }); if (out[0]) this.sysSave(out[0]); this.log('OBS', out.length + ' OBS-Logs ausgewertet');
}
parseObsLog(name, txt) {
const L = txt.split(/\r?\n/); const g = (re) => { for (const l of L) { const m = re.exec(l); if (m) return m[1].trim(); } return ''; }; const all = (re) => L.map((l) => re.exec(l)).filter(Boolean);
const ver = g(/OBS (\d+\.\d+(?:\.\d+)?)/), cpu = g(/CPU Name:\s*(.+)/), gpu = g(/Loading up D3D11 on adapter (.+?) \(\d/) || g(/Adapter \d+:\s*(.+)/), base = g(/base resolution:\s*(\d+x\d+)/), outr = g(/output resolution:\s*(\d+x\d+)/), fps = g(/^\s*\S*\s*fps:\s*([\d\/.]+)/m) || g(/fps:\s*([\d\/.]+)/);
const encL = L.find((l) => /\[(obs_x264|x264 encoder|jim-nvenc|obs-nvenc|nvenc|texture-amf|amf|obs_qsv11|qsv)/i.test(l)) || ''; const enc = (/\[([^\]:]+)/.exec(encL) || [])[1] || ''; const preset = g(/\bpreset:\s*(\S+)/), rate = g(/\bbitrate:\s*(\d+)/), rc = g(/\brate_control:\s*(\S+)/);
const drop = all(/dropped frames due to insufficient bandwidth\/connection stalls:\s*(\d+)\s*\(([\d.]+)%\)/i), enc2 = all(/skipped frames due to encoding lag:\s*(\d+)\/(\d+)\s*\(([\d.]+)%\)/i), lag = all(/lagged frames due to rendering lag\/stalls:\s*(\d+)\s*\(([\d.]+)%\)/i), tot = all(/Total frames output:\s*(\d+)/i);
const recon = L.filter((l) => /Reconnecting in|reconnect/i.test(l)).length, disc = L.filter((l) => /Disconnected from|Connection to .* failed|Failed to connect/i.test(l)).length, streams = L.filter((l) => /==== Streaming Start/i.test(l)).length, recs = L.filter((l) => /==== Recording Start/i.test(l)).length;
const warnLines = L.filter((l) => /\b(error|failed|warning|could not|unable to)\b/i.test(l) && !/shutdown|0 errors/i.test(l)); const cnt = {}; warnLines.forEach((l) => { const k = l.replace(/^\d{2}:\d{2}:\d{2}\.\d{3}:\s*/, '').replace(/\d+/g, '#').trim().slice(0, 140); cnt[k] = (cnt[k] || 0) + 1; });
const warn = Object.keys(cnt).sort((a, b) => cnt[b] - cnt[a]).slice(0, 5).map((k) => cnt[k] + '× ' + k);
const maxPct = (arr, i) => arr.reduce((a, m) => Math.max(a, parseFloat(m[i]) || 0), 0); const dPct = maxPct(drop, 2), ePct = maxPct(enc2, 3), lPct = maxPct(lag, 2);
const de = (n) => String(n).replace('.', ','); const dt = name.replace(/\.txt$/i, '').replace(/^(\d{4})-(\d{2})-(\d{2}) (\d{2})-(\d{2})-(\d{2})/, '$3.$2.$1 $4:$5');
const stats = []; const ok = '#3ddc84', bad = '#ff6b86', mid = '#ffb86b';
if (drop.length) stats.push({ dot: dPct > 1 ? bad : dPct > 0.1 ? mid : ok, t: 'Netzwerk: ' + drop.map((m) => m[1] + ' Frames (' + de(m[2]) + ' %)').join(', ') + ' wegen zu wenig Bandbreite verloren' });
if (enc2.length) stats.push({ dot: ePct > 1 ? bad : ePct > 0.1 ? mid : ok, t: 'Encoder: ' + enc2.map((m) => m[1] + ' von ' + m[2] + ' Frames (' + de(m[3]) + ' %)').join(', ') + ' übersprungen' });
if (lag.length) stats.push({ dot: lPct > 1 ? bad : lPct > 0.1 ? mid : ok, t: 'Rendern: ' + lag.map((m) => m[1] + ' Frames (' + de(m[2]) + ' %)').join(', ') + ' verzögert' });
if (recon || disc) stats.push({ dot: bad, t: (recon ? recon + '× neu verbunden' : '') + (recon && disc ? ', ' : '') + (disc ? disc + '× Verbindung abgebrochen' : '') });
if (!stats.length) stats.push({ dot: ok, t: streams || recs ? 'Keine verlorenen oder verzögerten Frames gefunden' : 'In diesem Log wurde nicht gestreamt oder aufgenommen' });
const tips = []; if (dPct > 0.5) tips.push('Netzwerk-Verluste: Bitrate senken' + (rate ? ' (aktuell ' + rate + ' kbit/s)' : '') + ' oder per Kabel statt WLAN streamen.'); if (ePct > 0.5) tips.push('Encoder überlastet: ' + (/x264/i.test(enc) ? 'auf einen Hardware-Encoder (NVENC/AMF/QuickSync) umstellen oder einen schnelleren Preset wählen' : 'einen schnelleren Preset oder eine niedrigere Ausgabe-Auflösung wählen') + '.'); if (lPct > 0.5) tips.push('Render-Verzögerung: Die Grafikkarte kommt nicht hinterher – weniger Quellen, Filter und Browserquellen gleichzeitig, Spiel-FPS begrenzen oder OBS als Administrator starten.'); if (recon) tips.push('Der Stream hat neu verbunden – Internetverbindung und Server-Auswahl prüfen.'); if (warn.length > 3) tips.push('Viele Warnungen im Log – die häufigsten stehen oben; oft sind es fehlende Dateien in Quellen oder Plugins.');
const sys = this.obsLogSys(L); const chk = this.obsLogCheck(L, { sys: sys, dPct: dPct, ePct: ePct, lPct: lPct, recon: recon, enc: enc, rate: rate, base: base, out: outr, streams: streams, hasDrop: drop.length > 0, de: de });
return { sys: sys, findings: chk.findings, score: chk.score, title: dt || name, sub: (ver ? 'OBS ' + ver : '') + (streams ? ' · ' + streams + '× gestreamt' : '') + (recs ? ' · ' + recs + '× aufgenommen' : '') + ' · ' + warnLines.length + ' Warnungen/Fehler', setup: [cpu && 'CPU: ' + cpu, gpu && 'GPU: ' + gpu, base && 'Leinwand ' + base, outr && 'Ausgabe ' + outr, fps && fps.replace(/\/1$/, '') + ' FPS', enc && 'Encoder ' + enc + (preset ? ' (' + preset + ')' : ''), rate && rate + ' kbit/s' + (rc ? ' ' + rc : '')].filter(Boolean).join(' · ') || 'Keine Einstellungen im Log gefunden', stats: stats, tips: tips, warn: warn, bad: dPct > 1 || ePct > 1 || lPct > 1 || recon > 0 };
}
obsLogCheck(L, x) {
const F = []; const add = (sev, cat, title, text, more) => F.push({ sev: sev, cat: cat, title: title, text: text, more: more || '' });
const S = L.map((l) => l.replace(/^\d{2}:\d{2}:\d{2}\.\d{3}:\s?/, ''));
const g = (re) => { for (const l of S) { const m = re.exec(l); if (m) return m; } return null; }; const allm = (re) => S.map((l) => re.exec(l)).filter(Boolean); const has = (re) => S.some((l) => re.test(l));
const uniq = (a) => a.filter((v, i) => v && a.indexOf(v) === i); const q = (a, n) => uniq(a).slice(0, n || 3).map((v) => '„' + v + '“').join(', ') + (uniq(a).length > (n || 3) ? ' und ' + (uniq(a).length - (n || 3)) + ' weitere' : '');
const fm = g(/^\s*fps:\s*(\d+)(?:\/(\d+))?/i); const fps = fm ? (+fm[1]) / (+(fm[2] || 1)) : 0;
const blocks = []; S.forEach((l, i) => { const m = /^\[([^\]:]+): '([^']+)'\] (?:settings|preset)/i.exec(l); if (!m) return; const b = { enc: m[1], out: m[2], v: {} }; for (let j = i + 1; j < Math.min(S.length, i + 40); j++) { const k = /^\s+([\w \-]+?):\s*(.+?)\s*$/.exec(S[j]); if (!k) break; b.v[k[1].toLowerCase()] = k[2]; } blocks.push(b); });
const isStr = (b) => /stream/i.test(b.out), isRec = (b) => /rec|file/i.test(b.out) && !isStr(b); const sb = blocks.filter(isStr).pop(), rb = blocks.filter(isRec).pop();
const url = (g(/Connecting to RTMPS? URL (\S+)/i) || [])[1] || ''; const twitch = /twitch|live-video\.net/i.test(url); const streamed = x.streams > 0;
/* --- Leistung (aus den Frame-Statistiken) --- */
if (x.dPct > 0.5) add(x.dPct > 2 ? 'bad' : 'warn', 'Netzwerk', 'Frames wegen Internet verloren: ' + x.de(x.dPct) + ' %', 'Deine Verbindung konnte die Bitrate' + (x.rate ? ' von ' + x.rate + ' kbit/s' : '') + ' nicht dauerhaft halten.', 'Bitrate um 20–30 % senken, per LAN-Kabel statt WLAN streamen, andere Uploads (Cloud-Sync, Downloads) während des Streams pausieren. ' + (has(/Dynamic bitrate enabled/i) ? 'Dynamische Bitrate ist bereits an.' : 'Unter Einstellungen › Erweitert › Netzwerk „Bitrate dynamisch anpassen“ aktivieren – OBS senkt dann bei Engpässen kurz die Bitrate, statt Frames wegzuwerfen.'));
else if (streamed && x.hasDrop) add('ok', 'Netzwerk', 'Stream-Verbindung stabil', 'Kaum oder keine Frames wegen der Internetleitung verloren.');
if (x.ePct > 0.5) add(x.ePct > 2 ? 'bad' : 'warn', 'Bild & Leistung', 'Encoder überlastet: ' + x.de(x.ePct) + ' % übersprungen', 'Der Encoder ' + (x.enc ? '(' + x.enc + ') ' : '') + 'schafft die Bilder nicht schnell genug.', /x264/i.test(x.enc) ? 'Du nutzt x264, das rechnet auf dem Prozessor. Auf einen Hardware-Encoder (NVENC bei NVIDIA, AMF bei AMD, QuickSync bei Intel) umstellen – das entlastet die CPU fast komplett. Alternativ einen schnelleren Preset (z. B. „veryfast“) wählen.' : 'Einen schnelleren Preset wählen (z. B. P4 statt P6/P7), „Look-ahead“ und „Psycho Visual Tuning“ testweise ausschalten oder die Ausgabe-Auflösung bzw. FPS senken. Wenn ein Spiel die Grafikkarte zu 100 % auslastet, die FPS im Spiel begrenzen.');
if (x.lPct > 0.5) add(x.lPct > 2 ? 'bad' : 'warn', 'Bild & Leistung', 'Render-Verzögerung: ' + x.de(x.lPct) + ' % der Bilder', 'Die Grafikkarte hatte nicht genug Zeit, um die OBS-Szene rechtzeitig zu zeichnen.', 'Häufigste Ursache: Ein Spiel lastet die Grafikkarte voll aus. Spiel-FPS begrenzen (z. B. auf Bildwiederholrate), OBS als Administrator starten (dann bekommt OBS Vorrang bei der Grafikkarte), aufwendige Filter (Blur, Shader, Masken) und viele Browserquellen reduzieren.');
if (x.recon) add('warn', 'Netzwerk', 'Stream ' + x.recon + '× neu verbunden', 'Die Verbindung zum Streaming-Server ist abgebrochen.', 'Internetverbindung prüfen (Kabel statt WLAN), einen anderen Ingest-Server wählen oder „Automatisch“ nutzen. Häufen sich Abbrüche, Router neu starten und Bitrate senken.');
/* --- Ton --- */
const ab = allm(/total audio buffering is now (\d+) milliseconds(?: \(source: (.+?)\))?/i); const abMax = ab.reduce((a, m) => Math.max(a, +m[1]), 0); const abSrc = uniq(ab.filter((m) => +m[1] >= 100).map((m) => m[2]));
if (has(/Max audio buffering reached/i)) add('bad', 'Ton', 'Maximale Tonverzögerung erreicht', 'OBS hat den Ton-Puffer bis zum Limit (' + abMax + ' ms) hochgefahren. Ton und Bild können auseinanderlaufen, Ton kann knacken oder aussetzen.' + (abSrc.length ? ' Ausgelöst von ' + q(abSrc) + '.' : ''), 'Eine Quelle liefert ihren Ton zu spät oder mit falschem Zeitstempel – oft Bluetooth-Geräte, Capture-Karten, NDI, Medien- oder Browserquellen. Die genannte Quelle testweise deaktivieren, neu anlegen und überall 48 kHz einstellen. Zurücksetzen lässt sich der Puffer nur durch einen OBS-Neustart.');
else if (abMax >= 200) add('warn', 'Ton', 'Tonverzögerung in OBS: ' + abMax + ' ms', 'OBS wartet spürbar auf eine langsame Tonquelle' + (abSrc.length ? ' (' + q(abSrc) + ')' : '') + '. Der gesamte Ton im Stream hängt dadurch nach.', 'Der Puffer wächst, wenn eine Quelle ihren Ton zu spät liefert, und sinkt erst nach einem OBS-Neustart. Die genannte Quelle prüfen – Bluetooth, Capture-Karten und Browserquellen sind die üblichen Verdächtigen.');
else if (ab.length) add('ok', 'Ton', 'Tonverzögerung in OBS: ' + abMax + ' ms', 'OBS muss kaum auf langsame Tonquellen warten. Das ist gut.');
const sr = g(/samples per sec:\s*(\d+)/i); const dev = allm(/Device '(.+?)' \[(\d+) Hz\] initialized/i); const odd = dev.filter((m) => sr && m[2] !== sr[1]);
if (sr && sr[1] === '44100') add('tip', 'Ton', 'OBS läuft mit 44,1 kHz', 'Für Streams und Videos ist 48 kHz der Standard.', 'Einstellungen › Audio › Abtastrate auf 48 kHz stellen und OBS neu starten. Headsets und Capture-Karten arbeiten meist mit 48 kHz – so muss nichts umgerechnet werden.');
if (odd.length) add('tip', 'Ton', 'Abtastrate passt nicht bei ' + uniq(odd.map((m) => m[1])).length + ' Gerät(en)', 'OBS nutzt ' + sr[1] + ' Hz, aber ' + q(odd.map((m) => m[1] + ' (' + m[2] + ' Hz)')) + ' nicht.', 'OBS muss diese Geräte umrechnen. Das kann leises Knacken und wachsende Tonverzögerung auslösen. In Windows unter Systemsteuerung › Sound › Gerät › Eigenschaften › Erweitert das Standardformat auf 48000 Hz stellen.');
const gone = allm(/[Dd]evice '([^']+)' (?:invalidated|was (?:removed|disconnected)|not found)|Could not (?:find|get) (?:audio )?device '([^']+)'/); if (gone.length) add('warn', 'Ton', 'Audiogerät ging verloren', q(gone.map((m) => m[1] || m[2])) + ' war zwischendurch nicht erreichbar.', 'USB-Gerät direkt am PC einstecken (nicht am Hub), in Windows die USB-Energiesparfunktion für das Gerät abschalten (Geräte-Manager › Energieverwaltung) und bei Funk-Headsets den Akku prüfen.');
/* --- Encoder / Stream-Einstellungen --- */
if (sb) { const rc = (sb.v.rate_control || sb.v['rate control'] || '').toUpperCase(), br = parseInt(sb.v.bitrate, 10) || 0, ki = parseInt(sb.v.keyint, 10), ks = fps && ki ? ki / fps : 0, codec = sb.v.codec || (/hevc|265/i.test(sb.enc) ? 'HEVC' : /av1/i.test(sb.enc) ? 'AV1' : 'H.264');
if (rc && rc !== 'CBR') add(rc === 'CQP' || rc === 'CRF' ? 'bad' : 'warn', 'Stream', 'Stream nutzt ' + rc + ' statt CBR', 'Für Live-Streams braucht der Server eine gleichmäßige Bitrate.', 'Einstellungen › Ausgabe › Streaming › Frequenzsteuerung auf „CBR“ stellen. Mit ' + rc + ' schwankt die Bitrate stark, was bei Zuschauern zu Puffern und bei Twitch zu Abbrüchen führen kann.');
if (ki === 0 || ks > 2.05) add('warn', 'Stream', 'Keyframe-Intervall zu lang' + (ks ? ' (' + x.de(+ks.toFixed(1)) + ' s)' : ''), 'Twitch erwartet alle 2 Sekunden ein Keyframe.', 'Einstellungen › Ausgabe › Streaming › Keyframe-Intervall auf 2 s stellen (nicht 0 = automatisch). Sonst kann es zu Verzögerungen beim Einschalten des Streams und schlechterer Qualität bei Zuschauern kommen.');
if (twitch && codec === 'H.264' && br > 8500) add('warn', 'Stream', 'Bitrate für Twitch sehr hoch: ' + br + ' kbit/s', 'Twitch nimmt bei normalem H.264-Stream nicht beliebig viel an.', 'Für 1080p60 reichen auf Twitch 6000 kbit/s (offizielle Empfehlung, mit Luft bis ca. 8000). Darüber droht, dass Twitch den Stream abweist oder Zuschauer ohne Qualitätsoptionen puffern.');
else if (twitch && codec === 'H.264' && br > 6000) add('tip', 'Stream', 'Bitrate über der Twitch-Empfehlung: ' + br + ' kbit/s', 'Twitch empfiehlt für H.264 bis 6000 kbit/s.', 'Zuschauer ohne Qualitätsauswahl (keine Transcodierung) müssen die volle Bitrate laden. Wer eine schwache Leitung hat, puffert dann. 6000 kbit/s ist ein sicherer Wert.');
if (br && x.base && /x264/i.test(sb.enc) && /slow|medium/i.test(sb.v.preset || '')) add('tip', 'Bild & Leistung', 'x264 mit langsamem Preset „' + sb.v.preset + '“', 'Das kostet sehr viel Prozessorleistung.', 'Wenn eine NVIDIA-, AMD- oder Intel-Grafikkarte vorhanden ist, den Hardware-Encoder nutzen. Bei x264 bleiben „veryfast“ oder „faster“ ein guter Kompromiss.'); }
/* --- Aufnahme --- */
const wf = allm(/Writing (?:Hybrid MP4\/MOV )?(?:to )?file '([^']+)'/i).map((m) => m[1]); const hybrid = has(/Hybrid MP4/i);
if (wf.length) { const f = wf[wf.length - 1]; if (/\.(mp4|mov)$/i.test(f) && !hybrid) add('tip', 'Aufnahme', 'Aufnahmen als normales ' + f.split('.').pop().toUpperCase(), 'Stürzt OBS oder der PC während der Aufnahme ab, ist die Datei unbrauchbar.', 'Einstellungen › Ausgabe › Aufnahme › Format auf „Hybrid MP4“ (ab OBS 30.2) oder „MKV“ stellen. MKV lässt sich danach über Datei › Aufnahmen remuxen in MP4 umwandeln.'); else add('ok', 'Aufnahme', 'Absturzsicheres Aufnahmeformat', 'Aufnahmen werden als ' + (hybrid ? 'Hybrid MP4' : f.split('.').pop().toUpperCase()) + ' gespeichert.');
if (/^C:/i.test(f)) add('tip', 'Aufnahme', 'Aufnahmen landen auf Laufwerk C:', 'Windows, Spiele und OBS teilen sich dort die Festplatte.', 'Wenn vorhanden, eine zweite (am besten SSD-)Festplatte als Aufnahme-Ordner wählen. Das verhindert Ruckler beim Schreiben und volle Systemplatten.');
if (rb && /CBR/i.test(rb.v.rate_control || '')) add('tip', 'Aufnahme', 'Aufnahme mit CBR', 'Für Aufnahmen ist eine qualitätsbasierte Einstellung besser.', 'Aufnahme-Encoder auf CQP/CQ (NVENC, z. B. 18–22) oder CRF (x264, z. B. 18–20) stellen. Dann bekommt jede Szene so viel Bitrate wie sie braucht.'); }
/* --- Video-Einstellungen --- */
const fmt = (g(/^\s*format:\s*(\w+)/i) || [])[1] || '';
if (/I444|RGB|P416|P216/i.test(fmt)) add('warn', 'Bild & Leistung', 'Farbformat ' + fmt, 'Dieses Format ist für Streams ungeeignet und kostet viel Leistung.', 'Einstellungen › Erweitert › Video › Farbformat auf „NV12“ stellen (bzw. „P010“ nur für HDR-Aufnahmen mit HEVC/AV1). Twitch und viele Player können ' + fmt + ' nicht abspielen.');
const ds = (g(/downscale filter:\s*(\w+)/i) || [])[1] || ''; if (x.base && x.out && x.base !== x.out && /bilinear/i.test(ds)) add('tip', 'Bild & Leistung', 'Skalierung mit „Bilinear“', 'Beim Verkleinern von ' + x.base + ' auf ' + x.out + ' wird das Bild unscharf.', 'Einstellungen › Video › Skalierungsfilter auf „Bikubisch“ oder „Lanczos“ stellen – kostet kaum Leistung und sieht deutlich schärfer aus.');
if (fm && fm[2] && fm[2] !== '1') add('tip', 'Bild & Leistung', 'Krumme Bildrate (' + x.de(+fps.toFixed(2)) + ' FPS)', 'Eine gebrochene Bildrate wie 29,97 oder 59,94 ist für Streams unnötig.', 'Einstellungen › Video › Gemeinsame FPS-Werte auf 30 oder 60 stellen.');
const ref = allm(/refresh=(\d+)/i).map((m) => +m[1]); if (fps && ref.length && ref[0] > fps && ref[0] % Math.round(fps) !== 0) add('tip', 'Bild & Leistung', 'Monitor ' + ref[0] + ' Hz, OBS ' + Math.round(fps) + ' FPS', 'Die Bildwiederholrate ist kein Vielfaches der OBS-Bildrate. Bildschirm- und Fensteraufnahmen können leicht ruckeln.', 'Entweder den Monitor auf ' + (Math.round(fps) * Math.floor(ref[0] / Math.round(fps))) + ' Hz stellen oder für Spiele die Spielaufnahme statt Bildschirmaufnahme nutzen.');
if (has(/Initializing OpenGL/i) && has(/Windows Version/i)) add('warn', 'Bild & Leistung', 'OBS nutzt OpenGL statt Direct3D', 'Unter Windows ist Direct3D 11 schneller und stabiler.', 'Einstellungen › Erweitert › Video › Renderer auf „Direct3D 11“ stellen und OBS neu starten.');
/* --- Grafikkarten --- */
const ad = uniq(allm(/Adapter \d+:\s*(.+?)(?:\s*$)/i).map((m) => m[1].trim())); const used = (g(/Loading up D3D11 on adapter (.+?) \(\d/i) || [])[1] || '';
if (ad.length > 1 && /Intel|Radeon\(TM\) Graphics|UHD|Iris/i.test(used) && ad.some((a) => /NVIDIA|RTX|GTX|Radeon RX/i.test(a))) add('bad', 'Bild & Leistung', 'OBS läuft auf der schwächeren Grafikkarte', 'OBS nutzt „' + used + '“, obwohl auch „' + ad.find((a) => /NVIDIA|RTX|GTX|Radeon RX/i.test(a)) + '“ vorhanden ist.', 'Typisch bei Laptops. Windows-Einstellungen › System › Anzeige › Grafik › OBS hinzufügen › „Hohe Leistung“ wählen. Spiele und OBS sollten auf derselben Grafikkarte laufen.');
else if (ad.length > 1) add('tip', 'Bild & Leistung', ad.length + ' Grafikkarten erkannt', 'OBS rendert auf „' + (used || ad[0]) + '“.', 'Spiel und OBS sollten auf derselben Grafikkarte laufen – sonst muss jedes Bild zwischen den Karten kopiert werden. Bei Laptops in den Windows-Grafikeinstellungen beides auf „Hohe Leistung“ stellen.');
/* --- Treiber --- */
((x.sys && x.sys.pc && x.sys.pc.gpus) || []).filter((gp) => gp.drv && (!x.sys.pc.used || gp.name === x.sys.pc.used || x.sys.pc.gpus.length === 1)).forEach((gp) => { const d = this.gpuDrv(gp.name, gp.drv); if (d.state === 'old') add('warn', 'Treiber', 'Grafiktreiber ist deutlich veraltet', gp.name + ': installiert ' + d.mine + ', aktuell ist ' + d.latest + '.', 'Neue Treiber bringen oft Encoder-Verbesserungen und Fehlerbehebungen für OBS. Über die NVIDIA App bzw. ' + d.url + ' aktualisieren (bei Problemen „Neuinstallation durchführen“ wählen).'); else if (d.state === 'upd') add('tip', 'Treiber', 'Neuer Grafiktreiber verfügbar', gp.name + ': installiert ' + d.mine + ', neu ist ' + d.latest + '.', 'Nicht zwingend – aber neue Treiber beheben oft Fehler bei NVENC/AMF und in Spielen. Download: ' + d.url); else if (d.state === 'ok') add('ok', 'Treiber', 'Grafiktreiber ist aktuell', gp.name + ' · ' + d.mine); });
/* --- Windows --- */
if (/^On$/i.test((g(/Game DVR Background Recording:\s*(\w+)/i) || [])[1] || '')) add('warn', 'Windows', 'Xbox Game Bar zeichnet im Hintergrund dauernd auf', 'Windows nimmt parallel zu OBS ständig die letzten Minuten auf.', 'Windows-Einstellungen › Spielen › Aufnahmen › „Aufzeichnen, was passiert ist“ ausschalten. Das kostet sonst dauerhaft Grafikkarten-Leistung und Encoder-Kapazität.');
if (/^Off$/i.test((g(/Game Mode:\s*(\w+)/i) || [])[1] || '')) add('tip', 'Windows', 'Windows-Spielmodus ist aus', 'Der Spielmodus hilft Windows, Spiele und OBS zu priorisieren.', 'Windows-Einstellungen › Spielen › Spielmodus einschalten. Seit Windows 10 (2004) arbeitet er gut mit OBS zusammen.');
const adm = (g(/Running as administrator:\s*(\w+)/i) || [])[1]; if (/false/i.test(adm || '')) add(x.lPct > 0.1 ? 'warn' : 'tip', 'Windows', 'OBS läuft ohne Administrator-Rechte', 'Ohne Admin-Rechte bekommt OBS bei voller Grafikkarte keinen Vorrang.', 'Rechtsklick auf die OBS-Verknüpfung › Eigenschaften › Kompatibilität › „Programm als Administrator ausführen“. Besonders wichtig, wenn Spiele die Grafikkarte stark auslasten.' + (x.lPct > 0.1 ? ' In diesem Log gab es Render-Verzögerungen – genau dagegen hilft das.' : ''));
const mem = g(/Physical Memory:\s*(\d+)MB Total,\s*(\d+)MB Free/i); if (mem && +mem[2] < 2048) add('warn', 'Windows', 'Wenig freier Arbeitsspeicher beim Start: ' + x.de(+(mem[2] / 1024).toFixed(1)) + ' GB', 'Von ' + Math.round(mem[1] / 1024) + ' GB waren beim OBS-Start nur noch ' + x.de(+(mem[2] / 1024).toFixed(1)) + ' GB frei.', 'Programme im Hintergrund schließen (Browser mit vielen Tabs, Launcher, RGB-Software). Wenn der Speicher regelmäßig knapp ist, lohnt sich mehr RAM.');
if (/false/i.test((g(/Browser Hardware Acceleration:\s*(\w+)/i) || [])[1] || '')) add('tip', 'Quellen', 'Browserquellen ohne Hardware-Beschleunigung', 'Alerts und Overlays werden auf der CPU berechnet.', 'Einstellungen › Erweitert › Quellen › „Hardwarebeschleunigung für Browserquellen aktivieren“ einschalten – außer du hattest damit Probleme (schwarze/flackernde Browserquellen).');
/* --- Quellen & Plugins --- */
const gc = allm(/\[game-capture: '([^']+)'\].*(?:could not hook|init_hook failed|Failed to (?:open target process|inject|hook)|hook not loaded)/i); if (gc.length) add('warn', 'Quellen', 'Spielaufnahme konnte sich nicht einklinken', q(gc.map((m) => m[1])) + ' hat ' + gc.length + '× vergeblich versucht, das Spiel aufzunehmen.', 'OBS als Administrator starten, Overlays (Discord, Steam, MSI Afterburner/RTSS) testweise abschalten. Wenn das Spiel Anti-Cheat nutzt, stattdessen „Fensteraufnahme“ mit Methode „Windows 10 (1903+)“ verwenden.');
const miss = uniq(allm(/Failed to open media:\s*'([^']+)'|failed to load (?:texture|image|file)\s*'?([^']+?)'?\s*$|Failed to open file\s*'([^']+)'/i).map((m) => (m[1] || m[2] || m[3] || '').split(/[\\/]/).pop())); if (miss.length) add('warn', 'Quellen', miss.length + ' Datei(en) nicht gefunden', 'Quellen verweisen auf Dateien, die es nicht mehr gibt: ' + q(miss) + '.', 'Die Dateien wurden verschoben, umbenannt oder gelöscht. In OBS die betroffenen Bild-/Medienquellen öffnen und den Pfad neu setzen – oder die Quelle löschen, wenn sie nicht mehr gebraucht wird.');
if (has(/Could not (?:start|open|initialize) video device|device (?:is )?(?:already )?in use|Failed to start device|DShow.*(?:failed|error)/i)) add('warn', 'Quellen', 'Kamera/Capture-Karte konnte nicht starten', 'Ein Videoaufnahmegerät war belegt oder nicht erreichbar.', 'Meist nutzt ein anderes Programm (Discord, Teams, Kamera-App, zweite OBS-Szene mit demselben Gerät) die Kamera. Jedes Gerät nur einmal in OBS einbinden und dann per Szene wiederverwenden (Rechtsklick › Kopieren › Einfügen (Referenz)).');
const bs = S.filter((l) => /^\s*- source: '.*' \(browser_source\)/.test(l)).length; if (bs > 15) add('tip', 'Quellen', bs + ' Browserquellen geladen', 'Jede Browserquelle ist ein eigener kleiner Chrome.', 'Ungenutzte Browserquellen löschen, Overlays zusammenfassen und bei versteckten Browserquellen „Quelle ausschalten, wenn nicht sichtbar“ aktivieren. Das spart CPU, GPU und Arbeitsspeicher.');
const pf = uniq(allm(/Failed to load module file '([^']+)'|Module '([^']+)' (?:not loaded|failed to load)|\[(?:Plugin|Plugins)\].*?'([^']+)'.*?(?:incompatible|not compatible)/i).map((m) => (m[1] || m[2] || m[3] || '').split(/[\\/]/).pop())); if (pf.length) add('warn', 'Plugins', pf.length + ' Plugin(s) nicht geladen', q(pf) + ' konnte(n) nicht geladen werden – vermutlich nicht passend zur OBS-Version.', 'Auf der Plugin-Seite im OBS-Forum (Resources › Plugins) nach einer neuen Version schauen oder das Plugin deinstallieren. Alte Plugins sind eine häufige Absturzursache.');
/* --- Sitzung --- */
if (!has(/==== Shutting down|Freeing OBS context data/i)) add('tip', 'Sitzung', 'Log endet ohne normales Beenden', 'Entweder lief OBS beim Einlesen noch – oder OBS ist abgestürzt.', 'Lief OBS gerade, ist alles in Ordnung. Sonst unter %APPDATA%\\obs-studio\\crashes nach einem Absturzbericht schauen. Häufige Ursachen: veraltete Plugins, Grafiktreiber, Capture-Karten-Treiber.');
const leak = +((g(/Number of memory leaks:\s*(\d+)/i) || [])[1] || 0); if (leak > 1000) add('tip', 'Sitzung', leak + ' Speicherlecks beim Beenden', 'OBS hat beim Schließen viel nicht freigegebenen Speicher gemeldet.', 'Meist verursacht von einem Plugin. Wenn OBS bei langen Streams immer langsamer wird, Plugins nacheinander deaktivieren, um den Verursacher zu finden.');
const W = { bad: 12, warn: 4, tip: 1, ok: 0 }; const score = Math.max(0, 100 - F.reduce((a, f) => a + W[f.sev], 0)); const ord = { bad: 0, warn: 1, tip: 2, ok: 3 }; F.sort((a, b) => ord[a.sev] - ord[b.sev]);
return { findings: F, score: score };
}
vcmp(a, b) { const A = String(a || '').split(/[^\d]+/).filter(Boolean).map(Number), B = String(b || '').split(/[^\d]+/).filter(Boolean).map(Number); for (let i = 0; i < Math.max(A.length, B.length); i++) { const d = (A[i] || 0) - (B[i] || 0); if (d) return d > 0 ? 1 : -1; } return 0; }
plugCat() { if (this._plugCat) return this._plugCat; const E = 'exeldro/obs-', FS = 'FiniteSingularity/obs-', NH = 'norihiro/obs-', LA = 'locaal-ai/obs-';
const P = [
['move-transition', 'Move', E + 'move-transition', 'Animiert Quellen beim Szenenwechsel und per Filter („Move Source“, „Move Value“, „Move Action“). Grundlage für fast alle Motion-Effekte.', ['Move Transition', 'move']],
['obs-shaderfilter', 'Shader Filter', E + 'shaderfilter', 'Eigene Effekt-Shader als Filter: Glühen, Verzerren, Farbeffekte, Übergänge und vieles mehr.', ['shader-filter', 'shaderfilter']],
['source-clone', 'Source Clone', E + 'source-clone', 'Klont eine Quelle, Szene oder Gruppe, damit du sie mit anderen Filtern noch einmal zeigen kannst.', ['Source Clone']],
['downstream-keyer', 'Downstream Keyer', E + 'downstream-keyer', 'Legt Ebenen (z. B. Logo, Webcam) über alle Szenen – unabhängig vom Szenenwechsel.', ['Downstream Keyer']],
['audio-monitor', 'Audio Monitor', E + 'audio-monitor', 'Eigene Audio-Ausgabe pro Quelle oder Filter – z. B. nur bestimmte Töne auf das Headset.', ['Audio Monitor']],
['dir-watch-media', 'Directory Watch Media', E + 'dir-watch-media', 'Spielt automatisch die neueste Datei aus einem Ordner ab (z. B. letzte Aufnahme oder Clip).', ['Directory Watch Media']],
['source-record', 'Source Record', E + 'source-record', 'Nimmt einzelne Quellen oder Szenen separat auf – unabhängig von der normalen Aufnahme.', ['Source Record']],
['replay-source', 'Replay Source', E + 'replay-source', 'Sofort-Wiederholung einer Quelle aus einem Puffer, z. B. für Highlights im Stream.', ['Replay Source']],
['transition-table', 'Transition Table', E + 'transition-table', 'Legt fest, welcher Übergang zwischen zwei bestimmten Szenen benutzt wird.', ['Transition Table']],
['3d-effect', '3D Effect', E + '3d-effect', 'Dreht und kippt Quellen im 3D-Raum.', ['3D Effect']],
['freeze-filter', 'Freeze Filter', E + 'freeze-filter', 'Friert das Bild einer Quelle per Filter ein.', ['Freeze Filter']],
['source-profiler', 'Source Profiler', E + 'source-profiler', 'Zeigt unter Werkzeuge, wie viel Rechenzeit jede Quelle und jeder Filter braucht – ideal, um Ruckler-Verursacher zu finden.', ['Source Profiler', 'obs-source-profiler']],
['obs-quick-access-utility', 'Quick Access Utility', FS + 'quick-access-utility', 'Docks für schnellen Zugriff auf Quellen (manuell, automatisch oder per Suche) und eine Schnellsuche per Hotkey.', ['Quick Access Utility', 'quick-access-utility']],
['streamup', 'StreamUP', 'StreamUPTips/obs-streamup', 'Werkzeugkasten für OBS: Produkte installieren, Szenen ordnen, eigene Docks und Toolbar, Sicherung & Wiederherstellung, Hotkeys und WebSocket-API.', ['StreamUP', 'obs-streamup']],
['xObsAsyncImageSource', 'Image (Async)', 'YorVeX/xObsAsyncImageSource', 'Bildquelle „Image (Async)“, die Bilder im Hintergrund lädt – kein Ruckeln und keine verlorenen Frames beim Wechseln großer Bilder; bis das neue Bild da ist, bleibt das alte stehen.', ['xObsAsyncImageSource', 'Image (Async)', 'Async Image Source']],
['gradient-source', 'Gradient Source', E + 'gradient-source', 'Quelle mit Farbverläufen.', ['Gradient Source']],
['time-warp-scan', 'Time Warp Scan', E + 'time-warp-scan', 'Der bekannte „Time Warp“-Scan-Effekt als Filter.', ['Time Warp Scan']],
['source-copy', 'Source Copy', E + 'source-copy', 'Kopiert und speichert Quellen, Szenen und Filter als Datei zum Wiederverwenden.', ['Source Copy']],
['scene-collection-manager', 'Scene Collection Manager', E + 'scene-collection-manager', 'Szenensammlungen sichern, wiederherstellen und automatisch backupen.', ['Scene Collection Manager']],
['media-controls', 'Media Controls', E + 'media-controls', 'Dock zur Steuerung aller Medienquellen (Play, Pause, Zeitleiste).', ['Media Controls']],
['scene-notes-dock', 'Scene Notes Dock', E + 'scene-notes-dock', 'Notizen pro Szene als Dock.', ['Scene Notes Dock']],
['recursion-effect', 'Recursion Effect', E + 'recursion-effect', 'Bild-im-Bild-Rückkopplungseffekt als Filter.', ['Recursion Effect']],
['browser-transition', 'Browser Transition', E + 'browser-transition', 'Webseiten (HTML) als Szenenübergang.', ['Browser Transition']],
['dynamic-delay', 'Dynamic Delay', E + 'dynamic-delay', 'Verzögert eine Quelle variabel – für Slow-Motion und Zeitlupen-Effekte.', ['Dynamic Delay']],
['source-dock', 'Source Dock', E + 'source-dock', 'Zeigt einzelne Quellen als eigenes Dock-Fenster.', ['Source Dock']],
['source-switcher', 'Source Switcher', E + 'source-switcher', 'Schaltet automatisch zwischen mehreren Quellen um (Zeit, Hotkey, Audio).', ['Source Switcher']],
['composite-blur', 'Composite Blur', FS + 'composite-blur', 'Hochwertige Unschärfe-Filter (Gauß, Box, Bewegung, Zoom) mit Masken.', ['Composite Blur', 'obs-composite-blur']],
['stroke-glow-shadow', 'Stroke Glow Shadow', FS + 'stroke-glow-shadow', 'Umrandung, Leuchten und Schatten für Quellen.', ['Stroke Glow Shadow', 'obs-stroke-glow-shadow']],
['retro-effects', 'Retro Effects', FS + 'retro-effects', 'Retro-Filter: CRT, VHS, Pixel, Dithering, Bildrauschen.', ['Retro Effects', 'obs-retro-effects']],
['advanced-masks', 'Advanced Masks', FS + 'advanced-masks', 'Masken mit Formen, Verläufen und Quellen als Maske.', ['Advanced Masks', 'obs-advanced-masks']],
['advanced-scene-switcher', 'Advanced Scene Switcher', 'WarmUpTill/SceneSwitcher', 'Automatisiert OBS mit Bedingungen und Aktionen (Fenster, Zeit, Audio, Twitch …).', ['adv-ss', 'Advanced Scene Switcher']],
['vertical-canvas', 'Aitum Vertical', 'Aitum/obs-vertical-canvas', 'Zweite, hochkant Leinwand für TikTok, Shorts und Reels – parallel zum normalen Stream.', ['aitum-vertical-canvas', 'Vertical Canvas', 'Aitum Vertical']],
['aitum-multistream', 'Aitum Multistream', 'Aitum/obs-aitum-multistream', 'Streamt gleichzeitig auf mehrere Plattformen.', ['Aitum Multistream']],
['obs-multi-rtmp', 'Multiple RTMP Outputs', 'sorayuki/obs-multi-rtmp', 'Streamt gleichzeitig zu mehreren RTMP-Zielen.', ['multi-rtmp', 'obs-multi-rtmp']],
['distroav', 'DistroAV (NDI)', 'DistroAV/DistroAV', 'Bild und Ton per NDI im Netzwerk senden und empfangen (früher „obs-ndi“).', ['DistroAV', 'obs-ndi']],
['obs-ndi', 'obs-ndi (alt)', 'DistroAV/DistroAV', 'Alte NDI-Version – wurde durch DistroAV ersetzt. Bitte auf DistroAV umsteigen.', ['obs-ndi']],
['obs-backgroundremoval', 'Background Removal', LA + 'backgroundremoval', 'Entfernt den Hintergrund der Webcam per KI – ohne Greenscreen.', ['obs-backgroundremoval', 'Background Removal']],
['obs-localvocal', 'LocalVocal', LA + 'localvocal', 'Live-Untertitel und Übersetzung per KI, lokal auf dem PC.', ['obs-localvocal', 'LocalVocal']],
['obs-urlsource', 'URL/API Source', LA + 'urlsource', 'Holt Text und Bilder aus Webseiten oder APIs in eine Quelle.', ['obs-urlsource']],
['obs-cleanstream', 'CleanStream', LA + 'cleanstream', 'Filtert Füllwörter und Schimpfwörter per KI aus dem Mikrofon.', ['obs-cleanstream']],
['tuna', 'Tuna', 'univrsal/tuna', 'Zeigt den aktuell laufenden Song (Spotify, VLC, Browser) als Text und Cover.', ['tuna']],
['input-overlay', 'Input Overlay', 'univrsal/input-overlay', 'Zeigt Tastatur-, Maus- und Controller-Eingaben im Stream.', ['input-overlay']],
['waveform', 'Waveform', 'phandasm/waveform', 'Audio-Visualisierung (Spektrum, Wellenform) als Quelle.', ['waveform']],
['obs-teleport', 'Teleport', 'fzwoch/obs-teleport', 'Bild und Ton zwischen zwei PCs im Netzwerk übertragen.', ['obs-teleport', 'Teleport']],
['obs-text-pthread', 'Text (pthread)', NH + 'text-pthread', 'Textquelle mit Formatierung, Umrandung und Verläufen.', ['text-pthread']],
['obs-color-monitor', 'Color Monitor', NH + 'color-monitor', 'Vektorskop, Waveform und Histogramm zur Farbkontrolle.', ['color-monitor']],
['obs-command-source', 'Command Source', NH + 'command-source', 'Startet Programme oder Befehle beim Ein-/Ausblenden einer Quelle.', ['command-source']],
['obs-mute-filter', 'Mute Filter', NH + 'mute-filter', 'Schaltet den Ton einer Quelle per Filter stumm, ohne den Mixer zu ändern.', ['mute-filter']],
['obs-loudness-dock', 'Loudness Dock', NH + 'loudness-dock', 'Misst die Lautheit (LUFS) des Streams – hilft bei gleichmäßiger Lautstärke.', ['loudness-dock']],
['obs-audio-video-sync-dock', 'Audio/Video Sync Dock', NH + 'audio-video-sync-dock', 'Misst den Versatz zwischen Bild und Ton.', ['audio-video-sync-dock']],
['obs-async-audio-filter', 'Asynchronous Audio Filter', NH + 'async-audio-filter', 'Gleicht Abweichungen der Audio-Taktung aus (gegen langsam auseinanderlaufenden Ton).', ['async-audio-filter']],
['obs-scale-to-sound', 'Scale to Sound', 'Qufyy/obs-scale-to-sound', 'Vergrößert eine Quelle passend zur Lautstärke – z. B. hüpfender Avatar beim Sprechen.', ['scale-to-sound']],
['media-playlist-source', 'Media Playlist Source', 'CodeYan01/media-playlist-source', 'Medienquelle mit Playlist, Shuffle und Wiederholung.', ['Media Playlist Source']],
['obs-scene-as-transition', 'Scene as Transition', 'andilippi/obs-scene-as-transition', 'Benutzt eine ganze Szene als Übergang.', ['scene-as-transition']],
['obs-midi-mg', 'obs-midi-mg', 'nhielost/obs-midi-mg', 'Steuert OBS mit MIDI-Geräten (Controller, Pads, Fader).', ['obs-midi-mg']],
['obs_scene_tree_view', 'Scene Tree View', 'DigitOtter/obs_scene_tree_view', 'Ordner für die Szenenliste.', ['Scene Tree View']],
['StreamFX', 'StreamFX', '', 'Effekt-Sammlung (Blur, 3D, Shader). Wird nicht mehr kostenlos weiterentwickelt und ist mit neuen OBS-Versionen oft inkompatibel – Ersatz: Composite Blur, Shader Filter, 3D Effect.', ['StreamFX'], 'dead'],
['StreamDeckPlugin', 'Elgato Stream Deck', '', 'Verbindet das Elgato Stream Deck mit OBS. Wird über die Stream-Deck-Software aktualisiert.', ['StreamDeck', 'Elgato'], 'https://www.elgato.com/de/de/s/downloads'],
['obs-streamelements', 'SE.Live', '', 'StreamElements-Erweiterung für OBS. Wurde eingestellt – Overlays besser als Browserquellen einbinden.', ['SE.Live', 'StreamElements'], 'dead']];
this._plugCat = P.map((p) => ({ mod: p[0], name: p[1], repo: p[2], desc: p[3], log: p[4] || [], dl: p[5] && p[5] !== 'dead' ? p[5] : '', dead: p[5] === 'dead' })); return this._plugCat; }
plugNorm(s) { return String(s || '').toLowerCase().replace(/\.(dll|so|plugin|dylib)$/, '').replace(/^obs[-_ ]?/, '').replace(/[^a-z0-9]/g, ''); }
obsLogSys(L) {
const S = L.map((l) => l.replace(/^\d{2}:\d{2}:\d{2}\.\d{3}:\s?/, '')); const g = (re) => { for (const l of S) { const m = re.exec(l); if (m) return m; } return null; }; let m;
const pc = { gpus: [], mons: [] };
if ((m = g(/CPU Name:\s*(.+)/))) pc.cpu = m[1].trim(); if ((m = g(/CPU Speed:\s*([\d.]+)\s*MHz/i))) pc.mhz = Math.round(+m[1]); if ((m = g(/Physical Cores:\s*(\d+),\s*Logical Cores:\s*(\d+)/i))) { pc.cores = +m[1]; pc.threads = +m[2]; }
if ((m = g(/Physical Memory:\s*(\d+)\s*MB Total/i))) pc.ram = Math.round(+m[1] / 1024);
if ((m = g(/Windows Version:\s*[\d.]+ Build (\d+)(?: \(release:\s*([^;)]+))?/i))) pc.os = (+m[1] >= 22000 ? 'Windows 11' : 'Windows 10') + (m[2] ? ' ' + m[2].trim() : '') + ' · Build ' + m[1]; else if ((m = g(/macOS Version:\s*(.+)/i))) pc.os = 'macOS ' + m[1].trim(); else if ((m = g(/(?:Distribution|OS Name):\s*(.+)/i))) pc.os = m[1].trim().replace(/^"|"$/g, '');
let cur = null; S.forEach((l) => { const a = /^\s*Adapter (\d+):\s*(.+?)\s*$/.exec(l); if (a) { cur = pc.gpus.find((x) => x.name === a[2]) || null; if (!cur) { cur = { name: a[2], vram: 0, drv: '', hags: '' }; pc.gpus.push(cur); } return; } if (!cur) return; let k; if ((k = /Dedicated VRAM:\s*(\d+)/i.exec(l))) cur.vram = Math.round(+k[1] / 1073741824 * 10) / 10; else if ((k = /Driver Version:\s*(\d+\.\d+\.\d+\.\d+)/i.exec(l))) { if (!cur.drv) cur.drv = k[1]; } else if ((k = /HAGS Status:\s*(\w+)/i.exec(l))) cur.hags = k[1]; else if ((k = /^\s*output (\d+):/i.exec(l))) { let mo = pc.mons.find((x) => x.gpu === cur.name && x.i === k[1]); if (!mo) { mo = { gpu: cur.name, i: k[1], w: 0, h: 0, hz: 0, name: '' }; pc.mons.push(mo); } cur.mon = mo; }
if (cur && cur.mon) { let q; if ((q = /size=\{?(\d+)[x,\s]+(\d+)/i.exec(l))) { cur.mon.w = +q[1]; cur.mon.h = +q[2]; } if ((q = /refresh=(\d+)/i.exec(l))) cur.mon.hz = +q[1]; if ((q = /name=(.+?)\s*$/i.exec(l))) cur.mon.name = q[1].replace(/,\s*\w+=.*$/, '').trim(); } else if (!/^\s/.test(l)) cur = null; });
pc.gpus.forEach((gp) => { delete gp.mon; }); pc.mons = pc.mons.filter((m) => m.w); pc.used = ((g(/Loading up D3D11 on adapter (.+?) \(\d/i) || [])[1] || '').trim();
const ver = ((g(/OBS (\d+\.\d+(?:\.\d+)?)/) || [])[1] || '');
const mods = []; let inM = false; S.forEach((l) => { if (/^\s*Loaded Modules:/i.test(l)) { inM = true; return; } if (!inM) return; const k = /^\s+([^\s][^=:]*?\.(?:dll|so|plugin|dylib))\s*$/i.exec(l); if (k) mods.push(k[1].trim().replace(/\.(dll|so|plugin|dylib)$/i, '')); else inM = false; });
const vers = {}; S.forEach((l) => { const k = /^\[([^\]:]+)\][^\n]*?\b(?:version|ver\.?)\b\s*[:=]?\s*v?(\d+\.\d+(?:\.\d+){0,2})/i.exec(l); if (k && !vers[this.plugNorm(k[1])]) vers[this.plugNorm(k[1])] = k[2]; });
const CORE = this.obsCoreList();
const cat = this.plugCat(); const core = [], plugins = [];
mods.forEach((md) => { if (CORE.indexOf(md.toLowerCase()) >= 0) { core.push(md); return; } const n = this.plugNorm(md); const c = cat.find((x) => this.plugNorm(x.mod) === n || x.log.some((y) => this.plugNorm(y) === n)) || null; const keys = [n].concat(c ? [c.mod, c.name].concat(c.log).map((y) => this.plugNorm(y)) : []); let v = ''; keys.some((k) => { if (vers[k]) { v = vers[k]; return true; } return false; }); if (!v) { const kk = Object.keys(vers).find((k) => k.length > 3 && (k.indexOf(n) >= 0 || n.indexOf(k) >= 0)); if (kk) v = vers[kk]; } if (!plugins.some((p) => p.mod === md)) plugins.push({ mod: md, name: c ? c.name : md, desc: c ? c.desc : '', repo: c ? c.repo : '', dl: c ? c.dl : '', dead: c ? c.dead : false, ver: v }); });
return { pc: pc, plugins: plugins, core: core, obsVer: ver };
}
gpuDrv(name, ver) { const NV = { v: '621.24', d: '12.11.2026' }, AMD = 'Adrenalin 26.10.1 (20.10.2026)', INT = 8991; const p = String(ver || '').split('.');
if (/NVIDIA|GeForce|RTX|GTX|Quadro/i.test(name) && p.length === 4) { const s = (p[2] + p[3].padStart(4, '0')).slice(-5); const mine = s.slice(0, 3) + '.' + s.slice(3); const c = this.vcmp(mine, NV.v); return { mine: mine, latest: NV.v + ' vom ' + NV.d, state: c >= 0 ? 'ok' : parseFloat(NV.v) - parseFloat(mine) >= 20 ? 'old' : 'upd', url: 'https://www.nvidia.com/de-de/geforce/drivers/' }; }
if (/AMD|Radeon/i.test(name)) return { mine: ver || '?', latest: AMD, state: 'check', url: 'https://www.amd.com/de/support/download/drivers.html' };
if (/Intel/i.test(name) && p.length === 4 && p[2] === '101' && +p[3] >= 5000) return { mine: ver, latest: '32.0.101.' + INT, state: +p[3] >= INT ? 'ok' : 'upd', url: 'https://www.intel.de/content/www/de/de/support/detect.html' };
if (/Intel/i.test(name)) return { mine: ver || '?', latest: '', state: 'check', url: 'https://www.intel.de/content/www/de/de/support/detect.html' };
return { mine: ver || '?', latest: '', state: 'check', url: '' }; }
ghGet() { if (!this._gh) { try { this._gh = JSON.parse(localStorage.getItem('bl0kz.gh') || '{}') || {}; } catch (e) { this._gh = {}; } } return this._gh; }
async ghCheck(repo, force) { if (!repo) return; const G = this.ghGet(); const e = G[repo]; if (!force && e && (e.v || e.none) && Date.now() - e.at < 6 * 3600e3) return; this._ghBusy = this._ghBusy || {}; if (this._ghBusy[repo]) return; this._ghBusy[repo] = 1; this.setState({ ghTick: Date.now() });
try { const r = await fetch('https://api.github.com/repos/' + repo + '/releases/latest', { headers: { Accept: 'application/vnd.github+json' } }); if (r.status === 404) G[repo] = { at: Date.now(), none: true, url: 'https://github.com/' + repo }; else if (!r.ok) throw new Error(r.status === 403 ? 'GitHub-Limit erreicht – in einer Stunde erneut versuchen' : 'HTTP ' + r.status); else { const j = await r.json(); const m = /(\d+(?:\.\d+)+)/.exec(j.tag_name || j.name || ''); G[repo] = { at: Date.now(), v: m ? m[1] : String(j.tag_name || ''), url: j.html_url || 'https://github.com/' + repo + '/releases', date: j.published_at || '' }; } }
catch (x) { G[repo] = Object.assign({}, G[repo] || {}, { err: x.message || 'Netzwerkfehler', errAt: Date.now() }); }
delete this._ghBusy[repo]; try { localStorage.setItem('bl0kz.gh', JSON.stringify(G)); } catch (x) {} this.setState({ ghTick: Date.now() }); }
plugAsset(rel, obsMajor) { const A = (rel && rel.assets) || []; const bad = /(mac|macos|osx|darwin|linux|ubuntu|debian|\.deb|\.rpm|\.dmg|\.pkg|arm64|aarch64|sources?\.(zip|tar)|-src\.|installer|setup|pdb)/i; let zips = A.filter((a) => /\.zip$/i.test(a.name) && !bad.test(a.name)); const win = zips.filter((a) => /win/i.test(a.name)); if (win.length) zips = win; const noPd = zips.filter((a) => !/programdata/i.test(a.name)); if (noPd.length) zips = noPd; if (zips.length < 2) return zips[0] || null;
const is33 = (n) => /obs[-_ ]?3[3-9]/i.test(n), isOld = (n) => /obs[-_ ]?(2\d|3[0-2])\b|obs[-_ ]?(2\d|3[0-2])[^0-9]/i.test(n); const has33 = zips.some((a) => is33(a.name)), hasOld = zips.some((a) => isOld(a.name)); const M = Number(obsMajor) || 32;
const kind = (n) => (is33(n) ? 33 : isOld(n) ? 32 : has33 ? 32 : hasOld ? 33 : 0); const want = M >= 33 ? 33 : 32; const pick = zips.find((a) => kind(a.name) === want) || zips.find((a) => kind(a.name) === 0) || zips[0]; return pick; }
async ghReleases(repo) { this._ghRel = this._ghRel || {}; const c0 = this._ghRel[repo]; if (c0 && Date.now() - c0.at < 20 * 60000) return c0.list; const L = await this.ghReleases0(repo); this._ghRel[repo] = { at: Date.now(), list: L }; return L; }
async ghReleases0(repo) { const r = await fetch('https://api.github.com/repos/' + repo + '/releases?per_page=15', { headers: { Accept: 'application/vnd.github+json' } }); if (r.status === 403 || r.status === 429) throw new Error('GitHub-Limit erreicht (60 Abfragen pro Stunde) – bitte in einer Stunde nochmal versuchen'); if (r.status === 404) return []; if (!r.ok) throw new Error('GitHub antwortet nicht (' + r.status + ')'); return (await r.json()).filter((x) => !x.draft); }
PLUG_FORUM = { 'freeze-filter': 'freeze-filter.950' };
async plugZipFor(pl, ver, obsMajor) { const L = await this.ghReleases(pl.repo); this._plugWhy = 'GitHub ' + pl.repo + ': keine Releases gefunden'; const norm = (t) => String(t || '').replace(/^v/i, '').replace(/(\.0)+$/, ''); let rel = ver ? L.find((x) => norm(x.tag_name) === norm(ver)) : null; if (!rel) rel = L.find((x) => !x.prerelease) || L[0] || null; let z = rel ? this.plugAsset(rel, obsMajor) : null; if (z) return { url: z.browser_download_url, name: z.name, tag: rel.tag_name };
for (const r2 of L.filter((x) => !x.prerelease)) { const z2 = this.plugAsset(r2, obsMajor); if (z2) return { url: z2.browser_download_url, name: z2.name, tag: r2.tag_name }; }
this._plugWhy = 'GitHub ' + pl.repo + ': ' + L.length + ' Releases' + (rel ? ', neuestes ' + rel.tag_name + ' mit Dateien: ' + ((rel.assets || []).map((a) => a.name).join(', ') || 'keine') : '');
const fid = this.PLUG_FORUM[pl.mod]; const TA = typeof window !== 'undefined' && window.__TAURI__; if (fid && TA && TA.core) { const F = await TA.core.invoke('forum_files', { resource: fid }); const files = (F || []).filter((f) => /\.zip$/i.test(f.name) && /win/i.test(f.name) && !/installer|setup/i.test(f.name)); const fake = { assets: files.map((f) => ({ name: f.name, browser_download_url: f.url })) }; const fz = this.plugAsset(fake, obsMajor); if (fz) return { url: fz.browser_download_url, name: fz.name, tag: (/(\d+(?:\.\d+)+)/.exec(fz.name) || [])[1] || '', forum: true }; }
return null; }
backupDir() { const PT = (typeof window !== 'undefined' && window.BL0KZ_PATHS) || null; const v = String((this.state.val || {}).backupPath || '').trim(); return (v && v.indexOf('%') < 0) ? v : (PT ? PT.backups : ''); }
openFolder(p) { const TA = typeof window !== 'undefined' && window.__TAURI__; if (!TA || !TA.core || !p) { this.notify('Ordner öffnen geht nur in der App'); return; } TA.core.invoke('open_folder', { path: p }).catch((e) => this.notify(String(e))); }
backupSecret(k) { return /(key|tok|token|pass|password|secret)$/i.test(k); }
backupState() { const K = (typeof window !== 'undefined' && window.BL0KZ_KEEP) || []; const st = {}; K.forEach((k) => { if (this.state[k] !== undefined) st[k] = this.state[k]; }); const c = JSON.parse(JSON.stringify(st)); const strip = (o) => { if (!o || typeof o !== 'object') return o; Object.keys(o).forEach((k) => { if (this.backupSecret(k)) delete o[k]; }); return o; };
delete c.seTok; delete c.extStore; strip(c.val); if (c.pkeys) Object.keys(c.pkeys).forEach((k) => strip(c.pkeys[k])); (c.obsConns || []).forEach((o) => { delete o.pass; }); return c; }
async backupNow(auto, tag) { const TA = typeof window !== 'undefined' && window.__TAURI__; if (!TA || !TA.core) { this.notify('Backups gibt es nur in der App'); return null; } const dir = this.backupDir(); if (!dir) return null;
const d = new Date(); const z = (n) => String(n).padStart(2, '0'); const name = 'bl0kz-Backup-' + d.getFullYear() + '-' + z(d.getMonth() + 1) + '-' + z(d.getDate()) + '_' + z(d.getHours()) + '-' + z(d.getMinutes()) + '-' + z(d.getSeconds()) + (tag ? '-' + tag : auto ? '-auto' : '') + '.json';
const data = { format: 'bl0kz-backup', version: 1, createdAt: d.toISOString(), app: (window.BL0KZ_VERSION || '') + '', build: (window.BL0KZ_BUILD || ''), os: this.osId(), uid: this.uid, state: this.backupState() };
if (!auto) this.setState({ bkBusy: true });
try { const keep = parseInt((this.state.val || {}).keep, 10) || 10; const path = await TA.core.invoke('backup_write', { dir: dir, name: name, content: JSON.stringify(data), keep: tag ? keep + 1 : keep }); this.setState({ bkBusy: false }); this.log('System', 'Backup erstellt: ' + path); if (!auto) this.notify('Backup erstellt'); this.backupLoad(); return path; }
catch (e) { this.setState({ bkBusy: false }); this.notify('Backup fehlgeschlagen: ' + e); this.log('System', 'Backup fehlgeschlagen: ' + e); return null; } }
async backupLoad() { const TA = typeof window !== 'undefined' && window.__TAURI__; if (!TA || !TA.core) return []; try { const L = await TA.core.invoke('backup_list', { dir: this.backupDir() }); this.setState({ bkList: L || [] }); return L || []; } catch (e) { return []; } }
async backupAuto() { if (!(this.state.tg || {}).autoBackup) return; const L = await this.backupLoad(); const iv = (this.state.val || {}).interval || 'Täglich'; let due = true;
if (L.length && iv !== 'Bei jedem Start') { const m = /bl0kz-Backup-(\d{4})-(\d{2})-(\d{2})_(\d{2})-(\d{2})/.exec(L[0].name); if (m) { const t = new Date(+m[1], +m[2] - 1, +m[3], +m[4], +m[5]).getTime(); due = Date.now() - t >= (iv === 'Wöchentlich' ? 7 : 1) * 86400000 - 60000; } }
if (due) await this.backupNow(true); }
async backupRestore(path) { const TA = typeof window !== 'undefined' && window.__TAURI__; if (!TA || !TA.core) return; if (this.state.bkAsk !== path) { this.setState({ bkAsk: path }); clearTimeout(this._bkAskT); this._bkAskT = setTimeout(() => this.setState({ bkAsk: null }), 5000); return; }
this.setState({ bkAsk: null }); const inv = TA.core.invoke;
try { const d = JSON.parse(await inv('fs_read_text', { path: path })); if (!d || d.format !== 'bl0kz-backup' || !d.state) throw new Error('Das ist keine bl0kz-Backup-Datei');
const cur = this.state; const st = Object.assign({}, d.state); st.seTok = cur.seTok || {}; st.extStore = cur.extStore || {};
const keepSec = (from, into) => { const o = Object.assign({}, into || {}); Object.keys(from || {}).forEach((k) => { if (this.backupSecret(k)) o[k] = from[k]; }); return o; };
st.val = keepSec(cur.val, st.val); const pk = Object.assign({}, st.pkeys || {}); Object.keys(cur.pkeys || {}).forEach((k) => { pk[k] = keepSec(cur.pkeys[k], pk[k]); }); st.pkeys = pk;
st.obsConns = (st.obsConns || []).map((o) => { const c = (cur.obsConns || []).find((x) => x.id === o.id); return Object.assign({}, o, { pass: c ? c.pass || '' : '' }); });
await this.backupNow(true, 'vorher');
if (typeof window !== 'undefined') window.__bl0kzNoSave = true;
await inv('save_state', { data: JSON.stringify({ bl0kz: 1, savedAt: new Date().toISOString(), uid: Math.max(this.uid || 0, d.uid || 0), state: st, secrets: { tw: this.tw || {}, twBot: this.twBot || {} } }) });
this.log('System', 'Backup wiederhergestellt: ' + path); location.reload(); }
catch (e) { if (typeof window !== 'undefined') window.__bl0kzNoSave = false; this.notify('Wiederherstellen fehlgeschlagen: ' + ((e && e.message) || e)); } }
updDoneGet(k, curVer) { const D = (this.state.updDone || {})[k]; if (!D || !D.tag) return null; if (Date.now() - (D.at || 0) > 7 * 86400000) return null; if (curVer && this.vcmp(curVer, D.tag) === 0) return null; return D; }
updDoneSet(k, tag) { if (!tag) return; this.setState((st) => ({ updDone: Object.assign({}, st.updDone, { [k]: { tag: String(tag).replace(/^v(?=\d)/i, ''), at: Date.now() } }) })); }
osId() { const o = typeof window !== 'undefined' && window.BL0KZ_OS; if (o) return o; const u = typeof navigator !== 'undefined' ? navigator.userAgent || '' : ''; return /Windows/i.test(u) ? 'windows' : /Mac OS|Macintosh/i.test(u) ? 'macos' : /Linux|X11/i.test(u) ? 'linux' : 'windows'; }
osName() { return { windows: 'Windows', linux: 'Linux', macos: 'macOS' }[this.osId()] || 'Windows'; }
async obsCfgDefault() { const inv = window.__TAURI__.core.invoke; try { const L = await inv('obs_config_dirs'); const f = (L || []).find((x) => x.exists) || (L || [])[0]; if (f) return f.path; } catch (e) {} return (await inv('env_appdata')) + '\\obs-studio'; }
obsUpVals(s, ver, og) { const UDu = this.updDoneGet('obs', ver); if (UDu) ver = UDu.tag; const U = s.obsUp; const od = this.obsDirLoad(); const os = this.osId(); const win = os === 'windows'; const root = (od && od.rootPath) || ''; const VS = s.obsVers || []; const newest = VS[0] || (og && og.v) || ''; const pick = s.obsUpPick || newest; const busy = !!(U && U.busy); const port = !!(od && od.portable);
const pct = !U ? 0 : U.ok ? 100 : U.err ? 0 : U.phase === 'download' ? (U.total ? U.done / U.total * (port ? 80 : 100) : 3) : U.phase === 'extract' ? 80 + (U.total ? U.done / U.total * 20 : 0) : 2;
const txt = !U ? '' : U.err ? U.err : U.ok ? (U.installer ? 'Der OBS-Installer wurde gestartet – klick dich dort durch („Weiter“ / „Installieren“). Danach OBS starten.' : 'OBS ' + (U.tag || '') + ' ist installiert (' + U.files + ' Dateien). Deine Einstellungen und Plugins sind geblieben, die alte Version liegt gesichert in ' + U.backup + '. OBS jetzt starten.') : U.phase === 'prep' ? 'Bereite vor …' : U.phase === 'download' ? (port ? 'Lade OBS ' + (U.tag || '') + ' von GitHub …' : 'Lade den OBS-Installer ' + (U.tag || '') + ' von GitHub …') : 'Tausche die OBS-Programmdateien aus …';
const cmp = ver && pick ? this.vcmp(pick, ver) : 1;
return { ouHasUpd: !UDu && !!(ver && newest && this.vcmp(ver, newest) < 0), ouInfoCol: UDu ? '#7fe3a3' : '#a49fcf', ouInfo: UDu ? 'Aktualisiert auf: ' + UDu.tag + (newest ? ' · neueste: ' + newest : '') + ' – beim nächsten OBS-Start wird die Version neu eingelesen' : ver ? 'Installiert: ' + ver + (newest ? ' · neueste: ' + newest : '') : 'Installierte Version noch unbekannt – OBS verbinden oder OBS-Ordner wählen',
ouNoDir: win && !root, ouReady: win && !!root, ouLinux: !win, ouOsName: this.osName(),
ouMode: port ? 'Portables OBS in ' + root + ' – bl0kz tauscht nur die Programmdateien aus. Einstellungen, Szenen und deine eigenen Plugins bleiben erhalten, die alte Version wird im OBS-Ordner gesichert.' : 'Installiertes OBS in ' + root + ' – bl0kz lädt den offiziellen OBS-Installer von GitHub und startet ihn. Einstellungen und Szenen bleiben erhalten.',
ouVerLoaded: VS.length > 0, ouVerNot: !VS.length, ouVersLabel: this._obsVBusy ? 'Lade …' : 'Versionen laden', ouLoadVers: () => this.obsVersLoad(), ouPick: pick, ouSetPick: (e) => this.setState({ obsUpPick: e.target.value }),
ouVers: VS.map((v) => ({ v: v, label: v + (v === ver ? ' (installiert)' : v === VS[0] ? ' (neueste)' : '') })),
ouBusy: busy, ouBtnLabel: busy ? 'Läuft …' : !pick ? 'Neueste installieren' : cmp < 0 ? 'Auf ' + pick + ' zurückgehen' : cmp === 0 ? pick + ' neu installieren' : 'Auf ' + pick + ' updaten', ouRun: () => this.obsUpRun(pick),
ouJob: !!U, ouBar: pct.toFixed(1) + '%', ouPct: U && U.err ? '' : Math.round(pct) + ' %', ouCol: U && U.err ? '#ff3b5c' : U && U.ok ? '#3ddc84' : 'var(--hl,#ff0082)', ouTxt: txt, ouTxtCol: U && U.err ? '#ff8fa6' : U && U.ok ? '#7fe3a3' : '#a49fcf',
ouCmds: [{ label: 'Flatpak', cmd: 'flatpak update com.obsproject.Studio' }, { label: 'Ubuntu (PPA)', cmd: 'sudo apt update && sudo apt install --only-upgrade obs-studio' }].map((c) => Object.assign(c, { copy: () => { this.copyText(c.cmd); this.notify('Befehl kopiert'); } })) }; }
async obsUpRun(tag) { const TA = typeof window !== 'undefined' && window.__TAURI__; const od = this.obsDirLoad(); const set = (o) => this.setState((st) => ({ obsUp: Object.assign({}, st.obsUp, o) }));
if (!TA || !TA.core) { this.notify('Das OBS-Update funktioniert nur in der App'); return; }
if (!od || !od.rootPath) { this.notify('Bitte erst oben den OBS-Ordner wählen'); return; }
if (this.state.obsUp && this.state.obsUp.busy) return;
this.setState({ obsUp: { busy: true, phase: 'prep', tag: tag || '' } });
try { const inv = TA.core.invoke;
if (Object.keys(this.obsW || {}).some((k) => this.obsW[k] && this.obsW[k].ok) || await inv('obs_running')) throw new Error('OBS läuft noch – bitte OBS schließen und nochmal klicken.');
const r = await fetch('https://api.github.com/repos/obsproject/obs-studio/releases/' + (tag ? 'tags/' + encodeURIComponent(tag) : 'latest'), { headers: { Accept: 'application/vnd.github+json' } });
if (r.status === 403 || r.status === 429) throw new Error('GitHub-Limit erreicht – bitte in einer Stunde nochmal versuchen.'); if (!r.ok) throw new Error('OBS ' + (tag || '') + ' wurde auf GitHub nicht gefunden.');
const rel = await r.json(); const A = rel.assets || [];
if (!this._obsUpUn) this._obsUpUn = await TA.event.listen('plugin-progress', (ev) => { const P = ev.payload || {}; if (P.id !== '__obsup') return; if (P.error) { set({ busy: false, err: P.error }); this.log('OBS', 'OBS-Update fehlgeschlagen: ' + P.error); return; } if (P.finished) { this.updDoneSet('obs', (this.state.obsUp || {}).tag); set({ busy: false, ok: true, files: P.files, backup: P.backup, installer: !!P.installer }); this.log('OBS', P.installer ? 'OBS-Installer ' + (this.state.obsUp || {}).tag + ' gestartet' : 'OBS auf ' + (this.state.obsUp || {}).tag + ' aktualisiert'); return; } set({ phase: P.phase, done: P.done, total: P.total }); });
set({ tag: rel.tag_name, phase: 'download', done: 0, total: 0 });
if (od.portable) { const z = A.find((a) => /-Windows(-x64)?\.zip$/i.test(a.name) && !/PDB|arm64/i.test(a.name)); if (!z) throw new Error('Für OBS ' + rel.tag_name + ' gibt es keine ZIP-Datei für Windows.');
const keep = ((this.sysLoad() || {}).plugins || []).map((p) => p.mod); await inv('obs_update_portable', { id: '__obsup', url: z.browser_download_url, root: od.rootPath, keep: keep }); }
else { const x = A.find((a) => /-Windows(-x64)?-Installer\.exe$/i.test(a.name)) || A.find((a) => /Windows.*\.exe$/i.test(a.name) && !/arm64/i.test(a.name)); if (!x) throw new Error('Für OBS ' + rel.tag_name + ' gibt es keinen Windows-Installer.');
await inv('obs_run_installer', { id: '__obsup', url: x.browser_download_url }); }
} catch (e) { const m = (e && e.message) || String(e); set({ busy: false, err: m }); this.log('OBS', 'OBS-Update fehlgeschlagen: ' + m); } }
async obsVersLoad() { if (this._obsVBusy) return; this._obsVBusy = true; this.setState({ ghTick: Date.now() }); try { const L = await this.ghReleases('obsproject/obs-studio'); const vs = L.filter((x) => !x.prerelease && (x.assets || []).some((a) => /-Windows(-x64)?\.zip$/i.test(a.name))).map((x) => x.tag_name); this.setState({ obsVers: vs }); } catch (e) { this.notify(e.message); } this._obsVBusy = false; this.setState({ ghTick: Date.now() }); }
zipWait(id, from, to, label) { const TA = window.__TAURI__; return new Promise(async (res, rej) => { this._zipW = this._zipW || {}; this._zipW[id] = { res: res, rej: rej, from: from, to: to, label: label };
if (!this._zipUn) this._zipUn = await TA.event.listen('plugin-progress', (ev) => { const P = ev.payload || {}; const W = (this._zipW || {})[P.id]; if (!W) return; if (P.error) { delete this._zipW[P.id]; W.rej(new Error(P.error)); return; } if (P.finished) { delete this._zipW[P.id]; W.res(P); return; } const f = P.phase === 'download' ? (P.total ? P.done / P.total * 0.85 : 0.05) : 0.85 + (P.total ? P.done / P.total * 0.15 : 0); const X = this.state.xfer; if (X && X.prog) this.xferSet({ prog: Object.assign({}, X.prog, { txt: W.label + (P.phase === 'download' ? ' wird geladen …' : ' wird entpackt …'), pct: W.from + (W.to - W.from) * f }) }); }); }); }
async obsCfgWrite(D, sel, cfg, toDir, prog, notes, ren) { const inv = window.__TAURI__.core.invoke;
prog('Schreibe Einstellungen …', 0);
const stamp = new Date().toISOString().slice(0, 19).replace(/[T:]/g, '-'); const bdir = (await inv('data_path')) + '\\obs-import-backups\\' + stamp;
const readT = async (path) => ((await inv('fs_exists', { path: path })) ? inv('fs_read_text', { path: path }) : null);
const userIniP = cfg + '\\user.ini'; const userTxt = await readT(userIniP); const userIni = this.ocfgIni(userTxt || '');
const curProfDir = !toDir && userIni.Basic && userIni.Basic.ProfileDir ? userIni.Basic.ProfileDir : '';
const profDir = curProfDir || (D.source && D.source.profileDir) || 'bl0kz'; const profName = (!toDir && userIni.Basic && userIni.Basic.Profile) || (D.source && D.source.profile) || profDir;
const absOf = (t) => { if (t === 'global.ini' || t === 'user.ini') return cfg + '\\' + t; if (/^profile\//.test(t)) return cfg + '\\basic\\profiles\\' + profDir + '\\' + t.slice(8).replace(/\//g, '\\'); if (/^sceneCollection\//.test(t)) return cfg + '\\basic\\scenes\\' + t.slice(16).replace(/\//g, '\\'); if (/^scenes\//.test(t)) return cfg + '\\basic\\scenes\\' + t.slice(7).replace(/\//g, '\\'); return cfg + '\\' + t.replace(/\//g, '\\'); };
const files = {}; const withSec = !!sel.secrets;
Object.keys(D.tabs || {}).forEach((tab) => { if (!sel[tab]) return; (D.tabs[tab].entries || []).forEach((e0) => { let e = e0; const mS = /^(scenes|sceneCollection)\/(.+)$/.exec(e.target); if (mS) { if (sel['sc:scenes/' + mS[2]] === false) return; const rn = ren && ren[mS[2]]; if (rn) e = Object.assign({}, e, { target: mS[1] + '/' + rn.file, data: e.kind === 'sceneFile' ? Object.assign({}, e.data, { name: rn.name }) : e.data }); } const k = e.target; const F = (files[k] = files[k] || { kind: e.kind, data: e.kind === 'ini' ? {} : {} }); if (e.kind === 'ini') Object.keys(e.data || {}).forEach((sec) => Object.keys(e.data[sec] || {}).forEach((key) => { if (!withSec && this.OCFG_SECRET.test(key)) return; (F.data[sec] = F.data[sec] || {})[key] = e.data[sec][key]; })); else Object.assign(F.data, withSec ? e.data : this.ocfgClean(e.data, false)); }); });
if (toDir || !curProfDir) { const U = (files['user.ini'] = files['user.ini'] || { kind: 'ini', data: {} }); U.data.Basic = Object.assign({}, U.data.Basic || {}, { Profile: profName, ProfileDir: profDir }); }
const keys = Object.keys(files); let nW = 0, nSkip = 0;
for (let i = 0; i < keys.length; i++) { const t = keys[i]; const F = files[t]; const abs = absOf(t); prog('Schreibe ' + t.replace(/^profile\//, 'Profil/') + ' …', 100 * i / Math.max(1, keys.length));
const old = await readT(abs); let out;
if (F.kind === 'ini') { const cur = this.ocfgIni(old || ''); Object.keys(F.data).forEach((sec) => { cur[sec] = Object.assign({}, cur[sec] || {}, F.data[sec]); }); out = Object.keys(cur).filter((sec) => sec !== '').map((sec) => '[' + sec + ']\r\n' + Object.keys(cur[sec]).map((k) => k + '=' + cur[sec][k]).join('\r\n')).join('\r\n\r\n') + '\r\n'; }
else if (F.kind === 'sceneFile') { out = JSON.stringify(F.data, null, 4); }
else if (F.kind === 'sceneCollectionKeys') { if (files['scenes/' + t.slice(16)]) continue; if (old == null) { nSkip++; continue; } let J; try { J = JSON.parse(old); } catch (x) { nSkip++; continue; } Object.assign(J, F.data); out = JSON.stringify(J, null, 4); }
else { let J = {}; if (old != null) { try { J = JSON.parse(old) || {}; } catch (x) { J = {}; } } Object.assign(J, F.data); out = JSON.stringify(J, null, 4); }
await inv('fs_write_text', { path: abs, content: out, backup: old != null ? bdir + '\\' + abs.slice(cfg.length + 1) : null }); nW++; }
if (nSkip) notes.push(nSkip + ' Szenensammlungs-Optionen übersprungen – die Szenensammlung selbst war nicht ausgewählt'); const nScW = keys.filter((k) => /^scenes\//.test(k)).length; if (nScW) notes.push(nScW + ' Szenensammlung(en) mit allen Szenen und Quellen übernommen – Bilder, Videos und Sounds müssen am gleichen Pfad liegen');
return { nW: nW, bdir: bdir, keys: keys }; }
async obsImportRun() { const X0 = this.state.xfer; const TA = typeof window !== 'undefined' && window.__TAURI__; if (!X0 || !X0.data) return;
if (!TA || !TA.core) { this.notify('Der OBS-Import funktioniert nur in der App'); return; }
const inv = TA.core.invoke; const D = X0.data; const sel = X0.sel || {}; const toDir = X0.obsTgt === 'folder'; const od = this.obsDirLoad(); const notes = [];
const prog = (txt, pct, extra) => this.xferSet({ busy: !(extra && (extra.done || extra.err)), prog: Object.assign({ txt: txt, pct: pct }, extra || {}) });
const fail = (m) => { prog(m, 0, { err: true }); this.log('OBS', 'OBS-Import fehlgeschlagen: ' + m); };
try {
let root = toDir ? String(X0.obsDir || '').trim().replace(/[\\/]+$/, '') : (od && od.rootPath) || '';
if (!root) { fail(toDir ? 'Bitte einen Zielordner wählen.' : 'Erst oben auf der Seite den OBS-Ordner wählen.'); return; }
if (Object.keys(this.obsW || {}).some((k) => this.obsW[k] && this.obsW[k].ok) && !toDir) { fail('OBS läuft noch (bl0kz ist verbunden) – bitte OBS schließen und nochmal auf Importieren klicken.'); return; }
prog('Prüfe, ob OBS geschlossen ist …', 2); if (await inv('obs_running')) { fail('OBS läuft noch – bitte OBS schließen und nochmal auf Importieren klicken.'); return; }
if (D.os && D.os !== this.osId()) notes.push('Der Export stammt von ' + ({ windows: 'Windows', linux: 'Linux', macos: 'macOS' }[D.os] || D.os) + ' – Dateipfade in Quellen (Bilder, Videos, Browser-Dateien) musst du in OBS evtl. neu wählen');
this._impCancel = false; const hasObs = await inv('fs_exists', { path: root + '\\bin\\64bit\\obs64.exe' }); let obsMajor = Number(String((toDir ? (X0.obsVer || D.obsVersion) : ((this.sysLoad() || {}).obsVer || D.obsVersion)) || '32').split('.')[0]) || 32; const portable = toDir || !!(od && od.portable);
const cfg = portable ? root + '\\config\\obs-studio' : await this.obsCfgDefault();
// 1) OBS selbst (nur eigener Ordner)
if (toDir && !hasObs && X0.obsDl !== false) { prog('Suche OBS ' + (D.obsVersion || '') + ' auf GitHub …', 4);
const gh = async (u) => { const r = await fetch('https://api.github.com/repos/obsproject/obs-studio/releases/' + u, { headers: { Accept: 'application/vnd.github+json' } }); return r.ok ? r.json() : null; };
const wantV = X0.obsVer || D.obsVersion || ''; let rel = wantV ? await gh('tags/' + encodeURIComponent(wantV)) : null; if (!rel) { rel = await gh('latest'); if (wantV) notes.push('OBS ' + wantV + ' nicht gefunden – neueste Version installiert'); }
const z = rel && (rel.assets || []).find((a) => /-Windows(-x64)?\.zip$/i.test(a.name) && !/PDB|arm64/i.test(a.name)); if (!z) { fail('Keine passende OBS-ZIP-Datei auf GitHub gefunden.'); return; }
const wait = this.zipWait('__obs', 5, 55, 'OBS ' + rel.tag_name); await inv('obs_install_zip', { id: '__obs', url: z.browser_download_url, root: root }); await wait; notes.push('OBS ' + rel.tag_name + ' portabel installiert'); obsMajor = Number(String(rel.tag_name).split('.')[0]) || obsMajor; }
else if (toDir && !hasObs) notes.push('Im Ordner ist noch kein OBS – bitte OBS (ZIP-Version) dort entpacken');
if (this._impCancel) { fail('Import abgebrochen'); return; }
if (toDir) await inv('fs_write_text', { path: root + '\\portable_mode.txt', content: '', backup: null });
// 2) Einstellungen schreiben
const Wc = await this.obsCfgWrite(D, sel, cfg, toDir, (t, p) => prog(t, 60 + p * 0.25), notes, null); const nW = Wc.nW, bdir = Wc.bdir, keys = Wc.keys;
if (this._impCancel) { fail('Import abgebrochen – Einstellungen sind geschrieben, Plugins nicht'); return; }
// 3) Plugins (nur eigener Ordner)
let nP = 0, nPf = 0; const plugs = (D.plugins || []).filter((x) => x.repo && !x.dead);
if (toDir && X0.obsPlug !== false && plugs.length && (await inv('fs_exists', { path: root + '\\obs-plugins' }))) {
for (let i = 0; i < plugs.length; i++) { const pl = plugs[i]; const from = 86 + 13 * i / plugs.length, to = 86 + 13 * (i + 1) / plugs.length; prog('Plugin ' + pl.name + ' …', from);
try { if (this._impCancel) break; const Z = await this.plugZipFor(pl, pl.ver, obsMajor); if (!Z) { nPf++; notes.push(pl.name + ': keine passende ZIP-Datei – bitte über ' + (pl.vendorUrl || 'die Hersteller-Seite') + ' installieren'); this.log('OBS', 'Plugin ' + pl.name + ': keine ZIP gefunden', this._plugWhy || ''); continue; }
const id = '__p' + i; const wait = this.zipWait(id, from, to, 'Plugin ' + pl.name + ' ' + (Z.tag || '')); await inv('plugin_install', { id: id, url: Z.url, root: root, modName: pl.mod }); await wait; nP++; if (Z.forum) notes.push(pl.name + ': von obsproject.com geladen'); } catch (x) { nPf++; notes.push(pl.name + ': ' + (x.message || x)); } } }
const sum = 'Fertig: ' + nW + ' Einstellungsdateien geschrieben' + (nP ? ', ' + nP + ' Plugins installiert' : '') + ' → ' + (toDir ? root : cfg) + (notes.length ? '\n' + notes.join('\n') : '');
prog(sum, 100, { done: true }); this.log('OBS', 'OBS-Import: ' + sum.replace(/\n/g, ' · '), JSON.stringify({ ziel: cfg, sicherung: bdir, dateien: keys }, null, 2)); this.notify('OBS-Import fertig');
} catch (e) { fail(String(e && e.message || e)); } }
async plugVersions(repo) { if (!repo || this._plugVBusy) return; this._plugVBusy = repo; this.setState({ ghTick: Date.now() }); try { const r = await fetch('https://api.github.com/repos/' + repo + '/releases?per_page=20', { headers: { Accept: 'application/vnd.github+json' } }); if (!r.ok) throw new Error(r.status === 403 ? 'GitHub-Limit erreicht – in einer Stunde erneut versuchen' : 'HTTP ' + r.status); const L = await r.json();
const list = (L || []).filter((x) => !x.draft).map((x) => { const z = this.plugAsset(x); const d = x.published_at ? new Date(x.published_at).toLocaleDateString('de-DE') : ''; return { tag: x.tag_name, label: (x.tag_name || '') + (d ? ' · ' + d : '') + (x.prerelease ? ' · Vorabversion' : '') + (z ? '' : ' · nur Installer'), zip: z ? z.browser_download_url : '' }; });
if (!list.length) throw new Error('keine Versionen auf GitHub'); this.setState((st) => ({ plugVers: Object.assign({}, st.plugVers, { [repo]: list }), plugPick: Object.assign({}, st.plugPick, { [repo]: list[0].tag }) })); }
catch (e) { this.notify('Versionen konnten nicht geladen werden: ' + e.message); } this._plugVBusy = null; this.setState({ ghTick: Date.now() }); }
async plugInstall(p, tag) { const TA = typeof window !== 'undefined' && window.__TAURI__; const od = this.obsDirLoad(); const setJ = (o) => this.setState((st) => ({ plugJob: Object.assign({}, st.plugJob, { [p.mod]: o }) }));
if (!TA || !TA.core) { this.openUrl('https://github.com/' + p.repo + '/releases'); return; }
if (!od || !od.rootPath) { this.notify('Bitte erst oben den OBS-Ordner wählen'); return; }
if (Object.keys(this.obsW || {}).some((k) => this.obsW[k] && this.obsW[k].ok)) { setJ({ err: 'OBS läuft noch (bl0kz ist verbunden) – bitte OBS erst schließen, dann nochmal klicken.' }); return; }
setJ({ phase: 'prep', tag: tag });
try { if (await TA.core.invoke('obs_running')) { setJ({ err: 'OBS läuft noch – bitte OBS erst schließen, dann nochmal klicken.' }); return; }
const Z = await this.plugZipFor(p, tag, Number(String((this.sysLoad() || {}).obsVer || '32').split('.')[0]));
if (!Z) { setJ({ err: 'Für diese Version gibt es keine ZIP-Datei für Windows (nur einen Installer) – bitte über „Download-Seite“ installieren.' }); return; } const rel = { tag_name: Z.tag }; const z = { name: Z.name, browser_download_url: Z.url, size: 0 };
if (!this._plugUn) this._plugUn = await TA.event.listen('plugin-progress', (ev) => { const P = ev.payload || {}; const id = P.id; if (!id) return; const cur = (this.state.plugJob || {})[id] || {};
if (P.error) { this.setState((st) => ({ plugJob: Object.assign({}, st.plugJob, { [id]: { err: P.error } }) })); this.log('OBS', 'Plugin-Installation fehlgeschlagen (' + id + '): ' + P.error); return; }
if (P.finished) { this.updDoneSet('plug:' + id, cur.tag); this.setState((st) => ({ plugJob: Object.assign({}, st.plugJob, { [id]: { ok: true, files: P.files, backup: P.backup, tag: cur.tag } }) })); this.log('OBS', 'Plugin ' + id + ' ' + (cur.tag || '') + ' installiert – ' + P.files + ' Dateien, Sicherung: ' + P.backup); if (this.obsDirRescan) setTimeout(() => this.obsDirRescan(), 300); return; }
this.setState((st) => ({ plugJob: Object.assign({}, st.plugJob, { [id]: Object.assign({}, cur, { phase: P.phase, done: P.done, total: P.total }) }) })); });
setJ({ phase: 'download', tag: rel.tag_name || tag, done: 0, total: z.size || 0 }); this.log('OBS', 'Installiere ' + p.name + ' ' + (rel.tag_name || '') + ' aus ' + z.name);
await TA.core.invoke('plugin_install', { id: p.mod, url: z.browser_download_url, root: od.rootPath, modName: p.mod }); }
catch (e) { setJ({ err: String(e && e.message || e) }); } }
async plugCheckAll(force) { const S = this.sysLoad(); const R = ['obsproject/obs-studio'].concat(((S && S.plugins) || []).map((p) => p.repo).filter(Boolean)); const U = R.filter((r, i) => R.indexOf(r) === i); this._plugChecking = true; this.setState({ ghTick: Date.now() }); for (const r of U) await this.ghCheck(r, force); this._plugChecking = false; this.setState({ ghTick: Date.now() }); if (force) this.log('OBS', 'Update-Prüfung abgeschlossen (' + U.length + ' Einträge)'); }
sysLoad() { if (this._sys === undefined) { try { this._sys = JSON.parse(localStorage.getItem('bl0kz.sys') || 'null'); } catch (e) { this._sys = null; } } return this._sys; }
sysSave(r) { if (!r || !r.sys) return; this._sys = Object.assign({ at: r.title }, r.sys); try { localStorage.setItem('bl0kz.sys', JSON.stringify(this._sys)); } catch (e) {} if (this.obsDirLoad()) this.obsDirMerge(); else this.plugCheckAll(false); }
async obsMeta(id) { const c = this.obsW && this.obsW[id]; if (!c || !c.ok) return; const t = async (r) => { try { return await c.req(r); } catch (e) { return null; } }; const m = {};
const v = await t('GetVersion'); if (v) { m.ver = v.obsVersion; m.ws = v.obsWebSocketVersion; m.plat = v.platformDescription || ''; }
const vs = await t('GetVideoSettings'); if (vs) { m.base = vs.baseWidth + '×' + vs.baseHeight; m.out = vs.outputWidth + '×' + vs.outputHeight; m.fps = Math.round(vs.fpsNumerator / (vs.fpsDenominator || 1) * 100) / 100; }
const sc = await t('GetSceneCollectionList'); if (sc) m.coll = sc.currentSceneCollectionName; const pr = await t('GetProfileList'); if (pr) m.prof = pr.currentProfileName;
this.obsSet(id, { meta: m }); this.ghCheck('obsproject/obs-studio'); }
sysVals(s) { const SY = this.sysLoad(); const G = this.ghGet(); const pc = SY && SY.pc;
const ids = (s.obsConns || []).map((o) => o.id); const cid = (this.perf && this.perf.pollId) || ids.find((i) => this.obsW && this.obsW[i] && this.obsW[i].ok) || ids[0]; const L = (cid && s.obsLive && s.obsLive[cid]) || {}; const M = L.meta || {}; const con = !!(cid && this.obsW && this.obsW[cid] && this.obsW[cid].ok);
const og = G['obsproject/obs-studio']; const ver = M.ver || (SY && SY.obsVer) || ''; const fc = L.fCounts ? Object.keys(L.fCounts).reduce((a, k) => a + (L.fCounts[k] || 0), 0) : null; const de = (n) => String(n).replace('.', ',');
const tiles = []; const vt = { label: 'OBS-Version', val: ver || '–' }; const UDo = this.updDoneGet('obs', ver);
if (ver && og && og.v) { if (this.vcmp(ver, og.v) < 0) { vt.actLabel = 'Update verfügbar →'; vt.act = () => { const el = typeof document !== 'undefined' && document.getElementById('obs-update'); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }; } else { vt.sub = 'Aktuell'; vt.subCol = '#3ddc84'; } } else if (ver) vt.sub = M.ver ? 'WebSocket ' + (M.ws || '') : 'aus dem OBS-Log';
if (UDo) { vt.val = UDo.tag; vt.act = null; vt.actLabel = ''; vt.sub = 'Aktualisiert auf ' + UDo.tag + ' – OBS neu starten'; vt.subCol = '#3ddc84'; }
tiles.push(vt);
tiles.push({ label: 'Szenen', val: con ? String((L.scenes || []).length) : '–' });
tiles.push({ label: 'Quellen', val: con ? String((L.inputs || []).length) : '–' });
tiles.push({ label: 'Filter', val: con ? (fc == null ? '…' : String(fc)) : '–', sub: L.fCounting ? 'wird gezählt …' : '' });
tiles.push({ label: 'Leinwand', val: M.base || '–', sub: M.base ? 'Ausgabe ' + M.out + ' · ' + de(M.fps) + ' FPS' : '' });
tiles.push({ label: 'Szenensammlung', val: M.coll || '–', sub: M.prof ? 'Profil: ' + M.prof : '' });
const ovTiles = tiles.map((t) => Object.assign({ sub: '', subCol: '#a49fcf', link: '', linkLabel: '', act: null, actLabel: '' }, t)).map((t) => Object.assign(t, { hasSub: !!t.sub, hasLink: !!t.link, hasAct: !!t.act }));
const OU = this.obsUpVals(s, ver, og);
const rows = []; if (pc) { if (pc.cpu) rows.push({ label: 'Prozessor', val: pc.cpu, sub: [pc.cores && pc.cores + ' Kerne / ' + pc.threads + ' Threads', pc.mhz && de((pc.mhz / 1000).toFixed(1)) + ' GHz'].filter(Boolean).join(' · ') });
(pc.gpus || []).forEach((gp) => { const d = /^\d+\.\d+\.\d+\.\d+$/.test(gp.drv || '') ? this.gpuDrv(gp.name, gp.drv) : null; rows.push({ label: 'Grafikkarte' + (pc.gpus.length > 1 && gp.name === pc.used ? ' (OBS)' : ''), val: gp.name, sub: [gp.vram && de(gp.vram) + ' GB VRAM', gp.hags && 'HAGS ' + (/enabled|on|true/i.test(gp.hags) ? 'an' : 'aus')].filter(Boolean).join(' · ') });
if (d) { const st = { ok: ['Aktuell', '#3ddc84'], upd: ['Update verfügbar', '#ffb86b'], old: ['Deutlich veraltet', '#ff6b86'], check: ['Selbst prüfen', '#6aa8ff'] }[d.state]; rows.push({ label: 'Grafiktreiber' + (pc.gpus.length > 1 ? ' · ' + gp.name.replace(/^(NVIDIA|AMD|Intel\(R\)) /, '') : ''), val: d.mine + (d.mine !== gp.drv ? ' (' + gp.drv + ')' : ''), sub: d.latest ? 'Neueste: ' + d.latest : 'Version mit dem Hersteller-Tool vergleichen', chip: st[0], chipCol: st[1], link: d.state === 'ok' ? '' : d.url, linkLabel: 'Treiber-Download ↗' }); } });
if (pc.ram) rows.push({ label: 'Arbeitsspeicher', val: pc.ram + ' GB' });
if (pc.os) rows.push({ label: 'Betriebssystem', val: pc.os });
(pc.mons || []).forEach((mo, i) => rows.push({ label: 'Monitor ' + (i + 1), val: mo.w + '×' + mo.h + ' · ' + mo.hz + ' Hz', sub: mo.name })); }
const pcRows = rows.map((r) => Object.assign({ sub: '', chip: '', chipCol: '', link: '', linkLabel: '' }, r)).map((r) => Object.assign(r, { hasSub: !!r.sub, hasChip: !!r.chip, hasLink: !!r.link }));
const PL = ((SY && SY.plugins) || []).map((p) => { const e = p.repo ? G[p.repo] : null; let st = 'Nicht geprüft', col = '#8d87c0', link = p.dl || (p.repo ? 'https://github.com/' + p.repo + '/releases' : ''), rank = 3;
if (p.dead) { st = 'Eingestellt'; col = '#ff6b86'; rank = 1; }
else if (!p.repo) st = p.dl ? 'Update über Hersteller' : 'Keine Update-Prüfung';
else if (this._ghBusy && this._ghBusy[p.repo]) st = 'Prüfe …';
else if (e && e.v) { link = e.url || link; if (!p.ver) { st = 'Neueste: ' + e.v; col = '#6aa8ff'; rank = 2; } else if (this.vcmp(p.ver, e.v) < 0) { st = 'Update: ' + e.v; col = '#ffb86b'; rank = 0; } else { st = 'Aktuell'; col = '#3ddc84'; rank = 4; } }
else if (e && e.none) st = 'Keine Releases auf GitHub';
else if (e && e.err) { st = 'Prüfung fehlgeschlagen'; col = '#ff6b86'; }
if (p.notLoaded) { st = 'Nicht geladen' + (rank === 0 ? ' · ' + st : ''); col = rank === 0 ? '#ffb86b' : '#ff6b86'; rank = Math.min(rank, 1); }
const UD = this.updDoneGet('plug:' + p.mod, p.ver); if (UD) { st = 'OBS neu starten'; col = '#3ddc84'; rank = 3; }
const TAp = typeof window !== 'undefined' && window.__TAURI__; const odP = this.obsDirLoad(); const J = (s.plugJob || {})[p.mod]; const VS = p.repo ? (s.plugVers || {})[p.repo] : null; const pick = p.repo ? ((s.plugPick || {})[p.repo] || (VS && VS[0] ? VS[0].tag : '')) : ''; const busy = !!(J && (J.phase === 'prep' || J.phase === 'download' || J.phase === 'extract')); const jPct = J ? (J.phase === 'download' ? (J.total ? J.done / J.total * 90 : 5) : J.phase === 'extract' ? 90 + (J.total ? J.done / J.total * 10 : 0) : J.ok ? 100 : J.phase === 'prep' ? 2 : 0) : 0;
const inst = { canInst: !!(TAp && p.repo && !p.dead && odP && odP.rootPath), verLoaded: !!(VS && VS.length), verNotLoaded: !(VS && VS.length), vers: (VS || []).map((x) => ({ tag: x.tag, label: x.label })), pick: pick, setPick: (e) => { const v = e.target.value; this.setState((st) => ({ plugPick: Object.assign({}, st.plugPick, { [p.repo]: v }) })); }, versLabel: this._plugVBusy === p.repo ? 'Lade …' : 'Versionen', loadVers: () => this.plugVersions(p.repo), instPick: () => { if (!busy) this.plugInstall(p, pick); }, hasUpdBtn: ((rank === 0 || !p.ver) && !this.updDoneGet('plug:' + p.mod, p.ver)) || !!(VS && VS.length), updBtnLabel: busy ? 'Läuft …' : (rank === 0 || (VS && VS.length)) ? 'Update laden' : 'Neueste installieren', instRun: () => { if (!busy) this.plugInstall(p, VS && VS.length ? pick : ''); }, jobOn: !!J, jobBar: jPct.toFixed(1) + '%', jobPct: J && J.err ? '' : Math.round(jPct) + ' %', jobCol: J && J.err ? '#ff3b5c' : J && J.ok ? '#3ddc84' : 'var(--hl,#ff0082)', jobTxt: !J ? '' : J.err ? J.err : J.ok ? 'Installiert (' + J.files + ' Dateien) – alte Dateien gesichert. OBS jetzt starten.' : J.phase === 'prep' ? 'Bereite vor …' : J.phase === 'download' ? 'Lade ' + (J.tag || '') + ' von GitHub …' : 'Entpacke in den OBS-Ordner …', jobTxtCol: J && J.err ? '#ff8fa6' : J && J.ok ? '#7fe3a3' : '#a49fcf' };
return { ...inst, name: p.name, desc: (p.desc || 'Nicht in der bl0kz-Datenbank – keine Beschreibung vorhanden.') + (p.notLoaded ? ' ⚠ Liegt im Plugin-Ordner, wurde beim letzten OBS-Start aber nicht geladen – meist passt die Plugin-Version nicht zu deiner OBS-Version.' : ''), mod: p.mod, ver: UD ? UD.tag : (p.ver || 'unbekannt'), verLbl: UD ? 'Aktualisiert auf:' : 'Installiert:', verLblCol: UD ? '#7fe3a3' : '#a49fcf', verCol: UD ? '#3ddc84' : '#fff', state: st, col: col, link: link, hasLink: !!link, linkLabel: rank === 0 ? 'Update laden ↗' : 'Download-Seite ↗', rank: rank, hasUpd: rank === 0 }; }).sort((a, b) => a.rank - b.rank || a.name.localeCompare(b.name, 'de'));
const nUpd = PL.filter((p) => p.hasUpd).length; const ghErr = Object.keys(G).some((k) => G[k].err && G[k].errAt > Date.now() - 120000);
return { ...OU, ovTiles: ovTiles, ovInfo: con ? 'Live aus OBS' + (L.at ? ' · ' + L.at : '') : 'OBS nicht verbunden' + (SY ? ' – Version aus dem letzten Log' : ''), pcHas: pcRows.length > 0, pcNone: !pcRows.length, pcRows: pcRows, pcInfo: SY && SY.at ? 'aus dem OBS-Log vom ' + SY.at : '',
plugHas: PL.length > 0, plugNone: !PL.length, plugList: PL, plugFoldOn: PL.length > 3, plugFoldAttr: PL.length > 3 ? 'true' : 'false', plugOpen: s.plugOpen ? 'true' : 'false', plugFoldRot: s.plugOpen ? '180deg' : '0deg', plugFoldLbl: s.plugOpen ? 'Weniger anzeigen' : 'Alle ' + PL.length + ' Plugins anzeigen', plugFoldFlip: () => this.setState({ plugOpen: !this.state.plugOpen }), plugInfo: PL.length ? PL.length + ' Plugins installiert' + (nUpd ? ' · ' + nUpd + ' Update' + (nUpd > 1 ? 's' : '') + ' verfügbar' : '') + (SY && SY.at ? ' · laut OBS-Log vom ' + SY.at : '') + (ghErr ? ' · GitHub gerade nicht erreichbar' : '') : 'Noch kein OBS-Log eingelesen', plugCheckLabel: this._plugChecking ? 'Prüfe …' : 'Auf Updates prüfen', plugCheck: () => { if (!this._plugChecking) this.plugCheckAll(true); }, plugHasCore: !!(SY && SY.core && SY.core.length), plugCoreLabel: (SY && SY.core ? SY.core.length : 0) + ' in OBS enthaltene Module anzeigen', plugCore: SY && SY.core ? SY.core.join(' · ') : '' }; }
obsCoreList() { return ['aja', 'aja-output-ui', 'coreaudio-encoder', 'decklink', 'decklink-captions', 'decklink-output-ui', 'enc-amf', 'frontend-tools', 'image-source', 'obs-browser', 'obs-ffmpeg', 'obs-filters', 'obs-libfdk', 'obs-nvenc', 'obs-outputs', 'obs-qsv11', 'obs-text', 'obs-transitions', 'obs-vst', 'obs-webrtc', 'obs-websocket', 'obs-x264', 'rtmp-services', 'text-freetype2', 'vlc-video', 'win-capture', 'win-dshow', 'win-wasapi', 'win-mf', 'nv-filters', 'obs-vst3', 'mac-capture', 'mac-avcapture', 'mac-syphon', 'mac-videotoolbox', 'mac-virtualcam', 'linux-capture', 'linux-pulseaudio', 'linux-alsa', 'linux-v4l2', 'linux-pipewire', 'linux-jack', 'obs-linuxbrowser', 'sndio', 'oss-audio', 'obs-qsv', 'obs-virtualcam-module', 'decklink-output', 'obs-websocket-compat', 'win-airplay', 'obs-text-pango', 'obs-libfdk', 'mac-sck', 'obs-nvenc-test', 'obs-amf-test', 'obs-qsv-test', 'aja-output-ui', 'obs-vst3', 'win-dshow-virtualcam', 'obs-virtualcam']; }
peVersion(buf) { try { const u = new Uint8Array(buf); const dv = new DataView(buf); for (let i = 0; i + 16 < u.length; i += 4) { if (u[i] === 0xBD && u[i + 1] === 0x04 && u[i + 2] === 0xEF && u[i + 3] === 0xFE) { const ms = dv.getUint32(i + 8, true), ls = dv.getUint32(i + 12, true); const v = [ms >>> 16, ms & 0xffff, ls >>> 16, ls & 0xffff]; if (v.every((x) => x === 0)) return ''; while (v.length > 3 && v[v.length - 1] === 0) v.pop(); return v.join('.'); } } } catch (e) {} return ''; }
plugMake(md, ver) { const n = this.plugNorm(md); const c = this.plugCat().find((x) => this.plugNorm(x.mod) === n || x.log.some((y) => this.plugNorm(y) === n)) || null; return { mod: md, name: c ? c.name : md, desc: c ? c.desc : '', repo: c ? c.repo : '', dl: c ? c.dl : '', dead: c ? c.dead : false, ver: ver || '' }; }
async obsFindAppdata() { /* Desktop-App (Tauri): %APPDATA%\obs-studio selbst lesen. Im Browser gibt es keinen Zugriff → null */ try { const T = window.__TAURI__; if (!T || !T.fs || !T.path) return null; const base = await T.path.join(await T.path.appDataDir(), '..', 'obs-studio'); if (!(await T.fs.exists(base))) return []; const out = []; const walk = async (dir, relp) => { for (const e of await T.fs.readDir(dir)) { const full = await T.path.join(dir, e.name); const r = relp + '/' + e.name; if (e.isDirectory) { if (/^(crashes|updates|plugin_manager)$/i.test(e.name)) continue; await walk(full, r); } else out.push({ name: e.name, size: 0, webkitRelativePath: 'obs-studio' + r, text: () => T.fs.readTextFile(full), arrayBuffer: async () => (await T.fs.readFile(full)).buffer }); } }; await walk(base, ''); return out; } catch (e) { return null; } }
pickPath(kind, cb) { try { const D = window.__TAURI__ && window.__TAURI__.dialog; if (D && D.open) { D.open({ directory: kind === 'folder', multiple: false }).then((r) => { if (r) cb(String(r)); }); return; }
const inp = document.createElement('input'); inp.type = 'file'; if (kind === 'folder') { inp.webkitdirectory = true; inp.setAttribute('webkitdirectory', ''); } inp.style.display = 'none';
inp.onchange = () => { const f = (inp.files || [])[0]; try { inp.remove(); } catch (e) {} if (!f) return; const name = kind === 'folder' ? String(f.webkitRelativePath || f.name).split('/')[0] : f.name; cb(name); this.notify(kind === 'folder' ? 'Ordner „' + name + '“ gewählt – den vollen Pfad setzt erst die Desktop-App' : 'Datei „' + name + '“ gewählt'); };
(document.body || document.documentElement).appendChild(inp); inp.click(); } catch (e) { this.notify('Auswahl nicht möglich: ' + e.message); } }
browseOf(f) { if (f.browse) return f.browse; if (f.type !== 'text') return ''; if (f.key === 'file') return 'file'; if (f.key === 'path') return f.label === 'Ordner' ? 'folder' : f.label === 'Speicherort' ? (/download/i.test(f.de || '') ? 'folder' : 'file') : f.label === 'Dateipfad' ? 'file' : ''; return ''; }
PROF_KEYS = ['elKey', 'gmKey', 'elModel', 'elVoice', 'gmModel', 'gmDayLimit', 'mediaFolder'];
profKeySync() { const s = this.state; const cur = s.activePid; const prev = this._kp; if (prev === cur) return; this._kp = cur; if (prev === undefined) return;
setTimeout(() => this.setState((st) => { const pk = Object.assign({}, st.pkeys || {}); const K = this.PROF_KEYS; if (prev && st.profiles.some((x) => x.id === prev)) { const o = {}; K.forEach((k) => { o[k] = st.val[k] || ''; }); pk[prev] = o; } const nx = pk[cur] || {}; const val = Object.assign({}, st.val); K.forEach((k) => { val[k] = nx[k] || ''; }); return { pkeys: pk, val: val, elData: null, gmData: null }; }), 0);
if (prev) this.log('System', 'Profil gewechselt – API-Schlüssel und Extension-Einstellungen des neuen Profils geladen'); }
XKEY_ABC = '123456789ABCDEFGHJKLMN';
xkeyNew() { const A = this.XKEY_ABC; const out = []; const buf = new Uint8Array(64); while (out.length < 21) { crypto.getRandomValues(buf); for (let i = 0; i < buf.length && out.length < 21; i++) { if (buf[i] < 242) out.push(A[buf[i] % 22]); } } const s = out.join(''); return s.slice(0, 6) + '-' + s.slice(6, 9) + '-' + s.slice(9, 12) + '-' + s.slice(12, 15) + '-' + s.slice(15, 21); }
keySegs(ctx, tag, init, submitFn) { const G = [6, 3, 3, 3, 6]; if (!this._ks) this._ks = {}; const C = this._ks[ctx] && this._ks[ctx].tag === tag ? this._ks[ctx] : (this._ks[ctx] = { tag: tag, v: String(init || '') }); const parse = (v) => { const t = String(v || ''); const parts = t.split('-'); if (parts.length === 5) return parts.map((x, i) => this.xkeyNorm(x).slice(0, G[i])); const n = this.xkeyNorm(t); let o = 0; return G.map((g) => { const r = n.slice(o, o + g); o += g; return r; }); }; const id = (i) => 'ks-' + ctx + '-' + i; const dots = (n, v) => ' '.repeat(v.length) + '•'.repeat(Math.max(0, n - v.length)); const sync = (S) => { C.v = S.join('-'); for (let k = 0; k < 5; k++) { const el = document.getElementById(id(k)); if (el && el.value !== S[k]) el.value = S[k]; const d = document.getElementById(id(k) + '-d'); if (d) d.textContent = dots(G[k], S[k]); } const c = document.getElementById('ks-' + ctx + '-cnt'); if (c) c.textContent = S.join('').length + ' / 21'; }; const focus = (k, pos) => { const el = document.getElementById(id(k)); if (!el) return; el.focus(); try { const L = el.value.length; const p = pos == null ? L : Math.min(pos, L); el.setSelectionRange(p, p); } catch (e) {} }; const fill = (from, txt, wipe) => { const S = parse(C.v); let raw = this.xkeyNorm(txt); let i = from; S[i] = ''; if (wipe) for (let k = from; k < 5; k++) S[k] = ''; while (raw.length && i < 5) { const take = raw.slice(0, G[i] - S[i].length); S[i] = S[i] + take; raw = raw.slice(take.length); if (S[i].length >= G[i] && raw.length) { if (i >= 4) break; i++; } } sync(S); return { i: i, full: S[i].length >= G[i] }; }; const segs = parse(C.v); return { list: segs.map((v, i) => ({ id: id(i), did: id(i) + '-d', v: v, n: G[i], dots: dots(G[i], v), w: 'calc(' + (G[i] * 1.3 - 0.3).toFixed(2) + 'ch + 2px)', dash: i > 0, set: (e) => { const el = e.target; const before = el.value; const r = fill(i, before); if (r.full && r.i < 4) focus(r.i + 1, 0); else if (r.i !== i) focus(r.i); }, paste: (e) => { const t = (e.clipboardData && e.clipboardData.getData('text')) || ''; if (!t) return; e.preventDefault(); const n = this.xkeyNorm(t); const r = fill(n.length >= 21 ? 0 : i, n.length >= 21 ? n.slice(0, 21) : n, true); focus(r.full && r.i < 4 ? r.i + 1 : r.i); }, key: (e) => { const el = e.target; const at = el.selectionStart, L = el.value.length; if (e.key === 'Enter') { e.preventDefault(); submitFn(C.v); return; } const S = parse(C.v); if (e.key && e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey && at === L && el.selectionEnd === L && L >= G[i] && i < 4 && this.xkeyNorm(e.key)) { e.preventDefault(); fill(i + 1, e.key + S[i + 1]); focus(i + 1, 1); return; } if (e.key === 'Backspace' && at === 0 && el.selectionEnd === 0 && i > 0) { e.preventDefault(); S[i - 1] = S[i - 1].slice(0, -1); sync(S); focus(i - 1); return; } if (e.key === 'ArrowLeft' && at === 0 && i > 0) { e.preventDefault(); focus(i - 1); return; } if (e.key === 'ArrowRight' && at === L && i < 4) { e.preventDefault(); focus(i + 1, 0); } } })), count: segs.join('').length + ' / 21', cntId: 'ks-' + ctx + '-cnt', get: () => C.v }; }
xkeyNorm(k) { const s = String(k || '').toUpperCase().replace(/I/g, '1').replace(/[^123456789ABCDEFGHJKLMN]/g, ''); return s; }
xkeyFmt(k) { const s = this.xkeyNorm(k).slice(0, 21); const g = [6, 3, 3, 3, 6]; const out = []; let i = 0; g.forEach((n) => { if (i < s.length) out.push(s.slice(i, i + n)); i += n; }); return out.join('-'); }
xb64(u8) { let s = ''; const b = new Uint8Array(u8); for (let i = 0; i < b.length; i += 32768) s += String.fromCharCode.apply(null, b.subarray(i, i + 32768)); return btoa(s); }
xunb64(s) { const bin = atob(String(s || '')); const u = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i); return u; }
async xderive(keyStr, salt, iter) { const raw = new TextEncoder().encode('bl0kz:' + this.xkeyNorm(keyStr)); const base = await crypto.subtle.importKey('raw', raw, 'PBKDF2', false, ['deriveKey']); return crypto.subtle.deriveKey({ name: 'PBKDF2', salt: salt, iterations: iter, hash: 'SHA-256' }, base, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']); }
async xpack(type, payload, keyStr) { const file = { bl0kz: 1, type: type, created: new Date().toISOString(), enc: null, payload: payload };
if (!keyStr) return JSON.stringify(file, null, 1);
const salt = crypto.getRandomValues(new Uint8Array(16)), iv = crypto.getRandomValues(new Uint8Array(12)), iter = 310000; const k = await this.xderive(keyStr, salt, iter);
const ct = await crypto.subtle.encrypt({ name: 'AES-GCM', iv: iv }, k, new TextEncoder().encode(JSON.stringify(payload)));
file.enc = { alg: 'AES-256-GCM', kdf: 'PBKDF2-SHA256', iter: iter, salt: this.xb64(salt), iv: this.xb64(iv) }; file.payload = this.xb64(new Uint8Array(ct)); return JSON.stringify(file); }
gpuRows(row, A) { const TA = typeof window !== 'undefined' && window.__TAURI__; if (!TA || !TA.core) return [];
if (this._gpuMode == null) { this._gpuMode = ''; TA.core.invoke('gpu_mode_get').then((m) => { this._gpuMode = m || 'auto'; this._gpuBoot = this._gpuBoot || this._gpuMode; this.forceUpdate(); }).catch(() => { this._gpuMode = 'auto'; }); }
const M = [['auto', 'Automatisch (empfohlen)'], ['force', 'Immer an – auch wenn Windows die Grafikkarte sperrt'], ['off', 'Aus – nur der Prozessor zeichnet']]; const cur = M.find((x) => x[0] === (this._gpuMode || 'auto')) || M[0];
const out = [row({ isSelect: true, label: 'Grafikbeschleunigung', desc: 'Die Oberfläche von bl0kz wird über die Grafikkarte gezeichnet. „Immer an“ hilft, wenn im Debug-Log „OHNE Grafikbeschleunigung“ steht. „Aus“ nur, wenn es Bildfehler oder Abstürze gibt. Gilt nach einem Neustart von bl0kz.' + (window.BL0KZ_GPU ? ' Gerade: ' + window.BL0KZ_GPU : ''), options: M.map((x) => x[1]), value: cur[1], set: (e) => { const m = (M.find((x) => x[1] === e.target.value) || M[0])[0]; TA.core.invoke('gpu_mode_set', { mode: m }).then(() => { this._gpuMode = m; this.forceUpdate(); this.notify('Gespeichert – gilt nach dem Neustart von bl0kz'); }).catch((x) => this.notify('Konnte nicht gespeichert werden: ' + x)); } })];
if (this._gpuBoot && this._gpuMode && this._gpuMode !== this._gpuBoot) out.push(A('Neustart nötig', 'Die neue Einstellung für die Grafikbeschleunigung gilt erst nach einem Neustart.', 'bl0kz neu starten', '', 'primary', () => { try { window.bl0kz && window.bl0kz.save && window.bl0kz.save(); } catch (e) {} setTimeout(() => TA.core.invoke('app_restart').catch(() => {}), 600); }));
return out; }
fileWhat(text) { const t = String(text || ''); if (/^PK\u0003\u0004/.test(t.slice(0, 4))) return 'obs'; let f; try { f = JSON.parse(t.replace(/^﻿/, '')); } catch (e) { return 'unknown'; } if (!f || typeof f !== 'object') return 'unknown';
if (f.bl0kz && (f.type === 'profile' || f.type === 'obs' || f.type === 'deck')) return f.type; if (f.format === 'bl0kz-profile' || f.format === 'streamtool-profile') return 'profile'; if (f.format === 'bl0kz-obs-settings') return 'obs'; if (f.format === 'bl0kz-backup') return 'backup'; if (f.format === 'bl0k') return 'ext'; if (f.format === 'bl0kz-package' || Array.isArray(f.slots)) return 'deck'; return 'unknown'; }
wrongFile(want, what) { const N = { profile: 'kein Profil-Backup', obs: 'kein OBS-Export', deck: 'kein Deck-Paket', ext: 'keine Extension (.bl0k)' }; const IS = { profile: 'ein Profil-Backup', obs: 'ein OBS-Export', deck: 'ein Deck-Paket', ext: 'eine Extension', backup: 'ein komplettes bl0kz-Backup' }; const WO = { profile: 'Profil-Menü › Profil importieren', obs: 'OBS-Performance › OBS & Medien importieren', deck: 'Decks › + › Deck oder Paket importieren', ext: 'Extensions › Importieren', backup: 'Einstellungen › Backups' };
const a = 'Das ist ' + (N[want] || 'nicht die richtige Datei'); if (!IS[what]) return a + ' – die Datei ist keine bl0kz-Datei oder beschädigt.'; return a + ', sondern ' + IS[what] + '. Öffne sie unter ' + WO[what] + '.'; }
xparse(text) { let f; try { f = JSON.parse(String(text || '').replace(/^﻿/, '')); } catch (e) { return { err: 'Die Datei ist keine bl0kz-Datei (kein gültiges Format).' }; }
if (f && f.bl0kz && (f.type === 'profile' || f.type === 'obs' || f.type === 'deck')) return { file: f, type: f.type, enc: !!f.enc, created: f.created };
if (f && (f.format === 'bl0kz-profile' || f.format === 'streamtool-profile')) return { file: { bl0kz: 1, type: 'profile', enc: null, payload: f, created: f.exportedAt }, type: 'profile', enc: false, created: f.exportedAt, legacy: true };
if (f && f.format === 'bl0kz-obs-settings') return { file: { bl0kz: 1, type: 'obs', enc: null, payload: f, created: f.exportedAt }, type: 'obs', enc: false, created: f.exportedAt, legacy: true };
return { err: 'Die Datei ist keine bl0kz-Datei.' }; }
async xopen(file, keyStr) { if (!file.enc) return file.payload; const E = file.enc; const k = await this.xderive(keyStr, this.xunb64(E.salt), E.iter || 310000);
try { const pt = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: this.xunb64(E.iv) }, k, this.xunb64(file.payload)); return JSON.parse(new TextDecoder().decode(pt)); } catch (e) { throw new Error('Falscher Schlüssel – die Datei lässt sich damit nicht öffnen.'); } }
qrMatrix(text) {
const data = Array.from(new TextEncoder().encode(String(text)));
const ECC_M = [-1, 10, 16, 26, 18, 24, 16, 18, 22, 22, 26], BLOCKS_M = [-1, 1, 1, 1, 2, 2, 4, 4, 4, 5, 5];
const rawMods = (v) => { let r = (16 * v + 128) * v + 64; if (v >= 2) { const na = Math.floor(v / 7) + 2; r -= (25 * na - 10) * na - 55; if (v >= 7) r -= 36; } return r; };
const dataCw = (v) => Math.floor(rawMods(v) / 8) - ECC_M[v] * BLOCKS_M[v];
let ver = 1; for (; ver <= 10; ver++) { const cap = dataCw(ver) * 8; const need = 4 + (ver < 10 ? 8 : 16) + data.length * 8; if (need <= cap) break; } if (ver > 10) throw new Error('Text zu lang für QR');
const bits = []; const put = (val, n) => { for (let i = n - 1; i >= 0; i--) bits.push((val >>> i) & 1); };
put(4, 4); put(data.length, ver < 10 ? 8 : 16); data.forEach((b) => put(b, 8)); const capBits = dataCw(ver) * 8; put(0, Math.min(4, capBits - bits.length)); put(0, (8 - bits.length % 8) % 8); for (let p = 0xEC; bits.length < capBits; p ^= 0xEC ^ 0x11) put(p, 8);
const dcw = []; for (let i = 0; i < bits.length; i += 8) { let b = 0; for (let j = 0; j < 8; j++) b = (b << 1) | bits[i + j]; dcw.push(b); }
const gmul = (x, y) => { let z = 0; for (let i = 7; i >= 0; i--) { z = (z << 1) ^ ((z >>> 7) * 0x11D); z ^= ((y >>> i) & 1) * x; } return z & 255; };
const rsDiv = (deg) => { const r = new Array(deg).fill(0); r[deg - 1] = 1; let root = 1; for (let i = 0; i < deg; i++) { for (let j = 0; j < r.length; j++) { r[j] = gmul(r[j], root); if (j + 1 < r.length) r[j] ^= r[j + 1]; } root = gmul(root, 2); } return r; };
const rsRem = (d, div) => { const r = new Array(div.length).fill(0); d.forEach((b) => { const f = b ^ r.shift(); r.push(0); div.forEach((c, i) => { r[i] ^= gmul(c, f); }); }); return r; };
const nb = BLOCKS_M[ver], ecl = ECC_M[ver], raw = Math.floor(rawMods(ver) / 8), nShort = nb - raw % nb, shortLen = Math.floor(raw / nb); const div = rsDiv(ecl); const blocks = []; for (let i = 0, k = 0; i < nb; i++) { const dl = shortLen - ecl + (i < nShort ? 0 : 1); const dat = dcw.slice(k, k + dl); k += dl; const ec = rsRem(dat, div); if (i < nShort) dat.push(0); blocks.push(dat.concat(ec)); }
const all = []; for (let i = 0; i < blocks[0].length; i++) blocks.forEach((b, j) => { if (i !== shortLen - ecl || j >= nShort) all.push(b[i]); });
const size = ver * 4 + 17; const M = [], F = []; for (let y = 0; y < size; y++) { M.push(new Array(size).fill(false)); F.push(new Array(size).fill(false)); }
const set = (x, y, d) => { M[y][x] = d; F[y][x] = true; };
for (let i = 0; i < size; i++) { set(6, i, i % 2 === 0); set(i, 6, i % 2 === 0); }
const finder = (x, y) => { for (let dy = -4; dy <= 4; dy++) for (let dx = -4; dx <= 4; dx++) { const d = Math.max(Math.abs(dx), Math.abs(dy)); const xx = x + dx, yy = y + dy; if (xx >= 0 && xx < size && yy >= 0 && yy < size) set(xx, yy, d !== 2 && d !== 4); } };
finder(3, 3); finder(size - 4, 3); finder(3, size - 4);
const apos = (() => { if (ver === 1) return []; const n = Math.floor(ver / 7) + 2; const step = Math.floor((ver * 8 + n * 3 + 5) / (n * 4 - 4)) * 2; const r = [6]; for (let p = size - 7; r.length < n; p -= step) r.splice(1, 0, p); return r; })();
apos.forEach((ax, i) => apos.forEach((ay, j) => { if ((i === 0 && j === 0) || (i === 0 && j === apos.length - 1) || (i === apos.length - 1 && j === 0)) return; for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) set(ax + dx, ay + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1); }));
const fmtBits = (mask) => { const d = (0 << 3) | mask; let r = d; for (let i = 0; i < 10; i++) r = (r << 1) ^ ((r >>> 9) * 0x537); return ((d << 10) | r) ^ 0x5412; };
const drawFmt = (mask) => { const b = fmtBits(mask); const g = (i) => ((b >>> i) & 1) === 1; for (let i = 0; i <= 5; i++) set(8, i, g(i)); set(8, 7, g(6)); set(8, 8, g(7)); set(7, 8, g(8)); for (let i = 9; i < 15; i++) set(14 - i, 8, g(i)); for (let i = 0; i < 8; i++) set(size - 1 - i, 8, g(i)); for (let i = 8; i < 15; i++) set(8, size - 15 + i, g(i)); set(8, size - 8, true); };
drawFmt(0);
if (ver >= 7) { let r = ver; for (let i = 0; i < 12; i++) r = (r << 1) ^ ((r >>> 11) * 0x1F25); const b = (ver << 12) | r; for (let i = 0; i < 18; i++) { const bt = ((b >>> i) & 1) === 1; const a = size - 11 + i % 3, c = Math.floor(i / 3); set(a, c, bt); set(c, a, bt); } }
let bi = 0; for (let right = size - 1; right >= 1; right -= 2) { if (right === 6) right = 5; for (let vert = 0; vert < size; vert++) for (let j = 0; j < 2; j++) { const x = right - j; const up = ((right + 1) & 2) === 0; const y = up ? size - 1 - vert : vert; if (!F[y][x] && bi < all.length * 8) { M[y][x] = ((all[bi >>> 3] >>> (7 - (bi & 7))) & 1) === 1; bi++; } } }
const maskFn = [(x, y) => (x + y) % 2 === 0, (x, y) => y % 2 === 0, (x) => x % 3 === 0, (x, y) => (x + y) % 3 === 0, (x, y) => (Math.floor(x / 3) + Math.floor(y / 2)) % 2 === 0, (x, y) => x * y % 2 + x * y % 3 === 0, (x, y) => (x * y % 2 + x * y % 3) % 2 === 0, (x, y) => ((x + y) % 2 + x * y % 3) % 2 === 0];
const applyMask = (m) => { for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) if (!F[y][x] && maskFn[m](x, y)) M[y][x] = !M[y][x]; };
const penalty = () => { let p = 0; const line = (get) => { for (let a = 0; a < size; a++) { let run = 1; for (let b = 1; b <= size; b++) { if (b < size && get(a, b) === get(a, b - 1)) run++; else { if (run >= 5) p += run - 2; run = 1; } } } }; line((a, b) => M[a][b]); line((a, b) => M[b][a]);
for (let y = 0; y < size - 1; y++) for (let x = 0; x < size - 1; x++) { const c = M[y][x]; if (c === M[y][x + 1] && c === M[y + 1][x] && c === M[y + 1][x + 1]) p += 3; }
const pat = (get) => { for (let a = 0; a < size; a++) for (let b = 0; b + 10 < size; b++) { const s = []; for (let k = 0; k < 11; k++) s.push(get(a, b + k) ? 1 : 0); const t = s.join(''); if (t === '10111010000' || t === '00001011101') p += 40; } }; pat((a, b) => M[a][b]); pat((a, b) => M[b][a]);
let dark = 0; M.forEach((r) => r.forEach((c) => { if (c) dark++; })); const tot = size * size; p += Math.max(0, Math.ceil(Math.abs(dark * 20 - tot * 10) / tot) - 1) * 10; return p; };
let best = 0, bestP = Infinity; for (let m = 0; m < 8; m++) { applyMask(m); drawFmt(m); const p = penalty(); if (p < bestP) { bestP = p; best = m; } applyMask(m); } applyMask(best); drawFmt(best);
return M; }
qrSvg(text, px) { const M = this.qrMatrix(text); const n = M.length, q = 4, tot = n + q * 2; let d = ''; M.forEach((row, y) => row.forEach((c, x) => { if (c) d += 'M' + (x + q) + ' ' + (y + q) + 'h1v1h-1z'; })); return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + tot + ' ' + tot + '" width="' + (px || 180) + '" height="' + (px || 180) + '" shape-rendering="crispEdges"><rect width="' + tot + '" height="' + tot + '" fill="#ffffff"/><path d="' + d + '" fill="#000000"/></svg>'; }
qrDataUrl(text, px) { return 'data:image/svg+xml;base64,' + btoa(this.qrSvg(text, px)); }
xferName(kind) { const d = new Date().toISOString().slice(0, 10); const clean = (x) => String(x || '').replace(/[^\wäöüÄÖÜß\- ]+/g, '').trim().replace(/\s+/g, '-') || 'Unbenannt';
if (kind === 'obs') { const C = this.state.obsCfg || {}; const P = (C.profiles || []).find((p) => p.dir === C.prof) || {}; return 'bl0kz-Obs-' + this.osName() + '-' + clean(P.name || 'Profil') + '-' + d + '.bl0kz'; }
const pr = this.state.profiles.find((x) => x.id === this.state.activePid) || {}; return 'bl0kz-Profil-' + this.osName() + '-' + clean(pr.name || 'Profil') + '-' + d + '.bl0kz'; }
profLegacy(d) { if (d && d.secretsTemp && !d.secrets) { const T = d.secretsTemp; return Object.assign({}, d, { secrets: { keys: { elKey: T.elKey || '', gmKey: T.gmKey || '' }, obsPass: T.obsPass || {} } }); } return d; }
xferPartsProfile(src, isImport) { const s = this.state; const pid = s.activePid; const P = this.profParts(src, isImport).filter((x) => x.key !== 'secrets'); const sec = isImport ? ((src || {}).secrets || {}) : null;
const tw = isImport ? sec.twitch : (this.tw || {})[pid]; if (tw && tw.token) { const nm = (tw.user || {}).display_name || (tw.user || {}).login || 'deinem Kanal'; P.push({ key: 'twitch', name: 'Twitch-Verbindung', hint: 'Anmeldung von ' + nm + ' – damit kann man in deinem Namen chatten und Kanalpunkte verwalten', secret: true }); } const twB = isImport ? sec.twitchBot : (this.twBot || {})[pid]; if (twB && twB.token) { const nb = (twB.user || {}).display_name || (twB.user || {}).login || 'Bot'; P.push({ key: 'twbot', name: 'Twitch-Bot-Konto', hint: 'Anmeldung von ' + nb + ' – damit kann man als Bot im Chat schreiben', secret: true }); }
const keys = isImport ? (sec.keys || {}) : { elKey: s.val.elKey, gmKey: s.val.gmKey, seTok: (s.seTok || {})[pid] }; const kn = Object.keys(keys).filter((k) => keys[k]); if (kn.length) P.push({ key: 'keys', name: 'API-Schlüssel der Extensions', hint: kn.map((k) => ({ elKey: 'ElevenLabs', gmKey: 'Gemini', seTok: 'StreamElements' })[k] || k).join(', '), secret: true });
const op = isImport ? Object.keys(sec.obsPass || {}) : (s.obsConns || []).filter((c) => c.pass).map((c) => c.name); if (op.length) P.push({ key: 'obspass', name: 'OBS-WebSocket-Passwörter', hint: op.join(', '), secret: true });
return P; }
xferPartsObs(src, isImport) { if (isImport) { const T = (src || {}).tabs || {}; const P = Object.keys(T).map((k) => ({ key: k, name: String(T[k].label || k).replace(' (ohne Key/Anmeldung)', ''), hint: (T[k].entries || []).length + ((T[k].entries || []).length === 1 ? ' Ziel-Datei' : ' Ziel-Dateien') })); if (src && src.secrets) P.push({ key: 'secrets', name: 'Stream-Key, Anmeldungen & Passwörter', hint: 'In der Datei enthalten – werden in die Einstellungen oben mit eingespielt', secret: true }); return P; }
const C = this.state.obsCfg || {}; if (!C.profiles) return []; const B0 = this.ocfgBuild(false), B1 = this.ocfgBuild(true);
const scL = ((this.state.obsCfg || {}).scenes || []); const P = this.OCFG_TABS.filter((t) => B0.cnt[t[0]]).map((t) => ({ key: t[0], name: t[1].replace(' (ohne Key/Anmeldung)', ''), hint: t[0] === 'scenes' ? scL.map((x) => x.name + ' (' + x.nScn + ' Szenen, ' + x.nSrc + ' Quellen)').join(', ') + ' – Bilder, Videos und Sounds werden nicht mitkopiert, ihre Pfade bleiben gleich' : B0.cnt[t[0]].toLocaleString('de-DE') + ' Einstellungen' }));
const nSec = Object.keys(B1.cnt).filter((k) => k !== 'scenes' && k !== 'scenesHidden').reduce((a, k) => a + (B1.cnt[k] - (B0.cnt[k] || 0)), 0) + (B0.cnt.scenesHidden || 0); if (nSec > 0) P.push({ key: 'secrets', name: 'Stream-Key, Anmeldungen & Passwörter', hint: nSec + ' geheime Einträge: Stream-Key, Konto-Anmeldungen in OBS, WebSocket-Passwort' + (B0.cnt.scenesHidden ? ', ' + B0.cnt.scenesHidden + ' Overlay-Adressen mit Zugangsschlüssel (z. B. StreamElements-Overlays in Browser-Quellen)' : '') + ' …', secret: true }); return P; }
profPayload(sel) { const s = this.state; const pr = s.profiles.find((x) => x.id === s.activePid) || {}; const on = (k) => !!sel[k]; const pid = s.activePid;
const data = { format: 'bl0kz-profile', version: 2, exportedAt: new Date().toISOString(), os: this.osId(), profile: on('profile') ? { name: pr.name, avatar: pr.avatar || '', favs: pr.favs || [], botChat: !!pr.botChat } : { name: pr.name } };
if (on('decks')) data.decks = s.decks.filter((x) => sel['d:' + x.id]); if (data.decks && !data.decks.length) delete data.decks;
if (on('cmds')) data.cmdGroups = (s.cmdGroups || []).filter((x) => sel['c:' + x.id]); if (data.cmdGroups && !data.cmdGroups.length) delete data.cmdGroups;
if (on('vars')) data.vars = s.vars.filter((v) => !/^(stream|obs)\./.test(v.name)); if (on('pvars')) data.pvars = s.pvars || {};
if (on('look')) data.settings = { catColors: s.catColors, hlColor: s.hlColor, qiColor: s.qiColor, hoverColor: s.hoverColor, handleColor: s.handleColor, sideW: s.sideW, tg: this.profTg(s.tg) };
if (on('ext')) data.extensions = { removed: Object.keys(s.extRemoved || {}).filter((k) => s.extRemoved[k]), values: this.profVal(s.val) };
if (on('obs')) data.obs = s.obsConns.map((o) => ({ name: o.name, host: o.host, port: o.port, auto: o.auto }));
if (on('stats')) { const S0 = this.statGet(); data.stats = { ev: S0.ev || [], names: S0.names || {}, streams: S0.streams || [] }; }
const sec = {}; const T = (this.tw || {})[pid];
if (on('twitch') && T) sec.twitch = { token: T.token, refresh: T.refresh || '', clientId: T.clientId, user: { id: (T.user || {}).id, login: (T.user || {}).login, display_name: (T.user || {}).display_name, profile_image_url: (T.user || {}).profile_image_url } };
const TB = (this.twBot || {})[pid]; if (on('twbot') && TB) sec.twitchBot = { token: TB.token, refresh: TB.refresh || '', clientId: TB.clientId, user: { id: (TB.user || {}).id, login: (TB.user || {}).login, display_name: (TB.user || {}).display_name, profile_image_url: (TB.user || {}).profile_image_url } }; if (on('keys')) sec.keys = { elKey: s.val.elKey || '', gmKey: s.val.gmKey || '', seTok: (s.seTok || {})[pid] || '' };
if (on('obspass')) sec.obsPass = s.obsConns.reduce((o, c) => { if (c.pass) o[c.name] = c.pass; return o; }, {});
if (Object.keys(sec).length) data.secrets = sec; return data; }
obsPayload(sel) { const C = this.state.obsCfg || {}; const B = this.ocfgBuild(!!sel.secrets); const out = {}; this.OCFG_TABS.forEach((t) => { if (sel[t[0]] && B.cnt[t[0]]) out[t[0]] = { label: t[1].replace(' (ohne Key/Anmeldung)', ''), entries: Object.values(B.parts[t[0]]) }; });
const SY = this.sysLoad() || {}; const meta = Object.keys(this.state.obsLive || {}).map((k) => (this.state.obsLive[k] || {}).meta).find((m) => m && m.ver) || {};
return { format: 'bl0kz-obs-settings', version: 3, exportedAt: new Date().toISOString(), os: this.osId(), obsVersion: meta.ver || SY.obsVer || '', source: { profile: B.profName, profileDir: B.profDir, sceneCollection: C.sc ? C.sc.name : null, sceneCollectionFile: C.sc ? C.sc.file : null },
plugins: (SY.plugins || []).map((p) => { const v = this.plugVendor(p); return { mod: p.mod, name: p.name, ver: p.ver || '', repo: p.repo || '', dl: p.dl || '', dead: !!p.dead, vendor: v.name, vendorUrl: v.url, files: 'copy' }; }), pluginFiles: 'Alle eigenen Plugins werden 1:1 mitkopiert (obs-plugins\\64bit\\<name>.dll + data\\obs-plugins\\<name>\\). Das Kopieren übernimmt die Desktop-App.', secrets: !!sel.secrets,
howToImport: 'Jeder Eintrag hat ein Ziel (target) und eine Art (kind): ini = Abschnitt/Schlüssel in diese INI-Datei schreiben; json = Schlüssel in diese JSON-Datei übernehmen; sceneCollectionKeys = diese Schlüssel in die aktuelle Szenensammlung übernehmen. OBS muss dafür geschlossen sein.', tabs: out }; }
xhist() { try { return JSON.parse(localStorage.getItem('bl0kz.xhist') || '[]') || []; } catch (e) { return []; } }
xhistAdd(e) { const L = this.xhist(); const id = 'x' + Date.now() + Math.floor(Math.random() * 1000); let stored = false; try { if (e.text.length < 1500000) { localStorage.setItem('bl0kz.xf.' + id, e.text); stored = true; } } catch (err) { stored = false; }
L.unshift({ id: id, dir: e.dir, kind: e.kind, name: e.name, enc: !!e.enc, at: Date.now(), size: e.text.length, stored: stored }); while (L.length > 24) { const r = L.pop(); try { localStorage.removeItem('bl0kz.xf.' + r.id); } catch (x) {} } try { localStorage.setItem('bl0kz.xhist', JSON.stringify(L)); } catch (x) {} this.setState({ xhTick: Date.now() }); }
xhistText(id) { try { return localStorage.getItem('bl0kz.xf.' + id); } catch (e) { return null; } }
PK_BUILTIN = 'scene group image_source color_source color_source_v2 color_source_v3 slideshow slideshow_v2 browser_source ffmpeg_source text_gdiplus text_gdiplus_v2 text_gdiplus_v3 text_ft2_source text_ft2_source_v2 vlc_source monitor_capture window_capture game_capture dshow_input wasapi_input_capture wasapi_output_capture wasapi_process_output_capture decklink-input av_capture_input av_capture_input_v2 coreaudio_input_capture coreaudio_output_capture screen_capture display_capture window_capture_v2 xshm_input xshm_input_v2 xcomposite_input pipewire-desktop-capture-source pipewire-window-capture-source pipewire-screen-capture-source pipewire-camera-source v4l2_input pulse_input_capture pulse_output_capture alsa_input_capture jack_output_capture jack_input_client mask_filter mask_filter_v2 crop_filter gain_filter color_filter color_filter_v2 scale_filter scroll_filter gpu_delay color_key_filter color_key_filter_v2 clut_filter sharpness_filter sharpness_filter_v2 chroma_key_filter chroma_key_filter_v2 async_delay_filter noise_suppress_filter noise_suppress_filter_v2 invert_polarity_filter noise_gate_filter compressor_filter limiter_filter expander_filter upward_compressor_filter luma_key_filter luma_key_filter_v2 vst_filter basic_eq_filter hdr_tonemap_filter nvidia_greenscreen_filter nvidia_audiofx_filter'.split(' ');
PK_DEVICE = /^(dshow_input|wasapi_input_capture|wasapi_output_capture|wasapi_process_output_capture|decklink-input|av_capture_input(_v2)?|coreaudio_(input|output)_capture|v4l2_input|pulse_(input|output)_capture|alsa_input_capture|jack_(output_capture|input_client)|game_capture|window_capture(_v2)?|monitor_capture|screen_capture|display_capture|xshm_input(_v2)?|xcomposite_input|pipewire-.*)$/;
PK_CAT = [['sounds', /\.(mp3|wav|ogg|oga|flac|m4a|aac|opus|wma|aiff?)$/i], ['videos', /\.(mp4|mkv|mov|webm|avi|flv|m4v|wmv|ts|mpe?g)$/i], ['graphics', /\.(png|jpe?g|gif|webp|bmp|svg|apng|tga|ico|avif|psd)$/i], ['files', /\.(txt|ini|csv|json|html?|css|js|xml|lua|md|py|cfg|log|srt|vtt|ttf|otf|woff2?)$/i]];
pkTA() { const TA = typeof window !== 'undefined' && window.__TAURI__; return TA && TA.core ? TA.core : null; }
pkSet(o) { this.setState((st) => ({ pk: st.pk ? Object.assign({}, st.pk, typeof o === 'function' ? o(st.pk) : o) : st.pk })); }
pkObs(id) { const C = (this.state.obsConns || []).filter((o) => o.connected && this.obsW && this.obsW[o.id]); const o = (id && C.find((x) => x.id === id)) || C[0]; return o ? { id: o.id, name: o.name, req: this.obsW[o.id].req } : null; }
pkB64(buf) { const u = buf instanceof Uint8Array ? buf : new Uint8Array(buf); let s = ''; for (let i = 0; i < u.length; i += 0x8000) s += String.fromCharCode.apply(null, u.subarray(i, i + 0x8000)); return btoa(s); }
pkStrings(o, out, d) { out = out || []; d = d || 0; if (d > 14 || out.length > 5000) return out; if (typeof o === 'string') { out.push(o); return out; } if (Array.isArray(o)) { o.forEach((x) => this.pkStrings(x, out, d + 1)); return out; } if (o && typeof o === 'object') Object.keys(o).forEach((k) => { if (k !== 'id' && k !== 'image') this.pkStrings(o[k], out, d + 1); }); return out; }
pkPathOf(v) { let s = String(v || '').trim(); if (!s || s.length > 400 || /[\n{}<>|"*?]/.test(s.replace(/^[a-zA-Z]:/, ''))) return ''; if (/^file:\/\//i.test(s)) { try { s = decodeURIComponent(s.replace(/^file:\/\/\/?/i, '')); } catch (e) { return ''; } if (/^[a-zA-Z]:/.test(s)) s = s.replace(/\//g, '\\'); else if (s[0] !== '/') s = '/' + s; }
if (/^[a-zA-Z]:[\\/]/.test(s) || /^\\\\[^\\]/.test(s) || /^\/(home|Users|mnt|media|opt|srv|tmp|var|usr\/share|run\/media|Volumes)\//.test(s)) return s; return ''; }
pkCat(p) { const n = String(p).split(/[\\/]/).pop(); const c = this.PK_CAT.find((x) => x[1].test(n)); return c ? c[0] : 'misc'; }
pkBase(p) { return String(p).split(/[\\/]/).filter(Boolean).pop() || 'datei'; }
pkBtns(P) { const dk = (this.state.decks || []).find((d) => d.id === P.deckId); return dk ? (dk.slots || []).filter((b) => b && (P.btnOff || {})[b.id] !== true) : []; }
pkOpenExport(deckId) { const dk = (this.state.decks || []).find((d) => d.id === deckId); if (!dk) return; this.setState({ menuId: null, plusMenu: false, pk: { mode: 'export', step: 0, deckId: deckId, btnOff: {}, full: true, prefix: '', man: {}, open: {}, fileOff: {}, plugOff: {}, name: dk.name, enc: false, key: '', keySaved: false, scan: null, files: null, conn: '' } }); }
pkOpenImport() { this.setState({ menuId: null, plusMenu: false, pk: { mode: 'import', step: 0, err: '' } }); }
pkSteps(P) { if (P.mode === 'import') return ['Datei', 'Übersicht', 'Import']; return P.full ? ['Inhalt', 'OBS-Szenen', 'Dateien und Plugins', 'Speichern'] : ['Inhalt', 'Speichern']; }
pkGo(n) { const P = this.state.pk; if (!P) return; const L = this.pkSteps(P); if (n < 0 || n >= L.length) return; if (P.mode === 'export' && n > 0 && !this.pkBtns(P).length) { this.notify('Mindestens einen Button auswählen'); return; }
this.pkSet({ step: n }); const nm = L[n]; if (nm === 'OBS-Szenen' && !P.scan) this.pkScan(); if (nm === 'Dateien und Plugins') { this.pkSet({ files: null }); (P.scan ? this.pkDetails() : this.pkScan()).then(() => this.pkFilesScan()).catch(() => this.pkFilesScan()); } }
async pkScan() { const P = this.state.pk; const O = this.pkObs(P && P.conn); if (!O) { this.pkSet({ scan: { err: 'OBS ist nicht verbunden – verbinde OBS (oben bei den Verbindungen) und klicke dann auf „Neu laden“. Ohne OBS werden nur Deck, Buttons und ihre Dateien exportiert.' } }); return; }
const run = this._pkRun = (this._pkRun || 0) + 1; this.pkSet({ scan: { busy: true, conn: O.id } });
try { const req = O.req; const SL = await req('GetSceneList'); const names = (SL.scenes || []).slice().sort((a, b) => b.sceneIndex - a.sceneIndex).map((x) => x.sceneName);
const IL = await req('GetInputList'); const inputs = {}; (IL.inputs || []).forEach((i) => { inputs[i.inputName] = { kind: i.inputKind || i.unversionedInputKind || '' }; });
const load = async (name, group) => { const r = await req(group ? 'GetGroupSceneItemList' : 'GetSceneItemList', { sceneName: name }); const its = (r.sceneItems || []).slice().sort((a, b) => b.sceneItemIndex - a.sceneItemIndex); const out = [];
for (const it of its) { const o = { id: it.sceneItemId, source: it.sourceName, type: it.isGroup ? 'group' : (it.sourceType === 'OBS_SOURCE_TYPE_SCENE' ? 'scene' : 'input'), kind: it.inputKind || '', enabled: it.sceneItemEnabled !== false, locked: !!it.sceneItemLocked, tf: it.sceneItemTransform || null, blend: it.sceneItemBlendMode || '' }; if (o.type === 'group') o.children = await load(it.sourceName, true); out.push(o); } return out; };
const scenes = {}; for (let i = 0; i < names.length; i += 6) { await Promise.all(names.slice(i, i + 6).map(async (n) => { scenes[n] = { items: await load(n, false) }; })); if (run !== this._pkRun) return; }
this.pkSet({ scan: { names: names, scenes: scenes, inputs: inputs, det: {}, conn: O.id, at: Date.now() } }); await this.pkDetails(); }
catch (e) { if (run === this._pkRun) this.pkSet({ scan: { err: 'OBS hat nicht geantwortet: ' + e.message } }); } }
pkWalkItems(items, fn, d) { (items || []).forEach((it) => { fn(it, d || 0); if (it.children) this.pkWalkItems(it.children, fn, (d || 0) + 1); }); }
pkSel(P) { const S = P.scan; const res = { sel: {}, why: {} }; if (!S || !S.names) return res; const why = res.why; const add = (n, r) => { if (!S.scenes[n]) return; (why[n] = why[n] || []); if (why[n].indexOf(r) < 0) why[n].push(r); };
const owner = (src) => S.names.find((n) => { let f = false; this.pkWalkItems(S.scenes[n].items, (it) => { if (it.source === src) f = true; }); return f; });
this.pkBtns(P).forEach((b) => { const lbl = b.label || 'Button'; this.pkStrings([b.blocks, b.triggers]).forEach((str) => { if (S.scenes[str]) add(str, 'Button „' + lbl + '“'); else if (S.inputs[str]) { const o = owner(str); if (o) add(o, 'Quelle „' + str + '“ aus Button „' + lbl + '“'); } }); });
const pf = String(P.prefix || '').trim().toLowerCase(); if (pf) S.names.forEach((n) => { if (n.toLowerCase().indexOf(pf) === 0) add(n, 'beginnt mit „' + P.prefix.trim() + '“'); });
Object.keys(P.man || {}).forEach((n) => { if (P.man[n] === true) add(n, 'von dir ausgewählt'); });
const q = Object.keys(why).filter((n) => P.man[n] !== false); const seen = {};
while (q.length) { const n = q.shift(); if (seen[n]) continue; seen[n] = 1; res.sel[n] = true; const sc = S.scenes[n]; if (!sc) continue;
const refs = (src, holder) => { const D = S.det[src]; if (!D) return; this.pkStrings([D.settings, D.filters]).forEach((str) => { if (S.scenes[str] && str !== n) { add(str, 'wird in „' + holder + '“ benutzt'); if (!seen[str] && P.man[str] !== false) q.push(str); } }); };
refs(n, n); this.pkWalkItems(sc.items, (it) => { if (it.type === 'scene') { add(it.source, 'steckt in „' + n + '“'); if (!seen[it.source] && P.man[it.source] !== false) q.push(it.source); } else refs(it.source, n); }); }
return res; }
async pkDetails() { const run = this._pkRun; for (let loop = 0; loop < 12; loop++) { const P = this.state.pk; if (!P || !P.scan || !P.scan.names || run !== this._pkRun) return; const S = P.scan; const O = this.pkObs(S.conn); if (!O) return;
const R = this.pkSel(P); const need = []; Object.keys(R.sel).forEach((n) => { if (!S.det[n]) need.push([n, 'scene']); this.pkWalkItems(S.scenes[n].items, (it) => { if (!S.det[it.source] && !need.some((x) => x[0] === it.source)) need.push([it.source, it.type]); }); }); if (!need.length) return;
const det = {}; for (let i = 0; i < need.length; i += 10) { await Promise.all(need.slice(i, i + 10).map(async (x) => { const nm = x[0], tp = x[1]; const D = {}; const tryR = (t, d) => O.req(t, d).catch(() => null);
const F = await tryR('GetSourceFilterList', { sourceName: nm }); D.filters = ((F && F.filters) || []).map((f) => ({ name: f.filterName, kind: f.filterKind, enabled: f.filterEnabled !== false, settings: f.filterSettings || {} }));
if (tp === 'input') { const IS = await tryR('GetInputSettings', { inputName: nm }); D.settings = (IS && IS.inputSettings) || {}; D.kind = (IS && IS.inputKind) || (S.inputs[nm] || {}).kind || ''; const V = await tryR('GetInputVolume', { inputName: nm }); if (V) D.vol = V.inputVolumeMul; const M = await tryR('GetInputMute', { inputName: nm }); if (M) D.mute = !!M.inputMuted; const MT = await tryR('GetInputAudioMonitorType', { inputName: nm }); if (MT) D.mon = MT.monitorType; }
det[nm] = D; })); if (run !== this._pkRun) return; }
this.pkSet((p) => ({ scan: Object.assign({}, p.scan, { det: Object.assign({}, p.scan.det, det) }) })); await new Promise((r) => setTimeout(r, 0)); } }
pkEye(scene, it) { const P = this.state.pk; const O = P && P.scan && this.pkObs(P.scan.conn); if (!O) { this.notify('OBS ist nicht verbunden'); return; } const on = !it.enabled;
O.req('SetSceneItemEnabled', { sceneName: scene, sceneItemId: it.id, sceneItemEnabled: on }).then(() => { it.enabled = on; this.pkSet((p) => ({ scan: Object.assign({}, p.scan) })); }).catch((e) => this.notify('OBS: ' + e.message)); }
pkCandidates(P) { const S = P.scan || {}; const out = {}; const put = (raw, from, alias) => { const p = this.pkPathOf(raw); if (!p) return; (out[p] = out[p] || []); if (alias) out[p].alias = alias; if (out[p].indexOf(from) < 0 && out[p].length < 4) out[p].push(from); };
const mf = String((this.state.val || {}).mediaFolder || '').trim(); const SEP = (typeof window !== 'undefined' && window.BL0KZ_SEP) || '\\';
this.pkBtns(P).forEach((b) => { const lbl = 'Button „' + (b.label || 'Button') + '“'; this.pkStrings([b.blocks, b.triggers, b.opts]).forEach((str) => { put(str, lbl); if (mf && !this.pkPathOf(str) && /^[^\\/:]+\.(mp3|wav|ogg|flac|m4a|aac|opus)$/i.test(str.trim())) put(mf.replace(/[\\/]+$/, '') + SEP + str.trim(), lbl + ' (Sound-Ordner)', str.trim()); }); if (b.image && typeof b.image === 'string' && b.image.indexOf('data:') !== 0) put(b.image, lbl + ' (Bild)'); });
if (P.full && S.names) { const R = this.pkSel(P); Object.keys(R.sel).forEach((n) => { const D = (S.det || {})[n]; if (D) this.pkStrings(D.filters).forEach((str) => put(str, 'Filter in „' + n + '“')); this.pkWalkItems(S.scenes[n].items, (it) => { const D2 = (S.det || {})[it.source]; if (D2) this.pkStrings([D2.settings, D2.filters]).forEach((str) => put(str, 'Quelle „' + it.source + '“')); }); }); }
return out; }
async pkFilesScan() { const P = this.state.pk; if (!P) return; const C = this.pkCandidates(P); const paths = Object.keys(C); const T = this.pkTA(); const run = this._pkFR = (this._pkFR || 0) + 1;
if (!T) { this.pkSet({ files: paths.map((p) => ({ path: p, cat: this.pkCat(p), size: 0, from: C[p], missing: false, demo: true })) }); return; }
this.pkSet({ filesBusy: true }); let st = []; try { st = await T.invoke('fs_stat', { paths: paths }); } catch (e) { st = paths.map(() => null); }
const files = []; for (let i = 0; i < paths.length; i++) { const p = paths[i], sz = st[i]; if (sz === -1) { let L = []; try { L = await T.invoke('fs_list', { root: p, skip: [] }); } catch (e) {} const SEP = /^[a-zA-Z]:|^\\\\/.test(p) ? '\\' : '/'; L.slice(0, 300).forEach((x) => files.push({ path: p.replace(/[\\/]+$/, '') + SEP + String(x.rel).replace(/[\\/]/g, SEP), dir: p, inner: String(x.rel).replace(/\\/g, '/'), cat: this.pkCat(p + '/' + x.rel), size: x.size || 0, from: C[p] })); }
else files.push({ path: p, cat: this.pkCat(p), size: sz || 0, from: C[p].slice(), alias: C[p].alias || '', missing: sz == null }); }
if (run === this._pkFR) this.pkSet({ files: files, filesBusy: false }); }
pkPlugins(P) { const S = P.scan || {}; if (!P.full || !S.names) return []; const R = this.pkSel(P); const kinds = {}; const note = (k, w) => { if (!k || this.PK_BUILTIN.indexOf(k) >= 0) return; (kinds[k] = kinds[k] || []); if (kinds[k].indexOf(w) < 0) kinds[k].push(w); };
Object.keys(R.sel).forEach((n) => { const D = (S.det || {})[n]; ((D && D.filters) || []).forEach((f) => note(f.kind, f.name)); this.pkWalkItems(S.scenes[n].items, (it) => { const D2 = (S.det || {})[it.source] || {}; if (it.type === 'input') note(D2.kind || it.kind, it.source); (D2.filters || []).forEach((f) => note(f.kind, f.name)); }); });
const SY = this.sysLoad() || {}; const PL = SY.plugins || []; const norm = (x) => String(x || '').toLowerCase().replace(/^obs[-_]/, '').replace(/_/g, '-'); const out = {};
Object.keys(kinds).forEach((k) => { const nk = norm(k); const p = PL.find((x) => { const m = norm(x.mod); if (!m) return false; const t0 = m.split('-')[0]; return nk.indexOf(m) === 0 || (t0.length >= 4 && nk.split('-')[0] === t0) || nk.indexOf(m.replace(/-/g, '')) === 0; }); const key = p ? p.mod : '?' + k; const o = out[key] = out[key] || { mod: p ? p.mod : '', name: p ? (p.name || p.mod) : 'Unbekanntes Plugin (' + k + ')', ver: p ? (p.ver || '') : '', repo: p ? (p.repo || '') : '', dl: p ? (p.dl || '') : '', kinds: [], used: [] }; o.kinds.push(k); kinds[k].forEach((w) => { if (o.used.indexOf(w) < 0 && o.used.length < 6) o.used.push(w); }); });
return Object.keys(out).map((k) => out[k]); }
async pkExport() { const P = this.state.pk; if (!P || P.busy) return; if (P.enc && !P.keySaved) { this.notify('Bitte erst bestätigen, dass du den Schlüssel gesichert hast'); return; }
const dk = (this.state.decks || []).find((d) => d.id === P.deckId); if (!dk) return; this.pkSet({ busy: true, prog: { pct: 0, txt: 'Sammle Daten …' } });
try { const deck = JSON.parse(JSON.stringify(dk)); deck.slots = (deck.slots || []).map((b) => (b && (P.btnOff || {})[b.id] !== true ? b : null)); delete deck.active;
const pay = { format: 'bl0kz-package', version: 1, exportedAt: new Date().toISOString(), os: this.osId ? this.osId() : '', name: String(P.name || dk.name), full: !!P.full, deck: deck, files: [], obs: null, plugins: [] };
if (P.full) { const files = (P.files || []).filter((f) => !f.missing && !(P.fileOff || {})[f.path]); const T = this.pkTA(); const used = {}; let done = 0; const tot = files.reduce((a, f) => a + (f.size || 0), 0) || 1;
for (const f of files) { let rel; if (f.dir) { const dn = this.pkBase(f.dir); rel = f.cat + '/' + dn + '/' + f.inner; } else { let b = this.pkBase(f.path); const ext = /\.[^.]*$/.exec(b); const stem = ext ? b.slice(0, -ext[0].length) : b; let k = 2; while (used[(f.cat + '/' + b).toLowerCase()]) { b = stem + ' (' + (k++) + ')' + (ext ? ext[0] : ''); } rel = f.cat + '/' + b; } used[rel.toLowerCase()] = 1;
let data = ''; if (T) { this.pkSet({ prog: { pct: Math.round(done / tot * 90), txt: 'Packe ' + this.pkBase(f.path) + ' …' } }); const buf = await T.invoke('fs_read', { path: f.path }); data = this.pkB64(buf); }
pay.files.push({ path: f.path, alias: f.alias || '', dir: f.dir || '', rel: rel, cat: f.cat, size: f.size || 0, data: data }); done += f.size || 0; }
const S = P.scan || {}; if (S.names) { const R = this.pkSel(P); const inputs = {}; const groups = {}; const scenes = S.names.filter((n) => R.sel[n]).map((n) => { const its = JSON.parse(JSON.stringify(S.scenes[n].items)); this.pkWalkItems(its, (it) => { const D = (S.det || {})[it.source] || {}; if (it.type === 'input' && !inputs[it.source]) inputs[it.source] = { kind: D.kind || it.kind, settings: D.settings || {}, filters: D.filters || [], vol: D.vol, mute: D.mute, mon: D.mon, device: this.PK_DEVICE.test(D.kind || it.kind || '') }; if (it.type === 'group') groups[it.source] = { filters: D.filters || [] }; }); return { name: n, filters: ((S.det || {})[n] || {}).filters || [], items: its }; });
pay.obs = { scenes: scenes, inputs: inputs, groups: groups }; pay.plugins = this.pkPlugins(P).filter((p) => !(P.plugOff || {})[p.mod || p.name]); } }
this.pkSet({ prog: { pct: 92, txt: P.enc ? 'Verschlüssele …' : 'Speichere …' } }); const txt = await this.xpack('deck', pay, P.enc ? P.key : '');
let name = String(P.name || dk.name).trim().replace(/[\\/:*?"<>|]+/g, '-') || 'Paket'; name = 'bl0kz-Paket-' + name.replace(/\s+/g, '-') + '.bl0kz';
const blob = new Blob([txt], { type: 'application/octet-stream' }); const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
const mb = (txt.length / 1048576).toFixed(1).replace('.', ','); this.log('System', 'Paket exportiert: ' + name + ' (' + mb + ' MB' + (P.enc ? ', verschlüsselt' : '') + ')'); this.notify('Exportiert: ' + name); this.setState({ pk: null }); }
catch (e) { this.pkSet({ busy: false, prog: { pct: 100, err: true, txt: 'Export fehlgeschlagen: ' + (e && e.message || e) } }); } }
pkFile(f) { if (this._ks) delete this._ks.pk; if (!f) return; if (f.size > 64 * 1024 * 1024 || /\.zip$/i.test(f.name || '')) { this.pkSet({ err: this.wrongFile('deck', 'obs') }); return; } const rd = new FileReader(); rd.onload = () => this.pkLoad(String(rd.result || ''), f.name); rd.onerror = () => this.pkSet({ err: 'Datei konnte nicht gelesen werden' }); this.pkSet({ err: '', loading: true }); rd.readAsText(f); }
async pkLoad(text, fname) { let r = this.xparse(text); if (r.err) { let j = null; try { j = JSON.parse(text); } catch (e) {} if (j && Array.isArray(j.slots)) r = { file: { enc: null, payload: { format: 'bl0kz-package', version: 1, name: j.name || 'Deck', full: false, deck: j, files: [] } }, type: 'deck', enc: false }; else { this.pkSet({ err: this.wrongFile('deck', this.fileWhat(text)), loading: false }); return; } }
if (r.type !== 'deck') { this.pkSet({ loading: false, err: this.wrongFile('deck', r.type) }); return; }
this.pkSet({ file: r.file, fileName: fname, isEnc: r.enc, err: '', loading: false, keyIn: '' }); if (!r.enc) await this.pkUnlock(''); }
async pkUnlock(k) { const P = this.state.pk; if (!P || !P.file) return; this.pkSet({ busy: true, err: '' }); let d; try { d = await this.xopen(P.file, k); } catch (e) { this.pkSet({ busy: false, err: e.message }); return; }
if (!d || !d.deck) { this.pkSet({ busy: false, err: 'In der Datei steckt kein Deck.' }); return; } const ex = this.pkDeckMatch(d.deck); this.pkSet({ data: d, busy: false, step: 1, deckMode: ex ? 'merge' : 'new', deckName: ex ? this.pkUniq(d.deck.name || d.name, (this.state.decks || []).map((x) => x.name)) : (d.deck.name || d.name), srcMode: 'use', scMode: {}, plugOff: {}, obsNow: null });
this.pkObsNow(); }
pkDeckMatch(deck) { const L = this.state.decks || []; return L.find((x) => deck.deckId && String(x.deckId || '').toLowerCase() === String(deck.deckId).toLowerCase()) || L.find((x) => x.name === deck.name) || null; }
pkUniq(name, list) { const low = (list || []).map((x) => String(x).toLowerCase()); if (low.indexOf(String(name).toLowerCase()) < 0) return name; let i = 2; while (low.indexOf((name + ' ' + i).toLowerCase()) >= 0) i++; return name + ' ' + i; }
async pkObsNow() { const O = this.pkObs(); if (!O) { this.pkSet({ obsNow: { off: true } }); return; } try { const SL = await O.req('GetSceneList'); const IL = await O.req('GetInputList'); this.pkSet({ obsNow: { conn: O.id, scenes: (SL.scenes || []).map((x) => x.sceneName), inputs: (IL.inputs || []).map((x) => x.inputName) } }); } catch (e) { this.pkSet({ obsNow: { off: true, err: e.message } }); } }
pkReplace(obj, paths, names) { const P2 = Object.keys(paths).sort((a, b) => b.length - a.length); const fix = (s) => { if (names && Object.prototype.hasOwnProperty.call(names, s)) return names[s]; let o = s; P2.forEach((old) => { const nw = paths[old]; const fw = old.replace(/\\/g, '/'), nfw = nw.replace(/\\/g, '/'); if (o.indexOf(old) >= 0) o = o.split(old).join(nw); else if (o.indexOf(fw) >= 0) o = o.split(fw).join(/^file:/i.test(o) ? nfw : nw); else { const enc = encodeURI(fw); if (enc !== fw && o.indexOf(enc) >= 0) o = o.split(enc).join(encodeURI(nfw)); } }); return o; };
const walk = (x) => { if (typeof x === 'string') return fix(x); if (Array.isArray(x)) return x.map(walk); if (x && typeof x === 'object') { const r = {}; Object.keys(x).forEach((k) => { r[k] = walk(x[k]); }); return r; } return x; }; return walk(obj); }
async pkImport() { const P = this.state.pk; if (!P || !P.data || P.busy) return; const d = P.data; const T = this.pkTA(); const prog = (pct, txt) => this.pkSet({ prog: { pct: pct, txt: txt } }); const log = []; this.pkSet({ busy: true, step: 2 });
try { const folderName = String(((P.deckMode || 'new') === 'new' ? P.deckName : '') || d.name || (d.deck || {}).name || 'Deck').replace(/[\\/:*?"<>|]+/g, '-').trim() || 'Deck'; const base = 'Decks/' + folderName + '/'; const PT = (typeof window !== 'undefined' && window.BL0KZ_PATHS) || {}; const SEP = (typeof window !== 'undefined' && window.BL0KZ_SEP) || '\\';
const paths = {}; const alias = {}; const files = d.files || []; let i = 0; for (const f of files) { i++; prog(Math.round(i / Math.max(1, files.length) * 45), 'Datei ' + i + ' von ' + files.length + ': ' + this.pkBase(f.rel));
let full = ''; if (T && f.data) full = await T.invoke('import_write', { rel: base + f.rel, data: f.data }); else full = (PT.imports || 'Importe') + SEP + (base + f.rel).replace(/\//g, SEP); paths[f.path] = full; if (f.alias) alias[f.alias] = full; if (f.dir) { const dn = this.pkBase(f.dir); paths[f.dir] = (PT.imports || 'Importe') + SEP + (base + f.cat + '/' + dn).replace(/\//g, SEP); } }
if (files.length) log.push(files.length + ' Dateien nach Importe' + SEP + 'Decks' + SEP + folderName + ' kopiert');
const names = {}; let obs = d.obs; const devices = []; const O = this.pkObs(); if (obs && O) { prog(46, 'Frage OBS nach vorhandenen Szenen …'); await this.pkObsNow(); } const NOW = (this.state.pk || {}).obsNow || {};
if (obs && O) { const exS = NOW.scenes || [], exI = NOW.inputs || []; const allN = exS.concat(exI); obs.scenes.forEach((sc) => { const m = (P.scMode || {})[sc.name] || (exS.indexOf(sc.name) >= 0 ? 'keep' : 'create'); if (m === 'copy') { const nn = this.pkUniq(sc.name, allN.concat(Object.values(names))); names[sc.name] = nn; } });
if (P.srcMode === 'copy') Object.keys(obs.inputs).forEach((n) => { if (exI.indexOf(n) >= 0) names[n] = this.pkUniq(n, allN.concat(Object.values(names))); });
Object.keys(obs.groups || {}).forEach((g) => { if (allN.indexOf(g) >= 0) names[g] = this.pkUniq(g, allN.concat(Object.values(names))); }); }
obs = obs ? this.pkReplace(obs, paths, null) : null; if (obs && Object.keys(names).length) { Object.keys(obs.inputs).forEach((n) => { obs.inputs[n].settings = this.pkReplace(obs.inputs[n].settings, {}, names); obs.inputs[n].filters = this.pkReplace(obs.inputs[n].filters, {}, names); }); obs.scenes.forEach((sc) => { sc.filters = this.pkReplace(sc.filters, {}, names); }); } let deck = this.pkReplace(d.deck, paths, Object.assign({}, alias, names));
if (obs && O) { const req = O.req; const nm = (n) => names[n] || n; const exS = NOW.scenes || [], exI = NOW.inputs || []; const madeI = {}, madeS = {}; const tryR = (t, x) => req(t, x).catch((e) => { log.push('⚠ OBS ' + t + ': ' + e.message); return null; });
const want = obs.scenes.filter((sc) => ((P.scMode || {})[sc.name] || (exS.indexOf(sc.name) >= 0 ? 'keep' : 'create')) !== 'keep'); let k = 0;
for (const sc of want) { if (exS.indexOf(nm(sc.name)) < 0) { await tryR('CreateScene', { sceneName: nm(sc.name) }); madeS[nm(sc.name)] = 1; } }
const offK = {}; (d.plugins || []).forEach((p) => { if ((P.plugOff || {})[p.mod || p.name]) (p.kinds || []).forEach((k) => { offK[k] = 1; }); });
const addFilters = async (src, list) => { for (const f of list || []) { if (offK[f.kind]) continue; await tryR('CreateSourceFilter', { sourceName: src, filterName: f.name, filterKind: f.kind, filterSettings: f.settings || {} }); if (f.enabled === false) await tryR('SetSourceFilterEnabled', { sourceName: src, filterName: f.name, filterEnabled: false }); } };
const place = async (scene, it) => { let id = null; const tgt = nm(it.source);
if (it.type === 'group') { if (!madeS[tgt] && exS.indexOf(tgt) < 0) { await tryR('CreateScene', { sceneName: tgt }); madeS[tgt] = 1; for (const ch of (it.children || []).slice().reverse()) await place(tgt, ch); await addFilters(tgt, ((obs.groups || {})[it.source] || {}).filters); log.push('Gruppe „' + it.source + '“ als verschachtelte Szene angelegt (OBS erlaubt Gruppen nicht von außen)'); } const r = await tryR('CreateSceneItem', { sceneName: scene, sourceName: tgt, sceneItemEnabled: it.enabled !== false }); id = r && r.sceneItemId; }
else if (it.type === 'scene') { if (exS.indexOf(tgt) < 0 && !madeS[tgt]) { log.push('⚠ Szene „' + tgt + '“ fehlt – in „' + scene + '“ übersprungen'); return; } const r = await tryR('CreateSceneItem', { sceneName: scene, sourceName: tgt, sceneItemEnabled: it.enabled !== false }); id = r && r.sceneItemId; }
else { const I = obs.inputs[it.source] || {}; if (offK[I.kind || it.kind]) return; const exists = madeI[tgt] || (exI.indexOf(tgt) >= 0); if (exists) { const r = await tryR('CreateSceneItem', { sceneName: scene, sourceName: tgt, sceneItemEnabled: it.enabled !== false }); id = r && r.sceneItemId; }
else { const r = await tryR('CreateInput', { sceneName: scene, inputName: tgt, inputKind: I.kind || it.kind, inputSettings: I.settings || {}, sceneItemEnabled: it.enabled !== false }); id = r && r.sceneItemId; madeI[tgt] = 1; if (r) { await addFilters(tgt, I.filters); if (I.vol != null) await tryR('SetInputVolume', { inputName: tgt, inputVolumeMul: I.vol }).catch(() => {}); if (I.mute) await tryR('SetInputMute', { inputName: tgt, inputMuted: true }); if (I.mon && I.mon !== 'OBS_MONITORING_TYPE_NONE') await tryR('SetInputAudioMonitorType', { inputName: tgt, monitorType: I.mon }); if (I.device) devices.push(tgt + ' (' + (I.kind || '') + ')'); } } }
if (id == null) return; if (it.tf) { const tf = Object.assign({}, it.tf); ['width', 'height', 'sourceWidth', 'sourceHeight'].forEach((x) => delete tf[x]); if (!(tf.boundsWidth >= 1)) delete tf.boundsWidth; if (!(tf.boundsHeight >= 1)) delete tf.boundsHeight; await tryR('SetSceneItemTransform', { sceneName: scene, sceneItemId: id, sceneItemTransform: tf }); }
if (it.locked) await tryR('SetSceneItemLocked', { sceneName: scene, sceneItemId: id, sceneItemLocked: true }); if (it.blend && it.blend !== 'OBS_BLEND_NORMAL') await tryR('SetSceneItemBlendMode', { sceneName: scene, sceneItemId: id, sceneItemBlendMode: it.blend }); };
const order = want.slice().sort((a, b) => { const dep = (x, y) => { let f = false; this.pkWalkItems(x.items, (it) => { if (it.type === 'scene' && it.source === y.name) f = true; }); return f; }; return dep(a, b) ? 1 : dep(b, a) ? -1 : 0; });
for (const sc of order) { k++; prog(45 + Math.round(k / Math.max(1, order.length) * 40), 'OBS: Szene „' + nm(sc.name) + '“ …'); for (const it of sc.items.slice().reverse()) await place(nm(sc.name), it); await addFilters(nm(sc.name), sc.filters); }
log.unshift(order.length ? order.length + ' OBS-Szenen angelegt' + (Object.keys(madeI).length ? ', ' + Object.keys(madeI).length + ' Quellen' : '') : 'Alle OBS-Szenen gab es schon – in OBS wurde nichts geändert'); }
else if (obs && !O) log.push('⚠ OBS war nicht verbunden – Szenen wurden nicht angelegt. Paket nochmal importieren, wenn OBS verbunden ist.');
prog(90, 'Deck …'); const res = this.pkPlaceDeck(deck, P); log.push(res);
if (T) { try { await T.invoke('import_write', { rel: base + 'decks/' + folderName + '.json', data: this.pkB64(new TextEncoder().encode(JSON.stringify(deck, null, 2))) }); for (const b of (deck.slots || []).filter(Boolean)) await T.invoke('import_write', { rel: base + 'buttons/' + String(b.label || b.id).replace(/[\\/:*?"<>|]+/g, '-') + '.json', data: this.pkB64(new TextEncoder().encode(JSON.stringify(b, null, 2))) }); if (obs) await T.invoke('import_write', { rel: base + 'obs/szenen.json', data: this.pkB64(new TextEncoder().encode(JSON.stringify(obs, null, 2))) }); } catch (e) { log.push('⚠ Konnte Info-Dateien nicht schreiben: ' + e); } }
const plug = (d.plugins || []).filter((p) => !(P.plugOff || {})[p.mod || p.name]); const SY = (this.sysLoad() || {}).plugins || []; const miss = plug.filter((p) => !p.mod || !SY.some((x) => x.mod === p.mod)); if (miss.length) log.push('⚠ Fehlende OBS-Plugins: ' + miss.map((p) => p.name + (p.ver ? ' ' + p.ver : '')).join(', ') + ' – unter OBS Performance › Plugins installieren');
if (devices.length) log.push('⚠ Geräte neu auswählen (in OBS doppelklicken): ' + devices.join(', '));
this._pkBm = null; this.pkSet({ busy: false, prog: { pct: 100, done: true, txt: 'Fertig' }, log: log, folder: (PT.imports ? PT.imports + SEP + 'Decks' + SEP + folderName : '') }); this.log('System', 'Paket „' + (d.name || folderName) + '“ importiert'); log.forEach((l) => this.log('System', '· ' + l)); if (O) setTimeout(() => { try { this.obsRefresh && this.obsRefresh(O.id); } catch (e) {} }, 300); }
catch (e) { this.pkSet({ busy: false, prog: { pct: 100, err: true, txt: 'Import fehlgeschlagen: ' + (e && e.message || e) } }); } }
pkPlaceDeck(deck, P) { const mode = P.deckMode || 'new'; const ex = this.pkDeckMatch(deck); const fresh = (b) => { const nb = this.cloneDeep(b, 'b'); const taken = (this.state.decks || []).some((dk) => (dk.slots || []).some((x) => x && String((x.opts || {}).btnId || '').toLowerCase() === String((nb.opts || {}).btnId || '').toLowerCase())); nb.opts = Object.assign({}, nb.opts || {}); if (!nb.opts.btnId || taken) nb.opts.btnId = 'ID' + this.nextBtnId(); return nb; };
if (mode === 'merge' && ex) { const cur = JSON.parse(JSON.stringify(ex)); const have = (b) => (cur.slots || []).some((x) => x && ((x.label || '') === (b.label || '') && (b.label || '') !== '')); const add = (deck.slots || []).filter((b) => b && !have(b)).map(fresh); let grew = 0;
const occ = () => { const o = {}; (cur.slots || []).forEach((x, j) => { if (!x) return; const c0 = j % cur.cols, r0 = Math.floor(j / cur.cols); for (let r = 0; r < (x.h || 1); r++) for (let c = 0; c < (x.w || 1); c++) o[(r0 + r) * cur.cols + c0 + c] = 1; }); return o; };
add.forEach((b) => { const w = Math.min(b.w || 1, cur.cols), h = b.h || 1; b.w = w; b.h = h; for (;;) { const o = occ(); let at = -1; for (let j = 0; j < cur.cols * cur.rows && at < 0; j++) { const c0 = j % cur.cols, r0 = Math.floor(j / cur.cols); if (c0 + w > cur.cols || r0 + h > cur.rows) continue; let ok = true; for (let r = 0; ok && r < h; r++) for (let c = 0; c < w; c++) if (o[(r0 + r) * cur.cols + c0 + c]) { ok = false; break; } if (ok) at = j; } if (at >= 0) { cur.slots[at] = b; break; } cur.rows++; grew++; while (cur.slots.length < cur.cols * cur.rows) cur.slots.push(null); } });
this.setState((st) => ({ decks: st.decks.map((x) => (x.id === ex.id ? cur : x)), deckId: ex.id, view: 'decks', btnId: null })); return add.length ? add.length + ' neue Buttons in „' + ex.name + '“ eingefügt' + (grew ? ' – Raster um ' + grew + ' Reihe' + (grew === 1 ? '' : 'n') + ' vergrößert' : '') : 'Keine neuen Buttons – „' + ex.name + '“ hat schon alle'; }
const nd = this.cloneDeep(deck, 'dk'); nd.slots = (nd.slots || []).map((b) => (b ? fresh(b) : null)); nd.active = true;
if (mode === 'over' && ex) { nd.id = ex.id; nd.name = ex.name; nd.deckId = ex.deckId; this.setState((st) => ({ decks: st.decks.map((x) => (x.id === ex.id ? nd : x)), deckId: ex.id, view: 'decks', btnId: null })); return 'Deck „' + ex.name + '“ ersetzt'; }
nd.name = String(P.deckName || deck.name || 'Deck'); const ids = (this.state.decks || []).map((x) => String(x.deckId || '').toLowerCase()); if (!nd.deckId || ids.indexOf(String(nd.deckId).toLowerCase()) >= 0) { let n = 1; while (ids.indexOf(('deck' + n)) >= 0) n++; nd.deckId = 'DECK' + n; }
this.setState((st) => ({ decks: st.decks.concat([nd]), deckId: nd.id, view: 'decks', btnId: null })); return 'Deck „' + nd.name + '“ angelegt'; }
fieldMissing(f, values) { const V = values || {}; const v = String(V[f.key] == null ? '' : V[f.key]).trim(); if (!v || v.indexOf('{') >= 0) return false;
if ((f.key === 'scene' || f.key === 'to' || f.key === 'source' || f.key === 'group') && V.obs !== undefined) { const o = (this.state.obsConns || []).find((x) => x.name === V.obs); const L = o && o.connected && (this.state.obsLive || {})[o.id]; if (!L || !L.scenes || !L.scenes.length) return false;
if (f.key === 'scene' || f.key === 'to') return !L.scenes.some((x) => x.name === v); let f2 = L.scenes.some((x) => x.name === v || (x.items || []).some((i) => i.name === v)) || (L.inputs || []).some((i) => i.name === v); return !f2; }
const br = this.browseOf(f); const T = this.pkTA(); if (br && T && this.pkPathOf(v)) { this._fxC = this._fxC || {}; const c = this._fxC[v]; if (c === undefined || (c.t && Date.now() - c.t > 15000)) { this._fxC[v] = { pend: true, miss: c && c.miss }; T.invoke('fs_exists', { path: v }).then((ok) => { this._fxC[v] = { miss: !ok, t: Date.now() }; if (!ok !== !!(c && c.miss)) this.forceUpdate && this.forceUpdate(); }).catch(() => {}); } return !!(this._fxC[v] && this._fxC[v].miss); }
return false; }
pkVals(s) { const P = s.pk; if (!P) return { pkOpen: false };
const exp = P.mode === 'export', L = this.pkSteps(P), step = Math.min(P.step || 0, L.length - 1), cur = L[step]; const HLc = 'var(--hl,#ff0082)';
const chk = (on) => ({ cbAria: on ? 'true' : 'false', cbBg: on ? HLc : 'transparent', cbBd: on ? HLc : '#5a5480', cbOp: on ? '1' : '0' });
const fmtB = (n) => { n = n || 0; return n >= 1073741824 ? (n / 1073741824).toFixed(1).replace('.', ',') + ' GB' : n >= 1048576 ? (n / 1048576).toFixed(1).replace('.', ',') + ' MB' : n >= 1024 ? Math.round(n / 1024) + ' KB' : n + ' B'; };
const CATN = { sounds: 'Sounds', graphics: 'Grafiken', videos: 'Videos', files: 'Dateien', misc: 'Sonstiges' };
const out = { pkOpen: true, pkTitle: exp ? 'Paket exportieren' : 'Paket importieren', pkIntro: exp ? 'Deck, Buttons, OBS-Szenen und alle Dateien in einer Datei – zum Weitergeben an andere oder als Sicherung.' : 'Ein bl0kz-Paket einspielen: Dateien landen im Ordner „Importe“ neben bl0kz, Pfade werden automatisch angepasst.',
pkClose: () => { if (P.busy) return; this._pkRun = (this._pkRun || 0) + 1; this.setState({ pk: null }); },
pkSteps: L.map((n, i) => ({ n: n, num: String(i + 1), bg: i === step ? HLc : (i < step ? '#43356f' : 'transparent'), bd: i <= step ? (i === step ? HLc : '#43356f') : '#43356f', col: i === step ? 'var(--qi,#fff)' : (i < step ? '#ecebff' : '#8d87c0'), fw: i === step ? '800' : '600', cur: i < step && !P.busy ? 'pointer' : 'default', go: () => { if (i < step && !P.busy) this.pkGo(i); } })),
pkCanBack: step > 0 && !P.busy && !(P.mode === 'import' && step === 2), pkBack: () => this.pkGo(step - 1), pkIsLast: step === L.length - 1, pkCanNext: step < L.length - 1 && (exp || (step === 1)), pkNext: () => { if (P.mode === 'import' && step === 1) { this.pkImport(); return; } this.pkGo(step + 1); },
pkNextLabel: P.mode === 'import' && step === 1 ? 'Importieren' : 'Weiter', pkBusy: !!P.busy,
pkSInhalt: exp && cur === 'Inhalt', pkSScenes: exp && cur === 'OBS-Szenen', pkSFiles: exp && cur === 'Dateien und Plugins', pkSSave: exp && cur === 'Speichern', pkIDrop: !exp && step === 0, pkIOver: !exp && step === 1, pkIRun: !exp && step === 2 };
const PR = P.prog || {}; Object.assign(out, { pkProgOn: !!P.prog, pkProgTxt: PR.txt || '', pkProgPct: Math.round(PR.pct || 0) + ' %', pkProgW: (PR.pct || 0) + '%', pkProgCol: PR.err ? '#ff3b5c' : PR.done ? '#3ddc84' : HLc, pkErr: P.err || '', pkHasErr: !!P.err });
if (exp) { const dk = (s.decks || []).find((d) => d.id === P.deckId) || { slots: [] }; const all = (dk.slots || []).filter(Boolean); const on = this.pkBtns(P);
Object.assign(out, { pkDeckName: dk.name || '', pkName: P.name || '', pkSetName: (e) => this.pkSet({ name: e.target.value }), pkFull: !!P.full, pkFullBd: P.full ? HLc : '#43356f', pkJsonBd: !P.full ? HLc : '#43356f', pkFullAria: P.full ? 'true' : 'false', pkJsonAria: !P.full ? 'true' : 'false', pkPickFull: () => this.pkSet({ full: true }), pkPickJson: () => this.pkSet({ full: false }),
pkBtnCount: on.length + ' von ' + all.length + ' Buttons', pkBtnAll: () => this.pkSet({ btnOff: {} }), pkBtnNone: () => { const o = {}; all.forEach((b) => { o[b.id] = true; }); this.pkSet({ btnOff: o }); },
pkBtnRows: all.map((b) => Object.assign({ label: b.label || '(ohne Name)', emoji: b.emoji || '', dot: b.color || '#43356f', info: (b.blocks || []).length + ' Blöcke' + ((b.triggers || []).length ? ' · ' + b.triggers.length + ' Trigger' : ''), flip: () => this.pkSet((p) => ({ btnOff: Object.assign({}, p.btnOff, { [b.id]: !(p.btnOff || {})[b.id] }) })) }, chk(!(P.btnOff || {})[b.id]))) });
const S = P.scan || {}; const R = this.pkSel(P); const conn = (s.obsConns || []).find((o) => o.id === S.conn);
const itemRows = (scene, items, d) => { const rows = []; this.pkWalkItems(items, (it, dd) => { const D = (S.det || {})[it.source] || {}; const nf = (D.filters || []).length; const kind = it.type === 'scene' ? 'Szene' : it.type === 'group' ? 'Gruppe' : this.pkKindName(D.kind || it.kind); rows.push({ name: it.source, kind: kind, pad: (8 + (d + dd) * 18) + 'px', filt: nf ? nf + (nf === 1 ? ' Filter' : ' Filter') : '', hasFilt: nf > 0, filtTip: (D.filters || []).map((f) => f.name + ' (' + f.kind + ')').join(', '), isScene: it.type !== 'input', eyeOn: it.enabled, eyeOff: !it.enabled, eyeCol: it.enabled ? '#ecebff' : '#5a5480', eyeTip: it.enabled ? 'In OBS sichtbar – klicken zum Ausblenden' : 'In OBS ausgeblendet – klicken zum Einblenden', eyeAria: it.enabled ? 'true' : 'false', nameCol: it.enabled ? '#ecebff' : '#8d87c0', eye: () => this.pkEye(scene, it), dev: this.PK_DEVICE.test(D.kind || it.kind || '') }); }, 0); return rows; };
const scRow = (n, inSel) => { const sc = S.scenes[n]; let ni = 0; this.pkWalkItems(sc.items, () => { ni++; }); const why = R.why[n] || []; const isOn = !!R.sel[n]; const open = !!(P.open || {})[n]; const D = (S.det || {})[n] || {};
return Object.assign({ name: n, why: why.length ? why.slice(0, 3).join(' · ') + (why.length > 3 ? ' …' : '') : (P.man || {})[n] === false ? 'von dir abgewählt' : '', hasWhy: !!why.length || (P.man || {})[n] === false, info: ni + (ni === 1 ? ' Quelle' : ' Quellen') + ((D.filters || []).length ? ' · ' + D.filters.length + ' Filter' : ''), open: open, chev: open ? 'rotate(90deg)' : 'none', flipOpen: () => this.pkSet((p) => ({ open: Object.assign({}, p.open, { [n]: !open }) })),
flip: () => { this.pkSet((p) => ({ man: Object.assign({}, p.man, { [n]: !isOn }) })); setTimeout(() => this.pkDetails(), 0); }, items: open ? itemRows(n, sc.items, 0) : [], nameCol: isOn ? '#ffffff' : '#a49fcf' }, chk(isOn)); };
const selN = (S.names || []).filter((n) => R.sel[n]); const rest = (S.names || []).filter((n) => !R.sel[n]);
Object.assign(out, { pkScanBusy: !!S.busy, pkScanErr: S.err || '', pkScanHasErr: !!S.err, pkScanOk: !!S.names, pkScanConn: conn ? 'OBS: ' + conn.name : '', pkRescan: () => { this.pkSet({ scan: null, files: null }); setTimeout(() => this.pkScan(), 0); }, pkPrefix: P.prefix || '', pkSetPrefix: (e) => { this.pkSet({ prefix: e.target.value }); setTimeout(() => this.pkDetails(), 0); },
pkScRows: selN.map((n) => scRow(n, true)), pkScCount: selN.length + (selN.length === 1 ? ' Szene wird exportiert' : ' Szenen werden exportiert'), pkScNone: !selN.length && !!S.names, pkRestN: rest.length, pkHasRest: rest.length > 0, pkRestOpen: !!P.restOpen, pkRestLabel: (P.restOpen ? 'Weitere Szenen ausblenden' : 'Weitere Szenen anzeigen') + ' (' + rest.length + ')', pkRestFlip: () => this.pkSet({ restOpen: !P.restOpen }), pkRestRows: P.restOpen ? rest.map((n) => scRow(n, false)) : [] });
const F = P.files || []; const fOn = F.filter((f) => !f.missing && !(P.fileOff || {})[f.path]); const tot = fOn.reduce((a, f) => a + (f.size || 0), 0); const PL = this.pkPlugins(P);
const devs = []; selN.forEach((n) => this.pkWalkItems(S.scenes[n].items, (it) => { const D = (S.det || {})[it.source] || {}; if (it.type === 'input' && this.PK_DEVICE.test(D.kind || it.kind || '') && devs.indexOf(it.source) < 0) devs.push(it.source); }));
Object.assign(out, { pkFilesBusy: !!P.filesBusy || !P.files, pkFileRows: F.map((f) => Object.assign({ name: this.pkBase(f.path), path: f.path, cat: CATN[f.cat] || f.cat, size: f.missing ? 'nicht gefunden' : (f.demo ? 'nur in der App' : fmtB(f.size)), sizeCol: f.missing ? '#ff8fa6' : '#8d87c0', from: (f.dir ? 'aus Ordner ' + this.pkBase(f.dir) + ' · ' : '') + (f.from || []).join(', '), flip: () => { if (f.missing) return; this.pkSet((p) => ({ fileOff: Object.assign({}, p.fileOff, { [f.path]: !(p.fileOff || {})[f.path] }) })); }, op: f.missing ? '.55' : '1' }, chk(!f.missing && !(P.fileOff || {})[f.path]))),
pkFileSum: fOn.length + (fOn.length === 1 ? ' Datei' : ' Dateien') + ' · ' + fmtB(tot) + (F.some((f) => f.missing) ? ' · ' + F.filter((f) => f.missing).length + ' nicht gefunden' : ''), pkNoFiles: !!P.files && !F.length, pkBig: tot > 300 * 1048576, pkBigTxt: 'Das Paket wird ' + fmtB(tot * 1.37) + ' groß – große Videos lieber abwählen oder getrennt weitergeben.',
pkPlugRows: PL.map((p) => { const k = p.mod || p.name; return Object.assign({ name: p.name, ver: p.ver ? 'Version ' + p.ver : (p.mod ? '' : 'nicht in OBS Performance gefunden'), used: 'benutzt von: ' + p.used.join(', '), flip: () => this.pkSet((q) => ({ plugOff: Object.assign({}, q.plugOff, { [k]: !(q.plugOff || {})[k] }) })) }, chk(!(P.plugOff || {})[k])); }), pkHasPlug: PL.length > 0, pkNoPlug: !!S.names && !PL.length,
pkDevTxt: devs.join(', '), pkHasDev: devs.length > 0, pkSum: [on.length + ' Buttons aus „' + (dk.name || '') + '“'].concat(P.full ? [selN.length + ' OBS-Szenen', fOn.length + ' Dateien (' + fmtB(tot) + ')', PL.filter((p) => !(P.plugOff || {})[p.mod || p.name]).length + ' Plugins (als Hinweis mit Version)'] : ['ohne Dateien und OBS-Szenen']).join(' · '),
pkDoExport: () => this.pkExport(), pkExpLabel: P.busy ? 'Exportiere …' : (P.enc ? 'Verschlüsselt exportieren' : 'Exportieren'), pkExpOp: P.enc && !P.keySaved ? '.5' : '1' });
const enc = !!P.enc; Object.assign(out, { pkTrue: true, pkEnc: enc, pkEncAria: enc ? 'true' : 'false', pkEncBg: enc ? HLc : '#35295f', pkEncLeft: enc ? '21px' : '3px', pkEncLocked: false, pkEncCursor: 'pointer', pkForcedTxt: '', pkEncToggle: () => { if (P.enc) this.pkSet({ enc: false, keySaved: false }); else this.pkSet({ enc: true, key: P.key || this.xkeyNew(), keySaved: false }); }, pkKey: P.key || '', pkQr: enc && P.key ? this.qrDataUrl(P.key, 168) : '', pkCopyKey: () => this.copyFlash('pk', P.key), pkCopied: this.state.keyCopied === 'pk' ? 'true' : 'false', pkCopyLbl: this.state.keyCopied === 'pk' ? '✓ Kopiert' : 'Kopieren', pkSavedAria: P.keySaved ? 'true' : 'false', pkSavedBg: P.keySaved ? HLc : 'transparent', pkSavedBorder: P.keySaved ? HLc : '#5a5480', pkSavedOp: P.keySaved ? '1' : '0', pkSavedFlip: () => this.pkSet({ keySaved: !P.keySaved }) }); }
else { const d = P.data; Object.assign(out, { pkPick: (e) => { const f = e && e.target && e.target.files && e.target.files[0]; if (f) this.pkFile(f); if (e && e.target) e.target.value = ''; }, pkDragOver: (e) => { e.preventDefault(); }, pkDrop: (e) => { e.preventDefault(); const f = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0]; if (f) this.pkFile(f); }, pkNeedKey: !!P.file && !!P.isEnc && !d, pkFileName: P.fileName || '', pkKeyIn: P.keyIn || '', pkKS: this.keySegs('pk', P.fileName || '', P.keyIn, (v) => this.pkUnlock(v)), pkSetKeyIn: (e) => this.pkSet({ keyIn: e.target.value }), pkUnlock: () => this.pkUnlock(((this._ks || {}).pk || {}).v || P.keyIn || ''), pkKeyKey: (e) => { if (e.key === 'Enter') this.pkUnlock(e.target.value); }, pkLoading: !!P.loading });
if (d) { const ex = this.pkDeckMatch(d.deck); const nB = (d.deck.slots || []).filter(Boolean).length; const NOW = P.obsNow || {}; const exS = NOW.scenes || [], exI = NOW.inputs || []; const obs = d.obs; const SY = (this.sysLoad() || {}).plugins || [];
const radio = (key, val) => ({ bd: (P.deckMode || 'new') === val ? HLc : '#43356f', aria: (P.deckMode || 'new') === val ? 'true' : 'false', pick: () => this.pkSet({ deckMode: val }) });
const nFiles = (d.files || []).length, size = (d.files || []).reduce((a, f) => a + (f.size || 0), 0);
Object.assign(out, { pkPkgName: d.name || (d.deck || {}).name || 'Paket', pkPkgInfo: [nB + ' Buttons', obs ? obs.scenes.length + ' OBS-Szenen' : '', nFiles ? nFiles + ' Dateien (' + fmtB(size) + ')' : '', d.exportedAt ? 'erstellt ' + new Date(d.exportedAt).toLocaleDateString('de-DE') : ''].filter(Boolean).join(' · '),
pkDeckEx: !!ex, pkDeckExName: ex ? ex.name : '', pkRNew: radio('deckMode', 'new'), pkRMerge: radio('deckMode', 'merge'), pkROver: radio('deckMode', 'over'), pkDeckNew: (P.deckMode || 'new') === 'new', pkDeckName: P.deckName || '', pkSetDeckName: (e) => this.pkSet({ deckName: e.target.value }),
pkHasObs: !!obs, pkObsOff: !!obs && !!NOW.off, pkObsLoading: !!obs && !P.obsNow, pkObsRetry: () => { this.pkSet({ obsNow: null }); this.pkObsNow(); },
pkIScRows: obs && NOW.scenes ? obs.scenes.map((sc) => { const has = exS.indexOf(sc.name) >= 0; const m = (P.scMode || {})[sc.name] || (has ? 'keep' : 'create'); return { name: sc.name, state: has ? 'gibt es schon' : 'neu', stCol: has ? '#ffb86b' : '#3ddc84', opts: has ? [{ v: 'keep', t: 'Vorhandene behalten' }, { v: 'copy', t: 'Als Kopie anlegen' }] : [{ v: 'create', t: 'Anlegen' }, { v: 'keep', t: 'Überspringen' }], val: m, set: (e) => { const v = e.target.value; this.pkSet((p) => ({ scMode: Object.assign({}, p.scMode, { [sc.name]: v }) })); } }; }) : [],
pkIScHas: !!(obs && NOW.scenes), pkSrcConf: obs && NOW.inputs ? Object.keys(obs.inputs).filter((n) => exI.indexOf(n) >= 0).length : 0, pkSrcUse: (P.srcMode || 'use') === 'use', pkSrcUseBd: (P.srcMode || 'use') === 'use' ? HLc : '#43356f', pkSrcCopyBd: P.srcMode === 'copy' ? HLc : '#43356f', pkSrcPickUse: () => this.pkSet({ srcMode: 'use' }), pkSrcPickCopy: () => this.pkSet({ srcMode: 'copy' }),
pkIFiles: nFiles ? nFiles + ' Dateien (' + fmtB(size) + ') → Importe' + ((typeof window !== 'undefined' && window.BL0KZ_SEP) || '\\') + 'Decks' + ((typeof window !== 'undefined' && window.BL0KZ_SEP) || '\\') + String(((P.deckMode || 'new') === 'new' ? P.deckName : '') || d.name || 'Deck').replace(/[\\/:*?"<>|]+/g, '-') : '', pkHasIFiles: nFiles > 0,
pkIPlugRows: (d.plugins || []).map((p) => { const have = SY.find((x) => x.mod && x.mod === p.mod); const k = p.mod || p.name; const off = !!(P.plugOff || {})[k]; return Object.assign({ name: p.name, st: have ? 'installiert' + (have.ver ? ' (' + have.ver + ')' : '') + (p.ver && have.ver && have.ver !== p.ver ? ' · im Paket: ' + p.ver : '') : 'fehlt' + (p.ver ? ' · im Paket: ' + p.ver : ''), stCol: have ? '#7fe3a3' : '#ff8fa6', hint: off ? 'wird weggelassen – Quellen und Filter davon werden nicht angelegt' : 'benutzt von: ' + (p.used || []).join(', '), flip: () => this.pkSet((q) => ({ plugOff: Object.assign({}, q.plugOff, { [k]: !off }) })) }, chk(!off)); }), pkHasIPlug: (d.plugins || []).length > 0, pkPlugGo: () => { this.setState({ pk: null, view: 'perf' }); },
pkIDevTxt: obs ? Object.keys(obs.inputs).filter((n) => obs.inputs[n].device).join(', ') : '', pkHasIDev: !!obs && Object.keys(obs.inputs).some((n) => obs.inputs[n].device) }); }
Object.assign(out, { pkLog: (P.log || []).map((t) => ({ t: t, col: /^⚠/.test(t) ? '#ffd9b0' : '#c9c4ef' })), pkHasLog: !!(P.log || []).length, pkFolder: P.folder || '', pkHasFolder: !!P.folder && !P.busy, pkOpenFolder: () => this.openFolder(P.folder), pkDone: !!PR.done || !!PR.err, pkFinish: () => this.setState({ pk: null }) }); }
return out; }
pkKindName(k) { const M = { image_source: 'Bild', color_source_v3: 'Farbe', color_source: 'Farbe', browser_source: 'Browser', ffmpeg_source: 'Medien', vlc_source: 'VLC-Playlist', text_gdiplus_v3: 'Text', text_gdiplus_v2: 'Text', text_ft2_source_v2: 'Text', slideshow_v2: 'Diashow', slideshow: 'Diashow', dshow_input: 'Kamera/Gerät', v4l2_input: 'Kamera', av_capture_input: 'Kamera', wasapi_input_capture: 'Mikrofon', wasapi_output_capture: 'Desktop-Audio', wasapi_process_output_capture: 'Anwendungsaudio', pulse_input_capture: 'Mikrofon', pulse_output_capture: 'Desktop-Audio', game_capture: 'Spielaufnahme', window_capture: 'Fenster', monitor_capture: 'Bildschirm', xshm_input: 'Bildschirm' }; return M[k] || k || 'Quelle'; }
PLUG_PATH_HINT = { 'obs-shaderfilter': 'Shader-Dateien und Beispiele (examples)', 'advanced-masks': 'Masken-Bilder', 'streamfx': 'Shader- und Effekt-Dateien', 'advanced-scene-switcher': 'Dateien und Programme in Makros', 'source-record': 'Aufnahme-Ordner', 'vertical-canvas': 'Aufnahme- und Replay-Ordner', 'dir-watch-media': 'überwachter Ordner', 'obs-text-slideshow': 'Text-Dateien', 'replay-source': 'Replay-Ordner', 'obs-backgroundremoval': 'Modell- und Bilddateien', 'obs-localvocal': 'Modell- und Ausgabedateien' };
obNorm(p) { return String(p || '').replace(/\\/g, '/').replace(/\/+$/, '').toLowerCase(); }
obPaths(o, out, d) { out = out || {}; d = d || 0; if (d > 40) return out; if (typeof o === 'string') { const p = this.pkPathOf(o); if (p) out[p] = 1; return out; } if (Array.isArray(o)) { o.forEach((x) => this.obPaths(x, out, d + 1)); return out; } if (o && typeof o === 'object') Object.keys(o).forEach((k) => this.obPaths(o[k], out, d + 1)); return out; }
obPathStats(paths, root, asset) { const R = this.obNorm(root), A = this.obNorm(asset); const st = { obs: [], asset: [], other: [], plug: {} };
paths.forEach((p) => { const n = this.obNorm(p); const m = /\/data\/obs-plugins\/([^/]+)\//.exec(n) || /\/obs-studio\/plugins\/([^/]+)\//.exec(n); if (m) st.plug[m[1]] = (st.plug[m[1]] || 0) + 1;
if (A && (n === A || n.indexOf(A + '/') === 0)) st.asset.push(p); else if ((R && (n === R || n.indexOf(R + '/') === 0)) || m) st.obs.push(p); else st.other.push(p); }); return st; }
obExpStats() { const O = this.state.ob; if (!O) return null; const k = (O.root || '') + '|' + (O.assetDir || ''); if (this._obES && this._obES.k === k) return this._obES.v; const v = this.obPathStats(Object.keys(this.obPaths(Object.values(this._scFull || {}))), O.root, O.assetDir); const sp = {}; Object.values(this._scFull || {}).forEach((sc) => { const M = ((sc || {}).modules || {})['scripts-tool']; (Array.isArray(M) ? M : []).forEach((x) => { if (x && x.path) sp[this.obNorm(x.path)] = x.path; }); }); v.scripts = Object.values(sp); v.other = v.other.filter((p) => !sp[this.obNorm(p)]); this._obES = { k: k, v: v }; return v; }
obAssetSet(p) { const inv = this.obInv(); const d = String(p || '').trim().replace(/[\\/]+$/, ''); this.obSet({ assetDir: d, assetSize: null }); if (d && inv) inv('dir_size', { path: d, skip: [] }).then((n) => this.obSet({ assetSize: n })).catch(() => this.obSet({ assetSize: 0 })); }
obRewriteRules(D, root, assetOld, assetNew) { const rules = []; const P = D.pack || {}; const nr = String(root || '').replace(/[\\/]+$/, ''); if (!nr) return rules;
if (assetOld && assetNew && this.obNorm(assetOld) !== this.obNorm(assetNew)) rules.push({ old: assetOld, nw: assetNew });
const roots = {}; if (P.root) roots[this.obNorm(P.root)] = P.root; Object.keys(this.obPaths(D.tabs)).forEach((p) => { const n = p.replace(/\\/g, '/'); const i = n.toLowerCase().indexOf('/data/obs-plugins/'); if (i > 0) roots[n.slice(0, i).toLowerCase()] = p.slice(0, i); });
Object.keys(roots).forEach((k) => { if (k !== this.obNorm(nr)) rules.push({ old: roots[k], nw: nr }); });
rules.push({ re: /([a-zA-Z]:[\\/](?:ProgramData|Users[\\/][^\\/]+[\\/]AppData[\\/]Roaming)[\\/]obs-studio[\\/]plugins[\\/])([^\\/]+)[\\/]data(?=[\\/])/gi, fn: (m, a, mod) => { const fw = m.indexOf('/') >= 0 && m.indexOf('\\') < 0; const t = nr + '\\data\\obs-plugins\\' + mod; return fw ? t.replace(/\\/g, '/') : t; } });
return rules.sort((a, b) => String(b.old || '').length - String(a.old || '').length); }
obRewrite(obj, rules) { if (!rules.length) return { v: obj, n: 0 }; let n = 0; const esc = (x) => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const R = rules.map((r) => { if (r.re) return r; const parts = String(r.old).replace(/[\\/]+$/, '').split(/[\\/]+/).map(esc); return { re: new RegExp(parts.join('[\\\\/]+') + '(?=[\\\\/]|$|")', 'gi'), fn: (m) => { const fw = m.indexOf('/') >= 0 && m.indexOf('\\') < 0; return fw ? String(r.nw).replace(/\\/g, '/') : String(r.nw).replace(/\//g, '\\'); } }; });
const fix = (s) => { let o = s; let enc = false; if (/^file:/i.test(o) && o.indexOf('%') >= 0) { try { o = decodeURI(o); enc = true; } catch (e) {} } let ch = false; R.forEach((r) => { const o2 = o.replace(r.re, r.fn); if (o2 !== o) { ch = true; o = o2; } }); if (ch) n++; return ch ? (enc ? encodeURI(o) : o) : s; };
const walk = (x) => { if (typeof x === 'string') return fix(x); if (Array.isArray(x)) return x.map(walk); if (x && typeof x === 'object') { const r = {}; Object.keys(x).forEach((k) => { r[k] = walk(x[k]); }); return r; } return x; }; return { v: walk(obj), n: n }; }
obInv() { const T = typeof window !== 'undefined' && window.__TAURI__; return T && T.core ? T.core.invoke : null; }
obSet(o) { this.setState((st) => ({ ob: st.ob ? Object.assign({}, st.ob, typeof o === 'function' ? o(st.ob) : o) : st.ob })); }
obWait(id, from, to, label) { const T = window.__TAURI__; return new Promise(async (res, rej) => { this._obW = this._obW || {}; this._obW[id] = { res: res, rej: rej, from: from, to: to, label: label };
if (!this._obUn) this._obUn = await T.event.listen('plugin-progress', (ev) => { const P = ev.payload || {}; const W = (this._obW || {})[P.id]; if (!W) return; if (P.error) { delete this._obW[P.id]; W.rej(new Error(P.error)); return; } if (P.finished) { delete this._obW[P.id]; W.res(P); return; }
const f = P.total ? P.done / P.total : 0; const mb = (n) => (n / 1048576).toFixed(n > 104857600 ? 0 : 1).replace('.', ',') + ' MB'; this.obSet({ prog: { pct: W.from + (W.to - W.from) * f, txt: W.label + (P.total ? ' · ' + mb(P.done) + ' von ' + mb(P.total) : '') } }); }); }); }
obFmt(n) { n = n || 0; return n >= 1073741824 ? (n / 1073741824).toFixed(1).replace('.', ',') + ' GB' : n >= 1048576 ? (n / 1048576).toFixed(n >= 104857600 ? 0 : 1).replace('.', ',') + ' MB' : n >= 1024 ? Math.round(n / 1024) + ' KB' : n + ' B'; }
obFaces() { const out = {}; const walk = (o) => { if (Array.isArray(o)) { o.forEach(walk); return; } if (!o || typeof o !== 'object') return; if (o.settings && o.settings.font && o.settings.font.face) { const f = String(o.settings.font.face).trim(); if (f) out[f] = (out[f] || 0) + 1; } Object.keys(o).forEach((k) => { if (o[k] && typeof o[k] === 'object') walk(o[k]); }); }; Object.values(this._scFull || {}).forEach((J) => walk((J && J.sources) || [])); return Object.keys(out).sort((a, b) => a.localeCompare(b)); }
async obOpenExport() { const inv = this.obInv(); if (!inv) { this.notify('Der OBS-Export funktioniert nur in der App'); return; } const od = this.obsDirLoad(); const C = this.state.obsCfg || {};
if (!od || !od.rootPath) { this.notify('Erst oben rechts den OBS-Ordner wählen'); return; } if (!C.profiles) { this.notify('Die OBS-Einstellungen sind noch nicht eingelesen – oben den OBS-Ordner nochmal wählen'); return; }
const SY = this.sysLoad() || {}; const meta = Object.keys(this.state.obsLive || {}).map((k) => (this.state.obsLive[k] || {}).meta).find((m) => m && m.ver) || {};
this.setState({ ob: { mode: 'export', step: 0, keys: false, withProg: true, name: 'OBS-' + new Date().toISOString().slice(0, 10), root: od.rootPath, obsVer: meta.ver || SY.obsVer || '', plugins: null, plugOff: {}, fonts: null, fontOff: {}, progSize: null, enc: false, key: '', keySaved: false, assetDir: '', assetSize: null } });
try { const mods = (SY.plugins || []).map((p) => p.mod).filter(Boolean); const PF = mods.length ? await inv('obs_plugin_files', { root: od.rootPath, mods: mods }) : []; const plugs = (SY.plugins || []).map((p) => { const F = PF.find((x) => x.module === p.mod) || { items: [], size: 0, layout: '' }; const v = this.plugVendor(p); return { mod: p.mod, name: p.name || p.mod, ver: p.ver || '', repo: p.repo || '', dl: p.dl || '', vendorUrl: v.url, items: F.items, size: F.size, layout: F.layout }; });
const skip = ['config', 'portable_mode.txt'].concat(...plugs.map((p) => ['obs-plugins/64bit/' + p.mod + '.dll', 'obs-plugins/64bit/' + p.mod + '.pdb', 'data/obs-plugins/' + p.mod].map((x) => x.toLowerCase())));
this.obSet({ plugins: plugs, progSkip: skip }); const faces = this.obFaces(); const FF = faces.length ? await inv('font_find', { faces: faces }) : []; const fl = await inv('fs_stat', { paths: [].concat(...FF.map((x) => x.files)) }); let k = 0; const fonts = FF.map((x) => ({ face: x.face, files: x.files.map((f) => ({ path: f, size: fl[k++] || 0 })) }));
this.obSet({ fonts: fonts }); const ps = await inv('dir_size', { path: od.rootPath, skip: skip }); this.obSet({ progSize: ps }); }
catch (e) { this.obSet({ err: 'Konnte OBS nicht vollständig einlesen: ' + (e && e.message || e) }); } }
obSteps(O) { return O.mode === 'export' ? ['Inhalt', 'Plugins', 'Schriften', 'Speichern'] : ['Datei', 'Ziel & OBS', 'Plugins', 'Auswahl', 'Import']; }
obGo(n) { const O = this.state.ob; if (!O || O.busy) return; const L = this.obSteps(O); if (n < 0 || n >= L.length) return; if (O.mode === 'import' && n >= 1 && !O.D) return; this.obSet({ step: n, err: '' }); if (O.mode === 'import' && L[n] === 'Auswahl') this.obScanTarget(); if (O.mode === 'import' && L[n] === 'Ziel & OBS' && !(this.state.obsVers || []).length) this.obsVersLoad(); }
obScriptPaths(D) { const out = []; const seen = {}; (((D.tabs || {}).scenes || {}).entries || []).forEach((e) => { const M = ((e.data || {}).modules || {})['scripts-tool']; (Array.isArray(M) ? M : []).forEach((x) => { const p = String((x && x.path) || '').trim(); if (p && !seen[p.toLowerCase()]) { seen[p.toLowerCase()] = 1; out.push(p); } }); }); return out; }
async obScriptsCollect(D, O, items) { const inv = this.obInv(); const res = []; const A = this.obNorm(O.assetDir || ''), R = this.obNorm(O.root || ''); let n = 0;
for (const p of this.obScriptPaths(D)) { const np = this.obNorm(p); if (A && np.indexOf(A + '/') === 0) continue; if (R && np.indexOf(R + '/data/obs-plugins/frontend-tools/') === 0) continue;
let ok = false; try { ok = await inv('fs_exists', { path: p }); } catch (e) {} if (!ok) { res.push({ path: p, missing: true }); continue; }
n++; const base = p.split(/[\\/]/).pop(); const dir = p.slice(0, p.length - base.length).replace(/[\\/]+$/, ''); const nd = this.obNorm(dir); let whole = false;
if (dir && nd.split('/').length > 2 && !(A && (A === nd || A.indexOf(nd + '/') === 0)) && !(R && (R === nd || R.indexOf(nd + '/') === 0))) { try { const sz = await inv('dir_size', { path: dir, skip: [] }); whole = sz > 0 && sz <= 25 * 1024 * 1024; } catch (e) {} }
const zd = 'scripts/' + n; if (whole) items.push({ zip: zd, src: dir }); else items.push({ zip: zd + '/' + base, src: p }); res.push({ path: p, dir: whole ? dir : '', zip: zd + '/' + base, zdir: zd }); }
return res; }
async obExport() { const O = this.state.ob; const inv = this.obInv(); if (!O || O.busy || !inv) return; const needKey = O.keys || O.enc; if (needKey && !O.keySaved) { this.notify('Bitte erst bestätigen, dass du den Schlüssel gesichert hast'); return; }
this.obSet({ busy: true, err: '', prog: { pct: 1, txt: 'Bereite vor …' } });
try { const sel = {}; this.OCFG_TABS.forEach((t) => { sel[t[0]] = true; }); if (O.keys) sel.secrets = true; const D = this.obsPayload(sel); const plugs = (O.plugins || []).filter((p) => !(O.plugOff || {})[p.mod]); const fonts = []; const seen = {};
(O.fonts || []).forEach((f) => { if ((O.fontOff || {})[f.face]) return; f.files.forEach((x) => { const b = String(x.path).split(/[\\/]/).pop(); if (seen[b.toLowerCase()]) return; seen[b.toLowerCase()] = 1; fonts.push({ face: f.face, src: x.path, zip: 'fonts/' + b, size: x.size }); }); });
D.pack = { v: 1, program: O.withProg ? { ver: O.obsVer || '', size: O.progSize || 0 } : null, plugins: plugs.map((p) => ({ mod: p.mod, name: p.name, ver: p.ver, repo: p.repo, dl: p.dl, vendorUrl: p.vendorUrl, size: p.size, layout: p.layout })), fonts: fonts.map((f) => ({ face: f.face, zip: f.zip, size: f.size })), keys: !!O.keys, root: O.root, assets: O.assetDir ? { name: O.assetDir.split(/[\\/]/).pop() || 'Assets', path: O.assetDir, size: O.assetSize || 0 } : null };
const items = [{ zip: 'bl0kz.json', text: JSON.stringify(D) }]; if (O.withProg) items.push({ zip: 'program', src: O.root, skip: O.progSkip || ['config'] }); plugs.forEach((p) => (p.items || []).forEach((it) => items.push({ zip: it.zip, src: it.src }))); fonts.forEach((f) => items.push({ zip: f.zip, src: f.src })); if (D.pack.assets) items.push({ zip: 'assets/' + D.pack.assets.name, src: O.assetDir }); this.obSet({ prog: { pct: 2, txt: 'Sammle Skripte …' } }); D.pack.scripts = await this.obScriptsCollect(D, O, items); items[0].text = JSON.stringify(D);
const PT = window.BL0KZ_PATHS || {}; const SEP = window.BL0KZ_SEP || '\\'; let base = String(O.name || 'OBS').trim().replace(/[\\/:*?"<>|]+/g, '-') || 'OBS'; let out = PT.exports + SEP + base + '.bl0kz'; let i = 2; while (await inv('fs_exists', { path: out })) out = PT.exports + SEP + base + ' (' + (i++) + ').bl0kz';
const w = this.obWait('__opack', 2, 99, 'Packe'); await inv('pack_create', { id: '__opack', out: out, password: needKey ? this.xkeyNorm(O.key) : null, items: items }); const r = await w;
this.log('OBS', 'OBS exportiert: ' + out + ' (' + this.obFmt(r.size) + (needKey ? ', verschlüsselt' : '') + ')'); this.obSet({ busy: false, done: true, prog: { pct: 100, done: true, txt: 'Fertig: ' + out.split(/[\\/]/).pop() + ' · ' + this.obFmt(r.size) }, outPath: out }); this.notify('OBS exportiert'); }
catch (e) { this.obSet({ busy: false, prog: { pct: 100, err: true, txt: 'Export fehlgeschlagen: ' + (e && e.message || e) } }); } }
obOpenImport() { if (!this.obInv()) { this.notify('Der OBS-Import funktioniert nur in der App'); return; } const od = this.obsDirLoad(); this.setState({ ob: { mode: 'import', step: 0, tgt: od && od.rootPath ? 'obs' : 'folder', dir: '', keyIn: '', sel: {}, plugOff: {}, plugVer: {}, fontOff: {}, scMode: {} } }); }
obPickFile() { this.pickPath('file', (p) => this.obLoadFile(p), { dir: 'exports', accept: '.zip,.bl0kz,.json' }); }
async obLoadFile(path) { if (this._ks) delete this._ks.ob; const inv = this.obInv(); this.obSet({ err: '', path: path, D: null, probe: null, loading: true });
try { const pr = await inv('pack_probe', { path: path }); if (!pr.zip) { const txt = pr.size > 64 * 1024 * 1024 ? '' : await inv('fs_read_text', { path: path }); const what = this.fileWhat(txt); if (what !== 'obs') { this.obSet({ loading: false, path: '', err: this.wrongFile('obs', what) }); return; } this.setState({ ob: null }); this.xferOpen('import', 'obs'); setTimeout(() => this.xferLoad(txt, path.split(/[\\/]/).pop(), null), 0); this.notify('Älterer OBS-Export – wird mit dem bisherigen Import geöffnet'); return; }
this.obSet({ probe: pr, loading: false }); if (!pr.encrypted) await this.obUnlock(''); }
catch (e) { this.obSet({ loading: false, err: String(e && e.message || e) }); } }
async obUnlock(k) { const O = this.state.ob; const inv = this.obInv(); if (!O || !O.path) return; const pw = k ? this.xkeyNorm(k) : ''; if (O.probe && O.probe.encrypted && pw.length < 21) { this.obSet({ err: 'Der Schlüssel hat 21 Zeichen (ohne Bindestriche).' }); return; } this.obSet({ busy: true, err: '' });
try { const D = JSON.parse(await inv('pack_read', { path: O.path, password: pw || null, name: 'bl0kz.json' })); if (!D || D.format !== 'bl0kz-obs-settings') throw new Error('Das ist kein OBS-Export von bl0kz'); const L = await inv('pack_list', { path: O.path }); const P = D.pack || {};
const sel = {}; Object.keys(D.tabs || {}).forEach((k2) => { sel[k2] = true; }); if (D.secrets) sel.secrets = true; ((D.tabs.scenes || {}).entries || []).forEach((e) => { sel['sc:' + e.target] = true; }); sel.fonts = true; sel.assets = true; sel.assetRepoint = true;
const od = this.obsDirLoad(); const progMode = O.tgt === 'obs' ? 'keep' : (P.program ? 'pack' : 'download');
this.obSet({ D: D, pw: pw, entries: L, busy: false, step: 1, sel: sel, progMode: progMode, ver: '', assetTo: '' }); if (!(this.state.obsVers || []).length) this.obsVersLoad(); }
catch (e) { this.obSet({ busy: false, err: String(e && e.message || e) }); } }
obAssetTo(O) { const P = ((O && O.D) || {}).pack || {}; const A = P.assets; if (!A) return ''; if (O.assetTo) return String(O.assetTo).trim().replace(/[\\/]+$/, ''); if (O.tgt === 'folder') { const r = this.obRoot(O); return r ? r + '\\assets\\' + A.name : ''; } return A.path; }
obRoot(O) { const od = this.obsDirLoad(); return O.tgt === 'folder' ? String(O.dir || '').trim().replace(/[\\/]+$/, '') : (od && od.rootPath) || ''; }
obPortable(O) { const od = this.obsDirLoad(); return O.tgt === 'folder' || !!(od && od.portable); }
async obCfgDir(O) { const root = this.obRoot(O); return this.obPortable(O) ? root + '\\config\\obs-studio' : await this.obsCfgDefault(); }
async obScanTarget() { const O = this.state.ob; const inv = this.obInv(); if (!O || !inv) return; try { const cfg = await this.obCfgDir(O); const L = (await inv('fs_exists', { path: cfg + '\\basic\\scenes' })) ? await inv('fs_list', { root: cfg + '\\basic\\scenes', skip: [] }) : []; const have = L.map((x) => String(x.rel).toLowerCase()).filter((x) => /\.json$/.test(x) && x.indexOf('/') < 0 && x.indexOf('\\') < 0);
const [sys, usr] = await inv('font_dirs'); const P = (O.D || {}).pack || {}; const fx = []; for (const f of P.fonts || []) { const b = f.zip.split('/').pop(); fx.push((await inv('fs_exists', { path: sys + '\\' + b })) || (await inv('fs_exists', { path: usr + '\\' + b }))); } this.obSet({ tgtScenes: have, fontHave: fx }); } catch (e) { this.obSet({ tgtScenes: [], fontHave: [] }); } }
async obPlugVers(p) { if (!p.repo) return; try { const L = await this.ghReleases(p.repo); const vs = L.filter((x) => !x.prerelease && this.plugAsset(x, 32)).map((x) => x.tag_name); this.obSet((o) => ({ plugVers: Object.assign({}, o.plugVers, { [p.mod]: vs }) })); } catch (e) { this.notify(e.message); } }
async obPlugAllUpd() { const O = this.state.ob; const P = ((O && O.D) || {}).pack || {}; const pv = Object.assign({}, O.plugVer || {}); for (const p of P.plugins || []) { if (!p.repo || (O.plugOff || {})[p.mod]) continue; try { const L = await this.ghReleases(p.repo); const top = L.find((x) => !x.prerelease && this.plugAsset(x, 32)); if (top && this.vcmp(top.tag_name.replace(/^v/i, ''), String(p.ver || '0').replace(/^v/i, '')) > 0) pv[p.mod] = top.tag_name; } catch (e) { this.notify(e.message); break; } } this.obSet({ plugVer: pv }); }
async obImport() { const O = this.state.ob; const inv = this.obInv(); if (!O || !O.D || O.busy || !inv) return; const D = O.D, P = D.pack || {}, sel = O.sel || {}; const notes = []; const L = this.obSteps(O);
const prog = (txt, pct, extra) => this.obSet({ prog: Object.assign({ txt: txt, pct: pct }, extra || {}) }); const fail = (m) => { this.obSet({ busy: false }); prog(m, 100, { err: true }); this.log('OBS', 'OBS-Import fehlgeschlagen: ' + m); };
this.obSet({ busy: true, step: L.indexOf('Import'), log: [] });
try { const root = this.obRoot(O); const toDir = O.tgt === 'folder'; const portable = this.obPortable(O); if (!root) { fail(toDir ? 'Bitte einen Zielordner wählen.' : 'Erst oben auf der Seite den OBS-Ordner wählen.'); return; }
if (Object.keys(this.obsW || {}).some((k) => this.obsW[k] && this.obsW[k].ok) && !toDir) { fail('OBS läuft noch (bl0kz ist verbunden) – bitte OBS schließen und nochmal auf Importieren klicken.'); return; }
prog('Prüfe, ob OBS geschlossen ist …', 2); if (await inv('obs_running')) { fail('OBS läuft noch – bitte OBS schließen und nochmal auf Importieren klicken.'); return; }
let obsMajor = Number(String(P.program && O.progMode === 'pack' ? P.program.ver : (O.ver || D.obsVersion || (this.sysLoad() || {}).obsVer || '32')).split('.')[0]) || 32;
// 1) OBS-Programm
if (O.progMode === 'pack' && P.program) { const w = this.obWait('__oprog', 3, 40, 'OBS ' + (P.program.ver || '') + ' aus der Sicherung'); await inv('pack_extract', { id: '__oprog', path: O.path, password: O.pw || null, rules: [{ from: 'program/', to: root }] }); const r = await w; notes.push('OBS ' + (P.program.ver || '') + ' aus der Sicherung entpackt (' + r.files + ' Dateien)'); }
else if (O.progMode === 'download') { prog('Suche OBS ' + (O.ver || 'neueste Version') + ' auf GitHub …', 3); const gh = async (u) => { const r = await fetch('https://api.github.com/repos/obsproject/obs-studio/releases/' + u, { headers: { Accept: 'application/vnd.github+json' } }); return r.ok ? r.json() : null; };
let rel = O.ver ? await gh('tags/' + encodeURIComponent(O.ver)) : await gh('latest'); if (!rel) { fail('OBS ' + (O.ver || '') + ' wurde auf GitHub nicht gefunden (oder GitHub-Limit erreicht).'); return; } const z = (rel.assets || []).find((a) => /-Windows(-x64)?\.zip$/i.test(a.name) && !/PDB|arm64/i.test(a.name)); if (!z) { fail('Für OBS ' + rel.tag_name + ' gibt es keine ZIP-Datei für Windows.'); return; }
const w = this.obWait('__oobs', 3, 40, 'OBS ' + rel.tag_name); await inv('obs_install_zip', { id: '__oobs', url: z.browser_download_url, root: root }); await w; notes.push('OBS ' + rel.tag_name + ' heruntergeladen und installiert'); obsMajor = Number(String(rel.tag_name).split('.')[0]) || obsMajor; }
if (portable) await inv('fs_write_text', { path: root + '\\portable_mode.txt', content: '', backup: null });
// 2) Einstellungen, Szenen & Quellen
const cfg = portable ? root + '\\config\\obs-studio' : await this.obsCfgDefault(); prog('Schreibe Einstellungen …', 42);
const ren = {}; const have = (this.state.ob.tgtScenes || []); ((D.tabs.scenes || {}).entries || []).forEach((e) => { const f = e.target.slice(7); if (sel['sc:' + e.target] === false) return; if (have.indexOf(f.toLowerCase()) >= 0 && (O.scMode || {})[e.target] === 'copy') { const base = f.replace(/\.json$/i, ''); let nf = base + ' (Import).json', k = 2; while (have.indexOf(nf.toLowerCase()) >= 0) nf = base + ' (Import ' + (k++) + ').json'; ren[f] = { file: nf, name: String((e.data || {}).name || base) + ' (Import' + (k > 2 ? ' ' + (k - 1) : '') + ')' }; } });
const AS = P.assets; const aTo = AS ? this.obAssetTo(this.state.ob) : ''; if (AS && sel.assets !== false) { if (!aTo) { fail('Bitte einen Zielordner für den Asset-Ordner wählen.'); return; } const keepOwn = this.obNorm(aTo) === this.obNorm(AS.path); const w = this.obWait('__oasset', 41, 42, 'Asset-Ordner „' + AS.name + '“'); await inv('pack_extract', { id: '__oasset', path: O.path, password: O.pw || null, rules: [{ from: 'assets/' + AS.name + '/', to: aTo, keep: keepOwn }] }); const ra = await w; notes.push('Asset-Ordner „' + AS.name + '“ → ' + aTo + ' (' + ra.files + ' Dateien' + (ra.kept ? ', ' + ra.kept + ' schon vorhanden und nicht überschrieben' : '') + ')'); }
const SC = (P.scripts || []).filter((x) => !x.missing); const sdir = cfg + '\\scripts'; if (SC.length) { const w = this.obWait('__oscr', 42, 42, 'Skripte'); await inv('pack_extract', { id: '__oscr', path: O.path, password: O.pw || null, rules: SC.map((x) => ({ from: x.zdir + '/', to: sdir + '\\' + x.zdir.split('/').pop(), keep: false })) }); await w; notes.push(SC.length + (SC.length === 1 ? ' Skript' : ' Skripte') + ' (Lua/Python) → ' + sdir); }
(P.scripts || []).filter((x) => x.missing).forEach((x) => notes.push('⚠ Skript fehlte schon beim Export: ' + x.path));
const rules = this.obRewriteRules(D, root, AS && sel.assets !== false && sel.assetRepoint !== false ? AS.path : '', aTo); SC.forEach((x) => { const to = sdir + '\\' + x.zdir.split('/').pop(); if (x.dir) rules.unshift({ old: x.dir, nw: to }); else rules.unshift({ old: x.path, nw: to + '\\' + x.path.split(/[\\/]/).pop() }); }); rules.sort((a, b) => String(b.old || '').length - String(a.old || '').length); const RW = this.obRewrite(D.tabs, rules); const D2 = Object.assign({}, D, { tabs: RW.v }); if (RW.n) notes.push(RW.n + ' Pfade in OBS auf die neuen Orte umgestellt' + (AS && sel.assetRepoint !== false && sel.assets !== false ? ' (alter Asset-Pfad: ' + AS.path + ')' : ''));
const W = await this.obsCfgWrite(D2, sel, cfg, toDir, (t, p) => prog(t, 42 + p * 0.28), notes, ren);
// 3) Plugins
const plugs = (P.plugins || []).filter((p) => !(O.plugOff || {})[p.mod]); const prules = []; let nUpd = 0, nUpdF = 0;
for (let i = 0; i < plugs.length; i++) { const p = plugs[i]; const tag = (O.plugVer || {})[p.mod]; if (tag) { prog('Plugin ' + p.name + ' ' + tag + ' wird geladen …', 72 + 10 * i / plugs.length); try { const Z = await this.plugZipFor(p, tag, obsMajor); if (!Z) throw new Error('keine ZIP-Datei für ' + tag); const w = this.obWait('__op' + i, 72, 82, 'Plugin ' + p.name + ' ' + tag); await inv('plugin_install', { id: '__op' + i, url: Z.url, root: root, modName: p.mod }); await w; nUpd++; continue; } catch (x) { nUpdF++; notes.push('⚠ ' + p.name + ' ' + tag + ': ' + (x.message || x) + ' – nehme die Version aus dem Export'); } }
prules.push({ from: 'plugins/' + p.mod + '/root/', to: root }, { from: 'plugins/' + p.mod + '/programdata/' + p.mod + '/bin/', to: root + '\\obs-plugins' }, { from: 'plugins/' + p.mod + '/programdata/' + p.mod + '/data/', to: root + '\\data\\obs-plugins\\' + p.mod }); }
let nFromPack = 0; if (prules.length) { const w = this.obWait('__oplug', 82, 92, 'Plugins aus dem Export'); await inv('pack_extract', { id: '__oplug', path: O.path, password: O.pw || null, rules: prules }); await w; nFromPack = plugs.length - nUpd; }
if (plugs.length) notes.push(plugs.length + ' Plugins: ' + (nFromPack ? nFromPack + ' 1:1 aus dem Export' : '') + (nFromPack && nUpd ? ', ' : '') + (nUpd ? nUpd + ' aktualisiert' : ''));
// 4) Schriften
if (sel.fonts !== false && (P.fonts || []).length) { const fdir = portable ? root + '\\fonts' : ((window.BL0KZ_PATHS || {}).imports || root) + '\\Schriften'; const want = (P.fonts || []).filter((f) => !(O.fontOff || {})[f.face]); const w = this.obWait('__ofont', 92, 96, 'Schriften'); await inv('pack_extract', { id: '__ofont', path: O.path, password: O.pw || null, rules: [{ from: 'fonts/', to: fdir, keep: true }] }); await w;
const inst = await inv('font_install', { files: want.map((f) => fdir + '\\' + f.zip.split('/').pop()) }); notes.push(inst.length ? inst.length + ' Schriften neu installiert (' + inst.join(', ') + ')' : 'Alle Schriften waren schon installiert'); notes.push('Schriften liegen zusätzlich als Sicherung in ' + fdir); }
if (portable) notes.push('Dein OBS ist jetzt portabel: Programm, Plugins und Einstellungen liegen zusammen in ' + root + ' – du kannst den Ordner einfach auf einen USB-Stick oder einen anderen PC kopieren und dort obs64.exe starten.');
const sum = 'Fertig: ' + W.nW + ' Einstellungsdateien geschrieben → ' + root; this.obSet({ busy: false, log: notes, prog: { pct: 100, done: true, txt: sum }, doneRoot: root, doneToDir: toDir }); this.log('OBS', 'OBS-Import: ' + sum + ' · ' + notes.join(' · '), JSON.stringify({ ziel: cfg, sicherung: W.bdir }, null, 2)); this.notify('OBS-Import fertig'); }
catch (e) { fail(String(e && e.message || e)); } }
obVals(s) { const O = s.ob; if (!O) return { obOpen: false };
const exp = O.mode === 'export', L = this.obSteps(O), step = Math.min(O.step || 0, L.length - 1), cur = L[step]; const HLc = 'var(--hl,#ff0082)'; const fmt = (n) => this.obFmt(n);
const chk = (on) => ({ cbAria: on ? 'true' : 'false', cbBg: on ? HLc : 'transparent', cbBd: on ? HLc : '#5a5480', cbOp: on ? '1' : '0' });
const radio = (on) => ({ bd: on ? HLc : '#43356f', aria: on ? 'true' : 'false', dot: on ? HLc : 'transparent' });
const PR = O.prog || {};
const out = { obOpen: true, obTitle: exp ? 'OBS exportieren' : 'OBS importieren', obIntro: exp ? 'Alles in eine Datei: Einstellungen, Szenen, Plugins, Schriften und auf Wunsch das OBS-Programm selbst – damit beim Einspielen nichts fehlt.' : 'Eine OBS-Sicherung einspielen – du wählst, wohin, welche OBS-Version und was genau übernommen wird.',
obClose: () => { if (O.busy) return; this.setState({ ob: null }); },
obSteps: L.map((n, i) => ({ n: n, num: String(i + 1), bg: i === step ? HLc : (i < step ? '#43356f' : 'transparent'), bd: i <= step ? (i === step ? HLc : '#43356f') : '#43356f', col: i === step ? 'var(--qi,#fff)' : (i < step ? '#ecebff' : '#8d87c0'), fw: i === step ? '800' : '600', cur: i < step && !O.busy && !O.done ? 'pointer' : 'default', go: () => { if (i < step && !O.busy && !O.done) this.obGo(i); } })),
obS: {}, obBusy: !!O.busy, obErr: O.err || '', obHasErr: !!O.err,
obProgOn: !!O.prog, obProgTxt: PR.txt || '', obProgPct: Math.round(PR.pct || 0) + ' %', obProgW: (PR.pct || 0) + '%', obProgCol: PR.err ? '#ff3b5c' : PR.done ? '#3ddc84' : HLc,
obLog: (O.log || []).map((t) => ({ t: t, col: /^⚠/.test(t) ? '#ffd9b0' : '#c9c4ef' })), obHasLog: !!(O.log || []).length };
L.forEach((n) => { out.obS[(exp ? 'E' : 'I') + n.replace(/[^A-Za-z]/g, '')] = n === cur; });
const isLastExp = exp && cur === 'Speichern'; const isRunImp = !exp && cur === 'Import';
{ const odx = this.obsDirLoad(); const nr = (p) => String(p || '').replace(/[\\/]+$/, '').toLowerCase(); out.obAskLoad = !exp && !!O.doneRoot && !O.loadAnswered && nr(O.doneRoot) !== nr(odx && odx.rootPath); out.obAskLoadTxt = O.doneRoot ? 'Dann zeigt bl0kz Plugins, Logs und Einstellungen von ' + O.doneRoot + (odx && odx.rootPath ? ' statt von ' + odx.rootPath : '') + '. Du kannst jederzeit oben auf der Seite wieder wechseln.' : ''; out.obLoadYes = () => { this.obSet({ loadAnswered: true }); if (this.obsDirLoadPath) { this.obsDirLoadPath(O.doneRoot); this.notify('Neuer OBS-Ordner wird geladen …'); } else this.notify('Das geht nur in der App'); }; out.obLoadNo = () => this.obSet({ loadAnswered: true }); }
Object.assign(out, { obCanBack: step > 0 && !O.busy && !O.done && !isRunImp, obBack: () => this.obGo(step - 1), obCanNext: !O.busy && !O.done && ((exp && !isLastExp) || (!exp && step >= 1 && cur !== 'Import')), obNext: () => { if (!exp && cur === 'Auswahl') { this.obImport(); return; } this.obGo(step + 1); }, obNextLabel: !exp && cur === 'Auswahl' ? 'Importieren' : 'Weiter',
obShowExp: isLastExp && !O.done, obDoExp: () => this.obExport(), obExpLabel: O.busy ? 'Exportiere …' : ((O.keys || O.enc) ? 'Verschlüsselt exportieren' : 'Exportieren'), obExpOp: (O.keys || O.enc) && !O.keySaved ? '.5' : '1', obDone: !!PR.done || !!PR.err, obFinish: () => this.setState({ ob: null }), obHasOut: !!O.outPath && !O.busy, obOpenOut: () => this.openFolder(String(O.outPath).replace(/[\\/][^\\/]+$/, '')) });
if (exp) { const PL = O.plugins || []; const PLon = PL.filter((p) => !(O.plugOff || {})[p.mod]); const FO = O.fonts || []; const FOon = FO.filter((f) => !(O.fontOff || {})[f.face] && f.files.length);
const plugSum = PLon.reduce((a, p) => a + (p.size || 0), 0), fontSum = FOon.reduce((a, f) => a + f.files.reduce((b, x) => b + (x.size || 0), 0), 0); const total = (O.withProg ? (O.progSize || 0) : 0) + plugSum + fontSum + (O.assetDir ? (O.assetSize || 0) : 0); const ES = this.obExpStats() || { obs: [], asset: [], other: [] };
Object.assign(out, { obName: O.name || '', obSetName: (e) => this.obSet({ name: e.target.value }), obR0: radio(!O.keys), obR1: radio(!!O.keys), obPick0: () => this.obSet({ keys: false }), obPick1: () => this.obSet({ keys: true, enc: true, key: O.key || this.xkeyNew(), keySaved: false }),
obProgRow: Object.assign({ name: 'OBS-Programm mit einpacken', info: (O.obsVer ? 'OBS ' + O.obsVer + ' · ' : '') + (O.progSize == null ? 'Größe wird berechnet …' : fmt(O.progSize)) + ' – damit lässt sich beim Import genau dieses OBS wiederherstellen, auch ohne Internet', flip: () => this.obSet({ withProg: !O.withProg }) }, chk(!!O.withProg)),
obAssetDir: O.assetDir || '', obSetAsset: (e) => this.obAssetSet(e.target.value), obPickAsset: () => this.pickPath('folder', (p) => this.obAssetSet(p)), obClrAsset: () => this.obAssetSet(''), obHasAsset: !!O.assetDir, obAssetInfo: O.assetDir ? (O.assetSize == null ? 'Größe wird berechnet …' : fmt(O.assetSize)) + ' · ' + ES.asset.length + (ES.asset.length === 1 ? ' Pfad' : ' Pfade') + ' in deinen Szenen zeigen in diesen Ordner' : '', obScrOn: (ES.scripts || []).length > 0, obScrTxt: (ES.scripts || []).length + ((ES.scripts || []).length === 1 ? ' Skript (Lua/Python) kommt' : ' Skripte (Lua/Python) kommen') + ' automatisch mit – samt ihrem Ordner, wenn der klein ist (bis 25 MB). Beim Import stellt bl0kz die Pfade in OBS passend um.', obOtherOn: ES.other.length > 0, obOtherTxt: ES.other.length + (ES.other.length === 1 ? ' Datei liegt' : ' Dateien liegen') + ' außerhalb von OBS' + (O.assetDir ? ' und dem Asset-Ordner' : '') + ' und ' + (ES.other.length === 1 ? 'kommt' : 'kommen') + ' nicht mit, z. B.:', obOtherList: ES.other.slice(0, 6).map((p) => ({ p: p })), obOtherMore: ES.other.length > 6 ? '… und ' + (ES.other.length - 6) + ' weitere' : '',
obRoot: O.root || '', obPlugBusy: !O.plugins, obPlugRows: PL.map((p) => Object.assign({ name: p.name, ver: p.ver ? 'Version ' + p.ver : '', size: p.items && p.items.length ? fmt(p.size) : 'keine Dateien gefunden', sizeCol: p.items && p.items.length ? '#8d87c0' : '#ff8fa6', lay: p.layout === 'neu' ? 'neuer Aufbau (ProgramData)' : p.layout === 'beide' ? 'beide Aufbauten' : '', flip: () => this.obSet((o) => ({ plugOff: Object.assign({}, o.plugOff, { [p.mod]: !(o.plugOff || {})[p.mod] }) })) }, chk(!(O.plugOff || {})[p.mod]))),
obPlugSum: PLon.length + ' von ' + PL.length + ' Plugins · ' + fmt(plugSum), obPlugAll: () => this.obSet({ plugOff: {} }), obPlugNone: () => { const o = {}; PL.forEach((p) => { o[p.mod] = true; }); this.obSet({ plugOff: o }); }, obNoPlug: !!O.plugins && !PL.length,
obFontBusy: !O.fonts, obFontRows: FO.map((f) => Object.assign({ name: f.face, files: f.files.length ? f.files.map((x) => String(x.path).split(/[\\/]/).pop()).join(', ') : 'nicht gefunden – vermutlich eine Schrift, die nur in OBS ausgewählt, aber nicht installiert ist', fcol: f.files.length ? '#8d87c0' : '#ff8fa6', size: f.files.length ? fmt(f.files.reduce((b, x) => b + (x.size || 0), 0)) : '', flip: () => { if (!f.files.length) return; this.obSet((o) => ({ fontOff: Object.assign({}, o.fontOff, { [f.face]: !(o.fontOff || {})[f.face] }) })); } }, chk(!!f.files.length && !(O.fontOff || {})[f.face]))), obNoFont: !!O.fonts && !FO.length,
obSum: ['alle Einstellungen' + (O.keys ? ' mit Stream-Key & Passwörtern' : ' ohne Stream-Key & Passwörter'), ((this.state.obsCfg || {}).scenes || []).length + ' Szenensammlung(en)', PLon.length + ' Plugins', FOon.length + ' Schriften', O.withProg ? 'OBS-Programm ' + (O.obsVer || '') : 'ohne OBS-Programm', O.assetDir ? 'Asset-Ordner „' + O.assetDir.split(/[\\/]/).pop() + '“' : ''].filter(Boolean).join(' · '), obTotal: 'ungefähr ' + fmt(total) + ' (vor dem Packen)' });
const enc = !!(O.keys || O.enc); Object.assign(out, { obTrue: true, obEnc: enc, obEncAria: enc ? 'true' : 'false', obEncBg: enc ? HLc : '#35295f', obEncLeft: enc ? '21px' : '3px', obEncLocked: !!O.keys, obEncCursor: O.keys ? 'not-allowed' : 'pointer', obForcedTxt: 'Mit Stream-Key und Passwörtern wird die Datei immer verschlüsselt.', obEncToggle: () => { if (O.keys) return; if (O.enc) this.obSet({ enc: false, keySaved: false }); else this.obSet({ enc: true, key: O.key || this.xkeyNew(), keySaved: false }); }, obKey: O.key || '', obQr: enc && O.key ? this.qrDataUrl(O.key, 168) : '', obCopyKey: () => this.copyFlash('ob', O.key), obCopied: this.state.keyCopied === 'ob' ? 'true' : 'false', obCopyLbl: this.state.keyCopied === 'ob' ? '✓ Kopiert' : 'Kopieren', obSavedAria: O.keySaved ? 'true' : 'false', obSavedBg: O.keySaved ? HLc : 'transparent', obSavedBorder: O.keySaved ? HLc : '#5a5480', obSavedOp: O.keySaved ? '1' : '0', obSavedFlip: () => this.obSet({ keySaved: !O.keySaved }) }); }
else { const D = O.D; const P = (D && D.pack) || {}; const od = this.obsDirLoad();
Object.assign(out, { obPickFile: () => this.obPickFile(), obFileName: O.path ? String(O.path).split(/[\\/]/).pop() : '', obHasFile: !!O.path, obNeedKey: !!(O.probe && O.probe.encrypted) && !D, obKeyIn: O.keyIn || '', obKS: this.keySegs('ob', O.path || '', O.keyIn, (v) => this.obUnlock(v)), obSetKeyIn: (e) => this.obSet({ keyIn: e.target.value }), obUnlock: () => this.obUnlock(((this._ks || {}).ob || {}).v || O.keyIn || ''), obKeyKey: (e) => { if (e.key === 'Enter') this.obUnlock(e.target.value); }, obLoading: !!O.loading || (!!O.busy && !D) });
if (D) { const isMine = O.tgt === 'obs'; const minePortable = !!(od && od.portable); const vers = s.obsVers || [];
const progOpts = []; if (isMine) progOpts.push({ v: 'keep', t: 'OBS-Programm nicht ändern', d: 'Nur Einstellungen, Szenen, Plugins und Schriften werden eingespielt.' }); if (P.program && (!isMine || minePortable)) progOpts.push({ v: 'pack', t: 'OBS ' + (P.program.ver || '') + ' aus der Sicherung', d: 'Genau das OBS, das exportiert wurde (' + fmt(P.program.size) + ') – geht auch ohne Internet.' }); if (!isMine || minePortable) progOpts.push({ v: 'download', t: 'OBS neu herunterladen', d: 'Eine Version von GitHub laden – z. B. die neueste.' });
const pm = progOpts.some((x) => x.v === O.progMode) ? O.progMode : progOpts[0].v; if (pm !== O.progMode) setTimeout(() => this.obSet({ progMode: pm }), 0);
const SY = (this.sysLoad() || {}).plugins || []; const AS = P.assets; const aTo = this.obAssetTo(O); if (!this._obIS || this._obIS.D !== D || this._obIS.a !== aTo) { this._obIS = { D: D, a: aTo, v: this.obPathStats(Object.keys(this.obPaths(D.tabs)), P.root, AS ? AS.path : '') }; } const IS = this._obIS.v;
Object.assign(out, { obPkgName: O.path ? String(O.path).split(/[\\/]/).pop() : '', obPkgInfo: ['OBS ' + (D.obsVersion || '?'), (Object.keys(D.tabs || {}).length) + ' Bereiche', (P.plugins || []).length + ' Plugins', (P.fonts || []).length + ' Schriften', P.program ? 'mit OBS-Programm' : 'ohne OBS-Programm', D.secrets ? 'mit Stream-Key' : 'ohne Stream-Key', D.exportedAt ? 'vom ' + new Date(D.exportedAt).toLocaleDateString('de-DE') : ''].join(' · '),
obT0: radio(isMine), obT0Op: od && od.rootPath ? '1' : '.5', obT0Cur: od && od.rootPath ? 'pointer' : 'not-allowed', obT1: radio(!isMine), obPickT0: () => { if (!(od && od.rootPath)) { this.notify('Es ist noch kein OBS-Ordner gewählt – importiere in einen eigenen Ordner'); return; } this.obSet({ tgt: 'obs', progMode: 'keep', tgtScenes: null }); }, obPickT1: () => this.obSet({ tgt: 'folder', progMode: P.program ? 'pack' : 'download', tgtScenes: null }), obMineTxt: od && od.rootPath ? (od.portable ? 'Portabel: ' : 'Installiert: ') + od.rootPath : 'Noch kein OBS-Ordner gewählt (oben auf der Seite)', obIsFolder: !isMine, obDir: O.dir || '', obSetDir: (e) => this.obSet({ dir: e.target.value, tgtScenes: null }), obPickDir: () => this.pickPath('folder', (p) => this.obSet({ dir: p, tgtScenes: null })),
obProgOpts: progOpts.map((x) => Object.assign({ t: x.t, d: x.d, pick: () => this.obSet({ progMode: x.v }) }, radio(pm === x.v))), obIsDl: pm === 'download', obVer: O.ver || '', obVerOpts: [{ v: '', t: 'Neueste Version' }].concat(vers.map((v) => ({ v: v, t: 'OBS ' + v }))), obSetVer: (e) => this.obSet({ ver: e.target.value }), obPortHint: !isMine || minePortable,
obPlugRows: (P.plugins || []).map((p) => { const off = !!(O.plugOff || {})[p.mod]; const nP = (IS.plug[String(p.mod).toLowerCase()] || 0); const tgtR = this.obRoot(O) || 'Zielordner'; const hint = nP ? '🔧 ' + nP + (nP === 1 ? ' Pfad zeigt' : ' Pfade zeigen') + ' in den Plugin-Ordner' + (this.PLUG_PATH_HINT[p.mod] ? ' (' + this.PLUG_PATH_HINT[p.mod] + ')' : '') + ' – werden automatisch auf ' + tgtR + '\\data\\obs-plugins\\' + p.mod + (p.mod === 'obs-shaderfilter' ? '\\examples' : '') + ' umgestellt' : (this.PLUG_PATH_HINT[p.mod] ? 'ℹ️ Speichert eigene Pfade (' + this.PLUG_PATH_HINT[p.mod] + ') – liegen die Dateien außerhalb von OBS, nimm sie über den Asset-Ordner mit.' : ''); const inst = isMine ? SY.find((x) => x.mod === p.mod) : null; const tag = (O.plugVer || {})[p.mod] || ''; const vs = (O.plugVers || {})[p.mod];
return Object.assign({ name: p.name, st: 'Export: ' + (p.ver || '?') + (inst ? ' · bei dir: ' + (inst.ver || '?') : ''), hint: hint, hasHint: !!hint, upd: tag ? '→ wird auf ' + tag + ' aktualisiert' : '1:1 aus dem Export', updCol: tag ? '#7fe3a3' : '#8d87c0', size: fmt(p.size), canVer: !!p.repo && !off, hasVers: !!vs, verOpts: [{ v: '', t: 'Wie im Export (' + (p.ver || '?') + ')' }].concat((vs || []).map((v) => ({ v: v, t: v }))), ver: tag, setVer: (e) => { const v = e.target.value; this.obSet((o) => ({ plugVer: Object.assign({}, o.plugVer, { [p.mod]: v }) })); }, loadVers: () => this.obPlugVers(p), flip: () => this.obSet((o) => ({ plugOff: Object.assign({}, o.plugOff, { [p.mod]: !off }) })) }, chk(!off)); }),
obNoIPlug: !(P.plugins || []).length, obPlugAllUpd: () => this.obPlugAllUpd(), obIPlugAll: () => this.obSet({ plugOff: {} }), obIPlugNone: () => { const o = {}; (P.plugins || []).forEach((p) => { o[p.mod] = true; }); this.obSet({ plugOff: o }); } });
const sel = O.sel || {}; const flipSel = (k) => () => this.obSet((o) => ({ sel: Object.assign({}, o.sel, { [k]: o.sel[k] === false }) })); const T = D.tabs || {}; const lab = (k) => (T[k] && T[k].label) || (this.OCFG_TABS.find((t) => t[0] === k) || [k, k])[1];
const G = [['Einstellungen', ['general', 'look', 'access', 'video', 'audio', 'output', 'stream', 'service', 'hotkeys', 'adv']], ['Szenen & Quellen', ['trans']], ['Oberfläche', ['layout']], ['Plugins', ['plugins']], ['Sonstiges', ['misc']]];
const groups = G.map((g) => ({ name: g[0], rows: g[1].filter((k) => T[k]).map((k) => Object.assign({ name: lab(k), hint: k === 'service' && !D.secrets ? 'ohne Stream-Key (war beim Export ausgeschlossen)' : (T[k].entries || []).length + ((T[k].entries || []).length === 1 ? ' Datei' : ' Dateien'), flip: flipSel(k) }, chk(sel[k] !== false))) })).filter((g) => g.rows.length);
if (D.secrets) groups[0] && groups[0].rows.push(Object.assign({ name: '🔑 Stream-Key, Anmeldungen & Passwörter', hint: 'werden in die gewählten Bereiche mit eingespielt', flip: flipSel('secrets') }, chk(sel.secrets !== false)));
const have = O.tgtScenes || []; const scRows = ((T.scenes || {}).entries || []).map((e) => { const f = e.target.slice(7); const ex = have.indexOf(f.toLowerCase()) >= 0; const on = sel['sc:' + e.target] !== false; const m = (O.scMode || {})[e.target] || 'over'; const J = e.data || {};
return Object.assign({ name: J.name || f.replace(/\.json$/i, ''), hint: (J.scene_order || []).length + ' Szenen · ' + (J.sources || []).length + ' Quellen', ex: ex && on, exTxt: 'gibt es schon:', mOver: radio(m === 'over'), mCopy: radio(m === 'copy'), pickOver: () => this.obSet((o) => ({ scMode: Object.assign({}, o.scMode, { [e.target]: 'over' }) })), pickCopy: () => this.obSet((o) => ({ scMode: Object.assign({}, o.scMode, { [e.target]: 'copy' }) })), flip: flipSel('sc:' + e.target) }, chk(on)); });
const repo = sel.assetRepoint !== false; const aOn = sel.assets !== false; Object.assign(out, { obHasAssets: !!AS, obAssetName: AS ? AS.name : '', obAssetSz: AS ? fmt(AS.size) : '', obAssetRow: Object.assign({ flip: flipSel('assets') }, chk(aOn)), obAssetOn: !!AS && aOn, obAssetTo: aTo, obSetAssetTo: (e) => this.obSet({ assetTo: e.target.value }), obPickAssetTo: () => this.pickPath('folder', (p) => this.obSet({ assetTo: p })), obAssetSame: !!AS && this.obNorm(aTo) === this.obNorm(AS.path),
obRepoRow: Object.assign({ flip: flipSel('assetRepoint') }, chk(repo)), obAssetOld: AS ? AS.path : '', obAssetNew: aTo, obAssetHits: AS ? IS.asset.length + (IS.asset.length === 1 ? ' Pfad' : ' Pfade') + ' in OBS zeigen in diesen Ordner' : '',
obPathInfo: [IS.obs.length ? '🔧 ' + IS.obs.length + (IS.obs.length === 1 ? ' Pfad zeigt' : ' Pfade zeigen') + ' in den OBS-/Plugin-Ordner und ' + (IS.obs.length === 1 ? 'wird' : 'werden') + ' automatisch auf ' + (this.obRoot(O) || 'das Ziel') + ' umgestellt' : '', AS && aOn ? (repo ? '📁 ' + IS.asset.length + ' Pfade zum Asset-Ordner werden auf ' + aTo + ' umgestellt' : '📁 Pfade zum Asset-Ordner bleiben auf ' + AS.path) : '', IS.other.length ? '⚠ ' + IS.other.length + (IS.other.length === 1 ? ' Datei liegt' : ' Dateien liegen') + ' woanders (nicht im Export) – ' + (IS.other.length === 1 ? 'ihr Pfad bleibt' : 'ihre Pfade bleiben') + ' unverändert, z. B. ' + IS.other.slice(0, 3).join(', ') : ''].filter(Boolean).map((t) => ({ t: t, col: /^⚠/.test(t) ? '#ffd9b0' : '#c9c4ef' })) }); out.obHasPathInfo = out.obPathInfo.length > 0;
const fh = O.fontHave || []; Object.assign(out, { obGroups: groups, obScRows: scRows, obHasSc: scRows.length > 0, obScLoading: O.tgtScenes == null, obFontRows: (P.fonts || []).map((f, i) => Object.assign({ name: f.face, file: f.zip.split('/').pop(), st: fh[i] ? 'schon installiert – bleibt unverändert' : 'wird installiert', stCol: fh[i] ? '#8d87c0' : '#7fe3a3', flip: () => this.obSet((o) => ({ fontOff: Object.assign({}, o.fontOff, { [f.face]: !(o.fontOff || {})[f.face] }) })) }, chk(!(O.fontOff || {})[f.face]))), obHasFonts: (P.fonts || []).length > 0 }); } }
return out; }
xferSet(o) { this.setState((st) => ({ xfer: st.xfer ? Object.assign({}, st.xfer, o) : st.xfer })); }
xferOpen(mode, kind) { if (mode === 'export') { if (kind === 'obs' && !(this.state.obsCfg || {}).profiles) { this.notify('Erst oben rechts den OBS-Ordner wählen – dann sind die Einstellungen da'); return; } if (kind === 'profile' && !this.state.profiles.some((x) => x.id === this.state.activePid)) { this.notify('Kein Profil aktiv'); return; }
const parts = kind === 'obs' ? this.xferPartsObs(null, false) : this.xferPartsProfile(null, false); const sel = {}; const pageSel = kind === 'obs' ? ((this.state.obsCfg || {}).sel || {}) : null; parts.forEach((g) => { sel[g.key] = !g.secret && (!pageSel || pageSel[g.key] !== false); (g.subs || []).forEach((x) => { sel[x.id] = true; }); });
this.setState({ xfer: { mode: 'export', kind: kind, parts: parts, sel: sel, name: this.xferName(kind), enc: false, key: '', keySaved: false, busy: false }, profileMenu: false }); }
else this.setState({ xfer: { mode: 'import', kind: kind, step: 'drop', target: 'new', keyIn: '', err: '' }, profileMenu: false }); }
xferEncOn() { const X = this.state.xfer || {}; this.xferSet({ enc: true, key: X.key || this.xkeyNew(), keySaved: false }); }
async xferDoExport() { const X = this.state.xfer; if (!X || X.busy) return; const forced = (X.parts || []).some((g) => g.secret && X.sel[g.key]); if ((forced || X.enc) && !X.keySaved) return; this.xferSet({ busy: true });
try { const payload = X.kind === 'obs' ? this.obsPayload(X.sel) : this.profPayload(X.sel); const useKey = forced || X.enc ? X.key : ''; const txt = await this.xpack(X.kind, payload, useKey);
let name = String(X.name || this.xferName(X.kind)).trim().replace(/[\\/:*?"<>|]+/g, '-'); if (!/\.bl0kz$/i.test(name)) name += '.bl0kz';
const blob = new Blob([txt], { type: 'application/octet-stream' }); const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 800);
this.xhistAdd({ dir: 'export', kind: X.kind, name: name, enc: !!useKey, text: txt }); this.setState({ xfer: null });
this.log('System', (X.kind === 'obs' ? 'OBS-Einstellungen' : 'Profil') + ' exportiert: ' + name + (useKey ? ' (verschlüsselt)' : '')); this.notify('Exportiert: ' + name); }
catch (e) { this.xferSet({ busy: false }); this.notify('Export fehlgeschlagen: ' + e.message); } }
async xferLoad(text, name, histId) { if (this._ks) delete this._ks.x; const X0 = this.state.xfer || {}; const what = this.fileWhat(text); if (/^PK\u0003\u0004/.test(String(text || '').slice(0, 4))) { this.xferSet({ err: this.wrongFile(X0.kind || 'profile', 'obs') }); return; } const r = this.xparse(text); if (r.err) { this.xferSet({ err: this.wrongFile(X0.kind || 'profile', what) }); return; }
const X = this.state.xfer || {}; if (X.kind && r.type !== X.kind) { this.xferSet({ err: this.wrongFile(X.kind, r.type) }); return; } const switched = false;
this.xferSet({ kind: r.type, file: r.file, fileName: name, isEnc: r.enc, created: r.created || '', err: '', step: r.enc ? 'key' : 'select', keyIn: '', switched: switched, data: null, parts: [], sel: {} });
if (!histId) this.xhistAdd({ dir: 'import', kind: r.type, name: name, enc: r.enc, text: text });
if (!r.enc) await this.xferUnlock(''); }
async xferUnlock(k) { const X = this.state.xfer; if (!X || !X.file) return; if (X.isEnc && this.xkeyNorm(k).length < 21) { this.xferSet({ err: 'Der Schlüssel hat 21 Zeichen (ohne Bindestriche).' }); return; } this.xferSet({ busy: true, err: '' });
try { let data = await this.xopen(X.file, k); if (X.kind === 'profile') data = this.profLegacy(data); const parts = X.kind === 'obs' ? this.xferPartsObs(data, true) : this.xferPartsProfile(data, true); const sel = {}; parts.forEach((g) => { sel[g.key] = true; (g.subs || []).forEach((x) => { sel[x.id] = true; }); });
this.xferSet({ step: 'select', data: data, parts: parts, sel: sel, busy: false, keyIn: '' }); } catch (e) { this.xferSet({ busy: false, err: e.message }); } }
xferFile(f) { if (this._ks) delete this._ks.x; if (!f) return; if (f.size > 64 * 1024 * 1024 || /\.zip$/i.test(f.name || '')) { this.xferSet({ err: this.wrongFile((this.state.xfer || {}).kind || 'profile', 'obs') }); return; } const rd = new FileReader(); rd.onload = () => this.xferLoad(String(rd.result || ''), f.name, null); rd.onerror = () => this.xferSet({ err: 'Datei konnte nicht gelesen werden' }); rd.readAsText(f); }
async xferDoImport() { const X = this.state.xfer; if (!X || !X.data) return;
if (X.kind === 'obs') { this.obsImportRun(); return; }
const target = X.target === 'overwrite' ? this.state.activePid : null;
if (target) { try { const all = {}; this.profParts(null, false).forEach((g) => { all[g.key] = g.key !== 'secrets'; (g.subs || []).forEach((x) => { all[x.id] = true; }); }); const bk = await this.xpack('profile', this.profPayload(all), ''); const pr = this.state.profiles.find((x) => x.id === target) || {}; this.xhistAdd({ dir: 'backup', kind: 'profile', name: 'Auto-Backup-' + String(pr.name || 'Profil').replace(/\s+/g, '-') + '-vor-Import-' + new Date().toISOString().slice(0, 16).replace(/[T:]/g, '-') + '.bl0kz', enc: false, text: bk }); } catch (e) { this.notify('Auto-Backup fehlgeschlagen – Import abgebrochen'); return; } }
const cb = this._xferCb || null; this._xferCb = null; this.setState({ xfer: null }); this.applyImport(Object.assign({}, X.data), X.sel, cb, target); }
xferVals(s) { const X = s.xfer; if (!X) return { xOpen: false, xMinOn: false, xRows: [], xHist: [], xPlugins: [] };
const exp = X.mode === 'export', imp = !exp, isObs = X.kind === 'obs'; const sel = X.sel || {}; const P = X.parts || [];
const sw = (on, locked) => ({ aria: on ? 'true' : 'false', bg: on ? (locked ? '#7a6fb0' : 'var(--hl,#ff0082)') : '#35295f', left: on ? '21px' : '3px' });
const setSel = (o) => this.setState((st) => { const nx = Object.assign({}, st.xfer.sel, o); const forced = (st.xfer.parts || []).some((g) => g.secret && nx[g.key]); const add = {}; if (st.xfer.mode === 'export' && forced && !st.xfer.enc) { add.enc = true; add.key = st.xfer.key || this.xkeyNew(); add.keySaved = false; } return { xfer: Object.assign({}, st.xfer, { sel: nx }, add) }; });
const rows = []; P.forEach((g) => { const subs = g.subs || []; const gOn = subs.length ? subs.some((x) => sel[x.id]) : !!sel[g.key];
rows.push(Object.assign({ name: g.name, hint: g.hint || (subs.length ? subs.filter((x) => sel[x.id]).length + ' von ' + subs.length + ' ausgewählt' : ''), hasHint: !!(g.hint || subs.length), hintCol: g.secret ? '#ffb4c2' : '#8d87c0', secret: !!g.secret, pad: '8px', fs: '14px', fw: '700', col: '#ecebff', toggle: () => { const o = { [g.key]: !gOn }; subs.forEach((x) => { o[x.id] = !gOn; }); setSel(o); } }, sw(gOn)));
subs.forEach((x) => rows.push(Object.assign({ name: x.name, hint: x.hint || '', hasHint: !!x.hint, hintCol: '#8d87c0', secret: false, pad: '30px', fs: '13px', fw: '600', col: sel[x.id] ? '#ecebff' : '#8d87c0', toggle: () => { const o = { [x.id]: !sel[x.id] }; o[g.key] = subs.some((y) => (y.id === x.id ? !sel[x.id] : sel[y.id])); setSel(o); } }, sw(!!sel[x.id])))); });
const ids = []; P.forEach((g) => { ids.push(g.key); (g.subs || []).forEach((x) => ids.push(x.id)); }); const anyOn = ids.some((k) => sel[k]);
const forcedBy = P.filter((g) => g.secret && sel[g.key]).map((g) => g.name); const forced = exp && forcedBy.length > 0; const enc = exp && (X.enc || forced);
const pr = s.profiles.find((x) => x.id === s.activePid) || {}; const SY = this.sysLoad() || {};
const H = this.xhist().filter((h) => h.kind === X.kind); const dirL = { export: 'Export', import: 'Import', backup: 'Auto-Backup' };
const PRm = X.prog || {}; const base = { xMinOn: !!s.xferMin, xMinTxt: String(PRm.txt || '').split('\n')[0], xMinPct: PRm.err ? '' : Math.round(PRm.pct || 0) + ' %', xMinBar: (PRm.err ? 100 : PRm.pct || 0).toFixed(1) + '%', xMinCol: PRm.err ? '#ff3b5c' : PRm.done ? '#3ddc84' : 'var(--hl,#ff0082)', xMinOpen: () => this.setState({ xferMin: false }), xMinClose: () => { if (PRm.done || PRm.err) this.setState({ xfer: null, xferMin: false }); else this.setState({ xferMin: false }); }, xMinDone: !!(PRm.done || PRm.err), xStepSelOrExp: exp || X.step === 'select', xShowOk: exp || X.step === 'select', xOpen: !s.xferMin, xExp: exp, xImp: imp, xTitle: (exp ? 'Exportieren · ' : 'Importieren · ') + (isObs ? 'OBS' : 'Profil'), xClose: () => { if (X.prog && !X.prog.done && !X.prog.err) { this.setState({ xferMin: true }); return; } this._xferCb = null; this.setState({ xfer: null, xferMin: false }); }, xCancel: () => { if (X.prog && !X.prog.done && !X.prog.err) { this._impCancel = true; this.xferSet({ prog: Object.assign({}, X.prog, { txt: 'Wird nach dem aktuellen Schritt abgebrochen …' }) }); return; } this._xferCb = null; this.setState({ xfer: null, xferMin: false }); }, xCancelLabel: X.prog && !X.prog.done && !X.prog.err ? 'Import abbrechen' : 'Abbrechen', xRows: rows, xErr: X.err || '', xHasErr: !!X.err, xBusy: !!X.busy };
if (exp) { const ok = anyOn && (!enc || X.keySaved) && !X.busy;
return Object.assign(base, { xIntro: isObs ? 'Alle Einstellungen deines OBS-Profils „' + ((((s.obsCfg || {}).profiles || []).find((p) => p.dir === (s.obsCfg || {}).prof) || {}).name || '') + '“ – mit OBS-Version und Plugin-Versionen. Die OBS-Installation selbst wird nicht exportiert.' : 'Profil „' + (pr.name || 'Profil') + '“ als .bl0kz-Datei sichern.',
xPlugRows: isObs ? this.plugInfoRows(SY.plugins || [], true) : [], xHasPlugRows: isObs && (SY.plugins || []).length > 0, xName: X.name || '', xSetName: (e) => { const v = e.target.value; this.xferSet({ name: v }); }, xHasMeta: isObs, xMeta: isObs ? 'Immer dabei: OBS-Version ' + (SY.obsVer || 'unbekannt') + ' und alle ' + (SY.plugins || []).length + ' eigenen Plugins als Dateien (siehe unten)' : '',
xEnc: enc, xEncOff: !enc, xEncAria: enc ? 'true' : 'false', xEncBg: enc ? (forced ? '#7a6fb0' : 'var(--hl,#ff0082)') : '#35295f', xEncLeft: enc ? '21px' : '3px', xEncLocked: forced, xEncCursor: forced ? 'not-allowed' : 'pointer',
xEncToggle: () => { if (forced) return; if (X.enc) this.xferSet({ enc: false, keySaved: false }); else this.xferEncOn(); },
xForcedTxt: forced ? 'Verschlüsselung ist Pflicht, weil Geheimnisse dabei sind: ' + forcedBy.join(', ') + '. Schalte diese aus, wenn du ohne Schlüssel exportieren willst.' : '',
xKey: X.key || '', xQr: enc && X.key ? this.qrDataUrl(X.key, 168) : '', xCopyKey: () => this.copyFlash('x', X.key), xCopied: this.state.keyCopied === 'x' ? 'true' : 'false', xCopyLbl: this.state.keyCopied === 'x' ? '✓ Kopiert' : 'Kopieren',
xSavedAria: X.keySaved ? 'true' : 'false', xSavedBg: X.keySaved ? 'var(--hl,#ff0082)' : 'transparent', xSavedBorder: X.keySaved ? 'var(--hl,#ff0082)' : '#5a5480', xSavedOp: X.keySaved ? '1' : '0', xSavedFlip: () => this.xferSet({ keySaved: !X.keySaved }),
xOkLabel: X.busy ? 'Verschlüssele …' : 'Exportieren', xOkDis: !ok, xOkOp: ok ? '1' : '.45', xOk: () => { if (ok) this.xferDoExport(); },
xOkHint: !anyOn ? 'Wähle mindestens einen Bereich aus' : enc && !X.keySaved ? 'Erst bestätigen, dass du den Schlüssel gesichert hast' : '', xHasOkHint: !ok && !X.busy }); }
const step = X.step || 'drop'; const D = X.data || {};
const pl = isObs && D.plugins ? this.plugInfoRows(D.plugins, false) : [];
const okImp = step === 'select' && anyOn && !X.busy;
return Object.assign(base, { xIntro: step === 'drop' ? 'Zieh eine .bl0kz-Datei in das Feld oder wähle sie aus. Verschlüsselte Dateien öffnen sich erst mit dem Schlüssel.' : step === 'key' ? 'Diese Datei ist verschlüsselt. Gib den Schlüssel ein, den du beim Export gesichert hast.' : 'Wähle aus, was übernommen wird.',
xStepDrop: step === 'drop', xStepKey: step === 'key', xStepSel: step === 'select',
xDrag: !!X.drag, xDropBorder: X.drag ? 'var(--hl,#ff0082)' : '#43356f', xDropBg: X.drag ? 'rgba(255,0,130,.08)' : '#120d29',
xDragOver: (e) => { if (e) e.preventDefault(); if (!X.drag) this.xferSet({ drag: true }); }, xDragLeave: () => this.xferSet({ drag: false }),
xDrop: (e) => { if (e) e.preventDefault(); const f = e && e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0]; this.xferSet({ drag: false }); if (f) this.xferFile(f); },
xPick: (e) => { const f = e.target.files && e.target.files[0]; e.target.value = ''; if (f) this.xferFile(f); },
xHasHist: H.length > 0, xHist: H.map((h) => ({ id: h.id, label: h.name + ' · ' + dirL[h.dir] + ' · ' + new Date(h.at).toLocaleString('de-DE', { day: '2-digit', month: '2-digit', year: '2-digit', hour: '2-digit', minute: '2-digit' }) + (h.enc ? ' · 🔒' : '') + (h.stored ? '' : ' · zu groß zum Merken') })),
xHistPick: (e) => { const id = e.target.value; if (!id) return; const h = this.xhist().find((x) => x.id === id); const t = this.xhistText(id); if (!h || !t) { this.notify('Diese Datei ist nicht mehr im Verlauf gespeichert'); return; } this.xferLoad(t, h.name, id); },
xFileName: X.fileName || '', xFileInfo: (X.isEnc ? 'Verschlüsselt' : 'Nicht verschlüsselt') + (X.created ? ' · erstellt ' + new Date(X.created).toLocaleString('de-DE', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' }) : '') + (X.switched ? ' · ' + (isObs ? 'OBS-Einstellungen erkannt' : 'Profil erkannt') : ''),
xKeyIn: X.keyIn || '', xKS: this.keySegs('x', X.fileName || X.name || '', X.keyIn, (v) => this.xferUnlock(v)), xSetKeyIn: (e) => { const v = this.xkeyFmt(e.target.value); this.xferSet({ keyIn: v, err: '' }); }, xKeyKey: (e) => { if (e.key === 'Enter') this.xferUnlock(this.state.xfer.keyIn); }, xUnlock: () => this.xferUnlock(((this._ks || {}).x || {}).v || X.keyIn || ''), xUnlockLabel: X.busy ? 'Prüfe …' : 'Entsperren',
xBack: () => this.xferSet({ step: 'drop', file: null, data: null, parts: [], sel: {}, err: '', keyIn: '' }),
xIsProf: !isObs, xIsObs: isObs, xProfName: pr.name || 'Profil',
xTgtNew: X.target !== 'overwrite', xTgtOver: X.target === 'overwrite', xTgtNewAria: X.target !== 'overwrite' ? 'true' : 'false', xTgtOverAria: X.target === 'overwrite' ? 'true' : 'false',
xTgtNewBorder: X.target !== 'overwrite' ? 'var(--hl,#ff0082)' : '#35295f', xTgtOverBorder: X.target === 'overwrite' ? '#ffb86b' : '#35295f', xTgtNewDot: X.target !== 'overwrite' ? 'var(--hl,#ff0082)' : 'transparent', xTgtOverDot: X.target === 'overwrite' ? '#ffb86b' : 'transparent',
xPickNew: () => this.xferSet({ target: 'new' }), xPickOver: () => this.xferSet({ target: 'overwrite' }),
...(() => { const od = this.obsDirLoad(); const dir = X.obsTgt === 'folder'; const on = (b) => (b ? 'var(--hl,#ff0082)' : '#35295f'); const PR = X.prog;
return { xoCurAria: dir ? 'false' : 'true', xoDirAria: dir ? 'true' : 'false', xoCurBorder: on(!dir), xoDirBorder: on(dir), xoCurDot: dir ? 'transparent' : 'var(--hl,#ff0082)', xoDirDot: dir ? 'var(--hl,#ff0082)' : 'transparent',
xoCurSub: od && od.rootPath ? (od.portable ? 'Portabel: ' + od.rootPath + '\\config\\obs-studio' : 'Installiert: Einstellungen in %APPDATA%\\obs-studio') + ' – ins aktuell gewählte OBS-Profil' : 'Erst oben auf der Seite den OBS-Ordner wählen',
xoPickCur: () => this.xferSet({ obsTgt: 'current' }), xoPickDir: () => this.xferSet({ obsTgt: 'folder' }), xoIsDir: dir, xoDir: X.obsDir || '', xoSetDir: (e) => this.xferSet({ obsDir: e.target.value }),
xoPickFolder: () => { if (this.pickPath) this.pickPath('folder', (p) => this.xferSet({ obsDir: p })); }, xoVerLoaded: !!(s.obsVers && s.obsVers.length), xoVerNot: !(s.obsVers && s.obsVers.length), xoVer: X.obsVer || (D.obsVersion || ''), xoSetVer: (e) => this.xferSet({ obsVer: e.target.value }), xoVers: (() => { const L = (s.obsVers || []).slice(); const ev = D.obsVersion || ''; if (ev && !L.some((x) => x === ev)) L.push(ev); return L.map((v) => ({ v: v, label: v + (v === ev ? ' (Version aus dem Export)' : v === (s.obsVers || [])[0] ? ' (neueste)' : '') })); })(), xoVerTxt: (D.obsVersion || 'neueste') + (D.obsVersion ? ' (Version aus dem Export)' : ''), xoVersLabel: this._obsVBusy ? 'Lade …' : 'Andere Version', xoLoadVers: () => this.obsVersLoad(), xoDl: X.obsDl !== false, xoSetDl: (e) => this.xferSet({ obsDl: !!e.target.checked }), xoPlug: X.obsPlug !== false, xoSetPlug: (e) => this.xferSet({ obsPlug: !!e.target.checked }),
xProgOn: !!PR, xProgTxt: PR ? PR.txt : '', xProgPct: PR && !PR.err ? Math.round(PR.pct || 0) + ' %' : '', xProgBar: (PR ? (PR.err ? 100 : PR.pct || 0) : 0).toFixed(1) + '%', xProgBarCol: PR && PR.err ? '#ff3b5c' : PR && PR.done ? '#3ddc84' : 'var(--hl,#ff0082)', xProgCol: PR && PR.err ? '#ff8fa6' : PR && PR.done ? '#7fe3a3' : '#c9c4ef' }; })(),
xObsVer: D.obsVersion || 'unbekannt', xPlugins: pl, xHasPlugins: pl.length > 0,
xOkLabel: X.prog && X.prog.done ? 'Schließen' : X.busy ? 'Importiere …' : X.prog && X.prog.err ? 'Nochmal versuchen' : 'Importieren', xOkDis: !(okImp || (X.prog && X.prog.done)), xOkOp: okImp || (X.prog && X.prog.done) ? '1' : '.45', xOk: () => { if (X.prog && X.prog.done) { this.setState({ xfer: null }); return; } if (okImp) this.xferDoImport(); }, xOkHint: step === 'select' && !anyOn ? 'Wähle mindestens einen Bereich aus' : '', xHasOkHint: step === 'select' && !anyOn }); }
ocfgDetail(B, tab, q) { const E = Object.values(B.parts[tab] || {}); const fmtV = (v) => { if (v === null || v === undefined) return '–'; if (typeof v === 'object') return Array.isArray(v) ? (v.length ? '[' + v.length + ' Einträge] ' + JSON.stringify(v).slice(0, 120) + (JSON.stringify(v).length > 120 ? '…' : '') : '[leer]') : '{…}'; const t = String(v); return t === '' ? '(leer)' : t.length > 180 ? t.slice(0, 180) + '…' : t; };
const rows = []; const walk = (o, path, tgt, depth) => { if (o && typeof o === 'object' && !Array.isArray(o) && depth < 6 && Object.keys(o).length) Object.keys(o).forEach((k) => walk(o[k], path ? path + ' › ' + k : k, tgt, depth + 1)); else rows.push({ file: tgt, key: path || '(Wert)', val: fmtV(o) }); };
E.forEach((e) => { if (e.kind === 'ini') Object.keys(e.data || {}).forEach((sec) => Object.keys(e.data[sec] || {}).forEach((k) => rows.push({ file: e.target, key: '[' + sec + '] ' + k, val: fmtV(e.data[sec][k]) }))); else walk(e.data, '', e.target + (e.kind === 'sceneCollectionKeys' ? ' (nur Optionen)' : ''), 0); });
const Q = String(q || '').trim().toLowerCase(); const hit = Q ? rows.filter((r) => (r.file + ' ' + r.key + ' ' + r.val).toLowerCase().indexOf(Q) >= 0) : rows; const LIM = 400; const shown = hit.slice(0, LIM);
const groups = []; shown.forEach((r) => { let g = groups[groups.length - 1]; if (!g || g.file !== r.file) { g = { file: r.file, items: [] }; groups.push(g); } g.items.push({ key: r.key, val: r.val }); });
return { total: rows.length, hits: hit.length, more: Math.max(0, hit.length - LIM), groups: groups }; }
plugVendor(p) { const V = { StreamFX: ['Xaymar', 'https://github.com/Xaymar/obs-StreamFX'], StreamDeckPlugin: ['Elgato', 'https://www.elgato.com/de/de/s/downloads'], 'obs-streamelements': ['StreamElements', 'https://streamelements.com'] }; const v = V[p.mod];
if (v) return { name: v[0], url: v[1] }; if (p.repo) return { name: p.repo.split('/')[0], url: 'https://github.com/' + p.repo }; if (p.dl) { let h = ''; try { h = new URL(p.dl).hostname.replace(/^www\./, ''); } catch (e) {} return { name: h || 'Hersteller', url: p.dl }; } return { name: '', url: 'https://obsproject.com/forum/plugins/' }; }
plugInfoRows(list, live) { const G = this.ghGet(); return (list || []).map((p) => { const ven = this.plugVendor(p); const e = p.repo ? G[p.repo] : null; let note = '', col = '#8d87c0';
if (p.dead) { note = 'Wird nicht mehr weiterentwickelt – die mitkopierte Version ist veraltet und läuft mit neuem OBS eventuell nicht.'; col = '#ff8fa6'; }
else if (!p.repo) { note = 'Ohne Update-Prüfung – die mitkopierte Version ist womöglich veraltet. Beim Hersteller nach einer neuen Version schauen.'; col = '#ffb86b'; }
else if (live && e && e.v && p.ver && this.vcmp(p.ver, e.v) < 0) { note = 'Mitkopiert wird ' + p.ver + ' – beim Hersteller gibt es schon ' + e.v + '.'; col = '#ffb86b'; }
else if (!p.ver) { note = 'Version unbekannt – die Dateien werden trotzdem 1:1 mitkopiert.'; }
return { name: p.name || p.mod, mod: p.mod, ver: p.ver || 'Version unbekannt', vendor: ven.name ? 'von ' + ven.name : 'Hersteller unbekannt', vurl: ven.url, vlabel: ven.name ? (/github\.com/.test(ven.url) ? 'GitHub ↗' : 'Website ↗') : 'OBS-Forum ↗', note: note, hasNote: !!note, noteCol: col }; }); }
suObsPatch(patch) { this.setState((x) => { const L = x.obsConns || []; if (!L.length) return { obsConns: [Object.assign({ id: 'o' + Date.now().toString(36), name: 'Streaming-PC', host: 'localhost', port: '4455', pass: '', connected: false, auto: true }, patch)] }; return { obsConns: L.map((c, i) => (i === 0 ? Object.assign({}, c, patch) : c)) }; }); }
obsDirLoad() { if (this._od === undefined) { try { this._od = JSON.parse(localStorage.getItem('bl0kz.obsdir') || 'null'); } catch (e) { this._od = null; } } return this._od; }
obsDirSave(o) { this._od = o; try { if (o) localStorage.setItem('bl0kz.obsdir', JSON.stringify(o)); else localStorage.removeItem('bl0kz.obsdir'); } catch (e) {} this.setState({ odTick: Date.now() }); }
obsDirPick(kind) { try { const inp = document.createElement('input'); inp.type = 'file'; inp.multiple = true; inp.webkitdirectory = true; inp.setAttribute('webkitdirectory', ''); inp.style.display = 'none'; inp.onchange = () => { const fs = Array.from(inp.files || []); try { inp.remove(); } catch (e) {} if (fs.length) this.obsDirRead(fs, kind); }; (document.body || document.documentElement).appendChild(inp); inp.click(); } catch (e) { this.notify('Ordnerauswahl nicht möglich: ' + e.message); } }
odProg(p, txt) { const now = Date.now(); if (p < 100 && p > 0 && this._odpT && now - this._odpT < 60) return; this._odpT = now; this.setState({ odProg: { p: Math.max(0, Math.min(100, Math.round(p))), txt: txt } }); }
odTick() { return new Promise((r) => setTimeout(r, 0)); }
async obsDirRead(files, kind) {
const rel = (f) => String(f.webkitRelativePath || f.name).replace(/\\/g, '/'); const root = rel(files[0]).split('/')[0]; const sub = (f) => rel(f).split('/').slice(1).join('/');
const wrap = (f, p) => ({ name: f.name, size: f.size, webkitRelativePath: p, text: () => f.text(), arrayBuffer: () => f.arrayBuffer() }); const has = (re) => files.some((f) => re.test(sub(f)));
const P = (p, t) => this.odProg(p, t);
this.setState({ odBusy: true, odErr: '' }); P(2, 'Ordner wird durchsucht · ' + files.length + ' Dateien'); await this.odTick();
const isMain = has(/^bin\//i) && (has(/^obs-plugins\//i) || has(/^data\//i)); const isCfg = !isMain && (has(/^(global|user)\.ini$/i) || has(/^basic\/profiles\//i) || has(/^logs\/[^/]+\.txt$/i));
const old = this.obsDirLoad() || {};
try {
if (!isMain && !isCfg) { this.notify('Das ist nicht der OBS-Ordner'); this.setState({ odErr: kind === 'cfg' ? 'Im gewählten Ordner fehlen global.ini/user.ini und der Ordner logs. Wähle den Ordner obs-studio unter %APPDATA%.' : 'Im gewählten Ordner fehlen bin, data und obs-plugins. Wähle den Hauptordner von OBS – bei normaler Installation meist C:\\Program Files\\obs-studio.' }); return; }
let cfg = null; const info = Object.assign({}, old, { at: Date.now() });
if (isMain) {
const portable = has(/^(obs_)?portable_mode(\.txt)?$/i); info.root = root; info.portable = portable; P(6, portable ? 'portable_mode.txt gefunden – OBS ist portabel' : 'Kein portable_mode.txt – OBS ist installiert'); await this.odTick();
const exe = files.find((f) => /^bin\/64bit\/obs64\.exe$/i.test(sub(f))) || files.find((f) => /^bin\/[^/]+\/obs(64|32)?\.exe$/i.test(sub(f)));
P(10, 'OBS-Version wird gelesen (obs64.exe)'); info.exeVer = exe && exe.size < 60e6 ? this.peVersion(await exe.arrayBuffer()) : '';
const core = this.obsCoreList(); const dataDirs = {}; files.forEach((f) => { const m = /^data\/obs-plugins\/([^/]+)\//i.exec(sub(f)); if (m) dataDirs[m[1].toLowerCase()] = 1; });
const dll = files.filter((f) => /^obs-plugins\/(64bit|32bit)\/[^/]+\.(dll|so|dylib)$/i.test(sub(f))); const ev = (info.exeVer || '').split('.').slice(0, 3).join('.');
const dp = [], cf2 = []; for (let i = 0; i < dll.length; i++) { const f = dll[i]; const md = f.name.replace(/\.(dll|so|dylib)$/i, ''); const lo = md.toLowerCase(); P(14 + 46 * i / Math.max(1, dll.length), 'Plugins werden geprüft (' + (i + 1) + '/' + dll.length + ') · ' + f.name);
if (this.obsLibSkip(lo)) continue; if (core.indexOf(lo) >= 0) { cf2.push(md); continue; } const v = f.size < 40e6 ? this.peVersion(await f.arrayBuffer()) : ''; const vv = v.split('.').slice(0, 3).join('.');
if (ev && vv && vv === ev) { cf2.push(md); continue; } const pm = this.plugMake(md, v); if (!dataDirs[lo] && !pm.desc && !pm.repo) { pm.weak = true; } if (!dp.some((x) => x.mod.toLowerCase() === lo)) dp.push(pm); if (i % 4 === 0) await this.odTick(); }
info.folderPlugins = dp; info.coreFound = cf2.filter((v, i) => cf2.indexOf(v) === i);
const cf = files.filter((f) => /^config\/obs-studio\//i.test(sub(f)));
if (portable && cf.length) { cfg = cf.map((f) => wrap(f, 'obs-studio/' + sub(f).slice('config/obs-studio/'.length))); info.cfg = 'portable'; info.cfgName = root + '\\config\\obs-studio'; }
else if (portable) { info.cfg = 'missing'; info.cfgWhy = 'portable'; }
else { P(62, 'Suche Konfig-Ordner unter %APPDATA%\\obs-studio'); const auto = await this.obsFindAppdata(); if (auto && auto.length) { cfg = auto; info.cfg = 'appdata'; info.cfgName = '%APPDATA%\\obs-studio'; info.cfgAuto = true; } else if (old.cfg === 'appdata' && kind !== 'main') { info.cfg = 'appdata'; } else { info.cfg = 'missing'; info.cfgWhy = 'appdata'; info.cfgAutoTried = auto === null ? 'browser' : 'notfound'; } }
} else { cfg = files.map((f) => wrap(f, 'obs-studio/' + sub(f))); info.cfg = 'appdata'; info.cfgName = root; P(10, 'Konfig-Ordner erkannt'); }
if (cfg) { const logs = cfg.filter((f) => /^obs-studio\/logs\/[^/]+\.txt$/i.test(f.webkitRelativePath)); info.nLogs = logs.length;
if (logs.length) await this.readObsLogs(logs, (i, n, nm) => P(64 + 26 * i / Math.max(1, n), 'Logs werden ausgewertet (' + (i + 1) + '/' + n + ') · ' + nm)); else this.setState({ obsLogs: { status: 'err', msg: 'Im OBS-Konfig-Ordner liegen noch keine Logs – OBS einmal starten und wieder schließen.', results: [], total: 0 } });
if (cfg.some((f) => /^obs-studio\/(global|user)\.ini$/i.test(f.webkitRelativePath))) { P(92, 'OBS-Einstellungen werden gelesen (Profile, Szenensammlung, Plugin-Einstellungen)'); await this.readObsCfg(cfg); } }
P(97, 'Plugins werden abgeglichen'); this.obsDirSave(info); this.obsDirMerge();
P(100, 'Fertig · ' + ((this.sysLoad() || {}).plugins || []).length + ' eigene Plugins · ' + (info.nLogs || 0) + ' Logs');
this.log('OBS', 'OBS-Ordner eingelesen: ' + (info.root || info.cfgName || '–') + (info.portable ? ' (portabel)' : '') + (info.cfg === 'missing' ? ' · Konfig-Ordner fehlt noch' : ' · ' + (info.nLogs || 0) + ' Logs') + ' · ' + dpCount(info) + ' eigene Plugins im Ordner');
} catch (e) { this.notify('Einlesen fehlgeschlagen: ' + e.message); } finally { this.setState({ odBusy: false }); clearTimeout(this._odpHide); this._odpHide = setTimeout(() => this.setState({ odProg: null }), 1800); }
function dpCount(i) { return (i.folderPlugins || []).filter((p) => !p.weak).length; }
}
obsLibSkip(lo) { return /^(libcef|chrome_elf|libegl|libglesv2|vk_swiftshader|vulkan-1|d3dcompiler.*|dxcompiler|dxil|msvcp.*|vcruntime.*|concrt.*|ucrtbase|api-ms-.*|onnxruntime.*|directml|libcurl.*|zlib.*|libssl.*|libcrypto.*|openssl.*|qt6.*|qt5.*|avcodec.*|avformat.*|avutil.*|swscale.*|swresample.*|avfilter.*|avdevice.*|libx264.*|opencv.*|tensorflow.*|cudart.*|cublas.*|cudnn.*|nvinfer.*|libprotobuf.*|libiconv.*|libintl.*|libwinpthread.*|libgcc.*|libstdc.*|w32-pthreads|obs-frontend-api|obs|libobs.*|lua51|python.*|sentry.*|crashpad.*|libvlc.*|ndi.*|processing.ndi.*)$/.test(lo); }
obsDirMerge() { const od = this.obsDirLoad(); if (!od) return; const S = Object.assign({ pc: null, plugins: [], core: [], obsVer: '' }, this.sysLoad() || {}); const fromLog = (S.plugins || []).length > 0 || !!S.pc;
const coreSet = (od.coreFound || []).map((x) => x.toLowerCase()); const P = (S.plugins || []).filter((p) => !p.fromFolder && coreSet.indexOf(p.mod.toLowerCase()) < 0 && !this.obsLibSkip(p.mod.toLowerCase())).map((p) => Object.assign({}, p)); (od.folderPlugins || []).forEach((fp) => { const e = P.find((p) => p.mod.toLowerCase() === fp.mod.toLowerCase()); if (e) { if (!e.ver && fp.ver) e.ver = fp.ver; e.inFolder = true; } else if (!fp.weak) P.push(Object.assign({}, fp, { inFolder: true, fromFolder: true, notLoaded: fromLog })); });
S.plugins = P; S.core = ((S.core || []).concat(od.coreFound || [])).filter((v, i, A) => A.findIndex((y) => y.toLowerCase() === v.toLowerCase()) === i); if (od.exeVer && (!S.obsVer || this.vcmp(od.exeVer, S.obsVer) > 0)) S.obsVer = od.exeVer.split('.').slice(0, 3).join('.');
this._sys = S; try { localStorage.setItem('bl0kz.sys', JSON.stringify(S)); } catch (e) {} this.plugCheckAll(false); }
odVals(s) { const od = this.obsDirLoad(); const t = (ms) => new Date(ms).toLocaleString('de-DE', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }); const miss = !!(od && od.cfg === 'missing');
return { odNone: !od, odHas: !!od, odBusy: !!s.odBusy, odRoot: od ? (od.root || od.cfgName || '–') : '', odHasKind: !!(od && od.root), odKind: od && od.root ? (od.portable ? 'Portabel' : 'Installiert') : '', odBorder: miss ? 'rgba(255,107,134,.6)' : od ? '#2c2252' : 'var(--hl,#ff0082)',
odInfo: od ? [od.exeVer && 'OBS ' + od.exeVer.split('.').slice(0, 3).join('.'), od.cfg !== 'missing' && (od.nLogs || 0) + ' Logs', (((this.sysLoad() || {}).plugins) || []).length + ' eigene Plugins', 'eingelesen ' + t(od.at)].filter(Boolean).join(' · ') : '',
odHasCfg: !!(od && od.cfg && od.cfg !== 'missing'), odCfgInfo: od && od.cfg === 'portable' ? 'Einstellungen & Logs: im OBS-Ordner (portabel)' : 'Einstellungen & Logs: ' + ((od && od.cfgName) || '%APPDATA%\\obs-studio'), odCfgBtn: od && od.root && !od.portable && od.cfg === 'appdata',
odMissing: miss, odMissTxt: !miss ? '' : od.cfgWhy === 'portable' ? 'Portables OBS, aber der Konfig-Ordner fehlt:' : od.cfgAutoTried === 'notfound' ? 'Kein portable_mode.txt und unter %APPDATA% kein OBS-Ordner gefunden. Bitte von Hand wählen:' : 'Kein portable_mode.txt – Einstellungen und Logs liegen in', odMissPath: !miss ? '' : od.cfgWhy === 'portable' ? 'config\\obs-studio' : od.cfgAutoTried === 'notfound' ? 'obs-studio' : '%APPDATA%\\obs-studio', odMissTail: !miss ? '' : od.cfgWhy === 'portable' ? ' – OBS einmal starten oder von Hand wählen.' : od.cfgAutoTried === 'notfound' ? '' : '. Der Browser darf dort nicht selbst nachsehen (die Desktop-App schon). Ohne diesen Ordner können keine Logs gelesen und die Performance nicht ausgewertet werden.',
odProgOn: !!s.odProg, odProgTxt: s.odProg ? s.odProg.txt : '', odProgPct: s.odProg ? s.odProg.p + '%' : '0%', odProgNum: s.odProg ? String(s.odProg.p) : '0', odBtnOp: s.odBusy ? '.6' : '1', odHasErr: !!s.odErr, odErr: s.odErr || '', odPick: () => this.obsDirPick('main'), odPickCfg: () => this.obsDirPick('cfg'), odBtn: s.odBusy ? 'Lese …' : od ? 'Neu einlesen' : 'OBS-Ordner wählen',
odSetupCol: !od ? '#8d87c0' : miss ? '#ff8fa6' : '#3ddc84', odRedTitle: !miss ? '' : od.cfgWhy === 'portable' ? 'Konfig-Ordner im portablen OBS nicht gefunden' : od.cfgAutoTried === 'notfound' ? 'OBS-Konfig-Ordner in %APPDATA% nicht gefunden' : 'OBS-Konfig-Ordner nicht automatisch gefunden', odRedTxt: !miss ? '' : od.cfgWhy === 'portable' ? 'Im OBS-Ordner liegt portable_mode.txt, aber config\\obs-studio fehlt.' : od.cfgAutoTried === 'notfound' ? 'Dein OBS ist nicht portabel und unter %APPDATA%\\obs-studio liegt nichts.' : 'Dein OBS ist nicht portabel, die Einstellungen liegen also unter %APPDATA%. Der Browser darf dort nicht selbst nachsehen (die Desktop-App macht das automatisch).', odSetupInfo: od ? 'Gewählt: ' + (od.root || od.cfgName) + (od.root ? (od.portable ? ' (portabel)' : ' (installiert)') : '') + (miss ? ' – Konfig-Ordner fehlt' : ' ✓ Logs & Einstellungen gefunden') : 'Noch kein Ordner gewählt' }; }
lgCol(v) { const S = [[0, [255, 107, 134]], [55, [255, 184, 107]], [75, [47, 212, 196]], [90, [61, 220, 132]], [100, [61, 220, 132]]]; v = Math.max(0, Math.min(100, +v || 0)); for (let i = 1; i < S.length; i++) if (v <= S[i][0]) { const a = S[i - 1], b = S[i]; const t = (v - a[0]) / ((b[0] - a[0]) || 1); return 'rgb(' + a[1].map((x, k) => Math.round(x + (b[1][k] - x) * t)).join(',') + ')'; } return 'rgb(61,220,132)'; }
lgAnimSoon() { clearTimeout(this._lgAT); this._lgAT = setTimeout(() => this.lgAnimScan(), 40); }
lgAnimScan() { if (typeof document === 'undefined' || !document.querySelectorAll) return; const go = (el) => { const key = el.getAttribute('data-lgring'); if (el.__lgDone === key) return; el.__lgDone = key; this.lgAnimEl(el, +el.getAttribute('data-score') || 0); };
if (typeof IntersectionObserver !== 'undefined' && !this._lgIO) this._lgIO = new IntersectionObserver((ents) => ents.forEach((en) => { if (en.isIntersecting && en.intersectionRatio >= 0.6) { this._lgIO.unobserve(en.target); en.target.__lgWatch = ''; go(en.target); } }), { threshold: [0, 0.6, 1] });
document.querySelectorAll('[data-lgring]').forEach((el) => { const key = el.getAttribute('data-lgring'); if (el.__lgDone === key || el.__lgWatch === key) return; if (this._lgIO) { el.__lgWatch = key; this._lgIO.observe(el); } else go(el); }); }
lgAnimEl(el, target) { const arc = el.querySelector('.lg-arc'), num = el.querySelector('.lg-num'), ga = el.querySelector('.lg-glowarc'); if (!arc || !num) return; const C = 351.86, D = 2400, t0 = performance.now();
const set = (v, g) => { const col = this.lgCol(v); const off = String(C * (1 - v / 100)); arc.style.strokeDashoffset = off; arc.style.stroke = col; arc.style.opacity = v < 0.5 ? '0' : '1'; num.textContent = String(Math.round(v)); if (ga) { ga.style.strokeDashoffset = off; ga.style.stroke = col; ga.style.opacity = v < 0.5 ? '0' : Math.min(1, g * 1.15).toFixed(3); ga.style.strokeWidth = (10 + g * 3).toFixed(2); } };
if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) { set(target, 0); return; }
const ease = (t) => 1 - Math.pow(1 - t, 4); const glowAt = (t) => (t < 0.15 ? Math.sin(t / 0.15 * Math.PI / 2) : t < 0.9 ? Math.cos((t - 0.15) / 0.75 * Math.PI / 2) : 0);
const step = (now) => { const t = Math.min(1, (now - t0) / D); if (!el.isConnected) return; set(target * ease(t), glowAt(t)); if (t < 1) requestAnimationFrame(step); else set(target, 0); };
set(0, 0); requestAnimationFrame(step); }
perfPollStart(id) { this.perf = this.perf || { buf: [], sess: null, last: null }; if (this.perf.timer) return; this.perf.pollId = id;
this.perf.timer = setInterval(async () => { const c = (this.obsW || {})[id]; if (!c || !c.ok) return; try {
const st = await c.req('GetStats'); let ss = null; try { ss = await c.req('GetStreamStatus'); } catch (e) { /* kein Stream */ }
const now = Date.now(), L = this.perf.last; const pct = (a, b) => (b > 0 ? a / b * 100 : 0);
const smp = { t: now, cpu: +(st.cpuUsage || 0).toFixed(1), mem: Math.round(st.memoryUsage || 0), fps: +(st.activeFps || 0).toFixed(1), render: +(st.averageFrameRenderTime || 0).toFixed(2), lag: 0, enc: 0, net: 0, kbps: 0, live: !!(ss && ss.outputActive), cong: ss ? +(ss.outputCongestion || 0).toFixed(2) : 0 };
if (L) { const dt = (now - L.t) / 1000; smp.lag = +pct((st.renderSkippedFrames || 0) - L.rs, (st.renderTotalFrames || 0) - L.rt).toFixed(2); smp.enc = +pct((st.outputSkippedFrames || 0) - L.os, (st.outputTotalFrames || 0) - L.ot).toFixed(2); if (ss && ss.outputActive && L.live) { smp.net = +pct((ss.outputSkippedFrames || 0) - L.ns, (ss.outputTotalFrames || 0) - L.nt).toFixed(2); smp.kbps = Math.max(0, Math.round(((ss.outputBytes || 0) - L.nb) * 8 / 1000 / Math.max(0.5, dt))); } }
this.perf.last = { t: now, rs: st.renderSkippedFrames || 0, rt: st.renderTotalFrames || 0, os: st.outputSkippedFrames || 0, ot: st.outputTotalFrames || 0, ns: ss ? ss.outputSkippedFrames || 0 : 0, nt: ss ? ss.outputTotalFrames || 0 : 0, nb: ss ? ss.outputBytes || 0 : 0, live: smp.live };
this.perfAdd(smp); } catch (e) { /* OBS beschäftigt */ } }, 1000); }
perfAdd(smp) { this.perf = this.perf || { buf: [], sess: null }; this.perf.buf.push(smp); if (this.perf.buf.length > 600) this.perf.buf.shift(); if (this.perf.sess) { this.perf.sess.samples.push(smp); if (this.perf.sess.samples.length > 50000) this.perf.sess.samples.splice(0, 1); } if (this.state.view === 'perf' && !this.state.editorOpen) this.setState({ perfTick: smp.t }); }
perfMark(kind, label) { if (!this.perf || !this.perf.sess) return; this.perf.sess.events.push({ t: Date.now(), kind: kind, label: String(label || '') }); }
perfStart(reason, auto) { this.perf = this.perf || { buf: [], sess: null }; if (this.perf.sess) { if (auto) this.perf.sess.auto = true; return; } const d = new Date(); this.perf.sess = { id: 's' + (this.uid++), name: (auto ? 'Stream ' : 'Session ') + d.toLocaleDateString('de-DE') + ' ' + d.toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' }), start: Date.now(), end: null, auto: !!auto, samples: [], events: [] }; this.log('OBS', 'Performance-Session gestartet' + (reason ? ' (' + reason + ')' : '')); this.setState({ perfTick: Date.now() }); }
perfStop(show) { const S = this.perf && this.perf.sess; if (!S) return; S.end = Date.now(); this.perf.sess = null; const sum = this.perfSummary(S); const saved = { id: S.id, name: S.name, start: S.start, end: S.end, auto: S.auto, sum: sum }; this.setState((st) => ({ perfSessions: [saved].concat(st.perfSessions || []).slice(0, 30), perfSum: show ? saved : st.perfSum })); this.log('OBS', 'Performance-Session beendet · ' + sum.durTxt); }
perfSummary(S) { const sm = (S.samples || []).filter((x) => x.fps > 0 || x.cpu > 0); const n = sm.length || 1; const avg = (k) => sm.reduce((a, x) => a + (x[k] || 0), 0) / n; const mx = (k) => sm.reduce((a, x) => Math.max(a, x[k] || 0), 0); const mn = (k) => sm.length ? sm.reduce((a, x) => Math.min(a, x[k] || 0), Infinity) : 0;
const dur = ((S.end || Date.now()) - S.start) / 1000; const durTxt = Math.floor(dur / 3600) + ' h ' + Math.floor(dur % 3600 / 60) + ' min ' + Math.floor(dur % 60) + ' s';
const target = Math.round(sm.reduce((a, x) => Math.max(a, x.fps), 0)) || 60; const bad = (x) => x.fps < target * 0.9 || x.lag > 1 || x.enc > 1 || x.net > 1 || x.cpu > 85;
const moments = []; let cur = null; sm.forEach((x) => { if (bad(x)) { if (!cur || x.t - cur.to > 3000) { cur = { from: x.t, to: x.t, cpu: x.cpu, fps: x.fps, lag: x.lag, enc: x.enc, net: x.net }; moments.push(cur); } else { cur.to = x.t; cur.cpu = Math.max(cur.cpu, x.cpu); cur.fps = Math.min(cur.fps, x.fps); cur.lag = Math.max(cur.lag, x.lag); cur.enc = Math.max(cur.enc, x.enc); cur.net = Math.max(cur.net, x.net); } } });
const ev = S.events || []; moments.forEach((m) => { m.events = ev.filter((e) => e.t >= m.from - 6000 && e.t <= m.to + 1000).map((e) => e.kind + ' „' + e.label + '“'); m.why = [m.fps < target * 0.9 ? 'FPS fiel auf ' + m.fps : '', m.cpu > 85 ? 'CPU ' + m.cpu + ' %' : '', m.lag > 1 ? 'Render-Verzögerung ' + m.lag + ' %' : '', m.enc > 1 ? 'Encoder überlastet ' + m.enc + ' %' : '', m.net > 1 ? 'Netzwerk ' + m.net + ' % verloren' : ''].filter(Boolean).join(' · '); });
const byBtn = {}; ev.filter((e) => e.kind === 'Button').forEach((e) => { const b = byBtn[e.label] = byBtn[e.label] || { label: e.label, runs: 0, hits: 0, cpu: 0, nc: 0 }; b.runs++; const after = sm.filter((x) => x.t >= e.t && x.t <= e.t + 8000); if (after.some(bad)) b.hits++; after.forEach((x) => { b.cpu += x.cpu; b.nc++; }); });
const base = avg('cpu'); const btns = Object.keys(byBtn).map((k) => { const b = byBtn[k]; const ac = b.nc ? b.cpu / b.nc : 0; return { label: b.label, runs: b.runs, hits: b.hits, cpuAfter: +ac.toFixed(1), delta: +(ac - base).toFixed(1) }; }).sort((a, b) => b.hits - a.hits || b.delta - a.delta);
const r = { durTxt: durTxt, samples: sm.length, cpuAvg: +avg('cpu').toFixed(1), cpuMax: +mx('cpu').toFixed(1), fpsAvg: +avg('fps').toFixed(1), fpsMin: +(sm.length ? mn('fps') : 0).toFixed(1), renderAvg: +avg('render').toFixed(2), lagAvg: +avg('lag').toFixed(2), encAvg: +avg('enc').toFixed(2), netAvg: +avg('net').toFixed(2), kbpsAvg: Math.round(avg('kbps')), kbpsMax: mx('kbps'), memMax: mx('mem'), moments: moments.slice(0, 20), momentCount: moments.length, btns: btns.slice(0, 12), events: ev.length };
const tips = []; if (r.lagAvg > 0.5 || r.renderAvg > 1000 / target * 0.8) tips.push('Die Grafikkarte kommt beim Rendern nicht hinterher – weniger Quellen und Filter gleichzeitig, Browserquellen sparsamer einsetzen oder die Leinwand-Auflösung senken.'); if (r.encAvg > 0.5) tips.push('Der Encoder ist überlastet – einen schnelleren Preset wählen oder auf den Hardware-Encoder (z. B. NVENC) umstellen.'); if (r.netAvg > 0.5) tips.push('Es gingen Frames im Netzwerk verloren – die Bitrate etwas senken oder per Kabel statt WLAN streamen.'); if (r.cpuMax > 90) tips.push('Die CPU lief zeitweise am Limit – andere Programme schließen oder den Encoder auf die Grafikkarte verlagern.'); if (btns.some((b) => b.hits > 0 && b.hits >= b.runs / 2)) tips.push('Einige Buttons fallen mit Einbrüchen zusammen (siehe Liste) – dort lohnt es sich, Animationen, große Videos oder viele Filter zu prüfen.'); if (!tips.length) tips.push('Keine Auffälligkeiten – OBS lief stabil.');
r.tips = tips; return r; }
obsDisconnect(id, silent) { if (this.perf && this.perf.pollId === id) { clearInterval(this.perf.timer); this.perf.timer = null; this.perf.pollId = null; } const c = this.obsW && this.obsW[id]; if (c) { c.manual = true; try { c.ws.close(); } catch (e) {} delete this.obsW[id]; } if (!silent) { this.obsUpd(id, { connected: false }); this.obsSet(id, { status: 'off', err: '' }); } }
async obsRefresh(id) {
const c = this.obsW && this.obsW[id]; if (!c || !c.ok) return;
try {
const sl = await c.req('GetSceneList');
const list = (sl.scenes || []).slice().sort((a, b) => b.sceneIndex - a.sceneIndex);
const scenes = await Promise.all(list.map(async (sc) => { const r = await c.req('GetSceneItemList', { sceneName: sc.sceneName }); return { name: sc.sceneName, items: (r.sceneItems || []).slice().reverse().map((it) => ({ id: it.sceneItemId, name: it.sourceName, kind: it.inputKind || (it.isGroup ? 'group' : 'scene'), on: it.sceneItemEnabled })) }; }));
let inputs = []; try { inputs = ((await c.req('GetInputList')).inputs || []).map((x) => ({ name: x.inputName, kind: x.inputKind })); } catch (e) {}
this.obsSet(id, { scenes: scenes, current: sl.currentProgramSceneName, inputs: inputs, at: new Date().toLocaleTimeString('de-DE') });
this._fcStale = this._fcStale || {}; if (this.state.view === 'perf') { this._fcStale[id] = false; this.obsCountFilters(id); } else this._fcStale[id] = true;
this.obsMeta(id);
} catch (e) { this.obsSet(id, { err: 'Abruf fehlgeschlagen: ' + e.message }); }
}
obsFor(name) { const o = this.state.obsConns.find((x) => x.name === name) || this.state.obsConns[0]; const c = o && this.obsW && this.obsW[o.id]; return c && c.ok ? { o: o, c: c, L: this.state.obsLive[o.id] || {} } : null; }
obsFind(L, scene, source) { const sc = (L.scenes || []); const pick = scene ? sc.filter((x) => x.name === scene) : sc.filter((x) => x.name === L.current).concat(sc.filter((x) => x.name !== L.current)); for (const x of pick) { const it = x.items.find((i) => i.name === source); if (it) return { scene: x.name, item: it }; } return null; }
obsExec(k, val, locals) { const R0 = this._logRef;
const v = {}; Object.keys(k.values || {}).forEach((key) => { v[key] = typeof k.values[key] === 'string' ? val(k.values[key]) : k.values[key]; });
const h = this.obsFor(v.obs); if (!h) { this.log2(R0, 'OBS', this.B[k.type].name + ': OBS „' + (v.obs || '') + '“ ist nicht verbunden'); return; }
const c = h.c; const fail = (e) => this.log2(R0, 'OBS', 'Fehler bei ' + this.B[k.type].name + ': ' + e.message);
const vis = (mode) => { const f = this.obsFind(h.L, v.scene, v.source); if (!f) { this.log2(R0, 'OBS', 'Quelle „' + v.source + '“ nicht gefunden'); return; } const on = mode === 'toggle' ? !f.item.on : mode; c.req('SetSceneItemEnabled', { sceneName: f.scene, sceneItemId: f.item.id, sceneItemEnabled: on }).catch(fail); };
const T = k.type;
const num = (x) => parseFloat(String(x == null ? '' : x).replace(',', '.')); const has = (x) => String(x == null ? '' : x).trim() !== '' && !isNaN(num(x));
const sv = (x) => { const n = String(v.var || '').replace(/^\{|\}$/g, '').trim(); if (n && locals) locals[n] = x; return x; };
const json = (x) => { const t = String(x == null ? '' : x).trim(); if (!t) return {}; try { return JSON.parse(t); } catch (e) { this.log2(R0, 'OBS', this.B[T].name + ': ungültiges JSON – ' + e.message); return null; } };
const item = () => { const f = this.obsFind(h.L, v.scene, v.source); if (!f) this.log2(R0, 'OBS', this.B[T].name + ': Quelle „' + v.source + '“' + (v.scene ? ' in Szene „' + v.scene + '“' : '') + ' nicht gefunden'); return f; };
const xf = (patch) => { const f = item(); if (!f) return; if (!Object.keys(patch).length) return; return c.req('SetSceneItemTransform', { sceneName: f.scene, sceneItemId: f.item.id, sceneItemTransform: patch }).catch(fail); };
const ezs = { 'Linear': (t) => t, 'Ease In': (t) => t * t, 'Ease Out': (t) => 1 - (1 - t) * (1 - t), 'Ease In-Out': (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2) }; const ez = ezs[v.ease] || ezs['Ease In-Out'];
const anim = (key, from, to, apply, curve) => { this.mvAnim = this.mvAnim || {}; if (this.mvAnim[key]) clearInterval(this.mvAnim[key]); const dur = Math.max(0, parseInt(v.dur, 10) || 0); const ks = Object.keys(to); const at = (t) => { const o = {}; ks.forEach((q) => { o[q] = from[q] + (to[q] - from[q]) * t; }); if (curve) curve(o, t); return o; }; if (!dur) { apply(at(1)); return; } const t0 = Date.now(); const id = setInterval(() => { const t = Math.min(1, (Date.now() - t0) / dur); apply(at(ez(t))); if (t >= 1) { clearInterval(id); if (this.mvAnim[key] === id) delete this.mvAnim[key]; } }, 40); this.mvAnim[key] = id; };
const motionXf = (map) => { const f = item(); if (!f) return; return c.req('GetSceneItemTransform', { sceneName: f.scene, sceneItemId: f.item.id }).then((r) => { const cur = r.sceneItemTransform || {}; const from = {}, to = {}; Object.keys(map).forEach((k2) => { if (has(v[map[k2]])) { from[k2] = cur[k2] || 0; to[k2] = num(v[map[k2]]); } }); if (!Object.keys(to).length) { this.log2(R0, 'OBS', this.B[T].name + ': kein Zielwert eingetragen'); return; } let curve = null; if (T === 'obs.mCurve' && has(v.curve) && 'positionX' in to) { const dx = to.positionX - from.positionX, dy = (to.positionY || from.positionY) - from.positionY; const len = Math.hypot(dx, dy) || 1; const bow = num(v.curve); curve = (o, t) => { const s2 = 4 * t * (1 - t) * bow; o.positionX += (-dy / len) * s2; if ('positionY' in o) o.positionY += (dx / len) * s2; }; } anim(h.o.id + '|xf|' + f.scene + '|' + f.item.id + '|' + Object.keys(to).join(','), from, to, (o) => c.req('SetSceneItemTransform', { sceneName: f.scene, sceneItemId: f.item.id, sceneItemTransform: o }).catch(() => {}), curve); this.log2(R0, 'OBS', this.B[T].name + ' · ' + v.source + ' in ' + (parseInt(v.dur, 10) || 0) + ' ms'); }).catch(fail); };
const ALIGN = { 'Mitte': 0, 'Oben links': 5, 'Oben': 4, 'Oben rechts': 6, 'Links': 1, 'Rechts': 2, 'Unten links': 9, 'Unten': 8, 'Unten rechts': 10 };
const BLEND = { 'Normal': 'OBS_BLEND_NORMAL', 'Addieren': 'OBS_BLEND_ADDITIVE', 'Subtrahieren': 'OBS_BLEND_SUBTRACT', 'Bildschirm': 'OBS_BLEND_SCREEN', 'Multiplizieren': 'OBS_BLEND_MULTIPLY', 'Aufhellen': 'OBS_BLEND_LIGHTEN', 'Abdunkeln': 'OBS_BLEND_DARKEN' };
const tri = (state, start, stop, toggle) => c.req(state === 'Stoppen' ? stop : state === 'Umschalten' ? toggle : start).catch(fail);
const OBSX = {
'obs.sceneTrans': () => c.req('SetSceneSceneTransitionOverride', { sceneName: v.scene, transitionName: v.trans, transitionDuration: has(v.dur) ? num(v.dur) : null }).catch(fail),
'obs.sceneTransRm': () => c.req('SetSceneSceneTransitionOverride', { sceneName: v.scene, transitionName: null, transitionDuration: null }).catch(fail),
'obs.transSet': () => c.req('SetCurrentSceneTransition', { transitionName: v.trans }).catch(fail),
'obs.transSettings': () => { const d = json(v.data); if (!d) return; return c.req('SetCurrentSceneTransition', { transitionName: v.trans }).then(() => c.req('SetCurrentSceneTransitionSettings', { transitionSettings: d, overlay: true })).catch(fail); },
'obs.sceneCreate': () => c.req('CreateScene', { sceneName: v.name }).catch(fail),
'obs.sceneList': () => c.req('GetSceneList').then((r) => sv((r.scenes || []).slice().reverse().map((x) => x.sceneName))).catch(fail),
'obs.studioGet': () => c.req('GetCurrentPreviewScene').then((r) => sv(r.currentPreviewSceneName || r.sceneName || '')).catch(fail),
'obs.studioSet': () => c.req('SetCurrentPreviewScene', { sceneName: v.scene }).catch(fail),
'obs.studioAct': () => c.req('TriggerStudioModeTransition').catch(fail),
'obs.srcPull': () => { const f = item(); if (!f) return; const p = v.prop || 'Sichtbarkeit'; if (p === 'Sichtbarkeit') return c.req('GetSceneItemEnabled', { sceneName: f.scene, sceneItemId: f.item.id }).then((r) => sv(r.sceneItemEnabled ? 1 : 0)).catch(fail); if (p === 'Lautstärke') return c.req('GetInputVolume', { inputName: v.source }).then((r) => sv(Math.round(r.inputVolumeMul * 1000) / 10)).catch(fail); if (p === 'Stumm') return c.req('GetInputMute', { inputName: v.source }).then((r) => sv(r.inputMuted ? 1 : 0)).catch(fail); const K = { 'Position X': 'positionX', 'Position Y': 'positionY', 'Skalierung': 'scaleX', 'Rotation': 'rotation' }[p]; return c.req('GetSceneItemTransform', { sceneName: f.scene, sceneItemId: f.item.id }).then((r) => sv((r.sceneItemTransform || {})[K])).catch(fail); },
'obs.srcPos': () => { const p = {}; if (has(v.x)) p.positionX = num(v.x); if (has(v.y)) p.positionY = num(v.y); return xf(p); },
'obs.srcScale': () => { const p = {}; if (has(v.sx)) p.scaleX = num(v.sx); if (has(v.sy)) p.scaleY = num(v.sy); return xf(p); },
'obs.srcRot': () => (has(v.deg) ? xf({ rotation: num(v.deg) }) : undefined),
'obs.srcCenter': () => xf({ alignment: ALIGN[v.align] !== undefined ? ALIGN[v.align] : 0 }),
'obs.srcCrop': () => { const p = {}; [['l', 'cropLeft'], ['r', 'cropRight'], ['t', 'cropTop'], ['b', 'cropBottom']].forEach(([a, z]) => { if (has(v[a])) p[z] = Math.max(0, Math.round(num(v[a]))); }); return xf(p); },
'obs.srcSettings': () => { const d = json(v.data); if (!d) return; return c.req('SetInputSettings', { inputName: v.source, inputSettings: d, overlay: true }).catch(fail); },
'obs.monitor': () => c.req('SetInputAudioMonitorType', { inputName: v.source, monitorType: { 'Aus': 'OBS_MONITORING_TYPE_NONE', 'Nur Monitor': 'OBS_MONITORING_TYPE_MONITOR_ONLY', 'Monitor und Ausgabe': 'OBS_MONITORING_TYPE_MONITOR_AND_OUTPUT' }[v.mon] || 'OBS_MONITORING_TYPE_NONE' }).catch(fail),
'obs.srcCreate': () => { const want = { 'Bild': 'image_source', 'Medienquelle': 'ffmpeg_source', 'Text (GDI+)': 'text_gdiplus', 'Browser': 'browser_source', 'Farbquelle': 'color_source' }[v.kind] || 'image_source'; return c.req('GetInputKindList', { unversioned: false }).then((r) => { const ks = (r.inputKinds || []).filter((x) => x.indexOf(want) === 0).sort(); const kind = ks[ks.length - 1] || want; return c.req('CreateInput', { sceneName: v.scene, inputName: v.name, inputKind: kind, inputSettings: {} }); }).catch(fail); },
'obs.srcDelete': () => { const f = item(); if (f) return c.req('RemoveSceneItem', { sceneName: f.scene, sceneItemId: f.item.id }).catch(fail); },
'obs.srcDup': () => { const f = item(); if (f) return c.req('DuplicateSceneItem', { sceneName: f.scene, sceneItemId: f.item.id, destinationSceneName: v.to || f.scene }).catch(fail); },
'obs.blend': () => { const f = item(); if (f) return c.req('SetSceneItemBlendMode', { sceneName: f.scene, sceneItemId: f.item.id, sceneItemBlendMode: BLEND[v.blend] || 'OBS_BLEND_NORMAL' }).catch(fail); },
'obs.shot': () => { const pth = String(v.path || '').trim(); if (!pth) { this.log2(R0, 'OBS', 'Source Save Screenshot: Speicherort fehlt'); return; } const ext = (/\.([a-z0-9]+)$/i.exec(pth) || [, 'png'])[1].toLowerCase(); return c.req('SaveSourceScreenshot', { sourceName: v.source, imageFormat: ext === 'jpeg' ? 'jpg' : ext, imageFilePath: pth }).then(() => this.log2(R0, 'OBS', 'Screenshot gespeichert: ' + pth)).catch(fail); },
'obs.srcGetSet': () => c.req('GetInputSettings', { inputName: v.source }).then((r) => sv(r.inputSettings || {})).catch(fail),
'obs.srcList': () => (v.scene ? c.req('GetSceneItemList', { sceneName: v.scene }).then((r) => sv((r.sceneItems || []).map((x) => x.sourceName))) : c.req('GetInputList').then((r) => sv((r.inputs || []).map((x) => x.inputName)))).catch(fail),
'obs.srcTransform': () => { const f = item(); if (f) return c.req('GetSceneItemTransform', { sceneName: f.scene, sceneItemId: f.item.id }).then((r) => sv(r.sceneItemTransform || {})).catch(fail); },
'obs.filterSettings': () => { const d = json(v.data); if (!d) return; return c.req('SetSourceFilterSettings', { sourceName: v.source, filterName: v.filter, filterSettings: d, overlay: true }).catch(fail); },
'obs.filterGet': () => c.req('GetSourceFilter', { sourceName: v.source, filterName: v.filter }).then((r) => sv(Object.assign({ enabled: r.filterEnabled ? 1 : 0 }, r.filterSettings || {}))).catch(fail),
'obs.mPos': () => motionXf({ positionX: 'x', positionY: 'y' }),
'obs.mCurve': () => motionXf({ positionX: 'x', positionY: 'y' }),
'obs.mScale': () => motionXf({ scaleX: 'sx', scaleY: 'sy' }),
'obs.mRot': () => motionXf({ rotation: 'deg' }),
'obs.mCrop': () => motionXf({ cropLeft: 'l', cropRight: 'r', cropTop: 't', cropBottom: 'b' }),
'obs.mAlpha': () => { if (!has(v.alpha)) { this.log2(R0, 'OBS', 'Motion: Alpha Filter – Deckkraft fehlt'); return; } return c.req('GetSourceFilter', { sourceName: v.source, filterName: v.filter }).then((r) => { const cur = (r.filterSettings || {}).opacity; const from = cur === undefined ? 1 : (cur > 1 ? cur / 100 : cur); anim(h.o.id + '|fa|' + v.source + '|' + v.filter, { a: from }, { a: Math.max(0, Math.min(1, num(v.alpha) / 100)) }, (o) => c.req('SetSourceFilterSettings', { sourceName: v.source, filterName: v.filter, filterSettings: { opacity: o.a }, overlay: true }).catch(() => {})); }).catch(fail); },
'obs.mFilter': () => { const key = String(v.setting || '').trim(); if (!key || !has(v.to)) { this.log2(R0, 'OBS', 'Motion: Filter Settings – Einstellung oder Endwert fehlt'); return; } const go = (from) => { const intLike = Number.isInteger(from) && Number.isInteger(num(v.to)); anim(h.o.id + '|fs|' + v.source + '|' + v.filter + '|' + key, { x: from }, { x: num(v.to) }, (o) => c.req('SetSourceFilterSettings', { sourceName: v.source, filterName: v.filter, filterSettings: { [key]: intLike ? Math.round(o.x) : o.x }, overlay: true }).catch(() => {})); this.log2(R0, 'OBS', 'Motion: Filter Settings · ' + v.filter + ' › ' + key + ' ' + from + ' → ' + num(v.to) + ' in ' + (parseInt(v.dur, 10) || 0) + ' ms'); }; if (has(v.from)) { go(num(v.from)); return; } return c.req('GetSourceFilter', { sourceName: v.source, filterName: v.filter }).then((r) => go(num((r.filterSettings || {})[key]) || 0)).catch(fail); },
'obs.recToggle': () => c.req('ToggleRecord').catch(fail), 'obs.recStart': () => c.req('StartRecord').catch(fail), 'obs.recStop': () => c.req('StopRecord').catch(fail), 'obs.recPause': () => c.req('PauseRecord').catch(fail), 'obs.recResume': () => c.req('ResumeRecord').catch(fail),
'obs.replay': () => tri(v.state, 'StartReplayBuffer', 'StopReplayBuffer', 'ToggleReplayBuffer'),
'obs.replaySave': () => c.req('SaveReplayBuffer').catch(fail),
'obs.replayLast': () => c.req('GetLastReplayBufferReplay').then((r) => sv(r.savedReplayPath || '')).catch(fail),
'obs.replayStatus': () => c.req('GetReplayBufferStatus').then((r) => sv(r.outputActive ? 1 : 0)).catch(fail),
'obs.recStatus': () => c.req('GetRecordStatus').then((r) => sv(r.outputActive ? (r.outputPaused ? 2 : 1) : 0)).catch(fail),
'obs.streamToggle': () => c.req('ToggleStream').catch(fail), 'obs.streamStart': () => c.req('StartStream').catch(fail), 'obs.streamStop': () => c.req('StopStream').catch(fail),
'obs.streamStatus': () => c.req('GetStreamStatus').then((r) => sv(r.outputActive ? 1 : 0)).catch(fail),
'obs.caption': () => c.req('SendStreamCaption', { captionText: String(v.text || '') }).catch(fail),
'obs.request': () => { const d = json(v.data); if (!d) return; return c.req(String(v.req || '').trim(), d).then((r) => sv(r || {})).catch(fail); },
'obs.eventPull': () => { const E = { 'Szene gewechselt': 'CurrentProgramSceneChanged', 'Stream gestartet': 'StreamStateChanged', 'Aufnahme gestartet': 'RecordStateChanged', 'Quelle sichtbar': 'SceneItemEnableStateChanged' }[v.event] || 'CurrentProgramSceneChanged'; this.obsEvWait = this.obsEvWait || []; this.obsEvWait.push({ id: h.o.id, t: E, cb: (ed) => sv(E === 'CurrentProgramSceneChanged' ? ed.sceneName : ed) }); this.log2(R0, 'OBS', 'Event Pull: wartet im Hintergrund auf „' + (v.event || 'Szene gewechselt') + '“'); },
'obs.studio': () => (v.state === 'Umschalten' ? c.req('GetStudioModeEnabled').then((r) => c.req('SetStudioModeEnabled', { studioModeEnabled: !r.studioModeEnabled })) : c.req('SetStudioModeEnabled', { studioModeEnabled: v.state !== 'Aus' })).catch(fail),
'obs.hotkey': () => c.req('TriggerHotkeyByName', { hotkeyName: String(v.name || '').trim() }).catch(fail),
'obs.hotkeySeq': () => { const parts = String(v.keys || '').split('+').map((x) => x.trim()).filter(Boolean); if (!parts.length) return; const mods = { shift: false, control: false, alt: false, command: false }; let key = ''; parts.forEach((p) => { const l = p.toLowerCase(); if (l === 'shift') mods.shift = true; else if (l === 'ctrl' || l === 'strg' || l === 'control') mods.control = true; else if (l === 'alt') mods.alt = true; else if (l === 'win' || l === 'cmd') mods.command = true; else key = p; }); const kid = /^OBS_KEY_/.test(key) ? key : 'OBS_KEY_' + key.toUpperCase(); return c.req('TriggerHotkeyByKeySequence', { keyId: kid, keyModifiers: mods }).catch(fail); },
'obs.vcam': () => tri(v.state, 'StartVirtualCam', 'StopVirtualCam', 'ToggleVirtualCam'),
'obs.vcamStatus': () => c.req('GetVirtualCamStatus').then((r) => sv(r.outputActive ? 1 : 0)).catch(fail),
'obs.stats': () => c.req('GetStats').then((r) => sv(r || {})).catch(fail),
'obs.eventSub': () => { this.log2(R0, 'OBS', 'Event Subscription: bl0kz empfängt ohnehin alle OBS-Events – nichts zu tun'); }
};
const pickR = (a) => a[Math.floor(Math.random() * a.length)];
const randVis = (sceneName, items) => { if (!items.length) { this.log2(R0, 'OBS', 'Keine Quellen in „' + sceneName + '“ gefunden'); return; } const ch = pickR(items); items.forEach((it) => { if (it.id === ch.id) c.req('SetSceneItemEnabled', { sceneName: sceneName, sceneItemId: it.id, sceneItemEnabled: true }).catch(fail); else if (v.others !== 'Lassen') c.req('SetSceneItemEnabled', { sceneName: sceneName, sceneItemId: it.id, sceneItemEnabled: false }).catch(fail); }); this.log2(R0, 'OBS', 'Zufällig gewählt: ' + ch.name); };
const groupItems = () => c.req('GetGroupSceneItemList', { sceneName: v.group }).then((r) => (r.sceneItems || []).map((it) => ({ id: it.sceneItemId, name: it.sourceName })));
if (OBSX[T]) return OBSX[T]();
else if (T === 'obs.recChapter') c.req('CreateRecordChapter', v.chapter ? { chapterName: v.chapter } : {}).catch(fail);
else if (T === 'obs.curScene') { if (locals) locals[v.var || 'aktuelleSzene'] = h.L.current || 'undefined'; c.req('GetCurrentProgramScene').then((r) => { if (locals) locals[v.var || 'aktuelleSzene'] = r.currentProgramSceneName || r.sceneName; }).catch(() => {}); }
else if (T === 'obs.hideSceneSrc') { const sc = (h.L.scenes || []).find((x) => x.name === v.scene); if (!sc) { this.log2(R0, 'OBS', 'Szene „' + v.scene + '“ nicht gefunden'); return; } sc.items.forEach((it) => c.req('SetSceneItemEnabled', { sceneName: sc.name, sceneItemId: it.id, sceneItemEnabled: false }).catch(fail)); }
else if (T === 'obs.randSceneSrc') { const sc = (h.L.scenes || []).find((x) => x.name === v.scene); if (!sc) { this.log2(R0, 'OBS', 'Szene „' + v.scene + '“ nicht gefunden'); return; } randVis(sc.name, sc.items); }
else if (T === 'obs.hideGroupSrc') groupItems().then((items) => items.forEach((it) => c.req('SetSceneItemEnabled', { sceneName: v.group, sceneItemId: it.id, sceneItemEnabled: false }).catch(fail))).catch(fail);
else if (T === 'obs.randGroupSrc') groupItems().then((items) => randVis(v.group, items)).catch(fail);
else if (T === 'obs.flip') { const f = this.obsFind(h.L, v.scene, v.source); if (!f) { this.log2(R0, 'OBS', 'Quelle „' + v.source + '“ nicht gefunden'); return; } c.req('GetSceneItemTransform', { sceneName: f.scene, sceneItemId: f.item.id }).then((r) => { const t = r.sceneItemTransform || {}; const nt = {}; if (v.dir !== 'Vertikal') nt.scaleX = -(t.scaleX || 1); if (v.dir !== 'Horizontal') nt.scaleY = -(t.scaleY || 1); return c.req('SetSceneItemTransform', { sceneName: f.scene, sceneItemId: f.item.id, sceneItemTransform: nt }); }).catch(fail); }
else if (T === 'obs.audioTrack') { const tr = String(v.track || '1'); const set = (on) => c.req('SetInputAudioTracks', { inputName: v.source, inputAudioTracks: { [tr]: on } }).catch(fail); if (v.state === 'Umschalten') c.req('GetInputAudioTracks', { inputName: v.source }).then((r) => set(!(r.inputAudioTracks || {})[tr])).catch(fail); else set(v.state !== 'Aus'); }
else if (T === 'obs.browserUrl') c.req('SetInputSettings', { inputName: v.source, inputSettings: { url: v.url } }).catch(fail);
else if (T === 'obs.imageFile') c.req('SetInputSettings', { inputName: v.source, inputSettings: { file: v.file } }).catch(fail);
else if (T === 'obs.mediaFile') c.req('SetInputSettings', { inputName: v.source, inputSettings: { local_file: v.file, is_local_file: true } }).catch(fail);
else if (T === 'obs.colorSrc') { const m = /^#?([0-9a-f]{6})$/i.exec(String(v.color || '').trim()); if (!m) { this.log2(R0, 'OBS', 'Ungültige Farbe „' + v.color + '“ – bitte als #RRGGBB angeben'); return; } const n = parseInt(m[1], 16); const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255; const a = Math.round(Math.max(0, Math.min(100, parseFloat(v.alpha) || 0)) * 2.55); c.req('SetInputSettings', { inputName: v.source, inputSettings: { color: (((a << 24) | (b << 16) | (g << 8) | r) >>> 0) } }).catch(fail); }
else if (T === 'obs.hideFilters') c.req('GetSourceFilterList', { sourceName: v.source }).then((r) => (r.filters || []).forEach((fl) => c.req('SetSourceFilterEnabled', { sourceName: v.source, filterName: fl.filterName, filterEnabled: false }).catch(fail))).catch(fail);
else if (T === 'obs.randFilter') c.req('GetSourceFilterList', { sourceName: v.source }).then((r) => { const fs = r.filters || []; if (!fs.length) { this.log2(R0, 'OBS', '„' + v.source + '“ hat keine Filter'); return; } const fl = pickR(fs); const on = v.state === 'Umschalten' ? !fl.filterEnabled : v.state !== 'Ausschalten'; this.log2(R0, 'OBS', 'Zufälliger Filter: ' + fl.filterName + ' → ' + (on ? 'an' : 'aus')); return c.req('SetSourceFilterEnabled', { sourceName: v.source, filterName: fl.filterName, filterEnabled: on }); }).catch(fail);
else if (T === 'obs.scene') c.req('SetCurrentProgramScene', { sceneName: v.scene }).catch(fail);
else if (T === 'obs.source') vis(v.state !== 'Ausblenden');
else if (T === 'obs.srcToggle') vis('toggle');
else if (T === 'obs.mute') c.req('SetInputMute', { inputName: v.source, inputMuted: v.state === 'Stumm' }).catch(fail);
else if (T === 'obs.muteToggle') c.req('ToggleInputMute', { inputName: v.source }).catch(fail);
else if (T === 'obs.mVol') { const db = v.unit === 'dB'; const num = (x) => parseFloat(String(x == null ? '' : x).replace(',', '.')); const to = num(v.vol); if (isNaN(to)) { this.log2(R0, 'OBS', 'Motion: Source Volume – Ziel-Lautstärke fehlt'); return; } const dur = Math.max(0, parseInt(v.dur, 10) || 0); const src = v.source; const ezs = { 'Linear': (t) => t, 'Ease In': (t) => t * t, 'Ease Out': (t) => 1 - (1 - t) * (1 - t), 'Ease In-Out': (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2) }; const ez = ezs[v.ease] || ezs['Ease In-Out'];
const send = (x) => c.req('SetInputVolume', db ? { inputName: src, inputVolumeDb: Math.max(-100, Math.min(26, x)) } : { inputName: src, inputVolumeMul: Math.max(0, Math.min(20, x / 100)) }).catch(fail);
this.mvAnim = this.mvAnim || {}; const akey = (v.obs || '') + '|' + src; if (this.mvAnim[akey]) clearInterval(this.mvAnim[akey]);
const go = (from) => { if (!dur) { send(to); return; } const t0 = Date.now(); send(from); const id = setInterval(() => { const t = Math.min(1, (Date.now() - t0) / dur); send(from + (to - from) * ez(t)); if (t >= 1) { clearInterval(id); if (this.mvAnim[akey] === id) delete this.mvAnim[akey]; } }, 40); this.mvAnim[akey] = id; };
const f0 = num(v.from); if (!isNaN(f0)) go(f0); else c.req('GetInputVolume', { inputName: src }).then((r) => go(db ? Math.max(-100, r.inputVolumeDb) : r.inputVolumeMul * 100)).catch(fail);
this.log2(R0, 'OBS', 'Motion: Source Volume · ' + src + ' → ' + to + (db ? ' dB' : ' %') + ' in ' + dur + ' ms'); }
else if (T === 'obs.srcVol') c.req('SetInputVolume', { inputName: v.source, inputVolumeMul: Math.max(0, Math.min(1, (parseFloat(v.vol) || 0) / 100)) }).catch(fail);
else if (T === 'obs.textGdi' || T === 'obs.textFt2') c.req('SetInputSettings', { inputName: v.source, inputSettings: { text: v.text } }).catch(fail);
else if (T === 'obs.filter') c.req('SetSourceFilterEnabled', { sourceName: v.source, filterName: v.filter, filterEnabled: v.state !== 'Ausschalten' }).catch(fail);
else if (T === 'obs.filterToggle') c.req('GetSourceFilter', { sourceName: v.source, filterName: v.filter }).then((r) => c.req('SetSourceFilterEnabled', { sourceName: v.source, filterName: v.filter, filterEnabled: !r.filterEnabled })).catch(fail);
else if (/^obs\.media/.test(T) && T !== 'obs.mediaTime') { const A = { 'obs.mediaPlay': null, 'obs.mediaRestart': 'OBS_WEBSOCKET_MEDIA_INPUT_ACTION_RESTART', 'obs.mediaStop': 'OBS_WEBSOCKET_MEDIA_INPUT_ACTION_STOP', 'obs.mediaNext': 'OBS_WEBSOCKET_MEDIA_INPUT_ACTION_NEXT', 'obs.mediaPrev': 'OBS_WEBSOCKET_MEDIA_INPUT_ACTION_PREVIOUS' }[T]; if (A) c.req('TriggerMediaInputAction', { inputName: v.source, mediaAction: A }).catch(fail); else c.req('GetMediaInputStatus', { inputName: v.source }).then((r) => c.req('TriggerMediaInputAction', { inputName: v.source, mediaAction: r.mediaState === 'OBS_MEDIA_STATE_PLAYING' ? 'OBS_WEBSOCKET_MEDIA_INPUT_ACTION_PAUSE' : 'OBS_WEBSOCKET_MEDIA_INPUT_ACTION_PLAY' })).catch(fail); }
else if (T === 'obs.mediaTime') c.req('SetMediaInputCursor', { inputName: v.source, mediaCursor: parseFloat(v.ms) || 0 }).catch(fail);
else if (T === 'obs.transDur') c.req('SetCurrentSceneTransitionDuration', { transitionDuration: parseFloat(v.dur) || 300 }).catch(fail);
}
light(ids) { const on = {}; ids.forEach((x) => { on[x] = true; }); this.setState((st) => { const fade = {}; Object.keys(st.litIds || {}).forEach((x) => { if (!on[x]) fade[x] = true; }); return { litIds: on, fadeIds: fade }; }); clearTimeout(this.fadeT); this.fadeT = setTimeout(() => this.setState({ fadeIds: {} }), 220); }
async loadTwDash(per) {
const T = (this.tw || {})[this.state.activePid]; if (!T) return; this.twDashL = this.twDashL || {}; const key = T.user.id + '|' + per; if (this.twDashL[key] && Date.now() - this.twDashL[key] < 120000) return; this.twDashL[key] = Date.now();
const H = this.twHelper(T); const now = Date.now(); const dur = (d) => { const m = /(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s)?/.exec(d || '') || []; return (+m[1] || 0) * 60 + (+m[2] || 0) + Math.round((+m[3] || 0) / 60); };
try {
const vids = []; let cur = ''; for (let n = 0; n < 10; n++) { const r = await H.get('/videos', { user_id: H.me, type: 'archive', first: '100', after: cur || undefined }); (r.data || []).forEach((v) => vids.push(v)); cur = r.pagination && r.pagination.cursor; if (!cur) break; }
const span = { stream: 0, week: 7, month: 30, year: 365, all: 100000 }[per];
let from = per === 'stream' ? (vids[0] ? new Date(vids[0].created_at).getTime() : now - 864e5) : now - span * 864e5;
const inP = per === 'stream' ? vids.slice(0, 1) : vids.filter((v) => new Date(v.created_at).getTime() >= from);
const live = (await H.get('/streams', { user_id: H.me })).data[0] || null;
if (per === 'stream' && live) from = new Date(live.started_at).getTime();
let total = 0, plus = 0, fc = ''; for (let n = 0; n < 20; n++) { const r = await H.get('/channels/followers', { broadcaster_id: H.me, first: '100', after: fc || undefined }); total = r.total; let stop = false; (r.data || []).forEach((f) => { if (new Date(f.followed_at).getTime() >= from) plus++; else stop = true; }); fc = r.pagination && r.pagination.cursor; if (stop || !fc) break; }
let subs = null; try { subs = (await H.get('/subscriptions', { broadcaster_id: H.me, first: '1' })).total; } catch (e) {}
const mins = inP.reduce((a, v) => a + dur(v.duration), 0) || (live ? Math.round((now - new Date(live.started_at)) / 60000) : 0);
this.setState((st) => ({ twDash: Object.assign({}, st.twDash, { [key]: { at: new Date().toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' }), vids: inP.map((v) => ({ title: v.title, date: v.created_at, mins: dur(v.duration), views: v.view_count })), oldest: vids.length ? vids[vids.length - 1].created_at : null, live: live ? { viewers: live.viewer_count, since: live.started_at, title: live.title, game: live.game_name } : null, total: total, plus: plus, subs: subs, mins: mins, streams: inP.length || (live ? 1 : 0) } }) }));
} catch (e) { this.setState((st) => ({ twDash: Object.assign({}, st.twDash, { [key]: { err: e.message } }) })); }
}
twPollViewers(pid) { clearInterval(this.twVP); const tick = async () => { const T = (this.tw || {})[pid]; if (!T) { clearInterval(this.twVP); return; } try { const st = (await this.twHelper(T).get('/streams', { user_id: T.user.id })).data[0]; if (st) { this.twSamples = this.twSamples || {}; const k = st.started_at; (this.twSamples[k] = this.twSamples[k] || []).push({ t: Date.now(), v: st.viewer_count }); } } catch (e) {} }; tick(); this.twVP = setInterval(tick, 60000); }
ringOf(r) { if (!r) return { ringOn: false, ringAnim: 'none' }; if (r.hold) return { ringOn: true, ringAnim: 'none', ringBg: 'var(--ring,#e4ff00)' }; const odd = parseInt(String(r.key).replace(/\D/g, ''), 10) % 2; if (r.est < 0) return { ringOn: true, ringAnim: 'ringspin 1.1s linear infinite', ringBg: 'conic-gradient(from var(--ra), var(--ring,#e4ff00) 0 22%, transparent 22% 100%)' }; return { ringOn: true, ringAnim: (odd ? 'ringfillA ' : 'ringfillB ') + r.est + 'ms linear forwards', ringBg: 'conic-gradient(var(--ring,#e4ff00) var(--rp), transparent var(--rp))' }; }
btnIconPct(b) { const v = parseInt(b.iconScale, 10); return Math.max(10, Math.min(90, isNaN(v) ? 52 : v)); }
btnShadow(b) { if (!b.textShadow) return 'none'; const n = (x, d) => { const v = parseFloat(x); return isNaN(v) ? d : Math.max(-20, Math.min(20, v)); }; return 'drop-shadow(' + n(b.shX, 0) + 'px ' + n(b.shY, 2) + 'px ' + Math.max(0, n(b.shBlur, 0)) / 2 + 'px ' + (/^#[0-9a-f]{6}$/i.test(b.shColor || '') ? b.shColor : '#000000') + ')'; }
btnShowName(b) { return !!String(b.label || '').trim(); }
  btnIconEm(b, img) { const only = !this.btnShowName(b); return only ? (img ? '2.8em' : '2.5em') : (img ? '1.45em' : '1.25em'); }
btnBg(b) { const im = b.bgImage || b.fillImage; return im ? 'linear-gradient(rgba(0,0,0,.05),rgba(0,0,0,.35)), url(' + im + ')' : 'none'; }
popStop(bid) { this.setState((st) => { if (!st.rings || !st.rings[bid]) return null; const r = Object.assign({}, st.rings); delete r[bid]; return { rings: r }; }); this.timers = this.timers || {}; clearTimeout(this.timers[bid]); ((this.runKill || {})[bid] || (() => {}))(); ((this.runT || {})[bid] || []).forEach((h) => clearTimeout(h)); const r = this.state.activeRuns.find((x) => x.kind === 'button' && x.bid === bid); this.setState((st) => ({ activeRuns: st.activeRuns.filter((x) => !(x.kind === 'button' && x.bid === bid)), litIds: {} })); if (r) this.log('Button', '„' + r.label + '“ losgelassen · Popout'); }
popWinRender() {
const w = this.popWin; if (!w) return;
if (w.closed) { this.popWin = null; clearInterval(this.popWI); if (this.popHeld) { const h = this.popHeld; this.popHeld = null; this.popStop(h); } if (this.state.pop && this.state.pop.win) this.setState({ pop: null }); return; }
let doc; try { doc = w.document; } catch (e) { return; }
const esc = (x) => String(x == null ? '' : x).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
if (!doc.getElementById('bz-root')) {
doc.open(); doc.write('<!doctype html><html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>bl0kz</title><link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@900&family=Inter:wght@400;600;700;800&display=swap" rel="stylesheet"><style>html,body{margin:0;height:100%;background:#06081f;color:#ecebff;font-family:Inter,system-ui,sans-serif;-webkit-tap-highlight-color:transparent}#bz-root{height:100%;display:flex;flex-direction:column}.nav{width:44px;height:44px;flex:none;border-radius:12px;border:1px solid #43356f;background:#1d1639;color:#ecebff;cursor:pointer;display:grid;place-items:center;padding:0}.nav:hover{border-color:var(--hover)}.nav:disabled{opacity:.35;cursor:default}.lnk{width:30px;height:30px;flex:none;border-radius:8px;border:0;background:transparent;color:#c9c4ef;cursor:pointer;display:grid;place-items:center;padding:0}.lnk:hover{background:var(--hl);color:#fff}#bz-toast{position:fixed;left:50%;bottom:14px;transform:translateX(-50%);max-width:90%;padding:9px 14px;border-radius:10px;background:#1f1b3f;border:1px solid #43356f;font-size:12px;text-align:center;opacity:0;transition:opacity .2s;pointer-events:none}#bz-toast.on{opacity:1}.tile{position:relative;container-type:size;min-width:0;min-height:0;border-radius:12px;border:3px solid transparent;color:#fff;font:inherit;font-weight:700;display:grid;place-items:center;padding:6px 8%;box-sizing:border-box;background-size:cover;background-position:center;background-origin:border-box;background-repeat:no-repeat;cursor:pointer;overflow:hidden;user-select:none;-webkit-user-select:none;touch-action:manipulation;transition:transform .08s,box-shadow .12s}.tile *{pointer-events:none}.row{display:inline-flex;align-items:center;justify-content:center;gap:.3em;max-width:100%;min-width:0}.nm{min-width:0;line-height:1.15;text-align:center;overflow-wrap:anywhere;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}@property --rp{syntax:\'<percentage>\';inherits:false;initial-value:0%}@property --ra{syntax:\'<angle>\';inherits:false;initial-value:0deg}.ring{position:absolute;inset:0;padding:3px;pointer-events:none;z-index:3;-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask:linear-gradient(#000 0 0) content-box exclude,linear-gradient(#000 0 0)}@keyframes ringfillA{from{--rp:0%}to{--rp:100%}}@keyframes ringfillB{from{--rp:0%}to{--rp:100%}}@keyframes ringspin{from{--ra:0deg}to{--ra:360deg}}.hold{position:absolute;top:5px;right:5px;font-size:9px;font-weight:800;letter-spacing:.06em;padding:2px 5px;border-radius:5px;background:rgba(0,0,0,.45)}</style></head><body><div id="bz-root"></div><div id="bz-toast"></div></body></html>'); doc.close();
const tileOf = (e) => { const el = e.target.closest && e.target.closest('[data-t]'); return el ? +el.getAttribute('data-t') : -1; };
doc.addEventListener('pointerdown', (e) => { const nav = e.target.closest && e.target.closest('[data-nav]'); if (nav) { const v = this.popWinV; const k = nav.getAttribute('data-nav'); if (k === 'link') { const url = v ? v.popUrl : ''; try { w.navigator.clipboard.writeText(url); } catch (er) {} const t = doc.getElementById('bz-toast'); if (t) { t.textContent = 'Link kopiert: ' + url + ' – funktioniert erst in der echten App'; t.className = 'on'; clearTimeout(this.popToT); this.popToT = setTimeout(() => { t.className = ''; }, 2600); } return; } if (v) (k === 'prev' ? v.popPrev : v.popNext)(); return; } const i = tileOf(e); if (i < 0 || !this.popWinV) return; e.preventDefault(); this.popWinHeld = i; this.popWinV.popTiles[i].down({ button: e.button }); });
const rel = () => { if (this.popWinHeld == null || !this.popWinV) return; const t = this.popWinV.popTiles[this.popWinHeld]; this.popWinHeld = null; if (t) t.up(); };
doc.addEventListener('pointerup', rel); doc.addEventListener('pointercancel', rel); w.addEventListener('blur', rel);
doc.addEventListener('contextmenu', (e) => e.preventDefault());
w.addEventListener('resize', () => this.popWinRender());
w.addEventListener('beforeunload', () => { setTimeout(() => this.popWinRender(), 50); });
this.popWinHtml = '';
}
const v = this.popVals(this.state, { W: w.innerWidth, H: w.innerHeight }); this.popWinV = v; if (!v.popDeck) return;
const tiles = v.popTiles.map((t, i) => '<button class="tile" data-t="' + i + '" title="' + esc(t.tip) + '" style="grid-column:' + t.gc + ';grid-row:' + t.gr + ';background-color:' + t.color + ';background-image:' + t.bgImage + ';' + (t.border !== 'transparent' ? 'border-color:' + t.border + ';' : '') + 'box-shadow:' + t.shadow + ';opacity:' + t.opacity + ';filter:' + t.filter + ';transform:' + t.scale + '"><span class="row" style="font-size:' + t.fontSize + '">' + (t.hasEmoji ? '<span style="font-size:' + t.emojiSz + ';line-height:1;flex:none">' + esc(t.emoji) + '</span>' : '') + (t.hasIconImg ? '<img src="' + esc(t.iconImage) + '" alt="" style="width:' + t.iconSz + ';height:' + t.iconSz + ';object-fit:contain;flex:none">' : '') + (t.showName ? '<span class="nm" style="filter:' + t.tshadow + ';font-size:' + t.fontSize + '">' + esc(t.label) + '</span>' : '') + '</span>' + (t.isLong ? '<span class="hold">HALTEN</span>' : '') + (t.ringOn ? '<span class="ring" style="inset:-3px;border-radius:12px;background:' + t.ringBg + ';animation:' + t.ringAnim + '"></span>' : '') + '</button>').join('');
const arrow = (d) => '<svg width="16" height="16" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2"><path d="' + (d === 'prev' ? 'M7.5 2.5L4 6l3.5 3.5' : 'M4.5 2.5L8 6l-3.5 3.5') + '"></path></svg>';
const nav = (d) => '<button class="nav" data-nav="' + d + '" aria-label="' + (d === 'prev' ? 'Vorheriges Deck' : 'Nächstes Deck') + '"' + (v.popNoNav === 'true' ? ' disabled' : '') + '>' + arrow(d) + '</button>';
const html = '<div style="flex:none;display:flex;align-items:center;gap:10px;padding:12px">' + nav('prev') + '<div style="flex:1;min-width:0;display:flex;flex-direction:column;align-items:center;text-align:center"><div style="display:flex;align-items:center;gap:8px;max-width:100%;min-width:0"><button class="lnk" data-nav="link" aria-label="Link für Handy oder OBS-Dock kopieren" title="Link für Handy / OBS-Dock kopieren"><svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="M6.5 9.5l3-3"></path><path d="M7 4.5l1.2-1.2a2.8 2.8 0 0 1 4 4L11 8.5M9 11.5l-1.2 1.2a2.8 2.8 0 0 1-4-4L5 7.5"></path></svg></button><span style="font-family:Montserrat,sans-serif;font-weight:900;font-size:20px;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + esc(v.popDeckName) + '</span></div><span style="font-size:11px;color:' + v.popDeckSubColor + '">' + esc(v.popDeckSub) + ' · ' + esc(v.popModeLabel) + '</span></div>' + nav('next') + '</div><div style="flex:1;min-height:0;overflow:auto;padding:0 12px 12px"><div style="display:grid;grid-template-columns:' + v.popGTC + ';grid-template-rows:' + v.popGTR + ';grid-auto-rows:' + v.popGAR + ';height:' + v.popGridH + ';gap:8px">' + (tiles || '<span style="grid-column:1 / -1;text-align:center;color:#8d87c0;font-size:13px;align-self:center">Dieses Deck hat noch keine Buttons.</span>') + '</div></div>';
const root = doc.getElementById('bz-root');
const vars = '--hl:' + (this.state.hlColor || '#ff0082') + ';--hover:' + (this.state.hoverColor || '#e4ff00');
if (doc.body.getAttribute('style') !== vars) doc.body.setAttribute('style', vars);
if (html !== this.popWinHtml) { root.innerHTML = html; this.popWinHtml = html; }
const ti = 'bl0kz – ' + v.popDeck.name; if (doc.title !== ti) doc.title = ti;
}
popVals(s, o) {
const P = s.pop; if (!P) return { popOpen: false };
const decks = s.decks; let idx = decks.findIndex((d) => d.id === P.deckId); if (idx < 0) idx = 0; const d = decks[idx];
const W = (o && o.W) || P.w, H = (o && o.H) || P.h; const nat = d.cols * 120 + (d.cols - 1) * 8 + 20; const flow = W < nat / 2;
const go = (n) => this.setState((st) => ({ pop: Object.assign({}, st.pop, { deckId: decks[(idx + n + decks.length) % decks.length].id }) }));
const runB = {}; const runE = {}; s.activeRuns.forEach((r) => { if (r.kind === 'button') { runB[r.bid] = true; runE[r.bid] = r; } });
const btns = []; d.slots.forEach((b, i) => { if (b) btns.push({ b: b, i: i }); });
const n = Math.max(1, Math.floor((W - 20 + 8) / (96 + 8))); const cell = Math.max(64, Math.round(((W - 20 - (n - 1) * 8) / n) * 0.8));
const tiles = btns.map((o) => { const b = o.b; const on = b.active !== false; const long = (b.opts || {}).press === 'long'; const pressed = P.down === b.id; const running = !!runB[b.id];
const down = () => { if (!on) { this.notify('„' + b.label + '“ ist deaktiviert'); return; } if (this.popHeld === b.id) return; this.popHeld = b.id; this.setState((st) => ({ pop: Object.assign({}, st.pop, { down: b.id }) })); if (long) this.popStop(b.id); this.run(b.id, 'Popout' + (long ? ' · gehalten' : '')); };
const up = () => { if (this.popHeld !== b.id) return; this.popHeld = null; this.setState((st) => ({ pop: st.pop ? Object.assign({}, st.pop, { down: null }) : null })); if (long) this.popStop(b.id); };
const w = Math.min(b.w || 1, flow ? n : d.cols), h = b.h || 1;
return { label: b.label, color: b.color, bgImage: this.btnBg(b),
gc: flow ? 'auto / span ' + w : (o.i % d.cols + 1) + ' / span ' + w, gr: flow ? 'auto / span ' + h : (Math.floor(o.i / d.cols) + 1) + ' / span ' + h,
hasEmoji: b.iconType === 'emoji', emoji: b.emoji, hasIconImg: b.iconType === 'image' && !!b.iconImage, iconImage: b.iconImage,
showName: this.btnShowName(b), tshadow: this.btnShadow(b), iconSz: this.btnIconEm(b, 1), emojiSz: this.btnIconEm(b, 0), fontSize: b.fontSize ? 'min(' + b.fontSize + 'px, 30cqmin)' : 'clamp(9px, 13cqmin, 30px)',
isLong: long, tip: b.label + (long ? ' · Long Press: gedrückt halten' : ' · One Press') + (on ? '' : ' · deaktiviert'),
border: pressed ? 'var(--hl,#ff0082)' : 'transparent', shadow: '0 4px 12px rgba(0,0,0,.35)', ...this.ringOf((s.rings || {})[b.id]), scale: pressed ? 'scale(.95)' : 'none',
opacity: on ? '1' : '0.45', filter: on ? 'none' : 'grayscale(.8)',
...(b.kind === 'knob' ? Object.assign(this.knobProps(b, false), { kRemote: (phase, steps) => { const kc = this.knobCfg(b); this._kr = this._kr || {}; if (phase === 'start') { this._kr[b.id] = { v0: this.knobVal(b), moved: false }; return; } const R = this._kr[b.id]; if (!R) return; if (phase === 'move') { if (steps) R.moved = true; if (R.moved) this.knobSet(b, R.v0 + steps * kc.st); return; } if (phase === 'end') { delete this._kr[b.id]; if (!R.moved) this.knobClick(b); else this.knobEnd(b, this.knobVal(b) - R.v0, 'turn'); } } }) : { isKnob: false, notKnob: true }),
down: (e) => { if (b.kind === 'knob') return; if (e && e.button !== undefined && e.button !== 0) return; down(); }, up: () => { if (b.kind !== 'knob') up(); }, tdown: (e) => { if (e && e.cancelable) e.preventDefault(); if (b.kind !== 'knob') down(); }, tup: (e) => { if (e && e.cancelable) e.preventDefault(); if (b.kind !== 'knob') up(); }, noCtx: (e) => { if (e) e.preventDefault(); } }; });
return { popOpen: !P.win, popDeck: d, popFlow: flow, popN: n, popX: P.x + 'px', popY: P.y + 'px', popW: W + 'px', popH: H + 'px',
popModeLabel: flow ? 'Vertikal · ' + n + (n === 1 ? ' Spalte' : ' Spalten') : 'Raster ' + d.cols + ' × ' + d.rows, popModeColor: flow ? 'var(--qi,#ffffff)' : '#c9c4ef', popModeBg: flow ? 'var(--hl,#ff0082)' : '#262050',
popDeckName: (d.iconType === 'emoji' && d.emoji ? d.emoji + ' ' : '') + d.name, popDeckSub: 'Deck ' + (idx + 1) + ' von ' + decks.length + (d.active === false ? ' · deaktiviert' : ''), popDeckSubColor: d.active === false ? '#ff8fa6' : '#8d87c0',
popNoNav: decks.length < 2 ? 'true' : 'false', popNavOp: decks.length < 2 ? '.35' : '1', popPrev: () => go(-1), popNext: () => go(1),
popGTC: 'repeat(' + (flow ? n : d.cols) + ',minmax(0,1fr))', popGTR: flow ? 'none' : 'repeat(' + d.rows + ',minmax(0,1fr))', popGAR: flow ? cell + 'px' : 'auto', popGridH: flow ? 'auto' : '100%',
popTiles: tiles, popEmpty: !tiles.length, popNetUrl: (this.netUrl && this.netUrl(d)) || '', popLinkTitle: this.netUrl && this.netUrl(d) ? 'Adresse kopieren: ' + this.netUrl(d) : 'Netzwerk-Adresse kopieren – dafür unter Einstellungen › Decks die Deck-Fernbedienung einschalten', popCopy: () => this.deckLinkCopy(d),
popClose: () => { if (this.popHeld) { const h = this.popHeld; this.popHeld = null; this.popStop(h); } if (this.popWin) { try { this.popWin.close(); } catch (e) {} this.popWin = null; } this.setState({ pop: null }); },

popDrag: (e) => { if (e.button !== 0 || (e.target.closest && e.target.closest('button'))) return; e.preventDefault(); const x0 = e.clientX, y0 = e.clientY, px = P.x, py = P.y; const mv = (ev) => this.setState((st) => ({ pop: st.pop ? Object.assign({}, st.pop, { x: Math.max(0, Math.min(window.innerWidth - 120, px + ev.clientX - x0)), y: Math.max(0, Math.min(window.innerHeight - 40, py + ev.clientY - y0)) }) : null })); const upF = () => { window.removeEventListener('mousemove', mv); window.removeEventListener('mouseup', upF); }; window.addEventListener('mousemove', mv); window.addEventListener('mouseup', upF); },
popResize: (e) => { e.preventDefault(); const x0 = e.clientX, y0 = e.clientY, w0 = P.w, h0 = P.h; const mv = (ev) => this.setState((st) => ({ pop: st.pop ? Object.assign({}, st.pop, { w: Math.max(170, w0 + ev.clientX - x0), h: Math.max(220, h0 + ev.clientY - y0) }) : null })); const upF = () => { window.removeEventListener('mousemove', mv); window.removeEventListener('mouseup', upF); document.body.style.cursor = ''; }; document.body.style.cursor = 'nwse-resize'; window.addEventListener('mousemove', mv); window.addEventListener('mouseup', upF); } };
}
pathGet(root, path, fallback) {
const parts = []; String(path || '').replace(/[^.[\]]+|\[(\d+)\]/g, (m, d) => { parts.push(d !== undefined ? +d : m); return m; });
if (!parts.length) return undefined;
let cur = root[parts[0]]; if (cur === undefined && fallback) { cur = fallback(parts[0]); if (typeof cur === 'string' && parts.length > 1 && /^[[{]/.test(cur.trim())) { try { cur = JSON.parse(cur); } catch (e) {} } }
for (let i = 1; i < parts.length; i++) { if (cur == null) return undefined; if (typeof cur === 'string' && /^[[{]/.test(cur.trim())) { try { cur = JSON.parse(cur); } catch (e) { return undefined; } } cur = cur[parts[i]]; }
return cur;
}
fmtDate(d, f) {
const p2 = (n) => String(n).padStart(2, '0'); const WD = ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag']; const MN = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];
const map = { YYYY: d.getFullYear(), YY: String(d.getFullYear()).slice(-2), MMMM: MN[d.getMonth()], MMM: MN[d.getMonth()].slice(0, 3), MM: p2(d.getMonth() + 1), M: d.getMonth() + 1, DDDD: WD[d.getDay()], DDD: WD[d.getDay()].slice(0, 2), DD: p2(d.getDate()), D: d.getDate(), HH: p2(d.getHours()), H: d.getHours(), mm: p2(d.getMinutes()), m: d.getMinutes(), ss: p2(d.getSeconds()), s: d.getSeconds(), SSS: String(d.getMilliseconds()).padStart(3, '0'), X: Math.floor(d.getTime() / 1000), x: d.getTime() };
return String(f || 'DD.MM.YYYY HH:mm:ss').replace(/YYYY|YY|MMMM|MMM|MM|M|DDDD|DDD|DD|D|HH|H|mm|m|ss|s|SSS|X|x/g, (t) => map[t]);
}
parseDate(str, f) {
str = String(str || '').trim(); if (!str) return new Date();
if (/^\d{10}$/.test(str)) return new Date(+str * 1000); if (/^\d{13}$/.test(str)) return new Date(+str);
if (f) { const order = []; const re = String(f).replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/YYYY|YY|MM|M|DD|D|HH|H|mm|m|ss|s/g, (t) => { order.push(t); return /YYYY/.test(t) ? '(\\d{4})' : '(\\d{1,2})'; }); const m = new RegExp('^' + re + '$').exec(str);
if (m) { const o = { YYYY: 1970, MM: 1, DD: 1, HH: 0, mm: 0, ss: 0 }; order.forEach((t, i) => { const v = +m[i + 1]; const k = { YY: 'YYYY', M: 'MM', D: 'DD', H: 'HH', m: 'mm', s: 'ss' }[t] || t; o[k] = t === 'YY' ? 2000 + v : v; }); return new Date(o.YYYY, o.MM - 1, o.DD, o.HH, o.mm, o.ss); } }
const d = new Date(str); return isNaN(d) ? new Date() : d;
}
unitMs(u) { return { Millisekunden: 1, Sekunden: 1000, Minuten: 60000, Stunden: 3600000, Tage: 86400000, Wochen: 604800000, Monate: 2629800000, Jahre: 31557600000 }[u] || 1000; }
fmtDur(ms, f) {
const neg = ms < 0; ms = Math.abs(Math.round(ms)); const D = Math.floor(ms / 86400000), H = Math.floor(ms / 3600000), Hd = Math.floor((ms % 86400000) / 3600000), M = Math.floor(ms / 60000), Mh = Math.floor((ms % 3600000) / 60000), S = Math.floor(ms / 1000), Sm = Math.floor((ms % 60000) / 1000);
const hasD = /D/.test(f || ''), hasH = /H/.test(f || ''), hasM = /m/.test(f || ''); const p2 = (n) => String(n).padStart(2, '0');
const map = { DD: p2(D), D: D, HH: p2(hasD ? Hd : H), H: hasD ? Hd : H, mm: p2(hasH ? Mh : M), m: hasH ? Mh : M, ss: p2(hasM ? Sm : S), s: hasM ? Sm : S, SSS: String(ms % 1000).padStart(3, '0') };
return (neg ? '-' : '') + String(f || 'H:mm:ss').replace(/DD|D|HH|H|mm|m|ss|s|SSS/g, (t) => map[t]);
}
askUser(q, tok) { return new Promise((res) => { if (this.askRes) this.askRes(null); this.askRes = res; this.askTok = tok; this.setState({ ask: Object.assign({ value: q.def || '' }, q) }); }); }
askDone(v) { const r = this.askRes; this.askRes = null; this.askTok = null; this.setState({ ask: null }); if (r) r(v); }
attrappe(L, k, what) { const C = (this.runCtx && L && this.runCtx.get(L)) || null; const b = C && C.b; if (C && k && k.id) { const key = k.id + '|' + what; if (C.seen[key]) return; C.seen[key] = 1; } const d = b ? (this.state.decks || []).find((x) => (x.slots || []).some((y) => y && y.id === b.id)) : null; const line = b && k ? (b.blocks || []).findIndex((x) => x.id === k.id) + 1 : 0; const def = k ? this.B[k.type] : null; this.log('Attrappe', [d ? 'Deck „' + d.name + '“' : '', b ? 'Button „' + (b.label || (b.opts || {}).btnId || '?') + '“' : '', line > 0 ? 'Zeile ' + line : '', def ? def.name : ''].filter(Boolean).join(' › ') + ' – ' + what, '', b && k ? { bid: b.id, kid: k.id } : null); }
localPick() { try { const inp = document.createElement('input'); inp.type = 'file'; inp.multiple = true; inp.webkitdirectory = true; inp.setAttribute('webkitdirectory', ''); inp.onchange = () => this.localAdd(Array.from(inp.files || [])); inp.click(); } catch (e) { this.notify('Ordnerauswahl wird hier nicht unterstützt'); } }
localAdd(files) { if (!files.length) return; this.localFiles = this.localFiles || {}; this.localRoots = this.localRoots || []; let n = 0; files.forEach((f) => { const rp = String(f.webkitRelativePath || f.name).replace(/\\/g, '/'); this.localFiles[rp.toLowerCase()] = f; n++; const root = rp.split('/')[0]; if (this.localRoots.indexOf(root) < 0) this.localRoots.push(root); }); this.setState({ localN: Object.keys(this.localFiles).length, localRootsTxt: this.localRoots.join(', ') }); this.log('System', 'Lokale Dateien freigegeben: ' + n + ' Dateien aus „' + String(files[0].webkitRelativePath || '').split('/')[0] + '“'); this.notify(n + ' Dateien freigegeben'); }
async localUrl(f, lf) { this.sndUrls = this.sndUrls || {}; return this.sndUrls[f] || (this.sndUrls[f] = URL.createObjectURL(lf)); }
localClear() { this.localFiles = {}; this.localRoots = []; this.setState({ localN: 0, localRootsTxt: '' }); this.notify('Freigaben entfernt'); }
localFind(p) { const F = this.localFiles; if (!F) return null; const q = String(p || '').trim().replace(/^"|"$/g, '').replace(/^file:\/\/\/?/i, '').replace(/\\/g, '/').toLowerCase(); if (!q) return null; if (F[q]) return F[q]; for (const r of (this.localRoots || [])) { const rl = '/' + r.toLowerCase() + '/'; let i = q.indexOf(rl); while (i >= 0) { const f = F[q.slice(i + 1)]; if (f) return f; i = q.indexOf(rl, i + 1); } if (q.indexOf(r.toLowerCase() + '/') === 0 && F[q]) return F[q]; } const keys = Object.keys(F); const tail = keys.filter((k) => q.endsWith('/' + k) || k.endsWith('/' + q)); if (tail.length) return F[tail[0]]; const base = q.split('/').pop(); const by = keys.filter((k) => k.split('/').pop() === base); return by.length === 1 ? F[by[0]] : null; }
async localPull(paths) { const fs2 = this.vfsLoad(); this.vfsDisk = this.vfsDisk || {}; for (const p of paths) { const key = this.vfsKey(p); if (!key || key in fs2) continue; const f = this.localFind(p); if (f) { const t = await f.text(); fs2[key] = t; this.vfsDisk[key] = t; } } }
vfsLoad() { if (this.vfs) return this.vfs; let o = {}; try { o = JSON.parse(localStorage.getItem('bl0kz.vfs') || '{}') || {}; } catch (e) {} this.vfs = o; return o; }
vfsSave() { try { const o = {}; const D = this.vfsDisk || {}; Object.keys(this.vfs || {}).forEach((k) => { if (!(k in D) || D[k] !== this.vfs[k]) o[k] = this.vfs[k]; }); localStorage.setItem('bl0kz.vfs', JSON.stringify(o)); } catch (e) {} }
vfsKey(p) { return String(p || '').trim().replace(/\\/g, '/').toLowerCase(); }
iniParse(txt) { const o = {}; let sec = ''; String(txt || '').split(/\r?\n/).forEach((ln) => { const l = ln.trim(); if (!l || /^[;#]/.test(l)) return; const m = /^\[(.*)\]$/.exec(l); if (m) { sec = m[1].trim(); o[sec] = o[sec] || {}; return; } const i = l.indexOf('='); if (i < 0) return; o[sec] = o[sec] || {}; let v = l.slice(i + 1).trim(); if (/^".*"$/.test(v)) v = v.slice(1, -1); o[sec][l.slice(0, i).trim()] = v; }); return o; }
iniDump(o) { return Object.keys(o).map((s) => '[' + s + ']\n' + Object.keys(o[s] || {}).map((k) => k + '="' + String(o[s][k]) + '"').join('\n')).join('\n\n') + '\n'; }
async miscExec(k, val, L, X) {
const v = k.values || {}; const t = k.type; const nm = (x) => String(x || '').replace(/^\{|\}$/g, '').trim(); const sv = (x) => { const n = nm(v.save); if (n) L[n] = x; };
const real = (what) => this.attrappe(L, k, (what ? what + ' · ' : '') + 'geht erst in der echten App (Tauri)');
if (/^(file\.(append|write|delete|copy)|ini\.(save|del|fromObj))/.test(t)) this.attrappe(L, k, 'Schreiben auf deinen PC geht erst in der echten App – die Änderung liegt nur im Browser-Speicher von bl0kz');
const allB = () => [].concat.apply([], (this.state.decks || []).map((d) => d.slots || [])).filter(Boolean);
const findB = (id) => { const s2 = String(val(id) || '').trim(); if (!s2) return allB().find((b) => String((b.opts || {}).btnId || '') === X.selfId) || null; return this.bvKey(s2).b; };
const patchB = (b, p) => this.setState((st) => ({ decks: st.decks.map((d) => Object.assign({}, d, { slots: d.slots.map((x) => (x && x.id === b.id ? Object.assign({}, x, p) : x)) })) }));
const numv = (x) => parseFloat(String(val(x)).replace(',', '.')); const has = (x) => String(val(x) == null ? '' : val(x)).trim() !== '' && !isNaN(numv(x));
const fs2 = this.vfsLoad(); const F = (p) => this.vfsKey(val(p)); const rd = (p) => { const key = F(p); if (!(key in fs2)) throw new Error('Datei „' + val(p) + '“ nicht gefunden – liegt sie in einem freigegebenen Ordner? (Einstellungen › Allgemeines › Lokale Dateien)'); return String(fs2[key]); };
const lines = (p) => rd(p).split(/\r?\n/).filter((x, i, a) => !(i === a.length - 1 && x === ''));
const ini = (p) => this.iniParse(fs2[F(p)] || ''); const iniW = (p, o) => { fs2[F(p)] = this.iniDump(o); this.vfsSave(); };
switch (t) {
case 'core.trigPull': { const key = String(val(v.key) || '').trim(); const ini0 = X.init || {}; const k2 = Object.keys(ini0).find((x) => x.toLowerCase() === key.toLowerCase()); sv(k2 !== undefined ? ini0[k2] : ''); this.log('Button', 'Trigger Pull Data: ' + key + ' → ' + X.str(k2 !== undefined ? ini0[k2] : '(leer)')); break; }
case 'core.wildcard': { const n = Math.max(1, parseInt(val(v.n), 10) || 1); const r = (X.init || {})['wild' + n]; const out = r === undefined ? '' : r; sv(v.asNum && out !== '' && !isNaN(parseFloat(out)) ? parseFloat(out) : out); break; }
case 'core.extTrig': { const name = String(val(v.name) || '').trim(); if (!name) break; let data = {}; const on = nm(v.obj); if (on) { const o = L[on] !== undefined ? L[on] : X.getVar(on); if (o && typeof o === 'object') data = o; else if (typeof o === 'string') { try { data = JSON.parse(o); } catch (e) {} } } this.log('Button', 'Extension-Trigger „' + name + '“ ausgelöst'); setTimeout(() => this.fireTrig('gen.ext', Object.assign({}, data, { name: name }), 'Extension'), 0); break; }
case 'btn.trigger': { const b = findB(v.btn); if (!b || !String(val(v.btn) || '').trim()) { this.log('Button', 'Trigger Button: „' + val(v.btn) + '“ nicht gefunden – wird als Extension-Trigger gesendet'); setTimeout(() => this.fireTrig('gen.ext', { name: String(val(v.btn) || '') }, 'Extension'), 0); break; } const dl = Math.max(0, parseInt(val(v.delay), 10) || 0); setTimeout(() => this.run(b.id, 'Trigger Button'), dl); this.log('Button', 'Trigger Button: ' + b.label + (dl ? ' in ' + dl + ' ms' : '')); break; }
case 'btn.modify': case 'btn.modifyObj': { const b = findB(v.btn); if (!b) throw new Error('Button nicht gefunden'); let src = { text: val(v.text), color: val(v.color), border: val(v.border), font: val(v.font) }; if (t === 'btn.modifyObj') { const o = L[nm(v.obj)] || X.getVar(nm(v.obj)) || {}; src = { text: o.text, color: o.color, border: o.border_color, font: o.font_color }; } const p = {}; const hex = (c) => (c === undefined || c === null || String(c).trim() === '' ? '' : (/^#?[0-9a-f]{6}$/i.test(String(c).trim()) ? '#' + String(c).trim().replace('#', '') : String(c).trim())); if (src.text !== undefined && String(src.text) !== '') p.label = String(src.text); if (hex(src.color)) p.color = hex(src.color); if (hex(src.border)) p.borderColor = hex(src.border); if (hex(src.font)) p.fontColor = hex(src.font); patchB(b, p); this.log('Button', 'Modify Button: ' + b.label + ' · ' + Object.keys(p).join(', ')); break; }
case 'btn.stop': { const id = String(val(v.btn) || '').trim(); const me = findB(''); const list = id.toLowerCase() === 'all' ? this.state.activeRuns.filter((r) => r.kind === 'button').map((r) => r.bid) : [(this.bvKey(id).b || {}).id].filter(Boolean); list.forEach((bid) => { if (me && bid === me.id && !v.self) return; this.popStop(bid); }); this.log('Button', 'Stop Button: ' + (list.length ? list.length + ' gestoppt' : 'nichts läuft')); break; }
case 'btn.block': { const b = findB(v.btn); if (!b) throw new Error('Button nicht gefunden'); const on = v.mode === 'Entsperren' ? true : v.mode === 'Sperren' ? false : b.active === false; patchB(b, { active: on }); this.log('Button', 'Block Button: ' + b.label + (on ? ' entsperrt' : ' gesperrt')); break; }
case 'btn.ownId': sv(X.selfId); break;
case 'btn.getColor': { const b = findB(v.btn); sv(b ? b.color : ''); break; }
case 'btn.getText': { const b = findB(v.btn); sv(b ? b.label : ''); break; }
case 'btn.reinit': { const id = String(val(v.btn) || '').trim() || X.selfId; const k2 = this.bvKey(id).id; if (this.btnVars) this.btnVars[k2] = Object.assign({}, (this.state.pvars || {})[k2] || {}); this.log('Button', 'Button-Variablen von ' + k2 + ' zurückgesetzt'); break; }
case 'btn.deckStatus': case 'btn.deckGet': { const dn = String(val(v.deck) || '').trim().toLowerCase(); const d = (this.state.decks || []).find((x) => String(x.name || '').toLowerCase() === dn); if (!d) throw new Error('Deck „' + val(v.deck) + '“ nicht gefunden'); if (t === 'btn.deckGet') { sv(d.active === false ? 0 : 1); break; } const on = v.mode === 'Aktivieren' ? true : v.mode === 'Deaktivieren' ? false : d.active === false; this.setState((st) => ({ decks: st.decks.map((x) => (x.id === d.id ? Object.assign({}, x, { active: on }) : x)) })); this.log('Button', 'Deck „' + d.name + '“ ' + (on ? 'aktiviert' : 'deaktiviert')); break; }
case 'btn.overtime': { const b = findB(''); const ms = Math.max(0, parseInt(val(v.ms), 10) || 0); if (b && ms) { this.cool = this.cool || {}; this.cool[b.id] = Date.now() + ms; this.log('Button', 'Overtime: ' + b.label + ' ' + ms + ' ms gesperrt'); } break; }
case 'data.setPath': { const n = nm(v.name); if (n) L[n] = String(val(v.path)); break; }
case 'media.sound': { const f = String(val(v.file) || '').trim(); let src = f; if (!/^(https?:|data:|blob:)/i.test(f)) { const lf = this.localFind(f); if (!lf) { this.log('Medien', 'Play Sound: „' + f + '“ nicht gefunden – gib den Ordner frei (Einstellungen › Allgemeines › Lokale Dateien)'); this.notify('Sound nicht gefunden – Ordner unter Einstellungen › Allgemeines freigeben'); break; } src = await this.localUrl(f, lf); } const au = new Audio(src); au.volume = Math.max(0, Math.min(1, (has(v.vol) ? numv(v.vol) : 80) / 100)); const devName = !v.dev || v.dev === 'Standard (Einstellungen)' ? (this.state.val || {}).audioOut : v.dev; const dev = ((this.state.audioDevs || {}).out || []).find((d) => d.label === devName); if (dev && au.setSinkId) { try { await au.setSinkId(dev.id); } catch (e) {} } this.sounds = this.sounds || {}; const id = 'snd' + (this.uid++); this.sounds[id] = au; const D = { fin: false }; D.done = () => { D.fin = true; delete this.sounds[id]; }; au.onended = D.done; au.onerror = D.done; au.onpause = () => { if (au.ended || !this.sounds[id]) D.done(); }; this.sndRun = this.sndRun || new WeakMap(); const lst = this.sndRun.get(L) || []; lst.push(D); this.sndRun.set(L, lst); this.sndLive = this.sndLive || new Set(); this.sndLive.add(D); const dd = D.done; D.done = () => { dd(); this.sndLive.delete(D); }; au.onended = D.done; au.onerror = D.done; const sn = nm(v.sid); if (sn) L[sn] = id; try { await au.play(); this.log('Medien', 'Sound abgespielt: ' + f.split(/[\\/]/).pop()); } catch (e) { D.done(); this.log('Medien', 'Sound konnte nicht abgespielt werden: ' + e.message); } break; }
case 'snd.stop': { const id = String(val(v.id) || '').trim(); const S = this.sounds || {}; const ids = id.toLowerCase() === 'all' ? Object.keys(S) : [id]; let n = 0; ids.forEach((x) => { if (S[x]) { const au = S[x]; delete S[x]; au.pause(); if (au.onended) au.onended(); n++; } }); this.log('Medien', 'Stop Sound: ' + n + ' gestoppt'); break; }
case 'snd.vol': { const au = (this.sounds || {})[String(val(v.id) || '').trim()]; if (!au) { this.log('Medien', 'Sound „' + val(v.id) + '“ läuft nicht'); break; } const to = Math.max(0, Math.min(1, numv(v.vol) / 100)); const from = au.volume; const ms = Math.max(0, parseInt(val(v.ms), 10) || 0); if (!ms) { au.volume = to; break; } const t0 = Date.now(); const iv = setInterval(() => { const q = Math.min(1, (Date.now() - t0) / ms); au.volume = from + (to - from) * q; if (q >= 1) clearInterval(iv); }, 40); break; }
case 'snd.speed': { const au = (this.sounds || {})[String(val(v.id) || '').trim()]; if (!au) { this.log('Medien', 'Sound „' + val(v.id) + '“ läuft nicht'); break; } au.playbackRate = Math.max(0.1, Math.min(4, numv(v.speed) || 1)); break; }
case 'sys.clipSet': { const tx = val(v.text); try { await navigator.clipboard.writeText(tx); this.log('System', 'Zwischenablage gesetzt'); } catch (e) { this.log('System', 'Zwischenablage nicht erlaubt: ' + e.message); } break; }
case 'sys.clipGet': { try { sv(await navigator.clipboard.readText()); } catch (e) { this.log('System', 'Zwischenablage lesen nicht erlaubt: ' + e.message); sv(''); } break; }
case 'sys.openUrl': { const u = String(val(v.url) || '').trim(); if (/^https?:\/\//i.test(u)) { this.openUrl(u); this.log('System', 'URL geöffnet: ' + u); } else this.log('System', 'Open URL: nur http(s)-Adressen'); break; }
case 'sys.exec': real(val(v.file) + ' ' + val(v.args)); break;
case 'sys.cmd': real(val(v.cmd)); sv(''); break;
case 'sys.comment': break;
case 'sys.alert': this.notify(val(v.msg)); break;
case 'sys.popup': { const m = val(v.msg); if (v.pause && X.ask) { await X.ask(m); } else this.notify(m); break; }
case 'sys.notify': { const ti = val(v.title), m = val(v.msg); try { if (window.Notification && Notification.permission === 'granted') new Notification(ti || 'bl0kz', { body: m }); else this.notify((ti ? ti + ': ' : '') + m); } catch (e) { this.notify((ti ? ti + ': ' : '') + m); } break; }
case 'sys.http': { const u = String(val(v.url) || '').trim(); if (!/^https?:\/\//i.test(u)) throw new Error('URL muss mit http:// oder https:// beginnen'); const hn = nm(v.hdr); let h = {}; if (hn) { const o = L[hn] !== undefined ? L[hn] : X.getVar(hn); if (o && typeof o === 'object') h = o; } const m = v.method || 'GET'; const body = m !== 'GET' && String(v.body || '').trim() ? val(v.body) : undefined; const r = await fetch(u, { method: m, headers: Object.assign(body ? { 'Content-Type': 'application/json' } : {}, h), body: body }); const tx = await r.text(); let out = tx; try { out = JSON.parse(tx); } catch (e) {} sv(out); this.log('System', 'HTTP ' + m + ' ' + u + ' → ' + r.status); break; }
case 'sys.download': real(val(v.url) + ' → ' + val(v.path)); break;
case 'sys.randColor': sv('#' + Math.floor(Math.random() * 0x1000000).toString(16).padStart(6, '0')); break;
case 'file.append': { const key = F(v.file); fs2[key] = String(fs2[key] || '') + val(v.text); this.vfsSave(); this.log('System', 'Datei ' + val(v.file) + ': Text angehängt'); break; }
case 'file.write': { fs2[F(v.file)] = val(v.text); this.vfsSave(); this.log('System', 'Datei ' + val(v.file) + ' geschrieben'); break; }
case 'file.readLine': { const a = lines(v.file); const n = parseInt(val(v.line), 10) || 1; sv(a[n - 1] !== undefined ? a[n - 1] : ''); break; }
case 'file.randLine': { const a = lines(v.file); if (!a.length) { sv(''); break; } const i = Math.floor(Math.random() * a.length); sv(a[i]); const pn = nm(v.savePos); if (pn) L[pn] = i + 1; break; }
case 'file.readAll': { if (v.as === 'Liste') sv(lines(v.file)); else sv(rd(v.file)); break; }
case 'file.json': { sv(JSON.parse(rd(v.file))); break; }
case 'file.exists': sv(F(v.file) in fs2 ? 'true' : 'false'); break;
case 'file.delete': { delete fs2[F(v.file)]; this.vfsSave(); this.log('System', 'Datei ' + val(v.file) + ' gelöscht'); break; }
case 'file.copy': { const a = F(v.from), b2 = F(v.to); if (!(a in fs2)) throw new Error('Datei „' + val(v.from) + '“ nicht gefunden – liegt sie in einem freigegebenen Ordner? (Einstellungen › Allgemeines › Lokale Dateien)'); if (!(b2 in fs2)) { fs2[b2] = fs2[a]; this.vfsSave(); } break; }
case 'file.openFolder': real(val(v.path)); break;
case 'ini.saveNum': case 'ini.saveText': case 'ini.saveBool': { const o = ini(v.file); const s2 = String(val(v.sec)), k2 = String(val(v.key)); o[s2] = o[s2] || {}; const raw = t === 'ini.saveText' ? val(v.text) : val(v.val); o[s2][k2] = t === 'ini.saveBool' ? (/^(1|true|ja|wahr)$/i.test(String(raw).trim()) ? '1.000000' : '0.000000') : t === 'ini.saveNum' ? String(parseFloat(String(raw).replace(',', '.')) || 0) : raw; iniW(v.file, o); this.log('System', 'INI ' + val(v.file) + ' [' + s2 + '] ' + k2 + ' = ' + o[s2][k2]); break; }
case 'ini.load': { const o = ini(v.file); const r = ((o[String(val(v.sec))] || {})[String(val(v.key))]); sv(r === undefined ? (v.as === 'Text' ? '' : 0) : v.as === 'Zahl' ? (parseFloat(r) || 0) : v.as === 'Boolean' ? (parseFloat(r) ? 1 : 0) : r); break; }
case 'ini.delKey': { const o = ini(v.file); if (o[String(val(v.sec))]) delete o[String(val(v.sec))][String(val(v.key))]; iniW(v.file, o); break; }
case 'ini.delSec': { const o = ini(v.file); delete o[String(val(v.sec))]; iniW(v.file, o); break; }
case 'ini.keyExists': { const o = ini(v.file); sv(o[String(val(v.sec))] && String(val(v.key)) in o[String(val(v.sec))] ? 1 : 0); break; }
case 'ini.secExists': { const o = ini(v.file); sv(String(val(v.sec)) in o ? 1 : 0); break; }
case 'ini.leader': { const o = ini(v.file)[String(val(v.sec))] || {}; const rows = Object.keys(o).map((k2) => [k2, parseFloat(o[k2]) || 0]).sort((a, b) => (v.asc ? a[1] - b[1] : b[1] - a[1])); const mx = parseInt(val(v.max), 10) || rows.length; const fmt = String(v.fmt || '').trim() || '$rank. $key: $value'; const out = rows.slice(0, mx).map((r, i) => fmt.replace(/\$rank/g, i + 1).replace(/\$key/g, r[0]).replace(/\$value/g, r[1])); sv(v.asArr ? out : out.join(' | ')); break; }
case 'ini.toObj': { const n = nm(v.obj); if (n) L[n] = ini(v.file); break; }
case 'ini.fromObj': { const n = nm(v.obj); const o = L[n] !== undefined ? L[n] : X.getVar(n); if (!o || typeof o !== 'object') throw new Error('Objekt „' + n + '“ existiert nicht'); iniW(v.file, o); break; }
case 'win.find': case 'win.active': case 'win.procRunning': case 'kb.status': real(''); sv(t === 'win.procRunning' || t === 'kb.status' ? 0 : ''); break;
case 'win.action': real(val(v.win) + ' · ' + (v.act || '')); break;
case 'win.pos': real(val(v.win)); break;
case 'win.procKill': real(val(v.proc)); break;
case 'win.volume': case 'win.appVol': real((t === 'win.appVol' ? val(v.proc) + ' ' : '') + val(v.vol) + ' %'); break;
case 'win.mute': real(v.act || ''); break;
case 'kb.press': real([v.ctrl ? 'Strg' : '', v.alt ? 'Alt' : '', v.shift ? 'Shift' : '', val(v.key)].filter(Boolean).join('+')); break;
case 'kb.click': real(v.btn || 'Links'); break;
case 'kb.wait': real(val(v.key)); break;
case 'kb.move': real(val(v.x) + ', ' + val(v.y)); break;
default: break;
}
}
csvParse(txt) { const rows = []; let r = [], f = '', q = false; const s = String(txt || ''); for (let i = 0; i < s.length; i++) { const c = s[i]; if (q) { if (c === '"' && s[i + 1] === '"') { f += '"'; i++; } else if (c === '"') q = false; else f += c; } else if (c === '"') q = true; else if (c === ',') { r.push(f); f = ''; } else if (c === '\n' || c === '\r') { if (c === '\r' && s[i + 1] === '\n') i++; r.push(f); rows.push(r); r = []; f = ''; } else f += c; } if (f !== '' || r.length) { r.push(f); rows.push(r); } return rows; }
csvDump(g) { return g.map((r) => r.map((x) => { const t = String(x == null ? '' : x); return /[",\n\r]/.test(t) ? '"' + t.replace(/"/g, '""') + '"' : t; }).join(',')).join('\r\n') + '\r\n'; }
csvExec(k, val, L, X) {
const v = k.values || {}; const t = k.type; const nm = (x) => String(x || '').replace(/^\{|\}$/g, '').trim(); const sv = (x) => { const n = nm(v.save); if (n) L[n] = x; };
this.csvs = this.csvs || {}; const name = String(val(v.csv) || '').trim(); const key = name.toLowerCase();
const G = () => { const g = this.csvs[key]; if (!g) throw new Error('CSV „' + name + '“ ist nicht geladen – erst CSV: Create oder CSV: Load'); return g; };
const ci = (g, ref) => { const r = String(ref == null ? '' : ref).trim(); if (/^-?\d+$/.test(r)) { const n = +r; return n >= 0 && n < g[0].length ? n : -1; } return g[0].findIndex((x) => String(x).toLowerCase() === r.toLowerCase()); };
const ri = (g, ref) => { const r = String(ref == null ? '' : ref).trim(); if (/^-?\d+$/.test(r)) { const n = +r; return n >= 1 && n < g.length ? n : -1; } return g.findIndex((x, i) => i > 0 && String(x[0]).toLowerCase() === r.toLowerCase()); };
const need = (i, what, ref) => { if (i < 0) throw new Error(what + ' „' + ref + '“ gibt es in „' + name + '“ nicht'); return i; };
if (t === 'csv.save') this.attrappe(L, k, 'Schreiben auf deinen PC geht erst in der echten App – die Tabelle liegt nur im Browser-Speicher von bl0kz');
const fs2 = this.vfsLoad(); const F = (p) => this.vfsKey(val(p));
switch (t) {
case 'csv.create': this.csvs[key] = [[String(val(v.first) || 'Name')]]; this.log('System', 'CSV „' + name + '“ angelegt'); break;
case 'csv.save': { const g = G(); fs2[F(v.file)] = this.csvDump(g); this.vfsSave(); this.log('System', 'CSV „' + name + '“ gespeichert: ' + val(v.file) + ' (' + (g.length - 1) + ' Zeilen)'); break; }
case 'csv.load': { const p = F(v.file); if (!(p in fs2)) throw new Error('Datei „' + val(v.file) + '“ nicht gefunden – liegt sie in einem freigegebenen Ordner? (Einstellungen › Allgemeines › Lokale Dateien)'); const g = this.csvParse(fs2[p]); if (!g.length) g.push(['Name']); const w = g[0].length; g.forEach((r) => { while (r.length < w) r.push(''); }); this.csvs[key] = g; this.log('System', 'CSV „' + name + '“ geladen (' + (g.length - 1) + ' Zeilen)'); break; }
case 'csv.unload': delete this.csvs[key]; break;
case 'csv.exists': sv(this.csvs[key] ? 1 : 0); break;
case 'csv.colExists': sv(ci(G(), v.col)); break;
case 'csv.size': { const g = G(); sv(v.what === 'Spalten' ? g[0].length : g.length - 1); break; }
case 'csv.addCols': { const g = G(); [[v.c1, v.d1], [v.c2, v.d2], [v.c3, v.d3]].forEach(([c, d]) => { const cn = String(val(c) || '').trim(); if (!cn || ci(g, cn) >= 0) return; g[0].push(cn); for (let i = 1; i < g.length; i++) g[i].push(String(val(d))); }); break; }
case 'csv.addRow': { const g = G(); const rn = String(val(v.first) || '').trim(); if (!rn) throw new Error('Zeilenname fehlt'); if (ri(g, rn) >= 0 && !/^\d+$/.test(rn)) break; const r = [rn]; while (r.length < g[0].length) r.push(''); g.push(r); break; }
case 'csv.delCol': { const g = G(); const i = need(ci(g, v.col), 'Spalte', v.col); if (i === 0) throw new Error('Spalte 0 kann nicht gelöscht werden'); g.forEach((r) => r.splice(i, 1)); break; }
case 'csv.delRow': { const g = G(); g.splice(need(ri(g, v.row), 'Zeile', v.row), 1); break; }
case 'csv.get': { const g = G(); const c = need(ci(g, v.col), 'Spalte', v.col), r = need(ri(g, v.row), 'Zeile', v.row); const x = g[r][c]; sv(v.asNum ? (parseFloat(String(x).replace(',', '.')) || 0) : x); break; }
case 'csv.set': { const g = G(); const c = need(ci(g, v.col), 'Spalte', v.col), r = need(ri(g, v.row), 'Zeile', v.row); g[r][c] = String(val(v.val)); break; }
case 'csv.colFind': { const g = G(); const c = need(ci(g, v.col), 'Spalte', v.col); const f = String(val(v.find)); let p = -1; for (let i = 1; i < g.length; i++) if (String(g[i][c]) === f) { p = i; break; } sv(p); break; }
case 'csv.rowFind': { const g = G(); const r = need(ri(g, v.row), 'Zeile', v.row); sv(g[r].findIndex((x) => String(x) === String(val(v.find)))); break; }
case 'csv.sort': { const g = G(); const c = need(ci(g, v.col), 'Spalte', v.col); const body = g.slice(1); body.sort((a, b) => { const x = v.num ? (parseFloat(a[c]) || 0) - (parseFloat(b[c]) || 0) : String(a[c]).localeCompare(String(b[c]), 'de'); return v.asc ? x : -x; }); g.splice(1, body.length, ...body); break; }
case 'csv.moveCol': { const g = G(); const a = need(ci(g, v.a), 'Spalte', v.a), b = need(ci(g, v.b), 'Spalte', v.b); if (!a || !b) throw new Error('Spalte 0 kann nicht verschoben werden'); g.forEach((r) => { const x = r[a]; r[a] = r[b]; r[b] = x; }); break; }
case 'csv.moveRow': { const g = G(); const a = need(ri(g, v.a), 'Zeile', v.a), b = need(ri(g, v.b), 'Zeile', v.b); const x = g[a]; g[a] = g[b]; g[b] = x; break; }
case 'csv.math': { const g = G(); const nums = v.ori === 'Zeile' ? g[need(ri(g, v.ref), 'Zeile', v.ref)].slice(1) : g.slice(1).map((r) => r[need(ci(g, v.ref), 'Spalte', v.ref)]); const ns = nums.map((x) => parseFloat(String(x).replace(',', '.'))).filter((x) => !isNaN(x)); const op = v.op || 'Summe'; const r = !ns.length ? 0 : op === 'Summe' ? ns.reduce((a, b) => a + b, 0) : op === 'Durchschnitt' ? ns.reduce((a, b) => a + b, 0) / ns.length : op === 'Maximum' ? Math.max.apply(null, ns) : Math.min.apply(null, ns); sv(Math.round(r * 1e6) / 1e6); break; }
default: break;
}
}
async utilExec(k, val, L, X) {
const v = k.values || {}; const t = k.type; const nm = (x) => String(x || '').replace(/^\{|\}$/g, '').trim(); const sv = (x) => { L[nm(v.save) || 'ergebnis'] = x; };
const num = (x) => { const n = parseFloat(String(x).replace(',', '.')); return isNaN(n) ? 0 : n; };
const tv = (x) => { const s2 = val(x); return /^-?\d+(\.\d+)?$/.test(s2.trim()) ? +s2 : s2; };
const ci = v.ci === 'Ja'; const S = () => val(v.str);
const arr = (n) => { const a = L[nm(n)]; if (Array.isArray(a)) return a; if (typeof a === 'string' && /^\s*\[/.test(a)) { try { const p = JSON.parse(a); if (Array.isArray(p)) { L[nm(n)] = p; return p; } } catch (e) {} } throw new Error('Liste „' + nm(n) + '“ existiert nicht'); };
const obj = (n) => { const o = L[nm(n)]; if (o && typeof o === 'object' && !Array.isArray(o)) return o; if (typeof o === 'string' && /^\s*\{/.test(o)) { try { const p = JSON.parse(o); L[nm(n)] = p; return p; } catch (e) {} } throw new Error('Objekt „' + nm(n) + '“ existiert nicht'); };
const pos = (a, p, ins) => { const s2 = String(val(p)).trim().toLowerCase(); if (s2 === 'end' || s2 === '') return a.length; if (s2 === 'start') return 0; const n = parseInt(s2, 10) || 0; return Math.max(0, Math.min(ins ? a.length : a.length - 1, n < 0 ? a.length + n : n)); };
const esc = (x) => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const opv = (a, op, b2) => ({ '=': b2, '+=': num(a) + num(b2), '-=': num(a) - num(b2), '*=': num(a) * num(b2), '/=': num(b2) ? num(a) / num(b2) : num(a), concat: String(a == null ? '' : a) + b2 }[op]);
const bv = () => this.bvObj(val(v.btn).trim() || X.selfId);
switch (t) {
case 'data.sanitize': { const md = v.mode || 'Emojis'; let x = val(v.text);
const EMO = /\p{Extended_Pictographic}|\p{Emoji_Presentation}|[\u{1F1E6}-\u{1F1FF}]|[\u{1F3FB}-\u{1F3FF}]|[\u{E0020}-\u{E007F}]|‍|️|⃣/gu;
const CH = /(^|\s)(cheer|cheerwhal|biblethump|corgo|uni|showlove|party|seemsgood|pride|kappa|frankerz|heyguys|dansgame|elegiggle|trihard|kreygasm|4head|swiftrage|notlikethis|failfish|vohiyo|pjsalt|mrdestructoid|bday|ripcheer|shamrock|bitboss|streamlabs|muxy|holidaycheer|goal|anon|charity|doodlecheer|purplecheer|buddhacheer|sabercheer|lovecheer|dicecheer|tomocheer)\d+(?=\s|$)/gi;
const URL_ = /\b(?:https?:\/\/|www\.)\S+/gi; const tidy = (y) => y.replace(/[ \t]{2,}/g, ' ').replace(/ *\n */g, '\n').trim();
const ops = { 'Emojis': (y) => tidy(y.replace(EMO, '')), 'Cheers (Bits)': (y) => tidy(y.replace(CH, '$1')), 'Emojis + Cheers': (y) => tidy(y.replace(CH, '$1').replace(EMO, '')), 'Für TTS (Emojis, Cheers, Links)': (y) => tidy(y.replace(URL_, '').replace(CH, '$1').replace(EMO, '')),
'Links (URLs)': (y) => tidy(y.replace(URL_, '')), '@Erwähnungen': (y) => tidy(y.replace(/(^|\s)@\w+/g, '$1')), 'Zahlen': (y) => tidy(y.replace(/\p{N}\ufe0f?\u20e3?/gu, '')), 'Buchstaben': (y) => tidy(y.replace(/\p{L}\p{M}*/gu, '')),
'Sonderzeichen': (y) => tidy(y.replace(EMO, '').replace(/[^\p{L}\p{M}\p{N}\s]/gu, '')), 'Alle Leerzeichen': (y) => y.replace(/[ \t ]+/g, ''), 'Doppelte Leerzeichen': (y) => tidy(y), 'Zeilenumbrüche': (y) => tidy(y.replace(/\r?\n+/g, ' ')), 'Nur Buchstaben und Zahlen behalten': (y) => y.replace(EMO, '').replace(/[^\p{L}\p{M}\p{N}]/gu, '') };
L[nm(v.save) || 'bereinigt'] = (ops[md] || ops['Emojis'])(x); break; }
case 'data.script': { const ms = Math.max(100, Math.min(600000, parseInt(v.timeout, 10) || 5000)); try { const r = await this.runScript(String(v.code || ''), L, ms, (this.B[t] || {}).name || 'Run Script'); if (r !== undefined && r !== null && nm(v.save)) L[nm(v.save)] = r; } catch (e) { this.log('Script', 'Fehler: ' + ((e && e.message) || e)); L.scriptError = String((e && e.message) || e); } break; }
case 'data.setString': { const n = nm(v.name); L[n] = (v.rel === 'Anhängen' && L[n] !== undefined ? X.str(L[n]) : '') + val(v.text); break; }
case 'data.setBtnVar': { const o = bv(); const n = nm(v.name); o[n] = opv(o[n], v.op || '=', tv(v.val)); this.bvSave(val(v.btn).trim() || X.selfId); this.log('Button', 'Button-Variable ' + (val(v.btn).trim() || X.selfId) + '.' + n + ' → ' + X.str(o[n])); break; }
case 'data.setBool': L[nm(v.save)] = v.val === 'false' ? 0 : 1; break;
case 'data.getBtnVar': { const o = bv(); sv(o[nm(v.name)] === undefined ? 'undefined' : o[nm(v.name)]); break; }
case 'data.getGlobal': { const f = this.state.vars.find((x) => x.name === nm(v.name)); sv(f ? tv(f.value) : 'undefined'); break; }
case 'data.varType': { const x = X.getVar(nm(v.name)); sv(x === undefined ? 'undefined' : Array.isArray(x) ? 'array' : typeof x === 'object' ? 'object' : typeof x === 'number' || /^-?\d+(\.\d+)?$/.test(String(x)) ? 'number' : 'string'); break; }
case 'data.varTrans': { const n = nm(v.name); const a = num(val(v.start)), e = num(val(v.end)), ms = Math.max(0, parseInt(val(v.ms), 10) || 0); const t0 = Date.now(); const dec = v.dec === 'Ja', sm = v.smooth === 'Ja'; L[n] = a; X.onPend(1); const tick = () => { if (X.tok.dead) { X.onPend(-1); return; } const p = ms ? Math.min(1, (Date.now() - t0) / ms) : 1; const q = sm ? p * p * (3 - 2 * p) : p; const r = a + (e - a) * q; L[n] = dec ? Math.round(r * 1000) / 1000 : Math.round(r); if (p < 1) X.T(tick, 50); else X.onPend(-1); }; tick(); break; }
case 'data.delVar': {
const delPath = (o, path) => { const ps = path.split('.'); let c = o; for (let j = 0; j < ps.length - 1; j++) { if (c == null || typeof c !== 'object') return false; c = c[ps[j]]; } const last = ps[ps.length - 1]; if (c == null || typeof c !== 'object' || !(last in c)) return false; if (Array.isArray(c) && /^\d+$/.test(last)) c.splice(+last, 1); else delete c[last]; return true; };
const self = X.selfId; const raw = val(v.name).split(',').map((x) => x.trim().replace(/^\{|\}$/g, '').trim()).filter(Boolean); const done = [];
const dropG = (gn) => { if (!this.state.vars.some((x) => x.name === gn)) return false; this.setState((st) => ({ vars: st.vars.filter((x) => x.name !== gn) })); return true; };
if (!raw.length || raw.some((x) => x.toLowerCase() === 'all')) { const ini = X.init || {}; Object.keys(L).forEach((x) => { if (!Object.prototype.hasOwnProperty.call(ini, x)) delete L[x]; }); Object.keys(ini).forEach((x) => { if (JSON.stringify(L[x]) !== JSON.stringify(ini[x])) L[x] = JSON.parse(JSON.stringify(ini[x])); }); if (self) { const o = this.bvObj(self); Object.keys(o).forEach((k) => delete o[k]); this.bvSave(self); } this.log('Button', 'Alle Variablen von ' + (self || 'diesem Button') + ' gelöscht (Trigger-Daten bleiben erhalten)'); break; }
raw.forEach((n) => { const i = n.indexOf('.'); const head = i > 0 ? n.slice(0, i) : n; const rest = i > 0 ? n.slice(i + 1) : ''; let ok = false;
if (head.toLowerCase() === 'global' && rest) ok = dropG(rest);
else if (!rest) { if (n in L) { delete L[n]; ok = true; } else if (self) { const o = this.bvObj(self); if (n in o) { delete o[n]; this.bvSave(self); ok = true; } } }
else if (L[head] != null && typeof L[head] === 'object') ok = delPath(L[head], rest);
else { const r = this.bvKey(head); if (r.b || (this.btnVars || {})[head] || (this.state.pvars || {})[head]) { const o = this.bvObj(head); if (rest.toLowerCase() === 'all') { Object.keys(o).forEach((k) => delete o[k]); ok = true; } else ok = delPath(o, rest); this.bvSave(head); } }
done.push(n + (ok ? '' : ' (nicht gefunden)')); });
this.log('Button', 'Variable gelöscht: ' + done.join(', ')); break; }
case 'data.setHidden': L[nm(v.name)] = val(v.text); break;
case 'num.clamp': { const n = nm(v.name); L[n] = Math.max(num(val(v.min)), Math.min(num(val(v.max)), num(X.getVar(n)))); break; }
case 'num.random': { const a = num(val(v.min)), e = num(val(v.max)); L[nm(v.name)] = v.float === 'Ja' ? Math.round((a + Math.random() * (e - a)) * 1000) / 1000 : Math.floor(Math.min(a, e) + Math.random() * (Math.abs(e - a) + 1)); break; }
case 'num.hexToNum': sv(parseInt(val(v.hex).replace(/^#|^0x/i, ''), 16) || 0); break;
case 'num.numToHex': { let h = Math.round(num(val(v.val))).toString(16); const by = parseInt(val(v.bytes), 10) || 0; if (by) h = h.padStart(by * 2, '0'); sv(h); break; }
case 'num.strToNum': { const m = /^\s*-?\d+(?:[.,]\d+)?/.exec(val(v.str)); sv(m ? num(m[0]) : 0); break; }
case 'num.numToStr': sv(String(val(v.val))); break;
case 'num.swapRB': { const n = nm(v.name); const c = Math.round(num(X.getVar(n))); L[n] = ((c & 0xff) << 16) | (c & 0xff00) | ((c >> 16) & 0xff); break; }
case 'num.remap': { const x = num(val(v.val)), a = num(val(v.inMin)), e = num(val(v.inMax)), c = num(val(v.outMin)), d = num(val(v.outMax)); const r = e === a ? c : c + ((x - a) * (d - c)) / (e - a); sv(Math.round(r * 10000) / 10000); break; }
case 'num.lerp': { const a = num(val(v.a)), e = num(val(v.b)), q = num(val(v.t)); sv(Math.round((a + (e - a) * q) * 10000) / 10000); break; }
case 'str.pos': { const s2 = S(), f = val(v.find); const from = Math.max(1, parseInt(val(v.from), 10) || 1) - 1; const i = (ci ? s2.toLowerCase() : s2).indexOf(ci ? f.toLowerCase() : f, from); sv(i + 1); break; }
case 'str.len': sv(S().length); break;
case 'str.count': { const f = val(v.find); sv(f ? (S().match(new RegExp(esc(f), ci ? 'gi' : 'g')) || []).length : 0); break; }
case 'str.clamp': { const st = Math.max(1, parseInt(val(v.start), 10) || 1) - 1; sv(S().substr(st, Math.max(0, parseInt(val(v.len), 10) || 0))); break; }
case 'str.removeSec': { const s2 = S(); const st = Math.max(1, parseInt(val(v.start), 10) || 1) - 1; sv(s2.slice(0, st) + s2.slice(st + Math.max(0, parseInt(val(v.len), 10) || 0))); break; }
case 'str.trim': { const c = val(v.chars); sv(c ? S().replace(new RegExp('^[' + esc(c) + ']+|[' + esc(c) + ']+$', 'g'), '') : S().trim()); break; }
case 'str.replaceAll': sv(val(v.find) ? S().replace(new RegExp(esc(val(v.find)), ci ? 'gi' : 'g'), () => val(v.repl)) : S()); break;
case 'str.replace': sv(val(v.find) ? S().replace(new RegExp(esc(val(v.find)), ci ? 'i' : ''), () => val(v.repl)) : S()); break;
case 'str.lower': sv(S().toLowerCase()); break;
case 'str.upper': sv(S().toUpperCase()); break;
case 'str.cap': { const s2 = S(); sv(s2.charAt(0).toUpperCase() + s2.slice(1)); break; }
case 'str.alnum': sv(S().replace(/[^\p{L}\p{N}]/gu, '')); break;
case 'str.digits': sv(S().replace(/\D/g, '')); break;
case 'str.letters': sv(S().replace(/[^\p{L}]/gu, '')); break;
case 'str.format': { const cpl = Math.max(1, parseInt(val(v.cpl), 10) || 30); const mn = parseInt(val(v.min), 10) || 0; const words = S().split(/\s+/); const lines = []; let cur = ''; words.forEach((w) => { while (w.length > cpl && w.length > mn) { if (cur) { lines.push(cur); cur = ''; } lines.push(w.slice(0, cpl)); w = w.slice(cpl); } if ((cur + ' ' + w).trim().length > cpl) { lines.push(cur); cur = w; } else cur = (cur + ' ' + w).trim(); }); if (cur) lines.push(cur); sv(lines.join('\n')); break; }
case 'str.hash': { const data = new TextEncoder().encode(val(v.text)); const h = await crypto.subtle.digest(v.algo || 'SHA-256', data); sv(Array.from(new Uint8Array(h)).map((x) => x.toString(16).padStart(2, '0')).join('')); break; }
case 'str.subst': { const tpl = X.str(X.getVar(nm(v.tpl))); const o = obj(v.obj); sv(tpl.replace(/\{([^{}]+)\}/g, (m, key) => (o[key] !== undefined ? X.str(o[key]) : m))); break; }
case 'str.urlenc': sv(encodeURIComponent(S())); break;
case 'str.split': { const sep = val(v.sep); L[nm(v.arr)] = S().split(sep === '' ? '' : sep).map((x) => (/^-?\d+(\.\d+)?$/.test(x.trim()) ? +x : x)); break; }
case 'str.reMatch': sv(new RegExp(val(v.re)).test(S()) ? 1 : 0); break;
case 'str.reReplace': sv(S().replace(new RegExp(val(v.re), 'g'), val(v.repl))); break;
case 'str.reCaptures': { const m = new RegExp(val(v.re)).exec(S()); sv(m ? m.slice(1) : []); break; }
case 'arr.create': L[nm(v.name)] = []; break;
case 'arr.insert': { const a = arr(v.name); a.splice(pos(a, v.pos, true), 0, tv(v.val)); break; }
case 'arr.replace': { const a = arr(v.name); if (a.length) a[pos(a, v.pos)] = tv(v.val); break; }
case 'arr.pull': { const a = arr(v.name); sv(a.length ? a.splice(pos(a, v.pos), 1)[0] : 'undefined'); break; }
case 'arr.remove': { const a = arr(v.name); if (a.length) a.splice(pos(a, v.pos), 1); break; }
case 'arr.find': { const a = arr(v.name); const f = val(v.val); sv(a.findIndex((x) => (ci ? X.str(x).toLowerCase() === f.toLowerCase() : X.str(x) === f))); break; }
case 'arr.random': { const a = arr(v.name); if (!a.length) { sv('undefined'); break; } const w = Array.isArray(L[nm(v.name) + '_weight']) ? L[nm(v.name) + '_weight'].map(num) : null; let i; if (w && w.length === a.length) { const tot = w.reduce((x, y) => x + Math.max(0, y), 0); let r = Math.random() * tot; i = w.findIndex((x) => (r -= Math.max(0, x)) < 0); if (i < 0) i = a.length - 1; } else i = Math.floor(Math.random() * a.length); sv(a[i]); if (nm(v.savePos)) L[nm(v.savePos)] = i; break; }
case 'arr.sort': { const a = arr(v.name); const allN = a.every((x) => typeof x === 'number'); a.sort((x, y) => (allN ? x - y : X.str(x).localeCompare(X.str(y), 'de'))); if (v.asc === 'Absteigend') a.reverse(); break; }
case 'arr.shuffle': { const a = arr(v.name); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const tmp = a[i]; a[i] = a[j]; a[j] = tmp; } break; }
case 'arr.reverse': arr(v.name).reverse(); break;
case 'arr.unique': { const a = arr(v.name); const seen = {}; L[nm(v.name)] = a.filter((x) => { const key = ci ? X.str(x).toLowerCase() : X.str(x); if (seen[key]) return false; seen[key] = 1; return true; }); break; }
case 'arr.size': { const a = L[nm(v.name)]; sv(Array.isArray(a) ? a.length : 0); break; }
case 'arr.concat': { const a = arr(v.name); arr(v.other).forEach((x) => a.push(x)); if (v.del === 'Ja') delete L[nm(v.other)]; break; }
case 'arr.slice': { const a = arr(v.name); const st = parseInt(val(v.start), 10) || 0; const en = parseInt(val(v.end), 10); L[nm(v.newName)] = a.slice(st, isNaN(en) || en === -1 ? undefined : en + 1); break; }
case 'arr.stringify': sv(JSON.stringify(arr(v.name))); break;
case 'data.parse': { try { L[nm(v.name)] = JSON.parse(val(v.json)); } catch (e) { throw new Error('Kein gültiges JSON'); } break; }
case 'arr.join': sv(arr(v.name).map(X.str).join(val(v.sep))); break;
case 'arr.filter': { const c = num(val(v.val)); const f = { '>': (x) => x > c, '<': (x) => x < c, '>=': (x) => x >= c, '<=': (x) => x <= c, '==': (x) => x === c, '!=': (x) => x !== c }[v.op] || (() => true); L[nm(v.newName)] = arr(v.name).filter((x) => typeof x === 'number' || /^-?\d+(\.\d+)?$/.test(String(x))).map(num).filter(f); break; }
case 'arr.map': { const c = num(val(v.val)); const f = { '+': (x) => x + c, '-': (x) => x - c, '*': (x) => x * c, '/': (x) => (c ? x / c : x), mod: (x) => (c ? x % c : x) }[v.op] || ((x) => x); L[nm(v.newName)] = arr(v.name).map((x) => Math.round(f(num(x)) * 10000) / 10000); break; }
case 'arr.get': { const a = arr(v.name); sv(a.length ? a[pos(a, v.pos)] : 'undefined'); break; }
case 'arr.math': { const a = arr(v.name).map(num); const r = !a.length ? 0 : v.op === 'Mittelwert' ? a.reduce((x, y) => x + y, 0) / a.length : v.op === 'Max' ? Math.max.apply(null, a) : v.op === 'Min' ? Math.min.apply(null, a) : a.reduce((x, y) => x + y, 0); sv(Math.round(r * 10000) / 10000); break; }
case 'arr.clear': arr(v.name).length = 0; break;
case 'obj.create': if (!L[nm(v.name)] || typeof L[nm(v.name)] !== 'object') L[nm(v.name)] = {}; break;
case 'obj.set': { if (!L[nm(v.name)] || typeof L[nm(v.name)] !== 'object') L[nm(v.name)] = {}; L[nm(v.name)][val(v.key)] = tv(v.val); break; }
case 'obj.get': { const o = obj(v.name); const x = o[val(v.key)]; sv(x === undefined ? 'undefined' : x); break; }
case 'obj.firstKey': { const ks = Object.keys(obj(v.name)); sv(ks.length ? ks[0] : 'undefined'); break; }
case 'obj.nextKey': { const ks = Object.keys(obj(v.name)); const i = ks.indexOf(val(v.key)); sv(i >= 0 && i + 1 < ks.length ? ks[i + 1] : 'undefined'); break; }
case 'obj.size': sv(Object.keys(obj(v.name)).length); break;
case 'obj.stringify': sv(JSON.stringify(obj(v.name))); break;
case 'obj.toArray': { const o = obj(v.name); L[nm(v.arr)] = v.type === 'Werte' ? Object.keys(o).map((x) => o[x]) : Object.keys(o); break; }
case 'obj.jsonGet': { let j; const raw = val(v.json); try { j = JSON.parse(raw); } catch (e) { throw new Error('Kein gültiges JSON'); } const r = this.pathGet({ j: j }, 'j' + (/^\[/.test(val(v.path)) ? '' : '.') + val(v.path)); sv(r === undefined ? 'undefined' : r); break; }
case 'dt.now': L[nm(v.save) || 'jetzt'] = this.fmtDate(new Date(), val(v.fmt)); break;
case 'dt.math': { const d = this.parseDate(val(v.date), val(v.inFmt)); const n = num(val(v.n)) * (v.op === '-' ? -1 : 1); if (v.unit === 'Monate') d.setMonth(d.getMonth() + n); else if (v.unit === 'Jahre') d.setFullYear(d.getFullYear() + n); else d.setTime(d.getTime() + n * this.unitMs(v.unit)); L[nm(v.save) || 'datum'] = this.fmtDate(d, val(v.outFmt)); break; }
case 'dt.diff': { const a = this.parseDate(val(v.d1), val(v.fmt)), e = this.parseDate(val(v.d2), val(v.fmt)); L[nm(v.save) || 'abstand'] = Math.floor((e - a) / this.unitMs(v.unit) * 100) / 100; break; }
case 'dt.duration': { let ms = num(val(v.dur)) * this.unitMs(v.unit); if (v.op === '+' || v.op === '-') ms += (v.op === '-' ? -1 : 1) * num(val(v.n)) * this.unitMs(v.unit2); L[nm(v.save) || 'dauer'] = this.fmtDur(ms, val(v.outFmt)); break; }
case 'dt.convert': sv(this.fmtDur(num(val(v.val)) * this.unitMs(v.inUnit), val(v.outFmt))); break;
default: break;
}
const shown = nm(v.save) || nm(v.name) || nm(v.arr) || nm(v.newName); if (shown && L[shown] !== undefined) this.log('Button', this.B[t].name + ' → ' + shown + ' = ' + X.str(L[shown]).slice(0, 120));
}
tickTimers() { const s = this.state; if (!s.activePid || s.setup) return; const now = Date.now(); this.tLast = this.tLast || {};
if (!this.startFired) { this.startFired = true; this.fireTrig('gen.start', {}, 'Tool'); }
(s.decks || []).forEach((dk) => { if (dk.active === false) return; (dk.slots || []).forEach((b) => { if (!b || b.active === false) return; (b.triggers || []).forEach((t) => { if (t.type !== 'gen.timer') return; const sec = Math.max(5, parseFloat((t.values || {}).sec) || 300); const k = b.id + '|' + t.id; if (!this.tLast[k]) { this.tLast[k] = now; return; } if (now - this.tLast[k] >= sec * 1000) { this.tLast[k] = now; this.run(b.id, 'Timer · alle ' + sec + ' s', {}); } }); }); });
}
chatWild(v, text, badges, user) {
const R = [['rBc', 'broadcaster'], ['rFounder', 'founder'], ['rSub', 'subscriber'], ['rLead', 'lead_moderator'], ['rMod', 'moderator'], ['rVip', 'vip']].filter((x) => v[x[0]]); if (R.length && !R.some((x) => (badges || []).indexOf(x[1]) >= 0)) return null;
if (v.uname && String(v.uname).trim() && String(v.uname).trim().replace(/^@/, '').toLowerCase() !== String(user || '').toLowerCase()) return null;
const pat = v.msg !== undefined ? String(v.msg) : (v.contains ? '*' + v.contains + '*' : '*'); if (pat.trim() === '') return null;
const re = new RegExp('^' + pat.split('*').map((x) => x.replace(/[.+?^${}()|[\]\\]/g, '\\$&')).join(v.empty ? '([\\s\\S]*)' : '([\\s\\S]+)') + '$', v.cs ? '' : 'i');
const m = re.exec(text); if (!m) return null; return m.slice(1);
}
trigMatch(t, d) {
const v = t.values || {}; const num = (x) => parseFloat(String(x == null ? '' : x).replace(',', '.')); const lc = (x) => String(x == null ? '' : x).toLowerCase();
if (v.min !== undefined && String(v.min).trim() !== '' && !isNaN(num(v.min)) && num(d.amount) < num(v.min)) return false;
if (v.max !== undefined && String(v.max).trim() !== '' && !isNaN(num(v.max)) && num(d.amount) > num(v.max)) return false;
if (v.kind && v.kind !== 'Alle' && d.kind !== undefined && d.kind !== v.kind) return false;
if (v.contains && lc(d.message).indexOf(lc(v.contains)) < 0) return false;
if (v.reward && d.reward !== undefined && lc(v.reward).trim() !== lc(d.reward).trim()) return false;
if (v.scene && d.scene !== undefined && lc(v.scene).trim() !== lc(d.scene).trim()) return false;
if (v.v && d.name !== undefined && lc(v.v).trim() !== lc(d.name).trim()) return false;
if (v.etype && d.type !== undefined && String(v.etype).trim() !== String(d.type).trim()) return false;
if (v.item && d.item !== undefined && lc(v.item).trim() !== lc(d.item).trim()) return false;
return true;
}
btnAllowed(b, ctx, label) {
const P = (b.opts || {}).perm || {}; const now = Date.now(); this.bcdG = this.bcdG || {}; this.bcdU = this.bcdU || {};
if (ctx && ctx.user) { const ul = (P.users || []).find((u) => u.name.toLowerCase() === String(ctx.user).toLowerCase()); if (ul && ul.mode === 'Blacklisted') { this.log('Button', label + ': ' + ctx.user + ' steht auf der Blacklist'); return false; }
const gr = P.groups || { all: true }; if (ctx.mod !== undefined && !(gr.all || (gr.mod && ctx.mod) || (gr.sub && ctx.sub) || (gr.vip && ctx.vip) || (ul && ul.mode === 'Whitelisted') || ctx.self)) { this.log('Button', label + ': ' + ctx.user + ' hat keine Berechtigung'); return false; } }
const g = (parseFloat(P.gcd) || 0) * 1000, u = (parseFloat(P.ucd) || 0) * 1000; const uk = b.id + '|' + ((ctx && ctx.user) || '');
if (g && this.bcdG[b.id] && now - this.bcdG[b.id] < g) { this.log('Button', label + ' im Cooldown (noch ' + Math.ceil((g - (now - this.bcdG[b.id])) / 1000) + ' s)'); return false; }
if (u && ctx && ctx.user && this.bcdU[uk] && now - this.bcdU[uk] < u) { this.log('Button', label + ' für ' + ctx.user + ' im Cooldown'); return false; }
this.bcdG[b.id] = now; this.bcdU[uk] = now; return true;
}
fireTrig(tt, d, src, ctx, extra) {
let n = 0; const def = this.TRIG[tt]; if (!def) return 0;
(this.state.decks || []).forEach((dk) => { if (dk.active === false) return; (dk.slots || []).forEach((b) => { if (!b || b.active === false) return;
const t = (b.triggers || []).find((x) => x.type === tt && this.trigMatch(x, d) && (!extra || extra(x))); if (!t) return;
if (!this.btnAllowed(b, ctx, '„' + b.label + '“')) return;
n++; const loc = {}; Object.keys(d || {}).forEach((k) => { if (d[k] !== undefined && d[k] !== null) loc[k] = d[k]; }); this.run(b.id, (src || def.cat) + ' · ' + def.name, loc); }); });
return n;
}
twEvent(type, e) {
const u = (x) => e[x + '_name'] || e[x + '_login'] || '';
const xt = (d) => Object.assign({ raw: e, eventType: type, userId: e.user_id || e.chatter_user_id || '', userLogin: e.user_login || e.chatter_user_login || '', channelId: e.broadcaster_user_id || '' }, d);
const fire = (tt, d) => { d = xt(d); this.log('Twitch', this.TRIG[tt].name + (d.user ? ' · ' + d.user : '') + (d.kind ? ' · ' + d.kind : '') + (d.reward ? ' · „' + d.reward + '“' : '') + (d.rewardId ? ' · ID ' + d.rewardId : '') + (tt === 'tw.reward' && d.cost ? ' · ' + d.cost + ' Punkte' : '') + (d.message ? ' · „' + String(d.message).slice(0, 80) + '“' : ''), (() => { try { return JSON.stringify(e, null, 2); } catch (x) { return ''; } })()); this.fireTrig(tt, d, 'Twitch'); };
this.fireTrig('tw.custom', { type: type, data: JSON.stringify(e), user: u('user') || u('chatter_user') || '' }, 'Twitch');
if (type === 'channel.chat.notification') { const nt = e.notice_type || ''; const msg = (e.message && e.message.text) || ''; if (nt === 'announcement') fire('tw.announce', { user: u('chatter_user'), message: msg, color: (e.announcement && e.announcement.color) || '' }); else if (/watch_streak|watch-streak/.test(nt) || (e.watch_streak)) fire('tw.watchstreak', { user: u('chatter_user'), amount: String((e.watch_streak && (e.watch_streak.streak || e.watch_streak.count)) || ''), message: msg }); return; }
if (type === 'channel.channel_points_automatic_reward_redemption.add') { const R = { send_highlighted_message: 'Nachricht hervorheben', single_message_bypass_sub_mode: 'Sub-Modus umgehen', random_sub_emote_unlock: 'Zufälliges Emote', chosen_sub_emote_unlock: 'Emote auswählen', chosen_modified_sub_emote_unlock: 'Emote verändern', message_effect: 'Nachrichten-Effekt', gigantify_an_emote: 'Riesiges Emote', celebration: 'Feier-Effekt' }; const rw = e.reward || {}; fire('tw.autoreward', { user: u('user'), kind: R[rw.type] || rw.type || '', cost: String(rw.channel_points || rw.cost || ''), message: (e.message && e.message.text) || e.user_input || '' }); return; }
if (type === 'channel.bits.use') { const P = { message_effect: 'Nachrichten-Effekt', gigantify_an_emote: 'Riesiges Emote', celebration: 'Feier-Effekt' }; const msg = (e.message && e.message.text) || ''; if (e.type === 'power_up') fire('tw.powerup', { user: u('user'), kind: P[(e.power_up || {}).type] || (e.power_up || {}).type || '', amount: String(e.bits || 0), message: msg }); else if (e.type === 'combo') fire('tw.combo', { user: u('user'), amount: String(e.bits || 0) }); return; }
if (type === 'channel.shoutout.create') { fire('tw.shoutoutout', { user: u('to_broadcaster_user'), amount: String(e.viewer_count || 0) }); return; }
if (type === 'channel.moderate') { const A = { delete: 'Nachricht gelöscht', clear: 'Chat geleert', slow: 'Slow Mode', slowoff: 'Slow Mode', emoteonly: 'Emote-Modus', emoteonlyoff: 'Emote-Modus', followers: 'Follower-Modus', followersoff: 'Follower-Modus', subscribers: 'Sub-Modus', subscribersoff: 'Sub-Modus', uniquechat: 'Unique Chat', uniquechatoff: 'Unique Chat', vip: 'VIP hinzugefügt', unvip: 'VIP entfernt', mod: 'Mod hinzugefügt', unmod: 'Mod entfernt', ban: 'Bann', timeout: 'Timeout', unban: 'Unban', untimeout: 'Unban', warn: 'Warnung', raid: 'Raid gestartet' }; const act = e.action || ''; const sub = e[act] || {}; fire('tw.moderation', { user: u('moderator_user'), kind: A[act] || act, target: sub.user_name || sub.user_login || '', message: sub.reason || sub.message_body || '' }); return; }
if (type === 'channel.guest_star_guest.update') { const st = e.state || ''; if (st === 'live' || st === 'removed') fire('tw.gueststar', { user: u('guest_user'), kind: st === 'live' ? 'Gast ist live' : 'Gast entfernt' }); return; }
const M = {
'channel.follow': ['tw.follow', { user: u('user') }],
'channel.subscribe': ['tw.sub', { user: u('user'), kind: e.is_gift ? 'Geschenk' : 'Neu', amount: '1', tier: String((parseInt(e.tier, 10) || 1000) / 1000), message: '' }],
'channel.subscription.message': ['tw.sub', { user: u('user'), kind: 'Resub', amount: String(e.cumulative_months || 1), tier: String((parseInt(e.tier, 10) || 1000) / 1000), message: (e.message && e.message.text) || '' }],
'channel.subscription.gift': ['tw.giftbomb', { user: e.is_anonymous ? 'Anonym' : u('user'), amount: String(e.total || 1), tier: String((parseInt(e.tier, 10) || 1000) / 1000), total: e.cumulative_total != null ? String(e.cumulative_total) : '' }],
'channel.cheer': ['tw.bits', { user: e.is_anonymous ? 'Anonym' : u('user'), amount: String(e.bits || 0), message: e.message || '' }],
'channel.raid': ['tw.raid', { user: u('from_broadcaster_user'), amount: String(e.viewers || 0) }],
'channel.channel_points_custom_reward_redemption.add': ['tw.reward', { user: u('user'), reward: (e.reward && e.reward.title) || '', message: e.user_input || '', wildcard: e.user_input || '', cost: String((e.reward && e.reward.cost) || ''), rewardId: (e.reward && e.reward.id) || '', rewardPrompt: (e.reward && e.reward.prompt) || '', redeemId: e.id || '', redeemedAt: e.redeemed_at || '', status: e.status || '' }],
'stream.online': ['tw.online', { kind: 'Gestartet' }], 'stream.offline': ['tw.online', { kind: 'Beendet' }],
'channel.update': ['tw.update', { title: e.title || '', game: e.category_name || '' }],
'channel.poll.begin': ['tw.poll', { kind: 'Gestartet', title: e.title || '', winner: '' }],
'channel.poll.end': ['tw.poll', { kind: 'Beendet', title: e.title || '', winner: ((e.choices || []).slice().sort((a, b) => (b.votes || 0) - (a.votes || 0))[0] || {}).title || '' }],
'channel.prediction.begin': ['tw.prediction', { kind: 'Gestartet', title: e.title || '', winner: '' }], 'channel.prediction.lock': ['tw.prediction', { kind: 'Gesperrt', title: e.title || '', winner: '' }],
'channel.prediction.end': ['tw.prediction', { kind: 'Beendet', title: e.title || '', winner: ((e.outcomes || []).find((o) => o.id === e.winning_outcome_id) || {}).title || '' }],
'channel.hype_train.begin': ['tw.hype', { kind: 'Gestartet', level: String(e.level || 1), amount: String(e.total || 0) }], 'channel.hype_train.progress': ['tw.hype', { kind: 'Fortschritt', level: String(e.level || 1), amount: String(e.total || 0) }], 'channel.hype_train.end': ['tw.hype', { kind: 'Beendet', level: String(e.level || 1), amount: String(e.total || 0) }],
'channel.goal.begin': ['tw.goal', { kind: 'Gestartet', amount: String(e.current_amount || 0), target: String(e.target_amount || 0) }], 'channel.goal.progress': ['tw.goal', { kind: 'Fortschritt', amount: String(e.current_amount || 0), target: String(e.target_amount || 0) }], 'channel.goal.end': ['tw.goal', { kind: 'Beendet', amount: String(e.current_amount || 0), target: String(e.target_amount || 0) }],
'channel.ad_break.begin': ['tw.adbreak', { amount: String(e.duration_seconds || 0) }],
'channel.shoutout.receive': ['tw.shoutout', { user: u('from_broadcaster_user'), amount: String(e.viewer_count || 0) }],
'channel.ban': ['tw.ban', { user: u('user'), kind: e.is_permanent ? 'Bann' : 'Timeout', message: e.reason || '' }],
'channel.charity_campaign.donate': ['tw.charity', { user: u('user'), amount: String(((e.amount || {}).value || 0) / Math.pow(10, (e.amount || {}).decimal_places || 0)), currency: (e.amount || {}).currency || '' }],
'channel.shield_mode.begin': ['tw.shield', { kind: 'An' }], 'channel.shield_mode.end': ['tw.shield', { kind: 'Aus' }],
'user.whisper.message': ['tw.whisper', { user: u('from_user'), message: (e.whisper && e.whisper.text) || '' }]
}[type];
if (!M) return; M[1] = xt(M[1]); try { const A = M[1]; const k = M[0]; if (k === 'tw.reward') this.statAdd('rw', A.rewardId || A.reward, { title: A.reward, cost: +A.cost || 0 }, +A.cost || 0); else if (k === 'tw.follow') this.statAdd('follow', A.user); else if (k === 'tw.raid') this.statAdd('raid', A.user, null, +A.amount || 0); else if (k === 'tw.sub') this.statAdd('sub', A.user, null, 1); else if (k === 'tw.giftbomb') this.statAdd('sub', A.user, null, +A.amount || 1); else if (k === 'tw.bits') this.statAdd('bits', A.user, null, +A.amount || 0); else if (k === 'tw.online') this.statStream(A.kind === 'Gestartet'); } catch (x) { /* Statistik */ } try { if (type === 'user.whisper.message' && e.whisper && e.whisper.text) this.onChat('tw', { chatter_user_login: e.from_user_login, chatter_user_name: e.from_user_name, chatter_user_id: e.from_user_id, message: { text: e.whisper.text }, badges: [], __src: 'twWhisper' }); else if (type === 'channel.subscription.message' && e.message && e.message.text) this.onChat('tw', { chatter_user_login: e.user_login, chatter_user_name: e.user_name, chatter_user_id: e.user_id, message: { text: e.message.text }, badges: [{ set_id: 'subscriber' }], __src: 'twResub' }); } catch (x) { /* Command-Quellen */ } this.log('Twitch', this.TRIG[M[0]].name + (M[1].user ? ' · ' + M[1].user : '') + (M[1].kind ? ' · ' + M[1].kind : '') + (M[1].reward ? ' · „' + M[1].reward + '“' : '') + (M[1].rewardId ? ' · ID ' + M[1].rewardId : '') + (M[0] === 'tw.reward' && M[1].cost ? ' · ' + M[1].cost + ' Punkte' : '') + (M[1].message ? ' · „' + String(M[1].message).slice(0, 80) + '“' : ''), (() => { try { return JSON.stringify(e, null, 2); } catch (x) { return ''; } })()); this.fireTrig(M[0], M[1], 'Twitch');
}
extRunning(id) { return !!((this._extW || {})[id]); }
async loadSeDash(per, from) { this.seDashL = this.seDashL || {}; const key = 'se|' + per; if (this.seDashL[key] && Date.now() - this.seDashL[key] < 120000) return; this.seDashL[key] = Date.now();
try { const S = await this.extCall('streamelements', 'options', 'dash', [new Date(from).toISOString()], 30000); this.setState((st) => ({ seDash: Object.assign({}, st.seDash, { [key]: S && typeof S === 'object' ? S : { err: 'keine Daten' } }) })); }
catch (e) { this.setState((st) => ({ seDash: Object.assign({}, st.seDash, { [key]: { err: e.message } }) })); } }
platStatsTw(x, per, fmt) {
const T = this.tw[this.state.activePid]; const key = T.user.id + '|' + per; const D = (this.state.twDash || {})[key];
if (!D) setTimeout(() => this.loadTwDash(per), 0);
const na = (label, why) => ({ label: label, value: '–', sub: why, color: '#6f6a9c', tip: why });
const hm = (m) => Math.floor(m / 60) + ' Std. ' + (m % 60) + ' Min.';
const base = { name: x[1], color: x[2], channel: T.user.display_name || T.user.login };
if (!D || D.err) return Object.assign(base, { kpis: [{ label: D ? 'Fehler' : 'Lade echte Daten …', value: D ? '!' : '…', sub: D ? D.err : 'von Twitch', color: D ? '#ff8fa6' : '#ffffff' }], chartTitle: '', chartSub: '', max: '0', mid: '0', bars: [], note: D ? 'Abruf fehlgeschlagen: ' + D.err : 'Daten werden von Twitch abgerufen …', noChart: true });
const smp = (this.twSamples || {})[D.live ? D.live.since : ''] || [];
const SA = this.extRunning('streamelements') ? { channel: 'se' } : null; let seK = [na('Raids erhalten', 'Twitch speichert Raids nicht – verbinde StreamElements unter Extensions › StreamElements, oder das Tool zählt sie künftig live über EventSub')]; let seNote = '';
if (SA) { const fromMs = per === 'stream' ? new Date(D.live ? D.live.since : (D.vids[0] ? D.vids[0].date : Date.now() - 864e5)).getTime() : (per === 'all' ? new Date('2011-01-01').getTime() : Date.now() - ({ week: 7, month: 30, year: 365 }[per] || 7) * 864e5); const S = (this.state.seDash || {})[SA.channel + '|' + per];
if (!S) { setTimeout(() => this.loadSeDash(per, fromMs), 0); seK = [{ label: 'Raids erhalten', value: '…', sub: 'lade von StreamElements', color: '#ffffff' }, { label: 'Spenden', value: '…', sub: 'lade von StreamElements', color: '#ffffff' }]; }
else if (S.err) seK = [na('Raids erhalten', 'StreamElements: ' + S.err), na('Spenden', 'StreamElements: ' + S.err)];
else { const cs = Object.keys(S.cur).sort((a, b) => S.cur[b] - S.cur[a]); const money = (c) => new Intl.NumberFormat('de-DE', { style: 'currency', currency: c }).format(S.cur[c]);
seK = [{ label: 'Raids erhalten', value: fmt(S.raids) + (S.more ? '+' : ''), sub: 'mit ' + fmt(S.raidViewers) + ' Zuschauern', color: '#ffffff', tip: (S.topRaid ? 'Größter Raid: ' + S.topRaid.name + ' mit ' + S.topRaid.amount + ' Zuschauern · ' : '') + 'Quelle: StreamElements' },
{ label: 'Spenden', value: cs.length ? money(cs[0]) : '0', sub: S.tips + ' Spenden' + (cs.length > 1 ? ' · + ' + cs.slice(1).map(money).join(', ') : ''), color: '#7fe3a3', tip: 'Spenden (Tips) über StreamElements – Twitch kennt diese nicht' }];
seNote = ' Raids und Spenden kommen von StreamElements (' + SA.name + ')' + (S.more ? ', es wurden die letzten 500 Ereignisse ausgewertet' : '') + '.'; } }
const avg = smp.length ? Math.round(smp.reduce((a, b) => a + b.v, 0) / smp.length) : null; const peak = smp.length ? Math.max.apply(null, smp.map((b) => b.v)) : null;
const kpis = [
{ label: per === 'stream' ? 'Streamdauer' : 'Streamzeit gesamt', value: D.mins ? hm(D.mins).replace(' Std. ', 'h ').replace(' Min.', 'm') : '0h', sub: per === 'stream' ? (D.live ? 'läuft gerade' : (D.vids[0] ? new Date(D.vids[0].date).toLocaleDateString('de-DE') : 'kein Stream gefunden')) : D.streams + ' Streams', color: '#ffffff' },
D.live ? { label: 'Zuschauer jetzt', value: fmt(D.live.viewers), sub: 'live seit ' + new Date(D.live.since).toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' }), color: '#ffffff' } : na('Zuschauer jetzt', 'gerade offline'),
avg !== null ? { label: 'Ø Zuschauer', value: fmt(avg), sub: smp.length + ' Messungen dieses Streams', color: '#ffffff' } : na('Ø Zuschauer', 'Twitch liefert keinen Verlauf – das Tool misst ab jetzt jede Minute mit, solange du live bist'),
peak !== null ? { label: 'Max. Zuschauer', value: fmt(peak), sub: 'selbst gemessen', color: '#ffffff' } : na('Max. Zuschauer', 'wird ab jetzt selbst gemessen'),
...seK,
{ label: 'Follower', value: fmt(D.total), sub: 'Stand ' + D.at, color: '#ffffff' },
{ label: 'Dazugekommen', value: '+' + fmt(D.plus), sub: per === 'stream' ? 'seit Streamstart' : 'im Zeitraum', color: '#7fe3a3' },
D.subs !== null ? { label: 'Subscriber', value: fmt(D.subs), sub: 'inkl. Geschenkte', color: '#ffffff' } : na('Subscriber', 'nur für Affiliates/Partner'),
na('Gegangen', 'Twitch meldet Entfolgungen nicht – das Tool kann sie künftig per Abgleich ermitteln')];
const vs = D.vids.slice(0, 12).reverse();
const top = Math.max(10, Math.ceil(Math.max.apply(null, vs.map((v) => v.views).concat([0])) / 10) * 10);
const bars = per === 'stream' && smp.length > 1 ? smp.map((b) => ({ label: new Date(b.t).toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' }), h: Math.max(2, b.v / Math.max(1, peak) * 100) + '%', color: x[2], tip: b.v + ' Zuschauer' })) : vs.map((v, i) => ({ label: new Date(v.date).getDate() + '.' + (new Date(v.date).getMonth() + 1) + '.', h: Math.max(2, v.views / top * 100) + '%', color: i === vs.length - 1 ? 'var(--hl,#ff0082)' : x[2], tip: v.title + ' · ' + v.views + ' Aufrufe · ' + hm(v.mins) }));
const oldest = D.oldest ? new Date(D.oldest).toLocaleDateString('de-DE') : null;
return Object.assign(base, { kpis: kpis,
chartTitle: per === 'stream' && smp.length > 1 ? 'Zuschauer im Stream-Verlauf (selbst gemessen)' : 'Aufrufe pro Stream (VODs)', chartSub: bars.length ? (per === 'stream' && smp.length > 1 ? 'jede Minute gemessen' : vs.length + ' Streams') : 'keine Streams im Zeitraum', max: String(per === 'stream' && smp.length > 1 ? peak : top), mid: String(Math.round((per === 'stream' && smp.length > 1 ? peak : top) / 2)), bars: bars, noChart: !bars.length,
note: 'Echte Twitch-Daten, Stand ' + D.at + '. Streams und Streamzeit kommen aus deinen gespeicherten Übertragungen (VODs)' + (oldest ? ', die älteste ist vom ' + oldest : '') + ' – Twitch hebt sie nur 7 Tage (Partner 60 Tage) auf. Zuschauerzahlen misst das Tool selbst, solange es läuft.' + seNote });
}
platStats(x, per, cur, nStreams, hash, fmt) {
if (x[0] === 'tw' && (this.tw || {})[this.state.activePid]) return this.platStatsTw(x, per, fmt);
const why = x[0] === 'tw' ? 'Twitch ist gerade nicht verbunden' : (x[0] === 'yt' ? 'YouTube' : 'Kick') + '-Statistiken kommen mit der Anbindung';
return { name: x[1], color: x[2], channel: x[3] || '', kpis: [{ label: 'Keine Daten', value: '–', sub: why, color: '#6f6a9c', tip: why }], noChart: true, chartTitle: '', chartSub: '', max: '0', mid: '0', bars: [], note: x[0] === 'tw' ? 'Verbinde Twitch im Profil – dann zeigt bl0kz hier echte Zahlen.' : 'Für ' + (x[0] === 'yt' ? 'YouTube' : 'Kick') + ' gibt es noch keine echten Daten. Beispielwerte werden nicht mehr angezeigt.' };
}
statGet(pid) { const all = this.state.stats || {}; return all[pid || this.state.activePid] || { ev: [], names: {}, streams: [] }; }
statAdd(k, id, meta, val) { const pid = this.state.activePid; if (!pid || !k) return; const key = k + ':' + String(id || '');
this.setState((st) => { const all = Object.assign({}, st.stats || {}); const S = Object.assign({ ev: [], names: {}, streams: [] }, all[pid] || {}); const ev = S.ev.concat([[Date.now(), k, String(id || ''), +val || 0]]); if (ev.length > 150000) ev.splice(0, ev.length - 150000);
const names = meta ? Object.assign({}, S.names, { [key]: Object.assign({}, S.names[key] || {}, meta, { last: Date.now() }) }) : S.names; all[pid] = Object.assign({}, S, { ev: ev, names: names }); return { stats: all }; }); }
statStream(on) { const pid = this.state.activePid; if (!pid) return; this.setState((st) => { const all = Object.assign({}, st.stats || {}); const S = Object.assign({ ev: [], names: {}, streams: [] }, all[pid] || {}); const L = (S.streams || []).slice(); const last = L[L.length - 1];
if (on) { if (!last || last.e) L.push({ s: Date.now(), e: 0 }); } else if (last && !last.e) L[L.length - 1] = Object.assign({}, last, { e: Date.now() }); all[pid] = Object.assign({}, S, { streams: L.slice(-500) }); return { stats: all }; }); }
statWin(per) { const now = Date.now(); const S = this.statGet(); const L = S.streams || []; const T = (this.tw || {})[this.state.activePid]; const D = T ? (this.state.twDash || {})[T.user.id + '|stream'] : null;
if (per === 'stream') { const ls = L[L.length - 1]; if (ls) return { from: ls.s, to: ls.e || now, live: !ls.e, label: (ls.e ? 'Stream vom ' + new Date(ls.s).toLocaleDateString('de-DE') : 'Laufender Stream seit ' + new Date(ls.s).toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' })) + ' · ' + this.statDur((ls.e || now) - ls.s) };
if (D && D.live) { const f = new Date(D.live.since).getTime(); return { from: f, to: now, live: true, label: 'Laufender Stream · ' + this.statDur(now - f) }; }
if (D && D.vids && D.vids[0]) { const f = new Date(D.vids[0].date).getTime(); return { from: f, to: f + (D.vids[0].mins || 0) * 60000, label: 'Stream vom ' + new Date(f).toLocaleDateString('de-DE') + ' (laut Twitch)' }; }
return { from: now - 864e5, to: now, label: 'Letzte 24 Stunden – noch kein Stream aufgezeichnet' }; }
const d = { week: 7, month: 30, year: 365 }[per]; if (d) return { from: now - d * 864e5, to: now, label: { week: 'Letzte 7 Tage', month: 'Letzte 30 Tage', year: 'Letzte 365 Tage' }[per] };
const first = S.ev.length ? S.ev[0][0] : now; return { from: 0, to: now, label: 'Gesamt' + (S.ev.length ? ' · seit ' + new Date(first).toLocaleDateString('de-DE') : '') }; }
statDur(ms) { const m = Math.max(0, Math.round(ms / 60000)); return Math.floor(m / 60) + ' Std. ' + (m % 60) + ' Min.'; }
statCounts(k, from, to) { const o = {}; let sum = 0, val = 0; this.statGet().ev.forEach((e) => { if (e[1] !== k || e[0] < from || e[0] > to) return; o[e[2]] = (o[e[2]] || 0) + 1; sum++; val += e[3] || 0; }); return { by: o, sum: sum, val: val }; }
dashVals() {
const s = this.state; const per = s.dashPeriod || 'stream'; const fmt = (n) => Math.round(n).toLocaleString('de-DE'); const S = this.statGet(); const W = this.statWin(per); const now = Date.now();
const P = [['stream', 'Letzter Stream'], ['week', 'Letzte Woche'], ['month', 'Letzter Monat'], ['year', 'Letztes Jahr'], ['all', 'Gesamt']];
const T = (this.tw || {})[s.activePid];
const pr = s.profiles.find((x) => x.id === s.activePid) || {}; const showDC = (s.dashShow || {}).dc !== false;
const PL = [['tw', 'Twitch Stats', '#a970ff', pr.login || '']].filter((x) => pr[x[0]]);
const shown = (k) => (s.dashShow || {})[k] !== false; const flip = (k) => () => this.setState((st) => ({ dashShow: Object.assign({}, st.dashShow || {}, { [k]: !((st.dashShow || {})[k] !== false) }) }));
const chip = (k, name, col) => { const on = shown(k); return { name: name, on: on, off: !on, aria: on ? 'true' : 'false', toggle: flip(k), dot: col, border: on ? '#43356f' : '#2c2252', bg: on ? '#241c45' : 'transparent', color: on ? '#ffffff' : '#6f6a9c' }; };
const bAll = {}; (s.decks || []).forEach((d) => (d.slots || []).forEach((b) => { if (b) bAll[b.id] = { b: b, d: d }; }));
const cAll = {}; (s.cmdGroups || []).forEach((g) => (g.cmds || []).forEach((c) => { if (c.kind !== 'cat') cAll[c.id] = { c: c, g: g }; }));
const BC = this.statCounts('btn', W.from, W.to), CC = this.statCounts('cmd', W.from, W.to), RC = this.statCounts('rw', W.from, W.to);
const btns = Object.keys(BC.by).map((id) => { const cur = bAll[id]; const m = S.names['btn:' + id] || {}; return { id: id, n: BC.by[id], label: cur ? cur.b.label : (m.label || 'Gelöschter Button'), color: cur ? cur.b.color : '#5a5480', deck: cur ? cur.d : null, deckName: cur ? cur.d.name : (m.deck || '–'), deckId: cur ? cur.d.id : m.deckId, gone: !cur }; }).sort((a, b) => b.n - a.n);
const cmds = Object.keys(CC.by).map((id) => { const cur = cAll[id]; const m = S.names['cmd:' + id] || {}; return { id: id, n: CC.by[id], label: cur ? (cur.c.trigger || cur.c.cmdId) : (m.label || 'Gelöschter Command'), group: cur ? cur.g.name : (m.group || '–'), gone: !cur }; }).sort((a, b) => b.n - a.n);
const dk = {}; btns.forEach((x) => { const k = x.deckId || '?'; dk[k] = dk[k] || { n: 0, name: x.deckName, d: x.deck }; dk[k].n += x.n; if (x.deck) dk[k].d = x.deck; }); (s.decks || []).forEach((d) => { if (!dk[d.id]) dk[d.id] = { n: 0, name: d.name, d: d }; });
const decks = Object.keys(dk).map((k) => dk[k]).sort((a, b) => b.n - a.n);
const bMax = btns.length ? btns[0].n : 1, cMax = cmds.length ? cmds[0].n : 1, dMax = decks.length && decks[0].n ? decks[0].n : 1;
const RI = this.rewardInfo || {}; const rwById = {}; Object.keys(RI).forEach((t) => { rwById[RI[t].id] = Object.assign({ title: t }, RI[t]); });
const rIds = {}; Object.keys(RC.by).forEach((id) => { rIds[id] = 1; }); Object.keys(S.names).forEach((k) => { if (/^rw:/.test(k)) rIds[k.slice(3)] = 1; }); Object.keys(rwById).forEach((id) => { rIds[id] = 1; });
const rws = Object.keys(rIds).map((id) => { const live = rwById[id]; const m = S.names['rw:' + id] || {}; const st = live ? (live.enabled === false ? ['Deaktiviert', '#ffb86b'] : ['Aktiv', '#3ddc84']) : s.rewardsReal ? ['Gelöscht', '#ff6b86'] : ['', '']; const cost = live ? live.cost : m.cost || 0; const n = RC.by[id] || 0;
return { id: id, n: n, title: live ? live.title : (m.title || id), cost: cost, pts: n * (cost || 0), st: st }; }).sort((a, b) => b.n - a.n || a.title.localeCompare(b.title, 'de'));
const rsK = s.rwSort || 'n', rsD = s.rwDir === 'asc' ? 1 : -1; const rsF = { n: (x) => x.n, cost: (x) => x.cost || 0, pts: (x) => x.pts, name: (x) => x.title.toLowerCase() }[rsK] || ((x) => x.n); rws.sort((a, b) => { const A = rsF(a), B = rsF(b); const c = typeof A === 'string' ? A.localeCompare(B, 'de') : A - B; return c * rsD || a.title.localeCompare(b.title, 'de'); });
const rMax = Math.max(1, ...rws.map((x) => x.n)); const rPts = rws.reduce((a, x) => a + x.pts, 0);
const fol = this.statCounts('follow', W.from, W.to), raid = this.statCounts('raid', W.from, W.to), sub = this.statCounts('sub', W.from, W.to), bits = this.statCounts('bits', W.from, W.to);
const sIn = (S.streams || []).filter((x) => (x.e || now) >= W.from && x.s <= W.to); const hrs = sIn.reduce((a, x) => a + ((x.e || now) - x.s), 0) / 36e5; const span = (W.to - W.from) / 36e5;
let bars = []; const evIn = S.ev.filter((e) => (e[1] === 'btn' || e[1] === 'cmd') && e[0] >= W.from && e[0] <= W.to);
if (per === 'stream') { const step = (W.to - W.from) > 12 * 36e5 ? 36e5 : 18e5; const n = Math.max(1, Math.min(48, Math.ceil((W.to - W.from) / step))); bars = Array.from({ length: n }, (_, i) => { const a = W.from + i * step; return { label: new Date(a).toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' }), v: evIn.filter((e) => e[0] >= a && e[0] < a + step).length }; }); }
else if (per === 'week' || per === 'month') { const n = per === 'week' ? 7 : 30; const d0 = new Date(); d0.setHours(0, 0, 0, 0); bars = Array.from({ length: n }, (_, i) => { const a = d0.getTime() - (n - 1 - i) * 864e5; const dt = new Date(a); return { label: per === 'week' ? dt.toLocaleDateString('de-DE', { weekday: 'short' }) : String(dt.getDate()), day: dt.toLocaleDateString('de-DE'), v: evIn.filter((e) => e[0] >= a && e[0] < a + 864e5).length }; }); }
else { const first = per === 'all' && S.ev.length ? new Date(S.ev[0][0]) : new Date(now - 364 * 864e5); const m0 = new Date(first.getFullYear(), first.getMonth(), 1); const months = []; for (let d = new Date(m0); d.getTime() <= now && months.length < 36; d = new Date(d.getFullYear(), d.getMonth() + 1, 1)) months.push(new Date(d)); bars = months.map((d) => { const a = d.getTime(), b = new Date(d.getFullYear(), d.getMonth() + 1, 1).getTime(); return { label: d.toLocaleDateString('de-DE', { month: 'short' }), day: d.getFullYear(), v: evIn.filter((e) => e[0] >= a && e[0] < b).length }; }); }
const mx = Math.max(1, ...bars.map((x) => x.v)); const top = Math.max(10, Math.ceil(mx / 10) * 10);
const D = T ? (s.twDash || {})[T.user.id + '|' + per] : null; const tv = (D && D.vids) || [];
const streamsList = sIn.length ? sIn.slice(-50).reverse().map((x) => { const n = S.ev.filter((e) => (e[1] === 'btn' || e[1] === 'cmd') && e[0] >= x.s && e[0] <= (x.e || now)).length; const r = S.ev.filter((e) => e[1] === 'rw' && e[0] >= x.s && e[0] <= (x.e || now)).length; return { date: new Date(x.s).toLocaleDateString('de-DE', { day: '2-digit', month: '2-digit' }), title: x.title || (x.e ? 'Stream' : 'Läuft gerade'), game: x.game || new Date(x.s).toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' }) + ' Uhr', dur: this.statDur((x.e || now) - x.s), stats: fmt(n) + ' Auslösungen · ' + fmt(r) + ' Kanalpunkte' }; })
: tv.slice(0, per === 'stream' ? 1 : 50).map((v) => { const a = new Date(v.date).getTime(), b = a + (v.mins || 0) * 60000; const n = S.ev.filter((e) => (e[1] === 'btn' || e[1] === 'cmd') && e[0] >= a && e[0] <= b).length; return { date: new Date(a).toLocaleDateString('de-DE', { day: '2-digit', month: '2-digit' }), title: v.title || 'Stream', game: 'laut Twitch', dur: this.statDur((v.mins || 0) * 60000), stats: fmt(n) + ' Auslösungen' }; });
return {
dashCats: [chip('dc', 'Decks & Commands', '#8b7bff')].concat(PL.map((x) => chip(x[0], x[1], x[2]))), dashNoPlat: !PL.length, dashShowDC: showDC, dashNothing: !showDC && !PL.some((x) => shown(x[0])),
dashPlats: PL.filter((x) => shown(x[0])).map((x) => { const o = this.platStats(x, per, null, 0, null, fmt); o.hasChart = !o.noChart; return o; }),
dashPeriods: P.map((x) => ({ name: x[1], aria: x[0] === per ? 'true' : 'false', hlc: x[0] === per ? 'hlb' : '', bg: x[0] === per ? 'var(--hl,#ff0082)' : 'transparent', color: x[0] === per ? 'var(--qi,#ffffff)' : '#c9c4ef', pick: () => this.setState({ dashPeriod: x[0] }) })),
dashRange: W.label,
dashKpis: [
{ label: 'Button-Auslösungen', value: fmt(BC.sum), sub: span > 0.2 && per === 'stream' ? fmt(BC.sum / Math.max(0.5, span)) + ' pro Stunde' : btns.length + ' verschiedene Buttons' },
{ label: 'Command-Nutzungen', value: fmt(CC.sum), sub: cmds.length + ' verschiedene Commands' },
{ label: 'Kanalpunkte eingelöst', value: fmt(RC.sum), sub: fmt(RC.val) + ' Punkte ausgegeben' },
{ label: 'Neue Follower', value: fmt(fol.sum), sub: 'live mitgezählt' },
{ label: 'Raids erhalten', value: fmt(raid.sum), sub: 'mit ' + fmt(raid.val) + ' Zuschauern' },
{ label: 'Subs & Bits', value: fmt(sub.sum), sub: fmt(bits.val) + ' Bits' },
{ label: 'Streams', value: fmt(sIn.length), sub: sIn.length ? fmt(hrs) + ' Std. live' : 'werden ab jetzt aufgezeichnet' }],
dashChartTitle: per === 'stream' ? 'Auslösungen im Stream-Verlauf' : per === 'week' || per === 'month' ? 'Auslösungen pro Tag' : 'Auslösungen pro Monat',
dashChartSub: 'Buttons + Commands' + (per === 'stream' ? ' · pro ' + ((W.to - W.from) > 12 * 36e5 ? '60' : '30') + ' Minuten' : ''),
dashMax: String(top), dashMid: String(top / 2),
dashBars: bars.map((x, i) => ({ label: x.label, h: Math.max(x.v ? 3 : 1, (x.v / top) * 100) + '%', color: i === bars.length - 1 ? 'var(--hl,#ff0082)' : '#8b7bff', tip: (x.day ? x.day + ' ' : '') + x.label + ': ' + x.v + ' Auslösungen' })),
dashButtons: btns.map((x, i) => ({ rank: i + 1, name: x.label, deck: x.gone ? x.deckName + ' · gelöscht' : (x.deck.emoji || '') + ' ' + x.deckName, color: x.color, count: fmt(x.n), w: (x.n / bMax) * 100 + '%', tip: x.label + ' (' + x.deckName + '): ' + fmt(x.n) + '× ausgelöst' })),
dashCmds: cmds.map((x, i) => ({ rank: i + 1, name: x.label, deck: x.group + (x.gone ? ' · gelöscht' : ''), count: fmt(x.n), w: (x.n / cMax) * 100 + '%', tip: x.label + ': ' + fmt(x.n) + '× genutzt' })),
dashDecks: decks.map((x) => ({ emoji: x.d ? (x.d.emoji || '▦') : '🗑', name: x.name || 'Gelöschtes Deck', count: fmt(x.n), w: (x.n / dMax) * 100 + '%', pct: BC.sum ? Math.round((x.n / BC.sum) * 100) + ' %' : '0 %', tip: (x.name || 'Deck') + ': ' + fmt(x.n) + ' Auslösungen' })),
dashStreams: streamsList, dashHasStreams: streamsList.length > 0, dashNoStreams: !streamsList.length,
dashNoBtns: !btns.length, dashNoCmds: !cmds.length,
dashRewards: rws.map((x, i) => ({ rank: i + 1, name: x.title, cost: x.cost ? fmt(x.cost) + ' Punkte' : '', count: fmt(x.n), w: (x.n / rMax) * 100 + '%', st: x.st[0], stCol: x.st[1], hasSt: !!x.st[0], tip: x.title + ': ' + fmt(x.n) + '× eingelöst · ' + fmt(x.pts) + ' Punkte' })), rwSorts: [['n', 'Auslösungen'], ['cost', 'Kosten'], ['pts', 'Punkte gesamt'], ['name', 'Name']].map((o) => ({ name: o[1], aria: o[0] === rsK ? 'true' : 'false', hlc: o[0] === rsK ? 'hlb' : '', bg: o[0] === rsK ? 'var(--hl,#ff0082)' : 'transparent', color: o[0] === rsK ? 'var(--qi,#ffffff)' : '#c9c4ef', pick: () => this.setState({ rwSort: o[0] }) })), rwDirFlip: () => this.setState({ rwDir: rsD === 1 ? 'desc' : 'asc' }), rwDirLabel: rsD === 1 ? 'Aufsteigend' : 'Absteigend', rwDirTip: rsD === 1 ? 'Aufsteigend – klicken für absteigend' : 'Absteigend – klicken für aufsteigend', rwDirRot: rsD === 1 ? '180deg' : '0deg',
dashHasRewards: rws.length > 0, dashNoRewards: !rws.length,
dashRewardInfo: rws.length ? fmt(RC.sum) + '× eingelöst · ' + fmt(rPts) + ' Punkte' : ''
};
}
cloneDeep(obj, prefix) {
const map = {}; const c = JSON.parse(JSON.stringify(obj));
const walk = (o) => { if (Array.isArray(o)) { o.forEach(walk); return; } if (o && typeof o === 'object') { if (typeof o.id === 'string') { const n = prefix + (this.uid++); map[o.id] = n; o.id = n; } Object.keys(o).forEach((k) => { if (k !== 'id') walk(o[k]); }); } };
walk(c);
const fix = (o) => { if (Array.isArray(o)) { o.forEach(fix); return; } if (o && typeof o === 'object') { if (typeof o.parent === 'string' && map[o.parent]) o.parent = map[o.parent]; if (Array.isArray(o.waitIds)) o.waitIds = o.waitIds.map((x) => map[x] || x); Object.keys(o).forEach((k) => fix(o[k])); } };
fix(c); return c;
}
nextBtnId(taken) {
const used = {}; (taken || []).forEach((x) => { used[x] = true; });
(this.state.decks || []).forEach((d) => (d.slots || []).forEach((b) => { const m = b && b.opts && /^ID(\d+)$/i.exec(String(b.opts.btnId || '').trim()); if (m) used[+m[1]] = true; }));
let n = 1; while (used[n]) n++; return n;
}
copyName(name, list) { let n = name + ' (Kopie)'; let i = 2; while (list.some((x) => x.name === n)) { n = name + ' (Kopie ' + i + ')'; i++; } return n; }
dupDeck(d) { const c = this.cloneDeep(d, 'dk'); { const tk = []; (c.slots || []).forEach((b) => { if (!b) return; const n = this.nextBtnId(tk); tk.push(n); b.opts = Object.assign({}, b.opts, { btnId: 'ID' + n }); }); } c.name = this.copyName(d.name, this.state.decks); c.active = false; this.setState((st) => { const i = st.decks.findIndex((x) => x.id === d.id); const a = st.decks.slice(); a.splice(i + 1, 0, c); return { decks: a, menuId: null, deckId: c.id, btnId: null, view: 'decks', editorOpen: false }; }); this.notify('„' + c.name + '“ erstellt – deaktiviert, damit Trigger nicht doppelt auslösen'); }
dupCg(g) { const c = this.cloneDeep(g, 'cg'); c.name = this.copyName(g.name, this.state.cmdGroups); c.active = false; (c.cmds || []).forEach((m) => { if (m.cmdId) m.cmdId = m.cmdId + '_kopie'; }); this.setState((st) => { const i = st.cmdGroups.findIndex((x) => x.id === g.id); const a = st.cmdGroups.slice(); a.splice(i + 1, 0, c); return { cmdGroups: a, cgMenu: null, cgId: c.id, view: 'cmds' }; }); this.notify('„' + c.name + '“ erstellt – deaktiviert, damit Commands nicht doppelt reagieren'); }
deckLayout(d) { return JSON.stringify({ c: d.cols, r: d.rows, s: (d.slots || []).map((b) => (b ? [b.id, b.w || 1, b.h || 1, b.color] : 0)) }); }
deckBase(d) { this.savedD = this.savedD || {}; if (!this.savedD[d.id]) this.savedD[d.id] = JSON.stringify(d); return JSON.parse(this.savedD[d.id]); }
saveDeckNow(d) { this.savedD = this.savedD || {}; this.savedD[d.id] = JSON.stringify(d); this.setState({ deckSaveTick: Date.now() }); this.notify('„' + d.name + '“ gespeichert – Änderungen sind jetzt aktiv'); }
discardDeckNow(d) { const base = this.deckBase(d); const cur = {}; (d.slots || []).forEach((b) => { if (b) cur[b.id] = b; }); const slots = base.slots.map((b) => (b ? Object.assign({}, cur[b.id] || b, { w: b.w, h: b.h, color: b.color }) : b)); this.updateDeck(d.id, (x) => Object.assign({}, x, { cols: base.cols, rows: base.rows, slots: slots })); this.notify('Änderungen an „' + d.name + '“ verworfen'); }
syncSavedBtn(b) { this.savedD = this.savedD || {}; Object.keys(this.savedD).forEach((k) => { const d = JSON.parse(this.savedD[k]); let hit = false; d.slots = d.slots.map((x) => { if (x && x.id === b.id) { hit = true; return Object.assign({}, b, { w: x.w, h: x.h }); } return x; }); if (hit) this.savedD[k] = JSON.stringify(d); }); }
guard(next, stayDeck) {
const s = this.state; const d = this.deck();
if (s.editorOpen && s.btnId && d) { const b = d.slots.find((x) => x && x.id === s.btnId); if (b && s.editSnap && JSON.stringify(b) !== s.editSnap) { this.setState({ leave: { kind: 'btn', name: b.label, next: next, stayDeck: stayDeck } }); return; } }
const g = this.cg(); if (s.view === 'cmds' && g && this.cgDirty(g) && !(next && next.sameCg)) { this.setState({ leave: { kind: 'cg', name: g.name, next: next } }); return; }
if (!stayDeck && s.view === 'decks' && d && this.deckLayout(d) !== this.deckLayout(this.deckBase(d))) { this.setState({ leave: { kind: 'deck', name: d.name, next: next } }); return; }
next();
}
leaveResolve(mode) {
const L = this.state.leave; if (!L) return; const d = this.deck();
if (mode === 'cancel') { this.setState({ leave: null }); return; }
if (L.kind === 'btn') {
const b = d.slots.find((x) => x && x.id === this.state.btnId);
if (mode === 'save' && b) { this.syncSavedBtn(b); this.notify('„' + b.label + '“ gespeichert'); }
if (mode === 'discard' && b && this.state.editSnap) { const snap = JSON.parse(this.state.editSnap); this.updateBtnById(b.id, () => snap); this.notify('Änderungen an „' + b.label + '“ verworfen'); }
this.setState({ leave: null, editorOpen: false, editSnap: null, sel: [] });
setTimeout(() => this.guard(L.next, L.stayDeck), 0); return;
}
if (L.kind === 'cg') { const g = this.cg(); if (g) { if (mode === 'save') this.saveCgNow(g); else this.discardCgNow(g); } this.setState({ leave: null }); setTimeout(() => L.next(), 0); return; }
if (mode === 'save') this.saveDeckNow(d); else this.discardDeckNow(d);
this.setState({ leave: null }); setTimeout(() => L.next(), 0);
}
cgBase(g) { this.savedG = this.savedG || {}; if (!this.savedG[g.id]) this.savedG[g.id] = JSON.stringify(g.cmds); return this.savedG[g.id]; }
cgDirty(g) { return !!g && JSON.stringify(g.cmds) !== this.cgBase(g); }
saveCgNow(g) { this.savedG = this.savedG || {}; this.savedG[g.id] = JSON.stringify(g.cmds); this.setState({ cgSaveTick: Date.now() }); this.notify('„' + g.name + '“ gespeichert – Änderungen sind jetzt aktiv'); }
discardCgNow(g) { const base = JSON.parse(this.cgBase(g)); this.setCmds(g.id, () => base); this.notify('Änderungen an „' + g.name + '“ verworfen'); }
cmdSeg(a, id) { const i = a.findIndex((x) => x.id === id); if (i < 0) return [i, i]; if (a[i].kind !== 'cat') return [i, i + 1]; let e = i + 1; while (e < a.length && a[e].parent === id) e++; return [i, e]; }
cmdCanMove(a, id, dir) { const i = a.findIndex((x) => x.id === id); if (i < 0) return false; const c = a[i]; const sg = this.cmdSeg(a, id); if (dir < 0) return c.parent ? true : sg[0] > 0; return c.parent ? true : sg[1] < a.length; }
cmdMoveStep(g, id, dir) {
this.setCmds(g.id, (arr) => {
const a = arr.slice(); const i = a.findIndex((x) => x.id === id); if (i < 0) return arr; const c = a[i];
if (c.kind === 'cat') { const [s0, s1] = this.cmdSeg(a, id); const seg = a.slice(s0, s1); const rest = a.slice(0, s0).concat(a.slice(s1));
if (dir < 0) { if (s0 === 0) return arr; let p = s0 - 1; const pv = rest[p]; if (pv && pv.parent) p = rest.findIndex((x) => x.id === pv.parent); rest.splice(p, 0, ...seg); return rest; }
if (s1 >= a.length) return arr; const nx = rest[s0]; const ns = nx.kind === 'cat' ? this.cmdSeg(rest, nx.id) : [s0, s0 + 1]; rest.splice(ns[1], 0, ...seg); return rest; }
const me = Object.assign({}, c); a.splice(i, 1);
if (c.parent) { const sib = a.map((x, k) => [x, k]).filter((p) => p[0].parent === c.parent); const pos = sib.findIndex((p) => p[1] >= i);
if (dir < 0) { const prev = sib.filter((p) => p[1] < i); if (prev.length) { a.splice(prev[prev.length - 1][1], 0, me); return a; } const ci = a.findIndex((x) => x.id === c.parent); me.parent = null; a.splice(ci, 0, me); return a; }
const next = sib.filter((p) => p[1] >= i); if (next.length) { a.splice(next[0][1] + 1, 0, me); return a; } const se = this.cmdSeg(a, c.parent); me.parent = null; a.splice(se[1], 0, me); return a; }
if (dir < 0) { if (i === 0) return arr; const pv = a[i - 1]; if (pv.kind === 'cat' || pv.parent) { me.parent = pv.kind === 'cat' ? pv.id : pv.parent; a.splice(i, 0, me); return a; } a.splice(i - 1, 0, me); return a; }
if (i >= a.length) return arr; const nx = a[i]; if (nx.kind === 'cat') { me.parent = nx.id; a.splice(i + 1, 0, me); return a; } a.splice(i + 1, 0, me); return a;
});
this.flashCmd(id);
}
cmdDrop(g, srcId, t) {
this.setCmds(g.id, (arr) => {
const src = arr.find((x) => x.id === srcId); if (!src) return arr;
const [s0, s1] = this.cmdSeg(arr, srcId); const seg = arr.slice(s0, s1).map((x) => Object.assign({}, x)); const a = arr.slice(0, s0).concat(arr.slice(s1));
const isCat = src.kind === 'cat';
const unitStart = (id) => { const x = a.find((y) => y.id === id); return x && x.parent ? a.findIndex((y) => y.id === x.parent) : a.findIndex((y) => y.id === id); };
const unitEnd = (id) => { const x = a.find((y) => y.id === id); const top = x && x.parent ? x.parent : id; return this.cmdSeg(a, top)[1]; };
let at = a.length; let parent = null;
if (t.listEnd) { at = a.length; }
else if (t.end) { if (isCat) at = this.cmdSeg(a, t.end)[1]; else { at = this.cmdSeg(a, t.end)[1]; parent = t.end; } }
else if (t.cat) { if (t.cat === srcId) return arr; if (isCat) at = a.findIndex((x) => x.id === t.cat); else { at = a.findIndex((x) => x.id === t.cat) + 1; parent = t.cat; } }
else if (t.on) { if (t.on === srcId || seg.some((x) => x.id === t.on)) return arr; const tg = a.find((x) => x.id === t.on); if (!tg) return arr;
if (isCat) at = t.pos === 'after' ? unitEnd(t.on) : unitStart(t.on); else { const ti = a.findIndex((x) => x.id === t.on); at = t.pos === 'after' ? ti + 1 : ti; parent = tg.parent || null; } }
if (at < 0) at = a.length;
if (!isCat) seg[0].parent = parent;
a.splice(at, 0, ...seg); return a;
});
this.flashCmd(srcId);
}
cmdAddAt(g, ref, where) { const n = this.mkCmd('!neu'); let id = n.id;
this.setCmds(g.id, (arr) => { const a = arr.slice(); if (where === 'inside') { n.parent = ref.id; a.splice(this.cmdSeg(a, ref.id)[1], 0, n); return a; } const i = a.findIndex((x) => x.id === ref.id); n.parent = ref.parent || null; a.splice(i + 1, 0, n); return a; });
this.setState({ cmdOpen: null }); this.flashCmd(id); }
cmdAddCat(g, ref, where) { const k = { id: 'cc' + (this.uid++), kind: 'cat', title: 'Neue Kategorie', color: '#7fd1ff', collapsed: false, active: true };
this.setCmds(g.id, (arr) => { const a = arr.slice(); const at = where === 'before' ? a.findIndex((x) => x.id === (ref.parent || ref.id)) : ref.parent ? this.cmdSeg(a, ref.parent)[1] : a.findIndex((x) => x.id === ref.id) + 1; a.splice(Math.max(0, at), 0, k); return a; }); this.flashCmd(k.id); }
cmdPasteAt(g, ref, where, clip) { const cl = clip || this.state.cmdClip; if (!cl) return; const n = this.mkCmd(cl.trigger, { response: cl.response, loc: cl.loc, permTab: cl.permTab, groups: Object.assign({}, cl.groups), users: (cl.users || []).map((u) => Object.assign({}, u)), opts: Object.assign({}, cl.opts), gcd: cl.gcd, ucd: cl.ucd, src: Object.assign({}, cl.src), delay: cl.delay });
this.setCmds(g.id, (arr) => { const a = arr.slice(); const i = a.findIndex((x) => x.id === ref.id); n.parent = ref.parent || null; a.splice(where === 'after' ? i + 1 : i, 0, n); return a; }); this.flashCmd(n.id); this.notify(cl.trigger + ' eingefügt'); }
colorChoices(cur, set) { this.SW = this.SW || ['#8b7bff', '#4f8cff', '#ff5c93', '#2fcf96', '#ff9a3d', '#e3c84a']; return [''].concat(this.SW).map((col) => ({ name: col ? 'Farbe ' + col : 'Keine Farbe', swatch: col || '#241c45', mark: col ? '' : '∅', border: (cur || '') === col ? '#ffffff' : (col ? 'transparent' : '#43356f'), pick: () => set(col) })); }
async obsCountFilters(id) {
const c = this.obsW && this.obsW[id]; if (!c || !c.ok) return; const L = this.state.obsLive[id] || {};
const names = {}; (L.scenes || []).forEach((sc) => sc.items.forEach((it) => { names[it.name] = 1; })); (L.inputs || []).forEach((x) => { names[x.name] = 1; });
const list = Object.keys(names); const counts = {}; this.fcRun = (this.fcRun || 0) + 1; const run = this.fcRun; this.obsSet(id, { fCounting: true });
for (let i = 0; i < list.length; i += 25) { if (run !== this.fcRun || this.obsW[id] !== c) return; await Promise.all(list.slice(i, i + 25).map((n) => c.req('GetSourceFilterList', { sourceName: n }).then((r) => { counts[n] = (r.filters || []).length; }).catch(() => { counts[n] = 0; }))); }
this.obsSet(id, { fCounts: counts, fCounting: false });
}
obsFixCount(id, src, n) { this.setState((st) => { const L = st.obsLive[id]; if (!L || !L.fCounts) return {}; return { obsLive: Object.assign({}, st.obsLive, { [id]: Object.assign({}, L, { fCounts: Object.assign({}, L.fCounts, { [src]: n }) }) }) }; }); }
liveLoad(key, fn) { this._ll = this._ll || {}; if (this._ll[key] && Date.now() - this._ll[key] < 15000) return; this._ll[key] = Date.now(); setTimeout(fn, 0); }
obsLoadFsKeys(cid, src, fname) { const h = this.obsW && this.obsW[cid]; if (!h || !h.ok) return; const key = cid + '|' + src + '|' + fname; const put = (ks) => this.setState((st) => ({ obsFsKeys: Object.assign({}, st.obsFsKeys || {}, { [key]: ks }) }));
h.req('GetSourceFilter', { sourceName: src, filterName: fname }).then((r) => { const cur = Object.keys(r.filterSettings || {}); return h.req('GetSourceFilterDefaultSettings', { filterKind: r.filterKind }).then((d) => Object.keys(d.defaultFilterSettings || {}).concat(cur)).catch(() => cur); }).then((ks) => { const seen = {}; put(ks.filter((k) => !seen[k] && (seen[k] = 1)).sort()); }).catch(() => put([])); }
obsLoadFilters(cid, src) { const h = this.obsW && this.obsW[cid]; const key = cid + '|' + src; const put = (v) => this.setState((st) => ({ obsFilters: Object.assign({}, st.obsFilters || {}, { [key]: v }) }));
if (!h || !h.ok) { put({ list: [], err: 'Nicht mit OBS verbunden.' }); return; }
h.req('GetSourceFilterList', { sourceName: src }).then((r) => { this.obsFixCount(cid, src, (r.filters || []).length); return r; }).then((r) => put({ list: (r.filters || []).map((f) => ({ name: f.filterName, on: f.filterEnabled, kind: f.filterKind || '' })) })).catch((e) => put({ list: [], err: 'Fehler: ' + e.message })); }
twOpen(pid, kind) { let cid = ''; try { cid = localStorage.getItem('twClientId') || ''; } catch (e) {} this.setState({ twDlg: { pid: pid, kind: kind === 'bot' ? 'bot' : 'tw', step: 'start', clientId: cid || this.TW_CLIENT_ID, err: '', showCid: false } }); setTimeout(() => this.twStart(), 0); }
twSet(patch) { this.setState((st) => ({ twDlg: st.twDlg ? Object.assign({}, st.twDlg, patch) : null })); }
twClose() { clearTimeout(this.twPoll); this.twRun = (this.twRun || 0) + 1; this.setState({ twDlg: null }); }
async twStart() {
const D = this.state.twDlg; if (!D) return; const cid = (D.clientId || '').trim();
if (!cid) { this.twSet({ err: 'Bitte zuerst die Client-ID eintragen.', showCid: true }); return; }
try { localStorage.setItem('twClientId', cid); } catch (e) {}
const TW_BOT_SCOPES = 'channel:bot channel:moderate chat:edit chat:read user:bot user:read:chat user:write:chat user:edit moderation:read bits:read channel:read:charity moderator:read:chatters channel:read:goals channel:read:editors user:read:email user:read:follows user:edit:follows moderator:read:followers analytics:read:games channel:read:hype_train user:read:moderated_channels channel:read:stream_key channel:read:subscriptions user:read:subscriptions channel:manage:ads channel:read:ads channel:edit:commercial moderator:manage:announcements moderator:manage:automod moderator:read:automod_settings moderator:manage:automod_settings moderator:manage:banned_users moderator:manage:blocked_terms user:manage:blocked_users channel:manage:broadcast user:read:broadcast channel:manage:redemptions user:manage:chat_color moderator:manage:chat_messages moderator:manage:chat_settings analytics:read:extensions channel:manage:guest_star moderator:manage:guest_star channel:manage:moderators moderator:read:moderators channel:manage:polls channel:manage:predictions channel:manage:raids moderator:manage:shield_mode moderator:manage:shoutouts channel:manage:schedule channel:manage:videos clips:edit channel:read:vips channel:manage:vips moderator:read:vips whispers:read whispers:edit user:manage:whispers moderator:read:unban_requests moderator:manage:unban_requests user:read:emotes moderator:manage:warnings channel:manage:clips moderator:manage:suspicious_users user:read:whispers';
const scopesMain = 'channel:bot channel:moderate chat:edit chat:read user:bot user:read:chat user:write:chat user:edit moderation:read bits:read channel:read:charity moderator:read:chatters channel:read:goals channel:read:editors user:read:email user:read:follows user:edit:follows moderator:read:followers analytics:read:games channel:read:hype_train user:read:moderated_channels channel:read:stream_key channel:read:subscriptions user:read:subscriptions channel:manage:ads channel:read:ads channel:edit:commercial moderator:manage:announcements moderator:manage:automod moderator:read:automod_settings moderator:manage:automod_settings moderator:manage:banned_users moderator:manage:blocked_terms user:manage:blocked_users channel:manage:broadcast user:read:broadcast channel:manage:redemptions user:manage:chat_color moderator:manage:chat_messages moderator:manage:chat_settings analytics:read:extensions channel:manage:guest_star moderator:manage:guest_star channel:manage:moderators moderator:read:moderators channel:manage:polls channel:manage:predictions channel:manage:raids moderator:manage:shield_mode moderator:manage:shoutouts channel:manage:schedule channel:manage:videos clips:edit channel:read:vips channel:manage:vips moderator:read:vips whispers:read whispers:edit user:manage:whispers moderator:read:unban_requests moderator:manage:unban_requests user:read:emotes moderator:manage:warnings channel:manage:clips moderator:manage:suspicious_users channel:read:redemptions moderator:read:blocked_terms moderator:read:chat_settings channel:read:polls channel:read:predictions';
const scopes = D.kind === 'bot' ? TW_BOT_SCOPES : scopesMain;
this.twSet({ step: 'wait', err: '' }); const run = this.twRun = (this.twRun || 0) + 1;
let d;
try { const res = await fetch('https://id.twitch.tv/oauth2/device', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams({ client_id: cid, scopes: scopes }) }); d = await res.json(); if (!res.ok) throw new Error(d.message || ('HTTP ' + res.status)); }
catch (e) { this.twSet({ step: 'start', showCid: true, err: 'Twitch hat den Code nicht ausgegeben: ' + e.message + '. Prüfe die Client-ID und ob die App bei Twitch als „Öffentlich“ (Public) angelegt ist. Falls „Failed to fetch“ dasteht, blockiert die Artifact-Seite die Verbindung.' }); return; }
this.twSet({ step: 'code', userCode: d.user_code, url: d.verification_uri || 'https://www.twitch.tv/activate' });
const iv = Math.max(2, d.interval || 5) * 1000; const until = Date.now() + (d.expires_in || 1800) * 1000;
const poll = async () => {
if (run !== this.twRun) return;
if (Date.now() > until) { this.twSet({ step: 'start', err: 'Der Code ist abgelaufen. Bitte neu anfordern.' }); return; }
try {
const res = await fetch('https://id.twitch.tv/oauth2/token', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams({ client_id: cid, scopes: scopes, device_code: d.device_code, grant_type: 'urn:ietf:params:oauth:grant-type:device_code' }) });
const t = await res.json();
if (!res.ok) { if (/pending/i.test(t.message || '')) { this.twPoll = setTimeout(poll, iv); return; } throw new Error(t.message || ('HTTP ' + res.status)); }
const u = await fetch('https://api.twitch.tv/helix/users', { headers: { 'Authorization': 'Bearer ' + t.access_token, 'Client-Id': cid } }).then((x) => x.json());
const me = (u.data || [])[0] || {};
if (D.kind === 'bot') { this.twBot = this.twBot || {}; this.twBot[D.pid] = { token: t.access_token, refresh: t.refresh_token, clientId: cid, user: me, exp: Date.now() + (t.expires_in || 14400) * 1000 }; this.updProfile(D.pid, { bot: true, botLogin: me.login || '', botName: me.display_name || '' }); this.twSet({ step: 'done', user: me.display_name || me.login || '' }); this.twKeep(D.pid, 'bot'); if (this._twErr) delete this._twErr['bot' + D.pid]; fetch('https://id.twitch.tv/oauth2/validate', { headers: { 'Authorization': 'OAuth ' + t.access_token } }).then((r) => r.json()).then((j) => { if (this.twBot[D.pid] && j.scopes) { this.twBot[D.pid].scopes = j.scopes; this.setState({ twTick: Date.now() }); } }).catch(() => {}); this.log('Twitch', 'Bot-Konto verbunden: ' + (me.display_name || me.login)); return; }
this.tw = this.tw || {}; this.tw[D.pid] = { token: t.access_token, refresh: t.refresh_token, clientId: cid, user: me, exp: Date.now() + (t.expires_in || 14400) * 1000 }; this.twKeep(D.pid, 'tw'); setTimeout(() => { if (this.state.activePid === D.pid) { this.twLoadRewards(true); this.twTopCats(); } }, 500);
this.setState((st) => ({ profiles: st.profiles.map((pp) => (pp.id === D.pid ? Object.assign({}, pp, { tw: true, login: me.login || pp.login, twName: me.display_name || '', avatar: me.profile_image_url || pp.avatar }) : pp)) }));
this.twSet({ step: 'done', user: me.display_name || me.login || '' });
if (D.pid === this.state.activePid) { this.twChatStart(D.pid); this.twPollViewers(D.pid); }
fetch('https://id.twitch.tv/oauth2/validate', { headers: { 'Authorization': 'OAuth ' + t.access_token } }).then((x) => x.json()).then((j) => { this.tw[D.pid].scopes = j.scopes || []; this.tw[D.pid].want = scopes.split(' ').length; this.setState({ twTick: Date.now() }); }).catch(() => {});
this.log('Twitch', 'Echt verbunden als ' + (me.display_name || me.login));
} catch (e) { this.twSet({ step: 'start', err: 'Anmeldung fehlgeschlagen: ' + e.message }); }
};
this.twPoll = setTimeout(poll, iv);
}
bootConnect() {
const s = this.state; this._bootAt = Date.now();
if (/^(stabil|beta)$/i.test((s.val || {}).channel || '')) this.setState((st) => ({ val: Object.assign({}, st.val, { channel: 'Testbuilds' }) }));
// gespeicherter „Verbunden“-Zustand ist nach dem Start nicht echt → zurücksetzen und neu verbinden
this.setState((st) => ({ obsConns: (st.obsConns || []).map((o) => (o.connected ? Object.assign({}, o, { connected: false }) : o)) }));
setTimeout(() => { if ((this.state.tg || {}).obsAuto === false) return; (this.state.obsConns || []).forEach((o) => { if (o.auto) { try { this.obsConnect(o); } catch (e) { this.dbg('OBS', 'Automatisch verbinden fehlgeschlagen', e.message); } } }); }, 50);
if (this.scanAudio && typeof navigator !== 'undefined' && navigator.mediaDevices) this.scanAudio(true);
}
async clLoad() { try { const res = await fetch('https://api.github.com/repos/sl1kz/bl0kz/releases?per_page=40', { headers: { 'Accept': 'application/vnd.github+json' } }); if (!res.ok) throw new Error(res.status === 404 ? 'Das GitHub-Repository ist privat – neuere Changelogs gibt es erst, wenn es öffentlich ist' : 'GitHub antwortet nicht (' + res.status + ')'); const L = await res.json();
const list = (L || []).map((r) => { const m = /^build-(\d+)$/.exec(r.tag_name || ''); if (!m || r.draft) return null; const items = String(r.body || '').split(/\r?\n/).map((x) => x.replace(/^\s*[-*]\s+/, '').trim()).filter((x) => x && !/^#|^Automatischer Build|^Download/i.test(x)); return { build: Number(m[1]), title: 'Build ' + m[1] + (r.prerelease ? '' : ' (Release)'), date: r.published_at ? new Date(r.published_at).toLocaleDateString('de-DE') : '', items: items }; }).filter(Boolean);
this.setState({ clGit: list, clGitErr: '' }); this.notify(list.length + ' Versionen von GitHub geladen'); } catch (e) { this.setState({ clGitErr: e.message }); this.notify(e.message); } }
async updCheck(manual) { if (this.state.updChecking) return; this.setState({ updChecking: true });
try { const res = await fetch('https://api.github.com/repos/sl1kz/bl0kz/releases?per_page=10', { headers: { 'Accept': 'application/vnd.github+json' } }); if (!res.ok) throw new Error(res.status === 404 ? 'Das GitHub-Repository ist privat – Updates gehen erst, wenn es öffentlich ist' : 'GitHub antwortet nicht (' + res.status + ')'); const L = await res.json();
const cur = Number((typeof window !== 'undefined' && window.BL0KZ_BUILD) || 0); let best = null;
const relOnly = /^(releases|stabil)/i.test(this.state.val.channel || ''); (L || []).forEach((r) => { const m = /^build-(\d+)$/.exec(r.tag_name || ''); if (!m || r.draft || (relOnly && r.prerelease)) return; const n = Number(m[1]); if (!best || n > best.build) { const exe = (r.assets || []).find((a) => /setup\.exe$/i.test(a.name)); best = { build: n, page: r.html_url, exe: exe ? exe.browser_download_url : '', at: r.published_at }; } });
if (best && cur && best.build > cur) { this.setState({ updChecking: false, updChecked: true, updateAvailable: best }); this.log('System', 'Update verfügbar: Build ' + best.build); if (!manual && !this._autoUpdTried && (this.state.tg || {}).autoUpdate && Date.now() - (this._bootAt || 0) < 60000) { this._autoUpdTried = true; this.log('System', 'Update wird automatisch installiert (Einstellung „Updates automatisch installieren“)'); this.updRun(best); } if (manual) this.notify('Build ' + best.build + ' ist verfügbar'); }
else { this.setState({ updChecking: false, updChecked: true, updateAvailable: false }); if (manual) this.notify(!cur ? 'Im Entwurf gibt es keine Build-Nummer – die Prüfung funktioniert in der App' : !best && relOnly ? 'Noch keine fertigen Releases – unter Update-Kanal „Testbuilds“ wählen, um neue Testversionen zu bekommen' : 'Du hast die neueste Version'); } }
catch (e) { this.setState({ updChecking: false }); if (manual) this.notify('Update-Prüfung fehlgeschlagen: ' + e.message); this.dbg('System', 'Update-Prüfung fehlgeschlagen', e.message); } }
updInstall() { const U = this.state.updateAvailable; if (U) this.updRun(U); }
async updLoadList() { try { const res = await fetch('https://api.github.com/repos/sl1kz/bl0kz/releases?per_page=40', { headers: { 'Accept': 'application/vnd.github+json' } }); if (!res.ok) throw new Error(res.status === 404 ? 'Das GitHub-Repository ist privat – Versionen gibt es erst, wenn es öffentlich ist' : 'GitHub antwortet nicht (' + res.status + ')'); const L = await res.json(); const relOnly = /^(releases|stabil)/i.test(this.state.val.channel || ''); const cur = String((typeof window !== 'undefined' && window.BL0KZ_BUILD) || '');
const list = (L || []).map((r) => { const m = /^build-(\d+)$/.exec(r.tag_name || ''); if (!m || r.draft || (relOnly && r.prerelease)) return null; const exe = (r.assets || []).find((a) => /setup\.exe$/i.test(a.name)); if (!exe) return null; const d = r.published_at ? new Date(r.published_at) : null; return { build: Number(m[1]), exe: exe.browser_download_url, page: r.html_url, label: 'Build ' + m[1] + (d ? ' · ' + d.toLocaleDateString('de-DE') + ' ' + d.toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' }) : '') + (m[1] === cur ? ' (installiert)' : '') }; }).filter(Boolean).sort((a, b) => b.build - a.build);
this.setState((st) => ({ updList: list, val: Object.assign({}, st.val, { updPick: (list.find((x) => !/installiert/.test(x.label)) || list[0] || {}).label || '' }) })); this.notify(list.length + ' Versionen gefunden'); } catch (e) { this.notify('Versionen konnten nicht geladen werden: ' + e.message); } }
async updRun(U) { const TA = (typeof window !== 'undefined') && window.__TAURI__; if (!U) return;
if (!(TA && TA.core && TA.event && U.exe)) { this.openUrl(U.exe || U.page); this.notify('Download startet im Browser – danach die Datei öffnen, um zu installieren'); return; }
if (this.state.updDl && (this.state.updDl.st === 'load' || this.state.updDl.st === 'install')) return;
this.setState({ updDl: { st: 'load', build: U.build, done: 0, total: 0 } });
try { if (this._updUn) this._updUn(); } catch (e) {}
this._updUn = await TA.event.listen('update-progress', (ev) => { const p = ev.payload || {};
if (p.error) { this.setState({ updDl: { st: 'err', build: U.build, err: p.error } }); this.log('System', 'Update fehlgeschlagen: ' + p.error); return; }
if (p.finished) { this.setState({ updDl: { st: 'install', build: U.build, done: 1, total: 1 } }); this.log('System', 'Build ' + U.build + ' geladen – Installation startet'); setTimeout(async () => { try { if (window.bl0kz && window.bl0kz.save) await window.bl0kz.save(); } catch (e) {} TA.core.invoke('update_install', { file: p.file }).catch((e) => this.setState({ updDl: { st: 'err', build: U.build, err: String(e) } })); }, 1200); return; }
this.setState({ updDl: { st: 'load', build: U.build, done: p.done || 0, total: p.total || 0 } }); });
try { await TA.core.invoke('update_download', { url: U.exe }); this.log('System', 'Update Build ' + U.build + ' wird geladen'); } catch (e) { this.setState({ updDl: { st: 'err', build: U.build, err: String(e) } }); } }
twKeep(pid, kind) { const M = kind === 'bot' ? (this.twBot || {}) : (this.tw || {}); const T = M[pid]; this._twKT = this._twKT || {}; clearTimeout(this._twKT[kind + pid]); if (!T || !T.refresh) return; const ms = Math.max(30000, (T.exp || Date.now()) - Date.now() - 300000); this._twKT[kind + pid] = setTimeout(() => this.twRefresh(pid, kind), Math.min(ms, 2000000000)); }
async twRefresh(pid, kind) { const M = kind === 'bot' ? (this.twBot = this.twBot || {}) : (this.tw = this.tw || {}); const T = M[pid]; if (!T || !T.refresh) return false; const who = kind === 'bot' ? 'Bot-Konto' : 'Twitch-Anmeldung';
try { const res = await fetch('https://id.twitch.tv/oauth2/token', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams({ client_id: T.clientId, grant_type: 'refresh_token', refresh_token: T.refresh }) }); const j = await res.json().catch(() => ({}));
if (!res.ok) { if (res.status === 400 || res.status === 401) { this._twErr = this._twErr || {}; this._twErr[kind + pid] = 'abgelaufen, bitte neu verbinden'; this.log('Twitch', who + ' abgelaufen – bitte unter Profile und Accounts neu verbinden (' + (j.message || res.status) + ')'); this.setState({ twTick: Date.now() }); return false; } throw new Error(j.message || ('HTTP ' + res.status)); }
T.token = j.access_token; if (j.refresh_token) T.refresh = j.refresh_token; T.exp = Date.now() + (j.expires_in || 14400) * 1000; if (j.scope) T.scopes = j.scope; if (this._twErr) delete this._twErr[kind + pid]; this.setState({ twTick: Date.now() }); this.dbg('Twitch', who + ' erneuert'); this.twKeep(pid, kind); return true; }
catch (e) { this.dbg('Twitch', who + ' konnte nicht erneuert werden, neuer Versuch in 2 Minuten', e.message); this._twKT = this._twKT || {}; clearTimeout(this._twKT[kind + pid]); this._twKT[kind + pid] = setTimeout(() => this.twRefresh(pid, kind), 120000); return false; } }
async twActivate(pid) { this.twChatStop(); if (!pid) return;
setTimeout(() => { if (this.state.activePid !== pid) return; const v = this.state.val || {}; }, 400);
for (const kind of ['tw', 'bot']) { const X = (kind === 'bot' ? (this.twBot || {}) : (this.tw || {}))[pid]; if (!X) continue; let ok = true;
try { const r = await fetch('https://id.twitch.tv/oauth2/validate', { headers: { 'Authorization': 'OAuth ' + X.token } }); if (r.ok) { const j = await r.json(); X.exp = Date.now() + (j.expires_in || 0) * 1000; if (j.scopes) X.scopes = j.scopes; this._twErr = this._twErr || {}; delete this._twErr[kind + pid]; } else if (r.status === 401) ok = await this.twRefresh(pid, kind); } catch (e) { /* offline – Erneuerung später */ }
if (ok) this.twKeep(pid, kind); }
if (!(this.tw || {})[pid] || pid !== this.state.activePid) return;
this.log('Twitch', 'Verbunden als ' + ((this.tw[pid].user || {}).display_name || (this.tw[pid].user || {}).login || '?') + ' (gespeicherte Anmeldung)' + ((this.twBot || {})[pid] ? ' · Bot: ' + ((this.twBot[pid].user || {}).login || '?') : ''));
this.twChatStart(pid); this.twPollViewers(pid); this.twLoadRewards(true); this.twTopCats(); this.setState({ twTick: Date.now() }); }
twChatAs(pid) { const T = (this.tw || {})[pid]; const pr = (this.state.profiles || []).find((p) => p.id === pid) || {}; const B = (this.twBot || {})[pid]; return (pr.botChat && B && B.user && B.user.id) ? B : T; }
openUrl(u) { u = String(u || '').trim(); if (!/^https?:\/\//i.test(u)) return; const TA = (typeof window !== 'undefined') && window.__TAURI__; if (TA && TA.core) { TA.core.invoke('plugin:opener|open_url', { url: u }).catch((e) => { this.notify('Link konnte nicht geöffnet werden: ' + e); }); return; } try { window.open(u, '_blank', 'noopener'); } catch (e) {} }
async twSend(msg) {
const T = (this.tw || {})[this.state.activePid];
if (!T || !T.user || !T.user.id) { this.log('Twitch', 'Nachricht nicht gesendet – Twitch ist nicht verbunden (Einstellungen › Profile und Accounts)'); this.notify('Twitch ist nicht verbunden'); return; }
if (!msg.trim()) { this.log('Twitch', 'Leere Nachricht – nichts gesendet'); return; }
try {
const S = this.twChatAs(this.state.activePid) || T;
const res = await this.dfetch('Twitch', 'https://api.twitch.tv/helix/chat/messages', { method: 'POST', headers: { 'Authorization': 'Bearer ' + S.token, 'Client-Id': S.clientId, 'Content-Type': 'application/json' }, body: JSON.stringify({ broadcaster_id: T.user.id, sender_id: S.user.id, message: msg.slice(0, 500) }) });
const j = await res.json().catch(() => ({}));
if (!res.ok) throw new Error(j.message || ('HTTP ' + res.status));
const d = (j.data || [])[0] || {};
if (d.is_sent === false) throw new Error((d.drop_reason && d.drop_reason.message) || 'Von Twitch verworfen');
this.log('Twitch', 'Im Chat gesendet' + (S !== T ? ' (als ' + (S.user.display_name || S.user.login) + ')' : '') + ': ' + msg);
} catch (e) { this.log('Twitch', 'Senden fehlgeschlagen: ' + e.message); this.notify('Twitch: ' + e.message); }
}
async twTopCats() { const T = (this.tw || {})[this.state.activePid]; if (!T) return; this.setState((st) => ({ topCats: Object.assign({}, st.topCats || {}, { status: 'loading' }) }));
try { const H = this.twHelper(T); const g = await H.get('/games/top', { first: '20' }); const list = [];
for (const x of (g.data || []).slice(0, 20)) { let v = 0, more = false; try { const r = await H.get('/streams', { game_id: x.id, first: '100' }); (r.data || []).forEach((st) => { v += st.viewer_count || 0; }); more = !!(r.pagination && r.pagination.cursor); } catch (e) { /* weiter */ } list.push({ name: x.name, img: String(x.box_art_url || '').replace('{width}', '285').replace('{height}', '380'), viewers: v, more: more }); }
this.setState({ topCats: { status: 'ok', list: list, at: Date.now() } }); this.log('Twitch', 'Top-Kategorien geladen'); }
catch (e) { this.setState({ topCats: { status: 'err', msg: 'Top-Kategorien konnten nicht geladen werden: ' + (e && e.message || e), list: [], at: 0 } }); } }
rwmDraft(x) { const M = x.max_per_stream_setting || {}, U = x.max_per_user_per_stream_setting || {}, G = x.global_cooldown_setting || {}; return { title: x.title || '', cost: String(x.cost || 100), prompt: x.prompt || '', color: String(x.background_color || '#9147FF').toLowerCase(), on: x.is_enabled !== false, paused: !!x.is_paused, input: !!x.is_user_input_required, skip: !!x.should_redemptions_skip_request_queue, maxOn: !!M.is_enabled, max: String(M.max_per_stream || 1), userOn: !!U.is_enabled, user: String(U.max_per_user_per_stream || 1), cdOn: !!G.is_enabled, cd: String(G.global_cooldown_seconds || 60) }; }
rwmBody(d, isNew) { const n = (v, f) => Math.max(1, parseInt(v, 10) || f); const b = { title: String(d.title).trim().slice(0, 45), cost: n(d.cost, 1), prompt: String(d.prompt || '').slice(0, 200), background_color: /^#[0-9a-f]{6}$/i.test(d.color) ? d.color.toUpperCase() : '#9147FF', is_enabled: !!d.on, is_user_input_required: !!d.input, should_redemptions_skip_request_queue: !!d.skip, is_max_per_stream_enabled: !!d.maxOn, max_per_stream: n(d.max, 1), is_max_per_user_per_stream_enabled: !!d.userOn, max_per_user_per_stream: n(d.user, 1), is_global_cooldown_enabled: !!d.cdOn, global_cooldown_seconds: n(d.cd, 1) }; if (!isNew) b.is_paused = !!d.paused; if (!b.is_max_per_stream_enabled) delete b.max_per_stream; if (!b.is_max_per_user_per_stream_enabled) delete b.max_per_user_per_stream; if (!b.is_global_cooldown_enabled) delete b.global_cooldown_seconds; return b; }
rwmSet(o) { this.setState((st) => ({ rwm: Object.assign({}, st.rwm, o) })); }
rwmErrText(e) { const m = String((e && e.message) || e); return /403|affiliate|partner/i.test(m) && !/manag/i.test(m) ? 'Kanalpunkte gibt es nur für Twitch-Affiliates und -Partner.' : /401|scope|missing/i.test(m) ? 'Dem Twitch-Login fehlt die Berechtigung für Kanalpunkte – unter Profile und Accounts einmal neu verbinden.' : /DUPLICATE|same title|already exists/i.test(m) ? 'Eine Belohnung mit diesem Titel gibt es schon – Twitch braucht eindeutige Titel.' : m; }
async rwmLoad() { const T = (this.tw || {})[this.state.activePid]; if (!T) { this.rwmSet({ open: true, err: 'Twitch ist nicht verbunden – unter Einstellungen › Profile und Accounts verbinden.' }); return; }
this.rwmSet({ open: true, loading: true, err: '' });
try { const H = this.twHelper(T); const all = await H.get('/channel_points/custom_rewards', { broadcaster_id: H.me }); let own = { data: [] }; try { own = await H.get('/channel_points/custom_rewards', { broadcaster_id: H.me, only_manageable_rewards: 'true' }); } catch (e) {}
const man = {}; (own.data || []).forEach((x) => { man[x.id] = true; }); const list = (all.data || []).slice().sort((a, b) => (a.cost - b.cost) || String(a.title).localeCompare(String(b.title), 'de'));
this.rwmSet({ loading: false, list: list, man: man, at: Date.now(), err: '' }); this.twLoadRewards(true); this.log('Twitch', list.length + ' Kanalpunkte-Belohnungen geladen (' + Object.keys(man).length + ' von bl0kz verwaltet)'); }
catch (e) { this.rwmSet({ loading: false, err: this.rwmErrText(e) }); } }
async rwmSave(id) { const R = this.state.rwm || {}; const d = R.draft; if (!d) return; const T = (this.tw || {})[this.state.activePid]; if (!T) { this.notify('Twitch ist nicht verbunden'); return; }
if (!String(d.title).trim()) { this.rwmSet({ msg: { id: id, err: true, t: 'Bitte einen Titel eingeben.' } }); return; }
this.rwmSet({ busy: id, msg: null });
try { const H = this.twHelper(T); const isNew = id === '__new'; const r = isNew ? await H.post('/channel_points/custom_rewards', { broadcaster_id: H.me }, this.rwmBody(d, true)) : await H.patch('/channel_points/custom_rewards', { broadcaster_id: H.me, id: id }, this.rwmBody(d, false)); const x = (r && r.data && r.data[0]) || null;
await this.rwmLoad(); this.rwmSet({ busy: null, exp: x ? x.id : null, draft: x ? this.rwmDraft(x) : null, msg: { id: x ? x.id : id, t: isNew ? 'Belohnung erstellt.' : 'Gespeichert.' } }); this.notify(isNew ? 'Belohnung „' + d.title + '“ erstellt' : 'Belohnung „' + d.title + '“ gespeichert'); }
catch (e) { this.rwmSet({ busy: null, msg: { id: id, err: true, t: this.rwmErrText(e) } }); } }
async rwmCopy(x) { const d = this.rwmDraft(x); const L = (this.state.rwm || {}).list || []; let t = (d.title + ' (bl0kz)').slice(0, 45); let n = 2; while (L.some((y) => y.title === t)) t = (d.title.slice(0, 38) + ' (bl0kz ' + (n++) + ')'); d.title = t; this.rwmSet({ exp: '__new', draft: d, msg: null }); await this.rwmSave('__new'); }
async rwmDelete(id) { const R = this.state.rwm || {}; if (R.delAsk !== id) { this.rwmSet({ delAsk: id }); clearTimeout(this._rwmDelT); this._rwmDelT = setTimeout(() => this.rwmSet({ delAsk: null }), 4000); return; }
const T = (this.tw || {})[this.state.activePid]; if (!T) return; this.rwmSet({ busy: id, delAsk: null });
try { const H = this.twHelper(T); await H.del('/channel_points/custom_rewards', { broadcaster_id: H.me, id: id }); this.rwmSet({ exp: null, draft: null }); await this.rwmLoad(); this.rwmSet({ busy: null }); this.notify('Belohnung gelöscht'); }
catch (e) { this.rwmSet({ busy: null, msg: { id: id, err: true, t: this.rwmErrText(e) } }); } }
rwmVals(s, tabId) { if (tabId !== 'ext:twitch') return { rwmShow: false }; const R = s.rwm || {}; const open = !!R.open; const L = R.list || []; const man = R.man || {}; const HL = 'var(--hl,#ff0082)'; const T = (this.tw || {})[s.activePid];
const mk = (x, isNew) => { const id = isNew ? '__new' : x.id; const ex = R.exp === id; const ro = !isNew && !man[id]; const d = ex && R.draft ? R.draft : this.rwmDraft(x); const busy = R.busy === id; const M = R.msg && R.msg.id === id ? R.msg : null;
const setD = (k) => (e) => { const v = e.target.value; this.setState((st) => ({ rwm: Object.assign({}, st.rwm, { draft: Object.assign({}, (st.rwm || {}).draft, { [k]: v }) }) })); };
const flipD = (k) => () => this.setState((st) => { const D = (st.rwm || {}).draft || {}; return { rwm: Object.assign({}, st.rwm, { draft: Object.assign({}, D, { [k]: !D[k] }) }) }; });
const sw = (k, label, desc, nk) => ({ label: label, desc: desc, aria: d[k] ? 'true' : 'false', track: d[k] ? HL : '#43356f', knob: d[k] ? '21px' : '3px', flip: flipD(k), dis: ro, op: ro ? '.5' : '1', hasNum: !!nk, num: nk ? d[nk] : '', setNum: nk ? setD(nk) : null, numDis: ro || !d[k], numOp: (ro || !d[k]) ? '.45' : '1' });
const tags = []; if (isNew) tags.push({ t: 'NEU', col: '#7fe3a3' }); else { if (!x.is_enabled) tags.push({ t: 'AUS', col: '#ff6b86' }); if (x.is_paused) tags.push({ t: 'PAUSIERT', col: '#ffb86b' }); if (man[id]) tags.push({ t: 'BL0KZ', col: '#b3a8ff' }); }
const img = !isNew && ((x.image && x.image.url_2x) || (x.default_image && x.default_image.url_2x)) || '';
return { title: isNew ? (d.title || 'Neue Belohnung') : x.title, sub: isNew ? 'Wird erst beim Speichern auf Twitch angelegt' : (x.prompt || (x.is_user_input_required ? 'Zuschauer gibt Text ein' : 'Ohne Beschreibung')), cost: (isNew ? (parseInt(d.cost, 10) || 0) : x.cost).toLocaleString('de-DE') + ' P', color: d.color || '#9147ff', hasImg: !!img, img: img, tags: tags, border: ex ? HL : '#2c2252', open: ex, aria: ex ? 'true' : 'false', rot: ex ? '90deg' : '0deg',
toggle: () => { if (ex) this.rwmSet({ exp: null, draft: null, msg: null, delAsk: null }); else this.rwmSet({ exp: id, draft: this.rwmDraft(x), msg: null, delAsk: null }); },
ro: ro, canEdit: !ro, canDel: !ro && !isNew, d: d, set: { title: setD('title'), cost: setD('cost'), prompt: setD('prompt'), color: setD('color') },
sw: [sw('on', 'Aktiv', 'Zuschauer sehen die Belohnung'), sw('paused', 'Pausiert', 'Sichtbar, aber gerade nicht einlösbar'), sw('input', 'Zuschauer schreibt Text', 'Beim Einlösen muss eine Nachricht eingegeben werden'), sw('skip', 'Sofort erledigt', 'Landet nicht in der Warteschlange zum Bestätigen'), sw('maxOn', 'Max. pro Stream', 'Wie oft insgesamt pro Stream', 'max'), sw('userOn', 'Max. pro Zuschauer', 'Wie oft jeder Zuschauer pro Stream', 'user'), sw('cdOn', 'Abklingzeit (Sekunden)', 'Wartezeit, bis jemand erneut einlösen kann', 'cd')].filter((y, i) => !(isNew && i === 1)),
save: () => this.rwmSave(id), saveLabel: busy ? 'Speichert …' : isNew ? 'Auf Twitch erstellen' : 'Speichern', reset: () => isNew ? this.rwmSet({ exp: null, draft: null, msg: null }) : this.rwmSet({ draft: this.rwmDraft(x), msg: null }), resetLabel: isNew ? 'Abbrechen' : 'Zurücksetzen', busy: busy,
copy: () => this.rwmCopy(x), del: () => this.rwmDelete(id), delLabel: R.delAsk === id ? 'Wirklich löschen?' : 'Löschen', delBg: R.delAsk === id ? '#5a1a34' : '#2a1530', delBorder: R.delAsk === id ? '#ff3b5c' : '#5a2a44',
hasMsg: !!M, msg: M ? M.t : '', msgCol: M && M.err ? '#ff8fa6' : '#7fe3a3' }; };
const rows = []; if (R.exp === '__new') rows.push(mk({}, true)); L.forEach((x) => rows.push(mk(x, false)));
const nMan = L.filter((x) => man[x.id]).length;
return { rwmShow: true, rwmOpen: open, rwmAria: open ? 'true' : 'false', rwmRot: open ? '90deg' : '0deg', rwmToggle: () => { if (!open && !R.at && !R.loading) this.rwmLoad(); else this.rwmSet({ open: !open }); },
rwmInfo: !T ? 'Twitch nicht verbunden' : R.loading ? 'Lade von Twitch …' : R.at ? L.length + ' Belohnung' + (L.length === 1 ? '' : 'en') + (nMan ? ' · ' + nMan + ' von bl0kz bearbeitbar' : '') : 'Aufklappen zum Laden', rwmBusy: !!R.loading, rwmLoadLabel: R.loading ? 'Lädt …' : 'Aktualisieren', rwmLoad: () => this.rwmLoad(),
rwmNew: () => this.rwmSet({ open: true, exp: '__new', draft: this.rwmDraft({ title: '', cost: 100, is_enabled: true }), msg: null }),
rwmHasErr: !!R.err, rwmErr: R.err || '', rwmEmpty: open && !R.loading && !R.err && !rows.length, rwmEmptyTxt: R.at ? 'Auf deinem Kanal gibt es noch keine Belohnungen. Mit „+ Neue Belohnung“ legst du die erste an.' : 'Noch nicht geladen – „Aktualisieren“ drücken.', rwmList: rows }; }
async twLoadRewards(quiet) { const T = (this.tw || {})[this.state.activePid]; if (!T) { if (!quiet) this.notify('Twitch ist nicht verbunden – unter Profile verbinden'); return; }
this.setState({ rewardsLoading: true });
try { const H = this.twHelper(T); const r = await H.get('/channel_points/custom_rewards', { broadcaster_id: H.me }); const list = (r.data || []).map((x) => x.title).filter(Boolean).sort((a, b) => a.localeCompare(b, 'de')); this.rewardInfo = (r.data || []).reduce((o, x) => { o[x.title] = { id: x.id, cost: x.cost, enabled: x.is_enabled, input: x.is_user_input_required, prompt: x.prompt }; return o; }, {});
this.setState({ rewards: list, rewardsReal: true, rewardsLoading: false }); if (!quiet) this.notify(list.length + ' Kanalpunkte-Belohnungen von ' + T.user.login + ' geladen'); this.log('Twitch', list.length + ' Kanalpunkte-Belohnungen geladen'); }
catch (e) { this.setState({ rewardsLoading: false }); const m = String(e && e.message || e); const msg = /403|affiliate|partner/i.test(m) ? 'Kanalpunkte gibt es nur für Twitch-Affiliates und -Partner' : /401|scope|missing/i.test(m) ? 'Dem Twitch-Login fehlt die Berechtigung für Kanalpunkte – bitte neu verbinden' : 'Belohnungen konnten nicht geladen werden: ' + m; if (!quiet) this.notify(msg); this.log('Twitch', msg); }
}
twHelper(T) {
const base = 'https://api.twitch.tv/helix';
const raw = async (method, path, q, body, X) => { X = X || T; const qs = q ? new URLSearchParams(Object.keys(q).filter((k) => q[k] !== undefined && q[k] !== '').reduce((a, k) => { a[k] = q[k]; return a; }, {})).toString() : ''; const res = await this.dfetch('Twitch', base + path + (qs ? '?' + qs : ''), { method: method, headers: Object.assign({ 'Authorization': 'Bearer ' + X.token, 'Client-Id': X.clientId }, body !== undefined ? { 'Content-Type': 'application/json' } : {}), body: body !== undefined ? JSON.stringify(body) : undefined }); if (res.status === 204) return {}; const j = await res.json().catch(() => ({})); if (!res.ok) { const m = j.message || ('HTTP ' + res.status); throw new Error(res.status === 401 && /scope/i.test(m) ? 'Berechtigung fehlt – bitte Twitch neu verbinden (' + m + ')' : m); } return j; };
const pidT = Object.keys(this.tw || {}).find((k) => this.tw[k] === T); const BT = pidT ? (this.twBot || {})[pidT] : null;
const H = { me: T.user.id, login: T.user.login, clientId: T.clientId, state: (this.twState = this.twState || {}),
pick: (acct) => { const w = String(acct || ''); if (/^bot/i.test(w)) { if (!BT || !BT.user) throw new Error('Kein Bot-Konto verbunden (Einstellungen › Profile und Accounts)'); return BT; } if (/^haupt/i.test(w)) return T; return (BT && BT.user) ? BT : T; },
as: (X, m, p, q, b) => raw(m, p, q, b, X),
chanId: async (chan) => { const c = String(chan || '').trim().replace(/^[@#]/, '').toLowerCase(); return c && c !== String(T.user.login || '').toLowerCase() ? H.uid(c) : T.user.id; },
get: (p, q) => raw('GET', p, q), post: (p, q, b) => raw('POST', p, q, b === undefined ? undefined : b), patch: (p, q, b) => raw('PATCH', p, q, b), put: (p, q, b) => raw('PUT', p, q, b === undefined ? undefined : b), del: (p, q) => raw('DELETE', p, q),
raw: (m, p, b) => raw(m, p.split('?')[0], p.indexOf('?') >= 0 ? Object.fromEntries(new URLSearchParams(p.split('?')[1])) : null, b),
all: async (p, q) => { let out = []; let cur = ''; for (let n = 0; n < 20; n++) { const r = await raw('GET', p, Object.assign({}, q, { first: '100', after: cur || undefined })); out = out.concat(r.data || []); cur = r.pagination && r.pagination.cursor; if (!cur) break; } return out; },
uid: async (login) => { const l = String(login || '').trim().replace(/^@/, '').toLowerCase(); if (!l) throw new Error('Kein Nutzer angegeben'); const u = (await raw('GET', '/users', { login: l })).data[0]; if (!u) throw new Error('Nutzer „' + l + '“ nicht gefunden'); return u.id; },
rewardId: async (t) => { const x = String(t || '').trim(); if (!x) throw new Error('Keine Belohnung angegeben'); const r = await raw('GET', '/channel_points/custom_rewards', { broadcaster_id: T.user.id }); const f = r.data.find((y) => y.id === x || y.title.toLowerCase() === x.toLowerCase()); if (!f) throw new Error('Belohnung „' + x + '“ nicht gefunden'); return f.id; },
chat: async (msg, reply, o) => { if (!String(msg || '').trim()) throw new Error('Leere Nachricht'); o = o || {}; const S = H.pick(o.acct); const bcId = await H.chanId(o.chan); this.dbg('Twitch', 'Chat senden als ' + (S.user.login || '?') + (o.chan ? ' in ' + o.chan : '')); const r = await raw('POST', '/chat/messages', null, { broadcaster_id: bcId, sender_id: S.user.id, message: String(msg).slice(0, 500), reply_parent_message_id: reply || undefined }, S); const d = (r.data || [])[0] || {}; if (d.is_sent === false) throw new Error((d.drop_reason && d.drop_reason.message) || 'Von Twitch verworfen'); },
chatSet: (b) => raw('PATCH', '/chat/settings', { broadcaster_id: T.user.id, moderator_id: T.user.id }, b) };
return H;
}
twExec(k, val, locals, bid) {
const def = this.B[k.type]; const v = {}; Object.keys(k.values || {}).forEach((x) => { v[x] = typeof k.values[x] === 'string' ? val(k.values[x]) : k.values[x]; });
const T = (this.tw || {})[this.state.activePid];
if (!T || !T.user || !T.user.id) { this.log('Twitch', def.name + ': Twitch ist nicht verbunden (Einstellungen › Profile und Accounts)'); this.notify('Twitch ist nicht verbunden'); return Promise.resolve(); }
const fn = this.TWX[k.type];
if (!fn) { this.attrappe(locals, k, 'über die offizielle Twitch-API nicht verfügbar – kommt in der echten App über eine eigene Lösung'); return Promise.resolve(); }
return fn(v, this.twHelper(T)).then((res) => { if (def.out && v.var) { if (res === undefined || res === null || res === '' || (typeof res === 'number' && isNaN(res))) res = 'undefined'; locals[v.var] = String(res); if (bid) { const nm = v.var; const val2 = locals[nm]; this.setState((st) => ({ lastLocals: Object.assign({}, st.lastLocals, { [bid]: Object.assign({}, (st.lastLocals || {})[bid], { [nm]: val2 }) }) })); } this.log('Twitch', def.name + ' → {' + v.var + '} = ' + String(res).slice(0, 160)); } else this.log('Twitch', def.name + ' ausgeführt'); }).catch((e) => { this.log('Twitch', def.name + ' fehlgeschlagen: ' + e.message); this.notify('Twitch: ' + e.message); });
}
twChatStart(pid, url) {
const T = (this.tw || {})[pid]; if (!T) return;
if (!url && this.twWs) { this.twWs.manual = true; try { this.twWs.ws.close(); } catch (e) {} }
const ws = new WebSocket(url || 'wss://eventsub.wss.twitch.tv/ws'); const c = { ws: ws, manual: false, pid: pid };
const old = this.twWs; this.twWs = c; if (!url) this.setState({ twChat: { status: 'connecting', es: 'connecting', chat: 'off', err: '' } });
ws.onmessage = async (ev) => {
let m; try { m = JSON.parse(ev.data); } catch (e) { return; } const t = m.metadata && m.metadata.message_type;
if (t === 'session_welcome') {
if (url) { if (old) { old.manual = true; try { old.ws.close(); } catch (e) {} } this.setState((st) => ({ twChat: Object.assign({}, st.twChat, { status: 'on', es: 'on', err: '' }) })); return; }
this.setState((st) => ({ twChat: Object.assign({}, st.twChat, { es: 'on', session: m.payload.session.id }) })); this.fireTrig('tw.esstatus', { kind: 'Verbunden' }, 'Twitch');
try { await this.twHelper(T).post('/eventsub/subscriptions', {}, { type: 'channel.chat.message', version: '1', condition: { broadcaster_user_id: T.user.id, user_id: T.user.id }, transport: { method: 'websocket', session_id: m.payload.session.id } }); this.setState((st) => ({ twChat: Object.assign({}, st.twChat, { status: 'on', chat: 'on', err: '' }) })); this.log('Twitch', 'Chat wird mitgelesen – Commands sind live');
const sid = m.payload.session.id; const B = { broadcaster_user_id: T.user.id }; const BM = { broadcaster_user_id: T.user.id, moderator_user_id: T.user.id };
const subs = [['channel.follow', '2', BM], ['channel.subscribe', '1', B], ['channel.subscription.message', '1', B], ['channel.subscription.gift', '1', B], ['channel.cheer', '1', B], ['channel.raid', '1', { to_broadcaster_user_id: T.user.id }], ['channel.channel_points_custom_reward_redemption.add', '1', B], ['stream.online', '1', B], ['stream.offline', '1', B], ['channel.update', '2', B], ['channel.poll.begin', '1', B], ['channel.poll.end', '1', B], ['channel.prediction.begin', '1', B], ['channel.prediction.lock', '1', B], ['channel.prediction.end', '1', B], ['channel.hype_train.begin', '2', B], ['channel.hype_train.progress', '2', B], ['channel.hype_train.end', '2', B], ['channel.goal.begin', '1', B], ['channel.goal.progress', '1', B], ['channel.goal.end', '1', B], ['channel.ad_break.begin', '1', B], ['channel.shoutout.receive', '1', BM], ['channel.ban', '1', B], ['channel.charity_campaign.donate', '1', B], ['channel.shield_mode.begin', '1', BM], ['channel.shield_mode.end', '1', BM], ['user.whisper.message', '1', { user_id: T.user.id }], ['channel.chat.notification', '1', { broadcaster_user_id: T.user.id, user_id: T.user.id }], ['channel.channel_points_automatic_reward_redemption.add', '2', B], ['channel.bits.use', '1', B], ['channel.shoutout.create', '1', BM], ['channel.moderate', '2', BM], ['channel.guest_star_guest.update', 'beta', BM]];
const seen = {}; subs.forEach((x) => { seen[x[0]] = 1; }); (this.state.decks || []).forEach((dk) => (dk.slots || []).forEach((b) => b && (b.triggers || []).forEach((t) => { const ty = String((t.values || {}).etype || '').trim(); if (t.type === 'tw.custom' && ty && !seen[ty]) { seen[ty] = 1; subs.push([ty, String((t.values || {}).ever || '1').trim() || '1', BM]); } })));
let ok = 0; const fails = []; for (const x of subs) { try { await this.twHelper(T).post('/eventsub/subscriptions', {}, { type: x[0], version: x[1], condition: x[2], transport: { method: 'websocket', session_id: sid } }); ok++; } catch (e) { fails.push(x[0]); } }
this.setState((st) => ({ twChat: Object.assign({}, st.twChat, { events: ok, eventFails: fails }) })); this.log('Twitch', ok + ' von ' + subs.length + ' Twitch-Events sind live' + (fails.length ? ' · nicht verfügbar: ' + fails.join(', ') : '')); }
catch (e) { this.setState((st) => ({ twChat: Object.assign({}, st.twChat, { status: 'error', chat: 'error', err: e.message }) })); this.log('Twitch', 'Chat-Mitlesen fehlgeschlagen: ' + e.message); }
} else if (t === 'session_reconnect') { this.twChatStart(pid, m.payload.session.reconnect_url); }
else if (t === 'notification' && m.payload.subscription.type === 'channel.chat.message') { this.onChat('tw', m.payload.event); }
else if (t === 'notification') { try { this.twEvent(m.payload.subscription.type, m.payload.event || {}); } catch (e) { this.log('Twitch', 'Event-Fehler: ' + e.message); } }
};
ws.onclose = () => { if (c.manual || this.twWs !== c) return; this.fireTrig('tw.esstatus', { kind: 'Getrennt' }, 'Twitch'); this.setState({ twChat: { status: 'error', es: 'error', chat: 'off', err: 'Verbindung getrennt – neuer Versuch in 5 Sekunden' } }); setTimeout(() => { if (this.twWs === c && (this.tw || {})[pid]) this.twChatStart(pid); }, 5000); };
}
twChatStop() { if (this.twWs) { this.twWs.manual = true; try { this.twWs.ws.close(); } catch (e) {} this.twWs = null; } this.setState({ twChat: { status: 'off', es: 'off', chat: 'off', err: '' } }); }
onChat(plat, ev) {
const text = (ev.message && ev.message.text) || ''; const me = ((this.tw || {})[this.state.activePid] || {}).user || {};
this.sentRecent = this.sentRecent || [];
const internal = ev.chatter_user_id === me.id && this.sentRecent.indexOf(text) >= 0;
const badges = (ev.badges || []).map((b) => b.set_id);
const ctx = { plat: plat, user: ev.chatter_user_login, name: ev.chatter_user_name, uid: ev.chatter_user_id, text: text, msgId: ev.message_id, mod: badges.indexOf('moderator') >= 0 || badges.indexOf('broadcaster') >= 0, sub: badges.indexOf('subscriber') >= 0 || badges.indexOf('founder') >= 0, vip: badges.indexOf('vip') >= 0, bot: /bot$/i.test(ev.chatter_user_login || '') || ['nightbot', 'streamelements', 'streamlabs', 'moobot', 'fossabot', 'wizebot', 'sery_bot', 'soundalerts', 'botrixoficial', 'kofistreambot', 'commanderroot', 'pokemoncommunitygame', 'streamstickers', 'blerp', 'own3d', 'tangiabot'].indexOf(String(ev.chatter_user_login || '').toLowerCase()) >= 0 };
const key = ev.__src || { tw: 'twMsg', yt: 'yt', kick: 'kick' }[plat];
this.state.cmdGroups.forEach((g) => { if (g.active === false) return; const byId = {}; g.cmds.forEach((x) => { byId[x.id] = x; });
g.cmds.forEach((c) => {
if (c.kind === 'cat' || c.active === false || (c.parent && byId[c.parent] && byId[c.parent].active === false) || !(c.src || {})[key]) return;
const trig = (c.trigger || '').trim(); if (!trig) return; const cs = c.opts && c.opts.caseSens; const a = cs ? text : text.toLowerCase(); const b = cs ? trig : trig.toLowerCase();
const hit = c.loc === 'Exakte Nachricht' ? a.trim() === b : c.loc === 'Irgendwo in der Nachricht' ? a.indexOf(b) >= 0 : (a === b || a.indexOf(b + ' ') === 0);
if (!hit) return;
if (internal) { if (!c.opts || c.opts.ignoreInternal !== false) return; this._intHit = this._intHit || {}; if (this._intHit[c.id] && Date.now() - this._intHit[c.id] < 3000) { this.log('Command', c.trigger + ': eigene Nachricht übersprungen (Schleifenschutz)'); return; } this._intHit[c.id] = Date.now(); }
if (c.opts && c.opts.ignoreBots && ctx.bot) return;
const ul = (c.users || []).find((u) => u.name.toLowerCase() === (ctx.user || '').toLowerCase());
if (ul && ul.mode === 'Blacklisted') { this.log('Command', c.trigger + ' von ' + ctx.name + ' ignoriert (Blacklist)'); return; }
const gr = c.groups || {}; const allowed = gr.all || (gr.mod && ctx.mod) || (gr.sub && ctx.sub) || (gr.vip && ctx.vip) || (ul && ul.mode === 'Whitelisted') || ctx.uid === me.id;
if (!allowed) { this.log('Command', c.trigger + ' von ' + ctx.name + ' ignoriert (keine Berechtigung)'); return; }
this.cdG = this.cdG || {}; this.cdU = this.cdU || {}; const now = Date.now(); const gcd = (parseFloat(c.gcd) || 0) * 1000; const ucd = (parseFloat(c.ucd) || 0) * 1000; const uk = c.id + '|' + ctx.user;
if (gcd && this.cdG[c.id] && now - this.cdG[c.id] < gcd) { this.log('Command', c.trigger + ' im Cooldown (noch ' + Math.ceil((gcd - (now - this.cdG[c.id])) / 1000) + ' s)'); return; }
if (ucd && this.cdU[uk] && now - this.cdU[uk] < ucd) { this.log('Command', c.trigger + ' für ' + ctx.name + ' im Cooldown'); return; }
this.cdG[c.id] = now; this.cdU[uk] = now;
{ const po = c.opts || {}; this.cmdCnt = this.cmdCnt || {}; this.cmdUCnt = this.cmdUCnt || {}; const uk2 = c.id + '|' + String(ctx.user || '').toLowerCase();
const cnt = ((c.id in this.cmdCnt) ? this.cmdCnt[c.id] : (po.persist ? ((this.state.cmdCounts || {})[c.id] || 0) : 0)) + 1; this.cmdCnt[c.id] = cnt;
const ucnt = ((uk2 in this.cmdUCnt) ? this.cmdUCnt[uk2] : (po.perUser ? ((this.state.cmdUCounts || {})[uk2] || 0) : 0)) + 1; this.cmdUCnt[uk2] = ucnt;
if (po.persist || po.perUser) this.setState((st) => ({ cmdCounts: po.persist ? Object.assign({}, st.cmdCounts || {}, { [c.id]: cnt }) : (st.cmdCounts || {}), cmdUCounts: po.perUser ? Object.assign({}, st.cmdUCounts || {}, { [uk2]: ucnt }) : (st.cmdUCounts || {}) }));
ctx.count = cnt; ctx.userCount = ucnt; }
ctx.args = text.slice(trig.length).trim();
this.runCmdLive(c, g, ctx);
}); });
if (ev.__src) return;
if (ctx.uid === me.id && this.sentRecent.indexOf(text) >= 0) return;
const pfx = plat === 'tw' ? 'tw' : plat; const cctx = { user: ctx.name || ctx.user, mod: ctx.mod, sub: ctx.sub, vip: ctx.vip, self: ctx.uid === me.id };
const base = { user: ctx.name || ctx.user, message: text };
if (plat === 'tw') { const cb = Object.assign({}, base); this.fireTrig('tw.chat', cb, 'Twitch Chat', cctx, (t) => { const w = this.chatWild(t.values || {}, text, badges, ev.chatter_user_login); if (!w) return false; Object.keys(cb).forEach((k) => { if (/^wild/.test(k)) delete cb[k]; }); cb.wildcard = w.join(' ').trim(); w.forEach((x, i) => { cb['wild' + (i + 1)] = x.trim(); }); return true; }); }
else this.fireTrig(pfx + '.chat', base, { tw: 'Twitch Chat', yt: 'YouTube Chat', kick: 'Kick Chat' }[plat], cctx);
this.fireTrig(pfx + '.cmd', base, { tw: 'Twitch Chat', yt: 'YouTube Chat', kick: 'Kick Chat' }[plat], cctx, (t) => {
const v = t.values || {}; const cmdT = String(v.cmd || '').trim(); if (!cmdT) return false; const a = text.toLowerCase(), c2 = cmdT.toLowerCase();
const b2 = (this.state.decks || []).map((dk) => (dk.slots || []).find((x) => x && (x.triggers || []).indexOf(t) >= 0)).find(Boolean); const loc = (((b2 || {}).opts || {}).perm || {}).loc || 'Am Anfang der Nachricht';
const hit = loc === 'Exakte Nachricht' ? a.trim() === c2 : loc === 'Irgendwo in der Nachricht' ? a.indexOf(c2) >= 0 : (a === c2 || a.indexOf(c2 + ' ') === 0); if (!hit) return false;
const who = v.who || 'Alle'; if (who === 'Mods' && !ctx.mod && !cctx.self) return false; if (who === 'Subs' && !ctx.sub && !ctx.mod && !cctx.self) return false; if (who === 'VIPs' && !ctx.vip && !ctx.mod && !cctx.self) return false;
const args = text.slice(text.toLowerCase().indexOf(c2) + c2.length).trim(); base.args = args; args.split(/\s+/).filter(Boolean).forEach((w, i) => { base['arg' + (i + 1)] = w; }); return true; });
}
runCmdLive(c, g, ctx) {
const P = { tw: 'Twitch Chat', yt: 'YouTube Chat', kick: 'Kick Chat' }[ctx.plat];
const entry = { key: 'r' + (this.uid++), kind: 'command', bid: c.id, label: c.trigger, color: this.PCOL[ctx.plat], source: P + ' · ' + ctx.name, step: 0, total: 0, current: 'Antwort wird vorbereitet …', start: Date.now() };
this.setState((st) => ({ activeRuns: st.activeRuns.concat([entry]) }));
this.log('Command', c.trigger + ' von ' + ctx.name + ' · ' + P);
const done = () => this.setState((st) => ({ activeRuns: st.activeRuns.filter((x) => x.key !== entry.key) }));
setTimeout(async () => {
const T = (this.tw || {})[this.state.activePid];
const raw = ((c.respPlat || {})[ctx.plat] || '').trim() || c.response || '';
if (!raw.trim()) { this.log('Command', c.trigger + ' hat keine Antwort'); done(); return; }
try {
if (ctx.plat !== 'tw' || !T) throw new Error('Antworten auf ' + P + ' kommen mit der Anbindung dieser Plattform');
const H = this.twHelper(T); const msg = await this.resolveCmdVars(raw, ctx, H);
this.sentRecent = (this.sentRecent || []).concat([msg]).slice(-20);
await H.chat(msg); this.log('Command', c.trigger + ' → „' + msg + '“');
} catch (e) { this.log('Command', c.trigger + ' fehlgeschlagen: ' + e.message); }
done();
}, Math.min(parseInt(c.delay, 10) || 0, 60000));
}
async resolveCmdVars(text, ctx, H) {
const now = new Date(); let st; const stream = async () => { if (st === undefined) st = (await H.get('/streams', { user_id: H.me })).data[0] || null; return st; };
const dur = (ms) => { const m = Math.floor(ms / 60000); const d = Math.floor(m / 1440); const h = Math.floor((m % 1440) / 60); const mm = m % 60; return (d ? d + ' Tg. ' : '') + (h ? h + ' Std. ' : '') + mm + ' Min'; };
const since = (iso) => { const a = new Date(iso); let y = now.getFullYear() - a.getFullYear(); let mo = now.getMonth() - a.getMonth(); let d = now.getDate() - a.getDate(); if (d < 0) { mo--; d += 30; } if (mo < 0) { y--; mo += 12; } return [y ? y + (y === 1 ? ' Jahr' : ' Jahren') : '', mo ? mo + (mo === 1 ? ' Monat' : ' Monaten') : '', d + (d === 1 ? ' Tag' : ' Tagen')].filter(Boolean).join(', '); };
const target = (ctx.args || '').split(/\s+/)[0].replace(/^@/, '');
text = String(text).replace(/\/\$([A-Za-z_][\w.]*)\$\//g, '{$1}'); const names = {}; text.replace(/\{([A-Za-z_][\w.]*)\}/g, (m, n) => { names[n] = 1; return m; });
const vals = {};
for (const n of Object.keys(names)) {
try {
if (n === 'user') vals[n] = ctx.name; else if (n === 'channel') vals[n] = H.login; else if (n === 'plattform') vals[n] = { tw: 'Twitch', yt: 'YouTube', kick: 'Kick' }[ctx.plat];
else if (n === 'datum') vals[n] = now.toLocaleDateString('de-DE'); else if (n === 'uhrzeit') vals[n] = now.toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' });
else if (n === 'args') vals[n] = ctx.args; else if (n === 'count') vals[n] = ctx.count != null ? ctx.count : ''; else if (n === 'usercount') vals[n] = ctx.userCount != null ? ctx.userCount : ''; else if (n === 'target') vals[n] = target || ctx.name;
else if (n === 'stream.title' || n === 'stream.game') { const x = await stream(); if (x) vals[n] = n === 'stream.title' ? x.title : x.game_name; else { const ch = (await H.get('/channels', { broadcaster_id: H.me })).data[0] || {}; vals[n] = n === 'stream.title' ? ch.title : ch.game_name; } }
else if (n === 'stream.uptime') { const x = await stream(); vals[n] = x ? dur(now - new Date(x.started_at)) : 'gerade offline'; }
else if (n === 'stream.viewers') { const x = await stream(); vals[n] = x ? x.viewer_count : 0; }
else if (n === 'user.followage') { const f = (await H.get('/channels/followers', { broadcaster_id: H.me, user_id: ctx.uid })).data[0]; vals[n] = f ? since(f.followed_at) : 'noch gar nicht'; }
else if (n === 'target.game') { const id = await H.uid(target || ctx.user); vals[n] = ((await H.get('/channels', { broadcaster_id: id })).data[0] || {}).game_name || ''; }
else { const gv = this.state.vars.find((x) => x.name === n); if (gv) vals[n] = gv.value; }
} catch (e) { vals[n] = ''; }
}
return text.replace(/\{([A-Za-z_][\w.]*)\}/g, (m, n) => (vals[n] !== undefined ? String(vals[n]) : m));
}
withFavs(list, pop, fq) {
const s = this.state; const prf = s.profiles.find((x) => x.id === s.activePid) || {}; const favs = ((prf.id ? prf.favs : s.favs0) || []).filter((t) => this.B[t]);
const deco = (it) => { const on = favs.indexOf(it.t) >= 0; const off = this.extOff(this.B[it.t].cat); return Object.assign(it, { itOp: off ? '.4' : '1', en: off ? 'Deaktiviert – Extension „' + this.B[it.t].cat + '“ ist aus' : it.en, favOn: on, starFill: on ? '#ffd24d' : 'none', starStroke: on ? '#ffd24d' : 'rgba(255,255,255,.55)', starLabel: on ? 'Aus Favoriten entfernen' : 'Zu Favoriten hinzufügen', favAria: on ? 'true' : 'false', stopMd: (e) => { if (e) e.stopPropagation(); }, toggleFav: (e) => { if (e) { e.stopPropagation(); e.preventDefault(); } if (!this.state.activePid || !this.state.profiles.some((pp) => pp.id === this.state.activePid)) { this.setState((st) => { const f = (st.favs0 || []).slice(); const i = f.indexOf(it.t); if (i >= 0) f.splice(i, 1); else f.push(it.t); return { favs0: f }; }); return; } this.setState((st) => ({ profiles: st.profiles.map((pp) => { if (pp.id !== st.activePid) return pp; const f = (pp.favs || []).slice(); const i = f.indexOf(it.t); if (i >= 0) f.splice(i, 1); else f.push(it.t); return Object.assign({}, pp, { favs: f }); }) })); } }); };
list.forEach((c) => (c.subs || []).forEach((sb) => sb.items.forEach(deco)));
let ft = favs; const fqv = pop ? ((s.search && s.search.q) || '') : (fq || ''); if (fqv.trim()) { const res = this.searchResults(fqv); ft = favs.filter((t) => res.indexOf(t) >= 0); if (!ft.length) return list; }
const col = (s.catColors || {}).Favoriten || '#f2c14e'; const open = fqv.trim() ? true : !!(s.libOpen || {}).Favoriten;
const subs = []; this.CATS.forEach((c) => { const ts = ft.filter((t) => this.B[t].cat === c.name && !this.B[t].hidden); if (!ts.length) return; const cc = this.catCol(c.name); subs.push({ key: c.name, title: c.name, hasTitle: true, items: ts.map((t) => deco({ t: t, name: this.B[t].name, en: this.B[t].de || this.B[t].name, itemBg: this.tint(cc, 0.18), itemBorder: this.tint(cc, 0.55), dragStart: this.start('lib', { type: t }), add: pop ? () => this.pickSearch(t) : () => this.setBlocks((a) => this.insertSeg(a, [this.mk(t)], { index: a.length, parent: null })) })) }); });
const fav = { name: 'Favoriten', color: col, ext: '', extCol: '#a49fcf', catOp: '1', count: ft.length, open: open, aria: open ? 'true' : 'false', chevron: open ? 'rotate(90deg)' : 'none', panelBg: this.tint(col, 0.07), panelBorder: this.tint(col, open ? 0.4 : 0.22), countBg: this.tint(col, 0.3), itemBg: this.tint(col, 0.18), itemBorder: this.tint(col, 0.55),
toggle: () => this.setState((st) => ({ libOpen: Object.assign({}, st.libOpen, { Favoriten: !open }) })), expand: () => this.setState((st) => ({ libMini: false, libOpen: Object.assign({}, st.libOpen, { Favoriten: true }) })), setColor: (e) => { const v = e.target.value; this.setState((st) => ({ catColors: Object.assign({}, st.catColors, { Favoriten: v }) })); }, subs: subs, items: [], isFav: true, noFavs: !ft.length };
return [fav].concat(list);
}
profTg(tg) { const o = {}; Object.keys(tg || {}).forEach((k) => { if (/^ext/.test(k) || ['botChat', 'glass', 'anim', 'glow', 'newGlow', 'selGlow', 'spSongVars'].indexOf(k) >= 0) o[k] = tg[k]; }); return o; }
profVal(v) { const o = {}; ['mediaFolder', 'elModel', 'elVoice', 'gmModel', 'gmDayLimit'].forEach((k) => { if (v && v[k] !== undefined) o[k] = v[k]; }); return o; }
profParts(src, isImport) { const s = this.state; const d = src || {}; const P = [];
const has = (x) => !isImport || x;
if (has(d.profile)) P.push({ key: 'profile', name: 'Profil-Bild und Favoriten', hint: isImport ? 'Der Name wird immer übernommen' : '' });
const decks = isImport ? (d.decks || []) : s.decks; if (decks.length) P.push({ key: 'decks', name: 'Decks', subs: decks.map((x) => ({ id: 'd:' + x.id, name: x.name || 'Deck', hint: (x.slots || []).filter(Boolean).length + ((x.slots || []).filter(Boolean).length === 1 ? ' Button' : ' Buttons') })) });
const cgs = isImport ? (d.cmdGroups || []) : (s.cmdGroups || []); if (cgs.length) P.push({ key: 'cmds', name: 'Commands', subs: cgs.map((x) => ({ id: 'c:' + x.id, name: x.name || 'Commands', hint: (x.cmds || []).length ? (x.cmds || []).length + ((x.cmds || []).length === 1 ? ' Befehl' : ' Befehle') : '' })) });
const vars = isImport ? (d.vars || []) : s.vars.filter((v) => !/^(stream|obs)\./.test(v.name)); if (vars.length) P.push({ key: 'vars', name: 'Globale Variablen', hint: vars.length + ' Variablen' });
const pv = isImport ? (d.pvars || {}) : (s.pvars || {}); if (Object.keys(pv).length) P.push({ key: 'pvars', name: 'Gespeicherte Button-Variablen', hint: Object.keys(pv).length + ' Buttons' });
if (has(d.settings)) P.push({ key: 'look', name: 'Aussehen', hint: 'Farben, Effekte, Kategorie-Farben, Breite der Seitenleiste' });
if (has(d.extensions)) P.push({ key: 'ext', name: 'Extensions', hint: 'Welche entfernt sind, Modelle, Stimmen, Limits' });
const obs = isImport ? (d.obs || []) : s.obsConns; if (obs.length) P.push({ key: 'obs', name: 'OBS-Verbindungen', hint: obs.map((o) => o.name).join(', ') });
const stt = isImport ? d.stats : this.statGet(); if (stt && ((stt.ev || []).length || (stt.streams || []).length || Object.keys(stt.names || {}).length)) P.push({ key: 'stats', name: 'Statistiken', hint: (stt.ev || []).length.toLocaleString('de-DE') + ' Ereignisse (Buttons, Commands, Kanalpunkte, Follower …)' + ((stt.streams || []).length ? ' · ' + stt.streams.length + (stt.streams.length === 1 ? ' Stream' : ' Streams') : '') });
const sec = isImport ? d.secretsTemp : { x: 1 }; if (sec) P.push({ key: 'secrets', name: 'API-Schlüssel und OBS-Passwörter', hint: 'Vorübergehend im Klartext in der Datei', warn: true });
return P; }
profAllSel(P, on) { const o = {}; P.forEach((g) => { o[g.key] = on; (g.subs || []).forEach((x) => { o[x.id] = on; }); }); return o; }
exportProfileFile() { const s = this.state; const pr = s.profiles.find((x) => x.id === s.activePid); if (!pr) { this.notify('Kein Profil aktiv'); return; } const P = this.profParts(null, false); this.setState({ profDlg: { mode: 'export', parts: P, sel: this.profAllSel(P, true) } }); }
doExportProfile(sel) {
const s = this.state; const pr = s.profiles.find((x) => x.id === s.activePid); if (!pr) return; const on = (k) => !!sel[k];
const data = { format: 'bl0kz-profile', version: 1, exportedAt: new Date().toISOString(), profile: on('profile') ? { name: pr.name, avatar: pr.avatar || '', favs: pr.favs || [], botChat: !!pr.botChat } : { name: pr.name } };
if (on('decks')) data.decks = s.decks.filter((x) => sel['d:' + x.id]); if (data.decks && !data.decks.length) delete data.decks;
if (on('cmds')) data.cmdGroups = (s.cmdGroups || []).filter((x) => sel['c:' + x.id]); if (data.cmdGroups && !data.cmdGroups.length) delete data.cmdGroups;
if (on('vars')) data.vars = s.vars.filter((v) => !/^(stream|obs)\./.test(v.name)); if (on('pvars')) data.pvars = s.pvars || {};
if (on('look')) data.settings = { catColors: s.catColors, hlColor: s.hlColor, qiColor: s.qiColor, hoverColor: s.hoverColor, handleColor: s.handleColor, sideW: s.sideW, tg: this.profTg(s.tg) };
if (on('ext')) data.extensions = { removed: Object.keys(s.extRemoved || {}).filter((k) => s.extRemoved[k]), values: this.profVal(s.val) };
if (on('obs')) data.obs = s.obsConns.map((o) => ({ name: o.name, host: o.host, port: o.port, auto: o.auto }));
if (on('stats')) { const S0 = this.statGet(); data.stats = { ev: S0.ev || [], names: S0.names || {}, streams: S0.streams || [] }; }
if (on('secrets')) data.secretsTemp = { note: 'VORÜBERGEHEND im Klartext – nur für den Entwurf', elKey: s.val.elKey || '', gmKey: s.val.gmKey || '', obsPass: s.obsConns.reduce((o, c) => { if (c.pass) o[c.name] = c.pass; return o; }, {}) };
try { const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }); const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'bl0kz-' + (pr.name || 'Profil').replace(/[^\w\-äöüÄÖÜß ]+/g, '') + '.json'; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500); this.notify('Profil „' + pr.name + '“ exportiert' + (on('secrets') ? ' – vorübergehend MIT API-Schlüsseln und OBS-Passwörtern' : '')); }
catch (e) { this.notify('Export fehlgeschlagen: ' + e.message); }
}
OCFG_TABS = [['scenes', 'Szenen & Quellen'], ['general', 'Allgemein'], ['look', 'Erscheinungsbild'], ['access', 'Barrierefreiheit'], ['stream', 'Stream (Mehrspur-Video & erweiterte Optionen)'], ['service', 'Stream-Dienst & Server'], ['output', 'Ausgabe & Encoder'], ['audio', 'Audio & globale Audiogeräte'], ['video', 'Video'], ['hotkeys', 'Hotkeys'], ['adv', 'Erweitert'], ['trans', 'Übergänge & Szenensammlungs-Optionen'], ['layout', 'Fenster, Docks & Projektoren'], ['plugins', 'Plugin-Einstellungen'], ['misc', 'Sonstiges']];
OCFG_SECRET = /^(key|stream_?key|streamkey)$|auth|token|passw|secret|bearer|cookie|api_?key|refresh/i;
ocfgClass(file, sec, key, withSec) {
const S = sec.toLowerCase(), K = key; if (this.OCFG_SECRET.test(K) && !withSec) return null;
if (file === 'global.ini' || file === 'user.ini') {
if (S === 'appearance' || S === 'general' && /theme|fontscale|density/i.test(K)) return 'look';
if (S === 'accessibility') return 'access';
if (S === 'video' || S === 'audio') return 'adv';
if (S === 'hotkeys') return 'hotkeys';
if (S === 'basicwindow') return /geometry|dockstate|splitter|windowstate|extrabrowserdocks|verticalvolcontrol|locked|docks?/i.test(K) ? 'layout' : 'general';
if (S === 'general') return 'general';
if (/window$|projector/i.test(S)) return 'layout';
return 'misc'; }
if (file === 'basic.ini') {
if (/^stream\d*$/.test(S)) return 'stream';
if (S === 'output') return K === 'Mode' ? 'output' : /^(FilenameFormatting|OverwriteIfExists|Reconnect|RetryDelay|MaxRetries|Delay.*|BindIP|IPFamily|NewSocketLoopEnable|LowLatencyEnable|DynamicBitrate|RecRBPrefix|RecRBSuffix)$/.test(K) ? 'adv' : 'output';
if (S === 'simpleoutput' || S === 'advout') return 'output';
if (S === 'audio') return /^(SampleRate|ChannelSetup|MeterDecayRate|PeakMeterType)$/.test(K) ? 'audio' : 'adv';
if (S === 'video') return /^(BaseCX|BaseCY|OutputCX|OutputCY|FPSType|FPSCommon|FPSInt|FPSNum|FPSDen|ScaleType)$/.test(K) ? 'video' : 'adv';
if (S === 'hotkeys') return 'hotkeys';
if (S === 'panels' || S === 'sceneselection') return 'layout';
if (S === 'general') return 'misc';
return 'adv'; }
return 'misc'; }
ocfgIni(txt) { const o = {}; let sec = ''; String(txt || '').replace(/^﻿/, '').split(/\r?\n/).forEach((ln) => { const l = ln.trim(); if (!l || /^[;#]/.test(l)) return; const m = /^\[(.*)\]$/.exec(l); if (m) { sec = m[1]; o[sec] = o[sec] || {}; return; } const i = ln.indexOf('='); if (i < 0) return; (o[sec] = o[sec] || {})[ln.slice(0, i).trim()] = ln.slice(i + 1); }); return o; }
ocfgClean(o, withSec) { if (Array.isArray(o)) return o.map((x) => this.ocfgClean(x, withSec)); if (o && typeof o === 'object') { const r = {}; Object.keys(o).forEach((k) => { if (this.OCFG_SECRET.test(k) && !withSec && !(typeof o[k] === 'string' && /^OBS_KEY_/.test(o[k]))) return; r[k] = this.ocfgClean(o[k], withSec); }); return r; } return o; }
ocfgLeaves(o) { if (o && typeof o === 'object') return Object.keys(o).reduce((n, k) => n + this.ocfgLeaves(o[k]), 0) || 1; return 1; }
async readObsCfg(files) {
const rel = (f) => String(f.webkitRelativePath || f.name).replace(/\\/g, '/');
const find = (re) => files.find((f) => re.test(rel(f)));
const gF = find(/^[^/]+\/global\.ini$/i), uF = find(/^[^/]+\/user\.ini$/i);
const prof = {}; files.forEach((f) => { const m = /^[^/]+\/basic\/profiles\/([^/]+)\/([^/]+\.(?:ini|json))$/i.exec(rel(f)); if (m) (prof[m[1]] = prof[m[1]] || {})[m[2]] = f; });
if (!gF && !uF && !Object.keys(prof).length) { this.notify('Das ist nicht der OBS-Ordner obs-studio'); this.setState({ obsCfg: { err: 'In diesem Ordner fehlen global.ini/user.ini und basic/profiles. Wähle den Ordner obs-studio: normal installiert %APPDATA%\\obs-studio, portabel <OBS-Ordner>\\config\\obs-studio.' } }); return; }
try {
const G = gF ? this.ocfgIni(await gF.text()) : {}; const U = uF ? this.ocfgIni(await uF.text()) : {};
const profiles = []; for (const dir of Object.keys(prof)) { const P = prof[dir]; const fl = {}; let basic = {}; for (const n of Object.keys(P)) { const t = await P[n].text(); if (/\.ini$/i.test(n)) { const o = this.ocfgIni(t); if (n.toLowerCase() === 'basic.ini') basic = o; else fl[n] = { kind: 'ini', data: o }; } else { try { fl[n] = { kind: 'json', data: JSON.parse(t || '{}') }; } catch (e) {} } } profiles.push({ dir: dir, name: ((basic.General || {}).Name) || dir, basic: basic, files: fl }); }
const scF = {}; files.forEach((f) => { const m = /^[^/]+\/basic\/scenes\/([^/]+)\.json$/i.exec(rel(f)); if (m) scF[m[1].toLowerCase()] = { f: f, base: m[1] }; }); const scName = String(((U.Basic || {}).SceneCollectionFile) || ((G.Basic || {}).SceneCollectionFile) || '').toLowerCase(); const scE = scF[scName] || (Object.keys(scF).length === 1 ? scF[Object.keys(scF)[0]] : null);
let sc = null; if (scE) { try { const J = JSON.parse(await scE.f.text()); const keep = {}; Object.keys(J).forEach((k) => { if (/^(sources|scene_order|groups|current_scene|current_program_scene|name)$/.test(k)) return; keep[k] = J[k]; }); sc = { file: scE.base + '.json', name: J.name || scE.base, keys: keep }; } catch (e) { sc = null; } }
const plugins = {}; for (const f of files) { const r = rel(f); const m = /^[^/]+\/(plugin_config\/.+\.(json|ini))$/i.exec(r); if (!m || (f.size || 0) > 1048576) continue; try { const t = await f.text(); plugins[m[1]] = m[2].toLowerCase() === 'ini' ? { kind: 'ini', data: this.ocfgIni(t) } : { kind: 'json', data: JSON.parse(t || '{}') }; } catch (e) {} }
const curName = ((U.Basic || {}).Profile) || ((G.Basic || {}).Profile) || ''; const curDir = ((U.Basic || {}).ProfileDir) || ((G.Basic || {}).ProfileDir) || '';
const cur = (profiles.find((p) => p.dir === curDir) || profiles.find((p) => p.name === curName) || profiles[0] || {}).dir || '';
const sel = {}; this.OCFG_TABS.forEach((t) => { sel[t[0]] = true; });
const scenes = []; this._scFull = {}; for (const k of Object.keys(scF)) { const E = scF[k]; if ((E.f.size || 0) > 20 * 1048576) continue; try { const J = JSON.parse(await E.f.text()); this._scFull[E.base + '.json'] = J; scenes.push({ file: E.base + '.json', name: J.name || E.base, nScn: (J.scene_order || []).length, nSrc: (J.sources || []).length }); } catch (e) {} }
this.setState({ obsCfg: { G: G, U: U, gName: uF ? 'user.ini' : 'global.ini', hasBoth: !!(gF && uF), profiles: profiles, prof: cur, sel: sel, sc: sc, scenes: scenes, plugins: plugins, nFiles: files.length } });
this.log('OBS', 'OBS-Einstellungen eingelesen: ' + profiles.length + ' Profil(e)' + (scenes.length ? ', ' + scenes.length + ' Szenensammlung(en)' : '') + ', ' + Object.keys(plugins).length + ' Plugin-Dateien');
} catch (e) { this.notify('Einlesen fehlgeschlagen: ' + e.message); }
}
ocfgBuild(withSec) { const C = this.state.obsCfg || {}; const P = (C.profiles || []).find((p) => p.dir === C.prof) || {}; const parts = {}; const cnt = {}; this.OCFG_TABS.forEach((t) => { parts[t[0]] = {}; cnt[t[0]] = 0; });
const put = (tab, target, kind, fill) => { const T = (parts[tab][target] = parts[tab][target] || { target: target, kind: kind, data: {} }); fill(T.data); };
const addIni = (file, target, ini) => Object.keys(ini || {}).forEach((sec) => Object.keys(ini[sec] || {}).forEach((k) => { const tab = this.ocfgClass(file, sec, k, withSec); if (!tab) return; put(tab, target, 'ini', (d) => { (d[sec] = d[sec] || {})[k] = ini[sec][k]; }); cnt[tab]++; }));
addIni('global.ini', 'global.ini', C.G); addIni('user.ini', 'user.ini', C.U); addIni('basic.ini', 'profile/basic.ini', P.basic);
Object.keys(P.files || {}).forEach((n) => { const F = P.files[n]; const ln = n.toLowerCase(); const tab = ln === 'service.json' ? 'service' : /encoder\.json$/.test(ln) ? 'output' : 'misc'; const data = this.ocfgClean(F.data, withSec); put(tab, 'profile/' + n, F.kind, (d) => Object.assign(d, data)); cnt[tab] += this.ocfgLeaves(data); });
if (C.sc) Object.keys(C.sc.keys).forEach((k) => { const tab = /^(DesktopAudioDevice\d|AuxAudioDevice\d)$/.test(k) ? 'audio' : /transition|quick_transitions|preview_locked|scaling|^modules$/.test(k) ? 'trans' : /projector/.test(k) ? 'layout' : 'misc'; const v = this.ocfgClean(C.sc.keys[k], withSec); put(tab, 'sceneCollection/' + C.sc.file, 'sceneCollectionKeys', (d) => { d[k] = v; }); cnt[tab] += /AudioDevice/.test(k) ? 1 : this.ocfgLeaves(v); });
const urlSecret = /[?&#](token|key|jwt|auth|access_token|apikey|api_key|secret)=|streamelements\.com\/overlay\/|streamlabs\.com\/(alert-box|widgets?)\/|\/widgets?\/[^?]*\?.*[a-f0-9]{24,}/i;
(C.scenes || []).forEach((sc0) => { const J = (this._scFull || {})[sc0.file]; if (!J) return; let nHid = 0; const fixUrls = (o) => { if (Array.isArray(o)) return o.map(fixUrls); if (o && typeof o === 'object') { const r = {}; Object.keys(o).forEach((k) => { const v = o[k]; if (!withSec && typeof v === 'string' && /url/i.test(k) && urlSecret.test(v)) { r[k] = ''; nHid++; } else r[k] = fixUrls(v); }); return r; } return o; };
const data = fixUrls(this.ocfgClean(J, withSec)); put('scenes', 'scenes/' + sc0.file, 'sceneFile', (d) => Object.assign(d, data)); cnt.scenes += 1; if (nHid) cnt.scenesHidden = (cnt.scenesHidden || 0) + nHid; });
Object.keys(C.plugins || {}).forEach((r) => { const F = C.plugins[r]; const data = this.ocfgClean(F.data, withSec); put('plugins', r, F.kind, (d) => Object.assign(d, data)); cnt.plugins += this.ocfgLeaves(data); });
return { parts: parts, cnt: cnt, profName: P.name || '', profDir: P.dir || '' }; }
ocfgExport() { const C = this.state.obsCfg || {}; const B = this.ocfgBuild(); const out = {}; this.OCFG_TABS.forEach((t) => { if (C.sel[t[0]] && B.cnt[t[0]]) out[t[0]] = { label: t[1], entries: Object.values(B.parts[t[0]]) }; }); if (!Object.keys(out).length) { this.notify('Nichts ausgewählt'); return; }
const data = { format: 'bl0kz-obs-settings', version: 2, exportedAt: new Date().toISOString(), source: { profile: B.profName, profileDir: B.profDir, sceneCollection: C.sc ? C.sc.name : null, sceneCollectionFile: C.sc ? C.sc.file : null },
howToImport: 'Jeder Eintrag hat ein Ziel (target) und eine Art (kind): ini = Abschnitt/Schlüssel in diese INI-Datei schreiben; json = Schlüssel in diese JSON-Datei übernehmen; sceneCollectionKeys = diese Schlüssel in die aktuelle Szenensammlung übernehmen (Szenen und Quellen bleiben unangetastet). profile/… meint den Ordner des Ziel-Profils, sceneCollection/… die aktive Szenensammlung. OBS muss dafür geschlossen sein.',
removed: 'Stream-Key, Anmeldungen, Tokens, Passwörter und Schlüssel – überall entfernt. Szenen und Quellen sind nicht enthalten.', tabs: out };
try { const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }); const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'obs-einstellungen-' + (B.profName || 'profil').replace(/[^\w\-äöüÄÖÜß ]+/g, '').replace(/\s+/g, '-') + '-' + new Date().toISOString().slice(0, 10) + '.json'; document.body.appendChild(a); a.click(); a.remove(); this.log('OBS', 'OBS-Einstellungen exportiert: ' + Object.keys(out).map((k) => out[k].label).join(', ')); this.notify('OBS-Einstellungen exportiert'); } catch (e) { this.notify('Export fehlgeschlagen: ' + e.message); } }
TT_LABEL = { user: 'Benutzername', message: 'Nachricht', amount: 'Anzahl', tier: 'Stufe', kind: 'Art', reward: 'Belohnung', cost: 'Kosten', currency: 'Währung', level: 'Level', title: 'Titel', winner: 'Gewinner', target: 'Ziel', game: 'Kategorie', total: 'Gesamt verschenkt', color: 'Farbe', rewardPrompt: 'Belohnungs-Text', item: 'Artikel' };
TT_ORDER = { tw: ['tw.follow', 'tw.sub', 'tw.giftbomb', 'tw.bits', 'tw.powerup', 'tw.combo', 'tw.reward', 'tw.raid', 'tw.poll', 'tw.prediction', 'tw.hype', 'tw.shoutoutout', 'tw.shoutout', 'tw.adbreak', 'tw.chat', 'tw.online', 'tw.charity'], yt: ['yt.chat', 'yt.subscriber', 'yt.superchat', 'yt.sticker', 'yt.member', 'yt.milestone', 'yt.gift'], kick: ['kick.chat', 'kick.follow', 'kick.sub', 'kick.kicks', 'kick.reward', 'kick.online'] };
TT_NUM = { amount: 1, cost: 1, level: 1, target: 1, total: 1 };
ttCatalog(plat) { const P = (plat === 'se' ? 'streamelements' : plat) + '.'; const keys = Object.keys(this.TRIG).filter((t) => t.indexOf(P) === 0 && !/\.(cmd|custom|esstatus)$/.test(t)); const ord = this.TT_ORDER[plat] || []; keys.sort((a, b) => { const ia = ord.indexOf(a), ib = ord.indexOf(b); return (ia < 0 ? 999 : ia) - (ib < 0 ? 999 : ib); });
return keys.map((t) => { const d = this.TRIG[t]; const smp = d.sample || {}; const kindF = (d.fields || []).find((f) => f.key === 'kind' && f.options); const chat = /\.chat$/.test(t);
const vars = (d.vars || []).filter((k) => !/^(userLogin|userId|wildcard|wild\d*|args|arg\d+|rewardId|redeemId|data|type|redeemedAt|status|channelId|raw|userInput)$/.test(k));
const fields = vars.map((k) => { const f = { k: k, label: this.TT_LABEL[k] || ({ currency: 'Währung', item: 'Artikel' })[k] || k, def: smp[k] != null ? String(smp[k]) : '', type: k === 'message' ? 'area' : this.TT_NUM[k] ? 'num' : 'text' }; if (k === 'kind' && kindF) { f.type = 'sel'; f.options = kindF.options.filter((o) => o !== 'Alle'); f.def = f.options.indexOf(f.def) >= 0 ? f.def : f.options[0]; } if (k === 'tier' && t === 'tw.sub' || k === 'tier' && t === 'tw.giftbomb') { f.type = 'sel'; f.options = ['1', '2', '3', 'Prime']; f.def = '1'; f.label = 'Stufe (Tier)'; } if (t === 'tw.sub' && k === 'amount') f.label = 'Monate'; if (t === 'streamelements.tip' && k === 'amount') f.label = 'Betrag'; if (/\.(raid)$/.test(t) && k === 'amount') f.label = 'Zuschauer'; if (/\.(bits|powerup|combo)$/.test(t) && k === 'amount') f.label = 'Bits'; if (t === 'tw.adbreak' && k === 'amount') f.label = 'Dauer (Sekunden)'; if (/shoutout/.test(t) && k === 'amount') f.label = 'Zuschauer'; return f; });
if (t === 'tw.reward') fields.push({ k: 'needsInput', label: 'Mit Text-Eingabe', type: 'check', def: '' });
if (t === 'tw.chat') ['Broadcaster', 'Mod', 'VIP', 'Sub'].forEach((b) => fields.push({ k: 'b_' + b.toLowerCase(), label: b, type: 'check', def: '' }));
if (t === 'tw.adbreak') fields.push({ k: 'auto', label: 'Automatisch', type: 'check', def: '' });
return { t: t, plat: plat, name: d.name, chat: chat, fields: fields }; }); }
ttDrag(e, id) { if (!e || (e.target && e.target.closest && e.target.closest('button,input,select'))) return; const ps = this.state.ttPins || []; const p = ps.find((q) => q.id === id); if (!p) return; e.preventDefault(); const sx = e.clientX, sy = e.clientY, ox = p.x, oy = p.y;
this.setState({ ttPins: ps.filter((q) => q.id !== id).concat([p]) });
let raf = 0; const move = (ev) => { const nx = Math.max(0, Math.min(window.innerWidth - 120, ox + ev.clientX - sx)); const ny = Math.max(0, Math.min(window.innerHeight - 60, oy + ev.clientY - sy)); if (raf) cancelAnimationFrame(raf); raf = requestAnimationFrame(() => this.setState((st) => ({ ttPins: (st.ttPins || []).map((q) => (q.id === id ? Object.assign({}, q, { x: nx, y: ny }) : q)) }))); };
const up = () => { window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); }; window.addEventListener('pointermove', move); window.addEventListener('pointerup', up); }
ttFire(card) { const V = Object.assign({}, ((this.state.ttVals || {})[card.t]) || {}); const data = {}; card.fields.forEach((f) => { const v = V[f.k] !== undefined ? V[f.k] : f.def; data[f.k] = v; });
if (card.chat) { const user = String(data.user || ''); const badges = ['broadcaster', 'mod', 'vip', 'sub'].filter((b) => data['b_' + b]).map((b) => ({ set_id: b === 'mod' ? 'moderator' : b === 'sub' ? 'subscriber' : b })); this.onChat(card.plat, { message: { text: String(data.message || '') }, chatter_user_login: user.toLowerCase(), chatter_user_name: user, chatter_user_id: 'test-' + user.toLowerCase(), message_id: 'test-' + (this.uid++), badges: badges }); this.log('System', 'Test-Trigger: ' + card.name + ' („' + String(data.message || '').slice(0, 60) + '“)'); this.notify('Test: ' + card.name); return; }
const d = this.TRIG[card.t]; const full = Object.assign({}, data); if (card.t === 'tw.reward') { full.userLogin = String(full.user).toLowerCase(); full.userId = 'test'; full.wildcard = full.needsInput ? full.message : ''; if (!full.needsInput) full.message = ''; full.redeemId = 'test-' + (this.uid++); }
Object.keys(full).forEach((k) => { if (/^b_|^needsInput$/.test(k)) delete full[k]; });
const n = this.fireTrig(card.t, full, 'Test-Trigger'); this.log('System', 'Test-Trigger: ' + card.name + ' → ' + (n ? n + (n === 1 ? ' Button' : ' Buttons') + ' ausgelöst' : 'kein Button reagiert'), JSON.stringify(full, null, 2)); this.notify(n ? 'Test: ' + card.name + ' · ' + n + ' Button(s)' : 'Test: ' + card.name + ' · kein Button reagiert'); }
importProfileFile(f, cb) {
const rd = new FileReader();
rd.onload = () => { let d; try { d = JSON.parse(rd.result); } catch (e) { this.notify('Keine gültige Profil-Datei'); return; }
if (!d || ['bl0kz-profile', 'streamtool-profile'].indexOf(d.format) < 0) { this.notify('Keine gültige Profil-Datei'); return; }
const parts = this.profParts(d, true); this.setState({ profDlg: { mode: 'import', parts: parts, sel: this.profAllSel(parts, true), data: d, cb: cb || null } }); };
rd.readAsText(f);
}
applyImport(d, sel, cb, targetPid) { const on = (k) => !!sel[k]; d = this.profLegacy(d); const SEC = d.secrets || {};
if (!on('decks')) d = Object.assign({}, d, { decks: null }); else d = Object.assign({}, d, { decks: (d.decks || []).filter((x) => sel['d:' + x.id]) }); if (d.decks && !d.decks.length) d.decks = null;
if (!on('cmds')) d.cmdGroups = null; else { d.cmdGroups = (d.cmdGroups || []).filter((x) => sel['c:' + x.id]); if (!d.cmdGroups.length) d.cmdGroups = null; }
if (!on('vars')) d.vars = null; if (!on('pvars')) d.pvars = null; if (!on('look')) d.settings = null; if (!on('ext')) d.extensions = null; if (!on('obs')) d.obs = null; d.secretsTemp = null;
const twS = on('twitch') && SEC.twitch && SEC.twitch.token ? SEC.twitch : null; const keyS = on('keys') ? (SEC.keys || {}) : {}; const passS = on('obspass') ? (SEC.obsPass || {}) : {};
const id = targetPid || ('p' + (this.uid++)); const P0 = d.profile || {}; const P = on('profile') ? P0 : { name: P0.name };
const extV = Object.assign({}, this.profVal(((d.extensions || {}).values) || {}), keyS.elKey ? { elKey: keyS.elKey } : {}, keyS.gmKey ? { gmKey: keyS.gmKey } : {});
if (twS) { this.tw = this.tw || {}; this.tw[id] = { token: twS.token, refresh: twS.refresh || '', clientId: twS.clientId || this.TW_CLIENT_ID, user: twS.user || {} }; } const twBS = on('twbot') && SEC.twitchBot && SEC.twitchBot.token ? SEC.twitchBot : null; if (twBS) { this.twBot = this.twBot || {}; this.twBot[id] = { token: twBS.token, refresh: twBS.refresh || '', clientId: twBS.clientId || this.TW_CLIENT_ID, user: twBS.user || {} }; }
this.setState((st) => ({ pkeys: Object.assign({}, st.pkeys || {}, { [id]: Object.assign({}, targetPid ? {} : {}, extV) }), seTok: keyS.seTok ? Object.assign({}, st.seTok || {}, { [id]: keyS.seTok }) : st.seTok }));
this.savedD = {}; this.savedG = {}; this.btnVars = {};
const twU = twS ? (twS.user || {}) : null; const newP = { id: id, name: P.name || 'Importiertes Profil', login: twU ? (twU.login || '') : '', tw: !!twS, twName: twU ? (twU.display_name || '') : '', bot: !!twBS, botLogin: twBS ? ((twBS.user || {}).login || '') : '', botName: twBS ? ((twBS.user || {}).display_name || '') : '', botChat: !!P.botChat, avatar: P.avatar || (twU && twU.profile_image_url) || '', favs: P.favs || [] };
this.setState((st) => ({ profiles: targetPid ? st.profiles.map((pp) => (pp.id === targetPid ? Object.assign({}, pp, newP, { avatar: newP.avatar || pp.avatar, login: newP.login || pp.login, tw: newP.tw || pp.tw }) : pp)) : st.profiles.concat([newP]), activePid: id,
decks: d.decks || st.decks, deckId: (d.decks && d.decks[0] && d.decks[0].id) || st.deckId, cmdGroups: d.cmdGroups || st.cmdGroups, cgId: (d.cmdGroups && d.cmdGroups[0] && d.cmdGroups[0].id) || st.cgId,
vars: d.vars ? d.vars.concat(st.vars.filter((v) => /^(stream|obs)\./.test(v.name))) : st.vars, pvars: d.pvars || st.pvars || {},
obsConns: Array.isArray(d.obs) && d.obs.length ? d.obs.map((o, i) => ({ id: 'o' + (this.uid++), name: o.name || 'OBS ' + (i + 1), host: o.host || 'localhost', port: String(o.port || '4455'), pass: passS[o.name] || '', connected: false, auto: o.auto !== false })) : st.obsConns.map((c) => (passS[c.name] ? Object.assign({}, c, { pass: passS[c.name] }) : c)), catColors: (d.settings || {}).catColors || st.catColors,
hlColor: (d.settings || {}).hlColor || st.hlColor, sideW: Math.max(220, Math.min(480, parseInt((d.settings || {}).sideW, 10) || st.sideW)), qiColor: (d.settings || {}).qiColor || st.qiColor, hoverColor: (d.settings || {}).hoverColor || st.hoverColor, handleColor: (d.settings || {}).handleColor || st.handleColor,
tg: Object.assign({}, st.tg, this.profTg((d.settings || {}).tg || {})), val: targetPid ? Object.assign({}, st.val, extV) : st.val, extRemoved: d.extensions ? ((d.extensions || {}).removed || []).reduce((o, k) => { o[k] = true; return o; }, {}) : st.extRemoved, elData: null, btnId: null, editorOpen: false, view: 'dash' }));
if (on('stats') && d.stats) this.setState((st) => ({ stats: Object.assign({}, st.stats || {}, { [id]: { ev: (d.stats.ev || []).slice(-150000), names: d.stats.names || {}, streams: d.stats.streams || [] } }) }));
this.notify('Profil „' + (P.name || 'Importiert') + '“ ' + (targetPid ? 'überschrieben' : 'als neues Profil angelegt') + (twS ? ' – Twitch verbunden' : targetPid ? '' : ' – Twitch bitte neu verbinden')); if (cb) cb(id); this.log('System', 'Profil „' + (P.name || 'Importiert') + '“ importiert' + (targetPid ? ' (aktuelles Profil überschrieben, Auto-Backup im Verlauf)' : ' (neues Profil)') + (twS ? ' · mit Twitch-Verbindung' : '') + (Object.keys(keyS).length ? ' · mit API-Schlüsseln' : ''));
setTimeout(() => { if (twS) { try { this.twChatStart(id); this.twPollViewers(id); this.twLoadRewards(true); } catch (e) { /* Twitch */ } } if (Object.keys(passS).length) (this.state.obsConns || []).forEach((o) => { if (o.auto && this.obsConnect) { try { this.obsConnect(o); } catch (e) { /* später */ } } }); }, 400);
}
setupSet(patch) { this.setState((st) => ({ setup: Object.assign({}, st.setup || {}, patch) })); }
setupNext() {
const S = this.state.setup || {}; const st = S.step || 1;
if (st === 1) { const nm = (S.name || '').trim(); if (!nm) { this.setupSet({ err: 'Bitte gib deinem Profil einen Namen.' }); return; }
let pid = S.pid; if (!pid) { pid = 'p' + (this.uid++); this.setState((x) => ({ profiles: x.profiles.concat([{ id: pid, name: nm, login: '', tw: false, yt: false, kick: false, bot: false, botChat: false, avatar: S.avatar || '', favs: [] }]), activePid: pid, lastPid: pid })); this.log('System', 'Profil „' + nm + '“ angelegt'); }
else this.setState((x) => ({ profiles: x.profiles.map((pp) => (pp.id === pid ? Object.assign({}, pp, { name: nm, avatar: S.avatar || pp.avatar }) : pp)) }));
this.setupSet({ step: 2, pid: pid, err: '' }); return; }
if (st === 2) { this.setupSet({ step: 3, err: '' }); return; }
if (st === 3) { this.setupSet({ step: 4, err: '' }); return; }
if (st === 4) { this.setState((x) => ({ tg: Object.assign({}, x.tg, { autoBackup: !!S.backup }), val: Object.assign({}, x.val, { keep: '10' }, S.backup ? { interval: 'Bei jedem Start' } : {}), setup: null, view: 'dash', editorOpen: false })); this.notify('Einrichtung abgeschlossen – viel Spaß!'); }
}
notify(msg) { clearTimeout(this.tt); this.log('System', msg); this.setState({ toast: msg }); this.tt = setTimeout(() => this.setState({ toast: '' }), 2600); }
deck() { return this.state.decks.find((d) => d.id === this.state.deckId) || this.state.decks[0] || { id: '', name: '', cols: 4, rows: 3, active: true, slots: [] }; }
updateDeck(id, fn) { this.setState((s) => ({ decks: s.decks.map((d) => (d.id === id ? fn(d) : d)) })); }
bvKey(id) { const all = [].concat.apply([], (this.state.decks || []).map((d) => d.slots || [])).filter(Boolean); const b = all.find((x) => String((x.opts || {}).btnId || '') === id) || all.find((x) => String((x.opts || {}).btnId || '').toLowerCase() === String(id).toLowerCase()); return b ? { id: String(b.opts.btnId), b: b } : { id: id, b: null }; }
bvObj(id) { const k = this.bvKey(id).id; this.btnVars = this.btnVars || {}; if (!this.btnVars[k]) this.btnVars[k] = Object.assign({}, (this.state.pvars || {})[k] || {}); return this.btnVars[k]; }
bvSave(id) { const r = this.bvKey(id); const k = r.id; const keep = !!(r.b && r.b.opts && r.b.opts.persist); const cur = (this.state.pvars || {})[k]; if (!keep && !cur) return; this.setState((st) => { const pv = Object.assign({}, st.pvars || {}); if (keep) pv[k] = Object.assign({}, (this.btnVars || {})[k] || {}); else delete pv[k]; return { pvars: pv }; }); }
updateBtnById(bid, fn) { this.recordHist(bid); this.updateDeck(this.state.deckId, (d) => Object.assign({}, d, { slots: d.slots.map((b) => (b && b.id === bid ? fn(b) : b)) })); }
updateBtn(fn) { this.updateBtnById(this.state.btnId, fn); }
setBlocks(fn) {
this.updateBtn((b) => {
const before = {}; b.blocks.forEach((x) => { before[x.id] = true; });
const after = fn(b.blocks);
const fresh = after.filter((x) => !before[x.id]).map((x) => x.id);
if (fresh.length) this.pendingFlash = fresh;
try { const nmB = (x) => ((this.B[x.type] || {}).name || x.type) + (x.type === 'core.group' && x.title ? ' „' + x.title + '“' : ''); const aIds = {}; after.forEach((x) => { aIds[x.id] = true; });
const added = after.filter((x) => !before[x.id]); const removed = b.blocks.filter((x) => !aIds[x.id]); const posOf = (a, id) => a.findIndex((x) => x.id === id);
const moved = after.filter((x) => before[x.id] && (posOf(b.blocks, x.id) !== posOf(after, x.id) || (b.blocks.find((y) => y.id === x.id) || {}).parent !== x.parent));
const bits = []; if (added.length) bits.push('+' + added.length + ' (' + added.slice(0, 3).map((x) => nmB(x) + ' an Pos. ' + (posOf(after, x.id) + 1)).join(', ') + (added.length > 3 ? ' …' : '') + ')'); if (removed.length) bits.push('−' + removed.length + ' (' + removed.slice(0, 3).map(nmB).join(', ') + (removed.length > 3 ? ' …' : '') + ')');
if (!added.length && !removed.length && moved.length) bits.push('verschoben: ' + moved.slice(0, 3).map((x) => nmB(x) + ' → Pos. ' + (posOf(after, x.id) + 1)).join(', '));
if (bits.length) this.dbg('Editor', '„' + (b.label || 'Button') + '“ · ' + bits.join(' · ') + ' · jetzt ' + after.length + ' Blöcke'); } catch (e) { /* nur Log */ }
return Object.assign({}, b, { blocks: after });
});
setTimeout(() => {
if (!this.pendingFlash) return;
const ids = this.pendingFlash; this.pendingFlash = null;
this.setState({ flash: ids });
clearTimeout(this.flt); this.flt = setTimeout(() => this.setState({ flash: [] }), 1500);
}, 0);
}
updateBlock(id, patch) { this.setBlocks((a) => a.map((x) => (x.id === id ? Object.assign({}, x, patch) : x))); }
setDraft(patch) { this.setState((s) => ({ modal: Object.assign({}, s.modal, patch) })); }
readImage(e, fn) { const file = e.target.files && e.target.files[0]; if (!file) return; const r = new FileReader(); r.onload = () => fn(r.result); r.readAsDataURL(file); }
tint(hex, a) { const n = parseInt(hex.slice(1), 16); return 'rgba(' + (n >> 16) + ',' + ((n >> 8) & 255) + ',' + (n & 255) + ',' + a + ')'; }
segEnd(arr, idx) { const inside = {}; inside[arr[idx].id] = true; let e = idx + 1; while (e < arr.length && inside[arr[e].parent]) { inside[arr[e].id] = true; e++; } return e; }
target(arr, key, pos) {
if (key === 'list-end') return { index: arr.length, parent: null };
if (key.indexOf('then:') === 0 || key.indexOf('else:') === 0) { const br = key.slice(0, 4); const gid = key.slice(5); const gi = arr.findIndex((x) => x.id === gid); const e = this.segEnd(arr, gi); let fe = -1; for (let j = gi + 1; j < e; j++) { if (arr[j].branch === 'else') { fe = j; break; } } if (fe < 0) fe = e; return br === 'then' ? { index: fe, parent: gid, branch: 'then' } : { index: e, parent: gid, branch: 'else' }; }
if (key.indexOf('end:') === 0) { const gid = key.slice(4); const gi = arr.findIndex((x) => x.id === gid); return { index: this.segEnd(arr, gi), parent: gid }; }
const idx = arr.findIndex((x) => x.id === key);
if (idx < 0) return { index: arr.length, parent: null };
const b = arr[idx];
if (this.B[b.type].group) {
if (pos === 'before') return { index: idx, parent: b.parent || null, branch: b.branch };
return b.collapsed ? { index: this.segEnd(arr, idx), parent: b.parent || null, branch: b.branch } : { index: idx + 1, parent: b.id, branch: this.B[b.type].branches ? 'then' : undefined };
}
return { index: pos === 'before' ? idx : idx + 1, parent: b.parent || null, branch: b.parent ? (b.branch || (this.B[(arr.find((x) => x.id === b.parent) || {}).type || 'core.wait'].branches ? 'then' : undefined)) : undefined };
}
insertSeg(arr, seg, t) {
if (arr.length + seg.length > 500) { setTimeout(() => this.notify('Maximal 500 Blöcke pro Button – ' + (arr.length + seg.length - 500) + ' zu viel.'), 0); return arr; }
const a = arr.slice();
const ids = {}; seg.forEach((x) => { ids[x.id] = true; });
const out = seg.map((x) => (ids[x.parent] ? x : Object.assign({}, x, { parent: t.parent, branch: t.parent ? t.branch : undefined })));
a.splice.apply(a, [t.index, 0].concat(out));
return a;
}
gc(k) { const d = this.B[k.type]; return k.color || (d && d.ctl ? ({ SWITCH: '#3fb6c9', CASE: '#3fb6c9', TRY: '#d65b7a' }[d.ctl] || '#4fb07e') : d && d.branches ? '#e0a53a' : '#8b7bff'); }
hl() { return this.state.hlColor || '#ff0082'; }
catCol(name) { const c = this.CATS.find((x) => x.name === name); return (this.state.catColors && this.state.catColors[name]) || (c ? c.color : '#c3c9df'); }
editSnapOf(bid) { const b = this.deck().slots.find((x) => x && x.id === bid); return b ? JSON.stringify(b) : ''; }
cloneSeg(seg) {
const map = {};
return seg.map((x) => { const nid = 'k' + (this.uid++); map[x.id] = nid; return Object.assign({}, x, { id: nid, values: Object.assign({}, x.values), parent: x.parent && map[x.parent] ? map[x.parent] : x.parent }); });
}
moveSeg(arr, fromId, t) {
const a = arr.slice();
const s0 = a.findIndex((x) => x.id === fromId);
const s1 = this.segEnd(a, s0);
if (t.index > s0 && t.index < s1) return arr;
for (let j = s0; j < s1; j++) { if (a[j].id === t.parent && j !== s0) return arr; }
if (t.parent === fromId) return arr;
const seg = a.splice(s0, s1 - s0);
let idx = t.index;
if (idx > s0) idx -= Math.min(seg.length, idx - s0);
return this.insertSeg(a, seg, { index: idx, parent: t.parent === fromId ? null : t.parent, branch: t.parent === fromId ? undefined : t.branch });
}
gapOf(c, r) { const m = Math.max(c, r); return m >= 20 ? 3 : m >= 12 ? 5 : m >= 7 ? 9 : 14; }
gridGeom() {
if (!this.gridEl) return null;
const d = this.deck(); const R = this.gridEl.getBoundingClientRect(); const gap = this.gapOf(d.cols, d.rows);
const cw = (R.width - gap * (d.cols - 1)) / d.cols; const ch = (R.height - gap * (d.rows - 1)) / d.rows;
return { R: R, gap: gap, cw: cw, ch: ch, cols: d.cols, rows: d.rows };
}
dropRect(ev) {
const g = this.gridGeom(); const dg = this.drag;
if (!g || !dg || dg.kind !== 'button') return null;
const d = this.deck(); const mb = d.slots[dg.index]; if (!mb) return null;
const w = mb.w || 1, h = mb.h || 1, grab = dg.grab || { dx: 0, dy: 0 };
const pc = Math.floor((ev.clientX - g.R.left + g.gap / 2) / (g.cw + g.gap));
const pr = Math.floor((ev.clientY - g.R.top + g.gap / 2) / (g.ch + g.gap));
const c = Math.max(0, Math.min(g.cols - w, pc - grab.dx)), r = Math.max(0, Math.min(g.rows - h, pr - grab.dy));
return { c: c, r: r, w: w, h: h };
}
cellsOf(d) {
const occ = this.occOf(d.slots, d.cols, d.rows);
const out = [];
d.slots.forEach((b, i) => {
if (i >= d.cols * d.rows || (!b && occ[i] >= 0)) return;
out.push({ color: b ? (b.active === false ? '#4a4566' : b.color) : '#2a2550', gc: (i % d.cols + 1) + ' / span ' + (b ? (b.w || 1) : 1), gr: (Math.floor(i / d.cols) + 1) + ' / span ' + (b ? (b.h || 1) : 1) });
});
return out;
}
occOf(a, cols, rows) {
const occ = new Array(cols * rows).fill(-1);
a.forEach((b, i) => { if (!b || i >= cols * rows) return; const c = i % cols, r = Math.floor(i / cols); for (let y = r; y < Math.min(rows, r + (b.h || 1)); y++) for (let x = c; x < Math.min(cols, c + (b.w || 1)); x++) occ[y * cols + x] = i; });
return occ;
}
fits(a, cols, rows, rc, ownIdx) {
if (rc.c < 0 || rc.r < 0 || rc.c + rc.w > cols || rc.r + rc.h > rows) return false;
const occ = this.occOf(a, cols, rows);
for (let y = rc.r; y < rc.r + rc.h; y++) for (let x = rc.c; x < rc.c + rc.w; x++) { const o = occ[y * cols + x]; if (o >= 0 && o !== ownIdx) return false; }
return true;
}
normalize(a, cols, rows) {
const n = cols * rows; const out = new Array(n).fill(null); const occ = new Array(n).fill(false);
const place = (b, i) => { const c = i % cols, r = Math.floor(i / cols); const w = Math.min(b.w || 1, cols - c), h = Math.min(b.h || 1, rows - r); for (let y = r; y < r + h; y++) for (let x = c; x < c + w; x++) if (occ[y * cols + x]) return false; for (let y = r; y < r + h; y++) for (let x = c; x < c + w; x++) occ[y * cols + x] = true; out[i] = Object.assign({}, b, { w: w, h: h }); return true; };
const pending = [];
a.forEach((b, i) => { if (!b) return; if (i >= n || !place(b, i)) pending.push(b); });
pending.forEach((b) => { const j = occ.indexOf(false); if (j >= 0) place(Object.assign({}, b, { w: 1, h: 1 }), j); });
return out;
}
startBtnResize(bid, dir) {
return (e) => {
e.preventDefault(); e.stopPropagation();
this.resizingBtn = true;
const mv = (ev) => {
const d = this.deck(); const cols = d.cols, rows = d.rows;
const i = d.slots.findIndex((x) => x && x.id === bid); if (i < 0 || !this.gridEl) return;
const b = d.slots[i];
const R = this.gridEl.getBoundingClientRect(); const gap = cols >= 7 ? 10 : 16;
const cw = (R.width - gap * (cols - 1)) / cols; const ch = cw * 0.75;
const pc = Math.max(0, Math.min(cols - 1, Math.floor((ev.clientX - R.left + gap / 2) / (cw + gap))));
const pr = Math.max(0, Math.min(rows - 1, Math.floor((ev.clientY - R.top + gap / 2) / (ch + gap))));
let c1 = i % cols, r1 = Math.floor(i / cols), c2 = c1 + (b.w || 1) - 1, r2 = r1 + (b.h || 1) - 1;
if (dir.indexOf('r') >= 0) c2 = Math.max(c1, pc);
if (dir.indexOf('l') >= 0) c1 = Math.min(c2, pc);
if (dir.indexOf('b') >= 0) r2 = Math.max(r1, pr);
if (dir.indexOf('t') >= 0) r1 = Math.min(r2, pr);
const rc = { c: c1, r: r1, w: c2 - c1 + 1, h: r2 - r1 + 1 };
if (rc.w === (b.w || 1) && rc.h === (b.h || 1) && rc.c === i % cols && rc.r === Math.floor(i / cols)) return;
if (!this.fits(d.slots, cols, rows, rc, i)) return;
this.updateDeck(d.id, (x) => { const a = x.slots.slice(); a[i] = null; a[rc.r * cols + rc.c] = Object.assign({}, b, { w: rc.w, h: rc.h }); return Object.assign({}, x, { slots: a }); });
};
const up = () => { window.removeEventListener('mousemove', mv); window.removeEventListener('mouseup', up); document.body.style.cursor = ''; setTimeout(() => { this.resizingBtn = false; }, 0); };
document.body.style.cursor = dir === 'r' || dir === 'l' ? 'ew-resize' : (dir === 'b' || dir === 't' ? 'ns-resize' : 'nwse-resize');
window.addEventListener('mousemove', mv); window.addEventListener('mouseup', up);
};
}
commitGrid(k) { const d = this.deck(); const g = this.state.gridDraft || {}; const raw = g[k]; const cur = k === 'cols' ? d.cols : d.rows;
const v = Math.max(1, Math.min(50, parseInt(raw, 10) || cur));
this.setState((st) => { const n = Object.assign({}, st.gridDraft || {}); delete n[k]; return { gridDraft: n }; });
if (raw !== undefined && v !== cur) { if (k === 'cols') this.resize(v - cur, 0); else this.resize(0, v - cur); } }
resize(dc, dr) {
const d = this.deck(); const oc = d.cols, orw = d.rows;
const cols = Math.max(1, Math.min(50, d.cols + dc));
const rows = Math.max(1, Math.min(50, d.rows + dr));
if (cols === oc && rows === orw) return;
const out = new Array(cols * rows).fill(null); const blocked = [];
d.slots.forEach((b, i) => { if (!b) return; const c = i % oc, r = Math.floor(i / oc); if (c + (b.w || 1) > cols || r + (b.h || 1) > rows) blocked.push(b.id); else out[r * cols + c] = b; });
if (blocked.length) { this.gridBlock(blocked); return; }
this.setState({ shrinkBlocked: false, gridBlocked: null });
this.updateDeck(d.id, (x) => Object.assign({}, x, { cols: cols, rows: rows, slots: out }));
}
gridBlock(ids) { clearTimeout(this.gbT); this.setState({ gridBlocked: ids, shrinkBlocked: true, gbKey: (this.state.gbKey || 0) + 1 }); this.gbT = setTimeout(() => this.setState({ gridBlocked: null, shrinkBlocked: false }), 1400); }
start(kind, data) {
return (e) => {
if (this.resizingBtn) { e.preventDefault(); return; }
e.stopPropagation();
try { e.dataTransfer.setData('text/plain', kind); e.dataTransfer.effectAllowed = 'copyMove'; } catch (x) {}
this.drag = Object.assign({ kind: kind }, data); this.dragDropped = false; if (kind === 'lib' || kind === 'block') this.dbg('Editor', 'Ziehen gestartet · ' + (kind === 'lib' ? 'aus Bibliothek: ' + ((this.B[data.type] || {}).name || data.type) : 'Block verschieben'));
setTimeout(() => this.dragCls(true), 0);
};
}
dragCls(on) { if (typeof document === 'undefined') return; const r = document.querySelector('[data-approot]'); if (r) r.classList.toggle('dragging', !!on && !!this.drag); }
isBD() { const d = this.drag; return !!d && (d.kind === 'lib' || d.kind === 'block'); }
ovPaint(key, pos) { (this._ovEls || []).forEach((x) => { x[0].style[x[1]] = x[2]; }); this._ovEls = []; if (key == null || typeof document === 'undefined') return; const A = this.props.accent ?? '#7c6cff'; const sel = '[data-ov="' + String(key + '|' + pos).replace(/["\\]/g, '\\$&') + '"]';
document.querySelectorAll(sel).forEach((el) => { const set = (k, v) => { this._ovEls.push([el, k, el.style[k]]); el.style[k] = v; }; const kd = el.getAttribute('data-ovk'); if (kd === 'line') set('background', A); else if (kd === 'zone') { set('borderColor', A); set('background', 'rgba(124,108,255,.12)'); } else if (kd === 'lbl') { set('boxShadow', 'inset 0 0 0 1px ' + A); set('background', 'rgba(124,108,255,.18)'); } }); }
setOver(kind, index, pos) {
if (kind === 'block') { const v = this._ov; if (!v || v.index !== index || v.pos !== pos) { this._ov = { index: index, pos: pos }; this.ovPaint(index, pos); } return; }
const o = this.state.over;
if (!o || o.kind !== kind || o.index !== index || o.pos !== pos) { this.setState({ over: { kind: kind, index: index, pos: pos } }); if (kind === 'block' && this.drag) this.dbg('Editor', 'Ziel: ' + this.overName(index, pos)); }
}
half(e) { const r = e.currentTarget.getBoundingClientRect(); return e.clientY > r.top + r.height / 2; }
move(arr, from, to) { const a = arr.slice(); const it = a.splice(from, 1)[0]; a.splice(from < to ? to - 1 : to, 0, it); return a; }
end() { const dg = this.drag; const ov0 = this._ov; this._ov = null; this.ovPaint(null); if (dg && (dg.kind === 'lib' || dg.kind === 'block') && !this.dragDropped) { const o = ov0 ? Object.assign({ kind: 'block' }, ov0) : this.state.over; this.dbg('Editor', 'Ziehen beendet ohne Ablegen' + (o && o.kind === 'block' ? ' · letztes Ziel war ' + this.overName(o.index, o.pos) + ' – der Browser hat dort kein Ablegen gemeldet' : ' · kein Ziel')); } this.dragDropped = false; this.drag = null; this.dragCls(false); const Q = this._dbgQ || []; this._dbgQ = null; Q.forEach((x) => this.log('Debug', x[0] + ' · ' + x[1], x[2])); if (this.state.over) this.setState({ over: null }); }
dropDeck(index) {
if (!this.drag || this.drag.kind !== 'deck') return;
const from = this.drag.index;
this.setState((s) => ({ decks: this.move(s.decks, from, index) }));
this.end();
}
overName(key, pos) { const d = this.deck(); const b = d && (d.slots || []).find((x) => x && x.id === this.state.btnId); const all = (b && b.blocks) || []; const k = all.find((x) => x.id === key); const p = pos === 'before' ? 'vor' : pos === 'after' ? 'nach' : pos === 'in' ? 'in' : pos; if (k) return p + ' „' + ((this.B[k.type] || {}).name || k.type) + '“ (Pos. ' + (all.indexOf(k) + 1) + ')'; return p + ' ' + String(key).replace(/^end:.*/, 'Ende der Kategorie').replace(/^(then|else):.*/, 'Zweig $1').replace(/^__end$/, 'Ende der Liste'); }
dropBlock(key, pos) {
const dg = this.drag;
this.dragDropped = true;
if (!dg || (dg.kind !== 'block' && dg.kind !== 'lib')) { this.dbg('Editor', 'Ablegen ignoriert · kein gültiges Ziehen aktiv (' + (dg ? dg.kind : 'nichts') + ')'); return; }
this.dbg('Editor', 'Abgelegt · ' + this.overName(key, pos));
this.setBlocks((arr) => {
const t = this.target(arr, key, pos);
if (dg.kind === 'lib') return this.insertSeg(arr, [this.mk(dg.type)], t);
return this.moveSeg(arr, dg.id, t);
});
this.end();
}
run(bid, source, init) {
const d = this.deck();
let b = d.slots.find((x) => x && x.id === (bid || this.state.btnId));
if (!b) (this.state.decks || []).some((dk) => { b = (dk.slots || []).find((x) => x && x.id === bid); return !!b; });
if (!b) return;
if (this.cool && this.cool[b.id] > Date.now()) { this.log('Button', '„' + b.label + '“ ist noch ' + Math.ceil((this.cool[b.id] - Date.now()) / 1000) + ' s in der Abklingzeit (Overtime)'); return; }
if (!/test/i.test(String(source || ''))) { const dk0 = (this.state.decks || []).find((x) => (x.slots || []).some((y) => y && y.id === b.id)) || {}; this.statAdd('btn', b.id, { label: b.label, deck: dk0.name || '', deckId: dk0.id || '' }); }
const byIdR = {}; b.blocks.forEach((x) => { byIdR[x.id] = x; });
const off = {}; b.blocks.forEach((x) => { let p = x.parent; while (p && byIdR[p]) { if (byIdR[p].active === false) { off[x.parent] = true; } p = byIdR[p].parent; } });
const offSelf = (x) => { if (x.active === false) return true; let p = x.parent; while (p && byIdR[p]) { if (byIdR[p].active === false) return true; p = byIdR[p].parent; } return false; };
const rawL = Object.assign({}, init || {}); let varHook = null;
const locals = new Proxy(rawL, { set: (t, k, v) => { const had = Object.prototype.hasOwnProperty.call(t, k); const old = t[k]; t[k] = v; if (varHook && typeof k === 'string' && (!had || old !== v)) varHook(k, had, v, false); return true; }, deleteProperty: (t, k) => { const had = Object.prototype.hasOwnProperty.call(t, k); delete t[k]; if (had && varHook && typeof k === 'string') varHook(k, true, undefined, true); return true; } });
this.runCtx = this.runCtx || new WeakMap(); this.runCtx.set(locals, { b: b, seen: {} });
const getVar = (n) => { if (/^global\./i.test(n) && !('global' in locals)) return this.pathGet({}, n.slice(7), (root) => { const f = this.state.vars.find((x) => x.name === root); return f ? f.value : (root === 'obs' ? this.sysObs() : undefined); }); const r = this.pathGet(locals, n, (root) => { const f = this.state.vars.find((x) => x.name === root); return f ? f.value : (root === 'obs' ? this.sysObs() : undefined); }); if (r !== undefined) return r; const i = String(n).indexOf('.'); if (i > 0) { const bvs = Object.assign({}, this.state.pvars || {}, this.btnVars || {}); const id = n.slice(0, i); const k = bvs[id] ? id : Object.keys(bvs).find((x) => x.toLowerCase() === id.toLowerCase()); if (k) return this.pathGet(bvs[k], n.slice(i + 1)); } return undefined; };
const str = (x) => (x === undefined || x === null ? '' : typeof x === 'object' ? JSON.stringify(x) : String(x));
const val = (v) => String(v == null ? '' : v).replace(/\/\$([A-Za-z_][\w.\[\]]*)\$\//g, '{$1}').replace(/\{([A-Za-z_][\w.]*(?:\[\d+\][\w.]*)*)\}/g, (m, n) => { const r = getVar(n); return r === undefined ? '' : str(r); });
const yWarned = {}; const yWarn = (key, nm, raw) => { const id = key + '|' + nm + '|' + raw; if (yWarned[id]) return; yWarned[id] = 1; this.log('Debug', nm ? 'Gelbes Feld „' + key + '“: Variable „' + nm + '“ gibt es (noch) nicht – leer verwendet. Text gehört in \'Anführungszeichen\'.' : 'Gelbes Feld „' + key + '“: „' + String(raw).slice(0, 80) + '“ ist kein gültiger Ausdruck – als Text verwendet. Text gehört in \'Anführungszeichen\', Variablen ohne Klammern.'); };
const kids = {}; b.blocks.forEach((x) => { const p = x.parent && byIdR[x.parent] ? x.parent : '_root'; (kids[p] = kids[p] || []).push(x); });
const estList = (list) => { let t = 0, end = 0, unk = false; const mo = [];
const one = (x) => { if (offSelf(x)) return; const d = this.B[x.type]; const dl = Math.max(0, parseInt(val(x.delay), 10) || 0); const v = x.values || {}; const num = (q) => Math.max(0, parseInt(val(q), 10) || 0);
if (d.group && !d.branches && !d.ctl || x.type === 'core.try') { const r = estList(kids[x.id] || []); end = Math.max(end, t + r.end); t += r.t; unk = unk || r.unk; return; }
if (d.branches) { const a = estList((kids[x.id] || []).filter((y) => (y.branch || 'then') === 'then')), c = estList((kids[x.id] || []).filter((y) => y.branch === 'else')); t += dl; end = Math.max(end, t + Math.max(a.end, c.end)); t += Math.max(a.t, c.t); unk = unk || a.unk || c.unk; return; }
if (x.type === 'core.switch') { let mt = 0, me = 0; (kids[x.id] || []).forEach((cs) => { const r = estList(kids[cs.id] || []); mt = Math.max(mt, r.t); me = Math.max(me, r.end); unk = unk || r.unk; }); t += dl; end = Math.max(end, t + me); t += mt; return; }
if (x.type === 'core.repeat' || x.type === 'core.reenable') { const r = estList(kids[x.id] || []); const n = Math.min(100000, num(v.n)); t += dl; const per = r.t + (x.type === 'core.reenable' ? num(v.ms) : 0); end = Math.max(end, t + Math.max(0, n - 1) * per + r.end); t += n * r.t + (x.type === 'core.reenable' ? Math.max(0, n - 1) * num(v.ms) : 0); unk = unk || r.unk; return; }
if (x.type === 'core.while' || WAITS[x.type] && x.type !== 'core.wait' && x.type !== 'core.waitMotion' && x.type !== 'core.waitFor' || x.type === 'core.waitFor' && /Variable|Medien/.test(v.mode || '')) { unk = true; t += dl; return; }
if (x.type === 'core.wait' || x.type === 'core.waitFor' && v.mode === 'Zeit') { t += dl + num(v.ms); return; }
if (x.type === 'core.waitFor' && v.mode === 'Animationen') { t += dl; t = mo.reduce((m, e) => Math.max(m, e), t); return; }
if (x.type === 'core.waitFor' && v.mode === 'Sound') { t += dl; return; }
if (x.type === 'core.waitMotion') { t += dl; const mx = mo.reduce((m, e) => Math.max(m, e), t); t = mx; return; }
if (d.tw && d.out) { t += dl + 300; return; }
const md = d.sub === 'Animation' ? num(v.dur) : 0; if (md) mo.push(t + dl + md); end = Math.max(end, t + dl + md);
};
list.forEach(one); return { t: t, end: Math.max(end, t), unk: unk }; };
const WAITS = { 'core.waitFor': 1, 'core.wait': 1, 'core.waitMotion': 1, 'core.waitVarExists': 1, 'core.waitVarIs': 1, 'core.askChoice': 1, 'core.askInput': 1, 'core.askDialog': 1 };
const estR = estList(kids._root || []);
const total = b.blocks.filter((x) => !this.B[x.type].group || this.B[x.type].ctl || this.B[x.type].branches).length;
this.timers = this.timers || {};
clearTimeout(this.timers[b.id]);
this.runKill = this.runKill || {}; if (this.runKill[b.id]) this.runKill[b.id]();
clearTimeout(this.litT); this.light([]);
const tok = { dead: false };
this.perfMark('Button', b.label);
const entry = { key: 'r' + (this.uid++), kind: 'button', bid: b.id, label: b.label, color: b.color, source: source || 'Test', step: 0, total: total, start: Date.now(), est: estR.unk ? -1 : Math.max(450, estR.end) };
this.setState((st) => ({ activeRuns: st.activeRuns.filter((x) => !(x.kind === 'button' && x.bid === b.id)).concat([entry]), rings: Object.assign({}, st.rings, { [b.id]: { key: entry.key, est: entry.est, hold: /gehalten/.test(source || '') } }) }));
this.log('Button', 'Button „' + b.label + '“ ausgelöst · ' + (source || 'Test'), '', { bid: b.id });
let finished = false;
const snap = () => { const o = {}; Object.keys(locals).forEach((k) => { o[k] = str(locals[k]); }); const tk = Object.keys(init || {}); this.setState((st) => ({ lastLocals: Object.assign({}, st.lastLocals, { [b.id]: o }), lastTrig: Object.assign({}, st.lastTrig, { [b.id]: tk }) })); };
let snapT = null; const snapSoon = () => { if (snapT) return; snapT = setTimeout(() => { snapT = null; snap(); }, 120); };
let curSrc = 'Start'; const vSet = {}; const vDel = []; let vT = null;
const vShow = (x) => { let t; if (x !== null && typeof x === 'object') { try { t = JSON.stringify(x); } catch (e) { t = String(x); } } else t = String(x); return t; };
const flushV = () => { vT = null; if (vDel.length) { const by = {}; vDel.splice(0).forEach((d) => { (by[d.src] = by[d.src] || []).push('{' + d.k + '}'); }); Object.keys(by).forEach((sv) => this.log('Variablen', '„' + b.label + '“ · gelöscht: ' + by[sv].join(', ') + ' · ' + sv)); }
Object.keys(vSet).forEach((k) => { const e = vSet[k]; delete vSet[k]; const full = vShow(e.val); const short = full.length > 90 ? full.slice(0, 90) + ' …' : full; this.log('Variablen', '„' + b.label + '“ · {' + k + '} ' + (e.isNew ? 'neu' : 'geändert') + ' = ' + short + (e.n > 1 ? ' (' + e.n + '× gesetzt)' : '') + ' · ' + e.src, full.length > 90 ? full : ''); }); };
varHook = (k, had, v, del) => { if (del) { delete vSet[k]; vDel.push({ k: k, src: curSrc }); } else { const e = vSet[k] || (vSet[k] = { n: 0, isNew: !had, src: curSrc }); e.val = v; e.n++; } snapSoon(); if (!vT) vT = setTimeout(flushV, 150); };
const finish = () => { if (finished) return; finished = true; if (this._logRef && this._logRef.bid === b.id) this._logRef = null; tok.dead = true; const left = entry.est > 0 ? Math.max(0, entry.start + entry.est - Date.now()) : 0; if (!/gehalten/.test(source || '')) setTimeout(() => this.setState((st) => { if (!st.rings || !st.rings[b.id] || st.rings[b.id].key !== entry.key) return null; const r = Object.assign({}, st.rings); delete r[b.id]; return { rings: r }; }), left + 120); if (this.runKill[b.id] === kill) delete this.runKill[b.id]; snap(); this.setState((st) => ({ activeRuns: st.activeRuns.filter((x) => x.key !== entry.key) })); clearTimeout(this.litT); this.litT = setTimeout(() => { if (!this.state.activeRuns.some((x) => x.kind === 'button' && x.bid === b.id)) this.light([]); }, 150); this.log('Button', '„' + b.label + '“ fertig'); };
const kill = () => { tok.dead = true; if (this.askTok === tok) this.askDone(null); finish(); };
this.runKill[b.id] = kill;
if (!total) { this.timers[b.id] = setTimeout(finish, 1200); return; }
this.runT = this.runT || {}; (this.runT[b.id] || []).forEach((h) => clearTimeout(h)); this.runT[b.id] = [];
const T = (fn, ms) => { const h = setTimeout(fn, ms); this.runT[b.id].push(h); return h; };
const sleep = (ms) => new Promise((r) => { T(r, Math.max(0, ms || 0)); });
const dOf = (x) => Math.max(0, parseInt(val(x.delay), 10) || 0);
const ends = {}; const isMo = (x) => this.B[x.type].sub === 'Animation';
const twProm = {};
const BRK = { sig: 'break' }, CONT = { sig: 'continue' }, EXIT = { sig: 'exit' };
let pendingD = 0, mainDone = false, step = 0;
const tryFinish = () => { if (mainDone && pendingD <= 0) finish(); };
const clearLit = () => { clearTimeout(this.litT); this.light([]); };
const addLit = (id) => this.setState((st) => ({ litIds: Object.assign({}, st.litIds || {}, { [id]: true }) }));
const mark = (k) => { step++; const nm = this.B[k.type].name; this.setState((st) => ({ activeRuns: st.activeRuns.map((x) => (x.key === entry.key ? Object.assign({}, x, { step: Math.min(step, total), current: nm }) : x)) })); addLit(k.id); };
const cmp = (A, op, Bv, ci) => { if (op === 'immer') return true; let a = A, c = Bv; if (ci) { a = a.toLowerCase(); c = c.toLowerCase(); } const na = parseFloat(a), nb = parseFloat(c), isN = a.trim() !== '' && c.trim() !== '' && !isNaN(na) && !isNaN(nb); switch (op) { case '==': return isN ? na === nb : a === c; case '!=': return isN ? na !== nb : a !== c; case '>': return na > nb; case '<': return na < nb; case '>=': return na >= nb; case '<=': return na <= nb; default: return a.indexOf(c) >= 0; } };
const condOf = (k) => cmp(val(k.values.a), k.values.op || '==', val(k.values.b), k.values.ci === 'Ja');
const FLOW = { 'core.break': 1, 'core.continue': 1, 'core.exit': 1 };
const isWait = (k) => !!WAITS[k.type] || (k.type === 'ai.ask' && (k.values || {}).wait !== 'Nicht warten') || !!(this.B[k.type].tw && this.B[k.type].out);
const doBlock = async (k) => {
const def = this.B[k.type];
this.log(def.cat === 'OBS' ? 'OBS' : 'Button', def.name + (k.values.source ? ' · ' + k.values.source : '') + (k.values.filter ? ' › ' + k.values.filter : '') + (k.values.scene ? ' · ' + k.values.scene : ''));
if (isMo(k)) ends[k.id] = Date.now() + Math.max(0, parseInt(val(String(k.values.dur || '0')), 10) || 0);
if (def.tw) { twProm[k.id] = this.twExec(k, val, locals, b.id); }
if (def.cat === 'OBS') { try { await this.obsExec(k, val, locals); } catch (e) { this.log('OBS', 'Fehler: ' + e.message); } }
if (k.type === 'core.local') {
const nm = k.values.name || 'x'; const raw = val(k.values.val); const rv = /^'.*'$/.test(raw) ? raw.slice(1, -1) : raw;
const cur = locals[nm] !== undefined ? locals[nm] : 0; const a = parseFloat(cur) || 0, bnum = parseFloat(rv); const bn = isNaN(bnum) ? 0 : bnum;
const ops = { '=': () => (isNaN(bnum) || raw !== rv ? rv : bnum), '+=': () => a + bn, '-=': () => a - bn, '*=': () => a * bn, '/=': () => (bn ? a / bn : a), 'mod': () => (bn ? a % bn : a), 'div': () => (bn ? Math.trunc(a / bn) : a), 'concat': () => String(locals[nm] === undefined ? '' : str(cur)) + rv, '&=': () => a & bn, '^=': () => a ^ bn, '|=': () => a | bn, '<<': () => a << bn, '>>': () => a >> bn, 'sin': () => Math.sin(bn), 'cos': () => Math.cos(bn), 'tan': () => Math.tan(bn), 'log10': () => Math.log10(bn), 'sqrt': () => Math.sqrt(bn) };
let r = (ops[k.values.op] || ops['='])(); if (typeof r === 'number' && !Number.isInteger(r)) r = Math.round(r * 10000) / 10000;
locals[nm] = r;
this.log('Button', 'Lokale Variable ' + nm + ' ' + k.values.op + ' ' + rv + ' → ' + r);
}
if (k.type === 'core.var') { const nm = (k.values.name || '').trim(); const raw = val(k.values.val); let r = raw; if (/^[\d\s+\-*/().%]+$/.test(raw) && /\d/.test(raw)) { try { const x = Function('"use strict";return (' + raw + ')')(); if (typeof x === 'number' && isFinite(x)) r = String(Math.round(x * 10000) / 10000); } catch (e) {} } if (nm) { this.setState((st) => ({ vars: st.vars.some((v) => v.name === nm) ? st.vars.map((v) => (v.name === nm ? Object.assign({}, v, { value: r }) : v)) : st.vars.concat([{ name: nm, value: r }]) })); this.log('Button', 'Globale Variable ' + nm + ' → ' + r); setTimeout(() => this.fireTrig('gen.var', { name: nm, value: r }, 'Variable'), 0); } }
if (/^(csv|file|ini)\./.test(k.type)) await this.localPull([val((k.values || {}).file), val((k.values || {}).from)].filter((x) => String(x || '').trim()));
if (/^csv\./.test(k.type)) this.csvExec(k, val, locals, {});
else if (/^(btn|sys|file|ini|win|kb|snd)\./.test(k.type) || k.type === 'media.sound' || /^(core\.(trigPull|wildcard|extTrig)|data\.setPath)$/.test(k.type)) await this.miscExec(k, val, locals, { selfId: ((b.opts || {}).btnId || ''), init: init || {}, getVar: getVar, str: str, ask: (m) => this.askUser({ kind: 'choice', title: b.label, msg: m, opts: ['OK'] }, tok) });
else if (this.B[k.type] && this.B[k.type].missing) this.log('Button', '„' + (this.B[k.type].origName || this.B[k.type].name || k.type) + '“ übersprungen – ' + (this.B[k.type].extName ? 'die Extension „' + this.B[k.type].extName + '“' : 'die passende Extension') + ' ist nicht installiert');
else if (this.B[k.type] && this.B[k.type].extId) { try { await this.extRun(k, val, locals); } catch (e) { const xe = this.EXTS.find((x) => x.id === this.B[k.type].extId); this.log(xe ? xe.name : 'Extension', def.name + ' fehlgeschlagen: ' + e.message); } }
else if (/^(data|num|str|arr|obj|dt)\./.test(k.type)) await this.utilExec(k, val, locals, { selfId: ((b.opts || {}).btnId || ''), init: init || {}, T: T, tok: tok, getVar: getVar, str: str, onPend: (n) => { pendingD += n; if (n < 0) tryFinish(); } });
};
const execList = async (list) => { for (const x of list) { if (tok.dead) throw EXIT; if (offSelf(x)) continue; await execOne(x); } };
const runKids = async (k, br) => execList((kids[k.id] || []).filter((x) => (br ? (x.branch || 'then') === br : true)));
const loopBody = async (k) => { try { await runKids(k); } catch (e) { if (e === BRK) return 'break'; if (e === CONT) return 'continue'; throw e; } return ''; };
const execOne = async (k) => { this._logRef = { bid: b.id, kid: k.id }; k = this.yWrap(k, getVar, str, val, yWarn); if (!(this.B[k.type] && this.B[k.type].group && !this.B[k.type].ctl && !this.B[k.type].branches)) curSrc = (this.B[k.type] && this.B[k.type].name) || k.type;
const def = this.B[k.type];
if (this.extOff(def.cat)) { this.log('Button', def.name + ' übersprungen – Extension „' + def.cat + '“ ist deaktiviert'); return; }
if (def.group && !def.branches && !def.ctl) return runKids(k);
const dl = dOf(k);
if (def.branches || def.ctl || isWait(k) || FLOW[k.type]) {
if (dl) await sleep(dl); if (tok.dead) throw EXIT;
const v = k.values || {};
if (def.branches) { mark(k); const r = condOf(k); this.log('Button', 'If Statement: ' + val(v.a) + ' ' + v.op + ' ' + val(v.b) + ' → ' + (r ? 'wahr (Dann)' : 'falsch (Sonst)')); return runKids(k, r ? 'then' : 'else'); }
if (k.type === 'core.switch') { mark(k); const sv = val(v.val); const ci = v.ci === 'Ja'; const cs = (kids[k.id] || []).filter((x) => x.type === 'core.case' && !offSelf(x)); let hit = cs.find((c) => { const t = String(c.values.text == null ? '' : c.values.text); return ci ? t.toLowerCase() === sv.toLowerCase() : t === sv; }); if (!hit) hit = cs.find((c) => String(c.values.text || '').trim().toLowerCase() === 'default'); this.log('Button', 'Switch: ' + sv + ' → ' + (hit ? 'Case ' + String(hit.values.text || '') : 'kein passender Case')); if (hit) { mark(hit); try { await runKids(hit); } catch (e) { if (e !== BRK) throw e; } } return; }
if (k.type === 'core.case') return;
if (k.type === 'core.repeat' || k.type === 'core.reenable') { mark(k); const n = Math.min(100000, Math.max(0, parseInt(val(v.n), 10) || 0)); const ms = k.type === 'core.reenable' ? Math.max(0, parseInt(val(v.ms), 10) || 0) : 0; const cv = (v.var || '').trim(); this.log('Button', k.type === 'core.repeat' ? 'Repeat: ' + n + '×' : 'Re-enable: ' + n + '× alle ' + ms + ' ms');
for (let i = 0; i < n; i++) { if (tok.dead) throw EXIT; if (cv) locals[cv] = i; const r = await loopBody(k); if (r === 'break') break; if (ms && i < n - 1) { await sleep(ms); clearLit(); } else if (i % 200 === 199) await sleep(0); } return; }
if (k.type === 'core.while') { mark(k); const mx = Math.max(1, parseInt(val(v.max), 10) || 1000); let i = 0; while (condOf(k)) { if (tok.dead) throw EXIT; if (i >= mx) { this.log('Button', 'While: nach ' + mx + ' Durchläufen gestoppt (Sicherheitsgrenze)'); break; } const r = await loopBody(k); i++; if (r === 'break') break; if (i % 50 === 0) await sleep(0); } this.log('Button', 'While: ' + i + ' Durchläufe'); return; }
if (k.type === 'core.try') { mark(k); try { await runKids(k); } catch (e) { if (e === BRK || e === CONT || e === EXIT) throw e; this.log('Button', 'Try Block: Fehler abgefangen – ' + (e && e.message ? e.message : e)); } return; }
if (FLOW[k.type]) { if (!condOf(k)) return; mark(k); if (k.type === 'core.break') throw BRK; if (k.type === 'core.continue') throw CONT; this.log('Button', 'Exit: restliche Blöcke werden übersprungen'); throw EXIT; }
mark(k);
if (k.type === 'core.wait' || k.type === 'core.waitFor' && (v.mode || 'Zeit') === 'Zeit') { await sleep(parseInt(val(String(v.ms || '0')), 10) || 0); }
else if (k.type === 'core.waitFor' && v.mode === 'Animationen') { const above = Object.keys(ends); const pick = (k.waitIds || []).filter((id) => above.indexOf(id) >= 0); const use = pick.length ? pick : above; const now = Date.now(); const mxe = use.reduce((m, id) => Math.max(m, ends[id] || 0), now); this.log('Button', 'Wait For Animationen: ' + (mxe - now) + ' ms'); await sleep(mxe - now); }
else if (k.type === 'core.waitFor' && v.mode === 'Sound') { const open = ((this.sndRun && this.sndRun.get(locals)) || []).filter((d) => !d.fin); const to = Math.max(0, parseInt(val(v.timeout), 10) || 0) || 60000; const t0 = Date.now(); if (!open.length) this.log('Button', 'Wait For Sound: kein Sound läuft – geht sofort weiter'); else { this.log('Button', 'Wait For Sound: warte auf ' + open.length + ' Sound(s)'); while (open.some((d) => !d.fin)) { if (tok.dead) throw EXIT; if (Date.now() - t0 >= to) { this.log('Button', 'Wait For Sound: Timeout nach ' + to + ' ms'); break; } await sleep(80); } } }
else if (k.type === 'core.waitFor' && v.mode === 'Medienquelle (OBS)') { const h = this.obsFor(val(v.obs)); const to = Math.max(0, parseInt(val(v.timeout), 10) || 0) || 60000; const t0 = Date.now(); const src = val(v.source);
if (!h) { this.log('OBS', 'Wait For Medienquelle: OBS „' + val(v.obs) + '“ ist nicht verbunden'); }
else { let first = true; for (;;) { if (tok.dead) throw EXIT; let r; try { r = await h.c.req('GetMediaInputStatus', { inputName: src }); } catch (e) { this.log('OBS', 'Wait For Medienquelle: ' + e.message); break; } const st = r.mediaState || ''; const dur = r.mediaDuration || 0, cur = r.mediaCursor || 0;
if (first) { first = false; const sn = (v.save || '').replace(/^\{|\}$/g, '').trim(); if (sn) locals[sn] = dur; this.log('OBS', 'Medienquelle „' + src + '“: ' + Math.round(dur) + ' ms lang, noch ' + Math.max(0, Math.round(dur - cur)) + ' ms'); }
if (!/PLAYING|OPENING|BUFFERING/.test(st)) break; if (to && Date.now() - t0 >= to) { this.log('Button', 'Wait For Medienquelle: Timeout nach ' + to + ' ms'); break; } await sleep(Math.max(100, Math.min(500, dur - cur))); } } }
else if (k.type === 'core.waitFor') { const mode = v.mode; const nm = (v.name || '').replace(/^\{|\}$/g, '').trim(); const to = Math.max(0, parseInt(val(v.timeout), 10) || 0) || 60000; const t0 = Date.now(); const ok = () => { const x = getVar(nm); if (mode === 'Variable existiert') return x !== undefined; return x !== undefined && cmp(str(x), v.op || '==', val(v.val), v.ci === 'Ja'); }; while (!ok()) { if (tok.dead) throw EXIT; if (to && Date.now() - t0 >= to) { this.log('Button', 'Wait For: Timeout nach ' + to + ' ms'); break; } await sleep(100); } }
else if (k.type === 'core.waitMotion') { const above = Object.keys(ends); const pick = (k.waitIds || []).filter((id) => above.indexOf(id) >= 0); const use = pick.length ? pick : above; const now = Date.now(); const mxe = use.reduce((m, id) => Math.max(m, ends[id] || 0), now); if (use.length) this.log('Button', 'Wait for Motion: ' + (mxe - now) + ' ms bis alle Animationen fertig sind'); await sleep(mxe - now); }
else if (def.tw && def.out) { await doBlock(k); await Promise.resolve(twProm[k.id]); }
else if (k.type === 'core.waitVarExists' || k.type === 'core.waitVarIs') { const nm = (v.name || '').replace(/^\{|\}$/g, '').trim(); const to = Math.max(0, parseInt(val(v.timeout), 10) || 0); const t0 = Date.now(); const ok = () => { const x = getVar(nm); if (k.type === 'core.waitVarExists') return x !== undefined; return x !== undefined && cmp(str(x), v.op || '==', val(v.val), v.ci === 'Ja'); }; while (!ok()) { if (tok.dead) throw EXIT; if (to && Date.now() - t0 >= to) { this.log('Button', def.name + ': Timeout nach ' + to + ' ms'); break; } await sleep(100); } }
else { const opts = k.type === 'core.askChoice' ? ['Ja', 'Nein'] : k.type === 'core.askDialog' ? val(v.opts).split(',').map((x) => x.trim()).filter(Boolean) : null; const ans = await this.askUser({ kind: k.type === 'core.askInput' ? 'input' : 'choice', title: b.label, msg: val(v.msg), opts: opts, def: val(v.def) }, tok); if (tok.dead) throw EXIT; const sv = (v.save || 'antwort').trim(); locals[sv] = k.type === 'core.askChoice' ? (ans === 'Ja' ? 1 : 0) : (ans == null ? '' : ans); this.log('Button', def.name + ' → ' + str(locals[sv])); }
snap(); clearLit(); return;
}
const go = async () => { if (tok.dead) return; mark(k); curSrc = (this.B[k.type] && this.B[k.type].name) || k.type; await doBlock(k); snapSoon(); };
if (dl) { pendingD++; T(() => { go().catch((e) => this.log('Button', 'Fehler in ' + def.name + ': ' + (e && e.message ? e.message : e))).then(() => { pendingD--; tryFinish(); }); }, dl); }
else await go();
};
(async () => { try { await execList(kids._root || []); } catch (e) { if (e === EXIT) { (this.runT[b.id] || []).forEach((h) => clearTimeout(h)); pendingD = 0; } else if (e !== BRK && e !== CONT) this.log('Button', 'Fehler: ' + (e && e.message ? e.message : e)); } mainDone = true; tryFinish(); })();
}
runCmd(c, g, isTest) {
if (!isTest) this.statAdd('cmd', c.id, { label: c.trigger || c.cmdId, group: g.name });
const src = c.src.twMsg ? 'Twitch Chat' : c.src.yt ? 'YouTube Chat' : c.src.kick ? 'Kick Chat' : c.src.twWhisper ? 'Twitch Flüstern' : 'Chat';
const entry = { key: 'r' + (this.uid++), kind: 'command', bid: c.id, label: c.trigger, color: '#7fd1ff', source: src + ' · ' + g.name, step: 0, total: 0, current: 'Infos werden abgerufen …', start: Date.now() };
this.setState((st) => ({ activeRuns: st.activeRuns.concat([entry]) }));
this.log('Command', c.trigger + ' empfangen · ' + src, '', { cmd: c.id, cg: g.id });
this.timers = this.timers || {};
const dl = Math.min(parseInt(c.delay, 10) || 0, 5000);
if (dl) entry.current = 'Wartet ' + dl + ' ms …';
this.timers[entry.key] = setTimeout(() => this.setState((st) => ({ activeRuns: st.activeRuns.map((x) => (x.key === entry.key ? Object.assign({}, x, { current: 'Antwort wird gesendet …' }) : x)) })), 900 + dl);
setTimeout(() => {
this.setState((st) => ({ activeRuns: st.activeRuns.filter((x) => x.key !== entry.key) }));
const now = new Date();
const resp = (c.response || '').replace(/\{datum\}/g, now.toLocaleDateString('de-DE')).replace(/\{uhrzeit\}/g, now.toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' }));
this.log('Command', c.trigger + ' ausgeführt' + (resp ? ' → „' + resp + '“' : ''));
}, 2000 + dl);
}
openDeckSettings(d) { this.setState({ menuId: null, plusMenu: false, modal: { mode: 'edit', deckId: d.id, name: d.name, iconType: d.iconType, emoji: d.emoji, image: d.image, did: d.deckId || '' } }); }
SCRIPT_WORKER = "let V = {}; const P = {}; let n = 0;\nconst clone = (v) => { if (v === undefined) return null; try { return JSON.parse(JSON.stringify(v)); } catch (e) { return String(v); } };\nconst show = (m) => { if (typeof m === 'string') return m; try { return JSON.stringify(m); } catch (e) { return String(m); } };\nconst call = (fn, args) => new Promise((res, rej) => { const id = ++n; P[id] = { res: res, rej: rej }; postMessage({ t: 'call', id: id, fn: fn, args: args }); });\nonmessage = async (e) => { const m = e.data; if (m.t === 'res') { const p = P[m.id]; if (!p) return; delete P[m.id]; if (m.err !== undefined) p.rej(new Error(m.err)); else p.res(m.val); return; }\nif (m.t !== 'run') return; V = m.vars || {};\nconst getVar = (k) => (V[k] !== undefined ? V[k] : V['global.' + k]); const setVar = (k, v) => { V[k] = v; postMessage({ t: 'set', n: String(k), v: clone(v) }); };\nconst setGlobal = (k, v) => { V['global.' + k] = v; postMessage({ t: 'setg', n: String(k), v: clone(v) }); }; const log = (x) => postMessage({ t: 'log', m: show(x) });\ntry { const AF = Object.getPrototypeOf(async function () {}).constructor; const f = new AF('getVar', 'setVar', 'setGlobal', 'log', 'chat', 'obs', 'wait', '\"use strict\";\\n' + m.code);\nconst r = await f(getVar, setVar, setGlobal, log, (t) => call('chat', [show(t)]), (q, d, c) => call('obs', [String(q), d || {}, c || '']), (ms) => new Promise((ok) => setTimeout(ok, ms)));\npostMessage({ t: 'done', val: clone(r) }); } catch (err) { postMessage({ t: 'err', err: (err && err.message) || String(err) }); } };";
runScript(code, L, ms, label) { return new Promise((resolve, reject) => {
const snap = {}; Object.keys(L).forEach((k) => { try { snap[k] = JSON.parse(JSON.stringify(L[k])); } catch (e) { snap[k] = String(L[k]); } }); (this.state.vars || []).forEach((v) => { snap['global.' + v.name] = v.value; });
const api = { setVar: (n, v) => { L[n] = v; }, setGlobal: (n, v) => { const r = v !== null && typeof v === 'object' ? JSON.stringify(v) : String(v); this.setState((st) => ({ vars: st.vars.some((x) => x.name === n) ? st.vars.map((x) => (x.name === n ? Object.assign({}, x, { value: r }) : x)) : st.vars.concat([{ name: n, value: r }]) })); },
log: (m) => this.log('Script', label + ': ' + m),
chat: async (m) => { const T = (this.tw || {})[this.state.activePid]; if (!T || !T.user || !T.user.id) throw new Error('Twitch ist nicht verbunden'); await this.twHelper(T).chat(m); return true; },
obs: async (q, d, c) => { const h = this.obsFor(c); if (!h) throw new Error('OBS ist nicht verbunden'); const r = await h.c.req(q, d || {}); return r === undefined ? null : r; } };
let worker = null, done = false, tm = null; const finish = (err, val) => { if (done) return; done = true; clearTimeout(tm); if (worker) { try { worker.terminate(); } catch (e) { /* egal */ } } if (err) reject(err); else resolve(val); };
tm = setTimeout(() => finish(new Error('Zeitlimit von ' + ms + ' ms überschritten – Skript abgebrochen')), ms);
try { if (typeof Worker !== 'undefined' && typeof Blob !== 'undefined') worker = new Worker(URL.createObjectURL(new Blob([this.SCRIPT_WORKER], { type: 'text/javascript' }))); } catch (e) { worker = null; }
if (worker) { worker.onmessage = async (e) => { const m = e.data || {}; if (m.t === 'set') api.setVar(m.n, m.v); else if (m.t === 'setg') api.setGlobal(m.n, m.v); else if (m.t === 'log') api.log(m.m);
else if (m.t === 'call') { try { const v = await api[m.fn].apply(null, m.args || []); if (!done) worker.postMessage({ t: 'res', id: m.id, val: v === undefined ? null : JSON.parse(JSON.stringify(v)) }); } catch (err) { if (!done) worker.postMessage({ t: 'res', id: m.id, err: (err && err.message) || String(err) }); } }
else if (m.t === 'done') finish(null, m.val); else if (m.t === 'err') finish(new Error(m.err)); };
worker.onerror = (e) => { if (e && e.preventDefault) e.preventDefault(); finish(new Error((e && e.message) || 'Skriptfehler')); }; worker.postMessage({ t: 'run', code: code, vars: snap }); return; }
const V = snap; let f; try { const AF = Object.getPrototypeOf(async function () {}).constructor; f = new AF('getVar', 'setVar', 'setGlobal', 'log', 'chat', 'obs', 'wait', '"use strict";\n' + code); } catch (e) { finish(e); return; }
const show = (x) => { if (typeof x === 'string') return x; try { return JSON.stringify(x); } catch (e) { return String(x); } };
f((k) => (V[k] !== undefined ? V[k] : V['global.' + k]), (k, v) => { V[k] = v; api.setVar(k, v); }, (k, v) => { V['global.' + k] = v; api.setGlobal(k, v); }, (x) => api.log(show(x)), (t) => api.chat(show(t)), (q, d, c) => api.obs(q, d, c), (w) => new Promise((ok) => setTimeout(ok, w))).then((v) => finish(null, v), (e) => finish(e)); }); }
outsideWatch() { if (this._ow || typeof document === 'undefined') return; this._ow = true; document.addEventListener('mousedown', (e) => { const t = e.target; if (!t || !t.closest) return; if (this.state.logOpen && !t.closest('[aria-label="Event Log"]') && !t.closest('[data-logbtn]')) this.setState({ logOpen: false }); if (this.state.efOpen && !t.closest('[data-ef]')) this.setState({ efOpen: false }); }, true); }
edgeSelWatch() { if (this._esw || typeof document === 'undefined') return; this._esw = true; this.selOpen = false; this.selClosed = 0; const isSel = (t) => t && t.tagName === 'SELECT';
document.addEventListener('mousedown', (e) => { if (isSel(e.target)) this.selOpen = !this.selOpen; else if (this.selOpen) { this.selOpen = false; this.selClosed = Date.now(); } }, true);
['change', 'blur', 'focusout'].forEach((ev) => document.addEventListener(ev, (e) => { if (isSel(e.target)) { this.selOpen = false; this.selClosed = Date.now(); } }, true));
document.addEventListener('keydown', (e) => { if (isSel(e.target) && (e.key === 'Escape' || e.key === 'Enter' || e.key === 'Tab')) { this.selOpen = false; this.selClosed = Date.now(); } }, true); }
edgeBusy(e) { return this.selOpen || Date.now() - (this.selClosed || 0) < 900 || (e && e.buttons); }
edgeArm(e, side) { this.edgeSelWatch(); const z = e.currentTarget; const w = z && z.closest && z.closest('.blkwrap,.cmdwrap'); if (!w || w.classList.contains('eopen') || this.edgeBusy(e)) return; if (this.edgeZ === z && this.edgeT) return; if (this.edgeW) this.edgeW.classList.remove('earm-t', 'earm-b'); this.edgeZ = z; this.edgeW = w; w.classList.add('earm-' + side); clearTimeout(this.edgeT); this.edgeT = setTimeout(() => { this.edgeT = null; this.edgeZ = null; w.classList.remove('earm-t', 'earm-b'); if (!z.matches(':hover') || this.edgeBusy()) return; document.querySelectorAll('.eopen').forEach((x) => { if (x !== w) x.classList.remove('eopen', 'eopen-t', 'eopen-b'); });
w.classList.add('eopen', 'eopen-' + side); const off = () => { if (w.matches(':hover')) return; w.classList.remove('eopen', 'eopen-t', 'eopen-b'); w.removeEventListener('mouseleave', off); }; w.addEventListener('mouseleave', off); }, 1000); }
KNOB_TGT = { 'obs.srcPos': ['x', 'y'], 'obs.mPos': ['x', 'y'], 'obs.mCurve': ['x', 'y'], 'obs.srcScale': ['sx', 'sy'], 'obs.mScale': ['sx', 'sy'], 'obs.srcRot': ['deg'], 'obs.mRot': ['deg'], 'obs.srcCrop': ['l', 'r', 't', 'b'], 'obs.mCrop': ['l', 'r', 't', 'b'], 'obs.srcVol': ['vol'], 'obs.mVol': ['vol'], 'obs.mediaTime': ['ms'], 'obs.mAlpha': ['alpha'], 'obs.mFilter': ['to'] };
KNOB_RANGE = { x: [0, 1920], y: [0, 1080], sx: [0.1, 3], sy: [0.1, 3], deg: [-180, 180], l: [0, 500], r: [0, 500], t: [0, 500], b: [0, 500], vol: [0, 100], ms: [0, 60000], alpha: [0, 100], to: [0, 100] };
knobTargets(b) { const out = []; (b.blocks || []).forEach((x) => { const fs = this.KNOB_TGT[x.type]; if (!fs || !x.knob || x.active === false) return; const def = this.B[x.type]; fs.forEach((f) => { const L = x.knob[f]; if (!L) return; const fd = (def.fields || []).find((q) => q.key === f) || {}; const n = (q, d) => { const v = parseFloat(String(q).replace(',', '.')); return isFinite(v) ? v : d; }; const R = this.KNOB_RANGE[f] || [0, 100]; const v = x.values || {}; const fromTo = x.type === 'obs.mFilter'; let mn = fromTo ? n(v.from, 0) : n(L.min, R[0]), mx = fromTo ? n(v.to, 1) : n(L.max, R[1]); if (mx === mn) mx = mn + 1;
const nm = (v.filter && (x.type === 'obs.mAlpha' || x.type === 'obs.mFilter') ? v.filter : (v.source || def.name)) + ' · ' + (x.type === 'obs.mFilter' ? (v.setting || 'Wert') : (fd.label || f));
out.push({ key: b.id + '|' + x.id + '|' + f, bid: x.id, block: x, f: f, mn: mn, mx: mx, name: nm, start: fromTo ? 0 : Math.max(0, Math.min(100, (n(v[f], mn) - mn) / (mx - mn) * 100)) }); }); }); return out; }
knobTgt(b) { const T = this.knobTargets(b); if (!T.length) return null; const i = ((this.state.knobTgt || {})[b.id] || 0) % T.length; return Object.assign({ i: i, n: T.length }, T[i]); }
knobItemId(h, scene, src) { this.kItem = this.kItem || {}; const key = h.o.id + '|' + scene + '|' + src; if (!this.kItem[key]) this.kItem[key] = h.c.req('GetSceneItemId', { sceneName: scene, sourceName: src }).then((r) => r.sceneItemId).catch((e) => { delete this.kItem[key]; throw e; }); return this.kItem[key]; }
knobObs(b, t, p) { const real = t.mn + (t.mx - t.mn) * p / 100; if (this.B[t.block.type] && this.B[t.block.type].extId) { this.extKnob(b, t, real); return; } const v = t.block.values || {}; const h = this.obsFor(v.obs); if (!h) { this.knobWarn(b, 'OBS ist nicht verbunden – „' + t.name + '“ bewegt sich nur in bl0kz'); return; } if (!v.source) { this.knobWarn(b, 'Im Block für „' + t.name + '“ fehlt die Quelle'); return; }
const fail = (e) => this.knobWarn(b, 'OBS: ' + ((e && e.message) || 'Fehler') + ' (' + t.name + ')'); const TF = { x: 'positionX', y: 'positionY', sx: 'scaleX', sy: 'scaleY', deg: 'rotation', l: 'cropLeft', r: 'cropRight', t: 'cropTop', b: 'cropBottom' }; const tf = TF[t.f];
if (tf) { const scene = v.scene || (h.L && h.L.current) || ''; const val = /^crop/.test(tf) ? Math.max(0, Math.round(real)) : Math.round(real * 1000) / 1000; this.knobItemId(h, scene, v.source).then((id) => h.c.req('SetSceneItemTransform', { sceneName: scene, sceneItemId: id, sceneItemTransform: { [tf]: val } })).catch(fail); return; }
if (t.f === 'vol') { Promise.resolve(h.c.req('SetInputVolume', { inputName: v.source, inputVolumeMul: Math.max(0, real) / 100 })).catch(fail); return; }
if (t.f === 'ms') { Promise.resolve(h.c.req('SetMediaInputCursor', { inputName: v.source, mediaCursor: Math.max(0, Math.round(real)) })).catch(fail); return; }
if (t.f === 'alpha') { Promise.resolve(h.c.req('SetSourceFilterSettings', { sourceName: v.source, filterName: v.filter, filterSettings: { opacity: Math.max(0, Math.min(1, real / 100)) }, overlay: true })).catch(fail); return; }
if (t.f === 'to') { Promise.resolve(h.c.req('SetSourceFilterSettings', { sourceName: v.source, filterName: v.filter, filterSettings: { [v.setting || 'opacity']: real }, overlay: true })).catch(fail); } }
fixSetting(f, hasFT, setter, o) { if (f.key !== 'setting' || !hasFT) return o; const base = o.set; o.set = (e) => { const v = e.target.value; base(e); const R = this.FILTER_RANGE[v]; if (R) { setter('from', String(R[0])); setter('to', String(R[1])); } }; return o; }
knobAutoRange(btnId, blk, key) { const v = blk.values || {}; const h = this.obsFor(v.obs); if (!h) return; const set = (mn, mx) => this.updateBtnById(btnId, (o) => Object.assign({}, o, { blocks: o.blocks.map((y) => (y.id === blk.id && y.knob && y.knob[key] ? Object.assign({}, y, { knob: Object.assign({}, y.knob, { [key]: { min: String(mn), max: String(mx) } }) }) : y)) }));
if (key === 'x' || key === 'y') h.c.req('GetVideoSettings').then((r) => { const w = r.baseWidth, hh = r.baseHeight; if (w && hh) set(0, key === 'x' ? w : hh); }).catch(() => {});
else if (key === 'ms' && v.source) h.c.req('GetMediaInputStatus', { inputName: v.source }).then((r) => { if (r.mediaDuration > 0) set(0, Math.round(r.mediaDuration)); }).catch(() => {});
else if (/^[lrtb]$/.test(key) && v.source) h.c.req('GetSceneItemId', { sceneName: v.scene || (h.L && h.L.current) || '', sourceName: v.source }).then((r) => h.c.req('GetSceneItemTransform', { sceneName: v.scene || (h.L && h.L.current) || '', sceneItemId: r.sceneItemId })).then((r) => { const t = r.sceneItemTransform || {}; const full = key === 'l' || key === 'r' ? t.sourceWidth : t.sourceHeight; if (full > 0) set(0, Math.round(full)); }).catch(() => {}); }
FILTER_RANGE = { brightness: [-1, 1, 0.01], contrast: [-4, 4, 0.05], gamma: [-3, 3, 0.05], saturation: [-1, 5, 0.05], hue_shift: [-180, 180, 1], opacity: [0, 1, 0.01], color_multiply: [0, 1, 0.01], similarity: [1, 1000, 5], smoothness: [1, 1000, 5], spill: [1, 1000, 5], key_color_spill_reduction: [1, 1000, 5], blur_size: [0, 128, 1], cathode_boot_progress: [0, 100, 1], db: [-30, 30, 0.5], ratio: [1, 32, 0.5], threshold: [-60, 0, 1] };
knobLinkProps(f, bid) { if (!bid || f.type !== 'number') return { hasKnob: false }; let btn = null, blk = null; (this.state.decks || []).some((d) => (d.slots || []).some((x) => { if (x && x.kind === 'knob') { const k = (x.blocks || []).find((y) => y.id === bid); if (k) { btn = x; blk = k; return true; } } return false; }));
if (!btn || !(this.KNOB_TGT[blk.type] || []).includes(f.key)) return { hasKnob: false }; const L = (blk.knob || {})[f.key]; const R = this.KNOB_RANGE[f.key] || [0, 100]; const fromTo = blk.type === 'obs.mFilter';
const upd = (fn) => this.updateBtnById(btn.id, (o) => Object.assign({}, o, { blocks: o.blocks.map((y) => (y.id === bid ? Object.assign({}, y, { knob: fn(Object.assign({}, y.knob || {})) }) : y)), knob: Object.assign({}, this.KNOB_DEF, o.knob || {}, !L && (!o.knob || !o.knob.click || o.knob.click === 'mute' || o.knob.click === 'reset') ? { click: 'cycle' } : {}) }));
return { hasKnob: true, knobOn: !!L, knobOff: !L, knobBg: L ? 'var(--hl,#ff0082)' : 'transparent', knobCol: L ? 'var(--qi,#ffffff)' : '#a49fcf', knobBorder: L ? 'var(--hl,#ff0082)' : '#43356f', knobAria: L ? 'true' : 'false', knobTitle: L ? (fromTo ? 'Wird vom Drehregler gesteuert · Startwert = 0 %, Endwert = 100 % – klicken zum Lösen' : 'Wird vom Drehregler gesteuert · Min = 0 %, Max = 100 % – klicken zum Lösen') : 'Mit dem Drehregler steuern',
knobMin: L ? String(L.min) : '', knobMax: L ? String(L.max) : '', knobRange: !!L && !fromTo, knobFromTo: !!L && fromTo,
knobToggle: (e) => { if (e) { e.preventDefault(); e.stopPropagation(); } const turnOn = !L; upd((m) => { if (m[f.key]) delete m[f.key]; else m[f.key] = { min: String(R[0]), max: String(R[1]) }; return Object.keys(m).length ? m : undefined; }); if (turnOn && !fromTo) this.knobAutoRange(btn.id, blk, f.key); },
setKnobMin: (e) => { const v = e.target.value; upd((m) => { m[f.key] = Object.assign({}, m[f.key], { min: v }); return m; }); }, setKnobMax: (e) => { const v = e.target.value; upd((m) => { m[f.key] = Object.assign({}, m[f.key], { max: v }); return m; }); } }; }
KNOB_DEF = { target: 'obsVol', obs: '', source: '', filter: '', key: '', varName: '', min: '0', max: '100', start: '50', step: '2', unit: '%', click: 'mute', ring: '#7c6cff', runBlocks: false };
KNOB_STEPS = [0.01, 0.02, 0.05, 0.1, 0.25, 0.5, 1, 2, 5, 10, 20, 25, 50, 100];
knobCfg(b) { const tg = this.knobTgt(b); if (tg) { const k0 = Object.assign({}, this.KNOB_DEF, b.knob || {}); const st0 = Math.max(0.0001, Math.abs(parseFloat(String(k0.step).replace(',', '.')) || 1)); return Object.assign(k0, { unit: '%', mn: 0, mx: 100, st: st0, sv: tg.start, tg: tg, vkey: tg.key }); } const k = Object.assign({}, this.KNOB_DEF, b.knob || {}); const n = (x, d) => { const v = parseFloat(String(x).replace(',', '.')); return isFinite(v) ? v : d; }; let mn = n(k.min, 0), mx = n(k.max, 100); if (mx < mn) { const t = mn; mn = mx; mx = t; } if (mx === mn) mx = mn + 1; return Object.assign(k, { mn: mn, mx: mx, st: Math.max(0.0001, Math.abs(n(k.step, 1))), sv: Math.min(mx, Math.max(mn, n(k.start, mn))), tg: null, vkey: b.id }); }
knobVal(b) { const k = this.knobCfg(b); const v = (this.state.knobVals || {})[k.vkey]; return v === undefined ? k.sv : Math.min(k.mx, Math.max(k.mn, v)); }
knobFmt(v) { const r = Math.round(v * 1000) / 1000; return String(r).replace('.', ','); }
knobSet(b, nv) { const k = this.knobCfg(b); let v = Math.min(k.mx, Math.max(k.mn, nv)); v = Math.round(v * 10000) / 10000; const old = this.knobVal(b); if (v === old) return old; const vk = k.vkey; this.state.knobVals = Object.assign({}, this.state.knobVals, { [vk]: v }); this.setState((st) => ({ knobVals: Object.assign({}, st.knobVals, { [vk]: v }) })); this.knobPush(b, v, k.tg); return v; }
knobPush(b, v, tg) { this.knobQ = this.knobQ || {}; const qk = tg ? tg.key : b.id; const q = this.knobQ[qk] || (this.knobQ[qk] = { t: null, v: null }); if (q.t) { q.v = v; return; } if (tg) this.knobObs(b, tg, v); else this.knobSend(b, v); q.t = setTimeout(() => { q.t = null; if (q.v !== null) { const x = q.v; q.v = null; this.knobPush(b, x, tg); } }, 50); }
knobSend(b, v) { const k = this.knobCfg(b); if (k.target === 'var') { const nm = String(k.varName || '').replace(/^\{|\}$/g, '').replace(/^global\./, '').trim(); if (!nm) return; const r = String(v); this.setState((st) => ({ vars: st.vars.some((x) => x.name === nm) ? st.vars.map((x) => (x.name === nm ? Object.assign({}, x, { value: r }) : x)) : st.vars.concat([{ name: nm, value: r }]) })); return; }
if (k.target !== 'obsVol' && k.target !== 'filter') return; const h = this.obsFor(k.obs); if (!h) { this.knobWarn(b, 'OBS ist nicht verbunden – der Regler bewegt sich nur in bl0kz'); return; } if (!k.source) { this.knobWarn(b, 'Im Drehregler „' + b.label + '“ ist noch keine Quelle eingetragen'); return; }
const req = k.target === 'obsVol' ? h.c.req('SetInputVolume', { inputName: k.source, inputVolumeMul: Math.max(0, v) / 100 }) : h.c.req('SetSourceFilterSettings', { sourceName: k.source, filterName: k.filter, filterSettings: { [k.key || 'value']: v }, overlay: true });
Promise.resolve(req).catch((e) => this.knobWarn(b, 'OBS: ' + ((e && e.message) || 'Fehler beim Setzen'))); }
knobWarn(b, msg) { this.knobW = this.knobW || {}; const t = Date.now(); if (this.knobW[b.id + msg] && t - this.knobW[b.id + msg] < 8000) return; this.knobW[b.id + msg] = t; this.log('Button', 'Drehregler „' + b.label + '“: ' + msg); }
knobEnd(b, delta, action) { const k = this.knobCfg(b); const want = action === 'press' ? k.click === 'blocks' : (k.runBlocks || k.target === 'blocks'); if (!want || b.active === false) return; this.run(b.id, 'Drehregler', { value: String(this.knobVal(b)), delta: String(Math.round(delta * 10000) / 10000), action: action, knob: b.label }); }
async knobClick(b) { const k = this.knobCfg(b); if (k.click === 'cycle') { const T = this.knobTargets(b); if (T.length < 2) { this.knobWarn(b, T.length ? 'Nur ein Ziel verknüpft' : 'Noch kein Block-Feld verknüpft'); return; } const ni = (((this.state.knobTgt || {})[b.id] || 0) + 1) % T.length; this.setState((st) => ({ knobTgt: Object.assign({}, st.knobTgt, { [b.id]: ni }) })); this.log('Button', 'Drehregler „' + b.label + '“ → ' + T[ni].name); return; } if (k.click === 'reset') { this.knobSet(b, k.sv); this.knobEnd(b, 0, 'reset'); return; } if (k.click === 'blocks') { this.knobEnd(b, 0, 'press'); return; } if (k.click !== 'mute') return;
const h = k.target === 'obsVol' ? this.obsFor(k.obs) : null; let m = !(this.state.knobMuted || {})[b.id];
if (h && k.source) { try { const r = await h.c.req('ToggleInputMute', { inputName: k.source }); if (r && typeof r.inputMuted === 'boolean') m = r.inputMuted; } catch (e) { this.knobWarn(b, 'OBS: ' + ((e && e.message) || 'Stummschalten fehlgeschlagen')); } } else this.knobWarn(b, k.target === 'obsVol' ? 'OBS ist nicht verbunden – Stumm nur in bl0kz angezeigt' : 'Stummschalten geht nur beim Ziel OBS-Lautstärke');
this.setState((st) => ({ knobMuted: Object.assign({}, st.knobMuted, { [b.id]: m }) })); this.log('Button', 'Drehregler „' + b.label + '“ ' + (m ? 'stumm' : 'wieder an')); }
knobProps(b, inRz) { if (b.kind !== 'knob') return { isKnob: false, notKnob: true };
const k = this.knobCfg(b); const v = this.knobVal(b); const p = (v - k.mn) / (k.mx - k.mn); const A0 = -135, A1 = 135, a = A0 + (A1 - A0) * p; const muted = !!(this.state.knobMuted || {})[b.id];
const pt = (deg, r) => { const t = (deg - 90) * Math.PI / 180; return [Math.round((50 + r * Math.cos(t)) * 100) / 100, Math.round((50 + r * Math.sin(t)) * 100) / 100]; };
const arc = (d0, d1) => { const x = pt(d0, 43), y = pt(d1, 43); return 'M' + x[0] + ' ' + x[1] + ' A43 43 0 ' + (d1 - d0 > 180 ? 1 : 0) + ' 1 ' + y[0] + ' ' + y[1]; };
const dot = pt(a, 25); const txt = muted ? 'stumm' : this.knobFmt(v) + (k.unit === '%' ? '%' : '');
const S = this.KNOB_STEPS; const setStep = (x) => { if (!(x > 0)) return; this.updateBtnById(b.id, (o) => Object.assign({}, o, { knob: Object.assign({}, this.KNOB_DEF, o.knob || {}, { step: String(Math.round(x * 10000) / 10000) }) })); };
let wheelAcc = 0; const self = this;
return { isKnob: true, notKnob: false, kId: b.id, kMn: k.mn, kMx: k.mx, kSt: k.st, kVal: v, kMuted: muted, kPctU: k.unit === '%', kPE: inRz ? 'none' : 'auto', kTrack: arc(A0, A1), kArc: arc(A0, Math.max(A0 + 0.5, a)), kArcOp: p > 0.002 ? '1' : '0', kRing: muted ? '#6b6790' : (k.ring || '#7c6cff'), kDotX: String(dot[0]), kDotY: String(dot[1]), kText: txt, kTextSz: txt.length > 6 ? '11cqmin' : txt.length > 4 ? '13cqmin' : '15cqmin', kStep: this.knobFmt(k.st), kUnit: k.unit || '', kHasTgt: !!k.tg, kTgtPrev: (e) => { if (e) e.stopPropagation(); const T = this.knobTargets(b); if (T.length < 2) return; const ni = (((this.state.knobTgt || {})[b.id] || 0) - 1 + T.length) % T.length; this.setState((st) => ({ knobTgt: Object.assign({}, st.knobTgt, { [b.id]: ni }) })); }, kTgtNext: (e) => { if (e) e.stopPropagation(); const T = this.knobTargets(b); if (T.length < 2) return; const ni = (((this.state.knobTgt || {})[b.id] || 0) + 1) % T.length; this.setState((st) => ({ knobTgt: Object.assign({}, st.knobTgt, { [b.id]: ni }) })); }, kTgtName: k.tg ? k.tg.name : '', kTgtNo: k.tg && k.tg.n > 1 ? (k.tg.i + 1) + '/' + k.tg.n : '',
kStepMinus: (e) => { if (e) e.stopPropagation(); const nx = S.filter((x) => x < k.st - 1e-9).pop(); if (nx) setStep(nx); }, kStepPlus: (e) => { if (e) e.stopPropagation(); const nx = S.find((x) => x > k.st + 1e-9); if (nx) setStep(nx); },
kStepSet: (e) => { const x = parseFloat(String(e.target.value).replace(',', '.')); if (x > 0) setStep(x); else e.target.value = this.knobFmt(k.st); }, kStepKey: (e) => { e.stopPropagation(); if (e.key === 'Enter' && e.target.blur) e.target.blur(); },
rzRing: this.PAL.map((c) => ({ color: c, border: k.ring === c ? '#ffffff' : 'transparent', pick: (e) => { if (e) e.stopPropagation(); this.updateBtnById(b.id, (o) => Object.assign({}, o, { knob: Object.assign({}, this.KNOB_DEF, o.knob || {}, { ring: c }) })); } })),
rzRingCustom: (e) => { const c = e.target.value; this.updateBtnById(b.id, (o) => Object.assign({}, o, { knob: Object.assign({}, this.KNOB_DEF, o.knob || {}, { ring: c }) })); }, rzRingCustomBorder: this.PAL.indexOf(k.ring) < 0 ? '#ffffff' : 'transparent',
kDown: (e) => { if (e.button !== 0 || inRz) return; e.preventDefault(); e.stopPropagation(); if (self.isLocked && self.isLocked(b) && false) return; const x0 = e.clientX, y0 = e.clientY, v0 = self.knobVal(b); let moved = false; const PX = 5;
const mv = (ev) => { const d = (ev.clientX - x0) - (ev.clientY - y0); const steps = d > 0 ? Math.floor(d / PX) : Math.ceil(d / PX); if (steps !== 0) moved = true; if (moved) self.knobSet(b, v0 + steps * k.st); };
const up = () => { window.removeEventListener('mousemove', mv); window.removeEventListener('mouseup', up); document.body.style.cursor = ''; if (!moved) self.knobClick(b); else self.knobEnd(b, self.knobVal(b) - v0, 'turn'); };
document.body.style.cursor = 'ew-resize'; window.addEventListener('mousemove', mv); window.addEventListener('mouseup', up); },
kWheel: (e) => { if (inRz) return; if (e.cancelable) e.preventDefault(); e.stopPropagation(); const dir = e.deltaY < 0 ? 1 : -1; const before = self.knobVal(b); const after = self.knobSet(b, before + dir * k.st); self.knobWA = self.knobWA || {}; const w = self.knobWA[b.id] || (self.knobWA[b.id] = { d: 0, t: null }); w.d += after - before; clearTimeout(w.t); w.t = setTimeout(() => { const d = w.d; w.d = 0; if (d) self.knobEnd(b, d, 'turn'); }, 400); } }; }
rzPlace(key) { if (typeof document === 'undefined' || !document.querySelector) return; const pn = document.querySelector('.rzmode .rzpanel'); const wrap = pn && pn.closest('.tilewrap'); const box = pn && pn.closest('[data-rzbox]'); if (!pn || !wrap || !box) return; const t = wrap.getBoundingClientRect(), g = box.getBoundingClientRect(), pw = pn.offsetWidth, ph = pn.offsetHeight; const gap = 12, pad = 6;
const below = g.bottom - t.bottom, above = t.top - g.top, right = g.right - t.right, left = t.left - g.left; const upper = (t.top + t.height / 2) <= (g.top + g.height / 2); let x, y;
const fitB = below >= ph + gap + pad, fitA = above >= ph + gap + pad;
if ((upper && fitB) || (!upper && !fitA && fitB)) { y = t.bottom + gap; x = t.left + t.width / 2 - pw / 2; }
else if (fitA) { y = t.top - gap - ph; x = t.left + t.width / 2 - pw / 2; }
else { x = right >= left ? t.right + gap : t.left - gap - pw; y = t.top + t.height / 2 - ph / 2; }
x = Math.max(g.left + pad, Math.min(g.right - pad - pw, x)); y = Math.max(g.top + pad, Math.min(g.bottom - pad - ph, y)); this.setState({ rzOff: { key: key, left: Math.round(x - t.left), top: Math.round(y - t.top) } }); }
openBm(b, tab) { this.setState({ btnMenu: null, bm: { id: b.id, tab: tab }, trigPick: false, hexText: b.color }); }
bmBtn() { const s = this.state; if (!s.bm) return null; return this.deck().slots.find((x) => x && x.id === s.bm.id) || null; }
updBm(fn) { if (this.state.bm) this.updateBtnById(this.state.bm.id, fn); }
setColor(hex) { this.updBm((b) => Object.assign({}, b, { color: hex })); this.setState({ hexText: hex }); }
liveOpts(f, values) {
const o = this.state.obsConns.find((x) => x.name === values.obs); const L = o && o.connected && this.state.obsLive[o.id]; if (!L || !L.scenes || !L.scenes.length) return null;
let r; if (f.key === 'scene' || f.key === 'to' || f.key === 'group' || f.key === 'source') { if (!this._loM || this._loM.L !== L) this._loM = { L: L, m: {} }; const mk = f.key + '|' + f.label + '|' + (values.scene || ''); r = mk in this._loM.m ? this._loM.m[mk] : (this._loM.m[mk] = this.liveOpts0(f, values, o, L)); } else r = this.liveOpts0(f, values, o, L);
if (!r) return null; if (values[f.key] && r.indexOf(values[f.key]) < 0) return [values[f.key]].concat(r); return r; }
liveOpts0(f, values, o, L) {
let out = null;
if (f.key === 'scene' || f.key === 'to') out = L.scenes.map((x) => x.name);
else if (f.key === 'source' && f.label === 'Audio-Quelle') out = (L.inputs || []).map((x) => x.name);
else if (f.key === 'group') { const seen = {}; out = []; L.scenes.forEach((x) => x.items.forEach((i) => { if (i.kind === 'group' && !seen[i.name]) { seen[i.name] = 1; out.push(i.name); } })); }
else if (f.key === 'source' && /^(Browserquelle|Bildquelle|Medienquelle|Farbquelle)$/.test(f.label)) { const want = { Browserquelle: /browser/, Bildquelle: /image/, Medienquelle: /ffmpeg|vlc|media/, Farbquelle: /color/ }[f.label]; out = (L.inputs || []).filter((x) => want.test(x.kind || '')).map((x) => x.name); if (!out.length) out = (L.inputs || []).map((x) => x.name); }
else if (f.key === 'filter' && values.source) { const F = (this.state.obsFilters || {})[o.id + '|' + values.source]; if (!F || !F.list) { this.liveLoad('f|' + o.id + '|' + values.source, () => this.obsLoadFilters(o.id, values.source)); return null; } out = F.list.map((x) => x.name); if (!values.filter) out = [''].concat(out); }
else if (f.key === 'setting' && values.source && values.filter) { const K = (this.state.obsFsKeys || {})[o.id + '|' + values.source + '|' + values.filter]; if (!K) { this.liveLoad('k|' + o.id + '|' + values.source + '|' + values.filter, () => this.obsLoadFsKeys(o.id, values.source, values.filter)); return null; } out = K.slice(); }
else if (f.key === 'source') { const sc = values.scene ? L.scenes.filter((x) => x.name === values.scene) : L.scenes; const seen = {}; out = []; sc.forEach((x) => x.items.forEach((i) => { if (!seen[i.name]) { seen[i.name] = 1; out.push(i.name); } })); if (!values.scene) (L.inputs || []).forEach((i) => { if (!seen[i.name]) { seen[i.name] = 1; out.push(i.name); } }); }
return out || null;
}
twAcctOpts() { const pid = this.state.activePid; const T = (this.tw || {})[pid]; const B = (this.twBot || {})[pid]; const nm = (X) => (X && X.user && (X.user.display_name || X.user.login)) || ''; return ['Automatisch'].concat(['Hauptaccount' + (nm(T) ? ' · ' + nm(T) : '')]).concat(['Bot' + (nm(B) ? ' · ' + nm(B) : '-Account (nicht verbunden)')]); }
selOpts(f, values) { if (f.extDyn && f.extId) return this.extOpts(f.extId, f.extDyn); if (f.dyn === 'twAcct') return this.twAcctOpts(); if (f.dyn === 'decks') return (this.state.decks || []).map((d) => d.name); if (f.dyn === 'obs') return this.state.obsConns.map((o) => o.name); if (f.dyn === 'audioOut') return this.audioOutOpts(); const lo = this.liveOpts(f, values); if (lo) return lo; return f.options || []; }
fieldsOf(defFields, values, setter, wideW, bid) {
const hasFT = defFields.some((q) => q.key === 'from') && defFields.some((q) => q.key === 'to');
const tp = this.fieldsType(defFields);
return defFields.filter((f) => !f.when || f.when[1].indexOf((values || {})[f.when[0]]) >= 0).map((f) => this.comboOf(f, values, setter, bid, this.fixSetting(f, hasFT, setter, Object.assign(this.pickOf(f, values, setter, bid), this.knobLinkProps(f, bid), tp ? this.kindProps(tp, f) : { kTag: false, kTagText: '', kTitle: '', kShadow: 'none', kBg: '', kCol: '', kPh: '' }, {
label: f.label, miss: this.fieldMissing(f, values), value: values[f.key], options: f.extDyn && f.extId ? this.extOpts(f.extId, f.extDyn) : f.dyn === 'twAcct' ? this.twAcctOpts() : f.dyn === 'decks' ? (this.state.decks || []).map((d) => d.name) : f.dyn === 'obs' ? this.state.obsConns.map((o) => o.name) : f.dyn === 'audioOut' ? this.audioOutOpts() : this.liveOpts(f, values) ? this.liveOpts(f, values) : f.dyn === 'cmds' ? [].concat.apply([], this.state.cmdGroups.map((g) => g.cmds.filter((c) => c.kind !== 'cat').map((c) => c.cmdId))) : (f.options || []),
topLabel: f.type === 'check' ? '' : f.label, isCheck: f.type === 'check', isNote: f.type === 'note', basis: f.type === 'note' ? '100%' : 'auto', ariaOn: (values || {})[f.key] ? 'true' : 'false', boxBorder: (values || {})[f.key] ? 'var(--hl,#ff0082)' : '#5a5480', boxBg: (values || {})[f.key] ? 'var(--hl,#ff0082)' : 'transparent', checkOp: (values || {})[f.key] ? '1' : '0', flip: () => setter(f.key, (values || {})[f.key] ? '' : '1'),
isText: f.type === 'text' || (f.type === 'select' && !this.selOpts(f, values).length), isCode: f.type === 'code', isJson: f.type === 'json', jsonRows: String(Math.min(30, Math.max(2, String((values || {})[f.key] == null ? (f.def || '') : (values || {})[f.key]).split('\n').length + 1))), jsonKey: (e) => { if (e.key === 'Tab') { e.preventDefault(); const t = e.target; const a = t.selectionStart, z = t.selectionEnd; const nv = t.value.slice(0, a) + '  ' + t.value.slice(z); t.value = nv; t.selectionStart = t.selectionEnd = a + 2; setter(f.key, nv); } }, codeKey: (e) => { if (e.key === 'Tab') { e.preventDefault(); const t = e.target; const a = t.selectionStart, z = t.selectionEnd; const nv = t.value.slice(0, a) + '  ' + t.value.slice(z); t.value = nv; t.selectionStart = t.selectionEnd = a + 2; setter(f.key, nv); } }, isNumber: f.type === 'number', isSelect: f.type === 'select' && this.selOpts(f, values).length > 0,
fFlex: f.type === 'check' ? '0 0 auto' : f.type === 'note' ? '1 1 100%' : (f.type === 'json' || f.type === 'code') ? '3 1 320px' : (f.type === 'select' && !(bid && this.COMBO_KEYS[f.key]) && this.selOpts(f, values).length) ? '0 1 auto' : f.type === 'number' ? '1 1 110px' : f.wide ? '2 1 320px' : '1 1 170px', width: f.wide ? (wideW || '320px') : '170px', padR: f.pick === 'vars' || this.browseOf(f) ? '32px' : '', pathBtn: !!this.browseOf(f), pathTitle: this.browseOf(f) === 'folder' ? 'Ordner auswählen' : 'Datei auswählen', pathPick: (e) => { if (e) { e.preventDefault(); e.stopPropagation(); } this.pickPath(this.browseOf(f), (v) => setter(f.key, v)); }, lupeMR: f.pick && f.pick !== 'vars' && bid ? '40px' : '0',
set: (e) => setter(f.key, e.target.value)
}))));
}
FK_WHITE = { sep: 1, re: 1, fmt: 1, inFmt: 1, outFmt: 1, path: 1, pos: 1, btn: 1, opts: 1, msg: 1, def: 1, chars: 1, hex: 1, d1: 1, d2: 1, date: 1, dur: 1, url: 1, file: 1 };
FK_VAL = { a: 1, b: 1, val: 1, min: 1, max: 1, t: 1, inMin: 1, inMax: 1, outMin: 1, outMax: 1, hex: 1, start: 1, end: 1 };
FK_NAME = { save: 1, saveAs: 1, savePos: 1, out: 1, newName: 1, tpl: 1, arr: 1, other: 1, var: 1 };
fieldKind(t, f) {
if (!f) return ''; if (f.kind !== undefined) return f.kind;
if (['select', 'check', 'json', 'code', 'note'].indexOf(f.type) >= 0) return '';
const k = f.key, L = String(f.label || '');
if (t === 'core.case') return 'lit';
if (this.FK_NAME[k] || (k === 'name' && (/Variable|Liste|Objekt/.test(L) || t === 'core.var')) || (k === 'obj' && t === 'str.subst')) return 'name';
if (f.type === 'number') return 'val';
const dataish = /^(data|num|str|arr|obj|dt)\./.test(t) || /^core\.(if|while|break|continue|exit|local|var|switch|waitFor|waitVarIs)$/.test(t);
if (dataish && this.FK_VAL[k] && ['data.setString', 'data.sanitize', 'data.setHidden'].indexOf(t) < 0) return 'val';
return 'txt';
}
yKeys(t) { this._yk = this._yk || {}; if (this._yk[t]) return this._yk[t]; const d = this.B[t]; const m = {}; ((d && d.fields) || []).forEach((f) => { if (this.fieldKind(t, f) === 'val') m[f.key] = 1; }); this._yk[t] = m; return m; }
fieldsType(defFields) { if (!this._fdT || this._fdTn !== Object.keys(this.B).length) { this._fdT = new Map(); Object.keys(this.B).forEach((t) => { if (this.B[t].fields) this._fdT.set(this.B[t].fields, t); }); this._fdTn = Object.keys(this.B).length; } return this._fdT.get(defFields) || ''; }
KIND_UI = {
val: { tag: 'Wert', tagBg: 'rgba(242,201,76,.16)', tagCol: '#f2c94c', sh: 'inset 0 0 0 1px rgba(242,201,76,.55)', bg: '#191407', col: '#fbe7a1', title: "Gelbes Feld (Wert): Variablen ohne Klammern (deaths), Zahlen direkt (5), Text in Anführungszeichen ('Hallo'). Verbinden mit +, rechnen mit ( ) und + - * / %. {name} geht auch." },
txt: { tag: '', title: 'Textfeld: Text direkt schreiben. Variablen in {klammern} oder /$name$/ einsetzen.' },
name: { tag: 'Name', tagBg: 'rgba(139,123,255,.18)', tagCol: '#b9aeff', title: 'Variablenname: nur den Namen schreiben, ohne Klammern und ohne Anführungszeichen.' },
lit: { tag: 'fester Text', tagBg: 'rgba(255,255,255,.08)', tagCol: '#c9c4ef', title: 'Fester Text: wird genau so verglichen, Variablen werden hier nicht eingesetzt. „default“ = wenn kein Case passt.' }
};
KIND_TINT = { scene: '#4c8dff', source: '#3ecf8e', filter: '#ff5fa8' };
kindProps(t, f) { const k = this.fieldKind(t, f); const u = this.KIND_UI[k] || {}; const tint = this.KIND_TINT[f.key]; const sh = [u.sh, tint ? 'inset 3px 0 0 ' + tint : ''].filter(Boolean).join(', '); return { kind: k, kTag: !!u.tag, kTagText: u.tag || '', kTagBg: u.tagBg || 'transparent', kTagCol: u.tagCol || '#a49fcf', kTitle: tint ? (this.COMBO_KEYS[f.key] + ': Name direkt schreiben oder aus der Liste wählen. Variablen in {klammern}.') : (u.title || ''), kShadow: sh || 'none', kBg: u.bg || '', kCol: u.col || '', kPh: k === 'val' ? "z. B. deaths + 1 oder 'Text'" : '' }; }
sammiEval(raw, getVar, str, warn) {
const s = String(raw == null ? '' : raw); if (!s.trim()) return '';
const tk = []; let i = 0; const n = s.length;
const isNum = (x) => typeof x === 'number' || (typeof x === 'string' && /^\s*-?\d+(\.\d+)?\s*$/.test(x)); const S = (x) => (x instanceof String ? x.valueOf() : str(x));
const fail = () => { throw new Error('syntax'); };
while (i < n) { const c = s[i];
if (/\s/.test(c)) { i++; continue; }
if (c === "'" || c === '"') { let j = i + 1, out = ''; while (j < n && s[j] !== c) { if (s[j] === '\\' && j + 1 < n) { out += s[j + 1]; j += 2; continue; } out += s[j]; j++; } if (j >= n) fail(); tk.push({ t: 's', v: out }); i = j + 1; continue; }
if (/\d/.test(c) || (c === '.' && /\d/.test(s[i + 1] || ''))) { const m = /^\d*(?:[.,]\d+)?/.exec(s.slice(i)); tk.push({ t: 'n', v: parseFloat(m[0].replace(',', '.')) }); i += m[0].length; continue; }
if (c === '{') { const j = s.indexOf('}', i); if (j < 0) fail(); tk.push({ t: 'v', v: s.slice(i + 1, j).trim() }); i = j + 1; continue; }
if (c === '/' && s[i + 1] === '$') { const j = s.indexOf('$/', i + 2); if (j < 0) fail(); tk.push({ t: 'v', v: s.slice(i + 2, j).trim() }); i = j + 2; continue; }
if ('+-*/%()'.indexOf(c) >= 0) { tk.push({ t: 'o', v: c }); i++; continue; }
const m = /^[A-Za-z_À-ɏ][\wÀ-ɏ]*(?:\.[\wÀ-ɏ]+|\[\s*\d+\s*\]|\[\s*[A-Za-z_]\w*\s*\])*/.exec(s.slice(i)); if (!m) fail();
tk.push({ t: 'v', v: m[0].replace(/\s+/g, '') }); i += m[0].length; }
let p = 0; const ws = []; const peek = () => tk[p]; const isOp = (o) => tk[p] && tk[p].t === 'o' && tk[p].v === o;
const lookup = (name) => { if (name === 'true') return true; if (name === 'false') return false; if (name === 'undefined') return undefined; const nm2 = name.replace(/\[\s*([A-Za-z_]\w*)\s*\]/g, (q, a) => { const r = getVar(a); return '[' + (r === undefined ? a : str(r)) + ']'; }); const r = getVar(nm2); if (r === undefined) ws.push(name); return r; };
const prim = () => { const x = peek(); if (!x) fail(); p++; if (x.t === 'n') return x.v; if (x.t === 's') return new String(x.v); if (x.t === 'v') return lookup(x.v); if (x.t === 'o' && x.v === '(') { const r = expr(); if (!isOp(')')) fail(); p++; return r; } if (x.t === 'o' && x.v === '-') { const r = prim(); return -(isNum(r) ? +r : NaN); } if (x.t === 'o' && x.v === '+') { const r = prim(); return isNum(r) ? +r : r; } fail(); };
const term = () => { let a = prim(); while (isOp('*') || isOp('/') || isOp('%')) { const o = tk[p++].v; const b = prim(); const x = +a, y = +b; a = o === '*' ? x * y : o === '/' ? (y ? x / y : 0) : (y ? x % y : 0); } return a; };
const expr = () => { let a = term(); while (isOp('+') || isOp('-')) { const o = tk[p++].v; const b = term(); if (o === '+') { a = isNum(a) && isNum(b) ? +a + +b : new String(S(a) + S(b)); } else { a = (+a) - (+b); } } return a; };
const r = expr(); if (p < tk.length) fail(); if (warn) ws.forEach(warn);
if (typeof r === 'number') return isFinite(r) ? String(Math.round(r * 1e10) / 1e10) : String(r);
return S(r);
}
yWrap(k, getVar, str, val, warnFn) { const yk = this.yKeys(k.type); if (!Object.keys(yk).length || !k.values) return k; const raw = k.values; const self = this; const vals = new Proxy(raw, { get(t, key) { const x = t[key]; if (typeof key !== 'string' || !yk[key] || x == null || String(x).trim() === '') return x; try { return self.sammiEval(x, getVar, str, (nm) => warnFn && warnFn(key, nm, x)); } catch (e) { if (warnFn) warnFn(key, null, x); return val(x); } } }); return Object.assign({}, k, { values: vals }); }
COMBO_KEYS = { scene: 'Szene', source: 'Quelle', filter: 'Filter', setting: 'Einstellung' };
comboUsed(key, skipId, same) { const out = []; const seen = {}; (this.state.decks || []).forEach((d) => (d.slots || []).forEach((b) => b && (b.blocks || []).forEach((x) => { if (x.id === skipId) return; if (same && Object.keys(same).some((k) => same[k] && String(((x.values || {})[k]) || '').trim() !== String(same[k]).trim())) return; const v = String(((x.values || {})[key]) || '').trim(); if (v && !/[{}]/.test(v) && !seen[v.toLowerCase()]) { seen[v.toLowerCase()] = 1; out.push(v); } }))); return out; }
comboOf(f, values, setter, bid, o) { if (!bid || !this.COMBO_KEYS[f.key] || f.type !== 'select') return Object.assign(o, { isCombo: false });
const key = bid + ':' + f.key; const C = this.state.combo; const open = !!(C && C.key === key); const q = open ? String(C.q || '').trim().toLowerCase() : '';
const visBlk = f.key === 'source' && (this.B['obs.source'].fields || []).indexOf(f) >= 0; const needSc = visBlk && !String((values || {}).scene || '').trim(); const live = needSc || !open ? [] : (this.liveOpts(f, values) || []).filter((x) => x !== ''); const used = needSc || !open ? [] : this.comboUsed(f.key, bid, visBlk ? { scene: (values || {}).scene } : null); const seen = {}; const all = [];
live.forEach((x) => { if (!seen[x.toLowerCase()]) { seen[x.toLowerCase()] = 1; all.push({ v: x, src: 'OBS' }); } }); used.forEach((x) => { if (!seen[x.toLowerCase()]) { seen[x.toLowerCase()] = 1; all.push({ v: x, src: 'aus deinen Blöcken' }); } });
let list = all; if (q) { const a = all.filter((x) => x.v.toLowerCase().startsWith(q)); const b = all.filter((x) => !x.v.toLowerCase().startsWith(q) && x.v.toLowerCase().indexOf(q) >= 0); list = a.concat(b); } list = list.slice(0, 60);
const hi = open ? Math.min(C.hi || 0, Math.max(0, list.length - 1)) : 0; const cur = String((values || {})[f.key] || '');
const doSet = o.set || ((e) => setter(f.key, e.target.value)); const pick = (v) => { doSet({ target: { value: v } }); this.setState({ combo: null }); };
return Object.assign(o, { isText: false, isSelect: false, isCombo: true, comboOpen: open, comboEmpty: open && !list.length, comboEmptyText: needSc ? 'Wähle zuerst oben die Szene – dann siehst du nur die Quellen darin' : all.length ? 'Kein Treffer – dein Text wird so übernommen' : 'Noch keine Vorschläge – OBS verbinden oder Namen eintippen', comboPh: (this.COMBO_KEYS[f.key]) + ' suchen …',
comboItems: list.map((x, i) => ({ name: x.v, src: x.src, bg: i === hi ? 'rgba(255,255,255,.1)' : (x.v === cur ? 'rgba(255,255,255,.05)' : 'transparent'), col: x.v === cur ? 'var(--hl,#ff0082)' : '#ecebff', pick: (e) => { if (e) e.preventDefault(); pick(x.v); } })),
comboFocus: () => this.setState({ combo: { key: key, q: '', hi: 0 } }), comboBlur: () => setTimeout(() => { const c2 = this.state.combo; if (c2 && c2.key === key) this.setState({ combo: null }); }, 120),
comboInput: (e) => { const v = e.target.value; doSet({ target: { value: v } }); this.setState({ combo: { key: key, q: v, hi: 0 } }); },
comboKey: (e) => { if (!open) { if (e.key === 'ArrowDown') this.setState({ combo: { key: key, q: '', hi: 0 } }); return; } if (e.key === 'ArrowDown') { e.preventDefault(); this.setState({ combo: Object.assign({}, C, { hi: Math.min(list.length - 1, hi + 1) }) }); } else if (e.key === 'ArrowUp') { e.preventDefault(); this.setState({ combo: Object.assign({}, C, { hi: Math.max(0, hi - 1) }) }); } else if (e.key === 'Enter') { e.preventDefault(); if (list[hi] && q) pick(list[hi].v); else this.setState({ combo: null }); } else if (e.key === 'Escape') { this.setState({ combo: null }); } } }); }
pickOf(f, values, setter, bid) {
if (!f.pick || !bid) return { hasPick: false, pickOpen: false, pickChev: false, pickLupe: false };
const lupeFlags = { pickChev: f.pick === 'vars', pickLupe: f.pick !== 'vars' };
if (f.pick === 'vars') { const key = bid + ':' + f.key; const open = this.state.fsPick === key; const items = open ? this.varChoices(bid) : [];
const add = (k) => { const cur = String((values || {})[f.key] || '').split(',').map((x) => x.trim()).filter(Boolean); const next = k === 'all' ? ['all'] : cur.filter((x) => x.toLowerCase() !== 'all').concat(cur.indexOf(k) >= 0 ? [] : [k]); setter(f.key, next.join(', ')); };
return { pickChev: true, pickLupe: false, hasPick: true, pickOpen: open, pickAria: open ? 'true' : 'false', pickTitle: 'Variablen einfügen', pickLabel: 'Vorhandene Variablen anzeigen', pickEmptyText: 'In diesem Button erzeugt noch kein Block oder Trigger eine Variable.',
pickToggle: (e) => { if (e) { e.preventDefault(); e.stopPropagation(); } this.setState({ fsPick: open ? null : key }); },
pickClose: () => this.setState({ fsPick: null }), pickNote: 'Klick fügt die Variable ins Feld ein, mehrere werden mit Komma getrennt.', pickEmpty: open && items.length <= 1,
pickItems: items.map((it) => ({ name: it.k, value: it.v, use: (e) => { if (e) { e.preventDefault(); e.stopPropagation(); } add(it.k); }, copy: (e) => { if (e) { e.preventDefault(); e.stopPropagation(); } this.copyText(it.k); this.notify('„' + it.k + '“ kopiert'); } })) }; }
if (f.pick === 'srcopts' || f.pick === 'filteropts') { const key = bid + ':' + f.key; const open = this.state.fsPick === key; const data = (this.state.fsData || {})[key]; const items = (data && data.items) || []; const isF = f.pick === 'filteropts';
const ins = (k, v) => { let o = {}; try { o = JSON.parse(String((values || {}).data || '{}').trim() || '{}'); if (!o || typeof o !== 'object' || Array.isArray(o)) o = {}; } catch (e) { o = {}; } o[k] = v; setter('data', JSON.stringify(o, null, 2)); };
return { pickChev: false, pickLupe: true, hasPick: true, pickOpen: open, pickAria: open ? 'true' : 'false', pickTitle: isF ? 'Optionen des Filters' : 'Optionen der Quelle', pickLabel: isF ? 'Optionen des Filters prüfen' : 'Optionen der Quelle prüfen', pickEmptyText: 'Keine Optionen gefunden.',
pickToggle: (e) => { if (e) { e.preventDefault(); e.stopPropagation(); } if (open) { this.setState({ fsPick: null }); return; } this.setState({ fsPick: key }); this.loadSrcOpts(key, values, isF); },
pickClose: () => this.setState({ fsPick: null }), pickNote: (data ? data.note + ' · ' : '') + 'Klick übernimmt die Option mit ihrem Wert ins JSON-Feld.', pickEmpty: !!data && !items.length,
pickItems: items.map((it) => ({ name: it.k, value: typeof it.v === 'object' ? JSON.stringify(it.v) : String(it.v), use: (e) => { if (e) { e.preventDefault(); e.stopPropagation(); } ins(it.k, it.v); this.setState({ fsPick: null }); }, copy: (e) => { if (e) { e.preventDefault(); e.stopPropagation(); } this.copyText(it.k); this.notify('„' + it.k + '“ kopiert'); } })) }; }
const key = bid + ':' + f.key; const open = this.state.fsPick === key;
const data = (this.state.fsData || {})[bid];
const items = (data && data.items) || [];
return {
pickChev: false, pickLupe: true, hasPick: true, pickOpen: open, pickAria: open ? 'true' : 'false', pickTitle: 'Einstellungen des Filters', pickLabel: 'Einstellungen des Filters prüfen', pickEmptyText: 'Keine veränderten Werte – der Filter nutzt nur Standardwerte.',
pickToggle: (e) => { if (e) { e.preventDefault(); e.stopPropagation(); } if (open) { this.setState({ fsPick: null }); return; } this.setState({ fsPick: key }); this.loadFilterSettings(bid, values); },
pickClose: () => this.setState({ fsPick: null }),
pickNote: data ? data.note : 'Wird geladen …', pickEmpty: !!data && !items.length,
pickItems: items.map((it) => ({ name: it.k, value: String(it.v),
use: (e) => { if (e) { e.preventDefault(); e.stopPropagation(); } setter(f.key, it.k); if (typeof it.v === 'number') setter('from', String(it.v)); this.setState({ fsPick: null }); },
copy: (e) => { if (e) { e.preventDefault(); e.stopPropagation(); } this.copyText(it.k); this.notify('„' + it.k + '“ kopiert'); } }))
};
}
varChoices(blockId, btnArg) {
let btn = btnArg || null; if (!btn) (this.state.decks || []).some((d) => (d.slots || []).some((b) => { if (b && (b.blocks || []).some((x) => x.id === blockId)) { btn = b; return true; } return false; }));
if (!btn) return []; const out = [{ k: 'all', v: 'alle dieses Buttons' }]; const seen = { all: 1 }; const push = (k, v) => { if (!k || seen[k]) return; seen[k] = 1; out.push({ k: k, v: v }); };
(btn.triggers || []).forEach((t) => { const d = this.TRIG[t.type]; (d && d.vars || []).forEach((n) => push(n, 'Trigger · ' + d.name)); });
if (btn.kind === 'knob') [['value', 'neuer Wert'], ['delta', 'Änderung'], ['action', 'turn, press oder reset'], ['knob', 'Name des Reglers']].forEach((x) => push(x[0], 'Trigger · Drehregler · ' + x[1]));
const me = String((btn.opts || {}).btnId || '');
(btn.blocks || []).forEach((x) => { if (x.id === blockId || !this.B[x.type]) return; const v = x.values || {}; const src = this.B[x.type].de || this.B[x.type].name; const cl = (q) => String(q || '').replace(/^\{|\}$/g, '').trim();
if (x.type === 'core.var') push('global.' + cl(v.name), 'global · ' + src);
else if (x.type === 'data.setBtnVar') { const t2 = cl(v.btn); push(t2 && t2 !== me ? t2 + '.' + cl(v.name) : cl(v.name), 'Button-Variable · ' + (t2 || me || 'dieser Button')); }
else if (x.type === 'data.delVar') return;
else if (x.type === 'ai.ask') push(cl(v.save), 'lokal · ' + src);
else if (this.B[x.type].extId) { const OUT = this.B[x.type].outputs || {}; (this.B[x.type].fields || []).forEach((f) => { if (!(f.isVar || f.key === 'save')) return; const n = cl(v[f.key] === undefined ? f.def : v[f.key]); if (!n) return; push(n, 'lokal · ' + src); if (f.key === 'save') Object.keys(OUT).forEach((o) => push(n + '.' + o, 'lokal · ' + String(OUT[o]))); }); }
else if (x.type === 'core.local') push(cl(v.name), 'lokal · ' + src);
else if (x.type === 'cmd.run' || x.type === 'info.get' || this.B[x.type].out) push(cl(v.var), 'lokal · ' + src);
else if (/^(data|num|str|arr|obj|dt)\./.test(x.type)) push(cl(v.save || v.newName || v.arr || v.name), 'lokal · ' + src);
else if (['core.askChoice', 'core.askInput', 'core.askDialog'].indexOf(x.type) >= 0) push(cl(v.save), 'lokal · ' + src);
else if ((x.type === 'core.repeat' || x.type === 'core.reenable') && v.var) push(cl(v.var), 'lokal · ' + src);
else if (x.type === 'core.waitFor' && v.save) push(cl(v.save), 'lokal · ' + src);
else { const f = (this.B[x.type].fields || []).find((ff) => ['save', 'var', 'saveAs', 'out'].indexOf(ff.key) >= 0 && ff.type === 'text'); if (f && v[f.key]) push(cl(v[f.key]), 'lokal · ' + src); } });
Object.keys(Object.assign({}, (this.state.pvars || {})[me] || {}, (this.btnVars || {})[me] || {})).forEach((k) => push(k, 'Button-Variable · aktuell gesetzt'));
return out;
}
loadSrcOpts(key, values, isF) { const put = (items, note) => this.setState((st) => ({ fsData: Object.assign({}, st.fsData || {}, { [key]: { items: items, note: note } }) }));
const h = this.obsFor(values.obs); const merge = (cur, def) => { const o = Object.assign({}, def || {}, cur || {}); return Object.keys(o).sort().map((k) => ({ k: k, v: o[k], changed: cur && Object.prototype.hasOwnProperty.call(cur, k) })); };
if (h) { if (!values.source || (isF && !values.filter)) { put([], isF ? 'Erst Quelle und Filter wählen' : 'Erst eine Quelle wählen'); return; } put([], 'Frage OBS ab …');
const p = isF ? h.c.req('GetSourceFilter', { sourceName: values.source, filterName: values.filter }).then((r) => h.c.req('GetSourceFilterDefaultSettings', { filterKind: r.filterKind }).then((d) => merge(r.filterSettings, d.defaultFilterSettings)).catch(() => merge(r.filterSettings, {})))
: h.c.req('GetInputSettings', { inputName: values.source }).then((r) => h.c.req('GetInputDefaultSettings', { inputKind: r.inputKind }).then((d) => merge(r.inputSettings, d.defaultInputSettings)).catch(() => merge(r.inputSettings, {})));
p.then((it) => put(it, 'Alle Optionen mit aktuellem Wert')).catch((e) => put([], 'Fehler: ' + e.message)); return; }
const n = String(isF ? values.filter : values.source || '').toLowerCase(); let it;
if (isF) it = /farb|color|sätt/.test(n) ? [{ k: 'brightness', v: 0 }, { k: 'contrast', v: 0 }, { k: 'gamma', v: 0 }, { k: 'opacity', v: 1 }, { k: 'saturation', v: 0 }] : [{ k: 'opacity', v: 100 }, { k: 'color', v: 16777215 }];
else it = /text|titel|label/.test(n) ? [{ k: 'text', v: 'Hallo' }, { k: 'font', v: { face: 'Arial', size: 72 } }, { k: 'color', v: 4294967295 }] : /bild|image|png|logo/.test(n) ? [{ k: 'file', v: 'C:/Bilder/logo.png' }, { k: 'unload', v: false }] : [{ k: 'local_file', v: 'C:/Videos/clip.mp4' }, { k: 'looping', v: false }, { k: 'restart_on_activate', v: true }];
put(it, 'Beispielwerte – OBS ist nicht verbunden'); }
loadFilterSettings(bid, values) {
const put = (items, note) => this.setState((st) => ({ fsData: Object.assign({}, st.fsData || {}, { [bid]: { items: items, note: note } }) }));
const h = this.obsFor(values.obs);
if (h) { put([], 'Frage OBS ab …'); h.c.req('GetSourceFilter', { sourceName: values.source, filterName: values.filter }).then((r) => { const fs = r.filterSettings || {}; put(Object.keys(fs).map((k) => ({ k: k, v: fs[k] })), 'Nur veränderte Werte · Standardwerte werden nicht angezeigt'); }).catch((e) => put([], 'Fehler: ' + e.message)); return; }
const n = (values.filter || '').toLowerCase();
let it;
if (/retro|boot|crt|shader/.test(n)) it = [{ k: 'cathode_boot_progress', v: 100 }, { k: 'filter_type', v: 8 }];
else if (/grau|farb|color|sätt/.test(n)) it = [{ k: 'saturation', v: -1 }, { k: 'brightness', v: 0.05 }, { k: 'opacity', v: 1 }];
else if (/blur|unsch/.test(n)) it = [{ k: 'blur_size', v: 12 }, { k: 'blur_type', v: 'gaussian' }];
else it = [{ k: 'opacity', v: 85 }, { k: 'color', v: 16777215 }];
put(it, 'Beispielwerte – OBS ist im Prototyp nicht verbunden. Nur veränderte Werte werden angezeigt.');
}
settingsRows(tab) {
const s = this.state;
const HL = this.hl();
const accent = this.props.accent ?? '#7c6cff';
const base = { isHeader: false, isRow: true, isToggle: false, isInput: false, isPlainInput: false, isBrowseInput: false, isSelect: false, isAction: false, isColor: false, hasTag: false, tag: '', desc: '', options: [] };
const row = (o) => { const r = Object.assign({}, base, o); r.hasDesc = !!r.desc; if (r.isHeader) r.isRow = false; return r; };
const T = (key, label, desc, extra) => { const on = !!s.tg[key]; return row(Object.assign({ isToggle: true, label: label, desc: desc, ariaOn: on ? 'true' : 'false', trackBg: on ? HL : '#43356f', knobBg: '#ffffff', knobLeft: on ? '23px' : '3px', flip: () => this.setState((st) => ({ tg: Object.assign({}, st.tg, { [key]: !st.tg[key] }) })) }, extra || {})); };
const I = (key, label, desc, type, ph, browse) => row({ isInput: true, isPlainInput: !browse, isBrowseInput: !!browse, browseTitle: browse === 'file' ? 'Datei auswählen' : 'Ordner auswählen', browse: () => this.pickPath(browse, (v) => this.setState((st) => ({ val: Object.assign({}, st.val, { [key]: v }) }))), label: label, desc: desc, inputType: type || 'text', placeholder: ph || '', value: s.val[key], set: (e) => { const v = e.target.value; this.setState((st) => ({ val: Object.assign({}, st.val, { [key]: v }) })); } });
const S = (key, label, desc, opts) => row({ isSelect: true, label: label, desc: desc, options: opts, value: s.val[key], set: (e) => { const v = e.target.value; this.setState((st) => ({ val: Object.assign({}, st.val, { [key]: v }) })); } });
const C = (key, label, desc, def) => { const hk = key + 'Hex'; return row({ isColor: true, label: label, desc: desc, value: s[key], hexVal: s[hk] != null ? s[hk] : s[key], set: (e) => this.setState({ [key]: e.target.value, [hk]: null }), setHex: (e) => { const raw = e.target.value; let v = raw.trim(); if (v[0] !== '#') v = '#' + v; this.setState(/^#[0-9a-fA-F]{6}$/.test(v) ? { [hk]: raw, [key]: v.toLowerCase() } : { [hk]: raw }); }, reset: () => this.setState({ [key]: def, [hk]: null }) }); };
const H = (label) => row({ isHeader: true, label: label });
const A = (label, desc, btnLabel, msg, kind, act) => row({ isAction: true, label: label, desc: desc, btnLabel: btnLabel, btnBg: kind === 'primary' ? accent : '#2b2152', btnBorder: kind === 'primary' ? accent : '#43356f', btnColor: '#ffffff', act: act || (() => this.notify(msg)) });
if (tab === 'obs') return [];
if (tab && tab.indexOf('ext:') === 0) { const e = this.EXTS.find((x) => 'ext:' + x.id === tab); if (!e) return []; if (e.code) return this.extSettingsRows(e, row, HL, accent);
if (e.id === 'obs') return [A('Verbindungen', s.obsConns.length + ' OBS-Verbindung' + (s.obsConns.length === 1 ? '' : 'en') + ' eingerichtet', 'Verwalten', '', 'secondary', () => this.setState({ view: 'settings', setTab: 'obs' }))];
if (e.id === 'twitch') return [A('Konten', 'Streamer- und Bot-Konto verbindest du unter Profile und Accounts', 'Öffnen', '', 'secondary', () => this.setState({ view: 'settings', setTab: 'profile' }))];
if (e.id === 'media') return [I('mediaFolder', 'Standard-Ordner für Sounds', 'Dort sucht „Sound direkt abspielen“ zuerst nach Dateien', 'text', 'C:\\Sounds', 'folder'), A('Ausgabegerät und Lautstärke', 'Stellst du unter Einstellungen › Audio ein', 'Öffnen', '', 'secondary', () => this.setState({ view: 'settings', setTab: 'audio' }))];
return []; }
if (tab === 'audio') { const D = s.audioDevs || { out: [], inp: [] }; const found = !!s.audioDevs;
return [H('Geräte'),
S('audioOut', 'Ausgabegerät', 'Hier landen Sounds und Text to Speech, die bl0kz direkt abspielt. In OBS fängst du sie mit „Anwendungsaudioaufnahme“ ab.', ['Systemstandard'].concat(D.out.map((d) => d.label))),
S('audioIn', 'Eingabegerät (Mikrofon)', 'Für spätere Funktionen, die zuhören, z. B. Sprachbefehle', ['Systemstandard'].concat(D.inp.map((d) => d.label))),
A('Geräte suchen', found ? D.out.length + ' Ausgabe- und ' + D.inp.length + ' Eingabegeräte gefunden' : 'Liest die Audiogeräte dieses PCs aus. Beim ersten Mal wird nach dem Mikrofon-Zugriff gefragt.', found ? 'Neu suchen' : 'Suchen', '', 'secondary', () => this.scanAudio()),
A('Testton', 'Spielt einen kurzen Ton auf dem gewählten Ausgabegerät', 'Abspielen', '', 'secondary', () => this.testTone()),
H('Standard für Sounds'),
I('soundVol', 'Lautstärke direkter Sounds (%)', 'Gilt für „Sound direkt abspielen“, wenn der Block nichts anderes sagt', 'number', '80')]; }
if (tab === 'general') { const od = this.obsDirLoad(); return [H('OBS'), A('OBS-Ordner', od ? (od.root || od.cfgName) + (od.root ? (od.portable ? ' · portabel' : ' · installiert') : '') + (od.cfg === 'missing' ? ' · Konfig-Ordner fehlt noch' : '') : 'Hauptordner von OBS mit bin, config, data und obs-plugins. Daraus liest bl0kz Logs, Einstellungen und Plugins.', od ? 'Neu einlesen' : 'Ordner wählen', '', 'primary', () => this.obsDirPick('main')), ...(od && od.root && !od.portable ? [A('OBS-Konfig-Ordner', od.cfg === 'appdata' ? (od.cfgName || '%APPDATA%\\obs-studio') : 'Dein OBS ist nicht portabel – Einstellungen und Logs liegen unter %APPDATA%\\obs-studio. Diesen Ordner einmal wählen.', od.cfg === 'appdata' ? 'Neu einlesen' : 'Ordner wählen', '', od.cfg === 'appdata' ? 'secondary' : 'primary', () => this.obsDirPick('cfg'))] : []), H('Lokale Dateien'), A('Ordner freigeben', s.localN ? s.localN + ' Dateien freigegeben aus: ' + s.localRootsTxt : 'Damit Sounds, Textdateien, INI und CSV von deinem PC gelesen werden können. Wähle z. B. deinen Streaming-Ordner – Pfade wie C:/…/Streaming/… werden dann gefunden.' + ((typeof window !== 'undefined' && window.__TAURI__) ? ' In der App bleibt die Freigabe gespeichert – volle Pfade wie C:\\…\\sound.mp3 gehen sogar ganz ohne Freigabe.' : ' Nach jedem Neuladen neu freigeben.'), s.localN ? 'Weiteren Ordner' : 'Ordner wählen', '', 'primary', () => this.localPick()), ...(s.localN ? [A('Freigaben entfernen', 'Vergisst alle freigegebenen Ordner', 'Entfernen', '', 'secondary', () => this.localClear())] : []), H('Extensions'), (() => { const on = s.tg.extLocal !== false; return row({ isToggle: true, label: 'Extensions dürfen mit Programmen auf diesem PC sprechen', desc: 'Z. B. YouTube Music Desktop. Gilt nur für Extensions, die das beim Import angemeldet haben, und nur für die dort genannten Ports auf 127.0.0.1. Ausschalten nimmt allen Extensions diese Erlaubnis sofort weg.', ariaOn: on ? 'true' : 'false', trackBg: on ? HL : '#43356f', knobBg: '#ffffff', knobLeft: on ? '23px' : '3px', flip: () => { this.setState((st) => ({ tg: Object.assign({}, st.tg, { extLocal: !on }) })); this.log('System', 'Extensions dürfen ' + (on ? 'nicht mehr' : 'wieder') + ' mit Programmen auf diesem PC sprechen'); setTimeout(() => this.extTick(), 50); } }); })(), H('Allgemein'), S('lang', 'Sprache', '', ['Deutsch', 'English', 'Български']), T('autostart', 'Mit Windows starten', ''), T('minimize', 'Beim Schließen in den Infobereich minimieren', 'Das Tool läuft im Hintergrund weiter'), ...this.gpuRows(row, A)]; }
if (tab === 'decks') return [H('Fernbedienung'), T('remote', 'Deck-Fernbedienung im Netzwerk', 'Buttons vom Handy, Tablet oder als OBS-Dock drücken – im selben WLAN/Netzwerk. Windows fragt beim ersten Mal, ob bl0kz ins Netzwerk darf: „Private Netzwerke“ erlauben.'), ...((s.tg || {}).remote ? (() => { const NI = this._netInfo || {}; if (!this.netUrl) return [row({ label: 'Nur in der App', desc: 'Im Entwurf gibt es keinen Webserver.' })]; if (!NI.addr) return [row({ label: 'Startet …', desc: NI.err || '' })]; return (s.decks || []).map((d) => { const u = this.netUrl(d); return A('Deck „' + d.name + '“', u, 'Link kopieren', '', 'secondary', () => this.deckLinkCopy(d)); }).concat([A('Neuer Zugangsschlüssel', 'Der Schlüssel (?k=…) in den Adressen schützt deine Decks. Neuer Schlüssel = alle alten Adressen funktionieren nicht mehr.', 'Neu erzeugen', '', 'secondary', () => { this.netNewKey(); this.notify('Neuer Schlüssel – Adressen neu kopieren'); })]); })() : []), ...(!(s.tg || {}).remote ? [row({ label: 'Links zu deinen Decks', desc: 'Schalte die Deck-Fernbedienung ein – dann erscheint hier für jedes Deck ein Link zum Kopieren.' })] : [])];
if (tab === 'interface') return [H('Darstellung'), T('glass', 'Glass-Effekt', 'Menüs und Fenster sind leicht durchsichtig, alles dahinter wird weichgezeichnet'), T('anim', 'Animationen', 'Weiche Übergänge beim Hovern, Einblenden und Verschieben. Aus = alles erscheint sofort'), H('Farben'), C('hlColor', 'Highlight-Farbe', 'Speichern, Markierungs-Anzeige, Plus-Symbole und alle Glows beim Auslösen und Erstellen. Die Aktiv-Punkte bleiben immer grün (an) bzw. rot/grau (aus)', '#ff0082'), C('qiColor', 'Text- und Icon-Farbe auf Highlight', 'Symbole der Schnellleiste unter einem Block und Schrift auf „Speichern“ (Hintergrund = Highlight-Farbe)', '#ffffff'), C('hoverColor', 'Hover-Farbe', 'Kontur und Hintergrund beim Drüberfahren – Buttons, Commands, Decks, Menüs', '#e4ff00'), C('handleColor', 'Button Handles', 'Die Griffe an Buttons zum Vergrößern per Ziehen', '#ffffff'), H('Glow-Effekte'), T('glow', 'Auslöse-Glow', 'Buttons leuchten in ihrer eigenen Farbe, sobald ein Trigger sie auslöst; der gerade laufende Block leuchtet mit'), T('newGlow', 'Neue Blöcke leuchten', 'Neu hinzugefügte, eingefügte oder verschobene Blöcke leuchten 1,5 Sekunden in der Highlight-Farbe'), T('selGlow', 'Markierte Blöcke leuchten', 'Markierte Blöcke leuchten in ihrer Kategoriefarbe')];
if (tab === 'about') return [A('bl0kz', 'Version [VERSION]' + ((typeof window !== 'undefined' && window.BL0KZ_BUILD) ? ' (Build ' + window.BL0KZ_BUILD + ')' : '') + ' · Stream-Steuerung für OBS und Twitch', 'Changelog', '', 'secondary', () => this.setState({ setTab: 'changelog' })), A('Feedback & Fehler melden', 'Öffnet ein neues Ticket auf GitHub (sl1kz/bl0kz)', 'Melden', '', 'primary', () => this.openUrl('https://github.com/sl1kz/bl0kz/issues/new')), row({ label: 'Open-Source-Lizenzen', desc: 'Schriften Inter und Montserrat: SIL Open Font License 1.1 · Tauri: MIT / Apache-2.0 · weitere Rust-Bausteine (serde, reqwest, zip): MIT / Apache-2.0' })];
if (tab === 'changelog') { const CL = (typeof window !== 'undefined' && window.BL0KZ_CHANGELOG) || null; const GH = s.clGit || null; const out = [];
if (!CL) out.push(row({ label: 'Changelog', desc: 'Im Entwurf nicht verfügbar – in der App steht hier, was sich in jeder Version geändert hat.' }));
const have = {}; (CL || []).forEach((e) => { have[e.build] = true; });
const all = (GH || []).filter((e) => !have[e.build]).concat(CL || []).sort((a, b) => (b.build || 0) - (a.build || 0));
const cur = String((typeof window !== 'undefined' && window.BL0KZ_BUILD) || '');
all.slice(0, 5).forEach((e) => { out.push(H((e.title || ('Build ' + e.build)) + (e.date ? ' · ' + e.date : '') + (String(e.build) === cur ? ' · installiert' : ''))); (e.items || []).forEach((it) => { const m = /^([^:]{2,40}):\s+(.*)$/.exec(it); out.push(row({ label: m ? m[1] : it, desc: m ? m[2] : '' })); }); });
out.push(A('Ältere Versionen', 'Hier stehen nur die letzten 5 Versionen – alle anderen findest du auf GitHub unter Releases', 'Auf GitHub ansehen', '', 'secondary', () => this.openUrl('https://github.com/sl1kz/bl0kz/releases')));
out.push(A('Neuere Versionen', s.clGitErr ? s.clGitErr : GH ? 'Auf GitHub geprüft' : 'Holt die Änderungen neuerer Versionen von GitHub', 'Von GitHub laden', '', 'secondary', () => this.clLoad()));
return out; }
if (tab === 'profile') return [A('Profil exportieren', 'Decks, Buttons und Einstellungen als eine Datei speichern', 'Exportieren', 'Aktives Profil exportiert', 'secondary'), A('Profil importieren', 'Ein exportiertes Profil auf diesem PC laden', 'Importieren', 'Datei-Auswahl würde sich jetzt öffnen', 'secondary')];
if (tab === 'backup') { const PT = (typeof window !== 'undefined' && window.BL0KZ_PATHS) || null; const dir = this.backupDir(); const BL = s.bkList || []; if (PT && !this._bkLoaded) { this._bkLoaded = true; setTimeout(() => this.backupLoad(), 0); }
const fmt = (n) => { const m = /bl0kz-Backup-(\d{4})-(\d{2})-(\d{2})_(\d{2})-(\d{2})-(\d{2})(-auto|-vorher)?/.exec(n) || []; return m[1] ? m[3] + '.' + m[2] + '.' + m[1] + ', ' + m[4] + ':' + m[5] + ' Uhr' : n; };
const out = [T('autoBackup', 'Automatische Backups', 'Sichert Profile, Decks mit allen Buttons und Blöcken, Commands, Variablen, Statistiken, OBS-Verbindungen, Extensions und alle Einstellungen'), S('interval', 'Häufigkeit', '', ['Bei jedem Start', 'Täglich', 'Wöchentlich']), S('keep', 'Aufbewahren', 'Ältere Backups werden automatisch gelöscht', ['5', '10', '30']), I('backupPath', 'Speicherort', 'Leer lassen = Ordner „Backups“ neben bl0kz.exe', 'text', (PT && PT.backups) || 'Ordner „Backups“ neben bl0kz.exe', 'folder'),
A('Backup jetzt erstellen', 'Passwörter, Tokens und API-Schlüssel kommen nicht ins Backup – beim Wiederherstellen bleiben deine aktuellen Anmeldungen erhalten', s.bkBusy ? 'Erstellt …' : 'Erstellen', '', 'primary', () => this.backupNow(false)),
A('Backup-Ordner öffnen', dir || 'Nur in der App', 'Öffnen', '', 'secondary', () => this.openFolder(dir)), H('Vorhandene Backups')];
if (!BL.length) out.push(row({ label: PT ? 'Noch keine Backups' : 'Backups gibt es nur in der App', desc: PT ? 'Mit „Erstellen“ legst du das erste an.' : '' }));
BL.slice(0, 10).forEach((b) => { const ask = s.bkAsk === b.path; out.push(A(fmt(b.name), (/-auto\.json$/.test(b.name) ? 'automatisch' : /-vorher\.json$/.test(b.name) ? 'vor einer Wiederherstellung' : 'von Hand') + ' · ' + Math.max(1, Math.round(b.size / 1024)) + ' KB', ask ? 'Wirklich wiederherstellen?' : 'Wiederherstellen', '', ask ? 'primary' : 'secondary', () => this.backupRestore(b.path))); });
if (BL.length > 10) out.push(row({ label: '+ ' + (BL.length - 10) + ' ältere', desc: 'Im Backup-Ordner' }));
out.push(H('Ordner von bl0kz'));
out.push(A('Programmordner', PT ? PT.root + (PT.beside_exe ? '' : ' – der Ordner von bl0kz.exe ist schreibgeschützt, deshalb liegt alles im Benutzerordner') : 'Nur in der App', 'Öffnen', '', 'secondary', () => this.openFolder(PT && PT.root)));
out.push(A('Exporte', PT ? PT.exports + ' – hier landen alle exportierten Dateien' : 'Nur in der App', 'Öffnen', '', 'secondary', () => this.openFolder(PT && PT.exports)));
out.push(A('Daten', PT ? PT.data + ' – gespeicherte Einstellungen und Sicherungen von Plugins und OBS-Importen' : 'Nur in der App', 'Öffnen', '', 'secondary', () => this.openFolder(PT && PT.data)));
return out; }
if (tab === 'logs') return [T('logs', 'Logs aktivieren', 'Zeichnet auf, was das Tool macht – hilfreich, wenn etwas nicht funktioniert'), I('logPath', 'Speicherort', 'Ordner, in dem die Log-Dateien landen', 'text', '', 'folder'), A('Logs ansehen', 'Öffnet den Log-Ordner im Explorer', 'Öffnen', 'Log-Ordner würde sich jetzt öffnen', 'secondary')];
const U = s.updateAvailable; const curB = (typeof window !== 'undefined' && window.BL0KZ_BUILD) || ''; const verTxt = (window.BL0KZ_VERSION || '') + '' + (curB ? ' (Build ' + curB + ')' : ''); const DL = s.updDl;
const mb = (n) => (Number(n || 0) / 1048576).toFixed(1).replace('.', ',') + ' MB';
const progRow = DL ? (() => { const pct = DL.st === 'load' ? (DL.total ? Math.min(100, DL.done / DL.total * 100) : 0) : DL.st === 'err' ? 0 : 100; return row({ isRow: false, isProg: true, label: DL.st === 'err' ? 'Update fehlgeschlagen' : DL.st === 'install' ? 'Build ' + DL.build + ' wird installiert …' : 'Build ' + DL.build + ' wird geladen …', pctTxt: DL.st === 'err' ? '' : Math.round(pct) + ' %', pctNum: String(Math.round(pct)), barW: pct.toFixed(1) + '%', barCol: DL.st === 'err' ? '#ff3b5c' : 'var(--hl,#ff0082)', descCol: DL.st === 'err' ? '#ff8fa6' : '#a49fcf', barDesc: DL.st === 'err' ? DL.err : DL.st === 'install' ? 'bl0kz schließt sich gleich, installiert das Update und startet von selbst neu. Deine Daten bleiben erhalten.' : (DL.total ? mb(DL.done) + ' von ' + mb(DL.total) : mb(DL.done)) + ' · Datei kommt direkt von GitHub (sl1kz/bl0kz)' }); })() : null;
const LS = s.updList || null; const pickN = (/Build (\d+)/.exec(s.val.updPick || '') || [])[1];
return [U ? A('Version', verTxt + ' · Build ' + U.build + ' ist verfügbar', DL && DL.st !== 'err' ? 'Läuft …' : 'Jetzt aktualisieren', '', 'primary', () => this.updRun(U)) : A('Version', verTxt + (s.updChecking ? ' · suche …' : s.updChecked ? ' · auf dem neuesten Stand' : ''), s.updChecking ? 'Suche …' : 'Nach Updates suchen', '', 'secondary', () => this.updCheck(true)),
...(progRow ? [progRow] : []),
A('Versionen', LS ? LS.length + ' Versionen gefunden – falls eine neue Version Probleme macht, kannst du hier eine ältere installieren' : 'Zeigt alle bisherigen Versionen von bl0kz', LS ? 'Neu laden' : 'Versionen laden', '', 'secondary', () => this.updLoadList()),
...(LS && LS.length ? [S('updPick', 'Version wählen', 'Installiert wird genau diese Version – deine Daten bleiben erhalten', LS.map((x) => x.label)), A('Gewählte Version installieren', pickN ? 'Build ' + pickN + (String(pickN) === String(curB) ? ' – ist schon installiert' : '') : 'Erst oben eine Version wählen', 'Installieren', '', 'secondary', () => { const X = LS.find((x) => String(x.build) === String(pickN)); if (!X) { this.notify('Bitte erst eine Version wählen'); return; } this.updRun(X); })] : []), T('autoUpdate', 'Updates automatisch installieren', 'Nur wenn gerade kein Stream läuft'), S('channel', 'Update-Kanal', 'Releases: nur fertige, geprüfte Versionen · Testbuilds: jede neue Version sofort (kann Fehler haben)', ['Releases', 'Testbuilds'])];
}
extOf(cat) { return this.EXTS.find((x) => x.cat === cat) || null; }
extOff(cat) { const e = this.extOf(cat); return !!e && (this.state.tg[e.key] === false || !!(this.state.extRemoved || {})[e.id]); }
extGone(cat) { const e = this.extOf(cat); return !!e && !!(this.state.extRemoved || {})[e.id]; }
async pwHash(pw) { const t = 'bl0kz:' + String(pw || ''); try { const d = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t)); return Array.from(new Uint8Array(d)).map((x) => x.toString(16).padStart(2, '0')).join(''); } catch (e) { let h = 0; for (let i = 0; i < t.length; i++) h = (h * 31 + t.charCodeAt(i)) | 0; return 'x' + h; } }
isLocked(b) { return !!(b && b.lock && b.lock.hash) && !(this.state.unlocked || {})[b.id]; }
lockGate(b, fn) { if (!this.isLocked(b)) { fn(); return; } this.setState({ btnMenu: null, unlockDlg: { bid: b.id, name: b.label, pw: '', err: '' } }); this.pendingUnlock = fn; }
async tryUnlock() { const u = this.state.unlockDlg; if (!u) return; let b = null; (this.state.decks || []).some((d) => (d.slots || []).some((x) => { if (x && x.id === u.bid) { b = x; return true; } return false; })); if (!b || !b.lock) { this.setState({ unlockDlg: null }); return; }
const h = await this.pwHash(u.pw); if (h !== b.lock.hash) { this.setState({ unlockDlg: Object.assign({}, u, { err: 'Falsches Passwort', pw: '' }) }); this.log('System', 'Falsches Passwort für „' + b.label + '“'); return; }
const fn = this.pendingUnlock; this.pendingUnlock = null; this.setState((st) => ({ unlockDlg: null, unlocked: Object.assign({}, st.unlocked || {}, { [b.id]: true }) })); this.notify('„' + b.label + '“ entsperrt – bis du ihn wieder sperrst'); if (fn) setTimeout(fn, 0); }
ensureDeckIds() { const ds = this.state.decks || []; const used = {}; ds.forEach((d) => { if (d.deckId) used[String(d.deckId).toLowerCase()] = 1; }); let n = 1; ds.forEach((d) => { if (!d.deckId) { while (used['deck' + n]) n++; d.deckId = 'DECK' + n; used['deck' + n] = 1; } }); }
nextDeckId() { const used = {}; (this.state.decks || []).forEach((d) => { used[String(d.deckId || '').toLowerCase()] = 1; }); let n = 1; while (used['deck' + n]) n++; return 'DECK' + n; }
extHosts(e) { return { obs: [], twitch: ['api.twitch.tv', 'id.twitch.tv', 'eventsub.wss.twitch.tv'], media: [] }[e.id] || (e.hosts || []); }
extNavRows(s, extList, curExt) { const by = (a, b) => a.name.localeCompare(b.name, 'de'); const out = [];
const item = (x) => { const on = s.tg[x.key] !== false; const sel = curExt && x.id === curExt.id; const vv = x.version || x.ver || ''; return { isItem: true, isHead: false, name: x.name, hasVer: !!vv, ver: vv ? 'v' + vv : '', hasDot: true, dot: on ? '#e4ff00' : '#ff3b5c', glow: on ? 'rgba(228,255,0,.6)' : 'rgba(255,59,92,.8)', indCls: on ? '' : 'off', aria: on ? 'true' : 'false', dotTitle: on ? x.name + ' ist an – klicken zum Ausschalten' : x.name + ' ist aus – klicken zum Einschalten', op: on ? '1' : '.6', bg: sel ? '#221d48' : 'transparent', onCls: sel ? 'on' : '', border: sel ? 'var(--hl,#ff0082)' : 'transparent', pick: () => this.setState({ extId: x.id }), toggle: (e) => { if (e && e.stopPropagation) e.stopPropagation(); const nv = !on; this.setState((st) => ({ tg: Object.assign({}, st.tg, { [x.key]: nv }) })); this.notify('Extension „' + x.name + '“ ' + (nv ? 'aktiviert' : 'deaktiviert')); this.log('System', 'Extension ' + x.name + (nv ? ' aktiviert' : ' deaktiviert')); } }; };
const B = extList.filter((x) => x.builtin).sort(by), E = extList.filter((x) => !x.builtin).sort(by);
if (B.length) { out.push({ isHead: true, isItem: false, name: 'Eingebaut', headPad: '2px' }); B.forEach((x) => out.push(item(x))); }
if (E.length) { out.push({ isHead: true, isItem: false, name: 'Extensions', headPad: B.length ? '14px' : '2px' }); E.forEach((x) => out.push(item(x))); }
return out; }
extLogCol(t) { const e = (this.EXTS || []).find((x) => x.code && x.name === t); return e ? e.color || '#b3a8ff' : ''; }
extBootSrc(hosts, local, localOk) { return `(() => { 'use strict';
const HOSTS = ${JSON.stringify(hosts || [])}; const LOCAL = ${JSON.stringify((local || []).map(Number).filter((n) => n > 0 && n < 65536))}; const LOCAL_OK = ${localOk ? 'true' : 'false'};
const _fetch = self.fetch.bind(self); const _post = self.postMessage.bind(self); const _WS = self.WebSocket;
const kill = (o, k) => { try { delete o[k]; } catch (e) {} try { Object.defineProperty(o, k, { value: undefined, configurable: false, writable: false }); } catch (e) {} };
const P = Object.getPrototypeOf(self); ['fetch', 'importScripts'].forEach((k) => { kill(self, k); let q = P; while (q) { kill(q, k); q = Object.getPrototypeOf(q); } });
['XMLHttpRequest', 'WebSocket', 'EventSource', 'Worker', 'SharedWorker', 'WebTransport'].forEach((k) => kill(self, k));
let seq = 0; const pend = {};
const host = (fn, args) => new Promise((res, rej) => { const id = ++seq; pend[id] = { res: res, rej: rej }; _post({ t: 'host', id: id, fn: fn, args: args || [] }); });
const allowed = (u, proto) => { try { const x = new URL(u); if (x.protocol !== (proto || 'https:')) return false; return HOSTS.some((h) => x.hostname === h || x.hostname.endsWith('.' + h)); } catch (e) { return false; } };
const isLocal = (u, proto) => { try { const x = new URL(u); if (x.protocol !== proto) return false; if (!/^(127\\.0\\.0\\.1|localhost|\\[::1\\])$/i.test(x.hostname)) return false; return LOCAL.indexOf(Number(x.port || (proto === 'http:' || proto === 'ws:' ? 80 : 443))) >= 0; } catch (e) { return false; } };
const localGate = () => { if (!LOCAL_OK) throw new Error('Verbindungen zu Programmen auf diesem PC sind ausgeschaltet (Einstellungen › Allgemein › Extensions)'); };
const bl0kz = {
  http: async (url, o) => { o = o || {};
    if (isLocal(url, 'http:')) { localGate(); const b0 = o.body == null ? null : (typeof o.body === 'string' ? o.body : JSON.stringify(o.body)); const t1 = Date.now(); const r0 = await host('localHttp', [String(url), { method: o.method || 'GET', headers: o.headers || {}, body: b0, timeout: o.timeout || 15 }]);
      let j0 = null; try { j0 = r0.body ? JSON.parse(r0.body) : null; } catch (e) {} host('dbg', [(o.method || 'GET') + ' ' + String(url).split('?')[0] + ' → ' + r0.status + ' · ' + (Date.now() - t1) + ' ms', String(r0.body || '').slice(0, 2000)]).catch(() => {});
      return { status: r0.status, ok: r0.status >= 200 && r0.status < 300, text: r0.body || '', json: j0, mime: '' }; }
    if (!allowed(url)) throw new Error('Diese Extension darf nicht mit ' + String(url).split('/')[2] + ' sprechen (nicht angemeldet)');
    const b = o.body == null ? undefined : (typeof o.body === 'string' ? o.body : JSON.stringify(o.body)); const t0 = Date.now();
    let r; try { r = await _fetch(url, { method: o.method || 'GET', headers: o.headers || {}, body: b }); } catch (e) { host('dbg', [(o.method || 'GET') + ' ' + url + ' → keine Antwort', String(e && e.message || e)]).catch(() => {}); throw new Error('Keine Verbindung zu ' + String(url).split('/')[2]); }
    const mime = (r.headers.get('content-type') || '').split(';')[0];
    if (o.as === 'base64' && r.ok) { const u8 = new Uint8Array(await r.arrayBuffer()); let bin = ''; for (let i = 0; i < u8.length; i += 32768) bin += String.fromCharCode.apply(null, u8.subarray(i, i + 32768)); host('dbg', [(o.method || 'GET') + ' ' + url.split('?')[0] + ' → ' + r.status + ' · ' + (Date.now() - t0) + ' ms', '(' + mime + ', ' + u8.length + ' Bytes)']).catch(() => {}); return { status: r.status, ok: true, base64: btoa(bin), mime: mime, size: u8.length, text: '', json: null }; }
    const text = await r.text(); let json = null; try { json = text ? JSON.parse(text) : null; } catch (e) {}
    host('dbg', [(o.method || 'GET') + ' ' + url.split('?')[0] + ' → ' + r.status + ' · ' + (Date.now() - t0) + ' ms', text.slice(0, 2000)]).catch(() => {});
    return { status: r.status, ok: r.ok, text: text, json: json, mime: mime }; },
  audio: { play: (src, opts) => host('audioPlay', [src, opts || {}]), wait: (opts) => host('audioWait', [opts || {}]) },
  settings: { get: (k) => host('setting', [k]), all: () => host('settings', []), set: (k, v) => host('setSetting', [k, v]) },
  store: { get: (k) => host('storeGet', [k]), set: (k, v) => host('storeSet', [k, v]) },
  log: (m) => host('log', [String(m)]), notify: (m) => host('notify', [String(m)]), status: (t, kind) => host('status', [String(t || ''), kind || '']),
  openUrl: (u) => host('openUrl', [String(u)]), waitForLogin: (port, sec) => host('oauthWait', [port, sec || 180]),
  trigger: (name, data) => host('trigger', [String(name), data || {}]), refresh: () => host('refresh', []),
  socket: (url, h) => { h = h || {}; const u = String(url); if (isLocal(u, 'ws:')) localGate(); else if (!allowed(u, 'wss:')) throw new Error('Diese Extension darf keine Verbindung zu ' + u.split('/')[2] + ' aufbauen (nicht angemeldet)');
    const ws = new _WS(u); const call = (f, a) => { try { if (typeof f === 'function') f.apply(null, a); } catch (e) { host('log', ['Fehler im Socket-Code: ' + (e && e.message || e)]).catch(() => {}); } };
    ws.onopen = () => call(h.onOpen, []); ws.onmessage = (ev) => call(h.onMessage, [typeof ev.data === 'string' ? ev.data : '']); ws.onerror = () => call(h.onError, []); ws.onclose = (ev) => call(h.onClose, [ev.code, ev.reason || '']);
    return Object.freeze({ send: (t) => { if (ws.readyState === 1) { ws.send(typeof t === 'string' ? t : JSON.stringify(t)); return true; } return false; }, close: () => { try { ws.close(); } catch (e) {} }, isOpen: () => ws.readyState === 1 }); },
  localAllowed: () => LOCAL_OK,
};
let REG = {}; bl0kz.register = (o) => { REG = o || {}; };
Object.freeze(bl0kz.settings); Object.freeze(bl0kz.store); Object.freeze(bl0kz.audio); Object.freeze(bl0kz);
Object.defineProperty(self, 'bl0kz', { value: bl0kz, writable: false, configurable: false });
self.onmessage = async (e) => { const m = e.data || {};
  if (m.t === 'reply') { const p = pend[m.id]; if (p) { delete pend[m.id]; if (m.ok) p.res(m.v); else p.rej(new Error(m.err)); } return; }
  if (m.t !== 'call') return;
  try { let f; if (m.kind === 'start' || m.kind === 'stop') f = REG[m.kind]; else f = (REG[m.kind] || {})[m.name];
    if (typeof f !== 'function') { if (m.kind === 'start' || m.kind === 'stop') { _post({ t: 'res', id: m.id, ok: true, v: null }); return; } throw new Error((m.kind === 'blocks' ? 'Block' : m.kind === 'actions' ? 'Knopf' : 'Liste') + ' „' + m.name + '“ fehlt im Code der Extension'); }
    const v = await f.apply(null, m.args || []); _post({ t: 'res', id: m.id, ok: true, v: v === undefined ? null : JSON.parse(JSON.stringify(v)) });
  } catch (err) { _post({ t: 'res', id: m.id, ok: false, err: String((err && err.message) || err) }); } };
})();`; }
extManifest(d) { const o = Object.assign({}, d); delete o.decks; delete o.exportedAt; return o; }
extReg(d) { const E = d.extension || {}; const id = String(E.id || E.name).toLowerCase().replace(/[^a-z0-9]+/g, ''); if (!id) return null;
let e = this.EXTS.find((x) => x.id === id); const color = E.color || '#b3a8ff';
if (!e) { e = { id: id, key: 'ext_' + id }; this.EXTS.push(e); }
Object.assign(e, { name: E.name, cat: E.cat || E.name, builtin: false, code: true, tag: 'Extension', desc: E.desc || '', hosts: ((d.permissions || {}).hosts || []).slice(), version: E.version || '1.0.0', ver: E.version || '1.0.0', author: E.author || '', emoji: E.emoji || '🧩', col: E.bg || '#2a2047', color: color });
if (Object.keys(d.blocks || {}).length && !this.CATS.find((c) => c.name === e.cat)) this.CATS.push({ name: e.cat, color: color, bg: this.tint(color, 0.13), ext: 'Extension' });
Object.keys(this.B).forEach((t) => { if (this.B[t].extId === id) delete this.B[t]; });
Object.keys(d.blocks || {}).forEach((t) => { if (!/^[a-z0-9_-]+\.[a-zA-Z0-9_]+$/.test(t) || (this.B[t] && !this.B[t].extId && !this.B[t].missing)) return; const bd = d.blocks[t] || {}; const pf = e.name + ': ';
const fields = (bd.fields || []).map((f) => Object.assign({}, f, f.extDyn ? { extId: id, type: 'select', options: f.options || [] } : {}));
this.B[t] = Object.assign({}, bd, { cat: e.cat, sub: bd.sub || '', name: (bd.name || t).indexOf(pf) === 0 ? bd.name : pf + (bd.name || t), de: bd.de || '', fields: fields, extId: id, extBlock: t.split('.').slice(1).join('.') });
const K0 = this.state.extKnown || {}; const kn = { name: this.B[t].name, de: this.B[t].de || '', sub: this.B[t].sub || '', cat: e.cat, fields: fields, ext: e.name, extId: id }; if (JSON.stringify(K0[t] || null) !== JSON.stringify(kn)) this.state.extKnown = Object.assign({}, this.state.extKnown, { [t]: kn });
const kf = fields.filter((f) => f.knob); if (kf.length) { this.KNOB_TGT[t] = kf.map((f) => f.key); kf.forEach((f) => { if (!this.KNOB_RANGE[f.key]) this.KNOB_RANGE[f.key] = [Number(f.knob.min) || 0, f.knob.max != null ? Number(f.knob.max) : 100]; }); } });
Object.keys(this.TRIG).forEach((t) => { if (this.TRIG[t].extId === id) delete this.TRIG[t]; });
const TK = Object.keys(d.triggers || {}); if (TK.length && !this.TCATS.find((c) => c.name === e.cat)) this.TCATS.push({ name: e.cat, color: color, ext: id });
TK.forEach((t) => { if (!/^[a-z0-9_-]+\.[a-zA-Z0-9_]+$/.test(t) || t.indexOf(id + '.') !== 0 || (this.TRIG[t] && !this.TRIG[t].extId && !this.TRIG[t].missing)) return; const td = d.triggers[t] || {};
this.TRIG[t] = { cat: e.cat, name: String(td.name || t), hint: td.hint || '', fields: Array.isArray(td.fields) ? td.fields.map((f) => Object.assign({}, f)) : [], vars: Array.isArray(td.vars) ? td.vars.slice() : [], sample: td.sample && typeof td.sample === 'object' ? Object.assign({}, td.sample) : undefined, extId: id, extName: e.name };
const KT = this.state.extKnownTrig || {}; const kt = { cat: e.cat, name: this.TRIG[t].name, fields: this.TRIG[t].fields, vars: this.TRIG[t].vars, ext: e.name, color: color }; if (JSON.stringify(KT[t] || null) !== JSON.stringify(kt)) this.state.extKnownTrig = Object.assign({}, this.state.extKnownTrig, { [t]: kt }); });
return e; }
extUnreg(id) { Object.keys(this.B).forEach((t) => { if (this.B[t].extId === id) { delete this.B[t]; delete this.KNOB_TGT[t]; } }); Object.keys(this.TRIG).forEach((t) => { if (this.TRIG[t].extId === id) delete this.TRIG[t]; }); const ci = this.TCATS.findIndex((c) => c.ext === id); if (ci >= 0) { this.TCATS.splice(ci, 1); if ((this.state.trigCat || 0) >= this.TCATS.length) this.state.trigCat = 0; } const i = this.EXTS.findIndex((x) => x.id === id && x.code); if (i >= 0) this.EXTS.splice(i, 1); }
extBoot() { const I = this.state.extInst || {}; Object.keys(I).forEach((id) => { if (!(this.state.extRemoved || {})[id]) this.extReg(I[id]); }); }
extTick() { if (typeof Worker === 'undefined') return; const I = this.state.extInst || {}; this._extW = this._extW || {};
Object.keys(I).forEach((id) => { const e = this.EXTS.find((x) => x.id === id && x.code); const want = !!e && !(this.state.extRemoved || {})[id] && this.state.tg[e.key] !== false; const R = this._extW[id];
if (want && R && R.hasLocal && R.lk !== (this.state.tg.extLocal !== false)) { this.extStop(id); setTimeout(() => this.extTick(), 400); return; }
if (want && !R) this.extStart(id); else if (!want && R) this.extStop(id); });
Object.keys(this._extW).forEach((id) => { if (!I[id]) this.extStop(id); }); }
extStart(id) { const d = (this.state.extInst || {})[id]; if (!d || !d.code) return; const e = this.EXTS.find((x) => x.id === id); const name = (e && e.name) || id;
const lk = !this.state.tg || this.state.tg.extLocal !== false; let w; try { const src = this.extBootSrc((d.permissions || {}).hosts || [], (d.permissions || {}).local || [], lk) + '\n;\n' + String(d.code) + '\n;'; const url = URL.createObjectURL(new Blob([src], { type: 'text/javascript' })); w = new Worker(url); setTimeout(() => URL.revokeObjectURL(url), 5000); } catch (er) { this.log(name, 'Extension konnte nicht starten: ' + er.message); return; }
const R = { w: w, id: id, name: name, seq: 0, pend: {}, lk: lk, hasLocal: !!(((d.permissions || {}).local || []).length) }; this._extW[id] = R;
w.onmessage = (ev) => this.extMsg(R, ev.data || {});
w.onerror = (ev) => { const m = (ev && ev.message) || 'unbekannter Fehler'; this.log(name, 'Fehler im Code der Extension: ' + m); this.extStatus(id, 'Fehler im Code: ' + m, 'err'); };
this.log(name, 'Extension gestartet'); this.extCall(id, 'start', '', []).catch((er) => this.log(name, 'Start: ' + er.message)); }
extStop(id) { const R = (this._extW || {})[id]; if (!R) return; delete this._extW[id]; try { R.w.postMessage({ t: 'call', id: -1, kind: 'stop', name: '', args: [] }); } catch (e) {} setTimeout(() => { try { R.w.terminate(); } catch (e) {} }, 300); Object.keys(R.pend).forEach((k) => { R.pend[k].rej(new Error('Extension wurde beendet')); }); this.log(R.name, 'Extension beendet'); }
extCall(id, kind, name, args, ms) { const R = (this._extW || {})[id]; const e = this.EXTS.find((x) => x.id === id) || {}; if (!R) return Promise.reject(new Error('Extension „' + (e.name || id) + '“ ist ausgeschaltet'));
return new Promise((res, rej) => { const cid = ++R.seq; const tm = setTimeout(() => { delete R.pend[cid]; rej(new Error('Keine Antwort von der Extension (Zeit abgelaufen)')); }, ms || 30000); R.pend[cid] = { res: (v) => { clearTimeout(tm); res(v); }, rej: (er) => { clearTimeout(tm); rej(er); } }; R.w.postMessage({ t: 'call', id: cid, kind: kind, name: name, args: args }); }); }
extStatus(id, t, kind) { this.setState((st) => ({ extStatus: Object.assign({}, st.extStatus, { [id]: { t: t, kind: kind || '' } }) })); }
async extMsg(R, m) { if (m.t === 'res') { const p = R.pend[m.id]; if (p) { delete R.pend[m.id]; if (m.ok) p.res(m.v); else p.rej(new Error(m.err)); } return; }
if (m.t !== 'host') return; const id = R.id; const A = m.args || []; const reply = (ok, v) => { try { R.w.postMessage({ t: 'reply', id: m.id, ok: ok, v: ok ? v : undefined, err: ok ? undefined : String(v) }); } catch (e) {} };
try { let v = null; const d = (this.state.extInst || {})[id] || {}; const secret = (k) => ((d.settings || []).find((f) => f.key === k) || {}).secret;
switch (m.fn) {
case 'setting': { const k = String(A[0]); v = secret(k) ? ((this.state.extStore || {})[id] || {})['set:' + k] : ((this.state.extSet || {})[id] || {})[k]; if (v === undefined) v = ((d.settings || []).find((f) => f.key === k) || {}).def; if (v === undefined) v = null; break; }
case 'settings': { const o = {}; (d.settings || []).forEach((f) => { if (!f.key || f.type === 'action' || f.type === 'info' || f.type === 'header') return; const x = f.secret ? ((this.state.extStore || {})[id] || {})['set:' + f.key] : ((this.state.extSet || {})[id] || {})[f.key]; o[f.key] = x === undefined ? (f.def === undefined ? null : f.def) : x; }); v = o; break; }
case 'setSetting': this.extPut(id, String(A[0]), A[1], !!secret(String(A[0]))); break;
case 'storeGet': { const x = ((this.state.extStore || {})[id] || {})[String(A[0])]; v = x === undefined ? null : x; break; }
case 'storeSet': { const k = String(A[0]); const val = A[1] === undefined ? null : JSON.parse(JSON.stringify(A[1])); this.state.extStore = Object.assign({}, this.state.extStore, { [id]: Object.assign({}, (this.state.extStore || {})[id], { [k]: val }) }); this.setState((st) => ({ extStore: Object.assign({}, st.extStore, { [id]: Object.assign({}, (st.extStore || {})[id], { [k]: val }) }) })); break; }
case 'log': this.log(R.name, String(A[0]).slice(0, 2000)); break;
case 'dbg': this.dbg(R.name, String(A[0]).slice(0, 500), String(A[1] || '').slice(0, 3000)); break;
case 'audioPlay': v = await this.extAudioPlay(id, R.name, A[0] || {}, A[1] || {}); break;
case 'audioWait': v = await this.extAudioWait(R.name, A[0] || {}); break;
case 'notify': this.notify(String(A[0]).slice(0, 300)); break;
case 'status': this.extStatus(id, String(A[0]).slice(0, 300), String(A[1] || '')); break;
case 'refresh': this._extOpts = {}; this._extInfo = {}; this.forceUpdate(); break;
case 'openUrl': { const u = String(A[0]); if (!/^https:\/\//i.test(u)) throw new Error('Nur https-Adressen'); this.openUrl(u); break; }
case 'localHttp': { if (this.state.tg.extLocal === false) throw new Error('Verbindungen zu Programmen auf diesem PC sind ausgeschaltet (Einstellungen › Allgemein › Extensions)'); const u = new URL(String(A[0])); const port = Number(u.port || 80); if (u.protocol !== 'http:' || !/^(127\.0\.0\.1|localhost|\[::1\])$/i.test(u.hostname) || ((d.permissions || {}).local || []).map(Number).indexOf(port) < 0) throw new Error('Port ' + port + ' ist für diese Extension nicht angemeldet'); const o = A[1] || {}; const TA = typeof window !== 'undefined' && window.__TAURI__;
if (TA && TA.core) v = await TA.core.invoke('local_http', { url: u.href, method: String(o.method || 'GET'), headers: o.headers || {}, body: o.body == null ? null : String(o.body), timeout: Math.round(Number(o.timeout) || 15) });
else { let r; try { r = await fetch(u.href, { method: String(o.method || 'GET'), headers: o.headers || {}, body: o.body == null ? undefined : String(o.body) }); } catch (e) { throw new Error('Keine Verbindung zu ' + u.host + ' – im Entwurf blockiert der Browser das oft, in der App nicht'); } v = { status: r.status, body: await r.text() }; } break; }
case 'oauthWait': { const TA = typeof window !== 'undefined' && window.__TAURI__; if (!TA || !TA.core) throw new Error('Die Anmeldung geht nur in der App'); const port = Math.round(Number(A[0])); if (!(port >= 1024 && port <= 65535)) throw new Error('Ungültiger Port'); const q = await TA.core.invoke('oauth_wait', { port: port, timeout: Math.round(Number(A[1]) || 180) }); v = Object.fromEntries(new URLSearchParams(q)); break; }
case 'trigger': { const nm = String(A[0]).trim(); if (!nm) break; const data = A[1] && typeof A[1] === 'object' ? JSON.parse(JSON.stringify(A[1])) : {}; const T = this.TRIG[nm];
if (T && T.extId === id) { v = 0; setTimeout(() => this.fireTrig(nm, data, R.name), 0); break; }
if (T && !T.extId && ((d.permissions || {}).triggers || []).indexOf(nm) >= 0) { if (/^tw\./.test(nm) && this.state.twChat && this.state.twChat.es === 'on') { v = 'twitch'; break; } setTimeout(() => this.fireTrig(nm, data, R.name), 0); break; }
if (T) throw new Error('Trigger „' + nm + '“ ist für diese Extension nicht angemeldet');
setTimeout(() => this.fireTrig('gen.ext', Object.assign({}, data, { name: nm, extension: R.name }), R.name), 0); break; }
default: throw new Error('Unbekannte Funktion ' + m.fn); }
reply(true, v); } catch (er) { reply(false, (er && er.message) || er); } }
extPut(id, k, v, secret) { if (secret) this.setState((st) => ({ extStore: Object.assign({}, st.extStore, { [id]: Object.assign({}, (st.extStore || {})[id], { ['set:' + k]: v }) }) })); else this.setState((st) => ({ extSet: Object.assign({}, st.extSet, { [id]: Object.assign({}, (st.extSet || {})[id], { [k]: v }) }) })); }
extInfo(id, name) { this._extInfo = this._extInfo || {}; const key = id + '|' + name; const c = this._extInfo[key]; if (c) return c.list || [];
if (!(this._extW || {})[id]) return []; this._extInfo[key] = { list: [] };
this.extCall(id, 'options', name, [], 20000).then((L) => { this._extInfo[key] = { list: (Array.isArray(L) ? L : []).filter((x) => x && typeof x === 'object') }; this.forceUpdate(); }).catch(() => {});
return []; }
EXT_LEGACY = { elevenlabs: { text: 'API-Schlüssel, Standard-Stimme und Standard-Modell vom bisher eingebauten ElevenLabs', map: { apiKey: 'elKey', voice: 'elVoice', model: 'elModel' } }, gemini: { text: 'API-Schlüssel, Standard-Modell und Tageslimit vom bisher eingebauten Gemini', map: { apiKey: 'gmKey', model: 'gmModel', dayLimit: 'gmDayLimit' } }, streamelements: { text: 'JWT-Token vom bisher eingebauten StreamElements (aktives Profil)', map: { token: '@seTok' } } };
extLegacy(id) { return this.EXT_LEGACY[id] || null; }
extLegacyVals(id, d) { const L = this.extLegacy(id); const out = {}; if (!L) return out; const SET = (this.state.extSet || {})[id] || {}; const STO = (this.state.extStore || {})[id] || {};
Object.keys(L.map).forEach((k) => { const f = (d.settings || []).find((x) => x.key === k); if (!f) return; const cur = f.secret ? STO['set:' + k] : SET[k]; const src = L.map[k]; const old = src === '@seTok' ? (this.state.seTok || {})[this.state.activePid] : (this.state.val || {})[src]; if ((cur === undefined || cur === '' || cur === null) && old) out[k] = { v: old, secret: !!f.secret }; }); return out; }
extReplaceTypes(map, apply) { const M = map || {}; let n = 0; const walk = (o) => { if (Array.isArray(o)) return o.map(walk); if (!o || typeof o !== 'object') return o; let c = o; const R = typeof o.type === 'string' && o.values && typeof o.values === 'object' ? M[o.type] : null; const to = R && (typeof R === 'string' ? R : R.to); const cond = R && typeof R === 'object' && R.if ? String(o.values[R.if] == null ? '' : o.values[R.if]).trim() !== '' : true; if (to && cond && to !== o.type) { n++; let vals = o.values; if (typeof R === 'object' && R.rename) { vals = Object.assign({}, vals); Object.keys(R.rename).forEach((k) => { if (k in vals) { vals[R.rename[k]] = vals[k]; delete vals[k]; } }); } c = Object.assign({}, o, { type: to, values: vals }); } let ch = false; const r = {}; Object.keys(c).forEach((k) => { const v = c[k]; const w = v && typeof v === 'object' ? walk(v) : v; if (w !== v) ch = true; r[k] = w; }); return ch || c !== o ? r : o; };
const D = walk(this.state.decks || []), G = walk(this.state.cmdGroups || []); if (apply && n) { this.state.decks = D; this.state.cmdGroups = G; this.setState({ decks: D, cmdGroups: G }); } return n; }
blkMissing(s) { if (this._bmD === s.decks && this._bmG === s.cmdGroups && this._bmN === Object.keys(this.B).length) return; this._bmD = s.decks; this._bmG = s.cmdGroups;
const seen = {}; const walk = (o, d) => { if (!o || typeof o !== 'object' || d > 12) return; if (Array.isArray(o)) { o.forEach((x) => walk(x, d + 1)); return; } if (typeof o.type === 'string' && o.values && typeof o.values === 'object' && /^[\w-]+\.[\w-]+$/.test(o.type)) seen[o.type] = 1; Object.keys(o).forEach((k) => { const v = o[k]; if (v && typeof v === 'object') walk(v, d + 1); }); };
walk(s.decks, 0); walk(s.cmdGroups, 0); const KN = s.extKnown || {}; const KT = s.extKnownTrig || {};
(s.decks || []).forEach((dk) => (dk.slots || []).forEach((b) => ((b && b.triggers) || []).forEach((t) => { if (!t || !t.type || this.TRIG[t.type]) return; const k = KT[t.type]; this.TRIG[t.type] = { cat: (k && k.cat) || 'Extension', name: (k ? k.name : t.type) + ' – Extension fehlt', fields: (k && k.fields) || [], vars: (k && k.vars) || [], missing: true, extName: k ? k.ext : '' }; delete seen[t.type]; })));
Object.keys(seen).forEach((t) => { if (this.B[t] || this.TRIG[t]) return; const k = KN[t]; this.B[t] = k ? { cat: k.cat, sub: k.sub, name: k.name + ' – Extension fehlt', origName: k.name, de: '⚠ Extension „' + k.ext + '“ fehlt – unter Extensions importieren, dann läuft der Block wieder', fields: k.fields || [], missing: true, hidden: true, extName: k.ext } : { cat: 'Unbekannt', name: t, de: '⚠ Block ohne Funktion – die passende Extension ist nicht installiert', fields: [], missing: true, hidden: true }; }); this._bmN = Object.keys(this.B).length; }
uiKeys() { if (this._uiKeys || typeof document === 'undefined') return; this._uiKeys = true;
const isField = (t) => !!(t && t.closest && t.closest('input,textarea,select,[contenteditable="true"]'));
document.addEventListener('mousedown', (e) => { const el = e.target && e.target.closest ? e.target.closest('[data-sel],[data-kid]') : null; if (el) { const k = el.getAttribute('data-sel'); this._focus = k ? k : 'block:' + el.getAttribute('data-kid'); } else if (!(e.target && e.target.closest && e.target.closest('[role="alertdialog"]'))) this._focus = null; }, true);
document.addEventListener('contextmenu', (e) => { if (isField(e.target)) return; e.preventDefault(); const el = e.target && e.target.closest ? e.target.closest('[data-sel]') : null; if (!el) return; const p = String(el.getAttribute('data-sel') || '').split(':'); this._focus = el.getAttribute('data-sel');
if (p[0] === 'deck') this.setState({ menuId: p[1], cgMenu: null, btnMenu: null }); else if (p[0] === 'cgroup') this.setState({ cgMenu: p[1], menuId: null, btnMenu: null }); else if (p[0] === 'button') this.setState({ btnMenu: p[1], menuId: null, cgMenu: null }); });
document.addEventListener('keydown', (e) => { if (e.key !== 'Delete' || isField(e.target) || e.ctrlKey || e.altKey || e.metaKey) return; const s = this.state; if (s.confirm || s.modal || s.setup) return;
const f = String(this._focus || ''); const p = f.split(':');
if (s.editorOpen) { const ids = (s.sel && s.sel.length) ? s.sel.slice() : (p[0] === 'block' && p[1] ? [p[1]] : []); if (ids.length) { e.preventDefault(); this.setState({ confirm: { kind: 'blocks', ids: ids } }); } return; }
if (!f) return; e.preventDefault();
if (p[0] === 'deck') this.setState({ menuId: null, confirm: { kind: 'deck', id: p[1] } });
else if (p[0] === 'cgroup') this.setState({ cgMenu: null, confirm: { kind: 'cgroup', id: p[1] } });
else if (p[0] === 'button') { const b = ((((s.decks || []).find((d) => d.id === s.deckId) || {}).slots) || []).find((x) => x && x.id === p[1]); if (b) this.lockGate(b, () => this.setState({ btnMenu: null, confirm: { kind: 'button', id: b.id } })); }
else if (p[0] === 'cmd') this.setState({ confirm: { kind: 'cmd', gid: p[1], id: p[2] } }); }); }
extRunId(L) { this._runIds = this._runIds || new WeakMap(); if (!L || typeof L !== 'object') return ''; let r = this._runIds.get(L); if (!r) { r = 'r' + (this.uid++); this._runIds.set(L, r); } return r; }
async extAudioPlay(id, name, src, o) {
let url = ''; if (src.base64) { const bin = atob(String(src.base64)); const u8 = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i); url = URL.createObjectURL(new Blob([u8], { type: /^audio\//.test(src.mime || '') ? src.mime : 'audio/mpeg' })); } else throw new Error('Keine Audiodaten');
const ms = await new Promise((res) => { const a = new Audio(url); let done = false; const fin = () => { if (done) return; done = true; res(isFinite(a.duration) ? Math.round(a.duration * 1000) : 0); }; a.onloadedmetadata = fin; a.onerror = fin; setTimeout(fin, 3000); });
const D = { fin: false, run: String(o.run || ''), ext: id, t: Date.now() }; this.extAud = this.extAud || new Set(); this.extAud.add(D); D.done = () => { if (D.fin) return; D.fin = true; this.extAud.delete(D); }; setTimeout(() => { D.done(); URL.revokeObjectURL(url); }, 15 * 60000);
const out = String(o.out || 'device'); if (out !== 'device') { this.log(name, (out === 'obs' ? 'Ausgabe über eine OBS-Medienquelle' : 'Ausgabe ans Overlay') + ' gibt es noch nicht – bitte „Audiogerät (direkt)“ wählen'); D.done(); return { ms: ms }; }
const au = new Audio(url); const devName = !o.device || o.device === 'Standard (Einstellungen)' ? this.state.val.audioOut : String(o.device); const dev = ((this.state.audioDevs || {}).out || []).find((d) => d.label === devName); if (dev && au.setSinkId) { try { await au.setSinkId(dev.id); } catch (e) { this.log(name, 'Ausgabegerät nicht erreichbar, spiele über Systemstandard'); } }
au.volume = Math.max(0, Math.min(1, (parseFloat(String(o.volume == null ? 100 : o.volume).replace(',', '.')) || 0) / 100));
let sR, eR; const started = new Promise((res) => { sR = res; }), ended = new Promise((res) => { eR = res; });
au.onplaying = () => sR(); au.onended = () => { D.done(); eR(); }; au.onerror = () => { D.done(); sR(); eR(); };
try { await au.play(); } catch (e) { D.done(); throw new Error('Abspielen nicht möglich: ' + e.message); }
if (o.wait === 'start') await started; else if (o.wait !== 'none') await ended;
return { ms: ms }; }
async extAudioWait(name, o) { const all = Array.from(this.extAud || []); const run = String(o.run || ''); const scope = o.scope || 'run';
const mine = all.filter((d) => d.run === run); const list = scope === 'all' ? all : scope === 'last' ? mine.slice(-1) : mine; const open = list.filter((d) => !d.fin);
if (!open.length) return { waited: 0 }; const to = Math.max(0, Number(o.timeout) || 0); const t0 = Date.now();
while (open.some((d) => !d.fin)) { if (to && Date.now() - t0 >= to) return { waited: Date.now() - t0, timeout: true }; await new Promise((r) => setTimeout(r, 80)); }
return { waited: Date.now() - t0 }; }
extOpts(id, name) { this._extOpts = this._extOpts || {}; const key = id + '|' + name; const c = this._extOpts[key]; if (c) return c.list || [];
if (!(this._extW || {})[id]) return []; this._extOpts[key] = { list: [], loading: true };
this.extCall(id, 'options', name, [], 20000).then((L) => { this._extOpts[key] = { list: (Array.isArray(L) ? L : []).map((x) => (x && typeof x === 'object' ? String(x.label || x.name || x.value || '') : String(x))).filter(Boolean) }; this.forceUpdate(); }).catch((er) => { this._extOpts[key] = { list: [], err: er.message }; this.forceUpdate(); });
return []; }
async extAction(id, key) { const e = this.EXTS.find((x) => x.id === id) || {}; this._extBusy = Object.assign({}, this._extBusy, { [id + '|' + key]: true }); this.forceUpdate();
try { const r = await this.extCall(id, 'actions', key, [], 300000); if (typeof r === 'string' && r) this.notify(r); } catch (er) { this.notify(e.name + ': ' + er.message); this.log(e.name || id, er.message); }
this._extBusy = Object.assign({}, this._extBusy, { [id + '|' + key]: false }); this._extOpts = {}; this.forceUpdate(); }
async extRun(k, val, L) { const def = this.B[k.type] || {}; const id = def.extId; const v = k.values || {}; const vals = {};
(def.fields || []).forEach((f) => { const x = v[f.key] === undefined ? f.def : v[f.key]; if (f.varRef && typeof x === 'string') { const t = x.trim(); vals[f.key] = /^[A-Za-z_][\w.]*$/.test(t) ? val('{' + t + '}') : val(t); return; } vals[f.key] = (f.type === 'text' || f.type === 'number' || f.type === 'textarea' || f.type === 'select' || !f.type) && typeof x === 'string' ? val(x) : x; });
const r = await this.extCall(id, 'blocks', def.extBlock, [vals, { run: this.extRunId(L) }], def.timeout ? Number(def.timeout) * 1000 : 60000);
if (r && typeof r === 'object' && !Array.isArray(r)) { const sk = String(v.save == null ? '' : v.save).replace(/^\{|\}$/g, '').trim(); if (sk && 'save' in r) L[sk] = r.save; if (r.vars && typeof r.vars === 'object') Object.keys(r.vars).forEach((n) => { L[n] = r.vars[n]; }); } }
extKnob(b, t, real) { const def = this.B[t.block.type] || {}; const vals = Object.assign({}, t.block.values || {}); vals[t.f] = String(Math.round(real * 100) / 100); this.extCall(def.extId, 'blocks', def.extBlock, [vals], 15000).catch((er) => this.knobWarn(b, er.message)); }
extSettingsRows(e, row, HL, accent) { const s = this.state; const id = e.id; const d = (s.extInst || {})[id] || {}; const SET = (s.extSet || {})[id] || {}; const STO = (s.extStore || {})[id] || {}; const run = !!(this._extW || {})[id]; const ST = (s.extStatus || {})[id]; const out = [];
if (s.tg[e.key] === false) out.push(row({ label: 'Extension ist ausgeschaltet', desc: 'Schalte sie oben rechts ein, damit ihre Blöcke und Einstellungen funktionieren.' }));
if (ST && ST.t) out.push(row({ label: ST.kind === 'err' ? '⚠ Status' : ST.kind === 'ok' ? '✓ Status' : 'Status', desc: ST.t }));
(d.settings || []).forEach((f) => { const get = () => (f.secret ? STO['set:' + f.key] : SET[f.key]); const cur = get() === undefined ? f.def : get(); const put = (x) => this.extPut(id, f.key, x, !!f.secret);
if (f.type === 'header') out.push(row({ isHeader: true, label: f.label || '' }));
else if (f.type === 'info') out.push(row({ label: f.label || '', desc: f.desc || '' }));
else if (f.type === 'infoDyn') this.extInfo(id, f.extDyn).forEach((x) => { if (x.header) out.push(row({ isHeader: true, label: String(x.header) })); else if (x.bar) { const pct = Math.max(0, Math.min(100, Number(x.bar.pct) || 0)); out.push(row({ isRow: false, isBar: true, label: String(x.label || ''), pctTxt: pct.toFixed(1).replace('.', ',') + ' %', barW: pct.toFixed(2) + '%', barSize: pct > 0 ? (10000 / pct).toFixed(1) + '% 100%' : '100% 100%', barDesc: String(x.bar.desc || '') })); } else out.push(row({ label: String(x.label || ''), desc: String(x.desc || ''), hasTag: !!x.tag, tag: String(x.tag || '') })); });
else if (f.type === 'text' || f.type === 'password' || f.type === 'number') out.push(row({ isInput: true, isPlainInput: true, label: f.label || f.key, desc: f.desc || '', inputType: f.type === 'password' ? 'password' : f.type === 'number' ? 'number' : 'text', placeholder: f.placeholder || '', value: cur == null ? '' : String(cur), set: (ev) => put(ev.target.value) }));
else if (f.type === 'toggle') { const on = !!cur; out.push(row({ isToggle: true, label: f.label || f.key, desc: f.desc || '', ariaOn: on ? 'true' : 'false', trackBg: on ? HL : '#43356f', knobBg: '#ffffff', knobLeft: on ? '23px' : '3px', flip: () => put(!on) })); }
else if (f.type === 'select') { let O = f.extDyn ? this.extOpts(id, f.extDyn) : (f.options || []).map(String); if (f.empty) O = [f.empty].concat(O); if (cur && O.indexOf(String(cur)) < 0) O = O.concat([String(cur)]); out.push(row({ isSelect: true, label: f.label || f.key, desc: f.desc || (f.extDyn && !run ? 'Liste erscheint, sobald die Extension läuft' : ''), options: O, value: cur == null ? (O[0] || '') : String(cur), set: (ev) => put(ev.target.value === f.empty ? '' : ev.target.value) })); }
else if (f.type === 'action') { const busy = !!(this._extBusy || {})[id + '|' + f.key]; out.push(row({ isAction: true, label: f.label || f.key, desc: f.desc || '', btnLabel: busy ? 'Bitte warten …' : (f.button || 'Ausführen'), btnBg: f.primary ? accent : '#2b2152', btnBorder: f.primary ? accent : '#43356f', btnColor: '#ffffff', act: () => { if (!busy) this.extAction(id, f.key); } })); } });
out.push(row({ isHeader: true, label: 'Über diese Extension' }));
const LP = ((d.permissions || {}).local || []); out.push(row({ label: 'Version ' + (e.version || '?') + (e.author ? ' · von ' + e.author : ''), desc: (e.hosts && e.hosts.length ? 'Darf nur mit diesen Adressen sprechen: ' + e.hosts.join(', ') : 'Darf keine Internet-Verbindungen aufbauen') + '. Der Code läuft abgeschottet vom Rest von bl0kz.' }));
if (LP.length) out.push(row({ label: s.tg.extLocal === false ? '⚠ Programme auf diesem PC: gesperrt' : 'Programme auf diesem PC', desc: 'Darf mit Programmen auf diesem PC sprechen – nur über Port ' + LP.join(', ') + ' auf 127.0.0.1. ' + (s.tg.extLocal === false ? 'Gerade gesperrt unter Einstellungen › Allgemein › Extensions – so funktioniert die Extension nicht.' : 'Abschalten kannst du das für alle Extensions unter Einstellungen › Allgemein › Extensions.') }));
return out; }
exportExt(e, deckIds) {
if (e.code) { const M = (this.state.extInst || {})[e.id]; if (M) { const decks0 = (this.state.decks || []).filter((d) => deckIds.indexOf(d.id) >= 0).map((d) => JSON.parse(JSON.stringify(d))); const data0 = Object.assign({}, M, { exportedAt: new Date().toISOString(), decks: decks0 }); try { const blob = new Blob([JSON.stringify(data0, null, 2)], { type: 'application/json' }); const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = e.name.replace(/[^\w\-äöüÄÖÜß ]+/g, '').replace(/\s+/g, '-').toLowerCase() + '.bl0k'; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500); this.notify('Extension „' + e.name + '“ exportiert'); } catch (er) { this.notify('Export fehlgeschlagen: ' + er.message); } return; } }
const blocks = {}; Object.keys(this.B).filter((t) => this.B[t].cat === e.cat).forEach((t) => { const d = JSON.parse(JSON.stringify(this.B[t])); const pf = e.name + ': '; if (d.name && d.name.indexOf(pf) === 0) d.name = d.name.slice(pf.length); if (d.de && d.de.indexOf(pf) === 0) d.de = d.de.slice(pf.length); d.handler = 'builtin:' + t; blocks[t] = d; });
const decks = (this.state.decks || []).filter((d) => deckIds.indexOf(d.id) >= 0).map((d) => JSON.parse(JSON.stringify(d)));
const pr = this.activeProfile() || {}; const data = { format: 'bl0k', version: 1, exportedAt: new Date().toISOString(), extension: { id: e.id, name: e.name, cat: e.cat, desc: e.desc, color: this.catCol(e.cat), version: e.version || '1.0.0', author: pr.name || '', builtin: !!e.builtin }, permissions: { hosts: this.extHosts(e) }, code: null, blocks: blocks, decks: decks };
try { const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }); const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = e.name.replace(/[^\w\-äöüÄÖÜß ]+/g, '').replace(/\s+/g, '-').toLowerCase() + '.bl0k'; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500); this.notify('Extension „' + e.name + '“ exportiert' + (decks.length ? ' mit ' + decks.length + ' Deck' + (decks.length === 1 ? '' : 's') : '')); this.log('System', 'Extension ' + e.name + ' als .bl0k exportiert'); } catch (er) { this.notify('Export fehlgeschlagen: ' + er.message); }
}
readExtFile(f) { if (f && f.size > 32 * 1024 * 1024) { this.notify(this.wrongFile('ext', 'obs')); return; } const rd = new FileReader(); rd.onload = () => { let d; try { d = JSON.parse(rd.result); } catch (e) { this.notify(this.wrongFile('ext', this.fileWhat(rd.result))); return; } if (!d || d.format !== 'bl0k' || !d.extension || !d.extension.name) { this.notify(this.wrongFile('ext', this.fileWhat(rd.result))); return; }
this.ensureDeckIds(); const decks = (d.decks || []).map((dk, i) => { const ex = (this.state.decks || []).find((x) => dk.deckId && String(x.deckId).toLowerCase() === String(dk.deckId).toLowerCase()); return { i: i, name: dk.name, deckId: dk.deckId || '', exists: !!ex, overwrite: true, buttons: (dk.slots || []).filter(Boolean).length, locked: (dk.slots || []).filter((b) => b && b.lock).length }; });
this.setState({ extImport: { data: d, decks: decks } }); }; rd.readAsText(f); }
installExt() { const X = this.state.extImport; if (!X) return; const d = X.data; const E = d.extension; const id = String(E.id || E.name).toLowerCase().replace(/[^a-z0-9]+/g, '') || 'ext' + this.uid++;
if (d.code) { if (typeof d.code !== 'string' || !d.blocks) { this.notify('Diese Extension-Datei ist beschädigt'); return; } this.extStop(id); this._extOpts = {}; }
let e = this.EXTS.find((x) => x.id === id); const isNew = !e || !!(this.state.extRemoved || {})[id]; if (d.code) e = this.extReg(d); if (!e) { e = { id: id, key: 'ext_' + id, name: E.name, cat: E.cat || E.name, builtin: false, tag: 'Extension', desc: E.desc || '', hosts: (d.permissions || {}).hosts || [], version: E.version }; this.EXTS.push(e); } else { e.version = E.version || e.version; }
if (Object.keys(d.blocks || {}).length && !this.CATS.find((c) => c.name === e.cat)) this.CATS.push({ name: e.cat, color: E.color || '#b3a8ff', bg: this.tint(E.color || '#b3a8ff', 0.13), ext: 'Extension' });
let missing = 0; if (!d.code) Object.keys(d.blocks || {}).forEach((t) => { const bd = d.blocks[t]; const h = String(bd.handler || ''); const known = h.indexOf('builtin:') === 0 && !!this.B[h.slice(8)]; if (this.B[t] && !isNew) return; if (!known) missing++; const nd = Object.assign({}, bd, { cat: e.cat, nyi: !known || bd.nyi }); delete nd.handler; if (!e.builtin) { const pf = e.name + ': '; if (nd.name.indexOf(pf) !== 0) nd.name = pf + nd.name; if (nd.de && nd.de.indexOf(pf) !== 0) nd.de = pf + nd.de; } this.B[t] = nd; });
const reid = (b) => { const nb = JSON.parse(JSON.stringify(b)); nb.id = 'b' + (this.uid++); return nb; };
let added = 0, replaced = 0;
if (d.code && d.replaces) { const nR = this.extReplaceTypes(d.replaces, true); if (nR) this.log('System', e.name + ': ' + nR + ' vorhandene Blöcke übernommen'); }
if (d.code) { const LV = this.extLegacyVals(id, d); Object.keys(LV).forEach((k) => this.extPut(id, k, LV[k].v, LV[k].secret)); }
this.setState((st) => { let decks = (st.decks || []).slice(); X.decks.forEach((m) => { const src = d.decks[m.i]; if (!src) return; const nd = Object.assign({}, src, { slots: (src.slots || []).map((b) => (b ? reid(b) : null)) }); const ix = decks.findIndex((x) => m.deckId && String(x.deckId).toLowerCase() === String(m.deckId).toLowerCase()); if (ix >= 0) { if (!m.overwrite) return; nd.id = decks[ix].id; decks[ix] = nd; replaced++; } else { nd.id = 'd' + (this.uid++); if (!nd.deckId) nd.deckId = null; decks.push(nd); added++; } });
const er = Object.assign({}, st.extRemoved || {}); delete er[id]; return { decks: decks, extRemoved: er, extInst: d.code ? Object.assign({}, st.extInst, { [id]: this.extManifest(d) }) : st.extInst, extImport: null, tg: Object.assign({}, st.tg, { [e.key]: true }), view: 'extensions', extId: id }; });
setTimeout(() => this.ensureDeckIds(), 0);
this.notify('Extension „' + e.name + '“ ' + (isNew ? 'installiert' : 'aktualisiert') + (added + replaced ? ' · ' + (added ? added + ' Deck' + (added === 1 ? '' : 's') + ' neu' : '') + (added && replaced ? ', ' : '') + (replaced ? replaced + ' überschrieben' : '') : ''));
this.log('System', 'Extension ' + e.name + ' ' + (isNew ? 'installiert' : 'aktualisiert') + (missing ? ' · ' + missing + ' Blöcke ohne Funktion in dieser bl0kz-Version' : '')); }
tryImportBtn(text, deckId, i, quiet) {
let d; try { d = JSON.parse(String(text || '').trim()); } catch (e) { if (!quiet) this.setState((st) => ({ jsonDlg: Object.assign({}, st.jsonDlg, { err: 'Das ist kein gültiges JSON' }) })); return false; }
if (d && d.command_list) { if (!quiet) this.setState((st) => ({ jsonDlg: Object.assign({}, st.jsonDlg, { err: 'Das ist ein SAMMI-Button – den SAMMI-Import gibt es noch nicht' }) })); else this.notify('Das ist ein SAMMI-Button – den SAMMI-Import gibt es noch nicht'); return quiet ? false : false; }
const src = d && d.format === 'bl0kz-button' ? d.button : d; if (!src || !Array.isArray(src.blocks)) { if (!quiet) this.setState((st) => ({ jsonDlg: Object.assign({}, st.jsonDlg, { err: 'In diesem JSON steckt kein bl0kz-Button' }) })); return false; }
const deck = (this.state.decks || []).find((x) => x.id === deckId); if (!deck) return false;
const cov = {}; (deck.slots || []).forEach((x, j) => { if (!x) return; const c0 = j % deck.cols, r0 = Math.floor(j / deck.cols); for (let r = 0; r < (x.h || 1); r++) for (let c = 0; c < (x.w || 1); c++) cov[(r0 + r) * deck.cols + c0 + c] = 1; });
const c0 = i % deck.cols, r0 = Math.floor(i / deck.cols); let w = src.w || 1, h = src.h || 1; let fits = c0 + w <= deck.cols && r0 + h <= deck.rows; for (let r = 0; fits && r < h; r++) for (let c = 0; c < w; c++) if (cov[(r0 + r) * deck.cols + c0 + c]) { fits = false; break; } if (!fits) { w = 1; h = 1; }
const nb = JSON.parse(JSON.stringify(src)); nb.id = 'b' + (this.uid++); nb.w = w; nb.h = h; nb.triggers = (nb.triggers || []).map((t) => Object.assign({}, t, { id: 't' + (this.uid++) })); nb.opts = Object.assign({}, nb.opts || {}); const taken = (this.state.decks || []).some((dk) => (dk.slots || []).some((x) => x && String((x.opts || {}).btnId || '').toLowerCase() === String(nb.opts.btnId || '').toLowerCase())); if (!nb.opts.btnId || taken) nb.opts.btnId = 'ID' + this.nextBtnId();
this.updateDeck(deck.id, (dd) => { const a = dd.slots.slice(); a[i] = nb; return Object.assign({}, dd, { slots: a }); });
this.setState({ jsonDlg: null, emptyMenu: null }); this.notify('„' + (nb.label || 'Button') + '“ eingefügt' + (fits ? '' : ' (als 1 × 1, weil der Platz nicht reicht)') + (taken ? ' · neue Button-ID ' + nb.opts.btnId : '')); this.log('Deck', 'Button „' + (nb.label || 'Button') + '“ aus JSON eingefügt'); return true; }
audioOutOpts() { return ['Standard (Einstellungen)'].concat(((this.state.audioDevs || {}).out || []).map((d) => d.label)); }
async scanAudio(quiet) {
const md = typeof navigator !== 'undefined' && navigator.mediaDevices; if (!md || !md.enumerateDevices) { if (quiet) return; this.notify('Audiogeräte lassen sich hier nicht auslesen – das macht die echte App'); return; }
try { try { const st = await md.getUserMedia({ audio: true }); st.getTracks().forEach((t) => t.stop()); } catch (e) { /* ohne Mikrofon-Freigabe gibt es nur Geräte ohne Namen */ }
const all = await md.enumerateDevices(); const pick = (k) => all.filter((d) => d.kind === k && d.deviceId !== 'default' && d.deviceId !== 'communications').map((d, i) => ({ id: d.deviceId, label: d.label || ((k === 'audiooutput' ? 'Ausgabegerät ' : 'Mikrofon ') + (i + 1)) }));
const out = pick('audiooutput'), inp = pick('audioinput'); this.setState({ audioDevs: { out: out, inp: inp } }); if (quiet) this.dbg('System', 'Audiogeräte gesucht: ' + out.length + ' Ausgabe, ' + inp.length + ' Eingabe'); else this.notify(out.length + ' Ausgabe- und ' + inp.length + ' Eingabegeräte gefunden'); }
catch (e) { if (quiet) return; this.notify('Geräte konnten nicht gelesen werden: ' + e.message); }
}
async testTone() {
const AC = typeof window !== 'undefined' && (window.AudioContext || window.webkitAudioContext); if (!AC) { this.notify('Testton geht hier nicht'); return; }
const ctx = new AC(); const name = this.state.val.audioOut; const dev = ((this.state.audioDevs || {}).out || []).find((d) => d.label === name);
if (dev && ctx.setSinkId) { try { await ctx.setSinkId(dev.id); } catch (e) { this.notify('Gerät nicht erreichbar, Ton kommt über den Systemstandard'); } }
const o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.value = 660; g.gain.value = Math.max(0, Math.min(1, (parseFloat(this.state.val.soundVol) || 80) / 100)) * 0.25; o.connect(g); g.connect(ctx.destination); o.start(); g.gain.setTargetAtTime(0, ctx.currentTime + 0.25, 0.05); o.stop(ctx.currentTime + 0.45); setTimeout(() => ctx.close(), 800);
this.notify('Testton auf ' + (dev ? dev.label : 'Systemstandard'));
}
searchResults(qo) {
const q = (qo !== undefined ? qo : ((this.state.search && this.state.search.q) || '')).trim().toLowerCase();
const KW = { 'csv.get': 'csv tabelle zelle lesen punkte', 'csv.set': 'csv tabelle zelle schreiben punkte', 'csv.create': 'csv tabelle anlegen', 'btn.trigger': 'button auslösen starten trigger id', 'btn.modify': 'button farbe text ändern aussehen', 'btn.stop': 'stop stoppen abbrechen button', 'btn.block': 'sperren blockieren', 'btn.overtime': 'cooldown abklingzeit sperre', 'sys.http': 'http request api web fetch anfrage internet', 'sys.clipSet': 'zwischenablage clipboard kopieren', 'sys.clipGet': 'zwischenablage clipboard einfügen', 'sys.openUrl': 'url link öffnen browser', 'sys.comment': 'kommentar notiz', 'sys.alert': 'meldung hinweis', 'sys.popup': 'popup fenster meldung', 'file.append': 'datei schreiben log text', 'file.readLine': 'datei lesen zeile', 'file.randLine': 'datei zufall zeile', 'ini.saveNum': 'ini speichern punkte zahl', 'ini.load': 'ini laden lesen punkte', 'ini.leader': 'rangliste leaderboard punkte top', 'kb.press': 'taste tastatur hotkey drücken', 'core.trigPull': 'trigger daten wert user name nachricht', 'core.wildcard': 'wildcard platzhalter stern', 'core.extTrig': 'extension trigger auslösen daten', 'data.sanitize': 'sanitizer sanitiser bereinigen säubern entfernen emoji emojis cheer cheers bits leerzeichen zahlen buchstaben sonderzeichen links url filter tts clean', 'data.script': 'script skript code javascript js programmieren execute c# csharp cph eigener code', 'core.waitFor': 'warten wait timer pause delay motion animation medien media sound video variable timeout', 'core.switch': 'switch case fall verzweigung', 'core.repeat': 'repeat schleife loop wiederholen', 'core.reenable': 'reenable schleife loop wiederholen pause', 'core.while': 'while schleife solange loop', 'core.try': 'try fehler catch', 'core.break': 'break abbrechen schleife', 'core.continue': 'continue weiter schleife', 'core.exit': 'exit beenden stopp abbrechen', 'core.askChoice': 'popup frage ja nein dialog', 'core.askInput': 'popup eingabe dialog', 'core.askDialog': 'popup auswahl dialog', 'num.random': 'zufall random würfel', 'arr.random': 'zufall random liste', 'dt.now': 'datum uhrzeit zeit jetzt time date', 'str.split': 'split teilen liste', 'data.parse': 'json parse', 'obj.jsonGet': 'json pfad api', 'core.group': 'gruppe ordner kategorie gruppieren', 'obs.scene': 'scene szene', 'obs.source': 'source quelle sichtbar overlay kamera', 'obs.filter': 'filter effekt graustufen', 'core.wait': 'warten pause delay timer', 'core.local': 'lokale variable local set setzen rechnen operator', 'core.if': 'if statement wenn dann sonst else bedingung vergleich', 'core.var': 'variable zähler counter', 'media.sound': 'sound audio musik mp3', 'twitch.chat': 'chat nachricht message', 'twitch.clip': 'clip', 'cmd.run': 'command befehl chat id', 'info.get': 'titel game kategorie uptime zuschauer info stream' };
return Object.keys(this.B).filter((t) => { const d = this.B[t]; if (d.hidden) return false; return !q || (d.name + ' ' + d.cat + ' ' + (d.sub || '') + ' ' + (d.en || '') + ' ' + (d.de || '') + ' ' + (KW[t] || (this.B[t] && this.B[t].kw) || '')).toLowerCase().indexOf(q) >= 0; });
}
recordHist(bid) {
if (this.histLock || !this.state.editorOpen || bid !== this.state.btnId) return;
const b = this.deck().slots.find((x) => x && x.id === bid); if (!b) return;
const H = this.H || (this.H = { past: [], future: [], last: 0 });
const now = Date.now();
if (now - H.last > 400) { H.past.push(JSON.stringify(b)); if (H.past.length > 100) H.past.shift(); }
H.last = now; H.future = [];
this.setState({ histN: H.past.length, futN: 0 });
}
histStep(dir) {
const H = this.H; const bid = this.state.btnId; if (!H || !bid) return;
const src = dir < 0 ? H.past : H.future, dst = dir < 0 ? H.future : H.past;
if (!src.length) return;
const b = this.deck().slots.find((x) => x && x.id === bid); if (!b) return;
dst.push(JSON.stringify(b)); const snap = JSON.parse(src.pop());
this.histLock = true; this.updateBtnById(bid, () => snap); this.histLock = false;
H.last = 0;
this.setState({ histN: H.past.length, futN: H.future.length });
}
moveStep(id, dir) {
this.setBlocks((arr) => {
const idx = arr.findIndex((x) => x.id === id); if (idx < 0) return arr;
const k = arr[idx];
const byId = {}; arr.forEach((x) => { byId[x.id] = x; });
const hidden = (x) => { let p = x.parent; while (p && byId[p]) { if (byId[p].collapsed) return true; p = byId[p].parent; } return false; };
const isC = (x) => !!this.B[x.type].group;
let t = null;
if (dir < 0) {
let j = idx - 1; while (j >= 0 && hidden(arr[j])) j--;
if (j < 0) return arr;
const prev = arr[j];
if (prev.id === k.parent) t = { index: j, parent: prev.parent || null, branch: prev.branch };
else if (isC(prev) && !prev.collapsed && this.segEnd(arr, j) === idx) t = { index: idx, parent: prev.id, branch: this.B[prev.type].branches ? 'else' : undefined };
else if (prev.parent === k.parent || (isC(prev) && prev.collapsed && prev.parent === k.parent)) t = { index: j, parent: k.parent || null, branch: prev.branch };
else { let sib = prev; while (sib.parent && sib.parent !== k.parent && byId[sib.parent]) sib = byId[sib.parent]; const inner = byId[prev.parent]; t = inner && !inner.collapsed ? { index: idx, parent: prev.parent, branch: prev.branch } : { index: arr.indexOf(sib), parent: k.parent || null, branch: sib.branch }; }
} else {
const e = this.segEnd(arr, idx);
const next = arr[e];
const P = k.parent ? byId[k.parent] : null;
if (!next || next.parent !== k.parent) { if (!P) return arr; const pe = this.segEnd(arr, arr.indexOf(P)); t = { index: pe, parent: P.parent || null, branch: P.branch }; }
else if (isC(next) && !next.collapsed) t = { index: e + 1, parent: next.id, branch: this.B[next.type].branches ? 'then' : undefined };
else t = { index: this.segEnd(arr, e), parent: k.parent || null, branch: next.branch };
}
return this.moveSeg(arr, id, t);
});
this.flashIds([id]);
}
flashCmd(id) { setTimeout(() => { this.setState({ cmdFlash: [id] }); clearTimeout(this.cft); this.cft = setTimeout(() => this.setState({ cmdFlash: [] }), 1500); }, 0); }
flashIds(ids) {
setTimeout(() => { this.setState({ flash: ids }); clearTimeout(this.flt); this.flt = setTimeout(() => this.setState({ flash: [] }), 1500); }, 0);
}
pickSearch(type) {
const sr = this.state.search;
if (sr && sr.replaceId) {
let bad = false;
this.setBlocks((arr) => { const i = arr.findIndex((x) => x.id === sr.replaceId); if (i < 0) return arr; const old = arr[i]; const nb = Object.assign(this.mk(type), { parent: old.parent, delay: old.delay, active: old.active, color: old.color, title: this.B[type].group ? 'Neue Kategorie' : old.title }); const a = arr.slice(); a[i] = nb; return a; });
this.setState({ search: null });
if (bad) this.notify('Eine Kategorie kann nicht in einer Kategorie liegen');
return;
}
const t = this.state.search ? this.state.search.t : { index: 0, parent: null };
this.setBlocks((arr) => this.insertSeg(arr, [this.mk(type)], Object.assign({}, t)));
this.setState({ search: null });
}
idCheck() { let mx = 0; let dup = false; const scan = (id) => { const m = /(\d+)$/.exec(String(id || '')); if (m) mx = Math.max(mx, +m[1]); };
(this.state.decks || []).forEach((d) => { scan(d.id); (d.slots || []).forEach((b) => { if (!b) return; scan(b.id); const seen = {}; (b.blocks || []).forEach((x) => { scan(x.id); if (seen[x.id]) dup = true; seen[x.id] = 1; }); (b.triggers || []).forEach((t) => scan(t.id)); }); });
(this.state.cmdGroups || []).forEach((g) => { scan(g.id); (g.cmds || []).forEach((c) => { scan(c.id); (c.blocks || []).forEach((x) => scan(x.id)); }); });
if (this.uid <= mx) this.uid = mx + 1;
if (dup && !this._dupFixing) { this._dupFixing = true; setTimeout(() => { this._dupFixing = false; this.fixDupIds(); }, 0); } }
fixDupIds() { let n = 0; this.setState((st) => ({ decks: st.decks.map((d) => Object.assign({}, d, { slots: (d.slots || []).map((b) => { if (!b || !b.blocks) return b; const seen = {}; const remap = {}; let changed = false; const nb = b.blocks.map((x) => { let y = x; if (remap[x.parent]) y = Object.assign({}, y, { parent: remap[x.parent] }); if (seen[x.id]) { const nid = 'k' + (this.uid++); remap[x.id] = nid; y = Object.assign({}, y, { id: nid }); changed = true; n++; } else { seen[x.id] = 1; if (remap[x.id]) delete remap[x.id]; } if (y !== x) changed = true; return y; }); return changed ? Object.assign({}, b, { blocks: nb }) : b; }) })) }), () => { if (n) this.log('System', n + ' doppelte Block-IDs repariert (entstanden durch neue Blöcke nach dem Profil-Import)'); }); }
renderVals() {
const s = this.state;
if (!this._boot) { this._boot = true; setTimeout(() => this.bootConnect(), 600); }
if (!this._extBooted) { this._extBooted = true; this.extBoot(); this.uiKeys(); } this.extTick(); this.blkMissing(s);
if (!this._updAuto && typeof window !== 'undefined' && window.BL0KZ_BUILD) { this._updAuto = true; setTimeout(() => this.updCheck(false), 5000); this._updIv = setInterval(() => this.updCheck(false), 6 * 3600 * 1000); }
if (this._twActPid !== s.activePid) { this._twActPid = s.activePid; const P = s.activePid; setTimeout(() => this.twActivate(P), 0); }
if (this._uidDecks !== s.decks) { this._uidDecks = s.decks; this.idCheck(); }
if (!this.trigTick && typeof setInterval !== 'undefined' && !(typeof process !== 'undefined' && process.env && process.env.NOTICK)) this.trigTick = setInterval(() => this.tickTimers(), 1000);
if (this.popWin) { clearTimeout(this.popWT); this.popWT = setTimeout(() => this.popWinRender(), 0); }
if (!this.hMig && s.handleColor === '#ff0082') { this.hMig = true; setTimeout(() => this.setState({ handleColor: '#ffffff', handleColorHex: null }), 0); }
if (!this.colMig && s.hlColor === '#e4ff00' && s.hoverColor === '#ff0082') { this.colMig = true; setTimeout(() => this.setState({ hlColor: '#ff0082', hoverColor: '#e4ff00', qiColor: '#ffffff', hlColorHex: null, hoverColorHex: null, qiColorHex: null }), 0); }
const HL = this.hl();
const accent = this.props.accent ?? '#7c6cff';
const dg = this.drag;
const over = s.over;
const deck = this.deck();
const decks = s.decks.map((d, i) => {
const active = d.id === deck.id && s.view === 'decks';
const on = d.active !== false;
return {
name: d.name, emoji: d.emoji, image: d.image, cols: d.cols,
isEmoji: d.iconType === 'emoji', isPreview: d.iconType === 'preview', isImage: d.iconType === 'image',
countLabel: on ? d.slots.filter(Boolean).length + ' Buttons · ' + d.cols + '×' + d.rows : 'Deaktiviert',
subColor: on ? '#a49fcf' : '#ff8fa6',
cells: this.cellsOf(d), rows: d.rows,
bg: active ? '#221d48' : 'transparent',
onCls: active ? 'on' : '', border: active ? 'var(--hl,#ff0082)' : 'transparent',
z: s.menuId === d.id ? '25' : 'auto',
dim: on ? '1' : '0.5', filter: on ? 'none' : 'grayscale(.8)',
dot: on ? '#e4ff00' : '#ff3b5c', glow: on ? 'rgba(228,255,0,.7)' : 'rgba(255,59,92,.85)', indCls: on ? '' : 'off',
ariaActive: on ? 'true' : 'false', activeTitle: on ? 'Aktiv – klicken zum Deaktivieren' : 'Deaktiviert – klicken zum Aktivieren',
toggleActive: () => { this.updateDeck(d.id, (x) => Object.assign({}, x, { active: x.active === false })); this.log('Deck', 'Deck „' + d.name + '“ ' + (on ? 'deaktiviert' : 'aktiviert')); },
lineColor: over && over.kind === 'deck' && over.index === i ? accent : 'transparent',
menuOpen: s.menuId === d.id, dotsOpacity: s.menuId === d.id ? '1' : '',
select: () => { if (d.id === s.deckId && s.view === 'decks' && !s.editorOpen) return; this.guard(() => this.setState({ deckId: d.id, btnId: null, runId: null, litIds: {}, editorOpen: false, shrinkBlocked: false, view: 'decks' }), d.id === s.deckId); },
openSettings: () => this.openDeckSettings(d),
selKey: 'deck:' + d.id, toggleMenu: () => this.setState({ menuId: s.menuId === d.id ? null : d.id, plusMenu: false, profileMenu: false, btnMenu: null }),
duplicate: () => this.dupDeck(d),
exportDeck: () => this.pkOpenExport(d.id),
askDelete: () => this.setState({ menuId: null, confirm: { kind: 'deck', id: d.id } }),
dragStart: this.start('deck', { index: i }),
dragOver: (e) => { if (!this.drag || this.drag.kind !== 'deck') return; e.preventDefault(); e.stopPropagation(); this.setOver('deck', this.half(e) ? i + 1 : i); },
drop: (e) => { e.preventDefault(); e.stopPropagation(); this.dropDeck(over ? over.index : i); }
};
});
const bgOf = (b) => this.btnBg(b);
const runB = {}; const runE = {}; s.activeRuns.forEach((x) => { if (x.kind === 'button') { runB[x.bid] = true; runE[x.bid] = x; } });
const occ = this.occOf(deck.slots, deck.cols, deck.rows);
const slots = deck.slots.map((b, i) => {
if (!b && occ[i] >= 0) return null;
const gc = (i % deck.cols + 1) + ' / span ' + (b ? (b.w || 1) : 1), gr = (Math.floor(i / deck.cols) + 1) + ' / span ' + (b ? (b.h || 1) : 1);
const ci = i % deck.cols, ri = Math.floor(i / deck.cols);
const orc = over && over.kind === 'slot' ? over.rect : null;
const inRect = (c, r, w, h) => !!orc && c < orc.c + orc.w && c + w > orc.c && r < orc.r + orc.h && r + h > orc.r;
const isOver = !!orc && (b ? (!dg || dg.index !== i) && inRect(ci, ri, b.w || 1, b.h || 1) : inRect(ci, ri, 1, 1));
const dragOver = undefined;
const drop = undefined;
if (!b) return {
has: false, empty: true, gc: gc, gr: gr, dragOver: dragOver, drop: drop,
border: isOver ? 'var(--hl,#ff0082)' : '#35295f', emptyBg: isOver ? 'rgba(124,108,255,.12)' : 'transparent', noCreate: s.rzMode ? 'true' : 'false', createOp: s.rzMode && !isOver ? '.35' : '1', createCur: s.rzMode ? 'default' : 'pointer',
emOpen: s.emptyMenu === deck.id + ':' + i, emAria: s.emptyMenu === deck.id + ':' + i ? 'true' : 'false', emZ: s.emptyMenu === deck.id + ':' + i ? '40' : 'auto',
emptyClick: () => { if (this.state.rzMode) return; const k = deck.id + ':' + i; this.setState({ emptyMenu: this.state.emptyMenu === k ? null : k, btnMenu: null }); },
createKnob: () => { if (this.state.rzMode) return; this.setState({ emptyMenu: null }); const nb = this.newBtn('Regler', '#2b2152', []); nb.opts.btnId = 'ID' + this.nextBtnId(); nb.kind = 'knob'; nb.knob = Object.assign({}, this.KNOB_DEF, { ring: this.C[i % 6] }); this.updateDeck(deck.id, (d) => { const a = d.slots.slice(); a[i] = nb; return Object.assign({}, d, { slots: a }); }); { const base = this.deckBase(deck); if (base.slots && i < base.slots.length && !base.slots[i]) { base.slots[i] = nb; this.savedD[deck.id] = JSON.stringify(base); } } this.openBm(nb, 'options'); this.log('Deck', 'Drehregler erstellt'); },
pasteJson: async () => { this.setState({ emptyMenu: null }); let t = ''; try { t = await navigator.clipboard.readText(); } catch (x) { t = ''; } if (t && this.tryImportBtn(t, deck.id, i, true)) return; this.setState({ jsonDlg: { mode: 'paste', text: '', deckId: deck.id, i: i, err: '' } }); },
create: () => {
if (this.state.rzMode) return; this.setState({ emptyMenu: null });
const nb = this.newBtn('Neuer Button', this.C[i % 6], []); nb.opts.btnId = 'ID' + this.nextBtnId();
this.updateDeck(deck.id, (d) => { const a = d.slots.slice(); a[i] = nb; return Object.assign({}, d, { slots: a }); });
{ const base = this.deckBase(deck); if (base.slots && i < base.slots.length && !base.slots[i]) { base.slots[i] = nb; this.savedD[deck.id] = JSON.stringify(base); } }
this.H = { past: [], future: [], last: 0 }; this.setState({ btnId: nb.id, editorOpen: true, sel: [], editSnap: JSON.stringify(nb), histN: 0, futN: 0 });
}
};
const sel = b.id === s.btnId;
const on = b.active !== false;
return {
has: true, empty: false, gc: gc, gr: gr, label: b.label, color: b.color, bgImage: bgOf(b),
wrapCls: (s.btnMenu === b.id ? 'menuopen ' : '') + (s.rzMode === b.id ? 'rzmode ' : '') + (s.lpId === b.id ? 'lpress' : ''),
dragOk: 'true', inRz: s.rzMode === b.id, notRz: s.rzMode !== b.id,
pressStart: (e) => { if (this.isLocked(b) || s.rzMode === b.id || e.button !== 0 || (e.target.closest && e.target.closest('.tdots,.tind,.menu,.rzh,.rzok'))) return; clearTimeout(this.lpT); clearTimeout(this.lpShowT); this.lpShowT = setTimeout(() => this.setState({ lpId: b.id }), 220); this.lpT = setTimeout(() => { this.rzAt = Date.now(); this.setState({ rzMode: b.id, lpId: null, btnMenu: null }); }, 1300); },
pressEnd: () => { clearTimeout(this.lpT); clearTimeout(this.lpShowT); if (this.state.lpId) this.setState({ lpId: null }); },
rzPos: (() => { if (!s.rzMode) this._rzKey = null; const w = b.w || 1, h = b.h || 1; const cy = ri + h / 2; const key = b.id + ':' + i + ':' + w + 'x' + h + ':' + deck.cols + 'x' + deck.rows; if (s.rzMode === b.id && this._rzKey !== key) { this._rzKey = key; setTimeout(() => this.rzPlace(key), 30); } const o = s.rzOff && s.rzOff.key === key ? s.rzOff : null; if (o) return 'left:' + o.left + 'px;top:' + o.top + 'px'; return 'left:0;' + (cy > deck.rows / 2 ? 'bottom:calc(100% + 10px)' : 'top:calc(100% + 10px)'); })(),
rzOp: s.rzOff && s.rzOff.key === this._rzKey && s.rzMode === b.id ? '1' : '0',
applySize: (e) => { if (e) e.stopPropagation(); this.rzAt = Date.now(); this.setState({ rzMode: null }); }, stopDbl: (e) => { if (e) e.stopPropagation(); },
rzTop: Math.floor(i / deck.cols) === 0 ? 'calc(' + (Math.max(deck.cols, deck.rows) >= 12 ? '4px' : '8px') + ' + 30px)' : 'auto', rzBottom: Math.floor(i / deck.cols) === 0 ? 'auto' : 'calc(100% + 10px)',
rzColors: this.PAL.map((c) => ({ color: c, border: b.color === c ? '#ffffff' : 'transparent', pick: (e) => { if (e) e.stopPropagation(); this.updateBtnById(b.id, (x) => Object.assign({}, x, { color: c })); } })),
rzName: (e) => { const v = e.target.value; this.updateBtnById(b.id, (x) => Object.assign({}, x, { label: v })); }, rzNameKey: (e) => { e.stopPropagation(); if (e.key === 'Enter' && e.target.blur) e.target.blur(); },
rzCustom: (e) => { const v = e.target.value; this.updateBtnById(b.id, (x) => Object.assign({}, x, { color: v })); }, rzCustomBorder: this.PAL.indexOf(b.color) < 0 ? '#ffffff' : 'transparent',
rzR: this.startBtnResize(b.id, 'r'), rzL: this.startBtnResize(b.id, 'l'), rzB: this.startBtnResize(b.id, 'b'), rzT: this.startBtnResize(b.id, 't'), rzBR: this.startBtnResize(b.id, 'rb'),
hasEmoji: b.iconType === 'emoji', emoji: b.emoji, hasIconImg: b.iconType === 'image' && !!b.iconImage, iconImage: b.iconImage,
countLabel: b.blocks.filter((x) => !this.B[x.type].group).length + ' Blöcke' + (b.triggers.length ? ' · ' + b.triggers.length + ' Trigger' : ''),
onCls: sel && !isOver ? 'on' : '', border: (s.gridBlocked || []).indexOf(b.id) >= 0 ? '#ff3b5c' : isOver ? '#ffffff' : (sel ? 'var(--hl,#ff0082)' : 'transparent'),
shadow: (s.gridBlocked || []).indexOf(b.id) >= 0 ? '0 0 0 2px #ff3b5c, 0 0 30px 6px rgba(255,59,92,.85)' : (sel ? '0 10px 24px rgba(0,0,0,.35)' : '0 6px 16px rgba(0,0,0,.3)'),
fireAnim: 'none', ...this.ringOf((s.rings || {})[b.id]),
opacity: dg && dg.kind === 'button' && dg.index === i ? '0.45' : (on ? '1' : '0.5'),
filter: (s.gridBlocked && s.gridBlocked.indexOf(b.id) < 0) || (s.rzMode && s.rzMode !== b.id) ? 'brightness(.4)' + (on ? '' : ' grayscale(.75)') : (on ? 'none' : 'grayscale(.75)'),
z: s.rzMode === b.id ? '30' : s.btnMenu === b.id ? '25' : 'auto',
ariaActive: on ? 'true' : 'false', activeLabel: on ? 'Aktiv – klicken zum Deaktivieren' : 'Deaktiviert – klicken zum Aktivieren', dot: on ? '#e4ff00' : '#ff3b5c', dotGlow: on ? 'rgba(228,255,0,.6)' : 'rgba(255,59,92,.85)',
showName: this.btnShowName(b), tshadow: this.btnShadow(b), iconSz: this.btnIconEm(b, 1), emojiSz: this.btnIconEm(b, 0), fontSize: b.fontSize ? 'min(' + b.fontSize + 'px, 30cqmin)' : 'clamp(9px, 13cqmin, 34px)',
...this.knobProps(b, s.rzMode === b.id),
mL: (i % deck.cols) < 2 ? '6px' : 'auto', mR: (i % deck.cols) < 2 ? 'auto' : '6px',
toggleActive: () => { this.updateBtnById(b.id, (x) => Object.assign({}, x, { active: x.active === false })); this.log('Button', 'Button „' + b.label + '“ ' + (on ? 'deaktiviert' : 'aktiviert')); },
menuOpen: s.btnMenu === b.id,
selKey: 'button:' + b.id, toggleMenu: () => this.setState({ btnMenu: s.btnMenu === b.id ? null : b.id, menuId: null, plusMenu: false, profileMenu: false }),
openTrigger: () => this.lockGate(b, () => this.openBm(b, 'trigger')),
simulate: () => { this.setState({ btnMenu: null }); const t = b.triggers[0]; const src = t ? this.TRIG[t.type].cat + ' · ' + this.TRIG[t.type].name + (t.values.reward ? ' „' + t.values.reward + '“' : '') + (t.values.cmd ? ' ' + t.values.cmd : '') : 'manuell'; this.log(t ? this.TRIG[t.type].cat === 'Twitch' ? 'Twitch' : 'System' : 'System', 'Trigger empfangen: ' + src); this.run(b.id, src); },
openOptions: () => this.lockGate(b, () => this.openBm(b, 'options')),
openLook: () => this.lockGate(b, () => this.openBm(b, 'look')),
copyBtn: () => this.lockGate(b, () => {
const free = deck.slots.findIndex((x, j) => !x && occ[j] < 0);
this.setState({ btnMenu: null });
if (free < 0) { this.notify('Kein freies Feld – erweitere das Raster für die Kopie'); return; }
const nb = Object.assign({}, b, { w: 1, h: 1, id: 'b' + (this.uid++), label: b.label + ' (Kopie)', blocks: this.cloneSeg(b.blocks), triggers: b.triggers.map((t) => Object.assign({}, t, { id: 't' + (this.uid++) })), opts: Object.assign({}, b.opts, { btnId: 'ID' + this.nextBtnId() }) });
this.updateDeck(deck.id, (d) => { const a = d.slots.slice(); a[free] = nb; return Object.assign({}, d, { slots: a }); });
this.notify('„' + b.label + '“ kopiert');
}),
exportBtn: () => this.lockGate(b, () => { this.setState({ btnMenu: null }); const t = JSON.stringify({ format: 'bl0kz-button', version: 1, button: b }, null, 2); let ok = true; try { navigator.clipboard.writeText(t).catch(() => { this.setState({ jsonDlg: { mode: 'copy', text: t, name: b.label } }); }); } catch (x) { ok = false; } if (!ok) this.setState({ jsonDlg: { mode: 'copy', text: t, name: b.label } }); else this.notify('„' + b.label + '“ als JSON in die Zwischenablage kopiert'); }),
askDelete: () => this.lockGate(b, () => this.setState({ btnMenu: null, confirm: { kind: 'button', id: b.id } })),
select: () => this.setState({ btnId: b.id, runId: null, litIds: {} }),
open: () => { if (this.state.rzMode || Date.now() - (this.rzAt || 0) < 900) return; this.lockGate(b, () => { this.H = { past: [], future: [], last: 0 }; this.setState({ btnId: b.id, runId: null, litIds: {}, editorOpen: true, sel: [], edFilter: [], efOpen: false, editSnap: JSON.stringify(b), histN: 0, futN: 0 }); }); },
locked: this.isLocked(b), lockOpen: !!(b.lock && b.lock.hash) && !this.isLocked(b), lockTitle: this.isLocked(b) ? 'Gesperrt – klicken oder doppelklicken und Passwort eingeben' : 'Entsperrt – klicken zum Wieder-Sperren', lockClick: (e) => { if (e) e.stopPropagation(); if (this.isLocked(b)) this.lockGate(b, null); else this.setState((st) => { const u = Object.assign({}, st.unlocked || {}); delete u[b.id]; return { unlocked: u }; }); },
dragStart: (e) => { clearTimeout(this.lpT); clearTimeout(this.lpShowT); if (this.state.lpId) this.setState({ lpId: null }); this.start('button', { index: i })(e); if (!this.drag) return; const R = e.currentTarget.getBoundingClientRect(); const g = this.gridGeom(); if (g) this.drag.grab = { dx: Math.max(0, Math.min((b.w || 1) - 1, Math.floor((e.clientX - R.left) / (g.cw + g.gap)))), dy: Math.max(0, Math.min((b.h || 1) - 1, Math.floor((e.clientY - R.top) / (g.ch + g.gap)))) }; },
dragOver: dragOver, drop: drop
};
}).filter(Boolean);
const btn = deck.slots.find((b) => b && b.id === s.btnId);
let bcol = /^#[0-9a-f]{6}$/i.test((btn && btn.color) || '') ? btn.color : '#6d4aff';
const mixH = (a, b, t) => { const p = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)); const A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, '0')).join(''); };
{ const L = [1, 3, 5].map((i) => parseInt(bcol.slice(i, i + 2), 16)); if (L[0] * 0.3 + L[1] * 0.59 + L[2] * 0.11 < 45) bcol = mixH(bcol, '#8d87c0', 0.5); }
const numCol = mixH(bcol, '#ffffff', 0.35);
const arr = btn ? btn.blocks : [];
const byId = {}; arr.forEach((x) => { byId[x.id] = x; });
const ancOf = (x) => { const out = []; let p = x.parent; while (p && byId[p]) { out.unshift(byId[p]); p = byId[p].parent; } return out; };
const hiddenBy = (x) => ancOf(x).some((a) => a.collapsed);
const offBy = (x) => ancOf(x).some((a) => a.active === false);
const U = 12;
const railsOf = (gs) => { if (!gs.length) return 'transparent'; const lines = [], fills = []; gs.forEach((g, i) => { const c = this.gc(g); const tt = this.tint(c, 0.07); const x = i * U; lines.push('linear-gradient(' + c + ',' + c + ') left ' + x + 'px top 0/1px 100% no-repeat', 'linear-gradient(' + c + ',' + c + ') right ' + x + 'px top 0/1px 100% no-repeat'); fills.push('linear-gradient(' + tt + ',' + tt + ') left ' + x + 'px top 0/calc(100% - ' + (2 * x) + 'px) 100% no-repeat'); }); return lines.concat(fills).join(', '); };
const stack = [];
const libDrag = dg && (dg.kind === 'lib' || dg.kind === 'block');
const selSet = {}; s.sel.forEach((x) => { selSet[x] = true; });
const gCol = {}; arr.forEach((x) => { if (this.B[x.type].group) gCol[x.id] = this.gc(x); });
const efK = s.edFilter || []; let efShow = null;
if (efK.length) { efShow = {}; arr.forEach((x) => { const d0 = this.B[x.type]; if (!d0 || (d0.group && !d0.branches && !d0.ctl)) return; if (efK.indexOf('c:' + d0.cat) >= 0 || efK.indexOf('t:' + x.type) >= 0) { efShow[x.id] = 1; let p = x.parent; while (p && byId[p]) { efShow[p] = 1; p = byId[p].parent; } } }); }
const rows = [];
let num = 0; const numOf = {};
const isMotion = (x) => this.B[x.type] && this.B[x.type].sub === 'Animation';
const pushEnd = (g) => {
const key = 'end:' + g.id;
const cnt = arr.filter((x) => x.parent === g.id).length;
const isO = over && over.kind === 'block' && over.index === key;
const show = !this.B[g.type].branches && (libDrag || cnt === 0);
const G = this.gc(g);
rows.push({
rails: railsOf(stack.map((x) => x.g)), oPad: '0 ' + (stack.length * U) + 'px 0 ' + (stack.length * U) + 'px',
isEnd: true, isBlock: false, showDrop: show, gc: G, gbg: this.tint(G, 0.07), endPad: show ? '8px 10px 14px' : '0 0 14px',
endH: cnt === 0 ? '42px' : '26px',
endText: cnt === 0 ? 'Leer – Blöcke hierher ziehen' : 'In „' + g.title + '“ ablegen',
ovIn: key + '|in', endBorder: isO ? accent : this.tint(G, 0.6), endBg: isO ? 'rgba(124,108,255,.12)' : 'transparent',
dragOver: (e) => { if (!this.isBD()) return; e.preventDefault(); e.stopPropagation(); this.setOver('block', key, 'in'); },
drop: (e) => { e.preventDefault(); e.stopPropagation(); this.dropBlock(key, 'in'); }
});
};
const closeTop = () => { const t = stack[stack.length - 1]; if (this.B[t.g.type].branches && !t.elseShown) pushBranch(t.g, 'else'); stack.pop(); pushEnd(t.g); };
const pushBranch = (g, br) => {
const key = br + ':' + g.id; const G = this.gc(g);
const cnt = arr.filter((x) => x.parent === g.id && (x.branch || 'then') === br).length;
const isO = over && over.kind === 'block' && over.index === key;
rows.push({
rails: railsOf(stack.map((x) => x.g)), oPad: '8px ' + (stack.length * U) + 'px 0 ' + (stack.length * U) + 'px',
isEnd: false, isBlock: false, isBranch: true, gc: G, gbg: this.tint(G, 0.07),
label: br === 'then' ? 'Dann' : 'Ansonsten',
hint: (br === 'then' ? 'Wenn der Wert zutrifft, ' : 'Wenn der Wert nicht zutrifft, ') + (cnt ? (cnt === 1 ? 'wird 1 Block ausgeführt' : 'werden ' + cnt + ' Blöcke ausgeführt') : 'wird nichts ausgeführt'),
ovIn: key + '|in', lblBg: isO ? 'rgba(124,108,255,.18)' : this.tint(G, 0.14), lblBorder: isO ? accent : this.tint(G, 0.5),
add: () => this.setState({ search: { t: this.target(arr, key, 'in'), q: '' } }),
paste: () => { if (s.clip) this.setBlocks((a) => this.insertSeg(a, this.cloneSeg(s.clip), this.target(a, key, 'in'))); },
dragOver: (e) => { if (!this.isBD()) return; e.preventDefault(); e.stopPropagation(); this.setOver('block', key, 'in'); },
drop: (e) => { e.preventDefault(); e.stopPropagation(); this.dropBlock(key, 'in'); }
});
};
arr.forEach((k, idx) => {
const def = this.B[k.type];
const isG = !!def.group;
if (efShow ? !efShow[k.id] : hiddenBy(k)) return;
while (stack.length && stack[stack.length - 1].g.id !== k.parent) closeTop();
const top = stack[stack.length - 1];
if (top && this.B[top.g.type].branches && k.branch === 'else' && !top.elseShown) { pushBranch(top.g, 'else'); top.elseShown = true; }
const anc = stack.map((x) => x.g);
const c = this.CATS.find((x) => x.name === def.cat);
const running = !!(s.litIds || {})[k.id];
const hasClip = !!s.clip;
const setOpen = s.blockSet === k.id;
const effOn = k.active !== false && !offBy(k);
const childCnt = isG ? arr.filter((x) => x.parent === k.id).length : 0;
num = arr.indexOf(k) + 1; numOf[k.id] = num;
const oT = over && over.kind === 'block' && over.index === k.id;
const setter = (key, v) => this.setBlocks((a) => a.map((x) => (x.id === k.id ? Object.assign({}, x, { values: Object.assign({}, x.values, { [key]: v }) }) : x)));
const segOf = (a) => { const i0 = a.findIndex((x) => x.id === k.id); return a.slice(i0, this.segEnd(a, i0)); };
const dly = parseInt(k.delay, 10) || 0;
rows.push({
kid: k.id, isEnd: false, isBlock: true, isGroup: isG, grpClosed: isG && !!k.collapsed && !this.B[k.type].branches && !this.B[k.type].ctl, isNormal: !isG, extOff: this.extOff(def.cat), isCat: isG && !def.branches && !def.ctl, isIf: !!def.branches || !!def.ctl, ctlTag: def.ctl || 'IF', ctlName: def.name, hasCtlFields: (!!def.branches || !!def.ctl) && def.fields.length > 0, ctlHint: def.ctl ? def.de : '',
indent: '0px',
mt: '0', numPad: isG ? '22px' : '21px',
oPad: ((isG || (rows.length && (rows[rows.length - 1].isEnd || rows[rows.length - 1].grpClosed))) ? '22px ' : '8px ') + (anc.length * U) + 'px 0 ' + (anc.length * U) + 'px', rails: railsOf(anc),
fPad: '0',
fBg: isG ? (k.collapsed ? this.tint(this.gc(k), 0.2) : 'linear-gradient(180deg,' + this.tint(this.gc(k), 0.2) + ' 0%,' + this.tint(this.gc(k), 0.2) + ' 45%,' + this.tint(this.gc(k), 0.07) + ' 100%)') : 'transparent',
fBorder: isG ? this.gc(k) : 'transparent',
fBW: isG ? (k.collapsed ? '1px' : '1px 1px 0 1px') : '0',
fRad: isG ? (k.collapsed ? '12px' : '12px 12px 0 0') : '0',
fShadow: s.tg.selGlow && isG && selSet[k.id] ? '0 0 18px 2px ' + this.tint(this.gc(k), 0.55) : 'none',
selGlow: s.tg.selGlow && !isG && selSet[k.id] ? '0 0 16px 1px ' + this.tint(k.color || this.catCol(def.cat), 0.6) : '',
gColor: this.gc(k),
setGColor: (e) => this.updateBlock(k.id, { color: e.target.value }),
comment: k.comment || '', setComment: (e) => this.updateBlock(k.id, { comment: e.target.value }),
num: num, numColor: running ? HL : numCol, name: def.name, cat: def.cat, catColor: isG ? '#ffffff' : this.catCol(def.cat), edgeCol: isG ? this.gc(k) : this.catCol(def.cat), catBg: isG ? this.tint(this.gc(k), 0.45) : this.tint(this.catCol(def.cat), 0.16),
selAria: selSet[k.id] ? 'true' : 'false', selBoxBorder: selSet[k.id] ? 'var(--hl,#ff0082)' : '#4a4480', selBoxBg: selSet[k.id] ? 'var(--hl,#ff0082)' : 'transparent', selCheck: selSet[k.id] ? '1' : '0',
toggleSel: () => { const ids = [k.id].concat(isG ? arr.filter((x) => ancOf(x).some((y) => y.id === k.id)).map((x) => x.id) : []); this.setState((st) => (st.sel.indexOf(k.id) >= 0 ? { sel: st.sel.filter((x) => ids.indexOf(x) < 0) } : { sel: st.sel.filter((x) => ids.indexOf(x) < 0).concat(ids) })); },
bg: isG ? 'transparent' : this.tint(k.color || this.catCol(def.cat), 0.13),
border: isG ? 'transparent' : (running && s.tg.glow) || (s.tg.newGlow && (s.flash || []).indexOf(k.id) >= 0) ? HL : running ? accent : ((k.color ? this.tint(k.color, 0.55) : (isG ? '#3d3570' : this.tint(this.catCol(def.cat), 0.6)))),
catPopBg: '#1a1335',
glow: (running && s.tg.glow) || (s.tg.newGlow && (s.flash || []).indexOf(k.id) >= 0) ? 'inset 0 0 0 1px ' + HL + ', 0 0 22px ' + this.tint(HL, 0.5) : 'none',
opacity: dg && dg.kind === 'block' && dg.id === k.id ? '0.45' : '1', offCls: effOn ? '' : 'boff', litCls: running ? 'lit' : (s.fadeIds || {})[k.id] ? 'unlit' : '', rightMl: isG ? '8px' : 'auto',
hasTitle: !isG && !!k.title, title: k.title, titleColor: k.color ? this.tint(k.color, 1) : '#d6d0ff',
setTitle: (e) => this.updateBlock(k.id, { title: e.target.value }),
expanded: !k.collapsed, collapsed: !!k.collapsed,
eyeLabel: k.collapsed ? 'Blöcke ausklappen' : 'Blöcke einklappen',
toggleCollapse: () => this.updateBlock(k.id, { collapsed: !k.collapsed }),
childCount: childCnt + (childCnt === 1 ? ' Block' : ' Blöcke') + (k.collapsed ? ' · eingeklappt' : ''),
dot: k.active !== false ? '#e4ff00' : '#ff3b5c', dotGlow: k.active !== false ? 'rgba(228,255,0,.6)' : 'rgba(255,59,92,.85)',
ariaActive: k.active !== false ? 'true' : 'false', activeTitle: k.active !== false ? 'Aktiv – klicken zum Deaktivieren' : 'Deaktiviert – klicken zum Aktivieren',
toggleActive: () => this.updateBlock(k.id, { active: k.active === false }),
delay: k.delay, delayColor: dly > 0 ? '#ffd28a' : '#8d87c0', delayBg: dly > 0 ? 'rgba(255,184,107,.1)' : 'transparent',
setDelay: (e) => this.updateBlock(k.id, { delay: e.target.value }),
fields: this.fieldsOf(def.fields, k.values, setter, null, k.id),
hasFields: !isG && (def.fields.length > 0 || !!def.wm), fieldsShown: !isG && def.fields.length > 0 && !k.hideFields, fieldsHidden: !isG && (def.fields.length > 0 || !!def.wm) && !!k.hideFields,
isWM: !!def.wm && !k.hideFields && (k.type !== 'core.waitFor' || (k.values || {}).mode === 'Animationen'),
...(def.wm && (k.type !== 'core.waitFor' || (k.values || {}).mode === 'Animationen') ? (() => {
const above = arr.slice(0, idx).filter(isMotion);
const ids = (k.waitIds || []).filter((id) => above.some((x) => x.id === id));
const chips = ids.map((id) => { const x = above.find((y) => y.id === id); const vv = x.values || {}; return { num: numOf[id] ? 'Zeile ' + numOf[id] : '–', name: this.B[x.type].name, info: (vv.source || vv.filter || '') + ' · ' + (vv.dur || 0) + ' ms', remove: () => this.updateBlock(k.id, { waitIds: ids.filter((y) => y !== id) }) }; });
return { wmChips: chips, wmEmpty: !chips.length, wmHasChips: chips.length > 0, wmCanFill: above.length > 0, wmNoAbove: above.length === 0,
wmHint: above.length ? 'Leer = wartet auf alle ' + above.length + ' Motion-Blöcke darüber' : 'Über diesem Block gibt es noch keine Motion-Blöcke',
wmFill: () => this.updateBlock(k.id, { waitIds: above.map((x) => x.id) }), wmFillLabel: 'Motion-Blöcke darüber einfügen (' + above.length + ')',
wmSummary: chips.length ? 'Wartet auf ' + chips.map((c) => c.num).join(', ') : 'Wartet auf alle Motion-Blöcke darüber' };
})() : {}),
fieldEyeLabel: k.hideFields ? 'Werte einblenden' : 'Werte ausblenden', toggleFields: () => this.updateBlock(k.id, { hideFields: !k.hideFields }),
summary: def.wm && k.type !== 'core.waitFor' ? ((k.waitIds || []).filter((id) => numOf[id]).length ? 'Wartet auf ' + (k.waitIds || []).filter((id) => numOf[id]).map((id) => 'Zeile ' + numOf[id]).join(', ') : 'Wartet auf alle Motion-Blöcke darüber') : def.fields.filter((f) => f.key !== 'obs').map((f) => k.values[f.key]).filter((v) => v !== undefined && v !== '').join('  ·  '),
hasClip: hasClip, noClip: !hasClip, pasteOpacity: hasClip ? '1' : '0.35',
settingsOpen: setOpen, setAria: setOpen ? 'true' : 'false', setBg: setOpen ? '#2a2456' : 'transparent',
toggleSettings: () => this.setState({ blockSet: setOpen ? null : k.id }),
colors: this.colorChoices(k.color, (col) => this.updateBlock(k.id, { color: col })), customColor: k.color || '#8b7bff', customBorder: k.color && this.SW.indexOf(k.color) < 0 ? '#ffffff' : 'transparent', setCustomColor: (e) => this.updateBlock(k.id, { color: e.target.value }),
copy: () => { this.setState({ clip: segOf(arr) }); this.notify((isG ? 'Kategorie „' + k.title : 'Block „' + def.name) + '“ kopiert'); },
dup: () => this.setBlocks((a) => { const i0 = a.findIndex((x) => x.id === k.id); if (i0 < 0) return a; return this.insertSeg(a, this.cloneSeg(a.slice(i0, this.segEnd(a, i0))), { index: this.segEnd(a, i0), parent: a[i0].parent || null, branch: a[i0].branch }); }),
cut: () => { this.setState({ clip: segOf(arr) }); this.setBlocks((a) => { const i0 = a.findIndex((x) => x.id === k.id); const r = a.slice(); r.splice(i0, this.segEnd(a, i0) - i0); return r; }); this.notify((isG ? 'Kategorie' : 'Block') + ' ausgeschnitten'); },
remove: () => this.setBlocks((a) => { const i0 = a.findIndex((x) => x.id === k.id); const r = a.slice(); r.splice(i0, this.segEnd(a, i0) - i0); return r; }),
pasteAbove: () => { if (s.clip) this.setBlocks((a) => this.insertSeg(a, this.cloneSeg(s.clip), this.target(a, k.id, 'before'))); },
pasteBelow: () => { if (s.clip) this.setBlocks((a) => this.insertSeg(a, this.cloneSeg(s.clip), this.target(a, k.id, 'after'))); },
plusBelow: () => this.setState({ search: { t: this.target(arr, k.id, 'after'), q: '' } }), plusAbove: () => this.setState({ search: { t: this.target(arr, k.id, 'before'), q: '' } }),
addCatAbove: () => this.setBlocks((a) => this.insertSeg(a, [this.mk('core.group')], this.target(a, k.id, 'before'))),
addVarAbove: () => this.setBlocks((a) => this.insertSeg(a, [this.mk('core.local')], this.target(a, k.id, 'before'))),
addWaitAbove: () => this.setBlocks((a) => this.insertSeg(a, [this.mk('core.waitFor')], this.target(a, k.id, 'before'))),
addCatBelow: () => this.setBlocks((a) => this.insertSeg(a, [this.mk('core.group')], this.target(a, k.id, 'after'))),
addVarBelow: () => this.setBlocks((a) => this.insertSeg(a, [this.mk('core.local')], this.target(a, k.id, 'after'))),
addWaitBelow: () => this.setBlocks((a) => this.insertSeg(a, [this.mk('core.waitFor')], this.target(a, k.id, 'after'))),
replace: () => this.setState({ search: { t: null, q: '', replaceId: k.id, replaceName: def.name } }),
moveUp: () => this.moveStep(k.id, -1), moveDown: () => this.moveStep(k.id, 1),
noUp: idx === 0, noDown: idx === arr.length - 1 && !k.parent, upOp: idx === 0 ? '0.35' : '1', downOp: idx === arr.length - 1 && !k.parent ? '0.35' : '1',
ovB: k.id + '|before', ovA: k.id + '|after', lineTop: oT && over.pos === 'before' ? accent : 'transparent',
lineBottom: oT && over.pos === 'after' ? accent : 'transparent',
dragStart: (e) => { if (!this.gripArmed) { e.preventDefault(); return; } this.start('block', { id: k.id })(e); },
dragOver: (e) => { if (!this.isBD()) return; e.preventDefault(); e.stopPropagation(); this.setOver('block', k.id, this.half(e) ? 'after' : 'before'); },
drop: (e) => { e.preventDefault(); e.stopPropagation(); this.dropBlock(k.id, this.half(e) ? 'after' : 'before'); }
});
if (isG && !k.collapsed) { stack.push({ g: k, elseShown: false }); if (def.branches) pushBranch(k, 'then'); }
});
while (stack.length) closeTop();
rows.forEach((r) => { if (r.isBlock && r.isNormal) r.glow = ['inset 4px 0 0 ' + r.border, r.glow !== 'none' ? r.glow : '', r.selGlow].filter(Boolean).join(', '); });
const n = arr.filter((x) => !this.B[x.type].group).length;
const libQ = (s.libQ || '').trim(); const libRes = libQ ? this.searchResults(libQ) : null;
const library = this.CATS.filter((c) => !this.extGone(c.name)).map((c) => {
const col = this.catCol(c.name);
const open = libQ ? true : !!s.libOpen[c.name];
const types = Object.keys(this.B).filter((t) => this.B[t].cat === c.name && !this.B[t].hidden && (!libRes || libRes.indexOf(t) >= 0));
return {
name: c.name, color: col, ext: this.extOff(c.name) ? 'deaktiviert' : c.ext, extCol: this.extOff(c.name) ? '#ff6b86' : '#a49fcf', catOp: this.extOff(c.name) ? '.5' : '1', count: types.length, open: open, aria: open ? 'true' : 'false', chevron: open ? 'rotate(90deg)' : 'none',
panelBg: this.tint(col, 0.07), panelBorder: this.tint(col, open ? 0.4 : 0.22), countBg: this.tint(col, 0.3),
itemBg: this.tint(col, 0.18), itemBorder: this.tint(col, 0.55),
toggle: () => this.setState((st) => ({ libOpen: Object.assign({}, st.libOpen, { [c.name]: !open }) })), expand: () => this.setState((st) => ({ libMini: false, libOpen: Object.assign({}, st.libOpen, { [c.name]: true }) })),
setColor: (e) => { const v = e.target.value; this.setState((st) => ({ catColors: Object.assign({}, st.catColors, { [c.name]: v }) })); },
subs: (() => { const out = []; types.forEach((t) => { const sb = this.B[t].sub || ''; let g = out.find((y) => y.key === sb); if (!g) { g = { key: sb, title: sb, hasTitle: !!sb, items: [] }; out.push(g); } g.items.push({ t: t, name: this.B[t].name, en: this.B[t].de || this.B[t].name, itemBg: this.tint(col, 0.18), itemBorder: this.tint(col, 0.55), dragStart: this.start('lib', { type: t }), add: () => this.setBlocks((a) => this.insertSeg(a, [this.mk(t)], { index: a.length, parent: null })) }); }); return out; })(),
items: types.map((t) => ({
name: this.B[t].name,
dragStart: this.start('lib', { type: t }),
add: () => this.setBlocks((a) => this.insertSeg(a, [this.mk(t)], { index: a.length, parent: null }))
}))
};
});
const editorOpen = s.editorOpen && !!btn && s.view === 'decks';
const btnVars = (() => {
if (!btn) return [];
const SC = { lokal: ['#7fd1ff', 'rgba(127,209,255,.12)'], global: ['#ffd28a', 'rgba(255,210,138,.12)'], button: ['#c6a8ff', 'rgba(198,168,255,.14)'], trigger: ['#8ef0b4', 'rgba(142,240,180,.12)'] };
const me = String((btn.opts || {}).btnId || ''); const last = (s.lastLocals || {})[btn.id]; const trigKeys = ((s.lastTrig || {})[btn.id]) || [];
const sv = (x) => { if (x === undefined) return undefined; if (x !== null && typeof x === 'object') { try { return JSON.stringify(x); } catch (e) { return String(x); } } return String(x); };
const out = []; const seen = {};
const add = (nm, scope, value, src) => { if (!nm || seen[nm]) return; seen[nm] = 1; const c = SC[scope] || SC.lokal; const shown = value === undefined ? (last ? 'nicht gesetzt' : 'noch nicht getestet') : value; out.push({ token: '{' + nm + '}', scope: scope === 'button' ? 'Button' : scope === 'trigger' ? 'Trigger' : scope, scopeColor: c[0], scopeBg: c[1], value: shown, tip: String(shown), src: src, copy: () => { this.copyText('{' + nm + '}'); this.notify('{' + nm + '} kopiert'); } }); };
this.varChoices(null, btn).forEach((it) => { if (it.k === 'all') return; const v = String(it.v || ''); const src = v.replace(/^[^·]*·\s*/, '');
if (/^Trigger/.test(v)) return;
if (/^global/.test(v)) { const g = s.vars.find((x) => x.name === it.k.replace(/^global\./, '')); add(it.k, 'global', g ? sv(g.value) : 'noch nicht gesetzt', src); return; }
if (/^Button-Variable/.test(v)) { const i = it.k.indexOf('.'); const o = i > 0 ? this.bvObj(it.k.slice(0, i)) : (me ? this.bvObj(me) : {}); const x = o[i > 0 ? it.k.slice(i + 1) : it.k]; add(it.k, 'button', x === undefined ? 'nicht gesetzt' : sv(x), src === 'aktuell gesetzt' ? 'gespeichert' : src); return; }
add(it.k, 'lokal', last ? sv(last[it.k]) : undefined, src); });
if (last) Object.keys(last).forEach((k) => { if (trigKeys.indexOf(k) < 0) add(k, 'lokal', sv(last[k]), 'beim letzten Start'); });
if (last) trigKeys.forEach((k) => { if (last[k] !== undefined) add(k, 'trigger', sv(last[k]), 'Trigger-Daten'); });
return out;
})();
const cols = deck.cols;
const m = s.modal;
const mDeck = m && m.mode === 'edit' ? s.decks.find((d) => d.id === m.deckId) : null;
const cat = this.EMOJI[s.emojiCat];
const extV = s.view === 'extensions'; const extList = this.EXTS.filter((x) => !(s.extRemoved || {})[x.id]); const curExt = extV ? (extList.find((x) => x.id === s.extId) || extList[0] || null) : null;
this.ensureDeckIds();
const tab = extV ? (curExt ? { id: 'ext:' + curExt.id, name: curExt.name, desc: curExt.desc } : { id: 'ext:none', name: 'Keine Extensions', desc: 'Alle Extensions wurden entfernt. Über „Importieren“ kannst du neue hinzufügen.' }) : (this.TABS.find((t) => t.id === s.setTab) || this.TABS[0]);
const extOn = curExt ? s.tg[curExt.key] !== false : false;
const cf = s.confirm;
const cDeck = cf && cf.kind === 'deck' ? s.decks.find((d) => d.id === cf.id) : null;
const cBtn = cf && cf.kind === 'button' ? deck.slots.find((x) => x && x.id === cf.id) : null;
const cProf = cf && cf.kind === 'profile' ? s.profiles.find((x) => x.id === cf.id) : null;
const cGrp = cf && cf.kind === 'cgroup' ? s.cmdGroups.find((x) => x.id === cf.id) : null;
const cExt = cf && cf.kind === 'ext' ? this.EXTS.find((x) => x.id === cf.id) : null;
const cCmdG = cf && cf.kind === 'cmd' ? (s.cmdGroups || []).find((x) => x.id === cf.gid) : null; const cCmd = cCmdG ? (cCmdG.cmds || []).find((x) => x.id === cf.id) : null;
const cBlk = cf && cf.kind === 'blocks' && s.editorOpen && cf.ids && cf.ids.length ? cf : null;
const pr = this.activeProfile();
const bb = this.bmBtn();
const bmTab = s.bm ? s.bm.tab : 'trigger';
const rgb = bb ? [parseInt(bb.color.slice(1, 3), 16), parseInt(bb.color.slice(3, 5), 16), parseInt(bb.color.slice(5, 7), 16)] : [0, 0, 0];
const hx = (v) => ('0' + Math.max(0, Math.min(255, v | 0)).toString(16)).slice(-2);
const optT = (key, label, desc) => { const on = bb && !!bb.opts[key]; return { isInput: false, isToggle: true, label: label, desc: desc, ariaOn: on ? 'true' : 'false', trackBg: on ? 'var(--hl,#ff0082)' : '#43356f', knobLeft: on ? '23px' : '3px', flip: () => this.updBm((b) => Object.assign({}, b, { opts: Object.assign({}, b.opts, { [key]: !b.opts[key] }) })) }; };
const optC = (key, label, desc, choices, def) => { const cur = (bb && bb.opts[key]) || def; return { isInput: false, isToggle: false, isChoice: true, label: label, desc: desc, choices: choices.map((c) => ({ name: c[1], ariaOn: cur === c[0] ? 'true' : 'false', hlc: cur === c[0] ? 'hlb' : '', bg: cur === c[0] ? 'var(--hl,#ff0082)' : 'transparent', color: cur === c[0] ? 'var(--qi,#ffffff)' : '#c9c4ef', pick: () => this.updBm((b) => Object.assign({}, b, { opts: Object.assign({}, b.opts, { [key]: c[0] }) })) })) }; };
const optI = (key, label, desc, ph) => { const raw = ((s.idBad || {})[(bb ? bb.id : '') + ':' + key]); const cur = raw !== undefined ? raw : (bb ? bb.opts[key] : ''); const errTxt = raw === undefined ? '' : /\s/.test(raw) ? 'Keine Leerzeichen erlaubt – wird nicht gespeichert' : 'Diese ID gibt es schon – wird nicht gespeichert'; return { isInput: true, isToggle: false, label: label, desc: desc + ' · keine Leerzeichen', placeholder: ph, value: cur, idBorder: errTxt ? '#ff3b5c' : '', hasIdErr: !!errTxt, idErr: errTxt, copy: () => { const v = bb ? String(bb.opts[key] || '') : ''; if (!v) { this.notify(label + ' ist leer'); return; } this.copyText(v); this.notify(label + ' „' + v + '“ kopiert'); }, set: (e) => { const v = e.target.value; const k = bb.id + ':' + key; const dup = key === 'btnId' && v.trim() && (this.state.decks || []).some((dk) => (dk.slots || []).some((x) => x && x.id !== bb.id && String((x.opts || {}).btnId || '').toLowerCase() === v.trim().toLowerCase()));
if (/\s/.test(v) || dup) { this.setState((st) => ({ idBad: Object.assign({}, st.idBad || {}, { [k]: v }) })); return; }
this.setState((st) => { const o = Object.assign({}, st.idBad || {}); delete o[k]; return { idBad: o }; }); this.updBm((b) => Object.assign({}, b, { opts: Object.assign({}, b.opts, { [key]: v }) })); } }; };
const emojiPickTarget = !!s.bm;
return {
accent: accent,
rootClass: (s.tg.glass ? 'glass' : '') + (s.tg.anim ? '' : ' noanim') + (this.drag ? ' dragging' : ''),
showSidebar: !editorOpen,
deckView: !editorOpen && s.view === 'decks',
settingsView: s.view === 'settings' || s.view === 'extensions', isExtView: s.view === 'extensions', setPageTitle: s.view === 'extensions' ? 'Extensions' : 'Einstellungen',
openExtensions: () => this.guard(() => this.setState({ view: 'extensions', editorOpen: false, extId: (this.EXTS.find((x) => x.id === s.extId && !(s.extRemoved || {})[x.id]) || this.EXTS.find((x) => !(s.extRemoved || {})[x.id]) || {}).id })),
extNavBg: s.view === 'extensions' ? '#221d48' : '#211941', extNavOnCls: s.view === 'extensions' ? 'on' : '', extNavBorder: s.view === 'extensions' ? 'var(--hl,#ff0082)' : '#35295f',
importExt: (e) => { const f = e && e.target && e.target.files && e.target.files[0]; if (f) this.readExtFile(f); if (e && e.target) e.target.value = ''; },
jdOpen: !!s.jsonDlg, jdIsPaste: !!s.jsonDlg && s.jsonDlg.mode === 'paste', jdRo: !!s.jsonDlg && s.jsonDlg.mode === 'copy', jdTitle: s.jsonDlg ? (s.jsonDlg.mode === 'paste' ? 'Button aus JSON einfügen' : '„' + s.jsonDlg.name + '“ als JSON') : '', jdText: s.jsonDlg ? (s.jsonDlg.mode === 'paste' ? 'Füge hier das JSON eines Buttons ein, das du mit „Als JSON kopieren“ kopiert hast. Der Browser erlaubt das direkte Lesen der Zwischenablage gerade nicht.' : 'Der Browser hat das direkte Kopieren blockiert. Markiere den Text mit Strg+A und kopiere ihn mit Strg+C.') : '', jdValue: (s.jsonDlg || {}).text || '', jdErr: (s.jsonDlg || {}).err || '', jdHasErr: !!(s.jsonDlg || {}).err, jdCancelLabel: s.jsonDlg && s.jsonDlg.mode === 'copy' ? 'Schließen' : 'Abbrechen',
jdSet: (e) => { const v = e.target.value; this.setState((st) => ({ jsonDlg: Object.assign({}, st.jsonDlg, { text: v, err: '' }) })); }, jdCancel: () => this.setState({ jsonDlg: null }), jdGo: () => { const J = this.state.jsonDlg; if (J) this.tryImportBtn(J.text, J.deckId, J.i, false); },
unlockOpen: !!s.unlockDlg, unlockName: (s.unlockDlg || {}).name || '', unlockPw: (s.unlockDlg || {}).pw || '', unlockErr: (s.unlockDlg || {}).err || '', unlockHasErr: !!(s.unlockDlg || {}).err,
setUnlockPw: (e) => { const v = e.target.value; this.setState((st) => ({ unlockDlg: Object.assign({}, st.unlockDlg, { pw: v, err: '' }) })); }, unlockKey: (e) => { if (e.key === 'Enter') { const v = e.target.value; this.setState((st) => ({ unlockDlg: Object.assign({}, st.unlockDlg, { pw: v }) }), () => this.tryUnlock()); setTimeout(() => this.tryUnlock(), 0); } if (e.key === 'Escape') { this.pendingUnlock = null; this.setState({ unlockDlg: null }); } },
unlockSubmit: () => this.tryUnlock(), unlockCancel: () => { this.pendingUnlock = null; this.setState({ unlockDlg: null }); },
...(() => { const X = s.extExport; const e = X ? this.EXTS.find((x) => x.id === X.id) : null; return { xpOpen: !!e, xpName: e ? e.name : '', xpCancel: () => this.setState({ extExport: null }), xpGo: () => { if (!e) return; this.exportExt(e, X.decks || []); this.setState({ extExport: null }); },
xpDecks: e ? (s.decks || []).map((d) => { const on = (X.decks || []).indexOf(d.id) >= 0; const n = (d.slots || []).filter(Boolean).length, lk = (d.slots || []).filter((b) => b && b.lock).length; return { name: d.name, info: (d.deckId || '') + ' · ' + n + ' Buttons' + (lk ? ' · ' + lk + ' gesperrt' : ''), aria: on ? 'true' : 'false', border: on ? 'var(--hl,#ff0082)' : '#35295f', bg: on ? '#2a2456' : '#0e0a22', boxBorder: on ? 'var(--hl,#ff0082)' : '#5a5480', boxBg: on ? 'var(--hl,#ff0082)' : 'transparent', checkOp: on ? '1' : '0', flip: () => this.setState((st) => { const c = ((st.extExport || {}).decks || []).slice(); const i = c.indexOf(d.id); if (i >= 0) c.splice(i, 1); else c.push(d.id); return { extExport: Object.assign({}, st.extExport, { decks: c }) }; }) }; }) : [] }; })(),
...(() => { const I = s.extImport; if (!I) return { imOpen: false, imDecks: [], imRows: [], imHasDecks: false }; const d = I.data; const E = d.extension || {}; const exist = this.EXTS.find((x) => x.id === String(E.id || E.name).toLowerCase().replace(/[^a-z0-9]+/g, '') && !(s.extRemoved || {})[x.id]); const bl = Object.keys(d.blocks || {}); const unknown = d.code ? [] : bl.filter((t) => { const h = String((d.blocks[t] || {}).handler || ''); return !(h.indexOf('builtin:') === 0 && this.B[h.slice(8)]); }); const hosts = ((d.permissions || {}).hosts || []);
const tl = Object.keys(d.triggers || {}); const rows = [{ dot: '#b3a8ff', title: bl.length + ' Blöcke', text: bl.map((t) => (d.blocks[t] || {}).name || t).join(', ') || 'keine' }, ...(tl.length ? [{ dot: '#b3a8ff', title: tl.length + ' Trigger', text: tl.map((t) => (d.triggers[t] || {}).name || t).join(', ') }] : []), ...(((d.permissions || {}).triggers || []).length ? [{ dot: '#ffb86b', title: 'Darf diese Twitch-Trigger auslösen:', text: d.permissions.triggers.map((t) => (this.TRIG[t] || {}).name || t).join(', ') + ' (nur wenn die Twitch-Events von bl0kz selbst nicht verbunden sind)' }] : []), { dot: hosts.length ? '#ffb86b' : '#3ddc84', title: hosts.length ? 'Darf Verbindungen aufbauen zu:' : 'Keine Internet-Verbindungen', text: hosts.join(', ') }, ...(((d.permissions || {}).local || []).length ? [{ dot: '#ffb86b', title: 'Darf mit Programmen auf diesem PC sprechen:', text: 'Port ' + d.permissions.local.join(', ') + ' auf 127.0.0.1' + (s.tg.extLocal === false ? ' – gerade für alle Extensions gesperrt (Einstellungen › Allgemein)' : '') }] : []), { dot: d.code ? '#ffb86b' : '#3ddc84', title: d.code ? 'Bringt eigenen Code mit' : 'Kein eigener Code', text: d.code ? '– läuft abgeschottet vom Rest von bl0kz und darf nur zu den oben genannten Adressen. Installiere nur Extensions, denen du vertraust.' : '– nutzt nur Funktionen, die in bl0kz eingebaut sind' }];
if (unknown.length) rows.push({ dot: '#ff6b86', title: unknown.length + ' Blöcke ohne Funktion', text: 'in dieser bl0kz-Version: ' + unknown.join(', ') });
if (d.code && d.replaces) { const n = this.extReplaceTypes(d.replaces, false); if (n) rows.push({ dot: '#3ddc84', title: 'Übernimmt ' + n + (n === 1 ? ' vorhandenen Block oder Trigger' : ' vorhandene Blöcke und Trigger'), text: '– deine bisherigen Blöcke in Buttons und Commands laufen danach über diese Extension weiter' }); }
if (d.code && this.extLegacy(String(E.id || '')) && Object.keys(this.extLegacyVals(String(E.id || ''), d)).length) rows.push({ dot: '#3ddc84', title: 'Übernimmt deine bisherigen Einstellungen', text: '– ' + this.extLegacy(String(E.id || '')).text });
const decks = I.decks.map((m) => { const set = (ow) => this.setState((st) => ({ extImport: Object.assign({}, st.extImport, { decks: st.extImport.decks.map((y) => (y.i === m.i ? Object.assign({}, y, { overwrite: ow }) : y)) }) })); return { name: m.name, deckId: m.deckId, exists: m.exists, info: (m.exists ? (m.overwrite ? 'Gibt es schon – wird ersetzt' : 'Gibt es schon – bleibt wie es ist') : 'Neu') + ' · ' + m.buttons + ' Buttons' + (m.locked ? ' · ' + m.locked + ' gesperrt' : ''), infoCol: m.exists ? '#ffb86b' : '#a49fcf', owAria: m.overwrite ? 'true' : 'false', keepAria: m.overwrite ? 'false' : 'true', owBg: m.overwrite ? 'var(--hl,#ff0082)' : 'transparent', owFg: m.overwrite ? 'var(--qi,#ffffff)' : '#ecebff', keepBg: m.overwrite ? 'transparent' : 'var(--hl,#ff0082)', keepFg: m.overwrite ? '#ecebff' : 'var(--qi,#ffffff)', setOw: () => set(true), setKeep: () => set(false) }; });
return { imOpen: true, imTitle: (exist ? 'Extension aktualisieren: ' : 'Extension installieren: ') + E.name, imSub: (exist ? 'Update von v' + (exist.version || exist.ver || '?') + ' auf v' + (E.version || '?') + (this.vcmp(E.version || '0', exist.version || exist.ver || '0') < 0 ? ' (ältere Version!)' : this.vcmp(E.version || '0', exist.version || exist.ver || '0') === 0 ? ' (gleiche Version)' : '') : 'Version ' + (E.version || '?')) + (E.author ? ' · von ' + E.author : ''), imDesc: E.desc || '', imRows: rows, imDecks: decks, imHasDecks: decks.length > 0, imGoLabel: exist ? 'Aktualisieren' : 'Installieren', imCancel: () => this.setState({ extImport: null }), imGo: () => this.installExt() }; })(),
dashView: s.view === 'dash' && !editorOpen, statsView: s.view === 'stats' && !editorOpen,
openStats: () => this.guard(() => this.setState({ view: 'stats', editorOpen: false })), statsBg: s.view === 'stats' ? '#221d48' : 'transparent', statsOnCls: s.view === 'stats' ? 'on' : '', statsBorder: s.view === 'stats' ? 'var(--hl,#ff0082)' : 'transparent',
...(() => { const pr = (s.profiles || []).find((x) => x.id === s.activePid); const nb = s.decks.reduce((n, d) => n + (d.slots || []).filter(Boolean).length, 0); const nc = s.cmdGroups.reduce((n, g) => n + g.cmds.filter((c) => c.kind !== 'cat').length, 0); const T = (this.tw || {})[s.activePid]; const TC = s.topCats;
return { homeHello: 'Hallo' + (pr ? ', ' + pr.name : '') + '!', homeSub: s.decks.length + ' Decks mit ' + nb + ' Buttons · ' + s.cmdGroups.length + ' Command-Gruppen mit ' + nc + ' Commands · ' + this.EXTS.filter((e) => s.tg[e.key] !== false && !(s.extRemoved || {})[e.id]).length + ' Extensions aktiv',
homeDeckCount: String(s.decks.length), homeCmdCount: String(nc),
...(() => { const S = this.statGet(); const bD = {}, bB = {}, cU = {}; (s.decks || []).forEach((d) => (d.slots || []).forEach((b) => { if (b) bD[b.id] = d.id; })); const cG = {}; (s.cmdGroups || []).forEach((g) => (g.cmds || []).forEach((c) => { cG[c.id] = g.id; }));
S.ev.forEach((e) => { if (e[1] === 'btn') { const d = bD[e[2]] || (S.names['btn:' + e[2]] || {}).deckId; if (d) bB[d] = (bB[d] || 0) + 1; } else if (e[1] === 'cmd') { const g = cG[e[2]]; if (g) cU[g] = (cU[g] || 0) + 1; } });
const f = (n) => n.toLocaleString('de-DE'); const dl = s.decks.slice().sort((a, b) => (bB[b.id] || 0) - (bB[a.id] || 0)); const gl = s.cmdGroups.slice().sort((a, b) => (cU[b.id] || 0) - (cU[a.id] || 0)); const topD = dl[0] && bB[dl[0].id] ? dl[0].id : null; const topG = gl[0] && cU[gl[0].id] ? gl[0].id : null;
return {
homeDecks: dl.map((d) => ({ name: d.name, emoji: d.iconType === 'emoji' ? d.emoji || '🎛️' : '🎛️', uses: f(bB[d.id] || 0) + '× ausgelöst', top: d.id === topD, tip: d.name + ': ' + f(bB[d.id] || 0) + ' Button-Auslösungen insgesamt', info: ((n) => n + (n === 1 ? ' Button' : ' Buttons'))((d.slots || []).filter(Boolean).length) + (d.active === false ? ' · aus' : ''), open: () => this.guard(() => this.setState({ view: 'decks', deckId: d.id, editorOpen: false, btnId: null })) })),
homeCgs: gl.map((g) => ({ name: g.name, emoji: g.iconType === 'emoji' ? g.emoji || '💬' : '💬', uses: f(cU[g.id] || 0) + '× genutzt', top: g.id === topG, tip: g.name + ': ' + f(cU[g.id] || 0) + ' Command-Nutzungen insgesamt', info: ((n) => n + (n === 1 ? ' Command' : ' Commands'))(g.cmds.filter((c) => c.kind !== 'cat').length) + (g.active === false ? ' · aus' : ''), open: () => this.guard(() => this.setState({ view: 'cmds', cgId: g.id, editorOpen: false })) })) }; })(),
homeLinks: [['Dokumentation', '#b3a8ff', 'Kommt mit der ersten Version'], ['Discord', '#5865f2', 'Link folgt'], ['Ko-fi', '#ff5e5b', 'Link folgt']].map((x) => ({ name: x[0], col: x[1], title: x[2], go: () => this.notify(x[0] + ': ' + x[2]) })),
topHas: !!(TC && TC.list && TC.list.length), topNone: !(TC && TC.list && TC.list.length), topCanLoad: !!T, topLoad: () => this.twTopCats(), topList: ((TC && TC.list) || []).map((x, i) => ({ rank: String(i + 1), name: x.name, img: x.img, viewers: x.viewers.toLocaleString('de-DE') + (x.more ? '+' : '') + ' Zuschauer' })),
topInfo: TC && TC.status === 'loading' ? 'Lädt …' : TC && TC.at ? 'Twitch · Stand ' + new Date(TC.at).toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' }) + ' · gezählt in den 100 größten Streams je Kategorie' : '', topEmpty: !T ? 'Verbinde Twitch im Profil – dann siehst du hier die 20 meistgeschauten Kategorien mit ihren Zuschauern.' : TC && TC.status === 'err' ? TC.msg : 'Drück „Aktualisieren“, um die aktuellen Top-Kategorien von Twitch zu laden.',
myExtInfo: ((L) => L.filter((x) => s.tg[x.key] !== false).length + ' von ' + L.length + ' aktiv')(this.EXTS.filter((x) => !(s.extRemoved || {})[x.id])), myExts: this.EXTS.filter((x) => !(s.extRemoved || {})[x.id]).map((x) => { const on = s.tg[x.key] !== false; return { name: x.name, emoji: x.emoji || '🧩', col: x.col || '#2b2152', desc: x.desc, author: x.author || 'Community', ver: x.ver || '1.0.0', builtin: !!x.builtin, aria: on ? 'true' : 'false', track: on ? 'var(--hl,#ff0082)' : '#35295f', knob: on ? '21px' : '3px', op: on ? '1' : '.55', border: on ? '#2c2252' : '#241c45', tip: on ? 'Aktiv – klicken zum Deaktivieren' : 'Deaktiviert – klicken zum Aktivieren', open: () => { if (this._extTgl && Date.now() - this._extTgl < 400) return; this.guard(() => this.setState({ view: 'extensions', editorOpen: false, extId: x.id })); }, toggle: (e) => { if (e && e.stopPropagation) e.stopPropagation(); this._extTgl = Date.now(); this.setState((st) => ({ tg: Object.assign({}, st.tg, { [x.key]: !on }) })); this.log('System', 'Extension „' + x.name + '“ ' + (on ? 'deaktiviert' : 'aktiviert')); this.notify(x.name + (on ? ' deaktiviert' : ' aktiviert')); } }; }) }; })(),
perfView: s.view === 'perf' && !editorOpen,
openPerf: () => this.guard(() => { this.setState({ view: 'perf', editorOpen: false }); Object.keys(this._fcStale || {}).forEach((id) => { if (this._fcStale[id]) { this._fcStale[id] = false; this.obsCountFilters(id); } }); }), perfBg: s.view === 'perf' ? '#221d48' : 'transparent', perfOnCls: s.view === 'perf' ? 'on' : '', perfBorder: s.view === 'perf' ? 'var(--hl,#ff0082)' : 'transparent',
lgPath: s.val.obsLogPath || '', setLgPath: (e) => { const v = e.target.value; this.setState((st) => ({ val: Object.assign({}, st.val, { obsLogPath: v }) })); },
...(() => { const C = s.obsCfg || {}; const loaded = !!(C.profiles || C.G); const B = loaded ? this.ocfgBuild() : { cnt: {} }; const sel = C.sel || {}; const anyOn = loaded && this.OCFG_TABS.some((t) => sel[t[0]] && B.cnt[t[0]]); const allOn = loaded && this.OCFG_TABS.every((t) => sel[t[0]] || !B.cnt[t[0]]);
const setC = (p) => this.setState((st) => ({ obsCfg: Object.assign({}, st.obsCfg, p) }));
return { ocPickLabel: loaded ? 'Neu einlesen' : 'OBS-Ordner wählen', ocPick: (e) => { const fs = Array.from((e && e.target && e.target.files) || []); if (e && e.target) e.target.value = ''; this.readObsCfg(fs); }, ocImport: () => this.obOpenImport(), ocImportOld: () => this.notify('Import von OBS-Einstellungen kommt mit der echten App (Attrappe)'),
ocExport: () => this.obOpenExport(), ocNoExport: !anyOn, ocExpOp: anyOn ? '1' : '.45',
ocInfo: loaded ? (C.profiles || []).length + ' Profil(e) gefunden · aktuell: ' + (((C.profiles || []).find((p) => p.dir === C.prof) || {}).name || '–') + (C.sc ? ' · Szenensammlung „' + C.sc.name + '“ (nur Optionen & Audiogeräte)' : ' · keine Szenensammlung gefunden') + ' · ' + Object.keys(C.plugins || {}).length + ' Plugin-Dateien' + ' · nur Lesen, an OBS wird nichts geändert' : 'Wähle oben rechts deinen OBS-Ordner – die Einstellungen werden dann automatisch gelesen.',
ocLoaded: loaded, ocNotLoaded: !loaded, ocMultiProf: (C.profiles || []).length > 1, ocProfs: (C.profiles || []).map((p) => { const on = p.dir === C.prof; return { name: p.name, on: on ? 'true' : 'false', bg: on ? 'var(--hl,#ff0082)' : 'transparent', col: on ? 'var(--qi,#ffffff)' : '#c9c4ef', border: on ? 'transparent' : '#43356f', pick: () => setC({ prof: p.dir }) }; }),
...(() => { if (!loaded || !C.open) return { ocDetOpen: false, ocDetGroups: [] }; const t = this.OCFG_TABS.find((x) => x[0] === C.open) || [C.open, C.open]; const D = this.ocfgDetail(B, C.open, C.q); return { ocDetOpen: true, ocDetTitle: t[1], ocDetInfo: (C.q ? D.hits.toLocaleString('de-DE') + ' von ' : '') + D.total.toLocaleString('de-DE') + ' Einträgen · Profil „' + (((C.profiles || []).find((p) => p.dir === C.prof) || {}).name || '') + '“', ocDetQ: C.q || '', ocDetSetQ: (e) => { const v = e.target.value; setC({ q: v }); }, ocDetClose: () => setC({ open: null, q: '' }), ocDetGroups: D.groups, ocDetHasMore: D.more > 0, ocDetMore: 'Es werden die ersten 400 angezeigt – ' + D.more.toLocaleString('de-DE') + ' weitere findest du über die Suche.' }; })(),
ocAll: () => { const n = {}; this.OCFG_TABS.forEach((t) => { n[t[0]] = !allOn; }); setC({ sel: n }); }, ocAllLabel: allOn ? 'Alles aufheben' : 'Alles auswählen', ocAllBg: allOn ? 'var(--hl,#ff0082)' : '#43356f', ocAllX: allOn ? '16px' : '2px',
ocRows: this.OCFG_TABS.map((t) => { const n = B.cnt[t[0]] || 0; const on = !!sel[t[0]] && n > 0; const isO = C.open === t[0]; return { border: isO ? 'var(--hl,#ff0082)' : '#2c2252', tileBg: isO ? '#1c1440' : '#120d2a', nBg: isO ? 'var(--hl,#ff0082)' : 'rgba(255,255,255,.05)', nCol: isO ? 'var(--qi,#ffffff)' : '#b3a8ff', rot: isO ? '180deg' : '0deg', openAria: isO ? 'true' : 'false', openTip: isO ? 'Werte ausblenden' : 'Werte anzeigen', openVals: () => setC({ open: isO ? null : t[0], q: '' }), name: t[1], n: n ? n.toLocaleString('de-DE') + (n === 1 ? ' Wert' : ' Werte') : 'leer', on: on ? 'true' : 'false', empty: !n, op: n ? '1' : '.45', bg: on ? 'var(--hl,#ff0082)' : '#43356f', x: on ? '16px' : '2px', flip: () => setC({ sel: Object.assign({}, sel, { [t[0]]: !sel[t[0]] }) }), isOpen: isO, isTile: !isO }; }).sort((a, b) => (b.isOpen ? 1 : 0) - (a.isOpen ? 1 : 0)),
ocHasErr: !!C.err, ocErr: C.err || '' }; })(),
pickObsLogs: (e) => { const fs = Array.from((e && e.target && e.target.files) || []); if (e && e.target) e.target.value = ''; this.readObsLogs(fs); },
...this.sysVals(s),
...this.odVals(s),
...this.obVals(s), ...this.pkVals(s), ...this.xferVals(s),
...(this.profKeySync(), {}),
...(() => { const O = s.obsLogs; const res = (O && O.results) || []; if (res.length) this.lgAnimSoon(); const C = { bad: '#ff6b86', warn: '#ffb86b', tip: '#6aa8ff', ok: '#3ddc84' }; const M = (r) => { const F = r.findings || []; const sc = r.score == null ? 100 : r.score; const n = (k) => F.filter((f) => f.sev === k).length; return { key: r.title + '|' + sc, title: r.title, sub: r.sub, setup: r.setup, stats: r.stats, warn: r.warn, hasWarn: r.warn.length > 0, border: r.bad || sc < 60 ? 'rgba(255,107,134,.55)' : '#2c2252', score: String(sc), scoreCol: this.lgCol(sc), grade: sc >= 90 ? 'Sehr gut' : sc >= 75 ? 'Gut' : sc >= 55 ? 'Verbesserungswürdig' : 'Kritisch', counts: [n('bad') && n('bad') + ' Problem' + (n('bad') > 1 ? 'e' : ''), n('warn') && n('warn') + ' Warnung' + (n('warn') > 1 ? 'en' : ''), n('tip') && n('tip') + ' Tipp' + (n('tip') > 1 ? 's' : ''), n('ok') && n('ok') + ' in Ordnung'].filter(Boolean).join(' · ') || 'Keine Auffälligkeiten', findings: F.map((f) => ({ title: f.title, text: f.text, cat: f.cat, more: f.more, hasMore: !!f.more, col: C[f.sev] })) }; }; return { lgPickLabel: O && O.results ? 'Neu einlesen' : 'Log-Ordner wählen', lgHas: res.length > 0, lgNone: !res.length, lgInfo: !O ? 'Noch kein OBS-Ordner gewählt' : O.status === 'loading' ? 'Lese Log-Dateien …' : O.status === 'err' ? O.msg : 'Neuestes Log · ' + res.length + ' von ' + O.total + ' Log-Dateien ausgewertet',
lgHasMore: res.length > 1, lgMoreLabel: 'Weitere Log-Auswertungen (' + (res.length - 1) + ')', lgMore: !!s.lgMore && res.length > 1, lgMoreOpen: () => this.setState({ lgMore: true }), lgMoreClose: () => this.setState({ lgMore: false }), lgMoreBg: (e) => { if (e.target === e.currentTarget) this.setState({ lgMore: false }); }, lgStop: () => {}, lgMoreInfo: 'die ' + Math.min(res.length, 10) + ' neuesten von ' + ((O && O.total) || 0) + ' Logs',
lgMoreList: res.slice(0, 10).map(M),
lgList: res.slice(0, 1).map(M) }; })(),
...(() => { const P = this.perf || { buf: [] }; const B = P.buf.slice(-120); const last = B[B.length - 1]; const con = !!(this.perf && this.perf.timer); const S = P.sess;
const line = (k, maxv) => { const mx = Math.max(maxv || 0, ...B.map((x) => x[k] || 0), 1); return B.map((x, i) => (B.length > 1 ? (i / (B.length - 1) * 200).toFixed(1) : 0) + ',' + (44 - (x[k] || 0) / mx * 40).toFixed(1)).join(' '); };
const tile = (label, k, unit, col, maxv, warn, fmtf) => { const v = last ? last[k] : 0; return { label: label, val: last ? (fmtf ? fmtf(v) : String(v).replace('.', ',')) + unit : '–', pts: line(k, maxv), col: col, valCol: last && warn && warn(v) ? '#ff6b86' : '#ffffff' }; };
const target = Math.round(B.reduce((a, x) => Math.max(a, x.fps), 0)) || 60;
return { perfCon: con, perfNoCon: !con, perfLive: !!(last && last.live), perfSessOn: !!S, perfSessOff: !S, perfSessInfo: S ? S.name + ' · läuft seit ' + Math.floor((Date.now() - S.start) / 60000) + ' min · ' + S.events.length + ' Ereignisse' + (S.auto ? ' · endet automatisch mit dem Stream' : '') : 'Keine Session aktiv – startet automatisch, wenn der Stream live geht',
perfTiles: [tile('CPU', 'cpu', ' %', '#7aa7ff', 100, (v) => v > 85), tile('FPS', 'fps', '', '#3ddc84', target, (v) => v < target * 0.9), tile('Render-Zeit', 'render', ' ms', '#c59cff', 1000 / target, (v) => v > 1000 / target * 0.8), tile('Upload', 'kbps', ' kbit/s', '#ffb86b', 0, null, (v) => Number(v).toLocaleString('de-DE')), tile('Verlorene Frames (Netz)', 'net', ' %', '#ff6b86', 5, (v) => v > 1), tile('Render-Verzögerung', 'lag', ' %', '#ff9ec4', 5, (v) => v > 1), tile('Encoder überlastet', 'enc', ' %', '#ffd24d', 5, (v) => v > 1), tile('Speicher (OBS)', 'mem', ' MB', '#6fd3c1', 0)],
perfStartBtn: () => this.perfStart('manuell', false), perfStopBtn: () => this.perfStop(true), perfNow: () => { const S2 = this.perf && this.perf.sess; if (!S2) return; const sum = this.perfSummary(S2); this.setState({ perfSum: { id: S2.id, name: S2.name + ' (Zwischenstand)', start: S2.start, end: Date.now(), sum: sum } }); },
perfList: (s.perfSessions || []).map((x) => ({ name: x.name, info: (x.sum.durTxt + ' · Ø ' + x.sum.fpsAvg + ' FPS · Ø CPU ' + x.sum.cpuAvg + ' % · ' + x.sum.momentCount + ' auffällige Momente').replace(/(\d)\.(\d)/g, '$1,$2'), open: () => this.setState({ perfSum: x }), del: () => this.setState((st) => ({ perfSessions: (st.perfSessions || []).filter((y) => y.id !== x.id) })) })), perfHasList: (s.perfSessions || []).length > 0 }; })(),
...(() => { const X = s.perfSum; if (!X) return { psOpen: false, psStats: [], psMoments: [], psBtns: [], psTips: [] }; const R = X.sum; const tm = (t) => new Date(t).toLocaleTimeString('de-DE');
return { psOpen: true, psTitle: X.name, psSub: new Date(X.start).toLocaleString('de-DE') + ' – ' + tm(X.end) + ' · ' + R.durTxt, psClose: () => this.setState({ perfSum: null }),
psStats: [['Ø CPU', R.cpuAvg + ' %'], ['Max. CPU', R.cpuMax + ' %'], ['Ø FPS', String(R.fpsAvg)], ['Min. FPS', String(R.fpsMin)], ['Ø Render-Zeit', R.renderAvg + ' ms'], ['Render-Verzögerung', R.lagAvg + ' %'], ['Encoder überlastet', R.encAvg + ' %'], ['Verlorene Frames (Netz)', R.netAvg + ' %'], ['Ø Upload', R.kbpsAvg.toLocaleString('de-DE') + ' kbit/s'], ['Max. Upload', R.kbpsMax.toLocaleString('de-DE') + ' kbit/s'], ['Max. Speicher', R.memMax + ' MB'], ['Ereignisse', String(R.events)]].map((x) => ({ k: x[0], v: /kbit/.test(x[1]) ? x[1] : x[1].replace(/(\d)\.(\d)/g, '$1,$2') })),
psHasMoments: R.moments.length > 0, psNoMoments: !R.moments.length, psMoments: R.moments.map((m) => ({ when: tm(m.from) + (m.to > m.from ? ' – ' + tm(m.to) : ''), why: m.why.replace(/(\d)\.(\d)/g, '$1,$2'), ev: m.events.length ? 'Kurz davor: ' + m.events.join(', ') : 'Kein Button oder Szenenwechsel direkt davor' })), psMore: R.momentCount > R.moments.length ? '… und ' + (R.momentCount - R.moments.length) + ' weitere' : '',
psHasBtns: R.btns.length > 0, psBtns: R.btns.map((b) => ({ label: b.label, info: (b.runs + '× ausgelöst · ' + b.hits + '× mit Einbruch danach · CPU danach Ø ' + b.cpuAfter + ' % (' + (b.delta >= 0 ? '+' : '') + b.delta + ')').replace(/(\d)\.(\d)/g, '$1,$2'), col: b.hits ? '#ff6b86' : '#a49fcf' })), psTips: R.tips.map((t) => ({ t: t })) }; })(),
openDash: () => this.guard(() => { this.setState({ view: 'dash', editorOpen: false }); const T = (this.tw || {})[this.state.activePid]; const TC = this.state.topCats; if (T && (!TC || Date.now() - (TC.at || 0) > 600000)) this.twTopCats(); }), dashBg: s.view === 'dash' ? '#221d48' : 'transparent', perfTabDummy: 0, dashOnCls: s.view === 'dash' ? 'on' : '', dashBorder: s.view === 'dash' ? 'var(--hl,#ff0082)' : '#35295f',
...((s.view === 'dash' || !this._dashLast) ? (this._dashLast = this.dashVals()) : this._dashLast),
editorOpen: editorOpen,
profile: pr ? { name: pr.name || 'Profil', sub: pr.tw ? (pr.login || '[TWITCH-NAME]') : ((pr.yt || pr.kick) ? '' : 'Kein Konto verbunden'), tw: pr.tw, yt: pr.yt, kick: pr.kick, avatar: pr.avatar, initial: (pr.name || 'P').charAt(0).toUpperCase() } : { name: 'Kein Profil aktiv', sub: 'Profil auswählen', tw: false, yt: false, kick: false, avatar: '', initial: '?' },
hasAvatar: !!(pr && pr.avatar), noAvatar: !(pr && pr.avatar),
sideDot: pr ? '#e4ff00' : '#ff3b5c', sideGlow: pr ? 'rgba(228,255,0,.7)' : 'rgba(255,59,92,.85)', sideAria: pr ? 'true' : 'false',
sideDotTitle: pr ? 'Profil aktiv – klicken zum Deaktivieren' : 'Kein Profil aktiv – klicken zum Aktivieren',
toggleSideProfile: () => { if (pr) { this.setState({ activePid: null }); this.log('System', 'Profil „' + pr.name + '“ deaktiviert'); } else { const p0 = s.profiles.find((x) => x.id === s.lastPid) || s.profiles[0]; if (p0) { this.setState({ activePid: p0.id, lastPid: p0.id }); this.log('System', 'Profil „' + p0.name + '“ aktiviert'); } } },
twPill: (() => { const T = (this.tw || {})[s.activePid]; const C = s.twChat || {}; if (!T) return 'Twitch getrennt'; return C.es === 'on' && C.chat === 'on' ? 'Twitch verbunden' : 'Twitch teilweise'; })(),
twDot: (() => { const T = (this.tw || {})[s.activePid]; const C = s.twChat || {}; if (!T) return '#ff8fa6'; return C.es === 'on' && C.chat === 'on' ? '#5fe08a' : '#ffb86b'; })(),
twRows: (() => { const T = (this.tw || {})[s.activePid]; const C = s.twChat || {}; const st = (x) => ({ on: ['Verbunden', '#5fe08a'], connecting: ['Verbindet …', '#ffb86b'], error: ['Fehler', '#ff8fa6'] })[x] || ['Getrennt', '#8d87c0'];
const row = (name, desc, x, extra) => { const a = st(x); return { name: name, desc: desc, status: extra || a[0], color: a[1] }; };
const sc = T && T.scopes ? T.scopes.length + ' von ' + (T.want || T.scopes.length) : '';
return [row('Konto', T ? 'Angemeldet als ' + (T.user.display_name || T.user.login) : 'Nicht angemeldet', T ? 'on' : 'off'),
row('Twitch API', 'Befehle wie Chat senden, Timeout, Umfragen', T ? 'on' : 'off', T ? 'Bereit' : ''),
row('EventSub', 'Live-Ereignisse von Twitch (Verbindung)', T ? (C.es || 'off') : 'off'),
row('Twitch Chat', 'Chat mitlesen – nötig für Commands', T ? (C.chat || 'off') : 'off'),
row('Berechtigungen', T ? (T.scopes && T.scopes.length < (T.want || 0) ? 'Nicht alle erteilt – neu verbinden' : 'Alles, was die Blöcke brauchen') : 'Nach dem Login', T && T.scopes ? (T.scopes.length >= (T.want || 0) ? 'on' : 'error') : 'off', sc || ''),
(() => { const B = (this.twBot || {})[s.activePid]; const be = (this._twErr || {})['bot' + s.activePid]; const needAnn = B && B.scopes && ['moderator:manage:announcements', 'channel:manage:redemptions', 'moderator:manage:shoutouts'].some((x) => B.scopes.indexOf(x) < 0); if (!B) return row('Bot-Konto', 'Nicht verbunden – optional, für Antworten als Bot', 'off'); if (be) return row('Bot-Konto', (B.user.display_name || B.user.login) + ' – ' + be, 'error'); if (needAnn) return row('Bot-Konto', (B.user.display_name || B.user.login) + ' – für die neuen Berechtigungen einmal neu verbinden', 'connecting', 'Neu verbinden'); return row('Bot-Konto', 'Angemeldet als ' + (B.user.display_name || B.user.login), 'on'); })()]; })(),
twErrText: (s.twChat || {}).err || '', twHasErrText: !!(s.twChat || {}).err, twNotConn: !(this.tw || {})[s.activePid] || !(this.twBot || {})[s.activePid], twConnLabel: !(this.tw || {})[s.activePid] ? 'Im Profil verbinden' : 'Bot-Konto im Profil verbinden',
openTwConnect: () => this.guard(() => this.setState({ view: 'settings', setTab: 'profile', openPid: s.activePid, editorOpen: false })),
profileZ: s.profileMenu ? '25' : 'auto', plusZ: s.plusMenu ? '25' : 'auto', cplusZ: s.cplusMenu ? '25' : 'auto',
isProfileTab: s.setTab === 'profile' && s.view === 'settings',
profileCards: s.profiles.map((p) => {
const on = p.id === s.activePid;
const open = s.openPid === p.id;
const upd = (patch) => this.updProfile(p.id, patch);
return {
name: p.name || 'Profil', nameRaw: p.name, sub: p.tw ? (p.login || '[TWITCH-NAME]') : ((p.yt || p.kick) ? '' : 'Kein Konto verbunden'),
tw: p.tw, yt: p.yt, kick: p.kick, avatar: p.avatar, hasAvatar: !!p.avatar, noAvatar: !p.avatar, initial: (p.name || 'P').charAt(0).toUpperCase(),
open: open, aria: open ? 'true' : 'false', chevron: open ? 'rotate(180deg)' : 'none', hint: open ? 'Zuklappen' : 'Bearbeiten',
border: on ? HL : '#5a5480',
statusLabel: on ? 'Aktiv' : 'Inaktiv', statusColor: on ? '#7fe3a3' : '#a49fcf', statusBg: on ? this.tint(HL, 0.12) : '#262050',
dot: on ? '#e4ff00' : '#ff3b5c', glow: on ? 'rgba(228,255,0,.7)' : 'rgba(255,59,92,.85)', ariaOn: on ? 'true' : 'false',
dotTitle: on ? 'Aktiv – klicken zum Deaktivieren' : 'Klicken, um dieses Profil zu aktivieren',
toggleActive: () => { if (on) { this.setState({ activePid: null }); this.log('System', 'Profil „' + p.name + '“ deaktiviert'); } else { this.setState({ activePid: p.id, lastPid: p.id }); this.log('System', 'Profil „' + p.name + '“ aktiviert'); } },
toggleCard: () => this.setState({ openPid: open ? null : p.id }),
setName: (e) => upd({ name: e.target.value }),
pickAvatar: (e) => this.readImage(e, (url) => upd({ avatar: url })),
removeAvatar: () => upd({ avatar: '' }),
accounts: [['tw', 'Twitch', 'isTw', (p.login || '[TWITCH-NAME]') + ' · verbunden', 'Für Chat, Kanalpunkte, Follows, Subs und Raids'], ['bot', 'Twitch Bot-Konto', 'isTw', '[BOT-NAME] · verbunden', 'Optional: eigener Account, der im Chat schreibt']].map((x) => {
const isBot = x[0] === 'bot'; const BT = (this.twBot || {})[p.id]; const con = isBot ? !!BT : !!p[x[0]];
return { label: x[1], isTw: x[2] === 'isTw', isYt: x[2] === 'isYt', isKick: x[2] === 'isKick', connected: con, notConnected: !con, status: con ? (isBot ? (BT.user.display_name || BT.user.login || p.botLogin || 'Bot') + ' · verbunden' : x[3]) : x[4], statusColor: con ? '#7fe3a3' : '#a49fcf', showBotToggle: isBot && con, connect: () => this.twOpen(p.id, x[0]), change: () => this.twOpen(p.id, x[0]), disconnect: () => { if (isBot) { if (this.twBot) delete this.twBot[p.id]; upd({ bot: false, botChat: false, botLogin: '', botName: '' }); } else { upd({ [x[0]]: false }); if (this.tw && this.tw[p.id]) { delete this.tw[p.id]; this.twChatStop(); } } this.notify(x[1] + ' getrennt'); } };
}),
botAria: p.botChat ? 'true' : 'false', botTrack: p.botChat ? HL : '#43356f', botKnobBg: '#ffffff', botKnob: p.botChat ? '23px' : '3px',
flipBot: () => upd({ botChat: !p.botChat }),
canDelete: true,
askDelete: () => this.setState({ confirm: { kind: 'profile', id: p.id, typed: '' } })
};
}),
addProfile: () => { const id = 'p' + (this.uid++); this.setState((st) => ({ profiles: st.profiles.concat([{ id: id, name: 'Neues Profil', login: '', tw: false, yt: false, kick: false, bot: false, botChat: false, avatar: '' }]), openPid: id })); this.log('System', 'Neues Profil erstellt'); },
profileSwitch: s.profiles.map((p) => ({ name: p.name || 'Profil', mark: p.id === s.activePid ? 'aktiv' : '', dot: p.id === s.activePid ? '#e4ff00' : '#ff3b5c', pick: () => { this.setState({ activePid: p.id, lastPid: p.id, profileMenu: false }); this.log('System', 'Profil „' + p.name + '“ aktiviert'); } })),
profileMenu: s.profileMenu,
toggleProfileMenu: () => this.setState({ profileMenu: !s.profileMenu, plusMenu: false, cplusMenu: false, menuId: null, btnMenu: null, cgMenu: null }),
...(() => { const D = s.profDlg; if (!D) return { pdOpen: false, pdRows: [] }; const sel = D.sel || {}; const P = D.parts || []; const imp = D.mode === 'import';
const ids = []; P.forEach((g) => { ids.push(g.key); (g.subs || []).forEach((x) => ids.push(x.id)); }); const allOn = ids.every((k) => sel[k]); const anyOn = ids.some((k) => sel[k]);
const setSel = (o) => this.setState((st) => ({ profDlg: Object.assign({}, st.profDlg, { sel: Object.assign({}, st.profDlg.sel, o) }) }));
const sw = (on) => ({ aria: on ? 'true' : 'false', bg: on ? 'var(--hl,#ff0082)' : '#35295f', left: on ? '21px' : '3px' });
const rows = []; P.forEach((g) => { const subs = g.subs || []; const gOn = subs.length ? subs.some((x) => sel[x.id]) : !!sel[g.key];
rows.push(Object.assign({ name: g.name, hint: g.hint || (subs.length ? subs.filter((x) => sel[x.id]).length + ' von ' + subs.length + ' ausgewählt' : ''), hasHint: !!(g.hint || subs.length), hintCol: g.warn ? '#ffb020' : '#8d87c0', pad: '8px', fs: '14px', fw: '700', col: '#ecebff', toggle: () => { const o = { [g.key]: !gOn }; subs.forEach((x) => { o[x.id] = !gOn; }); setSel(o); } }, sw(gOn)));
subs.forEach((x) => rows.push(Object.assign({ name: x.name, hint: x.hint || '', hasHint: !!x.hint, hintCol: '#8d87c0', pad: '30px', fs: '13px', fw: '600', col: sel[x.id] ? '#ecebff' : '#8d87c0', toggle: () => { const o = { [x.id]: !sel[x.id] }; const after = subs.some((y) => (y.id === x.id ? !sel[x.id] : sel[y.id])); o[g.key] = after; setSel(o); } }, sw(!!sel[x.id])))); });
const A = sw(allOn); const nm = imp ? (((D.data || {}).profile || {}).name || 'Profil') : ((s.profiles.find((x) => x.id === s.activePid) || {}).name || 'Profil');
return { pdOpen: true, pdRows: rows, pdTitle: imp ? 'Profil „' + nm + '“ importieren' : 'Profil „' + nm + '“ exportieren', pdIntro: imp ? 'Wähle aus, was aus der Datei übernommen wird. Alles, was du ausschaltest, bleibt so wie es gerade ist.' : 'Wähle aus, was in die Datei kommt.', pdAllLabel: allOn ? 'Alles aufheben' : 'Alles auswählen', pdAllAria: A.aria, pdAllBg: A.bg, pdAllLeft: A.left,
pdToggleAll: () => this.setState((st) => ({ profDlg: Object.assign({}, st.profDlg, { sel: this.profAllSel(P, !allOn) }) })), pdCancel: () => this.setState({ profDlg: null }),
pdOkLabel: imp ? 'Importieren' : 'Exportieren', pdOkDis: !anyOn && !imp, pdOkOp: !anyOn && !imp ? '.45' : '1',
pdOk: () => { const sl = Object.assign({}, sel); this.setState({ profDlg: null }); if (imp) this.applyImport(Object.assign({}, D.data), sl, D.cb); else this.doExportProfile(sl); } }; })(),
exportProfile: () => this.xferOpen('export', 'profile'),
importProfile: () => this.xferOpen('import', 'profile'),
pickAvatar: (e) => { this.setState({ profileMenu: false }); if (pr) this.readImage(e, (url) => this.updProfile(pr.id, { avatar: url })); },
openProfileSettings: () => this.guard(() => this.setState({ profileMenu: false, view: 'settings', setTab: 'profile', editorOpen: false, openPid: s.activePid })),
plusMenu: s.plusMenu,
togglePlus: () => this.setState({ plusMenu: !s.plusMenu, profileMenu: false, menuId: null, btnMenu: null }),
createDeck: () => this.setState({ plusMenu: false, modal: { mode: 'create', name: '', iconType: 'emoji', emoji: '🫨', image: '' } }),
importDeck: () => this.pkOpenImport(),
anyMenu: s.profileMenu || s.plusMenu || s.cplusMenu || s.presetMenu || !!s.menuId || !!s.btnMenu || !!s.cgMenu,
closeMenus: () => this.setState({ profileMenu: false, plusMenu: false, cplusMenu: false, presetMenu: false, menuId: null, btnMenu: null, cgMenu: null }),
decks: decks,
deckEndLine: over && over.kind === 'deck' && over.index === s.decks.length ? accent : 'transparent',
deckEndOver: (e) => { if (!this.drag || this.drag.kind !== 'deck') return; e.preventDefault(); this.setOver('deck', s.decks.length); },
deckEndDrop: (e) => { e.preventDefault(); this.dropDeck(s.decks.length); },
dragEnd: () => this.end(),
openSettings: () => this.guard(() => this.setState({ view: 'settings', editorOpen: false })),
settingsBg: s.view === 'settings' ? '#221d48' : '#211941', settingsOnCls: s.view === 'settings' ? 'on' : '', settingsBorder: s.view === 'settings' ? 'var(--hl,#ff0082)' : '#35295f',
setTabs: extV ? this.extNavRows(s, extList, curExt) : this.TABS.map((t) => ({ name: t.name, isItem: true, isHead: false, hasVer: false, ver: '', op: '1', hasDot: false, hasTag: false, bg: t.id === s.setTab ? '#221d48' : 'transparent', onCls: t.id === s.setTab ? 'on' : '', border: t.id === s.setTab ? 'var(--hl,#ff0082)' : 'transparent', pick: () => this.setState({ setTab: t.id }) })),
setTitle: tab.name, setDesc: tab.desc,
setRows: this.settingsRows(tab.id), ...this.rwmVals(s, tab.id),
extHasToggle: !!curExt, extAria: extOn ? 'true' : 'false', extTrack: extOn ? 'var(--hl,#ff0082)' : '#43356f', extKnob: extOn ? '23px' : '3px',
extFlip: () => { if (!curExt) return; const nv = !extOn; this.setState((st) => ({ tg: Object.assign({}, st.tg, { [curExt.key]: nv }) })); this.notify('Extension „' + curExt.name + '“ ' + (nv ? 'aktiviert' : 'deaktiviert')); this.log('System', 'Extension ' + curExt.name + (nv ? ' aktiviert' : ' deaktiviert')); },
extHasRemove: !!curExt, extExportOpen: () => { if (curExt) this.setState({ extExport: { id: curExt.id, decks: [] } }); }, extBuiltin: !!curExt && curExt.builtin, extRemoveDis: !!curExt && curExt.builtin, extRemoveOp: curExt && curExt.builtin ? '.4' : '1', extRemoveCur: curExt && curExt.builtin ? 'not-allowed' : 'pointer',
extRemove: () => { if (!curExt || curExt.builtin) return; this.setState({ confirm: { kind: 'ext', id: curExt.id } }); },
modalOpen: !!m,
modalTitle: m ? (m.kind === 'cmd' ? (m.mode === 'edit' ? 'Command-Gruppe' : 'Neue Command-Gruppe') : (m.mode === 'edit' ? 'Deck-Einstellungen' : 'Neues Deck')) : '',
saveLabel: m && m.mode === 'edit' ? 'Speichern' : (m && m.kind === 'cmd' ? 'Gruppe erstellen' : 'Deck erstellen'),
deleteLabel: m && m.kind === 'cmd' ? 'Gruppe löschen' : 'Deck löschen',
namePlaceholder: m && m.kind === 'cmd' ? 'z. B. Chat-Commands' : 'z. B. Gameplay',
iconTypeCols: m && m.kind === 'cmd' ? '2' : '3',
isEdit: !!(m && m.mode === 'edit'),
draft: m || { name: '', emoji: '', image: '' },
dIsEmoji: !!m && m.iconType === 'emoji', dIsPreview: !!m && m.iconType === 'preview', dIsImage: !!m && m.iconType === 'image',
draftHasImage: !!(m && m.image), draftNoImage: !(m && m.image),
draftCols: mDeck ? mDeck.cols : 4, draftRows: mDeck ? mDeck.rows : 3,
draftCells: mDeck ? this.cellsOf(mDeck) : new Array(12).fill(0).map((x, i) => ({ color: '#2a2550', gc: (i % 4 + 1) + ' / span 1', gr: (Math.floor(i / 4) + 1) + ' / span 1' })),
setDraftName: (e) => this.setDraft({ name: e.target.value }), setDraftDid: (e) => this.setDraft({ did: e.target.value }), ...((de) => ({ didErr: de, didHasErr: !!de, didBorder: de ? '#ff3b5c' : '' }))(m && /\s/.test(m.did || '') ? 'Keine Leerzeichen erlaubt – so kann nicht gespeichert werden' : m && m.did && s.decks.some((d) => d.id !== m.deckId && String(d.deckId || '').toLowerCase() === String(m.did).trim().toLowerCase()) ? 'Diese Deck-ID gibt es schon' : ''), isDeckDraft: !!m && m.kind !== 'cmd',
iconTypes: (m && m.kind === 'cmd' ? [['emoji', 'Emoji'], ['image', 'Eigenes Bild']] : [['emoji', 'Emoji'], ['preview', 'Deck-Vorschau'], ['image', 'Eigenes Bild']]).map((x) => { const on = !!m && m.iconType === x[0]; return { name: x[1], ariaOn: on ? 'true' : 'false', bg: on ? '#2a2456' : '#261d4a', border: on ? 'var(--hl,#ff0082)' : '#332d60', pick: () => this.setDraft({ iconType: x[0] }) }; }),
emojiTabs: this.EMOJI.map((c, i) => ({ name: c.name, icon: this.TABICON[i], ariaOn: i === s.emojiCat ? 'true' : 'false', bg: i === s.emojiCat ? '#2e2860' : 'transparent', pick: () => this.setState({ emojiCat: i }) })),
emojiCatName: cat.name,
emojiList: cat.list.map((em) => ({
emoji: em,
bg: (emojiPickTarget ? (bb && bb.emoji === em) : (m && m.emoji === em)) ? 'rgba(124,108,255,.35)' : 'transparent',
pick: () => { if (emojiPickTarget) this.updBm((b) => Object.assign({}, b, { emoji: em, iconType: 'emoji' })); else this.setDraft({ emoji: em }); }
})),
pickDraftImage: (e) => this.readImage(e, (url) => this.setDraft({ image: url, iconType: 'image' })),
closeModal: () => this.setState({ modal: null }),
saveModal: () => {
if (m.kind === 'cmd') {
const nm = (m.name || '').trim() || 'Neue Gruppe';
const it = m.iconType === 'image' && !m.image ? 'emoji' : m.iconType;
if (m.mode === 'edit') this.setState((st) => ({ modal: null, cmdGroups: st.cmdGroups.map((g) => (g.id === m.deckId ? Object.assign({}, g, { name: nm, iconType: it, emoji: m.emoji, image: m.image }) : g)) }));
else { const id = 'c' + (this.uid++); this.setState((st) => ({ modal: null, cmdGroups: st.cmdGroups.concat([{ id: id, name: nm, iconType: it, emoji: m.emoji, image: m.image, active: true, cmds: [] }]), cgId: id, view: 'cmds', editorOpen: false })); this.log('Command', 'Command-Gruppe „' + nm + '“ erstellt'); }
return;
}
const name = (m.name || '').trim() || 'Neues Deck';
const did = String(m.did || '').trim(); if (/\s/.test(m.did || '')) { this.notify('Die Deck-ID darf keine Leerzeichen enthalten'); return; } if (did && s.decks.some((d) => d.id !== m.deckId && String(d.deckId || '').toLowerCase() === did.toLowerCase())) { this.notify('Die Deck-ID „' + did + '“ gibt es schon'); return; }
if (m.mode === 'edit') { this.updateDeck(m.deckId, (d) => Object.assign({}, d, { name: name, iconType: m.iconType === 'image' && !m.image ? d.iconType : m.iconType, emoji: m.emoji, image: m.image, deckId: did || d.deckId })); this.setState({ modal: null }); }
else { const id = 'd' + (this.uid++); this.setState((st) => ({ modal: null, decks: st.decks.concat([{ id: id, deckId: did || this.nextDeckId(), name: name, iconType: m.iconType === 'image' && !m.image ? 'emoji' : m.iconType, emoji: m.emoji, image: m.image, cols: 4, rows: 3, active: true, slots: new Array(12).fill(null) }]), deckId: id, view: 'decks', btnId: null, editorOpen: false })); }
},
askDeleteDraft: () => this.setState({ confirm: { kind: m.kind === 'cmd' ? 'cgroup' : 'deck', id: m.deckId } }),
confirmOpen: !!(cDeck || cBtn || cProf || cGrp || cExt || cCmd || cBlk),
twChatLabel: { on: 'Twitch-Chat live', connecting: 'Twitch-Chat verbindet …', error: 'Twitch-Chat: Fehler' }[(s.twChat || {}).status] || 'Twitch-Chat aus', twChatDot: { on: '#e4ff00', connecting: '#ffb86b', error: '#ff3b5c' }[(s.twChat || {}).status] || '#5a5480', twChatColor: (s.twChat || {}).status === 'on' ? '#ecebff' : '#a49fcf', twChatTitle: (s.twChat || {}).err || ((s.twChat || {}).status === 'on' ? 'Commands reagieren auf deinen Twitch-Chat' : 'Verbinde Twitch unter Einstellungen › Profile und Accounts'),
twOpen: !!s.twDlg, twIsBot: !!(s.twDlg && s.twDlg.kind === 'bot'), twTitle: s.twDlg && s.twDlg.kind === 'bot' ? 'Bot-Konto verbinden' : 'Mit Twitch verbinden', twLoginWho: s.twDlg && s.twDlg.kind === 'bot' ? ' – mit dem Bot-Konto' : '', twCopyUrl: () => { this.copyText((s.twDlg || {}).url || ''); this.notify('Link kopiert'); }, twOpenUrl: () => this.openUrl((s.twDlg || {}).url || 'https://www.twitch.tv/activate'), twStepStart: !!s.twDlg && s.twDlg.step === 'start', twStepWait: !!s.twDlg && s.twDlg.step === 'wait', twStepCode: !!s.twDlg && s.twDlg.step === 'code', twStepDone: !!s.twDlg && s.twDlg.step === 'done',
twClientId: s.twDlg ? s.twDlg.clientId || '' : '', twShowCid: !!(s.twDlg && s.twDlg.showCid), twCode: s.twDlg ? s.twDlg.userCode || '' : '', twUrl: s.twDlg ? s.twDlg.url || '' : '', twUser: s.twDlg ? s.twDlg.user || '' : '', twErr: s.twDlg ? s.twDlg.err || '' : '', twHasErr: !!(s.twDlg && s.twDlg.err),
setTwClientId: (e) => this.twSet({ clientId: e.target.value }), twStart: () => this.twStart(), twClose: () => this.twClose(),
twCopyCode: () => { this.copyText(s.twDlg.userCode); this.notify('Code kopiert'); },
setupOpen: !!s.setup || !s.profiles.length,
...(() => { const S = s.setup || { step: 1 }; const st = S.step || 1; const pr2 = s.profiles.find((x) => x.id === S.pid) || {}; const o = s.obsConns[0] || { name: 'Streaming-PC', host: 'localhost', port: '4455', pass: '' }; const LV = (o.id && s.obsLive[o.id]) || {};
const steps = ['Profil', 'Twitch', 'OBS', 'Backups'];
return {
suSteps: steps.map((n, i) => ({ n: String(i + 1), name: n, bg: i + 1 < st ? 'var(--hl,#ff0082)' : i + 1 === st ? '#8b7bff' : '#261d4a', color: i + 1 < st ? 'var(--qi,#ffffff)' : '#ffffff', text: i + 1 === st ? '#ffffff' : '#8d87c0', line: i + 1 < st ? 'var(--hl,#ff0082)' : '#35295f', notLast: i < steps.length - 1 })),
suOrigins: ['Neu dabei', 'SAMMI', 'Streamer.bot'].map((n) => { const on = ((s.val || {}).origin || 'Neu dabei') === n; return { name: n, on: on ? 'true' : 'false', bg: on ? 'var(--hl,#ff0082)' : 'transparent', col: on ? 'var(--qi,#ffffff)' : '#c9c4ef', pick: () => this.setState((st2) => ({ val: Object.assign({}, st2.val, { origin: n }) })) }; }), suOriginHint: ((s.val || {}).origin || 'Neu dabei') === 'SAMMI' ? 'Wir zeigen dir bei Variablen, wie sie in SAMMI hießen (z. B. global.Main.current_scene → obs.current_scene). Gelbe und weiße Felder funktionieren wie gewohnt.' : ((s.val || {}).origin === 'Streamer.bot' ? 'Wir zeigen dir bei Variablen, wie sie in Streamer.bot hießen (z. B. currentScene → obs.current_scene).' : 'Kein Problem – Hilfetexte erklären alles von Grund auf. Ändern kannst du das jederzeit unter Einstellungen › Allgemeines.'),
su1: st === 1, su2: st === 2, su3: st === 3, su4: st === 4, suBack: st > 1, suNextLabel: st === 4 ? 'Fertig' : st === 1 ? 'Profil anlegen' : 'Weiter', suSkip: st === 2 || st === 3,
suName: S.name || '', setSuName: (e) => this.setupSet({ name: e.target.value, err: '' }), suKey: (e) => { if (e.key === 'Enter') this.setupNext(); },
suAvatar: S.avatar || '', suHasAvatar: !!S.avatar, suNoAvatar: !S.avatar, suInitial: ((S.name || 'P').trim().charAt(0) || 'P').toUpperCase(),
suImport: (e) => { const f = e.target.files && e.target.files[0]; if (f) { this.xferOpen('import', 'profile'); setTimeout(() => this.xferFile(f), 0); } if (f) this._xferCb = ((id) => { const pp = this.state.profiles.find((x) => x.id === id) || {}; this.setupSet({ step: 2, pid: id, name: pp.name || '', avatar: pp.avatar || '', err: '' }); }); e.target.value = ''; },
suPickAvatar: (e) => this.readImage(e, (url) => this.setupSet({ avatar: url })),
suErr: S.err || '', suHasErr: !!S.err,
suNext: () => this.setupNext(), suPrev: () => this.setupSet({ step: Math.max(1, st - 1), err: '' }),
suTw: !!pr2.tw, suTwLabel: pr2.tw ? 'Verbunden' + (pr2.login ? ' als ' + pr2.login : '') : 'Verbinden', suTwConnect: () => { if (!pr2.tw) this.twOpen(S.pid); },
suYt: !!pr2.yt, suKick: !!pr2.kick,
suYtToggle: () => this.setState((x) => ({ profiles: x.profiles.map((pp) => (pp.id === S.pid ? Object.assign({}, pp, { yt: !pp.yt }) : pp)) })),
suKickToggle: () => this.setState((x) => ({ profiles: x.profiles.map((pp) => (pp.id === S.pid ? Object.assign({}, pp, { kick: !pp.kick }) : pp)) })),
suYtLabel: pr2.yt ? 'Verbunden (Attrappe)' : 'Verbinden', suKickLabel: pr2.kick ? 'Verbunden (Attrappe)' : 'Verbinden',
suObsName: o.name || '', setSuObsName: (e) => this.suObsPatch({ name: e.target.value }),
suBackupPath: s.val.backupPath || '', suBackupPick: () => this.pickPath('folder', (v) => this.setState((st) => ({ val: Object.assign({}, st.val, { backupPath: v }) }))), setSuBackupPath: (e) => { const v = e.target.value; this.setState((x) => ({ val: Object.assign({}, x.val, { backupPath: v }) })); },
suObsHost: o.host || '', suObsPort: o.port || '', suObsPass: o.pass || '',
setSuObs: (k) => (e) => this.suObsPatch({ [k]: e.target.value }),
setSuObsHost: (e) => this.suObsPatch({ host: e.target.value }), setSuObsPort: (e) => this.suObsPatch({ port: e.target.value }), setSuObsPass: (e) => this.suObsPatch({ pass: e.target.value }),
suObsConnect: () => { if (!(this.state.obsConns || []).length) this.suObsPatch({}); this.obsConnect(this.state.obsConns[0]); },
suObsStatus: o.connected ? 'Verbunden' + (LV.scenes ? ' · ' + LV.scenes.length + ' Szenen gefunden' : '') : LV.status === 'connecting' ? 'Verbinde …' : LV.err ? LV.err : 'Noch nicht verbunden',
suObsColor: o.connected ? '#7fe3a3' : LV.err ? '#ffc2cd' : '#a49fcf', suObsBtn: o.connected ? 'Erneut verbinden' : 'Verbinden',
suBackup: S.backup !== false, suBackupAria: S.backup !== false ? 'true' : 'false', suBackupTrack: S.backup !== false ? 'var(--hl,#ff0082)' : '#43356f', suBackupKnob: S.backup !== false ? '23px' : '3px', suBackupKnobBg: '#ffffff',
suBackupToggle: () => this.setupSet({ backup: !(S.backup !== false) })
}; })(),
leaveOpen: !!s.leave, leaveTitle: s.leave ? (s.leave.kind === 'cg' ? 'Änderungen an „' + s.leave.name + '“ speichern?' : s.leave.kind === 'btn' ? 'Änderungen an „' + s.leave.name + '“ speichern?' : 'Änderungen am Deck „' + s.leave.name + '“ speichern?') : '',
leaveText: s.leave ? (s.leave.kind === 'cg' ? 'Du hast Commands verändert, hinzugefügt oder entfernt, aber noch nicht gespeichert. Erst nach dem Speichern sind die Änderungen aktiv.' : s.leave.kind === 'btn' ? 'Du hast den Button verändert (z. B. Farbe, Name oder Blöcke), aber noch nicht gespeichert. Ohne Speichern gehen die Änderungen verloren.' : 'Du hast das Layout verändert (Größen, Positionen, gelöschte oder neue Buttons), aber noch nicht gespeichert.') : '',
leaveCancel: () => this.leaveResolve('cancel'), leaveDiscard: () => this.leaveResolve('discard'), leaveSave: () => this.leaveResolve('save'),
confirmTitle: cCmd ? 'Command „' + (cCmd.trigger || cCmd.name || 'ohne Namen') + '“ löschen?' : cBlk ? (cBlk.ids.length === 1 ? 'Block löschen?' : cBlk.ids.length + ' Blöcke löschen?') : cExt ? 'Extension „' + cExt.name + '“ entfernen?' : cProf ? 'Profil „' + cProf.name + '“ löschen?' : cGrp ? 'Command-Gruppe „' + cGrp.name + '“ löschen?' : cDeck ? '„' + cDeck.name + '“ löschen?' : (cBtn ? 'Button „' + cBtn.label + '“ löschen?' : ''),
confirmText: cCmd ? 'Der Command und sein Ablauf werden gelöscht.' : cBlk ? 'Enthaltene Blöcke (z. B. in einer Category oder einem If) werden mitgelöscht. Mit „Rückgängig“ im Editor kannst du es zurückholen.' : cExt ? 'Die Extension und ihre Einstellungen werden entfernt. Ihre Blöcke verschwinden aus der Bibliothek; Blöcke, die schon in Buttons stecken, bleiben stehen, werden aber übersprungen.' : cProf ? 'Alle Einstellungen und Verbindungen dieses Profils werden von diesem PC gelöscht. Exportiere es vorher, wenn du es noch brauchst.' : cGrp ? 'Die Gruppe und ihre ' + cGrp.cmds.length + ' Commands werden gelöscht. Buttons, die diese Command-IDs nutzen, funktionieren dann nicht mehr.' : cDeck ? 'Das Deck und seine ' + cDeck.slots.filter(Boolean).length + ' Buttons mit allen Abläufen werden gelöscht. Das lässt sich nicht rückgängig machen.' : (cBtn ? 'Der Button mit ' + cBtn.blocks.length + ' Blöcken und ' + cBtn.triggers.length + ' Triggern wird gelöscht. Das lässt sich nicht rückgängig machen.' : ''),
cancelDelete: () => this.setState({ confirm: null }),
confirmNeedName: !!cProf, confirmName: cProf ? cProf.name : '', confirmTyped: (cf && cf.typed) || '', setConfirmTyped: (e) => { const v = e.target.value; this.setState((st) => ({ confirm: st.confirm ? Object.assign({}, st.confirm, { typed: v }) : st.confirm })); }, confirmKey: (e) => { if (e.key === 'Enter' && cProf && ((cf && cf.typed) || '').trim() === String(cProf.name || '').trim()) { e.preventDefault(); this._confirmGo && this._confirmGo(); } else if (e.key === 'Escape') this.setState({ confirm: null }); }, confirmBlocked: !!cProf && ((cf && cf.typed) || '').trim() !== String(cProf.name || '').trim(), confirmOp: cProf && ((cf && cf.typed) || '').trim() !== String(cProf.name || '').trim() ? '.45' : '1',
confirmDelete: (this._confirmGo = () => {
if (cCmd) { this.setCmds(cCmdG.id, (a) => a.filter((x) => x.id !== cCmd.id)); this.setState({ confirm: null }); this.log('Command', (cCmd.trigger || 'Command') + ' gelöscht'); this.notify('Command gelöscht'); return; }
if (cBlk) { const del = {}; cBlk.ids.forEach((i) => { del[i] = true; }); this.setBlocks((a) => { const rm = {}; return a.filter((x) => { if (del[x.id] || (x.parent && rm[x.parent])) { rm[x.id] = true; return false; } return true; }); }); this.setState({ confirm: null, sel: [] }); this._focus = null; this.notify(cBlk.ids.length === 1 ? 'Block gelöscht' : cBlk.ids.length + ' Blöcke gelöscht'); return; }
if (cExt) { if (cExt.code) { this.extStop(cExt.id); this.extUnreg(cExt.id); } this.setState((st) => { const left = this.EXTS.filter((x) => x.id !== cExt.id && !(st.extRemoved || {})[x.id]); const ei = Object.assign({}, st.extInst || {}); delete ei[cExt.id]; return { extInst: ei, extRemoved: Object.assign({}, st.extRemoved || {}, { [cExt.id]: true }), confirm: null, extId: left[0] ? left[0].id : null }; }); this.notify('Extension „' + cExt.name + '“ entfernt'); this.log('System', 'Extension ' + cExt.name + ' entfernt'); return; }
if (cProf) { if (((cf && cf.typed) || '').trim() !== String(cProf.name || '').trim()) { this.notify('Bitte erst den Profilnamen eintippen'); return; } if (this.tw) delete this.tw[cProf.id]; if (this.twBot) delete this.twBot[cProf.id]; if (s.activePid === cProf.id) this.twChatStop(); const lastOne = s.profiles.length <= 1; if (this.seWs && this.seWs[cProf.id]) { try { this.seWs[cProf.id].manual = true; this.seWs[cProf.id].ws.close(); } catch (e) {} delete this.seWs[cProf.id]; } if (this.seAuth) delete this.seAuth[cProf.id]; if (lastOne) { (s.obsConns || []).forEach((o) => { try { this.obsDisconnect(o.id, true); } catch (e) {} }); this.log('System', 'Letztes Profil gelöscht – alle Verbindungen (OBS, WebSocket, Twitch, StreamElements) wurden getrennt und entfernt'); } this.setState((st) => { const rest = st.profiles.filter((x) => x.id !== cProf.id); const pk = Object.assign({}, st.pkeys || {}); delete pk[cProf.id]; const nextA = st.activePid === cProf.id ? (rest[0] ? rest[0].id : null) : st.activePid; const seT = Object.assign({}, st.seTok || {}); delete seT[cProf.id]; const base = { profiles: rest, pkeys: pk, seTok: seT, activePid: nextA, lastPid: nextA, openPid: null, confirm: null, setup: rest.length ? st.setup : { step: 1, name: '', avatar: '', backup: true } }; if (!rest.length) { base.obsConns = []; base.obsLive = {}; base.se = {}; } return base; }); this.notify('Profil „' + cProf.name + '“ gelöscht'); this.log('System', 'Profil „' + cProf.name + '“ gelöscht'); return; }
if (cGrp) { this.setState((st) => { const rest = st.cmdGroups.filter((x) => x.id !== cGrp.id); return { cmdGroups: rest, confirm: null, modal: null, cgId: rest[0] ? rest[0].id : null, view: st.view === 'cmds' && st.cgId === cGrp.id ? 'decks' : st.view }; }); this.notify('Command-Gruppe „' + cGrp.name + '“ gelöscht'); return; }
if (cBtn) { this.updateDeck(deck.id, (d) => Object.assign({}, d, { slots: d.slots.map((x) => (x && x.id === cBtn.id ? null : x)) })); this.setState({ confirm: null, btnId: s.btnId === cBtn.id ? null : s.btnId, bm: null }); this.notify('Button gelöscht'); return; }
if (s.decks.length <= 1) { this.setState({ confirm: null }); this.notify('Mindestens ein Deck muss bleiben'); return; }
const id = cf.id;
this.setState((st) => { const rest = st.decks.filter((d) => d.id !== id); return { decks: rest, confirm: null, modal: null, deckId: st.deckId === id ? rest[0].id : st.deckId, btnId: st.deckId === id ? null : st.btnId }; });
this.notify('„' + cDeck.name + '“ gelöscht');
}),
hasToast: !!s.toast, toast: s.toast,
deckName: deck.name,
deckDirty: this.deckLayout(deck) !== this.deckLayout(this.deckBase(deck)),
deckSaveCls: (this.deckLayout(deck) !== this.deckLayout(this.deckBase(deck))) ? 'nudge' : '', deckHlb: (this.deckLayout(deck) !== this.deckLayout(this.deckBase(deck))) ? 'hlb' : '', deckDirtyVis: (this.deckLayout(deck) !== this.deckLayout(this.deckBase(deck))) ? 'visible' : 'hidden', deckDirtyNo: !(this.deckLayout(deck) !== this.deckLayout(this.deckBase(deck))), deckDirtyBg: (this.deckLayout(deck) !== this.deckLayout(this.deckBase(deck))) ? 'var(--hl,#ff0082)' : '#2b2152', deckDirtyCol: (this.deckLayout(deck) !== this.deckLayout(this.deckBase(deck))) ? 'var(--qi,#ffffff)' : '#6f6a9c', deckDirtyDisC: (this.deckLayout(deck) !== this.deckLayout(this.deckBase(deck))) ? '#ecebff' : '#6f6a9c', deckClean: this.deckLayout(deck) === this.deckLayout(this.deckBase(deck)),
saveDeck: () => this.saveDeckNow(deck), discardDeck: () => this.discardDeckNow(deck),
renameDeck: (e) => { const v = e.target.value; this.updateDeck(deck.id, (d) => Object.assign({}, d, { name: v })); },
cols: cols, rows: deck.rows,
gridDragOver: (e) => {
if (!this.drag || this.drag.kind !== 'button') return;
e.preventDefault(); e.stopPropagation();
const rc = this.dropRect(e); if (!rc) return;
const key = rc.c + ',' + rc.r;
const o = this.state.over;
if (!o || o.kind !== 'slot' || o.key !== key) this.setState({ over: { kind: 'slot', key: key, rect: rc } });
},
gridDrop: (e) => {
if (!this.drag || this.drag.kind !== 'button') return;
e.preventDefault(); e.stopPropagation();
const rc = this.dropRect(e); const from = this.drag.index;
if (!rc) { this.end(); return; }
this.updateDeck(deck.id, (d) => {
const a = d.slots.slice(); const mb = a[from]; if (!mb) return d;
const t = rc.r * d.cols + rc.c;
if (t === from) return d;
const cols = d.cols, rows = d.rows;
const sc = from % cols, sr = Math.floor(from / cols);
const inT = (c, r) => c >= rc.c && c < rc.c + rc.w && r >= rc.r && r < rc.r + rc.h;
const displaced = [];
for (let j = 0; j < a.length; j++) {
const x = a[j]; if (!x || j === from) continue;
const xc = j % cols, xr = Math.floor(j / cols), xw = x.w || 1, xh = x.h || 1;
const overlap = xc < rc.c + rc.w && xc + xw > rc.c && xr < rc.r + rc.h && xr + xh > rc.r;
if (!overlap) continue;
if (!(inT(xc, xr) && inT(xc + xw - 1, xr + xh - 1))) { this.notify('„' + x.label + '“ ragt über den Zielbereich hinaus – Tauschen nicht möglich'); return d; }
displaced.push({ j: j, x: x, c: xc, r: xr, w: xw, h: xh });
}
const out = a.slice(); out[from] = null; displaced.forEach((o) => { out[o.j] = null; });
if (!this.fits(out, cols, rows, rc, -1)) { this.notify('Kein Platz für „' + mb.label + '“ an dieser Stelle'); return d; }
out[t] = mb;
for (let k = 0; k < displaced.length; k++) {
const o = displaced[k];
let nr = { c: o.c - rc.c + sc, r: o.r - rc.r + sr, w: o.w, h: o.h };
if (!this.fits(out, cols, rows, nr, -1)) {
nr = null;
for (let y = sr; y < sr + (mb.h || 1) && !nr; y++) for (let x2 = sc; x2 < sc + (mb.w || 1) && !nr; x2++) { const cand = { c: x2, r: y, w: o.w, h: o.h }; if (this.fits(out, cols, rows, cand, -1)) nr = cand; }
}
if (!nr) { this.notify('Tauschen nicht möglich – zu wenig Platz für „' + o.x.label + '“'); return d; }
out[nr.r * cols + nr.c] = o.x;
}
if (displaced.length) this.log('Deck', '„' + mb.label + '“ getauscht mit ' + displaced.map((o) => '„' + o.x.label + '“').join(', '));
return Object.assign({}, d, { slots: out });
});
this.end();
},
handleColor: s.handleColor, hoverColor: s.hoverColor, hlColor: HL, qiColor: s.qiColor,
gridMinW: (cols * 112 + (cols - 1) * this.gapOf(cols, deck.rows)) + 'px', gridMinH: (deck.rows * 84 + (deck.rows - 1) * this.gapOf(cols, deck.rows)) + 'px', rowsN: deck.rows,
gridRef: (el) => { this.gridEl = el; },
gap: this.gapOf(cols, deck.rows) + 'px', tilePad: Math.max(cols, deck.rows) >= 12 ? '4px' : '8px',
colsDraft: s.gridDraft && s.gridDraft.cols !== undefined ? s.gridDraft.cols : String(cols), rowsDraft: s.gridDraft && s.gridDraft.rows !== undefined ? s.gridDraft.rows : String(deck.rows),
setColsDraft: (e) => { const v = e.target.value; this.setState((st) => ({ gridDraft: Object.assign({}, st.gridDraft || {}, { cols: v }) })); },
setRowsDraft: (e) => { const v = e.target.value; this.setState((st) => ({ gridDraft: Object.assign({}, st.gridDraft || {}, { rows: v }) })); },
commitCols: () => this.commitGrid('cols'), commitRows: () => this.commitGrid('rows'),
keyCols: (e) => { if (e.key === 'Enter') e.target.blur(); if (e.key === 'Escape') { this.setState({ gridDraft: null }); e.target.blur(); } },
keyRows: (e) => { if (e.key === 'Enter') e.target.blur(); if (e.key === 'Escape') { this.setState({ gridDraft: null }); e.target.blur(); } },
colsMinus: () => this.resize(-1, 0), colsPlus: () => this.resize(1, 0), rowsMinus: () => this.resize(0, -1), rowsPlus: () => this.resize(0, 1),
shrinkBlocked: s.shrinkBlocked, gridShakeCls: s.gridBlocked ? ((s.gbKey || 0) % 2 ? 'gshake' : 'gshake2') : '',
slots: slots, ...this.popVals(s),
askOpen: !!s.ask, askTitle: s.ask ? 'Button „' + (s.ask.title || '') + '“ fragt' : '', askMsg: s.ask ? s.ask.msg : '', askIsInput: !!s.ask && s.ask.kind === 'input', askValue: s.ask ? s.ask.value : '',
setAskVal: (e) => { const v = e.target.value; this.setState((st) => ({ ask: st.ask ? Object.assign({}, st.ask, { value: v }) : null })); },
askKey: (e) => { if (e.key === 'Enter') this.askDone(this.state.ask ? this.state.ask.value : ''); if (e.key === 'Escape') this.askDone(null); },
askOk: () => this.askDone(this.state.ask ? this.state.ask.value : ''), askCancel: () => this.askDone(null),
askOpts: s.ask && s.ask.opts ? s.ask.opts.map((o) => ({ name: o, pick: () => this.askDone(o) })) : [],
deckLinkCopy: () => this.deckLinkCopy(deck), deckLinkTitle: this.netUrl && this.netUrl(deck) ? 'Link zu „' + deck.name + '“ kopieren: ' + this.netUrl(deck) : 'Link zu diesem Deck kopieren (für Handy, Tablet oder OBS-Dock)',
openPopout: () => { const vw = (typeof window !== 'undefined' && window.innerWidth) || 1400, vh = (typeof window !== 'undefined' && window.innerHeight) || 900; const w = Math.min(vw - 60, Math.max(320, deck.cols * 120 + (deck.cols - 1) * 8 + 20)); const h = Math.min(vh - 60, Math.max(300, deck.rows * 96 + (deck.rows - 1) * 8 + 100));
if (typeof window !== 'undefined' && window.bl0kzDeckWin) { this.setState({ pop: { deckId: deck.id, x: 0, y: 0, w: w, h: h, down: null, win: true } }); this.log('System', 'Popout-Fenster für „' + deck.name + '“ geöffnet'); return; } let win = null; try { win = window.open('', 'bl0kz_popout', 'popup=yes,width=' + w + ',height=' + h); } catch (e) { win = null; } let ok = false; if (win) { try { ok = !!win.document; } catch (e) { ok = false; } }
if (ok) { if (this.popWin && this.popWin !== win) { try { this.popWin.close(); } catch (e) {} } this.popWin = win; try { win.document.getElementById('bz-root') && (this.popWinHtml = ''); } catch (e) {} this.setState({ pop: { deckId: deck.id, x: 0, y: 0, w: w, h: h, down: null, win: true } }); clearInterval(this.popWI); this.popWI = setInterval(() => this.popWinRender(), 1000); setTimeout(() => { this.popWinRender(); try { win.focus(); } catch (e) {} }, 0); this.log('System', 'Popout-Fenster für „' + deck.name + '“ geöffnet'); }
else { if (win) { try { win.close(); } catch (e) {} } this.setState({ pop: { deckId: deck.id, x: Math.max(20, vw - w - 30), y: 70, w: w, h: h, down: null } }); this.notify('Der Browser hat das neue Fenster blockiert – bitte Pop-ups für diese Seite erlauben. Vorerst öffnet es sich innerhalb der Seite.'); } },
btnLabel: btn ? btn.label : '',
btnVarCount: String(btnVars.length), btnColor: btn ? btn.color : 'transparent',
...(() => { const isK = !!(btn && btn.kind === 'knob'); const ringMode = isK && s.edColTarget === 'ring'; const ringCol = isK ? ((btn.knob && btn.knob.ring) || this.KNOB_DEF.ring) : ''; const cur = ringMode ? ringCol : (btn ? btn.color : '');
const apply = (c) => this.updateBtn((b) => ringMode ? Object.assign({}, b, { knob: Object.assign({}, this.KNOB_DEF, b.knob || {}, { ring: c }) }) : Object.assign({}, b, { color: c }));
const HLR = '0 0 0 2px #06081f, 0 0 0 4px var(--hl,#ff0082)';
return { edIsKnob: isK, edNotKnob: !isK, edCurCol: cur || '#7c6cff', edRingCol: ringCol || '#7c6cff', edBgRing: isK && !ringMode ? HLR : 'none', edRingRing: ringMode ? HLR : 'none', edBgAria: !ringMode ? 'true' : 'false', edRingAria: ringMode ? 'true' : 'false',
edPickBg: () => this.setState({ edColTarget: 'bg' }), edPickRing: () => this.setState({ edColTarget: 'ring' }),
edColors: this.PAL.concat(['#ffffff', '#b9b6c9', '#8a5a3c', '#ffb3c7', '#f2c14e', '#fff2a8', '#b6f09c', '#9fdcff', '#7f93b8', '#c7b3ff']).map((c) => ({ color: c, ring: (cur || '').toLowerCase() === c ? '0 0 0 2px #06081f, 0 0 0 4px #ffffff' : 'inset 0 0 0 1px rgba(255,255,255,.18)', pick: () => apply(c) })),
setBtnColor: (e) => apply(e.target.value) }; })(),
renameButton: (e) => { const v = e.target.value; this.updateBtn((b) => Object.assign({}, b, { label: v })); },
triggerCountLabel: 'Optionen',
openBtnTrigger: () => { if (btn) this.openBm(btn, 'trigger'); },
closeEditor: () => this.guard(() => this.setState({ editorOpen: false, runId: null, litIds: {}, sel: [] }), true),
dirty: !!btn && !!s.editSnap && JSON.stringify(btn) !== s.editSnap, saveTitle: (!!btn && !!s.editSnap && JSON.stringify(btn) !== s.editSnap) ? 'Änderungen speichern' : 'Keine Änderungen',
saveBg: (!!btn && !!s.editSnap && JSON.stringify(btn) !== s.editSnap) ? HL : '#2b2152',
saveColor: (!!btn && !!s.editSnap && JSON.stringify(btn) !== s.editSnap) ? s.qiColor : '#6f6a9c', noSave: !(!!btn && !!s.editSnap && JSON.stringify(btn) !== s.editSnap), saveCursor: (!!btn && !!s.editSnap && JSON.stringify(btn) !== s.editSnap) ? 'pointer' : 'default',
notRunning: !(btn && s.activeRuns.some((x) => x.kind === 'button' && x.bid === btn.id)), stopOp: btn && s.activeRuns.some((x) => x.kind === 'button' && x.bid === btn.id) ? '1' : '0.4',
stopTest: () => { if (!btn) return; this.timers = this.timers || {}; clearTimeout(this.timers[btn.id]); ((this.runKill || {})[btn.id] || (() => {}))(); ((this.runT || {})[btn.id] || []).forEach((h) => clearTimeout(h)); const had = s.activeRuns.some((x) => x.kind === 'button' && x.bid === btn.id); this.setState((st) => ({ activeRuns: st.activeRuns.filter((x) => !(x.kind === 'button' && x.bid === btn.id)), runId: null, litIds: {} })); if (had) this.log('Button', '„' + btn.label + '“ gestoppt'); },
btnVarsOpen: !!s.btnVarsOpen && editorOpen, toggleBtnVars: () => this.setState({ btnVarsOpen: !s.btnVarsOpen }), bvSize: s.bvSize && s.bvSize.w ? 'width:' + s.bvSize.w + 'px;height:' + s.bvSize.h + 'px;max-width:calc(100vw - 56px);max-height:calc(100vh - 120px)' : 'width:max-content;max-width:min(720px, calc(100vw - 56px));max-height:50vh', bvResized: (e) => { const el = e && e.currentTarget; if (!el || !el.offsetWidth) return; const w = el.offsetWidth, h = el.offsetHeight; const o = s.bvSize || {}; if (Math.abs((o.w || 0) - w) < 3 && Math.abs((o.h || 0) - h) < 3) return; if (!o.w && el.style.width === 'max-content') return; this.setState({ bvSize: { w: w, h: h } }); },
btnVarsAria: s.btnVarsOpen ? 'true' : 'false', btnVarsBg: s.btnVarsOpen ? '#3a2f6a' : '#261d4a',
btnVarList: btnVars, noBtnVars: btnVars.length === 0,
saveEdit: () => { if (!btn) return; this.syncSavedBtn(btn); this.setState({ editSnap: JSON.stringify(btn) }); this.notify('„' + btn.label + '“ gespeichert'); },
cancelEdit: () => { if (btn && s.editSnap) { const snap = JSON.parse(s.editSnap); this.updateBtnById(btn.id, () => snap); } this.setState({ editorOpen: false, runId: null, litIds: {}, sel: [], firing: null }); this.notify('Änderungen verworfen'); },
btnIdVal: btn ? (btn.opts.btnId || '') : '',
setBtnId: (e) => { const v = e.target.value; this.updateBtn((b) => Object.assign({}, b, { opts: Object.assign({}, b.opts, { btnId: v }) })); },
noBlocksAll: arr.length === 0,
...(() => { const B0 = btn ? btn.blocks || [] : []; const K = s.edFilter || []; const cats = {}, types = {}; B0.forEach((x) => { const d0 = this.B[x.type]; if (!d0 || (d0.group && !d0.branches && !d0.ctl)) return; cats[d0.cat] = (cats[d0.cat] || 0) + 1; types[x.type] = (types[x.type] || 0) + 1; }); const tog = (key) => this.setState((st) => { const a = (st.edFilter || []).slice(); const i = a.indexOf(key); if (i >= 0) a.splice(i, 1); else a.push(key); return { edFilter: a }; }); const chip = (on) => ({ on: on ? 'true' : 'false', bg: on ? 'var(--hl,#ff0082)' : '#1a1335', col: on ? 'var(--qi,#ffffff)' : '#d6d0ff', border: on ? 'transparent' : '#43356f' });
return { efToggle: () => { this.outsideWatch(); this.setState({ efOpen: !s.efOpen }); }, efOpen: !!s.efOpen, efAria: s.efOpen ? 'true' : 'false', efActive: K.length > 0, efClear: () => this.setState({ edFilter: [], efOpen: false }), efLabel: K.length ? 'Filter · ' + K.length : 'Filter', efBg: K.length ? 'rgba(255,0,130,.16)' : '#261d4a', efBorder: K.length ? 'var(--hl,#ff0082)' : '#43356f',
efCats: Object.keys(cats).sort().map((c) => Object.assign({ name: c, n: String(cats[c]), dot: ((this.CATS.find((x) => x.name === c) || {}).color) || '#b3a8ff', pick: () => tog('c:' + c) }, chip(K.indexOf('c:' + c) >= 0))),
efTypes: Object.keys(types).sort((a, b) => this.B[a].name.localeCompare(this.B[b].name)).map((t) => Object.assign({ name: this.B[t].name, n: String(types[t]), pick: () => tog('t:' + t) }, chip(K.indexOf('t:' + t) >= 0))) }; })(),
followToggle: () => { this._followLast = null; this.setState({ edFollow: !s.edFollow }); }, followAria: s.edFollow ? 'true' : 'false', followBg: s.edFollow ? 'var(--hl,#ff0082)' : '#261d4a', followBorder: s.edFollow ? 'transparent' : '#43356f', followCol: s.edFollow ? 'var(--qi,#ffffff)' : '#ecebff',
...(() => { if (s.edFollow && s.editorOpen && btn) { const L = s.litIds || {}; let idx = -1; (btn.blocks || []).forEach((x, i) => { if (L[x.id]) idx = i; }); if (idx >= 0) { const id = btn.blocks[idx].id; if (this._followLast !== id) { this._followLast = id; const byId = {}; btn.blocks.forEach((x) => { byId[x.id] = x; }); setTimeout(() => { try { let k = id; let el = document.querySelector('[data-kid="' + k + '"]'); while (!el && byId[k] && byId[k].parent) { k = byId[k].parent; el = document.querySelector('[data-kid="' + k + '"]'); } if (el) el.scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (e) {} }, 30); } } } return {}; })(),
selAllLabel: s.sel.length ? 'Auswahl aufheben' : 'Alles markieren',
selAllBox: s.sel.length ? 'var(--hl,#ff0082)' : '#6c6699', selAllFill: s.sel.length && s.sel.length === arr.length ? 'var(--hl,#ff0082)' : 'transparent',
toggleSelectAll: () => this.setState({ sel: s.sel.length ? [] : arr.map((x) => x.id) }),
selActiveLabel: s.sel.length && arr.filter((x) => selSet[x.id]).every((x) => x.active === false) ? 'Markierte einschalten' : 'Markierte ausschalten',
selActiveDot: s.sel.length && arr.filter((x) => selSet[x.id]).every((x) => x.active === false) ? '#e4ff00' : '#5a5480',
toggleSelectedActive: () => { if (!s.sel.length) return; const allOff = arr.filter((x) => selSet[x.id]).every((x) => x.active === false); this.setBlocks((a) => a.map((x) => (selSet[x.id] ? Object.assign({}, x, { active: allOff }) : x))); this.notify(s.sel.length + (s.sel.length === 1 ? ' Block ' : ' Blöcke ') + (allOff ? 'eingeschaltet' : 'ausgeschaltet')); },
undo: () => this.histStep(-1), redo: () => this.histStep(1),
noUndo: !s.histN, noRedo: !s.futN, undoOp: s.histN ? '1' : '0.4', redoOp: s.futN ? '1' : '0.4',
selLabel: s.sel.length ? s.sel.length + ' markiert' : 'Nichts markiert', selColor: s.sel.length ? HL : '#8d87c0',
noSel: s.sel.length === 0, selOpacity: s.sel.length ? '1' : '0.4',
copySelected: () => {
if (!s.sel.length) return;
const out = []; const take = {};
arr.forEach((x) => { if (selSet[x.id] || (x.parent && take[x.parent])) { take[x.id] = true; out.push(x); } });
this.setState({ clip: out, sel: [] });
this.notify(out.length + (out.length === 1 ? ' Block' : ' Blöcke') + ' kopiert – in jedem Button einfügbar');
},
deleteSelected: () => {
if (!s.sel.length) return;
const n0 = s.sel.length;
this.setBlocks((a) => { const rm = {}; return a.filter((x) => { if (selSet[x.id] || (x.parent && rm[x.parent])) { rm[x.id] = true; return false; } return true; }); });
this.setState({ sel: [] });
this.notify(n0 + (n0 === 1 ? ' Block' : ' Blöcke') + ' gelöscht');
},
hasClipAny: !!(s.clip && s.clip.length),
pasteLabel: s.clip ? s.clip.length + ' einfügen' : '',
pasteEnd: () => { if (s.clip) this.setBlocks((a) => this.insertSeg(a, this.cloneSeg(s.clip), { index: a.length, parent: null })); },
run: () => this.run(null, 'Test im Editor'), testRing: this.ringOf((s.rings || {})[s.btnId]),
flowRows: rows,
blockCount: n + (n === 1 ? ' Block' : ' Blöcke'),
noBlocks: arr.length === 0,
endLine: over && over.kind === 'block' && over.index === 'list-end' ? accent : 'transparent',
listBorder: libDrag ? accent : mixH(bcol, '#130d29', 0.35),
flowBg: 'linear-gradient(180deg,' + this.tint(bcol, 0.16) + ',' + this.tint(bcol, 0.06) + ' 260px),#130d29', flowGlow: 'inset 0 0 0 1px ' + this.tint(bcol, 0.12) + ',0 0 28px ' + this.tint(bcol, 0.14),
flowOver: (e) => { if (!this.isBD() || !this._ov) return; e.preventDefault(); },
flowDrop: (e) => { const v = this._ov; if (!this.isBD() || !v) return; e.preventDefault(); this.dropBlock(v.index, v.pos); },
listEndOver: (e) => { if (!this.isBD()) return; e.preventDefault(); this.setOver('block', 'list-end', 'in'); },
listEndDrop: (e) => { e.preventDefault(); this.dropBlock('list-end', 'in'); },
edgeInT: (e) => this.edgeArm(e, 't'), edgeInB: (e) => this.edgeArm(e, 'b'), edgeOut: () => { clearTimeout(this.edgeT); this.edgeT = null; this.edgeZ = null; if (this.edgeW) this.edgeW.classList.remove('earm-t', 'earm-b'); },
library: this.withFavs(libQ ? library.filter((c) => c.count > 0) : library, false, libQ),
libMini: !!s.libMini && !libQ, libFull: !(s.libMini && !libQ), libFlex: s.libMini && !libQ ? '0 0 60px' : '0 0 280px', libMinW: s.libMini && !libQ ? '60px' : '240px', libPad: s.libMini && !libQ ? '14px 8px' : '20px 18px', libChev: s.libMini && !libQ ? 'M4.5 2.5L8 6l-3.5 3.5' : 'M7.5 2.5L4 6l3.5 3.5', toggleLib: () => this.setState((st) => ({ libMini: !st.libMini })),
libQ: s.libQ || '', libHasQ: !!libQ, libNoRes: !!libQ && !libRes.length,
setLibQ: (e) => { const v = e.target.value; this.setState({ libQ: v }); }, clearLibQ: () => this.setState({ libQ: '' }),
libQKey: (e) => { if (e.key === 'Escape') this.setState({ libQ: '' }); if (e.key === 'Enter' && libRes && libRes.length) { const t = libRes[0]; this.setBlocks((a) => this.insertSeg(a, [this.mk(t)], { index: a.length, parent: null })); } },
endJust: arr.length === 0 ? 'center' : 'flex-start', endPad: arr.length === 0 ? '0' : '34px 0 6px',
endAddCat: () => this.setBlocks((a) => this.insertSeg(a, [this.mk('core.group')], { index: a.length, parent: null })),
endAddVar: () => this.setBlocks((a) => this.insertSeg(a, [this.mk('core.local')], { index: a.length, parent: null })),
endAddWait: () => this.setBlocks((a) => this.insertSeg(a, [this.mk('core.waitFor')], { index: a.length, parent: null })),
endPaste: () => { if (s.clip) this.setBlocks((a) => this.insertSeg(a, this.cloneSeg(s.clip), { index: a.length, parent: null })); },
openSearchEnd: () => this.setState({ search: { t: { index: arr.length, parent: null }, q: '' } }),
searchOpen: !!s.search,
searchQ: s.search ? s.search.q : '',
setSearchQ: (e) => { const v = e.target.value; this.setState((st) => ({ search: Object.assign({}, st.search, { q: v }) })); },
searchRef: (el) => { if (el && !this.searchFocused) { this.searchFocused = true; el.focus(); } if (!el) this.searchFocused = false; },
closeSearch: () => this.setState({ search: null }),
searchKey: (e) => { if (e.key === 'Escape') this.setState({ search: null }); if (e.key === 'Enter') { const r = this.searchResults(); if (r.length) this.pickSearch(r[0]); } },
popLib: (() => {
if (!s.search) return [];
const res = this.searchResults(); const q = (s.search.q || '').trim();
const first = res[0];
return this.withFavs(this.CATS.map((c) => {
const col = this.catCol(c.name);
const types = res.filter((t) => this.B[t].cat === c.name && !this.B[t].hidden);
const open = q ? true : !!s.libOpen[c.name];
return {
name: c.name, color: col, ext: this.extOff(c.name) ? 'deaktiviert' : c.ext, extCol: this.extOff(c.name) ? '#ff6b86' : '#a49fcf', catOp: this.extOff(c.name) ? '.5' : '1', count: types.length, open: open, aria: open ? 'true' : 'false', chevron: open ? 'rotate(90deg)' : 'none',
panelBg: this.tint(col, 0.07), panelBorder: this.tint(col, open ? 0.4 : 0.22), countBg: this.tint(col, 0.3),
itemBg: this.tint(col, 0.18), itemBorder: this.tint(col, 0.55),
toggle: () => this.setState((st) => ({ libOpen: Object.assign({}, st.libOpen, { [c.name]: !open }) })), expand: () => this.setState((st) => ({ libMini: false, libOpen: Object.assign({}, st.libOpen, { [c.name]: true }) })),
setColor: (e) => { const v = e.target.value; this.setState((st) => ({ catColors: Object.assign({}, st.catColors, { [c.name]: v }) })); },
subs: (() => { const out = []; types.forEach((t) => { const sb = this.B[t].sub || ''; let g = out.find((y) => y.key === sb); if (!g) { g = { key: sb, title: sb, hasTitle: !!sb, items: [] }; out.push(g); } g.items.push({ t: t, name: this.B[t].name + (q && t === first ? '  ⏎' : ''), en: this.B[t].de || this.B[t].name, itemBg: this.tint(col, 0.18), itemBorder: this.tint(col, 0.55), add: () => this.pickSearch(t) }); }); return out; })(),
items: types.map((t) => ({ name: this.B[t].name + (q && t === first ? '  ⏎' : ''), add: () => this.pickSearch(t) }))
};
}).filter((c) => c.count > 0), true);
})(),
searchTitle: s.search && s.search.replaceId ? 'Block „' + s.search.replaceName + '“ ersetzen durch …' : 'Block hinzufügen',
searchFoot: s.search && s.search.replaceId ? 'Einstellungen wie Verzögerung, Farbe und Aktiv-Status bleiben erhalten · Enter wählt den ersten Treffer' : 'Enter fügt den ersten Treffer ein',
noResults: !!s.search && this.searchResults().length === 0,
bmOpen: !!bb,
closeBm: () => this.setState({ bm: null, trigPick: false, idBad: {} }),
bm: bb ? { showName: this.btnShowName(bb), fontSize: bb.fontSize ? 'min(' + bb.fontSize + 'px, 30cqmin)' : 'clamp(9px, 13cqmin, 34px)', label: bb.label, color: bb.color, bgImage: bgOf(bb), hasBg: !!(bb.bgImage || bb.fillImage), hasEmoji: bb.iconType === 'emoji', emoji: bb.emoji, hasIconImg: bb.iconType === 'image' && !!bb.iconImage, iconImage: bb.iconImage, iconEmojiMode: bb.iconType === 'emoji', iconImageMode: bb.iconType === 'image', iconFillMode: bb.iconType === 'fill', hasFill: false, shadowOn: !!bb.textShadow, shadowAria: bb.textShadow ? 'true' : 'false', shadowTrack: bb.textShadow ? 'var(--hl,#ff0082)' : '#3a3366', shadowKnob: bb.textShadow ? 'translateX(18px)' : 'none', tshadow: this.btnShadow(bb), iconSz: this.btnIconEm(bb, 1), emojiSz: this.btnIconEm(bb, 0), iconPct: this.btnIconPct(bb), hasIconSz: (bb.iconType === 'emoji' && !!bb.emoji) || (bb.iconType === 'image' && !!bb.iconImage), shColor: /^#[0-9a-f]{6}$/i.test(bb.shColor || '') ? bb.shColor : '#000000', shX: bb.shX === undefined ? '0' : bb.shX, shY: bb.shY === undefined ? '2' : bb.shY, shBlur: bb.shBlur === undefined ? '0' : bb.shBlur } : { label: '', color: '#000000', bgImage: 'none' },
bmTabs: [['trigger', 'Trigger'], ['options', 'Optionen'], ['look', 'Aussehen']].map((x) => ({ name: x[1], ariaOn: bmTab === x[0] ? 'true' : 'false', border: bmTab === x[0] ? 'var(--hl,#ff0082)' : 'transparent', color: bmTab === x[0] ? '#ffffff' : '#a49fcf', pick: () => this.setState((st) => ({ bm: Object.assign({}, st.bm, { tab: x[0] }) })) })),
bmFontInput: bb && bb.fontSize ? String(bb.fontSize) : '', bmFontSlider: bb && bb.fontSize ? String(bb.fontSize) : '16', bmFontShow: bb && bb.fontSize ? bb.fontSize + ' px' : 'Auto', bmFontLabel: bb && bb.fontSize ? '' : 'Automatisch', bmFontAuto: !(bb && bb.fontSize), bmFontResetOp: bb && bb.fontSize ? '1' : '.35',
setBmLabel: (e) => { const v = e.target.value; this.updBm((b) => Object.assign({}, b, { label: v })); },
setBmFont: (e) => { const v = parseInt(e.target.value, 10); this.updBm((b) => { const n = Object.assign({}, b); if (v > 0) n.fontSize = Math.min(200, v); else delete n.fontSize; return n; }); }, resetBmFont: () => this.updBm((b) => { const n = Object.assign({}, b); delete n.fontSize; return n; }),
bmTrigger: bmTab === 'trigger', bmOptions: bmTab === 'options', bmLook: bmTab === 'look',
trigList: bb ? bb.triggers.map((t) => {
const def = this.TRIG[t.type];
const tc = this.TCATS.find((c) => c.name === def.cat) || { color: '#ff8fa6' };
const setV = (key, v) => this.updBm((b) => Object.assign({}, b, { triggers: b.triggers.map((x) => (x.id === t.id ? Object.assign({}, x, { values: Object.assign({}, x.values, { [key]: v }) }) : x)) }));
const R = {
name: def.name, cat: def.cat, color: tc.color,
isReward: !!def.reward, reward: t.values.reward || '', rewardSel: s.rewards.indexOf(t.values.reward) >= 0 ? t.values.reward : '',
setReward: (e) => setV('reward', e.target.value),
hasFields: def.fields.length > 0, noConfig: !def.reward && def.fields.length === 0,
fields: this.fieldsOf(def.fields, t.values, setV),
hasVars: !!(def.vars && def.vars.length), varChips: (def.vars || []).concat(def.live === 'tw' && t.type !== 'tw.chat' && t.type !== 'tw.cmd' ? ['userLogin', 'userId', 'channelId', 'eventType', 'raw'].filter((n) => (def.vars || []).indexOf(n) < 0) : []).map((n) => '{' + n + '}'),
seWarn: def.missing ? 'Die Extension „' + (def.extName || '?') + '“ fehlt – unter Extensions importieren, dann reagiert der Trigger wieder.' : def.extId && !this.extRunning(def.extId) ? 'Die Extension „' + (def.extName || def.cat) + '“ ist ausgeschaltet oder läuft nicht.' : def.live === 'tw' && !(this.tw || {})[s.activePid] ? 'Twitch ist nicht verbunden – unter Profile verbinden. Bis dahin mit „Test-Event senden“ ausprobieren.' : def.live === 'tw' && (s.twChat || {}).eventFails && s.twChat.eventFails.length && /^tw\.(follow|sub|bits|raid|reward|online|update|poll|prediction|hype|goal|adbreak|shoutout|ban|charity|shield|whisper)$/.test(t.type) && !(s.twChat.es === 'on') ? 'Twitch-Events sind gerade nicht verbunden.' : def.live === 'yt' ? 'Kommt mit der YouTube-Anbindung – bis dahin mit „Test-Event senden“ ausprobieren.' : def.live === 'kick' ? 'Kommt mit der Kick-Anbindung – bis dahin mit „Test-Event senden“ ausprobieren.' : '',
testable: !!def.sample && !def.missing, test: () => { const smp = def.sample || {}; const d2 = Object.assign({}, smp); const v2 = t.values || {}; if (v2.min !== undefined && String(v2.min).trim() !== '') d2.amount = String(Math.max(parseFloat(d2.amount) || 0, parseFloat(v2.min) || 0)); if (v2.kind && v2.kind !== 'Alle') d2.kind = v2.kind; if (v2.reward) d2.reward = v2.reward; if (v2.scene) d2.scene = v2.scene; if (v2.v) d2.name = v2.v; if (v2.contains) d2.message = d2.message + ' ' + v2.contains; if (v2.cmd) { d2.message = v2.cmd + ' ' + (d2.args || ''); } this.run((bb && bb.id) || s.btnId, 'Test-Event · ' + def.cat + ' · ' + def.name, d2); this.notify('Test-Event „' + def.name + '“ gesendet'); },
remove: () => this.updBm((b) => Object.assign({}, b, { triggers: b.triggers.filter((x) => x.id !== t.id) }))
};
R.hasWarn = !!R.seWarn; return R;
}) : [],
trigEmpty: !!bb && bb.triggers.length === 0,
rewards: s.rewards,
refreshLabel: s.rewardsLoading ? 'Lädt …' : 'Kanalpunkte aktualisieren',
refreshSpin: s.rewardsLoading ? 'rotate(360deg)' : 'none',
refreshRewards: () => this.twLoadRewards(false), rewardPh: s.rewardsReal ? '— Belohnung wählen —' : (this.tw || {})[s.activePid] ? '— „Kanalpunkte aktualisieren“ drücken —' : '— erst Twitch verbinden —',
trigPick: s.trigPick, trigPickBorder: s.trigPick ? 'var(--hl,#ff0082)' : '#3d3570',
toggleTrigPick: () => this.setState({ trigPick: !s.trigPick }),
trigCats: this.TCATS.map((c, i) => ({ name: c.name, color: c.color, bg: i === s.trigCat ? '#2a2456' : 'transparent', pick: () => this.setState({ trigCat: i }) })),
trigItems: (() => { const cn = (this.TCATS[s.trigCat] || this.TCATS[0]).name; const all = Object.keys(this.TRIG).filter((k) => this.TRIG[k].cat === cn && !this.TRIG[k].missing); const ord = this.TORD[cn]; if (!ord) return all.map((k) => [k, '', false]); const inO = ord.map((x) => x[0]).filter((k) => this.TRIG[k]); const rest = all.filter((k) => inO.indexOf(k) < 0); return ord.filter((x) => this.TRIG[x[0]]).map((x) => [x[0], x[1], false]).concat(rest.map((k, j) => [k, '', j === 0])); })().map(([k, en, head]) => ({
name: this.TRIG[k].name, hint: en ? (en === this.TRIG[k].name ? '' : en) : (this.TRIG[k].hint || ''), head: head,
pick: () => {
const vals = {};
this.TRIG[k].fields.forEach((f) => { vals[f.key] = f.def; });
if (this.TRIG[k].reward) vals.reward = '';
this.updBm((b) => Object.assign({}, b, { triggers: b.triggers.concat([{ id: 't' + (this.uid++), type: k, values: vals }]) }));
this.setState({ trigPick: false });
}
})),
bl: (() => { if (!bb) return {}; const has = !!(bb.lock && bb.lock.hash); const doLock = async () => { const pw = String(s.lockDraft || ''); if (pw.length < 3) { this.notify('Das Passwort braucht mindestens 3 Zeichen'); return; } const h = await this.pwHash(pw); this.updBm((b) => Object.assign({}, b, { lock: { hash: h } })); this.setState((st) => { const u = Object.assign({}, st.unlocked || {}); u[bb.id] = true; return { lockDraft: '', unlocked: u }; }); this.notify('„' + bb.label + '“ ist gesperrt – für dich bis zum Neustart entsperrt'); this.log('System', 'Sperre für „' + bb.label + '“ gesetzt'); };
return { has: has, none: !has, desc: has ? 'Der Button läuft normal. Bearbeiten, Kopieren und Löschen gehen nur mit Passwort. Das Schloss auf der Kachel zeigt, dass er gesperrt ist.' : 'Schützt den Button vor Änderungen, z. B. in einem Beispiel-Deck deiner Extension. Ausgelöst wird er trotzdem ganz normal.', draft: s.lockDraft || '', setDraft: (e) => this.setState({ lockDraft: e.target.value }), key: (e) => { if (e.key === 'Enter') { const v = e.target.value; this.setState({ lockDraft: v }); setTimeout(doLock, 0); } }, lock: doLock, remove: () => { this.updBm((b) => { const n = Object.assign({}, b); delete n.lock; return n; }); this.notify('Sperre entfernt'); this.log('System', 'Sperre für „' + bb.label + '“ entfernt'); } }; })(),
bp: (() => { if (!bb) return {}; const P = Object.assign({ loc: 'Am Anfang der Nachricht', gcd: '0', ucd: '0', permTab: 'groups', groups: { all: true }, users: [] }, bb.opts.perm || {}); const updP = (o) => this.updBm((b) => Object.assign({}, b, { opts: Object.assign({}, b.opts, { perm: Object.assign({}, P, o) }) }));
const LOCH = { 'Am Anfang der Nachricht': 'Reagiert, wenn die Nachricht mit dem Befehl beginnt, z. B. „!wasted jetzt“.', 'Exakte Nachricht': 'Reagiert nur, wenn die Nachricht genau dem Befehl entspricht.', 'Irgendwo in der Nachricht': 'Reagiert, wenn der Befehl irgendwo in der Nachricht vorkommt.' };
const grpNames = [['all', 'Alle'], ['mod', 'Moderator'], ['sub', 'Subscriber'], ['vip', 'VIPs']]; const act = grpNames.filter((x) => P.groups[x[0]]).map((x) => x[1]);
const chk = (on) => ({ ariaOn: on ? 'true' : 'false', border: on ? 'var(--hl,#ff0082)' : '#35295f', bg: on ? '#2a2456' : '#0e0a22', boxBorder: on ? 'var(--hl,#ff0082)' : '#5a5480', boxBg: on ? 'var(--hl,#ff0082)' : 'transparent', checkOp: on ? '1' : '0' });
const draft = (s.userDraft || {})['btn:' + bb.id] || ''; const addUser = () => { const nm = draft.trim().replace(/^@/, ''); if (!nm) return; updP({ users: P.users.concat([{ name: nm, mode: 'Whitelisted' }]) }); this.setState((st) => ({ userDraft: Object.assign({}, st.userDraft, { ['btn:' + bb.id]: '' }) })); };
return { hasChat: (bb.triggers || []).some((t) => t.type === 'tw.cmd'), loc: P.loc, locHint: LOCH[P.loc] || '', setLoc: (e) => updP({ loc: e.target.value }), gcd: P.gcd, ucd: P.ucd, setGcd: (e) => updP({ gcd: e.target.value }), setUcd: (e) => updP({ ucd: e.target.value }),
permTabs: [['groups', 'Gruppen'], ['users', 'Nutzer']].map((x) => ({ name: x[1] + (x[0] === 'users' && P.users.length ? ' (' + P.users.length + ')' : ''), ariaOn: P.permTab === x[0] ? 'true' : 'false', border: P.permTab === x[0] ? 'var(--hl,#ff0082)' : 'transparent', color: P.permTab === x[0] ? '#ffffff' : '#a49fcf', pick: () => updP({ permTab: x[0] }) })),
groupTab: P.permTab !== 'users', userTab: P.permTab === 'users',
groups: grpNames.map((x) => Object.assign({ name: x[1], flip: () => updP({ groups: Object.assign({}, P.groups, { [x[0]]: !P.groups[x[0]] }) }) }, chk(!!P.groups[x[0]]))),
groupHint: P.groups.all ? 'Jeder darf den Button über Chat oder Trigger auslösen.' : (act.length ? 'Nur ' + act.join(', ') + ' dürfen den Button auslösen.' : 'Keine Gruppe ausgewählt – nur Nutzer auf der Whitelist dürfen den Button auslösen.'),
userDraft: draft, setUserDraft: (e) => { const v = e.target.value; this.setState((st) => ({ userDraft: Object.assign({}, st.userDraft, { ['btn:' + bb.id]: v }) })); }, userKey: (e) => { if (e.key === 'Enter') addUser(); }, addUser: addUser,
users: P.users.map((u, ui) => ({ name: u.name, mode: u.mode, dot: u.mode === 'Blacklisted' ? '#ff6b81' : 'var(--hl,#ff0082)', setMode: (e) => { const v = e.target.value; updP({ users: P.users.map((x, xi) => (xi === ui ? Object.assign({}, x, { mode: v }) : x)) }); }, remove: () => updP({ users: P.users.filter((x, xi) => xi !== ui) }) })), noUsers: P.users.length === 0 }; })(),
kc: (() => { if (!bb || bb.kind !== 'knob') return { on: false }; const k = Object.assign({}, this.KNOB_DEF, bb.knob || {}); const up = (o) => this.updBm((b) => Object.assign({}, b, { knob: Object.assign({}, this.KNOB_DEF, b.knob || {}, o) }));
const sel = (key, label, opts, hint) => ({ isSel: true, isText: false, label: label, value: String(k[key]), hint: hint || '', opts: opts.map((o) => ({ v: o[0], n: o[1] })), set: (e) => { const v = e.target.value; const o = { [key]: v }; if (key === 'key' && this.FILTER_RANGE[v]) { const R = this.FILTER_RANGE[v]; Object.assign(o, { min: String(R[0]), max: String(R[1]), step: String(R[2]), start: String(Math.min(R[1], Math.max(R[0], 0))) }); }
if (key === 'target') { if (v === 'obsVol') Object.assign(o, { min: '0', max: '100', unit: '%', step: '2' }); else if (v === 'filter') Object.assign(o, { min: '-1', max: '1', unit: '', step: '0.05', start: '0', click: k.click === 'mute' ? 'reset' : k.click }); else Object.assign(o, { click: k.click === 'mute' ? 'reset' : k.click }); } up(o); } });
const txt = (key, label, ph, hint) => ({ isSel: false, isText: true, label: label, value: String(k[key] == null ? '' : k[key]), ph: ph || '', hint: hint || '', opts: [], set: (e) => up({ [key]: e.target.value }) });
const obsSel = sel('obs', 'OBS-Verbindung', [['', 'Standard (erste Verbindung)']].concat((s.obsConns || []).map((o) => [o.name, o.name])));
const F = [sel('target', 'Was wird gedreht?', [['obsVol', 'OBS: Lautstärke einer Quelle'], ['filter', 'OBS: Wert in einem Filter'], ['var', 'Globale Variable'], ['blocks', 'Nur Blöcke ausführen']])];
const oc = (s.obsConns || []).find((x) => x.name === k.obs) || (s.obsConns || [])[0]; const vv = { obs: oc ? oc.name : '', source: k.source, filter: k.filter };
const live = (key, label, ph, hint, fdef) => { const lo = this.liveOpts(fdef, vv); return lo && lo.length ? sel(key, label, (k[key] ? [] : [['', '– auswählen –']]).concat(lo.filter((x) => x !== '').map((x) => [x, x])), hint) : txt(key, label, ph, hint); };
if (k.target === 'obsVol' || k.target === 'filter') { F.push(obsSel); F.push(live('source', k.target === 'obsVol' ? 'Audioquelle' : 'Quelle', k.target === 'obsVol' ? 'Mikrofon' : 'Kamera', 'Genau wie der Name in OBS', { key: 'source', label: k.target === 'obsVol' ? 'Audio-Quelle' : 'Quelle' })); }
if (k.target === 'filter') { F.push(live('filter', 'Filter', 'Farbkorrektur', 'Filter an der Quelle', { key: 'filter' })); const ko = this.liveOpts({ key: 'setting' }, vv); F.push(ko && ko.length ? sel('key', 'Einstellung im Filter', (k.key ? [] : [['', '– auswählen –']]).concat(ko.map((x) => [x, x])), 'Zahlenwerte wie saturation, opacity') : txt('key', 'Einstellung im Filter', 'saturation', 'Technischer Name, z. B. saturation, brightness, opacity')); }
if (k.target === 'var') F.push(txt('varName', 'Variable', 'lautstaerke', 'Abrufbar als {global.name}'));
F.push(txt('min', 'Minimum', '0'), txt('max', 'Maximum', '100'), txt('start', 'Startwert', '50', 'Auch der Wert beim Zurücksetzen'), txt('unit', 'Einheit', '%', 'Nur zur Anzeige auf der Kachel'));
F.push(sel('click', 'Klick auf den Regler', [['cycle', 'Ziel wechseln (verknüpfte Felder)']].concat(k.target === 'obsVol' ? [['mute', 'Stummschalten an/aus']] : []).concat([['reset', 'Auf Startwert zurück'], ['blocks', 'Blöcke ausführen'], ['none', 'Nichts']])));
const DESC = { obsVol: '0–100 % entspricht der Lautstärke in den erweiterten Audioeigenschaften von OBS.', filter: 'Ändert eine Einstellung in einem OBS-Filter live, z. B. Sättigung oder Deckkraft – auch für Motion- und Move-Filter mit Zahlenwerten.', var: 'Schreibt den Wert in eine globale Variable, die andere Buttons nutzen können.', blocks: 'Der Regler macht selbst nichts – er startet nur den Ablauf dieses Buttons mit {value} und {delta}.' };
const nT = this.knobTargets(bb).length; return { on: true, desc: (nT ? nT + (nT === 1 ? ' Block-Feld ist' : ' Block-Felder sind') + ' mit dem Regler verknüpft – er steuert diese statt des Ziels unten (0 % bis 100 % = der Bereich im Feld). ' : 'Tipp: Im Ablauf kannst du bei Position, Größe, Drehung, Zuschneiden, Lautstärke und Filtern das Regler-Symbol neben einem Zahlenfeld anklicken. ') + (DESC[k.target] || '') + ' Ziehen am Knopf (links/rechts oder hoch/runter) oder Mausrad dreht den Regler, Ziehen am Rand verschiebt ihn.', fields: F, runAria: k.runBlocks ? 'true' : 'false', runBg: k.runBlocks ? 'var(--hl,#ff0082)' : '#35295f', runLeft: k.runBlocks ? '23px' : '3px', flipRun: () => up({ runBlocks: !k.runBlocks }) }; })(),
optRows: [optI('btnId', 'Button-ID', 'Eindeutiger Name, über den andere Buttons und Extensions diesen Button ansprechen', 'z. B. wasted'), optI('groupId', 'Gruppen-ID', 'Fasst Buttons zusammen, z. B. um sie gemeinsam zu stoppen oder zu deaktivieren', 'z. B. effekte'), optT('queue', 'Warteschlange', 'Wird der Button ausgelöst, während er noch läuft, wartet der neue Durchlauf, bis der alte fertig ist'), optT('persist', 'Permanente Variablen', 'Variablen dieses Buttons behalten ihren Wert auch nach einem Neustart'), optC('press', 'Drücken im Popout', 'One Press löst einmal aus, egal wie lange gedrückt wird. Long Press läuft, solange der Button gehalten wird, und stoppt beim Loslassen – z. B. für einen Ton, der so lange spielt. Gilt nur im Popout-Modus (Handy, OBS-Dock).', [['one', 'One Press'], ['long', 'Long Press']], 'one')],
lookColors: this.PAL.map((c) => ({ color: c, border: bb && bb.color === c ? '#ffffff' : 'transparent', pick: () => this.setColor(c) })),
setColorPicker: (e) => this.setColor(e.target.value),
hexText: s.hexText,
setHex: (e) => { let v = e.target.value.trim(); this.setState({ hexText: v }); if (v[0] !== '#') v = '#' + v; if (/^#[0-9a-fA-F]{6}$/.test(v)) this.updBm((b) => Object.assign({}, b, { color: v.toLowerCase() })); },
rgbFields: ['R', 'G', 'B'].map((lab, i) => ({ label: lab, value: rgb[i], set: (e) => { const c = rgb.slice(); c[i] = parseInt(e.target.value, 10) || 0; this.setColor('#' + hx(c[0]) + hx(c[1]) + hx(c[2])); } })),
pickBgImage: (e) => this.readImage(e, (url) => this.updBm((b) => Object.assign({}, b, { bgImage: url }))),
removeBgImage: () => this.updBm((b) => Object.assign({}, b, { bgImage: '', fillImage: '' })), _oldRemoveBg: () => this.updBm((b) => Object.assign({}, b, { bgImage: '' })),
btnIconTypes: [['none', 'Nur Text'], ['emoji', 'Emoji'], ['image', 'Eigenes Icon']].map((x) => { const on = !!bb && (x[0] === 'none' ? ['emoji', 'image'].indexOf(bb.iconType) < 0 : bb.iconType === x[0]); return { name: x[1], ariaOn: on ? 'true' : 'false', bg: on ? '#2a2456' : '#261d4a', border: on ? 'var(--hl,#ff0082)' : '#332d60', pick: () => this.updBm((b) => Object.assign({}, b, { iconType: x[0] })) }; }),
setIconScale: (e) => { const v = e.target.value; this.updBm((b) => Object.assign({}, b, { iconScale: v })); }, resetIconScale: () => this.updBm((b) => Object.assign({}, b, { iconScale: '' })),
setShColor: (e) => { const v = e.target.value; this.updBm((b) => Object.assign({}, b, { shColor: v })); }, setShX: (e) => { const v = e.target.value; this.updBm((b) => Object.assign({}, b, { shX: v })); }, setShY: (e) => { const v = e.target.value; this.updBm((b) => Object.assign({}, b, { shY: v })); }, setShBlur: (e) => { const v = e.target.value; this.updBm((b) => Object.assign({}, b, { shBlur: v })); },
resetShadow: () => this.updBm((b) => Object.assign({}, b, { shColor: '', shX: undefined, shY: undefined, shBlur: undefined })),
toggleShadow: () => this.updBm((b) => Object.assign({}, b, { textShadow: !b.textShadow })),
pickFillImage: (e) => this.readImage(e, (url) => this.updBm((b) => Object.assign({}, b, { fillImage: url, iconType: 'fill' }))), removeFillImage: () => this.updBm((b) => Object.assign({}, b, { fillImage: '' })),
pickIconImage: (e) => this.readImage(e, (url) => this.updBm((b) => Object.assign({}, b, { iconImage: url, iconType: 'image' }))),
isObsTab: s.setTab === 'obs' && s.view === 'settings',
obsPill: 'OBS ' + s.obsConns.filter((o) => o.connected).length + '/' + s.obsConns.length + ' verbunden',
obsDot: s.obsConns.some((o) => o.connected) ? '#5fe08a' : '#ff8fa6',
obsCards: s.obsConns.map((o) => {
const open = s.obsOpen === o.id;
const upd = (patch) => this.setState((st) => ({ obsConns: st.obsConns.map((x) => (x.id === o.id ? Object.assign({}, x, patch) : x)) }));
const LV = s.obsLive[o.id] || {}; const busy = LV.status === 'connecting';
const toggleConn = () => { if (o.connected || busy) { this.obsDisconnect(o.id); this.log('OBS', 'Getrennt von ' + o.name); } else this.obsConnect(o); };
return {
name: o.name || 'OBS', addr: o.host + ':' + o.port, open: open, aria: open ? 'true' : 'false', chevron: open ? 'rotate(180deg)' : 'none', hint: open ? 'Zuklappen' : 'Bearbeiten',
border: o.connected ? HL : '#5a5480',
statusLabel: o.connected ? 'Verbunden' : busy ? 'Verbinde …' : LV.status === 'error' ? 'Fehler' : 'Getrennt', statusColor: o.connected ? HL : LV.status === 'error' ? '#ff8fa6' : '#a49fcf', statusBg: o.connected ? this.tint(HL, 0.12) : LV.status === 'error' ? 'rgba(255,59,92,.14)' : '#262050',
hasErr: !!LV.err, err: LV.err || '', live: !!o.connected && !!LV.scenes, liveInfo: LV.scenes ? LV.scenes.length + ' Szenen · ' + LV.scenes.reduce((n, x) => n + x.items.length, 0) + ' Quellen · ' + (LV.fCounts ? (() => { const v = Object.keys(LV.fCounts).map((k) => LV.fCounts[k]); const tot = v.reduce((a, b) => a + b, 0); return tot + ' Filter auf ' + v.filter((x) => x > 0).length + ' Quellen'; })() : 'Filter werden gezählt …') + ' · Stand ' + (LV.at || '') : '', refresh: () => this.obsRefresh(o.id),
liveQ: (s.obsQ || {})[o.id] || '', setLiveQ: (e) => { const v = e.target.value; this.setState((st) => ({ obsQ: Object.assign({}, st.obsQ || {}, { [o.id]: v }) })); },
liveScenes: (() => { const q = ((s.obsQ || {})[o.id] || '').trim().toLowerCase(); const KIND = { dshow_input: 'Video-Gerät', game_capture: 'Spielaufnahme', browser_source: 'Browser', image_source: 'Bild', ffmpeg_source: 'Medien', vlc_source: 'VLC-Playlist', text_gdiplus_v2: 'Text (GDI+)', text_gdiplus_v3: 'Text (GDI+)', text_ft2_source_v2: 'Text (FT2)', color_source_v3: 'Farbe', wasapi_input_capture: 'Audio-Eingang', wasapi_output_capture: 'Audio-Ausgabe', monitor_capture: 'Bildschirm', window_capture: 'Fenster', scene: 'Szene', group: 'Gruppe', slideshow_v2: 'Diashow' };
return (LV.scenes || []).map((sc) => { const cur = sc.name === LV.current; const key = o.id + '|' + sc.name; const om = (s.obsOpenSc || {})[key];
const items = q && sc.name.toLowerCase().indexOf(q) < 0 ? sc.items.filter((it) => it.name.toLowerCase().indexOf(q) >= 0) : sc.items;
if (q && sc.name.toLowerCase().indexOf(q) < 0 && !items.length) return null;
const open = q ? true : (om === undefined ? cur : om);
return { name: sc.name, cur: cur, notCur: !cur, open: open, aria: open ? 'true' : 'false', chev: open ? 'rotate(90deg)' : 'none',
bg: cur ? 'rgba(255,59,92,.06)' : '#241c45', border: cur ? 'rgba(255,59,92,.55)' : '#35295f', accent: cur ? '#ff3b5c' : '#43356f',
toggle: () => this.setState((st) => ({ obsOpenSc: Object.assign({}, st.obsOpenSc || {}, { [key]: !open }) })),
count: sc.items.length + (sc.items.length === 1 ? ' Quelle' : ' Quellen') + (q && items.length !== sc.items.length ? ' · ' + items.length + ' Treffer' : ''),
go: () => { const h = this.obsW[o.id]; if (h) h.req('SetCurrentProgramScene', { sceneName: sc.name }).catch((e) => this.notify(e.message)); },
items: items.map((it) => { const fk = o.id + '|' + sc.name + '|' + it.id; const fOpen = s.obsFPop === fk; const F = (s.obsFilters || {})[o.id + '|' + it.name];
return { name: it.name, kind: KIND[it.kind] || it.kind || '', on: it.on, off: !it.on, aria: it.on ? 'true' : 'false', eyeColor: it.on ? '#ffffff' : '#6f6a9c', nameColor: it.on ? '#ecebff' : '#6f6a9c', eyeTitle: it.on ? 'Sichtbar – klicken zum Ausblenden' : 'Ausgeblendet – klicken zum Einblenden',
toggle: () => { const h = this.obsW[o.id]; if (h) h.req('SetSceneItemEnabled', { sceneName: sc.name, sceneItemId: it.id, sceneItemEnabled: !it.on }).catch((e) => this.notify(e.message)); },
fN: LV.fCounts && LV.fCounts[it.name] ? String(LV.fCounts[it.name]) : '', hasFN: !!(LV.fCounts && LV.fCounts[it.name]), fOp: LV.fCounts && !LV.fCounts[it.name] ? '.4' : '1',
fOpen: fOpen, fAria: fOpen ? 'true' : 'false', fColor: fOpen ? 'var(--qi,#ffffff)' : '#c9c4ef', fBg: fOpen ? 'var(--hl,#ff0082)' : 'transparent',
openFilters: () => { if (fOpen) { this.setState({ obsFPop: null }); return; } this.setState({ obsFPop: fk }); this.obsLoadFilters(o.id, it.name); },
closeFilters: () => this.setState({ obsFPop: null }),
fNote: !F ? 'Wird geladen …' : F.err ? F.err : (F.list.length ? F.list.length + (F.list.length === 1 ? ' Filter' : ' Filter') : 'Diese Quelle hat keine Filter.'),
filters: (F && F.list ? F.list : []).map((f) => ({ name: f.name, kind: f.kind, on: f.on, off: !f.on, aria: f.on ? 'true' : 'false', eyeColor: f.on ? '#ffffff' : '#6f6a9c', nameColor: f.on ? '#ecebff' : '#6f6a9c',
toggle: () => { const h = this.obsW[o.id]; if (h) h.req('SetSourceFilterEnabled', { sourceName: it.name, filterName: f.name, filterEnabled: !f.on }).then(() => this.obsLoadFilters(o.id, it.name)).catch((e) => this.notify(e.message)); } })) }; }),
empty: !items.length };
}).filter(Boolean); })(),
liveNone: !!((s.obsQ || {})[o.id] || '').trim() && !(LV.scenes || []).some((sc) => { const q = ((s.obsQ || {})[o.id] || '').trim().toLowerCase(); return sc.name.toLowerCase().indexOf(q) >= 0 || sc.items.some((it) => it.name.toLowerCase().indexOf(q) >= 0); }),
dot: o.connected ? '#e4ff00' : '#ff3b5c', glow: o.connected ? 'rgba(228,255,0,.7)' : 'rgba(255,59,92,.85)', ariaOn: o.connected ? 'true' : 'false',
dotTitle: o.connected ? 'Verbunden – klicken zum Trennen' : 'Getrennt – klicken zum Verbinden',
toggleConn: toggleConn, toggleCard: () => this.setState({ obsOpen: open ? null : o.id }),
connLabel: o.connected ? 'Trennen' : busy ? 'Abbrechen' : 'Verbinden', connBg: o.connected ? 'transparent' : accent, connBorder: o.connected ? '1px solid #5a2a44' : '0', connColor: o.connected ? '#ff8fa6' : '#ffffff',
fields: [['name', 'Name', 'text', 'z. B. Streaming-PC', 'Taucht in den OBS-Blöcken als Auswahl auf'], ['host', 'Adresse', 'text', 'localhost', 'localhost oder IP des anderen PCs'], ['port', 'Port', 'text', '4455', 'Standard-Port von OBS WebSocket'], ['pass', 'Passwort', 'password', '••••••••', 'OBS › Werkzeuge › WebSocket-Servereinstellungen']].map((x) => ({ label: x[1], type: x[2], ph: x[3], hint: x[4], value: o[x[0]], set: (e) => upd({ [x[0]]: e.target.value }) })),
autoAria: o.auto ? 'true' : 'false', autoTrack: o.auto ? HL : '#43356f', autoKnobBg: '#ffffff', autoKnob: o.auto ? '23px' : '3px', flipAuto: () => upd({ auto: !o.auto }),
canDelete: s.obsConns.length > 1,
remove: () => { this.setState((st) => ({ obsConns: st.obsConns.filter((x) => x.id !== o.id) })); this.notify(o.name + ' entfernt'); }
};
}),
addObs: () => { const id = 'o' + (this.uid++); this.setState((st) => ({ obsConns: st.obsConns.concat([{ id: id, name: 'OBS ' + (st.obsConns.length + 1), host: '', port: '4455', pass: '', connected: false, auto: false }]), obsOpen: id })); },
decksSecOpen: s.secOpen.decks, cmdsSecOpen: s.secOpen.cmds,
decksSecAria: s.secOpen.decks ? 'true' : 'false', cmdsSecAria: s.secOpen.cmds ? 'true' : 'false',
decksChev: s.secOpen.decks ? 'rotate(90deg)' : 'none', cmdsChev: s.secOpen.cmds ? 'rotate(90deg)' : 'none',
toggleDecksSec: () => this.setState((st) => ({ secOpen: Object.assign({}, st.secOpen, { decks: !st.secOpen.decks }) })),
toggleCmdsSec: () => this.setState((st) => ({ secOpen: Object.assign({}, st.secOpen, { cmds: !st.secOpen.cmds }) })),
deckCount: String(s.decks.length), cgCount: String(s.cmdGroups.length),
sideMask: s.menuId || s.cgMenu || s.plusMenu || s.cplusMenu ? 'none' : 'linear-gradient(to bottom, #000 0, #000 calc(100% - 56px), transparent 100%)',
updLabel: s.updateAvailable ? 'Update verfügbar' : 'Aktuell', updColor: s.updateAvailable ? '#ffb86b' : '#5fe08a',
openUpdates: () => this.guard(() => this.setState({ view: 'settings', setTab: 'updates', editorOpen: false })),
logOpen: s.logOpen, varsOpen: s.varsOpen,
...(() => { const plat = s.ttPlat || 'tw'; const PL = { tw: ['Twitch', '#a970ff', '169,112,255'], se: ['StreamElements', '#3fd0c9', '63,208,201'], yt: ['YouTube', '#ff4e45', '255,78,69'], kick: ['Kick', '#53fc18', '83,252,24'] }; const seOn = this.extRunning('streamelements'); const V = s.ttVals || {}; const pins = s.ttPins || [];
const setV = (t, k, v) => this.setState((st) => { const all = Object.assign({}, st.ttVals || {}); all[t] = Object.assign({}, all[t] || {}, { [k]: v }); return { ttVals: all }; });
const mk = (c) => { const P = PL[c.plat]; const pinned = pins.some((p) => p.t === c.t); return { name: c.name, platName: P[0], dot: P[1], border: 'rgba(' + P[2] + ',.55)', bg: 'linear-gradient(90deg, rgba(' + P[2] + ',.16), rgba(' + P[2] + ',.05))', fire: () => this.ttFire(c),
pinOn: pinned ? 'true' : 'false', pinLabel: pinned ? 'Fixierung lösen' : 'Fixieren', pinTitle: pinned ? 'Fixiert – klicken zum Lösen' : 'Als eigenes Fenster fixieren – bleibt in der ganzen App offen', pinBg: pinned ? 'rgba(' + P[2] + ',.25)' : 'transparent', pinBorder: pinned ? P[1] : '#43356f',
pin: () => this.setState((st) => { const ps = st.ttPins || []; if (ps.some((p) => p.t === c.t)) return { ttPins: ps.filter((p) => p.t !== c.t) }; const n = ps.length; return { ttPins: ps.concat([{ id: 'tp' + (this.uid++), t: c.t, plat: c.plat, x: 90 + 28 * n, y: 120 + 28 * n, w: 760 }]) }; }),
fields: c.fields.map((f) => { const raw = (V[c.t] || {})[f.k]; const cur = raw !== undefined ? raw : f.def; return { label: f.label, value: String(cur), ph: f.def && f.type !== 'sel' && f.type !== 'check' ? 'z. B. ' + f.def : '', on: !!cur && cur !== '0', isText: f.type === 'text' || f.type === 'area', isNum: f.type === 'num', isSel: f.type === 'sel', isCheck: f.type === 'check', options: f.options || [], flex: f.type === 'check' ? '0 0 auto' : f.type === 'area' ? '2 1 240px' : f.type === 'num' ? '1 1 90px' : f.type === 'sel' ? '1 1 130px' : '1 1 160px', set: (e) => setV(c.t, f.k, e.target.value), flip: (e) => setV(c.t, f.k, e.target.checked ? '1' : '') }; }) }; };
const cards = s.ttOpen ? this.ttCatalog(plat === 'se' && !seOn ? 'tw' : plat).map(mk) : [];
const cat = {}; const pinned = pins.map((p, i) => { cat[p.plat] = cat[p.plat] || this.ttCatalog(p.plat); const c = cat[p.plat].find((x) => x.t === p.t); if (!c) return null; return Object.assign(mk(c), { pid: p.id, pw: p.w, x: p.x + 'px', y: p.y + 'px', w: p.w + 'px', z: String(80 + i), unpin: () => this.setState((st) => ({ ttPins: (st.ttPins || []).filter((q) => q.id !== p.id) })), drag: (e) => this.ttDrag(e, p.id) }); }).filter(Boolean);
const right = 24 + 392 * ((s.varsOpen ? 1 : 0) + (s.logOpen ? 1 : 0) + (s.trigOpen ? 1 : 0));
return { ttOpen: !!s.ttOpen, ttToggle: () => this.setState({ ttOpen: !s.ttOpen }), ttClose: () => this.setState({ ttOpen: false }), ttAria: s.ttOpen ? 'true' : 'false', ttBtnBg: s.ttOpen ? 'rgba(255,0,130,.16)' : 'transparent', ttBtnBorder: s.ttOpen ? 'var(--hl,#ff0082)' : '#35295f',
ttRight: right + 'px', ttWidth: 'min(1100px, calc(100vw - ' + (right + 40) + 'px))',
ttPlats: ['tw'].concat(seOn ? ['se'] : []).map((k) => { const on = k === plat; return { name: PL[k][0], dot: PL[k][1], on: on ? 'true' : 'false', bg: on ? 'var(--hl,#ff0082)' : 'transparent', col: on ? 'var(--qi,#ffffff)' : '#c9c4ef', pick: () => this.setState({ ttPlat: k }) }; }),
ttCards: cards, ttPinned: pinned, ttCount: cards.length + ' Test-Trigger · Pin-Symbol = als eigenes Fenster fixieren', ttReset: () => { const all = {}; const each = (c) => { c.fields.forEach((f) => { if (f.type === 'text' || f.type === 'area' || f.type === 'num') { all[c.t] = all[c.t] || {}; all[c.t][f.k] = ''; } }); }; this.ttCatalog(plat === 'se' && !seOn ? 'tw' : plat).forEach(each); pins.forEach((p) => { const c = this.ttCatalog(p.plat).find((x) => x.t === p.t); if (c) each(c); }); this.setState((st) => { const V2 = Object.assign({}, st.ttVals || {}); Object.keys(all).forEach((t) => { V2[t] = Object.assign({}, V2[t] || {}, all[t]); }); return { ttVals: V2 }; }); this.notify('Alle Textfelder geleert – die grauen Beispiele sind nur noch Hinweise'); } }; })(),
toggleLog: () => { this.outsideWatch(); this.setState({ logOpen: !s.logOpen }, () => this.logFlush()); }, toggleVars: () => this.setState({ varsOpen: !s.varsOpen }),
logAria: s.logOpen ? 'true' : 'false', logBg: s.logOpen ? '#2a2456' : '#221a42', logBorder: s.logOpen ? 'var(--hl,#ff0082)' : '#35295f',
varsAria: s.varsOpen ? 'true' : 'false', varsBg: s.varsOpen ? '#2a2456' : '#221a42', varsBorder: s.varsOpen ? 'var(--hl,#ff0082)' : '#35295f',
logCount: s.logs.length, logRight: s.varsOpen ? '416px' : '24px',
trigRight: (24 + 392 * ((s.varsOpen ? 1 : 0) + (s.logOpen ? 1 : 0))) + 'px',
trigOpen: s.trigOpen, toggleTrig: () => this.setState({ trigOpen: !s.trigOpen }),
trigAria: s.trigOpen ? 'true' : 'false', trigBg: s.trigOpen ? '#2a2456' : '#221a42', trigBorder: s.trigOpen ? 'var(--hl,#ff0082)' : '#35295f',
trigCount: String(s.activeRuns.length), trigDot: s.activeRuns.length ? '#e4ff00' : '#5a5480',
trigCountColor: s.activeRuns.length ? '#06081f' : '#c9c4ef', trigCountBg: s.activeRuns.length ? HL : '#262050',
trigTabs: [['buttons', 'Buttons', 'button'], ['commands', 'Commands', 'command']].map((x) => ({ name: x[1], count: String(s.activeRuns.filter((r) => r.kind === x[2]).length), ariaOn: s.trigTab === x[0] ? 'true' : 'false', border: s.trigTab === x[0] ? 'var(--hl,#ff0082)' : 'transparent', color: s.trigTab === x[0] ? '#ffffff' : '#a49fcf', pick: () => this.setState({ trigTab: x[0] }) })),
runList: s.activeRuns.filter((r) => r.kind === (s.trigTab === 'buttons' ? 'button' : 'command')).map((r) => ({
label: r.label, color: r.color, source: r.source, current: r.current || 'Startet …',
font: r.kind === 'command' ? 'ui-monospace,Consolas,monospace' : 'inherit',
stepLabel: r.kind === 'button' ? (r.total ? 'Block ' + r.step + '/' + r.total : 'ohne Blöcke') : 'läuft',
pct: r.kind === 'button' && r.total ? Math.round(r.step / r.total * 100) + '%' : (r.current === 'Antwort wird gesendet …' ? '80%' : '35%'),
bg: this.tint(r.color, 0.1), border: this.tint(r.color, 0.5),
stop: () => { this.timers = this.timers || {}; clearTimeout(this.timers[r.kind === 'button' ? r.bid : r.key]); if (r.kind === 'button') ((this.runKill || {})[r.bid] || (() => {}))(); ((this.runT || {})[r.bid] || []).forEach((h) => clearTimeout(h)); this.setState((st) => ({ activeRuns: st.activeRuns.filter((x) => x.key !== r.key), runId: null, litIds: {} })); this.log(r.kind === 'button' ? 'Button' : 'Command', r.label + ' abgebrochen'); }
})),
noRuns: s.activeRuns.filter((r) => r.kind === (s.trigTab === 'buttons' ? 'button' : 'command')).length === 0,
noRunsText: s.trigTab === 'buttons' ? 'Gerade läuft kein Button. Zum Ausprobieren: ⋮ an einem Button → „Trigger simulieren“.' : 'Gerade läuft kein Command. Zum Ausprobieren: ▶ an einem Command in den Commands-Gruppen.',
logFilters: !s.logOpen ? [] : (() => { const sel = s.logSel || []; const cnt = (f) => f === 'Debug' ? s.logs.length : s.logs.filter((l) => this.logGroup(l.type) === f).length; return [{ name: 'Alle', on: !sel.length, n: s.logs.filter((l) => this.logGroup(l.type) !== 'Debug').length, pick: () => this.setState({ logSel: [] }) }].concat(['System', 'Button', 'Deck', 'Command', 'Twitch', 'OBS', 'Extensions', 'Variablen', 'Attrappe', 'Debug'].map((f) => ({ name: f, on: sel.indexOf(f) >= 0, n: cnt(f), pick: () => this.setState((st) => { const c = (st.logSel || []).slice(); const i = c.indexOf(f); if (i >= 0) c.splice(i, 1); else c.push(f); return { logSel: c }; }) }))).map((x) => Object.assign(x, { label: x.name + (x.n ? ' ' + x.n : ''), bg: x.on ? 'var(--hl,#ff0082)' : 'transparent', fg: x.on ? 'var(--qi,#ffffff)' : '#ecebff', border: x.on ? 'var(--hl,#ff0082)' : '#43356f', cls: x.on ? 'hlb' : '', aria: x.on ? 'true' : 'false' })); })(),
logEntries: (s.logOpen ? this.logShown() : []).map((l) => ({ hasRef: !!l.ref, noRef: !l.ref, go: () => this.logJump(l.ref), refTitle: l.ref ? (l.ref.kid ? 'Zum Block springen' : l.ref.cmd ? 'Zum Command springen' : 'Zum Button springen') : '', time: l.time, type: l.type, msg: l.msg, detail: l.detail || '', hasDetail: !!l.detail, color: { System: '#c3c9df', Button: '#ff8fb3', Deck: '#a99cff', Command: '#7fd1ff', Twitch: '#c59cff', OBS: '#6fd3c1', Debug: '#ffd24d', Variablen: '#8ef0b4', Attrappe: '#ff9a3d', ElevenLabs: '#ffb86b', StreamElements: '#8ea2ff', Gemini: '#7aa7ff' }[l.type] || this.extLogCol(l.type) || '#c3c9df' })),
noLogs: !s.logOpen || this.logShown().length === 0,
logExportLabel: !s.logOpen ? '' : (s.logSel || []).length ? 'Auswahl exportieren (' + this.logShown().length + ')' : 'Alles exportieren (' + this.logShown().length + ')',
exportLog: () => this.exportLog(),
clearLog: () => this.setState({ logs: [] }),
varQ: s.varQ, setVarQ: (e) => this.setState({ varQ: e.target.value }),
varCount: s.vars.length + 2,
varList: (() => {
const now = new Date();
const all = [{ name: 'datum', value: now.toLocaleDateString('de-DE'), src: 'System' }, { name: 'uhrzeit', value: now.toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' }), src: 'System' }].concat(this.sysVarList(), s.vars);
const q = s.varQ.trim().toLowerCase();
return all.filter((v) => !q || (v.name + ' ' + v.value + ' ' + v.src).toLowerCase().indexOf(q) >= 0).map((v) => ({ token: '{' + v.name + '}', value: v.value || '—', src: v.src, alias: v.alias || '', hasAlias: !!v.alias, copy: () => { this.copyText('{' + v.name + '}'); this.notify('{' + v.name + '} kopiert'); } }));
})(),
noVars: false,
cmdView: s.view === 'cmds' && !editorOpen && !!this.cg(),
toggleCplus: () => this.setState({ cplusMenu: !s.cplusMenu, plusMenu: false, profileMenu: false, menuId: null, btnMenu: null, cgMenu: null }),
cplusMenu: s.cplusMenu,
createCmdGroup: () => this.setState({ cplusMenu: false, modal: { mode: 'create', kind: 'cmd', name: '', iconType: 'emoji', emoji: '💬', image: '' } }),
importCmdGroup: (e) => { const f = e.target.files && e.target.files[0]; this.setState({ cplusMenu: false }); if (!f) return; const id = 'c' + (this.uid++); const nm = f.name.replace(/\.[^.]+$/, ''); this.setState((st) => ({ cmdGroups: st.cmdGroups.concat([{ id: id, name: nm, iconType: 'emoji', emoji: '📥', image: '', active: true, cmds: [] }]), cgId: id, view: 'cmds' })); this.notify('Command-Gruppe „' + nm + '“ importiert'); },
cmdGroupRows: s.cmdGroups.map((g) => {
const on = g.active !== false;
const act = s.view === 'cmds' && s.cgId === g.id;
return {
name: g.name, emoji: g.emoji, image: g.image, isEmoji: g.iconType !== 'image', isImage: g.iconType === 'image',
countLabel: on ? g.cmds.filter((c) => c.kind !== 'cat').length + ' Commands' : 'Deaktiviert', subColor: on ? '#a49fcf' : '#ff8fa6',
bg: act ? '#221d48' : 'transparent', onCls: act ? 'on' : '', border: act ? 'var(--hl,#ff0082)' : 'transparent',
z: s.cgMenu === g.id ? '25' : 'auto', dim: on ? '1' : '0.5', filter: on ? 'none' : 'grayscale(.8)',
dot: on ? '#e4ff00' : '#ff3b5c', glow: on ? 'rgba(228,255,0,.7)' : 'rgba(255,59,92,.85)', ariaActive: on ? 'true' : 'false', indCls: on ? '' : 'off',
activeTitle: on ? 'Aktiv – klicken zum Deaktivieren' : 'Deaktiviert – klicken zum Aktivieren',
toggleActive: () => { this.setState((st) => ({ cmdGroups: st.cmdGroups.map((x) => (x.id === g.id ? Object.assign({}, x, { active: x.active === false }) : x)) })); this.log('Command', 'Command-Gruppe „' + g.name + '“ ' + (on ? 'deaktiviert' : 'aktiviert')); },
select: () => { if (this.longPressed) { this.longPressed = false; return; } if (s.view === 'cmds' && s.cgId === g.id) return; this.guard(() => this.setState({ view: 'cmds', cgId: g.id, editorOpen: false, presetMenu: false })); },
pressStart: (e) => { if (e.button !== 0) return; this.longPressed = false; clearTimeout(this.lpt); this.lpt = setTimeout(() => { this.longPressed = true; this.setState({ cgMenu: null, cplusMenu: false, modal: { mode: 'edit', kind: 'cmd', deckId: g.id, name: g.name, iconType: g.iconType, emoji: g.emoji, image: g.image } }); }, 500); },
pressEnd: () => { clearTimeout(this.lpt); },
openSettings: () => this.setState({ cgMenu: null, cplusMenu: false, modal: { mode: 'edit', kind: 'cmd', deckId: g.id, name: g.name, iconType: g.iconType, emoji: g.emoji, image: g.image } }),
menuOpen: s.cgMenu === g.id, dotsOpacity: s.cgMenu === g.id ? '1' : '',
selKey: 'cgroup:' + g.id, toggleMenu: () => this.setState({ cgMenu: s.cgMenu === g.id ? null : g.id, menuId: null, plusMenu: false, cplusMenu: false, profileMenu: false, btnMenu: null }),
duplicate: () => this.dupCg(g),
exportG: () => { this.setState({ cgMenu: null }); this.notify('„' + g.name + '“ exportiert als ' + g.name.toLowerCase().replace(/\s+/g, '-') + '.commands.json'); },
askDelete: () => this.setState({ cgMenu: null, confirm: { kind: 'cgroup', id: g.id } })
};
}),
cgName: this.cg() ? this.cg().name : '',
cgDirty: this.cgDirty(this.cg()), cgDirtyNo: !(this.cgDirty(this.cg())), cgHlb: this.cgDirty(this.cg()) ? 'hlb' : '', cgDirtyBg: (this.cgDirty(this.cg())) ? 'var(--hl,#ff0082)' : '#2b2152', cgDirtyCol: (this.cgDirty(this.cg())) ? 'var(--qi,#ffffff)' : '#6f6a9c', cgDirtyDisC: (this.cgDirty(this.cg())) ? '#ecebff' : '#6f6a9c',
saveCg: () => { const g = this.cg(); if (g) this.saveCgNow(g); }, discardCg: () => { const g = this.cg(); if (g) this.discardCgNow(g); },
renameCg: (e) => { const v = e.target.value; const g = this.cg(); this.setState((st) => ({ cmdGroups: st.cmdGroups.map((x) => (x.id === g.id ? Object.assign({}, x, { name: v }) : x)) })); },
presetMenu: s.presetMenu, presetZ: s.presetMenu ? '25' : 'auto',
togglePresets: () => this.setState({ presetMenu: !s.presetMenu }),
presets: this.PRESETS.map((pz) => ({ trigger: pz.t, desc: pz.d, pick: () => { const g = this.cg(); const c = this.mkCmd(pz.t); this.setCmds(g.id, (a) => a.concat([c])); this.setState({ presetMenu: false }); this.log('Command', 'Command ' + c.trigger + ' hinzugefügt (ID: ' + c.cmdId + ')'); } })),
permOptions: ['Alle', 'Follower', 'Subs', 'VIPs', 'Mods'],
cmdListBorder: dg && dg.kind === 'cmd' ? accent : '#35295f',
cmdRows: (() => {
const g = this.cg();
if (!g) return [];
const chk = (on) => ({ ariaOn: on ? 'true' : 'false', border: on ? '#4a4190' : '#35295f', bg: on ? '#2b2152' : '#0e0a22', boxBorder: on ? 'var(--hl,#ff0082)' : '#4a4480', boxBg: on ? 'var(--hl,#ff0082)' : 'transparent', checkOp: on ? '1' : '0' });
const LOCH = { 'Am Anfang der Nachricht': 'Reagiert, wenn die Nachricht mit dem Command beginnt, z. B. „!so name“.', 'Exakte Nachricht': 'Reagiert nur, wenn die Nachricht genau dem Command entspricht.', 'Irgendwo in der Nachricht': 'Reagiert, sobald der Command irgendwo in der Nachricht vorkommt.' };
const byId = {}; g.cmds.forEach((x) => { byId[x.id] = x; });
const cmdRow = (c, i) => {
const upd = (patch) => this.updCmd(g.id, c.id, patch);
const pc = c.parent ? byId[c.parent] : null;
const on = c.active !== false && !(pc && pc.active === false);
const open = s.cmdOpen === c.id;
const oT = over && over.kind === 'cmd' && over.index === c.id;
const draft = s.userDraft[c.id] || '';
const addUser = () => { const nm = draft.trim().replace(/^@/, ''); if (!nm) return; upd({ users: c.users.concat([{ name: nm, mode: 'Whitelisted' }]) }); this.setState((st) => ({ userDraft: Object.assign({}, st.userDraft, { [c.id]: '' }) })); };
const grpNames = [['all', 'Alle'], ['mod', 'Moderator'], ['sub', 'Subscriber'], ['vip', 'VIPs']];
const activeGroups = grpNames.filter((x) => c.groups[x[0]]).map((x) => x[1]);
return {
trigger: c.trigger, response: c.response, cmdId: c.cmdId,
setTrigger: (e) => upd({ trigger: e.target.value }), setResponse: (e) => upd({ response: e.target.value }),
copyId: () => { this.copyText(c.cmdId); this.notify('Command-ID „' + c.cmdId + '“ kopiert'); },
open: open, closed: !open, openAria: open ? 'true' : 'false', setBg: open ? '#2a2456' : 'transparent', setColor: open ? '#ecebff' : '',
border: s.tg.newGlow && (s.cmdFlash || []).indexOf(c.id) >= 0 ? HL : (open ? 'var(--hl,#ff0082)' : '#35295f'),
toggleOpen: () => this.setState({ cmdOpen: open ? null : c.id }), dblOpen: (e) => { const t = e && e.target; if (t && t.closest && t.closest('input,textarea,select,button,label,a,[contenteditable],.grip')) return; try { const sel = window.getSelection && window.getSelection(); if (sel && sel.removeAllRanges) sel.removeAllRanges(); } catch (x) {} this.setState({ cmdOpen: open ? null : c.id }); },
loc: c.loc, locHint: LOCH[c.loc] || '', setLoc: (e) => upd({ loc: e.target.value }),
gcd: c.gcd, ucd: c.ucd, setGcd: (e) => upd({ gcd: e.target.value }), setUcd: (e) => upd({ ucd: e.target.value }),
permTabs: [['groups', 'Gruppen'], ['users', 'Nutzer']].map((x) => ({ name: x[1] + (x[0] === 'users' && c.users.length ? ' (' + c.users.length + ')' : ''), ariaOn: c.permTab === x[0] ? 'true' : 'false', border: c.permTab === x[0] ? 'var(--hl,#ff0082)' : 'transparent', color: c.permTab === x[0] ? '#ffffff' : '#a49fcf', pick: () => upd({ permTab: x[0] }) })),
groupTab: c.permTab !== 'users', userTab: c.permTab === 'users',
groups: grpNames.map((x) => Object.assign({ name: x[1], flip: () => upd({ groups: Object.assign({}, c.groups, { [x[0]]: !c.groups[x[0]] }) }) }, chk(!!c.groups[x[0]]))),
groupHint: c.groups.all ? 'Jeder im Chat kann den Command nutzen.' : (activeGroups.length ? 'Nur ' + activeGroups.join(', ') + ' können den Command nutzen.' : 'Keine Gruppe ausgewählt – nur Nutzer auf der Whitelist können den Command nutzen.'),
userDraft: draft,
setUserDraft: (e) => { const v = e.target.value; this.setState((st) => ({ userDraft: Object.assign({}, st.userDraft, { [c.id]: v }) })); },
userKey: (e) => { if (e.key === 'Enter') addUser(); },
addUser: addUser,
users: c.users.map((u, ui) => ({ name: u.name, mode: u.mode, dot: u.mode === 'Blacklisted' ? '#ff6b81' : HL, setMode: (e) => { const v = e.target.value; upd({ users: c.users.map((x, xi) => (xi === ui ? Object.assign({}, x, { mode: v }) : x)) }); }, remove: () => upd({ users: c.users.filter((x, xi) => xi !== ui) }) })),
noUsers: c.users.length === 0,
opts: [['ignoreBots', 'Bot-Accounts ignorieren', 'Nachrichten von Bots wie Nightbot, StreamElements, Moobot oder Accounts, die auf „bot“ enden, lösen den Command nicht aus.'], ['ignoreInternal', 'Eigene Nachrichten ignorieren', 'Nachrichten, die bl0kz selbst in den Chat schickt, lösen den Command nicht aus. Schützt vor Endlosschleifen.'], ['caseSens', 'Groß-/Kleinschreibung beachten', 'Nur „!Hallo“ zählt, nicht „!hallo“. Aus: egal, wie geschrieben wird.'], ['persist', 'Zähler speichern', 'Wie oft der Command genutzt wurde, bleibt auch nach einem Neustart erhalten. Im Text mit {count}.'], ['perUser', 'Zähler pro Nutzer speichern', 'Zählt für jeden Zuschauer einzeln und speichert es dauerhaft. Im Text mit {usercount}.']].map((x) => { const v = x[0] === 'ignoreInternal' ? (c.opts || {}).ignoreInternal !== false : !!(c.opts || {})[x[0]]; return Object.assign({ name: x[1], desc: x[2], flip: () => upd({ opts: Object.assign({}, c.opts, { [x[0]]: !v }) }) }, chk(v)); }),
sources: [['twMsg', 'Twitch Nachricht', '#b98cff'], ['twWhisper', 'Twitch Flüstern', '#b98cff'], ['twBot', 'Twitch Bot-Nachricht', '#b98cff'], ['twResub', 'Twitch Resub-Nachricht', '#b98cff']].map((x) => Object.assign({ name: x[1], color: x[2], flip: () => upd({ src: Object.assign({}, c.src, { [x[0]]: !c.src[x[0]] }) }) }, chk(!!c.src[x[0]]))),
dot: on ? '#e4ff00' : '#ff3b5c', dotGlow: on ? 'rgba(228,255,0,.6)' : 'rgba(255,59,92,.85)', ariaActive: on ? 'true' : 'false', offCls: on ? '' : 'boff',
delay: c.delay || '0', setDelay: (e) => upd({ delay: e.target.value }), delayColor: (parseInt(c.delay, 10) || 0) > 0 ? '#ffd28a' : '#8d87c0', delayBg: (parseInt(c.delay, 10) || 0) > 0 ? 'rgba(255,184,107,.1)' : 'transparent',
moveUp: () => this.cmdMoveStep(g, c.id, -1), moveDown: () => this.cmdMoveStep(g, c.id, 1),
noUp: !this.cmdCanMove(g.cmds, c.id, -1), noDown: !this.cmdCanMove(g.cmds, c.id, 1), upOp: this.cmdCanMove(g.cmds, c.id, -1) ? '1' : '0.35', downOp: this.cmdCanMove(g.cmds, c.id, 1) ? '1' : '0.35',
activeTitle: on ? 'Aktiv – klicken zum Deaktivieren' : 'Deaktiviert – klicken zum Aktivieren',
toggleActive: () => { upd({ active: c.active === false }); this.log('Command', c.trigger + ' ' + (on ? 'deaktiviert' : 'aktiviert')); },
opacity: dg && dg.kind === 'cmd' && dg.id === c.id ? '0.45' : (on ? '1' : '0.5'),
test: () => this.runCmd(c, g, true),
copy: () => { this.setState({ cmdClip: c }); this.notify(c.trigger + ' kopiert'); }, dup: () => this.cmdPasteAt(g, c, 'after', c),
cut: () => { this.setState({ cmdClip: c }); this.setCmds(g.id, (a) => a.filter((x) => x.id !== c.id)); this.notify(c.trigger + ' ausgeschnitten'); },
paste: () => this.cmdPasteAt(g, c, 'before'),
selKey: 'cmd:' + g.id + ':' + c.id, remove: () => { this.setCmds(g.id, (a) => a.filter((x) => x.id !== c.id)); this.log('Command', c.trigger + ' gelöscht'); },
lineTop: oT && over.pos === 'before' ? accent : 'transparent', lineBottom: oT && over.pos === 'after' ? accent : 'transparent',
dragStart: (e) => { if (!this.gripArmed) { e.preventDefault(); return; } this.start('cmd', { id: c.id })(e); },
dragOver: (e) => { if (!this.drag || this.drag.kind !== 'cmd') return; e.preventDefault(); e.stopPropagation(); this.setOver('cmd', c.id, this.half(e) ? 'after' : 'before'); },
drop: (e) => { e.preventDefault(); e.stopPropagation(); if (!this.drag || this.drag.kind !== 'cmd') return; const pos = over && over.index === c.id ? over.pos : 'before'; this.cmdDrop(g, this.drag.id, { on: c.id, pos: pos }); this.end(); }
};
};
const CC = '#7fd1ff';
const rows = []; let num = 0;
const rails = (col) => 'linear-gradient(' + col + ',' + col + ') left 0 top 0/1px 100% no-repeat, linear-gradient(' + col + ',' + col + ') right 0 top 0/1px 100% no-repeat, linear-gradient(' + this.tint(col, 0.07) + ',' + this.tint(col, 0.07) + ')';
const pushEnd = (k) => { const col = k.color || CC; const kids = g.cmds.filter((x) => x.parent === k.id).length; const key = 'end:' + k.id; const oE = over && over.kind === 'cmd' && over.index === key; const show = kids === 0 || (dg && dg.kind === 'cmd' && byId[dg.id] && byId[dg.id].kind !== 'cat');
rows.push({ isEnd: true, isCat: false, isCmd: false, gc: col, gbg: this.tint(col, 0.07), showDrop: show, endPad: show ? '8px 12px 14px' : '0 0 14px', endMB: '14px', endText: kids ? 'In „' + (k.title || 'Kategorie') + '“ ablegen' : 'Leer – Commands hierher ziehen', endBorder: oE ? accent : this.tint(col, 0.6), endBg: oE ? 'rgba(124,108,255,.12)' : 'transparent',
addInside: () => this.cmdAddAt(g, k, 'inside'),
dragOver: (e) => { if (!this.drag || this.drag.kind !== 'cmd') return; e.preventDefault(); e.stopPropagation(); this.setOver('cmd', key, 'in'); },
drop: (e) => { e.preventDefault(); e.stopPropagation(); if (!this.drag || this.drag.kind !== 'cmd') return; this.cmdDrop(g, this.drag.id, { end: k.id }); this.end(); } }); };
let openCat = null;
g.cmds.forEach((c, i) => {
if (openCat && c.parent !== openCat.id) { pushEnd(openCat); openCat = null; }
if (c.kind === 'cat') {
num = i + 1; const col = c.color || CC; const coll = !!c.collapsed; const kids = g.cmds.filter((x) => x.parent === c.id).length; const on = c.active !== false; const oT = over && over.kind === 'cmd' && over.index === c.id;
rows.push({ isCat: true, isCmd: false, isEnd: false, num: num, numPad: '34px', catPB: coll ? '14px' : '0', gc: col, title: c.title, tagBg: this.tint(col, 0.45),
hBg: coll ? this.tint(col, 0.2) : 'linear-gradient(180deg,' + this.tint(col, 0.2) + ' 0%,' + this.tint(col, 0.2) + ' 45%,' + this.tint(col, 0.07) + ' 100%)', hBB: coll ? '1px' : '0', hRad: coll ? '12px' : '12px 12px 0 0',
hShadow: s.tg.newGlow && (s.cmdFlash || []).indexOf(c.id) >= 0 ? '0 0 18px 2px ' + this.tint(col, 0.55) : 'none',
count: kids + (kids === 1 ? ' Command' : ' Commands'), expanded: !coll, collapsed: coll, eyeLabel: coll ? 'Kategorie aufklappen' : 'Kategorie einklappen',
toggleCollapse: () => this.updCmd(g.id, c.id, { collapsed: !coll }), setTitle: (e) => this.updCmd(g.id, c.id, { title: e.target.value }), setColor: (e) => this.updCmd(g.id, c.id, { color: e.target.value }),
dot: on ? '#e4ff00' : '#ff3b5c', dotGlow: on ? 'rgba(228,255,0,.6)' : 'rgba(255,59,92,.85)', ariaActive: on ? 'true' : 'false', offCls: on ? '' : 'boff', activeTitle: on ? 'Aktiv – klicken zum Deaktivieren' : 'Deaktiviert – klicken zum Aktivieren', toggleActive: () => this.updCmd(g.id, c.id, { active: !on }),
moveUp: () => this.cmdMoveStep(g, c.id, -1), moveDown: () => this.cmdMoveStep(g, c.id, 1), noUp: !this.cmdCanMove(g.cmds, c.id, -1), noDown: !this.cmdCanMove(g.cmds, c.id, 1), upOp: this.cmdCanMove(g.cmds, c.id, -1) ? '1' : '0.35', downOp: this.cmdCanMove(g.cmds, c.id, 1) ? '1' : '0.35',
remove: () => { this.setCmds(g.id, (a) => a.filter((x) => x.id !== c.id && x.parent !== c.id)); this.notify('Kategorie „' + c.title + '“ entfernt – erst nach Speichern endgültig'); },
opacity: dg && dg.kind === 'cmd' && dg.id === c.id ? '0.45' : '1', lineTop: oT ? accent : 'transparent',
dragStart: (e) => { if (!this.gripArmed) { e.preventDefault(); return; } this.start('cmd', { id: c.id })(e); },
dragOver: (e) => { if (!this.drag || this.drag.kind !== 'cmd') return; e.preventDefault(); e.stopPropagation(); this.setOver('cmd', c.id, 'before'); },
drop: (e) => { e.preventDefault(); e.stopPropagation(); if (!this.drag || this.drag.kind !== 'cmd') return; this.cmdDrop(g, this.drag.id, { cat: c.id }); this.end(); } });
if (coll) return; openCat = c; return;
}
if (pc_hidden(c)) return;
num = i + 1;
const pc = c.parent ? byId[c.parent] : null; const col = pc ? (pc.color || CC) : null;
const R = cmdRow(c, i); const pls = ['tw', 'yt', 'kick'].filter((k) => (c.src || {})[{ tw: 'twMsg', yt: 'yt', kick: 'kick' }[k]]); const ecol = c.color || (pls.length === 1 ? this.PCOL[pls[0]] : '');
const hideR = !!c.hideResp;
rows.push(Object.assign(R, { isCmd: true, isCat: false, isEnd: false, num: num, numPad: '21px', oPad: pc ? '8px 12px 0' : '8px 0 0', rails: pc ? rails(col) : 'transparent',
bg: ecol ? this.tint(ecol, 0.13) : '#241c45', shadow: 'inset 4px 0 0 ' + (R.border === '#35295f' ? (ecol ? this.tint(ecol, 0.6) : '#43356f') : R.border), border: R.border === '#35295f' ? (ecol ? this.tint(ecol, 0.6) : '#43356f') : R.border,
plats: [['tw', 'Twitch', 'twMsg']].map((x) => { const on = !!(c.src || {})[x[2]]; return { isTw: x[0] === 'tw', isYt: x[0] === 'yt', isKick: x[0] === 'kick', aria: on ? 'true' : 'false', color: on ? this.PCOL[x[0]] : '#5a5480', bg: on ? this.tint(this.PCOL[x[0]], 0.16) : 'transparent', title: x[1] + (on ? ' aktiv – klicken zum Ausschalten' : ' aus – klicken zum Einschalten'), toggle: () => this.updCmd(g.id, c.id, { src: Object.assign({}, c.src, { [x[2]]: !on }) }) }; }),
respPlats: pls.map((k) => ({ name: { tw: 'Twitch', yt: 'YouTube', kick: 'Kick' }[k], color: this.PCOL[k], value: (c.respPlat || {})[k] || '', set: (e) => { const v = e.target.value; this.updCmd(g.id, c.id, { respPlat: Object.assign({}, c.respPlat || {}, { [k]: v }) }); } })), hasRespPlats: pls.length > 1,
colors: this.colorChoices(c.color, (col) => this.updCmd(g.id, c.id, { color: col })), customColor: c.color || '#8b7bff', customBorder: c.color && this.SW.indexOf(c.color) < 0 ? '#ffffff' : 'transparent', setCustomColor: (e) => this.updCmd(g.id, c.id, { color: e.target.value }),
respShown: !hideR, respHidden: hideR, respEyeLabel: hideR ? 'Antwort einblenden' : 'Antwort ausblenden', toggleResp: () => this.updCmd(g.id, c.id, { hideResp: !hideR }),
addBelow: () => this.cmdAddAt(g, c, 'after'), addCatBelow: () => this.cmdAddCat(g, c), pasteBelow: () => this.cmdPasteAt(g, c, 'after'), addAbove: () => this.cmdAddAt(g, c, 'before'), addCatAbove: () => this.cmdAddCat(g, c, 'before'), pasteAboveQ: () => this.cmdPasteAt(g, c, 'before') }));
});
if (openCat) pushEnd(openCat);
return rows;
function pc_hidden(c) { const p = c.parent ? byId[c.parent] : null; return !!(p && p.collapsed); }
})(),
locOptions: ['Am Anfang der Nachricht', 'Exakte Nachricht', 'Irgendwo in der Nachricht'],
armGrip: () => { this.gripArmed = true; const up = () => { setTimeout(() => { this.gripArmed = false; }, 0); window.removeEventListener('mouseup', up); window.removeEventListener('dragend', up); }; window.addEventListener('mouseup', up); window.addEventListener('dragend', up); },
noClipAny: !(s.clip && s.clip.length), clipOpacity: s.clip && s.clip.length ? '1' : '0.35',
noCmdClip: !s.cmdClip, cmdPasteOpacity: s.cmdClip ? '1' : '0.35',
sideW: s.sideW + 'px',
resetSide: () => this.setState({ sideW: 360 }),
startResize: (e) => {
e.preventDefault();
const x0 = e.clientX; const w0 = s.sideW;
const mv = (ev) => this.setState({ sideW: Math.max(220, Math.min(480, w0 + ev.clientX - x0)) });
const up = () => { window.removeEventListener('mousemove', mv); window.removeEventListener('mouseup', up); document.body.style.cursor = ''; };
document.body.style.cursor = 'col-resize';
window.addEventListener('mousemove', mv); window.addEventListener('mouseup', up);
},
noCmds: !!this.cg() && this.cg().cmds.length === 0,
cmdEndLine: over && over.kind === 'cmd' && over.index === 'end' ? accent : 'transparent',
cmdEndOver: (e) => { if (!this.drag || this.drag.kind !== 'cmd') return; e.preventDefault(); this.setOver('cmd', 'end', 'in'); },
cmdEndDrop: (e) => { e.preventDefault(); if (!this.drag || this.drag.kind !== 'cmd') return; const g = this.cg(); this.cmdDrop(g, this.drag.id, { listEnd: true }); this.end(); }
};
}
}
window.Component = Component;
