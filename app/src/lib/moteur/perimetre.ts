/**
 * Périmètre du plan : profil préparé, notions couvertes, ordre des étapes et des notions.
 * Profil « indécis » : socle commun aux deux voies, avec un rappel de choisir avant fin janvier (docs/02).
 */
import type { BaseContenus, DefinitionChemin, EtapeParcours, Jour, Notion, Parcours, ProfilEpreuves, Reglages } from '$lib/types';
import { ecartJours, formatJourMois } from '$lib/outils/dates';
import { cheminsDuProfil, choisirChemin } from './chemins';

/** Profil préparé ; « indécis » = profil bac+5 restreint au socle commun (mêmes dates d'écrits). */
export function profilActif(base: BaseContenus, reglages: Reglages): ProfilEpreuves | undefined {
  if (reglages.concours !== 'indecis') return base.profils.get(reglages.concours);
  return [...base.profils.values()].sort((a, b) => a.voie.localeCompare(b.voie) || a.id.localeCompare(b.id)).at(-1);
}

export function parcoursActif(base: BaseContenus, reglages: Reglages): Parcours | undefined {
  const p = profilActif(base, reglages);
  return p ? base.parcours.get(p.id) : undefined;
}

/** La notion fait-elle partie du programme de ce profil ? (listes vides = pas de restriction) */
export function notionDansProfil(n: Notion, p: ProfilEpreuves): boolean {
  if (n.profils.length && !n.profils.includes(p.id)) return false;
  if (n.programmes.length && p.programmes.length && !n.programmes.some((x) => p.programmes.includes(x))) return false;
  return true;
}

/** Notion du socle commun : au programme de tous les profils connus. */
export function notionDuSocle(base: BaseContenus, n: Notion): boolean {
  for (const p of base.profils.values()) if (!notionDansProfil(n, p)) return false;
  return true;
}

/** Filtre de périmètre selon les réglages (profil choisi, ou socle commun si indécis). */
export function filtrePerimetre(base: BaseContenus, reglages: Reglages): (n: Notion) => boolean {
  const profil = profilActif(base, reglages);
  if (reglages.concours === 'indecis') return (n) => notionDuSocle(base, n);
  return (n) => !profil || notionDansProfil(n, profil);
}

/**
 * Ordonne les notions d'une étape selon leurs prérequis internes à l'étape (tri topologique stable :
 * à égalité, l'ordre du parcours). Un cycle éventuel est rompu dans l'ordre du parcours.
 */
export function ordonnerParPrerequis(ids: string[], notions: Map<string, Notion>): string[] {
  const dans = new Set(ids);
  const restants = new Map<string, Set<string>>();
  for (const id of ids) restants.set(id, new Set((notions.get(id)?.prerequis ?? []).filter((p) => dans.has(p) && p !== id)));
  const res: string[] = [];
  const places = new Set<string>();
  while (res.length < ids.length) {
    let suivant = ids.find((id) => !places.has(id) && [...restants.get(id)!].every((p) => places.has(p)));
    suivant ??= ids.find((id) => !places.has(id))!;
    res.push(suivant);
    places.add(suivant);
  }
  return res;
}

/** Le chemin calculé : celui demandé, sinon le chemin principal des réglages, sinon le chemin par défaut. */
export function cheminActif(base: BaseContenus, reglages: Reglages, id?: string): DefinitionChemin | undefined {
  const profil = profilActif(base, reglages);
  return profil ? choisirChemin(cheminsDuProfil(base, profil), reglages, id) : undefined;
}

/**
 * Étapes du chemin limitées au périmètre, notions dans l'ordre des prérequis ; étapes vides retirées.
 * Les bases du collège et du lycée (réputées acquises) n'ont pas de séance, sauf dans un chemin
 * « enseigner », où elles reviennent sous l'angle de leur enseignement.
 */
export function etapesDuPerimetre(base: BaseContenus, reglages: Reglages, chemin?: string): EtapeParcours[] {
  const profil = profilActif(base, reglages);
  if (!profil) return [];
  const tous = cheminsDuProfil(base, profil);
  const def = choisirChemin(tous, reglages, chemin);
  const bases = new Set(def.angle === 'enseigner' ? [] : tous.bases);
  const garde = filtrePerimetre(base, reglages);
  const vues = new Set<string>();
  const res: EtapeParcours[] = [];
  for (const et of def.etapes) {
    const ids = et.notions.filter((id) => {
      const n = base.notions.get(id);
      if (!n || !garde(n) || vues.has(id) || bases.has(id)) return false;
      vues.add(id);
      return true;
    });
    if (ids.length) res.push({ ...et, notions: ordonnerParPrerequis(ids, base.notions) });
  }
  return res;
}

/** Date limite pour choisir sa voie : fin janvier de l'année de la session. */
export function dateLimiteChoix(profil: Pick<ProfilEpreuves, 'session'>): Jour {
  return `${profil.session}-01-31`;
}

/** Rappel affiché tant que le candidat n'a pas choisi sa voie. */
export function rappelChoix(base: BaseContenus, reglages: Reglages, aujourdhui: Jour): { avant: Jour; joursRestants: number; message: string } | undefined {
  if (reglages.concours !== 'indecis') return undefined;
  const profil = profilActif(base, reglages);
  if (!profil) return undefined;
  const avant = dateLimiteChoix(profil);
  const joursRestants = ecartJours(aujourdhui, avant);
  const message =
    joursRestants >= 0
      ? `Choisis ta voie (bac+3 ou bac+5) avant le ${formatJourMois(avant)}. D'ici là, le plan ne couvre que le socle commun aux deux concours.`
      : `La date prévue pour choisir ta voie est passée. Le plan ne couvre encore que le socle commun : tu peux choisir dans les réglages.`;
  return { avant, joursRestants, message };
}
