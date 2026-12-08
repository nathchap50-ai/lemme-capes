/**
 * Données propres au candidat, stockées localement (SQLite dans l'app, mémoire dans les tests).
 * Voir `src/lib/donnees/` pour l'accès.
 */
import type { Geste, Jour, JourSemaine, Origine } from './base';
import type { IdProfil } from './contenus';
import type { EtapeSeance } from './moteur';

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
  /** Sauvegardes (Réglages › Mes données). Absent = aucun réglage particulier. */
  sauvegarde?: ReglagesSauvegarde;
  /** Chemin principal (id d'un chemin du profil). Absent = le chemin général. */
  cheminPrincipal?: string;
  /**
   * Temps de travail par semaine, en minutes (mise en route). Avec `minutesParJour` (durée d'une séance),
   * il donne le rythme prévu. Absent = une séance par jour travaillé.
   */
  minutesParSemaine?: number;
  /** Positionnement : étapes validées d'un coup (ids d'étapes du parcours), qui ne reviennent qu'en révision. */
  positionnement?: { etapesValidees: string[]; le: Jour };
}

export interface ReglagesSauvegarde {
  /** Dossier choisi (iCloud Drive, OneDrive…) où Lemme dépose aussi ses copies, photos et documents. */
  dossierExterne?: string;
  /** Dernière sauvegarde hors du dossier de l'app (fichier enregistré ou copie dans le dossier choisi), ISO. */
  derniereHorsOrdinateur?: string;
}

