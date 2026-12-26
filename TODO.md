# bl0kz – To-do

Offene Punkte, die wir später angehen. Erledigtes wandert in `CHANGELOG.md`.


## Nachprüfen: Kevins Liste vom 22.12.2026 (eingebaut in Version 0.1.200, auf Kevins PC noch zu bestätigen)
- Konturen/Theme-Vorschau: Ursache sehr wahrscheinlich veraltetes WebView2 (< 111, kein color-mix; Buttons strecken Inhalt nicht) statt des Updates. Ausgleich in `src/runtime/altcss.js` (Test: `index.html?altcss=1`). Version auf Kevins PC steht im Event Log – bestätigen lassen. player.html (Content Creator) hat den Ausgleich noch nicht.
- Content Creator bei Programmgröße ≠ 100 %: Maße werden umgerechnet, Player-Ansicht zoomt mit (`cc_view` Parameter `zoom`) – nur auf dem PC prüfbar.
- Deck-JSON-Fehlermeldung: Einlesen findet Decks jetzt an jeder Stelle der Datei und repariert Zeilenumbrüche in Texten; Kevins genaue Datei lag nicht vor. Bei Fehlern steht der Aufbau (nur Feldnamen) im Event Log.
- SAMMI-Import, Befehlskatalog: Kevin schickt pro SAMMI-Menübereich einen Button mit allen Befehlen + Screenshot. Fertig: Utilities › Sound Effects (bei „Change Volume“ b1 = Lautstärke, b2 = Dauer nach Reihenfolge angenommen), Utilities › Miscellaneous, Utilities › Deck Commands (offen: Abfragen auf Handy/Dock anzeigen und ein bestimmtes Gerät per „Client Name“ ansprechen). 297 = Filter Toggle Visibility aus den Werten abgeleitet (Quelle + Filter), noch bestätigen. Feldnamen und Auswahllisten stehen in der SAMMI-Doku (sammi.solutions/docs/commands/…) – zuerst dort nachsehen, Kevin nicht nach ausgefüllten Feldern fragen. Offen daraus: Monats-/Wochentagsnamen sind in SAMMI englisch, bei uns deutsch; Buffer bei UDP, Voice: Toggle Status (313).
- SAMMI-Import, Stand 22.12. (neue decks_data.json, 45 Decks): offen sind Extensions SAMMI Bridge/Transmitter (TTS, ChatGPT, Clips), unbekannte Befehle (271, 186, 189, INI 126/127/131, Buffer 108–122 …), YouTube-Chat-Trigger (18), Trigger 11/38/40/44, Hype Train Level Up/Approach/Expired, 133 Zusatzoption v2, press_type 1/2 (evtl. „Drücken im Popout“), Rahmenfarbe, durchsichtiger Button, Hintergrundfarbe/-bild des Decks (2 Decks). Bedingungen: v2 = Anzahl, v4… = 1 UND / 2 ODER (aus den Daten abgeleitet, auf dem PC noch bestätigen). Ebenso abgeleitet: 28 v1 = Farbe ändern, 255 v0 = anhängen.
- [ ] Irgendwann: eigene **Voice-Extension** (Sprachbefehle übers Mikrofon). Trigger 29 aus SAMMI (SAMMI Voice, von Kevin bestätigt) wird schon als Platzhalter `voice.cmd` (Felder cmd, empty) importiert – die Extension soll genau diesen Trigger auslösen, dazu den Block „Voice: Toggle Status“ (Befehl 313).
- SAMMI-Annahmen: Farbe der Ankündigung (241, v1 0–4 = primary, blue, green, orange, purple), Whisper (254: b0 Nutzer, b1 Text), Lautstärke ohne dB: Werte 0–1 werden ×100 gerechnet.
- [ ] „Ort der Nachricht“ auch bei Kanalpunkten mit Texteingabe, Bits und Resubs.

## Deckkraft-Regler an allen übrigen Farbfeldern (Wunsch von Kevin, Stand 17.12.2026)
Im Streamplan-Designer haben alle Farbfelder jetzt einen Deckkraft-Regler (Version 0.1.161). Noch nicht umgesetzt: die übrigen Farbfelder der App (Deck, Ringe, Kategorien, Content-Creator-Player u. a.) – dort speichern viele Stellen die Farbe als reinen 6-stelligen Wert, das muss einzeln geprüft werden.

## Export auf der Streamlisten-Seite (Idee von Kevin, Stand 10.12.2026)
Streams mit Statistiken, Chat, Emotes und allem Zubehör exportieren. Auswahl, ob Clips und/oder VODs mit exportiert werden. Exporte enthalten weiterhin keine Geheimnisse.

## Von Kevin (Build 109 Test) – noch offen
- Untertitel-Erkennung: Timing teils ungenau (Satz erscheint vor dem Sprechen). Pausen-Korrektur ist drin (Build 110); falls es weiter nicht passt: größeres Erkennungsmodell, Sprachaktivitäts-Erkennung (VAD) oder Feld „alle Untertitel verschieben“
- Remote-Deck: Kevin konnte es noch nicht testen

## Extensions auf das neue System umziehen
Das Extension-System mit eigenem Code steht (Build 19, Anleitung: `extensions/README.md`, erstes Beispiel: Spotify).
Erledigt: Spotify, ElevenLabs (Build 20), YouTube Music, Gemini, StreamElements (Build 22).
Neu als Extension: ChatGPT, Elgato Wave Link, YouTube, Streamlabs, Ko-fi, Voicemod.
- YouTube Music: noch ungetestet mit der echten Desktop-App; ggf. auch Pear Desktop (API-Server-Plugin) unterstützen. StreamElements-Token ist jetzt für alle Profile gleich (vorher pro Profil).
- Spotify auf echtem Konto testen (Premium nötig; Regeln für Entwickler-Apps seit Februar 2026 eingeschränkt).

## Plugin-System sauber neu aufbauen
- [ ] **OBS-Export/-Import:** Das Plugin „Shaderfilter“ (obs-shaderfilter) wurde beim Test von Kevin nicht mitkopiert: Es steht in der Export-Liste und ist markiert, beim Import kommt ein Fehler. Kevin schickt das Plugin bzw. den Filter noch. Prüfen: Ordneraufbau in der ZIP, Zielpfad beim Entpacken, eigene Shader-Dateien im data-Ordner.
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

## Aus „Offene Punkte für die echte App“ (Stand 02.12.2026)
Wichtig vor dem Test mit anderen: Warteschlange/Gruppen-ID und Autostart.

**Verbindungen**
- [ ] YouTube anbinden (Google-Cloud-App, YouTube-Daten-API und Analytics, Tageskontingent, Google-Prüfung)
- [ ] Kick anbinden (Kick Developer App, Login mit PKCE, Lösung für Follower/Followage)

**Blöcke und Ausführung**
- [ ] Add/Remove Suspicious User mit echtem Twitch testen
- [ ] Signale zwischen Buttons (Send / Wait For Local Signal)
- [ ] Später prüfen: Zitate, Punkte-System, Sprachsteuerung, eigener Code

**Trigger**
- [ ] Commands auch auf YouTube und Kick (eigene Antwort pro Plattform)
- [ ] „Testen“ bei Commands wahlweise echt in den Chat schreiben
- [ ] Dashboard: Entfolgungen per Follower-Abgleich, Download-Rate des PCs messen

**Speichern und Export**
- [ ] Prüfen: Trigger und Commands nutzen nur den gespeicherten Stand
- [ ] Prüfen: Profil und PC beim Export in der App getrennt
- [ ] Später: Zugangsdaten mit Passwort verschlüsselt mitexportieren (AES-256)

**Import, Sprache, Sonstiges**
- [ ] SAMMI-Import: erste Stufe seit Version 0.1.199 drin (Button-JSON und Deck-/Paket-Import, Log im Event Log); Lücken siehe Abschnitt „Import aus SAMMI und Streamer.bot“ › „Import Stufe 1“
- [ ] Streamer.bot-Import (siehe dort)
- [ ] Oberfläche übersetzbar machen (Sprachdateien, Blocknamen bleiben englisch)
- [ ] .bl0k-Datei per Doppelklick mit bl0kz öffnen
- [ ] Button-Sperre mit Passwort absichern; später Kopierschutz für verkaufte Extensions
- [ ] Entwicklermodus für Extensions (Baukasten, signierte Pakete)
- [ ] Endgültiger App-Name (Markenrecht) und App-Icon
- [ ] Dokumentation für alles schreiben
- [ ] Block-Auswahl als Vollbild mit Vorschaubildern (wie in FL Studio)

