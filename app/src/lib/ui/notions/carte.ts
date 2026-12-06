/**
 * Disposition de la carte d'un domaine : les notions en colonnes, des prérequis (à gauche)
 * vers ce qu'elles ouvrent (à droite). Calcul pur, sans bibliothèque :
 * 1. couche d'une notion = longueur du plus long chemin de prérequis qui y mène (cycles ignorés) ;
 * 2. ordre dans chaque couche par barycentre des voisins (quelques allers-retours), pour limiter les croisements ;
 * 3. coordonnées en pixels, colonnes centrées verticalement (alignées en haut au-delà de 8 lignes).
 * Les notions sans aucun lien dans le domaine sont rangées à part (« isolées »).
 */
import type { Notion } from '$lib/types';

export interface AreteCarte {
  /** le prérequis */
  de: string;
  /** la notion qu'il ouvre */
  vers: string;
}

export interface NoeudCarte {
  id: string;
  titre: string;
  couche: number;
  rang: number;
  x: number;
  y: number;
}

export interface DispositionCarte {
  noeuds: NoeudCarte[];
  aretes: AreteCarte[];
  isolees: { id: string; titre: string }[];
  largeur: number;
  hauteur: number;
  couches: number;
}

export interface GabaritCarte {
  largeurNoeud: number;
  hauteurNoeud: number;
  ecartX: number;
  ecartY: number;
}

export const GABARIT: GabaritCarte = { largeurNoeud: 184, hauteurNoeud: 48, ecartX: 56, ecartY: 12 };

/** Arêtes « prérequis → notion » internes à l'ensemble (prérequis et « ouvre sur »), sans doublon. */
export function aretesInternes(notions: Notion[]): AreteCarte[] {
  const ids = new Set(notions.map((n) => n.id));
  const vues = new Set<string>();
  const res: AreteCarte[] = [];
  const ajouter = (de: string, vers: string) => {
    const cle = `${de}>${vers}`;
    if (de === vers || !ids.has(de) || !ids.has(vers) || vues.has(cle)) return;
    vues.add(cle);
    res.push({ de, vers });
  };
  for (const n of notions) {
    for (const p of n.prerequis) ajouter(p, n.id);
    for (const o of n.ouvreSur) ajouter(n.id, o);
  }
  return res;
}

/** Couche de chaque notion : 0 sans prérequis, sinon 1 + la couche du prérequis le plus profond. */
export function calculerCouches(ids: string[], aretes: AreteCarte[]): Map<string, number> {
  const amont = new Map<string, string[]>(ids.map((id) => [id, []]));
  for (const a of aretes) amont.get(a.vers)?.push(a.de);
  const couche = new Map<string, number>();
  const enCours = new Set<string>();
  const visiter = (id: string): number => {
    const c = couche.get(id);
    if (c !== undefined) return c;
    enCours.add(id);
    let max = -1;
    for (const p of amont.get(id) ?? []) if (!enCours.has(p)) max = Math.max(max, visiter(p));
    enCours.delete(id);
    couche.set(id, max + 1);
    return max + 1;
  };
  for (const id of ids) visiter(id);
  return couche;
}

/** Ordonne chaque couche par barycentre des voisins de la couche précédente puis suivante. */
export function ordonnerCouches(couches: string[][], aretes: AreteCarte[], passes = 4): string[][] {
  const amont = new Map<string, string[]>();
  const aval = new Map<string, string[]>();
  for (const a of aretes) {
    amont.set(a.vers, [...(amont.get(a.vers) ?? []), a.de]);
    aval.set(a.de, [...(aval.get(a.de) ?? []), a.vers]);
  }
  const res = couches.map((c) => [...c]);
  const position = () => {
    const p = new Map<string, number>();
    for (const c of res) c.forEach((id, i) => p.set(id, c.length > 1 ? i / (c.length - 1) : 0.5));
    return p;
  };
  const trier = (i: number, voisins: Map<string, string[]>) => {
    const pos = position();
    const ancien = new Map(res[i].map((id, k) => [id, k]));
    const bary = (id: string) => {
      const v = (voisins.get(id) ?? []).map((x) => pos.get(x)).filter((x): x is number => x !== undefined);
      return v.length ? v.reduce((s, x) => s + x, 0) / v.length : (pos.get(id) ?? 0);
    };
    const b = new Map(res[i].map((id) => [id, bary(id)]));
    res[i].sort((x, y) => b.get(x)! - b.get(y)! || ancien.get(x)! - ancien.get(y)!);
  };
  for (let k = 0; k < passes; k++) {
    for (let i = 1; i < res.length; i++) trier(i, amont);
    for (let i = res.length - 2; i >= 0; i--) trier(i, aval);
  }
  return res;
}

/** Disposition complète de la carte d'un ensemble de notions (en général, un domaine). */
export function disposerCarte(notions: Notion[], ordre: (a: Notion, b: Notion) => number, g: GabaritCarte = GABARIT): DispositionCarte {
  const tri = [...notions].sort(ordre);
  const aretes = aretesInternes(tri);
  const relies = new Set(aretes.flatMap((a) => [a.de, a.vers]));
  const lies = tri.filter((n) => relies.has(n.id));
  const isolees = tri.filter((n) => !relies.has(n.id)).map((n) => ({ id: n.id, titre: n.titre }));
  const couche = calculerCouches(
    lies.map((n) => n.id),
    aretes
  );
  const nbCouches = lies.length ? Math.max(...couche.values()) + 1 : 0;
  const parCouche: string[][] = Array.from({ length: nbCouches }, () => []);
  for (const n of lies) parCouche[couche.get(n.id)!].push(n.id);
  const ordonnees = ordonnerCouches(parCouche, aretes);

  const maxLignes = Math.max(0, ...ordonnees.map((c) => c.length));
  const pasY = g.hauteurNoeud + g.ecartY;
  const titres = new Map(notions.map((n) => [n.id, n.titre]));
  const noeuds: NoeudCarte[] = [];
  ordonnees.forEach((c, i) => {
    // Colonnes centrées pour les petites cartes ; alignées en haut pour les grandes (pas de vide à l'ouverture).
    const decalage = maxLignes <= 8 ? ((maxLignes - c.length) * pasY) / 2 : 0;
    c.forEach((id, r) => noeuds.push({ id, titre: titres.get(id) ?? id, couche: i, rang: r, x: i * (g.largeurNoeud + g.ecartX), y: decalage + r * pasY }));
  });
  return {
    noeuds,
    aretes,
    isolees,
    couches: nbCouches,
    largeur: nbCouches ? nbCouches * g.largeurNoeud + (nbCouches - 1) * g.ecartX : 0,
    hauteur: maxLignes ? maxLignes * pasY - g.ecartY : 0
  };
}

/** Courbe d'une arête, du bord droit du prérequis au bord gauche de la notion. */
export function cheminArete(de: NoeudCarte, vers: NoeudCarte, g: GabaritCarte = GABARIT): string {
  const x1 = de.x + g.largeurNoeud;
  const y1 = de.y + g.hauteurNoeud / 2;
  const x2 = vers.x;
  const y2 = vers.y + g.hauteurNoeud / 2;
  const dx = Math.max(24, (x2 - x1) / 2);
  return `M${x1} ${y1} C${x1 + dx} ${y1} ${x2 - dx} ${y2} ${x2} ${y2}`;
}
