//! Content Creator: kleiner Webserver nur für diesen PC (127.0.0.1), über den der Player
//! Videos (mit Spulen/Range), Chat-Dateien und Emote-Bilder aus dem Content-Ordner lädt.
//! Läuft auf „localhost“, damit Twitch das Einbetten seines Players erlaubt.

use std::fs;
use std::io::{Read, Seek, SeekFrom};
use std::path::PathBuf;
use std::sync::atomic::{AtomicBool, AtomicU16, Ordering};
use std::sync::{mpsc, Mutex, OnceLock};
use std::time::Duration;
use tauri::{Emitter, Manager};

static RUNNING: AtomicBool = AtomicBool::new(false);
static PORT: AtomicU16 = AtomicU16::new(0);

fn cfg() -> &'static Mutex<(String, String)> {
    static C: OnceLock<Mutex<(String, String)>> = OnceLock::new();
    C.get_or_init(|| Mutex::new((String::new(), String::new())))
}

/// Player-Server starten (oder Ordner/Schlüssel aktualisieren). Gibt den Port zurück.
#[tauri::command]
pub fn cc_serve(app: tauri::AppHandle, base: String, key: String) -> Result<u16, String> {
    if let Ok(mut c) = cfg().lock() {
        *c = (crate::fix_path(&base), key);
    }
    if RUNNING.load(Ordering::SeqCst) {
        return Ok(PORT.load(Ordering::SeqCst));
    }
    for port in 8766u16..8790 {
        if let Ok(server) = tiny_http::Server::http(("127.0.0.1", port)) {
            RUNNING.store(true, Ordering::SeqCst);
            PORT.store(port, Ordering::SeqCst);
            let server = std::sync::Arc::new(server);
            std::thread::spawn(move || {
                for req in server.incoming_requests() {
                    let a = app.clone();
                    std::thread::spawn(move || handle(&a, req));
                }
                RUNNING.store(false, Ordering::SeqCst);
            });
            return Ok(port);
        }
    }
    Err("Kein freier Port für den Player gefunden (8766–8789)".into())
}

fn mime(p: &str) -> &'static str {
    let p = p.to_lowercase();
    if p.ends_with(".mp4") || p.ends_with(".m4v") { "video/mp4" }
    else if p.ends_with(".mkv") { "video/x-matroska" }
    else if p.ends_with(".webm") { "video/webm" }
    else if p.ends_with(".mov") { "video/quicktime" }
    else if p.ends_with(".webp") { "image/webp" }
    else if p.ends_with(".gif") { "image/gif" }
    else if p.ends_with(".png") { "image/png" }
    else if p.ends_with(".jpg") || p.ends_with(".jpeg") { "image/jpeg" }
    else if p.ends_with(".json") { "application/json; charset=utf-8" }
    else if p.ends_with(".jsonl") || p.ends_with(".txt") { "text/plain; charset=utf-8" }
    else if p.ends_with(".html") { "text/html; charset=utf-8" }
    else if p.ends_with(".js") { "text/javascript; charset=utf-8" }
    else { "application/octet-stream" }
}

fn hdr(k: &str, v: &str) -> tiny_http::Header {
    tiny_http::Header::from_bytes(k.as_bytes(), v.as_bytes()).unwrap()
}

/// Pfad nur erlauben, wenn er im Content-Ordner liegt
fn inside(p: &str) -> Option<PathBuf> {
    let base = cfg().lock().ok()?.0.clone();
    if base.trim().is_empty() { return None; }
    let b = fs::canonicalize(&base).ok()?;
    let t = fs::canonicalize(crate::fix_path(p)).ok()?;
    if t.starts_with(&b) { Some(t) } else { None }
}

