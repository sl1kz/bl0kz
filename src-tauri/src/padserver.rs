//! Gamepad: kleiner Webserver nur für diesen PC (127.0.0.1). Er liefert OBS die Anzeige-Seite
//! und schickt Tastendrücke und Ein-/Ausblenden live über einen WebSocket hinterher.

use std::collections::HashMap;
use std::io::{Read, Write};
use std::net::{TcpListener, TcpStream};
use std::sync::mpsc::{channel, RecvTimeoutError, Sender};
use std::sync::{Arc, Mutex, OnceLock};
use std::time::Duration;
use tungstenite::protocol::{Role, WebSocket};
use tungstenite::Message;

pub const PORT: u16 = 47890;
/// Datei zu einem Pfad: Inhalt und Typ
pub type Files = Arc<dyn Fn(&str) -> Option<(Vec<u8>, &'static str)> + Send + Sync>;

#[derive(Default)]
struct Hub {
    clients: Vec<Sender<Arc<str>>>,
    inputs: HashMap<(String, u8), Arc<str>>,
    shown: HashMap<String, Arc<str>>,
    pc: String,
    /// Was die Anzeigen über sich melden: Nummer → (Zeitpunkt, Angaben)
    stand: HashMap<String, (std::time::Instant, serde_json::Value)>,
    port: u16,
}
fn hub() -> &'static Mutex<Hub> {
    static H: OnceLock<Mutex<Hub>> = OnceLock::new();
    H.get_or_init(|| Mutex::new(Hub::default()))
}
fn lock() -> std::sync::MutexGuard<'static, Hub> {
    hub().lock().unwrap_or_else(|e| e.into_inner())
}

/// Stand eines Controllers verteilen (json = fertige Nachricht)
pub fn input(q: &str, n: u8, json: String) {
    let m: Arc<str> = json.into();
    let mut h = lock();
    h.inputs.insert((q.to_string(), n), m.clone());
    h.clients.retain(|c| c.send(m.clone()).is_ok());
}
/// Controller ist weg
pub fn gone(q: &str, n: Option<u8>) {
    let mut h = lock();
    let ks: Vec<(String, u8)> = h.inputs.keys().filter(|k| k.0 == q && n.is_none_or(|n| n == k.1)).cloned().collect();
    for k in ks {
        h.inputs.remove(&k);
        let m: Arc<str> = serde_json::json!({ "t": "e", "q": k.0, "n": k.1, "weg": true, "b": [], "a": [] }).to_string().into();
        h.clients.retain(|c| c.send(m.clone()).is_ok());
    }
}
/// Gamepad ein- oder ausblenden
pub fn show(id: &str, an: bool, art: &str, ms: u32) {
    let v = |ms: u32| -> Arc<str> { serde_json::json!({ "t": "s", "id": id, "an": an, "art": art, "ms": ms }).to_string().into() };
    let mut h = lock();
    h.shown.insert(id.to_string(), v(0)); // wer später dazukommt, sieht den Zustand ohne Animation
    let m = v(ms);
    h.clients.retain(|c| c.send(m.clone()).is_ok());
}
/// Meldungen der Anzeigen aus den letzten Sekunden
pub fn stand() -> Vec<serde_json::Value> {
    let mut h = lock();
    h.stand.retain(|_, v| v.0.elapsed() < Duration::from_secs(6));
    h.stand.values().map(|v| v.1.clone()).collect()
}
fn stand_merken(query: &str) {
    let mut o = serde_json::Map::new();
    for (k, v) in query.split('&').take(12).filter_map(|x| x.split_once('=')) {
        if k.len() <= 8 && v.len() <= 400 {
            o.insert(k.to_string(), v.into());
        }
    }
    let k = format!("{}|{}", o.get("id").and_then(|x| x.as_str()).unwrap_or(""), o.get("obs").and_then(|x| x.as_str()).unwrap_or(""));
    let mut h = lock();
    if h.stand.len() < 64 || h.stand.contains_key(&k) {
        h.stand.insert(k, (std::time::Instant::now(), o.into()));
    }
}
/// Alles, was eine neue Anzeige wissen muss
fn jetzt(h: &Hub) -> Vec<Arc<str>> {
    let hallo: Arc<str> = serde_json::json!({ "t": "h", "pc": h.pc }).to_string().into();
    std::iter::once(&hallo).chain(h.shown.values()).chain(h.inputs.values()).cloned().collect()
}
/// Ein Logo ist da: Anzeigen, die darauf warten, laden es nach
pub fn logo(id: &str) {
    let m: Arc<str> = serde_json::json!({ "t": "l", "id": id }).to_string().into();
    lock().clients.retain(|c| c.send(m.clone()).is_ok());
}
/// Nummer dieses PCs im bl0kz-Netzwerk: Die Anzeige erkennt daran, ob ein Link von einem anderen PC stammt
pub fn set_pc(id: &str) {
    lock().pc = id.to_string();
}
/// Läuft der Server schon? Sonst starten.
pub fn start(files: Files) -> Result<u16, String> {
    let mut h = lock();
    if h.port != 0 {
        return Ok(h.port);
    }
    let l = TcpListener::bind(("127.0.0.1", PORT)).map_err(|e| format!("Anschluss {PORT} ist belegt – läuft bl0kz zweimal? ({e})"))?;
    h.port = PORT;
    std::thread::spawn(move || {
        for s in l.incoming().flatten() {
            let f = files.clone();
            std::thread::spawn(move || {
                let _ = serve(s, f);
            });
        }
    });
    Ok(PORT)
}

