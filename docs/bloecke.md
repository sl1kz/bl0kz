# Alle Blöcke

[Zurück zur Anleitung](README.md)

406 Blöcke, sortiert wie in der Block-Bibliothek. Dazu kommen die Blöcke deiner Extensions.

- [OBS](#obs)
- [Ablauf](#ablauf)
- [Medien](#medien)
- [Twitch](#twitch)
- [Commands](#commands)
- [Daten](#daten)
- [Buttons](#buttons)
- [System](#system)
- [Wave Link](#wave-link)
- [Gamepad](#gamepad)
- [Steam](#steam)

<!-- Automatisch erzeugt von tools/doku.js – nicht von Hand ändern. -->

## OBS

### OBS › Szenen

| Block | Was er macht | Felder |
|---|---|---|
| **Switch Scene** | Szene wechseln | OBS · Szene |
| **Change Scene Transition** | Szenen-Übergang ändern | OBS · Szene · Übergang (Fade, Cut, Swipe, Slide, Stinger) · Dauer ms |
| **Remove Scene Transition** | Szenen-Übergang entfernen | OBS · Szene |
| **Set Transition** | Übergang festlegen | OBS · Übergang (Fade, Cut, Swipe, Slide, Stinger) |
| **Set Transition Settings** | Übergangs-Einstellungen | OBS · Übergang (Fade, Cut, Swipe, Slide, Stinger) · Einstellungen (JSON) |
| **Set Transition Duration** | Übergangsdauer festlegen | OBS · Dauer ms |
| **Create Scene** | Szene erstellen | OBS · Name |
| **OBS Get Scene List** | Szenenliste abrufen | OBS · Variable |
| **Get Studio Mode Scene** | Studio-Modus-Szene abrufen | OBS · Variable |
| **Set Studio Mode Scene** | Studio-Modus-Szene festlegen | OBS · Szene |
| **Activate Studio Mode Scene** | Studio-Modus-Szene aktivieren | OBS |
| **Get Current Scene** | Aktive Szene abrufen | OBS · Variable |
| **Hide Scene's Sources** | Alle Quellen einer Szene ausblenden | OBS · Szene |
| **Set Random Scene Source Visible** | Zufällige Quelle einer Szene einblenden | OBS · Szene · Andere Quellen (Ausblenden, Lassen) |

### OBS › Quellen

| Block | Was er macht | Felder |
|---|---|---|
| **OBS Pull Source Value** | Quellenwert abrufen | OBS · Szene · Quelle · Wert · Variable |
| **Source Change Visibility** | Sichtbarkeit ändern | OBS · Szene · Quelle · Aktion (Einblenden, Ausblenden) |
| **Source Toggle Visibility** | Sichtbarkeit umschalten | OBS · Szene · Quelle |
| **Source Change Position** | Position ändern | OBS · Szene · Quelle · X · Y |
| **Source Change Scale** | Skalierung ändern | OBS · Szene · Quelle · Skal. X · Skal. Y |
| **Source Change Rotation** | Rotation ändern | OBS · Szene · Quelle · Grad |
| **Source Change Volume** | Lautstärke ändern | OBS · Audio-Quelle · Lautstärke % · In dB |
| **Source Change Center Point** | Mittelpunkt ändern | OBS · Szene · Quelle · Ausrichtung (Mitte, Oben links, Oben, Oben rechts, Links, Rechts, Unten links, Unten, Unten rechts) |
| **Source Change Cropping** | Zuschneiden | OBS · Szene · Quelle · Links · Rechts · Oben · Unten |
| **Source Change Text (GDI+)** | Text ändern (GDI+) | OBS · Text-Quelle · Text |
| **Source Change Text (FT2)** | Text ändern (FT2) | OBS · Text-Quelle · Text |
| **Source Change Settings** | Quellen-Einstellungen ändern | OBS · Quelle · Einstellungen (JSON) |
| **Source Mute** | Stummschalten | OBS · Audio-Quelle · Aktion (Stumm, Ton an) |
| **Source Toggle Mute** | Stumm umschalten | OBS · Audio-Quelle |
| **Source Audio Monitor Type** | Audio-Monitoring | OBS · Audio-Quelle · Monitoring (Aus, Nur Monitor, Monitor und Ausgabe) |
| **Create Source** | Quelle erstellen | OBS · Szene · Name · Typ (Bild, Medienquelle, Text (GDI+), Browser, Farbquelle) · Einstellungen (JSON, optional) · Sichtbar |
| **Delete Source** | Quelle löschen | OBS · Szene · Quelle |
| **Duplicate Source** | Quelle duplizieren | OBS · Szene · Quelle · Ziel-Szene · Sichtbar |
| **Source Change Blend Mode** | Mischmodus ändern | OBS · Szene · Quelle · Mischmodus (Normal, Addieren, Subtrahieren, Bildschirm, Multiplizieren, Aufhellen, Abdunkeln) |
| **Source Save Screenshot** | Screenshot speichern | OBS · Quelle · Speicherort |
| **Source Get Settings** | Quellen-Einstellungen abrufen | OBS · Quelle · Variable |
| **OBS Get Source List** | Quellenliste abrufen | OBS · Szene · Variable |
| **Source Get Transform** | Transformation abrufen | OBS · Szene · Quelle · Variable |
| **Flip Source** | Quelle spiegeln | OBS · Szene · Quelle · Richtung (Horizontal, Vertikal, Beide) |
| **Set Source Audio Track State** | Audiospur einer Quelle an/aus | OBS · Audio-Quelle · Spur (1, 2, 3, 4, 5, 6) · Aktion (An, Aus, Umschalten) |
| **Hide Group's Sources** | Alle Quellen einer Gruppe ausblenden | OBS · Gruppe |
| **Set Random Group Source Visible** | Zufällige Quelle einer Gruppe einblenden | OBS · Gruppe · Andere Quellen (Ausblenden, Lassen) |
| **Set Browser Source URL** | URL einer Browserquelle ändern | OBS · Browserquelle · URL |
| **Set Image Source File** | Bild einer Bildquelle tauschen | OBS · Bildquelle · Datei |
| **Set Media Source File** | Datei einer Medienquelle tauschen | OBS · Medienquelle · Datei |
| **Set Color Source Color** | Farbe einer Farbquelle ändern | OBS · Farbquelle · Farbe (#RRGGBB) · Deckkraft % |

### OBS › Filter

| Block | Was er macht | Felder |
|---|---|---|
| **Filter Change Settings** | Filter-Einstellungen ändern | OBS · Quelle · Filter · Einstellungen (JSON) |
| **Filter Change Visibility** | Filter an/aus | OBS · Quelle · Filter · Aktion (Einschalten, Ausschalten) |
| **Filter Toggle Visibility** | Filter umschalten | OBS · Quelle · Filter |
| **Filter Get Settings** | Filter-Einstellungen abrufen | OBS · Quelle · Filter · Variable |
| **Hide Source's Filters** | Alle Filter einer Quelle ausschalten | OBS · Quelle |
| **Set State of a Random Filter** | Zufälligen Filter schalten | OBS · Quelle · Aktion (Einschalten, Ausschalten, Umschalten) |

### OBS › Medien

| Block | Was er macht | Felder |
|---|---|---|
| **Media Resume/Pause** | Wiedergabe / Pause | OBS · Medienquelle · Aktion (Umschalten, Abspielen, Pausieren) |
| **Media Restart** | Medium neu starten | OBS · Medienquelle |
| **Media Stop** | Medium stoppen | OBS · Medienquelle |
| **Media Next** | Nächstes Medium | OBS · Medienquelle |
| **Media Previous** | Vorheriges Medium | OBS · Medienquelle |
| **Media Set Time** | Medienzeit setzen | OBS · Medienquelle · Zeit ms |

### OBS › Animation

| Block | Was er macht | Felder |
|---|---|---|
| **Motion: Source Position** | Position animieren | OBS · Szene · Quelle · Start X (leer = aktuell) · Start Y (leer = aktuell) · X · Y · Dauer ms · Kurve (Linear, Ease In, Ease Out, Ease In-Out) |
| **Motion: Position Curve** | Positionskurve | OBS · Szene · Quelle · Start X (leer = aktuell) · Start Y (leer = aktuell) · X · Y · Bogen · Dauer ms · Kurve (Linear, Ease In, Ease Out, Ease In-Out) |
| **Motion: Source Scale** | Skalierung animieren | OBS · Szene · Quelle · Start Skal. X (leer = aktuell) · Start Skal. Y (leer = aktuell) · Skal. X · Skal. Y · Dauer ms · Kurve (Linear, Ease In, Ease Out, Ease In-Out) |
| **Motion: Source Rotation** | Rotation animieren | OBS · Szene · Quelle · Start Grad (leer = aktuell) · Grad · Dauer ms · Kurve (Linear, Ease In, Ease Out, Ease In-Out) |
| **Motion: Source Volume** | Lautstärke von Start- zu Zielwert animieren (in % oder dB) | OBS · Audio-Quelle · Einheit (%, dB) · Start-Lautstärke (leer = aktuelle) · Ziel-Lautstärke · Dauer ms · Kurve (Linear, Ease In, Ease Out, Ease In-Out) |
| **Motion: Change Cropping** | Zuschneiden animieren | OBS · Szene · Quelle · Start links (leer = aktuell) · Start oben (leer = aktuell) · Start rechts (leer = aktuell) · Start unten (leer = aktuell) · Links · Rechts · Oben · Unten · Dauer ms · Kurve (Linear, Ease In, Ease Out, Ease In-Out) |
| **Motion: Alpha Filter** | Deckkraft animieren | OBS · Quelle · Filter · Start-Deckkraft % (leer = aktuelle) · Deckkraft % · Dauer ms · Kurve (Linear, Ease In, Ease Out, Ease In-Out) |
| **Motion: Filter Settings** | Filter-Einstellungen animieren | OBS · Quelle · Filter · Einstellung · Startwert · Endwert · Dauer ms · Kurve (Linear, Ease In, Ease Out, Ease In-Out) |

### OBS › Aufnahme

| Block | Was er macht | Felder |
|---|---|---|
| **Toggle Recording** | Aufnahme umschalten | OBS |
| **Create Record Chapter** | Kapitelmarke in Aufnahme setzen | OBS · Kapitelname |
| **Start Recording** | Aufnahme starten | OBS |
| **Stop Recording** | Aufnahme stoppen | OBS |
| **Pause Recording** | Aufnahme pausieren | OBS |
| **Resume Recording** | Aufnahme fortsetzen | OBS |
| **Control Replay Buffer** | Replay-Buffer steuern | OBS · Aktion (Starten, Stoppen, Umschalten) |
| **Save Replay Buffer** | Replay speichern | OBS |
| **Get Last Replay Buffer** | Letztes Replay abrufen | OBS · Variable |
| **Save Clip** | Clip mit Titel und Länge aus dem Replay-Puffer speichern – landet im Clips-Ordner des Streams | OBS · Titel (wird zum Dateinamen) · Länge (Sekunden) · Vertikal (Aitum Vertical) (Automatisch, wenn der Backtrack läuft, Nein) · Länge (Auf die Länge kürzen, Ganzen Replay-Puffer behalten) · Ordner der vertikalen Clips (leer = automatisch aus Aitum Vertical) · Variable |
| **Get Replay Buffer Status** | Replay-Buffer-Status | OBS · Variable |
| **Get Recording Status** | Aufnahme-Status abrufen | OBS · Variable |

### OBS › Streaming

| Block | Was er macht | Felder |
|---|---|---|
| **Toggle Streaming** | Stream umschalten | OBS |
| **Start Streaming** | Stream starten | OBS |
| **Stop Streaming** | Stream stoppen | OBS |
| **Get Stream Status** | Stream-Status abrufen | OBS · Variable |
| **Set Stream Caption** | Untertitel senden | OBS · Untertitel |

### OBS › Allgemein

| Block | Was er macht | Felder |
|---|---|---|
| **Send OBS Request** | OBS-Request senden | OBS · Request · Daten (JSON) · Variable · Nur dieser Wert (z. B. mediaDuration, leer = alles) |
| **Event Pull** | Event abrufen | OBS · Event (Szene gewechselt, Stream gestartet, Aufnahme gestartet, Quelle sichtbar) · Variable |
| **Change Studio Mode** | Studio-Modus ändern | OBS · Aktion (An, Aus, Umschalten) |
| **Trigger OBS Hotkey Name** | Hotkey auslösen (Name) | OBS · Hotkey-Name |
| **Trigger OBS Hotkey Sequence** | Hotkey auslösen (Tasten) | OBS · Tasten |
| **Control Virtual Camera** | Virtuelle Kamera steuern | OBS · Aktion (Starten, Stoppen, Umschalten) |
| **Get Virtual Camera Status** | Virtuelle Kamera Status | OBS · Variable |
| **Get Stats** | Statistiken abrufen | OBS · Variable |
| **Event Subscription** | Event-Abo | OBS · Events (Alle, Allgemein, Szenen, Eingänge, Ausgaben, Medien) · Aktion (Abonnieren, Abbestellen) |

## Ablauf

| Block | Was er macht | Felder |
|---|---|---|
| **Category** | Kategorie |  |
| **If Statement** | If Statement | Wert · Vergleich (==, !=, >, &lt;, >=, &lt;=, enthält) · Wert · Groß/Klein ignorieren (Nein, Ja) · Anzahl Bedingungen (1, 2, 3, 4, 5, 6) · Verknüpfung (UND, ODER) · Wert · Vergleich (==, !=, >, &lt;, >=, &lt;=, enthält) · Wert · Verknüpfung (UND, ODER) · Wert · Vergleich (==, !=, >, &lt;, >=, &lt;=, enthält) · Wert · Verknüpfung (UND, ODER) · Wert · Vergleich (==, !=, >, &lt;, >=, &lt;=, enthält) · Wert · Verknüpfung (UND, ODER) · Wert · Vergleich (==, !=, >, &lt;, >=, &lt;=, enthält) · Wert · Verknüpfung (UND, ODER) · Wert · Vergleich (==, !=, >, &lt;, >=, &lt;=, enthält) · Wert |
| **Local Variable** | Lokale Variable | Variablen-Name · Operator · Variable / Nummer / 'String' |
| **Set Variable** | Variable setzen | Name · Wert |

### Ablauf › Logik & Schleifen

| Block | Was er macht | Felder |
|---|---|---|
| **Switch** | Mehrfach-Verzweigung: führt den passenden Case aus | Wert · Groß/Klein ignorieren (Nein, Ja) |
| **Case** | Fall innerhalb eines Switch („default“ = wenn nichts passt) | Wert |
| **Repeat** | Befehle sofort X-mal wiederholen | Anzahl · Zähler-Variable |
| **Re-enable** | Befehle X-mal mit Pause wiederholen | Pause (ms) · Anzahl · Zähler-Variable |
| **While** | Wiederholen, solange die Bedingung zutrifft | Wert · Vergleich (==, !=, >, &lt;, >=, &lt;=, enthält) · Wert · Groß/Klein ignorieren (Nein, Ja) · Max. Durchläufe |
| **Try Block** | Fehler im Block abfangen, statt den Button abzubrechen |  |
| **Break** | Schleife oder Switch verlassen | Bedingung (immer, ==, !=, >, &lt;, >=, &lt;=, enthält) · Wert · Wert · Groß/Klein ignorieren (Nein, Ja) · Anzahl Bedingungen (1, 2, 3, 4, 5, 6) · Verknüpfung (UND, ODER) · Wert · Vergleich (==, !=, >, &lt;, >=, &lt;=, enthält) · Wert · Verknüpfung (UND, ODER) · Wert · Vergleich (==, !=, >, &lt;, >=, &lt;=, enthält) · Wert · Verknüpfung (UND, ODER) · Wert · Vergleich (==, !=, >, &lt;, >=, &lt;=, enthält) · Wert · Verknüpfung (UND, ODER) · Wert · Vergleich (==, !=, >, &lt;, >=, &lt;=, enthält) · Wert · Verknüpfung (UND, ODER) · Wert · Vergleich (==, !=, >, &lt;, >=, &lt;=, enthält) · Wert |
| **Continue** | Zum nächsten Schleifendurchlauf springen | Bedingung (immer, ==, !=, >, &lt;, >=, &lt;=, enthält) · Wert · Wert · Groß/Klein ignorieren (Nein, Ja) |
| **Exit** | Restliche Befehle dieses Buttons überspringen | Bedingung (immer, ==, !=, >, &lt;, >=, &lt;=, enthält) · Wert · Wert · Groß/Klein ignorieren (Nein, Ja) · Anzahl Bedingungen (1, 2, 3, 4, 5, 6) · Verknüpfung (UND, ODER) · Wert · Vergleich (==, !=, >, &lt;, >=, &lt;=, enthält) · Wert · Verknüpfung (UND, ODER) · Wert · Vergleich (==, !=, >, &lt;, >=, &lt;=, enthält) · Wert · Verknüpfung (UND, ODER) · Wert · Vergleich (==, !=, >, &lt;, >=, &lt;=, enthält) · Wert · Verknüpfung (UND, ODER) · Wert · Vergleich (==, !=, >, &lt;, >=, &lt;=, enthält) · Wert · Verknüpfung (UND, ODER) · Wert · Vergleich (==, !=, >, &lt;, >=, &lt;=, enthält) · Wert |

### Ablauf › Warten

| Block | Was er macht | Felder |
|---|---|---|
| **Wait For** | Warten auf Zeit, Animationen, Medien, Sounds, Variablen oder einen anderen Block | Warten auf (Zeit, Animationen, Medienquelle (OBS), Sound, Variable existiert, Variable hat Wert, Block) · Block (wartet, bis er fertig ist) · Dauer (ms) · OBS · Medienquelle · Länge speichern als (Variable, ms, optional) · Variable · Vergleich (==, !=, >, &lt;, >=, &lt;=, enthält) · Wert · Groß/Klein ignorieren (Nein, Ja) · Timeout (ms, 0 = 60 s) |
| **Wait For User Choice** | Ja/Nein-Abfrage anzeigen und warten | Nachricht · Speichern als (Variable) · Timeout (ms, 0 = kein Ende) |
| **Wait For User Input** | Texteingabe anzeigen und warten | Nachricht · Standardwert · Speichern als (Variable) · Timeout (ms, 0 = kein Ende) |
| **Wait for Dialog** | Auswahl mit eigenen Optionen anzeigen und warten | Nachricht · Optionen (mit Komma, oder Name eines Arrays) · Auswahl bei Timeout (optional) · Speichern als (Variable) · Timeout (ms, 0 = kein Ende) |

### Ablauf › Trigger

| Block | Was er macht | Felder |
|---|---|---|
| **Trigger Pull Data** | Wert aus dem auslösenden Trigger holen (z. B. Name, Nachricht, Betrag) – Werte wie in SAMMI | Speichern als (Variable) · Pull-Wert |
| **Pull Wildcard** | Platzhalter (*) aus der Chat-Nachricht holen | Speichern als (Variable) · Platzhalter-Nummer (ab 1) · Als Zahl speichern |
| **Trigger Extension Triggers** | Eigenen Trigger mit Daten auslösen – andere Buttons reagieren darauf | Extension-Trigger · Daten-Objekt (optional) |

## Medien

| Block | Was er macht | Felder |
|---|---|---|
| **Play Random Sound** | Zufälligen Sound aus einem Ordner abspielen (ohne OBS) | Ordner (voller Pfad) · Unterordner mit einbeziehen (Nein, Ja) · Lautstärke % (leer = Einstellung) · Ausgabegerät · Dateinamen speichern als (Variable, optional) · Sound-ID speichern als (Variable, optional) |
| **Play Sound** | Sound direkt abspielen (ohne OBS) | Datei · Lautstärke % (leer = Einstellung) · Ausgabegerät · Sound-ID speichern als (Variable, optional) |
| **Stop Sound Effect** | Sound per ID stoppen („all“ = alle) | Sound-ID |
| **Sound Effect Change Volume** | Lautstärke eines laufenden Sounds ändern | Sound-ID · Lautstärke % · Dauer (ms) |
| **Sound Effect Change Speed** | Abspielgeschwindigkeit eines Sounds ändern | Sound-ID · Geschwindigkeit (1 = normal) |

## Twitch

### Twitch › Kanalpunkte

| Block | Was er macht | Felder |
|---|---|---|
| **Create Reward** | Belohnung erstellen | Titel · Kosten · Beschreibung · Eingabe nötig (Nein, Ja) · Variable · Farbe (#hex, leer = Standard) · Aktiv · Kanal (leer = dein Kanal) · Nicht warten (Async) |
| **Delete Reward** | Belohnung löschen | Belohnung (Titel oder ID) · Kanal (leer = dein Kanal) |
| **Edit All Rewards** | Alle Belohnungen bearbeiten | Aktiv (Unverändert, An, Aus) · Pausiert (Unverändert, An, Aus) · Kanal (leer = dein Kanal) |
| **Edit Reward** | Belohnung bearbeiten | Belohnung (Titel oder ID) · Neuer Titel · Kosten (leer = gleich) · Aktiv (Unverändert, An, Aus) · Pausiert (Unverändert, An, Aus) · Cooldown Sek. (leer = gleich) · Kanal (leer = dein Kanal) |
| **Extra Edit Reward (Deprecated)** | Belohnung bearbeiten (alt) | Belohnung (Titel oder ID) · Neuer Titel · Kosten (leer = gleich) · Beschreibung (leer = gleich) · Farbe (#hex, leer = gleich) · Eingabe nötig (Unverändert, An, Aus) · Warteschlange überspringen (Unverändert, An, Aus) · Abklingzeit Sek. (0 = aus) · Max. pro Zuschauer (0 = aus) · Max. pro Stream (0 = aus) · Kanal (leer = dein Kanal) |
| **Update Redemption Status** | Einlösung abschließen | Belohnung (Titel oder ID) · Einlösungs-ID · Status (Erledigt, Abgebrochen (Punkte zurück)) · Kanal (leer = dein Kanal) |

### Twitch › Chat & Nachrichten

| Block | Was er macht | Felder |
|---|---|---|
| **Delete Chat Message** | Chat-Nachricht löschen | Nachrichten-ID (leer = ganzen Chat leeren) · Kanal (leer = dein Kanal) |
| **Get Pinned Chat Message** | Angepinnte Nachricht abrufen (Objekt mit id, text, user) | Variable · Nicht warten (Async) |
| **Join Channel** | Chat eines anderen Kanals mitlesen | Kanal |
| **Leave Channel** | Chat eines anderen Kanals nicht mehr mitlesen | Kanal |
| **Pin Chat Message** | Nachricht anpinnen | Nachrichten-ID (z. B. {msgId}) · Dauer Sek. (30–1800, leer = bis Streamende) |
| **Reply to Message** | Auf Nachricht antworten | Nachrichten-ID (leer = auf den Trigger antworten) · Antwort · Konto · Kanal (leer = dein Kanal) |
| **Send API Chat Message** | API-Chat-Nachricht | Nachricht · Konto · Kanal (leer = dein Kanal) |
| **Send Announcement** | Ankündigung senden | Nachricht · Farbe (primary, blue, green, orange, purple) · Konto · Kanal (leer = dein Kanal) |
| **Send Chat Message** | Chat-Nachricht | Nachricht · Konto · Kanal (leer = dein Kanal) |
| **Send Whisper** | Flüstern | Nutzer (Login) · Nachricht · Konto |
| **Shoutout User** | Shoutout | Kanal (Login) · Kanal (leer = dein Kanal) |
| **Unpin Chat Message** | Angepinnte Nachricht lösen | Nachrichten-ID (leer = die angepinnte) |
| **Update Pinned Chat Message** | Dauer der angepinnten Nachricht ändern | Nachrichten-ID (leer = die angepinnte) · Dauer Sek. (30–1800) |

### Twitch › Informationen

| Block | Was er macht | Felder |
|---|---|---|
| **Get All Subscribers Info** | Alle Subscriber abrufen | Ergebnis (Kurzer Text, Objekt (wie SAMMI)) · Variable · Kanal (leer = dein Kanal) · Nicht warten (Async) |
| **Get Banned Users** | Gebannte Nutzer abrufen | Ergebnis (Kurzer Text, Objekt (wie SAMMI)) · Variable · Kanal (leer = dein Kanal) · Nicht warten (Async) |
| **Get Blocked Terms** | Gesperrte Begriffe abrufen | Ergebnis (Kurzer Text, Objekt (wie SAMMI)) · Variable · Kanal (leer = dein Kanal) · Nicht warten (Async) |
| **Get Channel Info** | Kanal-Info abrufen | Kanal (leer = eigener) · Wert (Titel, Kategorie, Sprache, Tags) · Ergebnis (Kurzer Text, Objekt (wie SAMMI)) · Variable · Nicht warten (Async) |
| **Get Channel Point Rewards** | Belohnungen abrufen | Ergebnis (Kurzer Text, Objekt (wie SAMMI)) · Variable · Kanal (leer = dein Kanal) · Nicht warten (Async) |
| **Get Channel Teams** | Teams des Kanals abrufen | Kanal (leer = eigener) · Ergebnis (Kurzer Text, Objekt (wie SAMMI)) · Variable · Nicht warten (Async) |
| **Get Chat Settings** | Chat-Einstellungen abrufen | Ergebnis (Kurzer Text, Objekt (wie SAMMI)) · Variable · Kanal (leer = dein Kanal) · Nicht warten (Async) |
| **Get Chatters** | Chatter abrufen | Ergebnis (Kurzer Text, Objekt (wie SAMMI)) · Variable · Kanal (leer = dein Kanal) · Nicht warten (Async) |
| **Get Connection Info** | Verbindungs-Info abrufen | Variable · Nicht warten (Async) |
| **Get Emotes** | Emotes abrufen | Ergebnis (Kurzer Text, Objekt (wie SAMMI)) · Variable · Kanal (leer = dein Kanal) · Nicht warten (Async) |
| **Get Follower Count** | Follower-Anzahl abrufen | Kanal (leer = eigener) · Variable · Nicht warten (Async) |
| **Get Game Info** | Spiel-Info abrufen | Spielname (leer = aktuelles) · Wert (ID, Name, Cover-Bild) · Ergebnis (Kurzer Text, Objekt (wie SAMMI)) · Variable · Nicht warten (Async) |
| **Get Hype Train Status** | Hype-Train-Status abrufen | Ergebnis (Kurzer Text, Objekt (wie SAMMI)) · Variable · Kanal (leer = dein Kanal) · Nicht warten (Async) |
| **Get Latest Followers** | Letzte Follower abrufen | Anzahl · Ergebnis (Kurzer Text, Objekt (wie SAMMI)) · Variable · Kanal (leer = dein Kanal) · Nicht warten (Async) |
| **Get Moderators** | Moderatoren abrufen | Ergebnis (Kurzer Text, Objekt (wie SAMMI)) · Variable · Kanal (leer = dein Kanal) · Nicht warten (Async) |
| **Get Random Viewer** | Zufälligen Zuschauer wählen | Ergebnis (Kurzer Text, Objekt (wie SAMMI)) · Variable · Kanal (leer = dein Kanal) · Nicht warten (Async) |
| **Get Shared Chat Session** | Geteilten Chat abrufen | Ergebnis (Kurzer Text, Objekt (wie SAMMI)) · Variable · Kanal (leer = dein Kanal) · Nicht warten (Async) |
| **Get Stream Info** | Stream-Info abrufen | Kanal (leer = eigener) · Wert (Live?, Zuschauer, Titel, Kategorie, Uptime) · Ergebnis (Kurzer Text, Objekt (wie SAMMI)) · Variable · Nicht warten (Async) |
| **Get Subscriber Count** | Sub-Anzahl abrufen | Variable · Kanal (leer = dein Kanal) · Nicht warten (Async) |
| **Get Subscription Status** | Sub-Status prüfen | Nutzer (Login) · Ergebnis (Kurzer Text, Objekt (wie SAMMI)) · Variable · Kanal (leer = dein Kanal) · Nicht warten (Async) |
| **Get Team Info** | Team-Info abrufen | Team-Name · Ergebnis (Kurzer Text, Objekt (wie SAMMI)) · Variable · Nicht warten (Async) |
| **Get User Color** | Nutzer-Farbe abrufen | Nutzer (Login) · Ergebnis (Kurzer Text, Objekt (wie SAMMI)) · Variable · Nicht warten (Async) |
| **Get User Info** | Nutzer-Info abrufen | Nutzer (Login) · oder Nutzer-ID · Wert (ID, Anzeigename, Beschreibung, Profilbild, Erstellt am) · Ergebnis (Kurzer Text, Objekt (wie SAMMI)) · Variable · Nicht warten (Async) |
| **Get VIPs** | VIPs abrufen | Ergebnis (Kurzer Text, Objekt (wie SAMMI)) · Variable · Kanal (leer = dein Kanal) · Nicht warten (Async) |
| **Twitch: Get Custom Power-ups** | Eigene Power-ups abrufen (Liste) | Variable · Nicht warten (Async) |

### Twitch › Sonstiges

| Block | Was er macht | Felder |
|---|---|---|
| **API Call** | API-Aufruf | Methode (GET, POST, PATCH, PUT, DELETE) · Endpunkt · Body (JSON) · Ergebnis (Kurzer Text, Objekt (wie SAMMI)) · Variable · Kanal (leer = dein Kanal) · Nicht warten (Async) |
| **Create API Header** | API-Header erstellen | Variable · Kanal (leer = dein Kanal) · Nicht warten (Async) |
| **Create Clip** | Twitch-Clip mit Titel und Länge erstellen (nur live) | Titel (leer = Streamtitel) · Länge (5–60 Sekunden) · Stream-Verzögerung berücksichtigen · Ergebnis (Link zum Clip, Clip-ID (wie SAMMI)) · Variable · Kanal (leer = dein Kanal) · Nicht warten (Async) |
| **Create EventSub Subscription** | EventSub abonnieren – Ereignisse kommen beim Trigger „Eigenes EventSub-Abo“ an | Event-Typ · Version · Bedingung als JSON (leer = dein Kanal) · Abo-ID speichern als · Nicht warten (Async) |
| **Create Marker** | Stream-Marker setzen | Beschreibung · Kanal (leer = dein Kanal) |
| **Delete EventSub Subscription** | EventSub löschen | Abo-ID |
| **Get Active EventSub Subscriptions** | Aktive EventSubs abrufen | Ergebnis (Kurzer Text, Objekt (wie SAMMI)) · Variable · Nicht warten (Async) |
| **Get Ad Schedule** | Werbeplan abrufen | Ergebnis (Kurzer Text, Objekt (wie SAMMI)) · Variable · Kanal (leer = dein Kanal) · Nicht warten (Async) |
| **Get User Status** | Prüfen, ob jemand live, Abonnent, Moderator, VIP oder Follower ist | Nutzer (Login) · Prüfen (Live?, Abonnent, Moderator, VIP, Follower) · Variable · Kanal (leer = dein Kanal) · Nicht warten (Async) |
| **Get Videos** | Videos abrufen | Art (archive, highlight, upload, alle, clips) · Anzahl · Ergebnis (Kurzer Text, Objekt (wie SAMMI)) · Variable · Kanal (leer = dein Kanal) · Nicht warten (Async) |
| **Snooze Next Ad** | Werbung verschieben | Variable · Kanal (leer = dein Kanal) · Nicht warten (Async) |

### Twitch › Moderation

| Block | Was er macht | Felder |
|---|---|---|
| **Add Moderator** | Moderator hinzufügen | Nutzer (Login) · Kanal (leer = dein Kanal) |
| **Add Suspicious User** | Verdächtig markieren | Nutzer (Login) · Modus (Überwachen, Eingeschränkt) · Kanal (leer = dein Kanal) |
| **Add VIP** | VIP hinzufügen | Nutzer (Login) · Kanal (leer = dein Kanal) |
| **Ban User** | Nutzer bannen | Nutzer (Login) · Grund · Kanal (leer = dein Kanal) |
| **Block User** | Nutzer blockieren | Nutzer (Login) · Kanal (leer = dein Kanal) |
| **Cancel Raid** | Raid abbrechen | Kanal (leer = dein Kanal) |
| **Get Automod Settings** | AutoMod-Einstellungen abrufen | Ergebnis (Kurzer Text, Objekt (wie SAMMI)) · Variable · Kanal (leer = dein Kanal) · Nicht warten (Async) |
| **Modify Channel Information** | Kanal-Info ändern | Titel (leer = gleich) · Kategorie (leer = gleich) · Sprache (z. B. de, leer = gleich) · Tags, mit Komma (leer = gleich) · Kanal (leer = dein Kanal) |
| **Remove Blocked Term** | Gesperrten Begriff entfernen | Begriff · Kanal (leer = dein Kanal) |
| **Remove Moderator** | Moderator entfernen | Nutzer (Login) · Kanal (leer = dein Kanal) |
| **Remove Suspicious Users** | Verdacht aufheben | Nutzer (Login) · Kanal (leer = dein Kanal) |
| **Remove VIP** | VIP entfernen | Nutzer (Login) · Kanal (leer = dein Kanal) |
| **Run Ad (Commercial)** | Werbung starten | Länge Sek. (30, 60, 90, 120, 150, 180) · Variable · Kanal (leer = dein Kanal) · Nicht warten (Async) |
| **Set Automod Settings** | AutoMod einstellen | Stufe (0, 1, 2, 3, 4) · Kanal (leer = dein Kanal) |
| **Set Blocked Term** | Begriff sperren | Begriff · Kanal (leer = dein Kanal) |
| **Set Emote Mode** | Emote-Modus | Modus (An, Aus) · Kanal (leer = dein Kanal) |
| **Set Follower Mode** | Follower-Modus | Modus (An, Aus) · Follow seit Min. · Kanal (leer = dein Kanal) |
| **Set Shield Mode** | Schutzmodus | Modus (An, Aus) · Kanal (leer = dein Kanal) |
| **Set Slow Mode** | Slow-Modus | Modus (An, Aus) · Sekunden · Kanal (leer = dein Kanal) |
| **Set Subscriber Mode** | Nur-Subs-Modus | Modus (An, Aus) · Kanal (leer = dein Kanal) |
| **Set Unique Chat** | Einzigartiger Chat | Modus (An, Aus) · Kanal (leer = dein Kanal) |
| **Set User Color** | Eigene Chat-Farbe | Farbe · Kanal (leer = dein Kanal) |
| **Start Raid** | Raid starten | Ziel-Kanal (Login) · Kanal (leer = dein Kanal) |
| **Timeout User** | Timeout | Nutzer (Login) · Sekunden · Grund · Kanal (leer = dein Kanal) |
| **Unban User** | Bann aufheben | Nutzer (Login) · Kanal (leer = dein Kanal) |
| **Unblock User** | Blockierung aufheben | Nutzer (Login) · Kanal (leer = dein Kanal) |
| **Warn User** | Nutzer verwarnen | Nutzer (Login) · Grund · Kanal (leer = dein Kanal) |

### Twitch › Umfragen & Vorhersagen

| Block | Was er macht | Felder |
|---|---|---|
| **Create Poll** | Umfrage starten | Frage · Option 1 · Option 2 · Option 3 · Option 4 · Option 5 · Dauer Sek. · Kanalpunkte pro Zusatzstimme (0 = aus) · Kanal (leer = dein Kanal) |
| **Create Prediction** | Vorhersage starten | Frage · Ausgänge, mit Komma · Wettzeit Sek. · Kanal (leer = dein Kanal) |
| **Create Prediction 2 Outcomes** | Vorhersage (2 Ausgänge) | Frage · Ausgang 1 · Ausgang 2 · Wettzeit Sek. · Kanal (leer = dein Kanal) |
| **End Poll** | Umfrage beenden | Ergebnis (Anzeigen, Verstecken) · Umfrage-ID (leer = letzte) · Kanal (leer = dein Kanal) |
| **End Prediction** | Vorhersage beenden | Aktion (Gewinner festlegen, Sperren, Abbrechen) · Vorhersage-ID (leer = letzte) · Gewinner-Ausgang (Titel oder ID) · Kanal (leer = dein Kanal) |
| **Get Latest Poll/Prediction ID** | Letzte Umfrage/Vorhersage-ID | Art (Umfrage, Vorhersage) · Variable · Kanal (leer = dein Kanal) · Nicht warten (Async) |
| **Get Poll/Prediction Result** | Ergebnis abrufen | Art (Umfrage, Vorhersage) · ID (leer = letzte) · Ergebnis (Kurzer Text, Objekt (wie SAMMI)) · Variable · Kanal (leer = dein Kanal) · Nicht warten (Async) |

## Commands

| Block | Was er macht | Felder |
|---|---|---|
| **Run Command** | Command ausführen | Command-Gruppe · Command · Ausgabe (In Variable, In den Chat, Beides) · Variable (leer = antwort) · Vorschau |
| **Get Stream Info** | Stream-Info abrufen | Info (Titel, Kategorie / Game, Uptime, Zuschauer, Follower-Anzahl) · Plattform · Variable |

## Daten

### Daten › Utilities

| Block | Was er macht | Felder |
|---|---|---|
| **Sanitizer** | Text bereinigen: Emojis, Cheers, Zahlen … entfernen | Entfernen · Text · Speichern als (Variable) · Eigene Wörter entfernen (eins pro Zeile) · Auch mitten in Wörtern |

### Daten › Erweitert

| Block | Was er macht | Felder |
|---|---|---|
| **Run Script** | JavaScript-Code ausführen | JavaScript · Rückgabe speichern als (Variable) · Zeitlimit ms |

### Daten › Variablen

| Block | Was er macht | Felder |
|---|---|---|
| **Set String Variable** | Textvariable setzen oder anhängen | Variable · Modus (Ersetzen, Anhängen) · Text |
| **Set Button Variable** | Button-Variable setzen | Button-ID (leer = dieser Button) · Variable · Operator (=, +=, -=, *=, /=, concat) · Wert |
| **Set Boolean** | Wahr/Falsch-Variable setzen (1/0) | Variable · Wert (true, false) |
| **Get Button Variable** | Button-Variable lesen | Button-ID (leer = dieser Button) · Variable · Speichern als (Variable) |
| **Get Global Variable** | Globale Variable in lokale Variable lesen | Globale Variable · Speichern als (Variable) |
| **Get Variable Type** | Typ einer Variable abfragen (number, string, array, object) | Speichern als (Variable) · Variable |
| **Variable Transition** | Zahl über eine Dauer von Start zu Ende verändern | Variable · Startwert · Endwert · Dauer (ms) · Kommazahlen (Nein, Ja) · Weich (Nein, Ease In, Ease Out, Ja) |
| **Delete Variable** | Variable löschen | Variablen (Komma getrennt · leer oder all = alle dieses Buttons) |
| **Set Hidden Variable** | Text speichern, der in der Oberfläche verdeckt ist | Variable · Text |
| **Set Filepath Variable** | Dateipfad als Textvariable speichern | Variable · Dateipfad |

### Daten › Zahlen

| Block | Was er macht | Felder |
|---|---|---|
| **Clamp** | Zahl auf Minimum und Maximum begrenzen | Variable · Minimum · Maximum |
| **Random** | Zufallszahl zwischen Minimum und Maximum | Variable · Minimum · Maximum · Kommazahlen (Nein, Ja) |
| **Hex String to Number** | Hex-Text in Zahl umwandeln | Speichern als (Variable) · Hex-Text |
| **Number to Hex String** | Zahl in Hex-Text umwandeln | Speichern als (Variable) · Zahl · Byte-Anzahl (0 = auto) |
| **String to Number** | Text in Zahl umwandeln | Speichern als (Variable) · Text |
| **Number to String** | Zahl in Text umwandeln | Speichern als (Variable) · Zahl |
| **Swap Red & Blue** | Rot und Blau einer Dezimalfarbe tauschen | Variable |
| **Remap** | Zahl von einem Bereich in einen anderen übertragen | Zahl · Eingang Min · Eingang Max · Ausgang Min · Ausgang Max · Speichern als (Variable) |
| **Lerp** | Zwischen Start- und Endwert interpolieren | Startwert · Endwert · Anteil (0–1) · Speichern als (Variable) |

### Daten › Text

| Block | Was er macht | Felder |
|---|---|---|
| **String Position** | Position eines Textes finden (0 = nicht gefunden) | Speichern als (Variable) · Text · Suchen nach · Ab Position · Groß/Klein ignorieren (Nein, Ja) |
| **String Get Length** | Anzahl Zeichen | Speichern als (Variable) · Text |
| **String Count** | Wie oft kommt etwas vor | Speichern als (Variable) · Text · Zeichen/Text · Groß/Klein ignorieren (Nein, Ja) |
| **String Clamp** | Teil eines Textes ausschneiden | Speichern als (Variable) · Text · Start-Position · Anzahl Zeichen |
| **String Remove Section** | Teil eines Textes entfernen | Speichern als (Variable) · Text · Start-Position · Anzahl Zeichen |
| **String Trim** | Leerzeichen oder Zeichen am Rand entfernen | Speichern als (Variable) · Text · Zu entfernende Zeichen (leer = Leerzeichen) |
| **String Replace All** | Alle Vorkommen ersetzen | Speichern als (Variable) · Text · Ersetze · Durch · Groß/Klein ignorieren (Nein, Ja) |
| **String Replace** | Erstes Vorkommen ersetzen | Speichern als (Variable) · Text · Ersetze · Durch · Groß/Klein ignorieren (Nein, Ja) |
| **String Lower Case** | In Kleinbuchstaben | Speichern als (Variable) · Text |
| **String Upper Case** | In Großbuchstaben | Speichern als (Variable) · Text |
| **String Capitalize** | Ersten Buchstaben groß | Speichern als (Variable) · Text |
| **String Letters & Digits Only** | Nur Buchstaben und Ziffern behalten | Speichern als (Variable) · Text |
| **String Digits Only** | Nur Ziffern behalten | Speichern als (Variable) · Text · Als Zahl speichern |
| **String Letters Only** | Nur Buchstaben behalten | Speichern als (Variable) · Text |
| **String Format** | Text nach Zeichenzahl in Zeilen umbrechen | Speichern als (Variable) · Text · Zeichen pro Zeile · Min. Länge zum Trennen |
| **String Hash** | Text hashen | Text · Speichern als (Variable) · Verfahren (SHA-1, SHA-256, SHA-512) |
| **String Substitute Variables** | Platzhalter {schlüssel} aus einem Objekt einsetzen | Vorlage-Variable · Objekt · Speichern als (Variable) |
| **URL Encode String** | Text für URLs kodieren | Speichern als (Variable) · Text |
| **String Split to Array** | Text an Trennzeichen in Liste aufteilen | Text · Trennzeichen · Listen-Name |
| **Regex: Is Match** | Passt der Text auf den Regex? (1/0) | Text · Regex · Speichern als (Variable) |
| **Regex: Replace String** | Regex-Treffer ersetzen | Text · Regex · Ersetzung · Speichern als (Variable) |
| **Regex: Get Captures** | Gruppen des ersten Treffers als Liste | Text · Regex · Speichern als (Variable) |

### Daten › Listen

| Block | Was er macht | Felder |
|---|---|---|
| **Create Array** | Neue leere Liste | Liste |
| **Array Insert** | Wert einfügen (Ende, Anfang oder Position) | Liste · Position (end/start/Zahl) · Wert |
| **Array Replace** | Wert an Position ersetzen | Liste · Position · Wert |
| **Array Pull** | Wert herausnehmen und speichern | Liste · Position · Speichern als (Variable) |
| **Array Remove** | Wert an Position löschen | Liste · Position |
| **Array Find Value** | Position eines Wertes (-1 = nicht gefunden) | Liste · Speichern als (Variable) · Wert · Groß/Klein ignorieren (Nein, Ja) |
| **Array Random** | Zufälliger Wert (optional gewichtet über &lt;Liste>_weight) | Liste · Speichern als (Variable) · Position speichern als (Variable, optional) |
| **Array Sort** | Sortieren | Liste · Reihenfolge (Aufsteigend, Absteigend) |
| **Array Shuffle** | Reihenfolge mischen | Liste |
| **Array Reverse** | Reihenfolge umdrehen | Liste |
| **Array Unique** | Doppelte Werte entfernen | Liste · Groß/Klein ignorieren (Nein, Ja) |
| **Array Get Size** | Anzahl der Einträge | Liste · Speichern als (Variable) |
| **Array Concat** | Zweite Liste anhängen | Liste · Anzuhängende Liste · Zweite Liste löschen (Nein, Ja) |
| **Array Slice** | Bereich in neue Liste kopieren | Liste · Start · Ende (-1 = bis Ende) · Neue Liste |
| **Stringify Array** | Liste als JSON-Text | Speichern als (Variable) · Liste |
| **Parse Array/Object** | JSON-Text in Liste oder Objekt umwandeln | Listen-/Objekt-Name · JSON-Text · Booleans respektieren (aus = true/false wird 1/0) |
| **Array Format to String** | Einträge mit Trennzeichen zu Text verbinden | Liste · Trennzeichen · Speichern als (Variable) |
| **Array Filter** | Zahlen herausfiltern, die eine Bedingung erfüllen | Neue Liste · Liste · Vergleich (>, &lt;, >=, &lt;=, ==, !=) · Wert |
| **Array Map** | Rechnung auf jeden Eintrag anwenden | Neue Liste · Liste · Operator (+, -, *, /, mod) · Wert |
| **Array Get Value** | Wert an Position lesen | Liste · Position · Speichern als (Variable) |
| **Array Math** | Summe, Mittelwert, Max oder Min | Liste · Rechnung (Summe, Mittelwert, Max, Min) · Speichern als (Variable) |
| **Array Clear** | Liste leeren | Liste |

### Daten › Objekte

| Block | Was er macht | Felder |
|---|---|---|
| **Create Object** | Neues leeres Objekt | Objekt |
| **Set Object Variable** | Schlüssel setzen oder ändern | Objekt · Schlüssel · Wert |
| **Get Object Variable** | Wert eines Schlüssels lesen | Objekt · Schlüssel · Speichern als (Variable) |
| **Object Get First Key** | Ersten Schlüssel lesen | Objekt · Speichern als (Variable) |
| **Object Get Next Key** | Nächsten Schlüssel nach einem Schlüssel lesen | Objekt · Schlüssel · Speichern als (Variable) |
| **Object Get Size** | Anzahl der Schlüssel | Objekt · Speichern als (Variable) |
| **Stringify Object** | Objekt als JSON-Text | Speichern als (Variable) · Objekt |
| **Object to Array** | Schlüssel oder Werte als Liste | Umwandeln (Schlüssel, Werte) · Objekt · Listen-Name |
| **JSON: Get Value** | Wert per Pfad aus JSON-Text holen (z. B. data[0].name) | JSON-Text · Pfad · Speichern als (Variable) |

### Daten › Datum & Zeit

| Block | Was er macht | Felder |
|---|---|---|
| **Get Date/Time** | Aktuelles Datum/Uhrzeit im gewünschten Format | Format · Variable |
| **Date/Time Math** | Zeit zu einem Datum addieren oder abziehen | Variable · Eingabe-Format (leer = automatisch) · Datum/Zeit · Operator (+, -) · Anzahl · Einheit (Millisekunden, Sekunden, Minuten, Stunden, Tage, Wochen, Monate, Jahre) · Ausgabe-Format |
| **Date/Time Diff** | Abstand zwischen zwei Daten | Variable · Format (leer = automatisch) · Datum 1 · Datum 2 · Einheit (Millisekunden, Sekunden, Minuten, Stunden, Tage, Wochen, Monate, Jahre) |
| **Date/Time Duration** | Dauer in Tage, Stunden, Minuten … zerlegen | Variable · Dauer · Einheit (Millisekunden, Sekunden, Minuten, Stunden, Tage, Wochen, Monate, Jahre) · Operator (keiner, +, -) · Anzahl · Einheit (Millisekunden, Sekunden, Minuten, Stunden, Tage, Wochen, Monate, Jahre) · Ausgabe-Format |
| **Convert Time** | Zeitwert in formatierte Dauer umwandeln | Zeit · Eingabe-Einheit (Millisekunden, Sekunden, Minuten, Stunden, Tage, Wochen, Monate, Jahre) · Ausgabe-Format · Speichern als (Variable) |

## Buttons

| Block | Was er macht | Felder |
|---|---|---|
| **Trigger Button** | Anderen Button per ID ausführen | Button-ID · Verzögerung (ms) · Warteschlange (warten, bis er fertig ist) |
| **Modify Button/Group** | Text, Farben und Bild eines Buttons ändern (leere Felder bleiben unverändert) | Button-/Gruppen-ID (leer = dieser Button) · Text · Farbe (#hex) · Randfarbe (#hex) · Schriftfarbe (#hex) · Bild (Datei-Pfad) |
| **Modify Button/Group From Object** | Aussehen aus einem Objekt übernehmen (text, color, border_color, font_color) | Button-/Gruppen-ID (leer = dieser Button) · Objekt |
| **Stop Button/Group** | Laufende Buttons stoppen: ein Button, eine ganze Gruppe oder „all“ = alle | Button-/Gruppen-ID · Laufende stoppen · Warteschlange leeren · Auch diesen Button |
| **Block Button/Group** | Button sperren oder entsperren (läuft er gerade, wird er nicht abgebrochen) | Button-/Gruppen-ID · Aktion (Sperren, Entsperren, Umschalten) · Warteschlange (Auslösungen merken und danach nachholen) |
| **Button Get Own ID** | ID dieses Buttons speichern | Speichern als (Variable) · Gruppen-ID statt Button-ID |
| **Get Button Color** | Aktuelle Farbe eines Buttons speichern | Button-ID (leer = dieser Button) · Speichern als (Variable) |
| **Get Button Text** | Aktuellen Text eines Buttons speichern | Button-ID (leer = dieser Button) · Speichern als (Variable) |
| **Reinitialize Button Variables** | Button-Variablen auf den Anfangszustand zurücksetzen | Button-ID (leer = dieser Button) |
| **Deck: Change Status** | Deck aktivieren, deaktivieren oder umschalten | Deck · Status (Aktivieren, Deaktivieren, Umschalten) |
| **Deck: Switch** | Zeigt ein anderes Deck an – im Popout, auf Handy/Dock oder im Hauptfenster, je nachdem wo gedrückt wurde | Deck (Vorheriges Deck, Nächstes Deck) · Deck dabei aktivieren |
| **Deck: Get Status** | Status eines Decks speichern (1 = aktiv, 0 = aus) | Deck · Speichern als (Variable) |
| **Enable/Disable Triggers** | Trigger, Timer, Commands oder Command-Gruppen an- oder ausschalten | Was (Trigger eines Buttons, Timer eines Buttons, Command, Command-Gruppe) · Button-ID / Gruppen-ID / Command / Gruppenname · Schalten (Aus, An, Umschalten) |
| **Queue Control** | Warteschlange leeren, pausieren oder fortsetzen | Warteschlange (Gruppen-ID oder Button-ID) · Aktion (Leeren, Pausieren, Fortsetzen, Umschalten (Pause/Weiter)) |
| **Overtime** | Abklingzeit: Button bleibt nach dem Ende noch so lange gesperrt | Dauer (ms) |

## System

### System › Buffer

| Block | Was er macht | Felder |
|---|---|---|
| **Buffer: Create** | Zwischenspeicher für Bytes anlegen (gilt für alle Buttons, bis er gelöscht oder bl0kz beendet wird) | Buffer-Name · Größe in Bytes · Art (Fixed Size, Expand with Growth, Wrap) |
| **Buffer: Delete** | Buffer löschen | Buffer-Name |
| **Buffer: Load** | Datei in einen Buffer laden | Buffer-Name · Datei |
| **Buffer: Save** | Buffer als Datei speichern | Buffer-Name · Datei |
| **Buffer: Set Size** | Größe ändern | Buffer-Name · Größe in Bytes |
| **Buffer: Get Size** | Größe in Bytes abrufen | Buffer-Name · Speichern als (Variable) |
| **Buffer: Set Position** | Lese- und Schreibposition setzen (0 = Anfang) | Buffer-Name · Position |
| **Buffer: Get Position** | Aktuelle Position abrufen | Buffer-Name · Speichern als (Variable) |
| **Buffer: Exists** | Prüfen, ob es den Buffer gibt (1/0) | Buffer-Name · Speichern als (Variable) |
| **Buffer: Base64 Encode** | Inhalt als Base64-Text in eine Variable | Buffer-Name · Start · Anzahl Bytes · Speichern als (Variable) |
| **Buffer: Base64 Decode** | Base64-Text entschlüsseln und in den Buffer legen | Buffer-Name · Base64-Text |
| **Buffer: Write** | Wert an der aktuellen Position schreiben (Position rückt weiter) | Buffer-Name · Typ · Wert |
| **Buffer: Read** | Wert an der aktuellen Position lesen (Position rückt weiter) | Buffer-Name · Typ · Speichern als (Variable) |
| **Buffer: Poke** | Wert an einer bestimmten Position schreiben | Buffer-Name · Typ · Wert · Position |
| **Buffer: Peek** | Wert an einer bestimmten Position lesen | Buffer-Name · Typ · Speichern als (Variable) · Position |
| **Buffer: Hash SHA1** | SHA1-Prüfsumme des Inhalts | Buffer-Name · Speichern als (Variable) |

### System › CSV-Dateien

| Block | Was er macht | Felder |
|---|---|---|
| **CSV: Create** | Neue Tabelle anlegen (wird erst mit CSV: Save gespeichert) | CSV-Name · Erste Spalte (Name) |
| **CSV: Save** | Tabelle als .csv-Datei speichern | CSV-Name · Datei |
| **CSV: Load** | Gespeicherte .csv-Datei laden | CSV-Name · Datei |
| **CSV: Unload** | Tabelle aus dem Speicher entfernen (Datei bleibt) | CSV-Name |
| **CSV: Exists** | Prüfen, ob die Tabelle geladen ist (1/0) | CSV-Name · Speichern als (Variable) |
| **CSV: Column Exists** | Spaltennummer speichern, -1 wenn es sie nicht gibt | CSV-Name · Spalte (Name oder Nummer) · Speichern als (Variable) |
| **CSV: Get Size** | Anzahl Zeilen oder Spalten speichern | CSV-Name · Speichern als (Variable) · Art (Zeilen, Spalten) |
| **CSV: Add Columns** | Bis zu drei Spalten mit Startwert anlegen | CSV-Name · Neue Spalte · Startwert · Neue Spalte 2 (optional) · Startwert 2 · Neue Spalte 3 (optional) · Startwert 3 |
| **CSV: Add Row** | Zeile mit eindeutigem Namen hinzufügen (z. B. Username) | CSV-Name · Erster Wert (Name) |
| **CSV: Delete Column** | Spalte löschen | CSV-Name · Spalte (Name oder Nummer) |
| **CSV: Delete Row** | Zeile löschen | CSV-Name · Zeile (Name oder Nummer) |
| **CSV: Get Box** | Wert einer Zelle lesen | CSV-Name · Spalte (Name oder Nummer) · Zeile (Name oder Nummer) · Speichern als (Variable) · Als Zahl speichern |
| **CSV: Set Box** | Wert in eine Zelle schreiben | CSV-Name · Spalte (Name oder Nummer) · Zeile (Name oder Nummer) · Wert · Rechnen (=, +=, -=, *=, /=) |
| **CSV: Column Find Value** | Position eines Werts in einer Spalte, -1 wenn nicht gefunden | CSV-Name · Spalte (Name oder Nummer) · Suchen · Speichern als (Variable) |
| **CSV: Row Find Value** | Position eines Werts in einer Zeile, -1 wenn nicht gefunden | CSV-Name · Zeile (Name oder Nummer) · Suchen · Speichern als (Variable) |
| **CSV: Sort** | Tabelle nach einer Spalte sortieren | CSV-Name · Spalte (Name oder Nummer) · Aufsteigend · Als Zahlen sortieren |
| **CSV: Move Column** | Zwei Spalten tauschen (Spalte 0 bleibt) | CSV-Name · Spalte · Mit Spalte |
| **CSV: Move Row** | Zwei Zeilen tauschen | CSV-Name · Zeile · Mit Zeile |
| **CSV: Math** | Summe, Durchschnitt, Max oder Min einer Zeile/Spalte | CSV-Name · Richtung (Spalte, Zeile) · Spalte/Zeile (Name oder Nummer) · Rechnung (Summe, Durchschnitt, Maximum, Minimum) · Speichern als (Variable) |

### System › Sonstiges

| Block | Was er macht | Felder |
|---|---|---|
| **Set Clipboard** | Text in die Zwischenablage kopieren | Text |
| **Load Clipboard** | Zwischenablage in eine Variable laden | Speichern als (Variable) |
| **Open URL** | Webseite im Standard-Browser öffnen | URL |
| **Execute Program** | Programm auf dem PC starten (echte App) | Programm-Pfad · Parameter · Anzeigen als (Normal, Minimiert, Maximiert, Versteckt) |
| **Command Line** | Befehl in der Kommandozeile ausführen (echte App) | Befehl · Ausgabe speichern als (Variable, optional) · Höchstens warten (Sekunden) · Nicht warten (Async) |
| **Comment** | Notiz – macht nichts, hilft beim Ordnen | Kommentar |
| **Log Message** | Text ins Event Log schreiben – hilfreich bei der Fehlersuche | Text |
| **Alert Message** | Kurze Meldung unten im Fenster | Nachricht |
| **Popup Message** | Popup-Fenster anzeigen, optional warten bis OK | Nachricht · Button pausieren bis OK |
| **Notification Message** | Windows-Benachrichtigung anzeigen | Titel · Nachricht |
| **Get Random Color** | Zufällige Farbe als #hex speichern | Speichern als (Variable) |

### System › Internet

| Block | Was er macht | Felder |
|---|---|---|
| **HTTP Request** | Web-Anfrage senden und Antwort speichern | URL · Methode (GET, POST, DELETE, PATCH, PUT, CONNECT, HEAD, OPTIONS, TRACE) · Header-Objekt (optional) · Body (JSON, optional) · Speichern als (Variable, optional) · Nicht auf die Antwort warten (Async) |
| **HTTP Download File** | Datei aus dem Internet herunterladen (echte App) | URL · Speicherort · Speichern als (Variable, optional) · Nicht auf die Antwort warten (Async) |

### System › Dateien

| Block | Was er macht | Felder |
|---|---|---|
| **File: Append Text** | Text an Datei anhängen (wird angelegt, falls nicht vorhanden) | Datei · Text · Danach neue Zeile |
| **File: Write Text** | Datei mit Text überschreiben | Datei · Text |
| **File: Read Line** | Eine Zeile aus einer Datei lesen (erste Zeile = 1) | Datei · Zeile · Speichern als (Variable) |
| **File: Random Line** | Zufällige Zeile aus einer Datei lesen | Datei · Speichern als (Variable) · Position speichern als (Variable, optional) |
| **File: Read All** | Ganze Datei als Text oder als Liste (eine Zeile pro Eintrag) lesen | Datei · Als (Text, Liste) · Speichern als (Variable) |
| **File: JSON to Object** | JSON-Datei als Objekt/Liste laden | Datei · Speichern als (Variable) |
| **File: File Exists** | Prüfen, ob eine Datei existiert (true/false) | Datei · Speichern als (Variable) |
| **File: Delete File** | Datei löschen | Datei |
| **File: Copy File** | Datei kopieren | Von · Nach · Vorhandenes Ziel ersetzen |
| **File: Get SHA1 Hash** | SHA1-Prüfsumme einer Datei | Datei · Speichern als (Variable) |
| **Open Folder** | Ordner im Explorer öffnen (echte App) | Ordner |
| **File: Folder Exists** | Prüfen, ob ein Ordner existiert (true/false) | Ordner · Speichern als (Variable) |

### System › INI-Dateien

| Block | Was er macht | Felder |
|---|---|---|
| **INI: Save Number** | Zahl in INI-Datei speichern | Datei · Abschnitt · Schlüssel · Zahl |
| **INI: Save Text** | Text in INI-Datei speichern | Datei · Abschnitt · Schlüssel · Text |
| **INI: Save Boolean** | Wahr/Falsch in INI-Datei speichern | Datei · Abschnitt · Schlüssel · Wert (1/0, true/false) |
| **INI: Load Value** | Zahl, Text oder Boolean aus INI-Datei laden | Datei · Abschnitt · Schlüssel · Als (Zahl, Text, Boolean) · Speichern als (Variable) |
| **INI: Delete Key** | Schlüssel aus INI-Datei löschen | Datei · Abschnitt · Schlüssel |
| **INI: Delete Section** | Ganzen Abschnitt löschen | Datei · Abschnitt |
| **INI: Key Exists** | Prüfen, ob ein Schlüssel existiert (1/0) | Datei · Abschnitt · Schlüssel · Speichern als (Variable) |
| **INI: Section Exists** | Prüfen, ob ein Abschnitt existiert (1/0) | Datei · Abschnitt · Speichern als (Variable) |
| **INI: Create Leaderboard** | Rangliste aus einem Abschnitt bauen (z. B. Punkte pro Zuschauer) | Datei · Abschnitt · Format · Maximal · Aufsteigend sortieren · Als Liste ausgeben · Speichern als (Variable) |
| **INI: INI to Object** | INI-Datei in ein Objekt umwandeln | Objekt · Datei |
| **INI: Object to INI** | Objekt als INI-Datei speichern | Objekt · Datei |

### System › Fenster & Prozesse

| Block | Was er macht | Felder |
|---|---|---|
| **Window: Find** | Fenster per Titel oder Prozess finden (echte App) | Suchen nach (Titel, Prozessname) · Suche · Speichern als (Variable) |
| **Window: Action** | Fenster minimieren, maximieren, schließen … (echte App) | Fenster (Titel oder Handle) · Aktion (Minimieren, Maximieren, Wiederherstellen, Schließen, Fokussieren, Verstecken, Anzeigen, Immer oben an, Immer oben aus, Immer oben umschalten) |
| **Window: Set Position/Size** | Fenster verschieben oder Größe ändern (echte App) | Fenster (Titel oder Handle) · X · Y · Breite · Höhe |
| **Window: Get Active** | Titel, Programm oder Handle des aktiven Fensters speichern (echte App) | Was (Titel, Programm, Handle) · Speichern als (Variable) |
| **Process: Is Running** | Prüfen, ob ein Programm läuft (echte App) | Prozessname · Speichern als (Variable) |
| **Process: Kill** | Programm beenden (echte App) | Prozessname oder PID |
| **System: Set Master Volume** | Windows-Lautstärke setzen (echte App) | Lautstärke 0–100 |
| **System: Set Master Mute** | Windows stumm schalten (echte App) | Aktion (Stumm, Laut, Umschalten) |
| **System: Set Application Audio Level** | Lautstärke eines Programms setzen (echte App) | Prozessname · Lautstärke 0–100 |

### System › Maus & Tastatur

| Block | Was er macht | Felder |
|---|---|---|
| **Keyboard Simulate Press** | Tastendruck simulieren (echte App) | Taste · Strg · Alt · Shift · Halten (ms) |
| **Check Keyboard Button Status** | Prüfen, ob eine Taste gedrückt ist (1/0, echte App) | Speichern als (Variable) · Taste |
| **Wait For Keyboard Button Status** | Warten, bis eine Taste gedrückt oder losgelassen wird (echte App) | Taste · Auf Drücken warten (aus = Loslassen) · Timeout (ms) |
| **Mouse Simulate Click** | Mausklick simulieren (echte App) | Maustaste (Links, Rechts, Mitte) · Dauer (ms) |
| **Mouse Change Position** | Mauszeiger bewegen (echte App) | X · Y |
| **MIDI: Send Message** | MIDI-Nachricht an ein Gerät senden (z. B. LED am Controller) | Gerät (leer = erstes) · Art (Note an, Note aus, Regler (CC), Programmwechsel) · Kanal 1–16 · Note / Regler-Nr. · Wert 0–127 |

| Block | Was er macht | Felder |
|---|---|---|
| **Send UDP** | UDP-Nachricht an ein Programm oder Gerät senden (z. B. Licht, Touch-Panel, anderer PC) | Adresse (IP oder Name) · Port · Nachricht · Format (Text, Hex (z. B. FF 00 1A), Buffer (Name bei „Nachricht“)) |

## Wave Link

| Block | Was er macht | Felder |
|---|---|---|
| **Wave Link: Set Channel Volume** | Lautstärke eines Kanals (z. B. Game, Musik, Discord) setzen oder ändern | Kanal · Mix · Art (Setzen, Ändern um) · Wert in % (bei „Ändern um“ z. B. 5 oder -5) · Überblenden (ms, 0 = sofort) |
| **Wave Link: Mute Channel** | Kanal stumm, laut oder umschalten | Kanal · Mix · Aktion (Umschalten, Stumm, Laut) |
| **Wave Link: Set Mix Volume** | Lautstärke eines Mixes (Stream-Mix, Monitor-Mix …) setzen oder ändern | Mix · Art (Setzen, Ändern um) · Wert in % (bei „Ändern um“ z. B. 5 oder -5) · Überblenden (ms, 0 = sofort) |
| **Wave Link: Mute Mix** | Mix stumm, laut oder umschalten | Mix · Aktion (Umschalten, Stumm, Laut) |
| **Wave Link: Channel Effect** | Effekt eines Kanals an/aus (leer = alle Effekte des Kanals) | Kanal · Effekt (leer = alle) · Aktion (Umschalten, An, Aus) |
| **Wave Link: Set Output Device** | Ausgabegerät wählen (Wave Link 3: Haupt-Ausgabe von Windows, Wave Link 2: Monitor-Ausgabe) | Gerät |
| **Wave Link: Switch Monitoring** | Zwischen Monitor-Mix und Stream-Mix abhören umschalten (nur Wave Link 2) |  |
| **Wave Link: Play Sound** | Sound aus dem Wave-Link-Soundboard abspielen (nur Wave Link 3) | Sound |
| **Wave Link: Add Focused App to Channel** | Das gerade aktive Programm in einen Kanal schieben (nur Wave Link 3) | Kanal |
| **Wave Link: Get Volume** | Lautstärke (0–100) und Stumm-Zustand eines Kanals oder Mixes speichern | Kanal (leer = nur Mix) · Mix · Lautstärke speichern als · Stumm speichern als (true/false, optional) |

## Gamepad

| Block | Was er macht | Felder |
|---|---|---|
| **Gamepad: Show/Hide** | Gamepad ein- oder ausblenden – die Animation läuft in der Browserquelle selbst | Gamepad · Aktion (Umschalten, Einblenden, Ausblenden) · Animation (Blende, Von unten, Von oben, Von links, Von rechts, Zoom, Umdrehen, Hart) · Dauer (ms) |
| **Gamepad: Move to Position** | Dreht den Controller in OBS animiert an eine gespeicherte Position (nur 3D). Positionen speicherst du beim Gamepad im Reiter Controller | Gamepad · Position · Dauer (ms) · Bewegung (Weich, Gleichmäßig, Weich starten, Weich enden, Überschwingen, Hart) · Drehrichtung (Kürzester Weg, Links, Rechts, Hoch, Runter) · Extra-Umdrehungen (z. B. 1 oder -1) |
| **Gamepad: Change Controller** | Zeigt in OBS einen anderen Controller oder eine Vorlage, mit Animation und ohne dass die Browserquelle neu lädt. Tasten und Eingabe bleiben beim Gamepad | Gamepad · Neues Aussehen · Animation (Überblenden, Drehen, Scan, Wischen, Partikel, Auflösen, Lichtblitz, Glitch, Zoom, Hart) · Richtung (Rechts, Links, Hoch, Runter) · Dauer (ms) · Farben (bei einem Controller) (Original, Vom Gamepad übernehmen) |
| **Gamepad: Switch in Browser Source** | In einer Browserquelle ein anderes Gamepad zeigen, so wie es in bl0kz eingestellt ist – mit Animation und ohne dass die Quelle neu lädt | OBS · Browserquelle · Gamepad · Animation (Überblenden, Drehen, Scan, Wischen, Partikel, Auflösen, Lichtblitz, Glitch, Zoom, Hart) · Richtung (Rechts, Links, Hoch, Runter) · Dauer (ms) |

## Steam

| Block | Was er macht | Felder |
|---|---|---|
| **Steam: Get Game Info** | Infos und alle Erfolge eines Spiels in eine Variable laden, z. B. {spiel.gameid}, {spiel.name} oder {spiel.last.name} | Aktuelles oder zuletzt gespieltes Spiel · Spiel · Speichern als (Variable) |
| **Steam: Get All Achievements** | Alle Erfolge, die du je bekommen hast, nach Spielen sortiert in eine Variable laden, z. B. {erfolge.unlocked} oder {erfolge.games[0].name} | Speichern als (Variable) |
| **Steam: Show Overlay** | Ein Steam-Overlay für einige Sekunden einblenden, für Erfolge oder Ziele | Overlay · Sekunden (leer = wie eingestellt) |
| **Steam: Switch Goal** | Zum nächsten oder vorigen Ziel des laufenden Spiels wechseln und die Ziele einblenden | Wohin (Nächstes Ziel, Voriges Ziel) |