fn handle(app: &tauri::AppHandle, mut req: tiny_http::Request) {
    let url = req.url().to_string();
    let path = url.splitn(2, '?').next().unwrap_or("/").to_string();
    // Seiten des Players
    if path == "/player" || path == "/player/" || path == "/player.js" || (path.starts_with("/fonts/") && !path.contains("..")) {
        let asset = if path == "/player.js" { "player.js".to_string() } else if path.starts_with("/fonts/") { path.trim_start_matches('/').to_string() } else { "player.html".to_string() };
        if let Some(a) = app.asset_resolver().get(asset.clone()) {
            let _ = req.respond(tiny_http::Response::from_data(a.bytes).with_header(hdr("Content-Type", if asset.ends_with(".css") { "text/css; charset=utf-8" } else if asset.ends_with(".woff2") { "font/woff2" } else if asset.ends_with(".ttf") { "font/ttf" } else { mime(&asset) })).with_header(hdr("Cache-Control", "no-cache")));
        } else {
            let _ = req.respond(tiny_http::Response::from_string("Nicht gefunden").with_status_code(404));
        }
        return;
    }
    let key = cfg().lock().map(|c| c.1.clone()).unwrap_or_default();
    if key.is_empty() || crate::query_param(&url, "k") != key {
        let _ = req.respond(tiny_http::Response::from_string("Falscher Schlüssel").with_status_code(403));
        return;
    }
    if path == "/f" {
        let Some(p) = inside(&crate::query_param(&url, "p")) else {
            let _ = req.respond(tiny_http::Response::from_string("Nicht gefunden").with_status_code(404));
            return;
        };
        serve_file(req, p);
        return;
    }
    if path == "/ls" {
        let Some(p) = inside(&crate::query_param(&url, "p")) else {
            let _ = req.respond(tiny_http::Response::from_string("[]").with_header(hdr("Content-Type", "application/json")));
            return;
        };
        let mut out = Vec::new();
        if let Ok(rd) = fs::read_dir(&p) {
            for e in rd.flatten() {
                let md = e.metadata().ok();
                let is_dir = md.as_ref().map(|m| m.is_dir()).unwrap_or(false);
                let size = md.as_ref().map(|m| m.len()).unwrap_or(0);
                let mt = md.and_then(|m| m.modified().ok()).and_then(|t| t.duration_since(std::time::UNIX_EPOCH).ok()).map(|t| t.as_millis() as u64).unwrap_or(0);
                out.push(serde_json::json!({ "n": e.file_name().to_string_lossy(), "d": is_dir, "s": size, "m": mt }));
            }
        }
        let _ = req.respond(tiny_http::Response::from_string(serde_json::Value::Array(out).to_string()).with_header(hdr("Content-Type", "application/json; charset=utf-8")).with_header(hdr("Cache-Control", "no-store")));
        return;
    }
    if path.starts_with("/api/cc/") {
        let mut body = String::new();
        let _ = req.as_reader().take(1_000_000).read_to_string(&mut body);
        let id = crate::NET_SEQ.fetch_add(1, Ordering::SeqCst);
        let (tx, rx) = mpsc::channel::<String>();
        if let Ok(mut m) = crate::net_pending().lock() {
            m.insert(id, tx);
        }
        let _ = app.emit("net-req", serde_json::json!({ "id": id, "path": path, "url": url, "body": body }));
        let reply = rx.recv_timeout(Duration::from_secs(20)).unwrap_or_else(|_| "{\"error\":\"bl0kz antwortet nicht\"}".into());
        if let Ok(mut m) = crate::net_pending().lock() {
            m.remove(&id);
        }
        let _ = req.respond(tiny_http::Response::from_string(reply).with_header(hdr("Content-Type", "application/json; charset=utf-8")).with_header(hdr("Cache-Control", "no-store")));
        return;
    }
    let _ = req.respond(tiny_http::Response::from_string("Nicht gefunden").with_status_code(404));
}

