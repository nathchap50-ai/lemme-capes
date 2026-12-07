//! ChatGPT avec l'abonnement du candidat, par le programme officiel « Sign in with ChatGPT »
//! pour les applications open source et locales :
//! https://developers.openai.com/siwc/token-sharing-open-source
//!
//! - Connexion : OAuth 2 avec PKCE dans le navigateur du système ; enregistrement dynamique
//!   (`client_id=dynamic_agent_client` la première fois, puis l'identifiant `oaiapp_…` délivré) ;
//!   retour sur `http://127.0.0.1:1455/auth/callback` (serveur local temporaire).
//! - Autorisation : on vérifie que le scope `chatgpt.tokens.use.direct` est accordé avant tout appel.
//! - Jetons : fichier `assistant/chatgpt.json` du dossier de données locales, droits 0600,
//!   écrit atomiquement, jamais journalisé ; rafraîchis avant expiration, un rafraîchissement à la fois.
//! - Appels : `POST https://api.openai.com/v1/responses`, `store: false`, `stream: true`.

use std::io::{Read, Write};
use std::net::{TcpListener, TcpStream};
use std::path::{Path, PathBuf};
use std::sync::Arc;
use std::sync::atomic::{AtomicBool, Ordering};
use std::time::{Duration, Instant};

use serde::{Deserialize, Serialize};
use serde_json::{Value, json};
use sha2::{Digest, Sha256};
use tauri::{AppHandle, State};
use tauri_plugin_opener::OpenerExt;

use super::commun::{
    ErreurAssistant, Raison, base64_url, dossier_donnees, ecrire_protege, jeton_aleatoire, maintenant, photo_en_url_data,
    urn_uuid_v4,
};
use super::{Demande, EtatAssistant};

pub const EMETTEUR: &str = "https://auth.openai.com";
pub const URL_AUTORISATION: &str = "https://auth.openai.com/api/accounts/authorize";
pub const URL_JETON: &str = "https://auth.openai.com/api/accounts/oauth/token";
pub const URL_REVOCATION: &str = "https://auth.openai.com/api/accounts/oauth/revoke";
pub const API: &str = "https://api.openai.com/v1";
pub const CLIENT_DYNAMIQUE: &str = "dynamic_agent_client";
pub const NOM_APP: &str = "Lemme";
pub const SCOPE_USAGE: &str = "chatgpt.tokens.use.direct";
/// Scopes d'identité, puis scopes d'usage de l'abonnement (page « Sign in »).
pub const SCOPES: &str = "openid profile email offline_access resource.invoke chatgpt.tokens.use.direct";
pub const PORT_RETOUR: u16 = 1455;
pub const CHEMIN_RETOUR: &str = "/auth/callback";
const DUREE_MAX_CONNEXION: Duration = Duration::from_secs(5 * 60);
const MARGE_RAFRAICHISSEMENT: u64 = 120;
const DELAI_REQUETE: Duration = Duration::from_secs(150);

/* ------------------------------------------------------------------ */
/* Stockage                                                            */
/* ------------------------------------------------------------------ */

/// Un compte ChatGPT déjà relié et l'identifiant client délivré pour lui.
#[derive(Debug, Clone, Serialize, Deserialize, PartialEq)]
pub struct Enregistrement {
    pub sujet: String,
    pub email: Option<String>,
    pub client_id: String,
}

/// Jetons de la connexion en cours. Ne quittent jamais la partie native.
#[derive(Clone, Serialize, Deserialize)]
pub struct Jetons {
    pub client_id: String,
    pub sujet: String,
    pub email: Option<String>,
    pub id_token: String,
    pub access_token: String,
    pub refresh_token: Option<String>,
    pub token_type: String,
    /// Expiration du jeton d'accès (secondes Unix).
    pub expire_a: u64,
    pub scopes: Vec<String>,
    pub enregistre_a: u64,
}

impl std::fmt::Debug for Jetons {
    // Jamais de jeton dans un message de débogage.
    fn fmt(&self, f: &mut std::fmt::Formatter<'_>) -> std::fmt::Result {
        f.debug_struct("Jetons").field("client_id", &self.client_id).field("expire_a", &self.expire_a).finish_non_exhaustive()
    }
}

#[derive(Clone, Default, Serialize, Deserialize)]
pub struct Stockage {
    /// Identifiant de cette installation (`urn:uuid:…`), créé une fois et réutilisé à chaque connexion.
    pub ext_agent_host_id: Option<String>,
    #[serde(default)]
    pub enregistrements: Vec<Enregistrement>,
    pub jetons: Option<Jetons>,
    /// Le dernier jeton d'identité, gardé pour une reconnexion (`id_token_hint`) ; effacé à la déconnexion.
    pub id_token_conserve: Option<String>,
    pub modele: Option<String>,
}

fn fichier(dossier: &Path) -> PathBuf {
    dossier.join("assistant").join("chatgpt.json")
}

pub fn lire_stockage(dossier: &Path) -> Stockage {
    std::fs::read(fichier(dossier)).ok().and_then(|o| serde_json::from_slice(&o).ok()).unwrap_or_default()
}

pub fn ecrire_stockage(dossier: &Path, s: &Stockage) -> Result<(), ErreurAssistant> {
    let octets = serde_json::to_vec_pretty(s).map_err(|_| ErreurAssistant::erreur("Connexion non enregistrée."))?;
    ecrire_protege(&fichier(dossier), &octets).map_err(|_| ErreurAssistant::erreur("La connexion n'a pas pu être enregistrée sur l'ordinateur."))
}

/* ------------------------------------------------------------------ */
/* État exposé à l'interface                                           */
/* ------------------------------------------------------------------ */

#[derive(Debug, Clone, Serialize, PartialEq)]
#[serde(rename_all = "camelCase")]
pub struct EtatChatgpt {
    pub connecte: bool,
    pub usage_plan: bool,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub compte: Option<String>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub modele: Option<String>,
    pub en_cours: bool,
}

pub fn etat_depuis(s: &Stockage, en_cours: bool) -> EtatChatgpt {
    match &s.jetons {
        Some(j) => EtatChatgpt {
            connecte: true,
            usage_plan: scope_usage_accorde(&j.scopes),
            compte: j.email.clone(),
            modele: s.modele.clone(),
            en_cours,
        },
        None => EtatChatgpt { connecte: false, usage_plan: false, compte: None, modele: s.modele.clone(), en_cours },
    }
}

/// État natif : un seul rafraîchissement à la fois, annulation de la connexion en cours.
pub struct EtatChatgptNatif {
    verrou: tokio::sync::Mutex<()>,
    annulation: Arc<AtomicBool>,
    en_cours: AtomicBool,
    client: reqwest::Client,
}

impl EtatChatgptNatif {
    pub fn nouveau() -> Self {
        let client = reqwest::Client::builder()
            .connect_timeout(Duration::from_secs(15))
            .timeout(DELAI_REQUETE)
            .build()
            .unwrap_or_default();
        Self { verrou: tokio::sync::Mutex::new(()), annulation: Arc::new(AtomicBool::new(false)), en_cours: AtomicBool::new(false), client }
    }
}

