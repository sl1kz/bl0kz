// App-Symbol: icons/ (zuletzt geändert in Build 11)
use std::fs;
use std::io::{Read, Seek, SeekFrom, Write};
use std::path::{Path, PathBuf};
use std::collections::HashMap;
use std::sync::atomic::{AtomicBool, AtomicU16, AtomicU64, Ordering};
use std::sync::mpsc;
use std::sync::{Arc, Mutex, OnceLock};
use std::time::{Duration, Instant};

use tauri::menu::{Menu, MenuItem};
use tauri::tray::{MouseButton, MouseButtonState, TrayIconBuilder, TrayIconEvent};
use tauri::{Emitter, Manager, WindowEvent};

mod ccplay;
mod sys;
mod wavelink;
pub mod webview;
pub mod cable;
mod link;
mod gyro;
mod wiimote;
mod pad;
mod padserver;
mod padspieler;
pub mod linkworker;
mod snd;

/// „Beim Schließen in den Infobereich minimieren“ (wird von der Oberfläche gesetzt)
static CLOSE_TO_TRAY: AtomicBool = AtomicBool::new(false);
/// true, wenn wirklich beendet werden soll (Menü „Beenden“, Update)
static QUITTING: AtomicBool = AtomicBool::new(false);
/// Oberfläche ist bereit, vor dem Beenden zu speichern (Ereignis „save-quit“)
static SAVE_GUARD: AtomicBool = AtomicBool::new(false);
/// Beenden läuft schon (wartet auf das Speichern)
static SAVE_WAIT: AtomicBool = AtomicBool::new(false);
/// Beim Beenden erst nachfragen (läuft eine Performance-Session oder ein Stream)
static QUIT_GUARD: AtomicBool = AtomicBool::new(false);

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

/// Wo bl0kz seine Ordner anlegt.
/// Normalerweise direkt neben bl0kz.exe (Daten, Backups, Exporte).
/// Ist der Programmordner schreibgeschützt (z. B. C:\Program Files oder Linux-Paket),
/// landet alles im Benutzerordner (%APPDATA%\app.bl0kz.desktop bzw. ~/.local/share/…).
struct AppPaths {
    root: PathBuf,
    data: PathBuf,
    beside_exe: bool,
}

fn can_write(dir: &Path) -> bool {
    if fs::create_dir_all(dir).is_err() { return false; }
    let t = dir.join(".bl0kz-schreibtest");
    let ok = fs::write(&t, b"ok").is_ok();
    let _ = fs::remove_file(&t);
    ok
}

fn app_paths_inner(app: &tauri::AppHandle) -> Result<&'static AppPaths, String> {
    static P: OnceLock<AppPaths> = OnceLock::new();
    if let Some(p) = P.get() { return Ok(p); }
    let old = app.path().app_data_dir().map_err(|e| format!("Datenordner nicht gefunden: {e}"))?;
    // AppImage: echter Ort der .AppImage-Datei, sonst Ordner der .exe
    let exe_dir = std::env::var_os("APPIMAGE").map(PathBuf::from)
        .or_else(|| std::env::current_exe().ok())
        .and_then(|p| p.parent().map(|d| d.to_path_buf()));
    let paths = match exe_dir {
        Some(d) if can_write(&d.join("Daten")) => AppPaths { data: d.join("Daten"), root: d, beside_exe: true },
        _ => AppPaths { root: old.clone(), data: old.clone(), beside_exe: false },
    };
    fs::create_dir_all(&paths.data).map_err(|e| format!("Datenordner kann nicht angelegt werden: {e}"))?;
    // Einmalig: bisherige Daten aus dem Benutzerordner übernehmen (nur kopieren, nichts löschen)
    if paths.data != old && !paths.data.join("state.json").exists() {
        for n in ["state.json", "state.bak.json"] {
            let src = old.join(n);
            if src.is_file() { let _ = fs::copy(&src, paths.data.join(n)); }
        }
    }
    let _ = P.set(paths);
    Ok(P.get().unwrap())
}

/// Mögliche Orte der Einstellung „Grafikbeschleunigung“ (gpu.txt) – vor dem Start des Fensters lesbar
fn gpu_mode_files() -> Vec<PathBuf> {
    let mut v = Vec::new();
    if let Some(d) = std::env::current_exe().ok().and_then(|p| p.parent().map(|d| d.to_path_buf())) {
        v.push(d.join("Daten").join("gpu.txt"));
    }
    #[cfg(windows)]
    if let Some(a) = std::env::var_os("APPDATA") {
        v.push(PathBuf::from(a).join("app.bl0kz.desktop").join("gpu.txt"));
    }
    v
}
fn gpu_mode_read() -> String {
    for f in gpu_mode_files() {
        if let Ok(t) = fs::read_to_string(&f) {
            let t = t.trim().to_lowercase();
            if !t.is_empty() { return t; }
        }
    }
    "auto".into()
}

/// Grafikbeschleunigung: "auto", "force" oder "off" (gilt nach Neustart)
#[tauri::command]
fn gpu_mode_get() -> String { gpu_mode_read() }

#[tauri::command]
fn gpu_mode_set(app: tauri::AppHandle, mode: String) -> Result<(), String> {
    let m = match mode.as_str() { "off" | "force" => mode, _ => "auto".into() };
    let f = data_dir(&app)?.join("gpu.txt");
    fs::write(&f, &m).map_err(|e| e.to_string())?;
    // alte Kopie im anderen Ort entfernen, damit sie nicht gewinnt
    for g in gpu_mode_files() { if g != f && g.exists() { let _ = fs::remove_file(g); } }
    Ok(())
}

#[tauri::command]
fn app_restart(app: tauri::AppHandle) { app.restart(); }

/// Log-Zeilen an die Datei dieser Sitzung in Daten\Logs anhängen (die letzten 60 Dateien bleiben)
#[tauri::command(async)]
fn log_append(app: tauri::AppHandle, day: String, lines: Vec<String>) -> Result<(), String> {
    let dir = data_dir(&app)?.join("Logs");
    fs::create_dir_all(&dir).map_err(|e| e.to_string())?;
    let day: String = day.chars().filter(|c| c.is_ascii_digit() || *c == '-').collect();
    let f = dir.join(format!("bl0kz-{day}.log"));
    let fresh = !f.exists();
    let mut h = fs::OpenOptions::new().create(true).append(true).open(&f).map_err(|e| e.to_string())?;
    let mut txt = lines.join("\n");
    txt.push('\n');
    h.write_all(txt.as_bytes()).map_err(|e| e.to_string())?;
    if fresh {
        if let Ok(rd) = fs::read_dir(&dir) {
            let mut logs: Vec<PathBuf> = rd.flatten().map(|e| e.path()).filter(|p| p.extension().map(|x| x == "log").unwrap_or(false)).collect();
            logs.sort();
            while logs.len() > 60 { let _ = fs::remove_file(logs.remove(0)); }
        }
    }
    Ok(())
}

/// Ordner, in dem bl0kz seine gespeicherten Einstellungen ablegt.
/// Ordner von bl0kz (neben bl0kz.exe bzw. Benutzerordner)
fn app_root(app: &tauri::AppHandle) -> Result<PathBuf, String> {
    Ok(app_paths_inner(app)?.root.clone())
}
fn data_dir(app: &tauri::AppHandle) -> Result<PathBuf, String> {
    Ok(app_paths_inner(app)?.data.clone())
}

#[derive(serde::Serialize)]
struct PathsOut {
    root: String,
    data: String,
    backups: String,
    exports: String,
    imports: String,
    beside_exe: bool,
}

/// Alle Ordner von bl0kz (werden angelegt, falls sie fehlen)
#[tauri::command]
fn app_paths(app: tauri::AppHandle) -> Result<PathsOut, String> {
    let p = app_paths_inner(&app)?;
    let backups = p.root.join("Backups");
    let exports = p.root.join("Exporte");
    let imports = p.root.join("Importe");
    let _ = fs::create_dir_all(&backups);
    let _ = fs::create_dir_all(&exports);
    Ok(PathsOut {
        root: p.root.to_string_lossy().to_string(),
        data: p.data.to_string_lossy().to_string(),
        backups: backups.to_string_lossy().to_string(),
        exports: exports.to_string_lossy().to_string(),
        imports: imports.to_string_lossy().to_string(),
        beside_exe: p.beside_exe,
    })
}

/// Datei einer Extension speichern (z. B. Ansagen als MP3) – nur unter <bl0kz>/Extensions/<ext>/
#[tauri::command(async)]
fn ext_file_write(app: tauri::AppHandle, ext: String, rel: String, base64: String) -> Result<String, String> {
    let ok = |t: &str| !t.is_empty() && t != "." && t != ".." && !t.contains(':') && t.chars().all(|c| c != '\\' && c != '/' && !c.is_control());
    if !ok(ext.as_str()) { return Err("Ungültiger Extension-Name".into()); }
    let parts: Vec<&str> = rel.split(|c: char| c == '/' || c == '\\').filter(|x| !x.is_empty()).collect();
    if parts.is_empty() || !parts.iter().all(|x| ok(*x)) { return Err("Ungültiger Dateiname".into()); }
    let mut p = app_paths_inner(&app)?.root.join("Extensions").join(&ext);
    for x in &parts { p = p.join(x); }
    if let Some(d) = p.parent() { fs::create_dir_all(d).map_err(|e| e.to_string())?; }
    fs::write(&p, b64_decode(&base64)?).map_err(|e| e.to_string())?;
    Ok(p.to_string_lossy().to_string())
}

/// Per Drag & Drop gezogene Import-Datei in den Ordner „Importe“ schreiben (in Stücken, gibt den Pfad zurück)
#[tauri::command(async)]
fn import_file_write(app: tauri::AppHandle, name: String, base64: String, append: Option<bool>) -> Result<String, String> {
    let clean: String = name.chars().map(|c| if c == '\\' || c == '/' || c == ':' || c.is_control() || "*?\"<>|".contains(c) { '_' } else { c }).collect();
    let clean = clean.trim().trim_matches('.').to_string();
    let clean = if clean.is_empty() { "Import".to_string() } else { clean };
    let dir = app_paths_inner(&app)?.root.join("Importe");
    fs::create_dir_all(&dir).map_err(|e| e.to_string())?;
    let p = dir.join(&clean);
    let data = b64_decode(&base64)?;
    if append.unwrap_or(false) {
        use std::io::Write;
        let mut f = fs::OpenOptions::new().append(true).open(&p).map_err(|e| e.to_string())?;
        f.write_all(&data).map_err(|e| e.to_string())?;
    } else { fs::write(&p, data).map_err(|e| e.to_string())?; }
    Ok(p.to_string_lossy().to_string())
}

/// Fertiges Bild (z. B. Streamplan als PNG) in den Ordner „Exporte“ schreiben; bei gleichem Namen wird „(2)“, „(3)“ … angehängt. Gibt den Pfad zurück.
#[tauri::command(async)]
fn export_file_write(app: tauri::AppHandle, name: String, base64: String, sub: Option<String>) -> Result<String, String> {
    let clean: String = name.chars().map(|c| if c == '\\' || c == '/' || c == ':' || c.is_control() || "*?\"<>|".contains(c) { '_' } else { c }).collect();
    let clean = clean.trim().trim_matches('.').to_string();
    let clean = if clean.is_empty() { "Export".to_string() } else { clean };
    let mut dir = app_paths_inner(&app)?.root.join("Exporte");
    if let Some(s) = sub {
        let s: String = s.chars().filter(|c| c.is_alphanumeric() || *c == ' ' || *c == '-' || *c == '_').collect();
        let s = s.trim().to_string();
        if !s.is_empty() { dir = dir.join(s); }
    }
    fs::create_dir_all(&dir).map_err(|e| e.to_string())?;
    let stem = std::path::Path::new(&clean).file_stem().map(|s| s.to_string_lossy().to_string()).unwrap_or_else(|| "Export".to_string());
    let ext = std::path::Path::new(&clean).extension().map(|s| format!(".{}", s.to_string_lossy())).unwrap_or_default();
    let mut p = dir.join(&clean);
    let mut n = 2;
    while p.exists() { p = dir.join(format!("{} ({}){}", stem, n, ext)); n += 1; }
    fs::write(&p, b64_decode(&base64)?).map_err(|e| e.to_string())?;
    // Ordner öffnen und die neue Datei markieren
    #[cfg(windows)]
    {
        use std::os::windows::process::CommandExt;
        let _ = std::process::Command::new("explorer").raw_arg(format!("/select,\"{}\"", p.display())).spawn();
    }
    #[cfg(not(windows))]
    {
        if let Some(d) = p.parent() {
            let _ = std::process::Command::new(if cfg!(target_os = "macos") { "open" } else { "xdg-open" }).arg(d).spawn();
        }
    }
    Ok(p.to_string_lossy().to_string())
}

/// Gespeicherte Performance-Session löschen (nur .json-Dateien im Ordner OBS-Performance)
#[tauri::command(async)]
fn perf_delete(app: tauri::AppHandle, path: String) -> Result<(), String> {
    let dir = app_paths_inner(&app)?.root.join("OBS-Performance");
    let p = PathBuf::from(fix_path(&path));
    let ok_dir = p.parent().map(|d| d == dir.as_path()).unwrap_or(false);
    let ok_ext = p.extension().map(|x| x.eq_ignore_ascii_case("json")).unwrap_or(false);
    let name_ok = p.file_name().map(|n| n != "sessions.json").unwrap_or(false);
    if !ok_dir || !ok_ext || !name_ok { return Err("Nur Sessions im Ordner OBS-Performance können gelöscht werden".into()); }
    if p.is_file() { fs::remove_file(&p).map_err(|e| e.to_string())?; }
    Ok(())
}

/// Ordner im Explorer / Dateimanager öffnen
#[tauri::command]
fn open_folder(path: String) -> Result<(), String> {
    let path = fix_path(&path);
    let p = PathBuf::from(&path);
    fs::create_dir_all(&p).map_err(|e| format!("Ordner kann nicht angelegt werden: {e}"))?;
    let prog = if cfg!(windows) { "explorer" } else if cfg!(target_os = "macos") { "open" } else { "xdg-open" };
    std::process::Command::new(prog).arg(&p).spawn().map_err(|e| format!("Ordner konnte nicht geöffnet werden: {e}"))?;
    Ok(())
}

/// Datei im Explorer / Dateimanager anzeigen (Windows: markiert)
#[tauri::command]
fn reveal_file(path: String) -> Result<(), String> {
    let path = fix_path(&path);
    let p = PathBuf::from(&path);
    #[cfg(windows)]
    {
        use std::os::windows::process::CommandExt;
        let w = path.replace('/', "\\");
        // Pfad mit Leerzeichen muss in Anführungszeichen stehen, sonst öffnet der Explorer nur „Dokumente“ (raw_arg verhindert, dass Rust die Anführungszeichen verändert)
        if p.exists() {
            std::process::Command::new("explorer").raw_arg(format!("/select,\"{}\"", w)).spawn().map_err(|e| format!("Explorer ließ sich nicht öffnen: {e}"))?;
        } else {
            let dir = p.parent().map(|x| x.to_path_buf()).unwrap_or_else(|| p.clone());
            std::process::Command::new("explorer").raw_arg(format!("\"{}\"", dir.to_string_lossy().replace('/', "\\"))).spawn().map_err(|e| format!("Explorer ließ sich nicht öffnen: {e}"))?;
        }
    }
    #[cfg(not(windows))]
    {
        let dir = if p.is_dir() { p.clone() } else { p.parent().map(|x| x.to_path_buf()).unwrap_or_else(|| p.clone()) };
        let prog = if cfg!(target_os = "macos") { "open" } else { "xdg-open" };
        std::process::Command::new(prog).arg(&dir).spawn().map_err(|e| format!("Ordner konnte nicht geöffnet werden: {e}"))?;
    }
    Ok(())
}

#[derive(serde::Serialize)]
struct BackupEntry {
    name: String,
    path: String,
    size: u64,
}

/// Backup-Datei schreiben und alte über „keep“ hinaus löschen
#[tauri::command(async)]
fn backup_write(dir: String, name: String, content: String, keep: usize) -> Result<String, String> {
    let dir = PathBuf::from(fix_path(&dir));
    if !name.starts_with("bl0kz-Backup-") || !name.ends_with(".json") || name.contains('/') || name.contains('\\') {
        return Err("Ungültiger Dateiname".into());
    }
    serde_json::from_str::<serde_json::Value>(&content).map_err(|e| format!("Ungültige Daten: {e}"))?;
    fs::create_dir_all(&dir).map_err(|e| format!("Backup-Ordner kann nicht angelegt werden: {e}"))?;
    let path = dir.join(&name);
    fs::write(&path, content.as_bytes()).map_err(|e| format!("Backup konnte nicht gespeichert werden: {e}"))?;
    let mut list = backup_list(dir.to_string_lossy().to_string()).unwrap_or_default();
    if keep > 0 && list.len() > keep {
        for b in list.drain(keep..) { let _ = fs::remove_file(&b.path); }
    }
    Ok(path.to_string_lossy().to_string())
}

