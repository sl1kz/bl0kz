//! Gamepad: Controller lesen (unsichtbares Hilfsfenster), Modelle verwalten, Befehle für die Oberfläche.
//! Gelesen wird über die Gamepad-Schnittstelle von WebView2: Sie kennt die Tastenbelegung aller
//! gängigen Controller und liefert auch dann Werte, wenn gerade ein Spiel im Vordergrund ist.

use crate::padserver;
use serde_json::{json, Value};
use std::fs;
use std::path::PathBuf;
use std::sync::atomic::{AtomicBool, Ordering};
use std::sync::Arc;
use tauri::{Emitter, Manager};

static SEND: AtomicBool = AtomicBool::new(false);
static LIVE: AtomicBool = AtomicBool::new(false);
static WANT: AtomicBool = AtomicBool::new(false);
const WIN: &str = "padin";
const FARBEN: [&str; 8] = ["gehaeuse", "innen", "tasten", "druck", "licht", "haut", "aermel", "nagel"];

/// Farben der hier angelegten Gamepads, die mitgeschickt werden: ((true, Spieler) / (false, Controller-Nummer) oder „egal welcher“, Farben)
/// Für welchen Controller (Spieler oder Nummer), seine Farben, alle Einstellungen als Link-Text
type Aussehen = (Option<(bool, u8)>, Value, Option<String>);
fn colors() -> &'static std::sync::Mutex<Vec<Aussehen>> {
    static C: std::sync::OnceLock<std::sync::Mutex<Vec<Aussehen>>> = std::sync::OnceLock::new();
    C.get_or_init(Default::default)
}
/// Nur bekannte Farben im Format #rrggbb durchlassen
fn clean_colors(v: &Value) -> Option<Value> {
    let o = v.as_object()?;
    let mut out = serde_json::Map::new();
    for k in FARBEN {
        if let Some(c) = o.get(k).and_then(|c| c.as_str()) {
            if c.len() == 7 && c.starts_with('#') && c[1..].bytes().all(|b| b.is_ascii_hexdigit()) {
                out.insert(k.into(), json!(c));
            }
        }
    }
    Some(Value::Object(out))
}
/// Einstellungen eines Gamepads im Link-Format (typ=ps5&haende=an …): nur harmlose Zeichen, nicht zu lang
fn clean_cfg(v: &Value) -> Option<String> {
    let s = v.as_str()?;
    (s.len() <= 1800 && s.bytes().all(|b| b.is_ascii_alphanumeric() || b"=&%~,:._-!*'()".contains(&b))).then(|| s.to_string())
}
fn spieler() -> std::sync::MutexGuard<'static, crate::padspieler::Spieler> {
    static S: std::sync::OnceLock<std::sync::Mutex<crate::padspieler::Spieler>> = std::sync::OnceLock::new();
    S.get_or_init(Default::default).lock().unwrap_or_else(|e| e.into_inner())
}
fn spieler_melden(app: &tauri::AppHandle) {
    let v = {
        let s = spieler();
        json!({ "jetzt": s.jetzt.iter().map(|x| x.as_ref().map(|y| json!({ "n": y.0, "name": y.1 }))).collect::<Vec<_>>(), "merk": s.merk })
    };
    let _ = app.emit("pad-spieler", v);
}
/// Controller n (dieses PCs) einem Spieler zuweisen (platz 1–4); ohne n nur den Stand melden
#[tauri::command]
pub fn pad_spieler(app: tauri::AppHandle, platz: Option<usize>, n: Option<u8>) {
    if let (Some(p), Some(n)) = (platz, n) {
        spieler().zuweisen(p, n);
    }
    spieler_melden(&app);
}
/// Beim Start: Welche Controller saßen zuletzt auf welchem Platz?
#[tauri::command]
pub fn pad_spieler_merk(namen: Vec<String>) {
    let mut s = spieler();
    for (i, n) in namen.into_iter().take(crate::padspieler::PLAETZE).enumerate() {
        if s.jetzt[i].is_none() {
            s.merk[i] = n.chars().take(80).collect();
        }
    }
}
fn colors_for(n: u8, sp: Option<u8>) -> (Value, Option<String>) {
    let Ok(c) = colors().lock() else { return (Value::Null, None) };
    c.iter().find(|x| x.0 == sp.map(|s| (true, s)) && sp.is_some()).or_else(|| c.iter().find(|x| x.0 == Some((false, n)))).or_else(|| c.iter().find(|x| x.0.is_none())).map(|x| (x.1.clone(), x.2.clone())).unwrap_or((Value::Null, None))
}

