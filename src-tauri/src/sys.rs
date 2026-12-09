// Echte System-Funktionen für Blöcke und Trigger (seit Build 42):
// Dateien neben bl0kz.exe, Programme, Kommandozeile, Downloads, Fenster, Prozesse,
// Tastatur, Maus, Windows-Lautstärke, Webhooks, Datei-Beobachtung.
use std::fs;
use std::io::{Read, Write};
use std::path::PathBuf;
use std::sync::atomic::{AtomicBool, AtomicU16, Ordering};
use std::sync::{mpsc, Arc, Mutex, OnceLock};
use std::time::{Duration, Instant};

use tauri::Emitter;

fn clean(p: &str) -> String {
    p.trim().trim_matches('"').trim().to_string()
}

/// Pfad aus einem Block: ohne Ordner-Angabe liegt die Datei neben bl0kz.exe
/// (bzw. im Benutzerordner, wenn der Programmordner schreibgeschützt ist).
pub fn user_path(app: &tauri::AppHandle, p: &str) -> Result<PathBuf, String> {
    let c = crate::fix_path(&clean(p));
    if c.is_empty() {
        return Err("Kein Dateiname angegeben".into());
    }
    let pb = PathBuf::from(&c);
    if pb.is_absolute() || c.starts_with("\\\\") || c.starts_with('/') {
        return Ok(pb);
    }
    let rel = c.trim_start_matches("./").trim_start_matches(".\\").to_string();
    Ok(crate::app_root(app)?.join(rel))
}

fn decode_text(b: &[u8]) -> String {
    if b.len() >= 2 && b[0] == 0xFF && b[1] == 0xFE {
        let u: Vec<u16> = b[2..].chunks(2).map(|c| u16::from_le_bytes([c[0], *c.get(1).unwrap_or(&0)])).collect();
        return String::from_utf16_lossy(&u);
    }
    if b.len() >= 2 && b[0] == 0xFE && b[1] == 0xFF {
        let u: Vec<u16> = b[2..].chunks(2).map(|c| u16::from_be_bytes([c[0], *c.get(1).unwrap_or(&0)])).collect();
        return String::from_utf16_lossy(&u);
    }
    let b = if b.starts_with(&[0xEF, 0xBB, 0xBF]) { &b[3..] } else { b };
    String::from_utf8_lossy(b).to_string()
}

#[derive(serde::Serialize)]
pub struct UFile {
    path: String,
    exists: bool,
    dir: bool,
    text: Option<String>,
}

/// Textdatei lesen (fehlt sie, ist exists = false)
#[tauri::command(async)]
pub fn ufile_read(app: tauri::AppHandle, path: String, stat: Option<bool>) -> Result<UFile, String> {
    let p = user_path(&app, &path)?;
    let full = p.to_string_lossy().to_string();
    if p.is_dir() {
        return Ok(UFile { path: full, exists: true, dir: true, text: None });
    }
    if stat.unwrap_or(false) {
        return Ok(UFile { path: full, exists: p.is_file(), dir: false, text: None });
    }
    match fs::read(&p) {
        Ok(b) => Ok(UFile { path: full, exists: true, dir: false, text: Some(decode_text(&b)) }),
        Err(e) if e.kind() == std::io::ErrorKind::NotFound => Ok(UFile { path: full, exists: false, dir: false, text: None }),
        Err(e) => Err(format!("{full}: {e}")),
    }
}

/// Textdatei schreiben oder Text anhängen. Gibt den vollen Pfad zurück.
#[tauri::command(async)]
pub fn ufile_write(app: tauri::AppHandle, path: String, text: String, append: Option<bool>) -> Result<String, String> {
    let p = user_path(&app, &path)?;
    let full = p.to_string_lossy().to_string();
    if let Some(d) = p.parent() {
        fs::create_dir_all(d).map_err(|e| format!("{}: {e}", d.display()))?;
    }
    let res = if append.unwrap_or(false) {
        fs::OpenOptions::new().create(true).append(true).open(&p).and_then(|mut f| f.write_all(text.as_bytes()))
    } else {
        fs::write(&p, text.as_bytes())
    };
    res.map_err(|e| {
        if e.kind() == std::io::ErrorKind::PermissionDenied { format!("Keine Schreibrechte für {full}") } else { format!("{full}: {e}") }
    })?;
    Ok(full)
}

/// Datei in 8-MB-Stücken kopieren (die Zieldatei wächst Stück für Stück – so lässt sich der Fortschritt messen)
fn copy_chunked(a: &std::path::Path, b: &std::path::Path) -> std::io::Result<()> {
    use std::io::{Read, Write};
    let mut r = fs::File::open(a)?;
    let mut w = fs::File::create(b)?;
    let mut buf = vec![0u8; 8 * 1024 * 1024];
    loop {
        let n = r.read(&mut buf)?;
        if n == 0 { break; }
        w.write_all(&buf[..n])?;
    }
    w.flush()?;
    Ok(())
}

/// Datei verschieben/umbenennen (gleiches Laufwerk: sofort; sonst kopieren + löschen). Gibt den Zielpfad zurück; vorhandene Ziele bekommen „ (2)“ usw.
#[tauri::command]
pub async fn ufile_move(app: tauri::AppHandle, from: String, to: String) -> Result<String, String> {
    let a = user_path(&app, &from)?;
    let mut b = user_path(&app, &to)?;
    if !a.is_file() {
        return Err(format!("Datei „{}“ nicht gefunden", a.display()));
    }
    if b.is_dir() {
        if let Some(n) = a.file_name() { b = b.join(n); }
    }
    if b.exists() {
        if let (Ok(ca), Ok(cb)) = (fs::canonicalize(&a), fs::canonicalize(&b)) {
            if ca == cb { return Ok(b.to_string_lossy().to_string()); }
        }
    }
    if let Some(d) = b.parent() {
        fs::create_dir_all(d).map_err(|e| format!("{}: {e}", d.display()))?;
    }
    if b.exists() {
        let stem = b.file_stem().map(|x| x.to_string_lossy().to_string()).unwrap_or_default();
        let ext = b.extension().map(|x| format!(".{}", x.to_string_lossy())).unwrap_or_default();
        let dir = b.parent().map(|x| x.to_path_buf()).unwrap_or_default();
        let mut n = 2;
        loop {
            let c = dir.join(format!("{stem} ({n}){ext}"));
            if !c.exists() { b = c; break; }
            n += 1;
        }
    }
    let (a2, b2) = (a.clone(), b.clone());
    tauri::async_runtime::spawn_blocking(move || -> Result<(), String> {
        if fs::rename(&a2, &b2).is_ok() { return Ok(()); }
        copy_chunked(&a2, &b2).map_err(|e| format!("{}: {e}", b2.display()))?;
        fs::remove_file(&a2).map_err(|e| format!("{}: {e}", a2.display()))?;
        Ok(())
    }).await.map_err(|e| e.to_string())??;
    Ok(b.to_string_lossy().to_string())
}

