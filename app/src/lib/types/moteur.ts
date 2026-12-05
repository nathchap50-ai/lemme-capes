/**
 * Types du moteur de parcours (docs/04). Le moteur est fait de fonctions pures dans `src/lib/moteur/`.
 */
import type { Domaine, Geste, Jour } from './base';
import type { TypeActivite } from './contenus';

export type IdPhase = 'decouvrir' | 'croiser' | 'sujets';

export interface Phase {
  id: IdPhase;
  titre: string;
  debut: Jour;
  fin: Jour;
}

export type StatutEtape = 'faite' | 'en-cours' | 'a-venir';

/** Une étape du chemin placée dans le temps. */
export interface EtapePlanifiee {
  id: string;
  numero: number;
  titre: string;
  domaine: Domaine;
  notions: string[];
  debut: Jour;
  fin: Jour;
  statut: StatutEtape;
  /** Les séances de l'étape, dans l'ordre (pour dessiner le chemin d'étape). */
  seances: PointChemin[];
}

/** Un point du chemin d'étape. */
export interface PointChemin {
  jour: Jour;
  titre: string;
  type: 'nouveaute' | 'revision' | 'bilan' | 'reprise';
  statut: 'faite' | 'aujourdhui' | 'a-venir' | 'manquee';
  seanceId?: string;
}

export type TypeEtapeSeance = 'rappel' | 'nouveaute' | 'exercice' | 'reprise' | 'revision' | 'bilan';

/** Une étape à l'intérieur d'une séance (« 5 min · Rappel — 6 cartes »). */
export interface EtapeSeance {
  type: TypeEtapeSeance;
  titre: string;
  detail: string;
  minutes: number;
  activites: string[];
  typeActivite?: TypeActivite;
}

/** La séance proposée pour un jour donné. */
export interface SeancePrevue {
  id: string;
  jour: Jour;
  notionPrincipale: string;
  titre: string;
  domaine: Domaine;
  etapeId: string;
  minutes: number;
  etapes: EtapeSeance[];
  /** Raison courte et lisible, produite par des règles (docs/04 § 4.7). */
  raison: string;
  statut: 'prevue' | 'en-cours' | 'faite' | 'sautee';
}

export interface Plan {
  calculeLe: Jour;
  dateCible: Jour;
  phases: Phase[];
  etapes: EtapePlanifiee[];
  /** Séances par jour travaillé. */
  seances: Record<Jour, SeancePrevue>;
}

/** Ajustements demandés par le candidat sur la séance du jour. */
export type Ajustement =
  | { type: 'raccourcir'; minutes: number }
  | { type: 'changer-theme'; notion: string }
  | { type: 'alleger-semaine'; facteur: number };

/** Une alternative proposée par « Changer de thème ». */
export interface AlternativeTheme {
  notion: string;
  titre: string;
  raison: string;
}

/** Suggestions « Un peu plus de temps ? ». */
export interface SuggestionLibre {
  type: 'cartes' | 'qcm' | 'suspens' | 'erreur';
  titre: string;
  detail: string;
  minutes: number;
  cible: string;
}

export type NiveauMaitrise = 'non-aborde' | 'aborde' | 'en-cours' | 'acquis';

export interface Progression {
  /** notion → niveau global */
  notions: Record<string, NiveauMaitrise>;
  /** domaine → geste → niveau (meilleure preuve récente) */
  matrice: Record<Domaine, Record<Geste, NiveauMaitrise>>;
  /** domaine → compteurs pour le chemin de la page Progression */
  domaines: Record<Domaine, { acquis: number; enCours: number; aborde: number; total: number }>;
  aRetravailler: { titre: string; raison: string; action: string; cible: string }[];
  confusionsDepassees: { confusion: string; depuis: Jour }[];
  /** Justification d'un niveau : la tentative qui le fonde. */
  preuves: Record<string, string>;
}

/** Régularité : une case par jour (grille de petits carreaux). */
export interface CaseRegularite {
  jour: Jour;
  etat: 'faite' | 'libre' | 'manquee' | 'repos' | 'a-venir' | 'aujourdhui';
}

/**
 * Ajustements choisis sur l'accueil pour la séance d'un jour (« Raccourcir », « Changer de thème »).
 * Stockés dans la collection `seances` (id = id de la séance) ; ils ne valent que pour ce jour-là.
 */
export interface AjustementsSeance {
  seanceId: string;
  jour: Jour;
  /** Notion choisie à la place de la notion prévue. */
  theme?: string;
  /** Durée choisie, en minutes (plus courte que la séance prévue). */
  minutes?: number;
}
