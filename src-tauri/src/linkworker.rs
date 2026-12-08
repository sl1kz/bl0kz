// Sound Link in bl0kz – ein Block als eigenes kleines Programm („bl0kz - Name.exe --worker“).
//
// Senden:    Gerät aufnehmen (Eingang oder „was auf einem Ausgang läuft“) → 48 kHz Stereo → an das Hauptprogramm
// Empfangen: Ton von bl0kz → Puffer (ca. 30 ms) → auf einem Ausgabegerät abspielen
//
// Paket-Inhalt (nach seq): 1 Byte Codec (0 = unkomprimiert 16 Bit, 1 = Opus) + Ton.
// Opus-Pakete sind 10 ms lang, unkomprimierte 5 ms.
//
// Einstellungen kommen als erste Zeile über stdin (JSON), danach Änderungen wie {"vol":120}.
// Meldungen gehen als JSON-Zeilen über stdout ans Hauptprogramm (Pegel, Fehler, Status).
// Endet stdin (Hauptprogramm beendet), beendet sich der Worker.

use cpal::traits::{DeviceTrait, HostTrait, StreamTrait};
use serde_json::{json, Value};
use std::collections::VecDeque;
use std::io::{BufRead, Write};
use std::net::{SocketAddr, UdpSocket};
use std::sync::atomic::{AtomicU32, Ordering};
use std::sync::{Arc, Mutex};
use std::time::Duration;

const RATE: u32 = 48_000;
/// 5 ms pro Paket (unkomprimiert)
const FRAME: usize = 240;
/// 10 ms pro Paket (Opus)
const OFRAME: usize = 480;

/// "o192" → 192000 Bit/s; "pcm" → None
fn opus_bits(q: &str) -> Option<i32> {
    q.strip_prefix('o').and_then(|n| n.parse::<i32>().ok()).map(|k| k.clamp(16, 510) * 1000)
}

fn out(v: Value) {
    let mut o = std::io::stdout().lock();
    let _ = writeln!(o, "{}", v);
    let _ = o.flush();
}
fn errf(e: cpal::StreamError) {
    out(json!({"err": format!("Audio: {e}")}));
}

/// Lineare Umrechnung der Abtastrate (Stereo), Stück für Stück
struct Resampler {
    step: f64,
    pos: f64,
    prev: (f32, f32),
    have: bool,
}
impl Resampler {
    fn new(from: u32, to: u32) -> Self {
        Self { step: from as f64 / to as f64, pos: 0.0, prev: (0.0, 0.0), have: false }
    }
    fn push(&mut self, l: f32, r: f32, out: &mut Vec<f32>) {
        if !self.have {
            self.prev = (l, r);
            self.have = true;
            return;
        }
        while self.pos < 1.0 {
            let t = self.pos as f32;
            out.push(self.prev.0 + (l - self.prev.0) * t);
            out.push(self.prev.1 + (r - self.prev.1) * t);
            self.pos += self.step;
        }
        self.pos -= 1.0;
        self.prev = (l, r);
    }
}

fn find_dev(name: &str, input: bool) -> Option<cpal::Device> {
    let host = cpal::default_host();
    let list: Vec<cpal::Device> = if input { host.input_devices().ok()?.collect() } else { host.output_devices().ok()?.collect() };
    list.into_iter().find(|d| d.name().map(|n| n == name).unwrap_or(false))
}

fn vol_of(v: &Value) -> f32 {
    (v.as_f64().unwrap_or(100.0) as f32 / 100.0).clamp(0.0, 2.0)
}

