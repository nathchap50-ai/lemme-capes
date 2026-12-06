/**
 * Point d'accroche pour l'action « question de jury » de l'assistant (docs/06), sans implémentation :
 * un fournisseur connecté pourra ajouter `poserQuestionJury` à son `Assistant`. Tant qu'aucun ne le fait,
 * l'oral se déroule avec les questions écrites dans les contenus, sans IA.
 */
import type { Assistant } from '$lib/assistant/contrat';
import type { Exercice } from '$lib/types';

export interface DemandeQuestionJury {
  /** Le sujet d'oral (leçon, exercice, situation d'entretien). */
  sujet: Exercice;
  /** Questions déjà posées pendant ce passage, pour ne pas les répéter. */
  dejaPosees: string[];
}

export type RetourQuestionJury =
  | { statut: 'question'; question: string; origine: 'ia' }
  | { statut: 'indisponible'; message: string };

export interface AssistantJury extends Assistant {
  poserQuestionJury?(demande: DemandeQuestionJury): Promise<RetourQuestionJury>;
}

/** Vrai si l'assistant est connecté et sait poser une question de jury. */
export function peutPoserQuestion(a: Assistant): a is AssistantJury & Required<Pick<AssistantJury, 'poserQuestionJury'>> {
  return a.connecte && typeof (a as AssistantJury).poserQuestionJury === 'function';
}
