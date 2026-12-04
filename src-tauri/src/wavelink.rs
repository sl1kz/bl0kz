// Elgato Wave Link 2 und 3: Verbindung über den lokalen WebSocket (JSON-RPC).
// Die eigentliche Logik (Befehle, Kanäle, Trigger) liegt in der Oberfläche;
// hier nur: finden, verbinden, Nachrichten hin und her.
use std::net::{SocketAddr, TcpStream};
use std::path::PathBuf;
use std::sync::mpsc::{channel, Sender};
use std::sync::{Mutex, OnceLock};
use std::time::Duration;

use tauri::Emitter;
use tungstenite::client::IntoClientRequest;
use tungstenite::Message;

fn out() -> &'static Mutex<Option<Sender<String>>> {
    static O: OnceLock<Mutex<Option<Sender<String>>>> = OnceLock::new();
    O.get_or_init(|| Mutex::new(None))
}

static GEN: std::sync::atomic::AtomicU64 = std::sync::atomic::AtomicU64::new(0);

/// Wave Link 3 schreibt seinen Port in diese Datei (Store-App, Ort ist immer gleich)
fn wl3_info_path() -> Option<PathBuf> {
    std::env::var_os("LOCALAPPDATA").map(|d| PathBuf::from(d).join("Packages").join("Elgato.WaveLink_g54w8ztgkx496").join("LocalState").join("ws-info.json"))
}

fn wl3_port() -> Option<u16> {
    let p = wl3_info_path()?;
    let t = std::fs::read_to_string(p).ok()?;
    let j: serde_json::Value = serde_json::from_str(t.trim_start_matches('\u{feff}')).ok()?;
    j.get("port").and_then(|x| x.as_i64()).filter(|x| *x > 0 && *x < 65536).map(|x| x as u16)
}

#[derive(serde::Serialize)]
pub struct WlDetect {
    v3_installed: bool,
    v3_port: Option<u16>,
    v2_installed: bool,
    v2_exe: String,
    running: Vec<String>,
}

/// Ist Wave Link installiert / gestartet? dir = eigener Ordner für Wave Link 2 (optional)
#[tauri::command(async)]
pub fn wl_detect(dir: Option<String>) -> WlDetect {
    let v3_dir = std::env::var_os("LOCALAPPDATA").map(|d| PathBuf::from(d).join("Packages").join("Elgato.WaveLink_g54w8ztgkx496"));
    let v3_installed = v3_dir.map(|d| d.is_dir()).unwrap_or(false);
    let mut cands: Vec<PathBuf> = Vec::new();
    if let Some(d) = dir.as_ref().map(|x| x.trim().trim_matches('"').to_string()).filter(|x| !x.is_empty()) {
        let p = PathBuf::from(&d);
        if p.is_file() { cands.push(p); } else { cands.push(p.join("WaveLink.exe")); }
    }
    for base in ["ProgramFiles", "ProgramFiles(x86)", "ProgramW6432"] {
        if let Some(b) = std::env::var_os(base) {
            cands.push(PathBuf::from(&b).join("Elgato").join("WaveLink").join("WaveLink.exe"));
        }
    }
    let v2 = cands.into_iter().find(|p| p.is_file());
    let running: Vec<String> = crate::sys::procs().into_iter().map(|(_, n)| n).filter(|n| n.to_lowercase().contains("wavelink") || n.to_lowercase().contains("wave link")).collect();
    WlDetect { v3_installed, v3_port: wl3_port(), v2_installed: v2.is_some(), v2_exe: v2.map(|p| p.to_string_lossy().to_string()).unwrap_or_default(), running }
}

fn try_port(port: u16) -> Result<tungstenite::WebSocket<TcpStream>, String> {
    let addr: SocketAddr = format!("127.0.0.1:{port}").parse().map_err(|e: std::net::AddrParseError| e.to_string())?;
    let stream = TcpStream::connect_timeout(&addr, Duration::from_millis(600)).map_err(|e| e.to_string())?;
    let _ = stream.set_read_timeout(Some(Duration::from_millis(3000)));
    let mut req = format!("ws://127.0.0.1:{port}").into_client_request().map_err(|e| e.to_string())?;
    // Wave Link spricht nur mit dem Stream Deck – so melden sich auch dessen Plugins an
    req.headers_mut().insert("Origin", "streamdeck://".parse().unwrap());
    let (ws, _) = tungstenite::client(req, stream).map_err(|e| e.to_string())?;
    Ok(ws)
}

