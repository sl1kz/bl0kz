fn main() {
    // Build-Nummer neu einlesen, wenn sie sich ändert (GitHub-Build)
    println!("cargo:rerun-if-env-changed=BL0KZ_BUILD");
    // App-Symbol neu einbauen, wenn sich die Bilder ändern (sonst nimmt der Build-Zwischenspeicher das alte)
    println!("cargo:rerun-if-changed=icons");
    println!("cargo:rerun-if-changed=tauri.conf.json");
    tauri_build::build()
}
