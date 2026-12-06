/**
 * Sauvegardes sur disque (app de bureau) : copies automatiques datées, dossier externe choisi par le
 * candidat, sauvegarde complète `.lemme` (données, photos, documents, enregistrements).
 * Le travail sur les fichiers est fait côté natif (`src-tauri/src/sauvegarde.rs`).
 * Dans le navigateur (développement), seules les sauvegardes `.json` par téléchargement existent.
 */
import { ecartJours } from '$lib/outils/dates';
import type { Jour, ReglagesSauvegarde } from '$lib/types';
import { dansTauri } from './depot';

/** Intervalle entre deux copies automatiques quand l'app reste ouverte. */
export const INTERVALLE_COPIE_MS = 20 * 60 * 1000;
/** Au-delà, sans dossier externe, on rappelle de mettre une sauvegarde à l'abri. */
export const JOURS_AVANT_RAPPEL = 14;

export interface IssueCopie {
  externe?: boolean | null;
  erreurExterne?: string | null;
}

export interface CopieDisponible {
  jour: Jour;
  octets: number;
}

async function invoquer<T>(commande: string, args: Record<string, unknown>): Promise<T> {
  const { invoke } = await import('@tauri-apps/api/core');
  return invoke<T>(commande, args);
}

/** Écrit (ou réécrit) la copie du jour ; `null` hors de l'app de bureau. */
export async function ecrireCopieDuJour(jour: Jour, donnees: string, dossierExterne?: string): Promise<IssueCopie | null> {
  if (!dansTauri()) return null;
  return invoquer<IssueCopie>('sauvegarde_copie_du_jour', { jour, donnees, dossierExterne: dossierExterne ?? null });
}

export async function listerCopies(): Promise<CopieDisponible[]> {
  if (!dansTauri()) return [];
  return invoquer<CopieDisponible[]>('sauvegarde_lister', {});
}

export async function lireCopie(jour: Jour): Promise<string> {
  return invoquer<string>('sauvegarde_lire_copie', { jour });
}

/** Fait choisir un dossier pour les copies hors de l'ordinateur ; `null` si la personne annule. */
export async function choisirDossierExterne(): Promise<string | null> {
  if (!dansTauri()) return null;
  const { open } = await import('@tauri-apps/plugin-dialog');
  const choix = await open({ directory: true, multiple: false, title: 'Dossier où Lemme dépose ses copies' });
  return typeof choix === 'string' ? choix : null;
}

/** Propose un emplacement et y écrit la sauvegarde complète. Renvoie `false` si la personne a annulé. */
export async function enregistrerSauvegardeComplete(nom: string, donnees: string): Promise<boolean> {
  const { save } = await import('@tauri-apps/plugin-dialog');
  const chemin = await save({ defaultPath: nom, filters: [{ name: 'Sauvegarde Lemme', extensions: ['lemme'] }], title: 'Enregistrer une sauvegarde' });
  if (!chemin) return false;
  await invoquer('sauvegarde_exporter_complete', { chemin, donnees });
  return true;
}

/** Une sauvegarde choisie, prête à être restaurée après confirmation. */
export interface SauvegardeChoisie {
  texte: string;
  /** Fichier `.lemme` ou `.json` sur disque (app de bureau), pour remettre ensuite les fichiers en place. */
  chemin?: string;
}

/** Fait choisir une sauvegarde (`.lemme` ou ancien `.json`) et la lit ; `null` si la personne annule. */
export async function ouvrirSauvegarde(): Promise<SauvegardeChoisie | null> {
  if (dansTauri()) {
    const { open } = await import('@tauri-apps/plugin-dialog');
    const chemin = await open({
      multiple: false,
      directory: false,
      filters: [{ name: 'Sauvegarde Lemme', extensions: ['lemme', 'json'] }],
      title: 'Ouvrir une sauvegarde'
    });
    if (typeof chemin !== 'string') return null;
    return { texte: await invoquer<string>('sauvegarde_lire_fichier', { chemin }), chemin };
  }
  return new Promise((resolve) => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'application/json,.json';
    input.onchange = async () => resolve(input.files?.[0] ? { texte: await input.files[0].text() } : null);
    input.oncancel = () => resolve(null);
    input.click();
  });
}

/** Remet en place photos, documents et enregistrements d'une sauvegarde `.lemme` (sans effet pour un `.json`). */
export async function restaurerFichiers(chemin: string | undefined): Promise<number> {
  if (!chemin || !dansTauri()) return 0;
  return invoquer<number>('sauvegarde_restaurer_fichiers', { chemin });
}

/**
 * Faut-il rappeler de mettre une sauvegarde à l'abri ? Oui si aucun dossier externe n'est choisi,
 * que le candidat a commencé à travailler et que la dernière sauvegarde hors de l'app date de plus de 14 jours.
 * `debut` : premier jour de travail enregistré.
 */
export function rappelSauvegarde(r: ReglagesSauvegarde | undefined, aujourdhui: Jour, debut: Jour | undefined): boolean {
  if (r?.dossierExterne || !debut) return false;
  const reference = r?.derniereHorsOrdinateur?.slice(0, 10) ?? debut;
  return ecartJours(reference, aujourdhui) >= JOURS_AVANT_RAPPEL;
}

/** Nom lisible d'un dossier choisi : son dernier élément (le chemin complet reste en infobulle). */
export function nomDossier(chemin: string): string {
  const morceaux = chemin.split(/[\\/]/).filter(Boolean);
  return morceaux.at(-1) ?? chemin;
}
