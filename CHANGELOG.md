# Changelog

Jede Version heißt „Build N“ – so wie auf GitHub unter Releases.
Format: eine Zeile pro Änderung, „Bereich: was sich geändert hat“.

## Version 0.1.275 – 02.01.2027
- OBS Studio: Die Übersicht ist neu gestaltet, mit großen bunten Karten für Version, Ordner, Szenen, Quellen, Filter, Audioquellen und Docks. Leinwand und Monitore sind als kleine Zeichnung zu sehen
- OBS Studio: Die Auswertung der Logs ist luftiger. Oben stehen Internet, Encoder und Grafikkarte auf einen Blick, darunter was du dir ansehen solltest, Tipps und was gut läuft
- OBS Studio: Die Plugin-Seite ist neu gestaltet: oben die Zahlen auf einen Blick, darunter jedes Plugin als eigenes kleines Feld, sortiert nach Kategorien. Zuerst kommen die mit Update, dann Probleme, dann die ohne Update-Prüfung und ganz unten die aktuellen
- OBS Studio: Kennt bl0kz ein Plugin nicht, kannst du seinen GitHub-Link eintragen. bl0kz merkt ihn sich und holt Updates ab dann von dort
- OBS Studio: Unbekannte Plugins sucht bl0kz selbst auf GitHub, auch wenn sie dort etwas anders heißen, und fragt „Ist es das?“. Erst nach deinem Ja wird die Quelle benutzt
- OBS Studio: Wurde ein Plugin umbenannt, ersetzt bl0kz auf Wunsch das alte. Die alte Datei kommt in die Sicherung
- OBS Studio › Live-Werte: Neues Aussehen wie bei den anderen Seiten, mit großen Kacheln und Symbolen
- OBS Studio › Live-Werte: Die Ereignisse stehen jetzt rechts neben dem Graphen und bleiben im Blick. Liest du weiter unten, schiebt Neues dich nicht weg
- OBS Studio › Live-Werte: Weit herausgezoomt bleibt der Graph übersichtlich: Ein Button steht als ein Punkt da, dicht beieinander liegende Ereignisse als eine Zahl. Ein Klick klappt sie auf und zeigt alles, was der Button in OBS gemacht hat. „Zurück zum Überblick“ bringt dich wieder zurück
- OBS Studio › Live-Werte: Der Graph passt sich den Farben deines Themes an, auch bei hellen Themes
- OBS Studio › Live-Werte: Das Datum der gespeicherten Sessions wird wieder richtig angezeigt
- Home: Auf der Karte „Letzter Stream“ sind alle Knöpfe auch bei hellen Themes gut lesbar
- OBS Studio › Live-Werte: Bei Streams über etwa 6 Stunden verschwand die Linie, wenn ein Wert lange gleich blieb, zum Beispiel konstante FPS. Jetzt ist sie immer durchgehend zu sehen, Aussetzer stehen als rote Striche darin
- OBS Studio: Bei Twitch meldet die Auswertung die Bitrate erst über 8000 kbit/s
- OBS Studio: Alle Ratschläge zu den Logs sind überarbeitet: einfache Worte, Schritt für Schritt und mit den Namen, die im deutschen OBS wirklich stehen
- OBS Studio: Die Bewertung ist fairer. Dinge, die normal oder Geschmackssache sind, kosten keine Punkte mehr, zum Beispiel eine zweite kleine Grafik im Prozessor
- OBS Studio: Ein Verbindungsabbruch zählt jetzt nur einmal, auch wenn OBS mehrere Versuche braucht
- Steam: Mit „Alle als Ziel“ setzt du bei einem Spiel alle offenen Erfolge auf einmal als Ziel oder nimmst sie wieder heraus
- Steam: Die Overlays spielen jetzt Sounds ab, für einen Erfolg, ein geschafftes Ziel, alle Ziele und 100 %. Mitgeliefert sind sechs eigene, du kannst auch eigene Dateien nehmen
- Steam: Die Sounds kommen direkt aus der Browserquelle in OBS. Mit „Sound in OBS testen“ prüfst du das und lässt bl0kz OBS auf Wunsch gleich richtig einstellen
- Steam: Ist ein Erfolg zugleich ein Ziel oder der letzte, läuft nur ein Sound, der wichtigste
- Steam: „Alles vorspielen“ zeigt Tracker und Ziele in OBS so, wie sie bei einem echten Erfolg zusammen aussehen
- Home: Die Steam-Ziele haben jetzt das Banner des Spiels als Hintergrund
- Home: Es werden so viele Ziele gezeigt, wie in das Feld passen, auf breiten Bildschirmen in zwei Spalten
- Home: Die Texte in den großen Karten sitzen jetzt einheitlich in der Mitte der Höhe

## Version 0.1.274 – 02.01.2027
- Home: Die Karte „Zuletzt auf Steam gespielt“ ist viel größer. Sie zeigt den neuesten Erfolg mit Beschreibung, Datum und Seltenheit, dazu bis zu 9 weitere, und wann du zuletzt gespielt hast, Spielzeit und Speicherplatz
- Home: Die Steam-Ziele stehen jetzt daneben und zeigen bis zu 4 Ziele mit Beschreibung und Fortschritt
- Home: Mit den Punkten unten in beiden Karten wechselst du das Spiel, in der Steam-Karte zwischen den letzten 20
- Steam: In den Einstellungen steht jetzt Schritt für Schritt, wie du Erfolge vom Gaming-PC auf dem Streaming-PC anzeigst, ohne dass dort Steam installiert ist. Lampen zeigen, was schon eingerichtet ist
- Steam: Zum Steam-Ordner kannst du jetzt auch deinen Schlüssel eintragen. Erfolge kommen dann weiter sofort aus dem Ordner, und dazu lädt bl0kz alle Spiele aus deinem Konto. Das geht auch, wenn du auf einem anderen PC im bl0kz-Netzwerk spielst
- Steam: In der Spieleliste stehen jetzt auch Spiele ohne Erfolge, mit eigenem Filter „Ohne Erfolge“
- Home: Der Controller reagiert gleich nach dem Öffnen auf deine Tasten, nicht erst nach ein paar Sekunden

## Version 0.1.273 – 02.01.2027
- Steam: Die Spieleliste ist ruhiger: dünnere Schrift, und einen Hintergrund gibt es nur noch beim gewählten Spiel und unter der Maus
- Steam: Ziehst du am Scrollbalken, bleibt er jetzt genau unter der Maus, auch bei sehr vielen Spielen
- Steam: „Spiele“, „Goals“ und „OBS Overlays“ stehen jetzt direkt neben der Überschrift
- Home: Der Controller auf der Gamepad-Karte ist größer
- Home: Ein Klick auf das Logo startet das versteckte Spiel nicht mehr. Wie man es jetzt findet, verraten wir nicht
- Home: Die Karte heißt jetzt „bl0kz Errungenschaften“, damit man sie nicht mit denen von Steam verwechselt

## Version 0.1.272 – 02.01.2027
- Home: Neue große Karten für Steam, Gamepad, OBS, Content Creator, Soundboard und Sound Link. Beim Drüberfahren bewegen sie sich, ein Klick öffnet den Bereich. Was du nicht benutzt, erscheint nicht
- Home: Die OBS-Karte zeigt, wie gut dein letzter Stream lief, und wechselt bei Problemen Farbe und Symbol. Während du live bist, zeigt sie die Werte von jetzt
- Home: Das zuletzt gespielte Steam-Spiel startest du direkt von dort
- Home: Deine Steam-Ziele haben eine eigene Karte, mit dem aktiven Ziel und seinem Fortschritt
- Home: Benutzt du deinen echten Controller, bewegen sich die Tasten und Sticks auch in der Gamepad-Karte, und jede gedrückte Taste fliegt einmal heraus. Die Symbole passen zum Controller, bei mehreren zeigt die Karte den, den du gerade benutzt
- Home: Sind die Animationen in den Einstellungen aus, stehen auch alle Karten still
- Home: Dokumentation, Discord und Ko-fi stehen jetzt ganz oben rechts
- Home: Die Listen heißen jetzt „Beliebteste Decks“, „Beliebteste Buttons“, „Beliebteste Commands“ und „Beliebteste Sounds“
- Steam: In der Spieleliste steht nur noch die Anzahl der Erfolge, ohne Balken
- Steam: Die Buchstabenleiste neben den Spielen ist weg, und der Scrollbalken sitzt jetzt ganz am Rand statt direkt an den Erfolgen

## Version 0.1.271 – 02.01.2027
- Linke Leiste: Unten steht jetzt nur noch die Nummer mit „Aktuell“ oder „Update“, damit alles hineinpasst
- Steam: Deine Spiele stehen jetzt links in einer Leiste wie bei den Decks, mit Suche, Filter, Sortierung, großer und kompakter Ansicht. Rechts siehst du sofort das Spiel, ein Punkt zeigt das laufende
- Steam: Ein geöffnetes Spiel hat jetzt oben ein großes Banner mit Schriftzug, darunter Spielen, zuletzt gespielt, Spielzeit, Erfolge und Speicherplatz. Mit „Spielen“ startest du es direkt, auch auf einem anderen PC im bl0kz-Netzwerk
- Steam: „Freigeschaltet“ und „Noch offen“ lassen sich auf- und zuklappen und einzeln sortieren
- Steam: Um seltene Erfolge (unter 10 % der Spieler) dreht sich jetzt ein goldenes Leuchten aus feinen Strahlen. Die Farbe änderst du mit dem Punkt neben „Freigeschaltet“. Für die Overlays stellst du es in der Gestaltung unter „Leuchten bei seltenen Erfolgen“ ein
- Einstellungen: „Konto & Verbindungen“ ist neu sortiert: Netzwerk, OBS verbinden, Profil & Twitch Account (vorher Profile und Accounts), Eingänge. Twitch, Steam und Discord stehen in der neuen Kategorie „Integration“

## Version 0.1.270 – 02.01.2027
- Steam: Behoben: Waren zwei Spiele offen, zeigte das Overlay manchmal das falsche Spiel zum neuen Erfolg. Jetzt zählt das Spiel, dessen Fenster vorn ist, und bei einem Erfolg stellt sich das Overlay erst auf das richtige Spiel um
- Steam: Spielst du auf einem anderen PC, starte dort auch bl0kz und wähl ihn unter Einstellungen › Steam als „Netzwerk – Name“ aus. Erfolge, Spiele und das laufende Spiel kommen dann sofort hierher, ohne Freigabe und ohne Steam-ID
- Steam: Behoben: War von zwei offenen Spielen eins beendet, hielt bl0kz auch das andere für beendet
- Steam: Neue Aufteilung mit drei Reitern: „Spiele“, „Goals“ mit deinen Zielen je Spiel und dem Umschalten (das laufende Spiel steht vorn, Spiele und Ziele sortierst du mit der Maus), und „OBS Overlays“ mit dem Achievement Tracker (vorher Achievement Overlay) und den Achievement Goals
- Steam: Bei „Beim Spielen“ steht jetzt dabei, welches Spiel bl0kz gerade erkennt
- Steam: Ein Link für alles. Oben bei „OBS Overlays“ wählst du die Browserquelle aus oder kopierst den Link, er bleibt immer gleich. Der Punkt auf der Kachel entscheidet, was zu sehen ist
- Steam: Ein Overlay für ein bestimmtes Spiel ersetzt das für „Alle Spiele“, solange du es spielst. Das gilt für Tracker und Goals
- Linke Leiste: Neben den Symbolen stehen jetzt die Namen. Ganz unten klappst du die Leiste ein oder aus, in schmalen Fenstern klappt sie von selbst zu
- Einstellungen: Unter „Konto & Verbindungen“ stehen Profile und Accounts, OBS verbinden und Eingänge jetzt ganz oben
- Aussehen: Die Größe der Symbole in der linken Leiste ist jetzt einstellbar (Einstellungen › Aussehen › Größe und Form)
- Steam: Neues Symbol in der linken Leiste, eine Medaille mit Stern. Sie füllt sich, wenn die Seite offen ist
- Steam: Die Einstellungen in der Gestaltung sind neu geordnet: oben „Allgemein“, das bleibt bei jeder Vorlage gleich, darunter „Aussehen“. Bei den Goals heißt es jetzt „Überschrift“ statt „Spielname“, und die Größe der Ziele ist einzeln einstellbar

## Version 0.1.269 – 02.01.2027
- Steam: In der Gestaltung der Overlays kopierst du unten jetzt direkt den Link für OBS. Duplizieren ist als Symbol nach oben neben das Schließen gewandert
- Steam: Neu in der Gestaltung ist die Ausrichtung mit neun Plätzen, zum Beispiel unten in der Mitte oder oben rechts, mit Größe und Abstand zum Rand. Teilen sich Erfolge und Ziele eine Browserquelle, sind sie an verschiedenen Plätzen gleichzeitig zu sehen
- Steam: In der Gestaltung ist immer nur ein Bereich aufgeklappt, die anderen klappen von selbst zu
- Steam: Kontur, Glow und Schatten der Overlays haben jetzt eigene Bereiche mit Deckkraft, Farbe und Versatz in alle Richtungen. Die Kontur kann gestrichelt oder gepunktet sein und nach innen oder außen rücken, der Schatten geht auch hart und größer als die Form
- Steam: Auch Cover, Textschatten und das aktive Ziel haben mehr Einstellungen, Erfolgsbilder bekommen auf Wunsch einen Rahmen und der Inhalt lässt sich verschieben
- Twitch: Befehle mit / wie `/announce`, `/shoutout`, `/timeout` oder `/raid` funktionieren jetzt direkt in „Send Chat Message“, in Antworten auf Nachrichten und in Commands. Twitch nimmt sie nicht als normale Nachricht an, deshalb führt bl0kz sie jetzt selbst aus
- Steam: Die Seite heißt jetzt „Steam Achievements“, die Beschreibung steht bei jedem Reiter direkt unter der Überschrift
- Steam: Neues Symbol in der linken Leiste, eine Zielscheibe mit Pfeil. Machst du einen Erfolg zum Ziel, fliegt der Pfeil in die Zielscheibe
- Obere Leiste: Behoben: Im Menü der OBS-Verbindungen lag „Aktualisieren“ über der Adresse. Name und Adresse stehen jetzt untereinander

## Version 0.1.268 – 02.01.2027
- Steam: Bei Spielen, die nur über die Steam-ID kommen, fehlten in der Liste die Erfolge. bl0kz holt sie jetzt im Hintergrund nach und merkt sich die Zahlen. Spiele ohne Erfolge sind als „Keine Erfolge“ gekennzeichnet
- Steam: Cover und Erfolgsbilder lassen sich auf dem PC speichern, zu finden unter Einstellungen › Steam. Jedes Spiel bekommt einen Ordner mit seiner Steam-Nummer. Dort lädst du auf Wunsch alle Cover auf einmal, siehst die Größe und kannst alles wieder löschen
- Steam: Den Namen eines Overlays änderst du jetzt direkt oben in der Gestaltung, einfach anklicken
- Aussehen: Hinter allen Fenstern zum Bearbeiten wird bl0kz deutlich dunkler und unscharf
- Steam: Behoben: In der Gestaltung der Erfolge-Overlays standen die Einstellungen für Ziele, dafür fehlten zum Beispiel „Vorherige Erfolge“ und „Letzter Erfolg“
- Steam: Behoben: Im Hinweis über der Spieleliste war die Zielscheibe viel zu weit vom Text entfernt
- Steam: Der Reiter „OBS Overlay“ heißt jetzt „Achievement Overlay“
- Steam: Fünf neue Formen mit unruhigem Rand: Unruhig, Gerissenes Papier, Pinselstrich, Splitter und Klecks. Wie unruhig sie sind, stellst du selbst ein. Dazu kommen die Vorlagen „Zerrissen“ und „Farbklecks“

## Version 0.1.267 – 02.01.2027
- Steam: Neuer Reiter „Achievement Goals“. Öffne ein Spiel und klick bei einem Erfolg auf die Zielscheibe, auch bei versteckten. Die Ziele erscheinen im Stream als Liste: Das aktive steht oben, ist hervorgehoben und zeigt Beschreibung und Zwischenstand. Schaffst du eins, wird es abgehakt und das nächste rückt nach
- Steam: Zwischen den Zielen schaltest du per Taste, Controller, Klick oder mit dem neuen Block „Steam: Switch Goal“ um. Dabei blenden sich die Ziele von selbst ein
- Steam: Erfolge und Ziele lassen sich per Command im Chat, Taste, Controller oder mit dem neuen Block „Steam: Show Overlay“ einblenden. Beide dürfen dieselbe Browserquelle benutzen
- Steam: Die Gestaltung öffnet sich jetzt in einem eigenen Fenster, wie beim Gamepad
- Steam: Du kannst jetzt mehrere OBS Overlays anlegen, kopieren und einzeln ein- und ausschalten, wie beim Gamepad. Jedes gilt für alle Spiele oder nur für bestimmte. Benutzen mehrere dieselbe Browserquelle, zeigt bl0kz automatisch das passende zum laufenden Spiel
- Steam: Viel mehr Möglichkeiten beim Gestalten: 15 Formen für den Hintergrund, Farbverläufe, Kontur, Glow, Schatten, über 80 Schriftarten, Textkontur, einstellbare Größen und Breite. Beim Spielbild im Hintergrund stellst du Unschärfe und Farbe darüber ein
- Steam: Das Cover darf über die Form hinausragen. Du schiebst es in der Vorschau mit der Maus, änderst die Größe, drehst es oder gibst ihm einen Rahmen
- Steam: Es gibt 12 fertige Vorlagen, und du kannst eigene speichern. Die Zahl der vorherigen Erfolge geht von 0 bis 12
- Aussehen: Die Felder mit dem Plus sehen jetzt überall gleich aus, beim Gamepad und bei Sound Link genauso wie im Deck
- Steam: Bei neueren Spielen fehlte in der Liste oft das Cover. bl0kz fragt jetzt bei Steam nach der richtigen Adresse und merkt sie sich
- Steam: Die Spieleliste ist nach Anfangsbuchstaben gegliedert (0–9, A, B, C …). Mit der Buchstabenleiste oben springst du direkt hin. Es stehen höchstens 5 Spiele in einer Reihe
- Steam: Versteckte Erfolge sind unscharf. Fahr mit der Maus darüber und klick auf „Aufdecken“, um sie zu lesen
- Steam: Nach „Alle Spiele“ steht die Liste wieder dort, wo du warst

## Version 0.1.266 – 02.01.2027
- Variablen: Objekte und Listen sind jetzt als „Objekt“ oder „Liste“ gekennzeichnet, mit der Anzahl der Einträge, und lassen sich aufklappen, auch ineinander. Ein Klick auf einen Eintrag kopiert gleich die fertige Variable, zum Beispiel {kanal.title}
- Variablen: Namen, die mit einer Ziffer anfangen oder Umlaute haben, funktionieren jetzt auch mitten im Text, zum Beispiel „Titel: {219832.title}“. Vorher blieb die Variable einfach so stehen
- Variablen: {ButtonID.name} liest jetzt auch in den Blöcken anderer Buttons alle Werte vom letzten Start, auch die vom Trigger, zum Beispiel {BitsButton.user}. Bisher ging das nur in Commands und Button-Namen
- Steam: In den Einstellungen steht jetzt klar, was los ist: „Steam gefunden – läuft aktuell“, „Steam gefunden – nicht gestartet“ oder „Steam nicht gefunden – bitte Ordner angeben“, mit einem grünen, grauen oder roten Punkt davor
- Steam: Neue Seite in der linken Leiste mit dem Pokal. Dort siehst du deine Spiele mit Cover und Fortschritt. Die Liste lässt sich durchsuchen, filtern (zum Beispiel „Fast fertig“) und sortieren, auch bei sehr vielen Spielen. Ein Klick zeigt alle Erfolge, auch die offenen, mit Bild, Datum und Seltenheit. Wer Steam nicht braucht, schaltet die Seite in den Einstellungen aus
- Steam: Neues OBS Overlay für deine Erfolge. Es zeigt das aktuelle oder letzte Spiel mit Cover, Anzahl der Erfolge, Fortschrittsbalken, dem neuesten Erfolg und den vier davor. Form, Farben, Schrift, Hintergrund und Animationen stellst du selbst ein. Es ist immer zu sehen, nur während ein Spiel läuft oder nur kurz bei einem neuen Erfolg. Die Browserquelle legst du selbst in OBS an und wählst sie in bl0kz aus
- Steam: Neuer Block „Steam: Get Game Info“. Er speichert alle Infos und Erfolge eines Spiels in einer Variable, entweder vom aktuellen oder von einem ausgewählten Spiel. Danach geht zum Beispiel {spiel.gameid}
- Steam: Neuer Block „Steam: Get All Achievements“. Er speichert alle Erfolge, die du je bekommen hast, nach Spielen sortiert
- Steam: Über die Steam-ID fragt bl0kz jetzt alle 3 statt alle 8 Sekunden nach. In den Einstellungen steht außerdem oben, dass Steam neue Erfolge auf diesem Weg oft erst viel später herausgibt und der Ordner sofort geht
- Steam: Leerzeichen vor und hinter dem Namen eines Erfolgs werden entfernt
- Leiste links: Das Haus-Symbol füllt sich wieder, wenn Home ausgewählt ist

## Version 0.1.265 – 01.01.2027
- Home: Decks, Commands und Soundboard zeigen jetzt deine fünf meistgenutzten, im gleichen Aussehen wie links in der Leiste und mit Anzahl der Auslösungen. Dazu kommen deine fünf meistgenutzten Buttons. Das Beliebteste in jeder Liste bekommt ein Herz als „Community-Favorit“. Ein Klick öffnet die Statistik, ein Klick auf das Bild das Deck selbst
- Statistik: Sounds aus dem Wave-Link-Soundboard werden ab jetzt mitgezählt, wenn ein Block sie abspielt
- Leiste oben: „Event Log“ steht jetzt rechts von „Globale Variablen“ bei OBS und Twitch, mit einem Trennstrich davor und im gleichen Aussehen
- Event Log: Debug-Meldungen sind jetzt normalerweise aus und zählen oben nicht mehr mit. Mit dem Schalter „Debug-Meldungen“ im Event Log holst du sie dazu, auch die letzten von vorher. In der Log-Datei stehen sie immer
- Commands: Sie sehen jetzt aus wie die Blöcke im Button-Editor, mit kräftigen Farben statt Transparenz. Name, Antwort, Plattform, Delay, Auge und Punkt stehen in einer Zeile, dadurch passen mehr Commands auf den Bildschirm. Kategorien ebenso
- Steam: Neue Trigger für Buttons und Commands: „Erfolg freigeschaltet“ (auf Wunsch nur bei einem Spiel, einem bestimmten Erfolg oder nur bei seltenen), „Alle Erfolge geschafft“ und „Spiel gestartet / beendet“. Name, Beschreibung, Bild, Spiel und Seltenheit gibt es als Variablen
- Steam: Unter Einstellungen › Steam wählst du, woher die Erfolge kommen: bl0kz überwacht den Steam-Ordner (ohne Anmeldung) oder fragt mit deiner Steam-ID bei Steam nach, wenn du auf einem anderen PC spielst. Mit „Test-Erfolg“ probierst du deine Buttons aus
- Commands: Ein Klick auf einen Command öffnet seine Einstellungen, ein weiterer Klick oben darauf schließt sie. Gehst du mit der Maus darüber, siehst du das Feld für den Namen. Lange Namen bekommen mehr Platz
- Commands: Die Trigger „Timer“, „Tastenkürzel“, „Programm“, „Datei“, „Zwischenablage“, „MIDI“ und eigene Twitch-Ereignisse starten jetzt auch Commands. Auswählen konnte man sie schon, sie taten aber nichts
- Aussehen: Passt deine gewählte Knopffarbe nicht zur Schriftfarbe, macht bl0kz die Knöpfe so viel heller oder dunkler, dass die Schrift immer lesbar bleibt. In den hellen Themes heben sich Event Log, OBS und Twitch besser ab
- Leiste links: Alle Symbole sind größer, auch Extensions und Einstellungen. Home hat ein neues Haus-Symbol
- Statistik: Testläufe zählen nirgends mehr mit, auch nicht über „Test-Trigger“, das Rechtsklick-Menü oder wenn ein Test weitere Buttons und Commands auslöst
- Statistik: Neuer Schalter „Labor-Modus“ unter Einstellungen › Allgemeines und im Fenster „Test-Trigger“. Solange er an ist, zählen auch echte Auslösungen aus Chat, Kanalpunkten und Decks nicht mit. Am schnellsten geht es oben in der Leiste: Ein Klick auf „Labor-Modus“ schaltet ihn an und aus. Ist er an, brodelt dort ein Reagenzglas
- Statistik: Commands, die jemand im Chat schreibt, wurden bisher nicht gezählt. Das ist behoben und gilt ab dieser Version, nicht rückwirkend
- Statistik: Kanalpunkte-Belohnungen und Auslöser mit „test“ im Namen gelten nicht mehr versehentlich als Testlauf
- Home: Titel und Zahlen vom letzten Stream nutzen jetzt die ganze Breite des Feldes
- Home: Der Pokal bei den Errungenschaften ist größer. Gehst du mit der Maus darüber, dreht er sich, wächst über den Rand hinaus und lässt Konfetti fliegen

## Version 0.1.264 – 01.01.2027
- Blöcke: „Run Command“ funktioniert jetzt. Du wählst Gruppe und Command aus einer Liste, darunter steht, was der Command antwortet. Die Antwort lässt sich gleich dort ändern und im Command speichern. Unbekannte Variablen werden angezeigt
- Blöcke: „Get Stream Info“ liefert jetzt wirklich Titel, Kategorie, Uptime, Zuschauer und Follower-Anzahl
- Commands: Die Command-ID ist weg, sie wird nicht mehr gebraucht. Button-IDs und Commands kommen sich dadurch nicht mehr in die Quere
- Discord: Name und Profilbild des Absenders kommen jetzt überall vom Webhook in Discord. Das Feld „Eigener Absender-Name“ bei der Live-Nachricht ist deshalb weg. Die Vorschau zeigt den echten Namen, beim Streamplan auch das Bild
- Discord: Die Webhooks stehen jetzt als Karten in den Einstellungen, mit Bild und Namen aus Discord, Status und wofür sie benutzt werden. Der Punkt links schaltet einen Webhook aus, ohne ihn zu löschen. Der Name kommt aus Discord. Änderst du ihn in bl0kz, ändert er sich auch in Discord und umgekehrt, Blöcke übernehmen den neuen Namen
- Discord: Alles zur Live-Nachricht liegt jetzt in einem Kasten direkt unter dem Schalter, in sechs Bereichen zum Aufklappen. Zugeklappt zeigen sie, was gerade eingestellt ist. Die Vorschau hat zwei Reiter: „Live“ und „War live“. Bei den Clips ist es genauso
- Sound Link: Jeder Block läuft jetzt als eigene App mit dem Namen „Sound Link - Blockname“. Dahinter steckt ein kleines, eigenes Programm, das nur Ton überträgt. In Wave Link musst du die Blöcke einmal neu zuordnen
- Sound Link: bl0kz.exe wird für die Blöcke nicht mehr vervielfältigt. Schlägt der Virenschutz bei einem Block an, ist bl0kz selbst nicht mehr mit betroffen, und am Block steht, was los ist. Die alten Dateien räumt bl0kz beim Start weg
- Sound Link: Für das Umbenennen des Kabel-Mikrofons wird kein verstecktes PowerShell mehr benutzt, sondern die normale Windows-Nachfrage
- Aktive Trigger: Das Fenster ist breiter, alle Reiter sind immer zu sehen, auch in den Docks. Seitliches Ziehen ist nicht mehr nötig
- Warteschlange: Alle Wartenden lassen sich mit einem Klick löschen, einzeln je Warteschlange oder überall. Der Button, der gerade dran ist, läuft noch zu Ende
- Einstellungen: Der Bereich „App“ (Allgemeines, Aussehen, Backups, Updates) steht jetzt ganz oben. Der OBS-Ordner ist nur noch unter „OBS verbinden“, diese Seite sieht jetzt aus wie die anderen
- Audio: Die Lautstärke für Sounds ist jetzt ein Regler. Sie wirkt nun auch wirklich auf „Play Sound“ und „Play Random Sound“, wenn im Block keine Lautstärke steht. Bisher galten dann immer 80 %
- Kanalpunkte: Die Belohnungen stehen jetzt unter Einstellungen › Twitch, sobald dein Twitch-Konto verbunden ist. Sie laden von selbst, und du siehst, wie viele der 50 Plätze belegt sind
- Kanalpunkte: Bild auswählen und bl0kz macht daraus die drei Größen für Twitch und öffnet den Ordner und die passende Twitch-Seite. Hochladen selbst erlaubt Twitch nur dort
- Extensions: „OBS“ und „Medien“ sind aus der Liste verschwunden, weil es dort nichts einzustellen gab. OBS stellst du unter Einstellungen › OBS verbinden ein, Sounds unter Einstellungen › Audio. Der „Standard-Ordner für Sounds“ hatte nie eine Wirkung und ist weg. Alle Blöcke und Trigger bleiben und funktionieren wie bisher
- Button-Editor: Die linke Leiste bleibt sichtbar. Du kannst mitten im Bearbeiten zu Commands oder einem anderen Bereich wechseln, ein Klick auf „Decks“ bringt dich genau an dieselbe Stelle zurück. Ein gelber Punkt erinnert daran
- Button-Editor: Jeder Schritt wird sofort zwischengespeichert. Stürzt bl0kz ab oder fällt der Strom aus, fragt es beim nächsten Start, ob die Änderungen wiederhergestellt werden sollen, und listet neue, geänderte und gelöschte Blöcke auf
- Daten: Speichern übersteht jetzt auch einen Stromausfall mitten im Schreiben
- Einstellungen: Neuer Schalter „Im Infobereich starten“ unter Allgemeines. bl0kz startet dann ohne Fenster und ohne Platz in der Taskleiste, ein Klick auf das Symbol neben der Uhr öffnet es
- Start: bl0kz läuft jetzt nur noch einmal. Startest du es ein zweites Mal, kommt das laufende Fenster nach vorn
- Fenster: bl0kz öffnet sich wieder genau dort und so groß, wie du es verlassen hast, auch nach einem Update, auf dem zweiten Bildschirm und wenn es maximiert war. Fehlt der Bildschirm, erscheint es mittig auf dem Hauptbildschirm
- Importe: Der Hinweis nach einem Import hat jetzt „Abschließen“ und kommt nach einem Neustart wieder, bis du ihn abschließt
- Importe: Neue Seite unter Einstellungen › Importe mit allen Importen von Decks, Buttons und OBS. Jeder lässt sich auch später noch rückgängig machen: Decks, Buttons, Commands, Szenen, Quellen, Dateien, Schriften und Plugins, aber nur, was wirklich dazugekommen ist
- Importe: Vor dem Rückgängigmachen prüft bl0kz, was sich seitdem geändert hat, zum Beispiel eigene Quellen in einer importierten Szene. Du entscheidest bei jedem Punkt, ob er bleibt. Was du an anderer Stelle noch benutzt, bleibt immer
- Updates: Eine neue Version wird erst angeboten, wenn sie komplett hochgeladen ist. Vorher konnte sich beim Aktualisieren stattdessen GitHub öffnen

## Version 0.1.263 – 30.12.2026
- Streamplan: Lässt sich jetzt auf Discord posten, mit eigenem Webhook, Vorschau und wahlweise mit Bild, Terminen oder beidem. Die Uhrzeiten der Termine sieht jeder in seiner Ortszeit
- Streamplan: Der Hintergrund kann beim Posten ein Video, ein Bild oder durchsichtig sein. Durchsichtig wird das Bild zugeschnitten, es bleiben nur Überschrift, Banner, eigene Bilder und Texte
- Streamplan: Die Maße für Discord sind frei wählbar: alles, was du im Designer eingerichtet hast, auch eigene Maße
- Streamplan: Ein Beitrag auf Discord lässt sich nachträglich aktualisieren, ohne neu zu posten
- Streamplan: Kann jede Woche von selbst auf Discord gepostet werden. Wochentag, Uhrzeit und Woche sind einstellbar, Verpasstes wird auf Wunsch nachgeholt
- Discord: Ist jetzt fest eingebaut, die Extension muss nicht mehr heruntergeladen werden. Vorhandene Webhooks und Einstellungen bleiben erhalten. Zu finden unter Einstellungen › Discord

## Version 0.1.262 – 30.12.2026
- Errungenschaften: Neue Seite unter Home mit 56 Errungenschaften rund um Twitch und bl0kz, die meisten mit Stufen von Bronze bis Diamant. Eigene Reiter für offene und abgeschlossene, nach Kategorien und Fortschritt sortiert, je Kategorie auch anders sortierbar
- Errungenschaften: Neue erscheinen kurz rechts unten auf dem Bildschirm (höchstens drei auf einmal, ab zehn eine gemeinsame Meldung). Ausschalten unter Einstellungen › Aussehen
- Errungenschaften: Was bl0kz schon aus deiner Statistik weiß, zählt rückwirkend
- Decks: Der Eintrag im Menü eines leeren Platzes heißt jetzt kurz „aus .JSON einfügen...“
- Menüs: Aufklappende Menüs und Auswahllisten werden nirgends mehr abgeschnitten. Ist unten oder an der Seite kein Platz, klappen sie auf die andere Seite oder rücken ins Bild

## Version 0.1.261 – 30.12.2026
- Sprache: bl0kz gibt es jetzt auch auf Englisch. Umstellen unter Einstellungen › Allgemeines › Sprache, das wirkt sofort und ohne Neustart
- Sprache: Übersetzt sind die ganze Oberfläche, alle Blöcke und Trigger, der Player, der Streamplan Designer, Popout und Docks sowie die Extensions Discord, ElevenLabs, Gemini, Spotify, StreamElements und YouTube Music. Namen der Blöcke, deine eigenen Namen und Texte und der Chat bleiben, wie sie sind
- Sprache: Bei einer neuen Installation auf einem Windows, das nicht auf Deutsch steht, startet bl0kz auf Englisch
- Extensions: Können eigene Übersetzungen mitbringen (Teil `lang`, siehe Anleitung für Extensions)

## Version 0.1.260 – 30.12.2026
- Discord: Neue Extension (Datei `discord-1.0.0.bl0k`, unter Extensions › Importieren einspielen). Sie arbeitet mit Webhooks, ein Bot ist nicht nötig
- Discord: Live-Nachricht, die von selbst kommt, wenn du live gehst. Kategorie, Zuschauerzahl, Live-Zeit, Streambild, Cover und mehr einzeln auswählbar. Sie aktualisiert sich während des Streams und zeigt danach Dauer, Zuschauer, Kategorien und Aufzeichnung
- Discord: Neue Clips automatisch posten
- Discord: Hilfe zum Formatieren (fett, kursiv, Überschriften, Links …) in den Einstellungen und in den Blöcken, mit Link zur Anleitung von Discord. Die Vorschau zeigt die Formatierung an
- Discord: Blöcke „Send Message“, „Send Embed“ mit Vorschau, „Edit Message“, „Delete Message“, „Send Screenshot“, „Post Clip“, „Send File“, „Create Poll“ und „Live Message“
- Extensions: Dürfen jetzt den eigenen Twitch-Status lesen, OBS-Screenshots machen und Dateien aus ihren Blöcken senden. Beim Installieren steht dabei, welche Extension was davon darf

## Version 0.1.259 – 30.12.2026
- Audio: ElevenLabs und andere Extensions spielen jetzt auf dem eingestellten Kanal. Bisher landeten sie immer im Systemstandard
- Extensions: Jede Extension mit Ton hat in ihren Einstellungen ein eigenes Ausgabegerät, z. B. einen Kanal von Wave Link
- ElevenLabs 2.4.0: Im Block wählst du bei Ausgabe „Extension-Einstellung“, „Audiogerät“, „OBS-Medienquelle“ oder „OBS-Browserquelle“. Die neue Datei unter Extensions › Importieren einspielen, vorhandene Blöcke bleiben erhalten
- Extensions: Die Browserquelle für Ton legt bl0kz jetzt per Klick in OBS an. Fehlt sie, kommt sofort eine klare Meldung
- Audio: bl0kz schließt die Tonausgabe, wenn nichts mehr spielt. Verschiebst du bl0kz in Wave Link oder im Windows-Mixer auf einen anderen Kanal, soll der nächste Ton dort laufen
- Audio: Das Event Log zeigt, auf welchem Gerät der Ton läuft, und meldet, wenn das eingestellte Gerät fehlt. Auch der Testton spielt jetzt aus bl0kz selbst
- Updates: bl0kz fragt GitHub jetzt immer frisch. Nach dem Umzug konnte es noch beim alten Projekt suchen und keine neue Version finden
- Sound Link: Beim Empfangen lässt sich das Ausgabegerät wählen. Fehlt es, läuft der Ton auf dem Systemstandard weiter und wechselt zurück, sobald es wieder da ist

## Version 0.1.258 – 29.12.2026
- Technik: Erster Build im neuen öffentlichen Projekt. In der App ändert sich dadurch nichts

## Version 0.1.257 – 29.12.2026
- Technik: bl0kz wird jetzt auf einem neuen Weg gebaut. In der App ändert sich dadurch nichts

## Version 0.1.256 – 29.12.2026
- Gamepad: „Switch in Browser Source“ zeigt immer den Controller, wie er in bl0kz eingestellt ist, und springt danach nicht mehr um. Änderungen durch „Change Controller“ verfallen beim Wechsel
- OBS: Szenen und Quellen sind jetzt von selbst da, auch wenn OBS erst nach bl0kz gestartet wird. Vorher musste man oben bei OBS auf „Aktualisieren“ klicken
- OBS: Beim Wechsel der Szenensammlung lädt bl0kz die Szenen und Quellen neu
- Trigger „Verbunden / getrennt“: „Verbunden“ löst erst aus, wenn OBS fertig geladen ist

## Version 0.1.255 – 29.12.2026
- Gamepad: Neuer Block „Gamepad: Change Controller“. Er zeigt in OBS einen anderen Controller, eine Vorlage oder das Aussehen eines anderen Gamepads, ohne dass die Browserquelle neu lädt. Animationen: Überblenden, Drehen, Scan, Wischen, Partikel, Auflösen, Lichtblitz, Glitch, Zoom
- Gamepad: „Switch in Browser Source“ hat dieselben Animationen und lädt die Browserquelle nicht mehr neu
- Gamepad: „Move to Position“ hat jetzt eine Drehrichtung: links, rechts, hoch oder runter
- Gamepad: N64 – die Schultertasten ragen beim durchsichtigen Gehäuse nicht mehr weit in den Controller, und Start versinkt beim Drücken nicht mehr im Gehäuse
- Buttons: Variablen im Namen, z. B. „Tode: {tode}“. Der Wert ändert sich live, auch im Popout, im Remote-Deck und auf dem Stream Deck
- Buttons: Rechtsklick › „Standardvariablen bearbeiten“ öffnet ein Fenster wie in SAMMI, mit „JSON überprüfen“ und „Standardvariablen neu initialisieren“
- Variablen: Werte lassen sich mit dem Stift ändern und mit einem Klick auf 0 oder false setzen
- Commands: Antworten können jetzt alle Variablen benutzen, auch {ButtonID.name} und {global.name}
- Decks: Ein Auge über der Deckliste blendet deaktivierte Decks aus
- Drive around the bl0kz: L1 (Taste F) wirkt wieder. Die Räder schlagen damit fast doppelt so stark ein. Schuld war die Sprungberechnung, die den Wert ständig zurückgesetzt hat
- Anleitung: Neue Anleitung mit Listen aller Blöcke und Trigger, zu finden unter Einstellungen › Über
- Bedingungen (If, Exit, Switch, Warten): true zählt jetzt wie in SAMMI als 1 und false als 0. Vorher war zum Beispiel „1 == true“ falsch, und ein Switch mit den Fällen 0 und 1 hat auf „false“ von OBS nicht reagiert.
- Timer: halten jetzt genau ihren Takt. Vorher fiel ab und zu eine Sekunde aus. Zeiten unter einer Sekunde (ab 0,1) und krumme Zeiten wie 5,37 Sekunden stimmen jetzt auch.
- SAMMI-Import: „Set Boolean“ mit 0 oder 1 wird richtig übersetzt.
- SAMMI-Import: aufgeräumter Bericht im Event Log, ohne „Werte-Zuordnung vermutet“ für geprüfte Werte und ohne doppelte Deck-Liste.

## Version 0.1.254 – 28.12.2026
- Decks: neues Symbol „Markieren“ oben in der Deck-Liste. Damit bekommt jedes Deck und jede Gruppe ein Kästchen, und du kannst mehrere auf einmal löschen (Papierkorb oder Entf-Taste).
- Decks: Das Kästchen einer Gruppe markiert alle ihre Decks, auch wenn sie zugeklappt ist. Das Kästchen ganz oben markiert alles. Bei einer Suche werden nur die gefundenen Decks markiert.

## Version 0.1.253 – 28.12.2026
- Neue Blöcke „Buffer“ (wie in SAMMI): Create, Delete, Load, Save, Set/Get Size, Set/Get Position, Exists, Base64 Encode/Decode, Write, Read, Poke, Peek und Hash SHA1. „Send UDP“ kann einen Buffer verschicken.
- Neuer Block „File: Get SHA1 Hash“: Prüfsumme einer Datei.
- OBS Pull Source Value: alle Werte wie in SAMMI, neu sind Skalierung Y, Breite und Höhe (Original und aktuell), Zuschnitt und Lautstärke in dB. Lautstärke und Stumm klappen auch bei reinen Tonquellen ohne Szene.
- Neuer Trigger „Gamepad“: Controller-Taste oder Stick startet einen Button, beim Drücken oder Loslassen, für einen bestimmten Spieler oder alle.
- Trigger Stream Deck: Loslassen einer Taste und * für jede Taste (dafür das Stream-Deck-Plugin unter Extensions neu installieren).
- Trigger Webhook: * im Namen steht für beliebigen Text.
- Twitch-Trigger: neu sind Umfrage und Vorhersage „Abgestimmt“, Umfrage „Archiviert“, Hype Train „Level erreicht“ und „Abklingzeit vorbei“, Charity-Kampagne gestartet/Fortschritt/beendet, Guest-Star-Sitzung und -Einstellungen, Moderation „Raid abgeschlossen“. Sie lösen nur aus, wenn du sie ausdrücklich auswählst, nicht bei „Alle“.
- Twitch-Trigger: Höchstwert bei Raid, Abo, Community-Geschenk, Power-ups, Combo und Watch Streak; Abo-Stufen bei Abo und Community-Geschenk; eingegebener Text bei Kanalpunkten.
- SAMMI-Import: übersetzt jetzt Buffer-Befehle und die Trigger Hotkey, Webhook, Stream Deck, Gamepad, Charity, Guest Star, Hype Train und OBS Disconnected. Abo-Trigger übernehmen Art, Stufen und Monate, die übrigen Twitch-Trigger auch den Höchstwert.

## Version 0.1.252 – 27.12.2026
- Blöcke: Kästchen zum Anhaken waren im Block-Editor unsichtbar (nur der Text war da), zum Beispiel „Strg“, „Alt“ und „Shift“ bei „Keyboard Simulate Press“ oder „Auch diesen Button“ bei „Stop Button/Group“. Sie sind jetzt sichtbar und lassen sich anklicken.
- Blöcke: Alle vorhandenen Blöcke wurden mit den Feldern und Kästchen in SAMMI verglichen, fehlende sind ergänzt. Alte Blöcke laufen weiter wie bisher.
- Twitch-Blöcke: Neues Feld „Kanal“ mit Auswahl der verbundenen Konten. Leer = dein Kanal, sonst das Bot-Konto oder ein fremder Kanal, bei dem du die nötigen Rechte hast.
- Twitch-Blöcke: Neues Kästchen „Nicht warten (Async)“ bei allen Blöcken, die etwas abfragen.
- Twitch-Blöcke: Neue Auswahl „Ergebnis“. „Kurzer Text“ ist wie bisher, „Objekt (wie SAMMI)“ speichert die ganze Antwort wie in SAMMI. Klappt eine Abfrage nicht, steht „undefined“ in der Variable.
- SAMMI-Import: Twitch-Abfragen haben nach dem Import nur einen kurzen Text gespeichert statt der ganzen Antwort. Befehle, die danach einzelne Werte daraus gelesen haben, gingen deshalb ins Leere. Das ist behoben – bitte die Decks neu importieren.
- SAMMI-Import: „Async“ und der Kanalname wurden bisher ohne Hinweis weggelassen. Beides wird jetzt übernommen, ebenso alle neuen Felder unten.
- Twitch-Blöcke: „Create Poll“ hat fünf einzelne Optionen und Kanalpunkte pro Zusatzstimme, „End Poll“, „End Prediction“ und „Get Poll/Prediction Result“ haben ein Feld für die ID. „Create Reward“ kann Farbe und „Aktiv“, „Extra Edit Reward“ kann Beschreibung, Farbe, Eingabe, Warteschlange, Abklingzeit und Höchstzahlen, „Modify Channel Information“ kann die Sprache.
- Twitch-Block „Get User Status“: prüft jetzt auch Abonnent, Moderator, VIP und Follower.
- Button-Blöcke: „Stop“, „Block“ und „Modify Button/Group“ wirken auch auf ganze Gruppen (Gruppen-ID eintragen). „Stop“ kann die Warteschlange leeren, „Block“ kann Auslösungen merken und nach dem Entsperren nachholen, „Trigger Button“ kann warten, bis der Button fertig ist. „Button Get Own ID“ kann die Gruppen-ID holen.
- OBS-Blöcke: „Source Change Volume“ kann dB. Die Animationen für Skalierung, Rotation, Zuschnitt und Kurve haben Startwerte, Zuschnitt und Kurve auch die Auswahl „Kurve“. „Create Source“ und „Duplicate Source“ haben „Sichtbar“, „Media Resume/Pause“ kann gezielt abspielen oder pausieren.
- Daten-Blöcke: „String Digits Only“ kann als Zahl speichern, „Parse Array/Object“ kann true/false in 1/0 umwandeln, „Variable Transition“ hat mehr Verläufe. „Command Line“ kann ohne Warten laufen.

## Version 0.1.251 – 27.12.2026
- SAMMI-Import: Alle Befehle von SAMMI sind jetzt bekannt. Dafür wurde in SAMMI ein Test-Deck mit jeder Befehlsnummer angelegt und jedes Feld einzeln abgelesen. 310 Befehle werden in passende bl0kz-Blöcke übersetzt (vorher 118), die übrigen kommen als Platzhalter mit ihrem richtigen Namen.
- SAMMI-Import: Bei Animationen waren „weich hinein“ und „weich hinaus“ vertauscht. Das ist behoben.
- SAMMI-Import: Beim Flüstern waren Nachricht und Empfänger vertauscht, bei „Twitch: API Call“ saß die Antwort-Variable im falschen Feld. Beides ist behoben.
- SAMMI-Import: „String Replace All“ wurde als „String Replace“ übernommen und ersetzte dadurch nur den ersten Treffer. Das ist behoben.
- SAMMI-Import: Alle Trigger-Arten von SAMMI sind jetzt bekannt. Neu übersetzt werden Moderation (alle Aktionen, die bl0kz kennt), Umfrage, Vorhersage, Stream gestartet/beendet, Whisper, Ankündigung, Werbepause, Shoutouts, Combo, Power-ups, Watch Streak, automatische Belohnungen, geänderte Kanalinfos, Charity-Spende, Guest Star, EventSub-Status und eigene EventSub-Abos. Was bl0kz noch nicht kann, kommt als Platzhalter mit richtigem Namen.
- Trigger „Moderation“: Slow Mode, Emote-, Follower-, Sub-Modus und Unique Chat lassen sich jetzt getrennt nach „an“ und „aus“ wählen. Neu sind auch „Bann aufgehoben“, „Timeout aufgehoben“, „Raid abgebrochen“, „Begriff gesperrt“ und „Begriff entsperrt“.
- Trigger „Vorhersage“: Neu sind „Gewinner steht fest“ und „Abgebrochen“.
- Block „Trigger Pull Data“: Alle Pull-Werte aus SAMMI sind da (86 Trigger-Einträge, in SAMMI einzeln abgelesen), z. B. Abzeichen, Emotes, Namensfarbe, Antworten, Profilbild beim Raid, Schenker beim Geschenk-Abo, Umfrage- und Vorhersage-Ergebnisse. „Trigger Type“ liefert jetzt die gleiche Nummer wie in SAMMI, „Tier“ liefert „Tier 1“, „Tier 2“, „Tier 3“ oder „Prime“.
- Block „Trigger Pull Data“: Der Pull-Wert ist jetzt eine Liste zum Aufklappen und Suchen. Im Feld steht immer, wozu der Wert gehört, z. B. „Twitch Bits > Display Name“. Die Werte vom Trigger des Buttons stehen oben.
- SAMMI-Import: Im Event Log steht jetzt genau, was bl0kz anders macht als SAMMI (zum Beispiel fehlende Startwerte bei Animationen).
- Wichtig: Schon importierte Buttons ändern sich nicht von selbst. Dafür das Deck bitte neu importieren.

## Version 0.1.250 – 27.12.2026

- Gamepad: Positionen lassen sich mit Namen speichern (Reiter Controller, „Positionen“, nur 3D). Drehe den Controller in der Vorschau und speichere die Lage. Ein Klick auf eine Position zeigt sie in der Vorschau.
- Blöcke: Neuer Block „Gamepad: Move to Position“. Er dreht den Controller live in OBS an eine gespeicherte Position oder zurück in die Grundposition, mit Dauer, Bewegungsart und auf Wunsch zusätzlichen Umdrehungen.
- Gamepad: Beim Drehen wird der Controller nur noch so viel kleiner, wie nötig ist, damit er ins Bild passt.
- Blöcke: Ist bei den Gamepad-Blöcken die Dauer leer, gilt jetzt die Voreinstellung. Vorher lief die Animation dann gar nicht.

## Version 0.1.249 – 27.12.2026

- Gamepad: Das Rautenmuster auf den Sticks ist nicht mehr pixelig. Es kommt jetzt aus einer richtigen Textur, ist gröber und flimmert nicht mehr. Wird der Controller klein angezeigt, wird das Muster von selbst weicher. Die gestrichelte Linie um die Mulde ist weg, und die Kuppeln von PS3 und PS2 sind gleichmäßig matt.
- Gamepad: Der Farbverlauf nach unten hat zwei neue Regler. „Deckkraft unten“ bestimmt, wie durchsichtig das Plastik unten ist, „Höhe der Deckkraft“, bis wohin das reicht, unabhängig von der Farbe. Das geht auch ohne „Durchsichtiges Gehäuse“: Dann bleibt oben alles normal und nur der untere Teil wird durchsichtig.
- Gamepad: In der Vorschau lässt sich der Controller in 3D mit gedrückter Maustaste drehen, auch auf die Rückseite. Der Knopf oben rechts stellt ihn wieder gerade. Zwei Skalen oben und links zeigen, um wie viel Grad er gedreht ist. Oben links gibt es ein Achsenkreuz: An X, Y und Z lässt sich um genau eine Achse drehen. In der 2D-Ansicht ist das alles ausgeblendet.
- Gamepad: Solange ein Bild oder Skin gewählt ist, sind die Hände in der Vorschau ausgeblendet. So kommst du überall hin. In OBS ändert sich dadurch nichts.
- Gamepad: „Eigene Position“ im Reiter Controller unter „Bewegung“: Drehe den Controller in der Vorschau und übernimm die Lage. So steht er dann auch in OBS. Geht nur in 3D.
- Gamepad: Beim PS4- und PS5-Controller leuchtet das Touchpad beim Drücken komplett auf, nicht mehr nur als Punkt. In 3D leuchtete es beim PS4-Controller bisher gar nicht.
- Gamepad: Neuer Schalter „Finger auf dem Touchpad zeigen“ (PS4, PS5): Ein Punkt mit Schweif folgt deinem Finger, auch mit zwei Fingern. Der Controller muss dafür per USB-Kabel verbunden sein, per Bluetooth geht es nur, wenn zum Beispiel Steam läuft.
- Gamepad: Der Radius bei „Tasten leuchten“ geht jetzt bis 0. Dann färbt sich nur die Taste selbst, ohne Schein drumherum.
- Gamepad: Bilder und Skins sind getrennt. Skins sind Hintergründe und liegen immer unter den Bildern, jeder Bereich hat seine eigene Liste zum Hinzufügen und Sortieren.
- Gamepad: Bilder können „Auf beiden Seiten“ gezeigt werden, das Gegenstück gespiegelt oder gleich. Bei Skins lässt sich das Wiederholen des Bildes ausschalten.
- Gamepad: Beim durchsichtigen Gehäuse blieb nach jeder Änderung alter Speicher belegt. Das ist behoben.

## Version 0.1.248 – 27.12.2026
- Gamepad: Die Seite ist neu aufgeteilt. Die Controller stehen in größeren Kacheln, vier in einer Zeile, und Spieler 1 bis 4 stehen rechts untereinander.
- Gamepad: Klickst du auf einen Controller oder auf das Plus, öffnet sich ein Fenster mit großer Vorschau links und allen Einstellungen rechts. Schließen mit dem X, mit Escape oder mit einem Klick daneben.
- Gamepad: Jede Farbe steht jetzt direkt bei der passenden Einstellung unter „Aussehen“, z. B. die Farbe des Verlaufs beim Farbverlauf, immer vor den Reglern. Der Reiter „Farben“ fällt dadurch weg. „Tasten leuchten“ und „Richtungspfeil“ stehen jetzt auch dort.
- Gamepad: Jede Kachel hat unten rechts einen Knopf, der den Link für OBS kopiert.
- Gamepad: Der Reiter „Verhalten“ fällt weg. „Kippt beim Drücken“, Bewegungssteuerung und Leistung stehen jetzt unter „Controller“.
- Gamepad: Bis zu 8 eigene Bilder pro Controller. Klicke ein Bild direkt auf dem Controller an: ziehen verschiebt es, die Ecken ändern die Größe, der runde Griff dreht es. Das Mausrad ändert auch die Größe, die Pfeiltasten verschieben fein, Entf löscht.
- Gamepad: Die Bilder liegen als Ebenen in einer Liste und lassen sich durch Ziehen neu ordnen. Was oben steht, liegt vorn.
- Gamepad: Die Sticks sehen in 3D aus wie die echten: matt mit weichem Lichtschimmer, die Mulde glatt, der Ring mit feinem Rautenmuster (PS5, PS4, Xbox, Switch). PS3 und PS2 haben eine fein matte Kuppel. GameCube, N64 und Nunchuk sind glattes Plastik.
- Gamepad: Färbst du die Tasten um, behalten die Zeichen darauf ihre Farbe. Die Farbe der Zeichen stellst du getrennt ein.
- Hinweise unten in der Mitte (z. B. „Kopiert“) liegen jetzt immer über offenen Fenstern.
- Linke Leiste: Profilbild, Extensions, Einstellungen und der Punkt für die Version bleiben jetzt immer sichtbar, auch bei kleinem Fenster. Passen die Symbole darüber nicht alle hinein, kannst du sie mit dem Mausrad scrollen.
- Gamepad: In den Kacheln stand manchmal dauerhaft die einfache Zeichnung statt des echten Bildes. Das ist behoben. Die Bilder werden außerdem gemerkt und sind nach dem Start sofort da.

## Version 0.1.247 – 27.12.2026
- Gamepad: Beim Glow scheint das Licht jetzt von hinten durch das durchsichtige Plastik. Die Rückseite leuchtet auf und mischt sich mit der Farbe des Plastiks, die Kanten leuchten mit, Platinen und Motoren stehen dunkel davor. Der helle Streifen auf den Griffen ist weg.
- Gamepad: Durchsichtige Gehäuse sind innen nicht mehr grau. Wo keine Technik sitzt, sieht man die Rückseite in der Farbe des Plastiks, auch ohne Glow.
- Gamepad: „Dichte des Plastiks“ wirkt jetzt auf das ganze Gehäuse, wie bei echtem Plastik. Mehr Dichte heißt dunkler und satter statt milchig: Die Platine nimmt die Farbe des Plastiks an, die Motoren werden zu dunklen Schatten, und der Glow kommt schwächer durch. Die Farbe selbst kippt nicht mehr (Lila bleibt Lila).
- Gamepad: Schatten im Inneren (Ambient Occlusion). In Ecken und rund um Motoren und Platinen ist es dunkler, dadurch wirkt das Gehäuse tiefer (3D). Abschaltbar mit „Schatten im Gehäuse (Ambient Occlusion)“ unter dem durchsichtigen Gehäuse.
- Gamepad: Neuer Schalter „Auflösung und Bilder pro Sekunde begrenzen“ unter Verhalten › Leistung. Damit braucht die Anzeige in OBS weniger Rechenleistung.

## Version 0.1.246 – 27.12.2026
- Gamepad: Neuer Schalter „Glow um alles“ unter der Kontur. Der Controller (in 3D auch mit Händen) leuchtet nach außen, Größe, Stärke und Farbe sind einstellbar. Der Schein fällt auch auf die Kanten des Gehäuses.
- Gamepad: Durchsichtige Gehäuse haben jetzt eine sichtbare Wandstärke. An den Außenkanten und rund um Tasten und Sticks wird die Farbe satt und läuft nach innen weich aus, wie bei den durchsichtigen Handhelds der 90er. Gilt für alle Controller, in 3D und 2D.
- Gamepad: In der Live-Vorschau verdecken die beiden Knöpfe den Controller nicht mehr.

## Version 0.1.245 – 27.12.2026
- Gamepad: Die Kontur wird jetzt sparsamer gezeichnet, damit es in OBS nicht mehr ruckelt. In 3D zeichnet sie jetzt die Grafikkarte gleich mit dem Controller, vorher lief sie als langsamer Bildfilter über das ganze Bild. Sie sieht aus wie vorher, auch mit zweiter Kontur.
- Gamepad: Die Live-Vorschau in bl0kz lässt sich ausschalten (Knopf „Vorschau ausschalten“). Dann steht dort nur ein Standbild und bl0kz spart Rechenleistung. OBS ist davon nicht betroffen.
- Gamepad: Beim PS5-Controller wechseln die Tasten beim Drücken nicht mehr die Farbe.
- Gamepad: Beim durchsichtigen PS5-Controller flackert es unter dem Steuerkreuz und den Tasten nicht mehr.
- Gamepad: Unter den Sticks ist es jetzt dunkel statt in der Gehäusefarbe, zum Beispiel beim PS3-Controller.

## Version 0.1.244 – 27.12.2026
- Gamepad: Neuer Schalter „Akzente nicht durchsichtig“ beim durchsichtigen Gehäuse. Damit bleiben Teile in zweiter Farbe dicht: das schwarze Mittelteil beim PS5-Controller, die Rückseite bei PS4, Xbox One, Xbox One S und Elite und das Unterteil bei der Xbox 360. Die Farbe der Akzente stellst du unter „Farben“ ein.
- Gamepad: Das Innenleben von PS2, PS3 und PS4 ist nach neuen Fotos der Originale neu gebaut. PS2: eine grüne Hauptplatine mit beiden Sticks und davor die mintgrüne Schaltfolie. PS3: grüne Hauptplatine mit silbernem Funkmodul und eine durchsichtige Folie, von der man nur die türkisen Leiterbahnen sieht. PS4: die Schaltfolie ist jetzt ein schmales Band mit Aussparungen und einer Schlaufe um den Lautsprecher.

## Version 0.1.243 – 27.12.2026
- Gamepad: Das Innenleben beim durchsichtigen Gehäuse ist jetzt echt in 3D. Eine dünne Platine sitzt an ihrer richtigen Stelle, dazu Chips, Gummimatten, Stick-Module, Motoren, Schulterplatinen, Kabel, Akku und Schraubpfosten. Beim Kippen verschiebt sich alles wie im echten Controller, nichts biegt sich mehr.
- Gamepad: Die 2D-Ansicht zeigt beim durchsichtigen Gehäuse jetzt dasselbe Innenleben wie 3D, und das Plastik wirkt genauso durchscheinend.
- Gamepad: Die Kacheln zeigen jetzt ein echtes Bild deines Controllers, mit Modell, Farben, Händen und durchsichtigem Gehäuse. Vorher stand dort nur eine einfache Zeichnung. Das Bild erscheint kurz nach dem Öffnen und nach jeder Änderung.
- Gamepad: Alle Controller mit 3D-Modell haben jetzt ein eigenes Innenleben nach Fotos der Originale: PS1 bis PS5, Xbox 360, Xbox One, Xbox One S, Elite, NES, SNES, N64, GameCube, Wii mit Nunchuk, Switch Pro und die Joy-Cons.
- Gamepad: Beim durchsichtigen Joy-Con-Gehäuse bleibt der Griff schwarz, nur die Joy-Cons selbst sind durchsichtig.
- Gamepad: Die Tasten und Schultertasten gehen durch das Gehäuse bis auf das Gummi und bewegen sich beim Drücken mit.
- Gamepad: Die Vibrationsmotoren sitzen jetzt wie im echten Controller mitten im Griff und liegen schräg in Richtung der Griffspitze.
- Gamepad: Neues, sauberes 3D-Modell für den PS4-Controller (Modell von shaielwolf, CC BY 4.0), auch in 2D.
- Gamepad: Der Switch Pro Controller ist jetzt ein echtes 3D-Modell (Modell von PixelTaku, CC BY 4.0), auch in 2D.
- Gamepad: Der NES-Controller ist jetzt ein echtes 3D-Modell (Modell von donnichols, CC BY 4.0), auch in 2D. SELECT, START, B und A stehen wie beim Original auf dem Gehäuse.
- Gamepad: Bei Select, Start und Home geht der Daumen mit mehr Abstand über die Analogsticks, damit auch von der Seite nichts durch den Finger ragt.

## Version 0.1.242 – 26.12.2026
- Gamepad: Das Bild steht jetzt fest. Beim Drücken von Tasten und Bewegen der Sticks springt der Controller nicht mehr hin und her.
- Gamepad: Die Hände liegen fest am Controller. Bei Sticks, Steuerkreuz und Tasten bewegt sich nur noch der Daumen, die Zeigefinger bleiben auf L und R – bei allen Controllern.
- Gamepad: Die Zeigefinger liegen jetzt richtig über den Schultertasten statt am Rand daneben.
- Gamepad: Bei Select, Start und Home dreht sich die ganze Hand über den Controller. Sie bleibt dabei außen am Griff und der Daumen streckt sich bis zum Knopf, statt dass die Hand in das Gehäuse rutscht.
- Gamepad: Beim Nintendo 64 drückt jetzt die rechte Hand Start, die linke bleibt am mittleren Griff.
- Gamepad: Analogsticks leuchten nur noch selbst, die farbige Fläche darunter ist weg.

## Version 0.1.241 – 26.12.2026
- Gamepad: Durchsichtiges Gehäuse wie bei den bunten Controllern von früher, für alle Controller in 3D und 2D. Hinter dem getönten Plastik sieht man weich Platine, Chips, Kabel, Rippen und Motoren. Einstellbar wie echtes Plastik: Dichte (mehr Farbe, weniger Durchblick), wie milchig es ist und wie stark es leuchtet.
- Gamepad: Farbverlauf nach unten mit eigener zweiter Farbe. Zusammen mit dem durchsichtigen Gehäuse ist der Controller oben durchscheinend und wird nach unten dicht.
- Gamepad: Der Super-Nintendo-Controller ist jetzt ein echtes 3D-Modell (Modell von kwstasg, CC BY 4.0), auch in 2D.
- Gamepad: Die PS1 hat jetzt die Vertiefungen um Steuerkreuz und Tasten und ein runderes Steuerkreuz.
- Gamepad: L und R sitzen bei den PlayStation-Controllern mittig auf der Schulter.

## Version 0.1.240 – 26.12.2026
- Gamepad: Die Einstellungen sind jetzt in Reiter aufgeteilt: Controller, Aussehen, Verhalten, Farben, Bilder, Tasten und Vorlagen. Regler zu einem Schalter klappen erst auf, wenn du sie über den kleinen Pfeil öffnest.
- Gamepad: Der Link für OBS steht immer unten, egal welcher Reiter offen ist.
- Gamepad: Neuer Schalter „Tasten passen sich dem Gehäuse an“ unter Farben. Ausgeschaltet behalten die Tasten ihre Originalfarbe, auch wenn du das Gehäuse umfärbst.
- Gamepad: Finger und Controller werden oben nicht mehr abgeschnitten. bl0kz misst jetzt bei jedem Controller nach, wie viel Platz er mit Händen und Kontur braucht, und passt das Bild daran an.
- Gamepad: Ohne Hände sitzt jeder Controller genau in der Mitte, in 2D und in 3D.
- Gamepad: Bei starken Bewegungen (Gyro, Kippen) wandert das Bild sanft mit, damit der Controller nicht aus dem Bild ragt.
- Gamepad: Das kleine Bild der Wii-Karte zeigt jetzt Fernbedienung und Nunchuk statt eines falschen Gehäuses.
- Gamepad: Alle Controller stehen jetzt gerade vor der Kamera, mit und ohne Hände. Vorher war sie leicht nach rechts versetzt.
- Gamepad: Auf dem Gehäuse stehen jetzt die Texte der Originale, z. B. SELECT, START, ANALOG, SHARE, OPTIONS und BACK. Bei der Xbox 360 sind sie wie beim Original eingekerbt, mit den Zahlen 1 bis 4 um den Ring. Xbox One, Series 2 und PS5 haben ihre Symbole. Abschaltbar unter Aussehen.
- Gamepad: Texte und Zeichen auf den Tasten kannst du unter Farben selbst einfärben.
- Gamepad: Beim Bewegen eines Sticks wird nur noch die Kappe gefärbt, auf der der Finger liegt. Der untere Teil bleibt an seinem Platz, es entsteht kein Loch mehr.
- Gamepad: Die Zeichen auf den Tasten liegen jetzt richtig auf und rutschen beim Blick von oben nicht mehr nach unten (vor allem bei Xbox One S und X).
- Gamepad: PlayStation-Tasten nach Fotos der Originale angepasst: △○✕□ sind größer und feiner, die Tasten von PS4, PS3, PS2 und PS1 sauber rund und in der richtigen Größe. Die graue PS1 hat dunkle Tasten.
- Gamepad: Texte nach Fotos ausgerichtet, dazu L und R bei PS1, PS2 und PS3, die kleinen Pfeile um das Steuerkreuz der PS4 und eingelassene Zeichen beim GameCube.

## Version 0.1.239 – 26.12.2026
- Gamepad: Echte Wii-Fernbedienung am PC auslesen. Mit dem neuen Schalter „Echte Wii-Fernbedienung auslesen“ kommen Tasten, Nunchuk und Bewegung direkt von ihr, mit Motion Plus auch Drehungen nach links und rechts. Benutzt gerade ein anderes Programm die Fernbedienung, liest bl0kz nur mit

## Version 0.1.238 – 26.12.2026
- Gamepad: Bewegungssensor der Joy-Cons. Sind sie per Bluetooth mit dem PC verbunden, folgt die Anzeige ihrer Bewegung, links und rechts getrennt gelesen. Dafür gibt es den Schalter „Sensor der Joy-Cons einschalten“ unter „Bewegungssteuerung (Gyro)“
- Gamepad: Zeigst du als Bild die Wii, bewegt der linke Joy-Con den Nunchuk und der rechte die Fernbedienung

## Version 0.1.237 – 26.12.2026
- Gamepad: Beim Wii-Nunchuk drückt der Zeigefinger jetzt wirklich die beiden Tasten vorn (C und Z), in 3D und 2D. In Ruhe liegt er knapp über C
- Gamepad: Das eigene Logo wird jetzt direkt auf das Gehäuse gedruckt, in 3D und 2D. Es steht nirgends mehr ab, endet an der Gehäusekante und lässt Tasten, Sticks und Lichter frei
- Gamepad: Auf der Wii-Fernbedienung sitzt das Logo jetzt weiter unten, damit der Daumen es nicht verdeckt. Mit „Links / rechts“ lässt es sich auch auf den Nunchuk schieben
- Gamepad: Neu beim Logo: „Skin“. Dein Bild zieht sich dann über das ganze Gehäuse, vorn, an den Seiten und hinten. Tasten, Sticks und Lichter bleiben frei
- Gamepad: Logo und Skin lassen sich drehen, und das Logo darf viel größer werden. Neu geladene Bilder sind bis zu 1024 Punkte groß und damit schärfer
- Gamepad: Tasten-Farben umschaltbar zwischen „Original“ und „Eigene“. Bei „Eigene“ gibt es eine Farbe für alle Tasten und einzelne Farben für die vier Haupttasten, Steuerkreuz, Sticks und Schultertasten
- Gamepad: Xbox 360 neu gebaut (3D und 2D): scharfes Steuerkreuz mit Kragen, saubere Stick-Kegel, Leuchtring und Knöpfe in der Mitte, graues Unterteil und Farben wie beim Original. Auf der Mitteltaste ist bewusst kein Logo

## Version 0.1.236 – 26.12.2026
- Gamepad: Neu dabei: „Nintendo Wii – Fernbedienung + Nunchuk“ in 3D und 2D. Links liegt der Nunchuk in der Hand, rechts die Fernbedienung, und jede Hand bewegt sich einzeln mit ihrem Teil. Die Hand klappt für die unteren Tasten auf, die Finger bleiben liegen. Die Bewegung kommt aus den Sticks (rechter Stick = Zeiger) oder vom Sensor eines PS4-/PS5-Controllers
- Gamepad: Neuer Schalter „Bewegungssteuerung (Gyro)“ mit Stärke: Bei PS4- und PS5-Controllern liest bl0kz den echten Bewegungssensor, Controller und Hände drehen sich mit (am besten per USB-Kabel). Ohne Sensor bewegen die Sticks den Controller leicht
- Gamepad: Echte 3D-Modelle für „Xbox One S / One X“ und „Xbox 360“, neu dabei: „Xbox One S (weiß)“ und „Xbox Elite Series 2“ (alle auch in 2D)
- Gamepad: Die 2D-Ansicht zeigt jetzt die echte Form: PS1, PS1 mit Sticks, PS2, PS3, PS4, PS5, alle Xbox-Controller, GameCube, N64, Joy-Cons im Griff und einzelne Joy-Cons sind genau von vorn vom 3D-Modell abgezeichnet, mit weicher Schattierung. Farben, Logo, Leuchten und Kontur funktionieren wie bisher

## Version 0.1.235 – 26.12.2026
- Gamepad: Einzelne Joy-Cons: Die Hand auf der langen Seite dreht sich über den Joy-Con (links die rechte, rechts die linke Hand), ihre Finger greifen um das Ende herum. Sie steckt nicht mehr im Gehäuse
- Gamepad: Einzelne Joy-Cons: Die Zeigefinger liegen jetzt auf SL und SR und drücken sie, mit und ohne Aufsatz
- Gamepad: Einzelne Joy-Cons sind etwas kleiner, passend zu den Händen
- Gamepad: Das Band kommt am schmalen Ende des Aufsatzes heraus wie beim Original und geht nicht mehr durch die Finger. Liegt es still, kostet es keine Leistung mehr

## Version 0.1.234 – 26.12.2026
- Gamepad: Joy-Con links und Joy-Con rechts werden als einzelne Controller jetzt quer mit beiden Händen gehalten, so wie man zu zweit damit spielt. SL und SR sind die Schultertasten
- Gamepad: Aufsatz für die einzelnen Joy-Cons zuschaltbar, mit größeren Tasten für SL und SR. In 3D gehört ein Band dazu: Es läuft hinter der Hand zum Handgelenk und schwingt beim Drücken mit, ohne Hände hängt es am Aufsatz. Aufsatz und Band lassen sich einzeln ein- und ausschalten, die Farbe ist einstellbar
- Gamepad: Neuer Blickwinkel in 3D für VTuber: Man sieht den Controller, als stünde die Person vor einem. Neigung, Drehung, Schräglage und die Richtung der Unterarme sind einstellbar, passend zum eigenen Modell
- Gamepad: Mittel- und Ringfinger legen sich jetzt bei jedem Controller um die Rückseite, statt durch das Gehäuse zu gehen

## Version 0.1.233 – 26.12.2026
- Gamepad: Kontur um Controller, Hände und Ärmel (2D und 3D), damit sich alles besser vom Spiel abhebt. Farbe und Dicke einstellbar, eckig oder rund. Dazu eine zweite Kontur außen herum, auf Wunsch seitlich versetzt
- Gamepad: Der linke und der rechte Joy-Con der Switch 1 sind jetzt auch eigene Controller, jeweils mit einer Hand (2D und 3D)
- Gamepad: Bei den Joy-Cons der Switch 1 trifft der linke Daumen die Richtungstasten jetzt genau

## Version 0.1.232 – 26.12.2026
- Gamepad: Richtungspfeil an den Analog-Sticks (2D und 3D). Er dreht sich in die Richtung, in die du drückst, wird bei stärkerem Druck etwas größer und sitzt am Rand des Leuchtkreises. Größe und Abstand einstellbar, wahlweise unter oder über dem Finger
- Gamepad: Neues, viel saubereres 3D-Modell für PS3, PS2 und PS1 mit Sticks („SixAxis“ von JVaughan). Alle Tasten, Sticks und Schultertasten bewegen sich und leuchten einzeln. Das Modell ist auch deutlich leichter zu zeichnen
- Gamepad: Bei PS2 und PS1 mit Sticks ist der Analog-Knopf in der Mitte jetzt eckig wie Select
- Gamepad: Die Spieler-Lichter am PS3-Controller sitzen links oben wie beim Original. Bei PS3, Switch und Joy-Cons leuchtet das Licht des Spielers, der unter „Eingabe“ gewählt ist (Spieler 1 bis 4)
- Gamepad: Echtes 3D-Modell für die Joy-Cons der Switch 1 im Griff („Left Joy-Con“ von face3d, der rechte ist daraus gebaut). Alle Tasten, Sticks, L/ZL und R/ZR bewegen sich und leuchten, die Spieler-Lichter sitzen im Griff
- Gamepad: Bei den Joy-Cons der Switch 1 lassen sich linker Joy-Con, rechter Joy-Con und Griff einzeln einfärben (2D und 3D)

## Version 0.1.231 – 26.12.2026
- Gamepad: Farben, Logo und Regler reagieren viel schneller. Die Vorschau baut nicht mehr bei jeder kleinen Bewegung alles neu auf
- Gamepad in OBS: Die 3D-Anzeige braucht weniger Grafikleistung. Ruckelt sie neben einem Spiel, zeichnet sie von selbst sparsamer. Mit dem Schalter „Sparsam zeichnen“ geht das auch fest
- Gamepad in OBS: Zeichnet OBS ohne Grafikkarte, schaltet die 3D-Anzeige von selbst auf eine sparsame Darstellung. Auch kurze Tastendrücke sind dann zu sehen
- Gamepad in OBS: Kommt die Dauerverbindung zu bl0kz nicht zustande, holt sich die Anzeige die Tasten auf einem zweiten Weg
- Gamepad in OBS: Der Controller bleibt auch dann beweglich, wenn OBS als Administrator läuft und du ins OBS-Fenster klickst. Windows gibt bl0kz dann keine Tasten mehr, deshalb liest die Anzeige den Controller in OBS jetzt selbst mit. Notfalls nutzt sie das OBS-Plugin „input-overlay“
- Gamepad: Unter „Link für OBS“ steht, ob die Anzeige in OBS läuft, ob dort Tasten ankommen und was sonst zu tun ist
- Gamepad (3D): Die Hand dreht sich nur noch für Select, Start und Home über den Controller, nicht mehr bei den Sticks
- Drive around the bl0kz: Boost im Drift zieht nur noch halb so stark nach vorne
- Drive around the bl0kz: Gasgeben beim Rutschen zieht das Auto leicht nach vorne, solange man nicht einlenkt

## Version 0.1.230 – 26.12.2026
- Gamepad: Eigenes Logo auf dem Controller (PNG, SVG, JPG), in 2D und 3D. Größe und Platz sind einstellbar. Hat es höchstens 3 Farben, passt es sich an, wenn es auf dem Gehäuse schlecht zu sehen wäre (abschaltbar)
- Gamepad: Tastendrücke werden in OBS auch angezeigt, wenn OBS auf einem anderen PC läuft als der Controller. Dafür bl0kz auf beiden PCs öffnen, verbinden und „Controller dieses PCs ins Netzwerk senden“ einschalten; bl0kz weist darauf hin
- Gamepad: Die Animationen in OBS hängen nicht mehr vom Bildtakt der Browserquelle ab
- Gamepad: Es gibt immer nur ein leeres Feld zum Hinzufügen. Sobald ein Controller drin ist, erscheint daneben das nächste
- Gamepad: Controller lassen sich direkt am Feld mit dem Mülleimer löschen (zweimal klicken)
- Gamepad: „Modellpaket laden“ und die Hinweise zu den 3D-Modellen stehen jetzt unter Einstellungen › Über
- Drive around the bl0kz: Boost im Drift zieht das Auto kräftig nach vorne, statt es weiter seitlich rutschen zu lassen
- Drive around the bl0kz: Jede Tankstelle hat nach dem Benutzen drei Minuten Pause. Auf der Karte ist sie so lange grau und zeigt die Restzeit
- Drive around the bl0kz: Der Kasten mit der Tastenbelegung ist kleiner

## Version 0.1.229 – 25.12.2026
- Drive around the bl0kz: Fünf Tankstellen, je eine in Downtown, Coral, auf der Nordinsel, im Hafen und in Beach. Unter dem Dach durchfahren repariert das Auto und füllt den Boost ganz auf (danach 20 Sekunden Pause). Auf der Karte sind sie pink mit einer Zapfsäule
- Drive around the bl0kz: Auf Dächern von Häusern, Villen, Hallen und Containern kann man stehen, fahren und wieder herunterfahren. Vorher fiel man durch das Dach ins Haus
- Drive around the bl0kz: Keine unsichtbaren Hindernisse mehr in der Luft. Laternen, Ampeln, Palmen, Werbetafeln und Brückengeländer hören jetzt dort auf, wo man sie sieht

## Version 0.1.228 – 25.12.2026
- Gamepad: Kommt der Controller von einem anderen PC, übernimmt ein Schalter jetzt alle Einstellungen von dort: Controller, 3D-Modell, Hände, Farben, Leuchten und Tasten-Zuordnung. Schalter aus: Es gelten wieder die eigenen. Auf beiden PCs muss Version 0.1.228 oder neuer laufen
- Gamepad (3D): Die Hände stecken nicht mehr im Controller. Für Tasten in der Mitte wie Select und Start dreht sich die Hand über den Controller
- Gamepad: Ist eine Hand gerade beschäftigt (Steuerkreuz, Stick, Tasten, Schultertasten), drückt die andere Hand Select, Start oder die Home-Taste
- Farbwähler: bleibt immer ganz im Fenster
- Drive around the bl0kz: Ein Klick auf das bl0kz-Logo startet das Spiel
- Drive around the bl0kz: Der Boost lädt nur noch halb so schnell, beim Boosten selbst gar nicht, und zündet erst ab einem Viertel (Strich auf der Anzeige)
- Drive around the bl0kz: Einen Streifenwagen durch Rammen zerstören füllt den Boost sofort ganz auf
- Drive around the bl0kz: Neuer Boost-Sound. Beim Fahren im Netzwerk hörst du auch den Boost des anderen, wenn er an dir vorbeifährt
- Drive around the bl0kz: Boost-Anzeige beim großen HUD etwas kleiner

## Version 0.1.227 – 25.12.2026
- Drive around the bl0kz: Boost auf R1 (Tastatur: R). Er lädt sich beim Driften, knapp Vorbeifahren, Springen und auf der Gegenspur auf. Er schiebt kräftig an, die Spitze steigt um etwa 10 km/h, und aus dem Auspuff kommen blaue Flammen
- Drive around the bl0kz: Boost-Anzeige unten in der Mitte: Feuer auf einer Reifenspur, mit flimmernden Flämmchen und einer roten Spitze. Beim Laden blendet links ein weicher blauer Schein ein
- Drive around the bl0kz: Blinker als Schalter. Steuerkreuz runter (Tastatur: B): blinkt von selbst in die Richtung, in die du lenkst. Steuerkreuz hoch (Tastatur: N): Warnblinker. Das Zeichen steht neben dem Tacho
- Drive around the bl0kz: Fahren auf der Gegenspur gibt Punkte (20 pro Sekunde, höchstens 500 am Stück)
- Drive around the bl0kz: Drift, Sprung und Gegenverkehr erscheinen groß, werden dann kleiner und zählen weiter, solange es läuft

## Version 0.1.226 – 25.12.2026
- Drive around the bl0kz: Zu zweit im Netzwerk fahren. Sind zwei PCs über das bl0kz-Netzwerk verbunden, auf beiden „Zu zweit fahren“ › „Im Netzwerk“ öffnen und auf einem auf „losfahren“ klicken. Jeder hat sein eigenes ganzes Bild
- Drive around the bl0kz: Der andere Spieler ist auf der Karte als grüner Punkt zu sehen, auch im Splitscreen
- Drive around the bl0kz: Wartet jemand im Netzwerk auf dich, kommt auf dem anderen PC ein Hinweis
- Drive around the bl0kz: Schrift bei kleinem HUD und im Splitscreen dünner und feiner, damit sie nicht zuläuft. Die Uhr klebt nicht mehr am oberen Rand
- Gamepad: Leuchten beim Drücken einstellbar: Stärke, Radius und wie weich oder hart der Rand ist. Auf Wunsch leuchtet es auch über dem Finger
- Gamepad: Das Leuchten ist ab Werk größer, damit man die gedrückte Taste neben dem Daumen sieht. In 2D gibt es den Schein jetzt auch

## Version 0.1.225 – 25.12.2026
- Drive around the bl0kz: Splitscreen für zwei Spieler. „Zu zweit fahren“ erscheint im Startmenü und in der Pause, sobald ein Controller angeschlossen ist
- Drive around the bl0kz: Beide melden sich mit dem Gerät an, mit dem sie fahren wollen (Leertaste für die Tastatur, Start am Controller). Zwei Controller oder Tastatur und Controller
- Drive around the bl0kz: Bild übereinander oder nebeneinander, umschaltbar in der Pause
- Drive around the bl0kz: Jeder hat eigene Punkte, Schaden, Karte und Kamera. Die Polizei jagt den, der mehr angestellt hat. Die Buchstaben sucht man zusammen
- Drive around the bl0kz: Zu zweit werden Spiegelungen und Unschärfe automatisch verringert, damit es flüssig bleibt

## Version 0.1.224 – 25.12.2026
- Gamepad: Bis zu vier Spieler. Auf „Zuweisen“ klicken, Taste am Controller drücken, fertig. Jeder Controller behält seinen Platz, auch wenn er sich kurz trennt. Bei „Eingabe von“ wählst du dann Spieler 1 bis 4, auch von einem anderen PC. „Duplizieren“ nimmt gleich den nächsten Spieler.
- Gamepad: Vorlagen – speichere das ganze Aussehen eines Gamepads (Controller, 3D-Modell, Hände, Farben, Schalter) unter einem Namen und wende es auf andere an. Mit „Rückgängig“ kommst du zum vorherigen Aussehen zurück.
- Gamepad: Neuer Schalter „Farben vom gesendeten Controller übernehmen“ bei Eingabe von einem anderen PC. Er nimmt die Farben, die dort eingestellt sind, und zeigt Änderungen sofort. Ausgeschaltet gelten wieder deine eigenen Farben. Beide PCs brauchen mindestens diese Version.
- Gamepad: Beim N64-Controller hält die linke Hand den mittleren Griff jetzt locker von links unten. Der Daumen liegt entspannt auf dem Stick statt abgeknickt, und so liegt die Hand auch, wenn du nichts drückst.

## Version 0.1.223 – 25.12.2026
- Gamepad: Der PS5-Controller ist jetzt ein echtes 3D-Modell (von AHarmlessPotato, Lizenz CC BY 4.0), die gezeichnete 3D-Fassung ist weg. Steuerkreuz und rechte Tasten glänzen wie beim Original.
- Gamepad: Beim PS5-Controller lassen sich der weiße und der schwarze Teil getrennt einfärben.
- Gamepad: Unter „3D-Modell“ kannst du jeden Controller wählen, egal welchen du in der Hand hast. Er wird vollständig gezeigt; vorher mischten sich die Tasten zweier Controller.
- Gamepad: Die Finger liegen jetzt bei jedem Controller genau auf der gedrückten Taste, auch bei den 3D-Modellen und aus jedem Blickwinkel.
- Gamepad: Beim N64-Controller drückt der linke Daumen die Start-Taste, mit der Hand am mittleren Griff.
- Gamepad: Das weiße Feld oben links ist weg (das unsichtbare Hilfsfenster zum Lesen der Controller war zu sehen).

## Version 0.1.222 – 25.12.2026
- Gamepad: Neue Seite zwischen Streamplan und Sound Link. Lege in den Feldern beliebig viele Controller an – PlayStation, Xbox, Nintendo und Sega, 19 Stück – und zeige sie in OBS.
- Gamepad: Jeder Controller lässt sich in 2D oder 3D zeigen, mit oder ohne Hände (mit Ärmeln). Daumen und Zeigefinger drücken die Tasten wirklich mit.
- Gamepad: Einstellbar sind Kippen beim Drücken, Leuchten der Tasten, Beschriftung, Blickwinkel, Fingernägel (Länge und Farbe) und alle Farben (Gehäuse, Tasten, Haut, Ärmel).
- Gamepad: Controller mit Licht leuchten wie das Original, zum Beispiel der Rand am Touchpad beim PS5-Controller. Die Farbe kannst du ändern oder das Licht ausschalten.
- Gamepad: Jeder Controller hat seinen eigenen Link für OBS, in dem alle Einstellungen stehen. bl0kz trägt ihn auf Wunsch direkt in OBS ein und hält ihn dort aktuell.
- Gamepad: Tasten zuordnen – für jeden Controller einzeln, falls die falsche Taste leuchtet. Einzeln oder alle nacheinander.
- Gamepad: Eingabe von einem anderen PC. Auf dem Gaming-PC „Controller dieses PCs ins Netzwerk senden“ einschalten, auf dem Streaming-PC diesen PC als Eingabe wählen (beide mit demselben Netzwerk-Code).
- Gamepad: Sieben Controller sind als echte 3D-Modelle dabei: PS1, PS1 mit Sticks, PS2, PS3, PS4, Nintendo 64 und GameCube (Modelle von Reality_3D, isaaclehmann, synthetic worlds und Josevan Danusastra, Lizenz CC BY 4.0).
- Gamepad: Eigene 3D-Modelle lassen sich als Modellpaket laden.
- Blöcke: „Gamepad: Show/Hide“ blendet ein Gamepad mit Animation ein oder aus.
- Blöcke: „Gamepad: Switch in Browser Source“ zeigt in einer Browserquelle ein anderes Gamepad, der Link in OBS wird automatisch geändert.

## Version 0.1.221 – 25.12.2026
- Drive around the bl0kz: Rampen katapultieren wieder richtig: Das Auto hebt an der Kante mit seinem vollen Schwung ab, geradeaus, schräg und von der Seite, auch bei wenig Tempo

## Version 0.1.220 – 24.12.2026
- Drive around the bl0kz: Nach etwa einer halben Stunde verschwindet das 3D-Bild nicht mehr (der Speicher lief voll). Fällt die Grafikkarte kurz aus, geht das Spiel danach an derselben Stelle weiter
- Drive around the bl0kz: Unter Highscores stehen alle Aktionen, die Punkte geben
- Drive around the bl0kz: Rampen in den Parks sind von allen Seiten befahrbar, nichts blockiert mehr. Neue Rampen auf Parkplätzen und im Containerhof
- Drive around the bl0kz: Baustellen mit offenem Container am Straßenrand: hineinfahren und über drei steile Bretter abheben
- Drive around the bl0kz: Die Ufermauern sind niedriger, man kann darüber springen. Dahinter liegen Strände (viele neu oder breiter). Zurück in die Stadt geht es mit Anlauf über Sandrampen am Strand
- Drive around the bl0kz: Bei Regen enden Pfützen vor den Brücken nicht mehr mit einer geraden Kante
- Drive around the bl0kz: Im Wasser säuft der Motor nach fünf Sekunden ab, dann ist die Fahrt vorbei. Boote, Stege und Rettungstürme sind fest, Sonnenschirme fliegen weg
- Drive around the bl0kz: Punkte für Sprünge: je länger in der Luft, desto mehr (1 Sekunde 100, 2 Sekunden 285, höchstens 1500)
- Drive around the bl0kz: Der rechte Stick dreht die Kamera frei, wie „Umsehen“ am Handy
- Drive around the bl0kz: Sicht aus dem Auto etwas höher und ruhiger. Der linke und rechte Bildrand passt jetzt zur Breite des Autos
- Drive around the bl0kz: Beim Beschleunigen zieht das Auto weiter von der Kamera weg

## Version 0.1.219 – 24.12.2026
- Drive around the bl0kz: Mehr Gefühl für Tempo. Beim Losfahren zieht das Auto der Kamera davon. Bei weiterem Beschleunigen wird das Blickfeld weiter und das Auto wieder so groß wie im Stand, während am Rand alles schneller vorbeirauscht. Erst beim Langsamwerden geht die Kamera zurück. Abschaltbar unter Grafik › „Kamera bei Tempo“
- Drive around the bl0kz: Unschärfe bei Tempo: Ab 90 km/h verwischen Straße und Häuser zum Bildrand hin, das eigene Auto bleibt scharf. Abschaltbar unter Grafik
- Drive around the bl0kz: Die Kamera zittert bei hohem Tempo minimal mit
- Drive around the bl0kz: Pfützen und Spiegelungen liegen flach auf der Fahrbahn und ragen nicht mehr in die Räder
- Drive around the bl0kz: 1000 Punkte für die Höchstgeschwindigkeit (ab 140 km/h, einmal pro Fahrt)
- Drive around the bl0kz: Palmen sind am Tag grün statt golden
- Drive around the bl0kz: 25 Punkte, wenn du bei Tempo knapp an einem Auto vorbeifährst, ohne es zu berühren
- Drive around the bl0kz: Punkte für Drifts: je länger der Drift, desto mehr (1 Sekunde 40, 3 Sekunden 240, höchstens 1000). Die Punkte laufen während des Drifts mit
- Drive around the bl0kz: Autoscheiben flackern nicht mehr, der Glanz vom Blech darunter schien durch

## Version 0.1.218 – 24.12.2026
- Drive around the bl0kz: An den Brücken ist die Lücke zwischen Ufermauer und Geländer geschlossen (Eckpfeiler), der Bordstein läuft um die Ecke
- Drive around the bl0kz: Parkhaus neu aufgebaut: keine flackernden Flächen und keine Risse mehr in Boden und Decke, glatte Mauern neben den Auffahrten, kein Regen mehr unter der Decke

## Version 0.1.217 – 24.12.2026
- Drive around the bl0kz: „Gesucht“ steigt nur noch durch eigene Taten: in Autos fahren, Straßensperren durchbrechen oder vor der Polizei rasen. Wirst du gerammt, zählt das nicht mehr
- Drive around the bl0kz: Verstärkung trifft erst nach etwa 5 bis 15 Sekunden (Zufall) ein
- Drive around the bl0kz: Bonuspunkte werden angezeigt, wenn du sie bekommst (zum Beispiel +250 für „Entkommen“)
- Drive around the bl0kz: Rampen haben schräge Seiten aus Erde. Man kommt aus fast jedem Winkel hinauf, statt an einer Kante hängen zu bleiben
- Drive around the bl0kz: Stärker einschlagen beim Lenken: L1 (Xbox LB) oder Taste F gedrückt halten, auf dem Handy den Finger weiter über den Lenkkreis hinausziehen
- Drive around the bl0kz: Dritte Kamera, etwas weiter weg und höher. Kamera-Taste schaltet reihum: normal, weit, Kühlergrill
- Drive around the bl0kz (Handy): Knöpfe neu angeordnet und etwas kleiner, die Einstellung „Lenkung“ ist entfallen. Der Lenkkreis bleibt beim Lenken an seiner Stelle
- Drive around the bl0kz: Beim normalen Einlenken greifen die Reifen, das Auto rutscht nicht mehr endlos seitlich weg. Einen Drift gibt es, wenn du ihn auslöst: Bremse oder Handbremse mit Lenken, oder Burnout
- Drive around the bl0kz: Bei Regen wirbeln die Reifen links und rechts Wasser auf, je schneller desto mehr – auch bei den anderen Autos
- Drive around the bl0kz: Eigenes Logo auf dem Startbild, mittig in der oberen Hälfte (PC und Handy)
- Drive around the bl0kz: Spiegelungen auf nasser Straße sind dezenter. Je höher ein Licht am Gebäude sitzt, desto schwächer und verschwommener spiegelt es sich
- Drive around the bl0kz: Pfützen liegen nur noch auf der Fahrbahn, die Bordsteine sind wieder zu sehen. Rasen spiegelt nicht mehr, feuchter Asphalt zwischen den Pfützen nur noch leicht
- Drive around the bl0kz: Neues Menü „Grafik“ in der Pause: Spiegelungen, Spiegelungen Weite (Normal oder Weit), Pfützen, Schatten, Lackglanz und Auflösung
- Drive around the bl0kz: Spiegelungen blenden weich ein, statt aufzuploppen
- Drive around the bl0kz: Polizeiautos fahren nicht mehr durch stehende Autos hindurch und weichen ihnen aus
- Drive around the bl0kz: Das Scheinwerferlicht auf Rasen und Gehweg ist nicht mehr abgeschnitten

## Version 0.1.216 – 23.12.2026
- Drive around the bl0kz: Regentropfen fallen jetzt senkrecht an festen Stellen und zerplatzen dort. Beim Fahren kommen sie auf die Kamera zu, und je schneller man fährt, desto schräger ziehen sie zum Fluchtpunkt
- Drive around the bl0kz: Mauern, Häuser und Parkdecks halten Licht auf. Dahinter spiegelt sich nichts mehr im Boden
- Drive around the bl0kz: In Parkhäusern und Hallen bleibt der Boden trocken und es regnet nicht hinein. Nass sind nur das oberste Parkdeck und die offene Auffahrt
- Drive around the bl0kz: Laternen leuchten nicht mehr durch Parkdecks auf die Autos darunter
- Drive around the bl0kz: Höchstens sechs Polizeiautos statt sechzehn. Ab 50 % gesucht stehen ab und zu Straßensperren: in jeder Spur ein Absperrzaun, außen links und rechts je ein Polizeiauto mit Blaulicht. Die Zäune zerbrechen, wenn man durchfährt. Im Wechsel dazu stehen beide Polizeiautos in der Mitte und die Zäune links und rechts in den Lücken zum Bordstein. Der Verkehr hält vor der Sperre an
- Drive around the bl0kz: Wer ein Polizeiauto berührt, wird von ihm verfolgt, auch von den Wagen an der Sperre
- Drive around the bl0kz: Keine Mikroruckler mehr alle paar Sekunden. Das Spiel verwendet seinen Speicher jetzt wieder, statt ihn in jedem Bild neu anzulegen, und rechnet insgesamt schneller
- Drive around the bl0kz: Neonröhren und Leuchtschilder glühen richtig und spiegeln sich farbig auf der nassen Straße
- Drive around the bl0kz: Echtes Spiegelbild auf nasser Straße: Schaufenster, Fenster, Neonröhren und Schilder spiegeln sich in der richtigen Reihenfolge und als durchgehende, senkrecht verwischte Flächen
- Drive around the bl0kz: Die Straße sieht nasser aus: weichere Spiegelungen, Pfützen und feuchte Stellen, in denen sich der Himmel spiegelt. Palmen unterbrechen die Spiegelungen
- Drive around the bl0kz: Lichter auf Brücken liegen richtig auf der gewölbten Fahrbahn, und hinter der Kuppe spiegelt sich nichts mehr
- Drive around the bl0kz: Parkhausdecken sind auch von unten fest. Man wird nicht mehr nach oben durchgedrückt
- Drive around the bl0kz: Parkbänke stehen auf einem Betonsockel
- Easter Egg: Es gibt einen neuen Weg hinein, auch ohne Controller. Tipp: Das Logo links oben mag Aufmerksamkeit
- Easter Egg: Das Logo fliegt nicht mehr in die Mitte, das Spiel erscheint direkt mit seinem Titel
- Drive around the bl0kz: Startmenü am PC mit Losfahren, Uhrzeit, Regen und eigenem Namen für die Highscores. Bedienbar mit Maus, Pfeiltasten oder Controller
- Drive around the bl0kz: Scheinwerfer leuchten weiter und breiter und treffen jetzt auch Wände, Autos und Gegenstände. Das gilt auch für die anderen Autos
- Drive around the bl0kz: Jedes Auto hat nur noch einen Schatten, tagsüber von der Sonne, nachts von der nächsten Laterne
- Drive around the bl0kz: Glanz auf dem Lack wie bei alten Rennspielen: Himmel und Horizont spiegeln sich im Auto und gleiten in Kurven darüber, Laternen und Häuser ziehen beim Fahren von der Haube zum Heck
- Drive around the bl0kz: Viel weniger Pixel-Effekt: feinere Auflösung, glattere Oberflächen, weniger Raster. Kommt ein Gerät nicht mit, senkt das Spiel die Auflösung von selbst

## Version 0.1.215 – 23.12.2026

- Drive around the bl0kz: Saubere Sprünge landen jetzt auf den Rädern. Vorher kippte das Auto nach der Landung um, sobald es leicht schräg stand. Wer nur halb auf eine Rampe fährt oder seitlich gegen eine Mauer rutscht, überschlägt sich weiterhin.
- Drive around the bl0kz: Rampen haben keine unsichtbaren Sperren mehr, an denen das Auto hängen bleibt.
- Drive around the bl0kz: Sprünge und Überschläge machen nur noch wenig Schaden. Auf Dach oder Seite schaukelt man sich mit Lenken zurück auf die Räder; erst nach 3 Sekunden Liegen brennt das Auto.
- Drive around the bl0kz: In den Parkhäusern ist der Raum unter und hinter den Auffahrten zugemauert.
- Drive around the bl0kz: Vor jeder Fahrt wird geprüft, dass alle Buchstaben an erreichbaren Stellen liegen.
- Drive around the bl0kz: Steuerung für Touchscreens. Links irgendwo auflegen und ziehen lenkt, rechts sind Knöpfe für Gas, Burnout, Bremse und Handbremse. „Umsehen“ halten und rechts ziehen dreht die Kamera. In der Pause unter „Steuerung anpassen“ lassen sich Knöpfe verschieben, Größe und Lenkung einstellen oder alles auf einen Finger umstellen.
- Drive around the bl0kz: Menüs passen jetzt auch auf niedrige Bildschirme.
- Drive around the bl0kz: Uhrzeit wählbar (Zufall, Tag, Abend, Nacht) und Regen an oder aus. Zu finden im Pausenmenü unter „Uhrzeit und Wetter“, in der Handy-App auch auf dem Startbild
- Drive around the bl0kz: Bei Regen fallen Tropfen, es rauscht, die Straße ist nass und Lichter spiegeln sich senkrecht gezogen im Boden. Autos unterbrechen die Spiegelungen, wenn sie davor stehen. Umschaltbar: „Alle Lichter“ oder „Nur Autos und Ampeln“
- Drive around the bl0kz: Autos werfen Schatten, tagsüber von der Sonne, nachts von den Laternen, und halten das eigene Scheinwerferlicht auf. Blinker leuchten nur noch in ihre echte Richtung
- Drive around the bl0kz: Die Buchstaben BL0KZ liegen jetzt weit auseinander über die Karte verteilt, einer davon immer in einem Parkhaus
- Drive around the bl0kz: Laternen beleuchten die Autos. Dach, Haube und die zugewandte Seite werden hell, wenn man darunter durchfährt
- Drive around the bl0kz: Echte Ampeln mit drei Gläsern, die nur dem Verkehr entgegen zeigen, für den sie gelten
- Drive around the bl0kz: Neue Hindernisse zum Umfahren: dunkle Tonnen, Holzsperren mit Warnlicht, Pylonen sowie Stopp-, Bushaltestellen- und Tempo-Schilder
- Drive around the bl0kz: Fußgänger laufen erst kurz vor dem Auto weg und rufen nur „Oha“, wenn es sehr knapp wird
- Drive around the bl0kz: Die normale Musik und die Musik nach dem Entkommen sind vertauscht
- Drive around the bl0kz: Bei Touch-Steuerung bleibt die Karte unten rechts. Gas und Bremse liegen links davon, Burnout und Handbremse darüber

## Version 0.1.214 – 23.12.2026

- Easter Egg, Küstenstraße: In der Stadt sind die goldenen Buchstaben B L 0 K Z versteckt, bei jeder Fahrt woanders. Jeder gibt 1000 Punkte, alle fünf geben 2500 extra und du gewinnst. Oben rechts siehst du, welche du schon hast; ist einer ganz in der Nähe, blinkt er golden auf der Karte.
- Easter Egg, Küstenstraße: Driften mit Gas. Rutscht das Auto durch Lenken oder Bremsen, bringt Gas wieder Kraft auf die Straße und hält den Drift, statt nur Tempo zu verlieren.
- Easter Egg, Küstenstraße: Die kleine Karte zeigt am Rand, wo Norden ist.
- Easter Egg, Küstenstraße: Bild etwas feiner (720 statt 640 Bildpunkte breit).
- Easter Egg: Heißt jetzt „Drive around the bl0kz“ und ist vorerst die einzige Szene beim Konami-Code. Die anderen Szenen bleiben im Programm, erscheinen dort aber nicht.
- Easter Egg, Fahren: Auf den Grünflächen stehen Rampen. Das Auto springt, kann sich überschlagen und rollt über Dach und Seite. Bleibt es auf dem Dach oder der Seite liegen, fängt es an zu brennen.
- Easter Egg, Fahren: Zwei Parkhäuser mit drei Ebenen. Unten fährt man von einer Straße zur Parallelstraße hindurch, vom Dach kann man über die Straße springen. Auf der Karte sind sie mit P markiert.
- Easter Egg, Fahren: Select (Tastatur: C) schaltet auf die Sicht vom Kühlergrill.
- Easter Egg, Steuerung: Im Pausemenü umschaltbar zwischen „Gas X, Bremse Viereck“ und „Gas R2, Bremse L2“ (stufenlos). Umsehen geht immer mit dem rechten Stick, nach unten heißt zurückschauen. „Gas halten“ ist entfernt.
- Easter Egg, Anzeige: Größe im Pausemenü wählbar (Groß oder Klein). Punkte und gefundene Buchstaben stehen oben rechts.
- Easter Egg, Ton: Erschrockene Fußgänger rufen jetzt „Oha!“ mit der Stimme von sl1kz (acht Aufnahmen).
- Easter Egg, Fahren: Tempolimit 80 statt 60 km/h.
- Easter Egg, Fahren: Bei kaputten Autos stoßen Blech und Scheiben nicht mehr durcheinander und flackern nicht mehr. Brennende Autos haben richtige Flammen.

## Version 0.1.213 – 23.12.2026
- Easter Egg, Küstenstraße: Neue, etwa dreimal so große Karte nach dem Vorbild von Miami: Downtown mit Hochhäusern, Fluss mit drei Brücken, Villenviertel, lange Strandinsel mit Neon-Hotels, Nordinsel, Palminsel und Jachtinsel, verbunden über lange Brücken. Alles ist rundum geschlossen.
- Easter Egg, Küstenstraße: Hafen mit leeren Hallen zum Durchfahren, Containern, Kränen, Frachter und Kreuzfahrtschiff; Jachthafen, Leuchtturm und große Parkplätze zum Driften.
- Easter Egg, Küstenstraße: Seitengassen zwischen den Häusern und eine breite Strandpromenade mit Palmen, Bänken, Sonnenschirmen und Türmen der Rettungsschwimmer.
- Easter Egg, Küstenstraße: Die kleine Karte zeigt die neue Stadt samt Gassen und Hafenflächen. Verkehr und Polizei sind immer in deiner Nähe unterwegs.
- Easter Egg, Küstenstraße: Die Steuerung steht jetzt übersichtlich links in der Mitte, mit den richtigen Tasten als Symbol. bl0kz erkennt, ob ein PlayStation- oder Xbox-Controller angeschlossen ist oder du die Tastatur benutzt. In der Pause ist sie auch zu sehen.
- Easter Egg, Küstenstraße: Weiter entfernte Autos haben wieder sichtbare Räder.
- Easter Egg, Küstenstraße: Nach einem Totalschaden bleibt das Auto stehen und fährt nicht mehr rückwärts weiter. Tempo und Gang am Tacho sind kleiner und stehen mittig übereinander.
- Easter Egg, Küstenstraße: Dein Auto hat eine neu gezeichnete Front (runde Scheinwerfer in einem schmalen, durchgehenden Grill, flache Haube) und ein neues Heck mit je drei senkrechten Rücklichtern. Der Unterboden ist geschlossen. Beides folgt jetzt der Form der Karosserie, auch bei den anderen Autos.
- Easter Egg, Küstenstraße: Räder eiern bei Schaden nicht mehr.
- Easter Egg, Küstenstraße: Die Motorhaube reißt jetzt schon nach 3 Sekunden über 80 km/h ab.
- Easter Egg, Küstenstraße: Passanten haben Gesichter, zum Beispiel mit Schnauzbart, Vollbart oder Sonnenbrille, manche tragen eine Mütze.
- Easter Egg, Küstenstraße: Anfangs sind nur noch fünf Streifenwagen unterwegs, mit steigendem Gesucht-Level werden es bis zu sechzehn.
- Easter Egg, Küstenstraße: Rücklichter, Scheinwerfer, Blinker und Blaulicht bewegen sich jetzt mit dem Auto mit, wenn es sich neigt, nickt oder über den Bordstein fährt.
- Easter Egg, Küstenstraße: Richtig driften: Hältst du Gas und Lenkung, bleibt das Auto quer stehen, und die Lenkung bestimmt den Winkel. Beim Loslassen fängt es sich.
- Easter Egg, Küstenstraße: Neuer Schalter „Gas halten“ im Pausemenü. Einmal X antippen genügt, das Auto bleibt auf Gas, bis du bremst oder noch einmal tippst.
- Easter Egg, Küstenstraße: Das Gesucht-Level sinkt nicht mehr von selbst. Hängst du die Polizei ab, bleibt sie nicht stehen, sondern sucht weiter nach dir und verfolgt dich, sobald sie dich wieder sieht.
- Easter Egg, Küstenstraße: Neben der Strandmauer waren zwei Lücken, durch die man aus der Stadt fahren konnte. Sie sind geschlossen.

## Version 0.1.212 – 23.12.2026
- Easter Egg, Küstenstraße: Aufpralle anderer Autos bleiben hörbar an ihrem Ort und werden leiser, wenn du wegfährst. Vorher wanderte der Ton mit.
- Easter Egg, Küstenstraße: L3 (Tastatur: H) hupt, solange du drückst. Andere Autos haben ihre eigene Hupe, und manche hupen, wenn du zu schnell an ihnen vorbeifährst.
- Easter Egg, Küstenstraße: Verkehrsregeln. Autos halten bei Rot, warten, bis die Kreuzung frei ist, halten Abstand und fahren nicht mehr durcheinander hindurch. Ampeln haben jetzt auch Gelb.
- Easter Egg, Küstenstraße: Schaden mit richtigen Texturen an der getroffenen Stelle: Kratzer, Beulen, aufgerissenes Blech, gesprungene Scheiben. Lampen gehen einzeln kaputt und leuchten dann nicht mehr.
- Easter Egg, Küstenstraße: Motorhaube. Sie springt bei Frontschäden auf, klappert, schlägt bei Tempo gegen die Scheibe und reißt nach 3 Sekunden über 100 km/h ab. Darunter sieht man den Motor.
- Easter Egg, Küstenstraße: Neues Polizeiauto mit rotem und blauem Lichtbalken, weißen Türen mit „B0PD“ und weißem Dach. Reifen sind jetzt rundum geschlossen.
- Easter Egg, Küstenstraße: Tacho mit Drehzahl unten links, Tempo und Gang daneben. Alle Anzeigen und Meldungen in der Spielschrift, feiner gezeichnet und nur mit Schlagschatten.
- Easter Egg, Küstenstraße: Highscores mit den zehn besten Fahrten und deinem Profilnamen. Die Lautstärke stellst du jetzt im Pausemenü ein.

## Version 0.1.211 – 23.12.2026
- Easter Egg, Küstenstraße: Blinker. R1 halten (Tastatur: B) und lenken, dann blinkt das Auto vorne und hinten orange in die gelenkte Richtung.
- Easter Egg, Küstenstraße: Die Seitenblicke auf L2 und R2 sind getauscht (Tastatur: Q und E).
- Easter Egg, Küstenstraße: Eingeschlagene Vorderräder verschwinden nicht mehr halb im Radkasten.
- Easter Egg, Küstenstraße: Auch die anderen Autos blinken, bevor sie abbiegen.
- Easter Egg, Küstenstraße: Radkappen. Bei Aufprallen, durchdrehenden Reifen und langem Driften springen sie einzeln ab, rollen über die Straße und kippen irgendwann um. Darunter sieht man die Stahlfelge.
- Easter Egg, Küstenstraße: Mehr Drift beim vollen Einlenken, und dein Auto hält etwa ein Drittel mehr aus.
- Easter Egg, Küstenstraße: Zeit oben in der Mitte mit Hundertsteln. Schaden und Gesucht sitzen tiefer und haben die passende Schrift mit Schatten.
- Easter Egg, Küstenstraße: Geräusche auch dann, wenn die Szene von selbst fährt (ohne Musik), mit Lautstärke-Symbol rechts am Rand.
- Easter Egg, Küstenstraße: Schärferes Bild (640 statt 512 Bildpunkte breit), Werbetafeln und Luftschiff mit bl0kz-Titelbild, Rücklichter und ihr Lichtschweif verschwinden nicht mehr im Heck.
- Easter Egg, Küstenstraße: Unter den Fenstern des Autos kann man nicht mehr hindurchsehen.
- Startanimation: Beim Programmstart läuft jetzt immer der Himmel. Dschungelpfad, Schneeberg und Küstenstraße gibt es im Easter Egg.

## Version 0.1.210 – 23.12.2026
- Easter Egg, Küstenstraße: Echte Sounds. Anlasser, Leerlauf und ein Motor, dessen Tonhöhe durch alle Gänge mitgeht, Rollgeräusch, je zwei zufällige Brems- und Aufprallgeräusche, Hupen. Verkehr, Sirenen und Aufpralle kommen aus der richtigen Richtung, werden mit der Entfernung leiser und klingen beim Vorbeifahren höher und tiefer.
- Easter Egg, Küstenstraße: Hintergrundmusik, die sich der Lage anpasst (normal, Verfolgung, entkommen). Im Pause-Menü (Esc) lässt sie sich ausschalten.
- Easter Egg, Küstenstraße: Erschrockene Passanten rufen beim Ausweichen.
- Easter Egg, Küstenstraße: Das Spiel beginnt jetzt im Stand mit dem Anlassen des Motors.
- Easter Egg, Küstenstraße: Das Auto bleibt besser unter Kontrolle. Es kann sich noch quer stellen, verliert dabei aber schnell Tempo und fängt sich wieder. Ausbrechen lässt sich das Heck gezielt mit Dreieck.
- Easter Egg, Küstenstraße: Palmen, Laternen, Ampeln und Werbetafeln stehen direkt an der Bordsteinkante, auf allen Gehwegen kann man durchfahren.
- Easter Egg, Küstenstraße: Viele Passanten waren unvollständig (nur ein Rock oder gar nichts zu sehen). Jetzt sind alle wieder ganz da, laufen nicht mehr durch Mauern und gehen um ein stehendes Auto ruhig herum.
- Easter Egg, Küstenstraße: Die Sonne scheint nicht mehr durch Häuser. Verschwindet sie hinter einem Haus, blendet auch ihr Schimmer weich aus.

## Version 0.1.209 – 23.12.2026
- Easter Egg, Küstenstraße: Neuer Stadtteil auf einer Insel, verbunden über zwei gewölbte Brücken über das Meer. Verkehr und Polizei fahren auch dorthin, die Karte zeigt beide Stadtteile.
- Easter Egg, Küstenstraße: Zwei bl0kz-Werbetafeln standen mit den Pfosten auf der Fahrbahn, sie stehen jetzt auf dem Gehweg.
- Easter Egg, Küstenstraße: Der Tacho zeigt beim Höchsttempo jetzt 140 km/h. Das Tempolimit von 60 bezieht sich auf den Tacho.
- Easter Egg, Küstenstraße: Reifen und Bremsen neu berechnet. Viereck bremst am stärksten und bleibt lenkbar, Dreieck blockiert die Hinterräder und rutscht länger. Quer stehende Autos rutschen aus, statt abrupt anzuhalten. Der Rückwärtsgang kommt erst, wenn das Auto wirklich steht.
- Easter Egg, Küstenstraße: Reifenqualm ist dünner, damit man das Auto noch sieht.
- Startanimation, Küstenstraße: Am Bordstein und an Straßenkanten scheint der Himmel nicht mehr durch.

## Version 0.1.208 – 23.12.2026
- Startanimation: Neue Szene „Küstenstraße“ im Stil früher PlayStation-Autospiele: Fahrt im schwarzen 70er-Muscle-Car mit bl0kz-Kennzeichen durch eine eigene Küstenstadt, mit echter Fahrphysik (Drift, Gegenlenken, weiche Federung), Verkehr, Polizei, Kartonstapeln, Leuchtschildern und Luftschiff. Abends und nachts ziehen die Lichter in Kurven einen Schweif. Mal am Tag, mal bei Sonnenuntergang, zur blauen Stunde oder nachts. Auf den Gehwegen und Zebrastreifen sind Fußgänger unterwegs, die zur Seite rennen, wenn das Auto zu nah kommt.
- Easter Egg: Die Küstenstraße lässt sich selbst fahren. X startet das Spiel: freie, geschlossene Stadt, 5 Gänge, Zusammenstöße mit sichtbarem Schaden an allen Autos, Räder, die sich bei jedem Auto echt drehen, lenken, blockieren und einzeln federn, Polizei mit Blickfeld auf der Karte (verfolgt dich ab 60 km/h oder wenn du vor ihren Augen jemanden rammst), Anzeigen für Schaden und Gesucht, eigene Motor-, Reifen-, Crash-, Hupen- und Sirenengeräusche mit Lautstärkeregler rechts und ein Menü mit „Nochmal versuchen“.
- Easter Egg: L3 und R3 wechseln die Szene nach links und rechts.
- Startanimation: Im Schneeberg schimmert der Pinguin im Teich nicht mehr durch den Schnee davor.

## Version 0.1.207 – 23.12.2026
- Startanimation: Im Schneeberg läuft kein Pinguin mehr vor der Kamera mit. Dafür ist der Teich jetzt offenes Wasser, in dem ein Pinguin bis zum Bauch steht und planscht. Weiter hinten steckt ein anderer kopfüber im Schnee und strampelt. Auf dem Rundweg sind acht rote bl0kz-Münzen versteckt.

## Version 0.1.206 – 23.12.2026
- Home: Bei der versteckten Überraschung fliegt das Logo jetzt in einer weichen Bewegung genau an seinen Platz in der linken Leiste zurück. Vorher landete es daneben und sprang.
- Home: In der versteckten Überraschung wechselst du mit links und rechts die Szene (Pfeiltasten oder Steuerkreuz am Controller).
- Updates: Gibt es eine neue Version, geht kein Fenster mehr von selbst auf. Stattdessen wird der grüne Punkt unten links zu einer hüpfenden Kugel mit Pfeil. Ein Klick darauf zeigt das Update.
- WebView2: Beim Aktualisieren siehst du jetzt einen Balken mit geladenen MB und den aktuellen Schritt (laden, Windows-Nachfrage, installieren). Das gilt in bl0kz und im Installationsprogramm.
- Startanimation: Neue Szene „Schneeberg“ im Stil früher N64-Spiele: ein eigener Rundweg um einen verschneiten Berg mit Pinguinen, Blockhütte, gefrorenem Teich, Hängebrücke, Eisfall und drehenden bl0kz-Münzen. Himmel, Dschungelpfad und Schneeberg wechseln sich zufällig ab.

## Version 0.1.205 – 22.12.2026
- Speichern: Änderungen gehen nicht mehr verloren, wenn du bl0kz direkt danach schließt, neu startest oder aktualisierst. Dadurch waren zum Beispiel „Animationen“ beim nächsten Start wieder aus und die Icons der Startanimation fehlten.
- Startanimation: Neue Szene „Dschungelpfad bei Nacht“ im Stil alter PlayStation-Spiele, mit grober Auflösung wie damals (dadurch sehr sparsam), Gruben, Ruinen, Lianen, Bogenwurzeln, dichtem Blätterdach, bunten Pflanzen und Holzkisten. Sie kommt zufällig etwa bei jedem dritten Start, sonst siehst du den Himmel.
- Home: Es gibt eine kleine versteckte Überraschung für alle, die einen Controller angeschlossen haben und alte Spiele kennen.
- Speichern: Klappt das Speichern einmal nicht, sagt bl0kz jetzt Bescheid.

## Version 0.1.204 – 22.12.2026
- Startanimation: Die Icons fliegen jetzt auch herein, wenn in Windows die „Animationseffekte“ ausgeschaltet sind oder das Fenster beim Start erst etwas später erscheint. Ob die Animation läuft, bestimmt nur noch der Schalter „Startanimation“ unter Einstellungen › Aussehen.
- WebView2: Ist dieser Windows-Baustein für die Anzeige veraltet, bietet bl0kz beim Start an, ihn zu aktualisieren. Ein Klick lädt das Update direkt von Microsoft und installiert es. Den Knopf gibt es auch bei den Updates in den Einstellungen.
- Installation: Der Installer zeigt jetzt den bl0kz-Himmel mit Logo statt des alten Windows-Bilds. Ist WebView2 veraltet, fragt er, ob es mit aktualisiert werden soll.
- Fensterleiste: Neben dem Namen steht keine Version mehr. Du findest sie in den Einstellungen.
- Event Log: Im Bereich „System“ steht jetzt, ob die Startanimation lief und falls nicht, warum.

## Version 0.1.203 – 22.12.2026
- Updates: Nach dem Laden läuft ein Countdown von 10 Sekunden mit „Jetzt installieren“ und „Abbrechen“. Vorher startete bl0kz sofort neu.
- Updates: Was neu ist, siehst du jetzt beim ersten Start nach dem Update und kannst es in Ruhe lesen. Hast du Versionen übersprungen, stehen sie alle darin.
- OBS: Automatisch verbinden versucht es jetzt so lange, bis es klappt – auch wenn OBS erst nach bl0kz startet oder neu gestartet wird. Vorher gab es beim Start nur einen einzigen Versuch. Trennst du selbst, bleibt es getrennt.
- Popout-Deck: Beim Ziehen an der oberen Leiste bewegt sich jetzt das Deck-Fenster und nicht mehr das Hauptfenster.
- Fenster: Die linke Leiste geht jetzt nahtlos in die obere Fensterleiste über, der Inhalt hat eine runde Ecke. Der Name steht in der Mitte, das Symbol links ist weg. Die Leiste nimmt die Farben vom Theme an.
- Start: Neuer Ladescreen. Die Knöpfe der linken Leiste fliegen mit Tiefenunschärfe und leichtem Glow herein, kreisen um das Logo und springen an ihren Platz, sobald alles geladen ist. Ladebalken und Text stehen jetzt ganz unten. Dahinter ist ein 3D-Himmel, der bei jedem Start anders aussieht: kantige Planeten im Stil alter PlayStation-Spiele, Monde, Mondsichel, Sonne, Polarlichter, Sternennebel, Sternschnuppen und Farbstimmungen. Abschaltbar unter Aussehen › „Startanimation“.

## Version 0.1.202 – 22.12.2026
- Aktive Trigger: Ein Klick auf den Namen öffnet den Button und springt zur Zeile, die gerade läuft oder hängt. Bei Commands springt er zum Command. Das geht auch bei Warteschlangen und Cooldowns.
- Aktive Trigger: Unter dem Namen steht jetzt die aktuelle Zeile mit Nummer, z. B. „Zeile 12 · Wait For“, und ob sie noch auf ihr Delay wartet.
- Aktive Trigger: Neben dem Namen steht klein, aus welchem Deck der Button kommt (bei Commands die Gruppe).
- SAMMI-Import: Deck-Ordner aus SAMMI werden zu Gruppen. Dafür zusätzlich zur decks_data.json die Datei deck_folders.json auswählen (beide zusammen oder nacheinander).
- Event Log: Ein Klick auf einen Command-Eintrag scrollt jetzt bis zum Command.

## Version 0.1.201 – 22.12.2026
- Permissions: Bei Kanalpunkten, Bits, Subs und anderen Twitch-Events fragt bl0kz die Rolle (Mod, VIP, Sub) jetzt direkt bei Twitch ab, bevor etwas startet. Die Person muss dafür nichts im Chat geschrieben haben. Lässt sich die Rolle nicht prüfen, wird nicht ausgelöst.
- Permissions: Die Gruppen aus den Button-Optionen gelten jetzt auch für Kanalpunkte und andere Twitch-Events (vorher nur für Chat-Trigger). Anonyme Aktionen lösen nur aus, wenn „Alle“ erlaubt ist.
- Anzeige: Theme-Vorschau, Linien und Schalter-Schienen stimmen jetzt auch auf PCs mit veraltetem WebView2. bl0kz weist beim Start darauf hin, wenn WebView2 veraltet ist.
- SAMMI-Import: Helle Buttons bekommen dunklen Text (SAMMI speichert keine Textfarbe).
- SAMMI-Import: Wenn, Button stoppen und Schleife verlassen übernehmen jetzt alle Bedingungen mit UND/ODER (bis zu 6).
- SAMMI-Import: Importierte Buttons merken sich ihre Variablen zwischen den Läufen wie in SAMMI (z. B. Zähler), Startwerte werden übernommen, und laufende Delays pausieren, solange der Button wartet. Abschaltbar über die neue Button-Option „Wie in SAMMI“.
- SAMMI-Import: Trigger-Daten wie display_name und user_name liefern jetzt die richtigen Werte.
- SAMMI-Import: Neu übersetzte Trigger: Szene gewechselt, Stream gestartet/beendet, OBS verbunden, Timer, Raid, Follow, Abo, Geschenk-Abos und Hype Train.
- SAMMI-Import: Es fällt nichts mehr weg. Trigger, die bl0kz noch nicht kennt, stehen mit allen Daten im Button (lösen aber nicht aus), auch leere Decks und Buttons kommen mit.
- SAMMI-Import: Knöpfe „Next Deck“ und „Previous Deck“ werden übernommen und schalten wirklich um.
- SAMMI-Import: Button-Bilder werden übernommen, wenn die Dateien noch am alten Platz liegen.
- SAMMI-Import: In SAMMI ausgeschaltete Decks bleiben ausgeschaltet (vorher waren sie nach dem Import an).
- SAMMI-Import: Beim zweiten Import derselben Decks zeigen die Blöcke auf die neu importierten Buttons statt auf die alten.
- SAMMI-Import: OBS-Requests aus SAMMI funktionieren jetzt (auch mehrere in einem Block); vorher wurden sie falsch übernommen.
- SAMMI-Import: „Button ändern“ überschreibt den Text nicht mehr mit „-default-“ und ändert die Farbe nur noch, wenn das in SAMMI eingestellt war.
- SAMMI-Import: Text an eine Datei anhängen überschreibt die Datei nicht mehr.
- Blöcke: Neue Felder – „Create Source“ (Einstellungen), „Send OBS Request“ (nur ein Wert aus der Antwort), CSV „Set Box“ (Rechnen mit +=, -=, *=, /=).
- SAMMI-Import: Neu übersetzt aus Utilities › Miscellaneous: OBS Event Pull, HTTP Download File, URL Encode String, Date/Time Math, Diff und Duration, Send UDP Packet (ohne Buffer), Deck: Change Status und Get Status. „Overtime“ wird jetzt sicher in Millisekunden übernommen.
- SAMMI-Import: Neu übersetzt aus Utilities › Deck Commands: Deck App: Switch Deck, Wait For Input, Wait For Confirmation und Wait For Multiple Choice. Die Abfragen erscheinen am PC, noch nicht auf dem Handy.
- SAMMI-Import: Neu übersetzt aus Utilities › Sound Effects: Play Sound Effect, Stop, Change Volume und Change Speed.
- Blöcke: „Date/Time Duration“ liefert bei Ausgabe Sekunden, Minuten, Stunden … wie SAMMI ein Objekt (z. B. dauer.minute und dauer.second).
- Blöcke: „Wait For User Choice“, „Wait For User Input“ und „Wait for Dialog“ haben einen Timeout, „Wait for Dialog“ nimmt auch ein Array als Optionen. „Deck: Switch“ kann das Deck dabei aktivieren.
- SAMMI-Import: Neu übersetzt: Source Toggle Visibility und Filter Toggle Visibility.
- Einstellungen: „Interface“ heißt jetzt „Aussehen“.
- SAMMI-Import: Sprachbefehle aus SAMMI Voice kommen als Platzhalter-Trigger „Voice Command“ mit (lösen noch nicht aus). Der Haken „Nur im eigenen Chat auslösen“ wird übernommen.
- SAMMI-Import: Datums- und Zeitformate wie {DD}.{MM}.{YYYY} werden richtig umgewandelt (vorher blieb der Text leer).
- Variablen in JSON-Feldern: Texte mit Anführungszeichen, \ oder Zeilenumbrüchen (z. B. aus dem Chat) machen das JSON nicht mehr kaputt.
- Blöcke: „HTTP Request“ kennt jetzt alle Methoden wie SAMMI (zusätzlich CONNECT, HEAD, OPTIONS, TRACE) und läuft direkt über das Programm. Dadurch gehen auch Adressen, die der Browser-Teil bisher blockiert hat.
- Blöcke: „HTTP Request“ und „HTTP Download File“ haben den Haken „Async“ (nicht auf die Antwort warten). Text in [eckigen Klammern] bleibt in Datumsformaten unverändert.
- Blöcke: Neu „Deck: Switch“ (eine Liste wie in SAMMI: vorheriges Deck, nächstes Deck und alle eigenen Decks – im Hauptfenster, Popout und auf Handy/Dock).
- Blöcke: „Modify Button“ kann das Bild ändern, und die Schriftfarbe wirkt jetzt auch.
- Blöcke: „If Statement“, „Exit“ und „Break“ können mehrere Bedingungen haben.
- Buttons: Neue Option „Startwerte“. „Button overlap erlauben“ lässt Läufe jetzt wirklich gleichzeitig laufen (vorher brach der neue Lauf den alten ab).
- Timer-Trigger: ab 1 Sekunde (vorher mindestens 5).
- Themes: Das Standard-Theme nutzt wieder Montserrat und runde Formen.
- Interface: Sechs neue Formen (Leicht rund, Achteck, Blatt, Sprechblase, Pfeil, Fähnchen). Der Schalter für die Formen steht jetzt über allen Form-Einstellungen.

## Version 0.1.200 – 22.12.2026
- Motion-Blöcke: „Motion: Filter Settings“ springt nicht mehr von 0 auf 1, sondern läuft fließend. Alle acht Motion-Blöcke sind geprüft. Neu: Startwert bei „Motion: Alpha Filter“ und Startposition bei „Motion: Source Position“ (leer = aktueller Wert).
- Trigger: „Ort der Nachricht“ steht jetzt direkt im Twitch-Trigger statt in den Button-Optionen, neu mit „Am Ende der Nachricht“. Bestehende Trigger behalten ihre Einstellung.
- Trigger: Jeder Twitch-Trigger hat eigene Permissions (Gruppen, Nutzer, Whitelist/Blacklist), zugeklappt und leer. Leer = es gelten die Button-Optionen, gesetzt = der Trigger überschreibt sie.
- Trigger: Duplizieren über das Symbol rechts neben dem Namen.
- Buttons: Neue Option „Button overlap erlauben“. Ausgeschaltet wird ein erneutes Auslösen ignoriert, solange der Button läuft.
- Cooldowns: Die Cooldown-Nachricht kommt jetzt bei jedem erneuten Auslösen. Neu: „Wie oft pro Person und Cooldown“.
- Aktive Trigger: Neuer Reiter „Cooldowns“ mit allen laufenden Cooldowns (global und pro Nutzer), einzeln beendbar.
- Sanitizer: Neues Feld für eigene Wörter (eins pro Zeile), die aus dem Text entfernt werden.
- Neuer Block „Log Message“: schreibt einen eigenen Text ins Event Log.
- Event Log: Neuer Reiter „Historie“. Jeder Start hat eine eigene Log-Datei, die auch nach einem Absturz bleibt und sich dort öffnen und durchsuchen lässt. Neue Filter „SAMMI“ und „Log Message“.
- OBS: Neue OBS-Blöcke nehmen automatisch das erste verbundene OBS. Variablen gibt es immer auch pro OBS, z. B. obs.Streaming_PC.current_scene.
- SAMMI-Import: Abfrage, welches SAMMI-OBS zu welchem bl0kz-OBS gehört – gilt für Blöcke und Variablen (global.Main.current_scene wird zu obs.<dein OBS>.current_scene).
- SAMMI-Import: „Twitch Chat Message“ wird zu „Chat-Nachricht“ mit dem richtigen Ort (Sternchen vorn/hinten), Rollen und Benutzername.
- SAMMI-Import: Kein falscher Block „Overtime“ mehr oben im Button. „dB nutzen“ wird übernommen. Neu übersetzt: Ankündigung, Flüstern, Kanal ändern, Log-Eintrag, Deckkraft-Überblendung, Extension-Trigger und SAMMI-Start.
- SAMMI-Import: Decks nur noch über „SAMMI-Datei wählen“ (Textfeld entfernt); Deck-Dateien werden zuverlässiger erkannt.
- Decks: Auch Decks mit vielen Reihen und Spalten passen in den Rahmen. Gruppen lassen sich überall einsortieren, auch ganz oben. Nach „Zurück“ bleiben Position der Liste und angeklickter Button erhalten.
- Content Creator: Wird bei geänderter Programmgröße an der richtigen Stelle angezeigt.
- Updates: Schutz davor, dass nach einem Update alte und neue Programmteile gemischt geladen werden. Der gestrichelte Rahmen leerer Felder ist in jedem Theme sichtbar.

## Version 0.1.199 – 20.12.2026
- SAMMI-Import: Buttons aus SAMMI lassen sich jetzt übernehmen. Im Leer-Platz-Menü „Button aus JSON-Datei einfügen …“ gibt es oben die Auswahl „bl0kz | SAMMI“ (ein einzelner SAMMI-Button als Datei oder Text). Unter Decks › „Deck oder Paket importieren …“ gibt es „SAMMI Import“ mit Dateifeld und JSON-Textfeld für die ganze decks_data.json oder einzelne Buttons; danach geht es wie bei einem Paket weiter (Übersicht, neues Deck oder zusammenführen).
- SAMMI-Import: Übersetzt werden die Blöcke samt Kategorien, Wenn/Sonst, Switch/Fall, Wiederholen, Delay, ausgeschalteten Befehlen, Farben, Chat-Befehl-, Kanalpunkte- und Bits-Triggern. Was sich nicht übersetzen lässt (unbekannte Befehle, Extension-Befehle), bleibt als ausgeschalteter, deutlich benannter Platzhalter mit allen Originaldaten im Button.
- SAMMI-Import: Schlüssel und Passwörter von Extensions werden mit in die Buttons übernommen, damit sie nach dem Import laufen – sie stehen nur in deinen Daten auf deinem PC.
- Event Log: Jeder SAMMI-Import schreibt einen genauen Bericht (Typ „SAMMI“): Anzahl sauber/teilweise/ohne Gegenstück pro Button und Deck, dazu eine Liste aller Lücken mit Befehlsnummer und Feldnamen. Werte, Schlüssel und Tokens stehen nie im Log – die Datei kann gefahrlos geschickt werden.

## Version 0.1.198 – 20.12.2026
- Event Log: Neuer Reiter „SAMMI-Import“. Er vergleicht alle 154 Befehlsarten aus deinen SAMMI-Decks (15.352 Befehle) mit den bl0kz-Blöcken und zeigt pro Befehl, ob er passt, nur teilweise passt, fehlt oder noch nicht entschlüsselt ist – mit Filter, Häufigkeit und den fehlenden Feldern. Der Bericht lässt sich kopieren oder als CSV speichern. (Vorbereitung für den SAMMI-Import.)
- Schriften: Die Überschriftschrift „Society“ wirkt jetzt nicht mehr größer als die anderen Schriften – ihre Großbuchstaben waren etwa 14 % höher und die Schrift etwa 7 % breiter als bei Montserrat. Sie wird jetzt auf 92 % angepasst, sodass sie bei gleicher Schriftgröße so groß wirkt wie die anderen.

## Version 0.1.197 – 20.12.2026
- Themes (Form): Aktive Chips oben in der Leiste (Test-Trigger, Aktive Trigger, Event Log, Globale Variablen) behalten jetzt ihre Form (Rau, Abgeschrägt, Schräg, Pille, Eckig), und die farbige Kontur folgt der Form statt abgeschnitten zu werden.
- Schriften: Neue Überschriftschrift „Society“ (frei lizenziert, Entwurf von HiveHead) ist jetzt der Standard statt Montserrat – auch bei bestehenden Einstellungen einmalig umgestellt (Einstellungen › Interface › Schrift, Stilart „Plakativ“). Die Ziffer 0 hat zwei Augen wie im bl0kz-Logo; fehlende Zeichen (ä ö ü Ä Ö Ü ß , - : ; · … + / Anführungszeichen) wurden im gleichen Stil ergänzt (die Punkte bei Ä Ö Ü ä ö ü sind eckige Klötzchen im Stil der Schrift, große Umlaute etwas niedriger gezeichnet, damit sie nicht höher werden als ein H). Für Klammern, %, & und ähnliche Zeichen springt die Ersatzschrift Montserrat ein.

## Version 0.1.196 – 20.12.2026
- Block-Editor: Blöcke und Gruppen sind jetzt einfarbig und undurchsichtig (keine Verläufe, keine Durchsichtigkeit mehr). Auf jeder Verschachtelungsebene sehen sie gleich aus und ändern ihre Farbe nicht mehr mit dem Theme.
- Block-Editor: Hintergrund des Editors folgt dem Theme (leicht in der Button-Farbe getönt), die Zeilenzahlen sind immer gut lesbar.
- Block-Editor: Schrift in den Blöcken ist fest (hell auf dunklen Blöcken). Eingabefelder in den Blöcken richten sich nach dem Theme; die gelben Wert-Felder behalten ihre gelbe Umrandung mit passendem Hintergrund.
- Einstellungen › Schrift: Neue Schrift-Auswahl mit großer Vorschau. Links wählst du oben „Überschriften“ oder „Texte“, daneben die Stilart als feste Liste und die passenden Schriften, jede in ihrer eigenen Schrift. Rechts siehst du sofort, wie Überschriften, Zahlen, Text, Chips, Schalter, Eingabefeld und Buttons damit aussehen. Die Vorschau ist so hoch wie die Liste.
- Schriften: 46 neue Schriften sind fest in bl0kz eingebaut (funktionieren ohne Internet), jetzt insgesamt 86. Neue Stilarten: Handschrift, Schmal & Kompakt, Comic & Verspielt, Gothic & Fantasy, Sci-Fi & Tech. Neu für Texte: Poppins, Open Sans, Roboto, Figtree, Plus Jakarta Sans, Sora, Urbanist, Barlow, Karla, Space Mono, IBM Plex Mono, Fira Code, Bitter, Libre Baskerville.
- Themes: Das bisherige helle Theme mit Rosa-Akzent heißt jetzt „Rosé“ (rosa Töne, Schrift Playfair Display/Nunito). Neu: „Hell“ als neutrales helles Theme (Grau-Weiß mit ruhigem Blau als Highlight, Schrift Inter).
- Helle Themes: Blöcke werden hell eingefärbt (Pastellton der Kategoriefarbe) mit dunkler Schrift, dazu dunkle Schilder (OBS, IF, REPEAT …) und grüne Aktiv-Punkte.
- Helle Themes: Buttons im Editor (Filter, Folgen, Variablen, Speichern) und weitere dunkle Buttons folgen jetzt dem Theme.

## Version 0.1.195 – 20.12.2026
- Kopfleiste: „Aktive Trigger“ – Punkt und Zähler übernehmen jetzt die Farben des Themes (vorher immer gleiche Farbe, im hellen Theme schlecht lesbar).
- Themes: „Wald“ heißt jetzt „Mint“ (Anthrazit mit Mint als Akzent, wie bisher). Eigene Themes, die auf Wald aufbauen, bleiben unverändert.
- Einstellungen › Interface › Theme › Größe und Form (neu): Programmgröße (80–150 %), Dichte (Kompakt/Normal/Luftig), Eckenrundung (Eckig/Normal/Extra rund) und Glow-Stärke (Aus/Schwach/Normal/Stark) – dazu „Größe und Form zurücksetzen“. Die Programmgröße wirkt wie Zoomen im Browser.

## Version 0.1.194 – 20.12.2026
- Themes: Neues helles Theme „Hell“ (heller Hintergrund, dunkle Schrift, pinker Akzent, Schrift Outfit/Inter). Texte, Linien, Schatten und Status-Farben richten sich jetzt nach dem Theme.
- Einstellungen › Interface › Theme: Eigene Themes – das aktuelle Aussehen (Farben, Formstil, Schriften) unter einem Namen speichern, später wieder wählen, umbenennen, mit dem jetzigen Aussehen überschreiben und löschen (zweiter Klick zur Sicherheit).
- Einstellungen › Interface › Theme: Themes als Datei exportieren und importieren, um sie zu teilen. Importierte Dateien werden geprüft, ungültige Farben oder Werte werden abgelehnt.
- Designer und Content-Creator-Player bleiben auch beim hellen Theme dunkel (kommen später).

## Version 0.1.193 – 20.12.2026
- Schriften: 11 weitere Schriften eingebaut (Raleway, Josefin Sans, Work Sans, Oswald, Anton, Lilita One, Indie Flower, Kaushan Script, Allura, Alex Brush, Silkscreen) – zusammen 40, alle auch ohne Internet.
- Einstellungen › Interface › Schrift: Die Auswahl besteht jetzt aus Vorschau-Kacheln (4 pro Zeile) statt aus einem Dropdown – jede Schrift ist in sich selbst geschrieben, ein Klick wählt sie. Bei den Überschriften gibt es alle 40, bei den Texten nur die gut lesbaren.

## Version 0.1.192 – 20.12.2026
- Themes › Formstil: Nur das Theme „Standard“ hat jetzt die unruhigen Formen bei Hover und Aktiv. Alle anderen Themes sind rund; den Formstil kannst du in den Einstellungen › Interface selbst aussuchen.
- Einstellungen › Interface: Neue Zeile „Formstil zurücksetzen“ – setzt den Formstil auf den des gewählten Themes zurück.
- Linke Leiste: Unter Home sitzt jetzt ein kurzer Trennstrich. Alle Symbole darunter (Decks, Commands, Soundboard, Statistiken, Content Creator, Streamplan, Sound Link, OBS Studio) lassen sich mit der Maus an eine andere Stelle ziehen; ein rosa Strich zeigt, wo das Symbol landet. Home, Profil, Extensions und Einstellungen bleiben fest. Die Reihenfolge wird gespeichert (auch in der Profil-Sicherung) und lässt sich in Einstellungen › Interface zurücksetzen.
- Schriften: 27 neue Schriften sind fest in bl0kz eingebaut (funktionieren ohne Internet): Nunito, Quicksand, Rubik, DM Sans, Space Grotesk, Outfit, Lexend, Manrope, Fredoka, Comfortaa, JetBrains Mono, Lora, Playfair Display sowie die Zierschriften Dancing Script, Pacifico, Great Vibes, Lobster, Sacramento, Parisienne, Caveat, Orbitron, Cinzel, Righteous, Audiowide, Bungee, Bebas Neue und Press Start 2P (zusammen mit Inter und Montserrat 29).
- Einstellungen › Interface: Neuer Bereich „Schrift“ mit getrennter Auswahl für Überschriften (alle Schriften) und Texte (nur gut lesbare) und „Schriften zurücksetzen“. Die Wahl wird mit dem Profil gespeichert und exportiert.
- Themes: Jedes Theme bringt jetzt eine passende Schrift mit (Standard: Montserrat und Inter). Neues Theme „Rosa“ mit Schreibschrift (Dancing Script) für Überschriften und Nunito für Texte.

## Version 0.1.191 – 20.12.2026
- Fehler behoben: Wer im Deck-Editor die Farbe eines Buttons änderte, veränderte dadurch die Button-Farbe des ganzen Programms (die Theme-Einstellung „Buttons“ teilte sich den Namen mit der Button-Farbe im Editor) – und es blieb gespeichert. Die Theme-Einstellung heißt jetzt anders und ist vom Editor getrennt. Stand Version 0.1.190: Die Buttons-Farbe in den Einstellungen › Interface musst du einmal neu wählen oder ein Theme anklicken.

## Version 0.1.190 – 20.12.2026
- Themes › Formstil: Aktive Einträge und überfahrene Flächen bekommen die Form des Themes – Standard „Unruhig“ (wie ein Pinselstrich, jede Fläche leicht anders), Wald „Ecken ab“, Sonnenuntergang „Schräg“, Mitternacht „Kapsel“, Hoher Kontrast „Eckig“, Graphit „Rund“. Gilt für Menüpunkte in den Einstellungen, aktive Decks und Gruppen, die Chips in der oberen Leiste und die Symbole der linken Leiste.
- Einstellungen › Interface: Neue Auswahl „Formstil“ und der Schalter „Formen bei Hover und Aktiv“. Aus = überall normale runde Ecken.
- Die pinken Buttons mit Glow behalten ihre normale Form.

## Version 0.1.189 – 20.12.2026
- Themes: Jedes Theme bringt jetzt auch eigene Textfarben (Haupt-, gedämpfter Text, Links) und eine eigene Tönung mit. Dadurch sind Schrift, Links, die obere Leiste (Test-Trigger, Event Log …) und alle getönten Flächen nicht mehr lila, sondern passen zum Theme. Gilt auch im Designer und im Content Creator.
- Theme „Wald“: Jetzt Anthrazit mit kräftigem Mint als Highlight, dunkler Schrift auf Mint und feinem Rauschen (3 %).
- Einstellungen › Interface › Rauschen: Neue Auswahl Aus / Fein (2 %) / Mittel (3 %) / Stark (6 %). Feine Körnung über dem ganzen Fenster; die Themes bringen ihre eigene Stärke mit.

## Version 0.1.188 – 20.12.2026
- Einstellungen › Interface › Theme: Sechs fertige Themes zum Anklicken – Standard, Mitternacht, Wald, Sonnenuntergang, Graphit und Hoher Kontrast. Ein Klick ändert die Flächen, die Highlight-Farbe, die Hover-Farbe und die Schrift auf Highlight im ganzen Programm (auch im Designer und im Content Creator).
- Einstellungen › Interface › Flächen: Neue Farbfelder für Hintergrund, Karten und Seitenleisten, Menüs und Pop-ups sowie Buttons. Linien und Schalter-Schienen leiten sich automatisch von der Button-Farbe ab.
- Profil-Export: Die neuen Flächenfarben werden mit den anderen Darstellungs-Einstellungen exportiert und importiert.

## Version 0.1.187 – 20.12.2026
- Oberfläche: Pinke Highlight-Buttons (Speichern, Übernehmen, Als Bild speichern …) leuchten wieder mit weichem Schein, beim Drüberfahren etwas stärker. Der Schein folgt der eingestellten Highlight-Farbe.
- Einstellungen › Interface: Neuer Schalter „Highlight-Buttons leuchten“ unter „Glow-Effekte“ (gilt auch im Designer).
- Streamplan Designer › Vorschau: Der Player steht ganz oben. Darunter sitzen in einer Reihe Info (links), Zurück und Wiederholen (Mitte, nur Symbole) und die Lupe (rechts). Zwischen dieser Reihe und den Format-Buttons gibt es eine Trennlinie.
- Streamplan Designer › Formate: Die Buttons zeigen nur noch das Symbol und die Auflösung (9:16, 4:5, 1:1). „Story“, „Beitrag“ und „Quadrat“ stehen nur noch als Hinweis beim Drüberfahren.
- Streamplan Designer › Ausgewähltes Objekt: „Größe“ und „Drehung“ lassen sich jetzt wie die anderen Felder ändern, indem man auf den Namen drückt, hält und die Maus nach links/rechts zieht.

## Version 0.1.186 – 20.12.2026
- Streamplan Designer › Zurück/Wiederholen: Neue Buttons „Zurück“ und „Wiederholen“ (auch Strg+Z und Strg+Y). Alle Schritte werden gemerkt, bis der Designer geschlossen wird.
- Streamplan Designer › Speichern/Verwerfen: Unten rechts steht jetzt „Ungespeicherte Änderungen“ (oder „Alles gespeichert“) mit den Buttons „Verwerfen“ und „Speichern“. Änderungen werden erst mit „Speichern“ übernommen; „Verwerfen“ geht auf den Stand beim Öffnen zurück (und lässt sich mit „Zurück“ rückgängig machen).
- Streamplan Designer › Schließen: Ein Klick neben den Designer oder auf das ✕ schließt ihn nicht mehr, solange ungespeicherte Änderungen da sind – stattdessen blinken „Speichern“ und „Verwerfen“.
- Streamplan Designer › Buttons umbenannt: „Mittig“ heißt jetzt „Vertikal zentrieren“, „Automatisch anordnen“ heißt „Alles mittig zentrieren“.
- Streamplan Designer › Kategorie-Cover: Die Cover werden jetzt in größerer Auflösung von Twitch geladen (vorher nur 52×72 Pixel, das war zu wenig) und in mehreren sauberen Schritten auf die Zielgröße verkleinert. Dadurch sind sie in jeder Größe scharf, ohne zu verwaschen oder zu „zu scharf“ (Treppen/Flimmern) auszusehen.
- Streamplan Designer › Banner-Bilder: Bilder „Über Banner“ lassen sich jetzt drehen – Bild anklicken und am runden Griff ↻ über dem Bild ziehen (rastet bei 0°/90° ein, mit Strg/Cmd frei), oder unten im Feld „Drehung“ eintippen. „Rotation zurücksetzen“ stellt das Bild wieder gerade. Glow und Lichter folgen der Drehung. Hintergrund-Bilder lassen sich nicht drehen.
- Streamplan Designer › Kategorie-Cover: Neue Einstellungen für Rahmen (Farbe, Stärke, Rundung der Ecken; Stärke 0 = kein Rahmen), Schatten (Farbe, Abstand, Weichheit, Winkel), Versatz (Kopie des Covers in eigener Farbe, Länge, Winkel) und Glow (Farbe, Weichheit, Stärke). Schatten und Versatz zeigen immer in dieselbe Richtung, auch wenn das Cover gedreht ist. Standard sieht aus wie vorher.
- Streamplan Designer › Eigene Bilder: Der Bereich „Logo“ heißt jetzt „Eigene Bilder“. Du kannst beliebig viele Bilder hinzufügen (Logo, Grafik, Sticker, großes Hintergrundbild), jedes mit Vorschaubild, Größe bis 2000 % (vorher höchstens 150 %, und das Bild wurde ins Plakat gezwungen – jetzt darf es auch darüber hinausragen), Drehung, Deckkraft, Ebene (unter oder über dem Streamplan), Schatten, Versatz und Glow. Bilder lassen sich im Vorschaubild anklicken, ziehen, drehen und an den Ecken skalieren, einzeln ein- und ausschalten und entfernen. Dein bisheriges Logo wird automatisch als „Bild 1“ übernommen (gleiche Größe, Lage und Ebene), auch in gespeicherten Vorlagen. Neue Bilder werden bis 1800 Pixel Kantenlänge gespeichert (Logo bisher 512).
- Streamplan Designer › Kategorie-Cover: Oben im Bereich gibt es jetzt ein Vorschaubild mit zwei Covern, das alle Einstellungen live zeigt (Rahmen, Schatten, Versatz, Glow). Als Beispiele dienen echte Twitch-Kategorien (die aktuell beliebtesten; ohne Twitch-Verbindung die Cover aus deinem Plan). Alle 10 Sekunden wechseln die Bilder mit einem weichen Übergang – Rahmen, Schatten, Versatz und Glow bleiben dabei stehen, damit man sie in Ruhe bearbeiten kann. Die vier Einstellungen stehen rechts daneben, die übrigen (Größe, Position, Seite, Verhalten, Ebene) darunter.
- Streamplan Designer › Texte: Jeder Text (auch der Streamtitel) hat jetzt zusätzlich einen Glow (Farbe, Weichheit, Stärke), neben Kontur, Versatz und Schatten.

## Version 0.1.185 – 19.12.2026
- Streamplan Designer › Vorschau: Beim Wechsel auf Beitrag 4:5, Quadrat 1:1 oder Eigene bleibt die rechte Spalte gleich breit, und das Vorschaubild behält seine Breite und sitzt mittig. Nur die Höhe ändert sich.
- Streamplan Designer › Datum: die Position Y wird jetzt wie beim Cover berechnet, relativ zum jeweiligen Banner (in %): 0 % = mittig, 100 % = Datum schließt unten bündig mit dem Banner ab, −100 % = oben – bei jedem Banner gleich. Position X geht von −400 bis 400 px. Alte Y-Werte (früher px) müssen einmal neu eingestellt werden.
- Streamplan Designer › Speichern: Ist ein Video oder GIF geladen, gibt es zwei Knöpfe nebeneinander: „Video speichern“ und „Bild speichern“. Das Bild ist genau das Standbild, das der Player gerade zeigt (z. B. bei Pause).
- Streamplan Designer: beim Umschalten von Einstellungen (z. B. Cover › Ebene) bleibt die Scroll-Leiste jetzt an ihrer Stelle und wandert nicht mehr mit jedem Klick.

## Version 0.1.184 – 19.12.2026
- Streamplan: der Button „Streamplan Designer“ sitzt jetzt mittig unter dem Kalender und ist ein Highlight-Button (pink).
- Streamplan Designer: die Vorschau-Felder im Banner-Tab zeigen jetzt wirklich, wie es im Streamplan aussieht – echter Banner (Form, Fläche, Versatz, Schatten, Glow, Highlights, Innerer Glow) und echter Datum-Kasten (Schrift, Schräg/Gestapelt, Größe, Effekte) auf dem Hintergrund deines Streamplans.
- Streamplan Designer › Banner: das Formen-Raster ist genauso hoch wie das Vorschau-Feld daneben.
- Streamplan Designer › Banner: „Banner-Schatten“ ist kein eigener Abschnitt mehr, sondern steht in der Banner-Fläche unter „Versatz“. Dort gibt es jetzt auch „Glow“ (Leuchten rund um den Banner).
- Streamplan Designer › Banner: „Innerer Glow“ steht jetzt direkt unter den Highlights.
- Streamplan Designer › Datum: neu sind Breite und Höhe des Kastens sowie Versatz, Schatten und Glow.
- Streamplan Designer › Banner: 13 weitere Formen – Farbklecks, Farbspritzer, Farbläufer, Retro Ticket, Retro Kapsel, Sprühfarbe, Grunge, Aquarell, Linse, Schwung, Klebeband, Aufkleber und Eingedellt. Es sind jetzt 52 Formen (4 Reihen).
- Streamplan Designer: jede Überschrift (Datum, Zeitraum, …) hat jetzt einen eigenen Balken mit etwas Abstand zum Inhalt. Mit dem Pfeil links neben dem Power-Knopf lässt sich der Abschnitt ein- und ausklappen.
- Streamplan Designer › Kategorie-Cover: die Position Y gilt jetzt relativ zum jeweiligen Banner (in %): 0 % = mittig, 100 % = Cover schließt unten bündig mit dem Banner ab, −100 % = oben. Dadurch sitzt das Cover bei hohen und niedrigen Bannern an derselben Stelle. Position X ist jetzt bei allen Bannern der gleiche Abstand in px zum rechten Rand. Alte Y-Werte (früher px) müssen einmal neu eingestellt werden.
- Streamplan Designer › Kategorie-Cover: neu „Seite“ – das Cover steht rechts vom Titel (wie bisher) oder links davon; dann rückt der Titel nach rechts.
- Streamplan Designer › Kategorie-Cover: neu „Ebene“ – für Banner, Banner-Bild, Datum und Titel einzeln einstellbar, ob das Cover dahinter oder davor liegt. Die Schalter passen sich gegenseitig an, damit sie sich nicht widersprechen.
- Streamplan Designer › Kategorie-Cover: Position X geht jetzt von −400 bis 400 px, Position Y von −500 bis 500 %.
- Streamplan Designer › Banner-Bild: die Position hängt nicht mehr von den Cover-Einstellungen (Abstand, Größe, Seite) ab.
- Streamplan Designer: in Zahlenfeldern lässt sich der Wert wieder mit dem Mausrad ändern (Umschalt = 10er-Schritte, Alt oder Strg = fein).
- Streamplan Designer: Werte ziehen geht nur noch am Wort direkt neben einem Feld (z. B. „Deckkraft:“), nicht mehr an der Beschriftung der Zeile links.
- Streamplan Designer: bei Zeilen mit vielen Feldern (z. B. Schatten) überdeckt die Beschriftung die Felder nicht mehr.

## Version 0.1.183 – 19.12.2026
- Streamplan Designer › Highlights: jedes Highlight hat jetzt „Ebene“ – „Unter dem Bild“ (das Tag-Bild liegt davor) oder „Über dem Bild“. Liegt es darüber, setzt sich der Effekt auch auf dem Tag-Bild fort, wo es über den Banner ragt, und wird nicht mehr am Banner-Rand abgeschnitten. Kantenleuchten und Neon-Rahmen folgen weiter nur der Banner-Form.

## Version 0.1.182 – 19.12.2026
- Streamplan Designer: Zahlenfelder – zwischen Wert und Einheit (%, px, °, s) ist jetzt Abstand, der Wert läuft nicht mehr über die Einheit. Die kleinen Pfeile an den Feldern sind weg.
- Streamplan Designer: Werte ziehen wie in Photoshop – auf den Namen eines Feldes (z. B. „Deckkraft“, „Breite“) drücken, gedrückt halten und die Maus nach links oder rechts bewegen. Mit Shift geht es in großen, mit Alt oder Strg in ganz feinen Schritten.
- Streamplan Designer › Highlights: der Typ wird jetzt mit Vorschau-Kacheln gewählt statt mit Schaltern. Der Name erscheint beim Darüberfahren.
- Streamplan Designer › Highlights: 9 neue Effekte – Glanzstreifen, Funkeln (Sterne), Punkte (Rasterpunkte, die auslaufen), Streifen (schräg, wie Warnstreifen), Lichtfleck, Farbschleier (Verlauf von einer Seite), Neon-Welle, Neon-Rahmen (zwei Farben) und Strahlenkranz. Jeder hat eigene Einstellungen und alle lassen sich kombinieren.
- Streamplan Designer › Banner: 13 neue wilde Formen – Tarnfleck, Tarn eckig, Tribal, Tribal Haken, Dornen, Flammen, Blitz, Säge, Bogenkante, Wolke, Zinnen, Rauten und Pixel. Es sind jetzt 39 Formen (3 volle Reihen).

## Version 0.1.181 – 19.12.2026
- Streamplan Designer: Kategorie-Cover bei „Nebeneinander“: ein einzelnes Cover ist wieder so groß wie vorher, nur mehrere Cover nebeneinander sind jetzt kleiner.
- Streamplan Designer: Cover bei „Nebeneinander“: Position X und Y wachsen mit der Cover-Größe mit, damit kleine und große Cover im gleichen Verhältnis zum Banner sitzen.
- Streamplan Designer: Texte › Kategorie hat jetzt die Zeile „Abstand“ mit „Zeilenabstand“ (wenn ein Kategoriename umbricht) und „Abstand Kategorien“ (mehrere Kategorien an einem Tag). Wird der Abstand kleiner, rückt der Inhalt zusammen und der Banner wird niedriger. „Abstand Kategorien“ ist von Banner › Banner-Größe hierher gezogen und kann jetzt bis −60.
- Streamplan Designer: Banner › Banner-Größe: „Zeilenabstand“ heißt jetzt „Höhe je Stream“ und geht bis 8 herunter.
- Streamplan Designer › Banner: neue Reihenfolge – Banner-Fläche, Banner-Größe, Highlights, Datum, danach Innerer Glow und Banner-Schatten. Die „Banner-Form“ ist jetzt Teil der Banner-Fläche.
- Streamplan Designer › Banner: jede Karte hat links eine quadratische Vorschau (Banner-Fläche, jedes Highlight, Datum, Innerer Glow, Banner-Schatten). Rechts daneben stehen die Formen als quadratische Kacheln (1:1).
- Streamplan Designer › Banner: das Kantenleuchten bei Highlights folgt jetzt der Form des Banners (rund, schräg, unruhig …) statt nur einer geraden Linie. Neu: „Rundum“ leuchtet an der ganzen Kante.
- Streamplan Designer › Banner und Texte: Einstellungen sind in Zeilen zusammengefasst (zum Beispiel Schrift, Dicke und Größe in einer Zeile; Farbe und Format zusammen; Position X und Y zusammen). Die Schalter für Versatz und Schatten sitzen ganz rechts.
- Streamplan Designer › Texte: die Formen für den Uhrzeit-Kasten sind jetzt ebenfalls quadratische Kacheln.
- Streamplan Designer › Banner: die Formen-Kacheln zeigen nur noch das Formbild, den Namen siehst du beim Darüberfahren. Sie sind kleiner (13 pro Zeile), dafür ist die Vorschau links größer. Die Einstellungen stehen jetzt rechts neben der Vorschau.
- Streamplan Designer › Banner: neue Form „Farbstrich“ (ein breiter Pinselzug mit auslaufenden Borsten). Es gibt jetzt 26 Formen, also zwei volle Zeilen.
- Streamplan Designer › Banner: die Form „Sprechblase“ war kaputt (der Zipfel war hohl) und ist repariert.

## Version 0.1.180 – 19.12.2026
- Streamplan Designer: die Format-Knöpfe bei allen Texten gibt es jetzt wie in Photoshop: Fett, Kursiv, Großbuchstaben, Kapitälchen, Hochgestellt, Tiefgestellt, Unterstrichen und Durchgestrichen. Hoch- und Tiefgestellt sowie Großbuchstaben und Kapitälchen schließen sich gegenseitig aus. „Fett“ verdickt die Schrift zusätzlich zur Schriftdicke.
- Streamplan Designer: die Unterstreichung sitzt jetzt bei allen Texten gleich und bekommt Kontur und Schatten des Textes.
- Streamplan Designer: bei „Nebeneinander“ sind die Cover jetzt kleiner (vorher bei 100 % zu groß, vor allem bei mehreren Streams an einem Tag).
- Streamplan Designer: neues Feld „Abstand“ bei Kategorie-Cover › Verhalten „Nebeneinander“ – damit rückst du die Cover näher zusammen oder weiter auseinander.
- Streamplan Designer: Kategorie-Cover werden jetzt in hoher Auflösung von Twitch geladen und sind nicht mehr verschwommen (gilt auch für bereits gespeicherte Cover).
- Streamplan Designer: ein geladenes Video bleibt jetzt gespeichert – nach dem erneuten Öffnen des Designers ist der Player wieder bereit und erscheint beim Darüberfahren; vorher war nur das Standbild gespeichert
- Streamplan Designer: die Farb- und Verlaufs-Vorschläge füllen jetzt immer die ganze Breite bis zum rechten Rand und bleiben dabei quadratisch
- Streamplan Designer: „Eigene Farbe“ hat links daneben eine Vorschau wie „Eigener Verlauf“

## Version 0.1.179 – 19.12.2026
- Streamplan Designer: Hintergrundbild, Video und Abdunkeln liegen jetzt ganz oben im Reiter „Bilder“ (in dieser Reihenfolge); „Allgemein“ enthält nur noch Farbe und Verlauf
- Streamplan Designer: „Eigene Farbe“ steht – wie „Eigener Verlauf“ – in der Zeile unter den Vorschlägen
- Streamplan Designer: Abdunkeln hat jetzt einen Regler von 0 (durchsichtig) bis 100 (schwarz) statt eines Zahlenfelds
- Streamplan Designer: Tagesbilder (Über Banner, Hintergrund) sind quadratisch; „Einstellung“ der Banner-Bilder in einer Zeile: Deckkraft, Breite, Fade Out (vorher Verblassen), neu Blur
- Streamplan Designer: jeder Abschnitt im Reiter „Bilder“ (Hintergrundbild, Video, Abdunkeln, Logo, Banner-Bilder, Kategorie-Cover) hat oben rechts einen Power-Knopf (Kreis mit Strich) zum Ein- und Ausschalten; die Power-Knöpfe der Abschnitte sitzen jetzt überall rechts, auch bei den Texten
- Streamplan Designer: Kategorie-Cover mit neuer Eigenschaft „Verhalten“: „Gestapelt“ wie bisher in der Kategorie-Zeile, „Nebeneinander“ legt alle Cover eines Tages als überlappende Reihe an den rechten Rand des Banners; „Cover“ mit Größe und Position in einer Zeile
- Streamplan Designer: Hintergrundbild und Video haben jetzt eigene Karten – quadratische Vorschau in fester Größe, rechts „Hochladen“ und ein Papierkorb-Symbol zum Entfernen
- Streamplan Designer: Reihenfolge der Einstellungen bei Bild und Video: Deckkraft, Position und Größe (Größe, Horizontal, Vertikal in einer Zeile), Mischmodus, Unschärfe; „Lage“ heißt jetzt „Position und Größe“
- Streamplan Designer: neue Reihe „Farbe“ mit 20 einfarbigen Vorschlägen für den Hintergrund und rechts „Eigene Farbe“ mit Farbwähler
- Streamplan Designer: Hintergrund-Karte wie im Entwurf – Vorschläge in einer Reihe, rechts daneben „Eigener Verlauf“ und „Winkel“
- Streamplan Designer: die Einheit (%, °, px, s) steht jetzt direkt hinter dem Wert im Zahlenfeld, die Felder sitzen dadurch überall ganz rechts

## Version 0.1.178 – 19.12.2026
- Streamplan Designer: komplett im ruhigen Stil der Einstellungen neu aufgebaut – jede Gruppe ist eine eigene Karte, Beschriftung immer links, Bedienelement immer rechts an derselben Stelle, keine Trennlinien, keine Verläufe oder Leuchteffekte mehr
- Streamplan Designer: Abschnitte (Überschrift, Uhrzeit, Titel …) schaltest du jetzt mit einem Power-Knopf vor dem Titel an und aus; An/Aus-Auswahlen sind echte Schalter wie in den Einstellungen
- Streamplan Designer: Formen (Datum, Banner) füllen die ganze Breite statt links halb leere Reihen; die gewählte Form ist pink gefüllt
- Streamplan Designer: nur noch zwei Textfarben (Weiß und Grau-Violett), Menü-Überschriften nicht mehr in Großbuchstaben, „Ausgewähltes Objekt“ ohne pinke Umrandung, Reiter und Formatkarten pink gefüllt wenn aktiv, Knöpfe in der Knopffarbe der Einstellungen
- Farben: Die grauen Knöpfe und Flächen im ganzen Programm (Block-Editor, Deck-Panel, Einstellungen, Statistiken, Sound Link, Fenster und Popups) haben jetzt einen festen Violett-Ton aus dem bl0kz-Design statt Grau. Schalter im „Aus“-Zustand, Regler-Leisten und Cover-Platzhalter ebenfalls.
- Content Creator: Die grauen Flächen (Zeilen, Zähler, Zeitleisten-Abschnitte) sind violett, der aktive Umschalter ist pink, Hover ist dunkles Pink.
- Einstellungen › Profile und Accounts, OBS verbinden, Kanalpunkte-Belohnungen: Aufklappbare Karten behalten eine dünne Standard-Kontur. Die pinke Kontur beim aktiven Profil und die blaue beim Hinweis sind weg, die Karten haben den normalen Flächen-Ton.
- Einstellungen: „Bild hochladen“, „Verbinden“ und die Plus-Knöpfe sind pink statt lila. „Trennen“, „Entfernen“ und „Profil löschen“ sind sanft rot gefüllt statt rot umrandet, die Konto-Zeilen haben keine Kontur mehr.
- Sound Link: Im Panel rechts sind die Auswahllisten (Richtung, Quelle, Qualität) so breit wie das Panel. Lange Gerätenamen werden mit „…“ gekürzt, und es gibt keinen Scrollbalken mehr.

## Version 0.1.177 – 19.12.2026
- Popups (Fenster, Menüs, Test-Trigger, Aktive Trigger, Event Log, Globale Variablen): Popups haben als einzige Ausnahme eine dünne Kontur. Scrollt der Inhalt, blendet er unten in die Hintergrundfarbe des Popups aus, und am Ende bleibt Abstand, z. B. vor „Fertig“. Die Karten im Test-Trigger-Popup sind nicht mehr je nach Plattform eingefärbt.
- Button-Einstellungen (Optionen, Trigger, Aussehen) und alle anderen Fenster (Twitch verbinden, Extensions, Einrichtung, Neue Version, Beenden …): gleiche Farben, Abstände und Schrift wie in den Einstellungen. Fläche, Karten und Felder nutzen die drei Hintergrund-Töne, keine Konturen und keine eigenen Lila-Töne mehr; die Vorschau des Buttons hat keinen Schatten.
- Decks und Commands: Der aktive Eintrag ist nur noch pink gefüllt, ohne Kontur.
- Decks, Commands, Soundboards: Der Knopf „Einklappen“ und das Plus sind blanke Symbole. Die Fläche erscheint erst beim Drüberfahren; ist die kompakte Liste an, ist der Knopf einfach pink, ohne Kontur.
- Linke Leiste: Das aktive Symbol ist gefüllt (Home, Decks, Commands, Soundboard, Content Creator, Streamplan, Sound Link). Symbole ohne Füllfläche wie Statistiken oder OBS bleiben Linien.
- Oberfläche (überall): Flächen haben keine Konturen und keine Schatten mehr, auch auf Home, in den Statistiken, im Content Creator und in Sound Link. Karten, Seitenleisten und Menüs nutzen dieselben drei Dunkeltöne. Konturen gibt es nur noch bei Eingabefeldern und bei Ausgewähltem. Die pinken Leuchtschatten um Hauptknöpfe sind weg.
- Content Creator: Der Hintergrund ist einfarbig (ohne Farbverläufe), Karten und Knöpfe sind flach, Texte nutzen nur noch Weiß und das gedämpfte Grau.
- Popups und Menüs: Auch sie haben keine Kontur mehr, nur noch einen weichen Schatten zur Abgrenzung.
- Sound Link: Die Blöcke haben jetzt die flache Farbe wie die Buttons bei Decks. Die Einstellungen eines Blocks erscheinen rechts neben den Blöcken (wie bei Decks), nicht mehr als großer Bereich darunter.
- Decks: Das Panel rechts („Ausgewählter Button“) sieht jetzt so aus wie bei Sound Link: weiße Überschriften statt kleiner Großbuchstaben, keine Trennlinien, ruhige graue Knöpfe ohne Kontur.
- Sound Link: Die Blöcke heben sich beim Drüberfahren nicht mehr an, der Pegelbalken leuchtet nicht mehr, das Panel zeigt Namen, Richtung, Quelle, Qualität, Lautstärke und Farbe untereinander.
- Sound Link: „Übernehmen“ heißt jetzt „Speichern“ und geht wie bei Decks über die ganze Breite des Panels.
- Sound Link: Oben im Panel steht neben dem Namen ein Farbfeld wie bei Decks, damit man sieht, welchen Block man bearbeitet. Es zeigt die gewählte Farbe sofort an.
- Sound Link und Decks: „Löschen“ ist ein Papierkorb-Knopf oben rechts im Panel (ohne Kontur). Im Sound-Link-Panel stehen unten nur noch „Abbrechen“ und „Speichern“.
- Obere Leiste: Test-Trigger, Aktive Trigger, Event Log und Globale Variablen öffnen sich unterhalb der Leiste und verdecken ihre Knöpfe nicht mehr.

## Version 0.1.176 – 19.12.2026
- Einstellungen: Die Überschrift „Einstellungen“ bleibt jetzt zusammen mit der Suche und dem Menü fest stehen, auch wenn du scrollst.
- Einstellungen: Die Karten mit den Einstellungen sind jetzt dunkler als der Hintergrund, nicht mehr heller.
- Oberfläche: Texte nutzen nur noch zwei Farben – Weiß für Überschriften und Haupttexte, ein gedämpftes Grau für Beschreibungen und Gruppennamen.
- Oberfläche: Flächen nutzen nur noch drei feste Dunkeltöne (Grund, Seite/Eingabefelder, Popups und Menüs).
- Popups und Menüs: Kein Glas-Effekt und keine Durchsicht mehr, alle haben jetzt dieselbe volle Farbe. Das spart auch Rechenleistung. Der Schalter „Glass-Effekt“ in den Einstellungen entfällt.
- Menüs links und in den Einstellungen: Der aktive Punkt ist jetzt komplett in der Highlight-Farbe (Pink) gefüllt, beim Drüberfahren erscheint die dunkle Hover-Farbe.
- Decks und Commands: Nicht aktive Einträge und Gruppen (auch die Umrandung um aufgeklappte Gruppen) haben im Ruhezustand keine Kontur mehr. Der aktive oder geöffnete Eintrag behält nur noch den dünnen Rahmen, der Glow darum ist weg.

## Version 0.1.175 – 19.12.2026
- Oberfläche: Der Hintergrund der ganzen App ist jetzt einfarbig dunkel, ohne Farbverläufe.
- Einstellungen: Neues, ruhigeres Aussehen. Der Inhalt steht in einer schmalen Spalte in der Mitte (Schalter und Text liegen nah beieinander), die Einstellungen sind in Karten gruppiert statt durch durchgehende Linien getrennt, die Überschriften sind weiß und größer, die Beschreibungen grau. Das Menü links hat keinen pinken Rahmen mehr (der aktive Punkt ist hell hinterlegt), bleibt beim Scrollen fest stehen und hat eine eigene Scrollleiste, die nur beim Drüberfahren erscheint. Die Menü-Überschriften („Konto & Verbindungen“ usw.) sind nicht mehr in Großbuchstaben. Alle Abstände sind größer. Knöpfe haben eine Akzentfarbe: wichtige Aktionen in Pink, alle anderen neutral grau. Eingabefelder haben einen dünnen Rand, der beim Anklicken pink wird.
- Oberfläche: Beim Drüberfahren mit der Maus gibt es überall nur noch eine einfache Fläche, keine Kontur mehr (Menüs, Listen, Decks-Liste, Schnellleiste, kleine Knöpfe). Konturen bleiben für Ausgewähltes und Laufendes. Die Einstellung „Hover-Farbe“ färbt jetzt nur noch die Fläche.

## Version 0.1.174 – 19.12.2026
- Einstellungen › Content Creator › Twitch-Webseite: „Abmelden“ löscht jetzt zuverlässig. Die Twitch-Anmeldung liegt in einem eigenen, vom Rest der App getrennten Speicher (Windows verschlüsselt die Cookies dort selbst, nichts davon in Daten, Backups oder Exporten); „Abmelden“ löscht diesen Speicher komplett und räumt auch Reste der Versionen 0.1.172/0.1.173 auf. Du bekommst immer eine Rückmeldung („Von der Twitch-Webseite abgemeldet“ oder was nicht geklappt hat). Nach einer erfolgreichen Anmeldung schließt sich das Anmeldefenster von selbst. Wer in 0.1.172/0.1.173 angemeldet war, muss sich einmal neu anmelden.
- Content Creator › Twitch-VOD herunterladen: Der Haken „Trotzdem ohne Anmeldung laden“ sitzt jetzt links neben seinem Text (vorher stand er allein in der Mitte über dem Text). Außerdem verschwindet der Zeit-Hinweis der Zeitleiste, wenn das Download-Fenster aufgeht, und liegt nicht mehr darüber.

## Version 0.1.173 – 18.12.2026
- Content Creator › Player: bl0kz merkt sich pro Stream, an welcher Stelle du im VOD warst (auch ob Twitch- oder lokales Video). Gehst du zurück in die Übersicht und öffnest den Stream wieder, geht es dort weiter („Weiter bei 1:23:45“). Wer bis zum Ende geschaut hat, fängt beim nächsten Mal wieder vorn an. Öffnest du eine bestimmte Stelle (z. B. über einen Clip), gilt diese.
- Content Creator › Twitch-VOD herunterladen: Während ein Download läuft, gibt es jetzt „✖ Abbrechen“ (mit Rückfrage, löscht die angefangene Datei) und „💾 Beenden & speichern“ (hört auf zu laden und behält, was schon da ist, als „… (unvollständig).mp4“). Gilt für den normalen Download und den Test „wie Video-Produzent“. Während Twitch die Datei noch vorbereitet, bricht „Abbrechen“ das Warten ab.
- Content Creator › Twitch-VOD herunterladen: Der „Herunterladen“-Knopf wählt den Weg jetzt selbst. Ist man bei der Twitch-Webseite angemeldet, holt bl0kz das Video wie der Video-Produzent im Twitch-Dashboard (ohne stumme Stellen; Twitch bereitet die Datei erst vor, bei langen VODs etwa 10 Minuten). Ohne Anmeldung wird wie bisher das öffentliche Video geladen, das stumme Stellen enthalten kann. Dazu steht im Download-Fenster ein Hinweis mit Link in die Einstellungen und ein Haken „Trotzdem ohne Anmeldung laden“. Geht der Weg mit Anmeldung nicht, lädt bl0kz automatisch das öffentliche Video und schreibt dazu, warum. Qualität und Bitrate gelten für beide Wege. Die beiden Knöpfe „Twitch-Webseite anmelden“ und „Test: wie Video-Produzent“ gibt es nicht mehr.
- Einstellungen › Content Creator: Neuer Abschnitt „Twitch-Webseite (Zusatz für volle Funktionalität)“ mit Status, „Anmelden“ und „Abmelden“. Die Anmeldung speichert bl0kz nicht selbst, sie liegt wie in einem Browser im Anmeldespeicher der App.
- Content Creator › Player: Neuer Knopf „Videos“ neben „+ VOD“. Er listet alle Videos des Streams einzeln auf (Name, Zeit, Länge, Ebene). Ein Auge blendet das jeweilige Video in der Zeitleiste aus oder ein („Alle ausblenden/einblenden“ gibt es auch); Anklicken markiert das Video und springt an seinen Anfang. Was ausgeblendet ist, merkt sich bl0kz pro Stream.

## Version 0.1.172 – 18.12.2026
- Content Creator › Twitch-VOD herunterladen: Der Test „wie Video-Produzent“ nutzt jetzt die Anmeldung der Twitch-Webseite statt des bl0kz-Logins (den lehnt Twitch an dieser Stelle ab). Dafür gibt es den neuen Knopf „🔑 Twitch-Webseite anmelden“: Er öffnet ein Fenster mit twitch.tv, dort einmal anmelden und das Fenster schließen. bl0kz liest die Anmeldung nur für die Abfrage aus und speichert sie nirgends. Ist man noch nicht angemeldet, öffnet der Test-Knopf das Fenster selbst.

## Version 0.1.171 – 18.12.2026
- Content Creator › Zeitleiste: Für jede Spur gibt es jetzt oben einen Ein/Aus-Knopf – Twitch, Video, Clip (Twitch), Clip (lokal), Aktivität, Kategorie, Live-Zuschauer, Eindeutige Chatter, Marker und Exporte (zusätzlich zu Chat, Sub, Bits usw.). Die Knöpfe erscheinen nur, wenn es für den Stream Daten zu der Spur gibt, und merken sich ihren Zustand.
- Content Creator › Zeitleiste: In jedem Knopf steht jetzt die Anzahl der Einträge (bei Live-Zuschauer der Höchstwert, bei Eindeutige Chatter die Zahl verschiedener Chatter). Ein eingeschalteter Knopf ist komplett in seiner Farbe gefüllt.
- Content Creator › Twitch-VOD herunterladen: Neuer orangefarbener Test-Knopf „🧪 Test: wie Video-Produzent“. Er fragt bei Twitch so nach der Datei wie der Download-Knopf im Twitch-Video-Produzenten (Twitch baut die fertige Datei selbst zusammen, bei langen VODs dauert das rund 10 Minuten) und lädt sie dann als „Twitch-VOD … (Video-Produzent TEST).mp4“ in den VOD-Ordner. Ziel: ein VOD ohne stumme Stellen. Ob Twitch das mit dem bl0kz-Login erlaubt, ist offen – wenn nicht, steht im Fenster und im Protokoll Twitchs Fehlertext. Der normale Download bleibt unverändert.

## Version 0.1.170 – 18.12.2026
- Streamplan Designer: Ändert sich die Höhe eines Banners oder der Überschrift (Banner-Größe, Innenabstand, Zeilenabstand, Schriftgrößen, mehr oder weniger Streams an einem Tag …), rücken alle Banner mit ihren bisherigen Abständen zusammen bzw. auseinander – der Block bleibt an seiner Mitte. Du musst nichts mehr neu nachjustieren.
- Streamplan Designer: „Automatisch anordnen“ behält jetzt den Abstand zwischen Überschrift und erstem Banner (vorher wurde er bei mehr als 80 px auf 14 px zurückgesetzt und beim Verkleinern mitgeschrumpft). Wird es zu eng, schrumpfen nur die Banner – Überschrift und ihr Abstand bleiben.
- Streamplan Designer: Logo und eigene Texte haben eine neue Einstellung „Ebene“ (Unter dem Streamplan / Über dem Streamplan) – sie bestimmt, ob sie hinter oder vor Überschrift und Bannern liegen. Beim Logo unter Bilder, bei eigenen Texten im jeweiligen Textblock unter Texte. Logo ist wie bisher standardmäßig unten, eigene Texte oben.
- Streamplan Designer › Banner: Vier neue futuristische Banner-Formen – „Cyber“ (abgeschrägte Ecken mit kleinen Stufen), „Tech“, „HUD“ (mit kleinen Reitern oben und unten) und „Stufen“ (Pixel-Treppe an den Ecken).
- Streamplan Designer › Banner: Neuer Bereich „Highlights“ – leuchtende Akzente in der Banner-Fläche, so viele du willst (gestrichelte „＋ Highlight hinzufügen“-Fläche): „Lichtstrahl“ (schräges, weiches Lichtband), „Neon-Linie“ (schmale Linie mit eigener Linien- und Glow-Farbe, einstellbarer Länge und weich auslaufenden Enden – z. B. violetter Kern mit pinkem Schein) oder „Kantenleuchten“ (Leuchten an Oben/Unten/Links/Rechts). Je Highlight einstellbar: Farbe, Deckkraft, Lage, Winkel, Breite/Dicke und Weichheit. Der „Innere Glow“ lässt sich zusätzlich dazuschalten. Sie bleiben in der Banner-Form und liegen unter Text und Covern.
- Streamplan Designer › Banner: Neuer Regler „Abstand Streams“ (Banner-Größe) – damit stellst du den Abstand zwischen mehreren Streams an einem Tag ein. Minus rückt sie näher zusammen, Plus weiter auseinander, 0 ist wie bisher.
- Streamplan Designer › Banner: Neu „Innenabstand“ (Oben / Unten) bei der Banner-Größe – der Abstand zwischen Kategorie/Titel und dem Rand des Tages-Banners oben und unten lässt sich getrennt einstellen (Minus = enger, Plus = mehr Platz, 0 = wie bisher). Das Datum-Kästchen bleibt dabei mittig am Banner.

## Version 0.1.169 – 18.12.2026
- Streamplan › Bearbeiten: Du kannst jetzt direkt in die Zeitleiste klicken – an der Stelle, wo du klickst, entsteht ein neuer Stream mit dieser Uhrzeit (auf Viertelstunden gerundet). Oben stehen dafür neben den vollen Stunden auch die Viertelstunden (z. B. 20:15, 20:30, 20:45) in klein, beim Darüberfahren zeigt eine gestrichelte Linie die Uhrzeit an.
- Streamplan Designer › Allgemein: Die Tage stehen jetzt untereinander. Zu jedem Stream gibt es die Felder Uhrzeit, Titel und Kategorie, die du für das Bild von Hand ändern kannst (z. B. eine Kategorie, die es bei Twitch nicht gibt) – bei Twitch ändert sich nichts. Geänderte Felder sind markiert, ↺ setzt zurück auf Twitch. Mit „＋ Stream“ fügst du einem Tag eine weitere Zeile hinzu; mehrere Streams eines Tages stehen untereinander. Die Änderungen gelten pro Woche und bleiben beim Neuöffnen erhalten.

## Version 0.1.168 – 18.12.2026
- Streamplan Designer › Texte: Neuer Bereich „Eigene Texte“ – über das gestrichelte „＋ Text hinzufügen“-Feld legst du beliebig viele freie Texte an (auch mehrzeilig). Jeder hat eigene Schrift, Schriftdicke, Farbe, Größe, Kursiv/Unterstrichen/GROSS, Ausrichtung, Kontur, Versatz und Schatten und lässt sich ein- und ausschalten oder löschen. Im Bild ziehst du ihn an die gewünschte Stelle, drehst ihn am Griff und änderst die Größe an den Ecken; er bleibt bei Vorlagen und beim Formatwechsel erhalten.
- Streamplan: „✓ Gestreamt“ steht jetzt oben rechts im Stream-Block statt als Text neben dem Tag (dadurch entsteht im Bearbeiten-Modus kein Balken mehr). Außerhalb des Bearbeitens zeigt der Block die tatsächliche Dauer des Streams (echter Start und echtes Ende, bei laufendem Stream bis jetzt). Wurde ohne Plan gestreamt, erscheint ein eigener grüner Block mit Spiel und Titel. Beim Bearbeiten bleibt der Block auf der geplanten Zeit, damit man ihn gut anpassen kann.
- Updates: „Updates automatisch installieren“ ist jetzt standardmäßig aus – auch bei dir einmalig zurückgesetzt. Neue Versionen werden nur noch gemeldet, installiert wird auf deinen Klick; wer es wieder will, schaltet es unter Einstellungen › Updates an (das bleibt dann so).

## Version 0.1.167 – 18.12.2026
- Streamplan: Die Wochenansicht ist jetzt eine Zeitleiste wie bei Twitch – die Tage stehen links untereinander, die Uhrzeiten oben, und jeder Stream ist ein Block, der sich über seine Dauer erstreckt. Sichtbar ist nur der Zeitraum, in dem Streams geplant sind, plus eine Stunde davor und danach (nicht mehr alle 24 Stunden). „+ Stream“, Gestreamt-Anzeige, Plaketten (Abgesagt/Wöchentlich/Neu) und die Linie für „jetzt“ am heutigen Tag funktionieren wie bisher; überlappende Streams stehen untereinander in der Zeile.
- Streamplan › Bearbeiten: Das Fenster „Stream bearbeiten“ sitzt jetzt unter der Zeitleiste und geht über die ganze Breite. Ist kein Stream angeklickt, ist es ausgegraut (mit Hinweis), sonst aktiv.
- Home › Letzter Stream: Thumbnail und VOD-Aufrufe werden jetzt automatisch geladen, sobald die Startseite offen ist – vorher musste man erst einmal im Content Creator gewesen sein. Gibt es kein Twitch-Thumbnail, steht stattdessen das Spiele-Cover groß und weich als Hintergrund.

## Version 0.1.166 – 18.12.2026
- Home › Letzter Stream: Inhalt wieder linksbündig (und mittig von oben nach unten), das Thumbnail des Streams ist wieder als Hintergrund zu sehen (mit lila Verlauf, damit der Text lesbar bleibt).
- Home › Nächste Streams: Geplante Streams sind jetzt als Karten im bl0kz-Stil dargestellt – Cover, Tag-Plakette (Heute/Morgen/Datum), Uhrzeit und Kategorie; der nächste Stream ist in der Highlight-Farbe hervorgehoben.
- Updates: Hat sich bl0kz gerade automatisch aktualisiert (Einstellung „Updates automatisch installieren“), installiert es beim nächsten Start nicht gleich noch ein weiteres Update von selbst – stattdessen erscheint die Update-Meldung und du entscheidest. Außerdem wird nicht automatisch aktualisiert, solange OBS streamt oder aufnimmt oder dein Kanal live ist (so steht es auch in der Einstellung).
- Streamplan-Designer › Texte: „Frei“ (Tage ohne Stream) ist jetzt ein eigener Textblock mit eigener Schrift, Dicke, Farbe, Größe, Kursiv/Unterstrichen/GROSS, Kontur, Versatz, Schatten und Position – unabhängig von der Kategorie, mit eigenem An/Aus-Schalter. Das Textfeld für „Frei“ steht jetzt dort. Bestehende Designs sehen unverändert aus.

## Version 0.1.165 – 18.12.2026
- Content Creator › Clips: Die Clips liegen jetzt zwischen „Video“ und „Aktivität“ und sind in zwei Leisten getrennt: „Clip (Twitch)“ und „Clip (lokal)“. Anklicken und Doppelklick funktionieren wie bisher.
- Content Creator › Subs: Die Subs sind jetzt in mehrere Leisten und Filter-Knöpfe getrennt: „Sub“ = von Twitch registrierte Subs (neu oder geschenkt, ohne Chat-Nachricht), „Sub T1“, „Sub T2“, „Sub T3“ = im Chat gepostete Subs (Resub mit Nachricht) nach Stufe. Eine Leiste erscheint nur, wenn es dafür Einträge gibt.
- Streamplan-Designer › Fenster: Etwas kleiner als in Version 0.1.164 (wächst aber weiter mit der Auflösung). Die rechte Fläche ist jetzt genauso breit wie die Vorschau – Format-Knöpfe sowie „Kopieren“ und „Als Bild speichern“ passen sich dieser Breite an.
- Streamplan-Designer › Vorschau: „Kopieren“ und „Als Bild speichern“ stehen wieder ganz unten (unter den Format-Knöpfen).
- Streamplan-Designer › Banner: Alle Datum-Kästen sind jetzt gleich breit (so breit wie der breiteste). Dadurch stehen „Frei“, Uhrzeiten und Titel aller Tage bündig untereinander.
- Streamplan-Designer › Video: Start und Länge des Ausschnitts springen in ganzen Sekunden (1, 2, 3 …), und die Zeitanzeige in der Vorschau zeigt ganze Sekunden statt 1,1 / 1,2 …

## Version 0.1.164 – 18.12.2026
- Streamplan-Designer › Vorschau: Bei Video oder GIF erscheint beim Darüberfahren unten auf der Vorschau ein schlichter weißer Play-/Pause-Knopf mit schwarzer Fortschrittsleiste (weißer Fortschritt), Zeitanzeige und einem kleinen dunklen Verlauf. Beim Abspielen verschwindet alles nach 2 Sekunden und kommt erst beim Darüberfahren wieder. Klick auf die Leiste springt an die Stelle.
- Home › Letzter Stream: Die Karte ist jetzt im typischen Twitch-Lila, der Inhalt steht mittig und das Spiele-Cover links neben Texten und Knöpfen. „VOD ansehen“ ist der normale Highlight-Knopf, „Statistik“ ein normaler Knopf.
- Home › Letzter Stream: Neue Kennzahlen: Button-Auslösungen, Command-Nutzungen (aus bl0kz), Kanalbelohnungen (wie oft Belohnungen eingelöst wurden, statt „Kanalpunkte“), ausgegebene Kanalpunkte (Summe), neue Follower, Subs, Raids und Bits. Gezählt wird nur, solange bl0kz während des Streams lief.
- Home › Letzter Stream: Neuer Knopf „OBS Performance“ (nur wenn für den Stream eine Session aufgezeichnet wurde) – öffnet die Aufzeichnung und springt an die Stelle, wo der Stream beginnt.
- OBS Performance › Session-Zusammenfassung: In der Übersicht steht jetzt auch die Länge der Session.
- Streamplan-Designer › Fenster: Das Designer-Fenster wächst mit der Auflösung (Full HD, 2K, 4K) – die bisherige Größe ist die kleinste. Die Vorschau muss nicht mehr gescrollt werden und wächst bei großen Fenstern mit; nur in sehr kleinen Fenstern wird sie kleiner dargestellt (der Export bleibt in voller Größe)
- Streamplan-Designer › Vorschau: „Kopieren“ und „Als Bild speichern“ stehen jetzt ganz oben über der Vorschau statt unten
- Streamplan-Designer › Vorschau: Der Hinweistext über der Vorschau ist jetzt ein Popup hinter einem Info-Symbol (links, auf Höhe der Lupe); die Meldung „Bild kopiert“ erscheint über der Vorschau und braucht keinen eigenen Platz mehr
- Streamplan-Designer › Hintergrund: Hintergrundbild und Hintergrundvideo haben jeweils einen Regler „Unschärfe“ (0 bis 40 px, 0 = aus). Die Unschärfe wirkt nur auf das Bild bzw. Video, nicht auf Verlauf und Texte; der Bildrand wird dabei minimal größer gezogen, damit er nicht ausfranst
- Streamplan-Designer › Hintergrundbild: Wird die Deckkraft unter 100 % gestellt (oder ein Mischmodus gewählt), springt das Bild nicht mehr auf eine größere Darstellung – Größe und Lage bleiben genau wie bei 100 %
- Content Creator › Twitch-VOD herunterladen: Ist das VOD schon heruntergeladen, steht am VOD-Knopf ein grünes Häkchen, und im Fenster erscheint eine Warnung mit Dateiname und Größe. „Neu laden“ ersetzt die Datei erst nach einer zweiten, extra Bestätigung (Knopf wird orange). Auch der Programm-Teil im Hintergrund lädt eine vorhandene Datei nicht mehr ohne diese Bestätigung neu

## Version 0.1.163 – 18.12.2026
- Content Creator › Zeitleiste: Die Zoom-Leiste unten und die Werkzeuge oben stehen jetzt fest. Im Advanced-Modus scrollen nur die Spuren dazwischen – mit sichtbarer Scroll-Leiste rechts (Mausrad über der Beschriftung links scrollt ebenfalls)
- Content Creator › Zeitleiste: Die Zeitleiste kann nicht mehr höher werden als das Fenster – das Video wird nicht mehr zusammengedrückt
- Content Creator › Zeitleiste: Subs und Bits haben jetzt jeweils eine eigene Spur und einen eigenen Filter
- Content Creator › Zeitleiste: Shoutouts haben eine eigene Spur und stehen nicht mehr bei den Raids
- Content Creator › Zeitleiste: Hype (Hype Train, Ziele, Spenden) und Umfragen (mit Vorhersagen) haben jeweils eine eigene Spur
- Content Creator › Zeitleiste: Buttons (bl0kz-Buttons) und Commands sind getrennte Spuren
- Content Creator › Zeitleiste: In der Spur „Commands“ steht jetzt jede Chat-Nachricht, die mit ! anfängt (!followage, !hug, !fart, !text …) – auch wenn es den Command in bl0kz nicht gibt. Die Anzahl steht am Filter
- Content Creator › Springen: Die Auswahl neben „Clips“ hat jetzt Buttons, Commands, Raids, Shoutouts, Subs, Bits, Hype und Umfragen einzeln
- Content Creator › Chat: Ein Klick auf die Uhrzeit einer Nachricht (oder eines Ereignisses) springt in der Zeitleiste und im Video an die genaue Stelle und zeigt sie in der Zeitleiste
- Content Creator › Zeitleiste: Ein Klick auf einen Punkt springt jetzt genau an den Punkt – vorher landete der Cursor 8 Sekunden davor
- Content Creator › Twitch-VOD: Der Play-Knopf (und die Leertaste) startet das Video jetzt auch dann, wenn Twitch den Start nicht von selbst zulässt – bei Bedarf erst stumm, dann wieder mit Ton; klappt es gar nicht, kommt ein Hinweis

## Version 0.1.162 – 17.12.2026
- Streamplan › Designer › Texte: Der Zeitraum kann jetzt auch über der Überschrift stehen (Zeitraum › „Platz“)
- Streamplan › Designer › Allgemein: Das Hintergrundbild hat jetzt auch Mischmodus und Deckkraft wie das Video. Ebenen von unten nach oben: Verlauf → Bild → Video; „Abdunkeln“ liegt über allen Ebenen und steht deshalb ganz unten
- Streamplan › Designer: „Eigene Maße“ heißt jetzt „Eigene“; Knopf, Breite und Höhe stehen bündig unter Story, Beitrag und Quadrat
- Streamplan › Designer › Texte: Neuer Text „Streamtitel“ nach der Kategorie – klein über oder unter der Kategorie (Schalter „Platz“), mit An/Aus-Schalter und allen Optionen der anderen Texte (Schrift, Farbe, Größe, Ausrichtung, Kontur, Versatz, Schatten, Position X/Y). Standardmäßig aus. Er erscheint nur bei Streams, die einen eigenen Titel haben, der sich von der Kategorie unterscheidet
- Streamplan › Designer › Texte: Die Überschrift kann mehrere Zeilen haben – mit Enter im Textfeld neue Zeile (bis 4 Zeilen); Kontur, Unterstreichen und Ausrichtung gelten für jede Zeile
- Streamplan › Designer: Die Deckkraft sitzt jetzt direkt im Farbwähler (Balken mit Schachbrett unter dem Farbbalken, mit Prozentanzeige) – der kleine Regler neben den Farbfeldern ist weg. Andere Farbwähler der App bleiben unverändert
- Streamplan › Designer › Texte: Der „Frei“-Text ist änderbar (unter Kategorie, „Frei“-Text); leer lassen blendet ihn aus
- Streamplan › Designer › Texte: Neuer Schalter „Inhalt“ beim Datum – im Kasten steht dann statt des Datums die Uhrzeit, z. B. „MO 21:00“; die Uhrzeit neben dem Banner entfällt, die Kategorie rückt nach. Bei mehreren Streams am Tag zählt der erste; an freien Tagen steht nur der Wochentag

## Version 0.1.161 – 17.12.2026
- Streamplan › Designer: Alle Farbfelder im Designer haben jetzt einen Deckkraft-Regler direkt daneben (Schrift, Kontur, Banner, Datum, Uhrzeit-Kasten usw.). Er wird in Vorlagen mitgespeichert
- Streamplan › Designer › Texte: Das Datum hat „Zeilenhöhe“ – bei Tag/Datum untereinander mehr (oder weniger) Abstand, nebeneinander ein höherer Kasten
- Streamplan › Designer › Texte: Kategorie und Uhrzeit haben Position X und Y
- Streamplan › Designer › Texte: Die Uhrzeit hat „Platz“ Oben / Mitte / Unten. Oben und Unten setzen sie auf den oberen bzw. unteren Rand des Banners (mit X/Y fein einstellbar); die Kategorie rückt dann an die Stelle der Uhrzeit. Mitte ist wie bisher
- Streamplan › Designer › Texte: Die Uhrzeit hat Text davor und danach (z. B. „Beginn:“ und „Uhr“) und einen eigenen Kasten mit Form, Farbe und Deckkraft
- Streamplan › Designer › Banner: Die Banner-Form steht jetzt auf gleicher Höhe wie die Datum-Form (Beschriftung links, nicht mehr eingerückt)
- Streamplan › Designer › Banner: 14 neue Formen für Banner, Datum und Uhrzeit – Pinselstrich, Trockenpinsel, Zerrissen, Welle, Zackig, Briefmarke, Sechseck, Banderole, Trapez, Schräg links, Ecken innen, Sprechblase, Blob, Tropfen
- Streamplan › Designer: Unter Story / Beitrag / Quadrat gibt es „Eigene Maße“ mit Breite und Höhe in Pixel (100–4096)
- Streamplan › Designer: Alle neuen Einstellungen werden in Vorlagen gespeichert und beim Laden wiederhergestellt
- Streamplan › Designer: Beim Einfügen eines Logos springt die Überschrift nicht mehr an die Startposition zurück

## Version 0.1.160 – 17.12.2026
- Streamplan › Designer › Texte: Jeder Text (Überschrift, Zeitraum, Datum, Uhrzeit, Kategorie) hat oben rechts einen An/Aus-Schalter. „Kein Zeitraum“ ist dadurch der Aus-Schalter beim Zeitraum. Beim Datum verschwindet nur der Text, der Kasten bleibt
- Streamplan › Designer › Texte: Neu geordnet – Schrift, Stil (Farbe, Größe), Format (kursiv, unterstrichen, GROSS und Ausrichtung zusammen in einer Zeile), Kontur, Versatz, Schatten
- Streamplan › Designer › Texte: Die Länge des Versatzes ist bei allen Texten einstellbar (bisher war sie so groß wie die Kontur-Stärke); der Versatz geht jetzt auch ohne Kontur
- Streamplan › Designer: Die Überschrift hat Griffe für Breite (links/rechts) und Höhe (oben/unten) wie die Banner. Wird der Kasten schmaler als der Text, schrumpft die Schrift mit
- Streamplan › Designer › Bilder: Neuer Knopf „Neu würfeln“ bei den Covern – würfelt die Drehung aller Cover neu, beliebig oft; „Zurücksetzen“ bringt die ursprüngliche Drehung zurück
- Streamplan › Designer: Videos und GIF-Aufnahmen werden mit 60 Bildern pro Sekunde exportiert (vorher 30)
- Streamplan › Designer: Keine dünnen dunklen Striche mehr auf den Figuren dort, wo ein Bild aus dem Banner ragt. Die Teile der Bildmaske überlappen sich jetzt, und der Glow wird auf Form und Bild in einem Durchgang gezeichnet (keine Naht mehr an der Formkante)

## Version 0.1.159 – 17.12.2026
- Version: bl0kz hat jetzt echte Versionsnummern 0.1.x – x ist die Testbuild-Nummer (diese Version ist 0.1.159). Sie steht in der App, im Updates-Fenster, im Installer-Dateinamen (bl0kz_0.1.159_x64-setup.exe) und in der Windows-Programmliste. „Build N“ wird nirgends mehr angezeigt
- Updates: bl0kz sucht beim Start und danach alle 30 Minuten bei GitHub nach einer neuen Version. Gibt es eine, erscheint ein Fenster mit den Änderungen (Changelog) und der Frage, ob geladen und installiert werden soll – mit „Später“ und „Diese Version überspringen“. Mit dem Schalter Releases | Testbuilds unter Einstellungen › Updates wählst du, ob auch Testbuilds angeboten werden
- Entwicklung: Neuer GitHub-Ablauf „Release freigeben“ – macht einen getesteten Testbuild zum Release, ohne neu zu bauen
- Streamplan › Designer: Bilder über dem Banner ragen unten nicht mehr aus der Form. Die Form begrenzt das Bild nach unten; rechts darf es ab dem unteren rechten Ende der Form gerade nach rechts herausragen (bei jeder Form). Der Glow auf dem überstehenden Teil bleibt

## Version 0.1.158 – 17.12.2026
- Streamplan: Der Knopf „Als Bild …“ heißt jetzt „Streamplan Designer“
- Streamplan › Designer: Bilder über dem Banner werden rechts nicht mehr abgeschnitten – sie dürfen seitlich aus dem Banner ragen (oben ging das schon, nach unten bleibt die Banner-Form)
- Streamplan › Designer: Der Innere Glow liegt jetzt auch auf dem Teil eines Bildes, der aus dem Banner ragt – nur auf den Pixeln, die wirklich etwas enthalten (bei transparenten Bildern also nur auf der Figur). Ragt das Bild nicht heraus, bleibt der Glow in der Banner-Form
- Streamplan › Designer: Rechts neu angeordnet – die Hinweise zum Ziehen stehen über der Vorschau, „Kopieren“ (mit Symbol) steht unten links und „Als Bild speichern“ unten rechts. Story, Beitrag und Quadrat haben je ein Symbol im passenden Format
- Streamplan › Designer: Neue Lupe (Symbol über der Vorschau rechts). Ist sie an, zeigt ein Fenster beim Darüberfahren den Bereich unter der Maus in der Export-Auflösung, Pixel für Pixel vergrößert. Mit dem Mausrad änderst du den Zoom (2× bis 10×), ein Klick auf die Lupe schaltet sie wieder aus
- Streamplan › Designer: Der Bereich unten heißt „Ausgewähltes Objekt“, ist als eigene Karte mit farbigem Rand abgesetzt, hat mehr Abstand und nutzt die volle Breite

## Version 0.1.157 – 17.12.2026
- Content Creator › Player: Neuer Schalter „Simpel | Advanced“ ganz rechts in der Zeile mit „Schnitt hier“, Link, Lock und „Element löschen“. Simpel zeigt die Aktivitätskurve, Buttons/Commands/Sounds, Clips und Exporte. Advanced zeigt zusätzlich Kategorie, Live-Zuschauer, eindeutige Chatter, Chat-Nachrichten, Subs/Bits und Follows
- Content Creator › Player: Die Aktivitätskurve (wie bei Twitch) zeigt, wann im Chat und bei Ereignissen am meisten los war. Die stärksten Stellen sind nummeriert und per Klick anspringbar
- Content Creator › Player: Neben dem Chat gibt es eine Aktivitäts-Ansicht (Alle | Aktivitätsanstieg | Clips) mit Uhrzeit, Chat-Anstieg in Prozent, neuen Subs/Follows und den dort erstellten Clips. Ein Klick springt im Video an die Stelle, „Clip“ erstellt dort einen Clip. Das Chat-Symbol blendet Chat und Aktivität ein/aus und zeigt das jeweils aktuelle Symbol
- Content Creator › Player: Live-Zuschauerzahlen werden ab jetzt während des Streams mitgeschrieben. Bei älteren Streams bleibt die Spur „Live-Zuschauer“ leer
- Streamplan › Designer: Neu geordnet mit den Reitern Allgemein (Tage, Hintergrund, Video-Ebene), Bilder (Logo, Banner-Bilder, Kategorie-Cover), Texte (Überschrift, Zeitraum, Datum, Uhrzeit, Kategorie) und Banner (Datum-Kasten, Form, Größe, Fläche, Innerer Glow, Schatten) und Vorlagen
- Streamplan › Designer: Alle Texte haben jetzt denselben Aufbau – Zeile „Schrift“ (Schriftart, Farbe, Größe, Dicke, Kursiv/Unterstrichen/GROSS, Ausrichtung), Zeile „Kontur“ (Farbe, Stärke, Versatz mit eigener Farbe und eigenem Winkel) und Zeile „Schatten“ (Farbe, Abstand, Weichheit, Winkel). Der Zeitraum hat eine eigene Schriftart und Ausrichtung
- Streamplan › Designer: Neu sind Kontur und Schatten bei allen Texten, die Größe des Datums, die Lage des Datum-Kastens (X/Y), die Lage der Cover (X/Y), der Winkel des Banner-Versatzes und ein Banner-Schatten
- Streamplan › Designer: Farben wählst du nur noch über den Farbwähler (eine Kachel in der Farbe). Die 20 Verläufe für den Hintergrund bleiben. Alle Schalter (An/Aus, Einfarbig/Verlauf, Gerade/Schräg, Nebeneinander/Gestapelt, Ausrichtung usw.) sind eingerahmte Knöpfe wie im Content Creator. Die Überschriften der Bereiche sind weiß
- Streamplan › Designer: Alte Designs und Vorlagen sehen unverändert aus (neue Einstellungen werden passend vorbelegt)

## Version 0.1.156 – 17.12.2026
- Designer: Die Schriftdicke-Auswahl (100–900) hat bisher nichts bewirkt – das ist behoben. Außerdem zeigt die Auswahl nur noch die Stufen, die die gewählte Schrift wirklich hat.
- Designer: Der Zeitraum unter der Überschrift hat jetzt eine eigene Textfarbe (Reiter „Überschrift“).
- Designer: „Hintergrund“ und „Über Banner“ liegen jetzt im Reiter „Bilder“. Die Kacheln beginnen bündig mit den anderen Einstellungen, füllen immer die ganze Breite und passen sich an, wenn Tage ein- oder ausgeblendet werden.
- Designer: „Ersetzen“ ist jetzt ein kleines Recycling-Symbol, die Beschreibungen sind kürzer, Breite/Verblassen/Deckkraft stehen in einer Zeile.
- Designer: GIFs funktionieren bei beiden Bildarten. Sie laufen in der Vorschau, beim Speichern entsteht ein Video als Schleife (Länge = längstes GIF, höchstens 60 s).
- Designer: Unten zeigt „Ausgewählt“ den Namen jetzt farbig an, und Größe, Drehung und die Knöpfe stehen in einer Zeile.

## Version 0.1.155 – 17.12.2026
- Streamplan › Designer: Schriftdicke einstellbar (100 bis 900) bei Überschrift, Zeitraum, Datum, Uhrzeit und Kategorie. Der Fett-Knopf („B“) ist dafür weggefallen. Nicht jede Schrift hat alle Stufen, dann nimmt der Designer die nächstpassende
- Streamplan › Designer: Überschrift, Zeitraum und Datum können eine Kontur (Stärke und Farbe) haben. Der Schalter „Versatz“ schiebt eine Kopie der Kontur nach rechts unten, genauso weit wie die Kontur dick ist (harter Schatten wie bei „HALLO Meine Freunde!“)
- Streamplan › Designer › Tage › Bilder: Neu „Hintergrundbild im Banner“ pro Tag. Es füllt die rechte Seite des Banners und verblasst nach links. Breite, Verblassen und Deckkraft sind einstellbar, Lage und Zoom pro Tag in der Vorschau (anklicken, ziehen, Ecken = Zoom). Es liegt unter dem Bild über dem Banner
- Streamplan › Designer › Tage › Bilder: Die beiden Bildreihen heißen jetzt „Hintergrundbild im Banner“ und „Bild über dem Banner“

## Version 0.1.154 – 16.12.2026
- Streamplan › Designer › Tage › Bilder: Das Tagesbild folgt jetzt unten der Form des Banners (schräg, unruhig usw.) und ist nicht mehr gerade abgeschnitten. Oben darf es weiter herausragen
- Streamplan › Designer › Banner: Neuer „Innerer Glow“ (An/Aus). Ein weicher, ovaler Verlauf, der von einem Punkt im Banner nach außen durchsichtig wird. Einstellbar sind Farbe, Deckkraft, Lage (waagerecht/senkrecht) und Größe (Breite/Höhe). Er liegt über dem Tagesbild, unter Text und Covern und bleibt in der Banner-Form
- Streamplan › Designer › Banner: Banner können jetzt niedriger werden. „Höhe“ geht bis -12 px, der „Zeilenabstand“ bei den Tagen bis 14 px. Das Datum darf dann oben und unten herausragen
- Streamplan › Designer › Tage › Bilder: Bei sehr niedrigen Bannern wird das Tagesbild nicht mehr winzig

## Version 0.1.153 – 16.12.2026
- Streamplan › Designer: „Karte“ heißt jetzt überall „Banner“ (Reiter und Hinweise)
- Streamplan › Designer: Die Meldung „außerhalb des Bereichs“ erscheint nur noch, wenn ein Banner wirklich über den Bildrand hinausragt. Banner dürfen jetzt bis zum Bildrand breit sein (bis 360 px)
- Streamplan › Designer › Tage: Neuer Bereich „Bilder“. Für jeden angezeigten Tag gibt es einen Platzhalter zum Bild einfügen. Das Bild liegt über dem Banner, aber unter Text und Covern, wird unten am Banner abgeschnitten und darf oben herausragen. Der untere Tag liegt immer über dem Tag davor
- Streamplan › Designer › Tage: Das Tagesbild sitzt standardmäßig links neben den Covern, etwas tiefer. In der Vorschau anklicken, ziehen und an den Ecken (oder unten bei „Ausgewählt“) vergrößern. Es wandert, dreht und wächst mit dem Banner mit. „Bildposition zurücksetzen“ bringt es zurück. Leere Stellen im Bild lassen sich durchklicken, dort wählst du den Banner an
- Streamplan › Designer › Tage: Uhrzeit und Kategorie haben jetzt Stil-Knöpfe (Fett, Kursiv, Unterstrichen, ALLES GROSS) und einen Schatten (An/Aus, Farbe, Abstand, Weichheit)
- Streamplan › Designer › Überschrift: Neu aufgeteilt in „Überschrift“ und „Zeitraum“ (vorher „Datum“). Die Überschrift hat Stil-Knöpfe inklusive ALLES GROSS und eine Schriftgröße, der Zeitraum eine eigene Größe und eigene Stil-Knöpfe
- Streamplan › Designer: Schatten der Cover sieht in der Vorschau und im gespeicherten Bild jetzt gleich aus

## Version 0.1.152 – 16.12.2026
- Streamplan › Designer: Das „ab“ vor der Uhrzeit ist weg
- Streamplan › Designer: Der Bereich „Tag-Kasten“ heißt jetzt „Datum“. Das Datum hat Hintergrundfarbe, Deckkraft und viele Formen (Rund, Kapsel, Schräg, Unruhig, Ecken ab, Ticket, Pfeil) und lässt sich zusätzlich schräg stellen
- Streamplan › Designer: Alle 20 Farbverläufe stehen in einer Zeile. Überall, wo es Farben gibt, stehen jetzt 20 in einer Reihe (danach Umbruch). Der Farbwähler mit dem Punkt ist nur noch so groß wie die anderen Farbkacheln
- Streamplan › Designer: Uhrzeit und Kategorie haben eine Schriftgröße. Dazu gibt es Stil-Knöpfe (Fett, Kursiv) bei Datum, Uhrzeit und Kategorie, bei der Überschrift zusätzlich Unterstrichen
- Streamplan › Designer: „Gerade ausrichten“ heißt jetzt „Rotation zurücksetzen“
- Streamplan › Designer: Ein Klick auf die Überschrift, das Logo oder einen Tag springt zum passenden Reiter (Überschrift, Bilder, Tage)
- Streamplan › Designer: Überschrift: Ausrichtung als drei Symbole in der Zeile der Schriftart, daneben die Stil-Knöpfe
- Streamplan › Designer: Karte: Die Höhe ist einstellbar (Innenabstand oben und unten), damit der Abstand zum Text kleiner werden kann
- Streamplan › Designer: Neuer „Zeilenabstand“ bei der Kategorie: Zwei Kategorien lassen sich näher zusammenschieben. Die Cover dürfen sich dabei überlappen, das untere liegt immer oben

## Version 0.1.151 – 16.12.2026
- Streamplan › Designer: Der Tag-Kasten sitzt jetzt immer senkrecht mittig in der Karte und steht links ein Stück über. Bei mehreren Streams an einem Tag bleibt er in der Mitte der ganzen Karte
- Streamplan › Designer: Luftiger: Alle Regler sind durch Zahlenfelder mit Pfeilen (hoch/runter) ersetzt, die Grenzen bleiben wie bei den Reglern. Der Rahmen steht in einer Zeile (Stärke, Deckkraft, Farbe)
- Streamplan › Designer: Farben ohne Kontur, zehn pro Reihe (zwei Reihen) und daneben der Farbwähler mit Hex-Code. Auch die Farbverläufe sind ohne Kontur in Zehnerreihen. Neu: „Eigener Verlauf“ mit zwei Farben und Drehung (0–360°)
- Streamplan › Designer: Wenn ein Video geladen ist, heißt der Knopf „Als Video speichern“ (MP4, 1080 Pixel breit, 30 Bilder pro Sekunde, ohne Ton). Du stellst Start und Länge (10–60 Sekunden) ein. Ist das Video kürzer, wird es so lang wie das Video – mit „Wiederholen (Loop)“ läuft es bis zur eingestellten Länge. Während der Aufnahme (läuft in Echtzeit) gibt es Fortschritt und „Abbrechen“. Ein Video wird beim Schließen nicht gespeichert, nur das Standbild; für eine neue Aufnahme das Video erneut hochladen
- Streamplan › Designer: Ein 9:16-Video passt automatisch genau ins Bild und wird von der Mitte aus vergrößert
- Streamplan › Designer: Tage ein- und ausblenden (Haken pro Tag) und „Tage ohne Stream ausblenden“. Die übrigen Tage rutschen mit ihren bisherigen Abständen zusammen; beim Wieder-Einblenden ist alles wie vorher
- Streamplan › Designer: Datum im Tag-Kasten wahlweise nebeneinander oder gestapelt; gestapelt lassen sich die Schriftgrößen von Tag und Datum einstellen
- Streamplan › Designer: Lange Kategorien brechen in einer zweiten Zeile um (höchstens 2 Zeilen, danach „…“). Der Zeilenabstand beim Umbruch ist kleiner als der Abstand zur nächsten Kategorie, und die Uhrzeit steht mittig zum ganzen Titel

## Version 0.1.150 – 16.12.2026
- Streamplan › Designer: Das Fenster hat jetzt immer die gleiche feste Größe. Nichts springt mehr, wenn man in den Editor klickt; „Auf alle Tage übernehmen“ ist immer da (grau, solange kein Tag angeklickt ist)
- Streamplan › Designer: Neue Anordnung: Vorschaubild rechts, darunter Story/Beitrag/Quadrat über die volle Breite, darunter „Als Bild speichern“ und „Kopieren“. Links ist deutlich mehr Platz für die Einstellungen. Die Reiter sind kompakter (Bilder, Überschrift, Tage, Karte, Vorlagen)
- Streamplan › Designer: Strg gedrückt halten = Objekte ohne Einrasten verschieben. Pfeiltasten verschieben das gewählte Objekt um 1 Pixel (mit Umschalt 10 Pixel)
- Streamplan › Designer: „Auf alle Tage übernehmen“ steht jetzt unter „Gerade ausrichten“, „Mittig“ und „Automatisch anordnen“
- Streamplan › Designer: Als Hintergrund kann zusätzlich ein Video hochgeladen werden. Mit dem Regler „Zeitpunkt“ wählst du das Bild aus dem Video. Dazu alle Photoshop-Mischmodi (Multiplizieren, Negativ multiplizieren, Ineinanderkopieren, Weiches/Hartes/Strahlendes Licht, Differenz, Luminanz …) und Deckkraft, Größe und Lage, damit die Verläufe dahinter sichtbar bleiben. Das Bild enthält den gewählten Videoausschnitt als Standbild und wird mit der Vorlage gespeichert
- Streamplan › Designer: Mehrere Kategorien an einem Tag stehen wieder untereinander, auch bei „Gleicher Stream wie davor“ (die Uhrzeit steht dann nur beim ersten)
- Streamplan › Designer: Die Cover der Kategorien lassen sich in der Größe einstellen (60–180 %); die Zeilen wachsen mit
- Streamplan: Neuer Knopf „Speichern“ speichert den Plan nur auf dem PC (violetter Hinweis oben, „Entwurf verwerfen“ möglich). „Als Bild …“ nutzt diesen Stand. Der violette Knopf „An Twitch senden“ schickt ihn erst, wenn du es willst
- Streamplan: Bilder landen im Ordner „Exporte/Streamplan“ neben bl0kz (und werden dort im Explorer markiert)
- Ganze App: Alle Regler haben jetzt eine dunkle Leiste mit rosa Füllung statt der weißen
- Ganze App: Alle Farbfelder öffnen einen eigenen Farbwähler mit Hex-Code-Feld (und Pipette, wo das Programm sie anbietet)

## Version 0.1.149 – 16.12.2026
- Streamplan › Designer: Neue Formen für die Tage: Rund, Kapsel, Schräg, Unruhig (wie dein Zackenband), Ecken ab, Ticket und Pfeil. Dazu eine Versatz-Fläche in eigener Farbe (wie der gelbe Streifen unter deinen Beispielen), eine Füllung als Verlauf von links nach rechts und für den Tag-Kasten die Form „Schräg“ mit eigener Textfarbe
- Streamplan › Designer: Das Logo lässt sich überall platzieren, auch im Instagram-Sperrbereich oben und unten. Es bleibt nur links und rechts innerhalb des Bildes
- Streamplan › Designer: Der Knopf heißt „Auf alle Tage übernehmen“, erscheint hervorgehoben nur, wenn ein Tag angeklickt ist, und überträgt Größe, Breite, Drehung und die waagerechte Lage (auch „Mittig“) auf alle anderen Tage
- Streamplan › Designer: Abstände wie in Photoshop: Beim Verschieben rastet ein Tag ein, wenn der Abstand zu seinem Nachbarn genauso groß ist wie ein Abstand, den andere Elemente schon haben, oder wenn oben und unten gleich viel Platz ist. Die Abstände werden rosa mit Zahl angezeigt
- Streamplan › Designer: „Automatisch anordnen“ erkennt den vorhandenen Abstand zwischen den Tagen, behält ihn bei und zentriert alles so, dass oben und unten gleich viel Rand zum Bildrand bleibt. Größe, Breite und Drehung bleiben erhalten
- Streamplan: Neuer Schalter „Gleicher Stream wie davor“ im Termin. Zwei Termine eines Tages erscheinen im Bild als ein Stream (gemeinsame Kategorien und mehrere Cover). Bei Twitch bleiben es zwei Termine
- Home: Beim Öffnen holt bl0kz den Streamplan (diese und nächste Woche) von Twitch, damit „Nächste Streams“ aktuell ist

## Version 0.1.148 – 16.12.2026
- Home: Die Seite „Dashboard“ heißt jetzt „Home“ (Häuschen-Symbol) und ist neu aufgebaut: großer Bereich „Letzter Stream“ mit Vorschaubild, Titel, Kategorie, Zahlen und Knopf „VOD ansehen“, daneben „Nächste Streams“ und „Errungenschaften“
- Home: „Nächste Streams“ zeigt die nächsten vier Termine aus dem Streamplan mit Cover, Tag und Uhrzeit. Ein Klick öffnet den Streamplan. Die Termine stammen aus dem zuletzt geladenen Stand des Streamplans
- Home: „Deine Kategorien“ und „Das könnte dir gefallen“. bl0kz merkt sich ab jetzt jede Kategorie, die du streamst. Darunter Karten für Decks, Commands und Soundboard
- Streamplan › Designer: Die Farbverläufe sind jetzt kleine abgerundete Kacheln zum Anklicken statt eines Dropdowns
- Streamplan › Designer: Die Cover stehen etwas weiter links, nur ein kleiner Teil des rechten Bildes ragt über den Rand
- Streamplan › Designer: Reiter „Streams“: Hintergrund der Tage einstellbar (Farbe, Deckkraft), dazu Rahmen mit Stärke, Farbe und Sichtbarkeit
- Streamplan › Designer: Neuer Reiter „Vorlagen“. Alle Einstellungen (Farben, Schriften, Positionen, Größen, Verlauf, Hintergrundbild, Logo) lassen sich unter einem Namen speichern, laden, überschreiben und löschen

## Version 0.1.147 – 16.12.2026
- Streamplan › Designer: Schriftarten wie im Schnitt-Fenster des Content Creators (Schriften vom PC und die Google-Schriften). Die Google-Schriften brauchen Internet zum Laden
- Streamplan › Designer: Das Logo erscheint nur, wenn eines hochgeladen ist. Es hat jedes Seitenverhältnis (Greifer und Rahmen passen sich der Form an), bleibt beim Ziehen und Vergrößern immer innerhalb des Bildes und ist unabhängig von der Überschrift: Die Ausrichtung der Überschrift verschiebt das Logo nicht mehr
- Streamplan › Designer: Jeden Tag kann man an den seitlichen Griffen breiter oder schmaler ziehen. „Alle Tage gleich groß“ heißt jetzt „Größe auf andere anwenden“ und überträgt Größe und Breite des gewählten Tages auf die anderen
- Streamplan › Designer: Die Cover der Kategorien stehen rechts am Rand der Tage und ragen leicht über die Kontur hinaus, jedes mit etwas anderer Drehung. Unter „Streams“ lässt sich das aus- und einschalten
- Streamplan › Designer: 20 Farbverläufe zur Auswahl (Dropdown unter „Bilder“). Ein hochgeladenes Hintergrundbild lässt sich jetzt in der Größe (50–300 %) und der Lage (waagerecht/senkrecht) anpassen
- Streamplan › Designer: Reiter „Streams“: Tag, Uhrzeit und Kategorie haben je eigene Schriftart und Farbe, dazu Kartenfarbe, Cover am Rand und Breite der Tage
- Streamplan › Bild speichern: Nach dem Speichern öffnet sich der Ordner „Exporte“ mit der neuen Datei markiert

## Version 0.1.146 – 16.12.2026
- Streamplan: Neue Seite mit Kalender-Symbol links unter „Content Creator“. Zeigt deinen Twitch-Streamplan als Woche (Mo–So) mit Uhrzeit, Kategorie-Cover und Titel. Mit ‹ und › blätterst du durch Wochen, „Diese Woche“ springt zurück. Die Daten kommen direkt von Twitch, „Von Twitch laden“ holt sie neu
- Streamplan › Bearbeiten: Pro Tag „+ Stream“. Rechts öffnet sich „Stream bearbeiten“ mit Titel (bis 140 Zeichen), Kategorie-Suche (zuletzt benutzte stehen direkt da), Tag, Start, Ende, „Ende offen“ (auf dem Plan steht dann nur „ab 17:00“) und „Jede Woche wiederholen“. Mehrere Streams pro Tag sind möglich
- Streamplan › An Twitch senden: Schickt nur das, was du geändert hast (neu, geändert, gelöscht, abgesagt). Vorher prüft bl0kz, ob ein Termin in der Vergangenheit liegt oder sich mit einem anderen überschneidet, und sagt dir das in einfachen Worten. Danach zeigt die Seite wieder den echten Stand von Twitch. Wiederholende Termine: Änderungen und Löschen gelten für alle Wochen (steht im Bearbeiten-Feld); ändert sich die Uhrzeit, legt bl0kz die Serie bei Twitch neu an. „Nur diesen Termin absagen“ gibt es nur für den nächsten Termin einer Serie, weil Twitch immer den nächsten absagt
- Streamplan › Urlaubsmodus: Urlaub (von – bis) bei Twitch eintragen und wieder beenden. Ein eingetragener Urlaub steht oben auf der Seite
- Streamplan › Vergangene Wochen: bl0kz merkt sich jede Woche, die du ansiehst, und zeigt sie später schreibgeschützt. Tage, an denen du wirklich gestreamt hast, haben ein grünes „Gestreamt“ mit Uhrzeit. Twitch selbst gibt vergangene Termine nicht mehr heraus
- Streamplan › Als Bild …: Neuer Designer für Instagram. Die Vorschau ist exakt das fertige Bild (1080 × 1920 bei Story, 1080 × 1350 bei Beitrag, 1080 × 1080 beim Quadrat). Jeder Tag, die Überschrift und das Logo lassen sich ziehen, drehen und vergrößern. Dabei rasten sie an Mitte, Rand und anderen Elementen ein, und „gerade ✓“ zeigt, dass ein gedrehtes Element wieder waagerecht ist
- Streamplan › Designer: Drei Reiter. „Bilder“: eigener Hintergrund (wird gespeichert), Abdunkeln, eigenes Logo (bleibt gespeichert, bis du ein neues hochlädst). „Überschrift“: Text, Schriftart, Farbe, Ausrichtung (links, zentriert, rechts) und Datum-Stil. „Streams“: Schriftart, Textfarbe, Tag-Farbe, Kartenfarbe und Breite der Tage. Tage und Tags stehen immer linksbündig. Unter den Reitern wählst du das Format (Story 9:16, Beitrag 4:5, Quadrat 1:1)
- Streamplan › Designer: Bei Story 9:16 hält die Anordnung oben und unten genau den Platz frei, den Instagram für Profilbild und Chatzeile braucht (8,72 %, aus deinem Screenshot gemessen). Ragt etwas hinein, wird es orange. „Automatisch anordnen“ ordnet alles passend neu an
- Streamplan › Bild speichern: „Als Bild speichern“ legt eine PNG-Datei im Ordner „Exporte“ ab, „Kopieren“ legt das Bild in die Zwischenablage

## Version 0.1.145 – 16.12.2026
- Variablen › OBS: Neuer Reiter „OBS“ neben „Globale Variablen“ und „Eigene Variablen“. Er zeigt live alle OBS-Werte, die man in Blöcken benutzen kann: verbunden, aktuelle/vorherige/Vorschau-Szene, Studio-Modus, Stream, Aufnahme, Replay-Puffer, virtuelle Kamera, Stream-Dauer, Profil, Szenensammlung, Übergang sowie CPU, FPS, verpasste und verlorene Bilder und Bitrate. Jeder Eintrag hat eine kurze Erklärung und – wo bekannt – den Hinweis, wie man denselben Wert in SAMMI oder Streamer.bot bekommt. Ein Klick kopiert die Variable, z. B. {obs.streaming}. Ist OBS nicht verbunden, steht oben ein Hinweis
- Variablen › OBS: Die Werte stehen in Blöcken und Feldern als {obs.streaming}, {obs.recording}, {obs.cpu} usw. zur Verfügung (1 = ja, 0 = nein bei Ja/Nein-Werten). Bei mehreren OBS-PCs gibt es sie zusätzlich pro PC, z. B. {obs.Streaming_PC.streaming}
- Variablen: Die automatischen OBS-Variablen stehen nicht mehr unter „Globale Variablen“, sondern im neuen Reiter „OBS“

## Version 0.1.144 – 16.12.2026
- Ablauf-Editor › If: DANN und ANSONSTEN sind jetzt richtige abgesetzte Bereiche. Jeder hat eine eigene dunklere Fläche mit Rand und runden Ecken. Oben steht die Überschrift mit Hinweis, darin liegen die Blöcke, und unten schließt das Feld „Klicken, um einen neuen Block hinzuzufügen …“ den Bereich ab. Verschachtelte Ifs und Kategorien in einem Zweig liegen sauber in dessen Bereich

## Version 0.1.143 – 16.12.2026
- Ablauf-Editor › Kategorie, If, Switch, Case: Die Plus-Knöpfe sind weg. Stattdessen steht unter jedem Inhalt (bei If getrennt für DANN und ANSONSTEN) ein dezentes, gestricheltes Feld „Klicken, um einen neuen Block hinzuzufügen, oder Block hierher ziehen“. Ein Klick öffnet die Block-Suche, außerdem kann man Blöcke direkt auf das Feld ziehen. Das Feld ist auch bei vorhandenen Blöcken da und rutscht darunter. Wurde etwas kopiert, erscheint rechts im Feld ein Einfügen-Symbol
- Ablauf-Editor › Kategorie, If, Switch, Case: Kopfzeile jetzt einzeilig wie bei normalen Blöcken – Name mit Schild und Anzahl der Blöcke darunter, Felder (Beschriftung darunter) in derselben Zeile, Farbpunkt, Delay-Kasten, Auge und aktiv-Punkt rechts. Bei der Kategorie steht das Kommentarfeld in der Zeile
- Trigger: Die Beschriftungen der Trigger-Felder (bei Buttons und Commands) sind jetzt genauso hell wie bei den Blöcken

## Version 0.1.142 – 16.12.2026
- Ablauf-Editor › Blöcke: Neue Blockzeile. Name mit Kategorie darunter, die Felder mit Beschriftung darunter und das Delay stehen jetzt in einer Reihe; Auge und „aktiv“-Punkt sitzen ganz rechts. Bei vielen Feldern brechen die Felder in die nächste Zeile um
- Ablauf-Editor › Blöcke: Delay ist ein eigener Kasten mit Beschriftung „Delay“ (ohne Pfeil-Knöpfe) und wird orange, sobald er größer als 0 ist
- Ablauf-Editor › Blöcke: Alle Feld-Beschriftungen sind jetzt gleich hell und gut lesbar (vorher waren sie bei normalen Blöcken gedämpft)
- Ablauf-Editor › Blöcke: Ein angeklickter Block leuchtet wie ein Command, in dem man gerade arbeitet (pinker Rand mit Leuchten, Farbe aus den Einstellungen). Laufende Blöcke leuchten weiter wie bisher
- Ablauf-Editor › If, Kategorie: Das Plus zum Hinzufügen sitzt jetzt mittig – bei DANN und ANSONSTEN jeweils unter den Blöcken des Zweigs, in der Kategorie unter deren Blöcken. Die kleinen Leisten rechts in den Kopfzeilen von DANN/ANSONSTEN entfallen
- Ablauf-Editor › Blöcke: Das Kategorie-Schild beim Drüberfahren entfällt, die Kategorie steht jetzt immer unter dem Namen

## Version 0.1.141 – 16.12.2026
- Content Creator: Der Player bewegt sich nicht mehr, wenn ein Menü aufgeht – Profil-Menü und Namensschilder der linken Leiste liegen wieder hinter dem Player (Stand vor Build 140)
- Decks › Ausgewählter Button: Jede Änderung am Button (Name, ID, Farbe, Textfarbe, Größe, Icon, Trigger, Optionen …) zählt jetzt als Änderung am Deck. Oben im Deck leuchtet „Speichern“ auf, „Verwerfen“ setzt alles zurück
- Decks › Ausgewählter Button: Neuer „Speichern“-Knopf ganz unten, der aufleuchtet, sobald es Änderungen gibt
- Decks › Ausgewählter Button: „Trigger“ und „Optionen“ stehen jetzt oben über Name und Button-ID, „Ablauf bearbeiten“ ist ein normaler Knopf, „Löschen“ ist ein Mülleimer-Symbol oben rechts neben dem Namen
- IDs: Button-, Command- und Sound-IDs müssen jetzt überall eindeutig sein. Wer eine schon vergebene ID einträgt, bekommt einen Hinweis und die alte ID bleibt. Neue IDs werden automatisch so vergeben, dass es keine Überschneidung gibt
- Gruppen (Decks und Commands): Die drei Punkte sind jetzt immer sichtbar, das Menü schließt sich bei einem Klick daneben, und unter dem Gruppennamen ist keine Trennlinie mehr – Kopfzeile und Einträge wirken wie ein Element

## Version 0.1.140 – 16.12.2026
- Linke Leiste (Decks und Commands): Beim Drüberfahren leuchten die Einträge wieder in der Hover-Farbe (standardmäßig pink) statt in Violett/Weiß
- Content Creator: Alle Knöpfe und Auswahlfelder (Zurück, Vor, Geschwindigkeit, Springen …) haben jetzt dieselbe deckende Farbe. Vorher waren sie durchsichtig bzw. leicht unterschiedlich. Das Lautstärke-Symbol hat die gleiche Farbe wie die anderen Symbole
- Content Creator: Die Namen der linken Leiste und das Profil-Menü erscheinen jetzt auch über dem Player – der Player weicht kurz aus, solange sie sichtbar sind
- Decks und Commands: Gruppen sind jetzt ein Kasten. Die Einträge stehen sichtbar innerhalb der Gruppe, nicht mehr darunter
- Startbildschirm: Logo größer, Glow etwas größer und die Farbbewegung schneller

## Version 0.1.139 – 16.12.2026
- Startbildschirm: Der Glow ist jetzt klein und dezent und liegt direkt an den Formen des Logos. Farben wandern langsam durch die Buchstaben. Der Farbring und die großen Farbflächen sind weg

## Version 0.1.138 – 16.12.2026
- Oberfläche: Konturen sind wieder 1 px dick (nur die bewusst dicken Stellen bleiben bei 2 px)
- Commands: Ein bearbeiteter Command bekommt nur noch Rand und Glow in der Highlight-Farbe – der Hintergrund bleibt unverändert
- Decks › Ausgewählter Button: Neue Einstellung „Textfarbe“ (Farbfelder und Farbrad). Gilt im Deck, im Popout und in der Vorschau
- Decks und Commands: Über das Plus in der Leiste gibt es jetzt „Neue Gruppe (zum Ordnen)“. Gruppen lassen sich auf- und zuklappen, per Doppelklick umbenennen und mit „Gruppe auflösen“ wieder entfernen
- Decks und Commands: Einträge und ganze Gruppen lassen sich per Ziehen verschieben – Einträge auch in eine Gruppe hinein
- Startbildschirm: Logo steht in der Mitte mit einem bunten, wandernden Glow (ähnlich den KI-Animationen von Google). Version, Ladebalken und Text sind in der unteren Hälfte

## Version 0.1.137 – 16.12.2026
- Decks › Ausgewählter Button: Bei „Emoji“ erscheint jetzt das komplette Emoji-Menü mit allen Kategorien und „Zuletzt verwendet“. Einfügen per Tastatur geht weiter
- Decks und Commands: Der Abstand der Listen-Überschrift ist jetzt auf beiden Seiten gleich
- Oberfläche: Graue Flächen und Knöpfe sind jetzt violett getönt wie die Auswahlfelder – in der ganzen App und im Content Creator
- Oberfläche: Alle Konturen sind 2 px dick
- Linke Leiste: Beim Drüberfahren kommt keine graue Fläche mehr, sondern Rand und Hintergrund in der Hover-Farbe
- Einstellungen › Interface › Hover-Farbe: Standard ist jetzt die Highlight-Farbe (vorher Gelb). Wer noch das alte Gelb hatte, bekommt automatisch die Highlight-Farbe
- Oberleiste: Test-Trigger, Aktive Trigger, Event Log, Globale Variablen, OBS und Twitch sehen jetzt gleich aus (Höhe, Rundung, Rand, Zähler)
- Einstellungen › Interface › Animationen: „Aus“ gilt jetzt wirklich überall – auch für Menüs und Hinweise außerhalb der Hauptfläche, das Popout-Deck-Fenster und den Content Creator (der Content Creator übernimmt die Einstellung beim nächsten Öffnen)
- Content Creator: Der Play-Knopf verändert sich beim Drüberfahren nicht mehr, sondern wird nur etwas größer
- Content Creator: Zeit und Uhrzeit stehen jetzt zweizeilig rechts neben der Lautstärke, wie im Entwurf
- Content Creator: Werkzeugleiste unter dem Player in einer Reihe gruppiert – Rückgängig/Wiederholen, Schnitt hier mit Andocken und Sperre, dann Element löschen (rot)
- Content Creator › Schnitt-Fenster: Der Play-Knopf ist rund, pink und leuchtet wie der große Play-Knopf
- Content Creator: Übernimmt jetzt die Highlight- und Hover-Farbe aus den Einstellungen

## Version 0.1.136 – 16.12.2026
- Decks: Die rechte Leiste „Ausgewählter Button“ ist jetzt immer da (330 px breit, wie im Entwurf). Ohne Auswahl steht dort „Nichts ausgewählt“; erst nach einem Klick auf einen Button erscheint der Inhalt. Ein Klick ins Leere im Raster hebt die Auswahl wieder auf
- Decks › Ausgewählter Button: Schnell-Einstellungen wie im Entwurf – Name und Button-ID, Farbe (Reiter und Farbfelder), Textgröße (Regler, „Auto“ zurücksetzbar), Breite und Höhe mit Plus/Minus, Icon (Nur Text, Emoji, Eigenes Icon), Textschatten und Button aktiv. Ist daneben kein Platz, kommt der Hinweis „Hier ist kein Platz“
- Decks › Ausgewählter Button: „Ablauf bearbeiten“, Trigger, Optionen, Kopieren, JSON und Löschen sind unten fest
- Decks › Lang drücken: Das kleine Fenster zeigt nur noch die Größe (Ränder ziehen). Farbe und Name sind in der rechten Leiste
- Profilmenü: Das Menü unten links ließ sich nicht anklicken – ist behoben
- Oberfläche: Alle pinken Haupt-Knöpfe (Speichern, Ablauf bearbeiten, Command hinzufügen, Übernehmen …) leuchten jetzt wie im Entwurf
- Oberfläche: Das gewählte Deck hat Rosa-Füllung, Rand und Glow; angeklickte Commands bekommen ebenfalls aktiven Rand und Glow; die übrigen Commands sind jetzt Glas statt Lila
- Oberfläche: Hintergrund mit deutlich kräftigeren Farbverläufen (Lila oben rechts, Pink unten links, etwas Blau unten rechts)
- Decks, Commands, Soundboards: Das Auf- und Zuklappen der Bereiche ist weg. Stattdessen schaltet ein Schalter in der Kopfzeile die Liste zwischen groß und klein um
- Content Creator: Neuer Look wie im Entwurf – Kopfleiste mit Zurück-Knopf und Lokal/Twitch- sowie VOD/Clips-Schaltern, großer leuchtender Play-Knopf, pinker „Clip“-Knopf mit Glow, Chat-Leiste, Timeline mit Werkzeugleiste oben und lila Spuren, Stream-Karten mit Chips (Twitch, Lokal, Exporte, Raids, Subs, Follower)
- Sound Link: Überarbeitet – Glas-Karten, Blöcke mit Farbverlauf und Glow in der Blockfarbe, größere Pegelanzeige, pinke Haupt-Knöpfe

## Version 0.1.135 – 16.12.2026
- Statistiken: Die Seite hat jetzt vier Reiter – Übersicht (Kennzahlen und Verlauf), Buttons & Commands, Streams und Kanalpunkte
- Einstellungen › Interface: Der Abschnitt „Linke Leiste“ ist wieder entfernt – Statistiken, Content Creator, Sound Link und OBS Studio sind immer in der Leiste
- Oberfläche: Restliche lila Flächen (Listen, Menüs, Auswahlfelder, gestrichelte Felder) auf den neuen halbtransparenten Stil umgestellt

## Version 0.1.134 – 16.12.2026
- Decks: Neues Button-Panel rechts neben dem Raster. Klickst du einen Button an, siehst du dort Name, Farbe, Blöcke, den Aktiv-Schalter und Schnellzugriffe: Ablauf bearbeiten, Aussehen, Trigger, Optionen, Duplizieren, Als JSON kopieren, Löschen
- Dashboard: Neue Kennzahlen-Kacheln oben (Decks, Buttons, Commands, Extensions)
- Statistiken: Es sind zuerst nur die vier wichtigsten Zahlen zu sehen; die übrigen (Raids, Subs & Bits, Streams) lassen sich mit „Weitere Zahlen“ einblenden
- Einstellungen: Die 14 Bereiche sind in vier Gruppen sortiert (Konto & Verbindungen, Medien & Inhalte, App, Info) und haben oben ein Suchfeld
- Einstellungen › Interface: Neuer Abschnitt „Linke Leiste“ – Statistiken, Content Creator, Sound Link und OBS Studio lassen sich einzeln in der Leiste ein- und ausblenden
- Content Creator: Stream-Liste, Player und Schnitt-Fenster im neuen Stil (halbtransparente Flächen, rundere Karten, Farbverlauf im Hintergrund)
- Oberfläche: Dialoge (z. B. Button-Einstellungen) und die Extensions-Seite im neuen Stil

## Version 0.1.133 – 16.12.2026
- Block-Editor: Die Farbauswahl für den Button ist jetzt ein einzelnes Farbfeld oben links; ein Klick öffnet die Farben (und bei Drehreglern die Wahl Hintergrund/Ring). Das spart Platz in der Kopfzeile
- Oberfläche: Neues Design, Etappe 2 (weiterer Teil) – Felder, Knöpfe, Rahmen und Eingabefelder im ganzen Programm (Editor, Button-Einstellungen, Commands, Extensions) sind jetzt im selben halbtransparenten Stil wie die Karten

## Version 0.1.132 – 16.12.2026
- Oberfläche: Das Profilbild sitzt wieder in der linken Leiste – jetzt direkt über „Extensions“ und „Einstellungen“ (nicht mehr auf der Extensions-Seite). Der grüne Versions-Punkt bleibt ganz unten
- Oberfläche: Neues Design, Etappe 2 (erster Teil) – Karten und Felder auf Dashboard, Statistiken, Decks, Commands, Extensions und Einstellungen sind jetzt runder und halbtransparent („Glas-Look“) statt dunkellila

## Version 0.1.131 – 16.12.2026
- Oberfläche: Decks, Commands und Soundboard sind jetzt getrennt – jedes hat ein eigenes Symbol in der linken Leiste und zeigt nur noch seine eigene Liste
- Oberfläche: Oben links steht das echte bl0kz-Logo (ohne Hintergrund)
- Oberfläche: Das Profil (Wechseln, Exportieren, Importieren, Profilbild, Aktiv-Punkt) findest du jetzt oben auf der Seite „Extensions“
- Oberfläche: Der grüne Punkt ganz unten zeigt weiter die Version an (beim Darüberfahren steht die Versionsnummer da)

## Version 0.1.130 – 16.12.2026
- Oberfläche: Neues Design, Etappe 1 – links gibt es jetzt eine schmale Icon-Leiste (Dashboard, Decks, Commands, Statistiken, Content Creator, Sound Link, OBS Studio; unten Extensions, Einstellungen, Profil). Beim Darüberfahren erscheint der Name
- Oberfläche: Die Liste mit Decks, Commands und Soundboards ist nur noch auf den Seiten „Decks“ und „Commands“ zu sehen – auf allen anderen Seiten hast du mehr Platz
- Oberfläche: Das Profil-Menü öffnet sich jetzt vom Profilbild unten links
- Oberfläche: Hintergrund mit sanftem Farbverlauf in deiner Akzentfarbe

## Version 0.1.129 – 16.12.2026
- Oberfläche: Zurück zum Aussehen von Build 125 (linke Seitenleiste mit Decks und Commands). Das neue Menü oben (Builds 126–128) ist auf dem Zweig „menue-oben“ gesichert und kann später wieder aufgegriffen werden
- Oberfläche: Wer in den Builds 126–128 auf einer der neuen Seiten (Home, Deck-Liste, Command-Liste, Soundboard) war, landet beim Start wieder auf dem Dashboard

## Version 0.1.128 – 16.12.2026
- Hauptmenü: Kein Zucken mehr beim Hovern über die Kacheln (die Kacheln wachsen jetzt weich, ohne dass die Maus zwischen zwei Kacheln hin und her springt)
- Hauptmenü: Der Name der Kachel steht jetzt wie bei der PS5 rechts neben der großen Kachel, unter den anderen Kacheln – auch in der kleinen Leiste oben
- Hauptmenü: Wachsen und Einblenden des Namens dauern jetzt 0,3 Sekunden; der Inhalt darunter rutscht nicht mehr so weit nach unten

## Version 0.1.127 – 15.12.2026
- Hauptmenü: Die Kacheln zeigen nur noch das Icon. Die aktive Kachel ist groß mit hellem Rand, ihr Name steht darunter (wie bei der PS5). Fährt man mit der Maus über eine Kachel, wird sie ebenfalls groß und zeigt ihren Namen; das gilt auch in der kleinen Leiste oben
- Hauptmenü: Abstände neu – die Kachel-Leiste sitzt mittiger zwischen oberer Leiste und Überschrift
- Kopfzeile: „Home“, „Profil“ und „OBS“ in Montserrat Bold (bleibt beim Hovern und Anklicken gleich breit, nichts zuckt)
- Kopfzeile: Profilbild kleiner, mehr Abstand zwischen Profilbild, Einstellungen und Extensions; Extensions hat jetzt ein Puzzle-Icon
- Decks und Commands (Karten): Symbol oben, darunter die Angabe (z. B. „0 Buttons · 4×3“), der Name ganz unten; oben und unten gleich viel Abstand

## Version 0.1.126 – 15.12.2026
- Neues Hauptmenü: Die linke Seitenleiste ist weg. Oben gibt es Home, Profil und OBS, rechts Extensions, Einstellungen und das Profil-Menü (Profil wechseln, exportieren, importieren, Bild ändern)
- Neues Hauptmenü: Unter der Kopfzeile liegen Kacheln für Dashboard, Decks, Commands, Soundboard, Statistik, Content Creator, Sound Link und OBS Studio. Auf der Startseite „Home“ sind sie groß, in jedem anderen Bereich werden sie klein und bleiben oben sichtbar
- Decks: Eigene Seite mit Karten (Schalter aktiv/aus, ⋮-Menü mit Einstellungen, Duplizieren, Exportieren, Löschen, Ziehen zum Sortieren, „Deck hinzufügen“ mit Neu/Import/Remote Deck, Suche, Remote-Decks). Ein Klick auf die Karte öffnet den Editor, oben links bringt „Decks“ zurück
- Commands: Eigene Seite mit Karten für die Command-Gruppen (gleiche Funktionen wie bei den Decks), im Editor bringt „Commands“ zurück
- Soundboard: Platzhalter-Seite („kommt bald“)
- Profil und OBS: Sind jetzt eigene Fenster (oben „Profil“ und „OBS“) und stehen nicht mehr in den Einstellungen
- Start: Die App startet immer auf „Home“
- Aussehen: Dunkel-violetter Hintergrund mit Leuchten

## Version 0.1.125 – 10.12.2026
- Export-Fenster: Überschrift jetzt „Clipname.mp4“ wurde exportiert!; die Angaben 16:9 und 9:16 stehen über den Videos
- Export-Fenster: Statt Reitern gibt es drei Plattform-Knöpfe (Instagram, YouTube, TikTok) mit Haken rechts – hochgeladen wird auf alle angehakten (die Auswahl wird gemerkt). Darunter ein Titel-Feld (nur YouTube) und eine Beschreibung für alle angehakten Plattformen; der Zeichenzähler zeigt das strengste Limit
- Export-Fenster: „Ordner öffnen“ unten links, „Auf Plattformen hochladen“ (bei nur einer Plattform z. B. „Auf Instagram hochladen“) und „Fertig“ unten rechts auf einer Höhe. Der Hinweis „noch nicht verknüpft“ ist weg

## Version 0.1.124 – 10.12.2026
- Export: Nach dem Export öffnet sich ein Fenster mit Vorschau (16:9 und/oder 9:16, bei beiden nebeneinander und gemeinsam abspielbar, nur ein Video mit Ton), Knopf „Ordner öffnen“ und „Fertig“ unten rechts
- Export: Reiter für Instagram, YouTube und TikTok mit Beschreibung und Zeichenzähler (Instagram 2200, TikTok 4000; YouTube Titel 100 und Beschreibung 5000). Der Upload-Knopf ist noch ein Platzhalter und wird später mit Einstellungen › Social Media verknüpft
- Export: Nach dem Export bleibst du im VOD (oder auf der Clips-Seite), wo du zuletzt warst, statt im Clip-Fenster zu landen. Die Timeline zeigt den neuen Export sofort

## Version 0.1.123 – 10.12.2026
- Clips: Reihenfolge der Knöpfe ist jetzt Play, Im VOD, Ordner, danach das Schere-Symbol (bei Twitch-Clips: Play, Im VOD, Laden, Schere)
- Clips: Der Ordner-Knopf öffnet jetzt den Ordner mit markierter Datei statt „Dokumente“ (Pfade mit Leerzeichen wurden falsch an Windows übergeben)
- Untertitel: Ein Wort ohne Satzzeichen vor einer Pause (z. B. „Ich“ nach „… geiler.“) wird jetzt zum nächsten Satz gesetzt statt ans Ende des alten
- Untertitel: „Nur Sprache erkennen (VAD)“ ist wieder standardmäßig an (zusammen mit „Mit Ton abgleichen“ am besten)

## Version 0.1.122 – 10.12.2026
- Untertitel: Neuer Ton-Abgleich. Die Wörter bleiben in der richtigen Reihenfolge, liegen möglichst dort, wo wirklich Ton ist (nicht in Stille), und werden nicht mehr hinter eine Pause geschoben oder stark zusammengequetscht
- Untertitel: Neuer Schalter „Mit Ton abgleichen“ unter „Untertitel erzeugen“ (standardmäßig an). Aus = reine Whisper-Zeiten, nur absurd lang gedehnte Wörter werden gekürzt
- Untertitel: „Nur Sprache erkennen (VAD)“ ist jetzt standardmäßig aus, weil es bei leiser Sprache das Satzende abschneiden konnte
- Clips: Neuer Filter oben auf der Seite: Alle / Twitch / Lokal / Exportiert (wird gemerkt)

## Version 0.1.121 – 10.12.2026
- Untertitel, Erkennung: Neue Zeit-Korrektur, entwickelt an deinen drei Test-Clips. bl0kz misst jetzt die Lautstärke im Sprachbereich (alle 50 ms) und trennt „leise“ von „laut“ automatisch. Wörter, die Whisper in eine leise Stelle gelegt hat (z. B. von Störgeräuschen erzeugt, während du noch gar nicht sprichst), rücken ans Ende dieser Pause, also dorthin, wo wirklich etwas zu hören ist
- Untertitel, Erkennung: Zu lang gedehnte Wörter („Ich habe“ über 2 Sekunden, obwohl gar nicht gesprochen wird) werden auf eine natürliche Länge gekürzt; Wörter vor einer Pause rücken an das Wort danach, Wörter mit Satzzeichen behalten ihren Anfang
- Untertitel, Export-Datei: Die Datei „.untertitel.json“ enthält jetzt auch die gemessene Schwelle und die gefundenen Pausen

## Version 0.1.120 – 10.12.2026
- Export: Sind Untertitel dabei, legt bl0kz im Ordner „Exporte“ neben das Video eine Datei „<Name>.untertitel.json“ – mit Clip-Titel, Export-Titel, Quelldatei, Bereich, Schnitten, den Whisper-Rohzeiten, den Zeiten nach der Korrektur, den gefundenen Pausen im Ton und den Einstellungen (VAD, Modell). Damit lässt sich das Untertitel-Timing genau auswerten, ohne Screenshots

## Version 0.1.119 – 10.12.2026
- Untertitel: Neuer Schalter „Nur Sprache erkennen (VAD)“ unter „Untertitel erzeugen“ (standardmäßig an). Whisper hört dann nur dort hin, wo wirklich gesprochen wird – weniger Zufallswörter bei Musik und Spielsound. Beim ersten Mal lädt bl0kz dafür ein kleines Zusatzmodell; klappt das nicht, wird ohne VAD erkannt
- Untertitel: Bekannte Whisper-Fehltexte aus Fernseh-Abspännen („Copyright WDR 2021“, „Untertitel im Auftrag …“, „Vielen Dank fürs Zuschauen“, „[Musik]“) werden automatisch aussortiert
- Untertitel: Der Reiter hat jetzt zwei Unterreiter – „Texte“ (die erkannten Sätze) und „Stil“ (Aussehen der Untertitel)

## Version 0.1.118 – 10.12.2026
- Schnitt-Fenster: Der Knopf ↺ (setzte den Bereich auf das ganze VOD) ist ersetzt durch echtes Rückgängig und Wiederholen (Symbole, auch Strg+Z / Strg+Y); es merkt sich Bereich, Schnitte, Ebenen, Untertitel, Sounds und den 9:16-Ausschnitt
- Schnitt-Fenster: Der zuletzt eingestellte 9:16-Ausschnitt (Aufteilung, Vollbild/gestapelt, Rahmen) wird gespeichert und beim nächsten Clip wieder geladen
- Untertitel, Erkennung: Wörter, die laut Whisper mitten in einer Pause beginnen, rücken ans Ende der Pause (egal wie lang); die Pausen werden nur im Sprachbereich des Tons gesucht, damit Musik und Spielsound sie weniger verdecken
- Timeline, Exporte: Ein Klick auf einen Export-Balken springt jetzt genau an den Anfang des Exports (vorher 8 Sekunden früher)
- Clips-Seite: Jeder lokale Clip und jeder Export hat einen Ordner-Knopf, der die Datei im Explorer anzeigt; „Abspielen“ heißt jetzt „Play“
- Clips-Seite: Oben rechts auf den Vorschaubildern stehen die Formate 16:9 und/oder 9:16 (je nachdem, was es gibt); Exporte zeigen jetzt auch ihre Länge in Sekunden; neue Exporte haben einen „Im VOD“-Knopf; Twitch-Clips haben einen „Im VOD“-Knopf

## Version 0.1.117 – 10.12.2026
- Player, Timeline: Das kurze Zucken eines Scrollbalkens am rechten Rand des ganzen Players beim Bewegen des Zoom-Balkens ist weg
- Player, Timeline: Neue dünne Spur „Exporte“ (gelb-grün) über den Clips zeigt, welcher Zeitraum des Streams exportiert wurde (gilt für Exporte ab diesem Build; Mauszeiger darüber zeigt den Namen, Klick springt dorthin)
- Untertitel, Erkennung: Whisper unterdrückt jetzt Geräusche und Musik gezielt (Schalter „-sns“ und „-nth“), Zeilen wie „[Musik]“ oder „♪“ werden aussortiert; kennt die Whisper-Version die Schalter nicht, läuft die Erkennung wie vorher

## Version 0.1.116 – 10.12.2026
- Schnitt-Fenster: Man kann jetzt bis 15× in das 5-Minuten-Fenster hineinzoomen (vorher 8×)
- Schnitt-Fenster, Untertitel: Untertitel-Blöcke können sich nicht mehr überlappen – beim Verschieben und beim Ziehen der Enden stoppen sie am Nachbarn und rasten magnetisch an dessen Anfang bzw. Ende ein; gilt auch für die Felder „Start“ und „Länge“ in der Seitenleiste, für neu erzeugte Untertitel und für eingefügte Sätze
- Untertitel, Erkennung: Das Timing wird jetzt feiner am echten Ton ausgerichtet – der Schwellwert passt sich der Lautstärke an (auch mit Spielton im Hintergrund), jedes Wort rastet an Sprechbeginn und Sprechende ein, und eine gleichmäßige Verschiebung der ganzen Erkennung wird automatisch ausgeglichen

## Version 0.1.115 – 10.12.2026
- Schnitt-Fenster, Clip aus dem VOD: Man kann jetzt bis 8× in das 5-Minuten-Fenster hineinzoomen (vorher je nach VOD-Länge nur etwa 3,6×), damit sich Untertitel und Ebenen genau anpassen lassen
- Player, Timeline: Die Chat-Balken liegen jetzt auf einem festen Zeitraster und springen beim Zoomen oder Scrollen nicht mehr hin und her; ihre Höhe bleibt beim Scrollen gleich
- Player, Timeline: Die Zeilen der Clips (und aller anderen Spuren) werden einmal für den ganzen Stream festgelegt und ändern sich beim Hineinzoomen und Scrollen nicht mehr
- Player, Timeline: „Rückgängig“ und „Wiederholen“ sind nur noch Symbole und stehen mit „Schnitt hier“ zentriert in der Mitte (Rückgängig links, Schnitt hier Mitte, Wiederholen rechts); Sperre, Andocken und Löschen bleiben rechts

## Version 0.1.114 – 10.12.2026
- Schnitt-Fenster: Der markierte Bereich lässt sich als Ganzes verschieben (Ziehen auf der lila Fläche zwischen den gelben Griffen; ein einfacher Klick wählt wie bisher das Stück aus). Die Länge bleibt gleich, Schnitte und entfernte Stücke bleiben an ihrer festen Stelle im Video
- Alle Zeitleisten (Player, Schnitt-Fenster, Twitch-Clip-Fenster): Kleine Striche für die feinen Zeitschritte, mittlere und lange Striche für die groben (z. B. 5 s, 10 s, 30 s, 1 min, 5 min). Sie passen sich dem Zoom an, damit man Zeiten immer gut abschätzen kann

## Version 0.1.113 – 10.12.2026
- Twitch-Clip-Fenster: Der markierte Bereich lässt sich nicht mehr links oder rechts aus dem sichtbaren Zeitfenster ziehen; „früher/später“ verschiebt das Fenster nur so weit, dass die Auswahl drin bleibt
- Schnitt-Fenster: Eigener Scrollbalken, der sich nur auf den bearbeitbaren Bereich (bei VOD-Clips die 5 Minuten) bezieht. Bei Zoom ×1 ist er ausgeblendet, mit jedem Zoom wird der Balken kleiner. Seitlich scrollen geht auch mit Shift + Mausrad

## Version 0.1.112 – 10.12.2026
- Player, Rückgängig/Wiederholen: Die Meldung „Kein Stream“ ist behoben (der Stream-Name kam beim Zurückholen nicht an)
- Player, Timeline: Twitch-VOD und lokale Videos haben jetzt getrennte Bereiche – das Twitch-VOD steht immer in einer eigenen Zeile ganz oben, lokale Videos behalten ihre Zeilen (Hochziehen erstellt weiter eine neue Video-Zeile)
- Player, Timeline: Gesperrte Videos zeigen keine Ziehgriffe mehr
- Schnitt-Fenster und Twitch-Clip-Fenster: Zeitstrahl ist starr und zeigt nur noch die Zeit im VOD (keine mitwandernde 0 mehr); beim Verschieben des markierten Bereichs bleibt der Zeitstrahl stehen
- Schnitt-Fenster, Play: Die Vorschau startet immer am Anfangsmarker, wenn der Bereich geändert wurde oder der Cursor außerhalb steht. Vorher passierte beim Drücken von Play oft nichts, bis man in die Zeitleiste klickte (die Vorschau setzte sich dauernd selbst zurück, solange das Video noch suchte)

## Version 0.1.111 – 10.12.2026
- Schnitt-Fenster, Clip aus dem VOD: Der sichtbare Bereich ist jetzt auf das Fenster (4 Minuten vor, 1 Minute nach dem Cursor) festgelegt – man kann nicht mehr auf das ganze VOD herauszoomen oder wegscrollen; hineinzoomen geht weiter
- Schnitt-Fenster, Clip aus dem VOD: Die Auswahl (Anfang/Ende) lässt sich nicht mehr aus diesem Fenster herausziehen, der Clip kann also nicht ungewollt Stunden lang werden
- Twitch-Clip: Beim Clippen aus einem Twitch-VOD wird alles außer dem Video abgedunkelt (Chat, Steuerung, Timeline), nur das Video bleibt hell; dazu ein Hinweis, dass der Clip auf Twitch gespeichert, heruntergeladen und danach im Content Creator weiterbearbeitet wird

## Version 0.1.110 – 10.12.2026
- Player, Schloss: Das Schloss gilt jetzt pro Video und bleibt gespeichert (auch nach dem Schließen und beim nächsten Öffnen). Ein gesperrtes Video lässt sich nicht verschieben, kürzen, schneiden oder löschen
- Player, Rückgängig: Ältere Videos ohne gespeicherte Startzeit blockierten das Zurückholen eines Schritts – behoben
- Player, Timeline: Clips stehen nur dann untereinander, wenn sie sich überschneiden; sonst teilen sie sich eine Zeile
- Player, Timeline: Die Knöpfe unter der Timeline (Rückgängig, Schnitt hier, Schloss, Löschen) bleiben immer sichtbar, auch wenn die Timeline höher ist als der Platz
- Schnitt-Fenster: Neuer Zeitstrahl über der Zeitleiste – oben die Zeit ab Beginn der Auswahl (0 = hier beginnt der Clip), darunter die Zeit im VOD
- Schnitt-Fenster, Clip aus dem VOD: Das Fenster zeigt jetzt 4 Minuten vor und 1 Minute nach dem Cursor (wie bei Twitch: der Moment, der gerade lief)
- Schnitt-Fenster, Untertitel: Der gelbe Rahmen umschließt jetzt den ganzen Satz samt Start- und Länge-Feld
- Untertitel-Erkennung: Wörter, die laut Erkennung mitten in einer Sprechpause beginnen, rücken ans Ende der Pause (Sätze erscheinen nicht mehr so früh, wenn der Ton Pausen hat)
- Twitch-Clip-Fenster: Zeitstrahl über der Zeitleiste (0 = Beginn des Clips, darunter die Zeit im VOD)

## Version 0.1.109 – 09.12.2026
- Player, Chat-Suche: Der Filter durchsucht jetzt den ganzen Chat, egal wo der Cursor steht (vorher nur bis zur aktuellen Stelle); ein Klick auf einen Treffer springt dorthin
- Player, Timeline: Neue Knöpfe „Rückgängig“ und „Wiederholen“ (auch Strg+Z / Strg+Y) für Verschieben, Kürzen, Zeilenwechsel, Schneiden, Löschen eines Stücks und Abgleich. Ein komplett gelöschtes Video oder ein neuer Import setzt den Verlauf zurück
- Schnitt-Fenster, Untertitel: Mindestbreite der Blöcke jetzt in Pixeln – Längen stimmen auch bei starkem Zoom und die Griffe lassen sich fassen
- Schnitt-Fenster, Untertitel: „Start“ und die Zeit neben jedem Satz zählen ab Beginn des Auswahlbereichs (0 = hier beginnt der Clip)
- Twitch-VOD herunterladen: Fortschrittsbalken mit „x MB von ca. y GB“; vorab Schätzung der Größe im Original und nach Neuberechnung (wird genauer, sobald der Download läuft)

## Version 0.1.108 – 09.12.2026
- Content Creator: Twitch-Clips eines Streams werden gleich beim Öffnen gesucht – sie erscheinen sofort in der Timeline und im Springen-Knopf, nicht erst nach einem Klick auf „Clips“

## Version 0.1.107 – 09.12.2026
- Player, Springen zu Clips/Stellen: „Zurück“ springt jetzt zur vorherigen Stelle (vorher oft nur an den Anfang der aktuellen)
- Clip (lokales VOD): Das Schnitt-Fenster zeigt beim Öffnen etwa 2 Minuten links und rechts vom Cursor; mit dem Zoom lässt es sich bis zum ganzen Video rauszoomen (Zoom jetzt bis 200×)
- Clip über mehrere Videodateien: Liegt der Moment in einem Übergang zum nächsten Part, setzt bl0kz die Stücke aus allen betroffenen Videos zu einem Schnitt-Fenster zusammen (kurze Vorbereitung, danach normal schneiden); die Hilfsdatei wird beim Schließen gelöscht
- Videos: Bei gleicher Zeile hat ein Video mit bekannter Länge Vorrang vor einem ohne bekannte Länge

## Version 0.1.106 – 09.12.2026
- Timeline: markierte Videos haben links und rechts Greifer zum Kürzen und Verlängern (nur bei offenem Schloss); die Länge wird im Stream gespeichert
- Timeline: mehrere Video-Zeilen – ein Element nach oben aus der Zeile ziehen erstellt eine neue Zeile, leere Zeilen verschwinden von selbst; oben liegende Zeilen haben beim Abspielen Vorrang
- Timeline: Andocken (Link-Symbol unter der Timeline) – Elemente rasten bei kleinem Abstand an Enden anderer Elemente und am Stream-Anfang/-Ende ein, auch über Zeilen hinweg; ausgeschaltet lässt sich frei verschieben
- Timeline: „Schnitt hier“ teilt das markierte Video an der Cursor-Stelle in zwei Stücke, die sich einzeln verschieben, kürzen und löschen lassen
- „Element löschen“ löscht bei einem Stück nur das Stück, die Videodatei bleibt; erst das letzte Stück eines importierten Videos löscht auch die Datei
- Abspielen läuft von Stück zu Stück und von Datei zu Datei automatisch weiter

## Version 0.1.105 – 09.12.2026
- Chat: Twitch-Emotes sind jetzt animiert (wenn es sie animiert gibt) und werden mit ihrem Namen im Emotes-Ordner gespeichert (z. B. tw_123_Kappa.gif); ältere Streams laden sie online animiert und speichern sie beim Ansehen nach
- Timeline: Klick auf ein Video bewegt den Cursor nicht mehr, sondern markiert das Video in der Highlight-Farbe (nochmal klicken oder Esc hebt die Markierung auf)
- Timeline: nur das markierte Video lässt sich verschieben, und nur solange das Schloss (unter der Timeline, rechts) offen ist
- „Video löschen“ heißt jetzt „Element löschen“ und steht unter der Timeline rechts, neben dem Schloss
- Zeitleiste: Zeiten vor dem Stream-Beginn werden mit Minus angezeigt
- Clip-Knopf: Filmklappe statt Schere

## Version 0.1.104 – 09.12.2026
- Content Creator, Chat: neuer Filter (Trichter-Symbol oben im Chat) – nach Name, Wort oder Emote suchen und nur Mods, VIPs, Subs oder den Streamer zeigen; Klick auf eine Nachricht springt dorthin
- Timeline: Beim Verschieben eines Videos bleibt der Cursor an seiner Stelle

## Version 0.1.103 – 09.12.2026
- Content Creator, Abgleich und Import: Gespeicherte Video-Positionen werden jetzt wirklich übernommen (vorher sprang das Video nach dem Speichern auf die alte Stelle zurück, z. B. nach 7 Stunden)
- Abgleich: Nach „beginnt/endet genau hier“, „beginnt/endet mit dem Stream“, Ereignis und Uhrzeit bleibt der Cursor an der gewählten Stelle
- Timeline: neue Zeitleiste oben mit Zeit seit Stream-Beginn und Uhrzeit; Klick darauf springt dorthin
- Timeline: Klick auf einen Video-Block wählt dieses Video aus
- „Video löschen“ (rot, mit Mülleimer) steht jetzt neben „+ VOD“, sobald ein importiertes Video ausgewählt ist
- Zeitanzeige unter dem Play-Knopf sitzt ganz links

## Version 0.1.102 – 09.12.2026
- VOD-Import: Der Ladebalken zeigt jetzt den echten Fortschritt (vorher sofort 99 %)
- VOD-Import: Die Startzeit des Ausschnitts wird als Abstand zum Stream-Beginn eingegeben (02:00:00 = 2 Stunden nach Start), nicht mehr als Tageszeit
- Timeline: Videos ohne gespeicherte Zeit liegen am Stream-Anfang statt weit rechts; alle lokalen Videos lassen sich mit der Maus verschieben
- Abgleich: neuer Knopf „Video löschen“
- Zeitanzeige unter dem Play-Knopf: Zeit seit Stream-Beginn / feste Stream-Länge (unabhängig von der Länge der Videodatei), dahinter die Uhrzeit
- Timeline: beim Darüberfahren steht „h:mm:ss – hh:mm:ss Uhr“ (Zeit seit Stream-Beginn und Uhrzeit)

## Version 0.1.101 – 09.12.2026
- Content Creator, VOD importieren: neues Fenster – „Kompletter Stream“ oder „Ausschnitt“, optional mit Startuhrzeit in der Timeline
- Content Creator, VOD importieren: Ladebalken beim Kopieren; wählbar „Kopieren“ (Original bleibt) oder „Verschieben“
- Content Creator, Timeline: ein importierter Ausschnitt ist ein eigener gelber Block und lässt sich zeitlich ziehen; die Position wird im Stream gespeichert
- Content Creator, Abgleich: neue Knöpfe „VOD-Ausschnitt beginnt genau hier“ und „VOD-Ausschnitt endet genau hier“ (am Cursor)
- Content Creator, Abgleich: der Cursor lässt sich auch ohne passendes Video frei setzen

## Version 0.1.100 – 09.12.2026
- Content Creator: obere Leiste (Test-Trigger, aktive Trigger …) ist dort ausgeblendet
- Remote Deck: Regler folgen schneller und flüssiger, wie beim Popout-Deck

## Version 0.1.98 – 09.12.2026
- Schnitt, Audio: Sprachaufnahme wurde nicht eingefügt („Keine Daten“) – behoben
- Schnitt: Meldungen erscheinen jetzt über dem Schnitt-Fenster statt dahinter
- Content Creator, Liste: öffnet sich ein Fenster aus der oberen Leiste, verschwindet die Liste kurz, statt sich zu verschieben

## Version 0.1.97 – 09.12.2026
- Content Creator, Liste: Einträge sind schlanker; Titel, Infos, Quellen-Auswahl und Knöpfe sitzen mittig, die Anzeigen „Lokal“ und „Twitch“ bleiben oben rechts
- Content Creator, Liste: gibt es kein VOD, heißt der Knopf „Im Player ansehen“ – du siehst dann Timeline, Clips, Chat, Buttons und Ereignisse
- Content Creator, Liste: Zähler mit Beschriftung („Clips: Twitch, Lokal, Exporte“) plus Raids, Subs (jedes Geschenk zählt einzeln) und neue Follower
- Content Creator, Liste: während die Vorschaubilder erstellt werden, steht „Vorschau wird erstellt …“ am Bild; klappt es nicht, steht der Grund im Protokoll (System)
- Schnitt, Audio: Sounds lassen sich ein- und ausklappen und mit dem Greifer nach oben/unten ziehen (wie Text und Bild); neue Sounds klappen die anderen zu
- Schnitt, Audio: Mikrofon wählbar, Pegelanzeige beim Aufnehmen, verständliche Meldungen (keine Erlaubnis, nichts angekommen, fast stumm)
- Decks: ob Decks und Commands kompakt oder aufgeklappt sind, bleibt nach dem Neustart erhalten

## Version 0.1.96 – 09.12.2026
- Content Creator: komplett neu aufgebaut – zuerst eine Liste deiner Streams mit der Überschrift „Content Creator“ (wie auf den anderen Seiten), der Kalender und die linke Leiste sind weg
- Content Creator, Liste: oben Zeiträume „Letzter Stream, Letzte Woche, Letzter Monat, Letztes Jahr, Gesamt“, Lupe zum Suchen (nach VOD, Clips und Ersteller), „Verlauf“ mit den letzten 10 geöffneten Streams und der Einstellungen-Knopf
- Content Creator, Liste: unter der Überschrift steht der Ordner, in dem bl0kz die Inhalte speichert, mit Knopf zum Öffnen
- Content Creator, Liste: jeder Stream mit Vorschaubild (10 Bilder pro Stream im Unterordner „Thumbnails“, beim Darüberfahren mit der Maus laufen sie von links nach rechts durch), Titel, Tag, Datum, Startzeit, Länge und Anzahl der Clips auf Twitch, lokal und Exporte
- Content Creator, Liste: rechts oben Anzeigen „Lokal“, „Twitch“ und „Twitch-Download“; darunter Quellen-Auswahl, „VOD ansehen“ und „Stream Clips ansehen“
- Content Creator, Liste: Seiten mit 20 Streams, einstellbar bis 100
- Content Creator, Player: „Zurück“-Knopf zur Liste; die obere Leiste von bl0kz ist im Player ausgeblendet; Umschalter Lokal / Twitch / Twitch-Download, die Kapitelliste für YouTube ist entfernt
- Content Creator, Player: Steuerleiste in einer Zeile (Abspielen links, Springen in der Mitte, „+ VOD“, „↓ VOD“, „Clip“, „Chat EIN“, „Vollbild“ rechts); wird es eng, rutschen nur die Knöpfe in die zweite Zeile
- Content Creator, Player: „↓ VOD“ erscheint nur beim Twitch-VOD
- Content Creator, Player: Vollbild füllt jetzt das ganze Fenster (auch über dem Hauptmenü), Esc oder der Knopf beendet es
- Content Creator, Player: Schnitt- und Clip-Fenster fahren von unten hoch; der Positionsstrich ist auch über dem gewählten Bereich gut zu sehen

## Version 0.1.95 – 08.12.2026
- Content Creator, Player: Steuerleiste neu geordnet – oben die Zeitangabe (klein, mittig), darunter mittig Geschwindigkeit, 10 Sekunden zurück, runder Play-Knopf, 10 Sekunden vor und Lautstärke (alles mit Icons); darunter links „VOD hinzufügen“ und „VOD herunterladen“, in der Mitte die Springen-Knöpfe (Icons) mit dem Dropdown (Clips, Raids, Follows …), rechts „Clip erstellen“, „Chat EIN/AUS“ und Vollbild
- Content Creator, Player: „Eigenes Video“ heißt jetzt „VOD hinzufügen“; der Knopf „Clip zu Clip“ und die Anzeige „(Auto)“ (Qualität) sind entfernt
- Content Creator, Player: Springen zur nächsten Stelle blieb beim ersten Eintrag hängen (z. B. bei Clips) – behoben
- Content Creator, Player: öffnet oben ein Fenster, wird der Player nicht mehr zusammengequetscht, sondern nur dort beschnitten, wo das Fenster liegt

## Version 0.1.94 – 08.12.2026
- Fernbedienung (Remote-Deck): Drehregler sehen jetzt genauso aus und lassen sich genauso bedienen wie die Original-Regler (Ring, Punkt, Wert; ziehen, Mausrad, Klick)
- Aktive Trigger: Fenster etwas breiter; die Reiter lassen sich mit der Maus zur Seite ziehen, damit „Commands“ nicht mehr abgeschnitten wird
- Schnitt: „Sound-Datei einfügen“ und „Aufnehmen“ gibt es nur noch im Reiter „Audio“ (nicht mehr über der Zeitleiste); der Aufnahme-Knopf ist ein roter Punkt im Kreis und wird bei laufender Aufnahme komplett rot mit weißem Symbol und dem Text „Stopp“
- Schnitt: Alles in der Zeitleiste außer dem Clip selbst (Texte, Bilder, Sounds, Sprachaufnahmen, Untertitel) lässt sich markieren und mit Entf löschen
- Linux: Build-Anleitung ergänzt (Ton-Bibliothek), damit der Linux-Build nicht mehr abbricht

## Version 0.1.93 – 08.12.2026
- Variablen: oben wählst du zwischen „Globale Variablen“ und „Eigene Variablen“; bei „Eigene“ stehen alle Buttons mit ihrer Button-ID, aufklappbar mit den dauerhaften Variablen und Werten
- Allgemein: Klick auf „OBS 0/1 verbunden“ öffnet ein Fenster zum Aktualisieren bzw. neu Verbinden
- Content Creator: der Video-Player bleibt sichtbar, wenn oben ein Fenster aufgeht (er weicht nur aus)
- Decks, Commands, Soundboards: dritte Ansicht – nach dem Aufklappen nochmal klicken zeigt schmale Zeilen mit kleinen Icons ohne Beschreibung; noch ein Klick klappt zu. Abstände im aufgeklappten Zustand etwas kleiner
- Emoji-Auswahl: jetzt alle Emojis, in mehr Kategorien
- Allgemein: ist dein Twitch-Kanal live, zeigt das Profilbild einen roten Ring mit „LIVE“
- Commands: eigene Command-ID und Gruppen-ID (Warteschlangen funktionieren damit auch für Commands, gemeinsam mit Buttons)
- Commands: bekommen dieselben Trigger wie Buttons (ohne Trigger reagiert der Command wie bisher im Chat)
- Aktive Trigger: Commands erscheinen zwischen den Buttons
- Buttons und Commands: Eingabefelder wachsen mit jedem Zeilenumbruch (auch bei den Kategorie-Blöcken)
- Fernbedienung (Remote-Deck): Drehregler sind jetzt bedienbar (Mausrad oder Ziehen, Klick drückt den Regler)
- Content Creator: „Clip zu Clip“ springt ±10 Sekunden und hat Modi (Clips, Button-Trigger, Raids, Follows, Subs, Marker …), immer sichtbar
- Content Creator: Streamliste mit Zeitraum-Auswahl (Heute, 7/14/30/60/90 Tage, Letztes Jahr, Alle) und Seiten (Anzahl pro Seite einstellbar, höchstens 50)
- Content Creator: Twitch-VOD herunterladen (Knopf neben „Clip erstellen“, mit Qualitäts- und Bitrate-Auswahl, wird im bl0kz-Ordner gespeichert)
- Content Creator: eigene Videodatei zu einem Stream importieren; Abgleichshilfe für den Chat (Video beginnt/endet mit dem Stream, „Ereignis ist genau jetzt im Video“, Uhrzeit eingeben)
- Schnitt: Texte und Bilder lassen sich drehen (Regler „Drehung“, Doppelklick = 0)
- Schnitt: Texte und Bilder können ein- und ausgeblendet werden, auch mit Gleiten (von unten/oben/links/rechts), Dauer einstellbar – gilt in Vorschau und Export
- Schnitt: neuer Reiter „Audio“ – Sound-Dateien einfügen, Waveform in der Zeitleiste, verschieben und kürzen, Lautstärke, Ein-/Ausblenden in Sekunden
- Schnitt: Mikrofon-Knopf 🎤 für Sprachaufnahmen (Voice-over): Video läuft mit, Aufnahme erscheint als roter Balken mit Waveform
- Schnitt: Sounds und Sprachaufnahmen können den Clip-Ton bzw. andere Sounds leiser machen (Haken pro Sound, Stärke einstellbar); der Export mischt alles in den Ton
- Schnitt: Untertitel – Plus-Knopf fügt einen neuen Satz darunter ein, Start und Länge sind einstellbar, Länge und Lage lassen sich in der Zeitleiste ziehen, Klick auf einen Untertitel dort öffnet seine Zeile
- Schnitt: „Untertitel erzeugen“ fragt, ob eigene oder geänderte Sätze behalten werden sollen
- Schnitt: Zoom in der Zeitleiste (− und ＋ unten, oder Strg + Mausrad)

## Version 0.1.92 – 08.12.2026
- Aktive Trigger: neuer Reiter „Alles“ zeigt Warteschlangen, Buttons und Commands zusammen
- Aktive Trigger: fertige Einträge blenden sich jetzt langsam aus, statt sofort zu verschwinden
- Buttons: neue Variablen `{cooldown.user}`, `{cooldown.global}`, `{cooldown.seconds}` und `{cooldown.time}` (Cooldown-Zeit des Buttons, z. B. in „Send Twitch Chat Message“)

## Version 0.1.91 – 08.12.2026
- Allgemein: neues Logo (App-Symbol, Startbild, Programm-Icon)
- Allgemein: die Seitenleiste mit Profil, Dashboard usw. reicht jetzt ganz nach oben; die obere Leiste schließt rechts daran an, das Logo ist dort entfernt
- Allgemein: bl0kz merkt sich Fenstergröße, Position und ob es maximiert war
- Variablen: {time} zeigt jetzt auch die Sekunden (HH:mm:ss); {uhrzeit} bleibt HH:mm
- Content Creator: der Knopf „Clip“ heißt „Clip erstellen“; der Knopf „Highlight“ ist entfernt

## Version 0.1.90 – 08.12.2026
- Sound Link: Ansicht wie bei den Decks – leere Plätze gestrichelt mit großem Plus, höchstens 4 Blöcke pro Zeile (bei schmalem Fenster weniger)
- Sound Link: Klick auf einen Block öffnet ihn über die ganze Seite; Änderungen gelten erst nach „Übernehmen“ (Abbrechen verwirft). Dadurch ruckelt die Namenseingabe nicht mehr, und beim Übernehmen wird der Block neu gestartet – ein Quellenwechsel gilt sofort
- Sound Link: jeder Block hat einen An/Aus-Punkt wie die Deck-Buttons; Titel „Block 1 „Name“ bearbeiten“; Feld heißt nur noch „Name“
- Sound Link: Pegelanzeige und kbps werden direkt aktualisiert, ohne die ganze Oberfläche neu zu zeichnen – die App ruckelt nicht mehr
- Seitenleiste: Dashboard, Statistiken, Content Creator, Sound Link und OBS Studio stehen zu zweit in einer Zeile (bei sehr schmaler Leiste eine pro Zeile), alle gleich schmal; „Sound Link“ ist nicht mehr eingerückt
- Decks: das Menü der drei Punkte öffnet sich bei Decks am unteren Rand nach oben und liegt nicht mehr unter „Extensions / Einstellungen“
- Remote Decks: schlichte Ansicht wie ein normales Deck (Name, Spalten und Reihen ausgegraut, nur das Raster); Buttons drücken führt sie auf dem PC aus, dem das Deck gehört, ohne dort das Popout-Deck zu öffnen
- Netzwerk: verbundene PCs lassen sich mit „Entfernen“ aus der Liste nehmen (und wieder zulassen)
- Sound Link: Block-Programme starten wieder (Windows Defender hatte die veränderte Programm-Kopie blockiert, „os error 225“)

## Version 0.1.88 – 08.12.2026
- Einstellungen: neuer Bereich „Netzwerk“ – bl0kz mit anderen bl0kz im Heimnetz verbinden (Name des PCs, Verbindungs-Code zum Kopieren, Code vom anderen PC eintragen, Neuen Code erzeugen, gefundene PCs, IP von Hand). Der Code gilt für alles; es gibt keine Rollen wie Erst- oder Zweit-PC, beide dürfen dieselben Konten haben
- Decks: neuer Schalter „Mit anderen bl0kz teilen“ in den Deck-Einstellungen
- Decks: neu „Remote Deck …“ im Plus-Menü – ein geteiltes Deck von einem anderen PC auswählen; es erscheint in der Deck-Liste unter „Remote“ mit 🔗 vor dem Namen, zeigt nur das Deck-Raster (nicht bearbeitbar), wird grau wenn der andere PC nicht erreichbar ist, und alles, was du drückst, läuft auf dem PC, dem das Deck gehört
- Sound Link: jetzt in bl0kz unter „Sound Link“ (neben Content Creator) – 8 Blöcke im Button-Design, Farbe frei wählbar, Senden oder Empfangen, Qualität (unkomprimiert oder Opus 64–320 kbps, mit kbps-Anzeige). Ohne eingeschaltetes Netzwerk steht dort ein Hinweis. Die Block-Programme starten erst, wenn „Sound Link an“ eingeschaltet ist
- Sound Link: Empfangen spielt automatisch als App unter dem Blocknamen („Abspielen auf“ entfällt); „Auch als Mikrofon in Windows anbieten“ nimmt automatisch ein freies virtuelles Kabel und nennt das Mikrofon wie den Block (hervorgehoben angezeigt, einmalige Admin-Abfrage). Das Häkchen „Kabel-Mikrofon nennen“ entfällt, es passiert immer
- Sounds: Sound-Blöcke und ElevenLabs spielen jetzt über einen eigenen Player in bl0kz.exe – Wave Link sollte sie als App „bl0kz“ zeigen statt unter „System“ (bitte testen)

## Version 0.1.84 – 04.12.2026
- Content Creator: Stream-Marker vom Twitch-VOD erscheinen über der Timeline als Dreieck in Highlight-Farbe mit gestrichelter Linie (Beschreibung beim Überfahren, Klick springt hin)
- Content Creator: der Knopf „Clip“ öffnet direkt das Schnitt-Fenster – beim lokalen VOD die letzten 30 Sekunden, beim Twitch-VOD die Twitch-Clip-Leiste
- Content Creator: die Twitch-Clip-Leiste liegt jetzt unten und benutzt den normalen Player (kein zweiter Twitch-Player mehr – der hat das Standbild hinterlassen)
- Content Creator: Umschalter „Lokal | Twitch“ steht links vom Titel, die aktive Quelle ist in der Highlight-Farbe

## Version 0.1.83 – 04.12.2026
- Exporte: Dateinamen (Event-Log-Export, Profil-, OBS- und Extension-Exporte, OBS-Import-Sicherungen) tragen jetzt die Ortszeit statt der Weltzeit (vorher 2 Stunden zu früh)
- Statistiken: „Decks & Commands“ und „Twitch Stats“ lassen sich wieder ausblenden; auch der Zeitraum wechselt wieder sofort (die Seite wurde seit der Trennung vom Dashboard nicht neu berechnet)
- Statistiken: neuer Bereich „Chat“ – Top-Chatter (Nachrichten pro Nutzer) und meistgenutzte Emotes (Twitch, 7TV, BTTV, FFZ) aus den aufgezeichneten Stream-Chats, je 20 pro Seite zum Blättern; richtet sich nach dem gewählten Zeitraum
- Content Creator: Clips stehen in der Timeline untereinander, jeder mit Titel; Doppelklick auf einen Clip öffnet ihn direkt im Schnitt-Fenster (Twitch-Clips werden vorher geladen)
- Content Creator: Knopf „Popout“ entfernt – bearbeitet wird direkt in bl0kz
- Content Creator: Auswahlfelder (z. B. Geschwindigkeit) im dunklen bl0kz-Design

## Version 0.1.82 – 04.12.2026
- Fenster: Verschieben an der oberen Leiste läuft jetzt direkt über Windows – sollte auch mit eingebettetem Player sofort gehen, ohne vorher die Größe zu ändern
- Start: beim Einlesen des OBS-Ordners zeigt der Startbildschirm Fortschritt und was gerade gelesen wird (z. B. welche Log-Datei); die Zeiten stehen danach im Event Log unter „Start fertig“

## Version 0.1.81 – 04.12.2026
- Start: der Startbildschirm wartet jetzt auf alles – OBS-Ordner und OBS-Logs einlesen (das hat bisher nach dem Start die Oberfläche für mehrere Sekunden blockiert), Verbindung zu OBS (höchstens 10 s), Twitch (höchstens 15 s) und den Player; erst dann erscheint die App
- Start: dauert der Start länger als 60 Sekunden, erscheint „Im abgesicherten Modus starten“ – bl0kz startet dann einmal ohne OBS-Ordner, ohne OBS-Verbindung (WebSocket) und ohne Twitch; unten erscheint ein Hinweis mit „Normal neu starten“

## Version 0.1.80 – 04.12.2026
- Leistung: das automatische Backup beim Start hat alle Daten (Decks mit Bildern usw.) zweimal komplett umgewandelt und bl0kz dabei mehrere Sekunden eingefroren – jetzt wird das einmal hinter dem Startbildschirm vorbereitet und wiederverwendet; das Backup läuft außerdem erst, wenn bl0kz eine Weile ruhig läuft
- Fenster: das Verschieben aus Build 79 ist zurückgenommen (es sprang hin und her) – wieder wie vorher
- Event Log: die Knöpfe „Zum VOD“ sind entfernt
- Diagnose: im Event Log (Bereich „System“) steht nach dem Start, wie groß die gespeicherten Daten sind und welche Teile am größten sind

## Version 0.1.79 – 04.12.2026
- Fenster: Verschieben an der oberen Leiste neu – nimmt Windows das Ziehen nicht an (hängt), schiebt bl0kz das Fenster selbst; Doppelklick maximiert wie gewohnt
- Diagnose: im Event Log (Bereich „System“) steht jetzt, wie lange der Start gedauert hat (mit allen Schritten), wann die Oberfläche länger als 0,4 s blockiert war und ob bl0kz beim Verschieben einspringen musste

## Version 0.1.78 – 04.12.2026
- Leistung: Datei-, Prozess- und Netzwerk-Befehle von bl0kz laufen jetzt im Hintergrund statt auf dem Fenster-Faden – das Fenster ruckelt und friert nicht mehr ein, wenn bl0kz gerade viel lädt (z. B. kurz nach dem Start)
- Start: der Startbildschirm wartet jetzt, bis der Player wirklich fertig geladen hat (Streams, VODs, erster Stream)

## Version 0.1.77 – 04.12.2026
- Content Creator: der eigene Bereich für den Player aus Build 75 ist zurückgenommen – er machte die ganze App träge (Seiten wurden halb gezeichnet, Fenster ließ sich schlecht verschieben)
- Content Creator: gegen das alte Standbild im pausierten Twitch-VOD wird der Twitch-Player beim Springen jetzt kurz aus- und wieder eingeblendet

## Version 0.1.76 – 04.12.2026
- Start: bl0kz startete in Build 75 nicht (nur das Symbol im Infobereich) – behoben
- Start: der Startbildschirm ist jetzt in der App selbst (kein eigenes Fenster mehr); das Fenster erscheint sofort
- Start: der Player der Seite „Content Creator“ wird immer einmal im Hintergrund vorgeladen – egal, auf welcher Seite bl0kz startet; erst danach verschwindet der Startbildschirm und es geht dort weiter, wo du aufgehört hast
- Content Creator: der Player wird beim Wechsel auf die Seite nicht jedes Mal neu geladen

## Version 0.1.75 – 04.12.2026
- Start: steht bl0kz auf „Content Creator“, wartet der Startbildschirm („Player wird geladen …“), bis der Player fertig ist – danach erscheint das Fenster und lässt sich sofort verschieben
- Content Creator: Twitch-Player läuft in einem eigenen Bereich ohne Video-Overlay der Grafikkarte – gegen das alte Standbild, das bei pausiertem Twitch-VOD nach dem Springen stehen blieb
- Content Creator: beim Klicken in die Timeline springt der weiße Strich auch bei Twitch-VODs sofort mit
- Schnitt-Fenster: „＋ Logo“ heißt jetzt „＋ Bild“

## Version 0.1.74 – 04.12.2026
- Content Creator: bei Twitch-VODs ohne Chat erscheint mitten im Chat der Knopf „⬇ Chat laden“ (vorher war der Knopf gleich wieder verschwunden)

## Version 0.1.73 – 04.12.2026
- Content Creator: wird bl0kz auf der Seite „Content Creator“ gestartet, lädt der Player jetzt sofort (vorher erschien nur der Hinweis auf die Einstellungen)
- Fenster: lässt sich nach dem Start wieder sofort an der oberen Leiste verschieben (vorher erst nach einer Größenänderung)
- Twitch-Clip-Fenster: das Video passt jetzt ins Fenster, alle Knöpfe sind erreichbar
- Content Creator: nach dem Twitch-Clip-Fenster blieb im Twitch-VOD manchmal ein Standbild über dem Video liegen – behoben

## Version 0.1.72 – 04.12.2026
- Content Creator: neues Fenster „Twitch-Clip“ für Streams ohne eigenes VOD – Bereich im Twitch-VOD wählen (5–60 Sekunden), „Clip erstellen und bearbeiten“: bl0kz erstellt den Clip auf Twitch, lädt ihn herunter und öffnet ihn im Schnitt-Fenster (erreichbar über „Clip“ › „Schnitt-Fenster“ beim Twitch-VOD)
- Content Creator: Twitch-Clips aus reinen Twitch-VODs bekommen automatisch einen eigenen Stream-Ordner
- Content Creator: Twitch-Chat wird nach dem Stream automatisch nachgeladen und im Stream-Ordner gespeichert
- Content Creator: oben im Chat umschalten zwischen „bl0kz“ (eigene Aufzeichnung) und „Twitch“ (Chat aus dem VOD, mit deinen Ereignissen)
- Schnitt-Fenster: in 9:16 unter dem Video wählen zwischen „Gestapelt“ (zwei Ausschnitte) und „Vollbild“ (ein Hochkant-Ausschnitt, im 16:9-Bild verschiebbar und in der Größe änderbar)

## Version 0.1.71 – 04.12.2026
- Schnitt-Fenster: jede Text- und Logo-Ebene hat einen eigenen Balken unter der Zeitleiste – in der Mitte ziehen = verschieben, an den Enden ziehen = kürzer/länger (die Knöpfe „ab hier / bis hier / immer“ sind weg)
- Schnitt-Fenster: Ebenen mit dem Greifer ⠿ nach oben oder unten ziehen – oben in der Liste = vorne im Bild
- Schnitt-Fenster: Ebenen lassen sich einklappen (auch alle auf einmal); neue Ebenen klappen die anderen automatisch ein
- Schnitt-Fenster: beim Export wählen: 16:9, 9:16 oder beide nacheinander
- Schnitt-Fenster: 16:9 und 9:16 haben eigene Ebenen und einen eigenen Untertitel-Stil – beim ersten Wechsel wird alles aus dem anderen Format übernommen (oder die ★-Vorlage geladen)

## Version 0.1.70 – 04.12.2026
- Neu: Startbildschirm mit Logo, Version und Fortschritt („Daten werden geladen …“) – das Hauptfenster erscheint erst, wenn alles bereit ist
- Content Creator: Scrollbalken, Häkchen, Schieberegler und Farbfelder im Player und Schnitt-Fenster im bl0kz-Design
- Schnitt-Fenster: Einstellungen für Texte und Untertitel neu angeordnet – Bezeichnung links, Einstellung rechts; Schatten hat jetzt eine eigene Farbe
- Schnitt-Fenster: über 70 Google Fonts zur Auswahl, dazu „Andere“: jede Google-Schrift per Namen laden

## Version 0.1.69 – 04.12.2026
- Schnitt-Fenster: neues Format 9:16 – links das 16:9-Bild mit zwei Ausschnitten (Oben/Unten), die man verschiebt und am Punkt vergrößert (Seitenverhältnis bleibt), rechts die Hochkant-Vorschau; der gelbe Balken ändert die Aufteilung oben/unten. Export in 1080×1920
- Schnitt-Fenster: Ebenen in 16:9 und 9:16 – Texte (z. B. Name) mit Schriftart, Größe, Farbe, Hintergrund, Kontur, Schatten und Leuchten sowie Logos (Bild wählen); direkt in der Vorschau verschieben, sichtbar „ab hier“/„bis hier“
- Schnitt-Fenster: Untertitel automatisch erzeugen (whisper.cpp, offline auf dem PC, Deutsch) – Wort für Wort leuchtend oder ganze Zeile, Stil frei einstellbar, Zeilen bearbeiten oder löschen, Position in der Vorschau ziehen
- Schnitt-Fenster: Vorlagen speichern und laden (Format, Ausschnitte, Ebenen, Untertitel-Stil); mit ★ wird eine Vorlage beim Öffnen des Formats automatisch geladen
- Einstellungen › Content Creator: Sprachmodell für Untertitel wählbar (base / small / medium)

## Version 0.1.68 – 04.12.2026
- Content Creator: neues Schnitt-Fenster – Vorschau, Anfang/Ende mit Griffen ziehen, Schnitte setzen (Taste S), Stücke entfernen oder wieder behalten (Entf), Vorschau überspringt entfernte Stücke; Export als MP4 in den Ordner „Exporte“ des Streams (über die Grafikkarte, wenn möglich) mit Fortschrittsanzeige
- Content Creator: Schnitt-Fenster erreichbar über ✂ bei lokalen Clips, Exporten und Twitch-Clips (werden vorher automatisch geladen) sowie über „✂ Clip › Schnitt-Fenster“ im lokalen VOD
- Content Creator: Reiter „Clips“ zeigt jetzt auch die Exporte
- Content Creator: Ein aus dem Twitch-VOD erstellter Clip wird automatisch geladen, sobald Twitch ihn verarbeitet hat, und erscheint ohne Neustart bei den Clips

## Version 0.1.67 – 04.12.2026
- Save Clip: vertikale Clips von Aitum Vertical werden jetzt zuverlässig gefunden – bl0kz gibt Aitum einen eigenen Dateinamen mit, holt die Datei aus dem Aitum-Ordner und legt sie als „Titel_vertical.mp4“ in den Clips-Ordner des Streams
- Einstellungen › Content Creator: neues Feld „Ordner der Aitum-Backtrack-Clips“ (leer = aus den Aitum-Einstellungen lesen); zeigt an, wo bl0kz die Aitum-Einstellungen gesucht hat
- Save Clip: Steht der Befehl im Titel (z. B. „!clip Kevin baut einen Unfall“ bei {message}), wird „!clip“ im Dateinamen weggelassen
- Content Creator: Die Aufnahme wurde nach dem Stream manchmal unnötig als „(2)“ umbenannt – behoben

## Version 0.1.66 – 04.12.2026
- Content Creator: Fehler behoben, durch den der Player auf „Player lädt …“ hängen blieb und bl0kz nicht mehr reagierte. Klappt die eigene Player-Ansicht nicht, schaltet bl0kz automatisch auf den eingebetteten Player um (Twitch-VODs dann über „Popout“)

## Version 0.1.65 – 04.12.2026
- Content Creator: Twitch-VODs laufen jetzt auch direkt auf der Seite (nicht nur im Popout) – der Player ist dafür eine eigene Ansicht im Fenster
- Content Creator: Beim Hochziehen des Trenners wachsen die Spuren der Timeline mit (Chat, Video, Ereignisse, Clips)
- Content Creator: Ohne VOD neuer Schalter „⏭ Clip zu Clip“ – an: springt von Clip zu Clip; aus: die Timeline läuft durch, damit man Chat, Buttons und Ereignisse zwischen den Clips nachverfolgen kann
- Event Log: eigener Filter „Content Creator“
- Save Clip: vertikal jetzt als Auswahl „Automatisch, wenn der Backtrack läuft“ (Standard) – speichert den Aitum-Backtrack direkt mit dem Titel als Dateinamen; „Länge“ als Auswahl (kürzen oder ganzen Puffer behalten)
- Content Creator: Replay-Puffer und Aitum-Backtrack, die bl0kz gestartet hat, werden nach dem Stream wieder gestoppt

## Version 0.1.64 – 04.12.2026
- Content Creator: Im Kalender sind jetzt nur die Tage mit Streams farbig (auch reine Twitch-VODs); Klick auf einen Tag zeigt die Streams dieses Tages
- Content Creator: Chat alter Twitch-VODs nachladen („⬇ Chat von Twitch laden“) – mit Abzeichen und Emotes, gespeichert als chat-twitch.jsonl im Stream-Ordner (für reine Twitch-VODs wird ein eigener Ordner angelegt). Die eigene Aufzeichnung wird nie überschrieben; beide Chats ergänzen sich ohne doppelte Nachrichten. Läuft über einen inoffiziellen Twitch-Weg und kann irgendwann aufhören zu funktionieren
- Content Creator: „✂ Clip“ im Player – aus dem lokalen VOD einen Clip beliebiger Länge schneiden oder aus dem Twitch-VOD einen Twitch-Clip (5–60 Sekunden) erstellen, jeweils bis zur aktuellen Stelle

## Version 0.1.62 – 04.12.2026
- Content Creator: Kalender über der Stream-Liste – Wochen mit Streams sind farbig (je mehr Streams, desto kräftiger), Pfeile für Monate und Jahre (ab Januar 2026). Die Liste zeigt die letzten 7 Tage oder die angeklickte Woche
- Content Creator: Twitch-VODs, die noch online sind, erscheinen auch ohne Aufzeichnung in der Liste und lassen sich abspielen
- Content Creator: Ohne VOD laufen die Clips beim Abspielen an ihrer Stelle – der Player springt von Clip zu Clip, Chat und Timeline laufen mit
- Content Creator: Trenner zwischen Video und Timeline zum Größer-/Kleinerziehen; Timeline mit Zoom (Mausrad, Zoom-Leiste mit Griffen, Doppelklick = alles); Ereignisse und Clips als kleine Balken auf höchstens 5 Zeilen
- Einstellungen › Content Creator: Replay-Puffer – Länge für OBS direkt einstellen, Puffer von OBS und Aitum Vertical startet automatisch mit der Aufzeichnung; „Save Clip“ findet den Aitum-Ordner für vertikale Clips selbst

## Version 0.1.61 – 04.12.2026
- Neu: Seite „Content Creator“ in der Seitenleiste – alle aufgezeichneten Streams mit eigenem Player: lokales VOD oder Twitch-VOD (Umschalter Lokal/Twitch an derselben Stelle), daneben der aufgezeichnete Chat mit Abzeichen und allen Emotes (Twitch, BTTV, FFZ, 7TV); gelöschte Nachrichten werden durchgestrichen
- Content Creator: Timeline mit Spuren für Chat-Aktivität, Subs & Bits, Follows, Raids, Kanalpunkte, Hype Train, Moderation, Buttons & Commands und Clips – zum An- und Ausschalten; Klick springt an die Stelle, „Highlight“ springt zu Stellen mit viel Aktivität
- Content Creator: Reiter „Clips“ mit lokalen Clips (auch vertikal) und Twitch-Clips des Streams; Twitch-Clips lassen sich in den Clips-Ordner laden
- Content Creator: Popout-Fenster, Vollbild, Chat ein- und ausklappen (Taste C), Kapitelliste kopieren (z. B. für YouTube), Ordner öffnen; MKV-Aufnahmen lassen sich verlustfrei in MP4 umwandeln
- Event Log: neuer Knopf „Zum VOD“ öffnet den Player genau an der Stelle des Eintrags

## Version 0.1.60 – 04.12.2026
- Einstellungen › Content Creator: neuer Schalter „Stream mit OBS aufnehmen (lokales VOD)“ – startet die Aufnahme in OBS beim Live-Gehen automatisch im Stream-Ordner und stoppt sie danach, damit das VOD genau zum Chat passt. Aus = bl0kz fasst die Aufnahme nicht an (spart Speicherplatz). Ersetzt „OBS-Aufnahmeordner automatisch verwalten“
- Einstellungen › Content Creator: „Chat und Ereignisse aufzeichnen“ ist jetzt ein eigener Schalter für alles rund um Chat, Ereignisse, Buttons und Commands – bei Problemen abschaltbar, Clips funktionieren weiter

## Version 0.1.59 – 04.12.2026
- Neu: Einstellungen › Content Creator – Streams automatisch aufzeichnen. Beim Live-Gehen (Twitch oder OBS) legt bl0kz im Content-Ordner einen Ordner pro Stream an (Datum, Uhrzeit, Titel) mit VOD, Clips, stream.json und chat.jsonl
- Content Creator: Der ganze Chat wird mit Uhrzeit aufgezeichnet (Farbe, Abzeichen, Emotes, Antworten); gelöschte Nachrichten, Timeouts und Banns werden markiert. Dazu alle Ereignisse (Follows, Subs, Bits, Raids, Kanalpunkte, Hype Train …), ausgelöste Buttons und Commands
- Content Creator: Emotes von Twitch, BTTV, FFZ und 7TV sowie Abzeichen werden beim Stream-Start gemerkt; Bilder benutzter Emotes landen einmal im Ordner „Emotes“
- Content Creator: OBS nimmt auf Wunsch direkt in den Stream-Ordner auf und bekommt danach den alten Ordner zurück; läuft die Aufnahme schon vorher, wird die Datei danach verschoben
- Blöcke: neu „Save Clip“ – speichert den Replay-Puffer mit Titel (z. B. aus „!clip …“) und eigener Länge in den Clips-Ordner des Streams, auf Wunsch auch den vertikalen Puffer von Aitum Vertical. Zum Kürzen lädt bl0kz einmalig ffmpeg (ca. 100 MB)
- Blöcke: „Create Clip“ (Twitch) hat jetzt Titel und Länge (5–60 Sekunden)

## Version 0.1.58 – 03.12.2026
- Paket importieren: nimmt jetzt .bl0kz- und .json-Dateien (Deck, Paket oder einzelner Button) – auch per Ziehen aus einem Ordner
- Paket importieren: In der Übersicht steht unter jedem Deck eine Vorschau mit allen Buttons; oben kann man direkt eine andere Datei hineinziehen. „Dein OBS-Ordner“ erscheint nur noch, wenn das Paket OBS-Teile enthält
- OBS-Import: Die Sicherung kann jetzt auch einfach in das Feld gezogen werden
- Button aus JSON einfügen: neue Fläche zum Hineinziehen oder Auswählen einer .json-Datei; Text einfügen geht weiterhin

## Version 0.1.57 – 03.12.2026
- Einstellungen › „Mit Windows starten“ funktioniert jetzt: bl0kz startet beim Anmelden und geht gleich klein in die Taskleiste (bzw. in den Infobereich, wenn „Beim Schließen in den Infobereich minimieren“ an ist)
- Blöcke: neu „Enable/Disable Triggers“ – Trigger oder Timer von Buttons (per Button-ID oder Gruppen-ID), einzelne Commands oder ganze Command-Gruppen an-, aus- oder umschalten. In den Button-Optionen gibt es dazu „Trigger pausiert“ und „Timer pausiert“
- Blöcke: neu „Queue Control“ – Warteschlange leeren, pausieren oder fortsetzen. Pausieren lässt den laufenden Button zu Ende laufen, neue warten. In „Aktive Trigger“ gibt es dafür auch einen Knopf
- Blöcke: neu „Send UDP“ (Text oder Hex) und „Play Random Sound“ (zufälliger Sound aus einem Ordner, auf Wunsch mit Unterordnern; nie zweimal derselbe hintereinander)
- Twitch › „Erste Nachricht überhaupt“: Wer schon im Chat geschrieben hat, steht jetzt in einer eigenen Datei pro Profil (Daten/Chatter/…json); die bisherige Liste wird übernommen
- Extensions spielen immer auf dem Audiogerät aus den App-Einstellungen. Neu: Ausgabe als Browserquelle – Adresse unter Einstellungen › Decks & Docks („Audio-Ausgabe“)
- Extensions › ElevenLabs (v2.3.0): Ausgabe „Audiogerät (App-Einstellung)“, „OBS-Medienquelle“ oder „Browserquelle (Overlay)“; eigenes Ausgabegerät im Block entfällt
- Aktive Trigger › Warteschlangen: „Wartet seit …“ entfernt

## Version 0.1.56 – 03.12.2026
- Decks › Drehregler: Der Regler, den man in der App dreht, ruckelt nicht mehr – er und seine per Kabel verbundenen Regler werden beim Drehen direkt gezeichnet, der Rest der App nur noch ungefähr 9-mal pro Sekunde
- Decks › Drehregler: Mitgedrehte Regler folgen direkter (kürzerer Übergang)

## Version 0.1.55 – 03.12.2026
- Buttons › Warteschlange: funktioniert jetzt. Ohne Gruppen-ID wartet ein Button auf sich selbst; Buttons mit derselben Gruppen-ID und eingeschalteter Warteschlange laufen nacheinander in der Reihenfolge, in der sie ausgelöst wurden. Beim Testen im Ablauf wird nicht gewartet
- Aktive Trigger: neue Reiter „Warteschlangen“, „Buttons“ und „Commands“ mit Zähler. Jede Warteschlange (Name = Gruppen-ID) zeigt den laufenden Button und alle wartenden in der richtigen Reihenfolge – mit Stopp, Entfernen und „Leeren“
- Docks: „Aktive Trigger“ und „Event Log“ gibt es jetzt als Link für OBS-Docks, Handy oder Browser (…:8765/triggerlist und …:8765/eventlog, mit Zugangsschlüssel). Link-Knopf oben im jeweiligen Fenster. Der Log-Export speichert die Datei auf dem Gerät, auf dem das Log offen ist
- Einstellungen: „Decks“ heißt jetzt „Decks & Docks“ mit neuer Beschreibung, „Deck-Fernbedienung im Netzwerk“ heißt „Fernbedienung im Netzwerk“; dort stehen auch die Links zu den Docks
- Seitenleiste: Suche über den Decks – findet Decks, Command-Gruppen und Soundboards über ihren Namen, Button-Namen, Button-IDs, Gruppen-IDs sowie Text und Variablen von Commands
- Seitenleiste: Bereich „Soundboards“ unter den Commands (noch ohne Funktion – kommt bald)

## Version 0.1.54 – 03.12.2026
- Einstellungen › Allgemeines: „Lokale Dateien – Ordner freigeben“ entfernt. Dateien werden über ihren vollen Pfad gefunden (z. B. C:\…\sound.mp3); alte Freigaben werden vergessen, und der Start ist bei großen Ordnern schneller

## Version 0.1.53 – 03.12.2026
- Buttons und Commands › Cooldowns: „Nachricht bei Cooldown“ – schreibt in den Twitch-Chat, wer noch warten muss, mit Variablen wie {user}, {cooldown.seconds}, {cooldown.time}, {cooldown.type}, {cooldown.name} und allen globalen Variablen. Pro Person höchstens einmal je Cooldown
- Buttons und Commands › Cooldowns: „Ohne Cooldown“ für Broadcaster, Moderatoren, VIPs oder Subscriber und eine eigene Cooldown-Liste: Whitelisted haben nie einen Cooldown, Blacklisted immer
- Cooldowns: Lange Cooldowns (ab 30 Sekunden) überstehen jetzt einen Neustart von bl0kz
- Blöcke › Wait For: neuer Modus „Block“ – wartet, bis ein anderer Block im Ablauf fertig ist. Auswahl als „#Zeile – Blockname“; verschiebt man Blöcke, passt sich die Zeilennummer an
- Fenster: Eigene Fensterleiste im bl0kz-Design (Symbol, Name, Version, Minimieren, Maximieren, Schließen) – im Hauptfenster und im Popout-Deck. Doppelklick auf die Leiste maximiert
- Oberfläche: „by sl1kz“ neben dem Logo entfernt; Einstellungen › Über zeigt jetzt Version, Entwickler, Releases, Speicherort der Daten, Verbindungen und Lizenzen

## Version 0.1.52 – 03.12.2026
- Decks › Drehregler: Ring und Punkt gleiten jetzt weich zum neuen Wert, statt zu springen – in der App, im Popout-Deck und bei allen mitgedrehten Reglern. Der Regler, den man gerade anfasst, folgt der Maus weiterhin ohne Verzögerung
- Decks › Drehregler: Beim Drehen zeichnet die App höchstens einmal pro Bild neu statt bei jeder Mausbewegung, und das Popout-Deck bekommt währenddessen die Werte deutlich öfter
- Extensions › ElevenLabs (v2.2.0): Drehregler-Ziel „ElevenLabs: Lautstärke (alle Ansagen)“ – wird mit der Lautstärke im Block verrechnet, lange drücken schaltet alle Ansagen stumm
- Extensions: Die Extension-Dateien im Release tragen jetzt die Versionsnummer im Namen (z. B. spotify-1.2.0.bl0k)

## Version 0.1.51 – 03.12.2026
- Decks › Drehregler: Extensions können jetzt eigene Ziele unter „Was wird gedreht?“ anbieten. Ist die Extension aus, verschwindet das Ziel; eingerichtete Regler behalten ihre Einstellung und zeigen einen Hinweis
- Extensions › Spotify (v1.2.0): Drehregler-Ziel „Spotify: Lautstärke“ – dreht die Spotify-Lautstärke direkt (Premium nötig), lange drücken schaltet stumm und wieder laut. Der Regler holt sich den echten Wert aus Spotify
- Extensions › YouTube Music (v1.1.0): Drehregler-Ziel „YouTube Music: Lautstärke“ für YouTube Music Desktop, lange drücken schaltet stumm. Ändert man die Lautstärke in der App, folgt der Regler sofort

## Version 0.1.50 – 03.12.2026
- Popout-Deck › Drehregler: Beim Drehen ruckelt nichts mehr, und der Regler springt nicht mehr hin und her. Fährt man beim Drehen mehrmals hin und her (auch über andere Regler), passen Anzeige und echter Wert jetzt immer zusammen
- Decks › Drehregler: Kabel zu einem Wave-Link-Regler laufen nicht mehr davon – vorher konnte ein mitgedrehter Regler (z. B. OBS-Quelle 0–100) bei einer kurzen Bewegung schon bei 100 % sein, obwohl der Haupt-Regler kaum gedreht hatte
- Decks › Drehregler: Ist ein Regler markiert, sieht man alle vier Kabel-Anschlüsse. Beim Drüberfahren mit der Maus sind sie schon durchsichtig zu sehen

## Version 0.1.49 – 03.12.2026
- Decks › Drehregler: Kabel haben jetzt vier feste Anschlüsse – links in der oberen Hälfte, rechts in der unteren Hälfte, oben rechts und unten links. So sind Kabel auch zwischen Nachbarn lang genug zum Anfassen. Das + erscheint nur in der Nähe dieser Anschlüsse
- Decks › Drehregler: Kabel abziehen – am Ende des Kabels (beim mitgedrehten Regler) anfassen und wegziehen. Auf einem anderen Regler loslassen steckt es um, irgendwo anders loslassen entfernt es. Am Anfang des Kabels lässt sich nichts abziehen
- Decks › Drehregler: Das × zum Löschen erscheint nur noch beim Drüberfahren über ein Kabel, mittig auf dem Richtungspfeil. Die hellen Punkte im Kabel sind weg
- Decks › Drehregler: neuer Aufbau – Name oben, darunter der Regler, dann die Schrittweite und ganz unten das Feld mit Kanal/Block. Das Feld wird bei kleinen Buttons deutlich schmaler. Gilt auch im Popout-Deck
- Decks: Die Lauf-Anzeige macht beim Zurückkommen dort weiter, wo der Button gerade ist (z. B. nach 4 von 10 Sekunden bei 40 %), statt neu anzufangen – im Deck, im Popout-Deck und beim Test-Knopf im Button

## Version 0.1.48 – 02.12.2026
- Decks › Drehregler: Der „+“-Punkt für Kabel läuft jetzt auf der Kontur des Reglers entlang und erscheint nur ganz am Rand – über Schrittweite und Ziel-Leiste kommt er nicht mehr. Das + sitzt mittig im Kreis
- Decks › Drehregler: Der Name des Ziels unter dem Regler läuft langsam hin und her, wenn er nicht ganz hineinpasst (Maus drüber hält ihn an)
- Decks › Drehregler: Wave Link „beide Mixe“ dreht jetzt beide Mix-Regler gemeinsam (wie bei Wave Link 2), jeden von seinem eigenen Stand aus – nicht mehr den dritten Kanal-Regler. Gilt auch für den Block Set Channel Volume mit „Ändern um“
- Decks › Drehregler: Ring-Farbe lässt sich jetzt auch in den Button-Einstellungen unter „Aussehen“ wählen
- Decks › Drehregler: „Klick auf den Regler“ ist bei globalen Variablen nicht mehr leer
- Decks: Das Menü auf einem leeren Feld schließt sich bei einem Klick irgendwo daneben
- Decks: Lauf-Anzeige (Kontur füllt sich im Uhrzeigersinn) läuft jetzt auch, wenn „Animationen“ ausgeschaltet ist
- Button-Einstellungen: „Optionen“ steht im Menü und bei den Reitern jetzt an erster Stelle. Das Namensfeld hat einen Hintergrund, damit man sieht, dass man es ändern kann
- Einstellungen: Schalter, die in neueren Builds dazugekommen sind (z. B. Glow beim Ausführen), bekommen beim Start ihren Standardwert, wenn sie in den gespeicherten Daten noch fehlen

## Version 0.1.47 – 02.12.2026
- Decks › Drehregler: Kabel zwischen Drehreglern. Fährt man mit der Maus an den Rand eines Drehreglers, erscheint ein kleiner „+“-Punkt. Den zieht man als Kabel heraus (es wackelt beim Ziehen) und lässt es auf einem anderen Drehregler los – in der Nähe rastet es ein und spannt sich beim Verbinden. Mehrere Kabel reihen sich an einer Seite auf, ein Pfeil zeigt die Richtung. Ist ein Drehregler markiert, werden die anderen Kabel abgedunkelt. Kabel löschen: Maus über das Kabel und auf das × klicken
- Decks › Drehregler: Verbundene Drehregler drehen mit – um denselben Prozentwert, jeder von seinem eigenen Stand aus, zwischen 0 und 100. Dreht man einen „mitgedrehten“ Regler selbst, bewegt sich nur dieser
- Decks › Drehregler: neue Ziele „Wave Link: Kanal“ und „Wave Link: Mix“ (nur bei eingeschalteter Wave-Link-Extension). Klick wechselt beim Kanal zwischen beiden Mixen, Monitor- und Stream-Mix, lange drücken schaltet stumm
- Decks › Drehregler: Verknüpfungs-Symbol jetzt auch bei Wave-Link-Blöcken, Windows- und Programm-Lautstärke und Set Variable
- Decks › Drehregler: Option „live beim Drehen“ – die Blöcke laufen schon während des Drehens, nicht erst am Ende
- Trigger: Ist eine Extension (z. B. Twitch) ausgeschaltet, lösen ihre Trigger nicht mehr aus. Die Twitch-Extension-Seite erklärt, was dann ruht
- Variablen: neue Zeit-Variablen time (HH:mm), time_hour, time_minute und time_seconds
- Globale Variablen: Fenster ist breiter

## Version 0.1.45 – 02.12.2026
- Extensions: neue eingebaute Extension „Wave Link“ für Elgato Wave Link 2 und 3 (Version wählbar oder automatisch). Erkennt, ob Wave Link installiert ist – wenn nicht, ist die Extension aus und bietet den Download bzw. die Ordner-Angabe an. Zeigt alle Kanäle, Mixe, Ausgabegeräte und Sounds mit ihren aktuellen Werten
- Blöcke Wave Link: Set Channel Volume (setzen oder um ± ändern, für alle Mixe oder einen, mit Überblenden), Mute Channel, Set Mix Volume, Mute Mix, Channel Effect, Set Output Device, Switch Monitoring (nur Wave Link 2), Play Sound und Add Focused App to Channel (nur Wave Link 3), Get Volume
- Trigger Wave Link: Verbunden/getrennt, Kanal stumm/laut, Kanal-Lautstärke geändert, Mix stumm/laut, Mix-Lautstärke geändert, Effekt an/aus, Ausgabe gewechselt – gleich für Wave Link 2 und 3
- OBS Studio › Live-Werte: Die ganze Session ist im Graphen zu sehen, auch bei 24-Stunden-Streams (Live-Ansicht jetzt ebenfalls 24 Stunden). Nach 24 Stunden geht es automatisch in einer neuen Session weiter („Teil 2“)
- OBS Studio › Live-Werte: Stürzt bl0kz ab oder wird neu gestartet, während der Stream weiterläuft, macht bl0kz in derselben Session weiter (auch bei einer manuellen Session, wenn der Neustart keine 30 Minuten her ist). Die Lücke ist im Graphen schraffiert („keine Daten“) und als Ereignis markiert
- OBS Studio › Live-Werte: Zeigt an, wie lange der Stream schon läuft (kommt direkt von OBS)
- Beenden: Läuft eine Performance-Session oder bist du live, fragt bl0kz vor dem Beenden nach (Fenster schließen oder „Beenden“ im Infobereich). Abschalten per Haken „Nicht mehr fragen“ oder unter Einstellungen › Allgemeines › „Vor dem Beenden fragen“. Beim Beenden wird die Session sauber gespeichert

## Version 0.1.44 – 02.12.2026
- OBS Studio › Live-Werte: Die Live-Ansicht merkt sich jetzt die letzten 6 Stunden statt nur 1 Stunde. Eine laufende Session hält bis zu 24 Stunden (vorher knapp 14) und wird wie bisher jede Minute gespeichert
- OBS Studio › Live-Werte: Während einer Session kann man auch mit „1 Std“ oder „3 Std“ (neu) bis zum Anfang der Session zurückscrollen
- OBS Studio › Live-Werte: Lange Zeiträume werden schneller gezeichnet – Spitzen bleiben dabei sichtbar

## Version 0.1.43 – 02.12.2026
- Trigger OBS (neue Kategorie): Verbunden/getrennt, Stream gestartet/beendet, Aufnahme (gestartet, beendet, pausiert, fortgesetzt – mit Dateipfad), Replay-Puffer (gespeichert, gestartet, beendet), Virtuelle Kamera, Studio-Modus und Vorschau, Quelle ein-/ausgeblendet, Filter an/aus, Audio stumm/laut, Lautstärke geändert, Medium (gestartet, zu Ende, pausiert …), Szenenübergang, Screenshot gespeichert, Szenensammlung/Profil gewechselt, OBS wird beendet und „Beliebiges OBS-Ereignis“ für alles andere. „Szene gewechselt“ ist dorthin umgezogen. Bei mehreren OBS lässt sich jeder Trigger auf eine Verbindung beschränken
- Trigger System & Eingaben (neue Kategorie): Tastenkürzel (funktioniert überall in Windows, auch im Spiel), MIDI (Noten, Regler, Programmwechsel), Webhook (Aufruf einer Adresse, Werte aus Adresse und JSON werden Variablen), Programm gestartet/beendet, Datei/Ordner geändert, Zwischenablage geändert
- Trigger Twitch: „Erste Nachricht eines Zuschauers“ (in diesem Stream oder zum ersten Mal überhaupt). „Chat-Nachricht“ liefert jetzt auch {msgId} und {channel} und kann Nachrichten aus beigetretenen Kanälen annehmen
- Einstellungen: neuer Bereich „Eingänge“ – Webhooks an/aus (nur dieser PC oder Heimnetz), Adressen zum Kopieren, Übersicht der Tastenkürzel (mit Hinweis, wenn ein anderes Programm sie schon belegt), MIDI-Geräte und letzte MIDI-Nachricht zum Nachsehen der Nummern
- Datei-Blöcke (File, INI, CSV) schreiben und lesen jetzt echte Dateien. Ohne Ordner-Angabe liegt die Datei neben bl0kz.exe, z. B. „punkte.txt“ oder „stats.ini“. Neu: „File: Folder Exists“, bei „Append Text“ der Haken „Danach neue Zeile“, bei „Copy File“ „Vorhandenes Ziel ersetzen“
- Blöcke, die bisher nur so taten: Execute Program, Command Line (mit Ausgabe und Zeitlimit), HTTP Download File (ohne Ziel in den Ordner „Downloads“ neben bl0kz.exe), Open Folder, Window: Find / Action / Set Position/Size / Get Active, Process: Is Running / Kill, System: Set Master Volume / Mute / Application Audio Level, Keyboard Simulate Press (auch in Spielen), Check/Wait For Keyboard Button Status, Mouse Simulate Click / Change Position funktionieren jetzt wirklich
- Neuer Block „MIDI: Send Message“ – z. B. Lämpchen am MIDI-Controller schalten
- Twitch-Blöcke, die vorher fehlten: Pin / Unpin / Update / Get Pinned Chat Message, Join / Leave Channel (Chat eines anderen Kanals mitlesen), Get Custom Power-ups, Create EventSub Subscription
- Load Clipboard liest die Zwischenablage jetzt auch, wenn bl0kz nicht im Vordergrund ist

## Version 0.1.41 – 02.12.2026
- Stream Deck: ist jetzt eine eingebaute Extension (Extensions › Stream Deck) mit eigenem An/Aus-Schalter, Status und „Plugin installieren“. Die Decks-Einstellungen sind wieder nur für die bl0kz-Decks da
- Stream Deck: neue Aktion „bl0kz-Leistung“ – zeigt OBS-Werte (OBS CPU, FPS, Renderzeit, verlorene Frames für Netz/Rendern/Encoder, Upload, Netz-Stau, OBS-Speicher, Stream live/offline) und PC-Werte (CPU gesamt, Grafikkarten-Auslastung, Grafikkarten-Temperatur bei NVIDIA, Arbeitsspeicher) mit kleiner Verlaufskurve; ab einer einstellbaren Grenze wird die Taste rot
- Stream Deck: neue Aktion „bl0kz-Trigger“ – löst die Trigger „Taste gedrückt“ und „Drehregler“ (Drücken, links, rechts) über einen frei wählbaren Namen aus. Diese beiden Trigger funktionieren damit jetzt wirklich
- Trigger „Drehregler“: Aktion „Alle“ dazu (reagiert auf Drücken und Drehen); die Variablen dir und ticks sagen, was passiert ist
- Stream-Deck-Plugin: Version 1.1 – in bl0kz unter Extensions › Stream Deck einmal neu installieren

## Version 0.1.40 – 02.12.2026
- OBS Studio: „OBS installieren“ hat jetzt ein Download-Symbol und klappt ein Fenster auf – dort die Version wählen und „Ausgewählte Version installieren“
- OBS-Performance (Live-Werte): bl0kz merkt sich, wie lange ein Button gelaufen ist. Klick auf einen Button in der Ereignis-Liste zeigt seine ganze Laufzeit als lila Fläche im Verlauf (mit Name und Dauer), die OBS-Änderungen dieses Buttons werden hervorgehoben; nochmal klicken hebt die Auswahl auf. Ohne Auswahl sieht man wie bisher nur den Startzeitpunkt
- OBS-Performance: In der Ereignis-Liste steht bei Buttons die Dauer („dauerte 50,0 s“)
- Sprung zum Block (Pfeil ↗ in den Live-Werten und Klick im Event Log): bl0kz wartet jetzt, bis der Block-Editor gezeichnet ist, scrollt direkt zur ausgelösten Zeile und lässt sie kurz aufleuchten – vorher landete man bei langen Buttons oft nur oben im Button

## Version 0.1.39 – 02.12.2026
- OBS Studio: „OBS-Performance“ heißt jetzt „OBS Studio“ und ist in Tabs aufgeteilt – Übersicht, Live-Werte, Logs, Plugins, Exportieren; beim Öffnen startet immer die Übersicht
- OBS Studio: Oben rechts „OBS installieren“ (frisches, portables OBS in einen gewählten Ordner – wird danach automatisch geladen) und „OBS & Medien importieren“; das Feld OBS-Ordner bleibt immer sichtbar und hat neben „Neu einlesen“ den Knopf „Entladen“
- OBS Studio › Übersicht: große Versionsnummer mit der Update-Funktion, darunter Szenen, Quellen, Filter, Audioquellen, Docks, Leinwand und Szenensammlung (auch ohne OBS-Verbindung, direkt aus dem OBS-Ordner) und „Dein PC“
- OBS Studio › Live-Werte: Im Hinweis ohne OBS-Verbindung gibt es jetzt den Knopf „OBS verbinden“
- OBS Studio › Logs: Jede Auswertung lässt sich auf- und zuklappen (die neueste ist offen); Logs der letzten 24 Stunden stehen oben, ältere unter „Weitere Log-Auswertungen“ in 5er-Schritten
- OBS Studio › Logs: Meldungen lassen sich ausblenden – sie zählen dann in keinem Log mehr in die Bewertung; oben steht, was ausgeblendet ist, ein Klick blendet es wieder ein
- OBS Studio › Plugins: alle Plugins sind direkt sichtbar; neuer Knopf „Alle updaten“ installiert alle verfügbaren Updates nacheinander (OBS muss geschlossen sein)
- OBS Studio › Exportieren: aufgeräumt wie in OBS – Schalter „Einstellungen“ mit den OBS-Seiten (Allgemein, Stream, Ausgabe, Audio, Video …) und ihren Abschnitten (Updates, Quellenausrichtung …), jeweils mit eigenem Schalter und aufklappbar mit allen Werten; danach Szenen und Quellen, Docks und Sonstiges. Die Namen kommen aus den Sprachdateien von OBS. Ausgeschaltete Abschnitte landen nicht in der Export-Datei

## Version 0.1.38 – 02.12.2026
- Stream Deck: neues bl0kz-Plugin für die Stream-Deck-App (ab Version 6.5) – installieren unter Einstellungen › Decks › Stream Deck › „Installieren“ oder als bl0kz.streamDeckPlugin aus dem Release
- Stream Deck: Aktion „bl0kz-Button“ – Button per Liste wählen (Deck › Name · Button-ID); Taste zeigt Name und Farbe aus bl0kz, einen pinken Rand während der Button läuft und ein Kreuz, wenn er deaktiviert ist; kurz drücken löst aus, lang drücken kann einen zweiten Button auslösen; Buttons, die in bl0kz „gehalten“ werden, laufen auch auf dem Stream Deck nur, solange die Taste gedrückt ist
- Stream Deck: Aktion „bl0kz-Variable“ – zeigt eine Button- oder globale Variable live auf der Taste an, mit Text davor/danach (z. B. „Tode: 42 ☠“), eigener Hintergrundfarbe und optional einem Button beim Drücken; auch die Button-Aktion kann statt des Namens eine Variable zeigen
- Stream Deck: Aktion „bl0kz-Drehregler“ (Stream Deck +) – drehen ändert den Wert (1×, 2×, 5× oder 10× so schnell), drücken/tippen wirkt wie ein Klick in bl0kz, lang drücken setzt auf den Startwert; das Display zeigt Name, Wert und Balken
- Stream Deck: Die Verbindung läuft nur auf diesem PC (nichts geht ins Netzwerk) und koppelt sich von selbst; an- und ausschalten unter Einstellungen › Decks

## Version 0.1.37 – 02.12.2026
- ElevenLabs (Extension 2.1.0 – bitte die neue elevenlabs.bl0k aus dem Release einspielen): Prepare Speech gibt jeder Ansage automatisch einen Namen (Ansage1, Ansage2 …) im Feld „Ansage (Variable)“; der Name lässt sich ändern
- ElevenLabs: Play Speech wählt die Ansage per Auswahlliste – „Letzte vorbereitete Ansage“, die Ansagen aus diesem Button oder „Eigener Name“ für Ansagen aus anderen Buttons; alte Blöcke funktionieren weiter
- ElevenLabs: Prepare Speech kann bei „Bis sie fertig erzeugt ist“ die Länge der Ansage (ms) gleich als Variable speichern
- ElevenLabs: Ausgabe „OBS-Medienquelle“ funktioniert jetzt – die Ansage wird in die Medienquelle gesetzt, die Quelle automatisch eingeblendet, abgespielt und danach wieder ausgeblendet (vorher kam dort nichts an)
- ElevenLabs: Jede Ansage wird als Ansage_Datum_Uhrzeit.mp3 im Ordner Extensions\elevenlabs\history neben bl0kz gespeichert (abschaltbar unter Extensions › ElevenLabs, dort auch „Ordner öffnen“)
- ElevenLabs: Die Ausgabe „Overlay“ ist aus der Liste entfernt, bis es sie wirklich gibt

## Version 0.1.36 – 01.12.2026
- OBS-Performance: Buttons sind jetzt lila markiert; was ein Button in OBS ändert, steht als eigenes Ereignis darunter – Szene blau, Quelle grün, Filter pink (wie die Felder in den Blöcken)
- OBS-Performance: Jedes Ereignis zeigt, in welchem Button und in welchem Block es passiert ist (z. B. „in „Magische Miesmuschel“ · Block 4“); der Pfeil ↗ springt direkt zum Block bzw. Button
- OBS-Performance: Ereignis-Arten (Buttons, Szenen, Quellen, Filter, Stream, Andere) lassen sich per Klick ein- und ausblenden
- OBS-Performance: neue Auswahl „Anzeige“ – jede Sekunde, alle 2, 5 oder 10 Sekunden; aufgezeichnet wird trotzdem immer jede Sekunde
- Event Log: Ab 1000 Einträgen zeigt der Zähler „1000+“; im geöffneten Log steht, wie viele Einträge es seit dem Start insgesamt gab, mit Knopf zum Log-Ordner
- Event Log: Ist das Log zu, zeichnet bl0kz für neue Einträge nichts mehr neu (nur der Zähler ändert sich) – das bremst die App beim Streamen nicht mehr aus
- Event Log: Geöffnet werden zuerst nur die neuesten 150 Einträge gezeigt („Weitere anzeigen“ lädt mehr nach); sehr lange Details werden im Fenster gekürzt, in der Log-Datei stehen sie vollständig

## Version 0.1.35 – 01.12.2026
- OBS-Performance: Die Live-Werte aktualisieren sich jetzt einzeln, ohne dass die ganze Seite neu berechnet wird – das kurze Stocken jede Sekunde ist weg
- OBS-Performance: Klick auf einen Live-Wert (z. B. CPU) öffnet eine große Ansicht mit Achsen, Uhrzeiten und Aktuell/Minimum/Durchschnitt/Maximum; oben lässt sich zwischen allen Werten umschalten
- OBS-Performance: In der großen Ansicht sind ausgeführte Buttons, Szenenwechsel und Stream-Start/-Ende als Markierungen eingezeichnet, darunter steht die Liste der Ereignisse mit dem Wert davor und dem Höchstwert in den 8 Sekunden danach; rote Bereiche zeigen, wo ein Wert kritisch war
- OBS-Performance: „Einfrieren“ hält die Ansicht an (es wird im Hintergrund weiter aufgezeichnet); ziehen blättert zurück, Mausrad zoomt, Klick auf ein Ereignis springt dorthin, „Live weiter“ geht zurück zu jetzt. Zeitraum 1 Min bis 1 Std oder ganze Session
- OBS-Performance: Sessions werden als Datei im Ordner „OBS-Performance“ neben bl0kz gespeichert (während der Session jede Minute, damit nach einem Absturz nichts fehlt) und bleiben nach einem Neustart erhalten; „Kurven“ öffnet eine gespeicherte Session in der großen Ansicht, „Ordner“ öffnet den Ordner, ✕ löscht die Datei
- OBS-Performance: Die letzte Stunde Live-Werte bleibt im Speicher (vorher 10 Minuten)

## Version 0.1.34 – 01.12.2026
- Paket importieren: neue Pakete (ZIP aus Build 33) lassen sich einspielen – Datei über „Paket-Datei wählen …“ öffnen, Übersicht zeigt Decks, OBS-Szenen, Dateien, Plugins, Schriften und Hinweise
- Paket importieren: Decks mit gleicher Deck-ID (oder gleichem Namen) werden erkannt – Buttons ins vorhandene Deck einfügen (Raster wächst bei Bedarf), Deck ersetzen, als neues Deck anlegen oder überspringen
- Paket importieren: Dateien landen in Importe\Decks\<Deck-ID> (bei einem einzelnen Button in einem Unterordner mit der Button-ID); alle Pfade in Blöcken und OBS-Quellen werden darauf umgestellt, auch Pfade mit Variablen und Pfade in JSON-Feldern
- Paket importieren: Der eigene OBS-Ordner wird geprüft (oder man wählt einen anderen); alle Pfade aus dem OBS-Ordner des Absenders – Shader, LUTs und alle anderen Filter- und Quellen-Einstellungen mit Dateipfaden – werden auf den eigenen Ordner umgestellt, wie beim OBS-Import
- Paket importieren: Plugins aus dem Paket werden in den OBS-Ordner installiert, Schriften werden installiert; Filter neuer Plugins kann man nach einem OBS-Neustart über „Nachholen“ anlegen
- Paket importieren: Szenen und Quellen, die es schon gibt – Warnung mit Vorschlag, sie mit Präfix (Standard „Import_“) anzulegen
- Paket importieren: „Nur Deck und Buttons“-Pakete prüfen fehlende Dateien; man kann einen Ordner wählen, in dem sie gesucht werden
- Paket importieren: fehlende Extensions erscheinen als Platzhalter unter Extensions („Fehlt noch“); Browserquellen und Geräte werden als Hinweis angezeigt
- Paket importieren: vorher automatische Sicherung (Backups, „vor-Import“); danach schließt das Fenster und unten erscheint eine Leiste „Prüfen · Nachholen · Ordner · Rückgängig“ – Rückgängig entfernt die angelegten Szenen/Quellen in OBS und stellt Decks und Commands wieder her
- Paket exportieren: Im Schritt „OBS-Szenen“ waren die gelben Vorschläge falsch verschachtelt, dadurch konnten die folgenden Schritte verrutschen – behoben

## Version 0.1.33 – 01.12.2026
- Paket exportieren: neuer Schritt „Auswahl“ – mehrere Decks und darin alle oder einzelne Buttons wählen; einzelne Buttons auch direkt über das Button-Menü „Als Paket exportieren …“
- Paket exportieren: Command-Gruppen, die die Buttons benutzen, kommen automatisch mit
- Paket exportieren: Es kommen nur noch die Szenen mit, die die Buttons wirklich brauchen (die kleinste Szene mit der benutzten Quelle, alles darin, Filter-Verweise). Szenen, die nur Ziel eines Filters oder einer Bedingung sind, stehen als gelbe Vorschläge darunter und sind nicht ausgewählt – mit Hinweis, warum man nichts Unnötiges mitnehmen sollte
- Paket exportieren: Pfade mit Variablen (z. B. …/Hand/$zahl$/.png oder hand{test}.png) nehmen alle passenden Dateien aus dem Ordner mit; Pfade in JSON-Feldern (z. B. „Quelle: Einstellungen“) werden jetzt auch gefunden
- Paket exportieren: neues Paketformat (ZIP wie beim OBS-Export, wird im Ordner Exporte gespeichert) – mit den Plugin-Dateien, den Schriften der Textquellen und einem Steckbrief der benutzten Extensions
- Paket importieren: Pakete im neuen Format kommen mit dem nächsten Build; bis dahin zeigt bl0kz einen Hinweis. Der OBS-Import erkennt Deck-Pakete und schickt sie nicht mehr in den falschen Import

## Version 0.1.32 – 01.12.2026
- Leistung: Speichern schreibt höchstens alle 4 Sekunden auf die Platte und wandelt nur geänderte Teile neu um – vorher wurde bei jeder Variablen-Änderung alles (inklusive aller Bilder und Statistiken) neu gespeichert
- Leistung: Decks im Netzwerk (Handy, Tablet, OBS-Dock) bekommen die fertige Ansicht wiederverwendet, solange sich nichts geändert hat, statt sie zweimal pro Sekunde neu zu bauen
- Block-Editor: rot markierte Felder (fehlende Quelle/Datei) pulsieren nur noch 3-mal und bleiben dann rot umrandet, statt endlos zu blinken

## Version 0.1.31 – 01.12.2026
- Leistung: Während des Streams wurde die ganze App jede Sekunde neu gezeichnet (Performance-Messung) – jetzt nur noch, wenn OBS-Performance offen ist
- Leistung: Stummschalten in OBS lädt nicht mehr alle Szenen neu; die Filter aller Quellen werden nur noch gezählt, wenn OBS-Performance offen ist (vorher hunderte Anfragen an OBS)
- Leistung: Log-Einträge werden gesammelt und nur noch alle paar Sekunden angezeigt (bei offenem Event Log sofort); die Filter-Zähler im Event Log werden nur noch bei offenem Log berechnet – vorher wurde bl0kz mit jedem Eintrag langsamer
- Leistung: Kommen viele Änderungen schnell hintereinander, zeichnet bl0kz sie gesammelt in einem Rutsch; beim Verschieben von Buttons wird erst danach gespeichert
- Logs: Alle Einträge stehen zusätzlich in Textdateien im Ordner Daten\Logs (eine Datei pro Tag, die letzten 14 Tage)
- Einstellungen › Allgemein: neue Einstellung „Grafikbeschleunigung“ (Automatisch, Immer an, Aus) mit Knopf zum Neustarten
- Deck: Beim Verschieben eines Buttons startet nicht mehr die „Bearbeiten“-Wackel-Animation

## Version 0.1.30 – 01.12.2026
- Block-Editor: deutlich schneller bei vielen OBS-Szenen und -Quellen – die Vorschlagslisten werden nur noch berechnet, wenn man sie aufklappt (Neuzeichnen etwa 7× schneller)
- Leistung: Statistiken werden nur noch berechnet, wenn das Dashboard offen ist
- Leistung: bl0kz wird im Hintergrund nicht mehr von Windows gebremst (wichtig, wenn OBS oder ein Spiel das Fenster verdeckt) und zeichnet über die Grafikkarte
- Debug-Log: langsames Neuzeichnen wird mit Zeiten gemeldet; beim Start steht drin, ob die Grafikbeschleunigung aktiv ist – ohne sie gibt es einen Hinweis im Log
- OBS exportieren/importieren: Lua- und Python-Skripte kommen automatisch mit (mit ihrem Ordner, wenn er bis 25 MB groß ist) und die Pfade in OBS werden beim Import passend umgestellt
- Importieren: Bei der falschen Datei sagt bl0kz jetzt klar, was es ist und wo man sie öffnet (z. B. „Das ist kein Profil-Backup, sondern ein OBS-Export …“)

## Version 0.1.29 – 01.12.2026
- Downloads: Die Installationsdateien tragen jetzt die Testbuild-Nummer im Namen (z. B. bl0kz_0.1.0_TB29_x64-setup.exe) – kein Überschreiben-Problem mehr beim Speichern
- OBS-Performance: „OBS-Version“ (vorher „OBS-Update“) steht jetzt ganz oben
- OBS-Performance: Knopf „OBS & Medien importieren“ oben rechts neben der Überschrift, „OBS & Medien exportieren“ unten rechts
- OBS-Performance: Plugin-Liste zeigt erst 3,5 Plugins und blendet nach unten aus; „Alle Plugins anzeigen“ klappt sie auf und zu
- OBS importieren: geht auch ohne gewählten OBS-Ordner (dann in einen eigenen Ordner); danach fragt bl0kz, ob der neue OBS-Ordner geladen werden soll
- Plugins: Source Profiler, Quick Access Utility, StreamUP und Image (Async) mit Beschreibung und Update-Quelle
- Schlüssel eingeben: kein Ruckeln mehr beim Tippen; schlichteres Feld nur mit Punkten und Bindestrichen, ohne Rahmen; „🔓 Entsperren“ mittig
- Profil importieren: Absturz behoben, wenn man versehentlich einen OBS-Export (ZIP) auswählt – bl0kz öffnet ihn jetzt direkt im OBS-Import

## Version 0.1.28 – 01.12.2026
- Schriften: bl0kz liest jetzt die echten Namen direkt aus den Schriftdateien – Schriften wie „The Sherloks“, „FOT-RodinBokutoh Pro“, „FOT-Seurat Pro EB“ oder „Clarendon“ werden gefunden, auch wenn Windows sie anders anzeigt
- Schlüssel: Knopf „Kopieren“ (OBS, Profile, Deck-Pakete) leuchtet beim Drüberfahren, gibt beim Klicken nach und zeigt kurz grün „✓ Kopiert“
- Schlüssel eingeben: fünf große Felder mit Bindestrichen dazwischen; der Cursor springt von selbst ins nächste Feld, Rücktaste springt zurück, Einfügen verteilt den ganzen Schlüssel, Enter entsperrt
- Importieren: Das Auswahl-Fenster startet im bl0kz-Ordner (Exporte bzw. Programmordner bei Extensions und Command-Gruppen) – kein Suchen in %appdata% mehr

## Version 0.1.27 – 01.12.2026
- OBS exportieren: optionaler Asset-Ordner (Bilder, Sounds, Videos …) wird komplett mit eingepackt; bl0kz zeigt, wie viele Pfade in deinen Szenen dorthin zeigen und welche Dateien außerhalb liegen und nicht mitkommen
- OBS importieren: Asset-Ordner mit importieren (Ort frei wählbar) und auf Wunsch alle Pfade in OBS auf den neuen Ordner umstellen – mit Hinweis auf den alten Pfad für andere Programme
- OBS importieren: Pfade, die in den OBS- oder Plugin-Ordner zeigen (z. B. Shader und Beispiele vom Shaderfilter, auch aus ProgramData), werden automatisch auf den neuen OBS-Ordner umgestellt; bei den Plugins steht, welche eigene Pfade speichern
- OBS importieren: Übersicht „Pfade“ – was umgestellt wird und welche Dateien woanders liegen
- OBS importieren: Knopf „Als Kopie“ ohne Klammern

## Version 0.1.26 – 01.12.2026
- OBS exportieren (neu): zwei Wege – „Alles kopieren ohne Geheimnisse“ oder „ALLES mit Stream-Key und Passwörtern“ (dann immer verschlüsselt); Plugins werden komplett mitkopiert (Liste mit Häkchen und Größe), benutzte Schriften aus dem Windows-Schriftordner kommen mit, und auf Wunsch das OBS-Programm selbst
- OBS exportieren: die Datei ist jetzt eine echte ZIP-Datei (auch mehrere GB kein Problem), verschlüsselt mit AES-256 – lässt sich mit dem Schlüssel notfalls sogar mit 7-Zip öffnen
- OBS importieren (neu): Schritt für Schritt – Ziel (dein OBS oder ein eigener Ordner), OBS-Programm (nicht ändern, aus der Sicherung oder eine Version herunterladen), Plugins (1:1 aus dem Export oder vorher auf eine neuere Version umstellen, „Alles aktualisieren“), Auswahl der Bereiche (Allgemein, Video, Audio, Stream, Hotkeys … einzeln), Szenensammlungen einzeln mit „Überschreiben“ oder „Als Kopie“, Schriften
- OBS importieren: fehlende Schriften werden für deinen Benutzer installiert (vorhandene bleiben unverändert) und als Sicherung in OBS\fonts abgelegt; OBS wird dabei portabel und lässt sich überallhin mitnehmen
- OBS importieren: ältere Exporte (.bl0kz als Text) öffnen weiterhin im bisherigen Import

## Version 0.1.25 – 01.12.2026
- OBS-Plugins: bei Plugins mit mehreren Windows-ZIPs (z. B. Move, Source Copy) wird jetzt die normale ZIP genommen statt der „programdata“-Variante, die für einen anderen Ordner gedacht ist
- OBS-Plugins: passt die gewünschte Version nicht, werden ältere Releases nach einer passenden ZIP durchsucht; GitHub wird pro Plugin nur noch einmal in 20 Minuten gefragt (schont das Limit von 60 Abfragen pro Stunde)
- OBS-Import: wenn keine ZIP gefunden wird, steht im Log (Debug) genau, was GitHub geliefert hat

## Version 0.1.24 – 30.11.2026
- Start: bl0kz blieb blau und leer, sobald eine Extension mit eigenem Code installiert war (Fehler aus Build 22) – behoben
- Start: falls die Oberfläche doch einmal nicht starten kann, erscheint jetzt eine Fehlermeldung statt eines leeren Fensters

## Version 0.1.23 – 30.11.2026
- Pakete (Test): Deck über „⋯ › Als Paket exportieren …“ in eine Datei packen – Schritt für Schritt: Buttons wählen, OBS-Szenen (automatisch alle, die die Buttons benutzen, alles Verschachtelte und Szenen, auf die Filter verweisen; zusätzlich per Namensanfang wie „DC_“), Dateien und Plugins, Speichern
- Pakete: Szenen lassen sich aufklappen – man sieht jede Quelle mit ihren Filtern und kann sie mit dem Auge live in OBS ein- und ausblenden; Häkchen weg = Szene wird nicht exportiert
- Pakete: alle Dateien aus Buttons und OBS-Quellen (Sounds, Bilder, Videos, Texte, ganze Ordner wie bei Diashows) kommen mit; wahlweise „Nur Deck und Buttons“ ohne Dateien; Verschlüsselung mit Schlüssel und QR-Code wie beim OBS-Export
- Pakete: „+ › Deck oder Paket importieren …“ – Dateien landen in „Importe/Decks/<Name>/“ (sounds, graphics, videos, files, misc, decks, buttons, obs), alle Pfade werden umgeschrieben, OBS-Szenen mit Quellen, Filtern, Position und Größe werden angelegt
- Pakete: beim Import vorhandenes Deck ergänzen (nur neue Buttons, Raster wächst), ersetzen oder als neues Deck anlegen; vorhandene Szenen behalten oder als Kopie anlegen; Plugins mit Version prüfen und weglassen; Geräte-Quellen (Kamera, Mikrofon) werden zum Neu-Auswählen aufgelistet
- Editor: Felder mit einer Szene, Quelle oder Datei, die es nicht gibt, leuchten rot pulsierend

## Version 0.1.22 – 30.11.2026
- YouTube Music: neue Extension (ytmusic.bl0k) – steuert die Desktop-App „YouTube Music Desktop“ auf deinem PC: Play/Pause, Next, Back, Lautstärke (auch per Drehregler), Stumm, Springen, Wiederholen, Mischen, Like, Song oder Playlist per Link abspielen, zur Warteschlange hinzufügen, auf Song-Ende warten, Song-Infos, Warteschlange und Playlists als Variablen, Trigger „Song gewechselt“
- Extensions: dürfen jetzt mit Programmen auf diesem PC sprechen (127.0.0.1) – nur über die Ports, die beim Import angezeigt werden; unter Einstellungen › Allgemein › Extensions lässt sich das für alle wieder sperren
- Extensions: können eigene Trigger mitbringen und WebSocket-Verbindungen aufbauen; Trigger einer fehlenden Extension bleiben am Button erhalten („– Extension fehlt“)
- Gemini: ist nicht mehr fest eingebaut, sondern eine Extension (gemini.bl0k) – gleiche Blöcke und Einstellungen; beim Installieren werden vorhandene „Gemini: Ask“-Blöcke, API-Schlüssel, Modell und Tageslimit übernommen
- StreamElements: ist nicht mehr fest eingebaut, sondern eine Extension (streamelements.bl0k) – Trigger „Spende (Tip)“ und „Store-Einlösung“, Raids und Spenden im Dashboard, Ersatz für Twitch-Follows/Subs/Bits/Raids; vorhandene Trigger und das Token werden übernommen
- Test-Trigger: „Felder leeren“ leert jetzt wirklich alle Textfelder; die Beispielwerte stehen nur noch grau als Hinweis darin
- Editor: das Variablen-Fenster ist so breit wie der längste Eintrag, lange Texte brechen um, und die Größe lässt sich an der Ecke unten rechts ziehen (bleibt gespeichert)

## Version 0.1.21 – 30.11.2026
- Spotify 1.1.0: „Play“ hat kein Link-Feld mehr und drückt nur Play (gewähltes Gerät, sonst Standard-Gerät); alte Play-Blöcke mit Link werden beim Update automatisch zu „Play Song“
- Spotify 1.1.0: neuer Block „Play Song“ – Song per Link oder Suche, Start ab Sekunde, Lautstärke, Wiederholen und „Ablauf wartet“ bis Start oder Ende
- Spotify 1.1.0: neuer Block „Wait For Song End“; „Get Track Info“ liefert auch, ob Smart Shuffle an ist; bei „Shuffle aus“ mit Smart Shuffle erscheint ein Hinweis im Event Log
- Editor: die Variablen-Liste zeigt die Infos aus Extension-Blöcken einzeln an, z. B. {song.title} „Titel des Songs“, {song.artist}, {song.url}
- Extensions: Versionsnummer in der Extension-Liste und auf dem Dashboard; beim Import steht „Update von vX auf vY“
- Extensions: Blöcke einer entfernten Extension behalten in Buttons Namen und Felder, sind als „– Extension fehlt“ markiert und laufen nach dem erneuten Import wieder
- Bedienung: Rechtsklick in der App ist aus – außer auf Decks, Command-Gruppen und Buttons, dort öffnet er deren Menü (in Textfeldern geht er weiter für Kopieren/Einfügen)
- Bedienung: angeklicktes Deck, Command-Gruppe, Button, Command oder Block mit Entf löschen – mit Sicherheitsabfrage

## Version 0.1.20 – 30.11.2026
- ElevenLabs: ist nicht mehr fest eingebaut, sondern eine Extension (elevenlabs.bl0k) – gleiche Blöcke (Text to Speech, Prepare Speech, Play Speech, Wait For Speech) und gleiche Einstellungen mit Kontingent und Stimmen
- ElevenLabs: beim Installieren werden deine vorhandenen Ansage-Blöcke in Buttons und Commands automatisch übernommen, ebenso API-Schlüssel, Standard-Stimme und -Modell
- Buttons: Blöcke einer nicht installierten Extension bleiben erhalten und werden übersprungen, statt die Oberfläche hängen zu lassen
- Extensions: können jetzt Audio über bl0kz abspielen (Ausgabegerät, Lautstärke, warten bis fertig), Info-Zeilen und Balken in ihren Einstellungen zeigen und alte Blöcke übernehmen
- Extensions: Anfragen von Extensions erscheinen im Event Log unter Debug

## Version 0.1.19 – 30.11.2026
- Extensions: echtes Extension-System – eine .bl0k-Datei bringt jetzt ihren eigenen Code, ihre Blöcke, Einstellungen, Knöpfe und Auswahllisten mit; bl0kz muss dafür nicht geändert werden
- Extensions: der Code einer Extension läuft abgeschottet und darf nur mit den Adressen sprechen, die beim Import angezeigt werden
- Extensions: installierte Extensions bleiben nach einem Neustart erhalten; beim Entfernen verschwinden auch ihre Blöcke; Export gibt die komplette Extension als .bl0k aus
- Spotify: ist nicht mehr fest eingebaut, sondern die erste echte Extension (spotify.bl0k) – mit Anmeldung, Standard-Gerät und 21 Blöcken (Play, Pause, Stop, Next, Back, Set Volume am Drehregler, Shuffle/Repeat, Geräte, Song-Infos, Cover, Warteschlange, Suche, Song Request, Favoriten mit Playlist, Playlists, Zufall-Song/-Playlist/-Album)
- Releases: die Extension-Dateien hängen ab jetzt an jedem Release

## Version 0.1.18 – 30.11.2026
- OBS-Performance: nach einem OBS-Update zeigen Kachel und OBS-Update-Bereich in Grün „Aktualisiert auf: …“ – bis OBS neu gestartet und die Version neu eingelesen ist
- Plugins: nach dem Laden steht in Grün „Aktualisiert auf: …“ mit „OBS neu starten“ statt der alten Version – bleibt auch nach Seitenwechsel und Neustart erhalten
- Popout-Deck: Drehregler dreht sich sofort flüssig mit (im eigenen Fenster, auf dem Handy und im Browser); Schritte werden gebündelt an bl0kz geschickt
- Deck im Browser/Handy: fragt öfter nach, solange sich etwas bewegt – andere Geräte sehen Änderungen schneller
- Einstellungen: neuer Bereich „Decks“ mit Deck-Fernbedienung und den Links zu allen Decks (vorher unter „Allgemeines“)

## Version 0.1.17 – 30.11.2026
- Ordner: bl0kz legt seine Ordner jetzt neben bl0kz.exe an – „Daten“ (Einstellungen), „Backups“ und „Exporte“; bisherige Daten werden beim ersten Start automatisch übernommen
- Backups: funktionieren jetzt wirklich – automatisch (bei jedem Start, täglich oder wöchentlich), von Hand, mit Liste und „Wiederherstellen“; alte werden nach „Aufbewahren“ gelöscht
- Backups: enthalten keine Passwörter, Tokens oder API-Schlüssel; beim Wiederherstellen bleiben die aktuellen Anmeldungen erhalten, vorher wird automatisch noch ein Backup gemacht
- Backups: der Speicherort-Fehler „%APPDATA%\bl0kz\backups nicht gefunden“ ist behoben; eigener Ordner ist weiter möglich
- Export: exportierte Dateien landen im Ordner „Exporte“ neben bl0kz.exe statt im Download-Ordner
- Einstellungen › Backups: Knöpfe zum Öffnen von Programm-, Backup-, Export- und Datenordner

## Version 0.1.16 – 30.11.2026
- Extensions: neues Symbol in der Seitenleiste
- Extensions: Liste alphabetisch und in „Eingebaut“ und „Extensions“ unterteilt (ohne Zusatz-Text am Namen)
- Extensions: An/Aus-Punkt sitzt am Rand wie bei Decks und Commands und schaltet die Extension direkt per Klick
- Extensions: eine gelöschte Extension wird beim erneuten Import richtig als „Installieren“ angezeigt und wieder vollständig eingerichtet

## Version 0.1.15 – 30.11.2026
- OBS-Performance: Plugins stehen in einer Zeile; die Webseite öffnet ein kleines Symbol; „Versionen“ wird zur Versionsliste und „Update laden“ lädt die gewählte Version
- OBS-Performance: Exportieren/Importieren-Knöpfe stehen jetzt unter dem Inhalt
- OBS-Performance: aufgeklappte Werte öffnen sich groß oben (mit Schalter darin), die übrigen Bereiche rücken nach
- Twitch: Bot-Konto bekommt dieselben Berechtigungen wie bei SAMMI (einmal neu verbinden)
- Erweiterungen › Twitch: Schalter „Antworten über den Bot“ entfernt (gibt es im Profil)
- Erweiterungen › Twitch: neuer Bereich „Kanalpunkte-Belohnungen“ – alle Belohnungen ansehen, aktualisieren, neue erstellen, von bl0kz erstellte bearbeiten und löschen

## Version 0.1.14 – 30.11.2026
- Editor: Blöcke ziehen ruckelt nicht mehr, auch bei vielen Blöcken (beim Ziehen wird nichts mehr neu gezeichnet)
- Editor: Loslassen genau auf der Linie zwischen zwei Blöcken legt den Block jetzt ab, statt ihn verschwinden zu lassen
- Deck: neuer Link-Knopf neben „Als Popout öffnen“ kopiert den Link zu genau diesem Deck
- Popout-Deck: Link kopieren funktioniert jetzt zuverlässig (eigene Zwischenablage der App); ist die Fernbedienung aus, steht der Hinweis direkt im Popout

## Version 0.1.13 – 30.11.2026
- Einrichtung: OBS-Name, -Adresse, -Port und -Passwort werden nicht mehr geleert, wenn man ins nächste Feld wechselt (passierte nach dem Löschen des letzten Profils)

## Version 0.1.12 – 30.11.2026
- OBS-Performance: neuer Bereich „OBS-Update“ – Version wählen und OBS direkt aus bl0kz aktualisieren (mit Fortschrittsbalken)
- OBS-Update: portables OBS wird ausgetauscht, Einstellungen und eigene Plugins bleiben, alte Version wird gesichert; installiertes OBS bekommt den offiziellen Installer
- OBS-Performance: Kachel „OBS-Version“ zeigt „Update verfügbar“ und springt zum OBS-Update
- Export: Dateiname enthält das System (z. B. bl0kz-Obs-Windows-… oder bl0kz-Profil-Linux-…)
- OBS-Import: Hinweis, wenn der Export von einem anderen System stammt
- Linux: OBS-Einstellungen werden an den richtigen Orten gesucht (auch Flatpak und Snap), Hinweis zum OBS-Update per Terminal

## Version 0.1.11 – 30.11.2026
- Logo: neue Version des Logos oben links
- App-Symbol: Roboter größer; Symbol in Taskleiste und Startmenü wird jetzt sicher neu eingebaut

## Version 0.1.10 – 29.11.2026
- Popout-Deck: Link-Knopf kopiert die Netzwerk-Adresse jetzt wirklich (mit kurzer Bestätigung)
- OBS-Import: OBS-Version wählbar, die Version aus dem Export ist markiert
- OBS-Import: Fenster schließen lässt den Import unten in einer Leiste weiterlaufen (wieder aufklappbar); „Import abbrechen“ stoppt nach dem aktuellen Schritt
- Plugins: passende ZIP-Datei je nach OBS-Version (z. B. „-OBS33“ für OBS 33, „-obs32“ für OBS 32)
- Plugins: neuer Aufbau ab OBS 33 (ohne bin/64bit) wird erkannt
- Plugins: Freeze Filter wird von obsproject.com geladen
- Plugins: klare Meldung, wenn das GitHub-Limit (60 Abfragen pro Stunde) erreicht ist
- Linux: zusätzlich .deb und .AppImage bei jedem Build

## Version 0.1.9 – 29.11.2026
- OBS exportieren / importieren: alle Szenensammlungen mit Szenen und Quellen sind jetzt dabei (Bilder, Videos und Sounds bleiben an ihrem Pfad)
- OBS exportieren: Overlay-Adressen mit Zugangsschlüssel (z. B. StreamElements in Browser-Quellen) gelten als Geheimnis und werden nur mit dem Schalter für Geheimnisse exportiert
- OBS exportieren: Hotkeys in Szenen bleiben erhalten

## Version 0.1.8 – 29.11.2026
- Deck im Netzwerk: Decks lassen sich im Browser von Handy, Tablet oder als OBS-Dock öffnen (Einstellungen › Allgemeines › Deck-Fernbedienung) – Adressen mit Zugangsschlüssel
- Popout-Deck: Decks wechseln funktioniert wieder, Link-Knopf kopiert die Netzwerk-Adresse
- Ziehen und Ablegen: Buttons, Blöcke und Commands lassen sich in der App wieder verschieben (kein Verbots-Symbol mehr)
- Deck-Name: Feld nutzt den ganzen Platz bis zu den Knöpfen und wird nicht mehr verdeckt
- OBS-Import: funktioniert jetzt wirklich – in dein OBS oder in einen eigenen Ordner (portabel), auf Wunsch mit OBS-Download und Plugins, Sicherung jeder geänderten Datei
- Import: OBS- und Profil-Exporte werden getrennt angezeigt
- OBS-Performance: „Auswertung der OBS-Logs“ steht jetzt vor „Plugins“; „OBS-Einstellungen“ heißt „OBS exportieren / importieren“ und erklärt, was drin ist
- Fehlerbehebung: Profil-Import und andere Dialoge, die in Build 3–7 hängen bleiben konnten

## Version 0.1.7 – 29.11.2026
- Logo: neues bl0kz-Logo oben links mit „by sl1kz“
- App-Symbol: neues Windows-Symbol mit Verlauf von unten rechts (pink) nach oben links (lila)
- Kopfzeile: Zähler in „Event Log“, „Aktive Trigger“ und „Globale Variablen“ haben feste Breite und zittern nicht mehr
- Changelog: zeigt nur die letzten 5 Versionen, ältere auf GitHub
- Twitch: Bot-Konto erscheint in der Liste „Twitch-Verbindungen“ mit Status und Problemen
- Twitch: „Verbinden“ in der Liste führt jetzt zum Profil statt direkt zur Anmeldung

## Version 0.1.6 – 29.11.2026
- OBS-Plugins: Updates direkt in den OBS-Ordner installieren – mit Fortschrittsbalken, Sicherung der alten Dateien und Prüfung, ob OBS geschlossen ist
- OBS-Plugins: Knopf „Versionen“ zeigt alle Versionen eines Plugins zur Auswahl, falls eine neue Version Probleme macht
- OBS-Performance: Kopfzeile neu – Titel, Art und Pfad oben, Infos darunter
- Popout-Deck: öffnet sich als eigenes Windows-Fenster, Drehregler funktionieren dort (drehen, Mausrad, Ziel wechseln)
- Popout-Deck: Platzhalter-Link entfernt
- StreamElements: Spende und Store-Einlösung als Test-Trigger, sobald StreamElements verbunden ist
- Twitch: Ankündigung und Flüstern können vom Bot-Konto gesendet werden
- Twitch: Konto-Auswahl zeigt die Namen; „Automatisch“ nimmt den Bot, wenn verbunden, sonst den Hauptaccount
- Profile: Bot-Konto wird beim Export mitgenommen (wenn Geheimnisse eingeschlossen sind)
- Profile: beim Löschen des letzten Profils werden OBS, WebSocket, Twitch und StreamElements getrennt und entfernt
- Einstellungen: neuer Reiter „Changelog“
- Updates: Update-Kanal „Releases“ oder „Testbuilds“; „Updates automatisch installieren“ funktioniert beim Start
- Farbwähler: ruckelt nicht mehr beim Ziehen
- Über: Platzhalter durch echte Links und Lizenzen ersetzt

## Version 0.1.5 – 29.11.2026
- Test-Trigger: fixierte Test-Trigger öffnen sich als eigene Windows-Fenster
- Start: OBS, Twitch, API-Schlüssel und Audiogeräte verbinden sich automatisch
- OBS-Ordner: wird direkt von der Festplatte gelesen (kein „Dateien hochladen?“ mehr) und beim Start neu eingelesen
- Lokale Dateien: Freigabe bleibt gespeichert, volle Pfade funktionieren ohne Freigabe
- Twitch: Chat-Blöcke mit Konto (Haupt/Bot) und Kanal
- Fenster: „Beim Schließen minimieren“ in den Infobereich neben der Uhr
- Profile: Löschen nur nach Eintippen des Profilnamens
- Updates: direkt in der App laden und installieren, Versionsliste

## Version 0.1.4 – 29.11.2026
- Twitch: Link zum Anmelden mit Öffnen- und Kopieren-Knopf
- Twitch: Bot-Konto pro Profil verbinden
- Twitch: Anmeldung bleibt nach Neustart erhalten und wird automatisch erneuert
- Schriften: Inter und Montserrat sind eingebaut (auch ohne Internet)
- Updates: Prüfung auf neue Versionen

## Version 0.1.3 – 29.11.2026
- App: komplette Oberfläche aus dem Entwurf
- Speichern: Daten liegen in einer Datei mit Sicherung

## Version 0.1.2 – 28.11.2026
- App: erster Download über GitHub-Releases

## Version 0.1.1 – 28.11.2026
- App: Grundgerüst (Tauri)