/// Eigene Logos für die Anzeige (Nummer → PNG). Gespeichert sind sie bei den Gamepads in state.json, hier liegen sie nur bereit
fn logos() -> &'static std::sync::Mutex<std::collections::HashMap<String, Vec<u8>>> {
    static L: std::sync::OnceLock<std::sync::Mutex<std::collections::HashMap<String, Vec<u8>>>> = std::sync::OnceLock::new();
    L.get_or_init(Default::default)
}
#[tauri::command]
pub fn pad_logo(id: String, data: String) -> Result<(), String> {
    use base64::Engine;
    let id = clean(&id);
    let b = base64::engine::general_purpose::STANDARD.decode(data.trim()).map_err(|e| format!("Logo: {e}"))?;
    if id.is_empty() || b.len() > 2_000_000 || !b.starts_with(b"\x89PNG\r\n\x1a\n") {
        return Err("Logo ist keine PNG-Datei oder zu groß".into());
    }
    let mut l = logos().lock().map_err(|e| e.to_string())?;
    if l.len() >= 64 && !l.contains_key(&id) {
        l.clear();
    }
    l.insert(id.clone(), b);
    drop(l);
    padserver::logo(&id);
    Ok(())
}
fn models_dir(app: &tauri::AppHandle) -> Result<PathBuf, String> {
    let d = crate::data_dir(app)?.join("Gamepad-Modelle");
    fs::create_dir_all(&d).map_err(|e| e.to_string())?;
    Ok(d)
}
fn clean(id: &str) -> String {
    id.chars().filter(|c| c.is_ascii_alphanumeric() || *c == '-' || *c == '_').take(60).collect()
}
fn model_file(app: &tauri::AppHandle, id: &str) -> Option<Vec<u8>> {
    let d = models_dir(app).ok()?;
    fs::read(d.join(format!("{}.json", clean(id)))).ok()
}

