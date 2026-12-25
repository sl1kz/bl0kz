// bl0kz-Netzwerk und Sound Link
//
// - Mehrere bl0kz im Heimnetz finden sich über einen gemeinsamen Code (Einstellungen › Netzwerk).
// - Remote-Decks: jedes bl0kz meldet, welche Decks es teilt und auf welchem Anschluss sein Deck-Webserver läuft.
//   Der Zugang zu geteilten Decks ist mit einem Schlüssel geschützt, der aus dem Code berechnet wird –
//   der Code selbst geht nie übers Netz.
// - Sound Link: bis zu 8 Blöcke senden oder empfangen Ton. Jeder Block läuft als eigenes kleines Programm
//   („bl0kz - Name.exe“, Start mit --worker, siehe linkworker.rs), damit Wave Link ihn als eigene App zeigt.
//   Die Block-Programme werden erst angelegt, wenn Sound Link eingeschaltet ist.
//
// Netzwerk (UDP, Anschluss 47870):
//   BLH + JSON                       „Hallo“ (ID, Name, Code-Prüfsumme, Ton-Quellen, geteilte Decks, Webserver-Anschluss)
//   BLS + code(8) + bid(1)           „Bitte schick mir Ton-Quelle bid“ (jede Sekunde wiederholt)
//   BLA + id(8) + bid(1) + seq(4) + codec(1) + Ton   Tonpaket
// Lokal zwischen bl0kz und den Block-Programmen (nur 127.0.0.1):
//   BLR + slot                       Block-Programm meldet sich an
//   BLW + slot + seq + codec + Ton   Ton vom Sende-Block
//   BLP + seq + codec + Ton          Ton an den Empfangs-Block

use serde::{Deserialize, Serialize};
use serde_json::{json, Value};
use sha2::{Digest, Sha256};
use std::collections::HashMap;
use std::io::{BufRead, BufReader, Write};
use std::net::{SocketAddr, UdpSocket};
use std::path::PathBuf;
use std::process::{Child, ChildStdin, Command, Stdio};
use std::sync::atomic::{AtomicU64, Ordering};
use std::sync::{Mutex, OnceLock};
use std::time::{Duration, Instant};
use tauri::{Emitter, Manager};

pub const PORT: u16 = 47870;
pub const SLOTS: usize = 8;
/// Version der Netzwerk-Sprache – andere Version = „Bitte bl0kz aktualisieren“
const PROTO: u64 = 1;

#[derive(Clone, Serialize, Deserialize, Default, PartialEq)]
pub struct Block {
    pub name: String,
    /// "send" oder "recv"
    pub mode: String,
    /// Senden: "in:<Gerät>" oder "loop:<Gerät>". Empfangen: "<PC-ID>/<Quelle>"
    #[serde(default)]
    pub src: String,
    #[serde(default = "d_vol")]
    pub vol: f32,
    /// Senden: "pcm" oder "o128" usw.
    #[serde(default)]
    pub quality: String,
    #[serde(default)]
    pub color: String,
    /// Empfangen: zusätzlich als Mikrofon in Windows (über ein freies virtuelles Kabel)
    #[serde(default)]
    pub mic: bool,
    /// Zugeteiltes Kabel (Name der Wiedergabe-Seite, z. B. „CABLE Input (VB-Audio Virtual Cable)“)
    #[serde(default)]
    pub cable: String,
    /// Name, den das Kabel-Mikrofon gerade in Windows hat
    #[serde(default)]
    pub mic_name: String,
    /// Block eingeschaltet (nur dann läuft sein Programm)
    #[serde(default = "d_true")]
    pub active: bool,
}
fn d_true() -> bool {
    true
}
fn d_vol() -> f32 {
    100.0
}

#[derive(Clone, Serialize, Deserialize)]
pub struct Config {
    pub id: String,
    pub name: String,
    pub code: String,
    #[serde(default)]
    pub blocks: Vec<Option<Block>>,
    #[serde(default)]
    pub manual: Vec<String>,
    /// Entfernte PCs (werden nicht mehr angezeigt)
    #[serde(default)]
    pub ignored: Vec<String>,
}

struct Peer {
    id: String,
    id8: u64,
    name: String,
    addr: SocketAddr,
    streams: Vec<(u8, String)>,
    decks: Value,
    http: u16,
    proto: u64,
    seen: Instant,
}

struct Worker {
    child: Child,
    stdin: Option<ChildStdin>,
    addr: Option<SocketAddr>,
}

struct Inner {
    cfg: Config,
    path: PathBuf,
    /// Netzwerk an (Einstellungen › Netzwerk)
    on: bool,
    /// Sound Link an (Block-Programme laufen)
    sound: bool,
    peers: HashMap<String, Peer>,
    workers: Vec<Option<Worker>>,
    subs: HashMap<u8, HashMap<SocketAddr, Instant>>,
    rsock: Option<UdpSocket>,
    lsock: Option<UdpSocket>,
    err: String,
    status: Vec<Value>,
    /// geteilte Decks und Anschluss des Deck-Webservers (kommt aus der Oberfläche)
    decks: Value,
    http: u16,
}