/// Ordner anlegen (auch verschachtelt)
#[tauri::command(async)]
pub fn ufile_mkdir(app: tauri::AppHandle, path: String) -> Result<String, String> {
    let p = user_path(&app, &path)?;
    fs::create_dir_all(&p).map_err(|e| format!("{}: {e}", p.display()))?;
    Ok(p.to_string_lossy().to_string())
}

/// Neueste Datei in einem Ordner (ohne Unterordner), die nach `since_ms` (Unix-Zeit in ms) geändert wurde – optional nur bestimmte Endungen
#[tauri::command(async)]
pub fn ufile_newest(app: tauri::AppHandle, dir: String, since_ms: f64, exts: Option<Vec<String>>) -> Result<String, String> {
    let d = user_path(&app, &dir)?;
    let ex: Vec<String> = exts.unwrap_or_default().into_iter().map(|x| x.trim_start_matches('.').to_lowercase()).collect();
    let mut best: Option<(u128, PathBuf)> = None;
    if let Ok(rd) = fs::read_dir(&d) {
        for e in rd.flatten() {
            let p = e.path();
            if !p.is_file() { continue; }
            if !ex.is_empty() {
                let x = p.extension().map(|x| x.to_string_lossy().to_lowercase()).unwrap_or_default();
                if !ex.contains(&x) { continue; }
            }
            let m = e.metadata().ok().and_then(|m| m.modified().ok()).and_then(|t| t.duration_since(std::time::UNIX_EPOCH).ok()).map(|t| t.as_millis()).unwrap_or(0);
            if (m as f64) < since_ms { continue; }
            if best.as_ref().map(|b| m > b.0).unwrap_or(true) { best = Some((m, p)); }
        }
    }
    Ok(best.map(|b| b.1.to_string_lossy().to_string()).unwrap_or_default())
}

/// Datei löschen (false, wenn es sie nicht gab)
#[tauri::command(async)]
pub fn ufile_delete(app: tauri::AppHandle, path: String) -> Result<bool, String> {
    let p = user_path(&app, &path)?;
    if !p.is_file() {
        return Ok(false);
    }
    fs::remove_file(&p).map_err(|e| format!("{}: {e}", p.display()))?;
    Ok(true)
}

/// Datei kopieren. Ist das Ziel ein Ordner, behält die Datei ihren Namen. false = Ziel gab es schon.
#[tauri::command(async)]
pub fn ufile_copy(app: tauri::AppHandle, from: String, to: String, overwrite: Option<bool>) -> Result<bool, String> {
    let a = user_path(&app, &from)?;
    let mut b = user_path(&app, &to)?;
    if !a.is_file() {
        return Err(format!("Datei „{}“ nicht gefunden", a.display()));
    }
    if b.is_dir() {
        if let Some(n) = a.file_name() { b = b.join(n); }
    }
    if b.exists() && !overwrite.unwrap_or(false) {
        return Ok(false);
    }
    if let Some(d) = b.parent() {
        fs::create_dir_all(d).map_err(|e| format!("{}: {e}", d.display()))?;
    }
    copy_chunked(&a, &b).map_err(|e| format!("{} → {}: {e}", a.display(), b.display()))?;
    Ok(true)
}

/// Ordner im Explorer öffnen (ohne Angabe: Ordner von bl0kz)
#[tauri::command]
pub fn ufile_open_folder(app: tauri::AppHandle, path: String) -> Result<String, String> {
    let p = if clean(&path).is_empty() { crate::app_root(&app)? } else { user_path(&app, &path)? };
    let target = if p.is_file() { p.parent().map(|x| x.to_path_buf()).unwrap_or(p.clone()) } else { p.clone() };
    if !target.exists() {
        return Err(format!("Ordner „{}“ gibt es nicht", target.display()));
    }
    let prog = if cfg!(windows) { "explorer" } else if cfg!(target_os = "macos") { "open" } else { "xdg-open" };
    std::process::Command::new(prog).arg(&target).spawn().map_err(|e| format!("Ordner konnte nicht geöffnet werden: {e}"))?;
    Ok(target.to_string_lossy().to_string())
}

/// Datei aus dem Internet laden. Ohne Speicherort: Ordner „Downloads“ neben bl0kz.exe.
#[tauri::command]
pub async fn ufile_download(app: tauri::AppHandle, url: String, path: String) -> Result<String, String> {
    let u = reqwest::Url::parse(clean(&url).as_str()).map_err(|_| "Ungültige Adresse".to_string())?;
    if u.scheme() != "http" && u.scheme() != "https" {
        return Err("Nur http(s)-Adressen".into());
    }
    let name = u.path_segments().and_then(|s| s.filter(|x| !x.is_empty()).last().map(|x| x.to_string())).unwrap_or_default();
    let name = crate::urlencoding_decode(&name).chars().filter(|c| !"\\/:*?\"<>|".contains(*c) && !c.is_control()).collect::<String>();
    let name = if name.is_empty() { "download".to_string() } else { name };
    let mut target = if clean(&path).is_empty() { crate::app_root(&app)?.join("Downloads") } else { user_path(&app, &path)? };
    let looks_dir = target.is_dir() || path.trim_end().ends_with('\\') || path.trim_end().ends_with('/') || clean(&path).is_empty();
    if looks_dir {
        target = target.join(&name);
    }
    tauri::async_runtime::spawn_blocking(move || {
        let client = reqwest::blocking::Client::builder()
            .user_agent("bl0kz")
            .timeout(Duration::from_secs(300))
            .build()
            .map_err(|e| e.to_string())?;
        let r = client.get(u).send().map_err(|e| e.to_string())?;
        if !r.status().is_success() {
            return Err(format!("Server antwortet mit {}", r.status().as_u16()));
        }
        let bytes = r.bytes().map_err(|e| e.to_string())?;
        if let Some(d) = target.parent() {
            fs::create_dir_all(d).map_err(|e| format!("{}: {e}", d.display()))?;
        }
        fs::write(&target, &bytes).map_err(|e| format!("{}: {e}", target.display()))?;
        Ok(target.to_string_lossy().to_string())
    })
    .await
    .map_err(|e| e.to_string())?
}

