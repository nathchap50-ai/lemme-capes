// Sauvegardes des données du candidat.
//
// - Copies automatiques : l'interface transmet l'export JSON de la base ; Lemme l'écrit dans
//   `<données>/sauvegardes/lemme-AAAA-MM-JJ.json` (une par jour, réécrite dans la journée) et garde
//   les 7 derniers jours, puis une copie par semaine sur les 4 semaines précédentes.
// - Dossier externe (iCloud Drive, OneDrive, Google Drive…) choisi par le candidat : mêmes copies dans
//   `<dossier>/Lemme/`, plus les photos, documents et enregistrements, copiés une seule fois chacun.
// - Sauvegarde complète : un fichier `.lemme` (archive zip) qui contient `donnees.json` et ces fichiers.
// Rien ne part ailleurs que dans les dossiers choisis par le candidat.

use std::collections::HashSet;
use std::fs;
use std::io::{Read, Write};
use std::path::{Component, Path, PathBuf};

use serde::Serialize;
use tauri::{AppHandle, Manager};

/// Dossiers de fichiers du candidat, dans le dossier de données de l'app.
const DOSSIERS_FICHIERS: [&str; 3] = ["photos", "documents", "oral"];
const DOSSIER_COPIES: &str = "sauvegardes";
const SOUS_DOSSIER_EXTERNE: &str = "Lemme";
const JOURS_GARDES: usize = 7;
const SEMAINES_GARDEES: usize = 4;

fn dossier_donnees(app: &AppHandle) -> Result<PathBuf, String> {
    app.path()
        .app_local_data_dir()
        .map_err(|_| "Le dossier de données de Lemme est introuvable.".to_string())
}

fn message(contexte: &str, e: impl std::fmt::Display) -> String {
    format!("{contexte} ({e})")
}

/* ------------------------------------------------------------------ */
/* Dates et rotation                                                   */
/* ------------------------------------------------------------------ */

/// Jours depuis le 1er janvier 1970 pour une date `AAAA-MM-JJ` (algorithme de H. Hinnant).
fn jours_depuis_epoque(jour: &str) -> Option<i64> {
    let mut morceaux = jour.split('-');
    let a: i64 = morceaux.next()?.parse().ok()?;
    let m: i64 = morceaux.next()?.parse().ok()?;
    let j: i64 = morceaux.next()?.parse().ok()?;
    if !(1..=12).contains(&m) || !(1..=31).contains(&j) || morceaux.next().is_some() {
        return None;
    }
    let a = if m <= 2 { a - 1 } else { a };
    let ere = a.div_euclid(400);
    let ae = a - ere * 400;
    let mp = (m + 9) % 12;
    let ja = (153 * mp + 2) / 5 + j - 1;
    let je = ae * 365 + ae / 4 - ae / 100 + ja;
    Some(ere * 146_097 + je - 719_468)
}

/// Numéro de semaine (du lundi au dimanche) ; le 5 janvier 1970 était un lundi.
fn semaine(jour: &str) -> Option<i64> {
    jours_depuis_epoque(jour).map(|d| (d - 4).div_euclid(7))
}

fn jour_du_nom(nom: &str) -> Option<&str> {
    let j = nom.strip_prefix("lemme-")?.strip_suffix(".json")?;
    jours_depuis_epoque(j).map(|_| j)
}

/// Les copies à garder : les `JOURS_GARDES` plus récentes, puis la plus récente de chacune des
/// `SEMAINES_GARDEES` semaines précédentes.
pub fn copies_a_garder(jours: &[String]) -> HashSet<String> {
    let mut tries: Vec<&String> = jours.iter().filter(|j| jours_depuis_epoque(j).is_some()).collect();
    tries.sort_by(|a, b| b.cmp(a));
    tries.dedup();
    let mut garder: HashSet<String> = tries.iter().take(JOURS_GARDES).map(|j| j.to_string()).collect();
    let mut semaines_vues: HashSet<i64> = garder.iter().filter_map(|j| semaine(j)).collect();
    let mut semaines_ajoutees = 0;
    for j in tries.iter().skip(JOURS_GARDES) {
        if semaines_ajoutees >= SEMAINES_GARDEES {
            break;
        }
        if let Some(s) = semaine(j) {
            if semaines_vues.insert(s) {
                garder.insert(j.to_string());
                semaines_ajoutees += 1;
            }
        }
    }
    garder
}

/* ------------------------------------------------------------------ */
/* Écriture des copies                                                 */
/* ------------------------------------------------------------------ */

