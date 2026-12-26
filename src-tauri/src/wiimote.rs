//! Echte Wii-Fernbedienung (mit oder ohne Nunchuk und Motion Plus), per Bluetooth mit diesem PC verbunden.
//! Windows und der Browser liefern davon nichts Brauchbares, deshalb liest bl0kz hier alles selbst: Tasten, Nunchuk und Bewegung.
//! Läuft nur mit eigenem Schalter. Zuerst wird nur zugehört: Benutzt schon ein anderes Programm (z. B. Dolphin) die Fernbedienung, wird nichts gesendet.
//! In der Fernbedienung wird nie etwas dauerhaft gespeichert (nur Schalter der Erweiterung, die beim Trennen vergessen sind).

use crate::gyro::{Haltung, Werte, NINTENDO};
use std::sync::atomic::{AtomicBool, Ordering};

static AN: AtomicBool = AtomicBool::new(false);
static LAEUFT: AtomicBool = AtomicBool::new(false);
fn an() -> bool {
    AN.load(Ordering::SeqCst)
}
pub fn kann(pid: u16) -> bool {
    pid == 0x0306 || pid == 0x0330 // ältere Fernbedienung, „-TR“ mit eingebautem Motion Plus
}
/// Nummern der Wii-Fernbedienungen unter den Controllern dieses PCs (der Browser zählt ab 0)
pub const AB: u8 = 12;

/// Alles, was gerade gilt: Tasten und Achsen angeordnet wie beim Standard-Gamepad des Browsers
#[derive(Clone, Debug, PartialEq)]
pub struct Stand {
    pub b: [f32; 17],
    pub a: [f32; 4],
    pub fern: Option<[f32; 3]>,
    pub nunchuk: Option<[f32; 3]>,
}

type Befehl = [u8; 22];
fn befehl(d: &[u8]) -> Befehl {
    let mut r = [0u8; 22];
    r[..d.len()].copy_from_slice(d);
    r
}
/// Ein Byte in ein Register der Erweiterung schreiben (0xa4 = Nunchuk, 0xa6 = Motion Plus)
fn schreib(wo: u8, adr: u8, w: u8) -> Befehl {
    befehl(&[0x16, 0x04, wo, 0x00, adr, 1, w])
}
/// Kennung der Erweiterung lesen
fn frag(wo: u8) -> Befehl {
    befehl(&[0x17, 0x04, wo, 0x00, 0xfa, 0, 6])
}
/// 0x35 = Tasten, Beschleunigung und 16 Bytes der Erweiterung, laufend
const MELDUNG: [u8; 3] = [0x12, 0x04, 0x35];

#[derive(Clone, Copy, Debug, PartialEq)]
enum Schritt {
    /// nur zuhören, ob schon jemand anderes die Fernbedienung benutzt
    Hoeren,
    /// ein anderes Programm benutzt sie: nie senden
    Fremd,
    Licht,
    Aus1,
    Aus2,
    FragNunchuk,
    FragPlus,
    Plus1,
    Plus2,
    Melden,
    Fertig,
}

