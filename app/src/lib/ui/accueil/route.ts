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
function indexCourant(types: { type: Jalon['type']; etape?: EtapePlanifiee; phase?: Phase }[], aujourdhui: Jour, dateEcrits: Jour, phaseProchaine?: Phase['id']): number {
  if (aujourdhui >= dateEcrits) return types.length - 1;
  const iEtape = types.findIndex((t) => t.etape && t.etape.statut === 'en-cours');
  if (iEtape >= 0) return iEtape;
  // Les séances ne sont pas datées : on est là où en est la prochaine séance.
  if (phaseProchaine && phaseProchaine !== 'decouvrir') {
    const i = types.findIndex((t) => t.phase?.id === phaseProchaine);
    if (i >= 0) return i;
  }
  if (phaseProchaine === 'decouvrir') {
    const i = types.findIndex((t) => t.etape && t.etape.statut === 'a-venir');
    if (i >= 0) return i;
  }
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
    ...phasesSuivantes.map((p) => ({ id: `phase-${p.id}`, type: 'phase' as const, titre: p.id === 'croiser' ? 'Mélanger les chapitres' : 'Sujets en conditions réelles', phase: p })),
    { id: 'ecrits', type: 'ecrits', titre: 'Écrits' }
  ];
  const courant = indexCourant(bruts, aujourdhui, dateEcrits, plan.prochaine?.phase);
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

/* ------------------------------------------------------------------ */
/* Se déplacer sur la feuille                                          */
/* ------------------------------------------------------------------ */

/** Inclinaison de la feuille (degrés) : doit suivre `rotateX` dans RouteFeuille.svelte. */
export const INCLINAISON = 58;
/** Pas d'un appui sur une flèche du clavier, en pixels de feuille. */
export const PAS_CLAVIER = 160;
/** Au-delà de ce déplacement du pointeur (pixels d'écran), un appui devient un glisser, pas un clic. */
export const SEUIL_GLISSER = 6;

export interface Decalage {
  x: number;
  y: number;
}

/**
 * Convertit un mouvement à l'écran en déplacement du point regardé sur la feuille.
 * La feuille suit le geste : tirer vers le bas fait voir plus loin sur la route.
 * À l'écran, une longueur de la feuille dans le sens de la profondeur est raccourcie par l'inclinaison.
 */
export function decalageDepuisEcran(dx: number, dy: number): Decalage {
  const raccourci = Math.cos((INCLINAISON * Math.PI) / 180);
  return { x: -dx, y: -dy / raccourci };
}

/** Garde le point regardé sur la feuille (avec une petite marge au-delà du départ et des écrits). */
export function bornerDecalage(route: Route, d: Decalage): Decalage {
  const centre = route.jalons[route.courant];
  const marge = ESPACEMENT / 2;
  const x = Math.min(route.largeur / 2, Math.max(-route.largeur / 2, d.x));
  const yMin = -marge - centre.y;
  const yMax = route.hauteur + marge - centre.y;
  return { x: Math.round(x), y: Math.round(Math.min(yMax, Math.max(yMin, d.y))) };
}

/** Le déplacement d'une flèche du clavier, ou `null` pour une autre touche. */
export function decalageClavier(touche: string): Decalage | null {
  switch (touche) {
    case 'ArrowUp':
      return { x: 0, y: -PAS_CLAVIER };
    case 'ArrowDown':
      return { x: 0, y: PAS_CLAVIER };
    case 'ArrowLeft':
      return { x: -PAS_CLAVIER, y: 0 };
    case 'ArrowRight':
      return { x: PAS_CLAVIER, y: 0 };
    default:
      return null;
  }
}
