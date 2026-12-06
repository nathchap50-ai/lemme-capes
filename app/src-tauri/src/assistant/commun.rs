//! Outils communs aux fournisseurs : erreurs lisibles, aléa, fichiers protégés, photos.

use std::fs;
use std::io::Write;
use std::path::{Component, Path, PathBuf};

use base64::Engine;
use serde::Serialize;
use tauri::{AppHandle, Manager};

/// Pourquoi l'assistant ne répond pas. Les valeurs sont celles de `RaisonIndisponible` (TypeScript).
#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize)]
#[serde(rename_all = "kebab-case")]
pub enum Raison {
    NonConnecte,
    HorsLigne,
    Quota,
    Reconnexion,
    NonEligible,
    Delai,
    Erreur,
}

/// Erreur renvoyée à l'interface : une raison et un message en français, sans donnée sensible.
#[derive(Debug, Clone, PartialEq, Eq, Serialize)]
pub struct ErreurAssistant {
    pub raison: Raison,
    pub message: String,
}

impl ErreurAssistant {
    pub fn new(raison: Raison, message: impl Into<String>) -> Self {
        Self { raison, message: message.into() }
    }
    pub fn erreur(message: impl Into<String>) -> Self {
        Self::new(Raison::Erreur, message)
    }
}

impl std::fmt::Display for ErreurAssistant {
    fn fmt(&self, f: &mut std::fmt::Formatter<'_>) -> std::fmt::Result {
        f.write_str(&self.message)
    }
}

/// Dossier de données locales de l'app (le même que `BaseDirectory.AppLocalData` côté interface).
pub fn dossier_donnees(app: &AppHandle) -> Result<PathBuf, ErreurAssistant> {
    app.path()
        .app_local_data_dir()
        .map_err(|_| ErreurAssistant::erreur("Le dossier de données de Lemme est introuvable."))
}

/// Octets aléatoires du système.
pub fn aleatoire(n: usize) -> Result<Vec<u8>, ErreurAssistant> {
    let mut v = vec![0u8; n];
    getrandom::fill(&mut v).map_err(|_| ErreurAssistant::erreur("Le générateur aléatoire du système est indisponible."))?;
    Ok(v)
}

/// Base64 URL sans remplissage (PKCE, JWT).
pub fn base64_url(octets: &[u8]) -> String {
    base64::engine::general_purpose::URL_SAFE_NO_PAD.encode(octets)
}

/// Chaîne aléatoire sûre pour une URL (`state`, `nonce`, vérificateur PKCE).
pub fn jeton_aleatoire(n: usize) -> Result<String, ErreurAssistant> {
    Ok(base64_url(&aleatoire(n)?))
}

/// UUID v4 au format `urn:uuid:…` (identifiant d'installation, docs OpenAI « ext_agent_host_id »).
pub fn urn_uuid_v4() -> Result<String, ErreurAssistant> {
    let mut b = aleatoire(16)?;
    b[6] = (b[6] & 0x0f) | 0x40;
    b[8] = (b[8] & 0x3f) | 0x80;
    let h: String = b.iter().map(|x| format!("{x:02x}")).collect();
    Ok(format!("urn:uuid:{}-{}-{}-{}-{}", &h[0..8], &h[8..12], &h[12..16], &h[16..20], &h[20..32]))
}

/// Écrit un fichier de façon atomique, lisible par son seul propriétaire (0600 sous macOS et Linux).
/// Sous Windows, le dossier de données de l'utilisateur est déjà réservé à son compte.
pub fn ecrire_protege(chemin: &Path, contenu: &[u8]) -> std::io::Result<()> {
    let dossier = chemin.parent().ok_or_else(|| std::io::Error::other("chemin sans dossier"))?;
    fs::create_dir_all(dossier)?;
    #[cfg(unix)]
    {
        use std::os::unix::fs::PermissionsExt;
        let _ = fs::set_permissions(dossier, fs::Permissions::from_mode(0o700));
    }
    let temporaire = chemin.with_extension("tmp");
    {
        let mut options = fs::OpenOptions::new();
        options.write(true).create(true).truncate(true);
        #[cfg(unix)]
        {
            use std::os::unix::fs::OpenOptionsExt;
            options.mode(0o600);
        }
        let mut f = options.open(&temporaire)?;
        #[cfg(unix)]
        {
            use std::os::unix::fs::PermissionsExt;
            f.set_permissions(fs::Permissions::from_mode(0o600))?;
        }
        f.write_all(contenu)?;
        f.sync_all()?;
    }
    fs::rename(&temporaire, chemin)
}

/// Vérifie qu'un chemin de photo reste dans le dossier de données : relatif, sans `..`.
pub fn chemin_photo_sur(base: &Path, relatif: &str) -> Result<PathBuf, ErreurAssistant> {
    let p = Path::new(relatif);
    let sur = !relatif.is_empty() && p.components().all(|c| matches!(c, Component::Normal(_)));
    if !sur {
        return Err(ErreurAssistant::erreur("Chemin de photo refusé."));
    }
    Ok(base.join(p))
}

