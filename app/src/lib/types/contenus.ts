/**
 * Contenus livrés avec l'app (dossier `contenus/` à la racine du dépôt).
 * Le format des fichiers source est décrit dans `contenus/README.md` ;
 * le chargement et la validation sont dans `src/lib/contenus/`.
 */
import type { Difficulte, Domaine, Geste, Jour, Provenance } from './base';

export type IdProfil = string; // ex. 'capes-ext-bac5-2027'

export interface Epreuve {
  id: string;
  nom: string;
  type: 'ecrit' | 'oral';
  dureeMinutes: number;
  preparationMinutes?: number;
  coefficient: number;
  description: string;
  date?: Jour;
}

/** Un concours préparé : dates, épreuves, périmètre. Une session = un fichier `contenus/profils/<id>.yaml`. */
export interface ProfilEpreuves {
  id: IdProfil;
  nom: string;
  nomCourt: string;
  voie: 'bac3' | 'bac5' | 'troisieme';
  session: number;
  dateEcrits: Jour;
  dateFinEcrits: Jour;
  epreuves: Epreuve[];
  /** Périmètres de programme couverts (filtre sur `Notion.programmes`). */
  programmes: string[];
  /** Types d'activités propres à ce profil (en plus des activités communes). */
  activitesPropres: TypeActivite[];
  /** Poids relatifs des domaines pour la planification (1 par défaut). */
  poidsDomaines: Partial<Record<Domaine, number>>;
  sources: { titre: string; url: string }[];
}

/** Une étape du chemin : un groupe cohérent de notions travaillées ensemble (ex. « Dérivation »). */
export interface EtapeParcours {
  id: string;
  titre: string;
  domaine: Domaine;
  notions: string[];
}

/** L'ordre des étapes pour un profil. Fichier `contenus/parcours/<idProfil>.yaml`. */
export interface Parcours {
  profil: IdProfil;
  etapes: EtapeParcours[];
}

/**
 * Un chemin : une suite d'étapes visant une ou plusieurs épreuves (« Écrit 1 », « Entretien »…).
 * Défini dans `contenus/chemins/<idProfil>.yaml` ; sans ce fichier, le profil n'a qu'un chemin
 * « général » qui reprend tout le parcours.
 */
export interface DefinitionChemin {
  id: string;
  titre: string;
  /** Une ou deux phrases pour le choix du chemin. */
  description: string;
  /** Épreuves visées (ids d'épreuves du profil) : leurs coefficients dosent le temps. */
  epreuves: string[];
  /** Étapes résolues, dans l'ordre (étapes du parcours ou propres au chemin). */
  etapes: EtapeParcours[];
  /**
   * `enseigner` : les notions y sont travaillées sous l'angle de leur enseignement (didactique,
   * productions d'élèves) ; les bases du collège et du lycée y sont admises.
   */
  angle?: 'enseigner';
  /** Épreuve dont les sujets officiels (`contenus/annales/`) ferment le chemin, en temps limité. */
  annales?: string;
  /** Le chemin proposé par défaut à la mise en route. */
  parDefaut?: boolean;
}

/** Les chemins d'un profil et le tri des notions (fichier `contenus/chemins/<idProfil>.yaml`). */
export interface CheminsProfil {
  profil: IdProfil;
  /**
   * Bases du collège et du lycée, réputées acquises : jamais de séance de découverte dans un chemin
   * de mathématiques. Elles restent dans la bibliothèque et reviennent dans les chemins `enseigner`.
   */
  bases: string[];
  /** Notions du lycée utiles au concours : pas de découverte, un rappel court puis le niveau concours. */
  rappels: string[];
  /** Notions à consulter (rubrique « Le concours »), hors des séances quotidiennes. */
  aConsulter: string[];
  chemins: DefinitionChemin[];
}

export interface Notion extends Provenance {
  id: string;
  titre: string;
  domaine: Domaine;
  programmes: string[];
  profils: IdProfil[];
  prerequis: string[];
  ouvreSur: string[];
  voirAussi: string[];
  /** Fiche de cours, en Markdown avec formules `$…$` et liens `[[id]]`. */
  corps: string;
  chemin: string;
}

export type TypeActivite =
  | 'flashcard'
  | 'qcm'
  | 'calcul'
  | 'vrai-faux'
  | 'contre-exemple'
  | 'critique'
  | 'demonstration'
  | 'annale-question'
  | 'oral-lecon'
  | 'oral-exercice'
  | 'entretien'
  | 'analyse-production';

export const LIBELLES_ACTIVITES: Record<TypeActivite, string> = {
  flashcard: 'Flashcard',
  qcm: 'QCM',
  calcul: 'Calcul',
  'vrai-faux': 'Vrai ou faux, à justifier',
  'contre-exemple': 'Contre-exemple à trouver',
  critique: 'Raisonnement à critiquer',
  demonstration: 'Démonstration à rédiger',
  'annale-question': "Question d'annale",
  'oral-lecon': 'Leçon',
  'oral-exercice': 'Exercice et notion (oral)',
  entretien: 'Entretien',
  'analyse-production': "Analyse de production d'élève"
};

interface ActiviteCommune extends Provenance {
  id: string;
  notions: string[];
  geste: Geste;
  difficulte: Difficulte;
  dureeMinutes: number;
  /** Profils concernés ; vide = tous. */
  profils: IdProfil[];
  /** Confusions que cette activité met à l'épreuve (ids de `Confusion`). */
  confusions: string[];
  /**
   * Notions dont l'activité se sert en plus des siennes (`notions`), quand ce n'est pas évident
   * (en-tête `utilise:`). Sert à vérifier l'ordre du chemin : elles doivent être vues avant.
   */
  utilise?: string[];
  chemin: string;
}

