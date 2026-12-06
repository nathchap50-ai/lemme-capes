/**
 * Conversations avec l'assistant (panneau « Demander ») : de quoi parle-t-on, ce qui part à chaque message,
 * et comment le fil est repris. Fonctions pures ; l'envoi passe par le service, le stockage par `app`.
 *
 * Le fournisseur ne garde rien d'un message à l'autre : à chaque question, Lemme renvoie le contexte de
 * l'objet (fiche, énoncé, corrigé si l'exercice est rendu), les derniers échanges du fil et la question.
 * L'historique personnel et la réponse du candidat ne partent que s'il les joint (cases à cocher).
 */
import { LIBELLES_ACTIVITES, type BaseContenus, type Conversation, type ErreurCarnet, type MessageConversation, type ObjetConversation, type Tentative } from '$lib/types';
import type { ElementEnvoye, RequeteIA } from './contrat';
import { CONSIGNE_CONVERSATION, CONSIGNE_TRAVAIL, CONSIGNES_SYSTEME, FORMAT_CONVERSATION, SCHEMA_CONVERSATION } from './prompts';

/** Échanges repris en entier ; au-delà, seules les questions anciennes sont rappelées, en bref. */
export const MESSAGES_COMPLETS = 10;
/** Longueur d'une question ancienne rappelée. */
const BREF = 200;
/** Longueur maximale d'une question. */
export const QUESTION_MAX = 2000;

/** Où en est le candidat sur l'objet : pendant le travail, on guide sans donner la solution. */
export type PhaseConversation = 'travail' | 'apres';

export interface PieceContexte {
  nature: ElementEnvoye['nature'];
  libelle: string;
  texte: string;
}

export interface ContexteObjet {
  titre: string;
  pieces: PieceContexte[];
  /** Notions concernées (ids), pour l'historique joint. */
  notions: string[];
  /** L'exercice concerné, pour le filtre « ne pas donner la solution ». */
  exerciceId?: string;
}

const tronque = (t: string, n: number) => (t.length > n ? `${t.slice(0, n - 1).trimEnd()}…` : t);

