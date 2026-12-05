/**
 * Contrat de l'assistant de correction (docs/06). Phase 1 : aucun appel à une IA,
 * l'implémentation « non connecté » renvoie vers l'auto-correction avec le corrigé.
 * Phase 2 : un fournisseur (ChatGPT, Claude, Gemini) implémente `Assistant` sans changer l'interface.
 */
import type { Exercice, Origine, PhotoCopie, ReglagesAssistant } from '$lib/types';

/** Ce que l'app transmet pour corriger une copie (docs/06 § 6.5, « Corrige ma copie »). */
export interface EntreeCorrection {
  activite: Exercice;
  /** Réponse rédigée au clavier. */
  texte?: string;
  /** Photos de la copie papier, dans l'ordre des pages. */
  photos?: PhotoCopie[];
  /** Choix déjà fait par le candidat (vrai/faux, ligne fautive…). */
  choix?: number[];
}

/** Remarque ancrée sur un passage de la copie (repère numéroté dans l'interface). */
export interface RemarqueCorrection {
  repere: number;
  /** Ligne de la transcription, ou zone de photo en fractions (0–1) de la page. */
  ancre?: { ligne?: number; photo?: string; zone?: { x: number; y: number; l: number; h: number } };
  texte: string;
}

export type RetourCorrection =
  | {
      statut: 'corrige';
      /** Verdict proposé ; le candidat garde la main sur l'auto-évaluation. */
      resultat: 'reussi' | 'partiel' | 'echoue';
      titre: string;
      commentaire: string;
      remarques: RemarqueCorrection[];
      confusions: string[];
      /** Toujours `ia` pour une correction produite à la volée. */
      origine: Origine;
      /** Passages lus sur la photo dont la lecture est incertaine. */
      lecturesIncertaines?: { ligne: number; lu: string }[];
    }
  | {
      /** L'assistant ne peut pas corriger : l'interface propose l'auto-correction avec le corrigé. */
      statut: 'indisponible';
      raison: 'non-connecte' | 'hors-ligne' | 'quota' | 'erreur';
      message: string;
    };

export interface Assistant {
  readonly fournisseur: ReglagesAssistant['fournisseur'];
  readonly connecte: boolean;
  /** Libellé sobre, affiché dans le panneau de correction. */
  readonly libelle: string;
  corrigerCopie(entree: EntreeCorrection): Promise<RetourCorrection>;
}

/** Phase 1 : pas d'assistant. Rien n'est envoyé nulle part. */
export const assistantNonConnecte: Assistant = {
  fournisseur: 'aucun',
  connecte: false,
  libelle: 'Assistant non connecté : auto-correction avec le corrigé',
  async corrigerCopie() {
    return {
      statut: 'indisponible',
      raison: 'non-connecte',
      message: 'Compare ta réponse avec le corrigé, puis indique ce qui a marché.'
    };
  }
};

/**
 * L'assistant à utiliser selon les réglages. En phase 1, toujours « non connecté »,
 * même si un fournisseur est choisi : les connexions arrivent en phase 2.
 */
export function assistantPour(_reglages: ReglagesAssistant): Assistant {
  return assistantNonConnecte;
}
