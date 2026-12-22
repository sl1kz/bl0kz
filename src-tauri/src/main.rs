// Im Release-Build kein zusätzliches Konsolenfenster unter Windows öffnen
#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

fn main() {
    let args: Vec<String> = std::env::args().collect();
    // Kabel-Mikrofon umbenennen (wird dafür kurz mit Administrator-Rechten so gestartet)
    if let Some(p) = args.iter().position(|a| a == "--cable") {
        std::process::exit(bl0kz_lib::cable::cli(&args[p + 1..]));
    }
    // Aufruf durch das Installationsprogramm: WebView2 prüfen bzw. aktualisieren
    if let Some(p) = args.iter().position(|a| a.starts_with("--webview-")) {
        std::process::exit(bl0kz_lib::webview::cli(&args[p], args.get(p + 1).map(|x| x.as_str())));
    }
    // Sound-Link-Block: läuft als eigenes kleines Programm „bl0kz - Name.exe --worker“
    if args.iter().any(|a| a == "--worker") {
        bl0kz_lib::linkworker::run();
        return;
    }
    bl0kz_lib::run()
}
