# bl0kz – Anleitung

Hier steht, wie bl0kz funktioniert, in einfachen Worten. Zum Nachschlagen gibt es zwei Listen, die immer zum aktuellen Stand der App passen:

- **[Alle Blöcke](bloecke.md)** – was ein Button tun kann
- **[Alle Trigger](trigger.md)** – was einen Button automatisch startet

Neuigkeiten je Version stehen im [Changelog](../CHANGELOG.md).

## Inhalt

1. [Erste Schritte](#1-erste-schritte)
2. [Decks und Buttons](#2-decks-und-buttons)
3. [Der Block-Editor](#3-der-block-editor)
4. [Variablen](#4-variablen)
5. [Chat-Commands](#5-chat-commands)
6. [Gamepad](#6-gamepad)
7. [Handy, OBS-Dock und zweiter PC](#7-handy-obs-dock-und-zweiter-pc)
8. [Umstieg von SAMMI](#8-umstieg-von-sammi)
9. [Sicherungen und Updates](#9-sicherungen-und-updates)
10. [Errungenschaften](#10-errungenschaften)
11. [Wenn etwas nicht klappt](#11-wenn-etwas-nicht-klappt)

## 1. Erste Schritte

1. **OBS verbinden:** In OBS unter *Werkzeuge › WebSocket-Servereinstellungen* den Server einschalten. In bl0kz unter **Einstellungen › OBS verbinden** Adresse, Port und Passwort eintragen. Mehrere OBS gleichzeitig sind möglich. Szenen und Quellen lädt bl0kz von selbst, egal welches Programm du zuerst startest.
2. **Twitch verbinden:** Unter **Einstellungen › Profil & Twitch Account** dein Profil öffnen und anmelden. Für Chat-Nachrichten kannst du zusätzlich einen eigenen Bot-Account verbinden.
3. **Ersten Button bauen:** Im Deck auf ein leeres Feld klicken, dann den Button doppelklicken und Blöcke hinzufügen.

**Sprache:** bl0kz gibt es auf Deutsch und Englisch. Umstellen unter **Einstellungen › Allgemeines › Sprache**, das wirkt sofort. Namen der Blöcke sind immer englisch. Deine eigenen Namen und Texte, der Chat und das, was bl0kz in Chat oder Discord schreibt, werden nicht übersetzt.

## 2. Decks und Buttons

Ein **Deck** ist eine Seite mit Buttons. Ein **Button** führt eine Liste von Blöcken aus.

| Was du willst | So geht es |
|---|---|
| Ablauf bearbeiten | Doppelklick auf den Button |
| Menü öffnen | Rechtsklick auf den Button oder auf ⋮ |
| Verschieben oder tauschen | Button mit der Maus ziehen |
| Größe ändern | Button lange drücken, dann an den Rändern ziehen |
| An- oder ausschalten | Punkt oben links am Button |

Über der Deckliste sitzen vier Symbole:

- **Auge:** blendet deaktivierte Decks aus. Die Suche findet sie trotzdem.
- **Häkchen:** mehrere Decks und Gruppen markieren und zusammen löschen.
- **Striche:** kleine oder große Liste.
- **Plus:** neues Deck, neue Gruppe, Import.

**Werte im Button-Namen:** Im Namen eines Buttons kannst du Variablen benutzen. `Tode: {tode}` zeigt zum Beispiel „Tode: 12“ und ändert sich sofort mit. Das geht auch im Popout, im Remote-Deck und auf dem Stream Deck. Hat die Variable noch keinen Wert, steht dort ein Strich.

## 3. Der Block-Editor

Blöcke laufen von oben nach unten. Links ist die Bibliothek mit Suche und Favoriten.

- **Delay** ist die Wartezeit vor einem Block in Millisekunden (1000 = 1 Sekunde).
- **If Statement**, **Switch**, Schleifen und Gruppen enthalten andere Blöcke. Du ziehst sie einfach hinein.
- In Bedingungen bedeuten `true` und `1` dasselbe, `false` und `0` auch.
- **Testen** startet den Button sofort, **Variablen** zeigt daneben alle Werte.
- **Zwischendurch woanders nachsehen:** Die Leiste links bleibt sichtbar. Geh ruhig zu Commands oder in die Einstellungen, ein Klick auf **Decks** bringt dich genau an dieselbe Stelle im Button zurück. Ein gelber Punkt am Symbol zeigt, dass noch ein Button offen ist. Ins Deck kommst du mit **Zurück**.
- **Absturz oder Stromausfall:** bl0kz speichert jeden Schritt zwischen. War ein Button noch nicht gespeichert, fragt bl0kz beim nächsten Start, ob du die Änderungen wiederherstellen willst. Bis dahin gilt der zuletzt gespeicherte Stand.

Unter **Optionen** stellst du unter anderem ein:

| Option | Wirkung |
|---|---|
| Button-ID | Name, über den andere Buttons und Commands diesen Button ansprechen |
| Gruppen-ID | Fasst Buttons zusammen, zum Beispiel zum gemeinsamen Stoppen |
| Warteschlange | Der Button läuft nie gleichzeitig mit sich selbst, sondern nacheinander |
| Button overlap erlauben | Mehrere Durchläufe dürfen gleichzeitig laufen |
| Permanente Variablen | Werte bleiben auch nach einem Neustart |
| Wie in SAMMI | Der Button merkt sich seine Variablen zwischen den Läufen |

## 4. Variablen

Eine Variable merkt sich einen Wert. Benutzt wird sie in geschweiften Klammern.

| Schreibweise | Bedeutung |
|---|---|
| `{name}` | Variable in diesem Button |
| `{ButtonID.name}` | Variable eines anderen Buttons, mit dem Wert vom letzten Start. Auch Werte vom Trigger, z. B. `{BitsButton.user}` |
| `{global.name}` | Globale Variable, überall gleich |
| `{uhrzeit}`, `{datum}`, `{time}` | Aktuelle Zeit |
| `{global.obs…}` | Werte aus OBS, Liste unter **Globale Variablen › OBS** |

Die Schreibweise aus SAMMI (`/$name$/`) funktioniert ebenfalls.

**Objekte und Listen:** Manche Variablen enthalten viele Werte auf einmal, zum Beispiel „Get Channel Info“ mit dem Ergebnis „Objekt (wie SAMMI)“. In den Variablen-Fenstern steht dort „Objekt“ oder „Liste“ mit der Anzahl. Klick darauf klappt sie auf. Klickst du auf einen Eintrag, ist die passende Variable kopiert, zum Beispiel `{kanal.title}` oder `{liste[0].name}`.

**Ansehen und ändern:** Oben rechts auf **Globale Variablen** klicken. Unter **Eigene Variablen** stehen die Werte aller Buttons.

- **Stift:** Wert von Hand ändern. Enter speichert, Esc bricht ab.
- **Null:** setzt Zahlen auf 0, Schalter auf `false` und leert Texte.

**Standardvariablen:** Rechtsklick auf einen Button › **Standardvariablen bearbeiten**. Dort legst du fest, welche Variablen es von Anfang an gibt:

```json
{
  "tode": 0,
  "aktiv": false,
  "name": "Kevin"
}
```

- **JSON überprüfen** sagt dir, ob alles richtig geschrieben ist, und nennt sonst die Zeile mit dem Fehler.
- **Standardvariablen neu initialisieren** speichert und setzt alle diese Werte auf ihren Anfang zurück.

### Beispiel: Todeszähler

1. Neuer Button, Name: `Tode: {tode}`
2. Rechtsklick › **Standardvariablen bearbeiten** › `{ "tode": 0 }` › **Speichern**
3. In den **Optionen** „Wie in SAMMI“ und „Permanente Variablen“ einschalten
4. Block **Local Variable** hinzufügen: Name `tode`, Operator `+=`, Wert `1`

Jeder Druck zählt eins hoch. Mit der Button-ID `tode1` schreibt ein Command den Stand in den Chat: `Schon {tode1.tode} Tode heute.`

## 5. Chat-Commands

Commands antworten im Chat, zum Beispiel auf `!discord`. Du stellst ein, wer sie benutzen darf, wie lang die Pause dazwischen ist und wo der Text in der Nachricht stehen muss.

**Einstellungen öffnen:** Klick auf den Command. Noch ein Klick oben darauf schließt sie wieder. Den Namen änderst du direkt vorne in der Zeile.

**Anders auslösen als mit dem Chat-Wort:** Unter „Trigger“ stehen dieselben Trigger wie bei den Buttons, auch die aus Extensions, zum Beispiel Follow, Raid, Timer oder ein Tastenkürzel. Sobald ein Trigger drin ist, startet der Command nur noch damit.

**Command aus einem Button starten:** Nimm den Block „Run Command“ und wähle Gruppe und Command. Die Antwort geht in eine Variable, in den Chat oder beides. Darunter siehst du, was im Command steht. Änderst du dort den Text und klickst auf „Im Command speichern“, gilt das überall, auch wenn jemand den Command im Chat schreibt. Variablen, die bl0kz gerade nicht kennt, werden darunter angezeigt (zum Beispiel bei einem Tippfehler). Der Block führt den Command auch aus, wenn er im Chat ausgeschaltet ist, und zählt nicht für `{count}`.

In der Antwort funktionieren alle Variablen aus Kapitel 4, dazu:

| Variable | Bedeutung |
|---|---|
| `{user}` | Wer den Command geschrieben hat |
| `{target}` | Der erwähnte Name, sonst der Schreiber |
| `{args}` | Alles, was hinter dem Command steht |
| `{count}`, `{usercount}` | Wie oft der Command benutzt wurde, insgesamt und von dieser Person |
| `{channel}`, `{stream.title}`, `{stream.game}`, `{stream.uptime}`, `{stream.viewers}` | Infos zum Stream |
| `{user.followage}`, `{target.game}` | Follow-Dauer, zuletzt gespieltes Spiel |

Gibt es eine Variable gar nicht, bleibt sie so im Text stehen, und im Event Log steht ein Hinweis.

## 6. Gamepad

Zeigt deinen Controller live in OBS, in 3D oder 2D. Lege auf der Seite **Gamepad** ein Gamepad an und füge den Link in OBS als Browserquelle ein.

| Block | Was er macht |
|---|---|
| Gamepad: Show/Hide | Ein- oder ausblenden |
| Gamepad: Move to Position | Dreht den Controller an eine gespeicherte Position. Mit **Drehrichtung** bestimmst du, ob er links, rechts, hoch oder runter herum dreht |
| Gamepad: Change Controller | Zeigt einen anderen Controller, eine Vorlage oder das Aussehen eines anderen Gamepads. Tasten und Eingabe bleiben gleich |
| Gamepad: Switch in Browser Source | Zeigt in einer Browserquelle ein ganz anderes Gamepad, mit dessen Tasten und Eingabe. Es kommt immer so, wie es in bl0kz eingestellt ist: Was du mit „Change Controller“ geändert hast, verfällt |

![Animierter Wechsel zwischen drei Controllern](bilder/gamepad-wechsel.gif)

Beim Wechseln lädt die Browserquelle nicht neu. Diese Animationen gibt es: Überblenden, Drehen, Scan, Wischen, Partikel, Auflösen, Lichtblitz, Glitch, Zoom und Hart (ohne Animation).

Mit dem Trigger **Gamepad** startet eine Taste am Controller einen Button.

## 7. Handy, OBS-Dock und zweiter PC

- **Popout:** Das Symbol oben rechts im Deck öffnet es als eigenes Fenster.
- **Handy, Tablet oder OBS-Dock:** Den Link unter **Einstellungen › Decks & Docks** im Browser öffnen oder in OBS als benutzerdefiniertes Dock eintragen. Das Gerät muss im selben Heimnetz sein.
- **Zweiter PC:** Läuft dort auch bl0kz, verbindest du beide unter **Einstellungen › Netzwerk**. Danach kannst du Decks des anderen PCs benutzen, Ton übertragen (**Sound Link**) und das Gamepad weitergeben.

### Ton auf eigene Kanäle legen (z. B. Wave Link)

- **Sounds aus Buttons:** unter **Einstellungen › Audio › Ausgabegerät** den Kanal wählen. Im Block **Play Sound** geht auch ein anderes Gerät nur für diesen Sound. Die **Lautstärke** stellst du dort mit dem Regler ein. Sie gilt, wenn das Feld im Block leer ist.
- **Extensions, z. B. ElevenLabs:** in den Einstellungen der Extension unter **Ton**. Im Block wählst du bei **Ausgabe**:
  - **Extension-Einstellung:** das Gerät aus den Einstellungen der Extension.
  - **Audiogerät:** ein bestimmtes Gerät nur für diesen Block.
  - **OBS-Medienquelle:** spielt über eine Medienquelle, die du auswählst.
  - **OBS-Browserquelle:** spielt über die Quelle „bl0kz Ton“. Die legst du in den Einstellungen der Extension mit **In OBS anlegen** an. Der Ton ist dann im Stream. Selbst hörst du ihn nur mit Audiomonitoring in OBS.
- **Sound Link:** Beim Empfangen hat jeder Block ein eigenes **Ausgabegerät**. Er erscheint außerdem als eigene App „Sound Link - Blockname“ in der Lautstärkemischung von Windows und in Wave Link, sobald er läuft.
- **Virenschutz:** Meldet Windows Defender einen Block, steht das am Block. bl0kz selbst läuft weiter. Fehlt das Hilfsprogramm ganz, installiere bl0kz einmal neu.
- Mit **Testton** prüfst du die Auswahl. Das **Event Log** zeigt, auf welchem Gerät der Ton wirklich läuft.

### Discord

Discord ist fest eingebaut und schreibt über Webhooks in deine Kanäle. Einen Bot brauchst du nicht. Hattest du vorher die Extension installiert, bleiben deine Webhooks und Einstellungen erhalten.

1. In Discord: Zahnrad am Kanal › **Integrationen › Webhooks › Neuer Webhook › Webhook-URL kopieren**.
2. In bl0kz unter **Einstellungen › Discord** auf **Webhook eintragen** klicken, Adresse eintippen und **Hinzufügen** wählen. Den Namen kannst du leer lassen, dann gilt der aus Discord. Ein Webhook schreibt immer in genau einen Kanal: Leg für jeden Kanal einen eigenen an, zum Beispiel für Live-Nachricht, Clips und Streamplan.

**Aus- und einschalten:** Der Punkt links an der Karte schaltet einen Webhook aus. Dann wird darüber nichts Neues gesendet: Blöcke werden übersprungen und der Button läuft weiter, Live-Nachricht, Clips und Streamplan pausieren. Eine schon laufende Live-Nachricht wird am Ende des Streams noch abgeschlossen. Ein Klick auf die Karte öffnet Umbenennen und Entfernen.

**Name und Profilbild:** Der Name ist in bl0kz und Discord derselbe. Änderst du ihn in bl0kz, heißt der Webhook auch in Discord so. Änderst du ihn in Discord (Zahnrad am Kanal › Integrationen › Webhooks), übernimmt bl0kz ihn beim Start, alle 30 Minuten und wenn du die Discord-Einstellungen öffnest. Deine Blöcke ziehen von selbst mit. Haben zwei Webhooks denselben Namen, bekommt einer in bl0kz eine Nummer. Heißt ein Webhook in Discord noch „Captain Hook“ oder „Spidey Bot“ (diese Namen vergibt Discord selbst) und hatte in bl0kz schon einen eigenen Namen, bleibt dein Name in bl0kz stehen, bis du ihn dort speicherst. Das Bild stellst du in Discord ein. Du kannst einen Webhook für alles nehmen oder für jede Sache einen eigenen anlegen.

Die Webhook-Adresse ist wie ein Passwort. Sie bleibt auf deinem PC und kommt nie in Exporte.

**Live-Nachricht:** Einschalten, dann klappen darunter alle Bereiche dazu auf: Kanal und Ping, Text und Farbe, Inhalt der Karte, Aktualisieren, Nach dem Stream, Vorschau und Probe. Ein Klick öffnet einen Bereich. In der Vorschau zeigen zwei Reiter die Nachricht während des Streams (**Live**) und danach (**War live**). Mit **Probe senden** testest du sie in Discord. Die Nachricht kommt, sobald du live gehst, und hält sich aktuell. Nach dem Stream zeigt sie, dass du live warst. Löschst du sie in Discord, kommt sie bis zum nächsten Stream nicht wieder.

**Blöcke:** Texte, Karten mit Vorschau, Umfragen, Dateien, OBS-Screenshots und Clips senden. Mit **Edit Message** und **Delete Message** änderst oder löschst du eine gesendete Nachricht. Ohne Nachrichten-ID ist immer die letzte Nachricht dieses Webhooks gemeint. Angepingt wird nur, was du bei **Anpingen** wählst, nie ein „@everyone“ aus dem Chat.

**Streamplan posten:** Im Streamplan unten auf **Auf Discord posten** klicken, oder im Streamplan Designer auf den gleichen Knopf.

- Such den Webhook für den Streamplan aus. Mit **Neu** trägst du dort gleich einen ein. bl0kz merkt sich diese Auswahl getrennt von Live-Nachricht und Clips.
- **Was wird gepostet:** Bild und Termine, nur das Bild oder nur die Termine. Die Uhrzeiten der Termine zeigt Discord jedem in seiner Ortszeit.
- **Hintergrund:** Video, Bild oder ohne. „Ohne“ ist durchsichtig und zugeschnitten: Es bleiben nur Überschrift, Banner, eigene Bilder und Texte.
- **Maße:** 9:16, 4:5, 1:1 oder deine eigenen Maße. Wählbar ist, was du im Designer schon eingerichtet hast, jedes Maß behält seine eigene Anordnung.
- Das Aussehen kommt aus dem Designer, dort ausgeblendete Tage fehlen auch in den Terminen.
- Das Video wird in Echtzeit aufgenommen. Es wird so weit verkleinert, dass Discord es annimmt, deshalb sind kurze Videos schärfer.
- Hat sich der Plan geändert, ändert **Beitrag aktualisieren** den Beitrag dieser Woche, statt einen neuen zu schicken.

**Automatisch posten:** Im selben Fenster ganz unten einschalten. Du stellst Wochentag, Uhrzeit und die Woche ein (diese oder die nächste). Es gelten die Einstellungen darüber und dein gespeichertes Design.

- bl0kz muss dafür laufen. Lief es nicht, holt es den Post bis zu 24 Stunden später nach, wenn das Häkchen gesetzt ist.
- Vorher holt bl0kz den Plan frisch von Twitch. Ist die Woche leer oder hast du Urlaub eingetragen, wird nichts gepostet.
- Gibt es für die Woche schon einen Beitrag, wird er aktualisiert.
- Klappt es nicht, versucht bl0kz es alle 5 Minuten noch einmal, höchstens viermal. Ergebnisse stehen im Event Log unter Discord.
- Ist bl0kz beim Posten minimiert, lässt sich kein Video aufnehmen. Dann kommt das Bild. Solange der Designer offen ist, wartet bl0kz.

**Text formatieren:** `**fett**`, `*kursiv*`, `# Überschrift`, `[Text](https://…)` und mehr. Im Block zeigt das Häkchen **Hilfe zum Formatieren** alle Beispiele, dieselbe Liste steht unten in den Einstellungen der Extension. Die ganze Anleitung gibt es [bei Discord](https://support.discord.com/hc/de/articles/210298617-Markdown-Text-101-Chat-Formatierung-Fett-Kursiv-Unterstrichen).

## 8. Umstieg von SAMMI

Über **Plus › Deck oder Paket importieren › SAMMI Import** holst du deine Decks. bl0kz übersetzt die Befehle in passende Blöcke. Was es noch nicht gibt, kommt als ausgeschalteter Platzhalter in den Button und steht im Event Log. Es verschwindet also nichts unbemerkt.

Einzelne Buttons gehen auch: Auf ein leeres Feld klicken und den kopierten SAMMI-Button als JSON einfügen.

## 9. Sicherungen und Updates

- **Einstellungen › Backups:** Sicherungen anlegen und zurückholen.
- **Fenster:** bl0kz merkt sich Ort, Größe und ob es maximiert war. Ist der Bildschirm nicht mehr da, erscheint es mittig auf dem Hauptbildschirm.
- **Einstellungen › Allgemeines › Im Infobereich starten:** bl0kz startet unsichtbar im Hintergrund. Es liegt dann nur als Symbol neben der Uhr (unter Windows manchmal hinter dem kleinen Pfeil). Ein Klick darauf oder ein zweiter Doppelklick auf bl0kz öffnet das Fenster. Nach einem Update zeigt es sich einmal von selbst.
- **Einstellungen › Allgemeines › Labor-Modus:** Zum Ausprobieren. Alles funktioniert normal, aber Buttons, Commands, Kanalpunkte-Belohnungen und Sounds zählen nicht in die Statistik und nicht für Errungenschaften, auch wenn sie aus dem Chat kommen. Follower, Subs, Raids und Bits zählen weiter, weil sie echt sind. Am schnellsten schaltest du ihn oben in der Leiste mit „Labor-Modus“ an und aus; ist er an, brodelt dort ein Reagenzglas. Der Schalter ist auch im Fenster „Test-Trigger“. Testläufe („Testen“, „Test-Trigger“) zählen nie, auch ohne diesen Schalter.
- **Einstellungen › Steam:** Erfolge aus Steam lösen Buttons und Commands aus. Gib dazu einem Button den Trigger **Steam › Erfolg freigeschaltet**. Es gibt zwei Wege:
  - **Steam-Ordner überwachen:** Spielst du auf dem PC, auf dem bl0kz läuft, musst du nichts einstellen. Erfolge kommen sofort an. Willst du auch Spiele sehen, die nie auf diesem PC waren, trag darunter bei **Alle deine Spiele laden** zusätzlich deinen Steam-Schlüssel und den Link zu deinem Profil ein. Neue Erfolge meldet trotzdem weiter der Ordner.
  - **Per Steam-ID:** Läuft auf dem Spiele-PC kein bl0kz, holst du dir bei Steam einen kostenlosen Schlüssel und fügst ihn und den Link zu deinem Profil ein. In Steam müssen dafür die „Spieldetails“ auf Öffentlich stehen, und du darfst nicht als „Offline“ oder „Unsichtbar“ angemeldet sein. Steam gibt neue Erfolge hier oft erst viel später heraus, das kann bl0kz nicht beschleunigen.
  - In den Blöcken kannst du `achievement` (Name), `description`, `game`, `rarity` (wie viel Prozent der Spieler ihn haben), `icon` (Adresse vom Bild), `unlocked` und `total` benutzen.
- **Twitch-Befehle mit /:** Schreib sie einfach an den Anfang der Nachricht, im Block „Send Chat Message“ oder in der Antwort eines Commands, zum Beispiel `/announce Gleich geht es los`. Es gehen: `/announce` (auch `/announceblue`, `green`, `orange`, `purple`), `/me`, `/shoutout`, `/raid`, `/unraid`, `/pin`, `/unpin`, `/marker`, `/commercial`, `/w`, `/color`, `/ban`, `/unban`, `/timeout`, `/warn`, `/clear`, `/delete`, `/mod`, `/unmod`, `/vip`, `/unvip`, `/block`, `/unblock`, `/monitor`, `/restrict`, `/slow`, `/followers`, `/subscribers`, `/emoteonly`, `/uniquechat` und `/shield` (zum Ausschalten mit `off` am Ende). Der Befehl muss im Feld selbst stehen. Kommt er aus einer Variable, führt bl0kz ihn nicht aus, sonst könnten Zuschauer Befehle einschleusen.
- **Linke Leiste ein- und ausklappen:** Mit den zwei Pfeilen ganz unten links blendest du die Namen neben den Symbolen aus oder wieder ein. Ist das Fenster schmal, klappt die Leiste von selbst zu.
- **Größe der Symbole links:** Unter **Einstellungen › Aussehen › Größe und Form** stellst du ein, wie groß die Symbole in der linken Leiste sind (80 bis 150 %). Der Rest des Programms bleibt dabei gleich.
- **Steam (Medaille in der linken Leiste):** Unter **Spiele** siehst du deine Spiele mit allen Erfolgen. Die Liste kannst du durchsuchen, filtern (zum Beispiel **Fast fertig**) und sortieren. Versteckte Erfolge sind unscharf, ein Klick deckt sie auf. Unter **OBS Overlays › Achievement Tracker** legst du mit dem Plus so viele Overlays an, wie du willst. Ein Klick auf eine Kachel öffnet die Gestaltung: Am schnellsten geht es mit einer **Vorlage**, danach änderst du Form, Hintergrund, Cover, Schrift und Animation. Leg in OBS eine einzige Browserquelle an, so groß wie dein Bild, und wähle sie oben auf der Seite aus, den Rest trägt bl0kz ein. Oder nimm **Link für OBS kopieren**, der Link bleibt immer gleich. Der Punkt auf der Kachel schaltet ein Overlay ein oder aus. Unter **Spiel** bestimmst du, ob es für alle Spiele gilt oder nur für bestimmte: Das für ein bestimmtes Spiel ersetzt das allgemeine, solange du es spielst. Steht das Cover **Über der Form**, schiebst du es in der Vorschau mit der Maus. Mit **Vorspielen** siehst du die Animation. Ausblenden kannst du die Seite unter **Einstellungen › Steam**.
- **Steam-Bilder speichern:** Unter **Einstellungen › Steam › Bilder** schaltest du ein, dass Cover und Erfolgsbilder auf deinem PC bleiben (Ordner `Daten/Steam-Bilder`, darin je Spiel ein Ordner mit der Steam-Nummer, zum Beispiel `440/cover.jpg` und `440/erfolge`). Mit **Laden** holst du alle Cover auf einmal, mit **Löschen** machst du wieder Platz.
- **Steam › Achievement Goals:** Setz dir Ziele für den Stream. Öffne unter **Spiele** ein Spiel und klick bei einem Erfolg auf die Zielscheibe. Unter **OBS Overlays › Achievement Goals** legst du mit dem Plus das Overlay dafür an, es übernimmt das Aussehen deiner Erfolge. Im Reiter **Goals** siehst du alle Ziele je Spiel. Das laufende Spiel steht immer vorn, die anderen Spiele und alle Ziele ziehst du mit der Maus an ihren Platz. Ein Klick macht ein Ziel zum aktiven. Rechts bestimmst du dort, mit welcher Taste oder welchen Controller-Tasten du zum nächsten oder vorigen Ziel schaltest. Beim Controller nimmst du am besten zwei Tasten zusammen, zum Beispiel Select und Steuerkreuz rechts. Versteckte Erfolge heißen im Stream nur „Versteckter Erfolg“, bis du sie hast.
- **Steam-Overlay mit Kontur, Glow und Schatten:** Jeder der drei Bereiche hat Deckkraft, Farbe und **Versatz**. Für einen harten Schatten lässt du die Weichheit auf 0 und stellst nur den Versatz ein. Bei der Kontur rückt **Abstand** die Linie nach innen oder außen.
- **Erfolge vom Gaming-PC auf dem Streaming-PC anzeigen:** Auf dem Streaming-PC muss Steam dafür nicht installiert sein. bl0kz auf dem Gaming-PC liest dort Steam und schickt Erfolge, laufendes Spiel und Spieleliste sofort über dein Heimnetz.
  1. **Auf beiden PCs:** Starte bl0kz, schalte unter **Einstellungen › Netzwerk** „Mit anderen bl0kz verbinden“ ein und gib denselben Code ein.
  2. **Auf dem Gaming-PC:** Mehr musst du dort nicht einstellen. Steam und bl0kz müssen nur laufen.
  3. **Auf dem Streaming-PC:** Wähle unter **Einstellungen › Steam** bei „Woher kommen die Erfolge?“ **Netzwerk – Name des Gaming-PCs**. Buttons, Commands und Overlays richtest du auf dem Streaming-PC ein.

  Willst du Steam auf einem PC nicht weitergeben, schalte dort „Steam an andere PCs weitergeben“ aus.
- **Mehrere Steam-Spiele offen:** Das Overlay zeigt das Spiel, dessen Fenster gerade vorn ist. Wechselst du zu OBS oder zum Browser, bleibt es beim letzten Spiel. Bekommst du in einem anderen offenen Spiel einen Erfolg, stellt sich das Overlay darauf um.
- **Alle als Ziel:** Öffne ein Spiel. Neben „Noch offen“ setzt der Haken „Alle als Ziel“ alle offenen Erfolge auf einmal als Ziel. Nimmst du ihn weg, sind sie wieder raus.
- **Sounds der Steam-Overlays:** Öffne unter **Steam › OBS Overlays** ein Overlay und klappe „Sounds“ auf. Beim Tracker gibt es einen für „Neuer Erfolg“ und einen für 100 %, bei den Goals einen für „Ziel geschafft“ und einen für alle Ziele. Du kannst einen mitgelieferten oder eine eigene Datei (mp3, wav, ogg, flac) wählen. Passt mehreres zugleich, läuft nur der wichtigste: 100 %, dann Ziel, dann Erfolg. Der Ton kommt aus der Browserquelle in OBS, auf Wunsch auch direkt aus bl0kz.
  - **Nichts zu hören?** Klick auf „Sound in OBS testen“ und dann auf „Nein“. bl0kz kann OBS für dich einstellen. Von Hand: Doppelklick auf die Browserquelle und „Audio über OBS steuern“ anhaken, dann erscheint sie im Mixer. Damit du sie selbst hörst, in den erweiterten Audioeigenschaften bei Audiomonitoring „Monitoring aktiviert“ wählen.
  - **Alles vorspielen** zeigt in OBS alle eingeschalteten Overlays zusammen, wie bei einem Erfolg, der auch ein Ziel ist.
- **Steam-Spiel öffnen:** Links stehen alle Spiele, auch die ohne Erfolge, in einer Leiste wie bei den Decks: suchen, filtern, sortieren und mit dem Knopf mit den vier Strichen zwischen großer und kompakter Liste wechseln. Ein Klick zeigt das Spiel rechts. Oben siehst du Banner, Spielzeit und deinen Fortschritt. **Spielen** startet das Spiel über Steam, ist es nicht installiert, steht dort **Installieren**. Kommen deine Erfolge von einem anderen PC im bl0kz-Netzwerk, startet es dort. **Freigeschaltet** und **Noch offen** klappst du mit einem Klick auf den Namen zu, rechts daneben sortierst du.
- **Leuchten bei seltenen Erfolgen:** Erfolge, die weniger als 10 % der Spieler haben, leuchten in der Liste. Mit dem farbigen Punkt neben **Freigeschaltet** änderst du die Farbe oder schaltest es aus. In der Gestaltung eines Overlays bestimmst du unter **Leuchten bei seltenen Erfolgen**, wann es leuchtet, ab welcher Seltenheit, in welchen Farben, wie groß und wie schnell.
- **Steam-Overlay ausrichten:** Unter **Ausrichtung** wählst du einen von neun Plätzen und stellst Größe und Abstand zum Rand ein. Die Browserquelle in OBS sollte dafür so groß sein wie dein Bild, zum Beispiel 1920 × 1080. Haben Tracker und Goals verschiedene Plätze, siehst du beide gleichzeitig. Am selben Platz wechseln sie sich ab. Mit **Quelle ausfüllen** ist das Overlay wieder so groß wie die ganze Quelle.
- **Steam-Overlay kopieren:** Mit dem Doppelblatt-Symbol oben neben dem Schließen duplizierst du das ganze Overlay.
- **Steam-Overlays per Chat einblenden:** In der Gestaltung unter **Einblenden per Chat oder Taste** gibst du einen Command ein, zum Beispiel `!ziele`, und wählst, wer ihn benutzen darf.
- **Eigene Steam-Anzeigen bauen:** Der Block **Steam: Get Game Info** speichert ein Spiel in einer Variable, zum Beispiel in `spiel`. Dann gibt es:
  - Spiel: `{spiel.gameid}`, `{spiel.name}`, `{spiel.cover}` (Hochformat), `{spiel.header}` (Querformat), `{spiel.hours}`, `{spiel.lastplayed}`, `{spiel.running}`
  - Fortschritt: `{spiel.unlocked}`, `{spiel.total}`, `{spiel.open}`, `{spiel.percent}`
  - Letzter Erfolg: `{spiel.last.name}`, `{spiel.last.description}`, `{spiel.last.icon}`, `{spiel.last.date}`, `{spiel.last.rarity}`
  - Alle Erfolge: `{spiel.achievements[0].name}` ist der neueste, `[1]` der davor und so weiter. Die offenen kommen danach. `done` sagt, ob du ihn hast. Zählt ein Erfolg mit, stehen in `progress` und `max` zum Beispiel 37 und 100 (nur über den Steam-Ordner).
  - Der Block **Steam: Get All Achievements** speichert alles auf einmal: `{erfolge.count}` Spiele, `{erfolge.unlocked}` Erfolge, `{erfolge.latest[0].name}` ist der allerneueste, `{erfolge.games[0].name}` das zuletzt gespielte Spiel mit seinen `achievements`.
- **Einstellungen › Twitch:** Deine Kanalpunkte-Belohnungen, sichtbar sobald Twitch verbunden ist. Anlegen, bearbeiten und löschen geht hier, bei Belohnungen von der Twitch-Seite nur ansehen und kopieren. **Bild auswählen** macht aus einem Bild die drei Größen für Twitch, legt sie in `Exporte/Belohnungsbilder` und öffnet die Twitch-Seite. Dort lädst du sie hoch, denn Twitch lässt Programme das nicht selbst machen.
- **Einstellungen › Importe:** Hier stehen alle Importe von Decks, Buttons und OBS ab Version 0.1.264. „Rückgängig machen“ entfernt genau das, was der Import mitgebracht hat, auch wenn du ihn längst abgeschlossen hast.
  - Vorher prüft bl0kz, ob du etwas daran geändert hast. Alles Veränderte wird aufgelistet, mit dem Haken entscheidest du, ob es wegkommt. Bleibt eine Szene, bleiben auch die importierten Quellen darin.
  - Dateien, Schriften und Plugins, die du woanders noch benutzt, bleiben.
  - Für Szenen und Quellen muss OBS verbunden sein, für Plugins muss es geschlossen sein. Was gerade nicht geht, holst du später mit „Rest entfernen“ nach.
  - Hat ein Import das OBS-Programm selbst mitgebracht, bleibt das Programm, wie es ist.
  - Der Hinweis unten nach einem Import kommt so lange wieder, bis du auf „Abschließen“ klickst.
- **Einstellungen › Updates:** Hier wählst du zwischen geprüften Releases und Testbuilds.
- Deine Daten liegen im Ordner `Daten` neben bl0kz. **Schick diesen Ordner niemandem**, darin stehen deine Anmeldungen.

## 10. Errungenschaften

Auf der Startseite gibt es oben zwei Reiter: „Home“ und „Errungenschaften“. Die großen Karten zeigen dein letztes Steam-Spiel, dein Gamepad, den Zustand von OBS, den Content Creator, das Soundboard und Sound Link. Sie erscheinen nur, wenn du den Bereich benutzt, und ein Klick öffnet ihn. Die OBS-Karte liest das neueste Log mit Stream oder Aufnahme: Grün mit Rakete heißt sauber, Orange oder Rot mit Schnecke heißt, es gab Probleme (der Grund steht dabei). Streamst du gerade, zeigt sie die aktuellen Werte. Die Karte „Zuletzt auf Steam gespielt“ zeigt deinen neuesten Erfolg mit Beschreibung, bis zu 9 weitere, Spielzeit, Speicherplatz und deinen Fortschritt. Daneben steht „Steam Achievement Ziele“ mit deinem aktiven Ziel und so vielen weiteren, wie in das Feld passen, jeweils mit Beschreibung und Fortschritt. Je größer das Fenster, desto mehr siehst du. Mit den Punkten unten in beiden Karten wechselst du das Spiel, auch mit den Pfeiltasten: in der Steam-Karte zwischen den letzten 20 gespielten, bei den Zielen zwischen allen Spielen mit Zielen. Kleine Punkte am Rand bedeuten, dass noch mehr kommen. Drückst du etwas am Controller, macht der Controller in der Gamepad-Karte mit, und die Taste fliegt einmal heraus. Hast du mehrere eingerichtet, zeigt die Karte den zuletzt benutzten. Schaltest du unter Einstellungen die Animationen aus, bewegt sich auf Home nichts mehr. Unten auf „Home“ stehen deine fünf meistgenutzten Decks, Buttons, Command-Gruppen und Sounds, das Beliebteste jeweils mit Herz (seit Beginn der Zählung, ohne Testläufe). Ein Klick auf die Zeile öffnet die Statistik, ein Klick auf das Bild das Deck oder die Commands.

 bl0kz sammelt von selbst, was du beim Streamen und in der App schon geschafft hast.

- Viele Errungenschaften haben Stufen: Bronze, Silber, Gold, Platin, Diamant. Die Punkte auf der Karte zeigen sie, fahr mit der Maus darüber für die genauen Ziele.
- „Offen“ zeigt, was noch fehlt, „Abgeschlossen“, was du ganz geschafft hast. Jede Kategorie ist nach Fortschritt sortiert. Mit dem Filter-Symbol rechts sortierst du sie anders (zuletzt geschafft, höchste Stufe, Name).
- Geheime Errungenschaften stehen als „???“ da, bis du sie hast.
- Was bl0kz schon aus der Statistik weiß (Streams, Auslösungen, Raids …), zählt rückwirkend. Chat-Nachrichten, Gamepad-Zeit, Clips, Exporte und Backups zählen ab Version 0.1.262.
- Was du geschafft hast, bleibt, auch wenn du später einen Button oder ein Deck löschst. Jedes Profil sammelt für sich.
- Neue Errungenschaften erscheinen rechts unten auf dem Bildschirm, höchstens drei auf einmal, dann die nächsten. Ab zehn gleichzeitig kommt nur eine gemeinsame Meldung. Ein Klick darauf öffnet die Seite. Ausschalten und testen: Einstellungen › Aussehen.
- Subs, Bits, Hype Trains und Kanalpunkte siehst du nur als Twitch-Affiliate oder -Partner. „Influencer“ kommt mit dem Hochladen von Clips.

## 11. Wenn etwas nicht klappt

**Ruckelt dein Stream oder stimmt etwas mit OBS nicht?** Öffne **OBS Studio › Logs**. bl0kz wertet dort das neueste OBS-Log aus:
- Der Ring zeigt, wie gut OBS lief. Darunter stehen Internet, Encoder und Grafikkarte einzeln.
- Unter „Das solltest du dir ansehen“ steht zu jedem Problem Schritt für Schritt, was du tun kannst. Der erste Schritt hilft meistens am besten.
- Tipps sind Vorschläge, kein Muss. Vieles davon kostet keine Punkte.
- Passt eine Meldung bei dir nicht, klick auf „Ausblenden“. Dann zählt sie nicht mehr mit.

Auf der **Übersicht** siehst du deine OBS-Version, den OBS-Ordner, was in deinem OBS steckt und die Daten deines PCs. Unter **Plugins** stehen zuerst die, für die es ein Update gibt, danach die mit Problemen, dann die, bei denen bl0kz nicht nach Updates schauen kann, und ganz unten die aktuellen. **Alle updaten** installiert alle Updates nacheinander, OBS muss dafür geschlossen sein.

Kennt bl0kz ein Plugin nicht, gibt es zwei Wege:
- bl0kz sucht es selbst auf GitHub, auch unter einem etwas anderen Namen. Findet es etwas, steht beim Plugin „Auf GitHub gefunden. Ist es das?“. Schau mit **Ansehen** nach und klick auf **Ja, das ist es** oder **Nein**. Ohne dein Ja wird nichts benutzt.
- Mit **GitHub-Link eintragen** gibst du die Seite selbst an, zum Beispiel `https://github.com/name/plugin`. bl0kz merkt sie sich, mit **Ändern** und **Entfernen** passt du sie später an.

Nimm nur Seiten, denen du vertraust: Ein Plugin ist ein Programm und läuft in OBS mit. Heißt das Plugin in der geladenen Datei anders als deins, hält bl0kz an und fragt, ob es das alte ersetzen soll. Steht bei einem Plugin „Version unbekannt“, kann bl0kz erst vergleichen, wenn du es einmal über bl0kz installiert hast.

Unter **Live-Werte** siehst du, wie es OBS gerade geht. Klick auf eine Kachel, zum Beispiel FPS, dann öffnet sich der große Verlauf:

- Rechts daneben steht, was passiert ist: Buttons, Szenen, Quellen und Filter. Mit den Knöpfen darüber blendest du Arten aus.
- Ein Punkt mit Ring ist ein Button, der etwas in OBS geändert hat. Eine Zahl bedeutet, dass dort mehrere Ereignisse dicht beieinander liegen.
- Klick auf den Punkt, die Zahl oder einen Eintrag rechts: Der Verlauf zoomt hinein und klappt alles auf. **Zurück zum Überblick** führt wieder zurück.
- Ziehen blättert zurück, das Mausrad zoomt. Der Pfeil ↗ springt zum Button oder Block.
- Bei langen Zeiträumen zeigt die Linie den Durchschnitt. Rote Striche sind kurze Aussetzer. Ein schraffierter Bereich heißt: Da hat bl0kz nichts gemessen, zum Beispiel weil es zu war.

**Klappt etwas in bl0kz nicht:**

1. **Event Log** (oben rechts) öffnen. Dort steht, was bl0kz gemacht hat und was schiefging. Reicht das nicht, schalte dort **Debug-Meldungen** ein: Dann siehst du auch technische Einzelheiten, zum Beispiel jede Abfrage bei Twitch. Ausgeschaltet stehen sie nur in der Log-Datei.
2. **Aktive Trigger** zeigt, welche Buttons gerade laufen. Unter **Warteschlangen** löschst du dort alles, was noch wartet. Was gerade läuft, läuft zu Ende, damit keine Szene oder Quelle falsch stehen bleibt.
3. Fehler melden: [Issue auf GitHub](https://github.com/sl1kz/bl0kz/issues) mit Versionsnummer und Screenshot vom Event Log.