pub struct Wii {
    schritt: Schritt,
    seit: f32,
    gesendet: bool,
    mal: u8,
    nun: bool,
    plus: bool,
    platz: u8,
    zuletzt: f32,
    anders: Option<f32>,
    mitte: Option<[f32; 2]>,
    dreh: [f32; 3],
    /// Tasten und Stick des Nunchuks: [x, y, C, Z]
    n: [f32; 4],
    ng: Option<[f32; 3]>,
    b: [f32; 17],
    g: Option<[f32; 3]>,
}
impl Wii {
    pub fn neu(t: f32, platz: u8) -> Wii {
        Wii { schritt: Schritt::Hoeren, seit: t, gesendet: false, mal: 0, nun: false, plus: false, platz, zuletzt: t, anders: None, mitte: None, dreh: [0.0; 3], n: [0.0; 4], ng: None, b: [0.0; 17], g: None }
    }
    fn weiter(&mut self, s: Schritt, t: f32) {
        (self.schritt, self.seit, self.gesendet, self.mal) = (s, t, false, 0);
    }
    fn von_vorn(&mut self, t: f32) {
        (self.nun, self.plus, self.anders, self.mitte, self.dreh, self.n, self.ng) = (false, false, None, None, [0.0; 3], [0.0; 4], None);
        self.weiter(Schritt::Licht, t);
    }
    /// Was muss als Nächstes gesendet werden?
    pub fn naechster(&mut self, t: f32) -> Option<Befehl> {
        use Schritt::*;
        let d = t - self.seit;
        match self.schritt {
            Hoeren if d > 1.0 => {
                self.weiter(Licht, t);
                None
            }
            Hoeren | Fremd => None,
            // Fragen: auf Antwort warten, dreimal versuchen, dann ohne weiter
            FragNunchuk | FragPlus => {
                if self.gesendet && d < 0.5 {
                    return None;
                }
                if self.mal >= 3 {
                    self.weiter(if self.schritt == FragNunchuk { FragPlus } else { Melden }, t);
                    return None;
                }
                (self.gesendet, self.seit, self.mal) = (true, t, self.mal + 1);
                Some(frag(if self.schritt == FragNunchuk { 0xa4 } else { 0xa6 }))
            }
            // Fertig: Bleibt es lange still, den Meldemodus noch einmal setzen
            Fertig => {
                if self.anders.is_some_and(|x| t - x > 0.7) {
                    self.von_vorn(t); // Nunchuk ein- oder ausgesteckt
                    return None;
                }
                if t - self.zuletzt > 2.0 && d > 2.0 {
                    self.seit = t;
                    return Some(befehl(&MELDUNG));
                }
                None
            }
            // Schreiben: senden, kurz warten, nächster Schritt
            s => {
                if !self.gesendet {
                    (self.gesendet, self.seit) = (true, t);
                    return Some(match s {
                        Licht => befehl(&[0x11, 0x10 << (self.platz & 3)]),
                        Aus1 => schreib(0xa4, 0xf0, 0x55),
                        Aus2 => schreib(0xa4, 0xfb, 0x00),
                        Plus1 => schreib(0xa6, 0xf0, 0x55),
                        Plus2 => schreib(0xa6, 0xfe, if self.nun { 5 } else { 4 }),
                        _ => befehl(&MELDUNG),
                    });
                }
                let (warten, dann) = match s {
                    Licht => (0.05, Aus1),
                    Aus1 => (0.1, Aus2),
                    Aus2 => (0.3, FragNunchuk),
                    Plus1 => (0.1, Plus2),
                    Plus2 => (0.4, Melden),
                    _ => (0.05, Fertig),
                };
                if d > warten {
                    self.weiter(dann, t);
                }
                None
            }
        }
    }
    /// Bericht auswerten. true = Tasten oder Bewegung sind neu
    pub fn bericht(&mut self, r: &[u8], t: f32) -> bool {
        let Some(&id) = r.first() else { return false };
        if id == 0x20 {
            // Zustandsmeldung: kommt auch, wenn etwas ein- oder ausgesteckt wird; danach schweigt die Fernbedienung bis zum neuen Meldemodus
            if self.schritt == Schritt::Fertig {
                if t - self.seit > 1.0 {
                    self.von_vorn(t);
                } else {
                    self.weiter(Schritt::Melden, t);
                }
            }
            return false;
        }
        if id == 0x21 {
            self.antwort(r, t);
            return false;
        }
        if !(0x30..=0x37).contains(&id) || r.len() < 3 {
            return false;
        }
        let mit_g = matches!(id, 0x31 | 0x33 | 0x35 | 0x37) && r.len() >= 6;
        if self.schritt == Schritt::Hoeren && (0x31..=0x37).contains(&id) {
            self.weiter(Schritt::Fremd, t);
        }
        // Jemand anderes hat den Meldemodus geändert: überlassen
        if self.schritt == Schritt::Fertig && id != 0x35 && id != 0x30 {
            self.weiter(Schritt::Fremd, t);
            (self.nun, self.plus, self.n, self.ng, self.dreh) = (false, false, [0.0; 4], None, [0.0; 3]);
        }
        let (l, u) = (r[1], r[2]);
        let an = |x: u8| if x != 0 { 1.0 } else { 0.0 };
        self.b = [0.0; 17];
        for (i, w) in [(0, u & 8), (7, u & 4), (2, u & 2), (3, u & 1), (8, u & 0x10), (9, l & 0x10), (16, u & 0x80), (12, l & 8), (13, l & 4), (14, l & 1), (15, l & 2)] {
            self.b[i] = an(w);
        }
        if mit_g {
            self.zuletzt = t;
            let w = |hi: u8, lo: u8| (((hi as i32) << 2 | lo as i32) - 512) as f32 / 100.0;
            let (x, y, z) = (w(r[3], (l >> 5) & 3), w(r[4], (u >> 4) & 2), w(r[5], (u >> 5) & 2));
            self.g = Some([-x, z, y]);
        }
        if id == 0x35 && r.len() >= 12 && self.schritt == Schritt::Fertig {
            self.erweiterung(&r[6..12], t);
        }
        true
    }
    fn antwort(&mut self, r: &[u8], t: f32) {
        if r.len() < 12 || r[5] != 0xfa || !self.gesendet {
            return;
        }
        let ok = r[3] & 0x0f == 0 && r[3] >> 4 == 5;
        match self.schritt {
            Schritt::FragNunchuk => {
                self.nun = ok && r[8..12] == [0xa4, 0x20, 0x00, 0x00];
                self.weiter(Schritt::FragPlus, t);
            }
            Schritt::FragPlus => {
                self.plus = ok && r[9] == 0x20 && r[10] & 0xf0 == 0 && r[11] == 0x05;
                self.weiter(if self.plus { Schritt::Plus1 } else { Schritt::Melden }, t);
            }
            _ => {}
        }
    }
    fn erweiterung(&mut self, e: &[u8], t: f32) {
        if e.iter().all(|x| *x == 0xff) || e.iter().all(|x| *x == 0) {
            return;
        }
        if self.plus {
            // steckt der Nunchuk noch so, wie beim Einschalten erkannt?
            let steckt = e[4] & 1 == 1;
            self.anders = if steckt == self.nun { None } else { self.anders.or(Some(t)) };
            if e[5] & 2 == 2 {
                let w = |i: usize, langsam: bool| ((e[i] as i32 | ((e[i + 3] as i32) << 6 & 0x3f00)) - 8192) as f32 * if langsam { 440.0 } else { 2000.0 } / 8192.0;
                let (schwenk, roll, neig) = (w(0, e[3] & 2 != 0), w(1, e[4] & 2 != 0), w(2, e[3] & 1 != 0));
                self.dreh = [-neig, schwenk, roll];
                return;
            }
        }
        if !self.nun {
            return;
        }
        // zehn Bit je Achse; mit Motion Plus teilen sich beide den Platz, dann fehlt das letzte Bit
        let (h, k) = (|a: usize| (e[a] as i32) << 2, e[5] as i32);
        let (x, y, z, c, zt) = if self.plus {
            (h(2) | k >> 3 & 2, h(3) | k >> 4 & 2, h(4) & !4 | k >> 5 & 6, k & 8, k & 4)
        } else {
            (h(2) | k >> 2 & 3, h(3) | k >> 4 & 3, h(4) | k >> 6 & 3, k & 2, k & 1)
        };
        let g = |v: i32| (v - 512) as f32 / 200.0;
        self.ng = Some([-g(x), g(z), g(y)]);
        // Mitte des Sticks: der erste Wert, wenn er in der Nähe der Mitte liegt
        let (sx, sy) = (e[0] as f32, e[1] as f32);
        let m = *self.mitte.get_or_insert_with(|| if (sx - 128.0).abs() < 25.0 && (sy - 128.0).abs() < 25.0 { [sx, sy] } else { [128.0, 128.0] });
        let s = |v: f32, m: f32| ((v - m) / 92.0).clamp(-1.0, 1.0);
        self.n = [s(sx, m[0]), -s(sy, m[1]), if c == 0 { 1.0 } else { 0.0 }, if zt == 0 { 1.0 } else { 0.0 }];
    }
    /// Tasten und Achsen samt Nunchuk (C = L1, Z = L2)
    pub fn tasten(&self) -> ([f32; 17], [f32; 4]) {
        let mut b = self.b;
        (b[4], b[6]) = (self.n[2], self.n[3]);
        (b, [self.n[0], self.n[1], 0.0, 0.0])
    }
    pub fn fern(&self) -> Option<Werte> {
        self.g.map(|g| Werte { dreh: self.dreh, g })
    }
    pub fn nunchuk(&self) -> Option<Werte> {
        self.ng.map(|g| Werte { dreh: [0.0; 3], g })
    }
    pub fn hat_plus(&self) -> bool {
        self.plus
    }
}