static GEN: AtomicU64 = AtomicU64::new(0);

fn st() -> &'static Mutex<Option<Inner>> {
    static S: OnceLock<Mutex<Option<Inner>>> = OnceLock::new();
    S.get_or_init(|| Mutex::new(None))
}
fn app_h() -> &'static Mutex<Option<tauri::AppHandle>> {
    static A: OnceLock<Mutex<Option<tauri::AppHandle>>> = OnceLock::new();
    A.get_or_init(|| Mutex::new(None))
}
fn emit(ev: &str, v: Value) {
    if let Some(a) = app_h().lock().ok().and_then(|a| a.clone()) {
        let _ = a.emit(ev, v);
    }
}
/// Mit dem Zustand arbeiten (lädt ihn beim ersten Mal)
fn with<R>(f: impl FnOnce(&mut Inner) -> R) -> Option<R> {
    let mut g = st().lock().ok()?;
    g.as_mut().map(f)
}

/// Nummer dieses PCs im bl0kz-Netzwerk
pub fn own_id() -> String {
    with(|i| i.cfg.id.clone()).unwrap_or_default()
}

pub fn fnv(s: &str) -> u64 {
    let mut h: u64 = 0xcbf29ce484222325;
    for b in s.bytes() {
        h ^= b as u64;
        h = h.wrapping_mul(0x100000001b3);
    }
    h
}
fn norm_code(c: &str) -> String {
    c.chars().filter(|c| c.is_ascii_alphanumeric()).map(|c| c.to_ascii_uppercase()).collect()
}
fn sha(s: &str) -> [u8; 32] {
    let mut h = Sha256::new();
    h.update(s.as_bytes());
    h.finalize().into()
}
fn code_hash(c: &str) -> u64 {
    u64::from_le_bytes(sha(&format!("bl0kz-link:{}", norm_code(c)))[..8].try_into().unwrap())
}
/// Schlüssel für geteilte Decks (wird aus dem Code berechnet, nie übertragen)
pub fn deck_key(c: &str) -> String {
    sha(&format!("bl0kz-deck:{}", norm_code(c)))[..16].iter().map(|b| format!("{b:02x}")).collect()
}
fn rnd() -> u64 {
    use std::hash::{BuildHasher, Hasher};
    let mut h = std::collections::hash_map::RandomState::new().build_hasher();
    h.write_u128(std::time::SystemTime::now().duration_since(std::time::UNIX_EPOCH).unwrap_or_default().as_nanos());
    h.write_u32(std::process::id());
    h.finish()
}
fn gen_code() -> String {
    const A: &[u8] = b"ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    let mut r = rnd() ^ (rnd() << 7);
    let mut s = String::new();
    for i in 0..8 {
        if i == 4 {
            s.push('-');
        }
        s.push(A[(r % A.len() as u64) as usize] as char);
        r /= A.len() as u64;
    }
    s
}

fn load_cfg(path: &PathBuf) -> Config {
    if let Ok(t) = std::fs::read_to_string(path) {
        if let Ok(mut c) = serde_json::from_str::<Config>(&t) {
            c.blocks.resize(SLOTS, None);
            return c;
        }
    }
    Config {
        id: format!("{:016x}", rnd()),
        name: std::env::var("COMPUTERNAME").unwrap_or_else(|_| "Mein PC".into()),
        code: gen_code(),
        blocks: vec![None; SLOTS],
        manual: vec![],
        ignored: vec![],
    }
}
fn save(i: &Inner) {
    if let Some(d) = i.path.parent() {
        let _ = std::fs::create_dir_all(d);
    }
    let _ = std::fs::write(&i.path, serde_json::to_string_pretty(&i.cfg).unwrap_or_default());
}

fn peers_json(i: &Inner) -> Value {
    let mut v: Vec<Value> = i
        .peers
        .values()
        .map(|p| {
            json!({
                "id": p.id, "name": p.name, "ip": p.addr.ip().to_string(), "http": p.http, "old": p.proto != PROTO,
                "streams": p.streams.iter().map(|(b, n)| json!({"bid": b, "name": n})).collect::<Vec<_>>(),
                "decks": p.decks
            })
        })
        .collect();
    v.sort_by(|a, b| a["name"].as_str().unwrap_or("").cmp(b["name"].as_str().unwrap_or("")));
    Value::Array(v)
}
fn emit_peers() {
    if let Some(v) = with(|i| peers_json(i)) {
        emit("link-peers", v);
    }
}
fn set_status(slot: usize, v: Value) {
    with(|i| {
        if slot < i.status.len() {
            if let (Some(cur), Some(new)) = (i.status[slot].as_object_mut(), v.as_object()) {
                if new.contains_key("msg") && !new.contains_key("err") {
                    cur.remove("err");
                }
                for (k, x) in new {
                    cur.insert(k.clone(), x.clone());
                }
            }
        }
    });
    let mut p = v;
    if let Some(o) = p.as_object_mut() {
        if o.contains_key("msg") && !o.contains_key("err") {
            o.insert("err".into(), Value::Null);
        }
        o.insert("slot".into(), json!(slot));
    }
    emit("link-status", p);
}

