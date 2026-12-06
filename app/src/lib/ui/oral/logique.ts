/**
 * Logique pure de « Préparer l'oral » : épreuves du profil, tirage des sujets, situations d'entretien,
 * grilles d'auto-contrôle et bilan. Rien ici n'appelle d'assistant : tout fonctionne sans IA.
 */
import { normaliser } from '$lib/contenus/source';
import type { BaseContenus, Exercice, ProfilEpreuves, Resultat } from '$lib/types';

export type TypeOral = 'lecon' | 'exercice' | 'entretien';

export interface EpreuveOrale {
  id: string;
  type: TypeOral;
  nom: string;
  /** Préparation réelle, en minutes (0 pour l'entretien). */
  preparationMinutes: number;
  /** Temps de parole du candidat avant l'échange, en minutes. */
  exposeMinutes: number;
  description: string;
}

const TYPE_ACTIVITE: Record<TypeOral, Exercice['type']> = { lecon: 'oral-lecon', exercice: 'oral-exercice', entretien: 'entretien' };

export function typeActivite(t: TypeOral): Exercice['type'] {
  return TYPE_ACTIVITE[t];
}

function typeDepuisEpreuve(id: string, nom: string): TypeOral | null {
  const n = normaliser(`${id} ${nom}`);
  if (n.includes('entretien')) return 'entretien';
  if (n.includes('lecon')) return 'lecon';
  if (n.includes('exercice')) return 'exercice';
  return null;
}

const ORAUX_PAR_DEFAUT: EpreuveOrale[] = [
  { id: 'lecon', type: 'lecon', nom: 'Leçon', preparationMinutes: 150, exposeMinutes: 20, description: '' },
  { id: 'oral-exercice', type: 'exercice', nom: 'Exercice et notion', preparationMinutes: 150, exposeMinutes: 20, description: '' },
  { id: 'entretien', type: 'entretien', nom: 'Entretien', preparationMinutes: 0, exposeMinutes: 5, description: '' }
];

/**
 * Les épreuves orales du profil actif, dans l'ordre du profil. Sans profil (candidat indécis),
 * les trois formats sont proposés : leçon (bac+5), exercice et notion (bac+3), entretien (commun).
 */
export function epreuvesOrales(profil: ProfilEpreuves | null | undefined): EpreuveOrale[] {
  if (!profil) return ORAUX_PAR_DEFAUT;
  const res: EpreuveOrale[] = [];
  for (const e of profil.epreuves) {
    if (e.type !== 'oral') continue;
    const type = typeDepuisEpreuve(e.id, e.nom);
    if (!type) continue;
    res.push({
      id: e.id,
      type,
      nom: e.nom,
      preparationMinutes: e.preparationMinutes ?? (type === 'entretien' ? 0 : 150),
      exposeMinutes: type === 'entretien' ? 5 : 20,
      description: e.description
    });
  }
  return res.length ? res : ORAUX_PAR_DEFAUT;
}

/** Les sujets d'oral d'un type, pour un profil (une activité sans profil vaut pour tous). */
export function sujetsOral(base: BaseContenus, type: TypeOral, profil?: string): Exercice[] {
  const t = TYPE_ACTIVITE[type];
  return [...base.activites.values()]
    .filter((a): a is Exercice => a.type === t)
    .filter((a) => !profil || a.profils.length === 0 || a.profils.includes(profil))
    .sort((a, b) => a.titre.localeCompare(b.titre, 'fr', { numeric: true }));
}

/** Tire `n` éléments distincts au hasard (le générateur est injectable pour les tests). */
export function tirer<T>(liste: T[], n: number, aleatoire: () => number = Math.random): T[] {
  const reste = [...liste];
  const res: T[] = [];
  while (res.length < n && reste.length) res.push(reste.splice(Math.floor(aleatoire() * reste.length), 1)[0]);
  return res;
}

export type NatureSituation = 'enseignement' | 'vie-scolaire' | 'parcours' | 'autre';

/** Nature d'une mise en situation d'entretien, lue au début de l'énoncé (« *Situation d'enseignement.* »). */
export function natureSituation(ex: Exercice): NatureSituation {
  const debut = normaliser(ex.enonce.slice(0, 160));
  if (ex.notions.includes('entretien-parcours') || debut.includes('parcours') || debut.includes('motivation')) return 'parcours';
  if (debut.includes('vie scolaire')) return 'vie-scolaire';
  if (debut.includes('enseignement')) return 'enseignement';
  return 'autre';
}

export const LIBELLES_NATURE: Record<NatureSituation, string> = {
  enseignement: "Situation d'enseignement",
  'vie-scolaire': 'Situation de vie scolaire',
  parcours: 'Parcours et motivation',
  autre: 'Mise en situation'
};

