//! Bewegungssensor (Gyro) von PS4- und PS5-Controllern und Joy-Cons.
//! PS-Controller: Es wird nur mitgelesen, nie etwas an den Controller geschickt.
//! Per USB steht der Sensor in jedem Bericht. Per Bluetooth nur, wenn schon ein anderes Programm (z. B. Steam) den vollen Modus eingeschaltet hat.
//! Joy-Con: siehe unten; nur mit eigenem Schalter wird der Sensor eingeschaltet, sonst auch hier nur mitgelesen.
//! Gelesen wird nur, solange der Schalter bei einem Gamepad an ist.

use std::sync::atomic::{AtomicBool, Ordering};

static AN: AtomicBool = AtomicBool::new(false);
static LAEUFT: AtomicBool = AtomicBool::new(false);
pub fn an() -> bool {
    AN.load(Ordering::SeqCst)
}

pub const SONY: u16 = 0x054c;
const PS5: [u16; 2] = [0x0ce6, 0x0df2];
const PS4: [u16; 3] = [0x05c4, 0x09cc, 0x0ba0];
pub fn kann(vid: u16, pid: u16) -> bool {
    vid == SONY && (PS5.contains(&pid) || PS4.contains(&pid))
}

/// Drehung in Grad je Sekunde und Beschleunigung in g, Achsen: x nach rechts, y aus der Oberseite heraus, z zum Spieler
#[derive(Clone, Copy, Debug, PartialEq)]
pub struct Werte {
    pub dreh: [f32; 3],
    pub g: [f32; 3],
}
/// Sensorwerte aus einem Bericht des Controllers holen (None = dieser Bericht enthält keine)
pub fn lesen(pid: u16, r: &[u8]) -> Option<Werte> {
    let ab = match (PS5.contains(&pid), r.first()?) {
        (true, 0x01) if r.len() >= 60 => 16,
        (true, 0x31) if r.len() >= 60 => 17,
        (false, 0x01) if r.len() >= 60 => 13,
        (false, 0x11) if r.len() >= 60 => 15,
        _ => return None,
    };
    let w = |i: usize| i16::from_le_bytes([r[ab + i * 2], r[ab + i * 2 + 1]]) as f32;
    let (d, g) = (2000.0 / 32768.0, 1.0 / 8192.0);
    let v = Werte { dreh: [w(0) * d, w(1) * d, w(2) * d], g: [w(3) * g, w(4) * g, w(5) * g] };
    (v.g != [0.0; 3]).then_some(v)
}