/// Datei ausliefern – mit „Range“, damit man im Video spulen kann
fn serve_file(req: tiny_http::Request, p: PathBuf) {
    let Ok(mut f) = fs::File::open(&p) else {
        let _ = req.respond(tiny_http::Response::from_string("Nicht lesbar").with_status_code(404));
        return;
    };
    let len = f.metadata().map(|m| m.len()).unwrap_or(0);
    let name = p.to_string_lossy().to_string();
    let range = req.headers().iter().find(|h| h.field.equiv("Range")).map(|h| h.value.as_str().to_string());
    let mut start: u64 = 0;
    let mut end: u64 = len.saturating_sub(1);
    let mut partial = false;
    if let Some(r) = range {
        if let Some(spec) = r.trim().strip_prefix("bytes=") {
            let mut it = spec.splitn(2, '-');
            let a = it.next().unwrap_or("").trim();
            let b = it.next().unwrap_or("").trim();
            if a.is_empty() {
                if let Ok(n) = b.parse::<u64>() { start = len.saturating_sub(n); partial = true; }
            } else if let Ok(s) = a.parse::<u64>() {
                start = s.min(len.saturating_sub(1));
                if let Ok(e) = b.parse::<u64>() { end = e.min(len.saturating_sub(1)); }
                partial = true;
            }
        }
    }
    if len == 0 {
        let _ = req.respond(tiny_http::Response::from_data(Vec::new()).with_header(hdr("Content-Type", mime(&name))));
        return;
    }
    if end < start { end = start; }
    let n = end - start + 1;
    let _ = f.seek(SeekFrom::Start(start));
    let mut headers = vec![hdr("Content-Type", mime(&name)), hdr("Accept-Ranges", "bytes"), hdr("Cache-Control", "no-cache")];
    if partial {
        headers.push(hdr("Content-Range", &format!("bytes {start}-{end}/{len}")));
    }
    let resp = tiny_http::Response::new(tiny_http::StatusCode(if partial { 206 } else { 200 }), headers, f.take(n), Some(n as usize), None);
    let _ = req.respond(resp);
}

/// Den Player als eigene Webansicht im Hauptfenster zeigen (oben = localhost, damit Twitch das Einbetten erlaubt).
/// x/y/w/h in logischen Pixeln relativ zum Fensterinhalt. show=false versteckt sie.
/// Muss async sein: unter Windows hängt das Anlegen einer Webansicht in einem synchronen Befehl fest.
#[tauri::command]
pub async fn cc_view(app: tauri::AppHandle, url: String, x: f64, y: f64, w: f64, h: f64, show: bool) -> Result<(), String> {
    if let Some(v) = app.get_webview("ccview") {
        if !show {
            let _ = v.set_position(tauri::LogicalPosition::new(-20000.0, -20000.0));
            let _ = v.set_size(tauri::LogicalSize::new(10.0, 10.0));
            return Ok(());
        }
        if !url.is_empty() {
            let cur = v.url().map(|u| u.to_string()).unwrap_or_default();
            if cur != url {
                if let Ok(u) = url.parse() { let _ = v.navigate(u); }
            }
        }
        let _ = v.set_position(tauri::LogicalPosition::new(x, y));
        let _ = v.set_size(tauri::LogicalSize::new(w.max(10.0), h.max(10.0)));
        return Ok(());
    }
    if url.is_empty() {
        return Ok(());
    }
    // Vorladen beim Start: unsichtbar außerhalb des Fensters anlegen
    let (x, y) = if show { (x, y) } else { (-20000.0, -20000.0) };
    if !url.starts_with("http://localhost:") {
        return Err("Ungültige Adresse".into());
    }
    let win = app.get_window("main").ok_or("Hauptfenster nicht gefunden")?;
    let u: tauri::Url = url.parse().map_err(|e| format!("{e}"))?;
    #[allow(unused_mut)]
    let mut b = tauri::webview::WebviewBuilder::new("ccview", tauri::WebviewUrl::External(u)).disable_drag_drop_handler();
    // Windows: Videos im Player ohne „Video-Overlay“ der Grafikkarte zeichnen – sonst bleibt bei pausiertem
    // Twitch-Video nach dem Springen manchmal ein altes Standbild stehen. Dafür braucht der Player einen eigenen
    // WebView2-Datenordner (Startoptionen müssen pro Datenordner gleich sein).
    #[cfg(windows)]
    {
        if let Ok(d) = app.path().app_local_data_dir() {
            b = b.data_directory(d.join("ccview")).additional_browser_args("--disable-features=msWebOOUI,msPdfOOUI,msSmartScreenProtection --disable-direct-composition-video-overlays");
        }
    }
    win.add_child(b, tauri::LogicalPosition::new(x, y), tauri::LogicalSize::new(w.max(10.0), h.max(10.0))).map_err(|e| e.to_string())?;
    crate::nudge_later(win);
    Ok(())
}
