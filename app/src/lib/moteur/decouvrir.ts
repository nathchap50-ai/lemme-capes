/**
 * Phase « Découvrir » (docs/04 § 4.2) : la suite des jours de chaque étape.
 *
 * Le plan idéal est une suite de créneaux : chaque notion de l'étape est introduite une fois, dans
 * l'ordre des prérequis ; les jours en plus deviennent des révisions intercalées (réparties entre
 * étapes selon le poids du domaine et les faiblesses mesurées, et dans l'étape d'autant plus
 * nombreuses que des notions sont déjà introduites) ; l'étape se termine par un bilan.
 *
 * Chaque jour, on retire ce qui est déjà fait et on ajuste au temps qui reste, dans cet ordre :
 * 1. on retire des jours de révision ;
 * 2. on allonge Découvrir (jusqu'à garder le minimum de Croiser et de Sujets) ;
 * 3. on introduit deux, puis trois notions par séance (la première reste la notion principale) ;
 * 4. en dernier recours, certaines notions sont vues en survol, et on dit lesquelles.
 */
import type { EtapeParcours } from '$lib/types';

export type Creneau =
  | { type: 'nouveaute'; etape: number; notion: string }
  | { type: 'revision'; etape: number; rang: number }
  | { type: 'bilan'; etape: number };

/** Un jour de Découvrir : une ou plusieurs notions introduites, une révision ou un bilan. */
export interface Groupe {
  type: 'nouveaute' | 'revision' | 'bilan';
  etape: number;
  /** Notions introduites (nouveauté uniquement), la principale en premier. */
  notions: string[];
}

export interface EtatDecouvrir {
  introduites: Set<string>;
  /** Index des étapes dont le bilan est fait. */
  bilans: Set<number>;
  /** Révisions déjà faites, par étape. */
  revisions: number[];
}

export interface ResultatDecouvrir {
  groupes: Groupe[];
  /** Notions qui ne tiennent plus dans le temps restant. */
  survol: string[];
  /** Notions introduites par séance. */
  parSeance: number;
}

/** Répartit `total` unités entre des poids (méthode des plus forts restes, déterministe). */
export function repartir(total: number, poids: number[]): number[] {
  const somme = poids.reduce((a, b) => a + b, 0);
  if (total <= 0 || poids.length === 0) return poids.map(() => 0);
  if (somme <= 0) return repartir(total, poids.map(() => 1));
  const exacts = poids.map((p) => (total * p) / somme);
  const res = exacts.map(Math.floor);
  let reste = total - res.reduce((a, b) => a + b, 0);
  const ordre = exacts.map((x, i) => ({ i, r: x - Math.floor(x) })).sort((a, b) => b.r - a.r || a.i - b.i);
  for (const { i } of ordre) {
    if (reste <= 0) break;
    res[i]++;
    reste--;
  }
  return res;
}

/** Nombre de jours d'une Découvrir sans révision, à une notion par séance. */
export function besoinMinimal(etapes: EtapeParcours[]): number {
  return etapes.reduce((s, et) => s + et.notions.length + 1, 0);
}

/** Créneaux du plan idéal pour `jours` jours de Découvrir. */
export function creneauxIdeaux(etapes: EtapeParcours[], jours: number, poidsEtapes: number[]): Creneau[] {
  const revisions = repartir(Math.max(0, jours - besoinMinimal(etapes)), poidsEtapes);
  const res: Creneau[] = [];
  etapes.forEach((et, i) => {
    const n = et.notions.length;
    const v = revisions[i];
    let rang = 0;
    et.notions.forEach((notion, j) => {
      res.push({ type: 'nouveaute', etape: i, notion });
      // Plus de révisions vers la fin de l'étape, quand davantage de notions peuvent tourner.
      const cumul = (k: number) => Math.floor((v * k * (k + 1)) / (n * (n + 1)));
      const apres = cumul(j + 1) - cumul(j);
      for (let r = 0; r < apres; r++) res.push({ type: 'revision', etape: i, rang: rang++ });
    });
    res.push({ type: 'bilan', etape: i });
  });
  return res;
}

/** Créneaux qui restent à faire. */
function restants(creneaux: Creneau[], etat: EtatDecouvrir, survol: Set<string>): Creneau[] {
  return creneaux.filter((c) => {
    if (c.type === 'nouveaute') return !etat.introduites.has(c.notion) && !survol.has(c.notion);
    if (etat.bilans.has(c.etape)) return false;
    if (c.type === 'revision') return c.rang >= (etat.revisions[c.etape] ?? 0);
    return true;
  });
}

