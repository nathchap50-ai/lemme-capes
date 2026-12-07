/**
 * Contexte de calcul partagé par le plan, les ajustements et les suggestions :
 * tout ce qui se déduit une fois de l'entrée (périmètre, index de l'historique, poids, faiblesses).
 */
import type { Activite, DefinitionChemin, Domaine, EtapeParcours, Geste, Jour, Notion, ProfilEpreuves, Tentative, TypeActivite } from '$lib/types';
import { activitesDe } from '$lib/contenus/base';
import { ecartJours, versDate } from '$lib/outils/dates';
import type { EntreeMoteur } from './contrat';
import { avant, echecsConsecutifs, faiblesseDomaine, indexerHistorique, parDomaine, type Historique } from './historique';
import { cheminParDefaut, cheminsDuProfil, choisirChemin, seancesDuChemin, type SeancesDuChemin } from './chemins';
import { etapesDuPerimetre, profilActif } from './perimetre';
import { niveauNotion } from './progression';

export const GESTES_ECRITS_ORAUX: readonly Geste[] = ['rediger-preuve', 'expliquer-oral'];

export interface Contexte {
  e: EntreeMoteur;
  profil: ProfilEpreuves;
  /** Le chemin calculé. */
  chemin: DefinitionChemin;
  /** Notions du lycée vues en rappel court, puis au niveau concours (pas de découverte). */
  rappels: Set<string>;
  /** Séances faites (et en cours) dans ce chemin. */
  seances: SeancesDuChemin;
  etapes: EtapeParcours[];
  /** notion → index de son étape */
  etapeDe: Map<string, number>;
  /** Notions du périmètre, dans l'ordre du parcours. */
  ordre: string[];
  rang: Map<string, number>;
  /**
   * Une notion hors de ce chemin peut-elle figurer dans un exercice ? Oui si elle est au programme du
   * profil (parcours, bases, rappels) : une autre partie du programme, pas celui d'un autre concours.
   */
  horsChemin(notion: string): boolean;
  /**
   * Une activité convient-elle aux épreuves du chemin ? Une question d'annale n'est proposée que si
   * son épreuve est visée par le chemin (pas de question d'écrit dans un chemin d'oral).
   */
  pourLeChemin(a: Activite): boolean;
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
  const tous = cheminsDuProfil(e.base, profil);
  const chemin = choisirChemin(tous, e.reglages, e.chemin);
  const etapes = etapesDuPerimetre(e.base, e.reglages, chemin.id);
  const etapeDe = new Map<string, number>();
  const ordre: string[] = [];
  etapes.forEach((et, i) => et.notions.forEach((n) => (etapeDe.set(n, i), ordre.push(n))));
  const rang = new Map(ordre.map((n, i) => [n, i]));
  const h = indexerHistorique(e.tentatives, e.statutsSeances, e.horairesSeances);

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
  // Épreuve de chaque question d'annale rattachée à un sujet.
  const epreuveQuestion = new Map<string, string>();
  for (const [id, qs] of e.base.questionsParAnnale ?? []) {
    const ep = e.base.annales?.get(id)?.epreuve;
    if (ep) for (const q of qs) epreuveQuestion.set(q, ep);
  }
  const epreuvesChemin = new Set(chemin.epreuves);
  const ecrits = new Set(profil.epreuves.filter((x) => x.type === 'ecrit').map((x) => x.id));
  const cheminAvecEcrit = epreuvesChemin.size === 0 || chemin.epreuves.some((x) => ecrits.has(x));
  const pourLeChemin = (a: Activite) => {
    if (a.type !== 'annale-question' || epreuvesChemin.size === 0) return true;
    const ep = epreuveQuestion.get(a.id);
    return ep ? epreuvesChemin.has(ep) : cheminAvecEcrit;
  };
  const duProfil = new Set<string>([...tous.bases, ...tous.rappels, ...(e.base.parcours.get(profil.id)?.etapes ?? []).flatMap((et) => et.notions)]);

  return {
    e,
    profil,
    chemin,
    rappels: new Set(tous.rappels),
    seances: seancesDuChemin(h, chemin.id, cheminParDefaut(tous).id),
    etapes,
    etapeDe,
    ordre,
    rang,
    horsChemin: (n) => !rang.has(n) && duProfil.has(n),
    pourLeChemin,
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

/** Tentatives de chaque domaine sur tout l'historique (calculé une fois par historique). */
const domainesCache = new WeakMap<Historique, Map<Domaine, Tentative[]>>();

/**
 * Le même contexte, tel qu'il était avant l'instant `debut` : les mesures qui dépendent de l'histoire
 * (faiblesses, inédit) ne voient que les tentatives antérieures. Le périmètre, les index de contenus et
 * l'historique complet (`h`) sont partagés : c'est léger, pour recomposer une séance déjà faite.
 */
export function contexteAnterieur(ctx: Contexte, debut: string, jourReference: Jour): Contexte {
  const h = ctx.h;
  const anterieure = (t: Tentative) => t.instant < debut && t.jour < jourReference;
  let domaines = domainesCache.get(h);
  if (!domaines) domainesCache.set(h, (domaines = parDomaine(h, (n) => ctx.e.base.notions.get(n)?.domaine, '9999-12-31')));
  const faiblesseDom = new Map<Domaine, number>();
  const cacheFaiblesse = new Map<string, number>();
  return {
    ...ctx,
    faiblesseDomaine(d) {
      let f = faiblesseDom.get(d);
      if (f == null) faiblesseDom.set(d, (f = faiblesseDomaine((domaines!.get(d) ?? []).filter(anterieure))));
      return f;
    },
    faiblesse(notion) {
      let f = cacheFaiblesse.get(notion);
      if (f == null) {
        const ts = (h.parNotion.get(notion) ?? []).filter(anterieure);
        const base = { 'non-aborde': 1, aborde: 0.8, 'en-cours': 0.5, acquis: 0.1 }[niveauNotion(ts).niveau];
        f = base + Math.min(1, 0.4 * echecsConsecutifs(ts));
        cacheFaiblesse.set(notion, f);
      }
      return f;
    },
    premiereTentative: (a) => h.parActivite.get(a)?.find(anterieure)?.jour,
    jourReference
  };
}

/** Écart en jours (b − a), via le cache du contexte. */
export function ecart(ctx: Contexte | undefined, a: Jour, b: Jour): number {
  return ctx ? ctx.num(b) - ctx.num(a) : ecartJours(a, b);
}