## Build 42 auf echtem PC testen (Windows)
- Datei-Blöcke (File, INI, CSV): Dateien ohne Ordner landen neben bl0kz.exe – prüfen, auch bei Installation unter C:\Program Files (dann im Benutzerordner).
- Programm starten / Kommandozeile (Umlaute in der Ausgabe), Download, Ordner öffnen.
- Fenster finden/steuern/verschieben, Programm beenden, Tastendruck in Spielen (Scancodes), Mausklick.
- Windows-Lautstärke, Stumm, Programm-Lautstärke (auch mit Wave Link / mehreren Ausgabegeräten).
- Trigger: Tastenkürzel im Spiel, Webhook (lokal und im Heimnetz, Windows-Firewall-Frage), MIDI-Erlaubnis in der App, Programm gestartet/beendet, Datei geändert, Zwischenablage.
- Alle neuen OBS-Trigger mit echtem OBS; Twitch: Anpinnen, Join Channel, Power-ups, EventSub-Abo.

## Noch offen nach dem Vergleich mit Streamer.bot und SAMMI
- Gamepad/Controller als Trigger (SAMMI, Streamer.bot).
- Sprachbefehle (Voice Control) als Trigger.
- Zeitplan-Trigger (Cron: „jeden Freitag um 20 Uhr“).
- Trigger beim Beenden von bl0kz, Deck an/aus, Stream-Deck-App verbunden.
- Zitate (!quote), Punktesystem/Leaderboard für Zuschauer, Gruppen von Zuschauern.
- Lokale Signale zwischen Buttons („Send/Wait For Local Signal“), UDP senden, Datei-Ende mitlesen (File Tail).
- Weitere Plattformen/Dienste: YouTube (Chat, Super Chat, Mitglieder), Kick, Streamlabs, Ko-fi (geht über Webhook + Tunnel), Voicemod, VTube Studio.

## Gamepad / Controller-Overlay (Idee von Kevin)
- Platz in der App: eigener Reiter „Gamepads“ auf der Seite OBS Studio (neben Übersicht, Live-Werte, Logs, Plugins, Exportieren).
- Pro Gamepad einstellbar, wofür es genutzt wird: als Trigger, als Overlay für Zuschauer oder beides.
- Gamepad als Trigger: einzelne Tasten oder Tastenkombinationen (z. B. LB+RB+A) lösen Buttons aus; auch Sticks und Schultertasten – wie bei SAMMI/Streamer.bot.
- Controller-Profile (ähnlich wie die bl0kz-Profile): mehrere anlegen und aktivieren; jedes Profil hat seine eigene URL und seinen eigenen Skin – so lassen sich verschiedene Controller-Overlays nutzen (z. B. pro Spiel oder pro Controller).
- Controller-Overlay als Adresse (URL) für eine OBS-Browserquelle: Zuschauer sehen live, welche Tasten im Spiel gedrückt werden.
- Gängige Controller als Standard-Skins (Xbox, PlayStation, Switch Pro, …).
- Schlichter Standard-Skin „Tastenleiste“ als HTML (Kevin, 23.12.2026, gefiel ihm im Testvideo der Küstenstraße): dunkle runde Felder nebeneinander, X blau, Kreis rot, Viereck rosa, Dreieck grün; nicht gedrückt = grau und halb durchsichtig, gedrückt = Rand und Symbol leuchten in der Farbe. Daneben der Stick als Kreis mit weißem Punkt, der mitwandert; L2/R2 als Text darunter. Durchsichtiger Hintergrund. Soll für den Gamepad-Support in bl0kz und als Browserquelle in OBS dienen. Maße im Entwurf: Feld 36 px, Abstand 8 px, Rand 3 px, Fläche #100e1e, Farben #6aa0ff / #ff6a6a / #ff8ad8 / #5ce0a0.
- Eigene Skins: Grafiken exportieren (Vorlage), anpassen, wieder importieren. Jederzeit zwischen Standard und eigenem Skin wechseln – die Browserquelle aktualisiert sich sofort, ohne neu zu laden.
- Zwei-PC-Setup (Gaming-PC ≠ Streaming-PC): offen, ob bl0kz zusätzlich auf dem Gaming-PC läuft oder ein kleines Zusatzprogramm/Plugin dort nur die Gamepads abgreift und an bl0kz schickt.

## Soundboards (Idee von Kevin)
- Soundboards anlegen wie Decks – mit Popout-Fenster und eigener URL (z. B. für Handy/Tablet oder OBS-Dock).
- Raster mit Sound-Buttons, die man bearbeiten kann. Die Buttons sehen aus wie echte Knöpfe (Vorlage: `design/vorlagen/soundboard-knopf.png` – runder, glänzender Knopf in Türkis).
- Im Sound-Button gibt es Blöcke, um Sounds direkt aus einem Ordner hinzuzufügen. Mehrere Sound-Blöcke in einem Button = mehrere Töne gleichzeitig.
- Einmal drücken oder gedrückt halten. Beim Halten als Option pro Button:
  - Sound läuft komplett zu Ende (und überlagert sich bei erneutem Drücken), oder
  - Sound spielt nur, solange der Knopf gedrückt ist.
- Sound-Buttons bekommen IDs und Gruppen-IDs, damit Warteschlangen funktionieren (z. B. nur ein Sound der Gruppe gleichzeitig, der Rest wartet).
- Über die ID lassen sich Sound-Buttons auch aus normalen Decks/Buttons mit dem Block „Trigger Button“ auslösen.
- **Sound-Bibliothek im Schnitt-Fenster (Idee von Kevin, 05.12.2026):** Die Sounds aus den Soundboards stehen auch im Schnitt-Fenster (Content Creator) zur Verfügung.
  - Neuer Reiter „Sounds“ neben Ebenen/Untertitel/Vorlagen: alle Sounds der Soundboards zum Durchsuchen und Vorhören.
  - Sound in den Clip ziehen bzw. „＋ an dieser Stelle“ → eigener Balken unter der Zeitleiste (wie Text- und Bild-Ebenen): verschieben, kürzen, Lautstärke, Ein-/Ausblenden.
  - Optional: Lautstärke des Original-Tons absenken, solange ein Sound läuft.
  - Export mischt die Sounds mit ffmpeg in den Ton (gilt für 16:9 und 9:16); gespeichert auch in Vorlagen.

## Wave Link (Idee von Kevin)
- ~~Eingebaute Extension „Wave Link“ mit Schalter für Version 2 und 3~~ – gebaut in Build 45. Noch offen: mit echtem Wave Link 2 und 3 testen (Verbindung, Origin-Header, Lautstärke, Trigger), eigenes Stream-Deck-Plugin, Mikrofon-Einstellungen (Gain, Low Cut …).
- Wave Link 2: Schnittstelle bekannt – siehe `docs/wavelink-api.md`, Plugin-Code (2.0.3) als Vorlage in `docs/wavelink2-plugin/`.
- Wave Link 3 (3.5.0): Schnittstelle ausgelesen – siehe `docs/wavelink-api.md`, Plugin-Code und Elgato-Beschreibungen in `docs/wavelink3-plugin/`. Wave Link 3 hat auch ein eigenes Soundboard (`triggerSound`) – passt zu den bl0kz-Soundboards.
- Blöcke: Kanal-Lautstärke (Monitor/Stream/beide, fest oder ±, Überblenden), Kanal stumm, Ausgang-Lautstärke/stumm, Monitor-Ausgabe umschalten, Effekte an/aus, Mikrofon (Gain, Mute …), Werte abfragen.
- Drehregler (auch Stream Deck +), Trigger aus den Wave-Link-Meldungen (z. B. Kanal stummgeschaltet), Anzeige auf Stream-Deck-Tasten.
- Vielleicht zusätzlich ein eigenes Stream-Deck-Plugin dafür.
- **Fehler (gemeldet 05.12.2026, später unbedingt beheben):** Ton aus bl0kz landet in Wave Link 3 immer bei „System“ – egal welcher Mixer-Kanal in bl0kz eingestellt ist. Fügt man bl0kz in Wave Link als App zu einem Kanal hinzu, steht dort sofort „(nicht verfügbar)“, der Ton bleibt bei „System“. Vermutete Ursache: bl0kz spielt Ton über die eingebaute Webansicht (Prozess `msedgewebview2.exe`) und nicht über `bl0kz.exe` – Wave Link findet daher keinen Ton beim Prozess bl0kz. Lösungsidee: Ton direkt aus bl0kz.exe abspielen (Rust-Audio) oder über einen eigenen kleinen Wiedergabe-Prozess pro Kanal.