/// Server für die OBS-Browserquellen starten. Gibt den Anschluss zurück.
#[tauri::command]
pub fn pad_start(app: tauri::AppHandle) -> Result<u16, String> {
    padserver::set_pc(&crate::link::own_id());
    let a = app.clone();
    padserver::start(Arc::new(move |p: &str| {
        let f = p.strip_prefix("/gamepad/").unwrap_or("");
        const JS: &str = "text/javascript; charset=utf-8";
        if let Some(id) = f.strip_prefix("modell/").and_then(|x| x.strip_suffix(".json")) {
            return model_file(&a, id).map(|b| (b, "application/json; charset=utf-8"));
        }
        if let Some(id) = f.strip_prefix("logo/").and_then(|x| x.strip_suffix(".png")) {
            return logos().lock().ok()?.get(id).cloned().map(|b| (b, "image/png"));
        }
        let (file, typ) = match f {
            "" | "index.html" => ("pad/pad.html", "text/html; charset=utf-8"),
            "three.min.js" => ("pad/three.min.js", JS),
            "formen.js" => ("pad/formen.js", JS),
            "innen.js" => ("pad/innen.js", JS),
            "pad3d.js" => ("pad/pad3d.js", JS),
            "pad.js" => ("pad/pad.js", JS),
            "modelle/hand.json" => ("pad/modelle/hand.json", "application/json; charset=utf-8"),
            "modelle/flach-ps5.json" => ("pad/modelle/flach-ps5.json", "application/json; charset=utf-8"),
            "modelle/flach-ps4.json" => ("pad/modelle/flach-ps4.json", "application/json; charset=utf-8"),
            "modelle/flach-ps3.json" => ("pad/modelle/flach-ps3.json", "application/json; charset=utf-8"),
            "modelle/flach-ps2.json" => ("pad/modelle/flach-ps2.json", "application/json; charset=utf-8"),
            "modelle/flach-ps1d.json" => ("pad/modelle/flach-ps1d.json", "application/json; charset=utf-8"),
            "modelle/flach-ps1.json" => ("pad/modelle/flach-ps1.json", "application/json; charset=utf-8"),
            "modelle/flach-joycon.json" => ("pad/modelle/flach-joycon.json", "application/json; charset=utf-8"),
            "modelle/flach-joyconl.json" => ("pad/modelle/flach-joyconl.json", "application/json; charset=utf-8"),
            "modelle/flach-joyconr.json" => ("pad/modelle/flach-joyconr.json", "application/json; charset=utf-8"),
            "modelle/flach-gc.json" => ("pad/modelle/flach-gc.json", "application/json; charset=utf-8"),
            "modelle/flach-n64.json" => ("pad/modelle/flach-n64.json", "application/json; charset=utf-8"),
            "modelle/xbox.json" => ("pad/modelle/xbox.json", "application/json; charset=utf-8"),
            "modelle/flach-xbox.json" => ("pad/modelle/flach-xbox.json", "application/json; charset=utf-8"),
            "modelle/xboxs.json" => ("pad/modelle/xboxs.json", "application/json; charset=utf-8"),
            "modelle/flach-xboxs.json" => ("pad/modelle/flach-xboxs.json", "application/json; charset=utf-8"),
            "modelle/elite.json" => ("pad/modelle/elite.json", "application/json; charset=utf-8"),
            "modelle/flach-elite.json" => ("pad/modelle/flach-elite.json", "application/json; charset=utf-8"),
            "modelle/snes.json" => ("pad/modelle/snes.json", "application/json; charset=utf-8"),
            "modelle/flach-snes.json" => ("pad/modelle/flach-snes.json", "application/json; charset=utf-8"),
            "modelle/x360.json" => ("pad/modelle/x360.json", "application/json; charset=utf-8"),
            "modelle/flach-x360.json" => ("pad/modelle/flach-x360.json", "application/json; charset=utf-8"),
            "modelle/wii.json" => ("pad/modelle/wii.json", "application/json; charset=utf-8"),
            "modelle/flach-wii.json" => ("pad/modelle/flach-wii.json", "application/json; charset=utf-8"),
            "modelle/ps1.json" => ("pad/modelle/ps1.json", "application/json; charset=utf-8"),
            "modelle/ps3.json" => ("pad/modelle/ps3.json", "application/json; charset=utf-8"),
            "modelle/n64.json" => ("pad/modelle/n64.json", "application/json; charset=utf-8"),
            "modelle/joycon.json" => ("pad/modelle/joycon.json", "application/json; charset=utf-8"),
            "modelle/joyconl.json" => ("pad/modelle/joyconl.json", "application/json; charset=utf-8"),
            "modelle/joyconr.json" => ("pad/modelle/joyconr.json", "application/json; charset=utf-8"),
            "modelle/gc.json" => ("pad/modelle/gc.json", "application/json; charset=utf-8"),
            "modelle/ps5.json" => ("pad/modelle/ps5.json", "application/json; charset=utf-8"),
            "modelle/ps4.json" => ("pad/modelle/ps4.json", "application/json; charset=utf-8"),
            _ => return None,
        };
        a.asset_resolver().get(file.to_string()).map(|x| (x.bytes, typ))
    }))
}

