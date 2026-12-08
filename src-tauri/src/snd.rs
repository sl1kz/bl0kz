// Sounds direkt aus bl0kz.exe abspielen (statt über das Browser-Fenster)
//
// Warum: Ton aus dem Browser-Teil (WebView2) läuft unter einem fremden Prozess („msedgewebview2“).
// Wave Link findet bl0kz dann nicht als App und legt den Ton auf „System“. Hier spielt bl0kz.exe selbst.
//
// Ablauf: Datei oder Daten (MP3, WAV, OGG, FLAC, M4A …) werden in einem eigenen Faden entschlüsselt
// und in einen Puffer geschrieben. Pro Ausgabegerät gibt es einen Mischer, der alle laufenden Sounds zusammenmischt.
// Ereignis „snd“ an die Oberfläche: {id, ev: "start"|"end"|"error", ms, err}

use base64::Engine;
use cpal::traits::{DeviceTrait, HostTrait, StreamTrait};
use serde_json::json;
use std::collections::{HashMap, VecDeque};
use std::sync::atomic::{AtomicBool, AtomicU32, Ordering};
use std::sync::mpsc::{channel, Sender};
use std::sync::{Arc, Mutex, OnceLock};
use std::time::Duration;
use tauri::Emitter;

struct Voice {
    id: String,
    /// Stereo, verschachtelt, in der Abtastrate der Datei
    buf: Mutex<VecDeque<f32>>,
    rate: AtomicU32,
    vol: AtomicU32,
    speed: AtomicU32,
    decoded: AtomicBool,
    stop: AtomicBool,
    started: AtomicBool,
    ended: AtomicBool,
}

struct Play {
    pos: f64,
    cur: (f32, f32),
    nxt: (f32, f32),
    primed: bool,
}

type Mix = Arc<Mutex<Vec<(Arc<Voice>, Play)>>>;

enum Cmd {
    Add(String, Arc<Voice>),
}

fn app_h() -> &'static Mutex<Option<tauri::AppHandle>> {
    static A: OnceLock<Mutex<Option<tauri::AppHandle>>> = OnceLock::new();
    A.get_or_init(|| Mutex::new(None))
}
fn voices() -> &'static Mutex<HashMap<String, Arc<Voice>>> {
    static V: OnceLock<Mutex<HashMap<String, Arc<Voice>>>> = OnceLock::new();
    V.get_or_init(|| Mutex::new(HashMap::new()))
}
fn emit(v: serde_json::Value) {
    if let Some(a) = app_h().lock().ok().and_then(|a| a.clone()) {
        let _ = a.emit("snd", v);
    }
}

/// Faden, der die Ausgabe-Geräte offen hält (cpal-Streams dürfen den Faden nicht wechseln)
fn audio_tx() -> &'static Mutex<Sender<Cmd>> {
    static T: OnceLock<Mutex<Sender<Cmd>>> = OnceLock::new();
    T.get_or_init(|| {
        let (tx, rx) = channel::<Cmd>();
        std::thread::spawn(move || {
            let mut mixers: HashMap<String, (cpal::Stream, Mix)> = HashMap::new();
            while let Ok(c) = rx.recv() {
                match c {
                    Cmd::Add(dev, v) => {
                        if !mixers.contains_key(&dev) {
                            match open(&dev) {
                                Ok(m) => {
                                    mixers.insert(dev.clone(), m);
                                }
                                Err(e) => {
                                    // Gerät fehlt → Standardgerät versuchen
                                    if !dev.is_empty() {
                                        if !mixers.contains_key("") {
                                            if let Ok(m) = open("") {
                                                mixers.insert(String::new(), m);
                                            }
                                        }
                                        if let Some((_, mix)) = mixers.get("") {
                                            mix.lock().unwrap().push((v, Play { pos: 0.0, cur: (0.0, 0.0), nxt: (0.0, 0.0), primed: false }));
                                            continue;
                                        }
                                    }
                                    v.ended.store(true, Ordering::SeqCst);
                                    emit(json!({"id": v.id, "ev": "error", "err": e}));
                                    continue;
                                }
                            }
                        }
                        if let Some((_, mix)) = mixers.get(&dev) {
                            mix.lock().unwrap().push((v, Play { pos: 0.0, cur: (0.0, 0.0), nxt: (0.0, 0.0), primed: false }));
                        }
                    }
                }
            }
        });
        Mutex::new(tx)
    })
}