/// Vorhandene Backups, neueste zuerst
#[tauri::command(async)]
fn backup_list(dir: String) -> Result<Vec<BackupEntry>, String> {
    let dir = PathBuf::from(fix_path(&dir));
    let mut v: Vec<BackupEntry> = Vec::new();
    if let Ok(rd) = fs::read_dir(&dir) {
        for e in rd.flatten() {
            let n = e.file_name().to_string_lossy().to_string();
            if n.starts_with("bl0kz-Backup-") && n.ends_with(".json") {
                let size = e.metadata().map(|m| m.len()).unwrap_or(0);
                v.push(BackupEntry { name: n, path: e.path().to_string_lossy().to_string(), size });
            }
        }
    }
    v.sort_by(|a, b| b.name.cmp(&a.name));
    Ok(v)
}

/// Gespeicherten Zustand lesen. Ist die Hauptdatei kaputt oder fehlt sie,
/// wird die letzte Sicherung (state.bak.json) genommen.
#[tauri::command(async)]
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
#[tauri::command(async)]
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
#[tauri::command(async)]
fn data_path(app: tauri::AppHandle) -> Result<String, String> {
    Ok(data_dir(&app)?.to_string_lossy().to_string())
}

// ------------------------------------------------------------------ Dateien

/// Pfade aus der Oberfläche passend zum System machen (unter Linux/macOS: \ → /)
fn fix_path(p: &str) -> String {
    if cfg!(windows) { p.to_string() } else { p.replace('\\', "/") }
}

#[derive(serde::Serialize)]
struct OsInfo {
    os: String,
    arch: String,
    sep: String,
    home: String,
}

/// Welches System läuft? (windows, linux, macos)
#[tauri::command(async)]
fn os_info() -> OsInfo {
    let home = std::env::var("USERPROFILE").or_else(|_| std::env::var("HOME")).unwrap_or_default();
    OsInfo { os: std::env::consts::OS.to_string(), arch: std::env::consts::ARCH.to_string(), sep: std::path::MAIN_SEPARATOR.to_string(), home }
}

#[derive(serde::Serialize)]
struct CfgDir {
    kind: String,
    path: String,
    exists: bool,
}

/// Wo OBS auf diesem System normalerweise seine Einstellungen ablegt
#[tauri::command(async)]
fn obs_config_dirs() -> Vec<CfgDir> {
    let home = std::env::var("HOME").unwrap_or_default();
    let mut v: Vec<(String, PathBuf)> = Vec::new();
    if cfg!(windows) {
        if let Ok(a) = std::env::var("APPDATA") { v.push(("installiert".into(), PathBuf::from(a).join("obs-studio"))); }
    } else if cfg!(target_os = "macos") {
        v.push(("installiert".into(), PathBuf::from(&home).join("Library/Application Support/obs-studio")));
    } else {
        let cfg_home = std::env::var("XDG_CONFIG_HOME").ok().filter(|x| !x.is_empty()).map(PathBuf::from).unwrap_or_else(|| PathBuf::from(&home).join(".config"));
        v.push(("installiert".into(), cfg_home.join("obs-studio")));
        v.push(("Flatpak".into(), PathBuf::from(&home).join(".var/app/com.obsproject.Studio/config/obs-studio")));
        v.push(("Snap".into(), PathBuf::from(&home).join("snap/obs-studio/current/.config/obs-studio")));
    }
    v.into_iter().map(|(k, p)| CfgDir { kind: k, exists: p.is_dir(), path: p.to_string_lossy().to_string() }).collect()
}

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
#[tauri::command(async)]
fn fs_list(root: String, skip: Option<Vec<String>>) -> Result<Vec<FileEntry>, String> {
    let root = fix_path(&root);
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
#[tauri::command(async)]
fn fs_read(path: String) -> Result<tauri::ipc::Response, String> {
    let path = fix_path(&path);
    let data = fs::read(&path).map_err(|e| format!("{path}: {e}"))?;
    Ok(tauri::ipc::Response::new(data))
}

/// Datei als Text lesen (kaputte Zeichen werden ersetzt).
#[tauri::command(async)]
fn fs_read_text(path: String) -> Result<String, String> {
    let path = fix_path(&path);
    let data = fs::read(&path).map_err(|e| format!("{path}: {e}"))?;
    Ok(String::from_utf8_lossy(&data).to_string())
}

/// Gibt es diese Datei bzw. diesen Ordner?
#[tauri::command(async)]
fn fs_exists(path: String) -> bool {
    let path = fix_path(&path);
    Path::new(&path).exists()
}

/// %APPDATA% (Roaming) – dort liegt bei installiertem OBS der Ordner obs-studio.
#[tauri::command(async)]
fn env_appdata() -> String {
    std::env::var("APPDATA").unwrap_or_default()
}

// ------------------------------------------------------------------ Infobereich

#[tauri::command]
fn quit_guard(on: bool) {
    QUIT_GUARD.store(on, Ordering::SeqCst);
}

/// Wirklich beenden (nach der Nachfrage)
#[tauri::command]
fn app_quit(app: tauri::AppHandle) {
    QUITTING.store(true, Ordering::SeqCst);
    app.exit(0);
}

/// Die Oberfläche meldet: Ab jetzt vor dem Beenden erst speichern lassen
#[tauri::command]
fn save_guard() {
    SAVE_GUARD.store(true, Ordering::SeqCst);
}

/// Vor dem Beenden speichern lassen. Antwort true = die Oberfläche speichert und beendet dann selbst.
/// Meldet sie sich nicht (hängt), wird nach 6 Sekunden trotzdem beendet.
fn save_first(app: &tauri::AppHandle) -> bool {
    if !SAVE_GUARD.load(Ordering::SeqCst) || QUITTING.load(Ordering::SeqCst) {
        return false;
    }
    if SAVE_WAIT.swap(true, Ordering::SeqCst) {
        return true;
    }
    let _ = app.emit("save-quit", ());
    let app = app.clone();
    std::thread::spawn(move || {
        std::thread::sleep(Duration::from_secs(6));
        QUITTING.store(true, Ordering::SeqCst);
        app.exit(0);
    });
    true
}

/// Beenden gewünscht: entweder nachfragen (Fenster zeigen + Ereignis) oder direkt beenden
fn ask_quit(app: &tauri::AppHandle) -> bool {
    if QUIT_GUARD.load(Ordering::SeqCst) && !QUITTING.load(Ordering::SeqCst) {
        show_main(app);
        let _ = app.emit("quit-ask", ());
        return true;
    }
    false
}

/// Mit Windows starten: Eintrag unter HKCU\…\Run (ohne Adminrechte). Gestartet wird mit --autostart.
#[tauri::command]
fn autostart_set(on: bool) -> Result<bool, String> {
    #[cfg(windows)]
    {
        use std::os::windows::process::CommandExt;
        const CREATE_NO_WINDOW: u32 = 0x0800_0000;
        let key = r"HKCU\Software\Microsoft\Windows\CurrentVersion\Run";
        let out = if on {
            let exe = std::env::current_exe().map_err(|e| e.to_string())?;
            let val = format!("\"{}\" --autostart", exe.display());
            std::process::Command::new("reg")
                .args(["add", key, "/v", "bl0kz", "/t", "REG_SZ", "/d", &val, "/f"])
                .creation_flags(CREATE_NO_WINDOW)
                .output()
        } else {
            std::process::Command::new("reg")
                .args(["delete", key, "/v", "bl0kz", "/f"])
                .creation_flags(CREATE_NO_WINDOW)
                .output()
        };
        match out {
            Ok(o) if o.status.success() || !on => Ok(on),
            Ok(o) => Err(String::from_utf8_lossy(&o.stderr).trim().to_string()),
            Err(e) => Err(e.to_string()),
        }
    }
    #[cfg(not(windows))]
    {
        let _ = on;
        Err("Mit dem System starten gibt es nur unter Windows".into())
    }
}

/// Wurde bl0kz von Windows beim Anmelden gestartet?
#[tauri::command]
fn started_by_autostart() -> bool {
    std::env::args().any(|a| a == "--autostart")
}

/// UDP-Nachricht senden (z. B. an andere Programme oder Geräte im Netzwerk)
#[tauri::command(async)]
fn udp_send(host: String, port: u16, msg: String, hex: Option<bool>) -> Result<usize, String> {
    let data: Vec<u8> = if hex.unwrap_or(false) {
        let clean: String = msg.chars().filter(|c| c.is_ascii_hexdigit()).collect();
        if clean.len() % 2 != 0 { return Err("Hex-Text hat eine ungerade Anzahl Zeichen".into()); }
        (0..clean.len()).step_by(2).map(|i| u8::from_str_radix(&clean[i..i + 2], 16).unwrap_or(0)).collect()
    } else {
        msg.into_bytes()
    };
    let sock = std::net::UdpSocket::bind("0.0.0.0:0").map_err(|e| e.to_string())?;
    let _ = sock.set_broadcast(true);
    sock.send_to(&data, (host.as_str(), port)).map_err(|e| format!("{host}:{port}: {e}"))
}

#[tauri::command]
fn set_close_to_tray(on: bool) {
    CLOSE_TO_TRAY.store(on, Ordering::SeqCst);
}

fn show_main(app: &tauri::AppHandle) {
    // get_window statt get_webview_window: sobald der Player eingebettet ist, hat das Hauptfenster zwei Webansichten
    if let Some(w) = app.get_window("main") {
        let _ = w.show();
        let _ = w.unminimize();
        let _ = w.set_focus();
    }
}

// ------------------------------------------------------------------ Updates

fn update_dir() -> PathBuf {
    std::env::temp_dir().join("bl0kz-update")
}

/// ffmpeg (Video-Werkzeug für Clips): liegt in „Tools/ffmpeg“ neben bl0kz
fn ffmpeg_dir(app: &tauri::AppHandle) -> Result<PathBuf, String> {
    Ok(app_root(app)?.join("Tools").join("ffmpeg"))
}
fn ffmpeg_exe(app: &tauri::AppHandle, tool: &str) -> Result<PathBuf, String> {
    let name = if cfg!(windows) { format!("{tool}.exe") } else { tool.to_string() };
    Ok(ffmpeg_dir(app)?.join(name))
}

/// Pfad zu ffmpeg, wenn schon geladen (sonst leer)
#[tauri::command(async)]
fn ffmpeg_path(app: tauri::AppHandle) -> Result<String, String> {
    let p = ffmpeg_exe(&app, "ffmpeg")?;
    Ok(if p.is_file() { p.to_string_lossy().to_string() } else { String::new() })
}

/// ffmpeg einmalig von GitHub laden (FFmpeg-Builds). Fortschritt kommt als Ereignis „ffmpeg-progress“.
#[tauri::command]
async fn ffmpeg_get(app: tauri::AppHandle) -> Result<String, String> {
    let dir = ffmpeg_dir(&app)?;
    let exe = ffmpeg_exe(&app, "ffmpeg")?;
    if exe.is_file() {
        return Ok(exe.to_string_lossy().to_string());
    }
    let app2 = app.clone();
    tauri::async_runtime::spawn_blocking(move || -> Result<String, String> {
        fs::create_dir_all(&dir).map_err(|e| e.to_string())?;
        let client = reqwest::blocking::Client::builder()
            .user_agent("bl0kz")
            .timeout(Duration::from_secs(1800))
            .build()
            .map_err(|e| e.to_string())?;
        let urls = [
            "https://github.com/FFmpeg-Builds/FFmpeg-Builds/releases/download/latest/ffmpeg-master-latest-win64-gpl.zip",
            "https://github.com/BtbN/FFmpeg-Builds/releases/download/latest/ffmpeg-master-latest-win64-gpl.zip",
        ];
        let mut resp = None;
        let mut last_err = String::new();
        for u in urls {
            match client.get(u).send() {
                Ok(r) if r.status().is_success() => { resp = Some(r); break; }
                Ok(r) => last_err = format!("HTTP {}", r.status()),
                Err(e) => last_err = e.to_string(),
            }
        }
        let mut resp = resp.ok_or_else(|| format!("ffmpeg konnte nicht geladen werden ({last_err})"))?;
        let total = resp.content_length().unwrap_or(0);
        let zpath = dir.join("ffmpeg-download.zip");
        {
            let mut file = fs::File::create(&zpath).map_err(|e| e.to_string())?;
            let mut buf = vec![0u8; 256 * 1024];
            let mut done: u64 = 0;
            let mut last = Instant::now();
            loop {
                let n = resp.read(&mut buf).map_err(|e| format!("Download abgebrochen: {e}"))?;
                if n == 0 { break; }
                file.write_all(&buf[..n]).map_err(|e| e.to_string())?;
                done += n as u64;
                if last.elapsed() > Duration::from_millis(200) {
                    last = Instant::now();
                    let _ = app2.emit("ffmpeg-progress", serde_json::json!({ "done": done, "total": total }));
                }
            }
            file.flush().map_err(|e| e.to_string())?;
        }
        let f = fs::File::open(&zpath).map_err(|e| e.to_string())?;
        let mut z = zip::ZipArchive::new(f).map_err(|e| format!("ffmpeg-Paket beschädigt: {e}"))?;
        let mut got = 0;
        for i in 0..z.len() {
            let mut e = z.by_index(i).map_err(|e| e.to_string())?;
            let name = e.name().replace('\\', "/");
            let base = name.rsplit('/').next().unwrap_or("").to_lowercase();
            if name.contains("/bin/") && (base == "ffmpeg.exe" || base == "ffprobe.exe") {
                let mut out = fs::File::create(dir.join(&base)).map_err(|e| e.to_string())?;
                std::io::copy(&mut e, &mut out).map_err(|e| e.to_string())?;
                got += 1;
            }
        }
        let _ = fs::remove_file(&zpath);
        if got == 0 {
            return Err("Im ffmpeg-Paket wurde keine ffmpeg.exe gefunden".into());
        }
        let _ = app2.emit("ffmpeg-progress", serde_json::json!({ "finished": true }));
        Ok(dir.join(if cfg!(windows) { "ffmpeg.exe" } else { "ffmpeg" }).to_string_lossy().to_string())
    })
    .await
    .map_err(|e| e.to_string())?
}

/// ffmpeg oder ffprobe ausführen (ohne Fenster). Gibt die Ausgabe zurück; bei Fehler die letzten Zeilen.
#[tauri::command]
async fn ffmpeg_run(app: tauri::AppHandle, tool: String, args: Vec<String>) -> Result<String, String> {
    let exe = if tool == "whisper" { app_root(&app)?.join("Tools").join("whisper").join(if cfg!(windows) { "whisper-cli.exe" } else { "whisper-cli" }) } else { ffmpeg_exe(&app, if tool == "ffprobe" { "ffprobe" } else { "ffmpeg" })? };
    if !exe.is_file() {
        return Err(format!("{} ist noch nicht geladen", if tool == "whisper" { "whisper" } else { "ffmpeg" }));
    }
    tauri::async_runtime::spawn_blocking(move || -> Result<String, String> {
        let mut cmd = std::process::Command::new(&exe);
        cmd.args(&args);
        #[cfg(windows)]
        {
            use std::os::windows::process::CommandExt;
            cmd.creation_flags(0x0800_0000);
        }
        let out = cmd.output().map_err(|e| format!("ffmpeg konnte nicht starten: {e}"))?;
        let mut txt = String::from_utf8_lossy(&out.stdout).to_string();
        let err = String::from_utf8_lossy(&out.stderr).to_string();
        if !out.status.success() {
            let tail: String = err.chars().rev().take(700).collect::<Vec<_>>().into_iter().rev().collect();
            return Err(format!("ffmpeg-Fehler: {}", tail.trim()));
        }
        if txt.trim().is_empty() { txt = err; }
        Ok(txt)
    })
    .await
    .map_err(|e| e.to_string())?
}

/// Laufende ffmpeg-Aufträge, die sich von außen beenden lassen (Download „Beenden und speichern“ / „Abbrechen“)
struct FfJob {
    stdin: Option<std::process::ChildStdin>,
    pid: u32,
    save: bool,
    cancel: bool,
}
static FF_JOBS: OnceLock<Mutex<HashMap<String, FfJob>>> = OnceLock::new();
fn ff_jobs() -> &'static Mutex<HashMap<String, FfJob>> {
    FF_JOBS.get_or_init(|| Mutex::new(HashMap::new()))
}

