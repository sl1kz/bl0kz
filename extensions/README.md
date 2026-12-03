# Extensions für bl0kz

Eine Extension ist eine einzelne `.bl0k`-Datei. Sie wird in bl0kz unter **Extensions › Importieren** installiert
und bringt alles selbst mit: Blöcke, Einstellungen, Knöpfe, Listen und den Code, der das alles ausführt.
bl0kz muss dafür nicht geändert werden.

## Aufbau im Quellcode

```
extensions/<name>/
  manifest.json   Name, Rechte, Einstellungen, Blöcke
  main.js         der Code
```

Packen: `node tools/build-ext.js <name>` → `dist-ext/<name>-<version>.bl0k`

## manifest.json

```json
{
  "format": "bl0k", "version": 2,
  "extension": { "id": "beispiel", "name": "Beispiel", "cat": "Beispiel", "desc": "…", "color": "#7c6cff", "emoji": "🧩", "version": "1.0.0", "author": "…" },
  "permissions": { "hosts": ["api.beispiel.com"] },
  "settings": [ … ],
  "blocks": { "beispiel.tuwas": { "name": "Do Something", "de": "Kurze Beschreibung", "sub": "Gruppe", "fields": [ … ] } }
}
```

- **permissions.hosts**: Nur mit diesen Adressen (und ihren Unteradressen) darf der Code sprechen, und nur über https.
  Beim Import sieht man die Liste, bevor man installiert.
- **permissions.local** (optional): `[9863]` – Ports auf diesem PC (127.0.0.1), mit denen der Code sprechen darf
  (http über `bl0kz.http`, ws über `bl0kz.socket`). Gedacht für Programme wie YouTube Music Desktop oder Stream Deck.
  Der Import-Dialog zeigt die Ports; unter Einstellungen › Allgemein › Extensions lässt sich das für alle Extensions sperren.
- **permissions.triggers** (optional): eingebaute Trigger, die die Extension auslösen darf, z. B. `["tw.follow"]`.
  Twitch-Trigger (`tw.*`) werden nur ausgelöst, wenn die Twitch-Events von bl0kz selbst gerade nicht verbunden sind.
- **triggers** (optional): eigene Trigger `<id>.<name>` mit `name`, `hint`, `fields`, `vars` und `sample` (für Test-Trigger).
  Ausgelöst mit `bl0kz.trigger('<id>.<name>', daten)`; die Felder `min`/`max`, `item`, `contains` … filtern wie bei eingebauten Triggern.
  Fehlt die Extension, bleiben die Trigger am Button erhalten („– Extension fehlt“). `replaces` stellt auch alte Trigger um.
- **Blöcke** heißen `<id>.<name>`. Block-Namen sind englisch (SAMMI-Stil), `de` ist die deutsche Beschreibung.
  bl0kz setzt den Extension-Namen davor („Beispiel: Do Something“).
- **Felder** (`fields`): `text`, `number`, `select` (mit `options`) und wie bei eingebauten Blöcken `def`, `label`, `wide`.
  - `"extDyn": "<name>"` füllt eine Auswahl aus `options.<name>()` im Code (z. B. Geräte).
  - `"knob": { "min": 0, "max": 100 }` erlaubt, das Feld an einen Drehregler zu hängen.
  - Ein Feld `save` ist der Variablenname für das Ergebnis; weitere Variablennamen-Felder mit `"isVar": true` markieren.
  - `"varRef": true`: Das Feld enthält einen Variablennamen – bl0kz setzt den *Inhalt* der Variable ein.
  - Eingebaute Auswahllisten gehen auch: `"dyn": "obs"` (OBS-Verbindungen), `"dyn": "audioOut"` (Audiogeräte), `"dyn": "decks"`.
  - `"dyn": "blockNames"` mit `"of": "<blocktyp>"`, `"ofKey": "<feld>"` (optional `"first"`, `"last"`): Auswahl aus den Werten dieses Felds in den anderen Blöcken desselben Buttons (z. B. Ansage-Namen).
  - `"autoName": "Ansage"` bei einem Textfeld: neue Blöcke bekommen automatisch den nächsten freien Namen (Ansage1, Ansage2 …).
  - `"when": ["feld", ["Wert"]]` blendet ein Feld nur bei passendem Wert ein.
