//! Gamepad: welcher Controller gehört zu welchem Spieler (1–4)?
//! Ein Controller behält seinen Platz, solange er verbunden ist. Fällt er aus, bleibt der Platz frei,
//! und der nächste passende Controller, der sich verbindet, bekommt ihn zurück.

pub const PLAETZE: usize = 4;

#[derive(Default)]
pub struct Spieler {
    /// wer sitzt gerade wo: (Nummer des Controllers, Name)
    pub jetzt: [Option<(u8, String)>; PLAETZE],
    /// Name des Controllers, der zuletzt auf dem Platz saß (auch vom letzten Programmstart)
    pub merk: [String; PLAETZE],
    /// verbundene Controller ohne Platz (mehr als vier)
    warten: Vec<(u8, String)>,
}

impl Spieler {
    pub fn von(&self, n: u8) -> Option<u8> {
        self.jetzt.iter().position(|x| x.as_ref().is_some_and(|y| y.0 == n)).map(|i| i as u8 + 1)
    }
    /// Controller meldet sich. true = Plätze haben sich geändert
    pub fn da(&mut self, n: u8, name: &str) -> bool {
        if let Some(p) = self.von(n) {
            let p = p as usize - 1;
            if self.merk[p] == name {
                return false;
            }
            self.jetzt[p] = Some((n, name.into()));
            self.merk[p] = name.into();
            return true;
        }
        if self.warten.iter().any(|w| w.0 == n) {
            return false;
        }
        let frei = |i: &usize| self.jetzt[*i].is_none();
        let platz = (0..PLAETZE)
            .filter(frei)
            .find(|i| self.merk[*i] == name) // eigener Platz
            .or_else(|| (0..PLAETZE).filter(frei).find(|i| self.merk[*i].is_empty())) // noch nie vergeben
            .or_else(|| (0..PLAETZE).find(frei));
        match platz {
            Some(i) => self.setzen(i, n, name),
            None => self.warten.push((n, name.into())),
        }
        true
    }
    fn setzen(&mut self, i: usize, n: u8, name: &str) {
        self.jetzt[i] = Some((n, name.into()));
        self.merk[i] = name.into();
    }
    pub fn weg(&mut self, n: u8) -> bool {
        self.warten.retain(|w| w.0 != n);
        let Some(p) = self.von(n) else { return false };
        self.jetzt[p as usize - 1] = None;
        true
    }
    pub fn alle_weg(&mut self) {
        self.jetzt = Default::default();
        self.warten.clear();
    }
    /// Von Hand zuweisen; wer dort saß, tauscht den Platz
    pub fn zuweisen(&mut self, platz: usize, n: u8) -> bool {
        if platz == 0 || platz > PLAETZE {
            return false;
        }
        let ziel = platz - 1;
        let alt = self.von(n).map(|p| p as usize - 1);
        if alt == Some(ziel) {
            return false;
        }
        let ich = match alt {
            Some(a) => self.jetzt[a].take(),
            None => self.warten.iter().position(|w| w.0 == n).map(|i| self.warten.remove(i)),
        };
        let Some(ich) = ich else { return false };
        let dort = self.jetzt[ziel].take();
        let dort_merk = std::mem::take(&mut self.merk[ziel]);
        self.setzen(ziel, ich.0, &ich.1);
        match (alt, dort) {
            (Some(a), d) => {
                self.jetzt[a] = d;
                self.merk[a] = dort_merk;
            }
            (None, Some(d)) => self.warten.push(d),
            _ => {}
        }
        true
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    fn wer(s: &Spieler) -> Vec<Option<u8>> {
        s.jetzt.iter().map(|x| x.as_ref().map(|y| y.0)).collect()
    }
    #[test]
    fn platz_bleibt_beim_wiederverbinden() {
        let mut s = Spieler::default();
        for n in 0..4 {
            assert!(s.da(n, "DualSense"));
            assert!(!s.da(n, "DualSense"));
        }
        assert_eq!(wer(&s), [Some(0), Some(1), Some(2), Some(3)]);
        s.weg(0);
        assert_eq!(wer(&s), [None, Some(1), Some(2), Some(3)]); // die anderen rutschen nicht
        s.da(7, "DualSense");
        assert_eq!(wer(&s), [Some(7), Some(1), Some(2), Some(3)]);
    }
    #[test]
    fn tauschen_und_fuenfter() {
        let mut s = Spieler::default();
        for n in 0..5 {
            s.da(n, "X");
        }
        assert_eq!(s.von(4), None);
        s.zuweisen(1, 2);
        assert_eq!(wer(&s), [Some(2), Some(1), Some(0), Some(3)]);
        s.zuweisen(2, 4);
        assert_eq!(wer(&s), [Some(2), Some(4), Some(0), Some(3)]);
        assert_eq!(s.von(1), None);
        assert!(!s.zuweisen(3, 9) && !s.zuweisen(0, 1) && !s.zuweisen(5, 1));
    }
    #[test]
    fn neustart_mit_anderer_reihenfolge() {
        let mut s = Spieler { merk: ["Xbox".into(), "DualSense".into(), String::new(), String::new()], ..Default::default() };
        s.da(0, "DualSense");
        s.da(1, "Neu");
        s.da(2, "Xbox");
        assert_eq!(wer(&s), [Some(2), Some(0), Some(1), None]);
    }
}
