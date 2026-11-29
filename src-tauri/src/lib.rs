use std::fs;
use std::io::{Read, Write};
use std::path::{Path, PathBuf};
use std::sync::atomic::{AtomicBool, Ordering};
use std::time::{Duration, Instant};

use tauri::menu::{Menu, MenuItem};
use tauri::tray::{MouseButton, MouseButtonState, TrayIconBuilder, TrayIconEvent};
use tauri::{Emitter, Manager, WindowEvent};

/// „Beim Schließen in den Infobereich minimieren“ (wird von der Oberfläche gesetzt)
static CLOSE_TO_TRAY: AtomicBool = AtomicBool::new(false);
/// true, wenn wirklich beendet werden soll (Menü „Beenden“, Update)
static QUITTING: AtomicBool = AtomicBool::new(false);

/// Liefert die App-Version (aus Cargo.toml) an die Oberfläche.
#[tauri::command]
fn app_version() -> String {
    env!("CARGO_PKG_VERSION").to_string()
}

/// Build-Nummer von GitHub (für die Update-Prüfung). Lokal gebaut: leer.
#[tauri::command]
fn app_build() -> String {
    option_env!("BL0KZ_BUILD").unwrap_or("").to_string()
}

/// Ordner, in dem bl0kz seine Daten ablegt
/// (unter Windows: %APPDATA%\app.bl0kz.desktop).
fn data_dir(app: &tauri::AppHandle) -> Result<PathBuf, String> {
    let dir = app
        .path()
        .app_data_dir()
        .map_err(|e| format!("Datenordner nicht gefunden: {e}"))?;
    fs::create_dir_all(&dir).map_err(|e| format!("Datenordner kann nicht angelegt werden: {e}"))?;
    Ok(dir)
}

/// Gespeicherten Zustand lesen. Ist die Hauptdatei kaputt oder fehlt sie,
/// wird die letzte Sicherung (state.bak.json) genommen.
#[tauri::command]
fn load_state(app: tauri::AppHandle) -> Result<Option<String>, String> {
    let dir = data_dir(&app)?;
    for name in ["state.json", "state.bak.json"] {
        if let Ok(txt) = fs::read_to_string(dir.join(name)) {
            if serde_json::from_str::<serde_json::Value>(&txt).is_ok() {
                return Ok(Some(txt));
            }
        }
    }
    Ok(None)
}

/// Zustand speichern – erst in eine Zwischendatei, dann umbenennen,
/// damit bei einem Absturz nie eine halbe Datei übrig bleibt.
/// Die vorherige Fassung bleibt als state.bak.json erhalten.
#[tauri::command]
fn save_state(app: tauri::AppHandle, data: String) -> Result<(), String> {
    serde_json::from_str::<serde_json::Value>(&data).map_err(|e| format!("Ungültige Daten: {e}"))?;
    let dir = data_dir(&app)?;
    let main = dir.join("state.json");
    let tmp = dir.join("state.json.tmp");
    let bak = dir.join("state.bak.json");
    fs::write(&tmp, data.as_bytes()).map_err(|e| format!("Speichern fehlgeschlagen: {e}"))?;
    if main.exists() {
        let _ = fs::copy(&main, &bak);
    }
    fs::rename(&tmp, &main).map_err(|e| format!("Speichern fehlgeschlagen: {e}"))?;
    Ok(())
}

/// Pfad des Datenordners (für die Anzeige in den Einstellungen).
#[tauri::command]
fn data_path(app: tauri::AppHandle) -> Result<String, String> {
    Ok(data_dir(&app)?.to_string_lossy().to_string())
}

// ------------------------------------------------------------------ Dateien

#[derive(serde::Serialize)]
struct FileEntry {
    rel: String,
    size: u64,
}