/** Le contenu de l'objet, tel qu'il part : ce qui est visible à l'écran, rien de plus. */
export function contexteObjet(base: BaseContenus, objet: ObjetConversation, phase: PhaseConversation, erreurs: readonly ErreurCarnet[] = []): ContexteObjet | undefined {
  const titreNotion = (id: string) => base.notions.get(id)?.titre ?? id;
  if (objet.type === 'notion') {
    const n = base.notions.get(objet.id);
    if (!n) return undefined;
    return {
      titre: n.titre,
      notions: [n.id],
      pieces: [{ nature: 'notion', libelle: `La fiche « ${n.titre} »`, texte: `## Fiche de cours : ${n.titre}\n${n.corps.trim()}` }]
    };
  }
  const erreur = objet.type === 'erreur' ? erreurs.find((e) => e.id === objet.id) : undefined;
  const activiteId = objet.type === 'erreur' ? erreur?.activiteId : objet.id;
  const a = activiteId ? base.activites.get(activiteId) : undefined;
  if (!a) return undefined;
  // Une erreur du carnet porte sur une activité déjà rendue.
  const rendu = phase === 'apres' || objet.type === 'erreur';
  const notions = a.notions.map(titreNotion);
  const pieces: PieceContexte[] = [];
  let titre: string;
  if (a.type === 'flashcard') {
    titre = `Carte · ${notions[0] ?? 'révision'}`;
    pieces.push({ nature: 'enonce', libelle: 'La question de la carte', texte: `## Carte de révision\nQuestion : ${a.recto.trim()}` });
    if (rendu) pieces.push({ nature: 'corrige', libelle: 'La réponse de la carte', texte: `Réponse : ${a.verso.trim()}` });
  } else if (a.type === 'qcm') {
    titre = `QCM · ${notions[0] ?? 'question'}`;
    const choix = a.choix.map((c, i) => `${i + 1}. ${c.texte}${rendu ? ` — ${c.correct ? 'juste' : 'faux'} : ${c.explication}` : ''}`).join('\n');
    const libelle = rendu ? 'La question du QCM, ses choix et leurs explications' : 'La question du QCM et ses choix';
    pieces.push({ nature: 'enonce', libelle, texte: `## QCM\n${a.question.trim()}\n\nChoix :\n${choix}` });
  } else {
    titre = a.titre;
    let corps = a.enonce.trim();
    if (a.type === 'critique' && a.raisonnement?.length) corps += `\n\nRaisonnement à examiner :\n${a.raisonnement.map((l, i) => `${i + 1}. ${l}`).join('\n')}`;
    pieces.push({ nature: 'enonce', libelle: `L'énoncé « ${a.titre} »`, texte: `## Énoncé (${LIBELLES_ACTIVITES[a.type]})\n${corps}` });
    if (rendu) pieces.push({ nature: 'corrige', libelle: 'Le corrigé de Lemme', texte: `## Corrigé de référence\n${a.corrige.trim()}` });
  }
  if (notions.length) pieces.push({ nature: 'notion', libelle: `Les notions travaillées (${notions.join(', ')})`, texte: `## Notions\n${notions.map((n) => `- ${n}`).join('\n')}` });
  if (erreur) {
    const confusions = erreur.confusions.map((id) => base.confusions.get(id)?.libelle).filter(Boolean);
    pieces.push({
      nature: 'reponse',
      libelle: 'Ton explication de cette erreur, dans le carnet',
      texte: `## Erreur notée dans le carnet\n${erreur.explication || '(pas d’explication écrite)'}${confusions.length ? `\nConfusions repérées : ${confusions.join(' ; ')}` : ''}`
    });
  }
  return { titre, notions: a.notions, pieces, exerciceId: 'titre' in a ? a.id : undefined };
}

const LIBELLE_RESULTAT: Record<Tentative['resultat'], string> = { reussi: 'réussi', partiel: 'en partie', echoue: 'pas encore' };
const LIBELLE_AUTONOMIE: Record<Tentative['autonomie'], string> = { seul: 'sans aide', indice: 'avec un indice', 'etape-fragile': "avec l'étape fragile", corrige: 'avec le corrigé' };

/** Résumé de l'historique du candidat sur des notions : résultats récents et erreurs du carnet. */
export function resumeHistorique(base: BaseContenus, notions: readonly string[], tentatives: readonly Tentative[], erreurs: readonly ErreurCarnet[]): string | undefined {
  const cible = new Set(notions);
  const recentes = tentatives.filter((t) => t.notions.some((n) => cible.has(n))).slice(-8);
  const actives = erreurs.filter((e) => e.statut === 'active' && e.notions.some((n) => cible.has(n))).slice(-5);
  if (!recentes.length && !actives.length) return undefined;
  const lignes: string[] = [];
  if (recentes.length) {
    lignes.push('Résultats récents sur ces notions :');
    for (const t of recentes) {
      const a = base.activites.get(t.activiteId);
      const nom = a ? ('titre' in a ? a.titre : LIBELLES_ACTIVITES[a.type]) : t.activiteId;
      lignes.push(`- ${t.jour} · ${nom} : ${LIBELLE_RESULTAT[t.resultat]}, ${LIBELLE_AUTONOMIE[t.autonomie]}`);
    }
  }
  if (actives.length) {
    lignes.push('Erreurs encore actives dans le carnet :');
    for (const e of actives) lignes.push(`- ${tronque(e.explication || 'sans explication écrite', 240)}`);
  }
  return lignes.join('\n');
}