fn local_host(h: &str) -> bool {
    let n = h.rsplit_once(':').map(|x| x.0).unwrap_or(h);
    n == "127.0.0.1" || n.eq_ignore_ascii_case("localhost")
}

fn serve(mut s: TcpStream, files: Files) -> std::io::Result<()> {
    s.set_read_timeout(Some(Duration::from_secs(5)))?;
    s.set_write_timeout(Some(Duration::from_secs(5)))?;
    let _ = s.set_nodelay(true);
    let mut buf = Vec::new();
    let mut one = [0u8; 1024];
    while !buf.windows(4).any(|w| w == b"\r\n\r\n") {
        let n = s.read(&mut one)?;
        if n == 0 || buf.len() > 16384 {
            return Ok(());
        }
        buf.extend_from_slice(&one[..n]);
    }
    let txt = String::from_utf8_lossy(&buf).to_string();
    let mut lines = txt.split("\r\n");
    let first = lines.next().unwrap_or("");
    let mut p = first.split(' ');
    let method = p.next().unwrap_or("").to_string();
    let url = p.next().unwrap_or("/").to_string();
    let head: HashMap<String, String> = lines.filter_map(|l| l.split_once(':')).map(|(a, b)| (a.trim().to_lowercase(), b.trim().to_string())).collect();
    let get = |k: &str| head.get(k).map(|x| x.as_str()).unwrap_or("");
    let answer = |s: &mut TcpStream, code: &str, typ: &str, body: &[u8]| -> std::io::Result<()> {
        s.write_all(format!("HTTP/1.1 {code}\r\nContent-Type: {typ}\r\nContent-Length: {}\r\nCache-Control: no-cache\r\nX-Content-Type-Options: nosniff\r\nConnection: close\r\n\r\n", body.len()).as_bytes())?;
        s.write_all(body)
    };
    // nur Aufrufe an diesen PC selbst – keine fremden Webseiten
    if !local_host(get("host")) {
        return answer(&mut s, "403 Forbidden", "text/plain", b"nur lokal");
    }
    let path = url.split('?').next().unwrap_or("/").to_string();
    if path == "/ws" {
        let o = get("origin");
        let ok = o.is_empty() || o.strip_prefix("http://").map(local_host).unwrap_or(false);
        let key = get("sec-websocket-key");
        if !ok || key.is_empty() {
            return answer(&mut s, "403 Forbidden", "text/plain", b"nicht erlaubt");
        }
        let acc = tungstenite::handshake::derive_accept_key(key.as_bytes());
        s.write_all(format!("HTTP/1.1 101 Switching Protocols\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Accept: {acc}\r\n\r\n").as_bytes())?;
        return live(s);
    }
    if method != "GET" && method != "HEAD" {
        return answer(&mut s, "405 Method Not Allowed", "text/plain", b"");
    }
    if path == "/gamepad/stand" {
        stand_merken(url.split_once('?').map(|x| x.1).unwrap_or(""));
        return answer(&mut s, "200 OK", "text/plain", b"");
    }
    if path == "/gamepad/jetzt" {
        let l = format!("[{}]", jetzt(&lock()).join(","));
        return answer(&mut s, "200 OK", "application/json; charset=utf-8", l.as_bytes());
    }
    match files(&path) {
        Some((b, t)) => answer(&mut s, "200 OK", t, if method == "HEAD" { b"" } else { &b }),
        None => answer(&mut s, "404 Not Found", "text/plain", b"nicht gefunden"),
    }
}

fn live(s: TcpStream) -> std::io::Result<()> {
    let (tx, rx) = channel::<Arc<str>>();
    let mut ws = WebSocket::from_raw_socket(s, Role::Server, None);
    let now: Vec<Arc<str>> = {
        let mut h = lock();
        let v = jetzt(&h);
        h.clients.push(tx);
        v
    };
    for m in now {
        if ws.send(Message::text(m.to_string())).is_err() {
            return Ok(());
        }
    }
    loop {
        let r = match rx.recv_timeout(Duration::from_secs(10)) {
            Ok(m) => ws.send(Message::text(m.to_string())),
            Err(RecvTimeoutError::Timeout) => ws.send(Message::text("{\"t\":\"p\"}")),
            Err(_) => break,
        };
        if r.is_err() {
            break;
        }
    }
    Ok(())
}
