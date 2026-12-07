//! Claude par Claude Code, l'outil officiel d'Anthropic installé sur l'ordinateur du candidat,
//! avec son propre abonnement (modèle « ShortCrew », docs/06 § 6.4).
//!
//! **Usage non prévu par Anthropic** : le candidat l'active en connaissance de cause (écran
//! d'avertissement). Garde-fous appliqués ici :
//! - Lemme ne lit, ne copie ni ne stocke aucun identifiant Claude : la connexion se fait
//!   dans Claude Code (`claude` dans un terminal), qui garde ses jetons.
//! - Une requête par action du candidat, en mode non interactif (`claude -p`), avec un délai.
//! - Outils réduits à la lecture de fichiers (`--tools Read`), dans un dossier temporaire qui ne
//!   contient que les photos à lire ; pas de terminal, pas d'accès au réseau, aucun serveur MCP.
//! - Le binaire n'est jamais modifié ni installé en silence.

use std::io::{BufRead, BufReader, Read, Write};
use std::path::{Path, PathBuf};
use std::process::{Command, Stdio};
use std::time::{Duration, Instant};

use serde::Serialize;
use serde_json::Value;

use super::Demande;
use super::commun::{ErreurAssistant, Raison, chemin_photo_sur, jeton_aleatoire, type_image};

const DELAI_REQUETE: Duration = Duration::from_secs(180);
const DELAI_COURT: Duration = Duration::from_secs(15);

/* ------------------------------------------------------------------ */
/* Détection                                                           */
/* ------------------------------------------------------------------ */

fn dossier_personnel() -> Option<PathBuf> {
    std::env::var_os(if cfg!(windows) { "USERPROFILE" } else { "HOME" }).map(PathBuf::from)
}

/// Emplacements où chercher `claude`, dans l'ordre : installation native, PATH, emplacements courants.
/// Une app de bureau lancée depuis le Finder n'hérite pas du PATH du terminal : d'où la liste explicite.
pub fn emplacements_candidats(personnel: Option<&Path>, path: Option<&str>, windows: bool) -> Vec<PathBuf> {
    let mut v = Vec::new();
    if let Some(h) = personnel {
        if windows {
            v.push(h.join(".local").join("bin").join("claude.exe"));
        } else {
            v.push(h.join(".local").join("bin").join("claude"));
            v.push(h.join(".claude").join("local").join("claude"));
        }
    }
    if let Some(p) = path {
        let sep = if windows { ';' } else { ':' };
        for d in p.split(sep).filter(|d| !d.is_empty()) {
            let d = Path::new(d);
            if windows {
                v.push(d.join("claude.exe"));
                v.push(d.join("claude.cmd"));
            } else {
                v.push(d.join("claude"));
            }
        }
    }
    if windows {
        if let Some(h) = personnel {
            v.push(h.join("AppData").join("Roaming").join("npm").join("claude.cmd"));
            v.push(h.join("AppData").join("Local").join("Microsoft").join("WinGet").join("Links").join("claude.exe"));
        }
    } else {
        v.push(PathBuf::from("/opt/homebrew/bin/claude"));
        v.push(PathBuf::from("/usr/local/bin/claude"));
        if let Some(h) = personnel {
            for sous in [".npm-global/bin", ".volta/bin", ".bun/bin", ".nvm/current/bin", "bin"] {
                v.push(h.join(sous).join("claude"));
            }
        }
    }
    let mut vus = std::collections::HashSet::new();
    v.retain(|p| vus.insert(p.clone()));
    v
}