/**
 * Deux mises en situation comme le jour J : une d'enseignement et une de vie scolaire si possible,
 * sinon deux situations au hasard.
 */
export function tirerSituations(situations: Exercice[], aleatoire: () => number = Math.random): Exercice[] {
  const pool = situations.filter((s) => natureSituation(s) !== 'parcours');
  const ens = pool.filter((s) => natureSituation(s) === 'enseignement');
  const vie = pool.filter((s) => natureSituation(s) === 'vie-scolaire');
  if (ens.length && vie.length) return [...tirer(ens, 1, aleatoire), ...tirer(vie, 1, aleatoire)];
  return tirer(pool, 2, aleatoire);
}

/** L'énoncé de présentation du parcours, s'il existe. */
export function sujetParcours(situations: Exercice[]): Exercice | undefined {
  return situations.find((s) => natureSituation(s) === 'parcours');
}

// ————————————————————————————————————————————— Grilles d'auto-contrôle

export type Reponse = 'oui' | 'en-partie' | 'non';

export interface Critere {
  id: string;
  titre: string;
  question: string;
}

export const GRILLE_LECON: Critere[] = [
  { id: 'structure', titre: 'Structure du plan', question: 'Des parties hiérarchisées, une progression logique, les niveaux de classe indiqués ?' },
  { id: 'developpements', titre: 'Choix des développements', question: 'Au moins deux développements, de niveaux différents, entièrement prêts ?' },
  { id: 'exemples', titre: 'Exemples et contre-exemples', question: 'Des exemples variés et un contre-exemple qui montre le rôle d’une hypothèse ?' },
  { id: 'rigueur', titre: 'Rigueur', question: 'Énoncés complets, hypothèses explicites, et chaque propriété du plan démontrable ?' },
  { id: 'recul', titre: 'Recul', question: 'Un regard au-delà du programme de lycée, que tu sais défendre à l’échange ?' }
];

export const GRILLE_EXERCICE: Critere[] = [
  { id: 'resolution', titre: "Résolution de l'exercice", question: 'Chaque question est résolue et la rédaction est prête à être exposée ?' },
  { id: 'notion', titre: 'La notion mise en jeu', question: 'Définitions et énoncés exacts, attendus du sujet traités (démonstrations demandées) ?' },
  { id: 'articulation', titre: 'Articulation', question: 'Tu sais montrer où la notion intervient dans l’exercice ?' },
  { id: 'exemples', titre: 'Exemples et contre-exemples', question: 'Un exemple et un contre-exemple qui éclairent la notion ?' },
  { id: 'rigueur', titre: 'Rigueur', question: 'Hypothèses vérifiées, quantificateurs à leur place, vocabulaire précis ?' }
];

export const GRILLE_ENTRETIEN: Critere[] = [
  { id: 'qualifier', titre: 'Qualifier la situation', question: 'As-tu nommé ce qui est en jeu, et les valeurs concernées ?' },
  { id: 'agir', titre: 'Agir', question: 'Une réaction sur le moment, puis une suite dans les jours qui viennent ?' },
  { id: 'collectif', titre: "Travailler en équipe", question: "As-tu pensé à l'équipe, à la hiérarchie, au règlement intérieur, aux familles ?" },
  { id: 'posture', titre: 'Posture', question: 'Un ton posé, nuancé, sans jugement ni certitude hâtive ?' }
];

export const GRILLE_PARCOURS: Critere[] = [
  { id: 'duree', titre: 'Durée', question: 'Moins de 5 minutes, sans lire de notes ?' },
  { id: 'fil', titre: 'Un fil conducteur', question: 'Ton parcours mène-t-il clairement au métier de professeur de mathématiques ?' },
  { id: 'concret', titre: 'Du concret', question: 'Des expériences précises plutôt que des généralités ?' },
  { id: 'projet', titre: 'Le métier', question: 'Une idée de ce que tu veux apporter à tes élèves ?' }
];

export function grillePour(type: TypeOral, nature?: NatureSituation): Critere[] {
  if (type === 'lecon') return GRILLE_LECON;
  if (type === 'exercice') return GRILLE_EXERCICE;
  return nature === 'parcours' ? GRILLE_PARCOURS : GRILLE_ENTRETIEN;
}

export const LIBELLES_REPONSE: Record<Reponse, string> = { oui: 'Oui', 'en-partie': 'En partie', non: 'Pas encore' };

