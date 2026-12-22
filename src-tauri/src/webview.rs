//! WebView2 (Anzeige-Baustein von Windows) auf den neuesten Stand bringen.
//! Es wird nur das offizielle Installationsprogramm von Microsoft geladen, seine Signatur geprüft
//! und mit der üblichen Windows-Nachfrage (Administrator) gestartet.

use std::io::{BufRead, Read, Write};
use std::path::{Path, PathBuf};
use std::time::{Duration, Instant};
use tauri::Emitter;

/// Offizieller, gleichbleibender Link von Microsoft („Evergreen Bootstrapper“)
const URL: &str = "https://go.microsoft.com/fwlink/p/?LinkId=2124703";
/// Komplettes Paket von Microsoft (64 Bit). Damit kennt bl0kz beim Laden den genauen Stand;
/// der kleine Bootstrapper oben lädt still im Hintergrund und verrät keinen Fortschritt.
const URL_VOLL: &str = "https://go.microsoft.com/fwlink/p/?LinkId=2124701";
const ID: &str = "{F3017226-FE2A-4295-8BDF-00C3A9A7E4C5}";
/// Ab dieser Version kann WebView2 alles, was bl0kz braucht
const MIN: u32 = 111;
const NO_WINDOW: u32 = 0x0800_0000;
const NICHT_ECHT: i32 = 7008;
const ABGELEHNT: i32 = 7009;

/// Meldung an Oberfläche oder Installationsprogramm: Abschnitt („laden“, „erlauben“, „installieren“), geladen, gesamt
type Melde<'a> = &'a dyn Fn(&str, u64, u64);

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
fn run_admin(exe: &Path, args: &str, melde: Melde) -> Result<i32, String> {
    melde("erlauben", 0, 0);
    run_ps(exe, args, melde)
}

fn run_ps(exe: &Path, args: &str, melde: Melde) -> Result<i32, String> {
    let f = quote(exe);
    let ps = format!(
        "$s = Get-AuthenticodeSignature -LiteralPath '{f}'; \
         if ($s.Status -ne 'Valid' -or $s.SignerCertificate.Subject -notmatch 'O=Microsoft Corporation') {{ exit {NICHT_ECHT} }}; \
         try {{ $p = Start-Process -FilePath '{f}' -ArgumentList '{args}' -Verb RunAs -PassThru -ErrorAction Stop }} catch {{ exit {ABGELEHNT} }}; \
         $null = $p.Handle; Write-Output 'LOS'; $p.WaitForExit(); exit $p.ExitCode"
    );
    let mut kind = hidden(std::process::Command::new("powershell").args(["-NoProfile", "-NonInteractive", "-Command", ps.as_str()]))
        .stdout(std::process::Stdio::piped())
        .spawn()
        .map_err(|e| format!("Das Installationsprogramm ließ sich nicht starten: {e}"))?;
    if let Some(aus) = kind.stdout.take() {
        // „LOS“ kommt, sobald die Windows-Nachfrage bestätigt ist
        for z in std::io::BufReader::new(aus).split(b'\n').map_while(Result::ok) {
            if z.starts_with(b"LOS") {
                melde("installieren", 0, 0);
            }
        }
    }
    let st = kind.wait().map_err(|e| format!("Das Installationsprogramm wurde unterbrochen: {e}"))?;
    match st.code().unwrap_or(-1) {
        NICHT_ECHT => Err("Die geladene Datei ist nicht von Microsoft signiert und wurde nicht gestartet".into()),
        ABGELEHNT => Err("Abgebrochen: Windows braucht deine Zustimmung, um WebView2 zu aktualisieren".into()),
        c => Ok(c),
    }
}

fn download(dir: &Path, url: &str, mindestens: u64, melde: Melde) -> Result<PathBuf, String> {
    let _ = std::fs::remove_dir_all(dir);
    std::fs::create_dir_all(dir).map_err(|e| e.to_string())?;
    let client = reqwest::blocking::Client::builder()
        .user_agent("bl0kz")
        .connect_timeout(Duration::from_secs(20))
        .timeout(Duration::from_secs(1800))
        .build()
        .map_err(|e| e.to_string())?;
    let mut resp = client.get(url).send().map_err(|e| format!("Download fehlgeschlagen: {e}"))?;
    if !resp.status().is_success() {
        return Err(format!("Download fehlgeschlagen (HTTP {})", resp.status()));
    }
    let total = resp.content_length().unwrap_or(0);
    let p = dir.join("MicrosoftEdgeWebview2Setup.exe");
    let mut f = std::fs::File::create(&p).map_err(|e| e.to_string())?;
    let mut buf = vec![0u8; 64 * 1024];
    let (mut done, mut last) = (0u64, Instant::now());
    melde("laden", 0, total);
    loop {
        let n = resp.read(&mut buf).map_err(|e| format!("Download abgebrochen: {e}"))?;
        if n == 0 {
            break;
        }
        f.write_all(&buf[..n]).map_err(|e| e.to_string())?;
        done += n as u64;
        if last.elapsed() > Duration::from_millis(150) {
            last = Instant::now();
            melde("laden", done, total);
        }
    }
    f.flush().map_err(|e| e.to_string())?;
    if done < mindestens || (total > 0 && done != total) {
        return Err("Die Datei kam nicht vollständig an – bitte später nochmal versuchen".into());
    }
    melde("laden", done, done);
    Ok(p)
}