// ---------------------------------------------------------------- Block-Programme

/// Eigene .exe unter dem Namen des Blocks (für Wave Link): erst als Verknüpfung (spart Platz), sonst als Kopie
fn worker_exe(name: &str) -> Result<PathBuf, String> {
    let app = app_h().lock().ok().and_then(|a| a.clone()).ok_or("bl0kz startet noch")?;
    let me = std::env::current_exe().map_err(|e| e.to_string())?;
    let dir = app.path().app_local_data_dir().map_err(|e| e.to_string())?.join("blocks");
    std::fs::create_dir_all(&dir).map_err(|e| e.to_string())?;
    let safe: String = name
        .chars()
        .map(|c| if c.is_alphanumeric() || c == ' ' || c == '-' || c == '_' { c } else { '_' })
        .collect::<String>()
        .trim()
        .to_string();
    let safe = if safe.is_empty() { "Block".to_string() } else { safe };
    let ext = me.extension().map(|e| format!(".{}", e.to_string_lossy())).unwrap_or_default();
    let target = dir.join(format!("bl0kz - {}{}", safe, ext));
    let need = match (std::fs::metadata(&me), std::fs::metadata(&target)) {
        (Ok(a), Ok(b)) => a.len() != b.len() || a.modified().ok() != b.modified().ok(),
        _ => true,
    };
    if need {
        let _ = std::fs::remove_file(&target);
        if std::fs::hard_link(&me, &target).is_err() {
            std::fs::copy(&me, &target).map_err(|e| format!("Programm für den Block ließ sich nicht anlegen: {e}"))?;
        }
    }
    Ok(target)
}

fn stop_worker(slot: usize) {
    let w = with(|i| i.workers[slot].take()).flatten();
    if let Some(mut w) = w {
        if let Some(mut s) = w.stdin.take() {
            let _ = writeln!(s, "{{\"quit\":true}}");
        }
        std::thread::sleep(Duration::from_millis(60));
        let _ = w.child.kill();
        let _ = w.child.wait();
    }
}

fn start_worker(slot: usize) {
    stop_worker(slot);
    let Some((blk, port, run)) = with(|i| {
        i.status[slot] = json!({});
        (i.cfg.blocks[slot].clone(), i.lsock.as_ref().and_then(|s| s.local_addr().ok()).map(|a| a.port()).unwrap_or(0), i.on && i.sound)
    }) else {
        return;
    };
    let Some(b) = blk else {
        emit("link-status", json!({"slot": slot, "reset": true}));
        return;
    };
    if !b.active {
        set_status(slot, json!({"msg": "Block ist aus", "ok": false}));
        return;
    }
    if !run || port == 0 {
        set_status(slot, json!({"msg": "Sound Link ist aus", "ok": false}));
        return;
    }
    if b.src.is_empty() {
        set_status(slot, json!({"msg": if b.mode == "send" { "Quelle wählen" } else { "Quelle vom anderen PC wählen" }, "ok": false}));
        return;
    }
    let exe = match worker_exe(&b.name) {
        Ok(p) => p,
        Err(e) => {
            set_status(slot, json!({"err": e}));
            return;
        }
    };
    let mut cmd = Command::new(&exe);
    cmd.arg("--worker").stdin(Stdio::piped()).stdout(Stdio::piped()).stderr(Stdio::null());
    #[cfg(windows)]
    {
        use std::os::windows::process::CommandExt;
        cmd.creation_flags(0x0800_0000);
    }
    match cmd.spawn() {
        Ok(mut child) => {
            let mut stdin = child.stdin.take();
            let stdout = child.stdout.take();
            let out = if b.mode == "recv" && b.mic { b.cable.clone() } else { String::new() };
            let wc = json!({"slot": slot, "mode": b.mode, "src": b.src, "out": out, "vol": b.vol, "port": port, "name": b.name, "quality": b.quality});
            if let Some(s) = stdin.as_mut() {
                let _ = writeln!(s, "{}", wc);
                let _ = s.flush();
            }
            let pid = child.id();
            with(|i| i.workers[slot] = Some(Worker { child, stdin, addr: None }));
            if let Some(out) = stdout {
                std::thread::spawn(move || {
                    for line in BufReader::new(out).lines() {
                        let Ok(l) = line else { break };
                        let cur = with(|i| i.workers[slot].as_ref().map(|w| w.child.id())).flatten();
                        if cur != Some(pid) {
                            continue;
                        }
                        if let Ok(v) = serde_json::from_str::<Value>(&l) {
                            set_status(slot, v);
                        }
                    }
                });
            }
        }
        Err(e) => set_status(slot, json!({"err": format!("Block-Programm startet nicht: {e}")})),
    }
}

