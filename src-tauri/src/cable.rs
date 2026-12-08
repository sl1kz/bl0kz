// Virtuelle Kabel (z. B. VB-Cable) für Sound Link
//
// Ein Empfangs-Block mit „Als Mikrofon“ spielt auf die Wiedergabe-Seite eines freien Kabels („CABLE Input“).
// Spiele und Discord sehen die Aufnahme-Seite („CABLE Output“) als Mikrofon. Diese bekommt den Namen des Blocks,
// Windows zeigt dann „Blockname (VB-Audio Virtual Cable)“.
//
// Umbenennen braucht unter Windows meist Administrator-Rechte. Klappt es ohne nicht, startet sich bl0kz einmal kurz
// mit Administrator-Rechten (Windows fragt nach) und erledigt nur das (Aufruf mit --cable).

use serde_json::{json, Value};

pub enum Fail {
    Denied,
    Other(String),
}

fn hex(s: &str) -> String {
    s.bytes().map(|b| format!("{b:02x}")).collect()
}
fn unhex(s: &str) -> Option<String> {
    let b: Option<Vec<u8>> = (0..s.len() / 2).map(|i| u8::from_str_radix(s.get(i * 2..i * 2 + 2)?, 16).ok()).collect();
    String::from_utf8(b?).ok()
}

/// Alle Kabel: Namen der Wiedergabe-Seite, zu der es eine passende Aufnahme-Seite gibt
pub fn pairs() -> Vec<String> {
    imp::pairs()
}

/// Aufnahme-Seite des Kabels umbenennen (name leer = ursprünglicher Name). Gibt den neuen vollen Namen zurück.
pub fn rename_any(out: &str, name: &str) -> Result<String, String> {
    match imp::rename(out, name) {
        Ok(n) => Ok(n),
        Err(Fail::Other(e)) => Err(e),
        Err(Fail::Denied) => elevated(out, name),
    }
}

fn elevated(out: &str, name: &str) -> Result<String, String> {
    let exe = std::env::current_exe().map_err(|e| e.to_string())?;
    let arg = hex(&json!({"out": out, "name": name}).to_string());
    let res = std::env::temp_dir().join(format!("bl0kz-cable-{}.txt", std::process::id()));
    let _ = std::fs::remove_file(&res);
    let q = |p: &std::path::Path| p.to_string_lossy().replace('\'', "''");
    let ps = format!(
        "try {{ $p = Start-Process -FilePath '{}' -ArgumentList '--cable','{}','{}' -Verb RunAs -Wait -PassThru -WindowStyle Hidden; exit $p.ExitCode }} catch {{ exit 9 }}",
        q(&exe),
        arg,
        hex(&res.to_string_lossy())
    );
    let mut cmd = std::process::Command::new("powershell");
    cmd.args(["-NoProfile", "-NonInteractive", "-Command", &ps]);
    #[cfg(windows)]
    {
        use std::os::windows::process::CommandExt;
        cmd.creation_flags(0x0800_0000);
    }
    let st = cmd.status().map_err(|e| format!("Administrator-Start: {e}"))?;
    let txt = std::fs::read_to_string(&res).unwrap_or_default();
    let _ = std::fs::remove_file(&res);
    match st.code() {
        Some(0) => Ok(txt),
        Some(9) => Err("abgebrochen – ohne Administrator-Rechte kann Windows das Mikrofon nicht umbenennen".into()),
        _ => Err(if txt.is_empty() { "Umbenennen hat nicht geklappt".into() } else { txt }),
    }
}

/// Aufruf mit --cable <hex-json> <hex-ergebnisdatei> (läuft mit Administrator-Rechten)
pub fn cli(args: &[String]) -> i32 {
    let (Some(a), Some(f)) = (args.first().and_then(|s| unhex(s)), args.get(1).and_then(|s| unhex(s))) else { return 2 };
    let v: Value = serde_json::from_str(&a).unwrap_or(Value::Null);
    let r = imp::rename(v["out"].as_str().unwrap_or(""), v["name"].as_str().unwrap_or(""));
    let (code, txt) = match r {
        Ok(n) => (0, n),
        Err(Fail::Denied) => (3, "Windows erlaubt das Umbenennen auch mit Administrator-Rechten nicht".to_string()),
        Err(Fail::Other(e)) => (2, e),
    };
    let _ = std::fs::write(f, txt);
    code
}

/// Name der eigenen Tonsitzung (so heißt der Block z. B. in der Windows-Lautstärkemischung)
pub fn session_name(render: bool, dev: &str, name: &str) {
    imp::session_name(render, dev, name);
}

#[cfg(not(windows))]
mod imp {
    use super::Fail;
    pub fn pairs() -> Vec<String> {
        vec![]
    }
    pub fn rename(_out: &str, _name: &str) -> Result<String, Fail> {
        Err(Fail::Other("Nur unter Windows möglich".into()))
    }
    pub fn session_name(_render: bool, _dev: &str, _name: &str) {}
}

#[cfg(windows)]
mod imp {
    use super::Fail;
    use windows::core::{Interface, HSTRING, PWSTR};
    use windows::Win32::System::Com::StructuredStorage::PROPVARIANT;
    use windows::Win32::Devices::FunctionDiscovery::{PKEY_DeviceInterface_FriendlyName, PKEY_Device_DeviceDesc, PKEY_Device_FriendlyName};
    use windows::Win32::Foundation::E_ACCESSDENIED;
    use windows::Win32::Media::Audio::{eCapture, eConsole, eRender, IAudioSessionControl2, IAudioSessionManager2, IMMDevice, IMMDeviceEnumerator, MMDeviceEnumerator, DEVICE_STATE_ACTIVE};
    use windows::Win32::System::Com::{CoCreateInstance, CoInitializeEx, CLSCTX_ALL, COINIT_MULTITHREADED, STGM_READ, STGM_READWRITE};
    use windows::Win32::UI::Shell::PropertiesSystem::IPropertyStore;

