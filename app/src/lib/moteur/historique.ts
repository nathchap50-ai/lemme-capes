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
  /** Tentatives rattachées à chaque séance (par `seanceId`), dans l'ordre. */
  parSeance: Map<string, Tentative[]>;
  /** Horaires des séances (voir `EntreeMoteur.horairesSeances`). */
  horaires?: Record<string, { debut?: string; fin?: string; jour?: Jour }>;
}

export const idSeance = (jour: Jour): string => `seance-${jour}`;

export function indexerHistorique(tentatives: Tentative[], statuts?: Historique['statuts'], horaires?: Historique['horaires']): Historique {
  const tri = [...tentatives].sort((a, b) => a.jour.localeCompare(b.jour) || a.instant.localeCompare(b.instant));
  const parJour = new Map<Jour, Tentative[]>();
  const parNotion = new Map<string, Tentative[]>();
  const parActivite = new Map<string, Tentative[]>();
  const parSeance = new Map<string, Tentative[]>();
  const pousser = <K>(m: Map<K, Tentative[]>, k: K, t: Tentative) => {
    const l = m.get(k);
    if (l) l.push(t);
    else m.set(k, [t]);
  };
  for (const t of tri) {
    pousser(parJour, t.jour, t);
    pousser(parActivite, t.activiteId, t);
    if (t.seanceId) pousser(parSeance, t.seanceId, t);
    for (const n of new Set(t.notions)) pousser(parNotion, n, t);
  }
  const seances = new Set(parSeance.keys());
  return { tentatives: tri, parJour, joursActifs: [...parJour.keys()], parNotion, parActivite, seances, statuts, parSeance, horaires };
}

/**
 * Une séance a-t-elle été terminée ce jour-là, dans n'importe quel chemin (ancien format daté compris) ?
 * Le statut fourni par le lecteur fait foi ; sans lui, une tentative suffit.
 */
export function seanceFaite(h: Historique, jour: Jour): boolean {
  return joursDeSeancesFaites(h).has(jour);
}

const cacheJours = new WeakMap<Historique, Set<Jour>>();
/** Jours où au moins une séance a été terminée (tous chemins). */
export function joursDeSeancesFaites(h: Historique): Set<Jour> {
  let s = cacheJours.get(h);
  if (!s) cacheJours.set(h, (s = new Set(toutesLesSeancesFaites(h).map((x) => x.jour))));
  return s;
}

/** Une séance terminée (ou réputée faite d'après ses tentatives), quel que soit son chemin. */
export interface SeanceFaite {
  id: string;
  /** Jour où elle a été faite. */
  jour: Jour;
  /** Instant de début (ISO), pour ordonner les séances d'un même jour. */
  debut: string;
}

/** Séance au format daté d'avant les chemins (`seance-AAAA-MM-JJ`) : son jour, sinon `undefined`. */
export function jourDeSeanceDatee(id: string): Jour | undefined {
  const m = /^seance-(\d{4}-\d{2}-\d{2})$/.exec(id);
  return m ? m[1] : undefined;
}

const cacheFaites = new WeakMap<Historique, SeanceFaite[]>();
/**
 * Toutes les séances faites, dans l'ordre où elles ont été commencées.
 * Une séance est faite si son statut est « terminee », ou, sans statut, si une tentative s'y rattache.
 * Ancien format : une tentative de contexte « séance » sans `seanceId` vaut séance faite ce jour-là.
 */
export function toutesLesSeancesFaites(h: Historique): SeanceFaite[] {
  const deja = cacheFaites.get(h);
  if (deja) return deja;
  const ids = new Set<string>([...Object.keys(h.statuts ?? {}), ...h.parSeance.keys()]);
  for (const [jour, ts] of h.parJour) if (ts.some((t) => t.contexte === 'seance' && !t.seanceId)) ids.add(idSeance(jour));
  const res: SeanceFaite[] = [];
  for (const id of ids) {
    const statut = h.statuts?.[id];
    const ts = h.parSeance.get(id) ?? [];
    const datee = jourDeSeanceDatee(id);
    const sansId = datee ? (h.parJour.get(datee) ?? []).filter((t) => t.contexte === 'seance' && !t.seanceId) : [];
    const faite = statut ? statut === 'terminee' : ts.length > 0 || sansId.length > 0;
    if (!faite) continue;
    const toutes = ts.length ? ts : sansId;
    const horaires = h.horaires?.[id];
    const jour = toutes.at(-1)?.jour ?? horaires?.jour ?? datee ?? horaires?.debut?.slice(0, 10);
    if (!jour) continue;
    const debut = horaires?.debut ?? toutes[0]?.instant ?? `${jour}T00:00:00.000Z`;
    res.push({ id, jour, debut });
  }
  res.sort((a, b) => a.debut.localeCompare(b.debut) || a.id.localeCompare(b.id));
  cacheFaites.set(h, res);
  return res;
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