/// Hilfsfenster an oder aus: Es liest die Controller dieses PCs.
#[tauri::command]
pub async fn pad_input(app: tauri::AppHandle, on: bool) -> Result<(), String> {
    WANT.store(on, Ordering::SeqCst);
    if !on {
        if let Some(w) = app.get_webview_window(WIN) {
            let _ = w.destroy();
        }
        padserver::gone("lokal", None);
        spieler().alle_weg();
        spieler_melden(&app);
        return Ok(());
    }
    if app.get_webview_window(WIN).is_some() {
        return Ok(());
    }
    // eigener Browser-Speicher, weil dieses Fenster andere Browser-Schalter braucht (nicht einschlafen, wenn es niemand sieht)
    let dir = app.path().app_local_data_dir().map_err(|e| e.to_string())?.join("gamepad-web");
    fs::create_dir_all(&dir).map_err(|e| e.to_string())?;
    let b = tauri::WebviewWindowBuilder::new(&app, WIN, tauri::WebviewUrl::App("pad/eingabe.html".into()))
        .title("bl0kz Gamepad-Eingabe")
        .inner_size(160.0, 120.0)
        .position(-4000.0, -4000.0)
        .decorations(false)
        .resizable(false)
        .skip_taskbar(true)
        .focused(false)
        .shadow(false)
        .data_directory(dir)
        .visible(false);
    #[cfg(windows)]
    let b = b.additional_browser_args("--disable-features=msWebOOUI,msPdfOOUI,msSmartScreenProtection,CalculateNativeWinOcclusion --disable-backgrounding-occluded-windows --disable-background-timer-throttling --disable-renderer-backgrounding");
    let w = b.build().map_err(|e| e.to_string())?;
    // Windows schiebt Fenster außerhalb des Bildschirms gern zurück: deshalb zusätzlich ganz durchsichtig und nicht anklickbar
    #[cfg(windows)]
    unsichtbar(&w)?;
    #[cfg(not(windows))]
    let _ = w.show();
    Ok(())
}

/// Fenster bleibt für WebView2 „sichtbar“ (sonst liefert es keine Controller-Werte), ist aber für den Nutzer nicht zu sehen.
#[cfg(windows)]
fn unsichtbar(w: &tauri::WebviewWindow) -> Result<(), String> {
    use windows_sys::Win32::Foundation::HWND;
    use windows_sys::Win32::UI::WindowsAndMessaging::*;
    let h = w.hwnd().map_err(|e| e.to_string())?.0 as isize as HWND;
    unsafe {
        let ex = GetWindowLongPtrW(h, GWL_EXSTYLE) as u32;
        let neu = (ex | WS_EX_LAYERED | WS_EX_TRANSPARENT | WS_EX_TOOLWINDOW | WS_EX_NOACTIVATE) & !WS_EX_APPWINDOW;
        SetWindowLongPtrW(h, GWL_EXSTYLE, neu as isize);
        SetLayeredWindowAttributes(h, 0, 0, LWA_ALPHA);
        SetWindowPos(h, HWND_BOTTOM, -20000, -20000, 8, 8, SWP_NOACTIVATE | SWP_SHOWWINDOW);
        ShowWindow(h, SW_SHOWNOACTIVATE);
        SetWindowPos(h, HWND_BOTTOM, -20000, -20000, 8, 8, SWP_NOACTIVATE);
    }
    Ok(())
}