/** Une carte de révision. Plusieurs cartes par fichier `contenus/cartes/<domaine>/<notion>.md`. */
export interface Carte extends ActiviteCommune {
  type: 'flashcard';
  recto: string;
  verso: string;
}

export interface ChoixQcm {
  texte: string;
  correct: boolean;
  explication: string;
}

export interface Qcm extends ActiviteCommune {
  type: 'qcm';
  question: string;
  choix: ChoixQcm[];
}

/**
 * Exercice à réponse rédigée ou courte : calcul, vrai/faux, contre-exemple, critique, démonstration,
 * analyse de production. Fichier `contenus/exercices/<domaine>/<id>.md`.
 */
export interface Exercice extends ActiviteCommune {
  type: Exclude<TypeActivite, 'flashcard' | 'qcm'>;
  titre: string;
  enonce: string;
  /** Indices gradués, du plus léger au plus fort. */
  indices: string[];
  /** L'étape où les candidats butent le plus souvent (« étape fragile »). */
  etapeCle?: string;
  corrige: string;
  bareme?: string;
  erreursFrequentes?: string;
  /** Vrai/faux : la bonne réponse. */
  reponseVraiFaux?: boolean;
  /** Calcul : réponse attendue (expression LaTeX) pour vérification. */
  reponseAttendue?: string;
  /** Critique : numéro (à partir de 1) de la ligne fautive du raisonnement. */
  ligneFautive?: number;
  /** Critique : lignes du raisonnement à examiner. */
  raisonnement?: string[];
  /** Oral (leçon, exercice, entretien) : questions probables du jury, une par élément. */
  questionsJury?: string[];
  /** Question d'annale : id du sujet officiel d'où elle vient (sinon, rattachée par son URL). */
  annale?: string;
}

export type Activite = Carte | Qcm | Exercice;

/** Une confusion classique, réutilisable comme étiquette dans le carnet d'erreurs. */
export interface Confusion {
  id: string;
  libelle: string;
  notions: string[];
  explication?: string;
}

/** L'ensemble des contenus chargés et indexés. */
export interface BaseContenus {
  profils: Map<IdProfil, ProfilEpreuves>;
  parcours: Map<IdProfil, Parcours>;
  notions: Map<string, Notion>;
  activites: Map<string, Activite>;
  confusions: Map<string, Confusion>;
  /** notion → activités qui la mobilisent */
  activitesParNotion: Map<string, string[]>;
  /** notion → notions qui la citent (rétroliens) */
  retroliens: Map<string, string[]>;
  /** Problèmes détectés au chargement (liens cassés, champs manquants). */
  avertissements: string[];
  /** Sujets officiels (références, `contenus/annales/`), par id. */
  annales?: Map<string, Annale>;
  /** Rapports du jury (références, `contenus/rapports-jury/`), par id. */
  rapports?: Map<string, RapportJury>;
  /** notion → sujets officiels qui la mobilisent */
  annalesParNotion?: Map<string, string[]>;
  /** sujet officiel → activités `annale-question` qui en sont tirées */
  questionsParAnnale?: Map<string, string[]>;
  /** Chemins par profil (`contenus/chemins/`). Absent ou sans entrée : un seul chemin général. */
  chemins?: Map<IdProfil, CheminsProfil>;
}

/** Une partie d'un exercice de sujet officiel (« Analyse réelle (5 à 13) »), résumée sans recopier l'énoncé. */
export interface PartieAnnale {
  titre: string;
  resume: string;
  notions: string[];
}

/** Un exercice ou problème d'un sujet officiel (titre `### …` du fichier de référence). */
export interface ExerciceAnnale {
  /** Identifiant stable dans le sujet (`exercice-1`, `probleme-2`…). */
  id: string;
  numero: number;
  titre: string;
  parties: PartieAnnale[];
  /** Union des notions des parties, sans doublon. */
  notions: string[];
}

/** Un point du rapport du jury sur un sujet (« Vrai-faux (p. 19-20) : … »). */
export interface PointJury {
  titre: string;
  pages?: string;
  texte: string;
}

/**
 * Référence vers un sujet officiel (`contenus/annales/<id>.md`) : en-tête, présentation,
 * exercices résumés avec leurs notions, et ce qu'en dit le jury. Aucun énoncé recopié.
 */
export interface Annale extends Provenance {
  id: string;
  titre: string;
  /** Profil qui s'en sert pour s'entraîner. */
  profil?: IdProfil;
  /** Id d'épreuve du profil (`ecrit-1`, `ecrit-disciplinaire`…). */
  epreuve?: string;
  dureeMinutes?: number;
  /** URL du rapport du jury correspondant. */
  rapport?: string;
  /** Pages du rapport qui commentent ce sujet (« 18-24 »). */
  pagesRapport?: string;
  presentation: string;
  exercices: ExerciceAnnale[];
  jury: PointJury[];
  /** Toutes les notions mobilisées. */
  notions: string[];
  chemin: string;
}

/** Référence vers un rapport du jury (`contenus/rapports-jury/<id>.md`). */
export interface RapportJury extends Provenance {
  id: string;
  titre: string;
  profil?: IdProfil;
  /** Corps Markdown (sommaire, conseils récurrents), affiché tel quel. */
  corps: string;
  chemin: string;
}