/// Trouve l'exécutable `claude`, ou `None`.
pub fn trouver_claude() -> Option<PathBuf> {
    let path = std::env::var("PATH").ok();
    let trouve = emplacements_candidats(dossier_personnel().as_deref(), path.as_deref(), cfg!(windows))
        .into_iter()
        .find(|p| p.is_file());
    if trouve.is_some() {
        return trouve;
    }
    // Dernier recours (macOS, Linux) : le PATH du shell de connexion de l'utilisateur.
    #[cfg(unix)]
    {
        let shell = std::env::var("SHELL").unwrap_or_else(|_| "/bin/zsh".into());
        let mut c = Command::new(shell);
        c.args(["-lc", "command -v claude"]);
        if let Ok(s) = executer(c, None, DELAI_COURT) {
            let p = PathBuf::from(s.sortie.trim());
            if s.code == Some(0) && p.is_absolute() && p.is_file() {
                return Some(p);
            }
        }
    }
    None
}

/// Lit la version dans la sortie de `claude --version` (« 2.1.211 (Claude Code) »).
pub fn lire_version(sortie: &str) -> Option<String> {
    sortie
        .split_whitespace()
        .find(|m| m.chars().next().is_some_and(|c| c.is_ascii_digit()) && m.contains('.'))
        .map(str::to_owned)
}

#[derive(Debug, Clone, Serialize, PartialEq)]
#[serde(rename_all = "camelCase")]
pub struct EtatClaude {
    pub installe: bool,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub chemin: Option<String>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub version: Option<String>,
    /// `None` : inconnu (ancienne version sans `claude auth status`).
    pub connecte: Option<bool>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub methode: Option<String>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub erreur: Option<String>,
}

/// Lit `claude auth status` : sortie JSON (`authMethod`), code 0 si connecté, 1 sinon.
/// Seule la méthode est retenue : rien d'autre de cette sortie n'est conservé.
pub fn lire_statut_connexion(code: Option<i32>, sortie: &str) -> (Option<bool>, Option<String>) {
    let methode = serde_json::from_str::<Value>(sortie.trim())
        .ok()
        .and_then(|v| v.get("authMethod").and_then(Value::as_str).map(str::to_owned));
    match (code, methode) {
        (Some(0), m) => (Some(m.as_deref() != Some("none")), m),
        (Some(1), m) if m.is_some() => (Some(false), m),
        (Some(1), None) if sortie.to_lowercase().contains("not logged in") => (Some(false), None),
        // Sous-commande inconnue (ancienne version) ou sortie inattendue.
        _ => (None, None),
    }
}

pub fn etat() -> EtatClaude {
    let Some(chemin) = trouver_claude() else {
        return EtatClaude { installe: false, chemin: None, version: None, connecte: Some(false), methode: None, erreur: None };
    };
    let mut c = commande(&chemin);
    c.arg("--version");
    let version = executer(c, None, DELAI_COURT).ok().and_then(|s| lire_version(&s.sortie));
    let mut c = commande(&chemin);
    c.args(["auth", "status"]);
    let (connecte, methode) = match executer(c, None, DELAI_COURT) {
        Ok(s) => lire_statut_connexion(s.code, &s.sortie),
        Err(_) => (None, None),
    };
    EtatClaude { installe: true, chemin: Some(chemin.display().to_string()), version, connecte, methode, erreur: None }
}

/* ------------------------------------------------------------------ */
/* Exécution                                                           */
/* ------------------------------------------------------------------ */

#[derive(Debug)]
pub struct Sortie {
    pub code: Option<i32>,
    pub sortie: String,
    pub erreurs: String,
}

/// Commande `claude` sans les variables qui feraient payer une clé d'API à la place de l'abonnement.
fn commande(chemin: &Path) -> Command {
    let mut c = Command::new(chemin);
    for v in ["ANTHROPIC_API_KEY", "ANTHROPIC_AUTH_TOKEN"] {
        c.env_remove(v);
    }
    #[cfg(windows)]
    {
        use std::os::windows::process::CommandExt;
        // Pas de fenêtre de console qui clignote.
        c.creation_flags(0x0800_0000);
    }
    c
}

/// Reçoit chaque ligne de la sortie standard dès qu'elle est écrite (lecture au fil de l'eau).
pub type SurLigne = Box<dyn FnMut(&str) + Send>;