/* ------------------------------------------------------------------ */
/* PKCE, URL d'autorisation, retour                                    */
/* ------------------------------------------------------------------ */

/// `code_challenge` S256 : base64url sans remplissage du SHA-256 du vérificateur (RFC 7636).
pub fn defi_pkce(verificateur: &str) -> String {
    base64_url(Sha256::digest(verificateur.as_bytes()).as_slice())
}

/// Paramètres d'une tentative de connexion.
#[derive(Debug, Clone)]
pub struct Tentative {
    pub client_id: String,
    /// Première connexion : le client est créé à cette occasion.
    pub premiere: bool,
    pub ext_agent_host_id: String,
    pub redirect_uri: String,
    pub state: String,
    pub nonce: String,
    pub verificateur: String,
    pub id_token_hint: Option<String>,
    pub login_hint: Option<String>,
    pub reconsentement: bool,
}

fn encoder(v: &str) -> String {
    url::form_urlencoded::byte_serialize(v.as_bytes()).collect()
}

/// L'URL d'autorisation. Contient éventuellement `id_token_hint` : à ne jamais journaliser.
pub fn url_autorisation(t: &Tentative) -> String {
    let mut p: Vec<(&str, String)> = vec![("client_id", t.client_id.clone())];
    if t.premiere {
        p.push(("agent_name_hint", NOM_APP.into()));
    }
    p.push(("ext_agent_host_id", t.ext_agent_host_id.clone()));
    if let Some(h) = &t.id_token_hint {
        p.push(("id_token_hint", h.clone()));
    }
    if let Some(l) = &t.login_hint {
        p.push(("login_hint", l.clone()));
    }
    p.extend([
        ("response_type", "code".into()),
        ("redirect_uri", t.redirect_uri.clone()),
        ("scope", SCOPES.into()),
        ("resource", API.into()),
        ("state", t.state.clone()),
        ("nonce", t.nonce.clone()),
        ("code_challenge_method", "S256".into()),
        ("code_challenge", defi_pkce(&t.verificateur)),
    ]);
    if t.reconsentement {
        // Page « Errors and recovery » : `prompt=consent` reste pris en charge pour redemander l'accord.
        p.push(("prompt", "consent".into()));
    }
    let requete: Vec<String> = p.iter().map(|(k, v)| format!("{k}={}", encoder(v))).collect();
    format!("{URL_AUTORISATION}?{}", requete.join("&"))
}

/// Ce que le navigateur renvoie sur l'adresse locale.
#[derive(Debug, PartialEq)]
pub enum Retour {
    Code { code: String, client_id: Option<String>, scope: Option<String> },
    Refus,
    Erreur(String),
}

/// Lit la ligne de requête HTTP (`GET /auth/callback?… HTTP/1.1`) : `None` si ce n'est pas le retour attendu
/// (autre chemin, `state` différent) — on continue alors d'attendre.
pub fn lire_retour(ligne: &str, state_attendu: &str) -> Option<Retour> {
    let mut morceaux = ligne.split_whitespace();
    if morceaux.next()? != "GET" {
        return None;
    }
    let cible = morceaux.next()?;
    let (chemin, requete) = cible.split_once('?').unwrap_or((cible, ""));
    if chemin != CHEMIN_RETOUR {
        return None;
    }
    let params: Vec<(String, String)> = url::form_urlencoded::parse(requete.as_bytes()).into_owned().collect();
    let val = |k: &str| params.iter().find(|(c, _)| c == k).map(|(_, v)| v.clone());
    if val("state").as_deref() != Some(state_attendu) {
        return None;
    }
    if let Some(e) = val("error") {
        return Some(if e == "access_denied" { Retour::Refus } else { Retour::Erreur(e) });
    }
    match val("code") {
        Some(code) if !code.is_empty() => Some(Retour::Code { code, client_id: val("client_id"), scope: val("scope") }),
        _ => Some(Retour::Erreur("code absent".into())),
    }
}

fn page_retour(titre: &str, texte: &str) -> String {
    let corps = format!(
        "<!doctype html><html lang=\"fr\"><head><meta charset=\"utf-8\"><title>Lemme</title>\
<style>body{{font-family:Georgia,serif;background:#f6f3ea;color:#1d2b3a;display:flex;align-items:center;justify-content:center;min-height:90vh;margin:0}}\
main{{background:#fffdf8;border:1px solid #d9d2c1;border-radius:14px;padding:28px 32px;max-width:460px}}h1{{font-weight:500;font-size:24px;margin:0 0 8px}}\
p{{font-family:system-ui,sans-serif;font-size:15px;line-height:1.5;margin:0}}</style></head>\
<body><main><h1>{titre}</h1><p>{texte}</p></main></body></html>"
    );
    format!(
        "HTTP/1.1 200 OK\r\nContent-Type: text/html; charset=utf-8\r\nContent-Length: {}\r\nCache-Control: no-store\r\nConnection: close\r\n\r\n{corps}",
        corps.len()
    )
}

/// Ouvre l'écoute locale : le port 1455 de la documentation, sinon un port libre
/// (« on later sign-ins only the port may change »).
pub fn ouvrir_ecoute() -> Result<(TcpListener, u16), ErreurAssistant> {
    let l = TcpListener::bind(("127.0.0.1", PORT_RETOUR))
        .or_else(|_| TcpListener::bind(("127.0.0.1", 0)))
        .map_err(|_| ErreurAssistant::erreur("Lemme n'a pas pu ouvrir l'adresse de retour locale."))?;
    let port = l.local_addr().map(|a| a.port()).unwrap_or(PORT_RETOUR);
    l.set_nonblocking(true).map_err(|_| ErreurAssistant::erreur("Adresse de retour locale indisponible."))?;
    Ok((l, port))
}

fn lire_ligne_requete(flux: &mut TcpStream) -> Option<String> {
    let _ = flux.set_nonblocking(false);
    let _ = flux.set_read_timeout(Some(Duration::from_secs(5)));
    let mut tampon = Vec::with_capacity(2048);
    let mut morceau = [0u8; 1024];
    while !tampon.windows(4).any(|w| w == b"\r\n\r\n") && tampon.len() < 16 * 1024 {
        match flux.read(&mut morceau) {
            Ok(0) | Err(_) => break,
            Ok(n) => tampon.extend_from_slice(&morceau[..n]),
        }
    }
    let texte = String::from_utf8_lossy(&tampon);
    texte.lines().next().map(str::to_owned)
}