export interface ReglagesAssistant {
  fournisseur: 'aucun' | 'chatgpt' | 'claude' | 'antigravity';
  /** Demander avant chaque envoi de photo. */
  confirmerEnvoiPhoto: boolean;
  /** Plafond quotidien de requêtes (garde-fou, voir docs/06 § 6.4). */
  plafondQuotidien: number;
  avertissementClaudeAccepte: boolean;
  /** Message d'accueil « Tu utilises ton abonnement ChatGPT » déjà lu (affiché une seule fois). */
  bienvenueChatgptVue?: boolean;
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
  /** `expression` : résultat saisi au clavier mathématique (calcul, contre-exemple), en LaTeX. */
  reponse?: { texte?: string; photos?: string[]; choix?: number[]; precisions?: string[]; expression?: string };
  correctionOrigine?: Origine;
  dureeSecondes?: number;
  /** Question du test posé avant la fiche : un échec ne vaut pas introduction de la notion. */
  test?: boolean;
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

/** Un document personnel (cours, polycopié, notes), relié à des notions (« Mes documents », docs/03 § 3.8). */
export interface DocumentPerso {
  id: string;
  titre: string;
  genre: 'pdf' | 'image' | 'texte';
  /** Fichier copié dans le dossier de données de l'app (`documents/…`) ; `navigateur:<nom>` en développement. */
  chemin?: string;
  /** Contenu d'une note saisie directement dans l'app (genre `texte`, sans fichier). */
  texte?: string;
  /** Notions reliées (ids). */
  notions: string[];
  ajouteLe: string;
}

export interface EnvoiAssistant {
  id: string;
  instant: string;
  action: string;
  fournisseur: ReglagesAssistant['fournisseur'];
  elements: string[];
  /** Issue de l'envoi : réponse reçue, ou échec (hors ligne, quota…). Absent = envoyé. */
  statut?: 'repondu' | 'echec';
  /** Activité concernée, s'il y en a une. */
  activiteId?: string;
  /** Motif d'un échec, en clair. */
  detail?: string;
}

export interface DocumentUtilisateur {
  id: string;
  titre: string;
  chemin: string;
  type: 'pdf' | 'image' | 'note';
  notions: string[];
  ajouteLe: Jour;
}

/** Réponse en cours sur une activité, conservée pour reprendre une séance interrompue. */
export interface BrouillonReponse {
  texte?: string;
  /** ids de `PhotoCopie` */
  photos?: string[];
  choix?: number[];
  /** Plus haut niveau d'aide ouvert avant de répondre (0 = aucun, 1 = indice, 2 = étape fragile, 3 = corrigé). */
  aide?: number;
  /** Nombre d'indices déjà dévoilés. */
  indices?: number;
  /** Expression saisie (calcul, contre-exemple). */
  expression?: string;
}

/**
 * Avancement d'une séance (collection `seances`, id = `SeancePrevue.id`) : permet la pause et la reprise.
 * Les étapes sont figées au démarrage, car le plan est recalculé à chaque tentative.
 */
export interface AvancementSeance {
  id: string;
  jour: Jour;
  titre: string;
  notionPrincipale: string;
  etapes: EtapeSeance[];
  /** Index de l'étape en cours. */
  etape: number;
  /** Index de l'activité en cours dans l'étape. */
  position: number;
  /** Tentatives enregistrées pendant la séance, dans l'ordre. */
  tentatives: string[];
  /** Temps de travail effectif (pauses exclues). */
  secondes: number;
  commenceeLe: string;
  termineeLe?: string;
  statut: 'en-cours' | 'terminee';
  brouillons?: Record<string, BrouillonReponse>;
  /**
   * Éléments faits (clés `étape:position`). La séance se parcourt librement : `etape` et `position`
   * désignent l'élément affiché. Absent dans une séance commencée avant : tout ce qui précède est fait.
   */
  faits?: string[];
}

/**
 * Série d'entraînement libre (collection `series`) : on peut la laisser en cours et la reprendre,
 * et les séries terminées forment l'historique de l'entraînement libre.
 */
export interface SerieLibre {
  id: string;
  titre: string;
  /** Éléments joués, dans l'ordre : ids d'activité, ou `notion:<id>` pour lire une fiche. */
  elements: string[];
  /** Index de l'élément en cours. */
  position: number;
  /** Tentatives enregistrées pendant la série, dans l'ordre (ids). */
  tentatives: string[];
  jour: Jour;
  commenceeLe: string;
  /** Dernière activité dans la série (horodatage ISO) : sert au classement. */
  vueLe: string;
  termineeLe?: string;
  statut: 'en-cours' | 'terminee';
  /** Réponse commencée sur l'élément en cours (clé `<position>:<élément>`). */
  brouillons?: Record<string, BrouillonReponse>;
}

/** Ce dont parle une conversation avec l'assistant : une fiche de notion, une activité, une erreur du carnet. */
export interface ObjetConversation {
  type: 'notion' | 'activite' | 'erreur';
  id: string;
}

export interface MessageConversation {
  role: 'candidat' | 'assistant';
  /** Markdown avec formules `$…$`. */
  texte: string;
  instant: string;
  /** Réponse de l'assistant : questions de relance proposées. */
  relances?: string[];
  /** Réponse masquée parce qu'elle donnait la solution d'un exercice pas encore rendu. */
  masquee?: boolean;
  /**
   * Réponse collée par le candidat depuis ChatGPT ouvert dans son navigateur (« Copier la question et
   * ouvrir ChatGPT ») : elle n'est pas passée par Lemme, et aucun envoi n'est noté au journal.
   */
  collee?: boolean;
}

/**
 * Une conversation avec l'assistant (collection `conversations`), rattachée à ce que le candidat regardait.
 * Lemme garde tout l'échange ; le fournisseur ne garde rien (chaque envoi reprend le fil).
 */
export interface Conversation {
  id: string;
  objet: ObjetConversation;
  /** Titre lisible de l'objet (« Suites récurrentes », titre de l'exercice…). */
  titre: string;
  messages: MessageConversation[];
  /** Pièces déjà montrées et acceptées dans ce fil (libellés) : on ne redemande pas pour elles. */
  piecesAcceptees: string[];
  creeLe: string;
  majLe: string;
}

/** Pourquoi le candidat signale un contenu (bouton « Signaler »). */
export type MotifSignalement = 'hors-cours' | 'erreur' | 'trop-facile' | 'trop-difficile' | 'autre';

/**
 * Un contenu signalé par le candidat (collection `signalements`) : un exercice, un QCM, une carte ou une fiche.
 * Gardé sur l'ordinateur ; rien n'est envoyé. Le candidat peut exporter la liste en fichier pour l'auteur.
 */
export interface Signalement {
  id: string;
  objet: { type: 'activite' | 'notion'; id: string };
  /** Titre lisible au moment du signalement (le contenu peut changer ou disparaître ensuite). */
  titre: string;
  motif: MotifSignalement;
  commentaire: string;
  creeLe: string;
}

/** Enregistrement audio d'un passage d'oral, gardé à la demande (collection `enregistrements`, fichier dans `oral/`). */
export interface EnregistrementOral {
  id: string;
  /** Fichier dans le dossier de données de l'app (`oral/<id>.<ext>`). */
  chemin: string;
  /** Type du fichier (`audio/webm`, `audio/mp4`…). */
  type: string;
  /** Sujet travaillé (titre lisible) et son id d'activité, s'il est connu. */
  titre: string;
  sujetId?: string;
  secondes: number;
  creeLe: string;
  /** Mesures faites sur l'ordinateur à l'enregistrement (aucune IA) ; absentes si le son n'a pas pu être lu. */
  analyse?: AnalyseParole;
}

export interface AnalyseParole {
  /** Temps où l'on entend la voix, en secondes. */
  parole: number;
  /** Blancs de plus de quelques secondes au milieu de l'exposé : début et durée, en secondes. */
  blancs: { debut: number; duree: number }[];
}

/** Auto-évaluation d'un exercice après un sujet en conditions réelles. */
export type BilanExercice = Resultat | 'non-aborde';

/**
 * Un sujet officiel traité en conditions réelles (collection `sujets`) : minuteur de la durée réelle,
 * travail sur papier, puis photos de la copie et auto-évaluation par exercice.
 * Tant que `etape` n'est pas `terminee`, le sujet est « en suspens ».
 */
export interface SujetChrono {
  id: string;
  /** id du sujet officiel (`Annale.id`) */
  annale: string;
  jour: Jour;
  commenceLe: string;
  dureeMinutes: number;
  /** Secondes de composition accumulées jusqu'à la dernière pause. */
  secondes: number;
  /** Instant de la dernière reprise du minuteur ; absent quand il est arrêté (pause, fin). */
  reprisLe?: string;
  /** Dernier signe de vie du minuteur : permet de reprendre juste après une fermeture de l'app. */
  vuLe?: string;
  /** Nombre de pauses prises (« pause possible mais signalée »). */
  pauses: number;
  etape: 'composition' | 'copie' | 'bilan' | 'terminee';
  /** ids de `PhotoCopie` */
  photos: string[];
  /** Copie rédigée au clavier, si le candidat a préféré. */
  texte?: string;
  /** id d'exercice (`ExerciceAnnale.id`) → auto-évaluation */
  bilans: Record<string, BilanExercice>;
  /** Tentatives enregistrées à la fin (contexte `sujet-chrono`). */
  tentatives: string[];
  termineLe?: string;
}
