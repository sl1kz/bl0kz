//! Bewegungssensor (Gyro) von PS4- und PS5-Controllern. Es wird nur mitgelesen, nie etwas an den Controller geschickt:
//! Per USB steht der Sensor in jedem Bericht. Per Bluetooth nur, wenn schon ein anderes Programm (z. B. Steam) den vollen Modus eingeschaltet hat.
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
}
impl Haltung {
    pub fn weiter(&mut self, w: Werte, dt: f32) -> [f32; 3] {
        let dt = dt.clamp(0.0005, 0.1);
        let [ax, ay, az] = w.g;
        let staerke = (ax * ax + ay * ay + az * az).sqrt();
        let neig = (-az).atan2((ax * ax + ay * ay).sqrt()).to_degrees();
        let roll = (-ax).atan2(ay.abs().max(0.05)).to_degrees();
        if !self.da {
            *self = Haltung { da: true, neig, roll, ruhe: neig, ..Default::default() };
        }
        // Liegt der Controller still, zeigt der Sensor nur seinen eigenen Fehler an: merken und abziehen
        if w.dreh.iter().zip(self.fehler).all(|(d, f)| (d - f).abs() < 2.5) {
            for i in 0..3 {
                self.fehler[i] += (w.dreh[i] - self.fehler[i]) * (dt * 0.8);
            }
        }
        let d = [w.dreh[0] - self.fehler[0], w.dreh[1] - self.fehler[1], w.dreh[2] - self.fehler[2]];
        // Der Drehsensor ist schnell, die Schwerkraft hält ihn auf Dauer richtig (nur, wenn der Controller nicht gerade geschüttelt wird)
        let k = if (0.8..1.2).contains(&staerke) { (dt * 1.5).min(1.0) } else { 0.0 };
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

/// Ein- oder ausschalten. melden(Kennung, der wievielte gleiche Controller, wie viele Controller mit Sensor, Haltung oder None = weg)
pub fn setzen<F: Fn(u16, usize, usize, Option<[f32; 3]>) + Send + 'static>(an: bool, melden: F) {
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
fn schleife<F: Fn(u16, usize, usize, Option<[f32; 3]>)>(_: &F) {}

#[cfg(windows)]
fn schleife<F: Fn(u16, usize, usize, Option<[f32; 3]>)>(melden: &F) {
    use std::time::{Duration, Instant};
    struct Geraet {
        pfad: std::ffi::CString,
        pid: u16,
        dev: hidapi::HidDevice,
        h: Haltung,
        zeit: Instant,
        gesendet: Instant,
        letzt: [f32; 3],
        aktiv: bool,
    }
    let Ok(mut api) = hidapi::HidApi::new() else { return };
    let mut da: Vec<Geraet> = Vec::new();
    let mut gesucht: Option<Instant> = None;
    while an() {
        if gesucht.is_none_or(|t| t.elapsed() > Duration::from_secs(3)) {
            gesucht = Some(Instant::now());
            let _ = api.reset_devices();
            let _ = api.add_devices(SONY, 0);
            let mut neu = false;
            for i in api.device_list() {
                // Nutzungsseite 1, Nutzung 5 = Gamepad (der PS5-Controller meldet daneben noch andere Teile)
                if !kann(i.vendor_id(), i.product_id()) || i.usage_page() != 1 || i.usage() != 5 || da.iter().any(|g| g.pfad.as_c_str() == i.path()) || da.len() >= 4 {
                    continue;
                }
                if let Ok(dev) = i.open_device(&api) {
                    let _ = dev.set_blocking_mode(false);
                    let t = Instant::now();
                    da.push(Geraet { pfad: i.path().to_owned(), pid: i.product_id(), dev, h: Haltung::default(), zeit: t, gesendet: t, letzt: [0.0; 3], aktiv: false });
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
        let alle = da.len();
        let mut weg = Vec::new();
        let mut buf = [0u8; 128];
        for i in 0..da.len() {
            let nr = da[..i].iter().filter(|g| g.pid == da[i].pid).count();
            let g = &mut da[i];
            let mut wert = None;
            // alles abholen, was seit dem letzten Mal kam; gerechnet wird mit dem neuesten Bericht
            for _ in 0..64 {
                match g.dev.read(&mut buf) {
                    Ok(0) => break,
                    Ok(n) => wert = lesen(g.pid, &buf[..n]).or(wert),
                    Err(_) => {
                        weg.push(i);
                        break;
                    }
                }
            }
            if let Some(w) = wert {
                let dt = g.zeit.elapsed().as_secs_f32();
                g.zeit = Instant::now();
                g.aktiv = true;
                let p = g.h.weiter(w, dt);
                let anders = p.iter().zip(g.letzt).any(|(a, b)| (a - b).abs() >= 0.3);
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
        melden(da[i].pid, nr, da.len(), None);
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
}