fn restart_all() {
    std::thread::spawn(|| {
        for s in 0..SLOTS {
            start_worker(s);
        }
    });
}
pub fn stop_all() {
    for s in 0..SLOTS {
        stop_worker(s);
    }
}

// ---------------------------------------------------------------- Netzwerk

fn hello(i: &Inner) -> Vec<u8> {
    let streams: Vec<Value> = i
        .cfg
        .blocks
        .iter()
        .enumerate()
        .filter_map(|(k, b)| {
            let b = b.as_ref()?;
            if b.mode == "send" && i.workers[k].is_some() {
                Some(json!({"bid": k, "name": b.name}))
            } else {
                None
            }
        })
        .collect();
    let j = json!({"v": PROTO, "id": i.cfg.id, "name": i.cfg.name, "h": format!("{:016x}", code_hash(&i.cfg.code)), "streams": streams, "decks": i.decks, "http": i.http});
    let mut v = b"BLH".to_vec();
    v.extend_from_slice(j.to_string().as_bytes());
    v
}

/// Verspätete Gamepad-Pakete aussortieren (sonst „klemmt“ eine Taste)
fn pad_fresh(id: &str, nr: u32) -> bool {
    static L: OnceLock<Mutex<HashMap<String, (u32, Instant)>>> = OnceLock::new();
    let Ok(mut m) = L.get_or_init(|| Mutex::new(HashMap::new())).lock() else { return false };
    if let Some((alt, t)) = m.get(id) {
        // nach 2 s Pause gilt alles wieder (der andere PC wurde neu gestartet)
        if t.elapsed() < Duration::from_secs(2) && nr.wrapping_sub(*alt) as i32 <= 0 {
            return false;
        }
    }
    m.insert(id.to_string(), (nr, Instant::now()));
    true
}
/// Controller-Stand an alle verbundenen bl0kz schicken
pub fn send_pad(v: &Value) {
    static NR: std::sync::atomic::AtomicU32 = std::sync::atomic::AtomicU32::new(1);
    let nr = NR.fetch_add(1, Ordering::SeqCst);
    let r = with(|i| {
        let a: Vec<SocketAddr> = i.peers.values().map(|p| p.addr).collect();
        Some((a, code_hash(&i.cfg.code), i.rsock.as_ref()?.try_clone().ok()?))
    })
    .flatten();
    let Some((addrs, hash, s)) = r else { return };
    let mut pkt = b"BLG".to_vec();
    pkt.extend_from_slice(&hash.to_le_bytes());
    pkt.extend_from_slice(&nr.to_le_bytes());
    pkt.extend_from_slice(v.to_string().as_bytes());
    for a in addrs {
        let _ = s.send_to(&pkt, a);
    }
}

/// Nachricht des Fahrspiels (Multiplayer) an genau einen anderen PC schicken
#[tauri::command]
pub fn link_game(peer: String, data: String) -> bool {
    if data.len() > 7000 {
        return false;
    }
    let r = with(|i| Some((i.peers.get(&peer)?.addr, code_hash(&i.cfg.code), i.rsock.as_ref()?.try_clone().ok()?))).flatten();
    let Some((addr, hash, s)) = r else { return false };
    let mut pkt = b"BLD".to_vec();
    pkt.extend_from_slice(&hash.to_le_bytes());
    pkt.extend_from_slice(data.as_bytes());
    s.send_to(&pkt, addr).is_ok()
}