/// Dateien/Ordner beobachten: pro Pfad die Einträge (Name, Änderungszeit in ms, Größe).
/// Bei einer Datei ist es genau ein Eintrag, bei einem Ordner die Dateien direkt darin.
#[tauri::command(async)]
pub fn watch_scan(app: tauri::AppHandle, paths: Vec<String>) -> Vec<Option<Vec<(String, i64, u64)>>> {
    let mt = |m: &fs::Metadata| m.modified().ok().and_then(|t| t.duration_since(std::time::UNIX_EPOCH).ok()).map(|d| d.as_millis() as i64).unwrap_or(0);
    paths
        .iter()
        .map(|p| {
            let pb = user_path(&app, p).ok()?;
            let md = fs::metadata(&pb).ok()?;
            if md.is_file() {
                let n = pb.file_name().map(|x| x.to_string_lossy().to_string()).unwrap_or_default();
                return Some(vec![(n, mt(&md), md.len())]);
            }
            let mut out = Vec::new();
            if let Ok(rd) = fs::read_dir(&pb) {
                for e in rd.flatten().take(5000) {
                    if let Ok(m) = e.metadata() {
                        if m.is_file() {
                            out.push((e.file_name().to_string_lossy().to_string(), mt(&m), m.len()));
                        }
                    }
                }
            }
            Some(out)
        })
        .collect()
}

// ------------------------------------------------------------------ Programme und Kommandozeile

#[cfg(windows)]
const CREATE_NO_WINDOW: u32 = 0x0800_0000;

#[cfg(windows)]
fn wide(s: &str) -> Vec<u16> {
    s.encode_utf16().chain(std::iter::once(0)).collect()
}

/// Programm, Datei oder Verknüpfung starten (wie Doppelklick). show: Normal, Minimiert, Maximiert, Versteckt
#[tauri::command(async)]
pub fn sys_exec(app: tauri::AppHandle, file: String, args: String, show: String, dir: Option<String>) -> Result<(), String> {
    let f = clean(&file);
    if f.is_empty() {
        return Err("Kein Programm angegeben".into());
    }
    // Relativer Pfad mit Ordnern → neben bl0kz.exe; nur ein Name (z. B. notepad) sucht Windows selbst
    let f = if (f.contains('\\') || f.contains('/')) && !PathBuf::from(&f).is_absolute() {
        user_path(&app, &f)?.to_string_lossy().to_string()
    } else {
        f
    };
    let wd = dir.map(|d| clean(&d)).filter(|d| !d.is_empty()).or_else(|| PathBuf::from(&f).parent().map(|p| p.to_string_lossy().to_string()).filter(|p| !p.is_empty()));
    #[cfg(windows)]
    {
        use windows_sys::Win32::UI::Shell::ShellExecuteW;
        use windows_sys::Win32::UI::WindowsAndMessaging::{SW_HIDE, SW_SHOWMAXIMIZED, SW_SHOWMINNOACTIVE, SW_SHOWNORMAL};
        let sw = match show.as_str() { "Minimiert" => SW_SHOWMINNOACTIVE, "Maximiert" => SW_SHOWMAXIMIZED, "Versteckt" => SW_HIDE, _ => SW_SHOWNORMAL };
        let op = wide("open");
        let wf = wide(&f);
        let wa = wide(args.trim());
        let wdir = wd.as_deref().map(wide);
        let r = unsafe {
            ShellExecuteW(
                std::ptr::null_mut(),
                op.as_ptr(),
                wf.as_ptr(),
                if args.trim().is_empty() { std::ptr::null() } else { wa.as_ptr() },
                wdir.as_ref().map(|d| d.as_ptr()).unwrap_or(std::ptr::null()),
                sw,
            )
        };
        if (r as isize) <= 32 {
            return Err(match r as isize { 2 => format!("„{f}“ nicht gefunden"), 3 => "Ordner nicht gefunden".into(), 5 => "Zugriff verweigert".into(), 31 => "Kein Programm für diesen Dateityp".into(), n => format!("Start fehlgeschlagen (Fehler {n})") });
        }
        Ok(())
    }
    #[cfg(not(windows))]
    {
        let _ = show;
        let mut c = std::process::Command::new(&f);
        c.args(args.split_whitespace());
        if let Some(d) = wd { c.current_dir(d); }
        c.spawn().map_err(|e| format!("„{f}“ konnte nicht gestartet werden: {e}"))?;
        Ok(())
    }
}

#[derive(serde::Serialize)]
pub struct CmdOut {
    out: String,
    err: String,
    code: i32,
    timeout: bool,
}

