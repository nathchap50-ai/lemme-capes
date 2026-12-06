/**
 * Index de l'historique des tentatives, construit une fois par calcul : le moteur ne parcourt
 * jamais toute la liste des tentatives dans une boucle (performances, docs/04).
 */
import type { Domaine, Jour, Tentative } from '$lib/types';

export interface Historique {
  /** Tentatives triées par instant. */
  tentatives: Tentative[];
  parJour: Map<Jour, Tentative[]>;
  /** Jours avec au moins une tentative, triés. */
  joursActifs: Jour[];
  parNotion: Map<string, Tentative[]>;
  parActivite: Map<string, Tentative[]>;
  /** Identifiants de séances référencées par au moins une tentative. */
  seances: Set<string>;
  /** Statuts connus des séances (voir `EntreeMoteur.statutsSeances`). */
  statuts?: Record<string, 'en-cours' | 'terminee'>;
}

export const idSeance = (jour: Jour): string => `seance-${jour}`;

export function indexerHistorique(tentatives: Tentative[], statuts?: Historique['statuts']): Historique {
  const tri = [...tentatives].sort((a, b) => a.jour.localeCompare(b.jour) || a.instant.localeCompare(b.instant));
  const parJour = new Map<Jour, Tentative[]>();
  const parNotion = new Map<string, Tentative[]>();
  const parActivite = new Map<string, Tentative[]>();
  const pousser = <K>(m: Map<K, Tentative[]>, k: K, t: Tentative) => {
    const l = m.get(k);
    if (l) l.push(t);
    else m.set(k, [t]);
  };
  for (const t of tri) {
    pousser(parJour, t.jour, t);
    pousser(parActivite, t.activiteId, t);
    for (const n of new Set(t.notions)) pousser(parNotion, n, t);
  }
  const seances = new Set(tri.filter((t) => t.seanceId).map((t) => t.seanceId!));
  return { tentatives: tri, parJour, joursActifs: [...parJour.keys()], parNotion, parActivite, seances, statuts };
}

/** La séance de ce jour a-t-elle été faite ? Le statut fourni par le lecteur fait foi ; sans lui, une tentative suffit. */
export function seanceFaite(h: Historique, jour: Jour): boolean {
  const statut = h.statuts?.[idSeance(jour)];
  if (statut) return statut === 'terminee';
  if (h.seances.has(idSeance(jour))) return true;
  return h.parJour.get(jour)?.some((t) => t.contexte === 'seance' && !t.seanceId) ?? false;
}

/** La séance de ce jour a-t-elle commencé (statut connu, ou une tentative rattachée à la séance) ? */
export function seanceCommencee(h: Historique, jour: Jour): boolean {
  if (h.statuts?.[idSeance(jour)]) return true;
  if (h.seances.has(idSeance(jour))) return true;
  return h.parJour.get(jour)?.some((t) => t.contexte === 'seance') ?? false;
}

/** Tentatives strictement avant `jour` (la liste source est triée par jour). */
export function avant(ts: Tentative[] | undefined, jour: Jour): Tentative[] {
  if (!ts) return [];
  let i = ts.length;
  while (i > 0 && ts[i - 1].jour >= jour) i--;
  return i === ts.length ? ts : ts.slice(0, i);
}

/** Dernier jour d'exposition à la notion avant `jour`. */
export function derniereExposition(h: Historique, notion: string, jour: Jour): Jour | undefined {
  const ts = h.parNotion.get(notion);
  if (!ts) return undefined;
  for (let i = ts.length - 1; i >= 0; i--) if (ts[i].jour < jour) return ts[i].jour;
  return undefined;
}

/** Échecs sur la notion depuis la dernière réussite (tentatives données dans l'ordre). */
export function echecsConsecutifs(ts: Tentative[]): number {
  let n = 0;
  for (let i = ts.length - 1; i >= 0; i--) {
    if (ts[i].resultat === 'reussi') break;
    if (ts[i].resultat === 'echoue') n++;
  }
  return n;
}

/** Faiblesse mesurée d'un domaine, entre 0 et 1 : part d'échecs (un partiel compte pour moitié) sur les 30 dernières tentatives. */
export function faiblesseDomaine(ts: Tentative[]): number {
  const recentes = ts.slice(-30);
  if (recentes.length === 0) return 0;
  const rate = recentes.reduce((s, t) => s + (t.resultat === 'echoue' ? 1 : t.resultat === 'partiel' ? 0.5 : 0), 0);
  return rate / recentes.length;
}

/** Tentatives regroupées par domaine (via la notion principale de chaque tentative). */
export function parDomaine(h: Historique, domaineDe: (notion: string) => Domaine | undefined, jour: Jour): Map<Domaine, Tentative[]> {
  const m = new Map<Domaine, Tentative[]>();
  for (const t of h.tentatives) {
    if (t.jour >= jour) break;
    const d = t.notions[0] ? domaineDe(t.notions[0]) : undefined;
    if (!d) continue;
    const l = m.get(d);
    if (l) l.push(t);
    else m.set(d, [t]);
  }
  return m;
}