/** Résultat proposé d'après la grille : tout « oui » = réussi ; une majorité de « non » = pas réussi. */
export function resultatDepuisGrille(grille: Critere[], reponses: Record<string, Reponse>): Resultat | undefined {
  const r = grille.map((c) => reponses[c.id]);
  if (r.some((x) => !x)) return undefined;
  const oui = r.filter((x) => x === 'oui').length;
  const non = r.filter((x) => x === 'non').length;
  if (oui === r.length) return 'reussi';
  if (non * 2 > r.length) return 'echoue';
  return 'partiel';
}

/** Les critères à retravailler, pour le bilan (« Rigueur : en partie »). */
export function pointsFaibles(grille: Critere[], reponses: Record<string, Reponse>): string[] {
  return grille.filter((c) => reponses[c.id] && reponses[c.id] !== 'oui').map((c) => `${c.titre} : ${LIBELLES_REPONSE[reponses[c.id]].toLowerCase()}`);
}

/** Durées de préparation proposées : la vraie, et des versions courtes. */
export function dureesPreparation(reelle: number): number[] {
  return [...new Set([reelle, 60, 30].filter((d) => d <= reelle))];
}

/** Titre court d'un sujet de leçon (« Leçon 42 : … » → « … » garde le numéro à part). */
export function decouperTitre(titre: string): { numero?: string; intitule: string } {
  const m = /^(Leçon\s+\d+|Oral\s+1[^:]*)\s*:\s*(.+)$/i.exec(titre);
  return m ? { numero: m[1], intitule: m[2].charAt(0).toUpperCase() + m[2].slice(1) } : { intitule: titre };
}

// ————————————————————————————————————————————— Déroulé d'un passage

/**
 * Étapes d'un passage :
 * - leçon : préparation → grille d'auto-contrôle → plan exposé (20 min) → développement (10 min) → questions du jury → bilan ;
 * - exercice : préparation → grille → exposé (20 min) → questions du jury → bilan ;
 * - entretien : réponse à voix haute → questions du jury → grille → bilan.
 */
export type EtapeOral = 'avant' | 'preparation' | 'grille' | 'expose' | 'developpement' | 'questions' | 'bilan';

/** Durée du développement demandé par le jury après le plan de leçon (10 min au plus). */
export const DEVELOPPEMENT_MINUTES = 10;

export function etapesPour(type: TypeOral): EtapeOral[] {
  if (type === 'entretien') return ['avant', 'expose', 'questions', 'grille', 'bilan'];
  if (type === 'lecon') return ['avant', 'preparation', 'grille', 'expose', 'developpement', 'questions', 'bilan'];
  return ['avant', 'preparation', 'grille', 'expose', 'questions', 'bilan'];
}

export function etapeSuivante(type: TypeOral, e: EtapeOral): EtapeOral {
  const l = etapesPour(type);
  return l[Math.min(l.length - 1, l.indexOf(e) + 1)];
}

export const LIBELLES_ETAPES: Record<EtapeOral, string> = {
  avant: 'Le sujet',
  preparation: 'Préparation',
  grille: 'Auto-contrôle',
  expose: 'Exposé',
  developpement: 'Développement',
  questions: 'Questions du jury',
  bilan: 'Bilan'
};

/** Libellé d'une étape selon l'épreuve (pour l'entretien, on « répond » plutôt qu'on n'expose). */
export function libelleEtape(type: TypeOral, e: EtapeOral): string {
  if (type === 'entretien' && e === 'expose') return 'Ta réponse';
  if (type === 'entretien' && e === 'questions') return 'Relances';
  if (type === 'lecon' && e === 'expose') return 'Le plan';
  return LIBELLES_ETAPES[e];
}

export interface EtatPassage {
  sujet: string;
  etape: EtapeOral;
  /** Durée de préparation choisie, en minutes. */
  preparationMinutes: number;
  /** Minuteur de l'étape en cours (préparation ou exposé). */
  minuteur: { secondes: number; reprisLe?: string };
  /** Temps de préparation effectivement utilisé, en secondes. */
  preparationSecondes: number;
  /** Temps de parole (exposé et développement), en secondes. */
  exposeSecondes: number;
  grille: Record<string, Reponse>;
  /** Index de la question du jury affichée. */
  question: number;
  resultat?: Resultat;
  /** Confusions reconnues au bilan. */
  confusions?: string[];
  /** Le candidat a ouvert le plan ou les pistes proposés avant de se noter. */
  vuCorrige: boolean;
}

export function nouveauPassage(sujet: string, preparationMinutes: number): EtatPassage {
  return { sujet, etape: 'avant', preparationMinutes, minuteur: { secondes: 0 }, preparationSecondes: 0, exposeSecondes: 0, grille: {}, question: 0, vuCorrige: false };
}