/// Écrit d'abord dans un fichier temporaire puis renomme : une copie n'est jamais à moitié écrite.
fn ecrire_atomique(chemin: &Path, contenu: &[u8]) -> std::io::Result<()> {
    let tmp = chemin.with_extension("tmp");
    {
        let mut f = fs::File::create(&tmp)?;
        f.write_all(contenu)?;
        f.sync_all()?;
    }
    fs::rename(&tmp, chemin)
}

fn ecrire_copie_datee(dossier: &Path, jour: &str, donnees: &str) -> Result<(), String> {
    fs::create_dir_all(dossier).map_err(|e| message("Le dossier des copies n'a pas pu être créé", e))?;
    ecrire_atomique(&dossier.join(format!("lemme-{jour}.json")), donnees.as_bytes())
        .map_err(|e| message("La copie n'a pas pu être écrite", e))?;
    // Rotation : on retire les copies qui ne sont plus à garder.
    let presents: Vec<String> = fs::read_dir(dossier)
        .map_err(|e| message("Le dossier des copies est illisible", e))?
        .filter_map(|e| e.ok())
        .filter_map(|e| e.file_name().to_str().and_then(jour_du_nom).map(String::from))
        .collect();
    let garder = copies_a_garder(&presents);
    for j in presents.iter().filter(|j| !garder.contains(*j)) {
        let _ = fs::remove_file(dossier.join(format!("lemme-{j}.json")));
    }
    Ok(())
}

/// Copie les fichiers du candidat qui manquent (ou ont changé de taille) dans `cible`.
fn copier_fichiers(source: &Path, cible: &Path) -> Result<u32, String> {
    let mut copies = 0;
    for nom in DOSSIERS_FICHIERS {
        let de = source.join(nom);
        if !de.is_dir() {
            continue;
        }
        let vers = cible.join(nom);
        fs::create_dir_all(&vers).map_err(|e| message("Le dossier de sauvegarde n'accepte pas l'écriture", e))?;
        for entree in fs::read_dir(&de).map_err(|e| message("Lecture impossible", e))?.flatten() {
            let chemin = entree.path();
            if !chemin.is_file() {
                continue;
            }
            let dest = vers.join(entree.file_name());
            let taille = entree.metadata().map(|m| m.len()).unwrap_or(0);
            let a_jour = fs::metadata(&dest).map(|m| m.len() == taille).unwrap_or(false);
            if !a_jour {
                fs::copy(&chemin, &dest).map_err(|e| message("Un fichier n'a pas pu être copié", e))?;
                copies += 1;
            }
        }
    }
    Ok(copies)
}

#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
pub struct IssueCopie {
    /// La copie dans le dossier externe a réussi (absent si aucun dossier n'est choisi).
    externe: Option<bool>,
    /// Message lisible si le dossier externe n'a pas pu être utilisé.
    erreur_externe: Option<String>,
}

/// Copie automatique du jour : dans le dossier de l'app, et dans le dossier externe s'il est choisi.
#[tauri::command]
pub async fn sauvegarde_copie_du_jour(
    app: AppHandle,
    jour: String,
    donnees: String,
    dossier_externe: Option<String>,
) -> Result<IssueCopie, String> {
    if jours_depuis_epoque(&jour).is_none() {
        return Err("Date de copie invalide.".into());
    }
    let base = dossier_donnees(&app)?;
    ecrire_copie_datee(&base.join(DOSSIER_COPIES), &jour, &donnees)?;
    let Some(externe) = dossier_externe.filter(|d| !d.is_empty()) else {
        return Ok(IssueCopie { externe: None, erreur_externe: None });
    };
    let racine = PathBuf::from(externe);
    if !racine.is_dir() {
        return Ok(IssueCopie {
            externe: Some(false),
            erreur_externe: Some("Le dossier choisi est introuvable (disque débranché, dossier déplacé ?).".into()),
        });
    }
    let cible = racine.join(SOUS_DOSSIER_EXTERNE);
    let res = ecrire_copie_datee(&cible.join(DOSSIER_COPIES), &jour, &donnees).and_then(|_| copier_fichiers(&base, &cible));
    Ok(match res {
        Ok(_) => IssueCopie { externe: Some(true), erreur_externe: None },
        Err(e) => IssueCopie { externe: Some(false), erreur_externe: Some(e) },
    })
}

#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
pub struct CopieDisponible {
    jour: String,
    octets: u64,
}