pub fn run() {
    let mut first = String::new();
    if std::io::stdin().lock().read_line(&mut first).unwrap_or(0) == 0 {
        return;
    }
    let cfg: Value = serde_json::from_str(&first).unwrap_or(Value::Null);
    let slot = cfg["slot"].as_u64().unwrap_or(0) as u8;
    let mode = cfg["mode"].as_str().unwrap_or("").to_string();
    let port = cfg["port"].as_u64().unwrap_or(0) as u16;
    let vol = Arc::new(AtomicU32::new(vol_of(&cfg["vol"]).to_bits()));
    let peak = Arc::new(AtomicU32::new(0));
    let bytes = Arc::new(AtomicU32::new(0));
    let sock = match UdpSocket::bind("127.0.0.1:0") {
        Ok(s) => s,
        Err(e) => {
            out(json!({"err": format!("Lokaler Anschluss: {e}")}));
            wait_stdin(&vol);
            return;
        }
    };
    let main = SocketAddr::from(([127, 0, 0, 1], port));
    // beim Hauptprogramm anmelden (regelmäßig wiederholen)
    if let Ok(s) = sock.try_clone() {
        std::thread::spawn(move || loop {
            let _ = s.send_to(&[b'B', b'L', b'R', slot], main);
            std::thread::sleep(Duration::from_millis(1000));
        });
    }
    let stream = match sock.try_clone() {
        Ok(s) if mode == "send" => start_send(&cfg, slot, s, main, vol.clone(), peak.clone(), bytes.clone()),
        Ok(s) => start_recv(&cfg, s, vol.clone(), peak.clone(), bytes.clone()),
        Err(e) => Err(e.to_string()),
    };
    let _stream = match stream {
        Ok((s, msg)) => {
            out(json!({"ok": true, "msg": msg, "err": ""}));
            // in der Windows-Lautstärkemischung unter dem Blocknamen zeigen
            let nm = format!("bl0kz - {}", cfg["name"].as_str().unwrap_or("Block"));
            let dev = if mode == "send" { String::new() } else { cfg["out"].as_str().unwrap_or("").to_string() };
            let render = mode != "send";
            std::thread::spawn(move || {
                for _ in 0..3 {
                    std::thread::sleep(Duration::from_millis(700));
                    crate::cable::session_name(render, &dev, &nm);
                }
            });
            s
        }
        Err(e) => {
            out(json!({"ok": false, "err": e}));
            wait_stdin(&vol);
            return;
        }
    };
    // Pegel 10× pro Sekunde melden
    {
        let p = peak.clone();
        let by = bytes.clone();
        std::thread::spawn(move || {
            let mut n = 0u32;
            loop {
                std::thread::sleep(Duration::from_millis(100));
                let v = f32::from_bits(p.swap(0, Ordering::Relaxed));
                n += 1;
                if n % 10 == 0 {
                    // tatsächliche Datenrate der letzten Sekunde
                    let b = by.swap(0, Ordering::Relaxed);
                    out(json!({"lvl": (v * 1000.0).round() / 1000.0, "kbps": (b as f64 * 8.0 / 1000.0).round()}));
                } else {
                    out(json!({"lvl": (v * 1000.0).round() / 1000.0}));
                }
            }
        });
    }
    wait_stdin(&vol);
}

fn wait_stdin(vol: &Arc<AtomicU32>) {
    let stdin = std::io::stdin();
    for line in stdin.lock().lines() {
        let Ok(l) = line else { break };
        if let Ok(v) = serde_json::from_str::<Value>(&l) {
            if v.get("vol").is_some() {
                vol.store(vol_of(&v["vol"]).to_bits(), Ordering::Relaxed);
            }
            if v["quit"].as_bool() == Some(true) {
                break;
            }
        }
    }
    std::process::exit(0);
}

// ---------------------------------------------------------------- Senden

