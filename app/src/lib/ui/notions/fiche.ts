/** Logique pure de la fiche d'une notion : activités rangées par usage, sujets du CAPES qui l'utilisent. */
import { texteBrut } from '$lib/contenus';
import type { Activite, Annale, BaseContenus, Carte, Exercice, Qcm, Tentative } from '$lib/types';

const ORAUX: Activite['type'][] = ['oral-lecon', 'oral-exercice', 'entretien'];

export interface ActivitesRangees {
  cartes: Carte[];
  qcm: Qcm[];
  exercices: Exercice[];
  oraux: Exercice[];
}

export function rangerActivites(activites: Activite[]): ActivitesRangees {
  const r: ActivitesRangees = { cartes: [], qcm: [], exercices: [], oraux: [] };
  for (const a of activites) {
    if (a.type === 'flashcard') r.cartes.push(a);
    else if (a.type === 'qcm') r.qcm.push(a);
    else if (ORAUX.includes(a.type)) r.oraux.push(a);
    else r.exercices.push(a);
  }
  r.exercices.sort((a, b) => a.difficulte - b.difficulte || a.titre.localeCompare(b.titre, 'fr', { numeric: true }));
  return r;
}

/** Intitulé court d'une activité, quel que soit son type. */
export function intituleActivite(a: Activite): string {
  if (a.type === 'flashcard') return texteBrut(a.recto);
  if (a.type === 'qcm') return texteBrut(a.question);
  return a.titre;
}

/** Où travailler une activité : l'oral a son écran, le reste passe par l'entraînement libre. */
export function lienActivite(a: Activite): string {
  if (ORAUX.includes(a.type)) return '/oral';
  return `/entrainement?cible=${encodeURIComponent(a.id)}`;
}

export interface SujetDeLaNotion {
  annale: Annale;
  /** Exercices du sujet où la notion intervient (« Problème 2 — Suites »). */
  exercices: string[];
}

/** Les sujets officiels qui mobilisent la notion, du plus récent au plus ancien. */
export function sujetsDeLaNotion(base: BaseContenus, notion: string): SujetDeLaNotion[] {
  const ids = base.annalesParNotion?.get(notion) ?? [];
  return ids
    .map((id) => base.annales?.get(id))
    .filter((a): a is Annale => !!a)
    .sort((a, b) => (b.session ?? 0) - (a.session ?? 0) || a.titre.localeCompare(b.titre, 'fr'))
    .map((annale) => ({ annale, exercices: annale.exercices.filter((x) => x.notions.includes(notion)).map((x) => x.titre) }));
}

/** Dernière tentative sur une activité. */
export function derniereTentative(tentatives: Tentative[], activite: string): Tentative | undefined {
  let d: Tentative | undefined;
  for (const t of tentatives) if (t.activiteId === activite && (!d || t.instant > d.instant)) d = t;
  return d;
}
