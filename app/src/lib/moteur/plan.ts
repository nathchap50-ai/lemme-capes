/**
 * Planification (docs/04 § 4.2) : phases, étapes du chemin et séance de chaque jour travaillé.
 *
 * Première version, volontairement simple et déterministe. Règles :
 * - le temps va de `reglages.dateDebut` à la veille des écrits moins une marge de 2 jours ;
 * - « Découvrir » (~45 % des jours) parcourt les étapes du parcours dans l'ordre, une notion nouvelle
 *   par jour au moins, un bilan en fin d'étape ;
 * - « Croiser » et « Sujets » reprennent les notions, les moins solides d'abord.
 */
import type {
  Activite,
  BaseContenus,
  EtapePlanifiee,
  EtapeSeance,
  Jour,
  Parcours,
  Phase,
  Plan,
  PointChemin,
  ProfilEpreuves,
  Reglages,
  SeancePrevue
} from '$lib/types';
import { activitesDe } from '$lib/contenus/base';
import { ajouterJours, ecartJours, estFerie, formatCourt, jourSemaine, lundiDe, plageJours } from '$lib/outils/dates';
import type { EntreeMoteur } from './contrat';
import { elementsDus } from './memoire';

/** Jours réservés avant les écrits (repos, relecture des fiches). */
export const MARGE_AVANT_ECRITS = 2;

const PROPORTIONS = { decouvrir: 0.45, croiser: 0.3 };

/** Profil préparé ; « indécis » = profil bac+5 restreint au socle commun (mêmes dates d'écrits). */
export function profilActif(base: BaseContenus, reglages: Reglages): ProfilEpreuves | undefined {
  if (reglages.concours !== 'indecis') return base.profils.get(reglages.concours);
  return [...base.profils.values()].sort((a, b) => a.voie.localeCompare(b.voie)).at(-1);
}

export function parcoursActif(base: BaseContenus, reglages: Reglages): Parcours | undefined {
  const p = profilActif(base, reglages);
  return p ? base.parcours.get(p.id) : undefined;
}

/** Ce jour est-il travaillé selon les réglages ? */
export function estJourTravaille(reglages: Reglages, jour: Jour): boolean {
  if (!reglages.joursTravailles.includes(jourSemaine(jour))) return false;
  if (reglages.exclureFeries && estFerie(jour)) return false;
  return !reglages.datesBloquees.includes(jour);
}

/** Minutes disponibles ce jour-là (0 si non travaillé). */
export function minutesDuJour(reglages: Reglages, jour: Jour): number {
  if (!estJourTravaille(reglages, jour)) return 0;
  const base = jourSemaine(jour) >= 5 && reglages.minutesWeekend != null ? reglages.minutesWeekend : reglages.minutesParJour;
  const facteur = reglages.semainesAllegees[lundiDe(jour)] ?? 1;
  return Math.max(10, Math.round((base * facteur) / 5) * 5);
}

export function dernierJourPlanifie(profil: ProfilEpreuves): Jour {
  return ajouterJours(profil.dateEcrits, -MARGE_AVANT_ECRITS - 1);
}

interface Affectation {
  jour: Jour;
  notion: string;
  type: PointChemin['type'];
  etapeId: string;
  phase: Phase['id'];
}