/// Type MIME d'une photo d'après son extension. HEIC n'est pas lu par les modèles : refusé clairement.
pub fn type_image(chemin: &Path) -> Result<&'static str, ErreurAssistant> {
    let ext = chemin.extension().and_then(|e| e.to_str()).unwrap_or("").to_ascii_lowercase();
    match ext.as_str() {
        "jpg" | "jpeg" => Ok("image/jpeg"),
        "png" => Ok("image/png"),
        "webp" => Ok("image/webp"),
        "heic" | "heif" => Err(ErreurAssistant::erreur(
            "Les photos au format HEIC ne peuvent pas être lues par l'assistant. Enregistre-les en JPEG (réglage « Le plus compatible » de l'appareil photo).",
        )),
        _ => Err(ErreurAssistant::erreur("Format de photo non pris en charge.")),
    }
}

/// Taille maximale d'une photo envoyée.
pub const TAILLE_MAX_PHOTO: u64 = 20 * 1024 * 1024;

/// Lit une photo et la renvoie en URL `data:` (pour l'API Responses).
pub fn photo_en_url_data(base: &Path, relatif: &str) -> Result<String, ErreurAssistant> {
    let chemin = chemin_photo_sur(base, relatif)?;
    let mime = type_image(&chemin)?;
    let meta = fs::metadata(&chemin).map_err(|_| ErreurAssistant::erreur("Une photo de la copie est introuvable sur l'ordinateur."))?;
    if meta.len() > TAILLE_MAX_PHOTO {
        return Err(ErreurAssistant::erreur("Une photo dépasse 20 Mo : reprends-la avec une taille plus petite."));
    }
    let octets = fs::read(&chemin).map_err(|_| ErreurAssistant::erreur("Une photo de la copie n'a pas pu être lue."))?;
    Ok(format!("data:{mime};base64,{}", base64::engine::general_purpose::STANDARD.encode(octets)))
}

/// Secondes écoulées depuis l'époque Unix.
pub fn maintenant() -> u64 {
    std::time::SystemTime::now()
        .duration_since(std::time::UNIX_EPOCH)
        .map(|d| d.as_secs())
        .unwrap_or(0)
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn uuid_v4_bien_forme() {
        let u = urn_uuid_v4().unwrap();
        assert!(u.starts_with("urn:uuid:"));
        let s = &u[9..];
        assert_eq!(s.len(), 36);
        assert_eq!(&s[14..15], "4");
        assert!(matches!(&s[19..20], "8" | "9" | "a" | "b"));
        assert_ne!(urn_uuid_v4().unwrap(), u);
    }

    #[test]
    fn chemins_de_photo() {
        let base = Path::new("/donnees");
        assert_eq!(chemin_photo_sur(base, "photos/p1.jpg").unwrap(), Path::new("/donnees/photos/p1.jpg"));
        assert!(chemin_photo_sur(base, "../secret").is_err());
        assert!(chemin_photo_sur(base, "/etc/passwd").is_err());
        assert!(chemin_photo_sur(base, "photos/../../x.jpg").is_err());
        assert!(chemin_photo_sur(base, "").is_err());
    }

    #[test]
    fn types_d_image() {
        assert_eq!(type_image(Path::new("a.JPG")).unwrap(), "image/jpeg");
        assert_eq!(type_image(Path::new("a.png")).unwrap(), "image/png");
        assert!(type_image(Path::new("a.heic")).unwrap_err().message.contains("HEIC"));
        assert!(type_image(Path::new("a.gif")).is_err());
    }

    #[test]
    fn fichier_protege() {
        let dossier = std::env::temp_dir().join(format!("lemme-test-{}", jeton_aleatoire(6).unwrap()));
        let f = dossier.join("jetons.json");
        ecrire_protege(&f, b"{}").unwrap();
        ecrire_protege(&f, b"{\"a\":1}").unwrap();
        assert_eq!(fs::read_to_string(&f).unwrap(), "{\"a\":1}");
        #[cfg(unix)]
        {
            use std::os::unix::fs::PermissionsExt;
            assert_eq!(fs::metadata(&f).unwrap().permissions().mode() & 0o777, 0o600);
        }
        let _ = fs::remove_dir_all(dossier);
    }

    #[test]
    fn photo_en_data_url() {
        let dossier = std::env::temp_dir().join(format!("lemme-test-{}", jeton_aleatoire(6).unwrap()));
        fs::create_dir_all(dossier.join("photos")).unwrap();
        fs::write(dossier.join("photos/p.png"), [1u8, 2, 3]).unwrap();
        assert_eq!(photo_en_url_data(&dossier, "photos/p.png").unwrap(), "data:image/png;base64,AQID");
        assert!(photo_en_url_data(&dossier, "photos/absente.png").is_err());
        let _ = fs::remove_dir_all(dossier);
    }
}