fn walk(base: &Path, dir: &Path, out: &mut Vec<FileEntry>, skip: &[String], limit: usize) {
    if out.len() >= limit {
        return;
    }
    let Ok(rd) = fs::read_dir(dir) else { return };
    for e in rd.flatten() {
        if out.len() >= limit {
            return;
        }
        let Ok(ft) = e.file_type() else { continue };
        if ft.is_symlink() {
            continue;
        }
        let p = e.path();
        if ft.is_dir() {
            let name = e.file_name().to_string_lossy().to_lowercase();
            if skip.iter().any(|s| *s == name) {
                continue;
            }
            walk(base, &p, out, skip, limit);
        } else if ft.is_file() {
            let rel = p
                .strip_prefix(base)
                .map(|r| r.to_string_lossy().replace('\\', "/"))
                .unwrap_or_default();
            let size = e.metadata().map(|m| m.len()).unwrap_or(0);
            out.push(FileEntry { rel, size });
        }
    }
}

/// Alle Dateien eines Ordners (mit Unterordnern) auflisten – ohne sie zu laden.
#[tauri::command]
fn fs_list(root: String, skip: Option<Vec<String>>) -> Result<Vec<FileEntry>, String> {
    let base = PathBuf::from(&root);
    if !base.is_dir() {
        return Err(format!("Ordner nicht gefunden: {root}"));
    }
    let skip: Vec<String> = skip.unwrap_or_default().into_iter().map(|s| s.to_lowercase()).collect();
    let mut out = Vec::new();
    walk(&base, &base, &mut out, &skip, 200_000);
    Ok(out)
}

/// Datei als Bytes lesen.
#[tauri::command]
fn fs_read(path: String) -> Result<tauri::ipc::Response, String> {
    let data = fs::read(&path).map_err(|e| format!("{path}: {e}"))?;
    Ok(tauri::ipc::Response::new(data))
}

/// Datei als Text lesen (kaputte Zeichen werden ersetzt).
#[tauri::command]
fn fs_read_text(path: String) -> Result<String, String> {
    let data = fs::read(&path).map_err(|e| format!("{path}: {e}"))?;
    Ok(String::from_utf8_lossy(&data).to_string())
}

/// Gibt es diese Datei bzw. diesen Ordner?
#[tauri::command]
fn fs_exists(path: String) -> bool {
    Path::new(&path).exists()
}

/// %APPDATA% (Roaming) – dort liegt bei installiertem OBS der Ordner obs-studio.
#[tauri::command]
fn env_appdata() -> String {
    std::env::var("APPDATA").unwrap_or_default()
}

// ------------------------------------------------------------------ Infobereich

#[tauri::command]
fn set_close_to_tray(on: bool) {
    CLOSE_TO_TRAY.store(on, Ordering::SeqCst);
}

fn show_main(app: &tauri::AppHandle) {
    if let Some(w) = app.get_webview_window("main") {
        let _ = w.show();
        let _ = w.unminimize();
        let _ = w.set_focus();
    }
}

// ------------------------------------------------------------------ Updates

fn update_dir() -> PathBuf {
    std::env::temp_dir().join("bl0kz-update")
}

/// Installer von GitHub laden. Fortschritt kommt als Ereignis „update-progress“.
#[tauri::command]
fn update_download(app: tauri::AppHandle, url: String) -> Result<(), String> {
    if !url.starts_with("https://github.com/sl1kz/bl0kz/releases/download/") || !url.to_lowercase().ends_with(".exe") {
        return Err("Unbekannte Download-Adresse".into());
    }
    std::thread::spawn(move || {
        let result = (|| -> Result<PathBuf, String> {
            let client = reqwest::blocking::Client::builder()
                .user_agent("bl0kz-updater")
                .timeout(Duration::from_secs(600))
                .build()
                .map_err(|e| e.to_string())?;
            let mut resp = client
                .get(&url)
                .send()
                .map_err(|e| format!("Download fehlgeschlagen: {e}"))?;
            if !resp.status().is_success() {
                return Err(format!("Download fehlgeschlagen (HTTP {})", resp.status()));
            }
            let total = resp.content_length().unwrap_or(0);
            let dir = update_dir();
            let _ = fs::remove_dir_all(&dir);
            fs::create_dir_all(&dir).map_err(|e| e.to_string())?;
            let name = url.rsplit('/').next().unwrap_or("bl0kz-setup.exe").to_string();
            let path = dir.join(name);
            let mut file = fs::File::create(&path).map_err(|e| e.to_string())?;
            let mut buf = vec![0u8; 64 * 1024];
            let mut done: u64 = 0;
            let mut last = Instant::now();
            loop {
                let n = resp
                    .read(&mut buf)
                    .map_err(|e| format!("Download abgebrochen: {e}"))?;
                if n == 0 {
                    break;
                }
                file.write_all(&buf[..n]).map_err(|e| e.to_string())?;
                done += n as u64;
                if last.elapsed() > Duration::from_millis(120) {
                    last = Instant::now();
                    let _ = app.emit("update-progress", serde_json::json!({ "done": done, "total": total }));
                }
            }
            file.flush().map_err(|e| e.to_string())?;
            if done < 1_000_000 {
                return Err("Die geladene Datei ist zu klein – bitte später nochmal versuchen".into());
            }
            Ok(path)
        })();
        let payload = match result {
            Ok(p) => serde_json::json!({ "finished": true, "file": p.to_string_lossy() }),
            Err(e) => serde_json::json!({ "error": e }),
        };
        let _ = app.emit("update-progress", payload);
    });
    Ok(())
}