/// Befehl in der Kommandozeile ausführen (unsichtbar) und die Ausgabe zurückgeben
#[tauri::command]
pub async fn sys_cmd(app: tauri::AppHandle, cmd: String, timeout_ms: Option<u64>) -> Result<CmdOut, String> {
    let root = crate::app_root(&app)?;
    let ms = timeout_ms.unwrap_or(30_000).clamp(200, 600_000);
    tauri::async_runtime::spawn_blocking(move || {
        let mut c;
        #[cfg(windows)]
        {
            use std::os::windows::process::CommandExt;
            c = std::process::Command::new("cmd");
            c.raw_arg(format!("/D /S /C \"chcp 65001>nul & {cmd}\""));
            c.creation_flags(CREATE_NO_WINDOW);
        }
        #[cfg(not(windows))]
        {
            c = std::process::Command::new("sh");
            c.arg("-c").arg(&cmd);
        }
        c.current_dir(&root);
        c.stdin(std::process::Stdio::null()).stdout(std::process::Stdio::piped()).stderr(std::process::Stdio::piped());
        let mut ch = c.spawn().map_err(|e| format!("Kommandozeile startet nicht: {e}"))?;
        let so = ch.stdout.take();
        let se = ch.stderr.take();
        let t1 = std::thread::spawn(move || { let mut v = Vec::new(); if let Some(s) = so { let _ = s.take(4_000_000).read_to_end(&mut v); } v });
        let t2 = std::thread::spawn(move || { let mut v = Vec::new(); if let Some(s) = se { let _ = s.take(1_000_000).read_to_end(&mut v); } v });
        let start = Instant::now();
        let mut timeout = false;
        let code = loop {
            match ch.try_wait() {
                Ok(Some(st)) => break st.code().unwrap_or(-1),
                Ok(None) => {
                    if start.elapsed() > Duration::from_millis(ms) {
                        let _ = ch.kill();
                        timeout = true;
                        break -1;
                    }
                    std::thread::sleep(Duration::from_millis(15));
                }
                Err(e) => return Err(e.to_string()),
            }
        };
        let out = decode_text(&t1.join().unwrap_or_default());
        let err = decode_text(&t2.join().unwrap_or_default());
        Ok(CmdOut { out: out.trim_end().to_string(), err: err.trim_end().to_string(), code, timeout })
    })
    .await
    .map_err(|e| e.to_string())?
}

// ------------------------------------------------------------------ Prozesse

/// Laufende Programme: (PID, Name der .exe)
pub fn procs() -> Vec<(u32, String)> {
    #[cfg(windows)]
    unsafe {
        use windows_sys::Win32::Foundation::{CloseHandle, INVALID_HANDLE_VALUE};
        use windows_sys::Win32::System::Diagnostics::ToolHelp::{CreateToolhelp32Snapshot, Process32FirstW, Process32NextW, PROCESSENTRY32W, TH32CS_SNAPPROCESS};
        let mut out = Vec::new();
        let snap = CreateToolhelp32Snapshot(TH32CS_SNAPPROCESS, 0);
        if snap == INVALID_HANDLE_VALUE {
            return out;
        }
        let mut e: PROCESSENTRY32W = std::mem::zeroed();
        e.dwSize = std::mem::size_of::<PROCESSENTRY32W>() as u32;
        if Process32FirstW(snap, &mut e) != 0 {
            loop {
                let n = e.szExeFile.iter().position(|&c| c == 0).unwrap_or(e.szExeFile.len());
                out.push((e.th32ProcessID, String::from_utf16_lossy(&e.szExeFile[..n])));
                if Process32NextW(snap, &mut e) == 0 {
                    break;
                }
            }
        }
        CloseHandle(snap);
        out
    }
    #[cfg(not(windows))]
    {
        let mut out = Vec::new();
        if let Ok(rd) = fs::read_dir("/proc") {
            for e in rd.flatten() {
                if let Ok(pid) = e.file_name().to_string_lossy().parse::<u32>() {
                    if let Ok(n) = fs::read_to_string(e.path().join("comm")) {
                        out.push((pid, n.trim().to_string()));
                    }
                }
            }
        }
        out
    }
}

fn proc_match(name: &str, q: &str) -> bool {
    let a = name.to_lowercase();
    let b = q.trim().trim_matches('"').to_lowercase();
    let strip = |s: &str| s.strip_suffix(".exe").map(|x| x.to_string()).unwrap_or_else(|| s.to_string());
    !b.is_empty() && strip(&a) == strip(&b)
}

/// Namen aller laufenden Programme (für den Trigger „Programm gestartet/beendet“)
#[tauri::command(async)]
pub fn proc_list() -> Vec<String> {
    let mut v: Vec<String> = procs().into_iter().map(|(_, n)| n).collect();
    v.sort_by_key(|x| x.to_lowercase());
    v.dedup_by(|a, b| a.eq_ignore_ascii_case(b));
    v
}

/// Läuft das Programm? Gibt die Anzahl passender Prozesse zurück.
#[tauri::command(async)]
pub fn proc_running(name: String) -> usize {
    procs().iter().filter(|(_, n)| proc_match(n, &name)).count()
}

/// Programm beenden (Name oder PID). Gibt die Anzahl beendeter Prozesse zurück.
#[tauri::command(async)]
pub fn proc_kill(name: String) -> Result<usize, String> {
    let q = clean(&name);
    let pids: Vec<u32> = match q.parse::<u32>() {
        Ok(pid) => vec![pid],
        Err(_) => procs().into_iter().filter(|(_, n)| proc_match(n, &q)).map(|(p, _)| p).collect(),
    };
    if pids.is_empty() {
        return Ok(0);
    }
    let me = std::process::id();
    let mut n = 0;
    for pid in pids {
        if pid == me {
            continue;
        }
        #[cfg(windows)]
        let ok = {
            use std::os::windows::process::CommandExt;
            std::process::Command::new("taskkill").args(["/PID", &pid.to_string(), "/F"]).creation_flags(CREATE_NO_WINDOW).output().map(|o| o.status.success()).unwrap_or(false)
        };
        #[cfg(not(windows))]
        let ok = std::process::Command::new("kill").arg(pid.to_string()).output().map(|o| o.status.success()).unwrap_or(false);
        if ok {
            n += 1;
        }
    }
    Ok(n)
}

// ------------------------------------------------------------------ Fenster

#[derive(serde::Serialize, Clone)]
pub struct WinInfo {
    handle: String,
    title: String,
    process: String,
}

#[cfg(windows)]
mod win {
    use windows_sys::Win32::Foundation::{BOOL, HWND, LPARAM, RECT};
    use windows_sys::Win32::UI::WindowsAndMessaging::*;