/// Attend le retour du navigateur (bloquant), jusqu'à annulation ou délai dépassé.
pub fn attendre_retour(ecoute: TcpListener, state: &str, annulation: &AtomicBool) -> Result<Retour, ErreurAssistant> {
    let debut = Instant::now();
    loop {
        if annulation.load(Ordering::SeqCst) {
            return Err(ErreurAssistant::erreur("Connexion annulée."));
        }
        if debut.elapsed() > DUREE_MAX_CONNEXION {
            return Err(ErreurAssistant::new(Raison::Delai, "La connexion n'a pas été terminée à temps. Tu peux recommencer."));
        }
        match ecoute.accept() {
            Ok((mut flux, _)) => {
                let Some(ligne) = lire_ligne_requete(&mut flux) else { continue };
                match lire_retour(&ligne, state) {
                    Some(r) => {
                        let (titre, texte) = match &r {
                            Retour::Code { .. } => ("C'est presque fini", "Lemme a reçu la réponse de ChatGPT. Tu peux fermer cet onglet et revenir à Lemme."),
                            Retour::Refus => ("Connexion refusée", "Rien n'a été relié. Tu peux fermer cet onglet."),
                            Retour::Erreur(_) => ("La connexion n'a pas abouti", "Tu peux fermer cet onglet et réessayer depuis Lemme."),
                        };
                        let _ = flux.write_all(page_retour(titre, texte).as_bytes());
                        return Ok(r);
                    }
                    None => {
                        let _ = flux.write_all(b"HTTP/1.1 404 Not Found\r\nContent-Length: 0\r\nConnection: close\r\n\r\n");
                    }
                }
            }
            Err(e) if e.kind() == std::io::ErrorKind::WouldBlock => std::thread::sleep(Duration::from_millis(120)),
            Err(_) => std::thread::sleep(Duration::from_millis(120)),
        }
    }
}

/* ------------------------------------------------------------------ */
/* Jetons : réponse, jeton d'identité, scopes                          */
/* ------------------------------------------------------------------ */

#[derive(Deserialize)]
pub struct ReponseJeton {
    pub access_token: String,
    pub refresh_token: Option<String>,
    pub id_token: Option<String>,
    pub token_type: Option<String>,
    pub expires_in: Option<u64>,
    pub scope: Option<String>,
}

pub fn scopes_de(s: &str) -> Vec<String> {
    s.split_whitespace().map(str::to_owned).collect()
}

pub fn scope_usage_accorde(scopes: &[String]) -> bool {
    scopes.iter().any(|s| s == SCOPE_USAGE)
}

/// Charge utile d'un JWT, sans vérification de signature.
pub fn charge_jwt(jwt: &str) -> Option<Value> {
    let charge = jwt.split('.').nth(1)?;
    let octets = base64::Engine::decode(&base64::engine::general_purpose::URL_SAFE_NO_PAD, charge.trim_end_matches('=')).ok()?;
    serde_json::from_slice(&octets).ok()
}

/// Scopes accordés : ceux de la réponse, sinon la revendication `scope` du jeton d'accès.
pub fn scopes_accordes(r: &ReponseJeton) -> Vec<String> {
    if let Some(s) = &r.scope {
        return scopes_de(s);
    }
    charge_jwt(&r.access_token)
        .and_then(|c| c.get("scope").and_then(|s| s.as_str()).map(scopes_de))
        .unwrap_or_default()
}

#[derive(Debug, PartialEq)]
pub struct Identite {
    pub sujet: String,
    pub email: Option<String>,
}

/// Vérifie les revendications du jeton d'identité : émetteur, audience (le client délivré), expiration, `nonce`.
///
/// La signature n'est pas vérifiée ici : le jeton arrive directement de l'URL de jeton d'OpenAI,
/// sur une connexion TLS que nous avons ouverte, ce que permet OpenID Connect Core § 3.1.3.7 (6).
pub fn verifier_id_token(jwt: &str, client_id: &str, nonce: &str, a: u64) -> Result<Identite, ErreurAssistant> {
    let refus = |m: &str| ErreurAssistant::erreur(format!("Réponse de connexion refusée ({m})."));
    let c = charge_jwt(jwt).ok_or_else(|| refus("jeton illisible"))?;
    if c.get("iss").and_then(Value::as_str) != Some(EMETTEUR) {
        return Err(refus("émetteur"));
    }
    let aud_ok = match c.get("aud") {
        Some(Value::String(s)) => s == client_id,
        Some(Value::Array(v)) => v.iter().any(|x| x.as_str() == Some(client_id)),
        _ => false,
    };
    if !aud_ok {
        return Err(refus("audience"));
    }
    let exp = c.get("exp").and_then(Value::as_u64).ok_or_else(|| refus("expiration"))?;
    if exp + 300 < a {
        return Err(refus("jeton expiré"));
    }
    if c.get("nonce").and_then(Value::as_str) != Some(nonce) {
        return Err(refus("nonce"));
    }
    let sujet = c.get("sub").and_then(Value::as_str).filter(|s| !s.is_empty()).ok_or_else(|| refus("identité"))?;
    Ok(Identite { sujet: sujet.to_owned(), email: c.get("email").and_then(Value::as_str).map(str::to_owned) })
}

/// Codes d'erreur de rafraîchissement qui imposent de se reconnecter (page « Errors and recovery »).
pub fn rafraichissement_definitivement_refuse(code: &str) -> bool {
    matches!(
        code,
        "invalid_grant" | "invalid_refresh_token" | "token_expired" | "refresh_token_expired" | "refresh_token_invalidated" | "refresh_token_reused"
    )
}

fn erreur_reseau(e: &reqwest::Error) -> ErreurAssistant {
    if e.is_timeout() {
        ErreurAssistant::new(Raison::Delai, "ChatGPT n'a pas répondu à temps.")
    } else if e.is_connect() || e.is_request() {
        ErreurAssistant::new(Raison::HorsLigne, "Pas de connexion à internet.")
    } else {
        ErreurAssistant::erreur("La réponse de ChatGPT n'a pas pu être lue.")
    }
}

/* ------------------------------------------------------------------ */
/* Erreurs de l'API Responses                                          */
/* ------------------------------------------------------------------ */

/// Traduit une erreur de l'API (`{"error": {"code": …}}` ou `{"detail": …}`) en raison lisible.
pub fn erreur_api(statut: u16, corps: &str) -> ErreurAssistant {
    let v: Value = serde_json::from_str(corps).unwrap_or(Value::Null);
    let code = v.pointer("/error/code").and_then(Value::as_str).unwrap_or("");
    let param = v.pointer("/error/param").and_then(Value::as_str);
    erreur_code(statut, code, param)
}

pub fn erreur_code(statut: u16, code: &str, param: Option<&str>) -> ErreurAssistant {
    match code {
        "subscription_sharing_usage_limit_exceeded" => ErreurAssistant::new(
            Raison::Quota,
            "Tu as atteint la limite d'utilisation de ton abonnement ChatGPT. Tu peux la consulter dans les réglages de ChatGPT (Gérer l'utilisation).",
        ),
        "subscription_sharing_user_not_eligible" => ErreurAssistant::new(
            Raison::NonEligible,
            "Ton abonnement ChatGPT ne permet pas encore de l'utiliser dans d'autres applications.",
        ),
        "subscription_sharing_usage_unavailable" | "subscription_sharing_user_unavailable" => {
            ErreurAssistant::new(Raison::Delai, "ChatGPT est momentanément indisponible. Réessaie dans quelques minutes.")
        }
        "subscription_sharing_invalid_user" => ErreurAssistant::new(Raison::Reconnexion, "La connexion à ChatGPT n'est plus valide. Reconnecte-la dans les réglages."),
        "subscription_sharing_unsupported_capability" => ErreurAssistant::erreur(format!(
            "ChatGPT refuse un élément de la demande{}.",
            param.map(|p| format!(" ({p})")).unwrap_or_default()
        )),
        _ => match statut {
            401 => ErreurAssistant::new(Raison::Reconnexion, "La connexion à ChatGPT n'est plus acceptée. Reconnecte-la dans les réglages."),
            403 => ErreurAssistant::new(Raison::NonEligible, "ChatGPT refuse cette demande pour ce compte."),
            429 => ErreurAssistant::new(Raison::Quota, "ChatGPT reçoit trop de demandes de ta part pour l'instant."),
            500..=599 => ErreurAssistant::new(Raison::Delai, "ChatGPT est momentanément indisponible."),
            _ => ErreurAssistant::erreur("ChatGPT n'a pas pu traiter la demande."),
        },
    }
}