/// Les copies automatiques présentes dans le dossier de l'app, de la plus récente à la plus ancienne.
#[tauri::command]
pub async fn sauvegarde_lister(app: AppHandle) -> Result<Vec<CopieDisponible>, String> {
    let dossier = dossier_donnees(&app)?.join(DOSSIER_COPIES);
    let Ok(lecture) = fs::read_dir(&dossier) else { return Ok(vec![]) };
    let mut res: Vec<CopieDisponible> = lecture
        .flatten()
        .filter_map(|e| {
            let nom = e.file_name();
            let jour = jour_du_nom(nom.to_str()?)?.to_string();
            Some(CopieDisponible { jour, octets: e.metadata().map(|m| m.len()).unwrap_or(0) })
        })
        .collect();
    res.sort_by(|a, b| b.jour.cmp(&a.jour));
    Ok(res)
}

/// Le contenu d'une copie automatique (texte JSON), pour la restaurer.
#[tauri::command]
pub async fn sauvegarde_lire_copie(app: AppHandle, jour: String) -> Result<String, String> {
    if jours_depuis_epoque(&jour).is_none() {
        return Err("Date de copie invalide.".into());
    }
    fs::read_to_string(dossier_donnees(&app)?.join(DOSSIER_COPIES).join(format!("lemme-{jour}.json")))
        .map_err(|e| message("Cette copie est illisible", e))
}

/* ------------------------------------------------------------------ */
/* Sauvegarde complète (.lemme)                                        */
/* ------------------------------------------------------------------ */

/// Écrit une sauvegarde complète : `donnees.json` et les dossiers de fichiers du candidat.
#[tauri::command]
pub async fn sauvegarde_exporter_complete(app: AppHandle, chemin: String, donnees: String) -> Result<(), String> {
    let base = dossier_donnees(&app)?;
    let cible = PathBuf::from(&chemin);
    let tmp = cible.with_extension("lemme-tmp");
    let ecrire = || -> Result<(), String> {
        let f = fs::File::create(&tmp).map_err(|e| message("Le fichier n'a pas pu être créé", e))?;
        let mut zip = zip::ZipWriter::new(f);
        let compresse = zip::write::SimpleFileOptions::default().compression_method(zip::CompressionMethod::Deflated);
        // Les images et sons sont déjà compressés : on les range tels quels.
        let range = zip::write::SimpleFileOptions::default().compression_method(zip::CompressionMethod::Stored);
        zip.start_file("donnees.json", compresse).map_err(|e| message("Écriture impossible", e))?;
        zip.write_all(donnees.as_bytes()).map_err(|e| message("Écriture impossible", e))?;
        for nom in DOSSIERS_FICHIERS {
            let Ok(lecture) = fs::read_dir(base.join(nom)) else { continue };
            for entree in lecture.flatten() {
                let p = entree.path();
                let Some(fichier) = p.file_name().and_then(|n| n.to_str()) else { continue };
                if !p.is_file() {
                    continue;
                }
                let options = if nom == "documents" { compresse } else { range };
                zip.start_file(format!("{nom}/{fichier}"), options).map_err(|e| message("Écriture impossible", e))?;
                let mut source = fs::File::open(&p).map_err(|e| message("Un fichier est illisible", e))?;
                std::io::copy(&mut source, &mut zip).map_err(|e| message("Écriture impossible", e))?;
            }
        }
        zip.finish().map_err(|e| message("Écriture impossible", e))?;
        Ok(())
    };
    match ecrire() {
        Ok(()) => fs::rename(&tmp, &cible).map_err(|e| message("Le fichier n'a pas pu être enregistré", e)),
        Err(e) => {
            let _ = fs::remove_file(&tmp);
            Err(e)
        }
    }
}

/// Chemin sûr d'un fichier d'archive : `photos/…`, `documents/…` ou `oral/…`, sans remontée de dossier.
fn chemin_archive_sur(nom: &str) -> Option<PathBuf> {
    let p = Path::new(nom);
    let mut morceaux = p.components();
    let Some(Component::Normal(dossier)) = morceaux.next() else { return None };
    if !DOSSIERS_FICHIERS.iter().any(|d| dossier == *d) {
        return None;
    }
    let reste: Vec<_> = morceaux.collect();
    if reste.len() != 1 || !matches!(reste[0], Component::Normal(_)) {
        return None;
    }
    Some(p.to_path_buf())
}