fn handle_remote(buf: &[u8], from: SocketAddr) {
    if buf.len() < 3 || &buf[..2] != b"BL" {
        return;
    }
    match buf[2] {
        b'H' => {
            let Ok(j) = serde_json::from_slice::<Value>(&buf[3..]) else { return };
            let id = j["id"].as_str().unwrap_or("").to_string();
            let changed = with(|i| {
                let myh = format!("{:016x}", code_hash(&i.cfg.code));
                if id.is_empty() || id == i.cfg.id || i.cfg.ignored.contains(&id) || j["h"].as_str() != Some(myh.as_str()) {
                    return false;
                }
                let name = j["name"].as_str().unwrap_or("?").chars().take(40).collect::<String>();
                let streams: Vec<(u8, String)> = j["streams"]
                    .as_array()
                    .map(|a| a.iter().map(|s| (s["bid"].as_u64().unwrap_or(0) as u8, s["name"].as_str().unwrap_or("").to_string())).collect())
                    .unwrap_or_default();
                let decks = if j["decks"].is_array() { j["decks"].clone() } else { json!([]) };
                let http = j["http"].as_u64().unwrap_or(0) as u16;
                let proto = j["v"].as_u64().unwrap_or(0);
                match i.peers.get_mut(&id) {
                    Some(p) => {
                        let ch = p.name != name || p.streams != streams || p.addr != from || p.decks != decks || p.http != http || p.proto != proto;
                        p.name = name;
                        p.streams = streams;
                        p.addr = from;
                        p.decks = decks;
                        p.http = http;
                        p.proto = proto;
                        p.seen = Instant::now();
                        ch
                    }
                    None => {
                        let id8 = fnv(&id);
                        i.peers.insert(id.clone(), Peer { id, id8, name, addr: from, streams, decks, http, proto, seen: Instant::now() });
                        true
                    }
                }
            })
            .unwrap_or(false);
            if changed {
                emit_peers();
            }
        }
        b'S' => {
            if buf.len() < 12 {
                return;
            }
            let h = u64::from_le_bytes(buf[3..11].try_into().unwrap());
            let bid = buf[11];
            with(|i| {
                if h == code_hash(&i.cfg.code) {
                    i.subs.entry(bid).or_default().insert(from, Instant::now());
                }
            });
        }
        // Gamepad: "BLG" + Code-Prüfwert (8) + Zähler (4) + JSON
        b'G' => {
            if buf.len() < 16 {
                return;
            }
            let h = u64::from_le_bytes(buf[3..11].try_into().unwrap());
            let nr = u32::from_le_bytes(buf[11..15].try_into().unwrap());
            let r = with(|i| {
                if h != code_hash(&i.cfg.code) {
                    return None;
                }
                let p = i.peers.values().find(|p| p.addr == from)?;
                Some((p.id.clone(), p.name.clone()))
            })
            .flatten();
            let Some((id, name)) = r else { return };
            if !pad_fresh(&id, nr) {
                return;
            }
            let Ok(v) = serde_json::from_slice::<Value>(&buf[15..]) else { return };
            if let Some(a) = app_h().lock().ok().and_then(|a| a.clone()) {
                crate::pad::from_net(&a, &id, &name, &v);
            }
        }
        // Fahrspiel (Multiplayer): "BLD" + Code-Prüfwert (8) + JSON, geht unverändert an die Oberfläche
        b'D' => {
            if buf.len() < 12 {
                return;
            }
            let h = u64::from_le_bytes(buf[3..11].try_into().unwrap());
            let r = with(|i| {
                if h != code_hash(&i.cfg.code) {
                    return None;
                }
                let p = i.peers.values().find(|p| p.addr == from)?;
                Some((p.id.clone(), p.name.clone()))
            })
            .flatten();
            let Some((id, name)) = r else { return };
            let Ok(d) = std::str::from_utf8(&buf[11..]) else { return };
            emit("spiel-netz", json!({ "id": id, "name": name, "d": d }));
        }
        b'A' => {
            if buf.len() < 17 {
                return;
            }
            let id8 = u64::from_le_bytes(buf[3..11].try_into().unwrap());
            let bid = buf[11];
            let r = with(|i| {
                let p = i.peers.values().find(|p| p.id8 == id8)?;
                let key = format!("{}/{}", p.id, bid);
                let t: Vec<SocketAddr> = i
                    .cfg
                    .blocks
                    .iter()
                    .enumerate()
                    .filter_map(|(k, b)| {
                        let b = b.as_ref()?;
                        if b.mode == "recv" && b.src == key {
                            i.workers[k].as_ref()?.addr
                        } else {
                            None
                        }
                    })
                    .collect();
                Some((t, i.lsock.as_ref()?.try_clone().ok()?))
            })
            .flatten();
            let Some((targets, ls)) = r else { return };
            let mut pkt = b"BLP".to_vec();
            pkt.extend_from_slice(&buf[12..]);
            for t in targets {
                let _ = ls.send_to(&pkt, t);
            }
        }
        _ => {}
    }
}

fn handle_local(buf: &[u8], from: SocketAddr) {
    if buf.len() < 4 || &buf[..2] != b"BL" {
        return;
    }
    let slot = buf[3] as usize;
    if slot >= SLOTS {
        return;
    }
    match buf[2] {
        b'R' => {
            with(|i| {
                if let Some(w) = i.workers[slot].as_mut() {
                    w.addr = Some(from);
                }
            });
        }
        b'W' => {
            let r = with(|i| {
                let subs: Vec<SocketAddr> = i.subs.get(&(slot as u8)).map(|m| m.keys().copied().collect()).unwrap_or_default();
                if subs.is_empty() {
                    return None;
                }
                Some((fnv(&i.cfg.id), subs, i.rsock.as_ref()?.try_clone().ok()?))
            })
            .flatten();
            let Some((id8, subs, rs)) = r else { return };
            let mut pkt = Vec::with_capacity(buf.len() + 9);
            pkt.extend_from_slice(b"BLA");
            pkt.extend_from_slice(&id8.to_le_bytes());
            pkt.push(slot as u8);
            pkt.extend_from_slice(&buf[4..]);
            for s in subs {
                let _ = rs.send_to(&pkt, s);
            }
        }
        _ => {}
    }
}

