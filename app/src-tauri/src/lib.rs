// Point d'entrée natif de Lemme.
// La logique métier vit côté TypeScript (src/lib) ; Rust fournit les greffons
// (base SQLite locale, fichiers, boîtes de dialogue) et le pilotage des assistants (docs/06).

mod assistant;
mod sauvegarde;

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_opener::init())
        .plugin(tauri_plugin_sql::Builder::default().build())
        .plugin(tauri_plugin_fs::init())
        .plugin(tauri_plugin_dialog::init())
        .manage(assistant::EtatAssistant::nouveau())
        .invoke_handler(tauri::generate_handler![
            assistant::assistant_envoyer,
            assistant::assistant_envoyer_flux,
            assistant::chatgpt::chatgpt_etat,
            assistant::chatgpt::chatgpt_connecter,
            assistant::chatgpt::chatgpt_annuler,
            assistant::chatgpt::chatgpt_deconnecter,
            assistant::chatgpt::chatgpt_modeles,
            assistant::chatgpt::chatgpt_choisir_modele,
            assistant::claude::claude_etat,
            assistant::claude::claude_ouvrir_terminal,
            sauvegarde::sauvegarde_copie_du_jour,
            sauvegarde::sauvegarde_lister,
            sauvegarde::sauvegarde_lire_copie,
            sauvegarde::sauvegarde_exporter_complete,
            sauvegarde::sauvegarde_lire_fichier,
            sauvegarde::sauvegarde_restaurer_fichiers,
        ])
        .run(tauri::generate_context!())
        .expect("erreur au lancement de Lemme");
}