/// Vom Hilfsfenster: Stand eines Controllers an diesem PC
#[tauri::command]
pub fn pad_melde(app: tauri::AppHandle, n: u8, name: String, b: Vec<f32>, a: Vec<f32>, weg: Option<bool>) {
    // Wii-Fernbedienungen liest wiimote.rs; was der Browser davon meldet, ist unbrauchbar
    let wii = |n: &str| { let n = n.to_lowercase(); n.contains("057e") && (n.contains("product: 0306") || n.contains("product: 0330")) };
    if n >= crate::wiimote::AB || wii(&name) {
        return;
    }
    melde(&app, n, name, b, a, weg.unwrap_or(false), None);
}
/// haltung = [Bewegung, linker Teil, rechter Teil], wenn der Sensor gleich mitkommt (Wii-Fernbedienung)
fn melde(app: &tauri::AppHandle, n: u8, name: String, b: Vec<f32>, a: Vec<f32>, weg: bool, haltung: Option<[Option<[f32; 3]>; 3]>) {
    if !WANT.load(Ordering::SeqCst) || n > 15 || b.len() > 64 || a.len() > 32 {
        return;
    }
    let r = |v: &[f32]| -> Vec<f64> { v.iter().map(|x| ((*x as f64) * 1000.0).round() / 1000.0).collect() };
    let (b, a) = (r(&b), r(&a));
    let name: String = name.chars().take(80).collect();
    {
        let mut l = letzte();
        if weg {
            l.remove(&n);
        } else {
            let (bw, joy) = haltung.map(|h| (h[0], [h[1], h[2]])).or_else(|| l.get(&n).map(|x| (x.bw, x.joy))).unwrap_or_default();
            l.insert(n, Stand { name: name.clone(), b: b.clone(), a: a.clone(), bw, joy });
        }
    }
    // Spielerplatz bestimmen (Sperre vor dem Melden wieder freigeben)
    let (neu, sp) = {
        let mut s = spieler();
        let neu = if weg { s.weg(n) } else { s.da(n, &name) };
        (neu, s.von(n))
    };
    if neu {
        spieler_melden(app);
    }
    if weg {
        padserver::gone("lokal", Some(n));
    } else {
        verteilen(app, n, sp);
        return;
    }
    if LIVE.load(Ordering::SeqCst) {
        let _ = app.emit("pad-in", json!({ "q": "lokal", "n": n, "s": sp, "name": name, "b": b, "a": a, "weg": weg }));
    }
    if SEND.load(Ordering::SeqCst) {
        let (f, k) = colors_for(n, sp);
        crate::link::send_pad(&json!({ "n": n, "s": sp, "name": name, "b": b, "a": a, "weg": weg, "f": f, "k": k }));
    }
}