/// Ein- oder ausschalten. melden(Nummer 0–3, Kennung, Stand oder None = weg)
pub fn setzen<F: Fn(u8, u16, Option<Stand>) + Send + 'static>(an: bool, melden: F) {
    AN.store(an, Ordering::SeqCst);
    if an && !LAEUFT.swap(true, Ordering::SeqCst) {
        std::thread::spawn(move || loop {
            schleife(&melden);
            LAEUFT.store(false, Ordering::SeqCst);
            if !cfg!(windows) || !AN.load(Ordering::SeqCst) || LAEUFT.swap(true, Ordering::SeqCst) {
                break;
            }
            std::thread::sleep(std::time::Duration::from_millis(500));
        });
    }
}

#[cfg(not(windows))]
fn schleife<F: Fn(u8, u16, Option<Stand>)>(_: &F) {}

#[cfg(windows)]
fn schleife<F: Fn(u8, u16, Option<Stand>)>(melden: &F) {
    use std::time::{Duration, Instant};
    struct Geraet {
        pfad: std::ffi::CString,
        pid: u16,
        nr: u8,
        dev: hidapi::HidDevice,
        anders: bool,
        w: Wii,
        h: Haltung,
        hn: Haltung,
        plus: bool,
        zeit: Instant,
        gesendet: Instant,
        letzt: Option<Stand>,
    }
    // Manche Bluetooth-Treiber nehmen Befehle nur auf dem zweiten Weg an
    fn senden(g: &mut Geraet, b: &Befehl) {
        let geht = |zweiter: bool| if zweiter { g.dev.send_output_report(b).is_ok() } else { g.dev.write(b).is_ok() };
        if !geht(g.anders) && geht(!g.anders) {
            g.anders = !g.anders;
        }
    }
    let Ok(mut api) = hidapi::HidApi::new() else { return };
    let mut da: Vec<Geraet> = Vec::new();
    let mut gesucht: Option<Instant> = None;
    let start = Instant::now();
    while an() {
        if gesucht.is_none_or(|t| t.elapsed() > Duration::from_secs(3)) {
            gesucht = Some(Instant::now());
            let _ = api.reset_devices();
            let _ = api.add_devices(NINTENDO, 0);
            for i in api.device_list() {
                if i.vendor_id() != NINTENDO || !kann(i.product_id()) || da.iter().any(|g| g.pfad.as_c_str() == i.path()) {
                    continue;
                }
                let Some(nr) = (0..4u8).find(|n| da.iter().all(|g| g.nr != *n)) else { break };
                if let Ok(dev) = i.open_device(&api) {
                    let _ = dev.set_blocking_mode(false);
                    let t = Instant::now();
                    da.push(Geraet { pfad: i.path().to_owned(), pid: i.product_id(), nr, dev, anders: false, w: Wii::neu(start.elapsed().as_secs_f32(), nr), h: Haltung::nur_lage(), hn: Haltung::nur_lage(), plus: false, zeit: t, gesendet: t, letzt: None });
                }
            }
        }
        if da.is_empty() {
            std::thread::sleep(Duration::from_millis(300));
            continue;
        }
        let mut buf = [0u8; 64];
        da.retain_mut(|g| {
            let t = start.elapsed().as_secs_f32();
            let mut neu = false;
            for _ in 0..64 {
                match g.dev.read(&mut buf) {
                    Ok(0) => break,
                    Ok(n) => neu |= g.w.bericht(&buf[..n], t),
                    Err(_) => {
                        if g.letzt.is_some() {
                            melden(g.nr, g.pid, None);
                        }
                        return false;
                    }
                }
            }
            if let Some(b) = g.w.naechster(t) {
                senden(g, &b);
            }
            if g.w.hat_plus() != g.plus {
                g.plus = g.w.hat_plus();
                g.h = if g.plus { Haltung::fuer(true) } else { Haltung::nur_lage() };
            }
            if neu {
                let dt = g.zeit.elapsed().as_secs_f32();
                g.zeit = Instant::now();
                let (b, a) = g.w.tasten();
                let s = Stand { b, a, fern: g.w.fern().map(|w| g.h.weiter(w, dt)), nunchuk: g.w.nunchuk().map(|w| g.hn.weiter(w, dt)) };
                let f = |x: &Option<[f32; 3]>| x.unwrap_or_default();
                let (taste, bewegt) = match &g.letzt {
                    None => (true, true),
                    Some(l) => (l.b != s.b, l.a != s.a || f(&l.fern).iter().chain(&f(&l.nunchuk)).zip(f(&s.fern).iter().chain(&f(&s.nunchuk))).any(|(a, b)| (a - b).abs() >= 0.3)),
                };
                let seit = g.gesendet.elapsed();
                if taste || (bewegt && seit >= Duration::from_millis(14)) || seit >= Duration::from_millis(250) {
                    g.gesendet = Instant::now();
                    melden(g.nr, g.pid, Some(s.clone()));
                    g.letzt = Some(s);
                }
            }
            true
        });
        std::thread::sleep(Duration::from_millis(5));
    }
    for g in &mut da {
        // wieder auf „nur Tasten“ zurück, außer ein anderes Programm benutzt sie
        if g.w.schritt == Schritt::Fertig {
            senden(g, &befehl(&[0x12, 0x00, 0x30]));
        }
        if g.letzt.is_some() {
            melden(g.nr, g.pid, None);
        }
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    /// Nachgebaute Fernbedienung: antwortet auf die Befehle wie eine echte
    struct Echt {
        nunchuk: bool,
        plus: bool,
        an: Option<u8>,
        modus: u8,
        log: Vec<(u8, u8, u8)>,
    }
    impl Echt {
        fn nimm(&mut self, b: &Befehl) -> Option<Vec<u8>> {
            self.log.push((b[0], b[2], b[4]));
            match b[0] {
                0x12 => self.modus = b[2],
                0x16 if b[2] == 0xa4 && b[4] == 0xf0 => self.an = None,
                0x16 if b[2] == 0xa6 && b[4] == 0xfe && self.plus => self.an = Some(b[6]),
                0x17 => {
                    let k: Option<[u8; 6]> = match b[2] {
                        0xa4 if self.nunchuk => Some([0, 0, 0xa4, 0x20, 0, 0]),
                        0xa6 if self.plus => Some([0, 0, 0xa6, 0x20, 0, 5]),
                        _ => None,
                    };
                    let mut r = vec![0u8; 22];
                    (r[0], r[3], r[5]) = (0x21, if k.is_some() { 0x50 } else { 0x57 }, 0xfa);
                    r[6..12].copy_from_slice(&k.unwrap_or_default());
                    return Some(r);
                }
                _ => {}
            }
            None
        }
        /// flach gehalten, Tasten oben
        fn meldung(&self, l: u8, u: u8, ext: [u8; 6]) -> Vec<u8> {
            let mut r = vec![self.modus, l, u, 0x80, 0x80, 0x99];
            r.extend(ext);
            r.resize(22, 0);
            r
        }
    }
    fn lauf(w: &mut Wii, e: &mut Echt, t: &mut f32, sek: f32) {
        let ende = *t + sek;
        while *t < ende {
            *t += 0.01;
            if let Some(b) = w.naechster(*t) {
                if let Some(r) = e.nimm(&b) {
                    w.bericht(&r, *t);
                }
            }
        }
    }
    fn paar(nunchuk: bool, plus: bool) -> (Wii, Echt, f32) {
        let (mut w, mut e, mut t) = (Wii::neu(0.0, 0), Echt { nunchuk, plus, an: None, modus: 0x30, log: vec![] }, 0.0);
        lauf(&mut w, &mut e, &mut t, 0.9);
        assert!(e.log.is_empty()); // erst zuhören
        lauf(&mut w, &mut e, &mut t, 3.5);
        assert_eq!(w.schritt, Schritt::Fertig);
        assert_eq!(e.modus, 0x35);
        (w, e, t)
    }
    #[test]
    fn erkennt_was_angesteckt_ist() {
        for (n, p, an) in [(false, false, None), (true, false, None), (false, true, Some(4)), (true, true, Some(5))] {
            let (w, e, _) = paar(n, p);
            assert_eq!((w.nun, w.plus, e.an), (n, p, an));
        }
    }
    #[test]
    fn tasten_und_lage() {
        let (mut w, e, t) = paar(false, false);
        assert!(w.bericht(&e.meldung(0x08, 0x08 | 0x04, [0xff; 6]), t));
        let (b, _) = w.tasten();
        assert_eq!((b[0], b[7], b[12], b[2], b[4]), (1.0, 1.0, 1.0, 0.0, 0.0)); // A, B, hoch
        let g = w.fern().unwrap().g;
        assert!((g[1] - 1.0).abs() < 0.03 && g[0].abs() < 0.03 && g[2].abs() < 0.03, "{g:?}");
    }
    #[test]
    fn nunchuk_ohne_und_mit_plus() {
        let (mut w, e, t) = paar(true, false);
        w.bericht(&e.meldung(0, 0, [128, 128, 0x80, 0x80, 0xb2, 0x03]), t);
        w.bericht(&e.meldung(0, 0, [220, 128, 0x80, 0x80, 0xb2, 0x02]), t); // rechts, Z gedrückt
        let (b, a) = w.tasten();
        assert_eq!((b[4], b[6], a[0], a[1]), (0.0, 1.0, 1.0, 0.0));
        assert!((w.nunchuk().unwrap().g[1] - 1.0).abs() < 0.02);
        let (mut w, e, t) = paar(true, true);
        // Drehsensor in Ruhe (8192 = 0x2000), langsam; danach Nunchuk mit gedrücktem C
        w.bericht(&e.meldung(0, 0, [0, 0, 0, 0x83, 0x83, 0x82]), t);
        assert_eq!(w.fern().unwrap().dreh, [0.0; 3]);
        w.bericht(&e.meldung(0, 0, [128, 36, 0x80, 0x80, 0xb3, 0x04]), t);
        w.bericht(&e.meldung(0, 0, [128, 128, 0x80, 0x80, 0xb3, 0x04]), t);
        let (b, _) = w.tasten();
        assert_eq!((b[4], b[6]), (1.0, 0.0));
        assert!((w.nunchuk().unwrap().g[1] - 1.0).abs() < 0.05);
        assert!(w.anders.is_none());
    }
    #[test]
    fn nunchuk_wird_nachtraeglich_erkannt() {
        let (mut w, mut e, mut t) = paar(false, true);
        e.nunchuk = true;
        for _ in 0..100 {
            t += 0.01;
            w.bericht(&e.meldung(0, 0, [0, 0, 0, 0x83, 0x83, 0x82]), t);
            if let Some(b) = w.naechster(t) {
                e.nimm(&b);
            }
        }
        lauf(&mut w, &mut e, &mut t, 3.0);
        assert!(w.nun && w.plus && e.an == Some(5));
        // ohne Motion Plus meldet die Fernbedienung das Einstecken selbst
        let (mut w, mut e, mut t) = paar(false, false);
        e.nunchuk = true;
        t += 2.0;
        w.bericht(&[0x20, 0, 0, 2, 0, 0, 200], t);
        lauf(&mut w, &mut e, &mut t, 3.0);
        assert!(w.nun);
    }
    #[test]
    fn mischt_sich_nicht_ein() {
        // Dolphin benutzt sie schon: Es wird mitgelesen, aber nichts gesendet
        let (mut w, mut t) = (Wii::neu(0.0, 0), 0.0);
        for _ in 0..1000 {
            t += 0.01;
            w.bericht(&[0x37, 0, 8, 0x80, 0x80, 0x99, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], t);
            assert!(w.naechster(t).is_none());
        }
        assert_eq!(w.tasten().0[0], 1.0);
        assert!(w.fern().is_some());
        // Dolphin kommt erst später dazu: ebenfalls überlassen
        let (mut w, _, mut t) = paar(true, true);
        w.bericht(&[0x33, 0, 0, 0x80, 0x80, 0x99, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], t);
        for _ in 0..500 {
            t += 0.01;
            assert!(w.naechster(t).is_none());
        }
    }
    #[test]
    fn kurze_berichte_schaden_nicht() {
        let (mut w, _, t) = paar(true, true);
        for id in 0..=255u8 {
            for n in 0..14 {
                let mut r = vec![0x5a; n];
                if n > 0 {
                    r[0] = id;
                }
                w.bericht(&r, t);
            }
        }
    }
}