/// Ausgabegerät öffnen (leer = Standard) und den Mischer starten
fn open(dev: &str) -> Result<(cpal::Stream, Mix), String> {
    let host = cpal::default_host();
    let d = if dev.is_empty() {
        host.default_output_device()
    } else {
        host.output_devices().ok().and_then(|mut it| it.find(|d| d.name().map(|n| n == dev).unwrap_or(false)))
    }
    .ok_or_else(|| format!("Ausgabegerät „{dev}“ nicht gefunden"))?;
    let sc = d.default_output_config().map_err(|e| e.to_string())?;
    let ch = sc.channels() as usize;
    let rate = sc.sample_rate().0 as f64;
    let fmt = sc.sample_format();
    let cfg: cpal::StreamConfig = sc.into();
    let mix: Mix = Arc::new(Mutex::new(Vec::new()));
    let m2 = mix.clone();
    let (etx, erx) = channel::<String>();
    // Ende-Meldungen nicht aus dem Ton-Faden senden
    std::thread::spawn(move || {
        while let Ok(id) = erx.recv() {
            voices().lock().unwrap().remove(&id);
            emit(json!({"id": id, "ev": "end"}));
        }
    });
    let mut tmp: Vec<f32> = Vec::new();
    let mut fill = move |n_frames: usize| -> Vec<f32> {
        tmp.clear();
        tmp.resize(n_frames * 2, 0.0);
        let Ok(mut g) = m2.try_lock() else { return tmp.clone() };
        g.retain_mut(|(v, p)| {
            if v.stop.load(Ordering::Relaxed) {
                if !v.ended.swap(true, Ordering::SeqCst) {
                    let _ = etx.send(v.id.clone());
                }
                return false;
            }
            let vol = f32::from_bits(v.vol.load(Ordering::Relaxed));
            let speed = f32::from_bits(v.speed.load(Ordering::Relaxed)) as f64;
            let step = v.rate.load(Ordering::Relaxed) as f64 / rate * speed;
            let Ok(mut b) = v.buf.lock() else { return true };
            if !p.primed {
                // erst loslegen, wenn etwas Ton da ist (oder die Datei sehr kurz ist)
                if b.len() < 4 && !v.decoded.load(Ordering::Relaxed) {
                    return true;
                }
                p.cur = (b.pop_front().unwrap_or(0.0), b.pop_front().unwrap_or(0.0));
                p.nxt = (b.pop_front().unwrap_or(0.0), b.pop_front().unwrap_or(0.0));
                p.primed = true;
                v.started.store(true, Ordering::SeqCst);
            }
            for k in 0..n_frames {
                let t = p.pos as f32;
                tmp[k * 2] += (p.cur.0 + (p.nxt.0 - p.cur.0) * t) * vol;
                tmp[k * 2 + 1] += (p.cur.1 + (p.nxt.1 - p.cur.1) * t) * vol;
                p.pos += step;
                while p.pos >= 1.0 {
                    p.pos -= 1.0;
                    p.cur = p.nxt;
                    if b.len() >= 2 {
                        p.nxt = (b.pop_front().unwrap_or(0.0), b.pop_front().unwrap_or(0.0));
                    } else if v.decoded.load(Ordering::Relaxed) {
                        if !v.ended.swap(true, Ordering::SeqCst) {
                            let _ = etx.send(v.id.clone());
                        }
                        return false;
                    } else {
                        p.nxt = p.cur; // Entschlüsseln hinkt hinterher – kurz halten
                    }
                }
            }
            true
        });
        tmp.clone()
    };
    let err = |e: cpal::StreamError| eprintln!("Sound: {e}");
    let stream = match fmt {
        cpal::SampleFormat::F32 => d.build_output_stream(
            &cfg,
            move |out: &mut [f32], _: &cpal::OutputCallbackInfo| {
                let n = out.len() / ch.max(1);
                let s = fill(n);
                for (k, fr) in out.chunks_mut(ch.max(1)).enumerate() {
                    put(fr, s[k * 2], s[k * 2 + 1], |x| x);
                }
            },
            err,
            None,
        ),
        cpal::SampleFormat::I16 => d.build_output_stream(
            &cfg,
            move |out: &mut [i16], _: &cpal::OutputCallbackInfo| {
                let n = out.len() / ch.max(1);
                let s = fill(n);
                for (k, fr) in out.chunks_mut(ch.max(1)).enumerate() {
                    put(fr, s[k * 2], s[k * 2 + 1], |x| (x * 32767.0) as i16);
                }
            },
            err,
            None,
        ),
        cpal::SampleFormat::I32 => d.build_output_stream(
            &cfg,
            move |out: &mut [i32], _: &cpal::OutputCallbackInfo| {
                let n = out.len() / ch.max(1);
                let s = fill(n);
                for (k, fr) in out.chunks_mut(ch.max(1)).enumerate() {
                    put(fr, s[k * 2], s[k * 2 + 1], |x| (x as f64 * 2147483647.0) as i32);
                }
            },
            err,
            None,
        ),
        other => return Err(format!("Tonformat {other:?} wird nicht unterstützt")),
    }
    .map_err(|e| e.to_string())?;
    stream.play().map_err(|e| e.to_string())?;
    Ok((stream, mix))
}

