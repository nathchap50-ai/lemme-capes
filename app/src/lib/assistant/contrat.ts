/**
 * Contrat de l'assistant (docs/06). L'app reste entièrement utilisable sans lui :
 * l'implémentation « non connecté » renvoie vers l'auto-correction avec le corrigé.
 *
 * Trois couches :
 * - les **actions** (§ 6.5) : ce que le candidat demande, et ce qui part pour chacune (`prompts.ts`) ;
 * - le **transport** : un fournisseur (ChatGPT, Claude) qui reçoit une requête toute prête et renvoie du texte ;
 * - le **service** (`service.svelte.ts`) : garde-fous (confirmation, plafond, journal), analyse, file d'attente.
 */
import type { Exercice, Origine, PhotoCopie, ReglagesAssistant } from '$lib/types';

export type Fournisseur = ReglagesAssistant['fournisseur'];
/** Les fournisseurs effectivement branchés dans cette version. */
export type FournisseurActif = Extract<Fournisseur, 'chatgpt' | 'claude'>;

export const NOMS_FOURNISSEURS: Record<Fournisseur, string> = {
  aucun: 'Aucun',
  chatgpt: 'ChatGPT',
  claude: 'Claude',
  antigravity: 'Gemini (Antigravity)'
};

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
  /** Passage de la copie visé, cité tel qu'il a été lu. */
  citation?: string;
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
      /** La copie suit une autre démarche que le corrigé, jugée valide. */
      autreDemarche?: boolean;
    }
  | {
      /** L'assistant ne peut pas corriger : l'interface propose l'auto-correction avec le corrigé. */
      statut: 'indisponible';
      raison: 'non-connecte' | 'hors-ligne' | 'quota' | 'erreur';
      message: string;
    };

export interface Assistant {
  readonly fournisseur: Fournisseur;
  readonly connecte: boolean;
  /** Libellé sobre, affiché dans le panneau de correction. */
  readonly libelle: string;
  corrigerCopie(entree: EntreeCorrection): Promise<RetourCorrection>;
}

/* ------------------------------------------------------------------ */
/* Actions (docs/06 § 6.5)                                             */
/* ------------------------------------------------------------------ */

export type ActionAssistant =
  | 'indice'
  | 'etape-fragile'
  | 'corriger'
  | 'expliquer-ligne'
  | 'exemple-simple'
  | 'question-jury'
  | 'entretien'
  | 'lire-photo'
  /** Panneau « Demander » : question libre dans une conversation suivie (`conversation.ts`). */
  | 'conversation';

/**
 * Tout ce qu'une action peut utiliser. Le constructeur de requête ne prend que ce dont
 * l'action a besoin (§ 6.5) : rien d'autre ne part.
 */
export interface ContexteAction {
  activite: Exercice;
  texte?: string;
  photos?: PhotoCopie[];
  choix?: number[];
  /** Résultat saisi au clavier mathématique (LaTeX). */
  expression?: string;
  /** « Explique cette ligne » : la ligne choisie, et d'où elle vient. */
  ligne?: { texte: string; source: 'corrige' | 'copie' | 'enonce' };
  /** Indices déjà dévoilés (ceux de Lemme et ceux de l'IA), pour ne pas les répéter. */
  indicesVus?: string[];
  /** Libellés des notions travaillées. */
  notions?: string[];
  /** Confusions classiques liées à l'activité (identifiant et libellé). */
  confusions?: { id: string; libelle: string }[];
  /** Entretien : la question posée au tour précédent et la réponse du candidat. */
  entretien?: { question: string; reponse: string };
  /** Rapport du jury, s'il est disponible pour cet exercice. */
  rapportJury?: string;
}

/** Un élément transmis, tel qu'il est montré avant l'envoi et noté dans le journal. */
export interface ElementEnvoye {
  nature: 'enonce' | 'copie' | 'photo' | 'corrige' | 'bareme' | 'rapport' | 'ligne' | 'notion' | 'reponse' | 'indices';
  libelle: string;
  /** Pour une photo : son id (`PhotoCopie`). */
  photoId?: string;
}

/** Requête complète, prête pour un fournisseur. Construite par des règles (`prompts.ts`), jamais par le candidat. */
export interface RequeteIA {
  action: ActionAssistant;
  /** Consignes du système (rôle de membre du jury, format de réponse). */
  instructions: string;
  /** Message de l'utilisateur : énoncé, copie, corrigé… mis en forme. */
  message: string;
  /** Photos jointes : chemins relatifs au dossier de données de l'app, dans l'ordre. */
  images: string[];
  /** Schéma JSON de la réponse attendue (pour les fournisseurs qui savent l'imposer). */
  schema: Record<string, unknown>;
  /** Ce qui part, en clair (écran de confirmation et journal). */
  elements: ElementEnvoye[];
}