struct SendState {
    rs: Resampler,
    buf: Vec<f32>,
    seq: u32,
    sock: UdpSocket,
    main: SocketAddr,
    slot: u8,
    vol: Arc<AtomicU32>,
    peak: Arc<AtomicU32>,
    enc: Option<opus::Encoder>,
    bytes: Arc<AtomicU32>,
}
impl SendState {
    fn push<T: Copy>(&mut self, d: &[T], ch: usize, conv: impl Fn(T) -> f32) {
        let v = f32::from_bits(self.vol.load(Ordering::Relaxed));
        for fr in d.chunks(ch.max(1)) {
            let l = conv(fr[0]);
            let r = if fr.len() > 1 { conv(fr[1]) } else { l };
            self.rs.push(l, r, &mut self.buf);
        }
        let mut pk = 0f32;
        let fl = if self.enc.is_some() { OFRAME } else { FRAME };
        while self.buf.len() >= fl * 2 {
            let mut pcm = [0i16; OFRAME * 2];
            for (k, s) in self.buf.drain(..fl * 2).enumerate() {
                let x = (s * v).clamp(-1.0, 1.0);
                pk = pk.max(x.abs());
                pcm[k] = (x * 32767.0) as i16;
            }
            let mut pkt = Vec::with_capacity(9 + fl * 4);
            pkt.extend_from_slice(b"BLW");
            pkt.push(self.slot);
            pkt.extend_from_slice(&self.seq.to_le_bytes());
            self.seq = self.seq.wrapping_add(1);
            match self.enc.as_mut() {
                Some(enc) => {
                    let mut ob = [0u8; 1500];
                    let Ok(n) = enc.encode(&pcm[..fl * 2], &mut ob) else { continue };
                    pkt.push(1);
                    pkt.extend_from_slice(&ob[..n]);
                }
                None => {
                    pkt.push(0);
                    for s in &pcm[..fl * 2] {
                        pkt.extend_from_slice(&s.to_le_bytes());
                    }
                }
            }
            self.bytes.fetch_add((pkt.len() - 8) as u32, Ordering::Relaxed);
            let _ = self.sock.send_to(&pkt, self.main);
        }
        self.peak.fetch_max(pk.to_bits(), Ordering::Relaxed);
    }
}

fn start_send(cfg: &Value, slot: u8, sock: UdpSocket, main: SocketAddr, vol: Arc<AtomicU32>, peak: Arc<AtomicU32>, bytes: Arc<AtomicU32>) -> Result<(cpal::Stream, String), String> {
    let src = cfg["src"].as_str().unwrap_or("");
    let (loopback, name) = match src.strip_prefix("loop:") {
        Some(n) => (true, n),
        None => (false, src.strip_prefix("in:").unwrap_or(src)),
    };
    let host = cpal::default_host();
    let dev = if loopback {
        find_dev(name, false)
    } else if name.is_empty() {
        host.default_input_device()
    } else {
        find_dev(name, true)
    }
    .ok_or_else(|| format!("Gerät „{name}“ nicht gefunden – ist es angeschlossen?"))?;
    let sc = if loopback { dev.default_output_config() } else { dev.default_input_config() }.map_err(|e| format!("Gerät: {e}"))?;
    let ch = sc.channels() as usize;
    let rate = sc.sample_rate().0;
    let fmt = sc.sample_format();
    let config: cpal::StreamConfig = sc.into();
    let bits = opus_bits(cfg["quality"].as_str().unwrap_or("pcm"));
    let enc = match bits {
        Some(b) => {
            let mut e = opus::Encoder::new(RATE, opus::Channels::Stereo, opus::Application::Audio).map_err(|e| format!("Opus: {e}"))?;
            e.set_bitrate(opus::Bitrate::Bits(b)).map_err(|e| format!("Opus: {e}"))?;
            Some(e)
        }
        None => None,
    };
    let mut st = SendState { rs: Resampler::new(rate, RATE), buf: Vec::with_capacity(8192), seq: 0, sock, main, slot, vol, peak, enc, bytes };
    let stream = match fmt {
        cpal::SampleFormat::F32 => dev.build_input_stream(&config, move |d: &[f32], _: &cpal::InputCallbackInfo| st.push(d, ch, |x| x), errf, None),
        cpal::SampleFormat::I16 => dev.build_input_stream(&config, move |d: &[i16], _: &cpal::InputCallbackInfo| st.push(d, ch, |x| x as f32 / 32768.0), errf, None),
        cpal::SampleFormat::I32 => dev.build_input_stream(&config, move |d: &[i32], _: &cpal::InputCallbackInfo| st.push(d, ch, |x| x as f32 / 2147483648.0), errf, None),
        other => return Err(format!("Tonformat {other:?} wird noch nicht unterstützt")),
    }
    .map_err(|e| format!("Aufnahme startet nicht: {e}"))?;
    stream.play().map_err(|e| format!("Aufnahme startet nicht: {e}"))?;
    let what = if loopback { format!("Sendet, was auf „{name}“ läuft") } else { format!("Sendet „{}“", if name.is_empty() { "Standard-Eingang" } else { name }) };
    let q = match bits {
        Some(b) => format!("Opus {} kbps", b / 1000),
        None => "unkomprimiert".into(),
    };
    Ok((stream, format!("{what} · {q}")))
}