/// Lit une sauvegarde : un fichier `.lemme` (ses fichiers sont remis dans le dossier de l'app et son
/// `donnees.json` est renvoyé) ou un ancien fichier `.json` (renvoyé tel quel).
/// Les données elles-mêmes sont vérifiées et importées côté interface, après confirmation.
#[tauri::command]
pub async fn sauvegarde_lire_fichier(chemin: String) -> Result<String, String> {
    let mut f = fs::File::open(&chemin).map_err(|e| message("Le fichier est illisible", e))?;
    let mut entete = [0u8; 2];
    let lu = f.read(&mut entete).map_err(|e| message("Le fichier est illisible", e))?;
    if lu < 2 || &entete != b"PK" {
        return fs::read_to_string(&chemin).map_err(|_| "Ce fichier n'est pas une sauvegarde de Lemme.".into());
    }
    let f = fs::File::open(&chemin).map_err(|e| message("Le fichier est illisible", e))?;
    let mut zip = zip::ZipArchive::new(f).map_err(|_| "Ce fichier n'est pas une sauvegarde de Lemme : l'archive est abîmée.".to_string())?;
    let mut donnees = String::new();
    zip.by_name("donnees.json")
        .map_err(|_| "Ce fichier n'est pas une sauvegarde de Lemme.".to_string())?
        .read_to_string(&mut donnees)
        .map_err(|_| "La sauvegarde est abîmée.".to_string())?;
    Ok(donnees)
}

/// Remet en place les fichiers (photos, documents, enregistrements) d'une sauvegarde `.lemme`,
/// une fois la restauration confirmée. Sans effet pour un fichier `.json`.
#[tauri::command]
pub async fn sauvegarde_restaurer_fichiers(app: AppHandle, chemin: String) -> Result<u32, String> {
    let base = dossier_donnees(&app)?;
    let Ok(f) = fs::File::open(&chemin) else { return Ok(0) };
    let Ok(mut zip) = zip::ZipArchive::new(f) else { return Ok(0) };
    let mut remis = 0;
    for i in 0..zip.len() {
        let mut entree = zip.by_index(i).map_err(|_| "La sauvegarde est abîmée.".to_string())?;
        if !entree.is_file() {
            continue;
        }
        let Some(relatif) = chemin_archive_sur(entree.name()) else { continue };
        let dest = base.join(relatif);
        if let Some(parent) = dest.parent() {
            fs::create_dir_all(parent).map_err(|e| message("Le dossier de Lemme n'accepte pas l'écriture", e))?;
        }
        let mut sortie = fs::File::create(&dest).map_err(|e| message("Un fichier n'a pas pu être remis en place", e))?;
        std::io::copy(&mut entree, &mut sortie).map_err(|e| message("Un fichier n'a pas pu être remis en place", e))?;
        remis += 1;
    }
    Ok(remis)
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn compte_les_jours_et_les_semaines() {
        assert_eq!(jours_depuis_epoque("1970-01-01"), Some(0));
        assert_eq!(jours_depuis_epoque("2027-03-16"), Some(20_893));
        assert_eq!(jours_depuis_epoque("2027-13-01"), None);
        // Lundi 4 et dimanche 10 janvier 2027 : même semaine ; lundi 11 : la suivante.
        assert_eq!(semaine("2027-01-04"), semaine("2027-01-10"));
        assert_eq!(semaine("2027-01-11"), semaine("2027-01-10").map(|s| s + 1));
    }

    #[test]
    fn garde_sept_jours_puis_une_copie_par_semaine() {
        let jours: Vec<String> = (1..=31).map(|j| format!("2027-01-{j:02}")).collect();
        let garder = copies_a_garder(&jours);
        for j in 25..=31 {
            assert!(garder.contains(&format!("2027-01-{j:02}")));
        }
        // Semaine du 18 au 24 (déjà représentée ? non : 25 est un lundi) → le 24 ; puis le 17, le 10, le 3.
        for j in ["2027-01-24", "2027-01-17", "2027-01-10", "2027-01-03"] {
            assert!(garder.contains(j), "{j} devrait être gardé");
        }
        assert_eq!(garder.len(), 11);
        assert!(!garder.contains("2027-01-23"));
    }

    #[test]
    fn ignore_les_fichiers_etrangers() {
        assert_eq!(jour_du_nom("lemme-2027-01-10.json"), Some("2027-01-10"));
        assert_eq!(jour_du_nom("lemme-2027-01-10.tmp"), None);
        assert_eq!(jour_du_nom("notes.json"), None);
    }

    #[test]
    fn refuse_les_chemins_d_archive_dangereux() {
        assert!(chemin_archive_sur("photos/p-1.jpg").is_some());
        assert!(chemin_archive_sur("oral/o-1.webm").is_some());
        assert!(chemin_archive_sur("../photos/p.jpg").is_none());
        assert!(chemin_archive_sur("photos/../../x").is_none());
        assert!(chemin_archive_sur("/etc/passwd").is_none());
        assert!(chemin_archive_sur("donnees.json").is_none());
        assert!(chemin_archive_sur("photos/sous/p.jpg").is_none());
    }
}
