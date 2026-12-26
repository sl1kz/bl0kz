# bl0kz – Hinweise für die Arbeit an diesem Repository

- Antworten an den Nutzer immer auf Deutsch. Der Nutzer hat keine Programmierkenntnisse: Ergebnisse in einfachen Worten erklären.
- Oberfläche auf Deutsch. Block-Namen bleiben englisch (SAMMI-Stil, z. B. „Source Change Visibility“).
- Desktop-App mit Tauri 2 (Rust in `src-tauri/`, Oberfläche in `src/`).
- Vorlage für Aussehen und Verhalten ist der Design-Entwurf „bl0kz – UI-Entwurf“ (claude.ai-Artifact). Neue Funktionen werden dort ausprobiert und dann hierher übertragen.
- Gebaut wird über GitHub Actions (`.github/workflows/build.yml`), nicht lokal. Nach jedem Push prüfen, ob der Build grün ist.
- Geheimnisse (Stream-Key, Tokens, Passwörter, Signatur-Schlüssel) niemals ins Repository oder in den Chat. Exporte enthalten standardmäßig keine Geheimnisse.

## Aufbau der Oberfläche
- `design/Main.dc.html` ist eine Kopie des Design-Entwurfs. `node tools/port.js` erzeugt daraus `src/ui/template.js` und `src/ui/component.js` (nicht von Hand ändern).
- `src/runtime/dc.js` ist der eigene Vorlagen-Motor ({{…}}, `<sc-if>`, `<sc-for>`, setState).
- `src/app.js` startet alles und speichert die Daten (Liste `KEEP`) über die Rust-Befehle `load_state`/`save_state` in `state.json` im Ordner `Daten` neben bl0kz.exe (mit `state.bak.json` als Sicherung). Ist der Programmordner schreibgeschützt, liegt alles im App-Datenordner. Daneben: `Backups`, `Exporte`.

## Changelog
- Die Version heißt **0.1.N**, N = GitHub-Run-Nummer des Builds (Build 159 = Version 0.1.159). Der GitHub-Build setzt sie selbst in `Cargo.toml`/`tauri.conf.json` (im Repository bleibt 0.1.0). Intern bleibt der Tag `build-N` (ältere App-Versionen suchen danach).
- Jede Änderung, die der Nutzer merkt, kommt in `CHANGELOG.md` unter „## Version 0.1.N – Datum“ (N = nächste GitHub-Run-Nummer, vorher mit `gh run list` prüfen). Format: „Bereich: was sich geändert hat“. In der App und gegenüber Kevin immer „Version 0.1.N“ sagen, nicht „Build N“.
- `node tools/port.js` erzeugt daraus auch `src/changelog.js` (Reiter „Changelog“ in der App); der GitHub-Build schreibt den Abschnitt in den Release-Text.

## To-do
- Offene Punkte stehen in `TODO.md`. Erledigtes dort entfernen und in `CHANGELOG.md` eintragen.

## Regeln für zusammenspielende Teile (bitte bei neuen Funktionen beachten)
- Anzeigen, deren Daten woanders liegen (Popout-Deck im eigenen Fenster, Remote-Deck auf einem anderen PC): Änderungen werden **mitgeschickt**, nicht nur regelmäßig nachgefragt. Beispiel: Die Antwort auf `/api/rknob` enthält den ganzen neuen Deck-Stand, das Popout bekommt per Ereignis `deck-data` bei jeder Änderung den neuen Stand. Nachfragen (Polling) ist nur die Absicherung.
- Was der Nutzer gerade anfasst (z. B. ein gezogener Regler), wird lokal sofort gezeichnet; die anderen Elemente kommen aus dem mitgeschickten Stand. Den Stand für die Antwort erst nach dem Verarbeiten der Änderung frisch aus `comp.state` lesen.
- Der Content Creator ist eine eigene Fläche über dem Hauptfenster (`cc_view`). Alles, was im Hauptfenster als Popup oder obere Leiste erscheint, würde von ihr verdeckt – deshalb ist die obere Leiste im Content Creator ausgeblendet. Neue Popups im Hauptfenster dürfen nicht dort auftauchen, wo der Content Creator liegt.

- SAMMI-Import: **Nie etwas still weglassen.** Alles wird in passende Blöcke/Trigger übersetzt; was bl0kz noch nicht kann, kommt als sichtbarer, ausgeschalteter Platzhalter mit Originaldaten in den Button und steht im Event Log.

