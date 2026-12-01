# bl0kz – To-do

Offene Punkte, die wir später angehen. Erledigtes wandert in `CHANGELOG.md`.

## Extensions auf das neue System umziehen
Das Extension-System mit eigenem Code steht (Build 19, Anleitung: `extensions/README.md`, erstes Beispiel: Spotify).
Erledigt: Spotify, ElevenLabs (Build 20), YouTube Music, Gemini, StreamElements (Build 22).
Neu als Extension: ChatGPT, Elgato Stream Deck, Elgato Wave Link, YouTube, Streamlabs, Ko-fi, Voicemod.
- YouTube Music: noch ungetestet mit der echten Desktop-App; ggf. auch Pear Desktop (API-Server-Plugin) unterstützen. StreamElements-Token ist jetzt für alle Profile gleich (vorher pro Profil).
- ElevenLabs: Ausgabe über OBS-Medienquelle / Overlay fehlt noch (war vorher auch nur angedeutet).
- Spotify auf echtem Konto testen (Premium nötig; Regeln für Entwickler-Apps seit Februar 2026 eingeschränkt).

## Plugin-System sauber neu aufbauen
Erst angehen, wenn klar ist, wie OBS Plugins künftig handhabt.

- **Neuer Plugin-Aufbau ab OBS 33:** `plugins\<name>\<name>.dll` + `plugins\<name>\data\…`
  (portabel: im OBS-Ordner; installiert: `C:\ProgramData\obs-studio\plugins\`).
  Alter Aufbau (`obs-plugins\64bit` + `data\obs-plugins\<name>`) lädt noch, ist aber „Legacy“
  und soll in einer späteren OBS-Version nicht mehr geladen werden.
- **Erkenntnis aus Move 3.2.2:** `-windows.zip`, `-windows-programdata.zip` und `-windows-OBS33.zip`
  enthalten **dieselbe** .dll (Byte für Byte) – nur die Ordnerstruktur in der ZIP ist anders.
  Für solche Plugins reicht also Umsortieren in den neuen Aufbau.
- bl0kz sortiert im Moment **jedes** Plugin in den alten Aufbau ein (`plugin_target` in `src-tauri/src/lib.rs`).
  → Ab OBS 33 in den neuen Aufbau installieren.
- **`manifest.json`** (neu, im `data`-Ordner): Name, Version, Autor, Links. Installierte Version
  daraus lesen statt aus dem OBS-Log.
- Knopf „Plugins in neue Ordnerstruktur umziehen“ (mit Sicherung, rückgängig machbar).
- Nach einem OBS-Update (z. B. 32 → 33): sofort mit der neuen Version rechnen, passende
  Plugin-Versionen vorschlagen („Alle passenden Plugins installieren“), Plugins ohne passende
  Version gelb markieren.
- ZIP-Auswahl (`plugAsset`) an die neuen Dateinamen anpassen (`-programdata`, `-OBS33`, `-legacy` …).
- Linux: Plugins aus .deb/.tar.xz nach `~/.config/obs-studio/plugins/<name>/bin/64bit` entpacken; Flatpak-Hinweis.

## Blöcke, die noch nicht wirklich funktionieren
- **Datei-Blöcke** (File: Write/Append, INI: Save, CSV: Save …) schreiben nur in einen internen Speicher,
  nicht als echte Datei auf die Festplatte. → echte Dateien.
- **14 Platzhalter:** Execute Program, Command Line, Open Folder, HTTP Download File,
  Keyboard Simulate Press, Wait For Keyboard Button Status, Mouse Simulate Click, Mouse Change Position,
  Window: Find / Action / Set Position, Process: Kill, System: Set Master Volume / Mute / Application Audio Level.
- **8 Twitch-Blöcke** als „noch nicht umgesetzt“ markiert: Pin/Unpin/Update/Get Pinned Message,
  Join/Leave Channel, Custom Power-ups, Create EventSub Subscription (für Pins gibt es evtl. gar keine Twitch-Schnittstelle).

## Trigger, die fehlen oder nicht auslösen
- Elgato Stream Deck: Taste / Drehregler – nur in der Liste, lösen nie aus. StreamElements (Extension): Store-Einlösung mit echtem Konto prüfen.
- OBS-Ereignisse: Stream/Aufnahme start/stopp, Replay gespeichert, Quelle ein/aus, Medium zu Ende,
  Filter an/aus, Stummschalten (bisher nur „Szene gewechselt“).
- Tastatur-Hotkey (global), MIDI, Webhook/HTTP von außen.
- YouTube (Chat, Super Chat, Mitglieder), Streamlabs, Ko-fi, Voicemod.
- Twitch: erste Nachricht eines Zuschauers, Chat betreten/verlassen.

## OBS-Export/-Import (neu seit Build 26)
- Mit echtem OBS testen: Export mit/ohne Programm, Import in eigenen Ordner, Import in „mein OBS“, Schriften-Installation, Plugins im neuen Aufbau (ProgramData).
- Bekannt: Plugins im neuen Aufbau werden beim Import in den alten Aufbau des OBS-Ordners gelegt; Zusatz-DLLs mancher Plugins (z. B. onnxruntime) kommen nur mit, wenn das OBS-Programm mit eingepackt ist.

## Komplett-Export von Decks, Buttons und OBS-Szenen
Export ist seit Build 33 neu (ZIP, Auswahl mehrerer Decks/Buttons, nur essentielle Szenen, Variablen-Pfade, Plugins, Schriften, Extension-Steckbrief).
Als Nächstes – Import (Build 34): OBS-Ordner prüfen/wählen und Pfade (auch Shaderfilter) darauf umstellen; Deck-ID → Buttons ins vorhandene Deck, Dateien nach Importe\\Decks\\<Deck-ID>\\<Button-ID>\\; „Nur Deck und Buttons“: fehlende Dateien → einen Ordner wählen und Pfade umstellen; Extensions fehlen → Platzhalter unter Extensions mit Link zur Seite; Browserquellen-Hinweis; Namenskonflikte → Warnung + Vorschlag mit Präfix; Plugins aus dem Paket installieren (Versionsvergleich); Schriften installieren; Sicherung vorher + Leiste „Prüfen · Rückgängig“ nach dem Import und Eintrag in Backups; Versionsnummer für Updates; Prüfliste nach dem Import.
Erster Test-Stand in Build 23 (Deck-Menü › „Als Paket exportieren …“, „+ › Deck oder Paket importieren …“). Kevin probiert es aus – gefällt es nicht, Build 23 wieder entfernen (git revert).
Noch offen: Plugins werden nur als Name/Version geprüft, nicht aus dem Paket installiert; Gruppen werden als verschachtelte Szene angelegt (OBS erlaubt kein Anlegen von Gruppen von außen); Schriftarten-Prüfung; Auswahl pro Deck merken; Command-Gruppen als Paket.
Ziel: ein Deck (oder einzelne Buttons) samt OBS-Szene und allen Dateien in eine Datei packen, die bei jemand anderem sofort funktioniert.
- Zwei Arten, gleich aufgebaut wie der OBS-Export/-Import (mit Verschlüsselung für einen bestimmten Freund): „Nur Deck/Buttons (JSON)“ oder „Komplett“.
- Einsammeln: Szene über OBS-WebSocket (Quellen, Einstellungen, Filter, Position/Größe, verschachtelte Szenen, Gruppen) plus Deck/Buttons mit allen Blöcken.
- Dateien: alle Pfade aus OBS-Quellen UND aus Blöcken (z. B. „Quelle/Datei ändern“, Sounds, Text, INI, Videos, Bilder) mitnehmen.
  Dynamisch: Pfade an der Feldart erkennen (Datei/Ordner-Felder, auch in Extensions) und zusätzlich alle Werte prüfen, die wie ein vorhandener Dateipfad aussehen – so kommen neue Blöcke automatisch mit.
- Ordner beim Import: `Importe/Decks/<Name>/` mit `obs`, `buttons`, `decks`, `sounds`, `files`, `graphics`, `videos`, `misc`; alle Pfade werden auf diesen Ort umgeschrieben.
- Namensprüfung: Deck/Buttons/Szene schon vorhanden → überschreiben, unter anderem Namen speichern oder überspringen. Beim Überschreiben eines Decks nur neue Buttons ergänzen und das Raster bei Bedarf vergrößern.
- OBS-Plugins mit exportieren: beim Import prüfen, ob das Plugin schon da ist, Version anzeigen (vorhanden vs. im Paket), einzeln weglassen können. Achtung: Plugin-Dateien sind je Betriebssystem verschieden – bei anderem System die passende Version herunterladen (wie in OBS Performance).
- Gerätequellen (Kamera, Mikrofon, Capture-Karte): als Platzhalter anlegen; betroffene Felder in Blöcken rot umrandet und pulsierend, bis man das Gerät einmal auswählt.
- Schriftarten von Textquellen: fehlende beim Import auflisten.
- Welche Szenen mitkommen: (1) automatisch alles, was in der gewählten Szene steckt – verschachtelte Szenen, Gruppen, Quellen, die in Filtern/Plugins per Name verwiesen werden (Move, Source Clone, Masken …), immer weiter in die Tiefe; (2) alles, was die Buttons/Blöcke benutzen (Szene wechseln, Quelle ein/aus, Filter …); (3) Namensregel „alle Szenen, die mit DC_ beginnen“; (4) Auswahlliste mit Häkchen, die zeigt, warum eine Szene drin ist, plus Übersicht (Anzahl Szenen, Quellen, Filter, Dateien) vor dem Export. Auswahl je Export merken.
- Quellen, die es beim Empfänger schon gibt (gleicher Name, in OBS sind Quellen szenenübergreifend): vorhandene benutzen oder umbenennen.

## Counter pro Twitch-Kategorie (später)
- Gespeicherte Variable, z. B. `deathcounter`, mit einem Eintrag pro Twitch-Kategorie: „Grand Theft Auto VI“ → `deathcounter.grandtheftautovi` (klein, ohne Leer- und Sonderzeichen, „é“ → „e“).
- Allgemeiner Block „Counter“: +1, −1, setzen, zurücksetzen, Schalter „pro Kategorie zählen“ – für Tode, Siege, Rage-Quits usw.

## Sonstiges
- Ziehen ohne Windows-Drag&Drop (eigene Lösung) – nur nötig, wenn Ziehen mit Mouse without Borders funktionieren soll.
- **Linux:** Ordner/Backups/Exporte auf echtem Linux testen; AppImage-Selbstupdate; Autostart; Tray-Hinweis.
- Release-Tags: Vorschlag `test-011` statt `build-11` (bessere Sortierung auf GitHub) – nur auf Wunsch.
