/**
 * Logique pure du sujet en conditions réelles et des minuteurs (sujets, oral).
 * Un minuteur garde les secondes accumulées et l'instant de sa dernière reprise :
 * le temps écoulé se recalcule à tout moment, sans compter tick par tick.
 */
import type { Annale, BilanExercice, Geste, Jour, ProfilEpreuves, Resultat, SujetChrono } from '$lib/types';
import { identifiant } from '$lib/outils/id';

export interface EtatMinuteur {
  /** Secondes accumulées jusqu'au dernier arrêt. */
  secondes: number;
  /** Instant ISO de la dernière reprise ; absent quand le minuteur est arrêté. */
  reprisLe?: string;
}

const ms = (iso: string) => new Date(iso).getTime();

/** Secondes écoulées (entières) à l'instant `maintenant` (ms). */
export function ecoule(m: EtatMinuteur, maintenant: number): number {
  const enCours = m.reprisLe ? Math.max(0, maintenant - ms(m.reprisLe)) / 1000 : 0;
  return Math.floor(m.secondes + enCours);
}

export function enMarche(m: EtatMinuteur): boolean {
  return !!m.reprisLe;
}

export function demarrer<T extends EtatMinuteur>(m: T, maintenant: number): T {
  if (m.reprisLe) return m;
  return { ...m, reprisLe: new Date(maintenant).toISOString() };
}

export function arreter<T extends EtatMinuteur>(m: T, maintenant: number): T {
  if (!m.reprisLe) return m;
  const { reprisLe: _, ...reste } = m;
  return { ...reste, secondes: ecoule(m, maintenant) } as T;
}

/** Secondes restantes (jamais négatives). */
export function restant(m: EtatMinuteur, dureeSecondes: number, maintenant: number): number {
  return Math.max(0, dureeSecondes - ecoule(m, maintenant));
}

/** « 4:59:12 » au-delà d'une heure, « 19:58 » sinon. */
export function formatHorloge(secondes: number): string {
  const s = Math.max(0, Math.round(secondes));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const r = s % 60;
  const deux = (n: number) => String(n).padStart(2, '0');
  return h ? `${h}:${deux(m)}:${deux(r)}` : `${deux(m)}:${deux(r)}`;
}

/** « 4 h 12 », « 35 min », « 5 h », « moins d’une minute ». */
export function formatDuree(secondes: number): string {
  const min = Math.floor(Math.max(0, secondes) / 60);
  if (min < 1) return "moins d'une minute";
  const h = Math.floor(min / 60);
  const m = min % 60;
  if (!h) return `${m} min`;
  return m ? `${h} h ${String(m).padStart(2, '0')}` : `${h} h`;
}

/** Lecture d'une durée pour un lecteur d'écran : « 4 heures 12 minutes ». */
export function dureeParlee(secondes: number): string {
  const min = Math.ceil(Math.max(0, secondes) / 60);
  const h = Math.floor(min / 60);
  const m = min % 60;
  const parts = [];
  if (h) parts.push(`${h} heure${h > 1 ? 's' : ''}`);
  if (m || !h) parts.push(`${m} minute${m > 1 ? 's' : ''}`);
  return parts.join(' ');
}

// ————————————————————————————————————————————— Sujet en conditions réelles

/** Délai sans signe de vie au-delà duquel on considère que l'app a été fermée. */
export const MARGE_FERMETURE_SECONDES = 120;

/** Durée réelle de l'épreuve : celle du sujet, sinon celle du profil (5 h bac+5, 4 h bac+3 par défaut). */
export function dureeDuSujet(annale: Annale, profil?: ProfilEpreuves): number {
  if (annale.dureeMinutes) return annale.dureeMinutes;
  const ep = profil?.epreuves.find((e) => e.id === annale.epreuve);
  if (ep?.dureeMinutes) return ep.dureeMinutes;
  return profil?.voie === 'bac3' ? 240 : 300;
}

export function nouveauSujet(annale: Annale, dureeMinutes: number, jour: Jour, maintenant: number): SujetChrono {
  const iso = new Date(maintenant).toISOString();
  return {
    id: identifiant('sc'),
    annale: annale.id,
    jour,
    commenceLe: iso,
    dureeMinutes,
    secondes: 0,
    reprisLe: iso,
    vuLe: iso,
    pauses: 0,
    etape: 'composition',
    photos: [],
    texte: '',
    bilans: {},
    tentatives: []
  };
}

/** Signe de vie du minuteur (enregistré régulièrement pendant la composition). */
export function battement(s: SujetChrono, maintenant: number): SujetChrono {
  return { ...s, vuLe: new Date(maintenant).toISOString() };
}