/// Geladenen Installer starten (mit Fortschrittsfenster, startet bl0kz danach neu)
/// und bl0kz beenden, damit die Dateien ersetzt werden können.
#[tauri::command]
fn update_install(app: tauri::AppHandle, file: String) -> Result<(), String> {
    let p = PathBuf::from(&file);
    if !p.starts_with(update_dir()) || !file.to_lowercase().ends_with(".exe") || !p.is_file() {
        return Err("Installer nicht gefunden".into());
    }
    std::process::Command::new(&p)
        .args(["/P", "/R", "/UPDATE"])
        .spawn()
        .map_err(|e| format!("Installer konnte nicht gestartet werden: {e}"))?;
    QUITTING.store(true, Ordering::SeqCst);
    app.exit(0);
    Ok(())
}

// ------------------------------------------------------------------ Start

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_opener::init())
        .plugin(tauri_plugin_dialog::init())
        .setup(|app| {
            let show = MenuItem::with_id(app, "show", "bl0kz öffnen", true, None::<&str>)?;
            let quit = MenuItem::with_id(app, "quit", "Beenden", true, None::<&str>)?;
            let menu = Menu::with_items(app, &[&show, &quit])?;
            let mut tray = TrayIconBuilder::with_id("main").tooltip("bl0kz").menu(&menu);
            if let Some(icon) = app.default_window_icon() {
                tray = tray.icon(icon.clone());
            }
            tray.on_menu_event(|app, ev| match ev.id.as_ref() {
                "show" => show_main(app),
                "quit" => {
                    QUITTING.store(true, Ordering::SeqCst);
                    app.exit(0);
                }
                _ => {}
            })
            .on_tray_icon_event(|tray, ev| {
                if let TrayIconEvent::Click {
                    button: MouseButton::Left,
                    button_state: MouseButtonState::Up,
                    ..
                } = ev
                {
                    show_main(tray.app_handle());
                }
            })
            .build(app)?;
            Ok(())
        })
        .on_window_event(|window, event| {
            if window.label() != "main" {
                return;
            }
            match event {
                WindowEvent::CloseRequested { api, .. } => {
                    if CLOSE_TO_TRAY.load(Ordering::SeqCst) && !QUITTING.load(Ordering::SeqCst) {
                        api.prevent_close();
                        let _ = window.hide();
                    }
                }
                WindowEvent::Destroyed => {
                    // Hauptfenster zu → alles beenden (auch Test-Trigger-Fenster)
                    window.app_handle().exit(0);
                }
                _ => {}
            }
        })
        .invoke_handler(tauri::generate_handler![
            app_version,
            app_build,
            load_state,
            save_state,
            data_path,
            fs_list,
            fs_read,
            fs_read_text,
            fs_exists,
            env_appdata,
            set_close_to_tray,
            update_download,
            update_install
        ])
        .run(tauri::generate_context!())
        .expect("bl0kz konnte nicht gestartet werden");
}
