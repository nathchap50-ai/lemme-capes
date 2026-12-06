/**
 * Passages d'oral en cours, gardés en mémoire tant que l'app est ouverte : on peut quitter
 * l'écran pendant une préparation de 2 h 30 et la retrouver (le minuteur continue de tourner).
 */
import type { EtatPassage } from './logique';

export interface SuiteEntretien {
  /** ids des situations tirées, dans l'ordre */
  situations: string[];
  index: number;
  passage: EtatPassage;
  /** ids des tentatives déjà enregistrées pour cette suite */
  tentatives: string[];
}

export const memoireOral = $state<{
  /** épreuve (leçon, exercice) → sujets proposés au tirage */
  tirages: Record<string, string[]>;
  /** épreuve, ou « parcours » → passage en cours */
  passages: Record<string, EtatPassage | null>;
  entretien: SuiteEntretien | null;
}>({ tirages: {}, passages: {}, entretien: null });

/** Remet la mémoire à zéro (tests). */
export function viderMemoireOral() {
  memoireOral.tirages = {};
  memoireOral.passages = {};
  memoireOral.entretien = null;
}
