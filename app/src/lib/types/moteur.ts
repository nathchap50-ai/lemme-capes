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
  /** Numéro de la séance dans le chemin (1, 2, 3…). `aujourdhui` désigne alors la prochaine séance à faire. */
  numero?: number;
}

/** `test` : questions courtes posées avant la fiche (« se tester d'abord »). */
export type TypeEtapeSeance = 'rappel' | 'nouveaute' | 'exercice' | 'reprise' | 'revision' | 'bilan' | 'test';

/** Une étape à l'intérieur d'une séance (« 5 min · Rappel — 6 cartes »). */
export interface EtapeSeance {
  type: TypeEtapeSeance;
  titre: string;
  detail: string;
  minutes: number;
  activites: string[];
  typeActivite?: TypeActivite;
  /** Notion visée par cette étape, quand elle diffère de la notion principale (révision, reprise). */
  notion?: string;
  /** Étape de remédiation après deux échecs (docs/04 § 4.6) : autre explication, exemple simple, prérequis. */
  remediation?: 'autre-explication' | 'exemple-simple' | 'prerequis';
  /**
   * Fiches « si besoin » (étape `nouveaute` après un test) : le lecteur n'ouvre que celles des notions
   * dont une question du test a été manquée, ou qui n'ont pas eu de question.
   */
  siBesoin?: boolean;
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
  /** Nature de la séance (même vocabulaire que le chemin). */
  type?: PointChemin['type'];
  /** Phase du plan à laquelle appartient la séance. */
  phase?: IdPhase;
  /** Budget du jour en minutes (après allègement, reprise progressive ou rattrapage). */
  budget?: number;
  /** Notions nouvelles introduites en plus de la principale quand le temps manque (fiches seulement). */
  notionsSecondaires?: string[];
  /** Ce qu'un ajustement a retiré de la séance : reporté aux jours suivants. */
  reporte?: EtapeSeance[];
  /** Numéro de la séance dans son chemin (séances sans date : 1, 2, 3…). `jour` est alors le jour fait, ou un repère. */
  numero?: number;
  /** Chemin auquel appartient la séance. */
  chemin?: string;
  /** Séance tirée d'un sujet officiel en temps limité : id du sujet (`Annale.id`), pour proposer aussi le sujet entier. */
  annale?: string;
}

export interface Plan {
  calculeLe: Jour;
  dateCible: Jour;
  phases: Phase[];
  etapes: EtapePlanifiee[];
  /** Séances par jour travaillé. */
  seances: Record<Jour, SeancePrevue>;
  /** Plan trop serré : notions vues en survol (pas de séance dédiée), avec l'explication à afficher. */
  survol?: { notions: string[]; message: string };
  /** Profil « indécis » : rappel de choisir sa voie avant la date limite. */
  rappelChoix?: { avant: Jour; joursRestants: number; message: string };
  /** Retour après une absence : séance de reprise puis montée progressive du temps. */
  retour?: { absenceJours: number; jourReprise: Jour; paliers: { jour: Jour; facteur: number }[] };
  /** Rétention visée par la répétition espacée (abaissée si la charge dépasse le budget). */
  retention?: number;
  /** Chemin calculé (id), quand le profil en propose plusieurs. */
  chemin?: string;
  /** Toutes les séances du chemin, numérotées : faites, puis la prochaine, puis les suivantes (dates de repère). */
  suite?: SeancePrevue[];
  /** La prochaine séance à faire, disponible tout de suite, quel que soit le jour. */
  prochaine?: SeancePrevue;
  /** Avancement et rythme conseillé (le calendrier n'est qu'un repère). */
  rythme?: RythmeChemin;
}

/** Le calendrier comme repère : où en est le chemin, et à quel rythme le finir avant les écrits. */
export interface RythmeChemin {
  /** Séances faites dans ce chemin. */
  faites: number;
  /** Séances du chemin en tout. */
  total: number;
  /** Séances par semaine prévues d'après le temps déclaré. */
  prevuesParSemaine: number;
  /** Séances par semaine pour finir le chemin avant les écrits, à partir d'aujourd'hui. */
  conseilleesParSemaine: number;
  /** Séances qu'on aurait faites à ce jour en suivant le rythme prévu depuis le début. */
  attendues: number;
  /** Avance (positif) ou retard (négatif), en séances. */
  ecart: number;
  /** Fin estimée au rythme prévu. */
  finEstimee?: Jour;
  /** Semaines (décimales) d'ici le dernier jour de travail avant les écrits. */
  semainesRestantes: number;
}

/** Un chemin du profil et son avancement (liste « Les autres chemins », choix du chemin principal). */
export interface ApercuChemin {
  id: string;
  titre: string;
  description: string;
  faites: number;
  total: number;
  /** Étape où en est le chemin (titre), s'il y en a une. */
  etape?: string;
  /** Titre de la prochaine séance. */
  prochaine?: string;
  principal: boolean;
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
  /** « Pourquoi ce niveau ? » : même clés que `preuves`, avec une phrase lisible. */
  justifications?: Record<string, JustificationNiveau>;
}

export interface JustificationNiveau {
  tentative: string;
  jour: Jour;
  niveau: NiveauMaitrise;
  /** Ex. « Réussi seul, exercice inédit, 5 jours après le cours (lun. 12 janv.). » */
  texte: string;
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