/// ffmpeg als beendbaren Auftrag starten. Antwort: „ok“ (fertig), „saved“ (auf Wunsch beendet, Datei sauber abgeschlossen);
/// bei „Abbrechen“ kommt der Fehler „abgebrochen“.
#[tauri::command]
async fn ffmpeg_job(app: tauri::AppHandle, id: String, args: Vec<String>) -> Result<String, String> {
    let exe = ffmpeg_exe(&app, "ffmpeg")?;
    if !exe.is_file() {
        return Err("ffmpeg ist noch nicht geladen".to_string());
    }
    tauri::async_runtime::spawn_blocking(move || -> Result<String, String> {
        let mut cmd = std::process::Command::new(&exe);
        cmd.args(&args)
            .stdin(std::process::Stdio::piped())
            .stdout(std::process::Stdio::null())
            .stderr(std::process::Stdio::piped());
        #[cfg(windows)]
        {
            use std::os::windows::process::CommandExt;
            cmd.creation_flags(0x0800_0000);
        }
        let mut child = cmd.spawn().map_err(|e| format!("ffmpeg konnte nicht starten: {e}"))?;
        let stdin = child.stdin.take();
        let stderr = child.stderr.take();
        let err_buf: Arc<Mutex<String>> = Arc::new(Mutex::new(String::new()));
        let eb = err_buf.clone();
        let th = std::thread::spawn(move || {
            if let Some(mut s) = stderr {
                let mut b = Vec::new();
                let _ = s.read_to_end(&mut b);
                if let Ok(mut g) = eb.lock() {
                    *g = String::from_utf8_lossy(&b).to_string();
                }
            }
        });
        if let Ok(mut g) = ff_jobs().lock() {
            g.insert(id.clone(), FfJob { stdin, pid: child.id(), save: false, cancel: false });
        }
        let status = child.wait().map_err(|e| e.to_string())?;
        let _ = th.join();
        let job = ff_jobs().lock().ok().and_then(|mut g| g.remove(&id));
        let (save, cancel) = job.map(|j| (j.save, j.cancel)).unwrap_or((false, false));
        if cancel {
            return Err("abgebrochen".to_string());
        }
        if save {
            return Ok("saved".to_string());
        }
        if !status.success() {
            let err = err_buf.lock().map(|g| g.clone()).unwrap_or_default();
            let tail: String = err.chars().rev().take(700).collect::<Vec<_>>().into_iter().rev().collect();
            return Err(format!("ffmpeg-Fehler: {}", tail.trim()));
        }
        Ok("ok".to_string())
    })
    .await
    .map_err(|e| e.to_string())?
}

/// Einen mit ffmpeg_job gestarteten Auftrag beenden: save = sauber abschließen und behalten („q“ an ffmpeg), sonst hart abbrechen.
#[tauri::command]
fn ffmpeg_stop(id: String, save: bool) -> Result<(), String> {
    let mut g = ff_jobs().lock().map_err(|e| e.to_string())?;
    let j = g.get_mut(&id).ok_or("Kein laufender Download")?;
    if save {
        j.save = true;
        if let Some(s) = j.stdin.as_mut() {
            let _ = s.write_all(b"q\n");
            let _ = s.flush();
        }
    } else {
        j.cancel = true;
        let pid = j.pid.to_string();
        #[cfg(windows)]
        {
            use std::os::windows::process::CommandExt;
            let _ = std::process::Command::new("taskkill").args(["/F", "/T", "/PID", pid.as_str()]).creation_flags(0x0800_0000).output();
        }
        #[cfg(not(windows))]
        {
            let _ = std::process::Command::new("kill").args(["-9", pid.as_str()]).output();
        }
    }
    Ok(())
}

/// Twitch-GQL (inoffiziell, wie TwitchDownloader) – für das Nachladen von VOD-Chats und den Test-Download aus dem Video-Produzenten.
/// Optional: eigene Client-ID und zusätzliche Kopfzeilen (z. B. „Authorization“). Der Inhalt der Antwort wird auch bei Fehler-Status zurückgegeben,
/// damit die Oberfläche Twitchs Fehlertext anzeigen kann.
#[tauri::command]
async fn tw_gql(body: String, client_id: Option<String>, headers: Option<HashMap<String, String>>, url: Option<String>) -> Result<String, String> {
    let url = url.unwrap_or_else(|| "https://gql.twitch.tv/gql".to_string());
    if !url.starts_with("https://gql.twitch.tv/") { return Err("Ungültige Adresse".to_string()); }
    tauri::async_runtime::spawn_blocking(move || -> Result<String, String> {
        let client = reqwest::blocking::Client::builder()
            .user_agent("Mozilla/5.0")
            .timeout(Duration::from_secs(30))
            .build()
            .map_err(|e| e.to_string())?;
        let cid = client_id.unwrap_or_else(|| "kimne78kx3ncx6brgo4mv6wki5h1ko".to_string());
        let mut req = client
            .post(url)
            .header("Client-ID", cid)
            .header("Content-Type", "text/plain;charset=UTF-8")
            .body(body);
        for (k, v) in headers.unwrap_or_default() {
            req = req.header(k, v);
        }
        let r = req.send().map_err(|e| format!("Twitch nicht erreichbar: {e}"))?;
        let st = r.status();
        let txt = r.text().map_err(|e| e.to_string())?;
        if !st.is_success() {
            let short: String = txt.chars().take(300).collect();
            return Err(format!("Twitch antwortet mit HTTP {st}: {short}"));
        }
        Ok(txt)
    })
    .await
    .map_err(|e| e.to_string())?
}

/// Twitch-Webseite: Die Anmeldung liegt in einem EIGENEN Browser-Speicher (Ordner „twitch-web“ im App-Datenordner des Windows-Benutzers),
/// getrennt vom Rest der App – nicht in „Daten“, nicht in Backups, nicht in Exporten. Windows/WebView2 verschlüsselt die Cookies dort selbst.
fn twweb_path(app: &tauri::AppHandle) -> Result<PathBuf, String> {
    Ok(app
        .path()
        .app_local_data_dir()
        .map_err(|e| format!("App-Datenordner nicht gefunden: {e}"))?
        .join("twitch-web"))
}

static TW_LOCK: Mutex<()> = Mutex::new(());

fn twweb_build(app: &tauri::AppHandle, label: &str, visible: bool) -> Result<tauri::WebviewWindow, String> {
    let dir = twweb_path(app)?;
    fs::create_dir_all(&dir).map_err(|e| e.to_string())?;
    let url = tauri::Url::parse(if visible { "https://www.twitch.tv/login" } else { "about:blank" }).map_err(|e| e.to_string())?;
    tauri::WebviewWindowBuilder::new(app, label, tauri::WebviewUrl::External(url))
        .title("Twitch-Anmeldung (Webseite) – schließt sich nach der Anmeldung von selbst")
        .inner_size(520.0, 780.0)
        .data_directory(dir)
        .visible(visible)
        .build()
        .map_err(|e| e.to_string())
}

/// Twitch-Webseite: Anmeldefenster öffnen (eigenes Fenster mit der echten Twitch-Seite, eigener Speicher).
#[tauri::command]
async fn tw_web_login(app: tauri::AppHandle) -> Result<(), String> {
    if let Some(w) = app.get_webview_window("twlogin") {
        let _ = w.show();
        let _ = w.set_focus();
        return Ok(());
    }
    twweb_build(&app, "twlogin", true)?;
    Ok(())
}

/// Schließt das Anmeldefenster (nach erfolgreicher Anmeldung).
#[tauri::command]
async fn tw_web_close(app: tauri::AppHandle) -> Result<(), String> {
    if let Some(w) = app.get_webview_window("twlogin") {
        let _ = w.close();
    }
    Ok(())
}

/// Liest die Anmeldung der Twitch-Webseite (Cookies „auth-token“ und „unique_id“) aus dem eigenen Speicher. Wird nirgends gespeichert oder angezeigt.
#[tauri::command]
async fn tw_web_token(app: tauri::AppHandle) -> Result<HashMap<String, String>, String> {
    let _g = TW_LOCK.lock().unwrap_or_else(|e| e.into_inner());
    let url = tauri::Url::parse("https://www.twitch.tv").map_err(|e| e.to_string())?;
    let mut temp = false;
    let w = if let Some(w) = app.get_webview_window("twlogin") {
        w
    } else if let Some(w) = app.get_webview_window("twread") {
        w
    } else {
        // Nur zum Lesen: unsichtbares Fenster mit demselben Speicher, danach wieder zu
        temp = true;
        twweb_build(&app, "twread", false)?
    };
    let mut out: HashMap<String, String> = HashMap::new();
    if let Ok(cs) = w.cookies_for_url(url) {
        for c in cs {
            if c.name() == "auth-token" {
                out.insert("token".to_string(), c.value().to_string());
            } else if c.name() == "unique_id" {
                out.insert("device".to_string(), c.value().to_string());
            }
        }
    }
    if temp {
        let _ = w.close();
    }
    Ok(out)
}

/// Twitch-Webseite: Anmeldung löschen. Schließt die Fenster, löscht den ganzen Twitch-Speicher (Ordner) und räumt Reste aus dem gemeinsamen
/// App-Speicher auf (Version 0.1.172/0.1.173 hat dort gespeichert). Antwort „ok“, wenn der Ordner weg ist, sonst „rest“.
#[tauri::command]
async fn tw_web_logout(app: tauri::AppHandle) -> Result<String, String> {
    let url = tauri::Url::parse("https://www.twitch.tv").map_err(|e| e.to_string())?;
    let mut mine: Vec<tauri::WebviewWindow> = Vec::new();
    for l in ["twlogin", "twread"] {
        if let Some(w) = app.get_webview_window(l) {
            mine.push(w);
        }
    }
    for w in &mine {
        if let Ok(cs) = w.cookies_for_url(url.clone()) {
            for c in cs {
                let _ = w.delete_cookie(c);
            }
        }
    }
    // Reste aus dem gemeinsamen Speicher der App (alte Versionen)
    for (label, w) in app.webview_windows() {
        if label == "twlogin" || label == "twread" {
            continue;
        }
        if let Ok(cs) = w.cookies_for_url(url.clone()) {
            for c in cs {
                let _ = w.delete_cookie(c);
            }
        }
    }
    for w in mine {
        let _ = w.close();
    }
    let dir = twweb_path(&app)?;
    let gone = tauri::async_runtime::spawn_blocking(move || {
        for _ in 0..16 {
            match fs::remove_dir_all(&dir) {
                Ok(_) => return true,
                Err(e) if e.kind() == std::io::ErrorKind::NotFound => return true,
                Err(_) => std::thread::sleep(Duration::from_millis(500)),
            }
        }
        false
    })
    .await
    .map_err(|e| e.to_string())?;
    Ok(if gone { "ok".to_string() } else { "rest".to_string() })
}

/// Untertitel: whisper.cpp (CPU) und ein Sprachmodell einmalig laden – nach „Tools/whisper“. Fortschritt als „whisper-progress“.
#[tauri::command]
async fn whisper_get(app: tauri::AppHandle, model: String, vad: Option<bool>) -> Result<String, String> {
    let want_vad = vad.unwrap_or(false);
    let model = match model.as_str() { "base" | "small" | "medium" => model, _ => "small".to_string() };
    let dir = app_root(&app)?.join("Tools").join("whisper");
    let app2 = app.clone();
    tauri::async_runtime::spawn_blocking(move || -> Result<String, String> {
        fs::create_dir_all(dir.join("models")).map_err(|e| e.to_string())?;
        let client = reqwest::blocking::Client::builder().user_agent("bl0kz").timeout(Duration::from_secs(3600)).build().map_err(|e| e.to_string())?;
        let fetch = |url: &str, to: &PathBuf, what: &str| -> Result<(), String> {
            let mut r = client.get(url).send().map_err(|e| format!("{what}: {e}"))?;
            if !r.status().is_success() { return Err(format!("{what}: HTTP {}", r.status())); }
            let total = r.content_length().unwrap_or(0);
            let tmp = to.with_extension("part");
            let mut f = fs::File::create(&tmp).map_err(|e| e.to_string())?;
            let mut buf = vec![0u8; 256 * 1024];
            let mut done: u64 = 0;
            let mut last = Instant::now();
            loop {
                let n = r.read(&mut buf).map_err(|e| format!("{what}: Download abgebrochen: {e}"))?;
                if n == 0 { break; }
                f.write_all(&buf[..n]).map_err(|e| e.to_string())?;
                done += n as u64;
                if last.elapsed() > Duration::from_millis(250) {
                    last = Instant::now();
                    let _ = app2.emit("whisper-progress", serde_json::json!({ "what": what, "done": done, "total": total }));
                }
            }
            f.flush().map_err(|e| e.to_string())?;
            drop(f);
            fs::rename(&tmp, to).map_err(|e| e.to_string())?;
            Ok(())
        };
        let exe = dir.join(if cfg!(windows) { "whisper-cli.exe" } else { "whisper-cli" });
        if !exe.is_file() {
            let zp = dir.join("whisper.zip");
            fetch("https://github.com/ggml-org/whisper.cpp/releases/download/v1.8.0/whisper-bin-x64.zip", &zp, "Programm")?;
            let f = fs::File::open(&zp).map_err(|e| e.to_string())?;
            let mut z = zip::ZipArchive::new(f).map_err(|e| format!("whisper-Paket beschädigt: {e}"))?;
            for i in 0..z.len() {
                let mut e = z.by_index(i).map_err(|e| e.to_string())?;
                let name = e.name().replace('\\', "/");
                let base = name.rsplit('/').next().unwrap_or("").to_string();
                let low = base.to_lowercase();
                if !base.is_empty() && (low.ends_with(".dll") || low == "whisper-cli.exe") {
                    let mut out = fs::File::create(dir.join(&base)).map_err(|e| e.to_string())?;
                    std::io::copy(&mut e, &mut out).map_err(|e| e.to_string())?;
                }
            }
            let _ = fs::remove_file(&zp);
            if !exe.is_file() { return Err("whisper-cli wurde im Paket nicht gefunden".into()); }
        }
        let mp = dir.join("models").join(format!("ggml-{model}.bin"));
        if !mp.is_file() {
            fetch(&format!("https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-{model}.bin"), &mp, "Sprachmodell")?;
        }
        if want_vad {
            let vp = dir.join("models").join("ggml-silero-v5.1.2.bin");
            if !vp.is_file() {
                fetch("https://huggingface.co/ggml-org/whisper-vad/resolve/main/ggml-silero-v5.1.2.bin", &vp, "Sprach-Erkennung (VAD)")?;
            }
        }
        let _ = app2.emit("whisper-progress", serde_json::json!({ "finished": true }));
        Ok(mp.to_string_lossy().to_string())
    })
    .await
    .map_err(|e| e.to_string())?
}

static APP_READY: std::sync::atomic::AtomicBool = std::sync::atomic::AtomicBool::new(false);

/// Fenster verschieben (eigene Fensterleiste): Windows direkt um das Verschieben bitten (SC_MOVE | HTCAPTION).
/// Der übliche Weg (WM_NCLBUTTONDOWN) kommt nicht an, solange der eingebettete Player im Fenster steckt.
/// Läuft auf dem Haupt-Faden (synchroner Befehl) und kehrt zurück, wenn die Maus losgelassen wird.
/// Bewegt wird immer das Fenster, aus dem der Aufruf kommt (Hauptfenster oder Popout-Deck).
#[tauri::command]
fn win_drag(window: tauri::Window) -> Result<(), String> {
    let w = window;
    #[cfg(windows)]
    {
        use windows_sys::Win32::UI::Input::KeyboardAndMouse::ReleaseCapture;
        use windows_sys::Win32::UI::WindowsAndMessaging::{SendMessageW, WM_SYSCOMMAND};
        let h = w.hwnd().map_err(|e| e.to_string())?;
        let hwnd = h.0 as isize;
        unsafe {
            ReleaseCapture();
            SendMessageW(hwnd as _, WM_SYSCOMMAND, 0xF012, 0);
        }
        return Ok(());
    }
    #[cfg(not(windows))]
    {
        w.start_dragging().map_err(|e| e.to_string())
    }
}

/// Fenster einmal „anstupsen“ (siehe nudge_later)
#[tauri::command]
fn win_nudge(app: tauri::AppHandle) {
    if let Some(w) = app.get_window("main") { nudge_later(w); }
}

/// Hauptfenster zeigen (show=false: versteckt lassen, z. B. Autostart in den Infobereich)
#[tauri::command]
fn app_ready(app: tauri::AppHandle, show: bool) {
    finish_start(&app, show);
}

/// Windows: ein Fenster ohne Rahmen, das versteckt startet (oder einen eingebetteten Player bekommt),
/// lässt sich manchmal erst nach einer Größenänderung an der Leiste verschieben.
/// Darum die Größe kurz um 1 Pixel ändern und zurücksetzen – sieht man nicht.
pub fn nudge_later(w: tauri::Window) {
    std::thread::spawn(move || {
        for ms in [250u64, 900] {
            std::thread::sleep(std::time::Duration::from_millis(ms));
            if w.is_maximized().unwrap_or(false) || w.is_minimized().unwrap_or(false) || !w.is_visible().unwrap_or(false) { continue; }
            if let Ok(sz) = w.inner_size() {
                let _ = w.set_size(tauri::PhysicalSize::new(sz.width, sz.height + 1));
                let _ = w.set_size(tauri::PhysicalSize::new(sz.width, sz.height));
            }
        }
    });
}

