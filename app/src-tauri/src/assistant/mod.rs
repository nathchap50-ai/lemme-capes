//! Assistant IA (docs/06) : la partie native.
//!
//! - `chatgpt` : « Sign in with ChatGPT » (OAuth PKCE, retour local, jetons dans un fichier
//!   protégé) et appels à l'API Responses avec l'abonnement du candidat.
//! - `claude` : pilotage de Claude Code installé sur l'ordinateur, sans jamais toucher à
//!   ses identifiants.
//!
//! La requête (consignes, message, photos) est construite côté TypeScript par des règles
//! (`src/lib/assistant/prompts.ts`) ; ici, on l'achemine et on renvoie le texte brut.
//! Aucun jeton n'est jamais écrit dans un journal ni renvoyé à l'interface.

pub mod chatgpt;
pub mod claude;
mod commun;

use serde::Deserialize;
use tauri::ipc::Channel;
use tauri::{AppHandle, State};

pub use commun::ErreurAssistant;
use commun::{Raison, dossier_donnees};

/// État partagé par les commandes de l'assistant.
pub struct EtatAssistant {
    pub chatgpt: chatgpt::EtatChatgptNatif,
}

impl EtatAssistant {
    pub fn nouveau() -> Self {
        Self { chatgpt: chatgpt::EtatChatgptNatif::nouveau() }
    }
}

/// Une demande toute prête, envoyée par l'interface.
#[derive(Debug, Clone, Deserialize)]
pub struct Demande {
    pub fournisseur: String,
    pub instructions: String,
    pub message: String,
    /// Photos : chemins relatifs au dossier de données locales de l'app.
    #[serde(default)]
    pub images: Vec<String>,
    #[serde(default)]
    pub schema: Option<serde_json::Value>,
}

/// Envoie une demande au fournisseur indiqué et renvoie le texte brut de la réponse.
#[tauri::command]
pub async fn assistant_envoyer(app: AppHandle, etat: State<'_, EtatAssistant>, demande: Demande) -> Result<String, ErreurAssistant> {
    let dossier = dossier_donnees(&app)?;
    match demande.fournisseur.as_str() {
        "chatgpt" => chatgpt::envoyer(&etat.chatgpt, &dossier, &demande, |_| {}).await,
        "claude" => tauri::async_runtime::spawn_blocking(move || claude::envoyer(&dossier, &demande, None))
            .await
            .map_err(|_| ErreurAssistant::erreur("La demande à Claude a été interrompue."))?,
        _ => Err(ErreurAssistant::new(Raison::NonConnecte, "Aucun assistant n'est choisi.")),
    }
}

/// Comme `assistant_envoyer`, en renvoyant à l'interface chaque morceau de la réponse dès qu'il
/// arrive (canal Tauri), pour l'afficher au fil de l'eau. Le texte complet est renvoyé à la fin et
/// reste seul à faire foi : il est vérifié côté interface comme une réponse d'un seul bloc.
#[tauri::command]
pub async fn assistant_envoyer_flux(
    app: AppHandle,
    etat: State<'_, EtatAssistant>,
    demande: Demande,
    morceaux: Channel<String>,
) -> Result<String, ErreurAssistant> {
    let dossier = dossier_donnees(&app)?;
    match demande.fournisseur.as_str() {
        "chatgpt" => {
            chatgpt::envoyer(&etat.chatgpt, &dossier, &demande, |m| {
                let _ = morceaux.send(m);
            })
            .await
        }
        "claude" => tauri::async_runtime::spawn_blocking(move || {
            let canal = morceaux.clone();
            claude::envoyer(&dossier, &demande, Some(Box::new(move |m| {
                let _ = canal.send(m);
            })))
        })
        .await
        .map_err(|_| ErreurAssistant::erreur("La demande à Claude a été interrompue."))?,
        _ => Err(ErreurAssistant::new(Raison::NonConnecte, "Aucun assistant n'est choisi.")),
    }
}
