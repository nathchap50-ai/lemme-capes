/**
 * Réorganisation (docs/04 § 4.6) : retour après une absence, remédiation après deux échecs.
 * Les séances n'ont plus de date : il n'y a plus de séance « manquée » ni de rattrapage. Un retour
 * après plusieurs jours sans travail donne une séance de reprise, puis une montée progressive.
 */
import type { Jour } from '$lib/types';
import { joursDeSeance } from './calendrier';
import type { Contexte } from './contexte';
import { avant, echecsConsecutifs, toutesLesSeancesFaites, type SeanceFaite } from './historique';
import type { Remediation } from './seance';
import { ajouterJours } from '$lib/outils/dates';

/** Au-delà de ce nombre de jours sans activité, on parle d'absence (docs/03 § 3.3). */
export const SEUIL_ABSENCE = 3;
/** Jours de travail prévus au moins pendant l'absence (un long week-end n'est pas une absence). */
export const JOURS_TRAVAIL_ABSENCE_MIN = 2;
/** @deprecated Ancien nom de `JOURS_TRAVAIL_ABSENCE_MIN` (séances datées). */
export const SEANCES_MANQUEES_MIN = JOURS_TRAVAIL_ABSENCE_MIN;
/** Budget de la séance de reprise, puis montée progressive (60 %, 80 %, puis 100 %), séance après séance. */
export const PALIERS_REPRISE = [0.5, 0.6, 0.8] as const;
/** @deprecated Il n'y a plus de séance manquée à rattraper ; gardé pour les anciens imports. */
export const PLAFOND_RATTRAPAGE = 1.3;

export interface RetoursChemin {
  /** Index (dans les séances faites du chemin) des séances de reprise passées. */
  passees: Set<number>;
  /** La prochaine séance est une reprise après une absence de tant de jours. */
  prochaine?: { absenceJours: number; jour: Jour };
  /** Dernière absence connue (pour l'explication) : jours d'absence et jour de reprise. */
  derniere?: { absenceJours: number; jour: Jour };
}

/**
 * Retours après absence : un jour d'activité qui suit plus de 3 jours sans tentative, dont au moins deux
 * jours de travail prévus. La première séance du chemin faite ce jour-là était une reprise ; si l'absence
 * dure jusqu'à aujourd'hui (ou si l'on revient aujourd'hui sans avoir encore fait de séance du chemin),
 * la prochaine séance en est une.
 */
export function detecterRetours(ctx: Contexte, faites: SeanceFaite[], aujourdhui: Jour): RetoursChemin {
  const reglages = ctx.e.reglages;
  const actifs = ctx.h.joursActifs.filter((j) => j <= aujourdhui);
  const qualifie = (a: Jour, b: Jour) =>
    ctx.num(b) - ctx.num(a) > SEUIL_ABSENCE && joursDeSeance(reglages, ajouterJours(a, 1), ajouterJours(b, -1)).length >= JOURS_TRAVAIL_ABSENCE_MIN;
  const retours: { jour: Jour; absenceJours: number }[] = [];
  for (let i = 1; i < actifs.length; i++) {
    if (qualifie(actifs[i - 1], actifs[i])) retours.push({ jour: actifs[i], absenceJours: ctx.num(actifs[i]) - ctx.num(actifs[i - 1]) - 1 });
  }
  const passees = new Set<number>();
  for (const r of retours) {
    const i = faites.findIndex((s) => s.jour === r.jour);
    if (i >= 0) passees.add(i);
  }
  const res: RetoursChemin = { passees };
  const dernierRetour = retours.at(-1);
  if (dernierRetour) res.derniere = dernierRetour;
  const dernier = actifs.at(-1);
  if (dernier && dernier < aujourdhui && qualifie(dernier, aujourdhui)) {
    res.prochaine = { absenceJours: ctx.num(aujourdhui) - ctx.num(dernier) - 1, jour: aujourdhui };
    res.derniere = res.prochaine;
  } else if (dernierRetour && dernierRetour.jour === aujourdhui && !faites.some((s) => s.jour === aujourdhui)) {
    res.prochaine = dernierRetour;
  }
  return res;
}

/** Facteur de budget d'une séance, selon sa distance à la dernière reprise (1 au-delà des paliers). */
export function facteurPalier(indexReprise: number | undefined, index: number): number {
  if (indexReprise == null) return 1;
  const d = index - indexReprise;
  return d >= 0 && d < PALIERS_REPRISE.length ? PALIERS_REPRISE[d] : 1;
}

/**
 * Notion en difficulté : au moins deux échecs depuis la dernière réussite.
 * Niveau 1 après 2 échecs (autre explication), 2 après 3 (exemple plus simple),
 * 3 au-delà (prérequis le plus faible ; à défaut, exemple plus simple).
 * Elle ne vaut que pour la première séance qui suit le dernier échec : si une séance a été
 * commencée (et finie) depuis, on n'y revient plus. `jour` exclut les tentatives de ce jour et après.
 */
export function detecterRemediation(ctx: Contexte, jour: Jour): Remediation | undefined {
  const seances = toutesLesSeancesFaites(ctx.h);
  let meilleure: (Remediation & { instant: string }) | undefined;
  for (const [notion, toutes] of ctx.h.parNotion) {
    if (!ctx.rang.has(notion)) continue;
    const ts = avant(toutes, jour);
    const echecs = echecsConsecutifs(ts);
    if (echecs < 2) continue;
    const derniere = ts[ts.length - 1];
    if (meilleure && derniere.instant <= meilleure.instant) continue;
    // La remédiation vaut pour la séance qui suit l'échec, pas indéfiniment.
    if (seances.some((s) => s.debut > derniere.instant)) continue;
    let niveau = Math.min(3, echecs - 1) as 1 | 2 | 3;
    let prerequis: string | undefined;
    if (niveau === 3) {
      const prs = (ctx.notion(notion)?.prerequis ?? []).filter((p) => ctx.e.base.notions.has(p));
      prerequis = [...prs].sort((a, b) => ctx.faiblesse(b) - ctx.faiblesse(a) || prs.indexOf(a) - prs.indexOf(b))[0];
      if (!prerequis) niveau = 2;
    }
    meilleure = { notion, niveau, jourEchec: derniere.jour, instant: derniere.instant, ...(prerequis ? { prerequis } : {}) };
  }
  if (!meilleure) return undefined;
  const { instant: _instant, ...rem } = meilleure;
  return rem;
}