/// Rechnet aus den Sensorwerten die Haltung aus: [neigen, rollen, schwenken] in Grad.
/// Neigen gilt gegenüber der üblichen Haltung (die merkt er sich langsam), Schwenken kehrt von selbst zur Mitte zurück.
#[derive(Default)]
pub struct Haltung {
    da: bool,
    neig: f32,
    roll: f32,
    schwenk: f32,
    ruhe: f32,
    fehler: [f32; 3],
    /// Joy-Con: Der Nullpunkt kann weiter daneben liegen, also auch größere gleichbleibende Fehler erkennen
    locker: bool,
    /// Kein Drehsensor: die Lage kommt allein aus der Schwerkraft, muss also schneller folgen
    nur_g: bool,
    vor: Option<Werte>,
    still: f32,
}
impl Haltung {
    pub fn fuer(locker: bool) -> Haltung {
        Haltung { locker, ..Default::default() }
    }
    pub fn nur_lage() -> Haltung {
        Haltung { nur_g: true, ..Default::default() }
    }
    pub fn weiter(&mut self, w: Werte, dt: f32) -> [f32; 3] {
        let dt = dt.clamp(0.0005, 0.1);
        let [ax, ay, az] = w.g;
        let staerke = (ax * ax + ay * ay + az * az).sqrt();
        let neig = (-az).atan2((ax * ax + ay * ay).sqrt()).to_degrees();
        let roll = (-ax).atan2(ay.abs().max(0.05)).to_degrees();
        if !self.da {
            *self = Haltung { da: true, neig, roll, ruhe: neig, locker: self.locker, nur_g: self.nur_g, ..Default::default() };
        }
        // Liegt der Controller still, zeigt der Sensor nur seinen eigenen Fehler an: merken und abziehen
        if w.dreh.iter().zip(self.fehler).all(|(d, f)| (d - f).abs() < 2.5) {
            for i in 0..3 {
                self.fehler[i] += (w.dreh[i] - self.fehler[i]) * (dt * 0.8);
            }
        }
        if self.locker {
            let gleich = self.vor.is_some_and(|v| (0..3).all(|i| (w.dreh[i] - v.dreh[i]).abs() < 1.0 && (w.g[i] - v.g[i]).abs() < 0.02 && w.dreh[i].abs() < 15.0));
            self.still = if gleich { self.still + dt } else { 0.0 };
            if self.vor.is_none() || !gleich {
                self.vor = Some(w);
            }
            if self.still > 0.8 {
                for i in 0..3 {
                    self.fehler[i] += (w.dreh[i] - self.fehler[i]) * (dt * 6.0).min(1.0);
                }
            }
        }
        let d = [w.dreh[0] - self.fehler[0], w.dreh[1] - self.fehler[1], w.dreh[2] - self.fehler[2]];
        // Der Drehsensor ist schnell, die Schwerkraft hält ihn auf Dauer richtig (nur, wenn der Controller nicht gerade geschüttelt wird)
        let k = if (if self.nur_g { 0.7..1.3 } else { 0.8..1.2 }).contains(&staerke) { (dt * if self.nur_g { 12.0 } else { 1.5 }).min(1.0) } else { 0.0 };
        self.neig += d[0] * dt;
        self.neig += (neig - self.neig) * k;
        self.roll -= d[2] * dt;
        self.roll += (roll - self.roll) * k;
        self.schwenk += d[1] * dt;
        self.schwenk -= self.schwenk * (dt * 0.35);
        self.ruhe += (self.neig - self.ruhe) * (dt * 0.08);
        let r = |x: f32| (x.clamp(-90.0, 90.0) * 10.0).round() / 10.0;
        [r(self.neig - self.ruhe), r(self.roll), r(self.schwenk)]
    }
}

/// Haltung eines Controllers. quer = dieselbe Bewegung für einen einzelnen Joy-Con, der quer gehalten wird
#[derive(Clone, Copy, Debug, PartialEq)]
pub struct Messung {
    pub auf: [f32; 3],
    pub quer: Option<[f32; 3]>,
}

// ---- Joy-Con (Nintendo Switch)
// Der Sensor ist nach dem Verbinden aus. Eingeschaltet wird er nur mit dem eigenen Schalter und nur, wenn er nicht ohnehin schon sendet.
pub const NINTENDO: u16 = 0x057e;
pub const JOY_L: u16 = 0x2006;
pub const JOY_R: u16 = 0x2007;
pub fn joycon(pid: u16) -> bool {
    pid == JOY_L || pid == JOY_R
}

/// Werkseinstellung des Sensors: Nullpunkt der Drehung (Rohwert) und Umrechnung in Grad je Sekunde und g
#[derive(Clone, Copy, Debug, PartialEq)]
pub struct Eichung {
    null: [f32; 3],
    dreh: [f32; 3],
    g: [f32; 3],
}
impl Default for Eichung {
    fn default() -> Self {
        Eichung { null: [0.0; 3], dreh: [936.0 / 13371.0; 3], g: [1.0 / 4096.0; 3] }
    }
}
impl Eichung {
    /// 24 Bytes ab Adresse 0x6020; unsinnige Werte werden nicht übernommen
    fn werk(d: &[u8]) -> Option<Eichung> {
        let w = |i: usize| Some(i16::from_le_bytes([*d.get(i * 2)?, *d.get(i * 2 + 1)?]) as f32);
        let mut e = Eichung::default();
        for i in 0..3 {
            let (g0, g1, d0, d1) = (w(i)?, w(i + 3)?, w(i + 6)?, w(i + 9)?);
            if !(8000.0..32000.0).contains(&(g1 - g0)) || !(8000.0..20000.0).contains(&(d1 - d0)) || d0.abs() > 1500.0 {
                return None;
            }
            e.g[i] = 4.0 / (g1 - g0);
            e.dreh[i] = 936.0 / (d1 - d0);
            e.null[i] = d0;
        }
        Some(e)
    }
    /// 26 Bytes ab Adresse 0x8026: in der Konsole neu eingestellter Nullpunkt, falls vorhanden
    fn eigen(&mut self, d: &[u8]) {
        if d.len() < 20 || d[0] != 0xb2 || d[1] != 0xa1 {
            return;
        }
        let n = [14, 16, 18].map(|i| i16::from_le_bytes([d[i], d[i + 1]]) as f32);
        if n.iter().all(|x| x.abs() <= 1500.0) {
            self.null = n;
        }
    }
}