fn finish_start(app: &tauri::AppHandle, show: bool) {
    if APP_READY.swap(true, std::sync::atomic::Ordering::SeqCst) { return; }
    if let Some(w) = app.get_window("main") {
        if show {
            let _ = w.show();
            let _ = w.set_focus();
        }
    }
    if show { if let Some(w) = app.get_window("main") { nudge_later(w); } }
    if let Some(s) = app.get_webview_window("splash") {
        let _ = s.close();
    }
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

// ------------------------------------------------------------------ OBS-Plugins

/// Läuft OBS gerade? (dann dürfen Plugin-Dateien nicht ersetzt werden)
#[tauri::command(async)]
fn obs_running() -> bool {
    #[cfg(windows)]
    {
        use std::os::windows::process::CommandExt;
        const CREATE_NO_WINDOW: u32 = 0x0800_0000;
        if let Ok(out) = std::process::Command::new("tasklist")
            .args(["/FI", "IMAGENAME eq obs64.exe", "/NH"])
            .creation_flags(CREATE_NO_WINDOW)
            .output()
        {
            return String::from_utf8_lossy(&out.stdout).to_lowercase().contains("obs64.exe");
        }
        false
    }
    #[cfg(not(windows))]
    {
        // Linux: Programm heißt „obs“ (auch im Flatpak sichtbar), macOS: „OBS“
        let name = if cfg!(target_os = "macos") { "OBS" } else { "obs" };
        std::process::Command::new("pgrep")
            .args(["-x", name])
            .output()
            .map(|o| o.status.success())
            .unwrap_or(false)
    }
}

/// Pfad im ZIP in den Zielpfad im OBS-Ordner umrechnen.
/// Unterstützt den klassischen Aufbau (obs-plugins/64bit, data/obs-plugins/…)
/// und den neuen (<name>/bin/64bit, <name>/data).
fn plugin_target(name: &str, mod_name: &str) -> Option<String> {
    let n = name.replace('\\', "/");
    if n.ends_with('/') || n.split('/').any(|p| p == "..") {
        return None;
    }
    let lower = n.to_ascii_lowercase();
    if let Some(i) = lower.find("obs-plugins/") {
        // …/obs-plugins/64bit/x.dll  oder  …/data/obs-plugins/<name>/…
        let start = if i >= 5 && &lower[i - 5..i] == "data/" { i - 5 } else { i };
        return Some(n[start..].to_string());
    }
    if let Some(i) = lower.find("bin/64bit/") {
        return Some(format!("obs-plugins/64bit/{}", &n[i + 10..]));
    }
    if let Some(i) = lower.find("/data/") {
        return Some(format!("data/obs-plugins/{}/{}", mod_name, &n[i + 6..]));
    }
    if lower.starts_with("data/") {
        return Some(format!("data/obs-plugins/{}/{}", mod_name, &n[5..]));
    }
    // neuer Aufbau ab OBS 33: <name>/<name>.dll (ohne bin/64bit) → klassischer Ort im OBS-Ordner
    if lower.ends_with(".dll") {
        let base = n.rsplit('/').next().unwrap_or(&n);
        return Some(format!("obs-plugins/64bit/{base}"));
    }
    None
}

/// Plugin-ZIP von GitHub laden und in den OBS-Ordner entpacken.
/// Alte Dateien werden vorher nach <App-Daten>\plugin-backups gesichert.
/// Fortschritt kommt als Ereignis „plugin-progress“.
#[tauri::command]
fn plugin_install(app: tauri::AppHandle, id: String, url: String, root: String, mod_name: String) -> Result<(), String> {
    let root = fix_path(&root);
    let ok_url = (url.starts_with("https://github.com/") && url.contains("/releases/download/") && url.to_lowercase().ends_with(".zip"))
        || (url.starts_with("https://obsproject.com/forum/resources/") && url.contains("/download?file="));
    if !ok_url {
        return Err("Nur ZIP-Dateien aus GitHub-Releases werden automatisch installiert".into());
    }
    let root_p = PathBuf::from(&root);
    if !root_p.join("obs-plugins").is_dir() {
        return Err(format!("Im Ordner {root} fehlt obs-plugins – ist das der OBS-Hauptordner?"));
    }
    if obs_running() {
        return Err("OBS läuft noch – bitte OBS erst schließen".into());
    }
    let backup_base = data_dir(&app)?.join("plugin-backups");
    std::thread::spawn(move || {
        let emit = |v: serde_json::Value| {
            let _ = app.emit("plugin-progress", v);
        };
        let result = (|| -> Result<(usize, String), String> {
            // 1) herunterladen
            let client = reqwest::blocking::Client::builder()
                .user_agent("bl0kz")
                .timeout(Duration::from_secs(600))
                .build()
                .map_err(|e| e.to_string())?;
            let mut resp = client.get(&url).send().map_err(|e| format!("Download fehlgeschlagen: {e}"))?;
            if !resp.status().is_success() {
                return Err(format!("Download fehlgeschlagen (HTTP {})", resp.status()));
            }
            let total = resp.content_length().unwrap_or(0);
            let mut data: Vec<u8> = Vec::with_capacity(total as usize);
            let mut buf = vec![0u8; 64 * 1024];
            let mut last = Instant::now();
            loop {
                let n = resp.read(&mut buf).map_err(|e| format!("Download abgebrochen: {e}"))?;
                if n == 0 {
                    break;
                }
                data.extend_from_slice(&buf[..n]);
                if last.elapsed() > Duration::from_millis(120) {
                    last = Instant::now();
                    emit(serde_json::json!({ "id": id, "phase": "download", "done": data.len(), "total": total }));
                }
            }
            // 2) Inhalt prüfen
            let mut zip = zip::ZipArchive::new(std::io::Cursor::new(data)).map_err(|e| format!("ZIP-Datei kaputt: {e}"))?;
            let mut plan: Vec<(usize, String)> = Vec::new();
            for i in 0..zip.len() {
                let f = zip.by_index(i).map_err(|e| e.to_string())?;
                if f.is_dir() {
                    continue;
                }
                if let Some(t) = plugin_target(f.name(), &mod_name) {
                    plan.push((i, t));
                }
            }
            if plan.is_empty() {
                let mut names: Vec<String> = Vec::new();
                for i in 0..zip.len().min(8) {
                    if let Ok(f) = zip.by_index(i) {
                        names.push(f.name().to_string());
                    }
                }
                return Err(format!("In der ZIP-Datei wurden keine OBS-Plugin-Dateien gefunden (Inhalt: {}) – bitte über die Download-Seite installieren", names.join(", ")));
            }
            // 3) sichern
            let stamp = std::time::SystemTime::now()
                .duration_since(std::time::UNIX_EPOCH)
                .map(|d| d.as_secs())
                .unwrap_or(0);
            let safe: String = mod_name.chars().map(|c| if c.is_ascii_alphanumeric() || c == '-' || c == '_' { c } else { '_' }).collect();
            let bdir = backup_base.join(format!("{safe}-{stamp}"));
            for (_, t) in &plan {
                let src = root_p.join(t);
                if src.is_file() {
                    let dst = bdir.join(t);
                    if let Some(p) = dst.parent() {
                        fs::create_dir_all(p).map_err(|e| e.to_string())?;
                    }
                    fs::copy(&src, &dst).map_err(|e| format!("Sicherung fehlgeschlagen: {e}"))?;
                }
            }
            // 4) entpacken
            let n = plan.len();
            for (k, (i, t)) in plan.iter().enumerate() {
                let mut f = zip.by_index(*i).map_err(|e| e.to_string())?;
                let dst = root_p.join(t);
                if let Some(p) = dst.parent() {
                    fs::create_dir_all(p).map_err(|e| format!("{}: {e}", p.display()))?;
                }
                let mut out = fs::File::create(&dst).map_err(|e| {
                    if e.kind() == std::io::ErrorKind::PermissionDenied {
                        format!("Keine Schreibrechte für {} – liegt OBS unter „Programme“, bl0kz einmal als Administrator starten", dst.display())
                    } else {
                        format!("{}: {e}", dst.display())
                    }
                })?;
                std::io::copy(&mut f, &mut out).map_err(|e| e.to_string())?;
                emit(serde_json::json!({ "id": id, "phase": "extract", "done": k + 1, "total": n }));
            }
            Ok((n, bdir.to_string_lossy().to_string()))
        })();
        match result {
            Ok((n, b)) => emit(serde_json::json!({ "id": id, "finished": true, "files": n, "backup": b })),
            Err(e) => emit(serde_json::json!({ "id": id, "error": e })),
        }
    });
    Ok(())
}

// ------------------------------------------------------------------ Dateien schreiben (OBS-Import)

/// Textdatei schreiben. Gibt es sie schon, wird sie vorher nach `backup` kopiert.
#[tauri::command(async)]
fn fs_write_text(path: String, content: String, backup: Option<String>) -> Result<(), String> {
    let path = fix_path(&path);
    let backup = backup.map(|b| fix_path(&b));
    let p = PathBuf::from(&path);
    if let Some(b) = backup {
        if p.is_file() {
            let bp = PathBuf::from(b);
            if let Some(dir) = bp.parent() {
                fs::create_dir_all(dir).map_err(|e| format!("Sicherung: {e}"))?;
            }
            fs::copy(&p, &bp).map_err(|e| format!("Sicherung von {path}: {e}"))?;
        }
    }
    if let Some(dir) = p.parent() {
        fs::create_dir_all(dir).map_err(|e| format!("{}: {e}", dir.display()))?;
    }
    fs::write(&p, content.as_bytes()).map_err(|e| {
        if e.kind() == std::io::ErrorKind::PermissionDenied {
            format!("Keine Schreibrechte für {path}")
        } else {
            format!("{path}: {e}")
        }
    })
}

/// OBS als portable Version (ZIP von GitHub) in einen Ordner entpacken.
/// Fortschritt kommt wie bei Plugins als „plugin-progress“.
#[tauri::command]
fn obs_install_zip(app: tauri::AppHandle, id: String, url: String, root: String) -> Result<(), String> {
    let root = fix_path(&root);
    if !url.starts_with("https://github.com/obsproject/obs-studio/releases/download/") || !url.to_lowercase().ends_with(".zip") {
        return Err("Nur die offizielle OBS-ZIP-Datei von GitHub wird installiert".into());
    }
    if obs_running() {
        return Err("OBS läuft noch – bitte OBS erst schließen".into());
    }
    let root_p = PathBuf::from(&root);
    fs::create_dir_all(&root_p).map_err(|e| format!("{root}: {e}"))?;
    std::thread::spawn(move || {
        let emit = |v: serde_json::Value| {
            let _ = app.emit("plugin-progress", v);
        };
        let result = (|| -> Result<usize, String> {
            let client = reqwest::blocking::Client::builder()
                .user_agent("bl0kz")
                .timeout(Duration::from_secs(1800))
                .build()
                .map_err(|e| e.to_string())?;
            let mut resp = client.get(&url).send().map_err(|e| format!("Download fehlgeschlagen: {e}"))?;
            if !resp.status().is_success() {
                return Err(format!("Download fehlgeschlagen (HTTP {})", resp.status()));
            }
            let total = resp.content_length().unwrap_or(0);
            let mut data: Vec<u8> = Vec::with_capacity(total as usize);
            let mut buf = vec![0u8; 256 * 1024];
            let mut last = Instant::now();
            loop {
                let n = resp.read(&mut buf).map_err(|e| format!("Download abgebrochen: {e}"))?;
                if n == 0 {
                    break;
                }
                data.extend_from_slice(&buf[..n]);
                if last.elapsed() > Duration::from_millis(150) {
                    last = Instant::now();
                    emit(serde_json::json!({ "id": id, "phase": "download", "done": data.len(), "total": total }));
                }
            }
            let mut zip = zip::ZipArchive::new(std::io::Cursor::new(data)).map_err(|e| format!("ZIP-Datei kaputt: {e}"))?;
            // gemeinsamen obersten Ordner weglassen (falls alle Dateien darin liegen)
            let mut names: Vec<String> = Vec::new();
            for i in 0..zip.len() {
                let f = zip.by_index(i).map_err(|e| e.to_string())?;
                names.push(f.name().replace('\\', "/"));
            }
            let first = names.iter().find(|n| !n.is_empty()).cloned().unwrap_or_default();
            let top = first.split('/').next().unwrap_or("").to_string();
            let strip = !top.is_empty() && names.iter().all(|n| n.starts_with(&format!("{top}/")) || n == &top) && !names.iter().any(|n| n == "bin/64bit/obs64.exe");
            let n_all = names.len();
            for i in 0..n_all {
                let mut f = zip.by_index(i).map_err(|e| e.to_string())?;
                let mut name = f.name().replace('\\', "/");
                if strip {
                    name = name.splitn(2, '/').nth(1).unwrap_or("").to_string();
                }
                if name.is_empty() || name.split('/').any(|p| p == "..") {
                    continue;
                }
                let dst = root_p.join(&name);
                if f.is_dir() || name.ends_with('/') {
                    fs::create_dir_all(&dst).map_err(|e| e.to_string())?;
                    continue;
                }
                if let Some(p) = dst.parent() {
                    fs::create_dir_all(p).map_err(|e| format!("{}: {e}", p.display()))?;
                }
                let mut out = fs::File::create(&dst).map_err(|e| format!("{}: {e}", dst.display()))?;
                std::io::copy(&mut f, &mut out).map_err(|e| e.to_string())?;
                if i % 25 == 0 || i + 1 == n_all {
                    emit(serde_json::json!({ "id": id, "phase": "extract", "done": i + 1, "total": n_all }));
                }
            }
            let _ = fs::write(root_p.join("portable_mode.txt"), b"");
            Ok(n_all)
        })();
        match result {
            Ok(n) => emit(serde_json::json!({ "id": id, "finished": true, "files": n, "backup": "" })),
            Err(e) => emit(serde_json::json!({ "id": id, "error": e })),
        }
    });
    Ok(())
}

#[derive(serde::Serialize)]
struct ForumFile {
    name: String,
    url: String,
}

/// Dateien eines Plugins im OBS-Forum (z. B. "freeze-filter.950") – für Plugins ohne GitHub-Downloads.
#[tauri::command(async)]
fn forum_files(resource: String) -> Result<Vec<ForumFile>, String> {
    if !resource.chars().all(|c| c.is_ascii_alphanumeric() || c == '-' || c == '.' || c == '_') {
        return Err("Ungültiger Name".into());
    }
    let page = format!("https://obsproject.com/forum/resources/{resource}/download");
    let client = reqwest::blocking::Client::builder()
        .user_agent("Mozilla/5.0 bl0kz")
        .timeout(Duration::from_secs(30))
        .build()
        .map_err(|e| e.to_string())?;
    let resp = client.get(&page).send().map_err(|e| format!("OBS-Forum nicht erreichbar: {e}"))?;
    let final_url = resp.url().to_string();
    let ctype = resp.headers().get("content-type").and_then(|v| v.to_str().ok()).unwrap_or("").to_lowercase();
    if !ctype.contains("text/html") {
        // nur eine Datei → direkt weitergeleitet
        let name = resp
            .headers()
            .get("content-disposition")
            .and_then(|v| v.to_str().ok())
            .and_then(|d| d.split("filename=").nth(1))
            .map(|n| n.trim_matches(|c| c == '"' || c == ';' || c == ' ').to_string())
            .unwrap_or_else(|| format!("{resource}.zip"));
        return Ok(vec![ForumFile { name, url: final_url }]);
    }
    let html = resp.text().map_err(|e| e.to_string())?;
    let mut out: Vec<ForumFile> = Vec::new();
    let mut pos = 0;
    while let Some(i) = html[pos..].find("download?file=") {
        let at = pos + i;
        let start = html[..at].rfind("href=\"").map(|h| h + 6).unwrap_or(at);
        let end = html[at..].find('"').map(|e| at + e).unwrap_or(at);
        let mut href = html[start..end].replace("&amp;", "&");
        if href.starts_with('/') {
            href = format!("https://obsproject.com{href}");
        }
        // Dateiname: erstes Wort mit Endung .zip in den nächsten 800 Zeichen
        let mut tail_end = (end + 800).min(html.len());
        while tail_end > end && !html.is_char_boundary(tail_end) {
            tail_end -= 1;
        }
        let mut name = String::new();
        let tail = &html[end..tail_end];
        if let Some(z) = tail.find(".zip") {
            let before = &tail[..z];
            let s = before.rfind(|c: char| !(c.is_ascii_alphanumeric() || c == '-' || c == '_' || c == '.')).map(|k| k + before[k..].chars().next().map(|c| c.len_utf8()).unwrap_or(1)).unwrap_or(0);
            name = format!("{}.zip", &before[s..]);
        }
        if href.starts_with("https://obsproject.com/forum/resources/") && !name.is_empty() && !out.iter().any(|f| f.url == href) {
            out.push(ForumFile { name, url: href });
        }
        pos = end.max(at + 1);
    }
    Ok(out)
}

// ------------------------------------------------------------------ OBS aktualisieren

fn copy_dir(src: &Path, dst: &Path) -> std::io::Result<()> {
    fs::create_dir_all(dst)?;
    for e in fs::read_dir(src)?.flatten() {
        let p = e.path();
        let t = dst.join(e.file_name());
        if p.is_dir() { copy_dir(&p, &t)?; } else { fs::copy(&p, &t)?; }
    }
    Ok(())
}

/// Portables OBS (Windows) auf eine andere Version bringen:
/// alte Programmordner (bin, data, obs-plugins) zur Seite legen, neue Version entpacken,
/// eigene Plugins (keep = Modulnamen) wieder zurückkopieren. Einstellungen (config) bleiben unberührt.
#[tauri::command]
fn obs_update_portable(app: tauri::AppHandle, id: String, url: String, root: String, keep: Vec<String>, fresh: Option<bool>) -> Result<(), String> {
    let fresh = fresh.unwrap_or(false);
    let root = fix_path(&root);
    if !url.starts_with("https://github.com/obsproject/obs-studio/releases/download/") || !url.to_lowercase().ends_with(".zip") {
        return Err("Nur die offizielle OBS-ZIP-Datei von GitHub wird installiert".into());
    }
    let root_p = PathBuf::from(&root);
    if fresh {
        if root_p.join("bin").exists() { return Err(format!("In {root} liegt schon ein OBS – dann bitte „OBS-Ordner wählen“ und dort updaten")); }
        fs::create_dir_all(&root_p).map_err(|e| format!("Ordner kann nicht angelegt werden: {e}"))?;
    } else if !root_p.join("bin").is_dir() {
        return Err(format!("In {root} liegt kein OBS (Ordner bin fehlt)"));
    }
    if obs_running() {
        return Err("OBS läuft noch – bitte OBS erst schließen".into());
    }
    std::thread::spawn(move || {
        let emit = |v: serde_json::Value| { let _ = app.emit("plugin-progress", v); };
        let stamp = std::time::SystemTime::now().duration_since(std::time::UNIX_EPOCH).map(|d| d.as_secs()).unwrap_or(0);
        let old = root_p.join(format!("_bl0kz-alte-Version-{stamp}"));
        let moved = std::cell::RefCell::new(Vec::<String>::new());
        let result = (|| -> Result<usize, String> {
            let client = reqwest::blocking::Client::builder().user_agent("bl0kz").timeout(Duration::from_secs(1800)).build().map_err(|e| e.to_string())?;
            let mut resp = client.get(&url).send().map_err(|e| format!("Download fehlgeschlagen: {e}"))?;
            if !resp.status().is_success() { return Err(format!("Download fehlgeschlagen (HTTP {})", resp.status())); }
            let total = resp.content_length().unwrap_or(0);
            let mut data: Vec<u8> = Vec::with_capacity(total as usize);
            let mut buf = vec![0u8; 256 * 1024];
            let mut last = Instant::now();
            loop {
                let n = resp.read(&mut buf).map_err(|e| format!("Download abgebrochen: {e}"))?;
                if n == 0 { break; }
                data.extend_from_slice(&buf[..n]);
                if last.elapsed() > Duration::from_millis(150) {
                    last = Instant::now();
                    emit(serde_json::json!({ "id": id, "phase": "download", "done": data.len(), "total": total }));
                }
            }
            let mut zip = zip::ZipArchive::new(std::io::Cursor::new(data)).map_err(|e| format!("ZIP-Datei kaputt: {e}"))?;
            if obs_running() { return Err("OBS wurde in der Zwischenzeit gestartet – bitte schließen und nochmal versuchen".into()); }
            // alte Programmordner zur Seite legen
            fs::create_dir_all(&old).map_err(|e| e.to_string())?;
            for d in ["bin", "data", "obs-plugins"] {
                let src = root_p.join(d);
                if src.exists() {
                    fs::rename(&src, old.join(d)).map_err(|e| format!("{d} konnte nicht verschoben werden: {e}"))?;
                    moved.borrow_mut().push(d.to_string());
                }
            }
            // neue Version entpacken (gemeinsamen obersten Ordner weglassen)
            let mut names: Vec<String> = Vec::new();
            for i in 0..zip.len() { names.push(zip.by_index(i).map_err(|e| e.to_string())?.name().replace('\\', "/")); }
            let top = names.iter().find(|n| !n.is_empty()).map(|n| n.split('/').next().unwrap_or("").to_string()).unwrap_or_default();
            let strip = !top.is_empty() && names.iter().all(|n| n.starts_with(&format!("{top}/")) || n == &top) && !names.iter().any(|n| n.starts_with("bin/"));
            let n_all = names.len();
            for i in 0..n_all {
                let mut f = zip.by_index(i).map_err(|e| e.to_string())?;
                let mut name = f.name().replace('\\', "/");
                if strip { name = name.splitn(2, '/').nth(1).unwrap_or("").to_string(); }
                if name.is_empty() || name.split('/').any(|p| p == "..") || name.starts_with("config/") { continue; }
                let dst = root_p.join(&name);
                if f.is_dir() || name.ends_with('/') { fs::create_dir_all(&dst).map_err(|e| e.to_string())?; continue; }
                if let Some(p) = dst.parent() { fs::create_dir_all(p).map_err(|e| e.to_string())?; }
                let mut out = fs::File::create(&dst).map_err(|e| format!("{}: {e}", dst.display()))?;
                std::io::copy(&mut f, &mut out).map_err(|e| e.to_string())?;
                if i % 25 == 0 || i + 1 == n_all { emit(serde_json::json!({ "id": id, "phase": "extract", "done": i + 1, "total": n_all })); }
            }
            // eigene Plugins zurückholen
            for m in &keep {
                let safe: String = m.chars().filter(|c| c.is_ascii_alphanumeric() || *c == '-' || *c == '_' || *c == '.').collect();
                if safe.is_empty() { continue; }
                for ext in ["dll", "pdb"] {
                    let s1 = old.join("obs-plugins/64bit").join(format!("{safe}.{ext}"));
                    let d1 = root_p.join("obs-plugins/64bit").join(format!("{safe}.{ext}"));
                    if s1.is_file() && !d1.exists() {
                        if let Some(p) = d1.parent() { let _ = fs::create_dir_all(p); }
                        let _ = fs::copy(&s1, &d1);
                    }
                }
                let s2 = old.join("data/obs-plugins").join(&safe);
                let d2 = root_p.join("data/obs-plugins").join(&safe);
                if s2.is_dir() && !d2.exists() { let _ = copy_dir(&s2, &d2); }
            }
            if fresh {
                let _ = fs::write(root_p.join("portable_mode.txt"), "");
                let _ = fs::remove_dir(&old);
            }
            Ok(n_all)
        })();
        match result {
            Ok(n) => emit(serde_json::json!({ "id": id, "finished": true, "files": n, "backup": if fresh { String::new() } else { old.to_string_lossy().to_string() }, "fresh": fresh })),
            Err(e) => {
                // zurückrollen, falls schon etwas verschoben wurde
                for d in moved.borrow().iter() {
                    let cur = root_p.join(d);
                    if cur.exists() { let _ = fs::remove_dir_all(&cur); }
                    let _ = fs::rename(old.join(d), &cur);
                }
                emit(serde_json::json!({ "id": id, "error": e }))
            }
        }
    });
    Ok(())
}

/// Installiertes OBS (Windows): offiziellen Installer laden und starten.
#[tauri::command]
fn obs_run_installer(app: tauri::AppHandle, id: String, url: String) -> Result<(), String> {
    if !url.starts_with("https://github.com/obsproject/obs-studio/releases/download/") || !url.to_lowercase().ends_with(".exe") {
        return Err("Nur der offizielle OBS-Installer von GitHub wird gestartet".into());
    }
    if obs_running() {
        return Err("OBS läuft noch – bitte OBS erst schließen".into());
    }
    std::thread::spawn(move || {
        let emit = |v: serde_json::Value| { let _ = app.emit("plugin-progress", v); };
        let result = (|| -> Result<PathBuf, String> {
            let client = reqwest::blocking::Client::builder().user_agent("bl0kz").timeout(Duration::from_secs(1800)).build().map_err(|e| e.to_string())?;
            let mut resp = client.get(&url).send().map_err(|e| format!("Download fehlgeschlagen: {e}"))?;
            if !resp.status().is_success() { return Err(format!("Download fehlgeschlagen (HTTP {})", resp.status())); }
            let total = resp.content_length().unwrap_or(0);
            let dir = std::env::temp_dir().join("bl0kz-obs");
            let _ = fs::remove_dir_all(&dir);
            fs::create_dir_all(&dir).map_err(|e| e.to_string())?;
            let path = dir.join(url.rsplit('/').next().unwrap_or("obs-setup.exe"));
            let mut file = fs::File::create(&path).map_err(|e| e.to_string())?;
            let mut buf = vec![0u8; 256 * 1024];
            let mut done: u64 = 0;
            let mut last = Instant::now();
            loop {
                let n = resp.read(&mut buf).map_err(|e| format!("Download abgebrochen: {e}"))?;
                if n == 0 { break; }
                file.write_all(&buf[..n]).map_err(|e| e.to_string())?;
                done += n as u64;
                if last.elapsed() > Duration::from_millis(150) {
                    last = Instant::now();
                    emit(serde_json::json!({ "id": id, "phase": "download", "done": done, "total": total }));
                }
            }
            file.flush().map_err(|e| e.to_string())?;
            drop(file);
            std::process::Command::new(&path).spawn().map_err(|e| format!("Installer konnte nicht gestartet werden: {e}"))?;
            Ok(path)
        })();
        match result {
            Ok(_) => emit(serde_json::json!({ "id": id, "finished": true, "files": 0, "backup": "", "installer": true })),
            Err(e) => emit(serde_json::json!({ "id": id, "error": e })),
        }
    });
    Ok(())
}

// ------------------------------------------------------------------ Deck im Netzwerk

static NET_RUNNING: AtomicBool = AtomicBool::new(false);
static NET_STOP: AtomicBool = AtomicBool::new(false);
static NET_SEQ: AtomicU64 = AtomicU64::new(1);
fn net_pending() -> &'static Mutex<HashMap<u64, mpsc::Sender<String>>> {
    static P: OnceLock<Mutex<HashMap<u64, mpsc::Sender<String>>>> = OnceLock::new();
    P.get_or_init(|| Mutex::new(HashMap::new()))
}
fn net_key() -> &'static Mutex<String> {
    static K: OnceLock<Mutex<String>> = OnceLock::new();
    K.get_or_init(|| Mutex::new(String::new()))
}
/// Zweiter Schlüssel: nur für Decks, die im bl0kz-Netzwerk geteilt sind (aus dem Netzwerk-Code berechnet)
fn net_key2_v() -> &'static Mutex<String> {
    static K: OnceLock<Mutex<String>> = OnceLock::new();
    K.get_or_init(|| Mutex::new(String::new()))
}
#[tauri::command]
fn net_key2(on: bool) {
    let k = if on { link::link_state()["deckKey"].as_str().unwrap_or("").to_string() } else { String::new() };
    if let Ok(mut m) = net_key2_v().lock() {
        *m = k;
    }
}

