/**
 * Garde-fous de l'assistant (docs/06 § 6.4, 6.6, 6.7), en fonctions pures :
 * confirmation avant envoi, plafond quotidien, entrée du journal, file d'attente.
 */
import { jourLocal } from '$lib/outils/dates';
import type { EnvoiAssistant, Jour, ReglagesAssistant } from '$lib/types';
import type { ActionAssistant, ContexteAction, FournisseurActif, RaisonIndisponible, ReponseAssistant, RequeteIA } from './contrat';
import { ACTIONS } from './prompts';

/** Jour local d'un horodatage ISO. */
export function jourDe(instant: string): Jour {
  return jourLocal(new Date(instant));
}

/** Nombre de demandes parties aujourd'hui (toutes fournisseurs confondus). */
export function envoisDuJour(envois: EnvoiAssistant[], jour: Jour): number {
  return envois.filter((e) => jourDe(e.instant) === jour).length;
}

/** Le plafond quotidien est-il atteint ? Un plafond nul ou négatif bloque tout envoi. */
export function plafondAtteint(envois: EnvoiAssistant[], jour: Jour, plafond: number): boolean {
  return envoisDuJour(envois, jour) >= Math.max(0, Math.floor(plafond));
}

/** `conversation` : nouvelles pièces dans un fil du panneau « Demander ». */
export type MotifConfirmation = 'premier-envoi' | 'photo' | 'conversation';

/**
 * Faut-il demander confirmation avant d'envoyer ?
 * - toujours au premier envoi vers un fournisseur (§ 6.6 : on explique ce qui part, et où) ;
 * - pour une photo, sauf si le candidat a désactivé cette confirmation.
 */
export function motifConfirmation(
  requete: Pick<RequeteIA, 'images'>,
  reglages: Pick<ReglagesAssistant, 'confirmerEnvoiPhoto'>,
  fournisseur: FournisseurActif,
  envois: EnvoiAssistant[]
): MotifConfirmation | undefined {
  if (!envois.some((e) => e.fournisseur === fournisseur)) return 'premier-envoi';
  if (requete.images.length > 0 && reglages.confirmerEnvoiPhoto) return 'photo';
  return undefined;
}

/** L'entrée du journal pour une demande partie. */
export function entreeJournal(
  requete: Pick<RequeteIA, 'action' | 'elements'>,
  fournisseur: FournisseurActif,
  instant: string,
  id: string,
  activiteId?: string
): EnvoiAssistant {
  return {
    id,
    instant,
    action: requete.action,
    fournisseur,
    elements: requete.elements.map((e) => e.libelle),
    activiteId
  };
}

/** Libellé lisible d'une action notée dans le journal. */
export function libelleAction(action: string): string {
  return (ACTIONS as Record<string, { libelle: string } | undefined>)[action]?.libelle ?? action;
}

/** Journal trié du plus récent au plus ancien, limité. */
export function journalRecent(envois: EnvoiAssistant[], n = 30): EnvoiAssistant[] {
  return [...envois].sort((a, b) => b.instant.localeCompare(a.instant)).slice(0, n);
}

/* ------------------------------------------------------------------ */
/* Messages d'indisponibilité (§ 6.7)                                  */
/* ------------------------------------------------------------------ */

/** Message sobre pour chaque raison ; l'interface ajoute les alternatives sans IA. */
export function messageIndisponible(raison: RaisonIndisponible, nomFournisseur?: string): string {
  const qui = nomFournisseur ?? "L'assistant";
  switch (raison) {
    case 'non-connecte':
      return "Aucun assistant n'est connecté. Tu peux en relier un dans les réglages.";
    case 'hors-ligne':
      return "Pas de connexion à internet pour l'instant.";
    case 'quota':
      return `${qui} a atteint la limite d'utilisation de ton abonnement.`;
    case 'plafond':
      return "Tu as atteint le plafond de demandes que tu t'es fixé pour aujourd'hui.";
    case 'reconnexion':
      return `La connexion à ${nomFournisseur ?? "l'assistant"} a expiré. Reconnecte-la dans les réglages.`;
    case 'non-eligible':
      return `Ton abonnement ne permet pas d'utiliser ${nomFournisseur ?? "l'assistant"} depuis une autre application.`;
    case 'delai':
      return `${qui} n'a pas répondu à temps.`;
    case 'reponse-illisible':
      return `${qui} a répondu, mais pas dans une forme que Lemme peut afficher sans risque.`;
    default:
      return `${qui} n'a pas pu répondre.`;
  }
}

/* ------------------------------------------------------------------ */
/* File d'attente (§ 6.7)                                              */
/* ------------------------------------------------------------------ */

/** Le contexte d'une demande, réduit à ce qui se conserve (ids, textes) ; l'activité est relue au moment d'envoyer. */
export interface ContexteConserve {
  activiteId: string;
  texte?: string;
  photos?: string[];
  choix?: number[];
  expression?: string;
  ligne?: ContexteAction['ligne'];
  indicesVus?: string[];
  entretien?: ContexteAction['entretien'];
}

export interface DemandeEnAttente {
  id: string;
  creeLe: string;
  action: ActionAssistant;
  fournisseur: FournisseurActif;
  contexte: ContexteConserve;
  /** Pourquoi elle a été mise de côté. */
  raison: RaisonIndisponible;
  statut: 'en-attente' | 'repondue' | 'abandonnee';
  tentatives: number;
  /** Réponse arrivée depuis, affichée dans l'activité et dans les réglages. */
  reponse?: ReponseAssistant;
  reponduLe?: string;
  /** Dernier motif d'échec. */
  detail?: string;
}

/** Au-delà, une demande n'est plus relancée automatiquement. */
export const TENTATIVES_MAX = 5;

export function conserverContexte(ctx: ContexteAction): ContexteConserve {
  return {
    activiteId: ctx.activite.id,
    texte: ctx.texte?.trim() || undefined,
    photos: ctx.photos?.map((p) => p.id),
    choix: ctx.choix?.length ? [...ctx.choix] : undefined,
    expression: ctx.expression?.trim() || undefined,
    ligne: ctx.ligne,
    indicesVus: ctx.indicesVus?.length ? [...ctx.indicesVus] : undefined,
    entretien: ctx.entretien
  };
}

/** Les demandes à relancer maintenant, de la plus ancienne à la plus récente. */
export function demandesARelancer(file: DemandeEnAttente[]): DemandeEnAttente[] {
  return file.filter((d) => d.statut === 'en-attente' && d.tentatives < TENTATIVES_MAX).sort((a, b) => a.creeLe.localeCompare(b.creeLe));
}

/** Les réponses arrivées pour une activité, de la plus récente à la plus ancienne. */
export function reponsesArrivees(file: DemandeEnAttente[], activiteId: string): DemandeEnAttente[] {
  return file
    .filter((d) => d.statut === 'repondue' && d.contexte.activiteId === activiteId && d.reponse)
    .sort((a, b) => (b.reponduLe ?? '').localeCompare(a.reponduLe ?? ''));
}