/// Lance une commande avec une entrée, un délai et la lecture des sorties ; la tue au-delà du délai.
pub fn executer(c: Command, entree: Option<&str>, delai: Duration) -> Result<Sortie, ErreurAssistant> {
    executer_avec(c, entree, delai, None)
}

/// Comme `executer`, en passant chaque ligne de la sortie standard à `sur_ligne` dès qu'elle arrive.
pub fn executer_avec(mut c: Command, entree: Option<&str>, delai: Duration, sur_ligne: Option<SurLigne>) -> Result<Sortie, ErreurAssistant> {
    c.stdin(if entree.is_some() { Stdio::piped() } else { Stdio::null() }).stdout(Stdio::piped()).stderr(Stdio::piped());
    let mut enfant = c.spawn().map_err(|_| ErreurAssistant::new(Raison::NonConnecte, "Claude Code n'a pas pu être lancé."))?;
    if let (Some(texte), Some(mut stdin)) = (entree, enfant.stdin.take()) {
        let texte = texte.to_owned();
        std::thread::spawn(move || {
            let _ = stdin.write_all(texte.as_bytes());
        });
    }
    let lire = |r: Option<Box<dyn Read + Send>>| {
        std::thread::spawn(move || {
            let mut s = String::new();
            if let Some(mut r) = r {
                let _ = r.read_to_string(&mut s);
            }
            s
        })
    };
    let fil_sortie = match (sur_ligne, enfant.stdout.take()) {
        (Some(mut f), Some(sortie)) => std::thread::spawn(move || {
            let mut tout = String::new();
            let mut lecteur = BufReader::new(sortie);
            let mut ligne = Vec::new();
            while lecteur.read_until(b'\n', &mut ligne).unwrap_or(0) > 0 {
                let texte = String::from_utf8_lossy(&ligne);
                f(texte.trim_end());
                tout.push_str(&texte);
                ligne.clear();
            }
            tout
        }),
        (_, sortie) => lire(sortie.map(|s| Box::new(s) as Box<dyn Read + Send>)),
    };
    let fil_erreurs = lire(enfant.stderr.take().map(|s| Box::new(s) as Box<dyn Read + Send>));
    let debut = Instant::now();
    let code = loop {
        match enfant.try_wait() {
            Ok(Some(st)) => break st.code(),
            Ok(None) if debut.elapsed() > delai => {
                let _ = enfant.kill();
                let _ = enfant.wait();
                return Err(ErreurAssistant::new(Raison::Delai, "Claude n'a pas répondu à temps."));
            }
            Ok(None) => std::thread::sleep(Duration::from_millis(100)),
            Err(_) => return Err(ErreurAssistant::erreur("Claude Code s'est arrêté de façon inattendue.")),
        }
    };
    Ok(Sortie { code, sortie: fil_sortie.join().unwrap_or_default(), erreurs: fil_erreurs.join().unwrap_or_default() })
}

/// Arguments de `claude -p` : sortie JSON, outils limités à la lecture, aucune configuration MCP,
/// pas de commandes ni de session enregistrée, consignes de Lemme à la place de celles de Claude Code.
/// `flux` : sortie en événements (`stream-json`, avec les morceaux de message) pour afficher la
/// réponse au fil de l'eau ; le résultat final est lu de la même façon (`lire_resultat_flux`).
pub fn arguments(fichier_consignes: &str, schema: Option<&str>, nb_images: usize, flux: bool) -> Vec<String> {
    let mut a: Vec<String> = vec!["-p".into(), "--output-format".into()];
    if flux {
        a.extend(["stream-json".into(), "--verbose".into(), "--include-partial-messages".into()]);
    } else {
        a.push("json".into());
    }
    a.extend::<Vec<String>>(vec![
        // Seule la lecture de fichiers, et seulement s'il y a des photos à lire.
        "--tools".into(),
        if nb_images > 0 { "Read".into() } else { String::new() },
        "--disallowedTools".into(),
        "mcp__*".into(),
        "--permission-mode".into(),
        "dontAsk".into(),
        "--strict-mcp-config".into(),
        "--mcp-config".into(),
        r#"{"mcpServers":{}}"#.into(),
        "--disable-slash-commands".into(),
        "--no-session-persistence".into(),
        "--system-prompt-file".into(),
        fichier_consignes.into(),
        "--max-turns".into(),
        (nb_images + 3).to_string(),
    ]);
    if let Some(s) = schema {
        a.push("--json-schema".into());
        a.push(s.into());
    }
    a
}

