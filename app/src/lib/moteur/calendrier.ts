/**
 * Calendrier de travail : jours de séance, minutes du jour, découpage en phases (docs/04 § 4.2).
 * Fonctions pures sur des `Jour` (AAAA-MM-JJ, sans fuseau : pas d'effet d'heure d'été).
 */
import type { IdPhase, Jour, ProfilEpreuves, Reglages } from '$lib/types';
import { ajouterJours, joursFeries, jourSemaine, lundiDe, plageJours } from '$lib/outils/dates';

/** Jours réservés avant les écrits (repos, relecture des fiches) : rien n'est planifié. */
export const MARGE_AVANT_ECRITS = 2;

/** Proportions visées des trois phases (docs/04 § 4.2). */
export const PROPORTIONS_PHASES: Record<IdPhase, number> = { decouvrir: 0.45, croiser: 0.3, sujets: 0.25 };

/** Parts minimales gardées pour Croiser et Sujets quand Découvrir doit s'allonger. */
export const PART_MIN = { croiser: 0.1, sujets: 0.15 };

export const TITRES_PHASES: Record<IdPhase, string> = { decouvrir: 'Découvrir', croiser: 'Croiser', sujets: 'Sujets' };

const feries = new Map<number, Set<Jour>>();
function estFerieRapide(jour: Jour): boolean {
  const annee = Number(jour.slice(0, 4));
  let s = feries.get(annee);
  if (!s) feries.set(annee, (s = new Set(joursFeries(annee))));
  return s.has(jour);
}

/** Dernier jour où une séance peut être planifiée (les écrits moins la marge). */
export function dernierJourPlanifie(profil: Pick<ProfilEpreuves, 'dateEcrits'>): Jour {
  return ajouterJours(profil.dateEcrits, -MARGE_AVANT_ECRITS - 1);
}

/** Ce jour est-il disponible selon les réglages (jours de la semaine, fériés, dates bloquées) ? */
export function estJourTravaille(reglages: Reglages, jour: Jour): boolean {
  if (!reglages.joursTravailles.includes(jourSemaine(jour))) return false;
  if (reglages.exclureFeries && estFerieRapide(jour)) return false;
  return !reglages.datesBloquees.includes(jour);
}

/**
 * Effet d'une semaine allégée : on garde moins de séances (réparties dans la semaine),
 * et le reste de l'allègement réduit les minutes de chaque séance gardée.
 * Facteur 0 = semaine sans séance.
 */
function allegement(reglages: Reglages, jour: Jour): { garde: boolean; facteur: number } {
  const lundi = lundiDe(jour);
  const f = reglages.semainesAllegees[lundi];
  if (f == null || f >= 1) return { garde: true, facteur: 1 };
  if (f <= 0) return { garde: false, facteur: 0 };
  const semaine: Jour[] = [];
  for (let i = 0; i < 7; i++) {
    const j = ajouterJours(lundi, i);
    if (estJourTravaille(reglages, j)) semaine.push(j);
  }
  const n = semaine.length;
  const k = Math.max(1, Math.round(n * f));
  const gardes = new Set<number>();
  for (let i = 0; i < k; i++) gardes.add(Math.round(((i + 0.5) * n) / k - 0.5));
  return { garde: gardes.has(semaine.indexOf(jour)), facteur: Math.min(1, (f * n) / k) };
}

/** Une séance est-elle prévue ce jour-là (jour travaillé et non retiré par une semaine allégée) ? */
export function estJourDeSeance(reglages: Reglages, jour: Jour): boolean {
  return estJourTravaille(reglages, jour) && allegement(reglages, jour).garde;
}

export function arrondi5(minutes: number): number {
  return Math.round(minutes / 5) * 5;
}

/** Minutes disponibles ce jour-là (0 si pas de séance). Jamais moins de 10 min un jour de séance. */
export function minutesDuJour(reglages: Reglages, jour: Jour): number {
  if (!estJourTravaille(reglages, jour)) return 0;
  const a = allegement(reglages, jour);
  if (!a.garde) return 0;
  const base = jourSemaine(jour) >= 5 && reglages.minutesWeekend != null ? reglages.minutesWeekend : reglages.minutesParJour;
  if (base <= 0) return 0;
  return Math.max(10, arrondi5(base * a.facteur));
}

/** Jours de séance de `debut` à `fin` inclus, dans l'ordre. */
export function joursDeSeance(reglages: Reglages, debut: Jour, fin: Jour): Jour[] {
  if (fin < debut) return [];
  return plageJours(debut, fin).filter((j) => minutesDuJour(reglages, j) > 0);
}

/** Nombre de jours de séance de chaque phase. */
export interface DecoupagePhases {
  decouvrir: number;
  croiser: number;
  sujets: number;
  /** Découvrir ne peut pas dépasser ce nombre de jours (Croiser et Sujets gardent leur minimum). */
  decouvrirMax: number;
  sujetsMin: number;
}

/**
 * Découpe `n` jours de séance en trois phases (45 / 30 / 25 %).
 * Les proportions s'adaptent : si Découvrir a besoin de `besoinDecouvrir` jours, elle s'allonge
 * en prenant sur Croiser puis sur Sujets, sans descendre sous 10 % et 15 %.
 * Avec très peu de jours, Croiser puis Sujets disparaissent.
 */
export function decouperPhases(n: number, besoinDecouvrir = 0): DecoupagePhases {
  if (n <= 0) return { decouvrir: 0, croiser: 0, sujets: 0, decouvrirMax: 0, sujetsMin: 0 };
  const avecSujets = n >= 3;
  const avecCroiser = n >= 6;
  const sujetsMin = avecSujets ? Math.max(1, Math.round(n * PART_MIN.sujets)) : 0;
  const croiserMin = avecCroiser ? Math.max(1, Math.round(n * PART_MIN.croiser)) : 0;
  let sujets = avecSujets ? Math.max(sujetsMin, Math.round(n * PROPORTIONS_PHASES.sujets)) : 0;
  let croiser = avecCroiser ? Math.max(croiserMin, Math.round(n * PROPORTIONS_PHASES.croiser)) : 0;
  let decouvrir = n - croiser - sujets;
  const manque = Math.max(0, besoinDecouvrir - decouvrir);
  const prisCroiser = Math.min(manque, croiser - croiserMin);
  croiser -= prisCroiser;
  const prisSujets = Math.min(manque - prisCroiser, sujets - sujetsMin);
  sujets -= prisSujets;
  decouvrir = n - croiser - sujets;
  return { decouvrir, croiser, sujets, decouvrirMax: n - croiserMin - sujetsMin, sujetsMin };
}