/// IP-Adresse dieses PCs im Heimnetz (ohne dass etwas gesendet wird)
fn lan_ip() -> String {
    if let Ok(sock) = std::net::UdpSocket::bind("0.0.0.0:0") {
        if sock.connect("8.8.8.8:80").is_ok() {
            if let Ok(a) = sock.local_addr() {
                return a.ip().to_string();
            }
        }
    }
    "127.0.0.1".into()
}

fn query_param(url: &str, name: &str) -> String {
    let q = url.splitn(2, '?').nth(1).unwrap_or("");
    for part in q.split('&') {
        let mut kv = part.splitn(2, '=');
        if kv.next() == Some(name) {
            let v = kv.next().unwrap_or("");
            return urlencoding_decode(v);
        }
    }
    String::new()
}
fn urlencoding_decode(s: &str) -> String {
    let b = s.as_bytes();
    let mut out = Vec::with_capacity(b.len());
    let mut i = 0;
    while i < b.len() {
        if b[i] == b'%' && i + 2 < b.len() {
            if let Ok(v) = u8::from_str_radix(&s[i + 1..i + 3], 16) {
                out.push(v);
                i += 3;
                continue;
            }
        }
        out.push(if b[i] == b'+' { b' ' } else { b[i] });
        i += 1;
    }
    String::from_utf8_lossy(&out).to_string()
}

fn mime_of(path: &str) -> &'static str {
    let p = path.to_lowercase();
    if p.ends_with(".html") { "text/html; charset=utf-8" }
    else if p.ends_with(".js") { "text/javascript; charset=utf-8" }
    else if p.ends_with(".css") { "text/css; charset=utf-8" }
    else if p.ends_with(".ttf") { "font/ttf" }
    else if p.ends_with(".json") { "application/json" }
    else if p.ends_with(".svg") { "image/svg+xml" }
    else if p.ends_with(".png") { "image/png" }
    else { "application/octet-stream" }
}

fn net_handle(app: &tauri::AppHandle, mut req: tiny_http::Request) {
    let url = req.url().to_string();
    let path = url.splitn(2, '?').next().unwrap_or("/").to_string();
    let header = |k: &str, v: &str| tiny_http::Header::from_bytes(k.as_bytes(), v.as_bytes()).unwrap();
    // Seiten und Dateien (nur was das Deck braucht)
    if !path.starts_with("/api/") {
        let asset = if path == "/" || path == "/deck" || path.starts_with("/deck/") { "deck.html".to_string() } else if path == "/triggerlist" || path == "/eventlog" || path == "/triggerlist/" || path == "/eventlog/" { "dock.html".to_string() } else if path == "/audio" || path == "/audio/" { "audio.html".to_string() } else { path.trim_start_matches('/').to_string() };
        let allowed = asset == "deck.html" || asset == "deck.js" || asset == "dock.html" || asset == "dock.js" || asset == "audio.html" || asset == "audio.js" || asset == "winbar.js" || asset == "runtime/dc.js" || asset == "ui/template.js" || asset.starts_with("fonts/");
        if allowed {
            if let Some(a) = app.asset_resolver().get(asset.clone()) {
                let _ = req.respond(tiny_http::Response::from_data(a.bytes).with_header(header("Content-Type", mime_of(&asset))).with_header(header("Cache-Control", "no-cache")));
                return;
            }
        }
        let _ = req.respond(tiny_http::Response::from_string("Nicht gefunden").with_status_code(404));
        return;
    }
    // API: nur mit dem richtigen Schlüssel
    let key = net_key().lock().map(|k| k.clone()).unwrap_or_default();
    let key2 = net_key2_v().lock().map(|k| k.clone()).unwrap_or_default();
    let given = query_param(&url, "k");
    // Remote-Deck von einem anderen bl0kz: nur geteilte Decks, nur anzeigen und drücken
    let remote = !key2.is_empty() && given == key2;
    if !remote && (key.is_empty() || given != key) {
        let _ = req.respond(tiny_http::Response::from_string("{\"error\":\"Falscher oder fehlender Schlüssel – Adresse neu aus bl0kz kopieren\"}").with_status_code(403).with_header(header("Content-Type", "application/json")));
        return;
    }
    let mut body = String::new();
    let _ = req.as_reader().take(1_000_000).read_to_string(&mut body);
    let id = NET_SEQ.fetch_add(1, Ordering::SeqCst);
    let (tx, rx) = mpsc::channel::<String>();
    if let Ok(mut m) = net_pending().lock() {
        m.insert(id, tx);
    }
    let _ = app.emit("net-req", serde_json::json!({ "id": id, "path": path, "url": url, "body": body, "remote": remote }));
    let reply = rx.recv_timeout(Duration::from_secs(5)).unwrap_or_else(|_| "{\"error\":\"bl0kz antwortet nicht\"}".into());
    if let Ok(mut m) = net_pending().lock() {
        m.remove(&id);
    }
    let _ = req.respond(tiny_http::Response::from_string(reply).with_header(header("Content-Type", "application/json; charset=utf-8")).with_header(header("Cache-Control", "no-store")));
}

/// Antwort der Oberfläche auf eine Netzwerk-Anfrage
#[tauri::command(async)]
fn net_reply(id: u64, body: String) {
    if let Ok(m) = net_pending().lock() {
        if let Some(tx) = m.get(&id) {
            let _ = tx.send(body);
        }
    }
}

/// Deck-Fernbedienung starten. Gibt die Adresse im Heimnetz zurück.
#[tauri::command]
fn net_start(app: tauri::AppHandle, port: u16, key: String) -> Result<String, String> {
    if let Ok(mut k) = net_key().lock() {
        *k = key;
    }
    let ip = lan_ip();
    if NET_RUNNING.load(Ordering::SeqCst) {
        NET_STOP.store(false, Ordering::SeqCst);
        return Ok(format!("{ip}:{port}"));
    }
    let server = tiny_http::Server::http(("0.0.0.0", port)).map_err(|e| format!("Port {port} ist belegt oder gesperrt: {e}"))?;
    let server = Arc::new(server);
    NET_RUNNING.store(true, Ordering::SeqCst);
    NET_STOP.store(false, Ordering::SeqCst);
    std::thread::spawn(move || {
        loop {
            if NET_STOP.load(Ordering::SeqCst) {
                break;
            }
            match server.recv_timeout(Duration::from_millis(500)) {
                Ok(Some(req)) => {
                    let a = app.clone();
                    std::thread::spawn(move || net_handle(&a, req));
                }
                Ok(None) => {}
                Err(_) => break,
            }
        }
        NET_RUNNING.store(false, Ordering::SeqCst);
    });
    Ok(format!("{ip}:{port}"))
}