/// Le message envoyé sur l'entrée standard, avec la liste des photos du dossier de travail.
pub fn message_avec_photos(message: &str, photos: &[String]) -> String {
    if photos.is_empty() {
        return message.to_owned();
    }
    format!(
        "{message}\n\n## Fichiers des photos\nLes photos de la copie sont dans le dossier courant, dans l'ordre des pages : {}. Lis-les avec l'outil Read avant de répondre.",
        photos.join(", ")
    )
}

/// Lit la sortie JSON de `claude -p --output-format json` : le résultat structuré s'il existe,
/// sinon le texte du résultat. Accepte un objet ou une liste de messages (on prend le dernier `result`).
pub fn lire_resultat(sortie: &str) -> Result<String, ErreurAssistant> {
    let v: Value = serde_json::from_str(sortie.trim()).map_err(|_| ErreurAssistant::erreur("La réponse de Claude Code est illisible."))?;
    let r = match &v {
        Value::Array(l) => l.iter().rev().find(|m| m.get("type").and_then(Value::as_str) == Some("result")).cloned().unwrap_or(Value::Null),
        _ => v,
    };
    let texte = r.get("result").and_then(Value::as_str).unwrap_or("");
    if r.get("is_error").and_then(Value::as_bool) == Some(true) || r.get("subtype").and_then(Value::as_str).is_some_and(|s| s.starts_with("error")) {
        return Err(erreur_depuis_texte(texte));
    }
    if let Some(s) = r.get("structured_output").filter(|s| s.is_object()) {
        return Ok(s.to_string());
    }
    if texte.trim().is_empty() {
        return Err(ErreurAssistant::erreur("Claude a renvoyé une réponse vide."));
    }
    Ok(texte.to_owned())
}

/// Un morceau de réponse dans une ligne de `--output-format stream-json --include-partial-messages` :
/// texte (`text_delta`) ou, quand un schéma JSON est imposé, morceau de l'objet produit
/// (`input_json_delta`). Toute autre ligne (initialisation, messages complets, résultat) est ignorée.
pub fn morceau_de_ligne(ligne: &str) -> Option<String> {
    let v: Value = serde_json::from_str(ligne.trim()).ok()?;
    if v.get("type").and_then(Value::as_str) != Some("stream_event") {
        return None;
    }
    let ev = v.get("event")?;
    if ev.get("type").and_then(Value::as_str) != Some("content_block_delta") {
        return None;
    }
    let d = ev.get("delta")?;
    let texte = match d.get("type").and_then(Value::as_str)? {
        "text_delta" => d.get("text"),
        "input_json_delta" => d.get("partial_json"),
        _ => None,
    }?
    .as_str()?;
    (!texte.is_empty()).then(|| texte.to_owned())
}

/// Lit la sortie complète en événements : la dernière ligne `result` porte la réponse, lue comme
/// la sortie JSON simple. Si aucune ligne ne convient, on tente la lecture d'un seul bloc (repli).
pub fn lire_resultat_flux(sortie: &str) -> Result<String, ErreurAssistant> {
    let resultat = sortie.lines().rev().find(|l| {
        serde_json::from_str::<Value>(l.trim()).is_ok_and(|v| v.get("type").and_then(Value::as_str) == Some("result"))
    });
    match resultat {
        Some(l) => lire_resultat(l),
        None => lire_resultat(sortie),
    }
}

