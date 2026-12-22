//! WebView2 (Anzeige-Baustein von Windows) auf den neuesten Stand bringen.
//! Es wird nur das offizielle Installationsprogramm von Microsoft geladen, seine Signatur geprüft
//! und mit der üblichen Windows-Nachfrage (Administrator) gestartet.

use std::path::{Path, PathBuf};
use std::time::Duration;

/// Offizieller, gleichbleibender Link von Microsoft („Evergreen Bootstrapper“)
const URL: &str = "https://go.microsoft.com/fwlink/p/?LinkId=2124703";
const ID: &str = "{F3017226-FE2A-4295-8BDF-00C3A9A7E4C5}";
/// Ab dieser Version kann WebView2 alles, was bl0kz braucht
const MIN: u32 = 111;
const NO_WINDOW: u32 = 0x0800_0000;
const NICHT_ECHT: i32 = 7008;
const ABGELEHNT: i32 = 7009;

fn major(v: &str) -> u32 {
    v.split('.').next().and_then(|x| x.trim().parse().ok()).unwrap_or(0)
}

fn hidden(cmd: &mut std::process::Command) -> &mut std::process::Command {
    #[cfg(windows)]
    {
        use std::os::windows::process::CommandExt;
        cmd.creation_flags(NO_WINDOW);
    }
    #[cfg(not(windows))]
    let _ = NO_WINDOW;
    cmd
}

/// Installierte Version aus der Registry (höchste, falls für PC und Benutzer getrennt installiert)
fn installed() -> String {
    let keys = [
        format!(r"HKLM\SOFTWARE\WOW6432Node\Microsoft\EdgeUpdate\Clients\{ID}"),
        format!(r"HKLM\SOFTWARE\Microsoft\EdgeUpdate\Clients\{ID}"),
        format!(r"HKCU\Software\Microsoft\EdgeUpdate\Clients\{ID}"),
    ];
    let mut best = String::new();
    for k in keys {
        let Ok(o) = hidden(std::process::Command::new("reg").args(["query", k.as_str(), "/v", "pv"])).output() else { continue };
        let txt = String::from_utf8_lossy(&o.stdout).to_string();
        let v = txt.lines().find(|l| l.contains("REG_SZ")).and_then(|l| l.split_whitespace().last()).unwrap_or("").to_string();
        if major(&v) > major(&best) {
            best = v;
        }
    }
    best
}

fn quote(p: &Path) -> String {
    p.to_string_lossy().replace('\'', "''")
}

/// Programm von Microsoft mit Administrator-Rechten starten und warten, bis es fertig ist
fn run_admin(exe: &Path, args: &str) -> Result<i32, String> {
    let f = quote(exe);
    let ps = format!(
        "$s = Get-AuthenticodeSignature -LiteralPath '{f}'; \
         if ($s.Status -ne 'Valid' -or $s.SignerCertificate.Subject -notmatch 'O=Microsoft Corporation') {{ exit {NICHT_ECHT} }}; \
         try {{ $p = Start-Process -FilePath '{f}' -ArgumentList '{args}' -Verb RunAs -PassThru -ErrorAction Stop }} catch {{ exit {ABGELEHNT} }}; \
         $null = $p.Handle; $p.WaitForExit(); exit $p.ExitCode"
    );
    let st = hidden(std::process::Command::new("powershell").args(["-NoProfile", "-NonInteractive", "-Command", ps.as_str()]))
        .status()
        .map_err(|e| format!("Das Installationsprogramm ließ sich nicht starten: {e}"))?;
    match st.code().unwrap_or(-1) {
        NICHT_ECHT => Err("Die geladene Datei ist nicht von Microsoft signiert und wurde nicht gestartet".into()),
        ABGELEHNT => Err("Abgebrochen: Windows braucht deine Zustimmung, um WebView2 zu aktualisieren".into()),
        c => Ok(c),
    }
}

fn download(dir: &Path) -> Result<PathBuf, String> {
    let _ = std::fs::remove_dir_all(dir);
    std::fs::create_dir_all(dir).map_err(|e| e.to_string())?;
    let client = reqwest::blocking::Client::builder()
        .user_agent("bl0kz")
        .timeout(Duration::from_secs(300))
        .build()
        .map_err(|e| e.to_string())?;
    let resp = client.get(URL).send().map_err(|e| format!("Download fehlgeschlagen: {e}"))?;
    if !resp.status().is_success() {
        return Err(format!("Download fehlgeschlagen (HTTP {})", resp.status()));
    }
    let data = resp.bytes().map_err(|e| format!("Download abgebrochen: {e}"))?;
    let p = dir.join("MicrosoftEdgeWebview2Setup.exe");
    std::fs::write(&p, &data).map_err(|e| e.to_string())?;
    Ok(p)
}

/// Aktualisieren. Antwort: neue installierte Version (wirkt erst nach einem Neustart von bl0kz).
#[tauri::command(async)]
pub fn webview_update() -> Result<String, String> {
    if !cfg!(windows) {
        return Err("Gibt es nur unter Windows".into());
    }
    if major(&installed()) >= MIN {
        return Ok(installed());
    }
    let dir = std::env::temp_dir().join(format!("bl0kz-webview-{}", std::process::id()));
    let mut code = download(&dir).and_then(|exe| run_admin(&exe, "/silent /install"));
    let _ = std::fs::remove_dir_all(&dir);
    if code.is_ok() && major(&installed()) < MIN {
        // Schon vorhanden, aber alt: dann über den Updater von Microsoft Edge
        let pf = std::env::var("ProgramFiles(x86)").unwrap_or_else(|_| r"C:\Program Files (x86)".into());
        let up = PathBuf::from(pf).join(r"Microsoft\EdgeUpdate\MicrosoftEdgeUpdate.exe");
        if up.is_file() {
            code = run_admin(&up, &format!("/silent /install \"appguid={ID}&needsadmin=True\""));
        }
    }
    let now = installed();
    if major(&now) >= MIN {
        return Ok(now);
    }
    match code {
        Err(e) => Err(e),
        Ok(c) => Err(format!("Windows hat das Update nicht angenommen (Code {c:#x}, installiert ist {})", if now.is_empty() { "keine Version" } else { now.as_str() })),
    }
}

/// bl0kz ganz beenden und kurz danach neu starten. Die Pause ist nötig, damit Windows die alte
/// WebView2-Version loslässt – sonst würde sie weiterbenutzt.
#[tauri::command]
pub fn webview_restart(app: tauri::AppHandle) -> Result<(), String> {
    let exe = std::env::current_exe().map_err(|e| e.to_string())?;
    if cfg!(windows) {
        let ps = format!(
            "Wait-Process -Id {} -Timeout 30 -ErrorAction SilentlyContinue; Start-Sleep -Seconds 3; Start-Process -FilePath '{}'",
            std::process::id(),
            quote(&exe)
        );
        hidden(std::process::Command::new("powershell").args(["-NoProfile", "-NonInteractive", "-Command", ps.as_str()]))
            .spawn()
            .map_err(|e| format!("Neustart nicht möglich: {e}"))?;
    }
    crate::QUITTING.store(true, std::sync::atomic::Ordering::SeqCst);
    app.exit(0);
    Ok(())
}

/// Für das Installationsprogramm: „--webview-check“ (0 = aktuell, 1 = veraltet) und „--webview-update“ (0 = geklappt)
pub fn cli(arg: &str) -> i32 {
    match arg {
        "--webview-check" => i32::from(major(&installed()) < MIN),
        "--webview-update" => i32::from(webview_update().is_err()),
        _ => 2,
    }
}
