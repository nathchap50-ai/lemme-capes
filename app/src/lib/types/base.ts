/**
 * Types de base partagés par tout Lemme.
 * Ce fichier est un contrat entre modules : on ajoute, on ne renomme pas.
 */

/** Une journée calendaire locale, au format ISO `AAAA-MM-JJ` (ex. `2026-12-07`). */
export type Jour = string;

/** Jour de la semaine : 0 = lundi … 6 = dimanche (convention française, pas celle de `Date.getDay`). */
export type JourSemaine = 0 | 1 | 2 | 3 | 4 | 5 | 6;

/** Grandes parties du programme. `didactique` couvre l'analyse de productions d'élèves et la conception de séquences (bac+5). */
export type Domaine =
  | 'analyse'
  | 'algebre-lineaire'
  | 'probabilites-statistiques'
  | 'arithmetique-algebre'
  | 'nombres-ensembles'
  | 'geometrie'
  | 'algorithmique'
  | 'didactique';

export const DOMAINES: readonly Domaine[] = [
  'analyse',
  'algebre-lineaire',
  'probabilites-statistiques',
  'arithmetique-algebre',
  'nombres-ensembles',
  'geometrie',
  'algorithmique',
  'didactique'
] as const;

export const LIBELLES_DOMAINES: Record<Domaine, string> = {
  analyse: 'Analyse',
  'algebre-lineaire': 'Algèbre linéaire',
  'probabilites-statistiques': 'Probabilités et statistiques',
  'arithmetique-algebre': 'Arithmétique et algèbre',
  'nombres-ensembles': 'Nombres et ensembles',
  geometrie: 'Géométrie',
  algorithmique: 'Algorithmique',
  didactique: 'Didactique'
};

/** Les cinq gestes du concours suivis par la progression. */
export type Geste = 'rappeler' | 'verifier-hypotheses' | 'appliquer' | 'rediger-preuve' | 'expliquer-oral';

export const GESTES: readonly Geste[] = [
  'rappeler',
  'verifier-hypotheses',
  'appliquer',
  'rediger-preuve',
  'expliquer-oral'
] as const;

export const LIBELLES_GESTES: Record<Geste, string> = {
  rappeler: 'Rappeler',
  'verifier-hypotheses': 'Vérifier les hypothèses',
  appliquer: 'Appliquer',
  'rediger-preuve': 'Rédiger une preuve',
  'expliquer-oral': "Expliquer à l'oral"
};

/**
 * D'où vient un élément affiché. Toujours visible dans l'interface (voir `EtiquetteOrigine`).
 * - `officiel` : texte du ministère (programme, sujet).
 * - `jury` : publié par le jury (rapport, corrigé officiel).
 * - `lemme` : rédigé pour Lemme (fiche, exercice) — voir `Relecture` pour savoir s'il est relu.
 * - `ia` : produit à la volée par l'assistant.
 * - `utilisateur` : document ajouté par le candidat.
 */
export type Origine = 'officiel' | 'jury' | 'lemme' | 'ia' | 'utilisateur';

export interface Relecture {
  statut: 'a-relire' | 'relu';
  par?: string;
  le?: Jour;
}

/** Métadonnées de provenance portées par tout contenu. */
export interface Provenance {
  origine: Origine;
  relecture: Relecture;
  source?: string;
  session?: number;
  page?: number;
  url?: string;
  licence?: string;
}

/** Niveau de difficulté d'une activité. */
export type Difficulte = 1 | 2 | 3;
