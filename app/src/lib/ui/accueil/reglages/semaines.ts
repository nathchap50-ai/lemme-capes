/** Semaines allégées : les prochaines semaines et leur charge (docs/04 § 4.6). */
import type { Jour } from '$lib/types';
import { ajouterJours, lundiDe } from '$lib/outils/dates';

export const CHARGES = [
  { facteur: 1, libelle: 'Normale' },
  { facteur: 0.75, libelle: 'Un peu allégée' },
  { facteur: 0.5, libelle: 'Allégée de moitié' }
] as const;

/** Les lundis des `n` semaines à partir de celle en cours, sans dépasser `fin`. */
export function prochainesSemaines(aujourdhui: Jour, n: number, fin?: Jour): Jour[] {
  const lundi = lundiDe(aujourdhui);
  return Array.from({ length: n }, (_, i) => ajouterJours(lundi, 7 * i)).filter((l) => !fin || l <= fin);
}

/** Fixe la charge d'une semaine ; une semaine normale n'est pas stockée. */
export function fixerCharge(semaines: Record<Jour, number>, lundi: Jour, facteur: number): Record<Jour, number> {
  const res = { ...semaines };
  if (facteur >= 1) delete res[lundi];
  else res[lundi] = facteur;
  return res;
}