/// Aktualisieren. Antwort: neue installierte Version (wirkt erst nach einem Neustart von bl0kz).
#[tauri::command(async)]
pub fn webview_update(app: tauri::AppHandle) -> Result<String, String> {
    update(&|abschnitt, done, total| {
        let _ = app.emit("webview-progress", serde_json::json!({ "abschnitt": abschnitt, "done": done, "total": total }));
    })
}

/// Passt das große 64-Bit-Paket zu diesem PC? (ARM und 32 Bit bekommen den kleinen Bootstrapper)
fn ist_x64() -> bool {
    let a = std::env::var("PROCESSOR_ARCHITEW6432").or_else(|_| std::env::var("PROCESSOR_ARCHITECTURE")).unwrap_or_default();
    a.eq_ignore_ascii_case("AMD64")
}

fn update(melde: Melde) -> Result<String, String> {
    if !cfg!(windows) {
        return Err("Gibt es nur unter Windows".into());
    }
    if major(&installed()) >= MIN {
        return Ok(installed());
    }
    let dir = std::env::temp_dir().join(format!("bl0kz-webview-{}", std::process::id()));
    let mut code = if ist_x64() { download(&dir, URL_VOLL, 40_000_000, melde) } else { Err(String::new()) }
        .or_else(|_| download(&dir, URL, 500_000, melde))
        .and_then(|exe| run_admin(&exe, "/silent /install", melde));
    let _ = std::fs::remove_dir_all(&dir);
    if code.is_ok() && major(&installed()) < MIN {
        // Schon vorhanden, aber alt: dann über den Updater von Microsoft Edge
        let pf = std::env::var("ProgramFiles(x86)").unwrap_or_else(|_| r"C:\Program Files (x86)".into());
        let up = PathBuf::from(pf).join(r"Microsoft\EdgeUpdate\MicrosoftEdgeUpdate.exe");
        if up.is_file() {
            code = run_admin(&up, &format!("/silent /install \"appguid={ID}&needsadmin=True\""), melde);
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
///
/// `datei`: Dort steht für das Installationsprogramm laufend der Stand. Zeile 1 = Zahl
/// (0–1000 geladen in Promille, 2000 = Windows fragt, 3000 = wird installiert, 9000 = geklappt, 9001 = Fehler), Zeile 2 = „78 / 181 MB“.
pub fn cli(arg: &str, datei: Option<&str>) -> i32 {
    let schreib = |zahl: u64, text: String| {
        if let Some(d) = datei {
            let neu = format!("{d}.neu");
            if std::fs::write(&neu, format!("{zahl}\r\n{text}\r\n")).is_ok() {
                // Liest das Installationsprogramm gerade, kurz warten und noch einmal
                for _ in 0..20 {
                    if std::fs::rename(&neu, d).is_ok() {
                        break;
                    }
                    std::thread::sleep(Duration::from_millis(25));
                }
            }
        }
    };
    match arg {
        "--webview-check" => i32::from(major(&installed()) < MIN),
        "--webview-update" => {
            let melde = |abschnitt: &str, done: u64, total: u64| match abschnitt {
                "laden" if total > 0 => schreib(done * 1000 / total, format!("{} / {} MB", done / 1_000_000, total / 1_000_000)),
                "laden" => schreib(0, format!("{} MB", done / 1_000_000)),
                "erlauben" => schreib(2000, String::new()),
                _ => schreib(3000, String::new()),
            };
            let ok = std::panic::catch_unwind(std::panic::AssertUnwindSafe(|| update(&melde))).is_ok_and(|r| r.is_ok());
            schreib(if ok { 9000 } else { 9001 }, String::new());
            i32::from(!ok)
        }
        _ => 2,
    }
}