/// Mit Wave Link verbinden. ver = 2 oder 3. Gibt den Port zurück.
#[tauri::command]
pub async fn wl_connect(app: tauri::AppHandle, ver: u8) -> Result<u16, String> {
    wl_close();
    let gen = GEN.fetch_add(1, std::sync::atomic::Ordering::SeqCst) + 1;
    tauri::async_runtime::spawn_blocking(move || {
        let mut ports: Vec<u16> = Vec::new();
        if ver == 3 {
            if let Some(p) = wl3_port() { ports.push(p); }
            ports.extend(1884..=1893);
        } else {
            ports.extend(1824..=1833);
        }
        ports.dedup();
        let mut last = String::from("Wave Link antwortet nicht");
        for p in ports {
            match try_port(p) {
                Ok(mut ws) => {
                    let (tx, rx) = channel::<String>();
                    if let Ok(mut o) = out().lock() { *o = Some(tx); }
                    let _ = ws.get_ref().set_read_timeout(Some(Duration::from_millis(40)));
                    let a = app.clone();
                    std::thread::spawn(move || {
                        loop {
                            if GEN.load(std::sync::atomic::Ordering::SeqCst) != gen { let _ = ws.close(None); break; }
                            match ws.read() {
                                Ok(Message::Text(t)) => { let _ = a.emit("wl-msg", t.to_string()); }
                                Ok(Message::Close(_)) => break,
                                Ok(_) => {}
                                Err(tungstenite::Error::Io(e)) if e.kind() == std::io::ErrorKind::WouldBlock || e.kind() == std::io::ErrorKind::TimedOut => {}
                                Err(_) => break,
                            }
                            let mut bad = false;
                            while let Ok(m) = rx.try_recv() {
                                if ws.send(Message::Text(m.into())).is_err() { bad = true; break; }
                            }
                            if bad { break; }
                        }
                        if GEN.load(std::sync::atomic::Ordering::SeqCst) == gen {
                            if let Ok(mut o) = out().lock() { *o = None; }
                            let _ = a.emit("wl-closed", ());
                        }
                    });
                    return Ok(p);
                }
                Err(e) => last = format!("Port {p}: {e}"),
            }
        }
        Err(last)
    })
    .await
    .map_err(|e| e.to_string())?
}

/// Nachricht (JSON-RPC-Text) an Wave Link schicken
#[tauri::command(async)]
pub fn wl_send(text: String) -> Result<(), String> {
    let g = out().lock().map_err(|_| "Sperre".to_string())?;
    match g.as_ref() {
        Some(tx) => tx.send(text).map_err(|_| "Wave Link ist nicht verbunden".to_string()),
        None => Err("Wave Link ist nicht verbunden".into()),
    }
}

/// Verbindung trennen
#[tauri::command]
pub fn wl_close() {
    GEN.fetch_add(1, std::sync::atomic::Ordering::SeqCst);
    if let Ok(mut o) = out().lock() { *o = None; }
}

/// Wave Link starten (2: Programmdatei, 3: Store-App)
#[tauri::command]
pub fn wl_launch(ver: u8, exe: Option<String>) -> Result<(), String> {
    #[cfg(windows)]
    {
        if ver == 3 {
            std::process::Command::new("explorer").arg("shell:AppsFolder\\Elgato.WaveLink_g54w8ztgkx496!App").spawn().map_err(|e| e.to_string())?;
        } else {
            let p = exe.filter(|x| !x.trim().is_empty()).ok_or_else(|| "Wave Link 2 nicht gefunden – bitte Ordner angeben".to_string())?;
            std::process::Command::new(p).spawn().map_err(|e| e.to_string())?;
        }
        Ok(())
    }
    #[cfg(not(windows))]
    {
        let _ = (ver, exe);
        Err("Wave Link gibt es nur für Windows und macOS".into())
    }
}
