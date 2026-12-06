/*
 * Repris de MathPalette (même auteur), cœur indépendant du cadriciel.
 * Les identifiants restent en anglais pour suivre la source ; les ids des entrées ne changent jamais.
 */
import type { CatalogEntry, CategoryId } from '$lib/clavier/types';
import { algebra } from './algebra';
import { analysis } from './analysis';
import { geometry } from './geometry';
import { greek } from './greek';
import { logic } from './logic';
import { other } from './other';
import { sets } from './sets';

/** Pour ajouter un symbole : compléter le fichier de sa catégorie, rien d'autre. */
export const CATALOG: CatalogEntry[] = [...geometry, ...algebra, ...analysis, ...sets, ...greek, ...logic, ...other];

const byId = new Map(CATALOG.map((entry) => [entry.id, entry]));

export function getCatalogEntry(id: string): CatalogEntry | undefined {
  return byId.get(id);
}

export function entriesByCategory(category: CategoryId): CatalogEntry[] {
  return CATALOG.filter((entry) => entry.category === category);
}

/** Modèles mis en avant sur l'écran d'accueil. */
export const ESSENTIAL_IDS = [
  'geo.angle-hat',
  'geo.segment',
  'geo.vector',
  'alg.fraction',
  'alg.power',
  'alg.root',
  'alg.sum',
  'ana.integral',
  'ana.limit',
  'ana.derivative'
];

export const FREQUENT_IDS = [
  'set.in',
  'alg.leq',
  'alg.geq',
  'alg.not-equal',
  'alg.approx',
  'greek.pi-lower',
  'alg.infinity',
  'geo.perpendicular',
  'geo.parallel',
  'alg.times',
  'set.reals',
  'log.forall',
  'log.exists',
  'log.implies'
];