/// Lit le flux d'événements de l'API Responses (`stream: true`) et renvoie le texte produit.
/// Seul `response.completed` vaut succès ; un flux qui s'arrête avant est un échec.
pub fn lire_flux(flux: &str) -> Result<String, ErreurAssistant> {
    let mut texte = String::new();
    let mut termine: Option<Value> = None;
    for ligne in flux.lines() {
        let Some(donnees) = ligne.strip_prefix("data:") else { continue };
        let donnees = donnees.trim();
        if donnees.is_empty() || donnees == "[DONE]" {
            continue;
        }
        let Ok(ev) = serde_json::from_str::<Value>(donnees) else { continue };
        match ev.get("type").and_then(Value::as_str).unwrap_or("") {
            "response.output_text.delta" => {
                if let Some(d) = ev.get("delta").and_then(Value::as_str) {
                    texte.push_str(d);
                }
            }
            "response.completed" => termine = Some(ev),
            "response.failed" => {
                let code = ev.pointer("/response/error/code").and_then(Value::as_str).unwrap_or("");
                return Err(erreur_code(0, code, None));
            }
            "response.incomplete" => {
                return Err(ErreurAssistant::erreur("La réponse de ChatGPT est incomplète."));
            }
            "error" => {
                let code = ev.get("code").and_then(Value::as_str).or_else(|| ev.pointer("/error/code").and_then(Value::as_str)).unwrap_or("");
                return Err(erreur_code(0, code, None));
            }
            _ => {}
        }
    }
    let Some(fin) = termine else {
        return Err(ErreurAssistant::new(Raison::Delai, "La réponse de ChatGPT s'est interrompue."));
    };
    if texte.is_empty() {
        // Repli : le texte final dans `response.output[].content[].text`.
        if let Some(sorties) = fin.pointer("/response/output").and_then(Value::as_array) {
            for s in sorties {
                for c in s.get("content").and_then(Value::as_array).into_iter().flatten() {
                    if c.get("type").and_then(Value::as_str) == Some("output_text") {
                        texte.push_str(c.get("text").and_then(Value::as_str).unwrap_or(""));
                    }
                }
            }
        }
    }
    if texte.trim().is_empty() {
        return Err(ErreurAssistant::erreur("ChatGPT a renvoyé une réponse vide."));
    }
    Ok(texte)
}

/// Lecture du flux au fil de l'eau : on lui donne les octets reçus, il rend les morceaux de texte
/// (`response.output_text.delta`) des lignes complètes. Une ligne coupée entre deux paquets attend
/// le suivant (un caractère accentué peut l'être aussi). Le texte complet reste lu par `lire_flux`.
#[derive(Default)]
pub struct LecteurFlux {
    tampon: Vec<u8>,
}

impl LecteurFlux {
    pub fn pousser(&mut self, octets: &[u8]) -> Vec<String> {
        self.tampon.extend_from_slice(octets);
        let mut morceaux = Vec::new();
        while let Some(fin) = self.tampon.iter().position(|&b| b == b'\n') {
            let ligne: Vec<u8> = self.tampon.drain(..=fin).collect();
            let Ok(ligne) = std::str::from_utf8(&ligne) else { continue };
            let Some(donnees) = ligne.trim_end().strip_prefix("data:") else { continue };
            let Ok(ev) = serde_json::from_str::<Value>(donnees.trim()) else { continue };
            if ev.get("type").and_then(Value::as_str) == Some("response.output_text.delta") {
                if let Some(d) = ev.get("delta").and_then(Value::as_str).filter(|d| !d.is_empty()) {
                    morceaux.push(d.to_owned());
                }
            }
        }
        morceaux
    }
}

/// Le corps de la requête Responses. Seuls des champs acceptés en préversion sont utilisés.
pub fn corps_requete(modele: &str, instructions: &str, message: &str, images: &[String]) -> Value {
    let mut contenu = vec![json!({ "type": "input_text", "text": message })];
    for url in images {
        contenu.push(json!({ "type": "input_image", "image_url": url }));
    }
    json!({
        "model": modele,
        "instructions": instructions,
        "input": [{ "role": "user", "content": contenu }],
        "store": false,
        "stream": true
    })
}

#[derive(Debug, Clone, Serialize, PartialEq)]
pub struct Modele {
    pub slug: String,
    pub nom: String,
}

/// Lit le catalogue de modèles du compte : on garde `visibility == "list"` (page « Models and inference »).
pub fn lire_modeles(v: &Value) -> Vec<Modele> {
    let liste = v.get("models").or_else(|| v.get("data")).and_then(Value::as_array).cloned().unwrap_or_default();
    liste
        .iter()
        .filter(|m| m.get("visibility").and_then(Value::as_str).is_none_or(|x| x == "list"))
        .filter_map(|m| {
            let slug = m.get("slug").or_else(|| m.get("id")).and_then(Value::as_str)?;
            let nom = m.get("display_name").and_then(Value::as_str).unwrap_or(slug);
            Some(Modele { slug: slug.to_owned(), nom: nom.to_owned() })
        })
        .collect()
}

/* ------------------------------------------------------------------ */
/* Opérations réseau                                                   */
/* ------------------------------------------------------------------ */

fn lire_code_erreur(corps: &str) -> String {
    let v: Value = serde_json::from_str(corps).unwrap_or(Value::Null);
    v.get("error")
        .and_then(|e| e.as_str().map(str::to_owned).or_else(|| e.get("code").and_then(Value::as_str).map(str::to_owned)))
        .unwrap_or_default()
}

async fn echanger_code(client: &reqwest::Client, t: &Tentative, client_id: &str, code: &str) -> Result<ReponseJeton, ErreurAssistant> {
    let r = client
        .post(URL_JETON)
        .form(&[
            ("grant_type", "authorization_code"),
            ("client_id", client_id),
            ("code", code),
            ("code_verifier", t.verificateur.as_str()),
            ("redirect_uri", t.redirect_uri.as_str()),
            ("resource", API),
        ])
        .send()
        .await
        .map_err(|e| erreur_reseau(&e))?;
    let statut = r.status();
    let corps = r.text().await.map_err(|e| erreur_reseau(&e))?;
    if !statut.is_success() {
        return Err(ErreurAssistant::erreur(if lire_code_erreur(&corps) == "invalid_grant" {
            "Le code de connexion a expiré. Recommence la connexion."
        } else {
            "OpenAI a refusé la connexion."
        }));
    }
    serde_json::from_str(&corps).map_err(|_| ErreurAssistant::erreur("Réponse de connexion illisible."))
}