/// Letzter Stand der Controller an diesem PC, bw = Haltung vom Bewegungssensor [neigen, rollen, schwenken] in Grad,
/// joy = dasselbe für den linken und rechten Joy-Con eines Paars
struct Stand {
    name: String,
    b: Vec<f64>,
    a: Vec<f64>,
    bw: Option<[f32; 3]>,
    joy: [Option<[f32; 3]>; 2],
}
impl Stand {
    /// drei Werte oder bei einem Joy-Con-Paar sechs (erst links, dann rechts)
    fn haltung(&self) -> Option<Vec<f32>> {
        if self.joy.iter().any(|x| x.is_some()) {
            return Some(self.joy.iter().flat_map(|x| x.unwrap_or_default()).collect());
        }
        self.bw.map(|x| x.to_vec())
    }
}
fn letzte() -> std::sync::MutexGuard<'static, std::collections::BTreeMap<u8, Stand>> {
    static L: std::sync::Mutex<std::collections::BTreeMap<u8, Stand>> = std::sync::Mutex::new(std::collections::BTreeMap::new());
    L.lock().unwrap_or_else(|e| e.into_inner())
}
/// Stand eines Controllers an die Anzeigen, die Oberfläche und (wenn gewünscht) ins Netzwerk schicken
fn verteilen(app: &tauri::AppHandle, n: u8, sp: Option<u8>) {
    let mut v = {
        let l = letzte();
        let Some(s) = l.get(&n) else { return };
        let mut v = json!({ "t": "e", "q": "lokal", "n": n, "s": sp, "name": s.name, "b": s.b, "a": s.a });
        if let Some(bw) = s.haltung() {
            v["bw"] = json!(bw);
        }
        v
    };
    padserver::input("lokal", n, v.to_string());
    v["weg"] = false.into();
    if LIVE.load(Ordering::SeqCst) {
        let _ = app.emit("pad-in", &v);
    }
    if SEND.load(Ordering::SeqCst) {
        let (f, k) = colors_for(n, sp);
        v["f"] = f;
        v["k"] = json!(k);
        crate::link::send_pad(&v);
    }
}
/// Zu welchem Controller gehört der Sensor? Erst nach der Kennung im Namen, sonst, wenn es nur je einen gibt, dieser
/// (Steam und DS4Windows geben einen PS-Controller als Xbox-Controller aus)
fn gyro_ziel(namen: &[(u8, String)], pid: u16, nr: usize, alle: usize) -> Option<u8> {
    let k = format!("{pid:04x}");
    let p: Vec<u8> = namen.iter().filter(|(_, n)| { let n = n.to_lowercase(); n.contains("054c") && n.contains(&k) }).map(|x| x.0).collect();
    p.get(nr).copied().or_else(|| (p.is_empty() && alle == 1 && namen.len() == 1).then(|| namen[0].0))
}
/// Dasselbe für einen Joy-Con: Der Browser fasst links und rechts zu einem Controller zusammen („Joy-Con L+R“, Kennung 200e).
/// Zurück kommt der Controller und ob der Joy-Con zu einem Paar gehört
fn joy_ziel(namen: &[(u8, String)], pid: u16, nr: usize, alle: usize) -> Option<(u8, bool)> {
    let mit = |k: &str| -> Vec<u8> { namen.iter().filter(|(_, n)| { let n = n.to_lowercase(); n.contains("057e") && n.contains(k) }).map(|x| x.0).collect() };
    let (paare, einzeln) = (mit("200e"), mit(&format!("{pid:04x}")));
    if let Some(n) = paare.get(nr) {
        return Some((*n, true));
    }
    if let Some(n) = einzeln.get(nr - paare.len()) {
        return Some((*n, false));
    }
    // Steam und BetterJoy geben ein Paar als Xbox-Controller aus
    (paare.is_empty() && einzeln.is_empty() && alle == 1 && namen.len() == 1).then(|| (namen[0].0, true))
}
/// Wird ein einzelner Joy-Con quer gehalten angezeigt?
static QUER: AtomicBool = AtomicBool::new(false);
/// Bewegungssensor mitlesen, solange ihn ein Gamepad braucht. joycon = Sensor der Joy-Cons selbst einschalten
#[tauri::command]
pub fn pad_gyro(app: tauri::AppHandle, on: bool, joycon: Option<bool>, quer: Option<bool>) {
    crate::gyro::joy_darf(on && joycon.unwrap_or(false));
    QUER.store(quer.unwrap_or(false), Ordering::SeqCst);
    crate::gyro::setzen(on, move |pid, nr, alle, m| {
        let n = {
            let mut l = letzte();
            let namen: Vec<(u8, String)> = l.iter().map(|(k, s)| (*k, s.name.clone())).collect();
            if crate::gyro::joycon(pid) {
                let Some((n, paar)) = joy_ziel(&namen, pid, nr, alle) else { return };
                if let Some(s) = l.get_mut(&n) {
                    if paar {
                        s.bw = None;
                        s.joy[(pid == crate::gyro::JOY_R) as usize] = m.map(|x| x.auf);
                    } else {
                        s.joy = [None; 2];
                        s.bw = m.map(|x| if QUER.load(Ordering::SeqCst) { x.quer.unwrap_or(x.auf) } else { x.auf });
                    }
                }
                n
            } else {
                let Some(n) = gyro_ziel(&namen, pid, nr, alle) else { return };
                if let Some(s) = l.get_mut(&n) {
                    s.bw = m.map(|x| x.auf);
                }
                n
            }
        };
        let sp = spieler().von(n);
        verteilen(&app, n, sp);
    });
}

/// Echte Wii-Fernbedienungen auslesen (Tasten, Nunchuk und Bewegung)
#[tauri::command]
pub fn pad_wii(app: tauri::AppHandle, on: bool) {
    crate::wiimote::setzen(on, move |nr, pid, s| {
        let (n, name) = (crate::wiimote::AB + nr, format!("Wii-Fernbedienung (Vendor: 057e Product: {pid:04x})"));
        match s {
            // Mit Nunchuk bekommt jede Hand ihre eigene Bewegung, ohne gilt sie nur für die Fernbedienung
            Some(s) => melde(&app, n, name, s.b.to_vec(), s.a.to_vec(), false, Some(if s.nunchuk.is_some() { [None, s.nunchuk, s.fern] } else { [s.fern, None, None] })),
            None => melde(&app, n, name, vec![], vec![], true, None),
        }
    });
}

