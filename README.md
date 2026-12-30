<p align="center">
  <img src="docs/titelbild.png" alt="bl0kz" width="100%">
</p>

<p align="center">
  <b>Steuere deinen Stream mit Blöcken statt mit Code.</b><br>
  bl0kz verbindet OBS, Twitch, Stream Deck und deine Extensions in einer App.
</p>

<p align="center">
  <a href="https://github.com/sl1kz/bl0kz/releases"><b>Herunterladen</b></a> ·
  <a href="docs/README.md">Anleitung</a> ·
  <a href="CHANGELOG.md">Was ist neu?</a>
</p>

> **Früher Teststand:** bl0kz wird laufend weitergebaut, Fehler sind möglich. Die Oberfläche ist auf Deutsch.
> *Early test version. The interface is in German.*

## Was kann bl0kz?

Du baust Buttons und legst fest, was sie tun: Szene wechseln, Sound abspielen, in den Chat schreiben, Quellen bewegen. Ausgelöst werden sie per Klick oder automatisch, zum Beispiel durch einen Raid, einen Chat-Befehl oder eine Kanalpunkte-Belohnung.

<p align="center"><img src="docs/bilder/home.png" alt="Startseite von bl0kz" width="85%"></p>

### Buttons, Decks und Automationen
- Über 400 Blöcke zum Zusammenstecken, mit Bedingungen, Schleifen, Variablen und Wartezeiten
- Über 60 Trigger aus OBS, Twitch, Windows, MIDI, Webhooks, Wave Link und Stream Deck
- Chat-Commands mit Rollen, Cooldowns und eigenen Antworten
- Drehregler und Buttons in eigenen Farben und mit eigenen Bildern
- Decks als eigenes Fenster, als Dock in OBS oder im Browser auf Handy und Tablet im Heimnetz
- „Aktive Trigger“ und Event Log zeigen, was gerade läuft und wo es hakt

<p align="center"><img src="docs/bilder/decks.png" alt="Ein Deck mit Buttons" width="85%"></p>

<p align="center"><img src="docs/bilder/block-editor.jpg" alt="Ablauf eines Buttons im Block-Editor" width="85%"></p>

<p align="center"><img src="docs/bilder/block-suche.jpg" alt="Block-Suche mit Favoriten" width="85%"></p>

### OBS
- Mehrere OBS-Verbindungen gleichzeitig, auch zu einem zweiten PC
- Live-Werte und eine verständliche Auswertung der OBS-Logs
- Plugins prüfen, aktualisieren und bei Problemen auf eine ältere Version zurückgehen
- Das ganze OBS mit Szenen, Dateien, Schriften und Plugins exportieren und woanders wieder importieren

<p align="center"><img src="docs/bilder/obs-studio.jpg" alt="Übersicht der Seite OBS Studio" width="85%"></p>

### Gamepad
Zeig deinen Controller live im Stream, in 3D oder 2D. Tasten, Sticks und auf Wunsch die Hände bewegen sich mit.
- Controller von PlayStation, Xbox und Nintendo, von NES und PS1 bis PS5 und Switch
- Eigene Farben, durchsichtiges Gehäuse mit sichtbarer Technik, Glow, Kontur, eigene Bilder und Skins
- Bis zu vier Spieler, auch mit Controllern an einem zweiten PC
- Bewegungssteuerung und gespeicherte Positionen, die ein Button anfährt
- Controller-Tasten können Buttons auslösen

<p align="center"><img src="docs/bilder/gamepad-controller.jpg" alt="Sechs Controller in 3D: mit Händen, mit Glow und mit durchsichtigem Gehäuse" width="85%"></p>

Das Gehäuse kann durchsichtig sein, und gedrückte Tasten leuchten in deiner Farbe:

<p align="center"><img src="docs/bilder/gamepad-durchsichtig.gif" alt="Durchsichtige Controller in Bewegung, gedrückte Tasten leuchten weiß" width="75%"></p>

Wechsle mitten im Stream mit einer Animation zu einem anderen Controller, ohne dass die Quelle in OBS neu lädt:

<p align="center"><img src="docs/bilder/gamepad-wechsel.gif" alt="Animierter Wechsel zwischen drei Controllern" width="60%"></p>

<p align="center"><img src="docs/bilder/gamepad-seite.jpg" alt="Die Seite Gamepad in bl0kz" width="85%"></p>