    /// Speicherbild eines PROPVARIANT (64 Bit): Typ + Zeiger auf Text
    #[repr(C)]
    struct RawPv {
        vt: u16,
        r1: u16,
        r2: u16,
        r3: u16,
        p: *mut u16,
        pad: usize,
    }
    const VT_LPWSTR: u16 = 31;

    fn e(x: windows::core::Error) -> Fail {
        if x.code() == E_ACCESSDENIED {
            Fail::Denied
        } else {
            Fail::Other(format!("Windows: {x}"))
        }
    }

    unsafe fn get<K>(store: &IPropertyStore, key: &K) -> String {
        let Ok(pv) = store.GetValue(key as *const K as *const _) else { return String::new() };
        let raw: RawPv = std::mem::transmute_copy(&pv);
        if raw.vt != VT_LPWSTR || raw.p.is_null() {
            return String::new();
        }
        PWSTR(raw.p).to_string().unwrap_or_default()
    }

    fn en() -> windows::core::Result<IMMDeviceEnumerator> {
        unsafe {
            let _ = CoInitializeEx(None, COINIT_MULTITHREADED);
            CoCreateInstance(&MMDeviceEnumerator, None, CLSCTX_ALL)
        }
    }

    unsafe fn list(en: &IMMDeviceEnumerator, capture: bool) -> Vec<IMMDevice> {
        let Ok(col) = en.EnumAudioEndpoints(if capture { eCapture } else { eRender }, DEVICE_STATE_ACTIVE) else { return vec![] };
        let n = col.GetCount().unwrap_or(0);
        (0..n).filter_map(|i| col.Item(i).ok()).collect()
    }

    unsafe fn info(d: &IMMDevice) -> (String, String, String) {
        match d.OpenPropertyStore(STGM_READ) {
            Ok(s) => (get(&s, &PKEY_Device_FriendlyName), get(&s, &PKEY_DeviceInterface_FriendlyName), get(&s, &PKEY_Device_DeviceDesc)),
            Err(_) => Default::default(),
        }
    }

    fn is_virtual(iface: &str, desc: &str) -> bool {
        let t = format!("{iface} {desc}").to_lowercase();
        t.contains("cable") || t.contains("vb-audio") || t.contains("voicemeeter")
    }

    pub fn pairs() -> Vec<String> {
        let Ok(en) = en() else { return vec![] };
        unsafe {
            let caps: Vec<String> = list(&en, true).iter().map(|d| info(d).1).collect();
            let mut out: Vec<String> = list(&en, false)
                .iter()
                .map(|d| info(d))
                .filter(|(f, iface, desc)| !f.is_empty() && !iface.is_empty() && is_virtual(iface, desc) && caps.contains(iface))
                .map(|(f, _, _)| f)
                .collect();
            out.sort();
            out
        }
    }

    pub fn rename(out: &str, name: &str) -> Result<String, Fail> {
        let en = en().map_err(e)?;
        unsafe {
            let mut iface = String::new();
            let mut desc_out = String::new();
            for d in list(&en, false) {
                let (f, i, ds) = info(&d);
                if f == out {
                    iface = i;
                    desc_out = ds;
                    break;
                }
            }
            if iface.is_empty() {
                return Err(Fail::Other(format!("Kabel „{out}“ nicht gefunden")));
            }
            let Some(dev) = list(&en, true).into_iter().find(|d| info(d).1 == iface) else {
                return Err(Fail::Other(format!("Zu „{out}“ gibt es kein passendes Mikrofon")));
            };
            let new = if name.trim().is_empty() {
                if desc_out.contains("Input") { desc_out.replace("Input", "Output") } else { "CABLE Output".into() }
            } else {
                name.trim().chars().take(60).collect()
            };
            let store = dev.OpenPropertyStore(STGM_READWRITE).map_err(e)?;
            let mut wide: Vec<u16> = new.encode_utf16().chain(Some(0)).collect();
            let pv: PROPVARIANT = std::mem::transmute(RawPv { vt: VT_LPWSTR, r1: 0, r2: 0, r3: 0, p: wide.as_mut_ptr(), pad: 0 });
            let r = store.SetValue(&PKEY_Device_DeviceDesc as *const _ as *const _, &pv).and_then(|_| store.Commit());
            std::mem::forget(pv); // der Text gehört „wide“
            r.map_err(e)?;
            Ok(info(&dev).0)
        }
    }

    pub fn session_name(render: bool, dev: &str, name: &str) {
        let Ok(en) = en() else { return };
        let me = std::process::id();
        unsafe {
            let d = if dev.is_empty() {
                en.GetDefaultAudioEndpoint(if render { eRender } else { eCapture }, eConsole).ok()
            } else {
                list(&en, !render).into_iter().find(|d| info(d).0 == dev)
            };
            let Some(d) = d else { return };
            let Ok(mgr) = d.Activate::<IAudioSessionManager2>(CLSCTX_ALL, None) else { return };
            let Ok(l) = mgr.GetSessionEnumerator() else { return };
            for j in 0..l.GetCount().unwrap_or(0) {
                let Ok(s) = l.GetSession(j) else { continue };
                let Ok(c2) = s.cast::<IAudioSessionControl2>() else { continue };
                if c2.GetProcessId().unwrap_or(0) == me {
                    let _ = s.SetDisplayName(&HSTRING::from(name), std::ptr::null());
                }
            }
        }
    }
}