/** Les échanges précédents, tels qu'ils repartent : les derniers en entier, les plus anciens en bref. */
export function historiqueEnvoye(messages: readonly MessageConversation[]): string | undefined {
  if (!messages.length) return undefined;
  const anciens = messages.slice(0, -MESSAGES_COMPLETS).filter((m) => m.role === 'candidat');
  const recents = messages.slice(-MESSAGES_COMPLETS);
  const morceaux: string[] = [];
  if (anciens.length) morceaux.push(`Questions plus anciennes (en bref) :\n${anciens.map((m) => `- ${tronque(m.texte.replace(/\s+/g, ' '), BREF)}`).join('\n')}`);
  morceaux.push(
    recents
      .map((m) => (m.role === 'candidat' ? `Candidat : ${m.texte}` : `Toi : ${m.masquee ? '(réponse masquée au candidat car elle donnait la solution)' : m.texte}`))
      .join('\n\n')
  );
  return morceaux.join('\n\n');
}

export interface EntreeConversation {
  contexte: ContexteObjet;
  messages: readonly MessageConversation[];
  question: string;
  phase: PhaseConversation;
  /** Joint par le candidat : sa réponse en cours, son historique sur la notion. */
  reponse?: string;
  historique?: string;
}

/** La requête d'un message : contexte de l'objet, pièces jointes, fil précédent, question. */
export function construireRequeteConversation(e: EntreeConversation): RequeteIA {
  const sections: string[] = [];
  const elements: ElementEnvoye[] = [];
  for (const p of e.contexte.pieces) {
    if (p.texte) sections.push(p.texte);
    elements.push({ nature: p.nature, libelle: p.libelle });
  }
  if (e.reponse?.trim()) {
    sections.push(`## Réponse du candidat (en cours)\n${e.reponse.trim()}`);
    elements.push({ nature: 'copie', libelle: 'Ta réponse' });
  }
  if (e.historique?.trim()) {
    sections.push(`## Historique du candidat\n${e.historique.trim()}`);
    elements.push({ nature: 'reponse', libelle: 'Ton historique sur cette notion (résultats récents, erreurs du carnet)' });
  }
  const fil = historiqueEnvoye(e.messages);
  if (fil) {
    sections.push(`## Échanges précédents\n${fil}`);
    elements.push({ nature: 'reponse', libelle: 'Les échanges précédents de cette conversation' });
  }
  const question = tronque(e.question.trim(), QUESTION_MAX);
  sections.push(`## Question du candidat\n${question}`);
  elements.push({ nature: 'reponse', libelle: 'Ta question' });
  const consigne = e.phase === 'travail' && e.contexte.exerciceId ? `${CONSIGNE_CONVERSATION}\n- ${CONSIGNE_TRAVAIL}` : CONSIGNE_CONVERSATION;
  return {
    action: 'conversation',
    instructions: `${CONSIGNES_SYSTEME}\n\n${consigne}\n\nFormat : ${FORMAT_CONVERSATION}`,
    message: sections.join('\n\n'),
    images: [],
    schema: SCHEMA_CONVERSATION,
    elements
  };
}

/**
 * Les pièces à faire accepter avant l'envoi : celles qui n'ont pas encore été montrées dans ce fil.
 * La question et les échanges précédents ne comptent pas (le candidat les a sous les yeux).
 */
export function piecesNouvelles(requete: Pick<RequeteIA, 'elements'>, acceptees: readonly string[]): ElementEnvoye[] {
  const deja = new Set(acceptees);
  return requete.elements.filter((x) => x.libelle !== 'Ta question' && !x.libelle.startsWith('Les échanges précédents') && !deja.has(x.libelle));
}

export function nouvelleConversation(id: string, objet: ObjetConversation, titre: string, instant: string): Conversation {
  return { id, objet, titre, messages: [], piecesAcceptees: [], creeLe: instant, majLe: instant };
}

/** La conversation la plus récente sur un objet. */
export function conversationSur(toutes: readonly Conversation[], objet: ObjetConversation): Conversation | undefined {
  return toutes
    .filter((c) => c.objet.type === objet.type && c.objet.id === objet.id)
    .sort((a, b) => b.majLe.localeCompare(a.majLe))[0];
}
