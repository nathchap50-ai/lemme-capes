/**
 * Logique pure de la page Progression : notions du périmètre, chemin de chaque domaine,
 * liens « À retravailler », détails des confusions dépassées.
 */
import { filtrePerimetre, parcoursActif } from '$lib/moteur/perimetre';
import { DOMAINES, type BaseContenus, type Domaine, type Jour, type NiveauMaitrise, type Notion, type Progression, type Reglages, type Tentative } from '$lib/types';

const RANG: Record<NiveauMaitrise, number> = { acquis: 3, 'en-cours': 2, aborde: 1, 'non-aborde': 0 };

export interface PointNotion {
  id: string;
  titre: string;
  niveau: NiveauMaitrise;
}

export interface CheminDomaine {
  domaine: Domaine;
  points: PointNotion[];
  acquis: number;
  enCours: number;
  aborde: number;
  aVenir: number;
}

/** Ordre des notions dans le parcours actif (sinon, ordre alphabétique). */
export function ordreParcours(base: BaseContenus, reglages: Reglages): Map<string, number> {
  const ordre = new Map<string, number>();
  for (const e of parcoursActif(base, reglages)?.etapes ?? []) for (const id of e.notions) if (!ordre.has(id)) ordre.set(id, ordre.size);
  return ordre;
}

/**
 * Le chemin de chaque domaine du périmètre : un point par notion, les plus avancées d'abord
 * (acquises, en cours, abordées, puis à venir), dans l'ordre du parcours à niveau égal.
 */
export function cheminsParDomaine(base: BaseContenus, reglages: Reglages, niveaux: Record<string, NiveauMaitrise>): CheminDomaine[] {
  const dans = filtrePerimetre(base, reglages);
  const ordre = ordreParcours(base, reglages);
  const rangParcours = (n: Notion) => ordre.get(n.id) ?? Number.MAX_SAFE_INTEGER;
  const parDomaine = new Map<Domaine, Notion[]>();
  for (const n of base.notions.values()) {
    if (!dans(n)) continue;
    parDomaine.set(n.domaine, [...(parDomaine.get(n.domaine) ?? []), n]);
  }
  const res: CheminDomaine[] = [];
  for (const d of DOMAINES) {
    const ns = parDomaine.get(d);
    if (!ns?.length) continue;
    const niveau = (n: Notion) => niveaux[n.id] ?? 'non-aborde';
    const points = ns
      .sort((a, b) => RANG[niveau(b)] - RANG[niveau(a)] || rangParcours(a) - rangParcours(b) || a.titre.localeCompare(b.titre, 'fr'))
      .map((n) => ({ id: n.id, titre: n.titre, niveau: niveau(n) }));
    const compte = (v: NiveauMaitrise) => points.filter((p) => p.niveau === v).length;
    res.push({ domaine: d, points, acquis: compte('acquis'), enCours: compte('en-cours'), aborde: compte('aborde'), aVenir: compte('non-aborde') });
  }
  return res;
}

const pluriel = (n: number, s: string, p: string) => `${n} ${n > 1 ? p : s}`;

/** Résumé lisible d'un chemin (« 6 acquises, 3 en cours, 2 abordées, 3 à venir »). */
export function resumeChemin(c: Pick<CheminDomaine, 'acquis' | 'enCours' | 'aborde' | 'aVenir'>): string {
  const parts = [];
  if (c.acquis) parts.push(pluriel(c.acquis, 'acquise', 'acquises'));
  if (c.enCours) parts.push(`${c.enCours} en cours`);
  if (c.aborde) parts.push(pluriel(c.aborde, 'abordée', 'abordées'));
  if (c.aVenir) parts.push(`${c.aVenir} à venir`);
  return parts.join(', ') || 'aucune notion';
}

/** Totaux de l'en-tête : notions acquises, abordées (à un niveau quelconque) et au programme. */
export function totaux(chemins: CheminDomaine[]): { acquis: number; abordees: number; total: number } {
  let acquis = 0;
  let abordees = 0;
  let total = 0;
  for (const c of chemins) {
    acquis += c.acquis;
    abordees += c.acquis + c.enCours + c.aborde;
    total += c.points.length;
  }
  return { acquis, abordees, total };
}

/** Où mène une ligne « À retravailler » : l'activité à retenter, la fiche, ou une série sur la notion. */
export function lienARetravailler(item: Progression['aRetravailler'][number]): string {
  const c = encodeURIComponent(item.cible);
  if (item.action === 'Revoir la fiche') return `/notions/${c}`;
  if (item.action === "S'entraîner") return `/entrainement?notion=${c}`;
  return `/entrainement?cible=${c}`;
}

/** Domaine concerné par une cible (notion ou activité), pour le surtitre de la carte. */
export function domaineDeCible(base: BaseContenus, cible: string): Domaine | undefined {
  const n = base.notions.get(cible);
  if (n) return n.domaine;
  const a = base.activites.get(cible);
  return a?.notions.map((id) => base.notions.get(id)?.domaine).find((d) => !!d);
}

/** Réussites seules, depuis le jour donné, sur des activités qui mettent la confusion à l'épreuve. */
export function reussitesDepuis(base: BaseContenus, tentatives: Tentative[], confusion: string, depuis: Jour): number {
  return tentatives.filter(
    (t) => t.jour >= depuis && t.resultat === 'reussi' && t.autonomie === 'seul' && (base.activites.get(t.activiteId)?.confusions ?? []).includes(confusion)
  ).length;
}

/** Libellés des niveaux pour la légende et les lecteurs d'écran. */
export const LIBELLES_CHEMIN: Record<NiveauMaitrise, string> = { acquis: 'acquis', 'en-cours': 'en cours', aborde: 'abordé', 'non-aborde': 'à venir' };
