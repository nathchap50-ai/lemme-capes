/**
 * Séries d'entraînement libre : création, avancement, bilan et reprise des activités qui ont résisté.
 * Fonctions pures ; l'enregistrement passe par `app.enregistrerSerie`.
 */
import { LIBELLES_ACTIVITES, type BaseContenus, type BrouillonReponse, type Jour, type SerieLibre, type Tentative } from '$lib/types';

/** Une série d'un seul élément n'est pas gardée : elle se reprend directement depuis son lien. */
export const TAILLE_MIN_HISTORIQUE = 2;

export function nouvelleSerie(id: string, titre: string, elements: string[], jour: Jour, instant: string): SerieLibre {
  return { id, titre, elements, position: 0, tentatives: [], jour, commenceeLe: instant, vueLe: instant, statut: 'en-cours' };
}

/** Clé du brouillon de l'élément en cours : un même élément peut revenir plus loin dans la série. */
export function cleBrouillonSerie(s: SerieLibre): string {
  return `${s.position}:${s.elements[s.position]}`;
}

/** Passe à l'élément suivant, en gardant la tentative éventuelle ; termine la série après le dernier. */
export function avancerSerie(s: SerieLibre, tentative: string | undefined, instant: string): SerieLibre {
  const brouillons = { ...(s.brouillons ?? {}) };
  delete brouillons[cleBrouillonSerie(s)];
  const position = s.position + 1;
  const finie = position >= s.elements.length;
  return {
    ...s,
    position,
    tentatives: tentative ? [...s.tentatives, tentative] : s.tentatives,
    brouillons,
    vueLe: instant,
    ...(finie ? { statut: 'terminee' as const, termineeLe: instant } : {})
  };
}

export function avecBrouillon(s: SerieLibre, b: BrouillonReponse, instant: string): SerieLibre {
  return { ...s, brouillons: { ...(s.brouillons ?? {}), [cleBrouillonSerie(s)]: b }, vueLe: instant };
}

/** Tentatives de la série, retrouvées parmi toutes celles du candidat. */
export function tentativesDeSerie(s: SerieLibre, toutes: readonly Tentative[]): Tentative[] {
  const ids = new Set(s.tentatives);
  return toutes.filter((t) => ids.has(t.id));
}

const reussieSeul = (t: Tentative) => t.resultat === 'reussi' && t.autonomie === 'seul';

export interface BilanSerie {
  /** Activités terminées (avec une tentative). */
  faites: number;
  /** Réussies sans aide. */
  seul: number;
  /** Éléments restants, pour une série en cours. */
  restants: number;
}

export function bilanSerie(s: SerieLibre, toutes: readonly Tentative[]): BilanSerie {
  const ts = tentativesDeSerie(s, toutes);
  return { faites: ts.length, seul: ts.filter(reussieSeul).length, restants: Math.max(0, s.elements.length - s.position) };
}

/**
 * Les activités qui ont résisté : terminées sans être réussies seul (aide, étape fragile, échec).
 * Chaque activité n'apparaît qu'une fois, dans l'ordre de la série ; les fiches lues ne comptent pas.
 */
export function aRetravailler(s: SerieLibre, toutes: readonly Tentative[]): string[] {
  const ts = tentativesDeSerie(s, toutes);
  const vus = new Set<string>();
  const res: string[] = [];
  for (const t of ts) {
    if (reussieSeul(t) || vus.has(t.activiteId)) continue;
    vus.add(t.activiteId);
    res.push(t.activiteId);
  }
  return res;
}

/** Séries en cours, puis historique : chacune de la plus récente à la plus ancienne. */
export function classerSeries(series: readonly SerieLibre[]): { enCours: SerieLibre[]; terminees: SerieLibre[] } {
  const recentes = [...series].sort((a, b) => b.vueLe.localeCompare(a.vueLe));
  return { enCours: recentes.filter((s) => s.statut === 'en-cours'), terminees: recentes.filter((s) => s.statut === 'terminee') };
}

/**
 * Nom court d'un élément de série pour l'historique : le titre d'un exercice ; pour une carte ou un QCM,
 * son type et sa notion (leur texte contient souvent des formules, illisibles en une ligne).
 */
export function nomElement(base: BaseContenus, element: string): string {
  if (element.startsWith('notion:')) return `Fiche · ${base.notions.get(element.slice(7))?.titre ?? 'notion'}`;
  const a = base.activites.get(element);
  if (!a) return 'Activité retirée des contenus';
  if ('titre' in a) return a.titre;
  const notion = a.notions[0] ? base.notions.get(a.notions[0])?.titre : undefined;
  return notion ? `${LIBELLES_ACTIVITES[a.type]} · ${notion}` : LIBELLES_ACTIVITES[a.type];
}