    pub fn list() -> Vec<(HWND, String, u32)> {
        unsafe extern "system" fn cb(h: HWND, l: LPARAM) -> BOOL {
            let v = &mut *(l as *mut Vec<(HWND, String, u32)>);
            if IsWindowVisible(h) == 0 {
                return 1;
            }
            let n = GetWindowTextLengthW(h);
            let mut buf = vec![0u16; (n.max(0) as usize) + 1];
            let got = GetWindowTextW(h, buf.as_mut_ptr(), buf.len() as i32);
            let title = String::from_utf16_lossy(&buf[..got.max(0) as usize]);
            let mut pid = 0u32;
            GetWindowThreadProcessId(h, &mut pid);
            v.push((h, title, pid));
            1
        }
        let mut v: Vec<(HWND, String, u32)> = Vec::new();
        unsafe {
            EnumWindows(Some(cb), &mut v as *mut _ as LPARAM);
        }
        v
    }
    pub fn title(h: HWND) -> String {
        unsafe {
            let n = GetWindowTextLengthW(h);
            let mut buf = vec![0u16; (n.max(0) as usize) + 1];
            let got = GetWindowTextW(h, buf.as_mut_ptr(), buf.len() as i32);
            String::from_utf16_lossy(&buf[..got.max(0) as usize])
        }
    }
    pub fn pid(h: HWND) -> u32 {
        let mut pid = 0u32;
        unsafe { GetWindowThreadProcessId(h, &mut pid) };
        pid
    }
    pub fn valid(h: HWND) -> bool {
        unsafe { IsWindow(h) != 0 }
    }
    pub fn foreground() -> HWND {
        unsafe { GetForegroundWindow() }
    }
    pub fn act(h: HWND, what: &str) -> Result<(), String> {
        unsafe {
            match what {
                "Minimieren" => { ShowWindow(h, SW_MINIMIZE); }
                "Maximieren" => { ShowWindow(h, SW_MAXIMIZE); }
                "Wiederherstellen" => { ShowWindow(h, SW_RESTORE); }
                "Schließen" => { PostMessageW(h, WM_CLOSE, 0, 0); }
                "Verstecken" => { ShowWindow(h, SW_HIDE); }
                "Anzeigen" => { ShowWindow(h, SW_SHOW); }
                "Fokussieren" => {
                    if IsIconic(h) != 0 { ShowWindow(h, SW_RESTORE); }
                    // Windows erlaubt den Fokuswechsel nur nach einer Eingabe: kurz Alt drücken
                    crate::sys::key_tap_alt();
                    SetForegroundWindow(h);
                }
                "Immer oben an" | "Immer oben aus" | "Immer oben umschalten" => {
                    let on = match what {
                        "Immer oben an" => true,
                        "Immer oben aus" => false,
                        _ => {
                            #[cfg(target_pointer_width = "64")]
                            let ex = GetWindowLongPtrW(h, GWL_EXSTYLE) as u32;
                            #[cfg(not(target_pointer_width = "64"))]
                            let ex = GetWindowLongW(h, GWL_EXSTYLE) as u32;
                            ex & WS_EX_TOPMOST == 0
                        }
                    };
                    SetWindowPos(h, if on { HWND_TOPMOST } else { HWND_NOTOPMOST }, 0, 0, 0, 0, SWP_NOMOVE | SWP_NOSIZE | SWP_NOACTIVATE);
                }
                other => return Err(format!("Unbekannte Aktion „{other}“")),
            }
        }
        Ok(())
    }
    pub fn place(h: HWND, x: Option<i32>, y: Option<i32>, w: Option<i32>, hh: Option<i32>) -> Result<(), String> {
        unsafe {
            if IsIconic(h) != 0 || IsZoomed(h) != 0 { ShowWindow(h, SW_RESTORE); }
            let mut r: RECT = std::mem::zeroed();
            GetWindowRect(h, &mut r);
            let nx = x.unwrap_or(r.left);
            let ny = y.unwrap_or(r.top);
            let nw = w.unwrap_or(r.right - r.left);
            let nh = hh.unwrap_or(r.bottom - r.top);
            if SetWindowPos(h, std::ptr::null_mut(), nx, ny, nw, nh, SWP_NOZORDER | SWP_NOACTIVATE) == 0 {
                return Err("Fenster lässt sich nicht verschieben (läuft es mit Admin-Rechten?)".into());
            }
        }
        Ok(())
    }
}

#[cfg(windows)]
fn win_resolve(q: &str) -> Option<windows_sys::Win32::Foundation::HWND> {
    let q = clean(q);
    if q.is_empty() {
        return None;
    }
    if let Ok(n) = q.parse::<isize>() {
        let h = n as windows_sys::Win32::Foundation::HWND;
        if win::valid(h) {
            return Some(h);
        }
    }
    let ql = q.to_lowercase();
    let all = win::list();
    if let Some(x) = all.iter().find(|(_, t, _)| t.to_lowercase() == ql) {
        return Some(x.0);
    }
    if let Some(x) = all.iter().find(|(_, t, _)| !t.is_empty() && t.to_lowercase().contains(&ql)) {
        return Some(x.0);
    }
    let ps = procs();
    all.iter().find(|(_, t, pid)| !t.is_empty() && ps.iter().any(|(p, n)| p == pid && proc_match(n, &q))).map(|x| x.0)
}

/// Fenster suchen – nach Titel (Teil reicht) oder Programmname (z. B. obs64.exe)
#[tauri::command(async)]
pub fn win_find(by: String, q: String) -> Option<WinInfo> {
    #[cfg(windows)]
    {
        let ql = clean(&q).to_lowercase();
        if ql.is_empty() {
            return None;
        }
        let ps = procs();
        let pname = |pid: u32| ps.iter().find(|(p, _)| *p == pid).map(|(_, n)| n.clone()).unwrap_or_default();
        let all = win::list();
        let hit = if by == "Prozessname" {
            all.iter().find(|(_, t, pid)| !t.is_empty() && proc_match(&pname(*pid), &ql))
        } else {
            all.iter().find(|(_, t, _)| t.to_lowercase() == ql).or_else(|| all.iter().find(|(_, t, _)| !t.is_empty() && t.to_lowercase().contains(&ql)))
        };
        hit.map(|(h, t, pid)| WinInfo { handle: (*h as isize).to_string(), title: t.clone(), process: pname(*pid) })
    }
    #[cfg(not(windows))]
    {
        let _ = (by, q);
        None
    }
}