#[tauri::command]
fn net_stop() {
    NET_STOP.store(true, Ordering::SeqCst);
}

// ------------------------------------------------------------------ Stream Deck: lokale Schnittstelle (nur dieser PC)

static SD_RUNNING: AtomicBool = AtomicBool::new(false);
static SD_STOP: AtomicBool = AtomicBool::new(false);
static SD_PORT: AtomicU16 = AtomicU16::new(0);
fn sd_key() -> &'static Mutex<String> {
    static K: OnceLock<Mutex<String>> = OnceLock::new();
    K.get_or_init(|| Mutex::new(String::new()))
}

/// Kopplungsdatei, in der das Stream-Deck-Plugin Port und Schlüssel findet
fn sd_pair_path() -> Option<PathBuf> {
    if cfg!(windows) {
        std::env::var_os("APPDATA").map(|a| PathBuf::from(a).join("bl0kz").join("streamdeck.json"))
    } else if cfg!(target_os = "macos") {
        std::env::var_os("HOME").map(|h| PathBuf::from(h).join("Library").join("Application Support").join("bl0kz").join("streamdeck.json"))
    } else {
        std::env::var_os("HOME").map(|h| PathBuf::from(h).join(".config").join("bl0kz").join("streamdeck.json"))
    }
}

fn sd_handle(app: &tauri::AppHandle, mut req: tiny_http::Request) {
    let url = req.url().to_string();
    let path = url.splitn(2, '?').next().unwrap_or("/").to_string();
    let header = |k: &str, v: &str| tiny_http::Header::from_bytes(k.as_bytes(), v.as_bytes()).unwrap();
    if !path.starts_with("/api/") {
        let _ = req.respond(tiny_http::Response::from_string("bl0kz – Stream-Deck-Schnittstelle").with_status_code(404));
        return;
    }
    let key = sd_key().lock().map(|k| k.clone()).unwrap_or_default();
    if key.is_empty() || query_param(&url, "k") != key {
        let _ = req.respond(tiny_http::Response::from_string("{\"error\":\"Falscher Schlüssel\"}").with_status_code(403).with_header(header("Content-Type", "application/json")));
        return;
    }
    let mut body = String::new();
    let _ = req.as_reader().take(1_000_000).read_to_string(&mut body);
    let id = NET_SEQ.fetch_add(1, Ordering::SeqCst);
    let (tx, rx) = mpsc::channel::<String>();
    if let Ok(mut m) = net_pending().lock() {
        m.insert(id, tx);
    }
    let _ = app.emit("sd-req", serde_json::json!({ "id": id, "path": path, "url": url, "body": body }));
    let reply = rx.recv_timeout(Duration::from_secs(4)).unwrap_or_else(|_| "{\"error\":\"bl0kz antwortet nicht\"}".into());
    if let Ok(mut m) = net_pending().lock() {
        m.remove(&id);
    }
    let _ = req.respond(tiny_http::Response::from_string(reply).with_header(header("Content-Type", "application/json; charset=utf-8")).with_header(header("Cache-Control", "no-store")));
}

/// Stream-Deck-Schnittstelle starten (nur 127.0.0.1). Gibt den Port zurück und schreibt die Kopplungsdatei.
#[tauri::command]
fn sd_start(app: tauri::AppHandle, port: u16, key: String) -> Result<u16, String> {
    if let Ok(mut k) = sd_key().lock() {
        *k = key.clone();
    }
    let write_pair = |p: u16| {
        if let Some(f) = sd_pair_path() {
            if let Some(d) = f.parent() { let _ = fs::create_dir_all(d); }
            let _ = fs::write(&f, serde_json::json!({ "port": p, "key": key, "app": "bl0kz" }).to_string());
        }
    };
    if SD_RUNNING.load(Ordering::SeqCst) {
        SD_STOP.store(false, Ordering::SeqCst);
        let p = SD_PORT.load(Ordering::SeqCst);
        write_pair(p);
        return Ok(p);
    }
    let mut last = String::new();
    for p in port..port.saturating_add(10) {
        match tiny_http::Server::http(("127.0.0.1", p)) {
            Ok(server) => {
                let server = Arc::new(server);
                SD_RUNNING.store(true, Ordering::SeqCst);
                SD_STOP.store(false, Ordering::SeqCst);
                SD_PORT.store(p, Ordering::SeqCst);
                std::thread::spawn(move || {
                    loop {
                        if SD_STOP.load(Ordering::SeqCst) { break; }
                        match server.recv_timeout(Duration::from_millis(500)) {
                            Ok(Some(req)) => { let a = app.clone(); std::thread::spawn(move || sd_handle(&a, req)); }
                            Ok(None) => {}
                            Err(_) => break,
                        }
                    }
                    SD_RUNNING.store(false, Ordering::SeqCst);
                });
                write_pair(p);
                return Ok(p);
            }
            Err(e) => { last = e.to_string(); }
        }
    }
    Err(format!("Kein freier Port ab {port}: {last}"))
}

#[tauri::command]
fn sd_stop() {
    SD_STOP.store(true, Ordering::SeqCst);
    if let Some(f) = sd_pair_path() { let _ = fs::remove_file(f); }
}

/// Stream-Deck-Plugin aus der App speichern und mit der Stream-Deck-App öffnen (installiert es)
#[tauri::command]
fn sd_plugin_open(base64: String) -> Result<String, String> {
    let f = std::env::temp_dir().join("bl0kz.streamDeckPlugin");
    fs::write(&f, b64_decode(&base64)?).map_err(|e| e.to_string())?;
    let prog = if cfg!(windows) { "explorer" } else if cfg!(target_os = "macos") { "open" } else { return Err("Stream Deck gibt es nur für Windows und macOS".into()); };
    std::process::Command::new(prog).arg(&f).spawn().map_err(|e| format!("Konnte das Plugin nicht öffnen: {e}"))?;
    Ok(f.to_string_lossy().to_string())
}

// ------------------------------------------------------------------ Anmeldung für Extensions (OAuth)

/// Wartet auf die Rückleitung nach einer Anmeldung (z. B. Spotify):
/// http://127.0.0.1:<port>/callback?code=… – gibt den Teil nach dem „?“ zurück.
#[tauri::command]
async fn oauth_wait(port: u16, timeout: u64) -> Result<String, String> {
    if port < 1024 {
        return Err("Ungültiger Port".into());
    }
    let secs = timeout.clamp(10, 600);
    tauri::async_runtime::spawn_blocking(move || {
        let server = tiny_http::Server::http(("127.0.0.1", port))
            .map_err(|e| format!("Port {port} ist belegt: {e}"))?;
        let until = Instant::now() + Duration::from_secs(secs);
        loop {
            let left = until.saturating_duration_since(Instant::now());
            if left.is_zero() {
                return Err("Zeit abgelaufen – keine Anmeldung erhalten".into());
            }
            match server.recv_timeout(left.min(Duration::from_millis(500))) {
                Ok(Some(req)) => {
                    let url = req.url().to_string();
                    if !url.starts_with("/callback") {
                        let _ = req.respond(tiny_http::Response::from_string("").with_status_code(404));
                        continue;
                    }
                    let q = url.splitn(2, '?').nth(1).unwrap_or("").to_string();
                    let ok = !q.contains("error=");
                    let html = format!(
                        "<!doctype html><meta charset=utf-8><title>bl0kz</title><body style=\"font-family:system-ui,sans-serif;background:#0e0a22;color:#ecebff;display:grid;place-items:center;height:100vh;margin:0\"><div style=\"text-align:center\"><h2>{}</h2><p>Du kannst dieses Fenster schließen und zu bl0kz zurückkehren.</p></div>",
                        if ok { "Anmeldung erfolgreich ✓" } else { "Anmeldung abgebrochen" }
                    );
                    let resp = tiny_http::Response::from_string(html).with_header(
                        tiny_http::Header::from_bytes(&b"Content-Type"[..], &b"text/html; charset=utf-8"[..]).unwrap(),
                    );
                    let _ = req.respond(resp);
                    return Ok(q);
                }
                Ok(None) => {}
                Err(e) => return Err(format!("Fehler beim Warten auf die Anmeldung: {e}")),
            }
        }
    })
    .await
    .map_err(|e| e.to_string())?
}

// ------------------------------------------------------------------ OBS-Pakete (ZIP, wahlweise AES-256-verschlüsselt)

#[derive(serde::Deserialize)]
struct PackItem {
    zip: String,
    src: Option<String>,
    text: Option<String>,
    skip: Option<Vec<String>>,
}

fn pack_walk(base: &Path, rel: &str, skip: &[String], out: &mut Vec<(PathBuf, String, u64)>) {
    let dir = if rel.is_empty() { base.to_path_buf() } else { base.join(rel) };
    let rd = match fs::read_dir(&dir) {
        Ok(r) => r,
        Err(_) => return,
    };
    for e in rd.flatten() {
        let name = e.file_name().to_string_lossy().to_string();
        let r = if rel.is_empty() { name.clone() } else { format!("{rel}/{name}") };
        let low = r.to_lowercase();
        if skip.iter().any(|s| low == *s || low.starts_with(&format!("{s}/"))) {
            continue;
        }
        let p = e.path();
        if p.is_dir() {
            pack_walk(base, &r, skip, out);
        } else if let Ok(m) = e.metadata() {
            out.push((p, r, m.len()));
        }
    }
}

/// Größe eines Ordners in Bytes (ohne die Unterpfade in `skip`, relativ mit „/“)
#[tauri::command(async)]
fn dir_size(path: String, skip: Option<Vec<String>>) -> u64 {
    let skip: Vec<String> = skip.unwrap_or_default().iter().map(|s| s.to_lowercase().trim_matches('/').to_string()).collect();
    let mut v = Vec::new();
    pack_walk(Path::new(&fix_path(&path)), "", &skip, &mut v);
    v.iter().map(|x| x.2).sum()
}

/// Paket schreiben. Läuft im Hintergrund, Fortschritt kommt als „plugin-progress“ mit derselben id.
#[tauri::command(async)]
fn pack_create(app: tauri::AppHandle, id: String, out: String, password: Option<String>, items: Vec<PackItem>) -> Result<(), String> {
    let out = fix_path(&out);
    std::thread::spawn(move || {
        let emit = |v: serde_json::Value| {
            let _ = app.emit("plugin-progress", v);
        };
        let result = (|| -> Result<u64, String> {
            // 1) alles einsammeln
            let mut list: Vec<(Option<PathBuf>, Option<String>, String, u64)> = Vec::new();
            for it in &items {
                let zip = it.zip.trim_matches('/').to_string();
                if let Some(t) = &it.text {
                    list.push((None, Some(t.clone()), zip, t.len() as u64));
                } else if let Some(s) = &it.src {
                    let p = PathBuf::from(fix_path(s));
                    if p.is_dir() {
                        let skip: Vec<String> = it.skip.clone().unwrap_or_default().iter().map(|s| s.to_lowercase().trim_matches('/').to_string()).collect();
                        let mut v = Vec::new();
                        pack_walk(&p, "", &skip, &mut v);
                        for (fp, r, sz) in v {
                            list.push((Some(fp), None, format!("{zip}/{r}"), sz));
                        }
                    } else if let Ok(m) = fs::metadata(&p) {
                        list.push((Some(p), None, zip, m.len()));
                    }
                }
            }
            let total: u64 = list.iter().map(|x| x.3).sum();
            emit(serde_json::json!({ "id": id, "phase": "pack", "done": 0, "total": total }));
            // 2) schreiben
            let part = format!("{out}.part");
            if let Some(dir) = Path::new(&out).parent() {
                fs::create_dir_all(dir).map_err(|e| e.to_string())?;
            }
            let f = fs::File::create(&part).map_err(|e| format!("{part}: {e}"))?;
            let mut zw = zip::ZipWriter::new(std::io::BufWriter::new(f));
            let pw = password.clone().unwrap_or_default();
            let mut done: u64 = 0;
            let mut last = Instant::now();
            let mut buf = vec![0u8; 1 << 16];
            for (src, text, name, sz) in &list {
                let low = name.to_lowercase();
                let packed = [".zip", ".7z", ".png", ".jpg", ".jpeg", ".gif", ".webp", ".mp4", ".mkv", ".mov", ".webm", ".mp3", ".ogg", ".m4a", ".flac", ".aac", ".opus"].iter().any(|x| low.ends_with(x));
                let base = zip::write::SimpleFileOptions::default()
                    .compression_method(if packed { zip::CompressionMethod::Stored } else { zip::CompressionMethod::Deflated })
                    .compression_level(if packed { None } else { Some(3) })
                    .large_file(*sz >= 0xF000_0000);
                let opts = if pw.is_empty() { base } else { base.with_aes_encryption(zip::AesMode::Aes256, &pw) };
                zw.start_file(name.as_str(), opts).map_err(|e| format!("{name}: {e}"))?;
                if let Some(t) = text {
                    zw.write_all(t.as_bytes()).map_err(|e| e.to_string())?;
                    done += *sz;
                } else if let Some(p) = src {
                    let mut rf = match fs::File::open(p) {
                        Ok(f) => f,
                        Err(e) => return Err(format!("{}: {e}", p.display())),
                    };
                    loop {
                        let n = rf.read(&mut buf).map_err(|e| format!("{}: {e}", p.display()))?;
                        if n == 0 {
                            break;
                        }
                        zw.write_all(&buf[..n]).map_err(|e| e.to_string())?;
                        done += n as u64;
                        if last.elapsed() > Duration::from_millis(250) {
                            last = Instant::now();
                            emit(serde_json::json!({ "id": id, "phase": "pack", "done": done, "total": total, "file": name }));
                        }
                    }
                }
            }
            let mut w = zw.finish().map_err(|e| e.to_string())?;
            w.flush().map_err(|e| e.to_string())?;
            drop(w);
            let _ = fs::remove_file(&out);
            fs::rename(&part, &out).map_err(|e| e.to_string())?;
            Ok(fs::metadata(&out).map(|m| m.len()).unwrap_or(0))
        })();
        match result {
            Ok(n) => emit(serde_json::json!({ "id": id, "finished": true, "size": n, "path": out })),
            Err(e) => {
                let _ = fs::remove_file(format!("{out}.part"));
                emit(serde_json::json!({ "id": id, "error": e }))
            }
        }
    });
    Ok(())
}

#[derive(serde::Serialize)]
struct PackProbe {
    zip: bool,
    encrypted: bool,
    entries: usize,
    size: u64,
}

/// Ist die Datei ein ZIP-Paket, und ist es verschlüsselt?
#[tauri::command(async)]
fn pack_probe(path: String) -> Result<PackProbe, String> {
    let path = fix_path(&path);
    let size = fs::metadata(&path).map(|m| m.len()).map_err(|e| format!("{path}: {e}"))?;
    let f = fs::File::open(&path).map_err(|e| e.to_string())?;
    let mut a = match zip::ZipArchive::new(std::io::BufReader::new(f)) {
        Ok(a) => a,
        Err(_) => return Ok(PackProbe { zip: false, encrypted: false, entries: 0, size }),
    };
    let mut enc = false;
    for i in 0..a.len() {
        if let Ok(z) = a.by_index_raw(i) {
            if z.encrypted() {
                enc = true;
                break;
            }
        }
    }
    Ok(PackProbe { zip: true, encrypted: enc, entries: a.len(), size })
}

fn pack_err(e: zip::result::ZipError) -> String {
    match e {
        zip::result::ZipError::InvalidPassword => "Falscher Schlüssel".into(),
        zip::result::ZipError::UnsupportedArchive(m) if m.to_lowercase().contains("password") => "Die Datei ist verschlüsselt – bitte den Schlüssel eingeben".into(),
        x => x.to_string(),
    }
}

/// Eine Text-Datei aus dem Paket lesen (z. B. bl0kz.json)
#[tauri::command(async)]
fn pack_read(path: String, password: Option<String>, name: String) -> Result<String, String> {
    let f = fs::File::open(fix_path(&path)).map_err(|e| e.to_string())?;
    let mut a = zip::ZipArchive::new(std::io::BufReader::new(f)).map_err(|e| e.to_string())?;
    let i = a.index_for_name(&name).ok_or_else(|| format!("{name} fehlt im Paket"))?;
    let pw = password.unwrap_or_default();
    let mut z = if pw.is_empty() { a.by_index(i).map_err(pack_err)? } else { a.by_index_decrypt(i, pw.as_bytes()).map_err(pack_err)? };
    let mut s = String::new();
    z.read_to_string(&mut s).map_err(|e| {
        if e.to_string().to_lowercase().contains("password") || e.to_string().to_lowercase().contains("hmac") {
            "Falscher Schlüssel".to_string()
        } else {
            e.to_string()
        }
    })?;
    Ok(s)
}