/// Rafraîchit les jetons s'ils expirent bientôt. Appelé sous le verrou.
async fn jetons_valides(etat: &EtatChatgptNatif, dossier: &Path) -> Result<(Stockage, Jetons), ErreurAssistant> {
    let mut s = lire_stockage(dossier);
    let Some(j) = s.jetons.clone() else {
        return Err(ErreurAssistant::new(Raison::NonConnecte, "ChatGPT n'est pas connecté."));
    };
    if j.expire_a > maintenant() + MARGE_RAFRAICHISSEMENT {
        return Ok((s, j));
    }
    let Some(rt) = j.refresh_token.clone() else {
        return Err(ErreurAssistant::new(Raison::Reconnexion, "La connexion à ChatGPT a expiré. Reconnecte-la dans les réglages."));
    };
    let r = etat
        .client
        .post(URL_JETON)
        .form(&[("grant_type", "refresh_token"), ("client_id", j.client_id.as_str()), ("refresh_token", rt.as_str()), ("resource", API)])
        .send()
        .await
        .map_err(|e| erreur_reseau(&e))?;
    let statut = r.status();
    let corps = r.text().await.map_err(|e| erreur_reseau(&e))?;
    if !statut.is_success() {
        let code = lire_code_erreur(&corps);
        if rafraichissement_definitivement_refuse(&code) || statut.as_u16() == 401 {
            // Jetons inutilisables : on les efface, l'identifiant client et l'installation restent.
            s.jetons = None;
            ecrire_stockage(dossier, &s)?;
            return Err(ErreurAssistant::new(Raison::Reconnexion, "La connexion à ChatGPT a expiré. Reconnecte-la dans les réglages."));
        }
        // Panne passagère : on garde les jetons.
        return Err(ErreurAssistant::new(Raison::Delai, "ChatGPT est momentanément injoignable."));
    }
    let rep: ReponseJeton = serde_json::from_str(&corps).map_err(|_| ErreurAssistant::erreur("Réponse de connexion illisible."))?;
    let scopes = if rep.scope.is_some() { scopes_accordes(&rep) } else { j.scopes.clone() };
    let nouveaux = Jetons {
        access_token: rep.access_token,
        refresh_token: rep.refresh_token.or(j.refresh_token.clone()),
        id_token: rep.id_token.unwrap_or(j.id_token.clone()),
        token_type: rep.token_type.unwrap_or(j.token_type.clone()),
        expire_a: maintenant() + rep.expires_in.unwrap_or(3600),
        scopes,
        enregistre_a: maintenant(),
        ..j
    };
    s.jetons = Some(nouveaux.clone());
    ecrire_stockage(dossier, &s)?;
    Ok((s, nouveaux))
}

async fn charger_modeles(etat: &EtatChatgptNatif, jeton: &str) -> Result<Vec<Modele>, ErreurAssistant> {
    let r = etat.client.get(format!("{API}/models")).bearer_auth(jeton).send().await.map_err(|e| erreur_reseau(&e))?;
    let statut = r.status().as_u16();
    let corps = r.text().await.map_err(|e| erreur_reseau(&e))?;
    if !(200..300).contains(&statut) {
        return Err(erreur_api(statut, &corps));
    }
    let v: Value = serde_json::from_str(&corps).map_err(|_| ErreurAssistant::erreur("Liste des modèles illisible."))?;
    Ok(lire_modeles(&v))
}

/// Envoie une demande à l'API Responses avec l'abonnement du candidat.
/// `sur_morceau` reçoit le texte au fur et à mesure qu'il arrive (affichage au fil de l'eau).
pub async fn envoyer(etat: &EtatChatgptNatif, dossier: &Path, d: &Demande, mut sur_morceau: impl FnMut(String)) -> Result<String, ErreurAssistant> {
    let (mut s, j) = {
        let _verrou = etat.verrou.lock().await;
        jetons_valides(etat, dossier).await?
    };
    if !scope_usage_accorde(&j.scopes) {
        return Err(ErreurAssistant::new(
            Raison::NonEligible,
            "L'autorisation d'utiliser ton abonnement ChatGPT n'a pas été accordée. Reconnecte ChatGPT et accepte cette autorisation.",
        ));
    }
    let modele = match s.modele.clone() {
        Some(m) => m,
        None => {
            let m = charger_modeles(etat, &j.access_token)
                .await?
                .into_iter()
                .next()
                .ok_or_else(|| ErreurAssistant::new(Raison::NonEligible, "Aucun modèle n'est proposé pour ce compte ChatGPT."))?;
            s.modele = Some(m.slug.clone());
            ecrire_stockage(dossier, &s)?;
            m.slug
        }
    };
    let images = d.images.iter().map(|p| photo_en_url_data(dossier, p)).collect::<Result<Vec<_>, _>>()?;
    let corps = corps_requete(&modele, &d.instructions, &d.message, &images);
    let r = etat
        .client
        .post(format!("{API}/responses"))
        .bearer_auth(&j.access_token)
        .header("Accept", "text/event-stream")
        .json(&corps)
        .send()
        .await
        .map_err(|e| erreur_reseau(&e))?;
    let statut = r.status().as_u16();
    if !(200..300).contains(&statut) {
        let texte = r.text().await.map_err(|e| erreur_reseau(&e))?;
        return Err(erreur_api(statut, &texte));
    }
    let mut r = r;
    let mut lecteur = LecteurFlux::default();
    let mut tout: Vec<u8> = Vec::new();
    while let Some(paquet) = r.chunk().await.map_err(|e| erreur_reseau(&e))? {
        tout.extend_from_slice(&paquet);
        for m in lecteur.pousser(&paquet) {
            sur_morceau(m);
        }
    }
    lire_flux(&String::from_utf8_lossy(&tout))
}

/* ------------------------------------------------------------------ */
/* Commandes                                                           */
/* ------------------------------------------------------------------ */

#[tauri::command]
pub async fn chatgpt_etat(app: AppHandle, etat: State<'_, EtatAssistant>) -> Result<EtatChatgpt, ErreurAssistant> {
    let dossier = dossier_donnees(&app)?;
    Ok(etat_depuis(&lire_stockage(&dossier), etat.chatgpt.en_cours.load(Ordering::SeqCst)))
}

#[tauri::command]
pub fn chatgpt_annuler(etat: State<'_, EtatAssistant>) {
    etat.chatgpt.annulation.store(true, Ordering::SeqCst);
}

/// Connexion complète : navigateur, retour local, échange du code, vérifications, enregistrement.
#[tauri::command]
pub async fn chatgpt_connecter(
    app: AppHandle,
    etat: State<'_, EtatAssistant>,
    reconsentement: Option<bool>,
) -> Result<EtatChatgpt, ErreurAssistant> {
    let natif = &etat.chatgpt;
    if natif.en_cours.swap(true, Ordering::SeqCst) {
        return Err(ErreurAssistant::erreur("Une connexion est déjà en cours dans ton navigateur."));
    }
    natif.annulation.store(false, Ordering::SeqCst);
    let res = connecter(&app, natif, reconsentement.unwrap_or(false)).await;
    natif.en_cours.store(false, Ordering::SeqCst);
    res
}