## Gamepad
- `src/pad/`: `formen.js` (alle Controller, 2D-Zeichnung, Zuordnung, Daumen/Kippen), `pad3d.js` (3D mit three.js), `pad.js`/`pad.html` (Anzeige für OBS und Vorschau, alles steht im Link), `eingabe.html` (unsichtbares Fenster, liest die Controller).
- `src-tauri/src/pad.rs` (Befehle, Modellpakete), `padserver.rs` (127.0.0.1:47890, Seite + WebSocket), `padspieler.rs` (Plätze für Spieler 1–4, mit Tests), `link.rs` Paket `BLG` (Controller übers Netzwerk). Oberfläche: `pad…`-Funktionen in `design/Main.dc.html`, Anbindung `padHost` in `src/app.js`.
- Mitgelieferte 3D-Modelle (`src/pad/modelle`, nur freie Lizenz, Namensnennung in `QUELLEN.md` und in der App) sind in `MODELLE` (formen.js) und in `pad.rs` eingetragen.
- Bewegungssensor: `src-tauri/src/gyro.rs` liest PS4-/PS5-Controller per HID nur mit (nie etwas an den Controller schicken). Ausnahme Joy-Con: Mit dem Schalter „Sensor der Joy-Cons einschalten“ (`joyAn`) schickt bl0kz den Befehl zum Einschalten, aber nur, wenn der Sensor nicht schon sendet; im Joy-Con wird nie etwas gespeichert. Gelesen wird nur, solange ein Gamepad den Schalter „Bewegungssteuerung (Gyro)“ an hat. Die Haltung kommt als `bw` = [neigen, rollen, schwenken] in Grad in den Meldungen an, bei einem Joy-Con-Paar sechs Werte (links, rechts) (`gyro`/`bewegung` in formen.js).
- Echte Wii-Fernbedienung: `src-tauri/src/wiimote.rs` (Schalter `wiiAn`, Befehl `pad_wii`) liest Tasten, Nunchuk, Beschleunigung und Motion Plus selbst per HID und meldet sie als Controller Nr. 12–15. Benutzt schon ein anderes Programm (Dolphin) die Fernbedienung, wird nie gesendet.
- Die 2D-Ansicht kommt bei Controllern mit 3D-Modell aus `src/pad/modelle/flach-<typ>.json`. Nach jeder Änderung an einem Modell `python3 tools/flach.py <typ>` laufen lassen; neue Typen in `FLACH` (formen.js) und `pad.rs` eintragen.
- Durchsichtiges Gehäuse und Farbverlauf: `src/pad/innen.js` zeichnet das Innenleben als weiches Bild (Vorbild: Fotos echter bunter Controller, Platine nur angedeutet), `glasig` in `pad3d.js` legt es hinter das Plastik, `huelle`/`verlaufDef` in `formen.js` für 2D. Texte auf dem Gehäuse stehen in `TEXTE` (formen.js), ohne Markennamen. Tasten der PlayStation-Modelle: `tools/knoepfe.py`.
- Regeln für die Hände (`schritt`, `festeLage` in `pad3d.js`): Hand liegt fest am Griff, Zeigefinger bleibt auf L/R, bei Sticks/Steuerkreuz/Tasten bewegt sich nur der Daumen. Nur bei Select/Start/Home dreht sich die ganze Hand, die hinteren Finger liegen außen um den Griff. Der Bildausschnitt wird einmal in Ruhelage gemessen und folgt nie den Händen (nur bei eingeschaltetem Bewegungssensor, wenn der Controller sonst aus dem Bild käme).
- Die Hände (`src/pad/modelle/hand.json`) sind Kevins Hände aus einem früheren Claude-Chat und fest eingebaut: Aussehen nicht verändern. Das PS5-Modell aus Kevins altem Overlay (CGTrader, „Editorial License“) darf nicht mitgeliefert werden; eingebaut ist das von AHarmlessPotato (CC BY 4.0).

## Testbuilds und Releases
- Jeder Push auf `main` baut einen **Testbuild** (Tag `build-N`, Name „bl0kz 0.1.N (Testbuild)“, auf GitHub als Vorabversion markiert). Die App zeigt unter Einstellungen › Updates mit dem Schalter „Releases | Testbuilds“, was angeboten wird.
- Ein **Release** ist ein getesteter Testbuild, der freigegeben wird: GitHub › Actions › „Release freigeben“ › die Zahl hinter 0.1. eintragen (oder `gh workflow run release.yml -f build=N`). Es wird nichts neu gebaut. Wieder zurück: Haken „zurueck“ setzen. Nur auf Kevins Wunsch freigeben.

## Android (nur das Spiel)
- `android/` enthält die Hülle für „Drive around the bl0kz“ als APK; `android/bauen.sh` baut sie direkt aus `src/` (Debian-Pakete siehe Skript, kein Gradle nötig). Der Signaturschlüssel liegt außerhalb des Repositorys und gehört nie hinein.