fn put<T: Copy>(fr: &mut [T], l: f32, r: f32, conv: impl Fn(f32) -> T) {
    let (l, r) = (l.clamp(-1.0, 1.0), r.clamp(-1.0, 1.0));
    match fr.len() {
        0 => {}
        1 => fr[0] = conv((l + r) * 0.5),
        _ => {
            fr[0] = conv(l);
            fr[1] = conv(r);
            for s in fr.iter_mut().skip(2) {
                *s = conv(0.0);
            }
        }
    }
}

/// Datei/Daten entschlüsseln und in den Puffer der Stimme schreiben
fn decode(v: Arc<Voice>, data: Box<dyn symphonia::core::io::MediaSource>, ext: String) -> Result<u64, String> {
    use symphonia::core::audio::SampleBuffer;
    use symphonia::core::codecs::{DecoderOptions, CODEC_TYPE_NULL};
    use symphonia::core::formats::FormatOptions;
    use symphonia::core::io::MediaSourceStream;
    use symphonia::core::meta::MetadataOptions;
    use symphonia::core::probe::Hint;
    let mss = MediaSourceStream::new(data, Default::default());
    let mut hint = Hint::new();
    if !ext.is_empty() {
        hint.with_extension(&ext);
    }
    let probed = symphonia::default::get_probe().format(&hint, mss, &FormatOptions::default(), &MetadataOptions::default()).map_err(|e| format!("Format nicht erkannt: {e}"))?;
    let mut format = probed.format;
    let track = format.tracks().iter().find(|t| t.codec_params.codec != CODEC_TYPE_NULL).ok_or("Keine Tonspur gefunden")?.clone();
    let rate = track.codec_params.sample_rate.unwrap_or(48_000);
    v.rate.store(rate, Ordering::SeqCst);
    let ms = track.codec_params.n_frames.map(|n| n * 1000 / rate as u64).unwrap_or(0);
    let mut dec = symphonia::default::get_codecs().make(&track.codec_params, &DecoderOptions::default()).map_err(|e| format!("Codec: {e}"))?;
    let tid = track.id;
    std::thread::spawn(move || {
        let max = rate as usize * 2 * 4; // höchstens ca. 4 s im Voraus
        let mut sb: Option<SampleBuffer<f32>> = None;
        loop {
            if v.stop.load(Ordering::Relaxed) || v.ended.load(Ordering::Relaxed) {
                break;
            }
            if v.buf.lock().map(|b| b.len()).unwrap_or(0) > max {
                std::thread::sleep(Duration::from_millis(30));
                continue;
            }
            let pkt = match format.next_packet() {
                Ok(p) => p,
                Err(_) => break,
            };
            if pkt.track_id() != tid {
                continue;
            }
            match dec.decode(&pkt) {
                Ok(buf) => {
                    let spec = *buf.spec();
                    let chn = spec.channels.count().max(1);
                    if sb.as_ref().map(|s| s.capacity() < buf.capacity() * chn).unwrap_or(true) {
                        sb = Some(SampleBuffer::<f32>::new(buf.capacity() as u64, spec));
                    }
                    let s = sb.as_mut().unwrap();
                    s.copy_interleaved_ref(buf);
                    let smp = s.samples();
                    let mut b = v.buf.lock().unwrap();
                    for fr in smp.chunks(chn) {
                        let l = fr[0];
                        let r = if chn > 1 { fr[1] } else { l };
                        b.push_back(l);
                        b.push_back(r);
                    }
                }
                Err(symphonia::core::errors::Error::DecodeError(_)) => continue,
                Err(_) => break,
            }
        }
        v.decoded.store(true, Ordering::SeqCst);
    });
    Ok(ms)
}