/// Netzwerk starten: Anschlüsse öffnen und Hintergrund-Aufgaben starten
fn net_up() -> Result<(), String> {
    let gen = GEN.fetch_add(1, Ordering::SeqCst) + 1;
    let rsock = UdpSocket::bind(("0.0.0.0", PORT)).map_err(|e| format!("Anschluss {PORT} ist belegt – läuft bl0kz zweimal? ({e})"))?;
    let _ = rsock.set_broadcast(true);
    let _ = rsock.set_read_timeout(Some(Duration::from_millis(300)));
    let lsock = UdpSocket::bind("127.0.0.1:0").map_err(|e| e.to_string())?;
    let _ = lsock.set_read_timeout(Some(Duration::from_millis(300)));
    let (r2, r3, l2) = (rsock.try_clone().map_err(|e| e.to_string())?, rsock.try_clone().map_err(|e| e.to_string())?, lsock.try_clone().map_err(|e| e.to_string())?);
    with(|i| {
        i.rsock = Some(rsock);
        i.lsock = Some(lsock);
        i.err.clear();
    });
    std::thread::spawn(move || {
        let mut buf = vec![0u8; 8192];
        while GEN.load(Ordering::SeqCst) == gen {
            if let Ok((n, from)) = r2.recv_from(&mut buf) {
                handle_remote(&buf[..n], from);
            }
        }
    });
    std::thread::spawn(move || {
        let mut buf = vec![0u8; 8192];
        while GEN.load(Ordering::SeqCst) == gen {
            if let Ok((n, from)) = l2.recv_from(&mut buf) {
                handle_local(&buf[..n], from);
            }
        }
    });
    // jede Sekunde: Hallo senden, Ton-Quellen anfordern, Altes aufräumen
    std::thread::spawn(move || {
        while GEN.load(Ordering::SeqCst) == gen {
            let r = with(|i| {
                let before = i.peers.len();
                i.peers.retain(|id, p| {
                    let da = p.seen.elapsed() < Duration::from_secs(6);
                    if !da {
                        crate::pad::net_lost(id);
                    }
                    da
                });
                let lost = i.peers.len() != before;
                for m in i.subs.values_mut() {
                    m.retain(|_, t| t.elapsed() < Duration::from_secs(3));
                }
                let reqs: Vec<(SocketAddr, u8)> = if i.sound {
                    i.cfg
                        .blocks
                        .iter()
                        .filter_map(|b| {
                            let b = b.as_ref()?;
                            if b.mode != "recv" {
                                return None;
                            }
                            let (pid, bid) = b.src.split_once('/')?;
                            let p = i.peers.get(pid)?;
                            Some((p.addr, bid.parse::<u8>().ok()?))
                        })
                        .collect()
                } else {
                    vec![]
                };
                let peers: Vec<SocketAddr> = i.peers.values().map(|p| p.addr).collect();
                (lost, hello(i), peers, i.cfg.manual.clone(), reqs, code_hash(&i.cfg.code))
            });
            let Some((lost, pkt, peers, manual, reqs, hash)) = r else { break };
            if lost {
                emit_peers();
            }
            let _ = r3.send_to(&pkt, ("255.255.255.255", PORT));
            for p in peers {
                let _ = r3.send_to(&pkt, p);
            }
            for m in manual {
                let target = if m.contains(':') { m } else { format!("{m}:{PORT}") };
                let _ = r3.send_to(&pkt, target.as_str());
            }
            for (addr, bid) in reqs {
                let mut v = b"BLS".to_vec();
                v.extend_from_slice(&hash.to_le_bytes());
                v.push(bid);
                let _ = r3.send_to(&v, addr);
            }
            std::thread::sleep(Duration::from_millis(1000));
        }
    });
    Ok(())
}

fn net_down() {
    GEN.fetch_add(1, Ordering::SeqCst);
    stop_all();
    with(|i| {
        i.rsock = None;
        i.lsock = None;
        i.peers.clear();
        i.subs.clear();
        for s in i.status.iter_mut() {
            *s = json!({});
        }
    });
    emit_peers();
}

