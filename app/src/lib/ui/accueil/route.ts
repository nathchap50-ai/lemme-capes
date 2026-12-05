/**
 * Géométrie de « la route sur la feuille » (onglet Mon chemin, docs/08 § 8.4, animation 2).
 * On place les jalons du parcours de bas en haut d'une feuille : départ, étapes, phases suivantes, écrits.
 * La route serpente d'un jalon à l'autre ; la partie déjà parcourue est tracée à l'encre.
 */
import type { EtapePlanifiee, Jour, Phase, Plan } from '$lib/types';

export const LARGEUR_FEUILLE = 1000;
/** Écart vertical entre deux jalons, en pixels de feuille. */
export const ESPACEMENT = 260;
const MARGE_BAS = 60;
const MARGE_HAUT = 60;
/** Amplitude des virages de la route. */
const VIRAGE = 220;
/** Petits décalages pour que la route ne paraisse pas tirée à la règle. */
const DECALAGES = [0, 0, 20, -20, 40, -20, 0, 30, -30, 10];

export type StatutJalon = 'faite' | 'courante' | 'a-venir';

export interface Jalon {
  id: string;
  type: 'depart' | 'etape' | 'phase' | 'ecrits';
  titre: string;
  numero?: number;
  statut: StatutJalon;
  x: number;
  y: number;
  /** Côté du panneau par rapport à la route. */
  cote: 'gauche' | 'droite';
  etape?: EtapePlanifiee;
  phase?: Phase;
}

export interface Route {
  largeur: number;
  hauteur: number;
  jalons: Jalon[];
  /** Index du jalon courant (repère « aujourd'hui »). */
  courant: number;
  /** Toute la route (chaussée), le tronçon parcouru (encre), le tronçon à venir (crayon). */
  chemins: { route: string; fait: string; avenir: string };
}

/** Index du jalon où l'on se trouve aujourd'hui. */
function indexCourant(types: { type: Jalon['type']; etape?: EtapePlanifiee; phase?: Phase }[], aujourdhui: Jour, dateEcrits: Jour): number {
  if (aujourdhui >= dateEcrits) return types.length - 1;
  const iEtape = types.findIndex((t) => t.etape && t.etape.statut === 'en-cours');
  if (iEtape >= 0) return iEtape;
  const iPhase = types.findIndex((t) => t.phase && t.phase.debut <= aujourdhui && aujourdhui <= t.phase.fin);
  if (iPhase >= 0) return iPhase;
  // Entre deux jalons (jour libre entre deux étapes, marge avant les écrits) : le dernier jalon atteint.
  let dernier = 0;
  types.forEach((t, i) => {
    const debut = t.etape?.debut ?? t.phase?.debut;
    if (debut && debut <= aujourdhui) dernier = i;
  });
  return dernier;
}

export function construireRoute(plan: Plan, aujourdhui: Jour, dateEcrits: Jour): Route {
  const phasesSuivantes = plan.phases.filter((p) => p.id !== 'decouvrir');
  const bruts: Omit<Jalon, 'x' | 'y' | 'cote' | 'statut'>[] = [
    { id: 'depart', type: 'depart', titre: 'Départ' },
    ...plan.etapes.map((e) => ({ id: `etape-${e.id}`, type: 'etape' as const, titre: e.titre, numero: e.numero, etape: e })),
    ...phasesSuivantes.map((p) => ({ id: `phase-${p.id}`, type: 'phase' as const, titre: p.id === 'croiser' ? 'Croiser les chapitres' : 'Sujets en conditions réelles', phase: p })),
    { id: 'ecrits', type: 'ecrits', titre: 'Écrits' }
  ];
  const courant = indexCourant(bruts, aujourdhui, dateEcrits);
  const n = bruts.length;
  const hauteur = MARGE_BAS + MARGE_HAUT + (n - 1) * ESPACEMENT;
  const jalons: Jalon[] = bruts.map((b, i) => ({
    ...b,
    statut: i < courant ? 'faite' : i === courant ? 'courante' : 'a-venir',
    x: LARGEUR_FEUILLE / 2 + DECALAGES[i % DECALAGES.length],
    y: hauteur - MARGE_BAS - i * ESPACEMENT,
    cote: i % 2 === 1 ? 'droite' : 'gauche'
  }));
  // Le panneau des écrits se place à droite du fanion.
  jalons[n - 1].cote = 'droite';

  const segment = (i: number) => {
    const a = jalons[i];
    const b = jalons[i + 1];
    const s = i % 2 === 0 ? -1 : 1;
    const c1 = `${a.x + s * VIRAGE} ${a.y - ESPACEMENT * 0.3}`;
    const c2 = `${b.x + s * VIRAGE} ${b.y + ESPACEMENT * 0.3}`;
    return `C ${c1}, ${c2}, ${b.x} ${b.y}`;
  };
  const trace = (de: number, a: number) => {
    if (a <= de) return '';
    let d = `M ${jalons[de].x} ${jalons[de].y}`;
    for (let i = de; i < a; i++) d += ` ${segment(i)}`;
    return d;
  };
  return {
    largeur: LARGEUR_FEUILLE,
    hauteur,
    jalons,
    courant,
    chemins: { route: trace(0, n - 1), fait: trace(0, courant), avenir: trace(courant, n - 1) }
  };
}