/** Retire `exces` révisions, en gardant celles qui restent régulièrement espacées dans chaque étape. */
function retirerRevisions(r: Creneau[], exces: number): Creneau[] {
  const parEtape = new Map<number, number>();
  for (const c of r) if (c.type === 'revision') parEtape.set(c.etape, (parEtape.get(c.etape) ?? 0) + 1);
  const gardees = new Map(parEtape);
  for (let k = 0; k < exces; k++) {
    let meilleure = -1;
    for (const [et, n] of gardees) if (n > 0 && (meilleure < 0 || n > gardees.get(meilleure)! || (n === gardees.get(meilleure)! && et > meilleure))) meilleure = et;
    if (meilleure < 0) break;
    gardees.set(meilleure, gardees.get(meilleure)! - 1);
  }
  const positions = new Map<number, Set<number>>();
  for (const [et, total] of parEtape) {
    const a = gardees.get(et)!;
    const s = new Set<number>();
    for (let t = 0; t < a; t++) s.add(Math.floor(((t + 0.5) * total) / a));
    positions.set(et, s);
  }
  const vus = new Map<number, number>();
  return r.filter((c) => {
    if (c.type !== 'revision') return true;
    const i = vus.get(c.etape) ?? 0;
    vus.set(c.etape, i + 1);
    return positions.get(c.etape)!.has(i);
  });
}

/** Jours nécessaires si l'on introduit `k` notions par séance, sans révision. */
function besoin(r: Creneau[], k: number): number {
  const intros = new Map<number, number>();
  let bilans = 0;
  for (const c of r) {
    if (c.type === 'nouveaute') intros.set(c.etape, (intros.get(c.etape) ?? 0) + 1);
    else if (c.type === 'bilan') bilans++;
  }
  let n = bilans;
  for (const v of intros.values()) n += Math.ceil(v / k);
  return n;
}

/** Regroupe les créneaux en jours : `k` nouveautés consécutives d'une même étape par jour. */
function grouper(r: Creneau[], k: number): Groupe[] {
  const res: Groupe[] = [];
  for (const c of r) {
    const dernier = res.at(-1);
    if (c.type === 'nouveaute') {
      if (dernier && dernier.type === 'nouveaute' && dernier.etape === c.etape && dernier.notions.length < k) dernier.notions.push(c.notion);
      else res.push({ type: 'nouveaute', etape: c.etape, notions: [c.notion] });
    } else res.push({ type: c.type, etape: c.etape, notions: [] });
  }
  return res;
}

/**
 * Ajuste les créneaux restants au temps disponible.
 * @param joursIdeal jours de Découvrir prévus par le plan idéal à partir d'aujourd'hui
 * @param joursMax jours de Découvrir possibles au plus (Croiser et Sujets gardent leur minimum)
 * @param parSeanceMax notions nouvelles au plus par séance (selon le temps du jour)
 * @param importance plus elle est faible, plus la notion part tôt en survol
 */
export function planifierDecouvrir(
  creneaux: Creneau[],
  etat: EtatDecouvrir,
  joursIdeal: number,
  joursMax: number,
  parSeanceMax: number,
  importance: (notion: string) => number
): ResultatDecouvrir {
  let r = restants(creneaux, etat, new Set());
  if (r.length <= joursIdeal) return { groupes: grouper(r, 1), survol: [], parSeance: 1 };
  r = retirerRevisions(r, r.length - joursIdeal);
  if (r.length <= joursIdeal) return { groupes: grouper(r, 1), survol: [], parSeance: 1 };
  r = r.filter((c) => c.type !== 'revision');
  for (let k = 1; k <= parSeanceMax; k++) {
    if (besoin(r, k) <= joursMax) return { groupes: grouper(r, k), survol: [], parSeance: k };
  }

  // Survol : on retire les notions les moins importantes jusqu'à ce que tout tienne.
  const k = Math.max(1, parSeanceMax);
  const intros = new Map<number, number>();
  for (const c of r) if (c.type === 'nouveaute') intros.set(c.etape, (intros.get(c.etape) ?? 0) + 1);
  const bilans = new Set(r.filter((c) => c.type === 'bilan').map((c) => c.etape));
  const commencee = (et: number) => creneaux.some((c) => c.type === 'nouveaute' && c.etape === et && etat.introduites.has(c.notion));
  const total = () => [...intros.values()].reduce((s, v) => s + Math.ceil(v / k), 0) + bilans.size;
  const candidates = r
    .flatMap((c, i) => (c.type === 'nouveaute' ? [{ c, i }] : []))
    .sort((a, b) => importance(a.c.notion) - importance(b.c.notion) || b.i - a.i);
  const survol = new Set<string>();
  for (const { c } of candidates) {
    if (total() <= joursMax) break;
    if (c.type !== 'nouveaute') continue;
    survol.add(c.notion);
    const reste = intros.get(c.etape)! - 1;
    intros.set(c.etape, reste);
    if (reste === 0 && !commencee(c.etape)) bilans.delete(c.etape);
  }
  // Plus aucun jour : les bilans en attente tombent aussi, du dernier au premier.
  for (const et of [...bilans].sort((a, b) => b - a)) {
    if (total() <= joursMax) break;
    bilans.delete(et);
  }
  const final = r.filter((c) => (c.type === 'nouveaute' ? !survol.has(c.notion) : c.type !== 'bilan' || bilans.has(c.etape)));
  return { groupes: grouper(final, k), survol: [...survol], parSeance: k };
}

/** Notions nouvelles au plus par séance, selon le temps du jour (une fiche ≈ 10 à 15 min). */
export function nouveautesMaxParSeance(minutes: number): number {
  if (minutes >= 40) return 3;
  if (minutes >= 25) return 2;
  return 1;
}