- Weitere Block-Angaben: `"timeout"` (Sekunden, Standard 60), `"kw"` (Suchwörter für die Bibliothek),
  `"outputs": { "title": "Titel des Songs", … }` – liefert der Block ein Objekt unter `save`, zeigt die Variablen-Liste
  im Editor jede Info einzeln (`{song.title}` usw.).
- **`replaces`** (optional): `{ "alter.typ": "<id>.neu" }` – beim Installieren werden vorhandene Blöcke in Buttons
  und Commands auf die Extension umgestellt (der Import-Dialog zeigt, wie viele). Auch bedingt und mit Umbenennen:
  `{ "x.alt": { "to": "x.neu", "if": "feld", "rename": { "feld": "neuesFeld" } } }` (nur wenn `feld` nicht leer ist).
- **Version** (`extension.version`): wird in der Liste angezeigt; beim Import sieht man „Update von vX auf vY“.
- **Drehregler-Ziele** (`knobs`, optional): `{ "volume": { "name": "Lautstärke", "min": 0, "max": 100, "unit": "%", "step": 2, "mute": true, "desc": "…" } }`.
  Erscheint im Drehregler unter „Was wird gedreht?“ als „<Extension>: <name>“, solange die Extension an ist.
  Im Code: `knobs.<key>(op, wert)` mit `op` = `'get'` (aktuellen Wert liefern), `'set'` (Wert setzen) oder `'mute'`
  (nur mit `"mute": true`; Rückgabe `true`/`false` = jetzt stumm/laut). bl0kz fragt `get` alle paar Sekunden ab;
  ändert sich der Wert in der App selbst, kann die Extension ihn mit `bl0kz.knobValue('<key>', wert)` sofort melden.
  `set` kommt bis zu 20× pro Sekunde – zu schnelle Anfragen selbst bündeln (siehe Spotify/YouTube Music).
- **Einstellungen** (`settings`), werden unter Extensions angezeigt:
  `header`, `info` (`label`, `desc`), `infoDyn` (Zeilen aus `options.<extDyn>()`: `{ header }`, `{ label, desc, tag }` oder
  `{ label, bar: { pct, desc } }`), `text` / `password` / `number`, `toggle`, `select` (`options` oder `extDyn`, `empty`),
  `action` (Knopf, ruft `actions.<key>()` auf; `button`, `primary`).
  `"secret": true` speichert den Wert getrennt; er kommt nie in Backups oder Exporte.

## main.js

Der Code läuft abgeschottet (eigener Bereich ohne Zugriff auf bl0kz, Dateien oder andere Adressen).
Verfügbar ist nur `bl0kz`:

| Funktion | Zweck |
|---|---|
| `bl0kz.register({ start, stop, actions, options, blocks, knobs })` | Extension anmelden |
| `await bl0kz.http(url, { method, headers, body, as })` | Anfrage an eine erlaubte Adresse → `{ status, ok, text, json }`; mit `as: 'base64'` → `{ base64, mime, size }` (z. B. Audio) |
| `await bl0kz.audio.play({ base64, mime }, { volume, device, out, wait, run })` | Audio über bl0kz abspielen (`wait`: `'end'`, `'start'`, `'none'`; `device` leer = Standard aus den Einstellungen) → `{ ms }` |
| `await bl0kz.audio.wait({ scope, run, timeout })` | warten, bis Audio fertig ist (`scope`: `'run'` = dieser Ablauf, `'last'`, `'all'`) |
| `await bl0kz.audio.save({ base64, mime }, 'ordner/name.mp3')` | Audio als Datei unter `<bl0kz>/Extensions/<id>/` speichern → voller Pfad (nur in der App) |
| `await bl0kz.files.openFolder('ordner')` | Ordner unter `<bl0kz>/Extensions/<id>/` im Explorer öffnen |