pub fn init(app: &tauri::AppHandle) {
    if let Ok(mut a) = app_h().lock() {
        *a = Some(app.clone());
    }
    let path = crate::data_dir(app).map(|d| d.join("netzwerk.json")).unwrap_or_else(|_| PathBuf::from("netzwerk.json"));
    let cfg = load_cfg(&path);
    if let Ok(mut g) = st().lock() {
        let i = Inner {
            cfg,
            path,
            on: false,
            sound: false,
            peers: HashMap::new(),
            workers: (0..SLOTS).map(|_| None).collect(),
            subs: HashMap::new(),
            rsock: None,
            lsock: None,
            err: String::new(),
            status: (0..SLOTS).map(|_| json!({})).collect(),
            decks: json!([]),
            http: 0,
        };
        save(&i);
        *g = Some(i);
    }
}

fn state_json(i: &Inner) -> Value {
    json!({
        "on": i.on, "sound": i.sound, "id": i.cfg.id, "name": i.cfg.name, "code": i.cfg.code, "deckKey": deck_key(&i.cfg.code),
        "blocks": i.cfg.blocks, "manual": i.cfg.manual, "ignored": i.cfg.ignored.len(), "peers": peers_json(i), "status": i.status, "err": i.err
    })
}
fn emit_state() {
    if let Some(v) = with(|i| state_json(i)) {
        emit("link-state", v);
    }
}

// ---------------------------------------------------------------- Befehle für die Oberfläche

#[tauri::command]
pub fn link_state() -> Value {
    with(|i| state_json(i)).unwrap_or(Value::Null)
}

/// Netzwerk und/oder Sound Link ein- oder ausschalten
#[tauri::command(async)]
pub fn link_power(on: bool, sound: bool) -> Value {
    let (was_on, was_sound) = with(|i| (i.on, i.sound)).unwrap_or((false, false));
    if on && !was_on {
        if let Err(e) = net_up() {
            with(|i| {
                i.on = false;
                i.err = e;
            });
            emit_state();
            return link_state();
        }
    }
    if !on && was_on {
        net_down();
    }
    with(|i| {
        i.on = on;
        i.sound = on && sound;
    });
    let now_sound = on && sound;
    if now_sound != (was_on && was_sound) || (on && !was_on) {
        if now_sound {
            restart_all();
        } else {
            stop_all();
            for s in 0..SLOTS {
                let has = with(|i| i.cfg.blocks[s].is_some()).unwrap_or(false);
                if has {
                    set_status(s, json!({"msg": "Sound Link ist aus", "ok": false}));
                }
            }
        }
    }
    emit_state();
    link_state()
}

#[tauri::command]
pub fn link_name(name: String) {
    with(|i| {
        let n = name.trim();
        i.cfg.name = if n.is_empty() { std::env::var("COMPUTERNAME").unwrap_or_else(|_| "Mein PC".into()) } else { n.chars().take(40).collect() };
        save(i);
    });
    emit_state();
}

/// Code setzen (None = neu erzeugen)
#[tauri::command]
pub fn link_code(code: Option<String>) -> Value {
    with(|i| {
        i.cfg.code = match code {
            Some(c) if norm_code(&c).len() >= 4 => c.trim().to_uppercase(),
            _ => gen_code(),
        };
        i.peers.clear();
        i.subs.clear();
        save(i);
    });
    emit_peers();
    emit_state();
    link_state()
}

/// Einen PC aus der Liste entfernen (bis „wieder zulassen“)
#[tauri::command]
pub fn link_forget(id: String, undo: bool) {
    with(|i| {
        if undo {
            i.cfg.ignored.clear();
        } else {
            if !i.cfg.ignored.contains(&id) {
                i.cfg.ignored.push(id.clone());
            }
            i.peers.remove(&id);
        }
        save(i);
    });
    emit_peers();
    emit_state();
}

#[tauri::command]
pub fn link_manual(list: Vec<String>) {
    with(|i| {
        i.cfg.manual = list.into_iter().map(|s| s.trim().to_string()).filter(|s| !s.is_empty()).collect();
        save(i);
    });
}

/// Geteilte Decks und Anschluss des Deck-Webservers (0 = aus) für das „Hallo“
#[tauri::command]
pub fn link_share(decks: Value, http: u16) {
    with(|i| {
        i.decks = if decks.is_array() { decks } else { json!([]) };
        i.http = http;
    });
}

#[tauri::command(async)]
pub fn link_devices() -> Value {
    use cpal::traits::{DeviceTrait, HostTrait};
    let host = cpal::default_host();
    let ins: Vec<String> = host.input_devices().map(|it| it.filter_map(|d| d.name().ok()).collect()).unwrap_or_default();
    let outs: Vec<String> = host.output_devices().map(|it| it.filter_map(|d| d.name().ok()).collect()).unwrap_or_default();
    let cables = crate::cable::pairs();
    json!({"inputs": ins, "outputs": outs, "cables": cables.len()})
}