/// Von einem anderen bl0kz im Netzwerk (link.rs hat Absender und Code schon geprüft)
pub fn from_net(app: &tauri::AppHandle, peer: &str, pc: &str, v: &Value) {
    let n = v["n"].as_u64().unwrap_or(99);
    let nums = |k: &str, max: usize| -> Vec<f64> { v[k].as_array().map(|x| x.iter().take(max).map(|y| y.as_f64().unwrap_or(0.0)).collect()).unwrap_or_default() };
    if n > 15 {
        return;
    }
    let (b, a, weg) = (nums("b", 64), nums("a", 32), v["weg"].as_bool().unwrap_or(false));
    let name: String = v["name"].as_str().unwrap_or("").chars().take(80).collect();
    let f = clean_colors(&v["f"]).unwrap_or(Value::Null);
    let k = clean_cfg(&v["k"]);
    let bw = Some(nums("bw", 6)).filter(|x| x.len() == 3 || x.len() == 6);
    let sp = v["s"].as_u64().filter(|s| (1..=4).contains(s));
    if weg {
        padserver::gone(peer, Some(n as u8));
    } else {
        padserver::input(peer, n as u8, json!({ "t": "e", "q": peer, "n": n, "s": sp, "name": name, "b": b, "a": a, "bw": bw, "f": f, "k": k }).to_string());
    }
    if LIVE.load(Ordering::SeqCst) {
        let _ = app.emit("pad-in", json!({ "q": peer, "pc": pc, "n": n, "s": sp, "name": name, "b": b, "a": a, "bw": bw, "weg": weg, "f": f, "k": k }));
    }
}
/// Anderer PC nicht mehr da: Tasten loslassen
pub fn net_lost(peer: &str) {
    padserver::gone(peer, None);
}

/// senden = Controller dieses PCs ins Netzwerk schicken, live = Oberfläche will mitlesen, farben = [{ n oder s, f }] zum Mitschicken
#[tauri::command]
pub fn pad_cfg(senden: bool, live: bool, farben: Option<Vec<Value>>) {
    if let Ok(mut c) = colors().lock() {
        *c = farben.unwrap_or_default().iter().filter_map(|x| Some((x["s"].as_u64().map(|s| (true, s as u8)).or(x["n"].as_u64().map(|n| (false, n as u8))), clean_colors(&x["f"])?, clean_cfg(&x["k"])))).take(32).collect();
    }
    SEND.store(senden, Ordering::SeqCst);
    LIVE.store(live, Ordering::SeqCst);
}

/// Wie geht es den Anzeigen (OBS)?
#[tauri::command]
pub fn pad_stand() -> Vec<Value> {
    padserver::stand()
}

#[tauri::command]
pub fn pad_show(id: String, an: bool, art: String, ms: u32) {
    padserver::show(&id, an, &art, ms.min(60_000));
}

