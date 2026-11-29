# bl0kz

A companion for streamers to build fun stuff and monitor the status of OBS.

This is a very early test build created with the help of Claude.

## Was ist drin?

| Ordner | Inhalt |
|---|---|
| `src/` | Oberfläche der App (HTML, CSS, JavaScript) |
| `src-tauri/` | Desktop-Teil in Rust (Tauri 2): Fenster, Dateizugriff, später OBS-Ordner, Treiber-Check, Tray … |
| `src-tauri/icons/` | App-Icons |
| `.github/workflows/build.yml` | Baut bei jeder Änderung automatisch einen Windows-Installer |

## Installer herunterladen

1. Rechts auf der Repository-Seite auf **Releases** klicken (oder direkt: https://github.com/sl1kz/bl0kz/releases).
2. Beim neuesten **„bl0kz Testbuild …“** unter **Assets** die Datei `bl0kz_…_x64-setup.exe` herunterladen.
3. Die Datei starten.

Windows zeigt bei ungesignierten Apps eine SmartScreen-Warnung: **Weitere Informationen › Trotzdem ausführen**.

## Selbst bauen (optional)

Voraussetzungen: [Node.js](https://nodejs.org) und [Rust](https://rustup.rs).

```sh
npm install
npm run dev     # App im Entwicklungsmodus starten
npm run build   # Installer bauen
```