/// Fenster minimieren, maximieren, schließen, fokussieren, verstecken, immer oben …
#[tauri::command]
pub fn win_action(win: String, act: String) -> Result<String, String> {
    #[cfg(windows)]
    {
        let h = win_resolve(&win).ok_or_else(|| format!("Fenster „{}“ nicht gefunden", clean(&win)))?;
        win::act(h, &act)?;
        Ok(win::title(h))
    }
    #[cfg(not(windows))]
    {
        let _ = (win, act);
        Err("Fenster steuern geht nur unter Windows".into())
    }
}

/// Fenster verschieben / Größe ändern (leere Werte bleiben, wie sie sind)
#[tauri::command]
pub fn win_place(win: String, x: Option<i32>, y: Option<i32>, w: Option<i32>, h: Option<i32>) -> Result<String, String> {
    #[cfg(windows)]
    {
        let hw = win_resolve(&win).ok_or_else(|| format!("Fenster „{}“ nicht gefunden", clean(&win)))?;
        win::place(hw, x, y, w, h)?;
        Ok(win::title(hw))
    }
    #[cfg(not(windows))]
    {
        let _ = (win, x, y, w, h);
        Err("Fenster steuern geht nur unter Windows".into())
    }
}

/// Aktives Fenster (Titel, Programm, Handle)
#[tauri::command(async)]
pub fn win_active() -> Option<WinInfo> {
    #[cfg(windows)]
    {
        let h = win::foreground();
        if h.is_null() {
            return None;
        }
        let pid = win::pid(h);
        let process = procs().into_iter().find(|(p, _)| *p == pid).map(|(_, n)| n).unwrap_or_default();
        Some(WinInfo { handle: (h as isize).to_string(), title: win::title(h), process })
    }
    #[cfg(not(windows))]
    {
        None
    }
}

// ------------------------------------------------------------------ Tastatur und Maus

#[cfg(windows)]
fn key_input(vk: u16, up: bool) -> windows_sys::Win32::UI::Input::KeyboardAndMouse::INPUT {
    use windows_sys::Win32::UI::Input::KeyboardAndMouse::*;
    unsafe {
        let mut i: INPUT = std::mem::zeroed();
        i.r#type = INPUT_KEYBOARD;
        let scan = MapVirtualKeyW(vk as u32, MAPVK_VK_TO_VSC) as u16;
        let ext = matches!(vk, 0x21..=0x28 | 0x2D | 0x2E | 0x5B | 0x5C | 0x5D | 0x6F | 0x90 | 0xA3 | 0xA5);
        let media = (0xA6..=0xB7).contains(&vk);
        let mut f = if up { KEYEVENTF_KEYUP } else { 0 };
        i.Anonymous.ki.wVk = vk;
        if scan != 0 && !media {
            // Scancode: kommt auch in Spielen an, die virtuelle Tasten ignorieren
            i.Anonymous.ki.wScan = scan;
            f |= KEYEVENTF_SCANCODE;
        }
        if ext {
            f |= KEYEVENTF_EXTENDEDKEY;
        }
        i.Anonymous.ki.dwFlags = f;
        i
    }
}

#[cfg(windows)]
fn send(inputs: &[windows_sys::Win32::UI::Input::KeyboardAndMouse::INPUT]) -> u32 {
    use windows_sys::Win32::UI::Input::KeyboardAndMouse::{SendInput, INPUT};
    unsafe { SendInput(inputs.len() as u32, inputs.as_ptr(), std::mem::size_of::<INPUT>() as i32) }
}

#[cfg(windows)]
pub fn key_tap_alt() {
    send(&[key_input(0x12, false), key_input(0x12, true)]);
}

/// Tasten drücken: alle in Reihenfolge runter, halten, in umgekehrter Reihenfolge los (z. B. Strg, Shift, F1)
#[tauri::command]
pub async fn kb_send(vks: Vec<u16>, hold_ms: Option<u64>) -> Result<(), String> {
    if vks.is_empty() {
        return Err("Keine Taste angegeben".into());
    }
    #[cfg(windows)]
    {
        tauri::async_runtime::spawn_blocking(move || {
            for v in &vks {
                send(&[key_input(*v, false)]);
                std::thread::sleep(Duration::from_millis(8));
            }
            std::thread::sleep(Duration::from_millis(hold_ms.unwrap_or(40).clamp(10, 10_000)));
            for v in vks.iter().rev() {
                send(&[key_input(*v, true)]);
                std::thread::sleep(Duration::from_millis(8));
            }
        })
        .await
        .map_err(|e| e.to_string())?;
        Ok(())
    }
    #[cfg(not(windows))]
    {
        let _ = hold_ms;
        Err("Tastendruck simulieren geht nur unter Windows".into())
    }
}

/// Ist die Taste gerade gedrückt?
#[tauri::command]
pub fn kb_state(vk: u16) -> bool {
    #[cfg(windows)]
    unsafe {
        use windows_sys::Win32::UI::Input::KeyboardAndMouse::GetAsyncKeyState;
        (GetAsyncKeyState(vk as i32) as u16) & 0x8000 != 0
    }
    #[cfg(not(windows))]
    {
        let _ = vk;
        false
    }
}

/// Mauszeiger an eine Bildschirmposition setzen
#[tauri::command]
pub fn mouse_move(x: i32, y: i32) -> Result<(), String> {
    #[cfg(windows)]
    unsafe {
        use windows_sys::Win32::UI::WindowsAndMessaging::SetCursorPos;
        if SetCursorPos(x, y) == 0 {
            return Err("Mauszeiger ließ sich nicht setzen".into());
        }
        Ok(())
    }
    #[cfg(not(windows))]
    {
        let _ = (x, y);
        Err("Maus steuern geht nur unter Windows".into())
    }
}

