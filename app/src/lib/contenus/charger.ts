/**
 * Charge les contenus livrés avec l'app. Les fichiers du dossier `contenus/` (racine du dépôt)
 * sont intégrés au moment de la compilation par Vite : l'app fonctionne hors ligne.
 */
import type { BaseContenus } from '$lib/types';
import { construireBase } from './base';

const bruts = import.meta.glob('../../../../contenus/**/*.{md,yaml,yml}', {
  query: '?raw',
  import: 'default',
  eager: true
}) as Record<string, string>;

const PREFIXE = /^(?:\.\.\/)+contenus\//;

let cache: BaseContenus | null = null;

/** La base de contenus (construite une seule fois). */
export function contenus(): BaseContenus {
  if (!cache) {
    const fichiers: Record<string, string> = {};
    for (const [chemin, texte] of Object.entries(bruts)) fichiers[chemin.replace(PREFIXE, '')] = texte;
    cache = construireBase(fichiers);
    if (import.meta.env.DEV && cache.avertissements.length) {
      console.warn(`[contenus] ${cache.avertissements.length} avertissement(s)`, cache.avertissements);
    }
  }
  return cache;
}