#[derive(serde::Serialize)]
struct PackEntry {
    name: String,
    size: u64,
}

/// Inhaltsverzeichnis (Namen sind auch bei verschlüsselten Paketen lesbar)
#[tauri::command(async)]
fn pack_list(path: String) -> Result<Vec<PackEntry>, String> {
    let f = fs::File::open(fix_path(&path)).map_err(|e| e.to_string())?;
    let mut a = zip::ZipArchive::new(std::io::BufReader::new(f)).map_err(|e| e.to_string())?;
    let mut v = Vec::new();
    for i in 0..a.len() {
        if let Ok(z) = a.by_index_raw(i) {
            if !z.is_dir() {
                v.push(PackEntry { name: z.name().to_string(), size: z.size() });
            }
        }
    }
    Ok(v)
}

#[derive(serde::Deserialize, Clone)]
struct ExtractRule {
    from: String,
    to: String,
    keep: Option<bool>,
}

/// Teile des Pakets entpacken: jeder Eintrag, der mit `from` beginnt, landet unter `to` (Rest des Pfads bleibt).
/// `keep` = vorhandene Dateien nicht überschreiben. Fortschritt als „plugin-progress“.
#[tauri::command(async)]
fn pack_extract(app: tauri::AppHandle, id: String, path: String, password: Option<String>, rules: Vec<ExtractRule>) -> Result<(), String> {
    let path = fix_path(&path);
    std::thread::spawn(move || {
        let emit = |v: serde_json::Value| {
            let _ = app.emit("plugin-progress", v);
        };
        let result = (|| -> Result<(usize, usize), String> {
            let f = fs::File::open(&path).map_err(|e| e.to_string())?;
            let mut a = zip::ZipArchive::new(std::io::BufReader::new(f)).map_err(|e| e.to_string())?;
            let pw = password.unwrap_or_default();
            // Plan: welche Einträge wohin
            let mut plan: Vec<(usize, PathBuf, bool, u64)> = Vec::new();
            for i in 0..a.len() {
                let (name, size, is_dir) = match a.by_index_raw(i) {
                    Ok(z) => (z.name().to_string(), z.size(), z.is_dir()),
                    Err(_) => continue,
                };
                if is_dir {
                    continue;
                }
                let r = match rules.iter().find(|r| name.starts_with(&r.from)) {
                    Some(r) => r,
                    None => continue,
                };
                let rest = &name[r.from.len()..];
                let mut dest = PathBuf::from(fix_path(&r.to));
                let mut ok = true;
                for part in rest.split('/') {
                    if part.is_empty() || part == "." {
                        continue;
                    }
                    if part == ".." || part.contains(':') {
                        ok = false;
                        break;
                    }
                    dest.push(part);
                }
                if ok && rest.trim_matches('/') != "" {
                    plan.push((i, dest, r.keep.unwrap_or(false), size));
                }
            }
            let total: u64 = plan.iter().map(|x| x.3).sum();
            emit(serde_json::json!({ "id": id, "phase": "extract", "done": 0, "total": total }));
            let mut done: u64 = 0;
            let (mut n, mut kept) = (0usize, 0usize);
            let mut last = Instant::now();
            let mut buf = vec![0u8; 1 << 16];
            for (i, dest, keep, size) in plan {
                if keep && dest.exists() {
                    kept += 1;
                    done += size;
                    continue;
                }
                if let Some(d) = dest.parent() {
                    fs::create_dir_all(d).map_err(|e| format!("{}: {e}", d.display()))?;
                }
                let mut z = if pw.is_empty() { a.by_index(i).map_err(pack_err)? } else { a.by_index_decrypt(i, pw.as_bytes()).map_err(pack_err)? };
                let tmp = dest.with_extension("bl0kz-part");
                let mut out = fs::File::create(&tmp).map_err(|e| format!("{}: {e}", dest.display()))?;
                loop {
                    let k = z.read(&mut buf).map_err(|e| e.to_string())?;
                    if k == 0 {
                        break;
                    }
                    out.write_all(&buf[..k]).map_err(|e| e.to_string())?;
                    done += k as u64;
                    if last.elapsed() > Duration::from_millis(250) {
                        last = Instant::now();
                        emit(serde_json::json!({ "id": id, "phase": "extract", "done": done, "total": total }));
                    }
                }
                drop(out);
                let _ = fs::remove_file(&dest);
                fs::rename(&tmp, &dest).map_err(|e| format!("{}: {e}", dest.display()))?;
                n += 1;
            }
            Ok((n, kept))
        })();
        match result {
            Ok((n, k)) => emit(serde_json::json!({ "id": id, "finished": true, "files": n, "kept": k })),
            Err(e) => emit(serde_json::json!({ "id": id, "error": e })),
        }
    });
    Ok(())
}

#[derive(serde::Serialize)]
struct PlugFile {
    src: String,
    zip: String,
}

#[derive(serde::Serialize)]
struct PlugFiles {
    module: String,
    items: Vec<PlugFile>,
    size: u64,
    layout: String,
}

fn programdata_plugins() -> Option<PathBuf> {
    #[cfg(windows)]
    {
        std::env::var("PROGRAMDATA").ok().map(|p| PathBuf::from(p).join("obs-studio").join("plugins"))
    }
    #[cfg(not(windows))]
    {
        std::env::var("HOME").ok().map(|h| PathBuf::from(h).join(".config").join("obs-studio").join("plugins"))
    }
}

/// Dateien der Plugins finden: alter Aufbau (obs-plugins/64bit + data/obs-plugins) und neuer (ProgramData/obs-studio/plugins)
#[tauri::command(async)]
fn obs_plugin_files(root: String, mods: Vec<String>) -> Vec<PlugFiles> {
    let root = PathBuf::from(fix_path(&root));
    let pd = programdata_plugins();
    let size_of = |p: &Path| -> u64 {
        if p.is_dir() {
            let mut v = Vec::new();
            pack_walk(p, "", &[], &mut v);
            v.iter().map(|x| x.2).sum()
        } else {
            fs::metadata(p).map(|m| m.len()).unwrap_or(0)
        }
    };
    mods.iter()
        .map(|m| {
            let mut items = Vec::new();
            let mut size = 0;
            let mut layout = String::new();
            for ext in ["dll", "pdb", "so"] {
                let p = root.join("obs-plugins").join("64bit").join(format!("{m}.{ext}"));
                if p.is_file() {
                    size += size_of(&p);
                    items.push(PlugFile { src: p.to_string_lossy().to_string(), zip: format!("plugins/{m}/root/obs-plugins/64bit/{m}.{ext}") });
                    layout = "alt".into();
                }
            }
            let d = root.join("data").join("obs-plugins").join(m);
            if d.is_dir() {
                size += size_of(&d);
                items.push(PlugFile { src: d.to_string_lossy().to_string(), zip: format!("plugins/{m}/root/data/obs-plugins/{m}") });
                if layout.is_empty() {
                    layout = "alt".into();
                }
            }
            if let Some(pd) = &pd {
                let p = pd.join(m);
                if p.is_dir() {
                    size += size_of(&p);
                    items.push(PlugFile { src: p.to_string_lossy().to_string(), zip: format!("plugins/{m}/programdata/{m}") });
                    layout = if layout.is_empty() { "neu".into() } else { "beide".into() };
                }
            }
            PlugFiles { module: m.clone(), items, size, layout }
        })
        .collect()
}

// ------------------------------------------------------------------ Schriftarten

#[derive(serde::Serialize)]
struct FontHit {
    face: String,
    files: Vec<String>,
}

fn font_dirs_inner() -> (PathBuf, PathBuf) {
    #[cfg(windows)]
    {
        let win = std::env::var("WINDIR").unwrap_or_else(|_| "C:\\Windows".into());
        let la = std::env::var("LOCALAPPDATA").unwrap_or_default();
        (PathBuf::from(win).join("Fonts"), PathBuf::from(la).join("Microsoft").join("Windows").join("Fonts"))
    }
    #[cfg(not(windows))]
    {
        let home = std::env::var("HOME").unwrap_or_default();
        (PathBuf::from("/usr/share/fonts"), PathBuf::from(home).join(".local").join("share").join("fonts"))
    }
}

/// Ordner für Schriften: [für alle, nur für mich]
#[tauri::command(async)]
fn font_dirs() -> Vec<String> {
    let (a, b) = font_dirs_inner();
    vec![a.to_string_lossy().to_string(), b.to_string_lossy().to_string()]
}

#[cfg(windows)]
fn reg_fonts() -> Vec<(String, String)> {
    use std::os::windows::process::CommandExt;
    const CREATE_NO_WINDOW: u32 = 0x0800_0000;
    let (sys, _) = font_dirs_inner();
    let mut v = Vec::new();
    for key in ["HKLM\\SOFTWARE\\Microsoft\\Windows NT\\CurrentVersion\\Fonts", "HKCU\\Software\\Microsoft\\Windows NT\\CurrentVersion\\Fonts"] {
        let out = match std::process::Command::new("reg").args(["query", key]).creation_flags(CREATE_NO_WINDOW).output() {
            Ok(o) => o,
            Err(_) => continue,
        };
        let txt = String::from_utf8_lossy(&out.stdout).to_string();
        for line in txt.lines() {
            let l = line.trim_end();
            if let Some(i) = l.find("    REG_SZ    ") {
                let name = l[..i].trim().to_string();
                let file = l[i + 14..].trim().to_string();
                if name.is_empty() || file.is_empty() {
                    continue;
                }
                let full = if file.contains(':') || file.starts_with('\\') { file } else { sys.join(&file).to_string_lossy().to_string() };
                v.push((name, full));
            }
        }
    }
    v
}

/// Namen aus der „name“-Tabelle einer Schriftdatei lesen (Familie, voller Name, typografische Familie)
#[cfg_attr(not(windows), allow(dead_code))]
fn font_file_names(p: &Path) -> Vec<String> {
    let mut out = Vec::new();
    let mut f = match fs::File::open(p) {
        Ok(f) => f,
        Err(_) => return out,
    };
    let be16 = |b: &[u8], i: usize| -> usize { ((b[i] as usize) << 8) | b[i + 1] as usize };
    let be32 = |b: &[u8], i: usize| -> u64 { ((b[i] as u64) << 24) | ((b[i + 1] as u64) << 16) | ((b[i + 2] as u64) << 8) | b[i + 3] as u64 };
    let mut hdr = [0u8; 12];
    if f.read_exact(&mut hdr).is_err() {
        return out;
    }
    let mut offs: Vec<u64> = vec![0];
    if &hdr[0..4] == b"ttcf" {
        let n = (be32(&hdr, 8) as usize).min(32);
        let mut b = vec![0u8; n * 4];
        if f.read_exact(&mut b).is_err() {
            return out;
        }
        offs = (0..n).map(|i| be32(&b, i * 4)).collect();
    }
    for off in offs {
        let mut t = [0u8; 12];
        if f.seek(SeekFrom::Start(off)).is_err() || f.read_exact(&mut t).is_err() {
            continue;
        }
        let nt = be16(&t, 4).min(256);
        let mut dir = vec![0u8; nt * 16];
        if f.read_exact(&mut dir).is_err() {
            continue;
        }
        let rec = (0..nt).map(|i| &dir[i * 16..i * 16 + 16]).find(|r| &r[0..4] == b"name");
        let r = match rec {
            Some(r) => r,
            None => continue,
        };
        let (no, nl) = (be32(r, 8), (be32(r, 12) as usize).min(512 * 1024));
        let mut tb = vec![0u8; nl];
        if f.seek(SeekFrom::Start(no)).is_err() || f.read_exact(&mut tb).is_err() || nl < 6 {
            continue;
        }
        let count = be16(&tb, 2);
        let so = be16(&tb, 4);
        for i in 0..count {
            let b = 6 + i * 12;
            if b + 12 > tb.len() {
                break;
            }
            let (plat, nid, len, o) = (be16(&tb, b), be16(&tb, b + 6), be16(&tb, b + 8), be16(&tb, b + 10));
            if !(nid == 1 || nid == 4 || nid == 16) {
                continue;
            }
            let st = so + o;
            if st + len > tb.len() {
                continue;
            }
            let raw = &tb[st..st + len];
            let name = if plat == 0 || plat == 3 {
                let u: Vec<u16> = raw.chunks(2).filter(|c| c.len() == 2).map(|c| ((c[0] as u16) << 8) | c[1] as u16).collect();
                String::from_utf16_lossy(&u)
            } else {
                raw.iter().map(|&c| c as char).collect()
            };
            let n = name.trim().to_lowercase();
            if !n.is_empty() && !out.contains(&n) {
                out.push(n);
            }
        }
    }
    out
}

#[cfg_attr(not(windows), allow(dead_code))]
fn font_index() -> Vec<(String, Vec<String>)> {
    let (sys, user) = font_dirs_inner();
    let mut v = Vec::new();
    for d in [sys, user] {
        let mut files = Vec::new();
        pack_walk(&d, "", &[], &mut files);
        for (p, _, _) in files {
            let low = p.to_string_lossy().to_lowercase();
            if [".ttf", ".otf", ".ttc", ".otc"].iter().any(|x| low.ends_with(x)) {
                let names = font_file_names(&p);
                if !names.is_empty() {
                    v.push((p.to_string_lossy().to_string(), names));
                }
            }
        }
    }
    v
}

#[cfg_attr(not(windows), allow(dead_code))]
fn font_match_index(idx: &[(String, Vec<String>)], face: &str) -> Vec<String> {
    let want = face.trim().to_lowercase();
    let exact: Vec<String> = idx.iter().filter(|(_, n)| n.iter().any(|x| *x == want)).map(|(p, _)| p.clone()).collect();
    if !exact.is_empty() {
        return exact;
    }
    let pre = format!("{want} ");
    idx.iter().filter(|(_, n)| n.iter().any(|x| x.starts_with(&pre))).map(|(p, _)| p.clone()).collect()
}

/// Zu Schriftnamen (wie in OBS-Textquellen) die Dateien finden
#[tauri::command(async)]
fn font_find(faces: Vec<String>) -> Vec<FontHit> {
    #[cfg(windows)]
    {
        let reg = reg_fonts();
        let idx = font_index();
        faces
            .iter()
            .map(|f| {
                let want = f.trim().to_lowercase();
                let mut files: Vec<String> = Vec::new();
                for (name, file) in &reg {
                    let clean = name.split('(').next().unwrap_or("").trim().to_lowercase();
                    let hit = clean.split(" & ").any(|fam| {
                        let fam = fam.trim();
                        fam == want || (fam.starts_with(&want) && fam[want.len()..].starts_with(' ') && {
                            let rest = fam[want.len()..].trim();
                            rest.split(' ').all(|w| ["bold", "italic", "light", "medium", "semibold", "black", "thin", "regular", "oblique", "condensed", "extrabold", "extralight", "heavy", "demibold"].contains(&w))
                        })
                    });
                    if hit && Path::new(file).is_file() && !files.contains(file) {
                        files.push(file.clone());
                    }
                }
                for p in font_match_index(&idx, f) {
                    if !files.iter().any(|x| x.eq_ignore_ascii_case(&p)) {
                        files.push(p);
                    }
                }
                FontHit { face: f.clone(), files }
            })
            .collect()
    }
    #[cfg(not(windows))]
    {
        let out = std::process::Command::new("fc-list").args([":", "family", "file"]).output().ok();
        let txt = out.map(|o| String::from_utf8_lossy(&o.stdout).to_string()).unwrap_or_default();
        faces
            .iter()
            .map(|f| {
                let want = f.trim().to_lowercase();
                let files: Vec<String> = txt
                    .lines()
                    .filter_map(|l| {
                        let (file, fam) = l.split_once(": ")?;
                        if fam.to_lowercase().split(',').any(|x| x.trim() == want) { Some(file.to_string()) } else { None }
                    })
                    .collect();
                FontHit { face: f.clone(), files }
            })
            .collect()
    }
}