async fn connecter(app: &AppHandle, natif: &EtatChatgptNatif, reconsentement: bool) -> Result<EtatChatgpt, ErreurAssistant> {
    let dossier = dossier_donnees(app)?;
    let mut s = lire_stockage(&dossier);
    // Identifiant d'installation : créé et enregistré avant la première connexion.
    let hote = match s.ext_agent_host_id.clone() {
        Some(h) => h,
        None => {
            let h = urn_uuid_v4()?;
            s.ext_agent_host_id = Some(h.clone());
            ecrire_stockage(&dossier, &s)?;
            h
        }
    };
    let connu = s.enregistrements.last().cloned();
    let (ecoute, port) = ouvrir_ecoute()?;
    let tentative = Tentative {
        client_id: connu.as_ref().map(|e| e.client_id.clone()).unwrap_or_else(|| CLIENT_DYNAMIQUE.into()),
        premiere: connu.is_none(),
        ext_agent_host_id: hote,
        redirect_uri: format!("http://127.0.0.1:{port}{CHEMIN_RETOUR}"),
        state: jeton_aleatoire(32)?,
        nonce: jeton_aleatoire(32)?,
        verificateur: jeton_aleatoire(48)?,
        id_token_hint: connu.as_ref().and(s.id_token_conserve.clone()),
        login_hint: connu.as_ref().and_then(|e| e.email.clone()),
        reconsentement,
    };
    // L'écoute est ouverte avant d'ouvrir le navigateur.
    app.opener()
        .open_url(url_autorisation(&tentative), None::<&str>)
        .map_err(|_| ErreurAssistant::erreur("Le navigateur n'a pas pu être ouvert."))?;

    let state = tentative.state.clone();
    let annulation = natif.annulation.clone();
    let retour = tauri::async_runtime::spawn_blocking(move || attendre_retour(ecoute, &state, &annulation))
        .await
        .map_err(|_| ErreurAssistant::erreur("Connexion interrompue."))??;

    let (code, client_rendu, _scope) = match retour {
        Retour::Code { code, client_id, scope } => (code, client_id, scope),
        Retour::Refus => return Err(ErreurAssistant::erreur("Tu as refusé la connexion : rien n'a été relié.")),
        Retour::Erreur(_) => return Err(ErreurAssistant::erreur("ChatGPT n'a pas terminé la connexion. Tu peux réessayer.")),
    };
    // Identifiant client : celui délivré au retour ; à la reconnexion il peut manquer, mais pas différer.
    let client_id = match (tentative.premiere, client_rendu) {
        (true, Some(c)) if !c.is_empty() && c != CLIENT_DYNAMIQUE => c,
        (true, _) => return Err(ErreurAssistant::erreur("L'enregistrement de Lemme auprès de ChatGPT n'est pas terminé. Réessaie.")),
        (false, Some(c)) if c != tentative.client_id => return Err(ErreurAssistant::erreur("Réponse de connexion inattendue : rien n'a été relié.")),
        (false, _) => tentative.client_id.clone(),
    };

    let rep = echanger_code(&natif.client, &tentative, &client_id, &code).await?;
    let id_token = rep.id_token.clone().ok_or_else(|| ErreurAssistant::erreur("Réponse de connexion incomplète."))?;
    let identite = verifier_id_token(&id_token, &client_id, &tentative.nonce, maintenant())?;
    if let Some(e) = &connu {
        if !tentative.premiere && e.sujet != identite.sujet {
            // Un autre compte que celui relié à cet identifiant : on ne mélange pas les enregistrements.
            s.enregistrements.retain(|x| x.client_id != e.client_id);
            s.id_token_conserve = None;
            ecrire_stockage(&dossier, &s)?;
            return Err(ErreurAssistant::erreur("Ce n'est pas le compte ChatGPT relié jusqu'ici. Recommence : Lemme créera une nouvelle connexion."));
        }
    }
    let scopes = scopes_accordes(&rep);
    let jetons = Jetons {
        client_id: client_id.clone(),
        sujet: identite.sujet.clone(),
        email: identite.email.clone(),
        id_token: id_token.clone(),
        access_token: rep.access_token,
        refresh_token: rep.refresh_token,
        token_type: rep.token_type.unwrap_or_else(|| "Bearer".into()),
        expire_a: maintenant() + rep.expires_in.unwrap_or(3600),
        scopes,
        enregistre_a: maintenant(),
    };
    s.enregistrements.retain(|x| x.sujet != identite.sujet);
    s.enregistrements.push(Enregistrement { sujet: identite.sujet, email: identite.email, client_id });
    s.id_token_conserve = Some(id_token);
    s.jetons = Some(jetons);
    ecrire_stockage(&dossier, &s)?;
    Ok(etat_depuis(&s, false))
}

#[derive(Serialize)]
pub struct Deconnexion {
    pub revoque: bool,
}

/// Révoque le jeton de rafraîchissement, puis efface les jetons. L'identifiant client et
/// l'identifiant d'installation sont gardés pour une prochaine connexion.
#[tauri::command]
pub async fn chatgpt_deconnecter(app: AppHandle, etat: State<'_, EtatAssistant>) -> Result<Deconnexion, ErreurAssistant> {
    let dossier = dossier_donnees(&app)?;
    let _verrou = etat.chatgpt.verrou.lock().await;
    let mut s = lire_stockage(&dossier);
    let mut revoque = true;
    if let Some(j) = &s.jetons {
        if let Some(rt) = &j.refresh_token {
            revoque = false;
            for essai in 0..3u64 {
                let r = etat
                    .chatgpt
                    .client
                    .post(URL_REVOCATION)
                    .form(&[("token", rt.as_str()), ("token_type_hint", "refresh_token"), ("client_id", j.client_id.as_str())])
                    .send()
                    .await;
                match r {
                    Ok(rep) if rep.status().is_success() => {
                        revoque = true;
                        break;
                    }
                    Ok(rep) if rep.status().is_client_error() => break,
                    _ => tokio::time::sleep(Duration::from_millis(500 * (essai + 1))).await,
                }
            }
        }
    }
    s.jetons = None;
    // Après une déconnexion, on n'envoie plus `id_token_hint`.
    s.id_token_conserve = None;
    ecrire_stockage(&dossier, &s)?;
    Ok(Deconnexion { revoque })
}

#[tauri::command]
pub async fn chatgpt_modeles(app: AppHandle, etat: State<'_, EtatAssistant>) -> Result<Vec<Modele>, ErreurAssistant> {
    let dossier = dossier_donnees(&app)?;
    let (_, j) = {
        let _verrou = etat.chatgpt.verrou.lock().await;
        jetons_valides(&etat.chatgpt, &dossier).await?
    };
    charger_modeles(&etat.chatgpt, &j.access_token).await
}