### Twitch
- Chat, Kanalpunkte, Umfragen, Vorhersagen, Shoutouts, Werbung, Moderation und mehr
- Eigener Bot-Account für Chat-Nachrichten möglich
- Statistiken zu deinen Streams

### Content Creator
- Streams automatisch mit Chat und Ereignissen aufzeichnen
- Player für lokale und Twitch-VODs: springe direkt zu Clips, Raids, Subs oder ausgelösten Buttons
- Clips schneiden, auch im Hochformat für Shorts, Reels und TikTok
- Untertitel automatisch erzeugen, direkt auf deinem PC

<p align="center"><img src="docs/bilder/content-creator.jpg" alt="Player mit Chat und Zeitleiste" width="85%"></p>

<p align="center"><img src="docs/bilder/clip-editor.jpg" alt="Clip schneiden mit Text und Zeitleiste" width="85%"></p>

### Streamplan
- Streams planen und mit deinem Twitch-Zeitplan abgleichen
- Mit dem Designer ein Bild oder Video für Social Media daraus machen, in Story-, Beitrags- oder eigenen Maßen

<p align="center"><img src="docs/bilder/streamplan.jpg" alt="Streamplan im Designer" width="85%"></p>

### Sound Link
Überträgt Ton zwischen deinen PCs im Heimnetz, zum Beispiel das Mikrofon vom Streaming-PC zum Gaming-PC.
- Bis zu 8 Blöcke, jeder sendet oder empfängt
- Unkomprimiert oder platzsparend mit Opus (64 bis 320 kbps)
- Jeder Block erscheint in Windows als eigene App und lässt sich so einzeln regeln, zum Beispiel in Wave Link
- Empfangener Ton lässt sich mit einem virtuellen Kabel auch als Mikrofon nutzen

<p align="center"><img src="docs/bilder/sound-link.png" alt="Sound Link mit mehreren Blöcken" width="85%"></p>

### Sounds und Wave Link
- Sounds per Button abspielen, auf jedem Audiogerät deines PCs
- **Elgato Wave Link** steuern: Lautstärken, Stummschalten, Effekte und Ausgabe

### Extensions und Stream Deck
- **Discord** ist fest eingebaut: Live-Nachricht, Clips, Screenshots und dein Streamplan.
- Extensions für **Spotify, YouTube Music, ElevenLabs, Gemini** und **StreamElements**. Du findest sie als `.bl0k`-Dateien bei jeder Version.
- Plugin für das **Elgato Stream Deck** mit Buttons, Variablen und Drehreglern

### Umstieg von SAMMI
Importiere deine SAMMI-Decks samt Ordnern. bl0kz übersetzt die Befehle in passende Blöcke. Was es noch nicht kennt, bleibt als ausgeschalteter Platzhalter sichtbar, damit nichts still verschwindet.

## Installieren

1. Öffne die [Releases](https://github.com/sl1kz/bl0kz/releases) und nimm die oberste Version.
2. Lade unter **Assets** die passende Datei herunter:

| System | Datei |
|---|---|
| Windows (empfohlen) | `bl0kz_…_x64-setup.exe` |
| Windows, alternativ | `bl0kz_…_x64_de-DE.msi` |
| Ubuntu / Debian | `.deb` |
| Andere Linux-Systeme | `.AppImage` |

3. Starte die Datei und folge der Einrichtung.

Windows zeigt eventuell eine SmartScreen-Warnung, weil bl0kz nicht signiert ist. Mit **Weitere Informationen › Trotzdem ausführen** geht es weiter.

Neue Versionen meldet bl0kz selbst. Unter **Einstellungen › Updates** wählst du, ob du nur fertige Releases oder auch Testbuilds bekommst.

## Deine Daten

Buttons, Einstellungen und Anmeldungen liegen auf deinem PC im Ordner `Daten` neben bl0kz. Exporte enthalten normalerweise keine Passwörter oder Tokens. Nur wenn du es beim Export ausdrücklich einschaltest, kommen sie mit.

## Fehler oder Idee?

Schreib ein [Issue](https://github.com/sl1kz/bl0kz/issues). Hilfreich sind die Versionsnummer, eine kurze Beschreibung und ein Screenshot vom Event Log. **Bitte schick nie den Ordner `Daten` mit**, darin stehen deine Anmeldungen.

---

Entwickelt von [sl1kz](https://sl1kz.de) mit Hilfe von Claude.