/// Reconnaît les échecs courants dans un message de Claude Code.
pub fn erreur_depuis_texte(t: &str) -> ErreurAssistant {
    let b = t.to_lowercase();
    if b.contains("not logged in") || b.contains("/login") || b.contains("please run") && b.contains("login") || b.contains("invalid api key") || b.contains("oauth token has expired") {
        ErreurAssistant::new(Raison::Reconnexion, "Claude Code n'est pas connecté à ton compte. Ouvre Claude Code depuis les réglages pour te connecter.")
    } else if b.contains("usage limit") || b.contains("limit reached") || b.contains("rate limit") || b.contains("limit will reset") {
        ErreurAssistant::new(Raison::Quota, "Tu as atteint la limite d'utilisation de ton abonnement Claude.")
    } else if b.contains("credit balance") {
        ErreurAssistant::new(Raison::Quota, "Claude Code utilise une clé d'API sans crédit. Reconnecte-le avec ton abonnement.")
    } else if b.contains("connection") || b.contains("network") || b.contains("enotfound") || b.contains("econnrefused") {
        ErreurAssistant::new(Raison::HorsLigne, "Claude n'est pas joignable : vérifie ta connexion à internet.")
    } else {
        ErreurAssistant::erreur("Claude n'a pas pu traiter la demande.")
    }
}

/// Dossier de travail temporaire, effacé à la fin de la requête.
struct DossierTemporaire(PathBuf);
impl Drop for DossierTemporaire {
    fn drop(&mut self) {
        let _ = std::fs::remove_dir_all(&self.0);
    }
}

/// Envoie une demande à Claude Code (bloquant). Avec `sur_morceau`, la réponse est lue au fil de
/// l'eau (`stream-json`) et chaque morceau lui est passé dès qu'il arrive.
pub fn envoyer(dossier_donnees: &Path, d: &Demande, sur_morceau: Option<Box<dyn FnMut(String) + Send>>) -> Result<String, ErreurAssistant> {
    let chemin = trouver_claude().ok_or_else(|| ErreurAssistant::new(Raison::NonConnecte, "Claude Code n'est pas installé sur cet ordinateur."))?;
    let travail = DossierTemporaire(std::env::temp_dir().join(format!("lemme-claude-{}", jeton_aleatoire(9)?)));
    std::fs::create_dir_all(&travail.0).map_err(|_| ErreurAssistant::erreur("Dossier de travail temporaire indisponible."))?;
    // Les photos sont copiées dans le dossier de travail : c'est le seul endroit que Claude peut lire.
    let mut noms = Vec::new();
    for (i, relatif) in d.images.iter().enumerate() {
        let source = chemin_photo_sur(dossier_donnees, relatif)?;
        type_image(&source)?;
        let ext = source.extension().and_then(|e| e.to_str()).unwrap_or("jpg").to_ascii_lowercase();
        let nom = format!("photo-{}.{ext}", i + 1);
        std::fs::copy(&source, travail.0.join(&nom)).map_err(|_| ErreurAssistant::erreur("Une photo de la copie est introuvable sur l'ordinateur."))?;
        noms.push(nom);
    }
    let consignes = travail.0.join("consignes-lemme.txt");
    std::fs::write(&consignes, &d.instructions).map_err(|_| ErreurAssistant::erreur("Dossier de travail temporaire indisponible."))?;
    let schema = d.schema.as_ref().map(Value::to_string);
    let mut c = commande(&chemin);
    let flux = sur_morceau.is_some();
    c.current_dir(&travail.0).args(arguments(&consignes.display().to_string(), schema.as_deref(), noms.len(), flux));
    let sur_ligne = sur_morceau.map(|mut f| -> SurLigne {
        Box::new(move |ligne: &str| {
            if let Some(m) = morceau_de_ligne(ligne) {
                f(m);
            }
        })
    });
    let s = executer_avec(c, Some(&message_avec_photos(&d.message, &noms)), DELAI_REQUETE, sur_ligne)?;
    if s.code != Some(0) && s.sortie.trim().is_empty() {
        let e = s.erreurs.to_lowercase();
        if e.contains("unknown option") || e.contains("unknown argument") || e.contains("error: option") {
            return Err(ErreurAssistant::erreur("Ta version de Claude Code est trop ancienne. Mets-la à jour avec « claude update » dans un terminal."));
        }
        return Err(erreur_depuis_texte(&s.erreurs));
    }
    if flux { lire_resultat_flux(&s.sortie) } else { lire_resultat(&s.sortie) }
}