// ---------------------------------------------------------------- Empfangen

struct Reader {
    q: Arc<Mutex<VecDeque<f32>>>,
    step: f64,
    pos: f64,
    cur: (f32, f32),
    nxt: (f32, f32),
    buffering: bool,
    vol: Arc<AtomicU32>,
    peak: Arc<AtomicU32>,
}
impl Reader {
    fn fill<T: Copy>(&mut self, d: &mut [T], ch: usize, conv: impl Fn(f32) -> T) {
        let v = f32::from_bits(self.vol.load(Ordering::Relaxed));
        let mut pk = 0f32;
        // Puffer: ca. 30 ms, bevor wieder abgespielt wird
        let target = (RATE as usize) * 2 * 30 / 1000;
        let mut g = match self.q.lock() {
            Ok(g) => g,
            Err(_) => return,
        };
        let ch = ch.max(1);
        for fr in d.chunks_mut(ch) {
            if self.buffering {
                if g.len() >= target {
                    self.cur = (g.pop_front().unwrap_or(0.0), g.pop_front().unwrap_or(0.0));
                    self.nxt = (g.pop_front().unwrap_or(0.0), g.pop_front().unwrap_or(0.0));
                    self.pos = 0.0;
                    self.buffering = false;
                } else {
                    for s in fr.iter_mut() {
                        *s = conv(0.0);
                    }
                    continue;
                }
            }
            let t = self.pos as f32;
            let l = ((self.cur.0 + (self.nxt.0 - self.cur.0) * t) * v).clamp(-1.0, 1.0);
            let r = ((self.cur.1 + (self.nxt.1 - self.cur.1) * t) * v).clamp(-1.0, 1.0);
            pk = pk.max(l.abs()).max(r.abs());
            if ch == 1 {
                fr[0] = conv((l + r) * 0.5);
            } else {
                fr[0] = conv(l);
                fr[1] = conv(r);
                for s in fr.iter_mut().skip(2) {
                    *s = conv(0.0);
                }
            }
            self.pos += self.step;
            while self.pos >= 1.0 {
                self.pos -= 1.0;
                self.cur = self.nxt;
                if g.len() >= 2 {
                    self.nxt = (g.pop_front().unwrap_or(0.0), g.pop_front().unwrap_or(0.0));
                } else {
                    self.buffering = true;
                    break;
                }
            }
        }
        self.peak.fetch_max(pk.to_bits(), Ordering::Relaxed);
    }
}