pub fn init(app: &tauri::AppHandle) {
    if let Ok(mut a) = app_h().lock() {
        *a = Some(app.clone());
    }
}

/// Sound abspielen: path (Datei) oder b64 (Daten, z. B. von ElevenLabs). dev = Gerätename (leer = Standard).
/// Gibt die Länge in ms zurück (0 = unbekannt), sobald das Entschlüsseln läuft.
#[tauri::command(async)]
pub fn snd_play(id: String, path: Option<String>, b64: Option<String>, mime: Option<String>, dev: Option<String>, vol: Option<f32>, speed: Option<f32>) -> Result<u64, String> {
    let v = Arc::new(Voice {
        id: id.clone(),
        buf: Mutex::new(VecDeque::new()),
        rate: AtomicU32::new(48_000),
        vol: AtomicU32::new(vol.unwrap_or(1.0).clamp(0.0, 2.0).to_bits()),
        speed: AtomicU32::new(speed.unwrap_or(1.0).clamp(0.1, 4.0).to_bits()),
        decoded: AtomicBool::new(false),
        stop: AtomicBool::new(false),
        started: AtomicBool::new(false),
        ended: AtomicBool::new(false),
    });
    let (src, ext): (Box<dyn symphonia::core::io::MediaSource>, String) = if let Some(p) = path.filter(|p| !p.is_empty()) {
        let f = std::fs::File::open(&p).map_err(|e| format!("Datei „{p}“: {e}"))?;
        let ext = std::path::Path::new(&p).extension().map(|e| e.to_string_lossy().to_lowercase()).unwrap_or_default();
        (Box::new(f), ext)
    } else if let Some(b) = b64 {
        let bytes = base64::engine::general_purpose::STANDARD.decode(b.trim()).map_err(|e| format!("Daten: {e}"))?;
        let m = mime.unwrap_or_default();
        let ext = if m.contains("wav") { "wav" } else if m.contains("ogg") { "ogg" } else if m.contains("flac") { "flac" } else if m.contains("mp4") || m.contains("aac") || m.contains("m4a") { "m4a" } else { "mp3" };
        (Box::new(std::io::Cursor::new(bytes)), ext.to_string())
    } else {
        return Err("Keine Datei angegeben".into());
    };
    let ms = decode(v.clone(), src, ext)?;
    voices().lock().unwrap().insert(id.clone(), v.clone());
    // „start“ melden, sobald der Ton wirklich läuft
    {
        let v2 = v.clone();
        std::thread::spawn(move || {
            for _ in 0..300 {
                if v2.started.load(Ordering::SeqCst) {
                    emit(json!({"id": v2.id, "ev": "start", "ms": ms}));
                    return;
                }
                if v2.ended.load(Ordering::SeqCst) {
                    return;
                }
                std::thread::sleep(Duration::from_millis(10));
            }
        });
    }
    audio_tx().lock().map_err(|e| e.to_string())?.send(Cmd::Add(dev.unwrap_or_default(), v)).map_err(|e| e.to_string())?;
    Ok(ms)
}

/// Laufenden Sound ändern: Lautstärke (0–1) und/oder Geschwindigkeit
#[tauri::command]
pub fn snd_set(id: String, vol: Option<f32>, speed: Option<f32>) {
    if let Some(v) = voices().lock().unwrap().get(&id) {
        if let Some(x) = vol {
            v.vol.store(x.clamp(0.0, 2.0).to_bits(), Ordering::Relaxed);
        }
        if let Some(x) = speed {
            v.speed.store(x.clamp(0.1, 4.0).to_bits(), Ordering::Relaxed);
        }
    }
}

/// Sound stoppen ("all" = alle)
#[tauri::command]
pub fn snd_stop(id: String) {
    let g = voices().lock().unwrap();
    for (k, v) in g.iter() {
        if id == "all" || *k == id {
            v.stop.store(true, Ordering::SeqCst);
        }
    }
}