/* ------------------------------------------------------------------ */
/* Ouvrir Claude Code pour se connecter                                */
/* ------------------------------------------------------------------ */

/// Ouvre un terminal qui lance Claude Code : la connexion se fait là, entre le candidat et Anthropic.
pub fn ouvrir_terminal() -> Result<(), ErreurAssistant> {
    let chemin = trouver_claude().ok_or_else(|| ErreurAssistant::new(Raison::NonConnecte, "Claude Code n'est pas installé sur cet ordinateur."))?;
    let echec = || ErreurAssistant::erreur("Le terminal n'a pas pu être ouvert. Ouvre-le toi-même et tape « claude ».");
    #[cfg(target_os = "macos")]
    {
        use std::os::unix::fs::PermissionsExt;
        let script = std::env::temp_dir().join("lemme-ouvrir-claude.command");
        let chemin_echappe = chemin.display().to_string().replace('\'', r"'\''");
        let contenu = format!("#!/bin/sh\ncd \"$HOME\"\nclear\necho 'Lemme ouvre Claude Code. Suis ses étapes pour te connecter, puis tape /exit et reviens dans Lemme.'\necho\nexec '{chemin_echappe}'\n");
        std::fs::write(&script, contenu).map_err(|_| echec())?;
        std::fs::set_permissions(&script, std::fs::Permissions::from_mode(0o700)).map_err(|_| echec())?;
        Command::new("open").args(["-a", "Terminal"]).arg(&script).spawn().map_err(|_| echec())?;
    }
    #[cfg(windows)]
    {
        let mut c = Command::new("cmd");
        c.args(["/C", "start", "Claude Code", "/D"]);
        c.arg(dossier_personnel().unwrap_or_else(std::env::temp_dir));
        c.arg(&chemin);
        c.spawn().map_err(|_| echec())?;
    }
    #[cfg(all(unix, not(target_os = "macos")))]
    {
        let essais: [(&str, &[&str]); 3] = [("x-terminal-emulator", &["-e"]), ("gnome-terminal", &["--"]), ("konsole", &["-e"])];
        let ok = essais.iter().any(|(t, a)| Command::new(t).args(*a).arg(&chemin).spawn().is_ok());
        if !ok {
            return Err(echec());
        }
    }
    Ok(())
}

/* ------------------------------------------------------------------ */
/* Commandes                                                           */
/* ------------------------------------------------------------------ */

#[tauri::command]
pub async fn claude_etat() -> Result<EtatClaude, ErreurAssistant> {
    tauri::async_runtime::spawn_blocking(etat).await.map_err(|_| ErreurAssistant::erreur("Vérification interrompue."))
}

#[tauri::command]
pub async fn claude_ouvrir_terminal() -> Result<(), ErreurAssistant> {
    tauri::async_runtime::spawn_blocking(ouvrir_terminal).await.map_err(|_| ErreurAssistant::erreur("Ouverture interrompue."))?
}