## Moderation und Bot-Konto (Idee von Kevin)
- Platz in der App: eigenes Fenster/eigene Seite „Moderation“ – erreichbar über einen Menüpunkt in der Seitenleiste direkt unter „Dashboard“ (kein Reiter innerhalb des Dashboards).
- Eigener Bereich „Moderation“: Einstellungen für das verbundene Bot-Konto (z. B. Begrüßung, Filter, Timeouts, Spam-Schutz).
- Später prüfen: eigenes Bot-Konto, das von Twitch als Chat-Bot verifiziert ist (mehr Rechte, höhere Nachrichten-Limits).
- Verbundene Konten (Bot/Chat) sollen den Stream-Chat zusammenfassen können – per Gemini-Extension, später ChatGPT.
- Buttons, die mit {message} arbeiten, sollen sich die Nachrichten merken und ebenfalls zusammenfassen können.
- Kevin schickt dazu noch weitere Infos.

## Import aus SAMMI und Streamer.bot (großes Projekt)
- SAMMI-Befehlsnummern (aus echten Decks abgelesen, Stand 20.12.2026; jede Nummer ist ein Befehlstyp in `command_list`; Felder b0, b1 …, v0; Feld `dis`=1 vermutlich „Befehl deaktiviert“ – beim Import erhalten):
  - Kommentar = einklappbare Gruppe: 6 (sicher), 4 und 5 (gleiche Form, 5 meist mehrzeilig mit `xpan` = Höhe); b0 Text, **v0 = Anzahl der folgenden Befehle, die zur Gruppe gehören** (=> daraus lassen sich Kategorien/Abschnitte bauen), `comment_color` = Farbe, `vis`=0 vermutlich eingeklappt
  - 30 = Quelle ein/aus (b0 Szene, b1 Quelle, v0 1/0); 29 = Filter ein/aus (b0 Quelle, b1 Filter, v0)
  - 42 = Filter-Einstellung von→bis (b0 Quelle, b1 Filter, b2 Einstellung, b3 von, b4 bis, b5 Dauer?)
  - 43 = Szene wechseln (b0 Szene); 190 = Warten (b0 ms)
  - 35 = Text der Text-Quelle setzen (b0 Quelle, b1 Text); 34 = Quelleneinstellungen setzen (b0 Quelle, b1 JSON, z. B. {"file":…})
  - 39 = Lautstärke überblenden (b0 Quelle, b1 von dB, b2 bis dB, b3 Dauer ms); 44 = Quelle stumm/laut (v0 1/0)
  - 148 = Chat-Nachricht senden (b0 Text, b1 Account); 77 = Zufallszahl (b0 Variable, b1 von, b2 bis)
  - 153 = Warten bis Variable existiert (b0 Variable, b1 Timeout ms); 78 = Variable löschen (b0 Name oder „all“)
  - 147 = Variable aus Chat-Wildcard (b0 Variable, b1 Nummer); 66 = Variable aus Trigger-Daten (b0 Variable, b1 Feld, z. B. display_name)
  - 164 = Wert aus Objekt in Variable (b0 Objekt, b1 Schlüssel, b2 Ziel); 312 = Twitch-Kanalinfo abrufen (b0 Kanal, b1 Variable, async)
  - 293 = Twitch Titel/Kategorie ändern (wahrscheinlich); 137 = Button-Sperre/Abklingzeit (b0 ms, wahrscheinlich)
  - 15 = Variable setzen (b0 Name, b1 Operator =,+=,-=…, b2 Ausdruck/Wert) – bestätigt
  - Blöcke: 7 = Wenn: b0 links, b1 Operator, b2 rechts, weitere Bedingungen als Dreiergruppen (b3–b5, b6–b8 … bis b59), **v0 = Länge des Dann-Teils, v1 = Länge des Sonst-Teils (folgt direkt nach dem Dann-Teil; v1=0 = kein Sonst)**, v2…v22 vermutlich UND/ODER-Verknüpfung (meist Standardwert) – an Else-If-Ketten bestätigt (v1 zählt dort alle weiteren Zweige). **12 = Button stoppen, wenn Bedingung zutrifft (Bedingungsfelder wie bei 7; leere Bedingung = immer stoppen) – NICHT Sonst/Ende (Korrektur 20.12.)**; 24 = Auswahl/Switch (b0 Variable, v0 = Blocklänge), 26 = Fall/Case (b0 Wert) – noch gegenprüfen
  - 20 = Variable mit Text setzen (b0 Variable, b1 Text mit /$var$/); 16 = leeres Objekt anlegen; 17 = leeres Array anlegen; 234 = Array leeren/zurücksetzen (wahrscheinlich); 18 = Objekt in JSON-Text (b0 Ziel, b1 Objekt); 168 = JSON-Text in Objekt-Variable; 193 = Extension-Befehl auslösen (b0 Name, b1 Daten-Variable); 197 = Button-ID in Variable; 81 = Prüfung auf Variable/Objekt
  - 9 = Wiederholen (b0 Anzahl, v0 = Anzahl Befehle im Block); 11 = Schleife verlassen wenn (Bedingungen wie bei 7, ohne Block)
  - Text: 83 = Textlänge (b0 Ziel, b1 Text); 84 = Text in Zahl; 91 = Position von Text (b0 Ziel, b1 Text, b2 Suchtext, b3 Start); 92 = Anzahl Vorkommen (b0 Ziel, b1 Text, b2 Suchtext); 93 = Teiltext (b0 Ziel, b1 Text, b2 Start, b3 Länge; 94 = Rest/links, noch gegenprüfen); 88 = Text ersetzen (b0 Ziel, b1 Quelltext, b2 Suchtext, b3 Ersatz; v0 vermutlich Groß/Klein); 87 = gleiche Form wie 88, Unterschied unklar (im Bit-Button zum Entfernen von „#“ benutzt); 80 und 170 = Farbwert/Hex umrechnen (unklar, gehören zusammen); 217 = Text in Array teilen (b0 Text, b1 Trennzeichen, b2 Ziel-Array)
  - Arrays: 96 = zum Array hinzufügen (b0 Array, b1 top/bottom, b2 Wert); 97 = Element entfernen (b0 Array, b1 Index); 100 = Array-Größe (b0 Array, **b1 = Ziel-Variable**); 101 = Zufallselement (b0 Array, b1 Ziel, b2 Index-Variable); 166 = Position eines Werts im Array (b0 Array, b1 Wert, b2 Ziel; −1 = nicht gefunden)
  - Dateien/Datum: 255 = Text in Datei schreiben (b0 Datei, b1 Text; v0 vermutlich 0 = überschreiben / 1 = anhängen – im Chatbox-Setup zum Anlegen einer HTML-Datei, im Debug-Log zum Anhängen benutzt); 256 = Datei in Array laden; 257 = Zeile aus Datei lesen; 247 = Datum/Zeit formatiert (b0 Format wie {DD}.{MM}.{YYYY} {HH}:{mm}:{ss}, b1 Ziel)
  - Neu gelöst (Buttons Chatbox/Animal Crossing, 20.12.2026): 156 = Warten bis Bedingung (b0 links, b1 Operator, b2 rechts, b3 Timeout ms); 132 = anderen Button auslösen (b0 Button-ID, b1 Verzögerung ms); 142 = Eintrag ins SAMMI-Log (b0 Text); 141 = Hinweisfenster (b0 Text); 213 = Ja/Nein-Frage (b0 Text, b1 Ziel-Variable); 214 = Texteingabe-Dialog (b0 Frage, b1 Vorgabe, b2 Ziel-Variable); 136 = Internetadresse öffnen (b0 URL); 65 = rohe OBS-WebSocket-Anfrage (b0 JSON, b2 Ziel); 50 = OBS-Szene anlegen (b0 Name); 47 = OBS-Quelle anlegen (b0 Name, b1 Typ, b2 Szene, b3 Einstellungen JSON); 37 = Filter-Einstellungen setzen (b0 Quelle, b1 Filter, b2 JSON); 28 = Button ändern (b0 Button-ID, b1 Text oder „-default-“, b2 Bild-Pfad, v0 −1 = Farbe unverändert; Kevin: im Spotify-„Fetch“-Button entdeckt, 100× in den Decks)
  - Neu: Netzwerk/Twitch: 268 = HTTP-Anfrage (b0 URL, b1 Methode GET/POST, b2 Twitch-Konto für die Anmeldung, b3 Ziel-Variable, Feld `async`=1); 105 = Twitch-Benutzer-ID (b0 Name, b1 Ziel); 171 = Twitch-Benutzerinfos (b0 Name, b2 Ziel, async); 291 = Twitch-Namensfarbe (b0 Name, b1 Ziel, async); 226 = YouTube-Kanal-ID; Feld `async`=1 bei Befehlen, die im Hintergrund laufen (danach mit 153 warten)
  - Extension-Befehle (cmd 0) haben statt b0/b1 eigene Felder: `ext` (Name der Extension, z. B. „SAMMI Bridge“), `extcmd` (Befehlsname, z. B. „Sanitise Emojis“, „TTS K Google Speak“), dazu je Befehl eigene Felder (`variable`, `message`, `voice` …) – Platzhalter bekommt alle Felder 1:1 mit
  - Trigger-Arten (Feld `trg`, aus den Buttons): 0 = Chat-Nachricht/Befehl (message mit * als Wildcard, Rollen-Filter broadcaster/moderator/vip/sub/founder); 5 = Bits (minimum/maximum); 10 = SAMMI-Ereignis (type „SAMMI Startup“, „SAMMI Deck Reload“); 11 = Twitch-Ereignis mit Zahl in `type` (0 = Ban/Timeout, 4 = Chat geleert, 18 = Nachricht gelöscht); 12 = Nachricht von Extension/Benutzer-Trigger (message = Name, z. B. „CHATBOX_SETUP“); 18 = YouTube-Chat. Buttons haben `group_id` (Gruppe) und `queueable`/`persistent`/`overlappable`
  - INI-Dateien: 125 = INI-Wert lesen, 124 = INI-Wert schreiben (b0 Dateiname, auch mit /$var$/; b1 Abschnitt; b2 Schlüssel; b3 Variable zum Lesen bzw. Schreiben) – am Death-Counter-Button bestätigt. Buttons haben außerdem `init_variable` (JSON, z. B. {"counter":0}) = Startwerte des Buttons, beim Import erhalten. Einzelne Befehle können Zusatzfelder tragen (z. B. `response` = alter Test-Antwortspeicher an einem Kommentar) – ignorieren, aber nicht ins Repository übernehmen (kann persönliche Daten enthalten)
  - Button-Variablen (Shoutout-Button): 160 = Variable in einem ANDEREN Button setzen (b0 Variablenname, b1 Operator, b2 Wert/Variable, b3 Button-ID, oft /$buttonID$/); 162 = Variable aus einem anderen Button lesen (b0 Button-ID, b1 Variablenname, b2 Ziel); 77 = Zufallszahl von b1 bis b2; 40 = Quellen-Eigenschaft überblenden (b0 Quelle, b1 Eigenschaft: „Deckkraft“ 107×, „Farbkorrektur“ 34×, „FADEOUT“ 2×; **b2 von, b3 bis, b4 Dauer in ms**; v0 0/1/3 vermutlich Verlauf/Easing-Art; 143× in den Decks, an Kevins Decks bestätigt: Deckkraft 0→1 über 2000 ms usw.); 24 = Switch mit Sprungtabelle v3 {Wert → Position, „default“}, 26 = Fall (b0 Wert, v0 = Länge des Falls); 190 und 15 akzeptieren Rechenausdrücke wie (shoutout.clip.duration * 1000 - 500); Extension-Befehl Beispiel: ext „SAMMI Bridge“, extcmd „Play Clip“
  - Kommentar-Gruppen haben teils `ms` ≠ 0 (500/3000/5000) – vermutlich parallel starten bzw. Verzögerung; Unterschied 4/5/6 noch klären. `dis`=1 kommt bei einzelnen Befehlen vor (deaktiviert) – erhalten
  - Shoutout-/Pronomen-Buttons (20.12.2026): 105 hat in v0 die Art der Info: **v0=0 → Twitch-Benutzer-ID, v0=1 → Auth-Token des Kontos** (der Token landet nur zur Laufzeit in einer Variable – beim Import/Export NIE speichern, Variablen mit Token nie ausgeben); 312 = Twitch-Kanalinfo (liefert broadcaster_name, broadcaster_login, game_name …); 295 = Twitch-Shoutout senden (b1 Name, vermutlich); 169 = HTTP-Anfrage ohne Twitch-Anmeldung (b0 URL, b1 Methode, b2 Body, b3 Header, b4 Ziel-Objekt mit .result, async); 268 = dasselbe mit Twitch-Anmeldung; 253 = Text bereinigen/„@“ entfernen (b0 Ziel, b1 Text, b2 Zeichen – vermutlich); 98 = Element aus Array holen und entfernen (b0 Array, b1 top/bottom, b2 Ziel); 90 = Text in Kleinbuchstaben (vermutlich, b0 Variable, b1 Text); 137 = Abklingzeit des Buttons (b0 ms; passt zu `button_duration` und `group_id` als gemeinsame Abklingzeit-Gruppe) – bestätigt; 11 = Schleife verlassen (leere Bedingung = immer)
  - Button-Variablen: Variablen eines anderen Buttons werden als `buttonID.variable` angesprochen (z. B. shoutout1.active, ttsStart.ttsStarted); „active=true/false“ am Anfang/Ende eines Buttons dient als „läuft noch“-Anzeige, auf die andere mit 156 warten – im Import als normale Variablen mit Button-Namensraum abbilden
  - **Feld `ms` = Delay – GEMESSEN am 20.12.2026 (SAMMI Core 2026.2.1, Testbuttons Delay Test 1/2):** Jeder Befehl mit ms ≠ 0 startet, ohne dass der Ablauf wartet (läuft parallel zum Rest). Gezählt wird auf einer Button-Uhr, die bei JEDEM Warten stillsteht: sowohl beim normalen Warten (190) als auch bei „Wait for“ (156, hier bis zum Timeout). Messung (Start = 0 s, danach Warten 3 s): Delay 5000 VOR dem Warten kam bei 8 s (5 s + 3 s Wartezeit), Delay 2000 NACH dem Warten kam bei 5 s (3 s Wartezeit + 2 s); „nach dem Warten“ selbst bei 3 s. Test 1 (190) und Test 2 (156) lieferten exakt dieselben Werte. Regel für bl0kz: Startzeitpunkt = ms auf der Button-Uhr = echte Zeit − Summe aller bisher gewarteten Zeit; bei „Wait for“ zählt nur die tatsächlich gewartete Zeit (nicht getestet: Wait for, das früher als der Timeout endet; zwei Wartebefehle hintereinander). Befehle ohne Wartebefehl davor: ms = Sekunden nach Buttonstart. Import: Feld ms 1:1 als „Delay (ms)“ übernehmen; in bl0kz braucht jeder Befehl dieses Feld und die Button-Uhr. Offen: Wert ms an Kommentar-Gruppen (oft 7500/5000/500/3000), vermutlich dasselbe für die ganze Gruppe. Verbreitung: Befehle mit ms≠0: Quelle ein/aus 363×, Filter 173×, Fall 89×, Überblenden 76×, Button auslösen 33×, Text 29×; Gruppen 6: 175×, 5: 56×, 4: 49×. Hinweis Messwerkzeug: Datum/Zeit (247) kennt nur {HH}:{mm}:{ss} (keine Millisekunden, `.{SSS}` gibt „Inkorrektes Eingabeformat“); global.since_2020 liefert ganze Sekunden (rundet gegenüber der Uhrzeit um bis zu 1 s)
  - Streak-Button (20.12.2026): 79 = in Zahl umwandeln (b0 Ziel, b1 Quelle; z. B. UserStreakNumber aus Tabellentext) – 84 danach neu prüfen (vorher als „Text in Zahl“ geführt, evtl. andere Umwandlung); **CSV-Tabellen**: 202 = CSV-Datei als Tabelle laden (b0 Tabelle, b1 Pfad, z. B. /$global.main_directory$/streamstreaks.csv), 201 = Tabelle als CSV speichern (b0 Tabelle, b1 Pfad), 208 = Zeile suchen (b0 Tabelle, b1 Spalte, b2 Suchwert, b3 Ziel für die Zeilennummer, −1 = nicht gefunden), 200 = neue Zeile anlegen (b0 Tabelle, b1 Schlüsselwert), 206 = Zelle lesen (b0 Tabelle, b1 Spalte, b2 Zeilenschlüssel-Variable, b3 Ziel), 207 = Zelle schreiben (b0 Tabelle, b1 Spalte, b2 Zeilenschlüssel, b3 Operator, b4 Wert); `global.main_directory` = SAMMI-Ordner; **Trigger trg 3 = Kanalpunkte-Belohnung** (redeemname, requireinput 0/1, message „*“ = Eingabetext-Wildcard, user_name-Filter) – Kanalpunkte-Trigger damit bekannt
  - 165 = Wert in Objekt setzen (b0 Objekt, b1 Schlüssel, b2 Wert/Ausdruck; Gegenstück zu 164 „Wert aus Objekt lesen“ b0 Objekt, b1 Schlüssel, b2 Ziel-Variable; fehlt der Schlüssel, kommt der Text „undefined“ zurück) – 34× in den Decks, typisch für Benutzer-Abklingzeiten pro Zuschauer; Systemvariable `global.since_2020` = Sekunden seit 2020 (für Cooldown-Rechnungen: Ende = jetzt + 240); Button-Startwert `init_variable` kann ein leeres Objekt sein, z. B. {"cooldown":{}}; mehrere Trigger pro Button möglich (z. B. „!tenakt“ und „!tenakt *“)
  - Content-Frames-Buttons (20.12.2026): 133 = anderen Button stoppen (b0 Button-ID, v0 1 = stoppen, v2 0/1 = Zusatzoption) – Gegenstück zu 132; Endlos-Schleifen werden durch zwei Buttons gebaut, die sich gegenseitig per 132 starten (ZeldaLoop ↔ ZeldaLoop2) und mit 133 beendet werden; 1 = rohe OBS-Anfrage im alten WebSocket-4-Format (b0 JSON mit "request-type", 18× in Spotify- und Timer-Deck; 65 ist die neue Variante mit "op"/"requestType"); 8 = vermutlich Schleife mit Intervall (b0 ms, b1 Anzahl, −1 = endlos, v0 = Blocklänge; nur 3×); 42 bestätigt: b0 Quelle, b1 Filtergruppe („Farbkorrektur“, „Advanced Mask“), b2 Einstellung (z. B. hue_shift, rectangle_corner_radius), b3 von, b4 bis, b5 Dauer ms; 39 bestätigt: b0 Quelle, b1 von dB, b2 bis dB, b3 Dauer ms, v0/v1 Optionen; 29/30 funktionieren auch auf Filter/Quellen in verschachtelten Szenen (Quelle = Szenenname)
  - **Delay in bl0kz ≠ Delay in SAMMI (20.12.2026, aus dem Code gelesen):** bl0kz startet einen Block mit Delay `dl` ab dem Moment, in dem der Ablauf ihn erreicht (parallel, für normale Blöcke), SAMMI zählt auf der Button-Uhr, die bei Warten/Wait for stillsteht. Unterschied nur bei Delay-Befehlen VOR einem späteren Warten im selben Button: in den echten Decks 229 von 1230 Delay-Befehlen in 90 Buttons (v. a. Kommentar-Gruppen 6: 75×, 5: 52×, Quelle ein/aus 36×, Fall 33×, 4: 25×) – dort würde bl0kz zu früh starten. Lösung vor dem Import: Button-Uhr in den bl0kz-Runner einbauen (Delay = Zeitpunkt auf der Button-Uhr, steht beim Warten still). Außerdem: bei Steuerblöcken (Wenn, Switch, Wiederholen, Warten, Gruppen) ist der bl0kz-Delay ein blockierendes Vorwarten; in SAMMI ist unbekannt, ob ms an Gruppen/Fall (280× Gruppen, 89× Fall, 17× Warten) ebenfalls parallel startet → am Testbutton prüfen
  - **Prüfscript Stufe 1 fertig (20.12.2026):** `src/sammi/befehle.json` (gezählter Katalog aus 674 Buttons, ohne Inhalte), `src/sammi/zuordnung.json` (SAMMI-Nr → bl0kz-Block + Feldzuordnung, „vermutet“-Markierung), `src/sammi/pruefung.js` (Vergleich mit allen 383 bl0kz-Blöcken, Ausgabe als Text und CSV; Aufruf `node src/sammi/pruefung.js blocks.json --csv x.csv`). Erstes Ergebnis von 15.352 Befehlen: 82,3 % passt, 14,6 % teilweise, 0,4 % fehlt, 1,1 % Extension-Platzhalter, 1,5 % noch nicht entschlüsselt (56 Nummern), 3,3 % nur vermutet. Größte Lücken: Fall (26, 1055×: Felder b1–b19 unklar), Wenn/Stoppen/Schleife verlassen mit mehreren Bedingungen (849×: If-Block kennt nur eine Bedingung), Eigenschaft überblenden ohne Startwert (40, 143×), Log-Block fehlt (142, 61×), Button-Bild fehlt (28, 100×). Stufe (a) erledigt in Version 0.1.198: Reiter „SAMMI-Import“ im Event Log (Bericht kopierbar, CSV). Nächste Stufen: (b) Lücken nach Häufigkeit schließen, (c) Import selbst, (d) Rundlauf-Tests. Zuordnung bei neuen Erkenntnissen in `src/sammi/zuordnung.json` nachführen (danach `node tools/port.js`, das erzeugt `src/sammi/daten.js`)
  - **Import Stufe 1 (Version 0.1.199, 20.12.2026):** `src/sammi/import.js` übersetzt Buttons (Blöcke mit Verschachtelung Kategorie/Wenn/Switch/Wiederholen, Delay `ms`, Aus-Schalter `dis`, Farben, Trigger Chat-Befehl/Kanalpunkte/Bits, Abklingzeit als Block „Overtime“). Nicht Übersetzbares wird ein **ausgeschalteter Platzhalter** (`sammi.cmdN` / `sammi.ext_…`) mit allen Originalfeldern. Extension-Schlüssel/Tokens werden auf Kevins Wunsch (20.12.2026) mit in den Button übernommen (nur auf seinem PC); das Event Log enthält nie Werte. **Offen:** (1) Beim Teilen/Exportieren eines importierten Buttons sollten diese Geheimnis-Felder standardmäßig weggelassen werden (Regel „Exporte ohne Geheimnisse“) – Platzhalter-Felder mit Namen wie apiKey/oauth_token/secret beim Export leeren. (2) Wenn mit mehreren Bedingungen (UND/ODER, `v2..v22`-Flags noch nicht entschlüsselt) – bisher nur die erste Bedingung, Block bekommt Titel „⚠ SAMMI: weitere Bedingungen fehlen“. (3) Werte-Zuordnung geraten (Ein/Aus bei 30/29/44, Ease 0–3, Anhängen bei 20, Groß/Klein bei 91/92/88/87) – mit echtem Log prüfen. (4) Farben als GameMaker-BGR gelesen (nicht geprüft). (5) Einheit der Abklingzeit (`button_duration`, Befehl 137) und `init_variable` (Startwerte) noch nicht umgesetzt. (6) Trigger Typ 29/12/10/9/8/17 usw. nicht übersetzt. (7) 40 mit „Farbkorrektur“ → obs.mFilter, Startwert fehlt bei Deckkraft. (8) Raster der Deck-Plätze aus x/y/Breite/Höhe geschätzt. (9) Der echte Einfüge-Schritt (`pkImport`) wurde nur im Browser-Mock bis zur Übersicht geprüft, nicht auf dem PC.
  - Noch offen: 80/170/87 genau, 234/293 bestätigen, 4/5/6 Farb-/Stilunterschied (Tabelle sammi_befehle.csv)
- Import-Regel (Kevin, 20.12.2026): Decks/Buttons von Erweiterungen (z. B. Spotify) werden mitimportiert. Nur die echten Extension-Befehle (cmd 0, Felder je Extension) werden Platzhalter-Blöcke, **am Block selbst deutlich gekennzeichnet** („Extension fehlt: Name“) mit allen Originaldaten; alles andere (15, 7, 168, 193 …) wird normal übersetzt.

- Decks/Buttons aus SAMMI (.json-Decks) und Actions/Sub-Actions aus Streamer.bot (Export-Text) einlesen und in bl0kz-Blöcke und -Trigger übersetzen.
- Braucht eine Übersetzungstabelle für jeden Befehl, Variablen-Schreibweisen ($var$, %var%, {var}) und Hinweise für alles, was es in bl0kz nicht gibt.

## Trigger, die fehlen oder nicht auslösen
- StreamElements (Extension): Store-Einlösung mit echtem Konto prüfen.
- Twitch „Erste Nachricht überhaupt“ zählt erst, seit bl0kz mitliest (Twitch liefert über EventSub kein „first-msg“).

- Release-Tags: Vorschlag `test-011` statt `build-11` (bessere Sortierung auf GitHub) – nur auf Wunsch.


## Stream Deck (seit Build 38)
- Mit echter Stream-Deck-App testen (Windows): Installation per Knopf, Kopplung, Tasten/Variable/Drehregler/Trigger, Verhalten wenn bl0kz zu ist.
- bl0kz-Leistung (Build 41): GPU-Werte auf echtem PC prüfen (NVIDIA über nvidia-smi, andere Karten über Windows-Leistungsindikatoren).
- Ideen: Command auslösen, Deck wechseln, Doppelt drücken (auf Wunsch).

## Suchordner für Dateien (in Build 54 entfernt – erst wieder bei echtem Bedarf)
- [ ] Früher „Ordner freigeben“ unter Einstellungen › Allgemeines. Idee: Ordner als Suchorte, damit kurze Pfade (z. B. `sounds/hug.mp3`) reichen und Decks/Extensions von einem anderen PC ihre Dateien trotzdem finden (Abgleich über den Ordnernamen)
- [ ] Nur wieder einbauen, wenn es einen echten Anwendungsfall gibt (z. B. Deck-Austausch zwischen PCs); dann ohne Datei-Zählung beim Start (kostet bei großen Ordnern Zeit)

## Gruppen-IDs und Signale (besprochen am 03.12.2026, noch nicht freigegeben)
- [ ] Blöcke „Stop / Block / Modify Button/Group“ auch mit Gruppen-ID: Gibt es keinen Button mit der eingetragenen ID, wirkt der Block auf alle Buttons dieser Gruppe (wie in SAMMI) – z. B. alle Alerts stoppen, alle Sound-Buttons sperren oder umfärben
- [ ] Signale zwischen Buttons: Block „Send Signal“ (Name, optional Wert), Block „Wait For Signal“ (wartet mit Zeitgrenze, Wert landet in einer Variable) und Trigger „Signal empfangen“ – z. B. Raid-Ansage wartet, bis die Intro-Animation in einem anderen Button fertig ist

## Content Creator: Clips, VODs und Chat (Idee von Kevin, besprochen 03./04.12.2026 – großes Projekt, Bau erst nach Kevins Go)
Grundprinzip: alles wird mit der echten Uhrzeit gespeichert → Chat, Ereignisse, lokales VOD, Twitch-VOD und Clips passen immer zusammen.

**A. Aufzeichnung – erledigt in Build 59.** Offen daraus:
- Aitum-Vertical-Aufnahmeordner automatisch umstellen (prüfen, ob per Vendor-Request möglich); bis dahin gibt man den Ordner im Block „Save Clip“ an.
- Auf echtem PC testen: SetRecordDirectory (OBS 30+), Verschieben der Aufnahme, Emote-Abruf von 7TV/BTTV/FFZ, ffmpeg-Download und Kürzen.

**B. Seite „Content Creator“ – erledigt in Build 61.** Offen daraus:
- Auf echtem PC testen: Twitch-Player im App-Fenster (parent=localhost + tauri.localhost) und im Popout; Spulen im lokalen VOD; Twitch-Clip-Download.
- Leistungs-Spur (CPU, verlorene Frames) in der Timeline aus den bl0kz-Leistungsdaten.
- Speicherplatz-Anzeige, VODs nach X Tagen löschen, Archivieren; Hinweis, wann das Twitch-VOD abläuft.
- Chat als JSON (TwitchDownloader-Format) oder als Video exportieren.
- „Zum VOD“ auch bei ausgelösten Buttons/Commands und in der Leistungs-Statistik.
- Aufzeichnung automatisch erweiterbar: alles, was neu in bl0kz dazukommt (z. B. Sound-Buttons/Soundboards), soll ohne Extra-Arbeit in chat.jsonl und in der Timeline landen (eine zentrale Melde-Funktion für neue Funktionen).

**C. Schnitt-Fenster – erledigt in Build 68.** Offen daraus:
- Vorschaubilder-Leiste in der Schnitt-Timeline.
- Bearbeitung speichern und später weiter bearbeiten (Projektdatei).
- Twitch-VODs selbst werden nicht geschnitten (Entscheidung Kevin) – nur Twitch-Clips (werden geladen).

**D. Vertikal, Extras, Untertitel, Vorlagen – erledigt in Build 69.** Offen daraus:
- Auf echtem PC testen: whisper-Download (v1.8.0 CPU) und Modell von Hugging Face, Export mit vielen Untertitel-Ebenen (Länge der Befehlszeile), NVENC.
- Ideen: Untertitel-Erkennung über die Grafikkarte (CUDA-Version von whisper), mehr als zwei Ausschnitte, Vorschaubilder-Leiste.

**Später (evtl. Beta): getrennte Quellen mit „Source Record“**
- Erst normale Aufnahme bauen und optimieren. Später optional: Plugin „Source Record“ (Exeldro) nimmt z. B. Kamera und Gameplay als eigene Dateien auf, mit eigenem Replay-Puffer pro Quelle; steuerbar über obs-websocket (vendor `source-record`: record_start/stop, replay_buffer_start/stop/save).
- Nutzen: saubere Ausschnitte in voller Auflösung ohne Overlays, v. a. für vertikal.
- Haken: mehr Grafikkarten-Last, Ton nur komplett oder eine Spur, vereinzelt Probleme zusammen mit Aitum.

**Später: Zusammenfassung nach dem Stream** – noch zu besprechen.

**E. Social Media: Clips direkt hochladen (Idee von Kevin, besprochen 04.12.2026 – Bau erst nach Kevins Go)**
- Neuer Bereich unter Einstellungen › „Social Media“: pro Plattform „Verbinden“ (Anmeldung im Browser), danach ✓ mit Kanalname; „Trennen“.
- Kevin legt pro Plattform ein kostenloses Entwickler-Konto an (Google Cloud, TikTok for Developers, Meta for Developers) und trägt die Zugangsdaten in bl0kz ein. Dafür Schritt-für-Schritt-Anleitung schreiben. Zugangsdaten/Tokens nur lokal (wie Twitch-Tokens), nie ins Repository, nie in Exporte.
- Nach dem Export: Fenster „Hochladen“ mit Häkchen für YouTube / TikTok / Instagram; Titel (nur YouTube) und Beschreibung vorausgefüllt mit dem Clip-Titel; Sichtbarkeit wählbar; 9:16 wird für TikTok/Reels/Shorts vorgeschlagen, 16:9 für YouTube. Hochladen im Hintergrund mit Fortschritt, danach Link zum Video. Auch im Reiter „Clips“ bei jedem Export.
- **YouTube** (Data API v3, videos.insert): Titel (max. 100 Zeichen), Beschreibung, Sichtbarkeit; 9:16 bis 3 Min. wird automatisch zum Short. Haken: Uploads aus ungeprüften API-Projekten sind auf „privat“ gesperrt, bis YouTube das Projekt geprüft hat (Audit-Formular, kostenlos). Bis dahin privat hochladen, Kevin schaltet in YouTube Studio auf öffentlich. Standard: 100 Uploads pro Tag. Achtung: Im Testmodus laufen Google-Anmeldungen nach 7 Tagen ab → neu verbinden.
- **TikTok** (Content Posting API): nur Beschreibung, kein Titel. Haken: Ohne bestandene TikTok-Prüfung sind alle Posts nur privat, und das Konto muss beim Posten privat sein (sonst Fehler „unaudited_client_can_only_post_to_private_accounts“). Ausweg testen: „In die Entwürfe hochladen“ (Video landet in der TikTok-App, Kevin postet dort). Später ggf. Prüfung beantragen.
- **Instagram** (Graph API, Reels): nur Beschreibung. Bedingung: Creator- oder Business-Konto, mit Facebook-Seite verbunden. Für das eigene Konto als Tester im Entwicklungsmodus ohne Meta-Prüfung möglich. Upload direkt von der Festplatte (resumable über rupload.facebook.com).
- Reihenfolge: zuerst YouTube und Instagram, danach TikTok (erst als Entwurf).

**Später (Idee): eingebaute Extension „Emotes“** – BTTV, FFZ und 7TV als eigene Extension mit Blöcken für Emote-Effekte.

## Seite „Streams“ mit eigenen Statistiken (Idee von Kevin, besprochen am 04.12.2026 – Ideen werden weiter gesammelt)
- Keine zweite Seite: die bestehende Seite „Statistiken“ (Letzte Streams, meistgenutzte Buttons/Commands, Auslösungen pro Deck, Kanalpunkte) wird zu „Streams“ ausgebaut. Name noch offen („Streams“ oder „Statistiken“).
- Daten, die bl0kz selbst sammelt (Twitch zeigt sie so nicht):
  - Top-Chatter: Nachrichten pro Nutzer, pro Stream und insgesamt.
  - Watchtime: alle paar Minuten abfragen, wer im Chat ist, und Zeit pro Nutzer aufaddieren.
  - Erstbesucher pro Stream (Liste gibt es schon in Daten/Chatter/<Profil>.json).
  - Pro Stream: Zuschauerverlauf mit Höchstwert, neue Follower, Subs, Bits, Raids rein/raus, meistgenutzte Commands, Kanalpunkte, gemachte Clips (Verknüpfung zu „Content Creator“).
  - Top-Listen: Spender (Bits/Subs), Raider.
- Import, damit bei langjährigen Streamern nichts verloren geht (einmalig, danach zählt bl0kz selbst weiter):
  - StreamElements: Watchtime und Punkte (Bestenlisten abrufbar, Token kennt bl0kz schon); Nachrichtenzahlen pro Nutzer noch prüfen.
  - WizeBot: noch prüfen, was die Schnittstelle hergibt.
  - Weitere Bots/Dienste später ergänzen.
- Ideen sammeln: was noch alles aufgezeichnet werden soll.


## Änderungsliste von Kevin (08.12.2026) – noch offen
Sound / Audio
- bl0kz-Ton und Sound-Link-Blöcke als eigene Apps in Wave Link, Windows-Mixer und OBS (aktuell kommt alles als „bl0kz“ bzw. in „System“; Defender blockiert veränderte Programm-Kopien). Stabilere Lösung überlegen.

Zum Prüfen auf dem echten PC (Build 101, VOD-Import)
- Import: Fenster „Kompletter Stream / Ausschnitt“, Kopieren oder Verschieben, Ladebalken bei großen Dateien.
- Ausschnitt: gelben Block in der Timeline ziehen; nach Neustart muss die Position gleich sein.
- Abgleich: „beginnt/endet genau hier“ setzen, prüfen ob Chat zum Video passt.

Zum Prüfen auf dem echten PC (Build 96, Content Creator neu)
- Vorschaubilder: werden beim ersten Öffnen der Liste per ffmpeg erzeugt (10 pro Stream, Ordner „Thumbnails“); beim Darüberfahren mit der Maus laufen sie durch. Bei sehr langen Aufnahmen kann das pro Stream etwas dauern.
- Vollbild: füllt das ganze Fenster inkl. Menü (Esc oder Knopf beendet). Braucht die neue Fenster-Berechtigung – falls es nicht klappt, blendet es wenigstens Leiste und Menü aus.
- Twitch-Hinweis „Kanal wirklich anschauen?“ im eingebetteten Player: bisher nicht behoben. Idee zum Ausprobieren: einmalig bei Twitch anmelden, im selben Player-Profil bestätigen und schauen, ob Twitch es sich merkt.
- Suche: durchsucht Stream-Titel, Spiele, lokale und Twitch-Clips (Titel und Ersteller); beim ersten Suchen werden die Clip-Daten eingelesen.

Zum Prüfen auf dem echten PC (Build 93)
- Schnitt: Sounds, Mikrofon (Windows fragt evtl. nach der Erlaubnis), Fade/Gleiten und Drehung im Export; VOD-Download (braucht ffmpeg und Twitch); Remote-Drehregler am Handy.
- Cooldown-Variablen zeigen die eingestellte Zeit, nicht die Restzeit.

## Statistiken richtig tracken (Kevin, 09.12.2026 – nur notiert, noch nicht freigegeben)
Besprochen am 08./09.12.2026 am Beispiel Subs. Stand heute: Twitch-Ereignisse (Subs, Follows, Raids, Bits, Kanalpunkte) landen mit Uhrzeit in der Statistik des aktiven Profils und – nur während einer Stream-Aufzeichnung – zusätzlich im Stream-Ordner (`chat.jsonl`). Offene Fragen und Lücken:
- Gibt es einen Sub mehrfach? Bei Community-Geschenken meldet Twitch das Geschenk und jeden einzelnen Sub: Statistik zählt vermutlich doppelt (noch prüfen).
- Ereignisse außerhalb eines Streams landen nur in der Statistik, in keinem Stream-Ordner; ist bl0kz aus oder offline, wird nichts erfasst (Twitch liefert nichts nach). Idee: beim Start Subscriber-Liste, Follower usw. mit dem letzten Stand abgleichen und Lücken kenntlich machen.
- Berechtigung prüfen: Sub-Meldungen kommen nur an, wenn Twitch die Sub-Berechtigung erteilt hat; fehlt sie, sollte bl0kz das sichtbar melden.
- Alles sauber nach Streams sortieren (Statistik und Stream-Ordner zusammenführen), damit die Seite „Streams“ und der Player dieselben Zahlen zeigen.
- Gehört zusammen mit „Seite Streams mit eigenen Statistiken“ (oben).

## Streamplan – nächste Schritte (ab Build 146)
- Streamplan beim Start von bl0kz automatisch mit Twitch abgleichen (heute holt Home den Plan beim Öffnen; Kevin hat noch nicht gesagt, ob es schon beim Programmstart sein soll)

## Home-Seite – nächste Schritte (ab Build 148)
- Vorlagen im Designer: ein Vorlagen-Wechsel pro Woche automatisch (z. B. „Standard“ vorauswählen)
- Streamplan-Video: Ton aus dem Video optional mitnehmen; schnellere Aufnahme als Echtzeit (z. B. per ffmpeg), falls gewünscht

## Windows-Defender-Fehlalarm bei bl0kz.exe (Kevin, 17.12.2026 – nur notiert, noch nicht freigegeben)
Defender meldete „Trojan:Win32/Bearfoos.A!ml“ für `bl0kz.exe` (samt Verknüpfungen); VirusTotal: nur SecureAge und Trapmine (reine Lernverfahren-Treffer). Ursache vermutlich Sound Link: bl0kz legt Kopien von sich als „bl0kz - Name.exe“ an und startet sie mit `--worker` (`src-tauri/src/link.rs`), und das Virtual-Cable-Setup startet ein verstecktes PowerShell mit „Als Administrator“ und hex-codierten Argumenten (`src-tauri/src/cable.rs`, `elevated()`).
- Entschärfen: PowerShell-RunAs durch einen normalen Windows-Aufruf „runas“ (ShellExecute) ersetzen, ohne verstecktes Fenster und ohne hex-codierte Argumente. Die Kopien bleiben (Wave Link braucht sie als eigene Apps).
- Optional: Code und Abhängigkeiten prüfen und bei Microsoft eine Fehlalarm-Meldung (False Positive) einreichen.

## Themes (Schritt 1 in 0.1.188, Farben/Rauschen in 0.1.189, Formen in 0.1.190, Schriften und Leiste in 0.1.192 fertig)
- Hell-Theme: Designer, Popout-Deck, Docks, Sound-Link-Fenster und Content-Creator-Player folgen dem hellen Theme noch nicht (bleiben dunkel); einzelne Pastell-Farben in seltenen Ansichten prüfen
- Themes: Schriften auch im Designer, in Popout-Deck, Docks und Sound-Link-Fenster verwenden (dort gelten bisher noch Montserrat/Inter); Home-Karten „Letzter Stream“ (Twitch-Lila) und „Errungenschaften“ an das Theme anpassen; im Rosa-Theme fällt das Lila der Karte „Letzter Stream“ auf
- Themes: Formstil auch für Command-Zeilen und weitere Listen; Home-Karten „Letzter Stream“ und „Errungenschaften“ (feste Verläufe) – Kevin entscheidet
- Themes Schritt 4: Menüpunkte links und Buttons oben ein-/ausblenden und sortieren, Kontrast-Warnung, „Zurücksetzen“ pro Gruppe; Popout-Deck, Docks und Sound-Link-Fenster übernehmen die Theme-Farben noch nicht

- Größe und Form: Dichte wirkt bisher auf Einstellungen, Menüpunkte und Kopf-Chips (weitere Listen/Karten folgen); Programmgröße und Eckenrundung gelten noch nicht für Popout-Deck/Docks/Designer; Größe/Form noch nicht in Themes und Profil-Export enthalten
- Hell-Theme: untere Editor-Leiste (Testen/Stoppen) und einzelne weitere Stellen noch einmal im hellen Theme durchsehen; Block-Farbstärke (hell/dunkel) bei Bedarf feinjustieren

## Schrift Society
- [ ] Society (Standard für Überschriften seit 0.1.197) gilt nur in der Hauptoberfläche. Content-Creator-Designer, Player/Untertitel, Popout, Docks und die Sound-Link-Fenster nutzen weiter Montserrat bzw. ihre eigene Auswahl.
- [ ] Society hat keine Klammern, %, &, @, #, € – dort springt Montserrat ein. Bei Bedarf im gleichen Stil nachzeichnen.

## Gamepad
- [ ] **Echte Platinen für die durchsichtigen Gehäuse** (Wunsch von Kevin, 26.12.2026): Reihenfolge: erst die fehlenden Controller-Modelle, danach schickt Kevin Fotos der Platinen. Je Controller nachzeichnen (Umriss, Lage der großen Teile, Farbe, Motoren, Kabel; keine Logos, Fotos nicht selbst einbauen). Wichtig: Viele Stellen sind im Original leer, dort soll man nur das Plastik sehen. Einbau in `src/pad/innen.js` als eigene Vorlage je Typ, sonst gilt weiter das berechnete Innenleben. Dazu die Gummimatten unter Steuerkreuz und Tasten (Taste, darunter Gummi mit Kontakt, darunter Platine) deutlicher zeigen. Kevins Datei „SuperNintendo Controller complete with internals“ wurde aus der Webansicht gezogen (kein offizieller Download) und wird nicht benutzt.
- [ ] Durchsichtiges Gehäuse und Farbverlauf gelten für neue Modelle automatisch (Form wird gemessen); beim Einbau neuer Modelle kurz mit `&glas=an&verlauf=an` ansehen.
- 3D-Modelle der übrigen Controller einbauen, sobald Kevin sie schickt. Nur offizielle Downloads mit freier Lizenz (z. B. CC BY 4.0); mitgelieferte liegen in `src/pad/modelle` mit Namensnennung.

## Fahrspiel „Drive around the bl0kz“ (Ideen von Kevin, 25.12.2026 – Bau erst nach Kevins Go)
**1. Splitscreen:** gebaut in Version 0.1.225. Offen: mit echten Controllern und auf Kevins PC testen (läuft es flüssig?).
- Technik: `X` in `stadtspiel.js` gehört immer dem Spieler, der gerade dran ist; `als(X, i)` tauscht die Werte aus `EIGEN`, `jeder(X, fn)` geht beide durch. `zeichne()` in `stadt.js` malt die Ansichten.

**2. Später, wenn die Karte größer ist: Auswahl „Freie Fahrt“ (wie jetzt) oder „Rennen“**
- (Boost mit Leiste gibt es seit 0.1.227 in der freien Fahrt, `X.boost`; im Rennen dafür die Flaschen.)
- 3 Boost-Flaschen: Schub für eine bestimmte Zeit, Höchstgeschwindigkeit +10 km/h. Kamera kommt kurz nicht hinterher, mit Zoom.
- 3 Leben: Auto kaputt = ein Leben weg, danach endgültig kaputt. Leben und Flaschen müssen sichtbar angezeigt werden.

**3. Später: Münzen, Werkstatt, neue Autos**
- Münzen je nach bl0kz-Profil verdienen. Damit das Auto aufwerten und andere Autos mit besseren Werten freischalten.

**4. Multiplayer im Netzwerk:** gebaut in Version 0.1.226. Offen: mit zwei echten PCs testen (Verzögerung, WLAN).
- Technik: Gleichschritt. Beide PCs rechnen dieselbe Welt, verschickt werden nur Eingaben (`netzZeit` in `stadtspiel.js`, Warteraum in `spiel.js`, Paket `BLD`/`link_game` in `link.rs`). In `schritt()` und allem, was es aufruft, deshalb nie Bildrate, echte Uhr, Grafik-Einstellungen oder Kamera benutzen; Zufall nur über `Math.random` (wird vorgegeben). Prüfzahl jede Sekunde.
- Nur im Heimnetz. Übers Internet erst später.

**5. Eigene Bilder für Läden, Schilder und Hauswände**
- Kevin hat am 25.12.2026 alle Bilder als ZIP bekommen (Laden 1–8, Schilder, Werbetafel, Häuser, Straßenschilder, Kennzeichen, Karton, Polizeiauto). Was er zurückschickt, als Bilddateien einbauen und in `texturen()` (stadt.js) laden, auch größer als bisher. Laden 1–4 = `laden0`, 5–8 = `laden1` (je 64 Punkte breit). Fehlt ein Nachtbild, aus dem Tagbild ableiten.

**6. Später: Spiel wieder verstecken, Cheat-Code eingeben (Wunsch von Kevin, 25.12.2026)**
- Zurzeit startet ein Klick aufs Logo das Spiel. Später wieder 7 Klicks (in `egg.js`, `code()`).
- Fenster heißt nur „Cheat-Code eingeben“. Welcher Code und wie viele Tasten, steht dort nicht. Nur ein leeres Feld, in dem die Eingaben erscheinen.
- Steuerkreuz-Eingaben als Pfeiltasten zeigen, genau wie bei der Tastatur.
- Ist der Konami-Code richtig, leuchtet die ganze Eingabe auf und das Spiel beginnt.