fn start_recv(cfg: &Value, sock: UdpSocket, vol: Arc<AtomicU32>, peak: Arc<AtomicU32>, bytes: Arc<AtomicU32>) -> Result<(cpal::Stream, String), String> {
    let out_name = cfg["out"].as_str().unwrap_or("");
    let host = cpal::default_host();
    let dev = if out_name.is_empty() { host.default_output_device() } else { find_dev(out_name, false) }
        .ok_or_else(|| format!("Ausgabegerät „{out_name}“ nicht gefunden"))?;
    let sc = dev.default_output_config().map_err(|e| format!("Ausgabegerät: {e}"))?;
    let ch = sc.channels() as usize;
    let rate = sc.sample_rate().0;
    let fmt = sc.sample_format();
    let config: cpal::StreamConfig = sc.into();
    let q: Arc<Mutex<VecDeque<f32>>> = Arc::new(Mutex::new(VecDeque::with_capacity(RATE as usize)));
    // Tonpakete vom Hauptprogramm annehmen
    {
        let q = q.clone();
        std::thread::spawn(move || {
            let mut b = vec![0u8; 4096];
            let max = (RATE as usize) * 2 * 250 / 1000; // mehr als 250 ms im Puffer → auf 60 ms kürzen
            let keep = (RATE as usize) * 2 * 60 / 1000;
            let mut dec: Option<opus::Decoder> = None;
            let mut last: Option<u32> = None;
            let mut pcm = vec![0i16; 5760 * 2];
            loop {
                let Ok((n, _)) = sock.recv_from(&mut b) else { continue };
                if n <= 8 || &b[..3] != b"BLP" {
                    continue;
                }
                bytes.fetch_add((n - 3) as u32, Ordering::Relaxed);
                let seq = u32::from_le_bytes([b[3], b[4], b[5], b[6]]);
                let gap = last.map(|l| seq.wrapping_sub(l)).unwrap_or(1);
                if gap == 0 || gap > 0x8000_0000 {
                    continue; // doppelt oder zu spät
                }
                last = Some(seq);
                let data = &b[8..n];
                let Ok(mut g) = q.lock() else { continue };
                match b[7] {
                    1 => {
                        if dec.is_none() {
                            dec = opus::Decoder::new(RATE, opus::Channels::Stereo).ok();
                        }
                        let Some(d) = dec.as_mut() else { continue };
                        // verlorene Pakete (bis 3) mit Opus-Lückenfüllung ersetzen
                        if (2..=4).contains(&gap) {
                            for _ in 1..gap {
                                if let Ok(k) = d.decode(&[], &mut pcm[..OFRAME * 2], false) {
                                    g.extend(pcm[..k * 2].iter().map(|&s| s as f32 / 32768.0));
                                }
                            }
                        }
                        if let Ok(k) = d.decode(data, &mut pcm, false) {
                            g.extend(pcm[..k * 2].iter().map(|&s| s as f32 / 32768.0));
                        }
                    }
                    0 => {
                        for c in data.chunks_exact(2) {
                            g.push_back(i16::from_le_bytes([c[0], c[1]]) as f32 / 32768.0);
                        }
                    }
                    _ => {}
                }
                if g.len() > max {
                    let drop = (g.len() - keep) & !1;
                    g.drain(..drop);
                }
            }
        });
    }
    let mut rd = Reader { q, step: RATE as f64 / rate as f64, pos: 0.0, cur: (0.0, 0.0), nxt: (0.0, 0.0), buffering: true, vol, peak };
    let stream = match fmt {
        cpal::SampleFormat::F32 => dev.build_output_stream(&config, move |d: &mut [f32], _: &cpal::OutputCallbackInfo| rd.fill(d, ch, |x| x), errf, None),
        cpal::SampleFormat::I16 => dev.build_output_stream(&config, move |d: &mut [i16], _: &cpal::OutputCallbackInfo| rd.fill(d, ch, |x| (x * 32767.0) as i16), errf, None),
        cpal::SampleFormat::I32 => dev.build_output_stream(&config, move |d: &mut [i32], _: &cpal::OutputCallbackInfo| rd.fill(d, ch, |x| (x as f64 * 2147483647.0) as i32), errf, None),
        other => return Err(format!("Tonformat {other:?} wird noch nicht unterstützt")),
    }
    .map_err(|e| format!("Wiedergabe startet nicht: {e}"))?;
    stream.play().map_err(|e| format!("Wiedergabe startet nicht: {e}"))?;
    Ok((stream, format!("Empfängt · spielt auf „{}“ · {rate} Hz", if out_name.is_empty() { "Standard-Ausgabe" } else { out_name })))
}