/* ------------------------------------------------------------------ */
/* Tests                                                               */
/* ------------------------------------------------------------------ */

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn emplacements_macos_et_windows() {
        let h = Path::new("/Users/a");
        let mac = emplacements_candidats(Some(h), Some("/usr/bin:/opt/homebrew/bin"), false);
        assert_eq!(mac[0], Path::new("/Users/a/.local/bin/claude"));
        assert!(mac.contains(&PathBuf::from("/usr/bin/claude")));
        assert!(mac.contains(&PathBuf::from("/Users/a/.claude/local/claude")));
        // Pas de doublon quand le PATH contient déjà un emplacement courant.
        assert_eq!(mac.iter().filter(|p| **p == Path::new("/opt/homebrew/bin/claude")).count(), 1);
        let win = emplacements_candidats(Some(Path::new("C:/Users/a")), Some("C:/Outils;C:/npm"), true);
        assert_eq!(win[0], Path::new("C:/Users/a/.local/bin/claude.exe"));
        assert!(win.contains(&PathBuf::from("C:/npm/claude.cmd")));
        assert!(win.iter().all(|p| p.extension().is_some()));
    }

    #[test]
    fn version_de_claude_code() {
        assert_eq!(lire_version("2.1.211 (Claude Code)\n").as_deref(), Some("2.1.211"));
        assert_eq!(lire_version("claude 1.0.3").as_deref(), Some("1.0.3"));
        assert_eq!(lire_version("inconnu"), None);
    }

    #[test]
    fn statut_de_connexion() {
        assert_eq!(lire_statut_connexion(Some(0), r#"{"authMethod":"claude.ai"}"#), (Some(true), Some("claude.ai".into())));
        assert_eq!(lire_statut_connexion(Some(1), r#"{"authMethod":"none"}"#), (Some(false), Some("none".into())));
        assert_eq!(lire_statut_connexion(Some(0), r#"{"authMethod":"none"}"#), (Some(false), Some("none".into())));
        assert_eq!(lire_statut_connexion(Some(1), "Not logged in"), (Some(false), None));
        assert_eq!(lire_statut_connexion(Some(2), "error: unknown command 'auth'"), (None, None));
    }

    #[test]
    fn arguments_minimaux() {
        let a = arguments("/tmp/c.txt", Some("{}"), 0, false);
        let pos = |x: &str| a.iter().position(|y| y == x).unwrap();
        assert_eq!(a[0], "-p");
        assert_eq!(a[pos("--output-format") + 1], "json");
        assert_eq!(a[pos("--tools") + 1], "");
        assert_eq!(a[pos("--permission-mode") + 1], "dontAsk");
        assert_eq!(a[pos("--system-prompt-file") + 1], "/tmp/c.txt");
        assert_eq!(a[pos("--json-schema") + 1], "{}");
        assert!(a.contains(&"--strict-mcp-config".to_owned()));
        assert!(a.contains(&"--no-session-persistence".to_owned()));
        // Jamais de mode sans garde-fou, jamais de terminal ni de réseau.
        assert!(!a.iter().any(|x| x.contains("bypass") || x.contains("dangerously") || x.contains("Bash") || x.contains("WebFetch")));
        let avec_photos = arguments("/tmp/c.txt", None, 2, false);
        assert_eq!(avec_photos[avec_photos.iter().position(|y| y == "--tools").unwrap() + 1], "Read");
        assert!(!avec_photos.contains(&"--json-schema".to_owned()));
        let flux = arguments("/tmp/c.txt", None, 0, true);
        assert_eq!(flux[flux.iter().position(|y| y == "--output-format").unwrap() + 1], "stream-json");
        assert!(flux.contains(&"--verbose".to_owned()) && flux.contains(&"--include-partial-messages".to_owned()));
        assert_eq!(flux[flux.iter().position(|y| y == "--permission-mode").unwrap() + 1], "dontAsk");
    }

    #[test]
    fn lecture_du_flux_d_evenements() {
        let texte = r#"{"type":"stream_event","event":{"type":"content_block_delta","index":0,"delta":{"type":"text_delta","text":"Bonjour"}}}"#;
        assert_eq!(morceau_de_ligne(texte).as_deref(), Some("Bonjour"));
        let json = r#"{"type":"stream_event","event":{"type":"content_block_delta","index":1,"delta":{"type":"input_json_delta","partial_json":"{\"texte\": \"a"}}}"#;
        assert_eq!(morceau_de_ligne(json).as_deref(), Some(r#"{"texte": "a"#));
        assert_eq!(morceau_de_ligne(r#"{"type":"stream_event","event":{"type":"message_start"}}"#), None);
        assert_eq!(morceau_de_ligne(r#"{"type":"system","subtype":"init"}"#), None);
        assert_eq!(morceau_de_ligne("pas du json"), None);

        let sortie = [
            r#"{"type":"system","subtype":"init","session_id":"s"}"#,
            texte,
            r#"{"type":"assistant","message":{"content":[{"type":"text","text":"Bonjour"}]}}"#,
            r#"{"type":"result","subtype":"success","is_error":false,"result":"","structured_output":{"texte":"Bonjour","relances":[]}}"#,
        ]
        .join("\n");
        assert_eq!(lire_resultat_flux(&sortie).unwrap(), r#"{"relances":[],"texte":"Bonjour"}"#);
        let erreur = format!("{}\n{}", texte, r#"{"type":"result","is_error":true,"result":"Claude usage limit reached"}"#);
        assert_eq!(lire_resultat_flux(&erreur).unwrap_err().raison, Raison::Quota);
        // Repli : une sortie JSON d'un seul bloc (ancienne version, ou option ignorée).
        assert_eq!(lire_resultat_flux(r#"[{"type":"system"},{"type":"result","is_error":false,"result":"ok"}]"#).unwrap(), "ok");
    }

    #[test]
    fn message_et_photos() {
        assert_eq!(message_avec_photos("m", &[]), "m");
        assert!(message_avec_photos("m", &["photo-1.jpg".into(), "photo-2.png".into()]).contains("photo-1.jpg, photo-2.png"));
    }

    #[test]
    fn lecture_du_resultat() {
        assert_eq!(
            lire_resultat(r#"{"type":"result","subtype":"success","is_error":false,"result":"{\"indice\":\"a\"}","session_id":"s"}"#).unwrap(),
            r#"{"indice":"a"}"#
        );
        assert_eq!(
            lire_resultat(r#"{"type":"result","subtype":"success","is_error":false,"result":"","structured_output":{"indice":"b"}}"#).unwrap(),
            r#"{"indice":"b"}"#
        );
        assert_eq!(lire_resultat(r#"[{"type":"system"},{"type":"result","is_error":false,"result":"ok"}]"#).unwrap(), "ok");
        assert_eq!(
            lire_resultat(r#"{"type":"result","is_error":true,"result":"Not logged in · Please run /login"}"#).unwrap_err().raison,
            Raison::Reconnexion
        );
        assert_eq!(lire_resultat(r#"{"type":"result","subtype":"error_during_execution","result":"Claude usage limit reached"}"#).unwrap_err().raison, Raison::Quota);
        assert!(lire_resultat("pas du json").is_err());
    }

    #[cfg(unix)]
    #[test]
    fn execution_avec_delai() {
        let mut c = Command::new("/bin/sh");
        c.args(["-c", "cat"]);
        let s = executer(c, Some("bonjour"), Duration::from_secs(5)).unwrap();
        assert_eq!((s.code, s.sortie.as_str()), (Some(0), "bonjour"));
        let mut lent = Command::new("/bin/sh");
        lent.args(["-c", "sleep 5"]);
        assert_eq!(executer(lent, None, Duration::from_millis(200)).unwrap_err().raison, Raison::Delai);
        let lignes = std::sync::Arc::new(std::sync::Mutex::new(Vec::<String>::new()));
        let l = lignes.clone();
        let mut c = Command::new("/bin/sh");
        c.args(["-c", "printf 'un\\ndeux\\n'"]);
        let s = executer_avec(c, None, Duration::from_secs(5), Some(Box::new(move |x: &str| l.lock().unwrap().push(x.to_owned())))).unwrap();
        assert_eq!(s.sortie, "un\ndeux\n");
        assert_eq!(*lignes.lock().unwrap(), vec!["un".to_owned(), "deux".to_owned()]);
    }
}
