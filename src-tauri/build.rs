fn main() {
    // Build-Nummer neu einlesen, wenn sie sich ändert (GitHub-Build)
    println!("cargo:rerun-if-env-changed=BL0KZ_BUILD");
    tauri_build::build()
}