/// Installierte Modellpakete (Ordner Daten/Gamepad-Modelle)
#[tauri::command]
pub async fn pad_models(app: tauri::AppHandle) -> Result<Vec<Value>, String> {
    let mut out = vec![];
    for e in fs::read_dir(models_dir(&app)?).map_err(|e| e.to_string())?.flatten() {
        let id = e.path().file_stem().map(|s| s.to_string_lossy().to_string()).unwrap_or_default();
        if let Some(v) = fs::read(e.path()).ok().and_then(|t| serde_json::from_slice::<Value>(&t).ok()) {
            if v["art"] == "bl0kz-gamepad-modell" {
                out.push(json!({ "id": id, "name": v["name"], "typ": v["typ"], "hand": v["hand"].is_object(), "teile": v["teile"].is_object() }));
            }
        }
    }
    Ok(out)
}
#[tauri::command]
pub async fn pad_model_save(app: tauri::AppHandle, data: String) -> Result<String, String> {
    if data.len() > 80_000_000 {
        return Err("Die Datei ist zu groß (höchstens 80 MB)".into());
    }
    let v: Value = serde_json::from_str(&data).map_err(|_| "Das ist kein bl0kz-Modellpaket".to_string())?;
    if v["art"] != "bl0kz-gamepad-modell" || !(v["teile"].is_object() || v["hand"].is_object()) {
        return Err("Das ist kein bl0kz-Modellpaket".into());
    }
    let id = clean(v["id"].as_str().unwrap_or(""));
    if id.is_empty() {
        return Err("Dem Modellpaket fehlt der Name".into());
    }
    fs::write(models_dir(&app)?.join(format!("{id}.json")), data).map_err(|e| e.to_string())?;
    Ok(id)
}
#[tauri::command]
pub fn pad_model_delete(app: tauri::AppHandle, id: String) -> Result<(), String> {
    fs::remove_file(models_dir(&app)?.join(format!("{}.json", clean(&id)))).map_err(|e| e.to_string())
}

#[cfg(test)]
mod tests {
    use super::{gyro_ziel, joy_ziel};
    #[test]
    fn joycon_zum_richtigen_controller() {
        let l = |x: &[(u8, &str)]| x.iter().map(|(n, s)| (*n, s.to_string())).collect::<Vec<_>>();
        let paar = "Joy-Con L+R (STANDARD GAMEPAD Vendor: 057e Product: 200e)";
        let (li, re) = ("Joy-Con (L) (STANDARD GAMEPAD Vendor: 057e Product: 2006)", "Joy-Con (R) (STANDARD GAMEPAD Vendor: 057e Product: 2007)");
        let xb = "Xbox 360 Controller (XInput STANDARD GAMEPAD)";
        assert_eq!(joy_ziel(&l(&[(0, xb), (2, paar)]), 0x2006, 0, 1), Some((2, true)));
        assert_eq!(joy_ziel(&l(&[(0, xb), (2, paar)]), 0x2007, 0, 1), Some((2, true)));
        assert_eq!(joy_ziel(&l(&[(1, li)]), 0x2006, 0, 1), Some((1, false)));
        assert_eq!(joy_ziel(&l(&[(1, paar), (2, re)]), 0x2007, 1, 2), Some((2, false)));
        assert_eq!(joy_ziel(&l(&[(0, xb)]), 0x2007, 0, 1), Some((0, true)));
        assert_eq!(joy_ziel(&l(&[(0, xb), (1, xb)]), 0x2007, 0, 1), None);
        assert_eq!(joy_ziel(&l(&[]), 0x2007, 0, 1), None);
    }
    #[test]
    fn sensor_zum_richtigen_controller() {
        let l = |x: &[(u8, &str)]| x.iter().map(|(n, s)| (*n, s.to_string())).collect::<Vec<_>>();
        let ps = "DualSense Wireless Controller (STANDARD GAMEPAD Vendor: 054c Product: 0ce6)";
        let xb = "Xbox 360 Controller (XInput STANDARD GAMEPAD)";
        assert_eq!(gyro_ziel(&l(&[(0, xb), (1, ps), (3, ps)]), 0x0ce6, 0, 2), Some(1));
        assert_eq!(gyro_ziel(&l(&[(0, xb), (1, ps), (3, ps)]), 0x0ce6, 1, 2), Some(3));
        assert_eq!(gyro_ziel(&l(&[(0, xb)]), 0x0ce6, 0, 1), Some(0)); // Steam gibt ihn als Xbox-Controller aus
        assert_eq!(gyro_ziel(&l(&[(0, xb), (1, xb)]), 0x0ce6, 0, 1), None);
        assert_eq!(gyro_ziel(&l(&[]), 0x0ce6, 0, 1), None);
    }
}
