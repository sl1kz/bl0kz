# bl0kz – Hinweise für die Arbeit an diesem Repository

- Antworten an den Nutzer immer auf Deutsch. Der Nutzer hat keine Programmierkenntnisse: Ergebnisse in einfachen Worten erklären.
- Oberfläche auf Deutsch. Block-Namen bleiben englisch (SAMMI-Stil, z. B. „Source Change Visibility“).
- Desktop-App mit Tauri 2 (Rust in `src-tauri/`, Oberfläche in `src/`).
- Vorlage für Aussehen und Verhalten ist der Design-Entwurf „bl0kz – UI-Entwurf“ (claude.ai-Artifact). Neue Funktionen werden dort ausprobiert und dann hierher übertragen.
- Gebaut wird über GitHub Actions (`.github/workflows/build.yml`), nicht lokal. Nach jedem Push prüfen, ob der Build grün ist.
- Geheimnisse (Stream-Key, Tokens, Passwörter, Signatur-Schlüssel) niemals ins Repository oder in den Chat. Exporte enthalten standardmäßig keine Geheimnisse.

## Aufbau der Oberfläche
- `design/Main.dc.html` ist eine Kopie des Design-Entwurfs. `node tools/port.js` erzeugt daraus `src/ui/template.js` und `src/ui/component.js` (nicht von Hand ändern).
- `src/runtime/dc.js` ist der eigene Vorlagen-Motor ({{…}}, `<sc-if>`, `<sc-for>`, setState).
- `src/app.js` startet alles und speichert die Daten (Liste `KEEP`) über die Rust-Befehle `load_state`/`save_state` in `state.json` im Ordner `Daten` neben bl0kz.exe (mit `state.bak.json` als Sicherung). Ist der Programmordner schreibgeschützt, liegt alles im App-Datenordner. Daneben: `Backups`, `Exporte`.

## Changelog
- Jede Änderung, die der Nutzer merkt, kommt in `CHANGELOG.md` unter „## Build N – Datum“ (N = nächste GitHub-Run-Nummer, vorher mit `gh run list` prüfen). Format: „Bereich: was sich geändert hat“.
- `node tools/port.js` erzeugt daraus auch `src/changelog.js` (Reiter „Changelog“ in der App); der GitHub-Build schreibt den Abschnitt in den Release-Text.

## To-do
- Offene Punkte stehen in `TODO.md`. Erledigtes dort entfernen und in `CHANGELOG.md` eintragen.