/// Block setzen oder löschen (None). Kümmert sich auch um das Kabel-Mikrofon.
#[tauri::command(async)]
pub fn link_block(slot: usize, block: Option<Block>) -> Result<Value, String> {
    if slot >= SLOTS {
        return Err("Ungültiger Platz".into());
    }
    let old = with(|i| i.cfg.blocks[slot].clone()).flatten();
    let mut nb = block.map(|mut b| {
        b.vol = b.vol.clamp(0.0, 200.0);
        b.name = b.name.trim().chars().take(40).collect();
        if b.name.is_empty() {
            b.name = format!("Block {}", slot + 1);
        }
        b
    });
    let mut note = String::new();
    // Kabel-Mikrofon: nur bei Empfangs-Blöcken mit „Als Mikrofon“
    let want_mic = nb.as_ref().map(|b| b.mode == "recv" && b.mic).unwrap_or(false);
    let old_cable = old.as_ref().map(|b| b.cable.clone()).unwrap_or_default();
    if let Some(b) = nb.as_mut() {
        b.cable = old_cable.clone();
        b.mic_name = old.as_ref().map(|o| o.mic_name.clone()).unwrap_or_default();
    }
    if !want_mic && !old_cable.is_empty() {
        // Kabel freigeben und den ursprünglichen Namen zurückgeben
        let _ = crate::cable::rename_any(&old_cable, "");
        if let Some(b) = nb.as_mut() {
            b.cable.clear();
            b.mic_name.clear();
        }
    }
    if want_mic {
        let b = nb.as_mut().unwrap();
        if b.cable.is_empty() {
            let used: Vec<String> = with(|i| i.cfg.blocks.iter().enumerate().filter(|(k, _)| *k != slot).filter_map(|(_, x)| x.as_ref().map(|x| x.cable.clone())).filter(|c| !c.is_empty()).collect()).unwrap_or_default();
            let all = crate::cable::pairs();
            match all.into_iter().find(|c| !used.contains(c)) {
                Some(c) => b.cable = c,
                None => {
                    b.mic = false;
                    note = "Kein freies virtuelles Kabel. Installiere VB-Cable (kostenlos) – für weitere Mikrofone die Pakete „A+B“ oder „C+D“.".into();
                }
            }
        }
        if !b.cable.is_empty() && (b.mic_name.is_empty() || old.as_ref().map(|o| o.name != b.name).unwrap_or(true)) {
            match crate::cable::rename_any(&b.cable, &b.name) {
                Ok(n) => b.mic_name = n,
                Err(e) => note = format!("Mikrofon konnte nicht umbenannt werden: {e}"),
            }
        }
    }
    let only_vol = with(|i| {
        let only = match (&old, &nb) {
            (Some(a), Some(b)) => {
                let mut a2 = a.clone();
                a2.vol = b.vol;
                a2.color = b.color.clone();
                &a2 == b && i.workers[slot].is_some()
            }
            _ => false,
        };
        i.cfg.blocks[slot] = nb.clone();
        save(i);
        only
    })
    .unwrap_or(false);
    if only_vol {
        send_vol(slot);
    } else {
        start_worker(slot);
    }
    emit_state();
    Ok(json!({"block": nb, "note": note}))
}

fn send_vol(slot: usize) {
    with(|i| {
        let v = i.cfg.blocks[slot].as_ref().map(|b| b.vol).unwrap_or(100.0);
        if let Some(w) = i.workers[slot].as_mut() {
            if let Some(s) = w.stdin.as_mut() {
                let _ = writeln!(s, "{{\"vol\":{}}}", v);
                let _ = s.flush();
            }
        }
    });
}

#[tauri::command]
pub fn link_vol(slot: usize, vol: f32) {
    if slot >= SLOTS {
        return;
    }
    with(|i| {
        if let Some(b) = i.cfg.blocks[slot].as_mut() {
            b.vol = vol.clamp(0.0, 200.0);
        }
        save(i);
    });
    send_vol(slot);
}

/// Anfrage an das bl0kz eines anderen PCs (nur Remote-Decks): Ansicht holen oder Button drücken
#[tauri::command(async)]
pub fn link_fetch(peer: String, path: String, body: String) -> Result<String, String> {
    if path != "/api/rdeck" && path != "/api/rpress" && path != "/api/rknob" && path != "/api/plogo" {
        return Err("Nicht erlaubt".into());
    }
    let (ip, http, key) = with(|i| {
        let p = i.peers.get(&peer)?;
        Some((p.addr.ip().to_string(), p.http, deck_key(&i.cfg.code)))
    })
    .flatten()
    .ok_or("PC nicht gefunden")?;
    if http == 0 {
        return Err("Der Deck-Server auf dem anderen PC läuft nicht".into());
    }
    let url = format!("http://{ip}:{http}{path}?k={key}");
    let client = reqwest::blocking::Client::builder().timeout(Duration::from_millis(2500)).build().map_err(|e| e.to_string())?;
    let r = client.post(&url).body(body).send().map_err(|e| format!("Keine Antwort: {e}"))?;
    r.text().map_err(|e| e.to_string())
}
