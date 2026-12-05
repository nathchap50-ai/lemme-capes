/**
 * Progression (docs/04 § 4.5) et régularité.
 */
import {
  DOMAINES,
  GESTES,
  type CaseRegularite,
  type Domaine,
  type Geste,
  type Jour,
  type NiveauMaitrise,
  type Progression,
  type Tentative
} from '$lib/types';
import { ajouterJours, lundiDe } from '$lib/outils/dates';
import type { EntreeMoteur } from './contrat';
import { estJourTravaille } from './plan';

const RANG: Record<NiveauMaitrise, number> = { 'non-aborde': 0, aborde: 1, 'en-cours': 2, acquis: 3 };

/** Niveau prouvé par une suite de tentatives (même couple notion/geste), dans l'ordre chronologique. */
export function niveauDepuis(tentatives: Tentative[]): { niveau: NiveauMaitrise; preuve?: string } {
  if (tentatives.length === 0) return { niveau: 'non-aborde' };
  let niveau: NiveauMaitrise = 'aborde';
  let preuve = tentatives[0].id;
  for (const t of tentatives) {
    if (t.resultat === 'echoue') {
      if (niveau === 'acquis') {
        niveau = 'en-cours';
        preuve = t.id;
      }
      continue;
    }
    if (t.resultat !== 'reussi') continue;
    const acquis = t.autonomie === 'seul' && t.inedit && (t.delaiJours ?? 0) >= 3;
    const n: NiveauMaitrise = acquis ? 'acquis' : 'en-cours';
    if (RANG[n] >= RANG[niveau]) {
      niveau = n;
      preuve = t.id;
    }
  }
  return { niveau, preuve };
}

export function calculerProgression(e: EntreeMoteur): Progression {
  const tri = [...e.tentatives].sort((a, b) => a.instant.localeCompare(b.instant));
  const notions: Record<string, NiveauMaitrise> = {};
  const preuves: Record<string, string> = {};
  const matrice = Object.fromEntries(
    DOMAINES.map((d) => [d, Object.fromEntries(GESTES.map((g) => [g, 'non-aborde']))])
  ) as Record<Domaine, Record<Geste, NiveauMaitrise>>;

  for (const n of e.base.notions.values()) {
    const ts = tri.filter((t) => t.notions.includes(n.id));
    const { niveau, preuve } = niveauDepuis(ts);
    notions[n.id] = niveau;
    if (preuve) preuves[n.id] = preuve;
    for (const g of GESTES) {
      const r = niveauDepuis(ts.filter((t) => t.geste === g));
      if (RANG[r.niveau] > RANG[matrice[n.domaine][g]]) {
        matrice[n.domaine][g] = r.niveau;
        if (r.preuve) preuves[`${n.domaine}:${g}`] = r.preuve;
      }
    }
  }

  const domaines = Object.fromEntries(DOMAINES.map((d) => [d, { acquis: 0, enCours: 0, aborde: 0, total: 0 }])) as Progression['domaines'];
  for (const n of e.base.notions.values()) {
    const c = domaines[n.domaine];
    c.total++;
    if (notions[n.id] === 'acquis') c.acquis++;
    else if (notions[n.id] === 'en-cours') c.enCours++;
    else if (notions[n.id] === 'aborde') c.aborde++;
  }

  const aRetravailler = e.erreurs
    .filter((x) => x.statut === 'active')
    .slice(0, 5)
    .map((x) => {
      const n = e.base.notions.get(x.notions[0]);
      return { titre: n?.titre ?? x.notions[0], raison: x.explication, action: 'Retenter', cible: x.aRetenter ?? x.activiteId };
    });

  const confusionsDepassees = e.erreurs
    .filter((x) => x.statut === 'depassee')
    .flatMap((x) => x.confusions.map((c) => ({ confusion: c, depuis: x.retenterLe ?? x.creeLe })));

  return { notions, matrice, domaines, aRetravailler, confusionsDepassees, preuves };
}

/** Une case par jour sur `semaines` semaines, se terminant avec la semaine en cours. */
export function regularite(e: EntreeMoteur, semaines = 12): CaseRegularite[] {
  const debut = ajouterJours(lundiDe(e.aujourdhui), -7 * (semaines - 1));
  const actifs = new Map<Jour, Set<string>>();
  for (const t of e.tentatives) {
    const s = actifs.get(t.jour) ?? new Set();
    s.add(t.contexte);
    actifs.set(t.jour, s);
  }
  const res: CaseRegularite[] = [];
  for (let i = 0; i < semaines * 7; i++) {
    const jour = ajouterJours(debut, i);
    let etat: CaseRegularite['etat'];
    const c = actifs.get(jour);
    if (c?.has('seance')) etat = 'faite';
    else if (c) etat = 'libre';
    else if (jour === e.aujourdhui) etat = 'aujourdhui';
    else if (jour > e.aujourdhui) etat = 'a-venir';
    else if (jour >= e.reglages.dateDebut && estJourTravaille(e.reglages, jour)) etat = 'manquee';
    else etat = 'repos';
    res.push({ jour, etat });
  }
  return res;
}