export function mettreEnPause(s: SujetChrono, maintenant: number): SujetChrono {
  if (!s.reprisLe) return s;
  return { ...arreter(s, maintenant), pauses: s.pauses + 1, vuLe: new Date(maintenant).toISOString() };
}

export function reprendre(s: SujetChrono, maintenant: number): SujetChrono {
  return battement(demarrer(s, maintenant), maintenant);
}

/**
 * À l'ouverture : si le minuteur tournait et que l'app a été fermée (aucun signe de vie récent),
 * on arrête le temps au dernier signe de vie et on compte une pause.
 */
export function reprendreApresFermeture(s: SujetChrono, maintenant: number): SujetChrono {
  if (!s.reprisLe || !s.vuLe) return s;
  if (maintenant - ms(s.vuLe) <= MARGE_FERMETURE_SECONDES * 1000) return s;
  return { ...arreter(s, ms(s.vuLe)), pauses: s.pauses + 1 };
}

/** Fin de la composition (temps écoulé ou « J'ai terminé ») : place aux photos de la copie. */
export function terminerComposition(s: SujetChrono, maintenant: number): SujetChrono {
  const arrete = arreter(s, maintenant);
  return { ...arrete, secondes: Math.min(arrete.secondes, s.dureeMinutes * 60), etape: 'copie', vuLe: new Date(maintenant).toISOString() };
}

export function tempsEcoule(s: SujetChrono, maintenant: number): number {
  return Math.min(ecoule(s, maintenant), s.dureeMinutes * 60);
}

export function tempsRestant(s: SujetChrono, maintenant: number): number {
  return restant(s, s.dureeMinutes * 60, maintenant);
}

/** Geste travaillé par un exercice de sujet : rédiger une preuve à l'écrit 1, appliquer sur l'écrit sur documents. */
export function gesteDuSujet(annale: Annale): Geste {
  const e = annale.epreuve ?? '';
  return /applique|ecrit-2|document/.test(e) ? 'appliquer' : 'rediger-preuve';
}

export const LIBELLES_BILAN: Record<BilanExercice, string> = {
  reussi: 'Réussi',
  partiel: 'En partie',
  echoue: 'Pas réussi',
  'non-aborde': 'Pas abordé'
};

/** Le bilan est complet quand chaque exercice a une auto-évaluation. */
export function bilanComplet(annale: Annale, s: SujetChrono): boolean {
  return annale.exercices.every((x) => s.bilans[x.id]);
}

/** Exercices à enregistrer comme tentatives : ceux qui ont été abordés. */
export function exercicesTentes(annale: Annale, s: SujetChrono): { exercice: Annale['exercices'][number]; resultat: Resultat }[] {
  return annale.exercices
    .filter((x) => s.bilans[x.id] && s.bilans[x.id] !== 'non-aborde' && x.notions.length)
    .map((x) => ({ exercice: x, resultat: s.bilans[x.id] as Resultat }));
}

/** id d'activité d'un exercice de sujet (il n'existe pas d'activité : on garde la référence). */
export function idActiviteExercice(annale: string, exercice: string): string {
  return `annale:${annale}#${exercice}`;
}

/** Décompte du bilan, pour le résumé final. */
export function compterBilans(s: SujetChrono): Record<BilanExercice, number> {
  const c: Record<BilanExercice, number> = { reussi: 0, partiel: 0, echoue: 0, 'non-aborde': 0 };
  for (const b of Object.values(s.bilans)) c[b]++;
  return c;
}

/** Les sujets en conditions réelles déjà terminés pour un sujet officiel, du plus récent au plus ancien. */
export function historiqueDuSujet(sujets: Record<string, SujetChrono>, annale: string): SujetChrono[] {
  return Object.values(sujets)
    .filter((s) => s.annale === annale && s.etape === 'terminee')
    .sort((a, b) => (b.termineLe ?? '').localeCompare(a.termineLe ?? ''));
}

export function enCoursDuSujet(sujets: Record<string, SujetChrono>, annale: string): SujetChrono | undefined {
  return Object.values(sujets).find((s) => s.annale === annale && s.etape !== 'terminee');
}

/** Où en est un sujet en suspens, en une ligne. */
export function etatEnSuspens(s: SujetChrono, maintenant: number): string {
  if (s.etape === 'composition') {
    const reste = tempsRestant(s, maintenant);
    return `${formatDuree(tempsEcoule(s, maintenant))} de composition, ${formatDuree(reste)} restantes`;
  }
  if (s.etape === 'copie') return 'Composition terminée : photos de la copie à ajouter';
  return 'Composition terminée : bilan à faire';
}