/// Bericht eines Joy-Con → Werte beim aufrechten Halten (Achsen wie bei den PS-Controllern). Darin stehen immer drei Messungen, hier gemittelt
pub fn joy_lesen(pid: u16, r: &[u8], e: &Eichung) -> Option<Werte> {
    if !matches!(r.first()?, 0x30..=0x33) || r.len() < 49 {
        return None;
    }
    let mut w = [0f32; 6];
    for (i, x) in w.iter_mut().enumerate() {
        for m in 0..3 {
            let a = 13 + m * 12 + i * 2;
            *x += i16::from_le_bytes([r[a], r[a + 1]]) as f32 / 3.0;
        }
    }
    if w[..3] == [0.0; 3] {
        return None; // Sensor ist aus
    }
    let g = [w[0] * e.g[0], w[1] * e.g[1], w[2] * e.g[2]];
    let d = [0, 1, 2].map(|i| (w[i + 3] - e.null[i]) * e.dreh[i]);
    // im rechten Joy-Con sitzt der Sensor gespiegelt
    let s = if pid == JOY_R { -1.0 } else { 1.0 };
    let um = |v: [f32; 3]| [-v[1] * s, v[2] * s, -v[0]];
    Some(Werte { dreh: um(d), g: um(g) })
}
/// Dieselben Werte für einen einzelnen, quer gehaltenen Joy-Con (Schiene oben)
fn quer(pid: u16, w: Werte) -> Werte {
    let um = |v: [f32; 3]| if pid == JOY_R { [-v[2], v[1], v[0]] } else { [v[2], v[1], -v[0]] };
    Werte { dreh: um(w.dreh), g: um(w.g) }
}