export function calculerPlan(e: EntreeMoteur): Plan {
  const profil = profilActif(e.base, e.reglages);
  const parcours = parcoursActif(e.base, e.reglages);
  const vide: Plan = { calculeLe: e.aujourdhui, dateCible: profil?.dateEcrits ?? e.aujourdhui, phases: [], etapes: [], seances: {} };
  if (!profil || !parcours || parcours.etapes.length === 0) return vide;

  const fin = dernierJourPlanifie(profil);
  const jours = plageJours(e.reglages.dateDebut, fin).filter((j) => estJourTravaille(e.reglages, j));
  if (jours.length === 0) return vide;

  // Phases
  const n = jours.length;
  const nDec = Math.max(1, Math.round(n * PROPORTIONS.decouvrir));
  const nCro = Math.max(0, Math.round(n * PROPORTIONS.croiser));
  const decoupe = [jours.slice(0, nDec), jours.slice(nDec, nDec + nCro), jours.slice(nDec + nCro)];
  const titres = { decouvrir: 'Découvrir', croiser: 'Croiser', sujets: 'Sujets' } as const;
  const phases: Phase[] = (['decouvrir', 'croiser', 'sujets'] as const)
    .map((id, i) => ({ id, titre: titres[id], jours: decoupe[i] }))
    .filter((p) => p.jours.length > 0)
    .map((p) => ({ id: p.id, titre: p.titre, debut: p.jours[0], fin: p.jours.at(-1)! }));

  // Étapes réparties sur la phase « Découvrir », au prorata du nombre de notions et du poids du domaine.
  const etapes = parcours.etapes.filter((et) => et.notions.some((id) => e.base.notions.has(id)));
  const poids = etapes.map((et) => et.notions.length * (profil.poidsDomaines[et.domaine] ?? 1));
  const total = poids.reduce((a, b) => a + b, 0) || 1;
  const affectations: Affectation[] = [];
  let curseur = 0;
  etapes.forEach((et, i) => {
    const restant = decoupe[0].length - curseur;
    const restantes = etapes.length - i;
    let nb = i === etapes.length - 1 ? restant : Math.round((decoupe[0].length * poids[i]) / total);
    nb = Math.max(1, Math.min(nb, restant - (restantes - 1)));
    const joursEtape = decoupe[0].slice(curseur, curseur + nb);
    curseur += nb;
    const notions = et.notions.filter((id) => e.base.notions.has(id));
    joursEtape.forEach((jour, k) => {
      const dernier = k === joursEtape.length - 1 && joursEtape.length > 1;
      const type: PointChemin['type'] = dernier ? 'bilan' : k < notions.length ? 'nouveaute' : 'revision';
      // D'abord chaque notion une fois, puis des révisions qui tournent sur les notions de l'étape.
      const notion = k < notions.length ? notions[k] : notions[(k - notions.length) % notions.length];
      affectations.push({ jour, notion, type, etapeId: et.id, phase: 'decouvrir' });
    });
  });

  // Croiser puis Sujets : rotation sur les notions, les moins stables d'abord.
  const toutes = etapes.flatMap((et) => et.notions.filter((id) => e.base.notions.has(id)));
  const stabilite = (id: string) => e.memoire[`notion:${id}`]?.stabilite ?? 0;
  const ordre = [...toutes].sort((a, b) => stabilite(a) - stabilite(b));
  [...decoupe[1], ...decoupe[2]].forEach((jour, k) => {
    const notion = ordre[k % ordre.length];
    const etape = etapes.find((et) => et.notions.includes(notion))!;
    affectations.push({ jour, notion, type: 'revision', etapeId: etape.id, phase: decoupe[1].includes(jour) ? 'croiser' : 'sujets' });
  });

  const seancesFaites = new Set(e.tentatives.filter((t) => t.seanceId).map((t) => t.seanceId!));
  const seances: Record<Jour, SeancePrevue> = {};
  for (const a of affectations) seances[a.jour] = construireSeance(e, a, seancesFaites);

  const etapesPlanifiees: EtapePlanifiee[] = etapes.map((et, i) => {
    const pts = affectations.filter((a) => a.etapeId === et.id && a.phase === 'decouvrir');
    const debut = pts[0]?.jour ?? fin;
    const finEt = pts.at(-1)?.jour ?? fin;
    return {
      id: et.id,
      numero: i + 1,
      titre: et.titre,
      domaine: et.domaine,
      notions: et.notions,
      debut,
      fin: finEt,
      statut: finEt < e.aujourdhui ? 'faite' : debut <= e.aujourdhui ? 'en-cours' : 'a-venir',
      seances: pts.map((a) => pointChemin(e, seances[a.jour], a.type, seancesFaites))
    };
  });

  return { calculeLe: e.aujourdhui, dateCible: profil.dateEcrits, phases, etapes: etapesPlanifiees, seances };
}

function pointChemin(e: EntreeMoteur, s: SeancePrevue, type: PointChemin['type'], faites: Set<string>): PointChemin {
  const statut: PointChemin['statut'] = faites.has(s.id)
    ? 'faite'
    : s.jour === e.aujourdhui
      ? 'aujourdhui'
      : s.jour < e.aujourdhui
        ? 'manquee'
        : 'a-venir';
  return { jour: s.jour, titre: s.titre, type, statut, seanceId: s.id };
}

const premierVu = (e: EntreeMoteur, notion: string): Jour | undefined =>
  e.tentatives.filter((t) => t.notions.includes(notion)).map((t) => t.jour).sort()[0];