#[tauri::command]
pub async fn chatgpt_choisir_modele(app: AppHandle, etat: State<'_, EtatAssistant>, slug: String) -> Result<(), ErreurAssistant> {
    let dossier = dossier_donnees(&app)?;
    let _verrou = etat.chatgpt.verrou.lock().await;
    let mut s = lire_stockage(&dossier);
    s.modele = Some(slug).filter(|x| !x.trim().is_empty());
    ecrire_stockage(&dossier, &s)
}

/* ------------------------------------------------------------------ */
/* Tests                                                               */
/* ------------------------------------------------------------------ */

#[cfg(test)]
mod tests {
    use super::*;

    fn tentative(premiere: bool) -> Tentative {
        Tentative {
            client_id: if premiere { CLIENT_DYNAMIQUE.into() } else { "oaiapp_123".into() },
            premiere,
            ext_agent_host_id: "urn:uuid:00000000-0000-4000-8000-000000000000".into(),
            redirect_uri: "http://127.0.0.1:1455/auth/callback".into(),
            state: "etat".into(),
            nonce: "nonce".into(),
            verificateur: "dBjftJeZ4CVP-mJ92K9qpvxjXOVEIxNSPJXMIgvbHE4".into(),
            id_token_hint: if premiere { None } else { Some("ancien.jeton.id".into()) },
            login_hint: if premiere { None } else { Some("a@exemple.fr".into()) },
            reconsentement: false,
        }
    }

    fn jwt(charge: Value) -> String {
        format!("{}.{}.signature", base64_url(b"{\"alg\":\"RS256\"}"), base64_url(charge.to_string().as_bytes()))
    }

    #[test]
    fn defi_pkce_s256() {
        // Valeur attendue calculée indépendamment : base64url(sha256(vérificateur)) avec hashlib (Python).
        assert_eq!(defi_pkce("dBjftJeZ4CVP-mJ92K9qpvxjXOVEIxNSPJXMIgvbHE4"), "SgQlLa9mOXDXKVDR4Byt4S6tCexU1zCa19KAnVdHePg");
    }

    #[test]
    fn url_de_premiere_connexion() {
        let u = url_autorisation(&tentative(true));
        assert!(u.starts_with("https://auth.openai.com/api/accounts/authorize?client_id=dynamic_agent_client&agent_name_hint=Lemme&"));
        let requete = u.split_once('?').unwrap().1;
        let p: Vec<(String, String)> = url::form_urlencoded::parse(requete.as_bytes()).into_owned().collect();
        let val = |k: &str| p.iter().find(|(c, _)| c == k).map(|(_, v)| v.as_str());
        assert_eq!(val("redirect_uri"), Some("http://127.0.0.1:1455/auth/callback"));
        assert_eq!(val("scope"), Some(SCOPES));
        assert!(val("scope").unwrap().contains("chatgpt.tokens.use.direct"));
        assert_eq!(val("resource"), Some("https://api.openai.com/v1"));
        assert_eq!(val("response_type"), Some("code"));
        assert_eq!(val("code_challenge_method"), Some("S256"));
        assert_eq!(val("code_challenge"), Some("SgQlLa9mOXDXKVDR4Byt4S6tCexU1zCa19KAnVdHePg"));
        assert_eq!(val("ext_agent_host_id"), Some("urn:uuid:00000000-0000-4000-8000-000000000000"));
        assert!(val("id_token_hint").is_none());
        assert!(val("prompt").is_none());
        // Le vérificateur ne part jamais dans l'URL.
        assert!(!u.contains("dBjftJeZ4CVP"));
    }

    #[test]
    fn url_de_reconnexion() {
        let mut t = tentative(false);
        t.reconsentement = true;
        let u = url_autorisation(&t);
        assert!(u.contains("client_id=oaiapp_123&"));
        assert!(!u.contains("agent_name_hint"));
        assert!(u.contains("id_token_hint=ancien.jeton.id"));
        assert!(u.contains("login_hint=a%40exemple.fr"));
        assert!(u.contains("prompt=consent"));
    }

    #[test]
    fn retour_du_navigateur() {
        let ok = lire_retour("GET /auth/callback?code=abc&scope=openid+chatgpt.tokens.use.direct&state=etat&client_id=oaiapp_9 HTTP/1.1", "etat");
        assert_eq!(
            ok,
            Some(Retour::Code { code: "abc".into(), client_id: Some("oaiapp_9".into()), scope: Some("openid chatgpt.tokens.use.direct".into()) })
        );
        assert_eq!(lire_retour("GET /auth/callback?error=access_denied&state=etat HTTP/1.1", "etat"), Some(Retour::Refus));
        // Mauvais état, autre chemin, autre méthode : on ignore et on continue d'attendre.
        assert_eq!(lire_retour("GET /auth/callback?code=abc&state=pirate HTTP/1.1", "etat"), None);
        assert_eq!(lire_retour("GET /favicon.ico HTTP/1.1", "etat"), None);
        assert_eq!(lire_retour("POST /auth/callback?code=abc&state=etat HTTP/1.1", "etat"), None);
        assert_eq!(lire_retour("GET /auth/callback?state=etat HTTP/1.1", "etat"), Some(Retour::Erreur("code absent".into())));
    }

    #[test]
    fn retour_par_l_ecoute_locale() {
        let l = TcpListener::bind(("127.0.0.1", 0)).unwrap();
        let port = l.local_addr().unwrap().port();
        l.set_nonblocking(true).unwrap();
        let client = std::thread::spawn(move || {
            let mut a = TcpStream::connect(("127.0.0.1", port)).unwrap();
            a.write_all(b"GET /favicon.ico HTTP/1.1\r\nHost: x\r\n\r\n").unwrap();
            let mut b = TcpStream::connect(("127.0.0.1", port)).unwrap();
            b.write_all(b"GET /auth/callback?code=c1&state=s&client_id=oaiapp_1 HTTP/1.1\r\nHost: x\r\n\r\n").unwrap();
            let mut rep = String::new();
            b.read_to_string(&mut rep).unwrap();
            rep
        });
        let r = attendre_retour(l, "s", &AtomicBool::new(false)).unwrap();
        assert_eq!(r, Retour::Code { code: "c1".into(), client_id: Some("oaiapp_1".into()), scope: None });
        assert!(client.join().unwrap().contains("Tu peux fermer cet onglet"));
    }

    #[test]
    fn annulation_de_l_attente() {
        let l = TcpListener::bind(("127.0.0.1", 0)).unwrap();
        l.set_nonblocking(true).unwrap();
        assert!(attendre_retour(l, "s", &AtomicBool::new(true)).is_err());
    }

    #[test]
    fn verification_du_jeton_d_identite() {
        let t = jwt(json!({"iss": EMETTEUR, "aud": "oaiapp_1", "exp": 2000, "nonce": "n", "sub": "u-1", "email": "a@b.fr"}));
        assert_eq!(verifier_id_token(&t, "oaiapp_1", "n", 1000).unwrap(), Identite { sujet: "u-1".into(), email: Some("a@b.fr".into()) });
        assert!(verifier_id_token(&t, "oaiapp_2", "n", 1000).is_err());
        assert!(verifier_id_token(&t, "oaiapp_1", "autre", 1000).is_err());
        assert!(verifier_id_token(&t, "oaiapp_1", "n", 5000).is_err());
        let mauvais = jwt(json!({"iss": "https://ailleurs", "aud": ["oaiapp_1"], "exp": 2000, "nonce": "n", "sub": "u"}));
        assert!(verifier_id_token(&mauvais, "oaiapp_1", "n", 1000).is_err());
        let tableau = jwt(json!({"iss": EMETTEUR, "aud": ["x", "oaiapp_1"], "exp": 2000, "nonce": "n", "sub": "u"}));
        assert!(verifier_id_token(&tableau, "oaiapp_1", "n", 1000).is_ok());
        assert!(verifier_id_token("pas-un-jwt", "oaiapp_1", "n", 1000).is_err());
    }