/* Réponses analysées, une forme par action. */

export interface ReponseIndice {
  action: 'indice';
  indice: string;
}
export interface ReponseEtapeFragile {
  action: 'etape-fragile';
  /** Le passage fragile, cité ou décrit. */
  passage: string;
  ligne?: number;
  photo?: number;
  explication: string;
}
export interface ReponseCorrection {
  action: 'corriger';
  retour: Extract<RetourCorrection, { statut: 'corrige' }>;
}
export interface ReponseExplication {
  action: 'expliquer-ligne';
  explication: string;
}
export interface ReponseExemple {
  action: 'exemple-simple';
  enonce: string;
  etapes: string[];
  conclusion: string;
}
export interface ReponseQuestionJury {
  action: 'question-jury';
  question: string;
  intention?: string;
}
export interface ReponseEntretien {
  action: 'entretien';
  /** Question posée (premier tour) ou relance. */
  question?: string;
  /** Retour sur la réponse du candidat (second tour). */
  retour?: string;
  pointsForts?: string[];
  aAmeliorer?: string[];
}
export interface LigneLue {
  numero: number;
  texte: string;
  /** Lecture douteuse : on la fait confirmer au candidat. */
  incertain: boolean;
  /** Page (1 = première photo). */
  photo?: number;
}
export interface ReponseLecture {
  action: 'lire-photo';
  lignes: LigneLue[];
  remarque?: string;
}

export interface ReponseConversation {
  action: 'conversation';
  texte: string;
  relances: string[];
}

export type ReponseAssistant =
  | ReponseIndice
  | ReponseEtapeFragile
  | ReponseCorrection
  | ReponseExplication
  | ReponseExemple
  | ReponseQuestionJury
  | ReponseEntretien
  | ReponseLecture
  | ReponseConversation;

/* ------------------------------------------------------------------ */
/* Transport                                                           */
/* ------------------------------------------------------------------ */

/** Pourquoi l'assistant ne répond pas (§ 6.7). */
export type RaisonIndisponible =
  | 'non-connecte'
  | 'hors-ligne'
  | 'quota'
  | 'plafond'
  | 'reconnexion'
  | 'non-eligible'
  | 'delai'
  | 'reponse-illisible'
  | 'erreur';

export type ReponseTransport = { ok: true; texte: string } | { ok: false; raison: RaisonIndisponible; message?: string };

/** Options d'un envoi. */
export interface OptionsEnvoi {
  /**
   * Reçoit chaque morceau de la réponse dès qu'il arrive (affichage au fil de l'eau). Le texte
   * complet, renvoyé à la fin, reste seul à faire foi.
   */
  surMorceau?: (morceau: string) => void;
}

/** Un fournisseur branché. Il reçoit une requête toute prête et renvoie le texte brut de la réponse. */
export interface Transport {
  readonly fournisseur: FournisseurActif;
  envoyer(requete: RequeteIA, options?: OptionsEnvoi): Promise<ReponseTransport>;
}

/** Les raisons pour lesquelles une demande peut être gardée pour plus tard. */
export const RAISONS_EN_ATTENTE: readonly RaisonIndisponible[] = ['hors-ligne', 'delai', 'quota'];

/* ------------------------------------------------------------------ */
/* Sans assistant                                                      */
/* ------------------------------------------------------------------ */

/** Pas d'assistant. Rien n'est envoyé nulle part. */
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
 * L'assistant à utiliser selon les réglages, pour l'appel historique `corrigerCopie`.
 * Les écrans passent désormais par le service (`assistant.demander`), qui demande confirmation
 * avant d'envoyer : cet appel ne part donc jamais tout seul et renvoie « non connecté ».
 * Le libellé reflète le fournisseur choisi.
 */
export function assistantPour(reglages: ReglagesAssistant): Assistant {
  if (reglages.fournisseur === 'aucun' || reglages.fournisseur === 'antigravity') return assistantNonConnecte;
  return {
    ...assistantNonConnecte,
    fournisseur: reglages.fournisseur,
    libelle: `Assistant : ${NOMS_FOURNISSEURS[reglages.fournisseur]}, sur demande`
  };
}
