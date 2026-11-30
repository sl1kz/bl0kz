# bl0kz – To-do

Offene Punkte, die wir später angehen. Erledigtes wandert in `CHANGELOG.md`.

## Extensions auf das neue System umziehen
Das Extension-System mit eigenem Code steht (Build 19, Anleitung: `extensions/README.md`, erstes Beispiel: Spotify).
Erledigt: Spotify, ElevenLabs (Build 20). Als Nächstes aus dem Programm herauslösen und als `.bl0k` neu bauen: Gemini, StreamElements.
Neu als Extension: ChatGPT, Elgato Stream Deck, Elgato Wave Link, YouTube, Streamlabs, Ko-fi, Voicemod.
- Extensions brauchen noch eigene Trigger (bisher nur „Extension-Trigger“ mit Namen) und ggf. WebSocket-Verbindungen (Stream Deck, Wave Link, Voicemod laufen lokal über WebSocket).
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
- Elgato Stream Deck: Taste / Drehregler – nur in der Liste, lösen nie aus. StreamElements: Store-Einlösung prüfen.
- OBS-Ereignisse: Stream/Aufnahme start/stopp, Replay gespeichert, Quelle ein/aus, Medium zu Ende,
  Filter an/aus, Stummschalten (bisher nur „Szene gewechselt“).
- Tastatur-Hotkey (global), MIDI, Webhook/HTTP von außen.
- YouTube (Chat, Super Chat, Mitglieder), Streamlabs, Ko-fi, Voicemod.
- Twitch: erste Nachricht eines Zuschauers, Chat betreten/verlassen.

## Sonstiges
- **Logs:** Einstellungen › Logs zeigt nur einen Pfad – Log-Dateien werden noch nicht geschrieben
  (Ordner „Logs“ neben bl0kz.exe).
- **Linux:** Ordner/Backups/Exporte auf echtem Linux testen; AppImage-Selbstupdate; Autostart; Tray-Hinweis.
- Release-Tags: Vorschlag `test-011` statt `build-11` (bessere Sortierung auf GitHub) – nur auf Wunsch.
