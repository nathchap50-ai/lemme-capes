/**
 * Vérifie que le chemin ne fait pas travailler une notion avant de l'avoir présentée.
 *
 * Règle : pour chaque chemin réellement proposé (`contenus/chemins/`, sinon le parcours entier),
 * la notion principale d'une activité (la première de `notions`)
 * fixe son étape. Aucune autre notion de l'activité (`notions` ou `utilise`) ne doit appartenir
 * à une étape postérieure. Les notions absentes du parcours sont ignorées, comme les activités
 * dont la notion principale n'y figure pas. Les bases du collège et du lycée, réputées acquises,
 * sont retirées des chemins de mathématiques comme dans les séances (voir `etapesDuPerimetre`).
 *
 * Fonctions pures : aucune lecture de fichier ici (voir `ordre.test.ts`).
 */
import type { Activite, BaseContenus, Parcours } from '$lib/types';

/** Une activité qui s'appuie sur une notion présentée plus loin dans le chemin. */
export interface CasOrdre {
  profil: string;
  /** Chemin examiné (absent : le parcours entier, profil sans chemins). */
  idChemin?: string;
  activite: string;
  chemin: string;
  /** Notion principale de l'activité et son étape. */
  notion: string;
  etape: string;
  /** Notion utilisée trop tôt et son étape (postérieure). */
  utilisee: string;
  etapeUtilisee: string;
  /** D'où vient la notion fautive : liste `notions` ou `utilise`. */
  champ: 'notions' | 'utilise';
}

/** Rang de l'étape de chaque notion du parcours. */
export function rangsDesNotions(parcours: Parcours): Map<string, number> {
  const rangs = new Map<string, number>();
  parcours.etapes.forEach((e, i) => {
    for (const n of e.notions) if (!rangs.has(n)) rangs.set(n, i);
  });
  return rangs;
}

/** Cas d'une activité pour un parcours (vide si tout est dans l'ordre). */
export function casDeLActivite(a: Activite, parcours: Parcours, rangs = rangsDesNotions(parcours)): CasOrdre[] {
  const principale = a.notions[0];
  if (!principale) return [];
  const rang = rangs.get(principale);
  if (rang === undefined) return [];
  const res: CasOrdre[] = [];
  const examiner = (n: string, champ: CasOrdre['champ']) => {
    const r = rangs.get(n);
    if (r === undefined || r <= rang) return;
    res.push({
      profil: parcours.profil,
      activite: a.id,
      chemin: a.chemin,
      notion: principale,
      etape: parcours.etapes[rang].id,
      utilisee: n,
      etapeUtilisee: parcours.etapes[r].id,
      champ
    });
  };
  for (const n of a.notions.slice(1)) examiner(n, 'notions');
  for (const n of a.utilise ?? []) examiner(n, 'utilise');
  return res;
}

/** Les suites d'étapes réellement proposées : chaque chemin du profil, sinon le parcours entier. */
export function sequencesAVerifier(base: BaseContenus): { parcours: Parcours; idChemin?: string }[] {
  const res: { parcours: Parcours; idChemin?: string }[] = [];
  for (const p of base.parcours.values()) {
    const ch = base.chemins?.get(p.profil);
    if (!ch || ch.chemins.length === 0) {
      res.push({ parcours: p });
      continue;
    }
    for (const def of ch.chemins) {
      const bases = new Set(def.angle === 'enseigner' ? [] : ch.bases);
      const etapes = def.etapes
        .map((e) => ({ ...e, notions: e.notions.filter((n) => !bases.has(n)) }))
        .filter((e) => e.notions.length > 0);
      res.push({ parcours: { profil: p.profil, etapes }, idChemin: def.id });
    }
  }
  return res;
}

/** Tous les cas, pour tous les chemins de la base. */
export function verifierOrdre(base: BaseContenus): CasOrdre[] {
  const res: CasOrdre[] = [];
  for (const { parcours, idChemin } of sequencesAVerifier(base)) {
    const rangs = rangsDesNotions(parcours);
    for (const a of base.activites.values())
      for (const c of casDeLActivite(a, parcours, rangs)) res.push(idChemin ? { ...c, idChemin } : c);
  }
  return res;
}

/** Une ligne lisible par cas, pour le message d'échec du test. */
export function decrireCas(c: CasOrdre): string {
  return `${c.profil}${c.idChemin ? ` (${c.idChemin})` : ''} · ${c.chemin} : « ${c.utilisee} » (${c.champ}, étape ${c.etapeUtilisee}) vient après « ${c.notion} » (étape ${c.etape}).`;
}
