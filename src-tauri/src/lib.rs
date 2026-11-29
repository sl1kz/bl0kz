use std::fs;
use std::path::PathBuf;
use tauri::Manager;

/// Liefert die App-Version (aus Cargo.toml) an die Oberfläche.
#[tauri::command]
fn app_version() -> String {
    env!("CARGO_PKG_VERSION").to_string()
}

/// Ordner, in dem bl0kz seine Daten ablegt
/// (unter Windows: %APPDATA%\app.bl0kz.desktop).
fn data_dir(app: &tauri::AppHandle) -> Result<PathBuf, String> {
    let dir = app
        .path()
        .app_data_dir()
        .map_err(|e| format!("Datenordner nicht gefunden: {e}"))?;
    fs::create_dir_all(&dir).map_err(|e| format!("Datenordner kann nicht angelegt werden: {e}"))?;
    Ok(dir)
}

/// Build-Nummer von GitHub (für die Update-Prüfung). Lokal gebaut: leer.
#[tauri::command]
fn app_build() -> String {
    option_env!("BL0KZ_BUILD").unwrap_or("").to_string()
}

/// Gespeicherten Zustand lesen. Ist die Hauptdatei kaputt oder fehlt sie,
/// wird die letzte Sicherung (state.bak.json) genommen.
#[tauri::command]
fn load_state(app: tauri::AppHandle) -> Result<Option<String>, String> {
    let dir = data_dir(&app)?;
    for name in ["state.json", "state.bak.json"] {
        if let Ok(txt) = fs::read_to_string(dir.join(name)) {
            if serde_json::from_str::<serde_json::Value>(&txt).is_ok() {
                return Ok(Some(txt));
            }
        }
    }
    Ok(None)
}

/// Zustand speichern – erst in eine Zwischendatei, dann umbenennen,
/// damit bei einem Absturz nie eine halbe Datei übrig bleibt.
/// Die vorherige Fassung bleibt als state.bak.json erhalten.
#[tauri::command]
fn save_state(app: tauri::AppHandle, data: String) -> Result<(), String> {
    serde_json::from_str::<serde_json::Value>(&data).map_err(|e| format!("Ungültige Daten: {e}"))?;
    let dir = data_dir(&app)?;
    let main = dir.join("state.json");
    let tmp = dir.join("state.json.tmp");
    let bak = dir.join("state.bak.json");
    fs::write(&tmp, data.as_bytes()).map_err(|e| format!("Speichern fehlgeschlagen: {e}"))?;
    if main.exists() {
        let _ = fs::copy(&main, &bak);
    }
    fs::rename(&tmp, &main).map_err(|e| format!("Speichern fehlgeschlagen: {e}"))?;
    Ok(())
}

/// Pfad des Datenordners (für die Anzeige in den Einstellungen).
#[tauri::command]
fn data_path(app: tauri::AppHandle) -> Result<String, String> {
    Ok(data_dir(&app)?.to_string_lossy().to_string())
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_opener::init())
        .invoke_handler(tauri::generate_handler![app_version, app_build, load_state, save_state, data_path])
        .run(tauri::generate_context!())
        .expect("bl0kz konnte nicht gestartet werden");
}