`bl0kz.audio.play` kann mit `out: 'obs'`, `obs` (Verbindung) und `source` (Medienquelle) über OBS abspielen: Datei wird in die Medienquelle gesetzt, die Quelle eingeblendet, abgespielt und danach wieder ausgeblendet. Mit `file` (Pfad) im ersten Argument wird diese Datei benutzt, sonst legt bl0kz eine an.
| `await bl0kz.settings.get(key)` / `.all()` / `.set(key, wert)` | Einstellungen lesen/schreiben |
| `await bl0kz.store.get(key)` / `.set(key, wert)` | eigener, dauerhafter Speicher (z. B. Anmeldung) – nicht in Backups |
| `bl0kz.log(text)`, `bl0kz.notify(text)` | ins Event-Log / kurze Meldung |
| `bl0kz.status(text, 'ok' \| 'err')` | Statuszeile in den Einstellungen |
| `bl0kz.openUrl(url)` | https-Adresse im Browser öffnen |
| `await bl0kz.waitForLogin(port, sekunden)` | wartet auf `http://127.0.0.1:<port>/callback?…` (OAuth) → Parameter als Objekt |
| `bl0kz.trigger(name, daten)` | eigener Trigger (`<id>.<name>`), erlaubter eingebauter Trigger, sonst „Extension-Trigger“ mit diesem Namen |
| `bl0kz.socket(url, { onOpen, onMessage, onClose, onError })` | WebSocket zu einer erlaubten `wss://`-Adresse oder einem lokalen Port (`ws://127.0.0.1:<port>`) → `{ send(text \| objekt), close(), isOpen() }` |
| `bl0kz.localAllowed()` | ob Verbindungen zu Programmen auf diesem PC gerade erlaubt sind |
| `bl0kz.refresh()` | Auswahllisten neu laden |
| `bl0kz.knobValue(key, wert)` | neuen Wert eines Drehregler-Ziels melden (Anzeige am Regler folgt) |

- `blocks.<name>(werte, ctx)` bekommt alle Feldwerte (Variablen schon eingesetzt); `ctx.run` kennzeichnet den laufenden Ablauf (für `audio`).
  Rückgabe `{ save: … }` landet in der Variable aus dem Feld `save`, `{ vars: { name: wert } }` setzt weitere Variablen.
  Ein `throw new Error('…')` erscheint als Fehler im Event-Log.
- `actions.<key>()` gehört zu einem Einstellungs-Knopf. Gibt die Funktion einen Text zurück, zeigt bl0kz ihn als Meldung.
- `options.<name>()` liefert eine Liste von Texten für Auswahlfelder.
- `start()` läuft, sobald die Extension eingeschaltet ist; `stop()` beim Ausschalten.

Lokale http-Anfragen laufen über bl0kz selbst (Rust), damit Programme ohne CORS-Freigabe trotzdem antworten.

Beispiele: `extensions/spotify/` (Anmeldung per OAuth, Auswahllisten), `extensions/elevenlabs/` (Audio, Info-Zeilen, Übernahme alter Blöcke),
`extensions/ytmusic/` (Programm auf diesem PC, Socket.IO über `bl0kz.socket`), `extensions/streamelements/` (eigene Trigger, WebSocket),
`extensions/gemini/` (Übernahme alter Blöcke und Einstellungen).

Ein Button mit Blöcken einer Extension, die (noch) nicht installiert ist, bleibt erhalten: bl0kz merkt sich Name und Felder,
zeigt die Blöcke als „– Extension fehlt“ (Werte bleiben bearbeitbar) und überspringt sie, bis die Extension wieder da ist.
