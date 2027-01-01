# Alle Trigger

[Zurück zur Anleitung](README.md)

72 Trigger. Ein Trigger startet einen Button automatisch. Die Variablen in der letzten Spalte kannst du danach in jedem Block dieses Buttons benutzen.

- [Allgemein](#allgemein)
- [OBS](#obs)
- [Twitch](#twitch)
- [System & Eingaben](#system--eingaben)
- [Steam](#steam)
- [Wave Link](#wave-link)
- [Elgato Stream Deck](#elgato-stream-deck)

<!-- Automatisch erzeugt von tools/doku.js – nicht von Hand ändern. -->

## Allgemein

| Trigger | Einstellungen | Variablen im Button |
|---|---|---|
| **Beim Start des Tools** |  |  |
| **Timer** | Alle … Sekunden |  |
| **Extension-Trigger** | Trigger-Name | `{name}` |
| **Variable geändert** | Variable | `{name}` `{value}` |

## OBS

| Trigger | Einstellungen | Variablen im Button |
|---|---|---|
| **Szene gewechselt** | Szene (leer = jede) · OBS-Verbindung (leer = alle) | `{scene}` `{obs}` |
| **Verbunden / getrennt** | Wann (Verbunden, Getrennt, Alle) · OBS-Verbindung (leer = alle) | `{obs}` `{kind}` |
| **Stream gestartet / beendet** | Wann (Gestartet, Beendet, Alle) · OBS-Verbindung (leer = alle) | `{obs}` `{kind}` |
| **Aufnahme** | Wann (Gestartet, Beendet, Pausiert, Fortgesetzt, Alle) · OBS-Verbindung (leer = alle) | `{obs}` `{kind}` `{path}` |
| **Replay-Puffer** | Wann (Gespeichert, Gestartet, Beendet, Alle) · OBS-Verbindung (leer = alle) | `{obs}` `{kind}` `{path}` |
| **Virtuelle Kamera** | Wann (Gestartet, Beendet, Alle) · OBS-Verbindung (leer = alle) | `{obs}` `{kind}` |
| **Studio-Modus an / aus** | Wann (An, Aus, Alle) · OBS-Verbindung (leer = alle) | `{obs}` `{kind}` |
| **Studio-Modus: Vorschau gewechselt** | Szene (leer = jede) · OBS-Verbindung (leer = alle) | `{obs}` `{scene}` |
| **Quelle ein- / ausgeblendet** | Szene (leer = jede) · Quelle (leer = jede) · Wann (Eingeblendet, Ausgeblendet, Alle) · OBS-Verbindung (leer = alle) | `{obs}` `{scene}` `{source}` `{visible}` `{kind}` |
| **Filter an / aus** | Quelle (leer = jede) · Filter (leer = jeder) · Wann (An, Aus, Alle) · OBS-Verbindung (leer = alle) | `{obs}` `{source}` `{filter}` `{enabled}` `{kind}` |
| **Audio stumm / laut** | Audioquelle (leer = jede) · Wann (Stumm, Laut, Alle) · OBS-Verbindung (leer = alle) | `{obs}` `{source}` `{muted}` `{kind}` |
| **Lautstärke geändert** | Audioquelle (leer = jede) · OBS-Verbindung (leer = alle) | `{obs}` `{source}` `{volume}` `{volumeMul}` |
| **Medium (Video/Sound in OBS)** | Medienquelle (leer = jede) · Wann (Gestartet, Zu Ende, Pausiert, Fortgesetzt, Gestoppt, Neu gestartet, Alle) · OBS-Verbindung (leer = alle) | `{obs}` `{source}` `{kind}` |
| **Szenenübergang** | Wann (Gestartet, Beendet, Alle) · OBS-Verbindung (leer = alle) | `{obs}` `{kind}` `{transition}` |
| **Screenshot gespeichert** | OBS-Verbindung (leer = alle) | `{obs}` `{path}` |
| **Szenensammlung / Profil gewechselt** | Was (Szenensammlung, Profil, Alle) · OBS-Verbindung (leer = alle) | `{obs}` `{kind}` `{name}` |
| **OBS wird beendet** | OBS-Verbindung (leer = alle) | `{obs}` |
| **Beliebiges OBS-Ereignis** | Ereignis-Name aus OBS WebSocket (z. B. InputNameChanged) · OBS-Verbindung (leer = alle) | `{obs}` `{event}` `{data}` |

## Twitch

| Trigger | Einstellungen | Variablen im Button |
|---|---|---|
| **Chat-Befehl** | Befehl · Ort der Nachricht (Am Anfang der Nachricht, Am Ende der Nachricht, Irgendwo in der Nachricht, Exakte Nachricht) · Wer darf (Alle, Subs, VIPs, Mods) | `{user}` `{message}` `{args}` `{arg1}` `{arg2}` |
| **Erste Nachricht eines Zuschauers** | Wann (In diesem Stream, Zum ersten Mal überhaupt) | `{user}` `{message}` `{first}` |
| **Chat-Nachricht** | Nachricht (* = beliebiger Text) · Ort der Nachricht (Muster mit *, Am Anfang der Nachricht, Am Ende der Nachricht, Irgendwo in der Nachricht, Exakte Nachricht) · Benutzername (leer = alle) · Groß-/Kleinschreibung beachten · Leere Wildcard erlauben · Broadcaster · Founder · Sub · Lead Mod · Mod · VIP · Auch Nachrichten aus beigetretenen Kanälen (Block „Join Channel“) | `{user}` `{message}` `{msgId}` `{channel}` `{wildcard}` `{wild1}` `{wild2}` |
| **Kanalpunkte-Belohnung** | Eingegebener Text (leer = alle) · Ort des Textes (Irgendwo in der Nachricht, Am Anfang der Nachricht, Am Ende der Nachricht, Exakte Nachricht) | `{user}` `{userLogin}` `{userId}` `{message}` `{wildcard}` `{reward}` `{rewardId}` `{rewardPrompt}` `{cost}` `{redeemId}` `{redeemedAt}` `{status}` `{channelId}` `{raw}` |
| **Neuer Follower** |  | `{user}` |
| **Abo** | Art (Alle, Neu, Resub, Neu oder Resub, Geschenk) · Ab Anzahl / Monaten · Bis Anzahl / Monate (leer = egal) · Nur Stufen, z. B. 1,3 (leer = alle) | `{user}` `{kind}` `{amount}` `{tier}` `{message}` |
| **Abo – Community-Geschenk** | Ab Anzahl Abos · Bis Anzahl (leer = egal) · Nur Stufen, z. B. 1,3 (leer = alle) | `{user}` `{amount}` `{tier}` `{total}` |
| **Bits** | Ab Bits · Bis Bits (leer = egal) | `{user}` `{amount}` `{message}` |
| **Raid** | Ab Zuschauern · Bis Zuschauer (leer = egal) | `{user}` `{amount}` |
| **Stream gestartet / beendet** | Wann (Gestartet, Beendet) | `{kind}` |
| **Kanalinfos geändert** |  | `{title}` `{game}` |
| **Umfrage** | Wann (Alle, Gestartet, Abgestimmt, Beendet, Archiviert) | `{kind}` `{title}` `{winner}` |
| **Vorhersage** | Wann (Alle, Gestartet, Abgestimmt, Gesperrt, Beendet, Gewinner steht fest, Abgebrochen) | `{kind}` `{title}` `{winner}` |
| **Hype Train** | Wann (Alle, Gestartet, Fortschritt, Level erreicht, Beendet, Abklingzeit vorbei) | `{kind}` `{level}` `{amount}` |
| **Ziel (Follower/Subs)** | Wann (Alle, Gestartet, Fortschritt, Beendet) | `{kind}` `{amount}` `{target}` |
| **Werbepause** |  | `{amount}` |
| **Shoutout erhalten** |  | `{user}` `{amount}` |
| **Bann / Timeout** | Art (Alle, Bann, Timeout) | `{user}` `{kind}` `{message}` |
| **Charity** | Wann (Spende, Kampagne gestartet, Fortschritt, Kampagne beendet) · Ab Betrag | `{user}` `{kind}` `{amount}` `{target}` `{currency}` |
| **Shield Mode** | Wann (Alle, An, Aus) | `{kind}` |
| **Whisper** | Nachricht (leer = alle) · Ort der Nachricht (Irgendwo in der Nachricht, Am Anfang der Nachricht, Am Ende der Nachricht, Exakte Nachricht) | `{user}` `{message}` |
| **Ankündigung** | Nachricht (leer = alle) · Ort der Nachricht (Irgendwo in der Nachricht, Am Anfang der Nachricht, Am Ende der Nachricht, Exakte Nachricht) | `{user}` `{message}` `{color}` |
| **Automatische Belohnung** | Belohnung (Alle, Nachricht hervorheben, Sub-Modus umgehen, Zufälliges Emote, Emote auswählen, Emote verändern, Nachrichten-Effekt, Riesiges Emote, Feier-Effekt) | `{user}` `{kind}` `{cost}` `{message}` |
| **Power-ups** | Art (Alle, Nachrichten-Effekt, Riesiges Emote, Feier-Effekt) · Ab Bits · Bis Bits (leer = egal) | `{user}` `{kind}` `{amount}` `{message}` |
| **Combo** | Ab Bits · Bis Bits (leer = egal) | `{user}` `{amount}` |
| **Watch Streak** | Ab Streams in Folge · Bis Streams (leer = egal) | `{user}` `{amount}` `{message}` |
| **Shoutout gegeben** |  | `{user}` `{amount}` |
| **Moderation** | Aktion | `{user}` `{kind}` `{target}` `{message}` |
| **Guest Star** | Wann (Alle, Gast ist live, Gast entfernt, Gast geändert, Sitzung gestartet, Sitzung beendet, Einstellungen geändert) | `{user}` `{kind}` |
| **EventSub-Status geändert** | Wann (Alle, Verbunden, Getrennt) | `{kind}` |
| **Eigenes EventSub-Abo** | Ereignis-Typ · Version | `{type}` `{data}` `{user}` |

## System & Eingaben

| Trigger | Einstellungen | Variablen im Button |
|---|---|---|
| **Tastenkürzel** | Tastenkürzel (z. B. Strg+Umschalt+F1) | `{combo}` |
| **MIDI** | Gerät (leer = alle) · Art (Note an, Note aus, Regler (CC), Programmwechsel, Alle) · Kanal 1–16 (leer = alle) · Note / Regler-Nr. (leer = alle) | `{device}` `{kind}` `{channel}` `{number}` `{value}` |
| **Gamepad** | Taste · Wann (Gedrückt, Losgelassen, Alle) · Spieler (Alle, 1, 2, 3, 4) | `{taste}` `{spieler}` `{kind}` `{controller}` |
| **Webhook** | Name (Adresse endet auf /hook/Name, * = beliebig) | `{name}` `{method}` `{body}` `{query}` |
| **Programm gestartet / beendet** | Programm (z. B. GTA5.exe) · Wann (Gestartet, Beendet, Alle) | `{process}` `{kind}` |
| **Datei / Ordner geändert** | Datei oder Ordner · Wann (Geändert, Neu, Gelöscht, Alle) | `{file}` `{path}` `{kind}` |
| **Zwischenablage geändert** |  | `{text}` |

## Steam

| Trigger | Einstellungen | Variablen im Button |
|---|---|---|
| **Erfolg freigeschaltet** | Spiel (Name oder Nummer, leer = alle) · Erfolg (genauer Name, leer = alle) · Nur seltene: höchstens % der Spieler (leer = alle) | `{achievement}` `{description}` `{game}` `{rarity}` `{icon}` `{unlocked}` `{total}` `{appid}` |
| **Alle Erfolge geschafft** | Spiel (Name oder Nummer, leer = alle) | `{game}` `{total}` `{appid}` |
| **Spiel gestartet / beendet** | Wann (Gestartet, Beendet, Alle) · Spiel (Name oder Nummer, leer = alle) | `{game}` `{kind}` `{minutes}` `{appid}` |

## Wave Link

| Trigger | Einstellungen | Variablen im Button |
|---|---|---|
| **Verbunden / getrennt** | Wann (Verbunden, Getrennt, Alle) | `{kind}` `{version}` |
| **Kanal stumm / laut** | Kanal (leer = jeder) · Mix (leer = jeder) · Wann (Stumm, Laut, Alle) | `{channel}` `{mix}` `{muted}` `{kind}` |
| **Kanal-Lautstärke geändert** | Kanal (leer = jeder) · Mix (leer = jeder) | `{channel}` `{mix}` `{volume}` |
| **Mix stumm / laut** | Mix (leer = jeder) · Wann (Stumm, Laut, Alle) | `{mix}` `{muted}` `{kind}` |
| **Mix-Lautstärke geändert** | Mix (leer = jeder) | `{mix}` `{volume}` |
| **Effekt an / aus** | Kanal (leer = jeder) · Wann (An, Aus, Alle) | `{channel}` `{effect}` `{enabled}` `{kind}` |
| **Ausgabe gewechselt** |  | `{output}` |

## Elgato Stream Deck

| Trigger | Einstellungen | Variablen im Button |
|---|---|---|
| **Taste gedrückt** | Name der Taste (wie im Stream-Deck-Plugin, * = jede) · Wann (Gedrückt, Losgelassen, Alle) | `{key}` `{kind}` |
| **Drehregler** | Name des Reglers (wie im Stream-Deck-Plugin) · Aktion (Alle, Drücken, Nach links, Nach rechts) |  |