/// Mausklick (Links, Rechts, Mitte) an der aktuellen Position
#[tauri::command]
pub async fn mouse_click(btn: String, hold_ms: Option<u64>) -> Result<(), String> {
    #[cfg(windows)]
    {
        use windows_sys::Win32::UI::Input::KeyboardAndMouse::*;
        let (d, u) = match btn.as_str() {
            "Rechts" => (MOUSEEVENTF_RIGHTDOWN, MOUSEEVENTF_RIGHTUP),
            "Mitte" => (MOUSEEVENTF_MIDDLEDOWN, MOUSEEVENTF_MIDDLEUP),
            _ => (MOUSEEVENTF_LEFTDOWN, MOUSEEVENTF_LEFTUP),
        };
        tauri::async_runtime::spawn_blocking(move || {
            let mk = |f: u32| unsafe {
                let mut i: INPUT = std::mem::zeroed();
                i.r#type = INPUT_MOUSE;
                i.Anonymous.mi.dwFlags = f;
                i
            };
            send(&[mk(d)]);
            std::thread::sleep(Duration::from_millis(hold_ms.unwrap_or(30).clamp(5, 10_000)));
            send(&[mk(u)]);
        })
        .await
        .map_err(|e| e.to_string())?;
        Ok(())
    }
    #[cfg(not(windows))]
    {
        let _ = (btn, hold_ms);
        Err("Maus steuern geht nur unter Windows".into())
    }
}

// ------------------------------------------------------------------ Windows-Lautstärke

#[cfg(windows)]
mod audio {
    use windows::core::Interface;
    use windows::Win32::Media::Audio::Endpoints::IAudioEndpointVolume;
    use windows::Win32::Media::Audio::{eConsole, eRender, IAudioSessionControl2, IAudioSessionManager2, IMMDeviceEnumerator, ISimpleAudioVolume, MMDeviceEnumerator, DEVICE_STATE_ACTIVE};
    use windows::Win32::System::Com::{CoCreateInstance, CoInitializeEx, CLSCTX_ALL, COINIT_MULTITHREADED};

    fn en() -> windows::core::Result<IMMDeviceEnumerator> {
        unsafe {
            let _ = CoInitializeEx(None, COINIT_MULTITHREADED);
            CoCreateInstance(&MMDeviceEnumerator, None, CLSCTX_ALL)
        }
    }

    /// Standard-Ausgabegerät: Lautstärke (0..1) und/oder Stumm (0 = aus, 1 = an, 2 = umschalten)
    pub fn master(vol: Option<f32>, mute: Option<u8>) -> windows::core::Result<(f32, bool)> {
        unsafe {
            let d = en()?.GetDefaultAudioEndpoint(eRender, eConsole)?;
            let v: IAudioEndpointVolume = d.Activate(CLSCTX_ALL, None)?;
            if let Some(x) = vol {
                v.SetMasterVolumeLevelScalar(x.clamp(0.0, 1.0), std::ptr::null())?;
            }
            if let Some(m) = mute {
                let cur = v.GetMute()?.as_bool();
                let nm = if m == 2 { !cur } else { m == 1 };
                v.SetMute(nm, std::ptr::null())?;
            }
            Ok((v.GetMasterVolumeLevelScalar()?, v.GetMute()?.as_bool()))
        }
    }

    /// Lautstärke aller Audio-Sitzungen der Prozesse (auf allen aktiven Ausgabegeräten)
    pub fn app(pids: &[u32], vol: f32) -> windows::core::Result<usize> {
        let mut n = 0;
        unsafe {
            let coll = en()?.EnumAudioEndpoints(eRender, DEVICE_STATE_ACTIVE)?;
            for i in 0..coll.GetCount()? {
                let d = match coll.Item(i) { Ok(d) => d, Err(_) => continue };
                let mgr: IAudioSessionManager2 = match d.Activate(CLSCTX_ALL, None) { Ok(m) => m, Err(_) => continue };
                let list = match mgr.GetSessionEnumerator() { Ok(l) => l, Err(_) => continue };
                for j in 0..list.GetCount().unwrap_or(0) {
                    let s = match list.GetSession(j) { Ok(s) => s, Err(_) => continue };
                    let c2: IAudioSessionControl2 = match s.cast() { Ok(c) => c, Err(_) => continue };
                    let pid = c2.GetProcessId().unwrap_or(0);
                    if pid != 0 && pids.contains(&pid) {
                        if let Ok(sv) = s.cast::<ISimpleAudioVolume>() {
                            if sv.SetMasterVolume(vol.clamp(0.0, 1.0), std::ptr::null()).is_ok() {
                                n += 1;
                            }
                        }
                    }
                }
            }
        }
        Ok(n)
    }
}

#[derive(serde::Serialize)]
pub struct VolOut {
    volume: f32,
    muted: bool,
}

/// Windows-Lautstärke (0–100) und/oder Stumm setzen. mute: "Stumm", "Laut", "Umschalten"
#[tauri::command]
pub async fn sys_volume(volume: Option<f32>, mute: Option<String>) -> Result<VolOut, String> {
    #[cfg(windows)]
    {
        let m = mute.as_deref().map(|m| match m { "Stumm" => 1u8, "Laut" => 0, _ => 2 });
        let v = volume.map(|x| x / 100.0);
        let r = std::thread::spawn(move || audio::master(v, m).map_err(|e| e.to_string())).join().map_err(|_| "Audio-Fehler".to_string())??;
        Ok(VolOut { volume: (r.0 * 100.0).round(), muted: r.1 })
    }
    #[cfg(not(windows))]
    {
        let _ = (volume, mute);
        Err("Windows-Lautstärke geht nur unter Windows".into())
    }
}

/// Lautstärke eines Programms (0–100) im Windows-Lautstärkemixer. Gibt die Anzahl geänderter Sitzungen zurück.
#[tauri::command]
pub async fn sys_app_volume(process: String, volume: f32) -> Result<usize, String> {
    #[cfg(windows)]
    {
        let pids: Vec<u32> = procs().into_iter().filter(|(_, n)| proc_match(n, &process)).map(|(p, _)| p).collect();
        if pids.is_empty() {
            return Err(format!("Programm „{}“ läuft nicht", clean(&process)));
        }
        let v = volume / 100.0;
        std::thread::spawn(move || audio::app(&pids, v).map_err(|e| e.to_string())).join().map_err(|_| "Audio-Fehler".to_string())?
    }
    #[cfg(not(windows))]
    {
        let _ = (process, volume);
        Err("Programm-Lautstärke geht nur unter Windows".into())
    }
}

// ------------------------------------------------------------------ Webhooks (Trigger „Webhook“)

static HOOK_RUNNING: AtomicBool = AtomicBool::new(false);
static HOOK_STOP: AtomicBool = AtomicBool::new(false);
static HOOK_PORT: AtomicU16 = AtomicU16::new(0);
fn hook_key() -> &'static Mutex<String> {
    static K: OnceLock<Mutex<String>> = OnceLock::new();
    K.get_or_init(|| Mutex::new(String::new()))
}

