# bl0kz – Hinweise für die Arbeit an diesem Repository

- Antworten an den Nutzer immer auf Deutsch. Der Nutzer hat keine Programmierkenntnisse: Ergebnisse in einfachen Worten erklären.
- Oberfläche auf Deutsch. Block-Namen bleiben englisch (SAMMI-Stil, z. B. „Source Change Visibility“).
- Desktop-App mit Tauri 2 (Rust in `src-tauri/`, Oberfläche in `src/`).
- Vorlage für Aussehen und Verhalten ist der Design-Entwurf „bl0kz – UI-Entwurf“ (claude.ai-Artifact). Neue Funktionen werden dort ausprobiert und dann hierher übertragen.
- Gebaut wird über GitHub Actions (`.github/workflows/build.yml`), nicht lokal. Nach jedem Push prüfen, ob der Build grün ist.
- Geheimnisse (Stream-Key, Tokens, Passwörter, Signatur-Schlüssel) niemals ins Repository oder in den Chat. Exporte enthalten standardmäßig keine Geheimnisse.
