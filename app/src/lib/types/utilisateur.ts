/**
 * Données propres au candidat, stockées localement (SQLite dans l'app, mémoire dans les tests).
 * Voir `src/lib/donnees/` pour l'accès.
 */
import type { Geste, Jour, JourSemaine, Origine } from './base';
import type { IdProfil } from './contenus';

export interface Reglages {
  /** Profil préparé ; `indecis` = socle commun en attendant le choix. */
  concours: IdProfil | 'indecis';
  cafep: boolean;
  /** Date de début de la préparation (premier jour planifié). */
  dateDebut: Jour;
  joursTravailles: JourSemaine[];
  minutesParJour: number;
  /** Temps différent le week-end ; `null` = même temps que la semaine. */
  minutesWeekend: number | null;
  exclureFeries: boolean;
  datesBloquees: Jour[];
  /** Semaines allégées (clé : lundi de la semaine). Facteur de charge entre 0 et 1. */
  semainesAllegees: Record<Jour, number>;
  diagnostic: 'fait' | 'ignore' | 'a-faire';
  /** Date de la dernière ouverture : sert à détecter un retour après absence et à ne jouer l'animation qu'une fois par jour. */
  derniereOuverture?: Jour;
  assistant: ReglagesAssistant;
  affichage: { tailleTexte: 'normale' | 'grande'; theme: 'clair' | 'sombre' | 'systeme'; reduireAnimations: boolean };
  miseEnRouteTerminee: boolean;
}

export interface ReglagesAssistant {
  fournisseur: 'aucun' | 'chatgpt' | 'claude' | 'antigravity';
  /** Demander avant chaque envoi de photo. */
  confirmerEnvoiPhoto: boolean;
  /** Plafond quotidien de requêtes (garde-fou, voir docs/06 § 6.4). */
  plafondQuotidien: number;
  avertissementClaudeAccepte: boolean;
}

/** Degré d'autonomie lors d'une tentative. Une réussite aidée compte moins. */
export type Autonomie = 'seul' | 'indice' | 'etape-fragile' | 'corrige';

export type Resultat = 'reussi' | 'partiel' | 'echoue';

/** Une tentative sur une activité. Unité de base du suivi (docs/04 § 4.4). */
export interface Tentative {
  id: string;
  activiteId: string;
  notions: string[];
  geste: Geste;
  jour: Jour;
  /** Horodatage ISO complet. */
  instant: string;
  contexte: 'seance' | 'libre' | 'sujet-chrono';
  seanceId?: string;
  resultat: Resultat;
  autonomie: Autonomie;
  /** Exercice jamais vu avant cette tentative. */
  inedit: boolean;
  /** Jours écoulés depuis la dernière exposition à la notion principale (null = première fois). */
  delaiJours: number | null;
  confusions: string[];
  reponse?: { texte?: string; photos?: string[]; choix?: number[]; precisions?: string[] };
  correctionOrigine?: Origine;
  dureeSecondes?: number;
}

/** État de mémoire d'un élément révisable (carte ou notion), géré par FSRS. */
export interface EtatMemoire {
  /** id de carte ou `notion:<id>` */
  id: string;
  echeance: Jour;
  stabilite: number;
  difficulte: number;
  repetitions: number;
  oublis: number;
  derniereRevision: Jour | null;
  /** État FSRS brut sérialisé (ts-fsrs), pour reprendre exactement. */
  fsrs?: unknown;
}

/** Entrée du carnet d'erreurs (docs/03 § 3.9). */
export interface ErreurCarnet {
  id: string;
  creeLe: Jour;
  activiteId: string;
  tentativeId: string;
  notions: string[];
  confusions: string[];
  explication: string;
  explicationOrigine: Origine;
  /** Activité à retenter, de préférence inédite. */
  aRetenter?: string;
  retenterLe?: Jour;
  tentatives: string[];
  statut: 'active' | 'depassee';
}

export interface PhotoCopie {
  id: string;
  tentativeId?: string;
  chemin: string;
  ordre: number;
  ajouteeLe: string;
  transcription?: string;
}

export interface EnvoiAssistant {
  id: string;
  instant: string;
  action: string;
  fournisseur: ReglagesAssistant['fournisseur'];
  elements: string[];
}

export interface DocumentUtilisateur {
  id: string;
  titre: string;
  chemin: string;
  type: 'pdf' | 'image' | 'note';
  notions: string[];
  ajouteLe: Jour;
}