    #[test]
    fn scopes_accordes_et_usage() {
        let avec = ReponseJeton {
            access_token: "x".into(),
            refresh_token: None,
            id_token: None,
            token_type: None,
            expires_in: None,
            scope: Some("openid email chatgpt.tokens.use.direct".into()),
        };
        assert!(scope_usage_accorde(&scopes_accordes(&avec)));
        let par_jeton = ReponseJeton { access_token: jwt(json!({"scope": "openid email"})), scope: None, ..avec };
        assert!(!scope_usage_accorde(&scopes_accordes(&par_jeton)));
    }

    #[test]
    fn erreurs_de_l_api() {
        let q = erreur_api(429, r#"{"error":{"code":"subscription_sharing_usage_limit_exceeded","message":"m"}}"#);
        assert_eq!(q.raison, Raison::Quota);
        assert_eq!(erreur_api(403, r#"{"error":{"code":"subscription_sharing_user_not_eligible"}}"#).raison, Raison::NonEligible);
        assert_eq!(erreur_api(401, r#"{"detail":"no"}"#).raison, Raison::Reconnexion);
        assert_eq!(erreur_api(503, "pas du json").raison, Raison::Delai);
        assert!(erreur_api(400, r#"{"error":{"code":"subscription_sharing_unsupported_capability","param":"temperature"}}"#).message.contains("temperature"));
        assert!(rafraichissement_definitivement_refuse("refresh_token_reused"));
        assert!(!rafraichissement_definitivement_refuse("server_error"));
    }

    #[test]
    fn lecture_du_flux() {
        let flux = "event: response.created\ndata: {\"type\":\"response.created\"}\n\n\
data: {\"type\":\"response.output_text.delta\",\"delta\":\"{\\\"indice\\\": \"}\n\n\
data: {\"type\":\"response.output_text.delta\",\"delta\":\"\\\"Pense à x^3.\\\"}\"}\n\n\
data: {\"type\":\"response.completed\",\"response\":{}}\n\n";
        assert_eq!(lire_flux(flux).unwrap(), "{\"indice\": \"Pense à x^3.\"}");
        let echec = "data: {\"type\":\"response.failed\",\"response\":{\"error\":{\"code\":\"subscription_sharing_usage_limit_exceeded\"}}}\n";
        assert_eq!(lire_flux(echec).unwrap_err().raison, Raison::Quota);
        let coupe = "data: {\"type\":\"response.output_text.delta\",\"delta\":\"a\"}\n";
        assert_eq!(lire_flux(coupe).unwrap_err().raison, Raison::Delai);
        let final_seul = "data: {\"type\":\"response.completed\",\"response\":{\"output\":[{\"content\":[{\"type\":\"output_text\",\"text\":\"ok\"}]}]}}\n";
        assert_eq!(lire_flux(final_seul).unwrap(), "ok");
        assert!(lire_flux("data: {\"type\":\"response.incomplete\"}\n").is_err());
    }

    #[test]
    fn lecture_du_flux_au_fil_de_l_eau() {
        let mut l = LecteurFlux::default();
        // Une ligne coupée au milieu d'un caractère accentué.
        let ligne = "data: {\"type\":\"response.output_text.delta\",\"delta\":\"Dérivée\"}\n\n".as_bytes();
        let coupure = ligne.iter().position(|&b| b == 0xC3).unwrap() + 1;
        assert!(l.pousser(&ligne[..coupure]).is_empty());
        assert_eq!(l.pousser(&ligne[coupure..]), vec!["Dérivée".to_owned()]);
        let suite = b"event: x\ndata: {\"type\":\"response.created\"}\n\ndata: {\"type\":\"response.output_text.delta\",\"delta\":\" nulle\"}\r\n";
        assert_eq!(l.pousser(suite), vec![" nulle".to_owned()]);
        assert!(l.pousser(b"data: [DONE]\n").is_empty());
    }

    #[test]
    fn corps_de_requete_conforme() {
        let c = corps_requete("m", "consignes", "message", &["data:image/png;base64,AA".into()]);
        assert_eq!(c["store"], json!(false));
        assert_eq!(c["stream"], json!(true));
        assert_eq!(c["instructions"], json!("consignes"));
        assert_eq!(c["input"][0]["role"], json!("user"));
        assert_eq!(c["input"][0]["content"][1]["type"], json!("input_image"));
        // Champs refusés en préversion : jamais envoyés.
        for interdit in ["temperature", "max_output_tokens", "metadata", "previous_response_id", "user", "top_p"] {
            assert!(c.get(interdit).is_none(), "{interdit}");
        }
    }

    #[test]
    fn catalogue_de_modeles() {
        let v = json!({"models": [
            {"slug": "gpt-a", "display_name": "GPT A", "visibility": "list"},
            {"slug": "gpt-cache", "visibility": "hide"},
            {"slug": "gpt-b"}
        ]});
        assert_eq!(lire_modeles(&v), vec![Modele { slug: "gpt-a".into(), nom: "GPT A".into() }, Modele { slug: "gpt-b".into(), nom: "gpt-b".into() }]);
        assert!(lire_modeles(&json!({})).is_empty());
    }

    #[test]
    fn stockage_et_etat() {
        let dossier = std::env::temp_dir().join(format!("lemme-test-{}", jeton_aleatoire(6).unwrap()));
        assert!(!etat_depuis(&lire_stockage(&dossier), false).connecte);
        let s = Stockage {
            ext_agent_host_id: Some("urn:uuid:x".into()),
            jetons: Some(Jetons {
                client_id: "oaiapp_1".into(),
                sujet: "u".into(),
                email: Some("a@b.fr".into()),
                id_token: "i".into(),
                access_token: "secret-acces".into(),
                refresh_token: Some("secret-rafraichissement".into()),
                token_type: "Bearer".into(),
                expire_a: 10,
                scopes: vec![SCOPE_USAGE.into()],
                enregistre_a: 1,
            }),
            ..Default::default()
        };
        ecrire_stockage(&dossier, &s).unwrap();
        let e = etat_depuis(&lire_stockage(&dossier), false);
        assert!(e.connecte && e.usage_plan);
        assert_eq!(e.compte.as_deref(), Some("a@b.fr"));
        // L'état renvoyé à l'interface et le débogage ne contiennent aucun jeton.
        let texte = serde_json::to_string(&e).unwrap() + &format!("{:?}", s.jetons);
        assert!(!texte.contains("secret"));
        let _ = std::fs::remove_dir_all(dossier);
    }
}
