/**
 * Contexte de calcul partagé par le plan, les ajustements et les suggestions :
 * tout ce qui se déduit une fois de l'entrée (périmètre, index de l'historique, poids, faiblesses).
 */
import type { Activite, Domaine, EtapeParcours, Geste, Jour, Notion, ProfilEpreuves, TypeActivite } from '$lib/types';
import { activitesDe } from '$lib/contenus/base';
import { ecartJours, versDate } from '$lib/outils/dates';
import type { EntreeMoteur } from './contrat';
import { avant, echecsConsecutifs, faiblesseDomaine, indexerHistorique, parDomaine, type Historique } from './historique';
import { etapesDuPerimetre, profilActif } from './perimetre';
import { niveauNotion } from './progression';

export const GESTES_ECRITS_ORAUX: readonly Geste[] = ['rediger-preuve', 'expliquer-oral'];

export interface Contexte {
  e: EntreeMoteur;
  profil: ProfilEpreuves;
  etapes: EtapeParcours[];
  /** notion → index de son étape */
  etapeDe: Map<string, number>;
  /** Notions du périmètre, dans l'ordre du parcours. */
  ordre: string[];
  rang: Map<string, number>;
  h: Historique;
  /** Notions qui sont prérequis d'une autre notion du périmètre. */
  prerequisUtiles: Set<string>;
  activites(notion: string): Activite[];
  exercices(notion: string): Activite[];
  /** Activités du profil par type (annales, démonstrations, oraux…), hors cartes. */
  parType: Map<TypeActivite, Activite[]>;
  poids(domaine: Domaine): number;
  /** Faiblesse mesurée d'une notion (0,1 = solide, jusqu'à 2 après des échecs répétés), d'après les tentatives avant `jourReference`. */
  faiblesse(notion: string): number;
  faiblesseDomaine(domaine: Domaine): number;
  /** Première tentative sur une activité (pour préférer l'inédit). */
  premiereTentative(activite: string): Jour | undefined;
  notion(id: string): Notion | undefined;
  /** Numéro de jour (entier) pour des écarts rapides. */
  num(jour: Jour): number;
  jourReference: Jour;
}

export function preparerContexte(e: EntreeMoteur, jourReference: Jour = e.aujourdhui): Contexte | undefined {
  const profil = profilActif(e.base, e.reglages);
  if (!profil) return undefined;
  const etapes = etapesDuPerimetre(e.base, e.reglages);
  const etapeDe = new Map<string, number>();
  const ordre: string[] = [];
  etapes.forEach((et, i) => et.notions.forEach((n) => (etapeDe.set(n, i), ordre.push(n))));
  const rang = new Map(ordre.map((n, i) => [n, i]));
  const h = indexerHistorique(e.tentatives, e.statutsSeances);

  const prerequisUtiles = new Set<string>();
  for (const id of ordre) for (const p of e.base.notions.get(id)?.prerequis ?? []) prerequisUtiles.add(p);

  const cacheAct = new Map<string, Activite[]>();
  const activites = (notion: string) => {
    let l = cacheAct.get(notion);
    if (!l) cacheAct.set(notion, (l = activitesDe(e.base, notion, profil.id)));
    return l;
  };
  const cacheEx = new Map<string, Activite[]>();
  const exercices = (notion: string) => {
    let l = cacheEx.get(notion);
    if (!l) cacheEx.set(notion, (l = activites(notion).filter((a) => a.type !== 'flashcard')));
    return l;
  };

  const parType = new Map<TypeActivite, Activite[]>();
  for (const a of e.base.activites.values()) {
    if (a.type === 'flashcard') continue;
    if (a.profils.length && !a.profils.includes(profil.id)) continue;
    const l = parType.get(a.type);
    if (l) l.push(a);
    else parType.set(a.type, [a]);
  }

  const domaineDe = (n: string) => e.base.notions.get(n)?.domaine;
  const tentativesDomaine = parDomaine(h, domaineDe, jourReference);
  const faiblesseDom = new Map<Domaine, number>();
  const cacheFaiblesse = new Map<string, number>();
  const nums = new Map<Jour, number>();

  return {
    e,
    profil,
    etapes,
    etapeDe,
    ordre,
    rang,
    h,
    prerequisUtiles,
    activites,
    exercices,
    parType,
    poids: (d) => profil.poidsDomaines[d] ?? 1,
    faiblesseDomaine(d) {
      let f = faiblesseDom.get(d);
      if (f == null) faiblesseDom.set(d, (f = faiblesseDomaine(tentativesDomaine.get(d) ?? [])));
      return f;
    },
    faiblesse(notion) {
      let f = cacheFaiblesse.get(notion);
      if (f == null) {
        const ts = avant(h.parNotion.get(notion), jourReference);
        const base = { 'non-aborde': 1, aborde: 0.8, 'en-cours': 0.5, acquis: 0.1 }[niveauNotion(ts).niveau];
        f = base + Math.min(1, 0.4 * echecsConsecutifs(ts));
        cacheFaiblesse.set(notion, f);
      }
      return f;
    },
    premiereTentative: (a) => h.parActivite.get(a)?.[0]?.jour,
    notion: (id) => e.base.notions.get(id),
    num(jour) {
      let n = nums.get(jour);
      if (n == null) nums.set(jour, (n = Math.round(versDate(jour).getTime() / 86_400_000)));
      return n;
    },
    jourReference
  };
}

/** Écart en jours (b − a), via le cache du contexte. */
export function ecart(ctx: Contexte | undefined, a: Jour, b: Jour): number {
  return ctx ? ctx.num(b) - ctx.num(a) : ecartJours(a, b);
}