function construireSeance(e: EntreeMoteur, a: Affectation, faites: Set<string>): SeancePrevue {
  const id = `seance-${a.jour}`;
  const budget = minutesDuJour(e.reglages, a.jour);
  const notion = e.base.notions.get(a.notion)!;
  const profil = profilActif(e.base, e.reglages)?.id;
  const acts = activitesDe(e.base, a.notion, profil);
  const etapes: EtapeSeance[] = [];
  let reste = budget;

  // 1. Révisions dues (cartes), ≤ 40 % du temps.
  const dues = elementsDus(e.memoire, a.jour).filter((m) => e.base.activites.get(m.id)?.type === 'flashcard');
  const cartesNotion = acts.filter((x) => x.type === 'flashcard');
  const cartes = (dues.length ? dues.map((d) => d.id) : a.type === 'nouveaute' ? [] : cartesNotion.map((c) => c.id)).slice(
    0,
    Math.floor((budget * 0.4) / 0.75)
  );
  if (cartes.length) {
    const m = Math.max(5, Math.round((cartes.length * 0.75) / 5) * 5);
    etapes.push({ type: 'rappel', titre: 'Rappel', detail: `${cartes.length} carte${cartes.length > 1 ? 's' : ''}`, minutes: m, activites: cartes, typeActivite: 'flashcard' });
    reste -= m;
  }

  // 2. Erreurs à retenter.
  const aRetenter = e.erreurs.filter((x) => x.statut === 'active' && x.retenterLe && x.retenterLe <= a.jour && x.aRetenter);
  if (aRetenter.length && reste > 15) {
    const ids = aRetenter.slice(0, 2).map((x) => x.aRetenter!);
    etapes.push({ type: 'reprise', titre: 'Reprise', detail: `${ids.length} erreur${ids.length > 1 ? 's' : ''} à retenter`, minutes: 10, activites: ids });
    reste -= 10;
  }

  // 3. Nouveauté (lecture de la fiche) ou exercices.
  if (a.type === 'nouveaute') {
    const m = Math.min(Math.max(10, Math.round((budget * 0.3) / 5) * 5), reste);
    etapes.push({ type: 'nouveaute', titre: 'Nouveauté', detail: `Fiche : ${notion.titre}`, minutes: m, activites: [`notion:${notion.id}`] });
    reste -= m;
  }
  if (a.type === 'bilan') {
    const etape = parcoursActif(e.base, e.reglages)?.etapes.find((x) => x.id === a.etapeId);
    const qcm = (etape?.notions ?? [a.notion]).flatMap((n) => activitesDe(e.base, n, profil)).filter((x) => x.type === 'qcm');
    const m = Math.max(10, reste);
    etapes.push({ type: 'bilan', titre: "Bilan d'étape", detail: `${qcm.length} questions`, minutes: m, activites: qcm.map((x) => x.id), typeActivite: 'qcm' });
    reste = 0;
  }
  const exercices = choisirExercices(e, acts.filter((x) => x.type !== 'flashcard'), reste);
  if (exercices.length && reste > 0) {
    const m = exercices.reduce((s, x) => s + x.dureeMinutes, 0);
    etapes.push({
      type: 'exercice',
      titre: 'Exercice',
      detail: exercices.length === 1 ? exercices[0].type === 'qcm' ? 'QCM' : (exercices[0] as { titre?: string }).titre ?? '' : `${exercices.length} activités`,
      minutes: m,
      activites: exercices.map((x) => x.id),
      typeActivite: exercices[0].type
    });
  }

  const titre = a.type === 'bilan' ? `Bilan : ${notion.titre}` : notion.titre;
  return {
    id,
    jour: a.jour,
    notionPrincipale: notion.id,
    titre,
    domaine: notion.domaine,
    etapeId: a.etapeId,
    minutes: etapes.reduce((s, x) => s + x.minutes, 0),
    etapes,
    raison: raison(e, a),
    statut: faites.has(id) ? 'faite' : a.jour < e.aujourdhui ? 'sautee' : 'prevue'
  };
}

/** Exercices dans le budget : jamais tentés d'abord, puis du plus facile au plus difficile. */
function choisirExercices(e: EntreeMoteur, acts: Activite[], budget: number): Activite[] {
  const tentes = new Set(e.tentatives.map((t) => t.activiteId));
  const tries = [...acts].sort((x, y) => Number(tentes.has(x.id)) - Number(tentes.has(y.id)) || x.difficulte - y.difficulte);
  const res: Activite[] = [];
  let t = 0;
  for (const x of tries) {
    if (t + x.dureeMinutes > budget) continue;
    res.push(x);
    t += x.dureeMinutes;
  }
  return res;
}

/** Raison courte et lisible (docs/04 § 4.7). */
function raison(e: EntreeMoteur, a: Affectation): string {
  const vu = premierVu(e, a.notion);
  if (a.type === 'nouveaute') return 'Nouvelle notion de l’étape en cours.';
  if (a.type === 'bilan') return 'Dernier jour de l’étape : on vérifie que tout tient.';
  if (vu) {
    const d = ecartJours(vu, a.jour);
    if (d > 0) return `Vue il y a ${d} jour${d > 1 ? 's' : ''} : révision prévue.`;
  }
  if (a.phase === 'croiser') return 'Phase « Croiser » : on mêle les chapitres.';
  if (a.phase === 'sujets') return 'Phase « Sujets » : entraînement en conditions réelles.';
  return `Révision prévue le ${formatCourt(a.jour).toLowerCase()}.`;
}

/** La séance prévue aujourd'hui (ou `null` si jour de repos). */
export function seanceDuJour(plan: Plan, jour: Jour): SeancePrevue | null {
  return plan.seances[jour] ?? null;
}

/** Prochaine séance prévue à partir de `jour` (exclu). */
export function prochaineSeance(plan: Plan, jour: Jour): SeancePrevue | null {
  const j = Object.keys(plan.seances).sort().find((x) => x > jour);
  return j ? plan.seances[j] : null;
}
