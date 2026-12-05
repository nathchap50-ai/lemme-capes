// Point d'entrée natif de Lemme.
// La logique métier vit côté TypeScript (src/lib) ; Rust ne fournit que les greffons
// (base SQLite locale, fichiers, boîtes de dialogue) et, plus tard, le pilotage des assistants.

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_opener::init())
        .plugin(tauri_plugin_sql::Builder::default().build())
        .plugin(tauri_plugin_fs::init())
        .plugin(tauri_plugin_dialog::init())
        .run(tauri::generate_context!())
        .expect("erreur au lancement de Lemme");
}
