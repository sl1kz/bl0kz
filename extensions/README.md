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

Packen: `node tools/build-ext.js <name>` → `dist-ext/<name>.bl0k`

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
- **Blöcke** heißen `<id>.<name>`. Block-Namen sind englisch (SAMMI-Stil), `de` ist die deutsche Beschreibung.
  bl0kz setzt den Extension-Namen davor („Beispiel: Do Something“).
- **Felder** (`fields`): `text`, `number`, `select` (mit `options`) und wie bei eingebauten Blöcken `def`, `label`, `wide`.
  - `"extDyn": "<name>"` füllt eine Auswahl aus `options.<name>()` im Code (z. B. Geräte).
  - `"knob": { "min": 0, "max": 100 }` erlaubt, das Feld an einen Drehregler zu hängen.
  - Ein Feld `save` ist der Variablenname für das Ergebnis.
- **Einstellungen** (`settings`), werden unter Extensions angezeigt:
  `header`, `info` (`label`, `desc`), `text` / `password` / `number`, `toggle`, `select` (`options` oder `extDyn`, `empty`),
  `action` (Knopf, ruft `actions.<key>()` auf; `button`, `primary`).
  `"secret": true` speichert den Wert getrennt; er kommt nie in Backups oder Exporte.

## main.js

Der Code läuft abgeschottet (eigener Bereich ohne Zugriff auf bl0kz, Dateien oder andere Adressen).
Verfügbar ist nur `bl0kz`:

| Funktion | Zweck |
|---|---|
| `bl0kz.register({ start, stop, actions, options, blocks })` | Extension anmelden |
| `await bl0kz.http(url, { method, headers, body })` | Anfrage an eine erlaubte Adresse → `{ status, ok, text, json }` |
| `await bl0kz.settings.get(key)` / `.all()` / `.set(key, wert)` | Einstellungen lesen/schreiben |
| `await bl0kz.store.get(key)` / `.set(key, wert)` | eigener, dauerhafter Speicher (z. B. Anmeldung) – nicht in Backups |
| `bl0kz.log(text)`, `bl0kz.notify(text)` | ins Event-Log / kurze Meldung |
| `bl0kz.status(text, 'ok' \| 'err')` | Statuszeile in den Einstellungen |
| `bl0kz.openUrl(url)` | https-Adresse im Browser öffnen |
| `await bl0kz.waitForLogin(port, sekunden)` | wartet auf `http://127.0.0.1:<port>/callback?…` (OAuth) → Parameter als Objekt |
| `bl0kz.trigger(name, daten)` | löst den Trigger „Extension-Trigger“ mit diesem Namen aus |
| `bl0kz.refresh()` | Auswahllisten neu laden |

- `blocks.<name>(werte)` bekommt alle Feldwerte (Variablen schon eingesetzt).
  Rückgabe `{ save: … }` landet in der Variable aus dem Feld `save`, `{ vars: { name: wert } }` setzt weitere Variablen.
  Ein `throw new Error('…')` erscheint als Fehler im Event-Log.
- `actions.<key>()` gehört zu einem Einstellungs-Knopf. Gibt die Funktion einen Text zurück, zeigt bl0kz ihn als Meldung.
- `options.<name>()` liefert eine Liste von Texten für Auswahlfelder.
- `start()` läuft, sobald die Extension eingeschaltet ist; `stop()` beim Ausschalten.

Beispiel: `extensions/spotify/`.
