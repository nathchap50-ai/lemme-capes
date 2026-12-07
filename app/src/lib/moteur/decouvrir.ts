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
 * 2. on introduit deux, puis trois notions par séance (la première reste la notion principale) ;
 * 3. on allonge Découvrir (jusqu'à garder le minimum de Croiser et de Sujets) ;
 * 4. en dernier recours, certaines notions sont vues en survol, et on dit lesquelles : chaque étape
 *    garde au moins un jour, son bilan cède d'abord sa place, puis ses notions les moins importantes.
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

/** Une étape d'une seule notion n'a pas de bilan : la séance de la notion en tient lieu. */
export const aUnBilan = (et: EtapeParcours): boolean => et.notions.length > 1;

/** Nombre de séances d'une Découvrir sans révision, à `parSeance` notions par séance (un bilan par étape). */
export function besoinMinimal(etapes: EtapeParcours[], parSeance = 1): number {
  const k = Math.max(1, parSeance);
  return etapes.reduce((s, et) => s + Math.ceil(et.notions.length / k) + (aUnBilan(et) ? 1 : 0), 0);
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
    if (aUnBilan(et)) res.push({ type: 'bilan', etape: i });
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
  importance: (notion: string) => number,
  /** Poids d'une notion de chaque étape (domaine, faiblesses), pour partager les jours en survol. */
  poidsParNotion: number[] = [],
  /** Au-delà de `joursMax`, jusqu'où Découvrir peut s'allonger pour garder un jour à chaque étape restante. */
  joursLimite = joursMax
): ResultatDecouvrir {
  let r = restants(creneaux, etat, new Set());
  if (r.length <= joursIdeal) return { groupes: grouper(r, 1), survol: [], parSeance: 1 };
  r = retirerRevisions(r, r.length - joursIdeal);
  if (r.length <= joursIdeal) return { groupes: grouper(r, 1), survol: [], parSeance: 1 };
  r = r.filter((c) => c.type !== 'revision');
  // Regrouper avant d'allonger : Croiser et Sujets gardent leur part tant que c'est possible.
  const kMax = Math.max(1, parSeanceMax);
  for (let k = 1; k <= kMax; k++) {
    if (besoin(r, k) <= joursIdeal) return { groupes: grouper(r, k), survol: [], parSeance: k };
  }
  if (besoin(r, kMax) <= joursMax) return { groupes: grouper(r, kMax), survol: [], parSeance: kMax };

  // Survol : chaque étape garde au moins un jour, le reste est partagé selon le besoin et le poids.
  // Étapes commencées : au moins une notion déjà introduite (ou leur bilan seul reste à faire).
  const commencees = new Set<number>();
  for (const c of creneaux) if (c.type === 'nouveaute' && etat.introduites.has(c.notion)) commencees.add(c.etape);
  const aGarantir = new Set(r.filter((c) => !commencees.has(c.etape)).map((c) => c.etape)).size;
  const jours = Math.min(Math.max(joursMax, aGarantir), Math.max(joursMax, joursLimite));
  const final = survolerEquitablement(r, commencees, jours, kMax, importance, poidsParNotion);
  const gardees = new Set(final.flatMap((c) => (c.type === 'nouveaute' ? [c.notion] : [])));
  const survol = r.flatMap((c) => (c.type === 'nouveaute' && !gardees.has(c.notion) ? [c.notion] : []));
  return { groupes: grouper(final, kMax), survol, parSeance: kMax };
}

/**
 * Jours accordés à chaque étape quand tout ne tient pas : un jour d'abord à chaque étape `garantie`
 * (pas encore commencée), puis le reste au prorata du besoin restant × poids, sans dépasser le besoin.
 * Une étape commencée a déjà eu ses jours : ce qu'il en reste ne prend que sur ce partage.
 * S'il y a moins de jours que d'étapes garanties, les plus lourdes passent (à poids égal, la première).
 */
export function allouerJours(jours: number, besoins: number[], poids: number[], garanties: boolean[] = besoins.map(() => true)): number[] {
  const a = besoins.map(() => 0);
  const avecBesoin = besoins.map((_, i) => i).filter((i) => besoins[i] > 0);
  const aGarantir = avecBesoin.filter((i) => garanties[i]);
  if (aGarantir.length >= jours) {
    aGarantir.sort((x, y) => besoins[y] * poids[y] - besoins[x] * poids[x] || x - y);
    for (const i of aGarantir.slice(0, Math.max(0, jours))) a[i] = 1;
    return a;
  }
  for (const i of aGarantir) a[i] = 1;
  let reste = jours - aGarantir.length;
  while (reste > 0) {
    const actifs = avecBesoin.filter((i) => a[i] < besoins[i]);
    if (!actifs.length) break;
    const parts = repartir(reste, actifs.map((i) => (besoins[i] - a[i]) * poids[i]));
    let donne = 0;
    actifs.forEach((i, x) => {
      const d = Math.min(parts[x], besoins[i] - a[i]);
      a[i] += d;
      donne += d;
    });
    if (donne === 0) break;
    reste -= donne;
  }
  return a;
}

function survolerEquitablement(
  r: Creneau[],
  commencees: Set<number>,
  jours: number,
  k: number,
  importance: (notion: string) => number,
  poidsParNotion: number[]
): Creneau[] {
  const nbEtapes = Math.max(0, ...r.map((c) => c.etape + 1));
  const intros: string[][] = Array.from({ length: nbEtapes }, () => []);
  const bilan = Array.from({ length: nbEtapes }, () => false);
  for (const c of r) {
    if (c.type === 'nouveaute') intros[c.etape].push(c.notion);
    else if (c.type === 'bilan') bilan[c.etape] = true;
  }
  const besoins = intros.map((l, e) => Math.ceil(l.length / k) + (bilan[e] ? 1 : 0));
  const poids = intros.map((_, e) => poidsParNotion[e] ?? 1);
  const accordes = allouerJours(jours, besoins, poids, intros.map((_, e) => !commencees.has(e)));
  const gardees = new Set<string>();
  const bilansGardes = new Set<number>();
  accordes.forEach((a, e) => {
    if (a >= besoins[e]) {
      intros[e].forEach((n) => gardees.add(n));
      if (bilan[e]) bilansGardes.add(e);
      return;
    }
    // Pas assez de jours : le bilan cède sa place, puis les notions les moins importantes.
    const places = a * k;
    intros[e]
      .map((notion, i) => ({ notion, i, imp: importance(notion) }))
      .sort((x, y) => y.imp - x.imp || x.i - y.i)
      .slice(0, places)
      .forEach((x) => gardees.add(x.notion));
    if (a > 0 && intros[e].length === 0 && bilan[e]) bilansGardes.add(e);
  });
  return r.filter((c) => (c.type === 'nouveaute' ? gardees.has(c.notion) : c.type === 'bilan' && bilansGardes.has(c.etape)));
}

/** Notions nouvelles au plus par séance, selon le temps du jour (une fiche ≈ 10 à 15 min). */
export function nouveautesMaxParSeance(minutes: number): number {
  if (minutes >= 40) return 3;
  if (minutes >= 25) return 2;
  return 1;
}