fn hook_handle(app: &tauri::AppHandle, mut req: tiny_http::Request) {
    let url = req.url().to_string();
    let mut sp = url.splitn(2, '?');
    let path = sp.next().unwrap_or("/").to_string();
    let query = sp.next().unwrap_or("").to_string();
    let header = |k: &str, v: &str| tiny_http::Header::from_bytes(k.as_bytes(), v.as_bytes()).unwrap();
    let json = |s: String, code: u16| tiny_http::Response::from_string(s).with_status_code(code).with_header(header("Content-Type", "application/json; charset=utf-8")).with_header(header("Access-Control-Allow-Origin", "*"));
    if req.method() == &tiny_http::Method::Options {
        let _ = req.respond(json(String::new(), 204).with_header(header("Access-Control-Allow-Headers", "*")).with_header(header("Access-Control-Allow-Methods", "GET, POST, PUT")));
        return;
    }
    if !path.starts_with("/hook/") {
        let _ = req.respond(json("{\"error\":\"Adresse: /hook/<Name>?k=<Schlüssel>\"}".into(), 404));
        return;
    }
    let key = hook_key().lock().map(|k| k.clone()).unwrap_or_default();
    let hk = req.headers().iter().find(|h| h.field.equiv("X-Bl0kz-Key")).map(|h| h.value.as_str().to_string()).unwrap_or_default();
    if key.is_empty() || (crate::query_param(&url, "k") != key && hk != key) {
        let _ = req.respond(json("{\"error\":\"Falscher oder fehlender Schlüssel\"}".into(), 403));
        return;
    }
    let name = crate::urlencoding_decode(path.trim_start_matches("/hook/").trim_end_matches('/'));
    let method = req.method().to_string();
    let mut body = String::new();
    let _ = req.as_reader().take(1_000_000).read_to_string(&mut body);
    let id = crate::NET_SEQ.fetch_add(1, Ordering::SeqCst);
    let (tx, rx) = mpsc::channel::<String>();
    if let Ok(mut m) = crate::net_pending().lock() {
        m.insert(id, tx);
    }
    let _ = app.emit("hook-req", serde_json::json!({ "id": id, "name": name, "method": method, "query": query, "body": body }));
    let reply = rx.recv_timeout(Duration::from_secs(3)).unwrap_or_else(|_| "{\"error\":\"bl0kz antwortet nicht\"}".into());
    if let Ok(mut m) = crate::net_pending().lock() {
        m.remove(&id);
    }
    let _ = req.respond(json(reply, 200));
}

/// Webhook-Empfang starten. lan = auch aus dem Heimnetz erreichbar. Gibt Port zurück.
#[tauri::command]
pub fn hook_start(app: tauri::AppHandle, port: u16, key: String, lan: bool) -> Result<u16, String> {
    if let Ok(mut k) = hook_key().lock() {
        *k = key;
    }
    if HOOK_RUNNING.load(Ordering::SeqCst) {
        HOOK_STOP.store(false, Ordering::SeqCst);
        return Ok(HOOK_PORT.load(Ordering::SeqCst));
    }
    let host = if lan { "0.0.0.0" } else { "127.0.0.1" };
    let mut last = String::new();
    for p in port..port.saturating_add(10) {
        match tiny_http::Server::http((host, p)) {
            Ok(server) => {
                let server = Arc::new(server);
                HOOK_RUNNING.store(true, Ordering::SeqCst);
                HOOK_STOP.store(false, Ordering::SeqCst);
                HOOK_PORT.store(p, Ordering::SeqCst);
                std::thread::spawn(move || {
                    loop {
                        if HOOK_STOP.load(Ordering::SeqCst) {
                            break;
                        }
                        match server.recv_timeout(Duration::from_millis(500)) {
                            Ok(Some(req)) => {
                                let a = app.clone();
                                std::thread::spawn(move || hook_handle(&a, req));
                            }
                            Ok(None) => {}
                            Err(_) => break,
                        }
                    }
                    HOOK_RUNNING.store(false, Ordering::SeqCst);
                });
                return Ok(p);
            }
            Err(e) => last = e.to_string(),
        }
    }
    Err(format!("Kein freier Port ab {port}: {last}"))
}

#[tauri::command]
pub fn hook_stop() {
    HOOK_STOP.store(true, Ordering::SeqCst);
}

/// IP-Adresse im Heimnetz (für die Webhook-Adresse)
#[tauri::command(async)]
pub fn lan_addr() -> String {
    crate::lan_ip()
}

// ------------------------------------------------------------------ Globale Tastenkürzel (Trigger „Tastenkürzel“)

fn hk_map() -> &'static Mutex<std::collections::HashMap<u32, String>> {
    static M: OnceLock<Mutex<std::collections::HashMap<u32, String>>> = OnceLock::new();
    M.get_or_init(|| Mutex::new(std::collections::HashMap::new()))
}

pub fn hotkey_fired(app: &tauri::AppHandle, id: u32) {
    let k = hk_map().lock().ok().and_then(|m| m.get(&id).cloned());
    if let Some(k) = k {
        let _ = app.emit("hotkey", k);
    }
}

/// Tastenkürzel anmelden (ersetzt alle bisherigen). Gibt Fehler pro Kürzel zurück.
#[tauri::command]
pub fn hotkeys_set(app: tauri::AppHandle, keys: Vec<String>) -> Vec<String> {
    use tauri_plugin_global_shortcut::{GlobalShortcutExt, Shortcut};
    let gs = app.global_shortcut();
    let _ = gs.unregister_all();
    let mut errs = Vec::new();
    let mut m = std::collections::HashMap::new();
    for k in keys {
        match k.parse::<Shortcut>() {
            Ok(sc) => {
                let id = sc.id();
                match gs.register(sc) {
                    Ok(_) => {
                        m.insert(id, k.clone());
                    }
                    Err(e) => errs.push(format!("{k}: {e}")),
                }
            }
            Err(e) => errs.push(format!("{k}: {e}")),
        }
    }
    if let Ok(mut g) = hk_map().lock() {
        *g = m;
    }
    errs
}