/// Was zuletzt vom Joy-Con kam und was ihm schon geschickt wurde (Zeiten in Sekunden)
#[derive(Default)]
pub struct Joy {
    eich: Eichung,
    /// 0 = Werkseinstellung fehlt, 1 = eigene Einstellung fehlt, 2 = fertig
    stufe: u8,
    fragen: u8,
    versuche: u32,
    nr: u8,
    gesendet: f32,
    voll: f32,
    sensor: f32,
    /// kam schon einmal etwas vom Sensor?
    da: bool,
}
impl Joy {
    fn neu(t: f32) -> Joy {
        Joy { gesendet: t, voll: t, sensor: t, ..Default::default() }
    }
    /// Bericht auswerten
    fn bericht(&mut self, pid: u16, r: &[u8], t: f32) -> Option<Werte> {
        if r.first() == Some(&0x21) && r.len() >= 20 && r[13] == 0x90 && r[14] == 0x10 {
            let ab = u32::from_le_bytes([r[15], r[16], r[17], r[18]]);
            let d = &r[20..r.len().min(20 + r[19] as usize)];
            if ab == 0x6020 && self.stufe == 0 {
                if let Some(e) = Eichung::werk(d) {
                    self.eich = e;
                }
                (self.stufe, self.fragen) = (1, 0);
            } else if ab == 0x8026 && self.stufe == 1 {
                self.eich.eigen(d);
                self.stufe = 2;
            }
        }
        if matches!(r.first(), Some(0x30..=0x33)) {
            self.voll = t;
        }
        let w = joy_lesen(pid, r, &self.eich)?;
        self.sensor = t;
        self.da = true;
        self.versuche = 0;
        Some(w)
    }
    /// Welcher Befehl ist als Nächstes nötig? Meist keiner. Es wird nur ein- und umgeschaltet und gelesen, nie etwas im Joy-Con gespeichert
    fn naechster(&mut self, t: f32) -> Option<[u8; 16]> {
        let aus = t - self.sensor > 1.5;
        let warten = if !aus { 0.3 } else if self.versuche < 8 { 1.0 } else { 15.0 };
        if t - self.gesendet < warten {
            return None;
        }
        let (bef, dat): (u8, [u8; 5]) = if aus {
            self.versuche = self.versuche.saturating_add(1);
            if t - self.voll > 1.5 && self.versuche % 2 == 1 {
                (0x03, [0x30, 0, 0, 0, 0]) // voller Bericht
            } else {
                (0x40, [1, 0, 0, 0, 0]) // Sensor an
            }
        } else if self.stufe < 2 && self.da {
            if self.fragen >= 5 {
                (self.stufe, self.fragen) = (self.stufe + 1, 0); // keine Antwort: mit den üblichen Werten weiter
                return None;
            }
            self.fragen += 1;
            (0x10, if self.stufe == 0 { [0x20, 0x60, 0, 0, 24] } else { [0x26, 0x80, 0, 0, 26] }) // Werkseinstellung lesen
        } else {
            return None;
        };
        self.gesendet = t;
        self.nr = (self.nr + 1) & 15;
        // 0x01 = Befehl, laufende Nummer, 8 Bytes „kein Rütteln“, Befehl, Daten
        let mut r = [0x01, self.nr, 0x00, 0x01, 0x40, 0x40, 0x00, 0x01, 0x40, 0x40, bef, 0, 0, 0, 0, 0];
        r[11..].copy_from_slice(&dat);
        Some(r)
    }
}

static JOY_AN: AtomicBool = AtomicBool::new(false);
/// Darf bl0kz den Sensor der Joy-Cons selbst einschalten?
pub fn joy_darf(an: bool) {
    JOY_AN.store(an, Ordering::SeqCst);
}

/// Ein- oder ausschalten. melden(Kennung, der wievielte gleiche Controller, wie viele Controller mit Sensor (ein Joy-Con-Paar zählt als einer), Haltung oder None = weg)
pub fn setzen<F: Fn(u16, usize, usize, Option<Messung>) + Send + 'static>(an: bool, melden: F) {
    AN.store(an, Ordering::SeqCst);
    if an && !LAEUFT.swap(true, Ordering::SeqCst) {
        std::thread::spawn(move || loop {
            schleife(&melden);
            LAEUFT.store(false, Ordering::SeqCst);
            // inzwischen wieder eingeschaltet? Dann weiter, sonst Schluss
            if !cfg!(windows) || !AN.load(Ordering::SeqCst) || LAEUFT.swap(true, Ordering::SeqCst) {
                break;
            }
            std::thread::sleep(std::time::Duration::from_millis(500));
        });
    }
}

#[cfg(not(windows))]
fn schleife<F: Fn(u16, usize, usize, Option<Messung>)>(_: &F) {}