/// Schriften für den eigenen Benutzer installieren (ohne Admin). Vorhandene werden nicht überschrieben.
/// Gibt die Namen der wirklich neu installierten Dateien zurück.
#[tauri::command]
fn font_install(files: Vec<String>) -> Result<Vec<String>, String> {
    let (sys, user) = font_dirs_inner();
    fs::create_dir_all(&user).map_err(|e| e.to_string())?;
    let mut done = Vec::new();
    for f in files {
        let src = PathBuf::from(fix_path(&f));
        let name = match src.file_name() {
            Some(n) => n.to_string_lossy().to_string(),
            None => continue,
        };
        if sys.join(&name).exists() || user.join(&name).exists() || !src.is_file() {
            continue;
        }
        let dst = user.join(&name);
        fs::copy(&src, &dst).map_err(|e| format!("{name}: {e}"))?;
        #[cfg(windows)]
        {
            use std::os::windows::process::CommandExt;
            const CREATE_NO_WINDOW: u32 = 0x0800_0000;
            let stem = src.file_stem().map(|s| s.to_string_lossy().to_string()).unwrap_or_else(|| name.clone());
            let kind = if name.to_lowercase().ends_with(".otf") { "OpenType" } else { "TrueType" };
            let _ = std::process::Command::new("reg")
                .args(["add", "HKCU\\Software\\Microsoft\\Windows NT\\CurrentVersion\\Fonts", "/v", &format!("{stem} ({kind})"), "/t", "REG_SZ", "/d", &dst.to_string_lossy(), "/f"])
                .creation_flags(CREATE_NO_WINDOW)
                .output();
        }
        done.push(name);
    }
    #[cfg(not(windows))]
    {
        if !done.is_empty() {
            let _ = std::process::Command::new("fc-cache").arg("-f").output();
        }
    }
    Ok(done)
}

// ------------------------------------------------------------------ Pakete (Deck + OBS-Szenen + Dateien)

/// Größe von Dateien (None = gibt es nicht, -1 = Ordner)
#[tauri::command(async)]
fn fs_stat(paths: Vec<String>) -> Vec<Option<i64>> {
    paths
        .iter()
        .map(|p| {
            let p = fix_path(p);
            match fs::metadata(&p) {
                Ok(m) if m.is_dir() => Some(-1),
                Ok(m) => Some(m.len() as i64),
                Err(_) => None,
            }
        })
        .collect()
}

fn b64_decode(s: &str) -> Result<Vec<u8>, String> {
    let mut t = [255u8; 256];
    for (i, c) in b"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/".iter().enumerate() {
        t[*c as usize] = i as u8;
    }
    let mut out = Vec::with_capacity(s.len() * 3 / 4);
    let (mut buf, mut bits) = (0u32, 0u32);
    for c in s.bytes() {
        if c == b'=' || c == b'\n' || c == b'\r' || c == b' ' {
            continue;
        }
        let v = t[c as usize];
        if v == 255 {
            return Err("Ungültige Daten in der Datei".into());
        }
        buf = (buf << 6) | v as u32;
        bits += 6;
        if bits >= 8 {
            bits -= 8;
            out.push((buf >> bits) as u8);
            buf &= (1 << bits) - 1;
        }
    }
    Ok(out)
}

/// Datei aus einem Paket in den Ordner „Importe“ neben bl0kz schreiben.
/// `rel` ist ein Pfad innerhalb von „Importe“ (ohne „..“). Gibt den vollen Pfad zurück.
#[tauri::command(async)]
fn import_write(app: tauri::AppHandle, rel: String, data: String) -> Result<String, String> {
    let root = app_paths_inner(&app)?.root.join("Importe");
    let mut p = root.clone();
    for part in rel.split(|c| c == '/' || c == '\\') {
        if part.is_empty() || part == "." {
            continue;
        }
        if part == ".." || part.contains(':') {
            return Err("Ungültiger Pfad im Paket".into());
        }
        p.push(part);
    }
    if p == root {
        return Err("Ungültiger Pfad im Paket".into());
    }
    if let Some(dir) = p.parent() {
        fs::create_dir_all(dir).map_err(|e| e.to_string())?;
    }
    let bytes = b64_decode(&data)?;
    fs::write(&p, bytes).map_err(|e| format!("{}: {e}", p.display()))?;
    Ok(p.to_string_lossy().to_string())
}

// ------------------------------------------------------------------ Lokale Verbindungen für Extensions

#[derive(serde::Serialize)]
struct LocalHttpRes {
    status: u16,
    body: String,
}

/// HTTP-Anfrage an ein Programm auf diesem PC (nur 127.0.0.1 / localhost, nur http).
/// Läuft über Rust, weil solche Programme dem Browser-Teil oft keinen Zugriff erlauben (CORS).
/// Welche Extension welchen Port nutzen darf, prüft die Oberfläche vorher.
#[tauri::command]
async fn local_http(
    url: String,
    method: Option<String>,
    headers: Option<HashMap<String, String>>,
    body: Option<String>,
    timeout: Option<u64>,
) -> Result<LocalHttpRes, String> {
    let u = reqwest::Url::parse(&url).map_err(|_| "Ungültige Adresse".to_string())?;
    if u.scheme() != "http" {
        return Err("Nur http-Adressen auf diesem PC".into());
    }
    let h = u.host_str().unwrap_or("").trim_matches(|c| c == '[' || c == ']').to_ascii_lowercase();
    let host_ok = h == "localhost" || h.parse::<std::net::IpAddr>().map(|ip| ip.is_loopback()).unwrap_or(false);
    if !host_ok {
        return Err("Nur Programme auf diesem PC (127.0.0.1) sind erlaubt".into());
    }
    let secs = timeout.unwrap_or(15).clamp(1, 120);
    let m = method.unwrap_or_else(|| "GET".into()).to_uppercase();
    tauri::async_runtime::spawn_blocking(move || {
        let client = reqwest::blocking::Client::builder()
            .user_agent("bl0kz")
            .no_proxy()
            .timeout(Duration::from_secs(secs))
            .build()
            .map_err(|e| e.to_string())?;
        let meth = reqwest::Method::from_bytes(m.as_bytes()).map_err(|_| "Ungültige Methode".to_string())?;
        let mut req = client.request(meth, u);
        for (k, v) in headers.unwrap_or_default() {
            req = req.header(k, v);
        }
        if let Some(b) = body {
            req = req.body(b);
        }
        let r = req.send().map_err(|e| {
            if e.is_connect() {
                "Keine Verbindung – läuft das Programm und ist die Schnittstelle eingeschaltet?".to_string()
            } else if e.is_timeout() {
                "Zeit abgelaufen – keine Antwort vom Programm".to_string()
            } else {
                e.to_string()
            }
        })?;
        let status = r.status().as_u16();
        let text = r.text().unwrap_or_default();
        Ok(LocalHttpRes { status, body: text })
    })
    .await
    .map_err(|e| e.to_string())?
}

/// HTTP-Anfrage ins Internet für den Block „HTTP Request“.
/// Läuft über Rust, weil der Browser-Teil viele Adressen (CORS) und Methoden (CONNECT, TRACE) sperrt.
#[tauri::command]
async fn web_http(
    url: String,
    method: Option<String>,
    headers: Option<HashMap<String, String>>,
    body: Option<String>,
    timeout: Option<u64>,
) -> Result<LocalHttpRes, String> {
    let u = reqwest::Url::parse(&url).map_err(|_| "Ungültige Adresse".to_string())?;
    if u.scheme() != "http" && u.scheme() != "https" {
        return Err("URL muss mit http:// oder https:// beginnen".into());
    }
    let secs = timeout.unwrap_or(30).clamp(1, 300);
    let m = method.unwrap_or_else(|| "GET".into()).to_uppercase();
    tauri::async_runtime::spawn_blocking(move || {
        let client = reqwest::blocking::Client::builder()
            .user_agent("bl0kz")
            .timeout(Duration::from_secs(secs))
            .build()
            .map_err(|e| e.to_string())?;
        let meth = reqwest::Method::from_bytes(m.as_bytes()).map_err(|_| "Ungültige Methode".to_string())?;
        let mut req = client.request(meth, u);
        for (k, v) in headers.unwrap_or_default() {
            req = req.header(k, v);
        }
        if let Some(b) = body {
            req = req.body(b);
        }
        // Fehlertexte ohne Adresse: darin können Schlüssel stehen
        let r = req.send().map_err(|e| {
            if e.is_timeout() {
                "Zeit abgelaufen – keine Antwort".to_string()
            } else if e.is_connect() {
                "Keine Verbindung zur Adresse".to_string()
            } else {
                e.without_url().to_string()
            }
        })?;
        let status = r.status().as_u16();
        let text = r.text().unwrap_or_default();
        Ok(LocalHttpRes { status, body: text })
    })
    .await
    .map_err(|e| e.to_string())?
}

// ------------------------------------------------------------------ Start


// ---- Fenstergröße und -position merken (Datei „fenster.json“ im Daten-Ordner)
fn win_file(app: &tauri::AppHandle) -> Option<PathBuf> {
    data_dir(app).ok().map(|d| d.join("fenster.json"))
}
static WIN_LAST: AtomicU64 = AtomicU64::new(0);
static WIN_READY: AtomicBool = AtomicBool::new(false);
fn win_save(window: &tauri::Window, force: bool) {
    if !WIN_READY.load(Ordering::SeqCst) {
        return;
    }
    if window.is_minimized().unwrap_or(false) {
        return;
    }
    let now = std::time::SystemTime::now().duration_since(std::time::UNIX_EPOCH).map(|d| d.as_millis() as u64).unwrap_or(0);
    if !force && now.saturating_sub(WIN_LAST.load(Ordering::Relaxed)) < 600 {
        return;
    }
    WIN_LAST.store(now, Ordering::Relaxed);
    let Some(f) = win_file(window.app_handle()) else { return };
    let mut v: serde_json::Value = std::fs::read_to_string(&f).ok().and_then(|t| serde_json::from_str(&t).ok()).unwrap_or(serde_json::json!({}));
    let max = window.is_maximized().unwrap_or(false);
    v["max"] = serde_json::json!(max);
    if !max {
        if let (Ok(p), Ok(sz)) = (window.outer_position(), window.inner_size()) {
            v["x"] = serde_json::json!(p.x);
            v["y"] = serde_json::json!(p.y);
            v["w"] = serde_json::json!(sz.width);
            v["h"] = serde_json::json!(sz.height);
        }
    }
    let _ = std::fs::write(&f, v.to_string());
}
fn win_restore(app: &tauri::AppHandle) {
    WIN_READY.store(true, Ordering::SeqCst);
    let Some(f) = win_file(app) else { return };
    let Some(v) = std::fs::read_to_string(&f).ok().and_then(|t| serde_json::from_str::<serde_json::Value>(&t).ok()) else { return };
    let Some(w) = app.get_webview_window("main") else { return };
    if let (Some(ww), Some(hh)) = (v["w"].as_u64(), v["h"].as_u64()) {
        if ww >= 600 && hh >= 400 && ww < 20000 && hh < 20000 {
            let _ = w.set_size(tauri::PhysicalSize::new(ww as u32, hh as u32));
            if let (Some(x), Some(y)) = (v["x"].as_i64(), v["y"].as_i64()) {
                if x > -3000 && y > -3000 && x < 20000 && y < 20000 {
                    let _ = w.set_position(tauri::PhysicalPosition::new(x as i32, y as i32));
                }
            }
        }
    }
    if v["max"].as_bool().unwrap_or(false) {
        let _ = w.maximize();
    }
}


#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    // WebView2: im Hintergrund nicht drosseln (Trigger und Timer laufen sonst verzögert, wenn OBS
    // oder ein Spiel das Fenster verdeckt). Grafikbeschleunigung je nach Einstellung (gpu.txt).
    #[cfg(windows)]
    if std::env::var_os("WEBVIEW2_ADDITIONAL_BROWSER_ARGUMENTS").is_none() {
        let mut args = String::from(
            "--disable-features=msWebOOUI,msPdfOOUI,msSmartScreenProtection,CalculateNativeWinOcclusion \
             --disable-background-timer-throttling --disable-renderer-backgrounding \
             --disable-backgrounding-occluded-windows",
        );
        match gpu_mode_read().as_str() {
            "off" => args.push_str(" --disable-gpu --disable-gpu-compositing"),
            "force" => args.push_str(" --ignore-gpu-blocklist --enable-gpu-rasterization --enable-zero-copy"),
            _ => args.push_str(" --enable-gpu-rasterization"),
        }
        std::env::set_var("WEBVIEW2_ADDITIONAL_BROWSER_ARGUMENTS", args);
    }
    tauri::Builder::default()
        .plugin(tauri_plugin_opener::init())
        .plugin(tauri_plugin_dialog::init())
        .plugin(tauri_plugin_clipboard_manager::init())
        .plugin(
            tauri_plugin_global_shortcut::Builder::new()
                .with_handler(|app, shortcut, event| {
                    if event.state() == tauri_plugin_global_shortcut::ShortcutState::Pressed {
                        sys::hotkey_fired(app, shortcut.id());
                    }
                })
                .build(),
        )
        .setup(|app| {
            link::init(app.handle());
            snd::init(app.handle());
            win_restore(app.handle());
            // Sicherheitsnetz: falls die Oberfläche nicht „fertig“ meldet, nach 40 s trotzdem öffnen
            {
                let h = app.handle().clone();
                std::thread::spawn(move || {
                    std::thread::sleep(Duration::from_secs(40));
                    finish_start(&h, true);
                });
            }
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
                    if !ask_quit(app) && !save_first(app) {
                        QUITTING.store(true, Ordering::SeqCst);
                        app.exit(0);
                    }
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
                WindowEvent::Resized(_) | WindowEvent::Moved(_) => win_save(window, false),
                WindowEvent::CloseRequested { api, .. } => {
                    win_save(window, true);
                    if CLOSE_TO_TRAY.load(Ordering::SeqCst) && !QUITTING.load(Ordering::SeqCst) {
                        api.prevent_close();
                        let _ = window.hide();
                    } else if QUIT_GUARD.load(Ordering::SeqCst) && !QUITTING.load(Ordering::SeqCst) {
                        api.prevent_close();
                        let _ = window.app_handle().emit("quit-ask", ());
                    } else if save_first(window.app_handle()) {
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
            autostart_set,
            started_by_autostart,
            udp_send,
            perf_delete,
            quit_guard,
            app_quit,
            save_guard,
            wavelink::wl_detect,
            wavelink::wl_connect,
            wavelink::wl_send,
            wavelink::wl_close,
            wavelink::wl_launch,
            sys::ufile_read,
            sys::ufile_write,
            sys::ufile_delete,
            sys::ufile_move,
            sys::ufile_mkdir,
            sys::ufile_newest,
            sys::ufile_copy,
            sys::ufile_open_folder,
            sys::ufile_download,
            sys::watch_scan,
            sys::sys_exec,
            sys::sys_cmd,
            sys::proc_list,
            sys::proc_running,
            sys::proc_kill,
            sys::win_find,
            sys::win_action,
            sys::win_place,
            sys::win_active,
            sys::kb_send,
            sys::kb_state,
            sys::mouse_move,
            sys::mouse_click,
            sys::sys_volume,
            sys::sys_app_volume,
            sys::hook_start,
            sys::hook_stop,
            sys::lan_addr,
            sys::hotkeys_set,
            sd_start,
            sd_stop,
            sd_plugin_open,
            ext_file_write,
            import_file_write,
            export_file_write,
            ffmpeg_path,
            app_ready,
            win_nudge,
            win_drag,
            whisper_get,
            reveal_file,
            tw_gql,
            ffmpeg_job,
            ffmpeg_stop,
            tw_web_login,
            tw_web_close,
            tw_web_token,
            tw_web_logout,
            ccplay::cc_serve,
            ccplay::cc_view,
            ffmpeg_get,
            ffmpeg_run,
            local_http,
            web_http,
            fs_stat,
            import_write,
            dir_size,
            pack_create,
            pack_probe,
            pack_read,
            pack_list,
            pack_extract,
            obs_plugin_files,
            font_dirs,
            font_find,
            font_install,
            app_build,
            load_state,
            save_state,
            data_path,
            fs_list,
            fs_read,
            fs_read_text,
            gpu_mode_get,
            gpu_mode_set,
            app_restart,
            log_append,
            fs_exists,
            env_appdata,
            set_close_to_tray,
            update_download,
            update_install,
            webview::webview_update,
            webview::webview_restart,
            obs_running,
            plugin_install,
            fs_write_text,
            obs_install_zip,
            net_reply,
            net_start,
            net_stop,
            forum_files,
            os_info,
            obs_config_dirs,
            obs_update_portable,
            obs_run_installer,
            app_paths,
            open_folder,
            backup_write,
            backup_list,
            oauth_wait,
            link::link_state,
            pad::pad_start,
            pad::pad_input,
            pad::pad_melde,
            pad::pad_gyro,
            pad::pad_wii,
            pad::pad_cfg,
            pad::pad_spieler,
            pad::pad_spieler_merk,
            pad::pad_show,
            pad::pad_logo,
            pad::pad_stand,
            pad::pad_models,
            pad::pad_model_save,
            pad::pad_model_delete,
            link::link_power,
            link::link_name,
            link::link_code,
            link::link_manual,
            link::link_share,
            link::link_devices,
            link::link_block,
            link::link_vol,
            link::link_fetch, link::link_game,
            link::link_forget,
            snd::snd_play,
            snd::snd_set,
            snd::snd_stop,
            net_key2
        ])
        .build(tauri::generate_context!())
        .expect("bl0kz konnte nicht gestartet werden")
        .run(|_app, ev| {
            if let tauri::RunEvent::Exit = ev {
                link::stop_all();
                snd::snd_stop("all".to_string());
            }
        });
}
