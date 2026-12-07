/**
 * Contrat du moteur de parcours (docs/04). L'interface ne connaît que ces fonctions ;
 * leur implémentation vit dans les autres fichiers du dossier et peut évoluer librement.
 */
import type { BaseContenus, EtatMemoire, ErreurCarnet, Jour, Reglages, Tentative } from '$lib/types';

/** Tout ce dont le moteur a besoin. Les fonctions sont pures : mêmes entrées, même sortie. */
export interface EntreeMoteur {
  base: BaseContenus;
  reglages: Reglages;
  tentatives: Tentative[];
  /** États de mémoire FSRS, par id d'élément (`<idCarte>` ou `notion:<id>`). */
  memoire: Record<string, EtatMemoire>;
  erreurs: ErreurCarnet[];
  aujourdhui: Jour;
  /**
   * Statut des séances suivies dans le lecteur (id `seance-AAAA-MM-JJ`), s'il est connu.
   * Il fait foi : une séance mise en pause (« en-cours ») n'est pas faite. Sans statut,
   * une tentative rattachée à la séance suffit.
   */
  statutsSeances?: Record<string, 'en-cours' | 'terminee'>;
  /**
   * Début, fin (instants ISO) et jour des séances suivies dans le lecteur, par id : ordonnent les séances
   * sans date, dont plusieurs peuvent être faites le même jour. Sans horaires, les tentatives en tiennent lieu.
   */
  horairesSeances?: Record<string, { debut?: string; fin?: string; jour?: Jour }>;
  /** Chemin à calculer (id d'un chemin du profil). Absent : le chemin principal des réglages. */
  chemin?: string;
}

/** Note de révision, sur l'échelle FSRS. */
export type NoteRevision = 'oublie' | 'difficile' | 'bien' | 'facile';