#[cfg(windows)]
fn schleife<F: Fn(u16, usize, usize, Option<Messung>)>(melden: &F) {
    use std::time::{Duration, Instant};
    struct Geraet {
        pfad: std::ffi::CString,
        pid: u16,
        dev: hidapi::HidDevice,
        h: Haltung,
        hq: Haltung,
        joy: Joy,
        zeit: Instant,
        gesendet: Instant,
        letzt: Messung,
        aktiv: bool,
    }
    let Ok(mut api) = hidapi::HidApi::new() else { return };
    let mut da: Vec<Geraet> = Vec::new();
    let mut gesucht: Option<Instant> = None;
    let start = Instant::now();
    let zaehlen = |da: &[Geraet]| {
        let z = |p: u16| da.iter().filter(|g| g.pid == p).count();
        da.iter().filter(|g| !joycon(g.pid)).count() + z(JOY_L).max(z(JOY_R))
    };
    while an() {
        if gesucht.is_none_or(|t| t.elapsed() > Duration::from_secs(3)) {
            gesucht = Some(Instant::now());
            let _ = api.reset_devices();
            let _ = api.add_devices(SONY, 0);
            let _ = api.add_devices(NINTENDO, 0);
            let mut neu = false;
            for i in api.device_list() {
                // Nutzungsseite 1, Nutzung 5 = Gamepad (der PS5-Controller meldet daneben noch andere Teile)
                let joy = i.vendor_id() == NINTENDO && joycon(i.product_id()) && i.usage_page() == 1;
                if !(joy || kann(i.vendor_id(), i.product_id()) && i.usage_page() == 1 && i.usage() == 5) || da.iter().any(|g| g.pfad.as_c_str() == i.path()) || da.len() >= 8 {
                    continue;
                }
                if let Ok(dev) = i.open_device(&api) {
                    let _ = dev.set_blocking_mode(false);
                    let t = Instant::now();
                    da.push(Geraet { pfad: i.path().to_owned(), pid: i.product_id(), dev, h: Haltung::fuer(joy), hq: Haltung::fuer(joy), joy: Joy::neu(start.elapsed().as_secs_f32()), zeit: t, gesendet: t, letzt: Messung { auf: [0.0; 3], quer: None }, aktiv: false });
                    neu = true;
                }
            }
            if neu {
                da.sort_by(|a, b| a.pfad.cmp(&b.pfad));
            }
        }
        if da.is_empty() {
            std::thread::sleep(Duration::from_millis(300));
            continue;
        }
        let alle = zaehlen(&da);
        let mut weg = Vec::new();
        let mut buf = [0u8; 128];
        for i in 0..da.len() {
            let nr = da[..i].iter().filter(|g| g.pid == da[i].pid).count();
            let g = &mut da[i];
            let mut wert = None;
            let jetzt = start.elapsed().as_secs_f32();
            // alles abholen, was seit dem letzten Mal kam; gerechnet wird mit dem neuesten Bericht
            for _ in 0..64 {
                match g.dev.read(&mut buf) {
                    Ok(0) => break,
                    Ok(n) if joycon(g.pid) => wert = g.joy.bericht(g.pid, &buf[..n], jetzt).or(wert),
                    Ok(n) => wert = lesen(g.pid, &buf[..n]).or(wert),
                    Err(_) => {
                        weg.push(i);
                        break;
                    }
                }
            }
            if joycon(g.pid) && JOY_AN.load(Ordering::SeqCst) && weg.last() != Some(&i) {
                if let Some(b) = g.joy.naechster(jetzt) {
                    let _ = g.dev.write(&b);
                }
            }
            if let Some(w) = wert {
                let dt = g.zeit.elapsed().as_secs_f32();
                g.zeit = Instant::now();
                g.aktiv = true;
                let p = Messung { auf: g.h.weiter(w, dt), quer: joycon(g.pid).then(|| g.hq.weiter(quer(g.pid, w), dt)) };
                let anders = p.auf.iter().zip(g.letzt.auf).chain(p.quer.unwrap_or_default().iter().zip(g.letzt.quer.unwrap_or_default())).any(|(a, b)| (a - b).abs() >= 0.3);
                if (anders && g.gesendet.elapsed() >= Duration::from_millis(14)) || g.gesendet.elapsed() >= Duration::from_millis(250) {
                    g.gesendet = Instant::now();
                    g.letzt = p;
                    melden(g.pid, nr, alle, Some(p));
                }
            }
            if weg.last() == Some(&i) && g.aktiv {
                melden(g.pid, nr, alle, None);
            }
        }
        for i in weg.into_iter().rev() {
            da.remove(i);
        }
        std::thread::sleep(Duration::from_millis(5));
    }
    for i in 0..da.len() {
        let nr = da[..i].iter().filter(|g| g.pid == da[i].pid).count();
        melden(da[i].pid, nr, zaehlen(&da), None);
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    fn bericht(ab: usize, id: u8, w: [i16; 6]) -> Vec<u8> {
        let mut r = vec![0u8; 64];
        r[0] = id;
        for (i, x) in w.iter().enumerate() {
            r[ab + i * 2..ab + i * 2 + 2].copy_from_slice(&x.to_le_bytes());
        }
        r
    }
    fn ruhig(g: [f32; 3]) -> Werte {
        Werte { dreh: [0.0; 3], g }
    }
    #[test]
    fn berichte() {
        let w = [16, -32, 48, 0, 8192, 4096];
        for (pid, id, ab) in [(0x0ce6, 1, 16), (0x0ce6, 0x31, 17), (0x09cc, 1, 13), (0x09cc, 0x11, 15)] {
            let v = lesen(pid, &bericht(ab, id, w)).unwrap();
            assert_eq!(v.g, [0.0, 1.0, 0.5]);
            assert!((v.dreh[1] + 1.953).abs() < 0.01);
        }
        assert!(lesen(0x0ce6, &[1, 2, 3]).is_none()); // kurzer Bluetooth-Bericht ohne Sensor
        assert!(lesen(0x0ce6, &[]).is_none());
        assert!(lesen(0x0ce6, &bericht(16, 1, [0; 6])).is_none());
    }
    #[test]
    fn neigen_und_rollen() {
        let mut h = Haltung::default();
        for _ in 0..100 {
            assert_eq!(h.weiter(ruhig([0.0, 1.0, 0.0]), 0.01), [0.0, 0.0, 0.0]);
        }
        // eine Zehntelsekunde mit 100 Grad je Sekunde: vorne hoch, rechts herunter, nach links geschwenkt
        let mut p = [0.0; 3];
        for _ in 0..10 {
            p = h.weiter(Werte { dreh: [100.0, 100.0, -100.0], g: [0.0, 2.0, 0.0] }, 0.01);
        }
        assert!(p.iter().all(|x| (9.0..10.5).contains(x)), "{p:?}");
    }
    #[test]
    fn schwerkraft_haelt_die_lage() {
        let mut h = Haltung::default();
        h.weiter(ruhig([0.0, 1.0, 0.0]), 0.01);
        let s = 30f32.to_radians();
        let mut p = [0.0; 3];
        for _ in 0..400 {
            p = h.weiter(ruhig([-s.sin(), s.cos(), 0.0]), 0.01);
        }
        assert!((p[1] - 30.0).abs() < 1.0, "{p:?}");
    }
    #[test]
    fn eigener_fehler_wandert_nicht() {
        let mut h = Haltung::default();
        let mut p = [0.0; 3];
        for _ in 0..3000 {
            p = h.weiter(Werte { dreh: [1.0, 1.0, 1.0], g: [0.0, 1.0, 0.0] }, 0.01);
        }
        assert!(p.iter().all(|x| x.abs() < 0.5), "{p:?}");
    }
    fn joy(id: u8, w: [i16; 6]) -> Vec<u8> {
        let mut r = vec![0u8; 49];
        r[0] = id;
        for m in 0..3 {
            for (i, x) in w.iter().enumerate() {
                r[13 + m * 12 + i * 2..15 + m * 12 + i * 2].copy_from_slice(&x.to_le_bytes());
            }
        }
        r
    }
    #[test]
    fn joycon_achsen() {
        let e = Eichung::default();
        // flach auf dem Tisch, Tasten oben: links zeigt der Sensor +1 g, rechts -1 g; beide müssen „oben“ ergeben
        for (pid, z) in [(JOY_L, 4096), (JOY_R, -4096)] {
            let v = joy_lesen(pid, &joy(0x30, [0, 0, z, 0, 0, 0]), &e).unwrap();
            assert!((v.g[1] - 1.0).abs() < 0.001 && v.g[0].abs() < 0.001 && v.g[2].abs() < 0.001, "{v:?}");
            let q = quer(pid, v);
            assert!((q.g[1] - 1.0).abs() < 0.001);
        }
        assert!(joy_lesen(JOY_L, &joy(0x30, [0; 6]), &e).is_none()); // Sensor aus
        assert!(joy_lesen(JOY_L, &joy(0x3f, [1; 6]), &e).is_none());
        assert!(joy_lesen(JOY_L, &[0x30, 1], &e).is_none());
    }
    #[test]
    fn joycon_eichung() {
        let w: [i16; 12] = [100, -50, 0, 16484, 16334, 16384, 20, -30, 5, 13391, 13341, 13376];
        let d: Vec<u8> = w.iter().flat_map(|x| x.to_le_bytes()).collect();
        let mut e = Eichung::werk(&d).unwrap();
        assert_eq!(e.null, [20.0, -30.0, 5.0]);
        assert!((e.dreh[0] - 0.07).abs() < 0.001);
        assert!(Eichung::werk(&[0xff; 24]).is_none() && Eichung::werk(&d[..10]).is_none());
        e.eigen(&[0xff; 26]);
        assert_eq!(e.null, [20.0, -30.0, 5.0]);
        let mut u = [0u8; 26];
        (u[0], u[1], u[14]) = (0xb2, 0xa1, 7);
        e.eigen(&u);
        assert_eq!(e.null, [7.0, 0.0, 0.0]);
    }
    #[test]
    fn joycon_sendet_nur_wenn_noetig() {
        // Sensor läuft schon: nur die Werkseinstellung wird gelesen, nichts eingeschaltet
        let (mut j, mut t) = (Joy::neu(0.0), 0.0f32);
        let mut bef = vec![];
        for _ in 0..600 {
            t += 0.015;
            assert!(j.bericht(JOY_L, &joy(0x30, [0, 0, 4096, 0, 0, 0]), t).is_some());
            if let Some(b) = j.naechster(t) {
                bef.push(b[10]);
                let (ad, l) = ([b[11], b[12], 0, 0], b[15]);
                let mut a = vec![0u8; 49];
                (a[0], a[13], a[14], a[19]) = (0x21, 0x90, 0x10, l);
                a[15..19].copy_from_slice(&ad);
                j.bericht(JOY_L, &a, t);
            }
        }
        assert_eq!(bef, [0x10, 0x10]);
        // gar kein voller Bericht: umschalten und einschalten, danach nur noch selten versuchen
        let (mut j, mut t, mut n) = (Joy::neu(0.0), 0.0f32, vec![]);
        for _ in 0..6000 {
            t += 0.015;
            if let Some(b) = j.naechster(t) {
                n.push((b[10], b[11]));
            }
        }
        assert_eq!(n[..2], [(0x03, 0x30), (0x40, 1)]);
        assert!(n.len() < 18, "{}", n.len());
        // voller Bericht ohne Sensor (so stellt ihn das Browser-Fenster ein): nur der Sensor wird eingeschaltet
        let (mut j, mut t, mut n) = (Joy::neu(0.0), 0.0f32, vec![]);
        for _ in 0..200 {
            t += 0.015;
            j.bericht(JOY_R, &joy(0x30, [0; 6]), t);
            n.extend(j.naechster(t).map(|b| (b[10], b[11])));
        }
        assert!(!n.is_empty() && n.iter().all(|x| *x == (0x40, 1)), "{n:?}");
    }
    #[test]
    fn joycon_nullpunkt_wird_gelernt() {
        let mut h = Haltung::fuer(true);
        let mut p = [0.0; 3];
        for _ in 0..1500 {
            p = h.weiter(Werte { dreh: [6.0, -7.0, 5.0], g: [0.0, 1.0, 0.0] }, 0.015);
        }
        assert!(p.iter().all(|x| x.abs() < 0.5), "{p:?}");
    }
}
