/**
 * Réorganisation (docs/04 § 4.6) : retour après une absence, rattrapage d'une séance manquée,
 * remédiation après deux échecs.
 */
import type { Jour } from '$lib/types';
import type { Contexte } from './contexte';
import { avant, echecsConsecutifs, seanceFaite, type Historique } from './historique';
import type { Remediation } from './seance';

/** Au-delà de ce nombre de jours sans activité, on parle d'absence (docs/03 § 3.3). */
export const SEUIL_ABSENCE = 3;
/** Séances manquées au moins pour déclencher une reprise. */
export const SEANCES_MANQUEES_MIN = 2;
/** Budget de la séance de reprise, puis montée progressive (60 %, 80 %, puis 100 %). */
export const PALIERS_REPRISE = [0.5, 0.6, 0.8] as const;
/** Plafond de la charge le lendemain d'une séance manquée. */
export const PLAFOND_RATTRAPAGE = 1.3;

export interface Retour {
  jourReprise: Jour;
  absenceJours: number;
  /** Facteur de budget par jour (reprise puis montée progressive). */
  paliers: Map<Jour, number>;
}

/** Nombre de jours de `jours` (triés) strictement entre `a` et `b`. */
function compterEntre(jours: Jour[], a: Jour, b: Jour): number {
  let n = 0;
  for (const j of jours) {
    if (j <= a) continue;
    if (j >= b) break;
    n++;
  }
  return n;
}

/**
 * Dernier retour après absence : premier jour d'activité après plus de 3 jours sans tentative
 * et au moins 2 séances prévues manquées. Si l'absence dure encore, la reprise est le premier
 * jour de séance à partir d'aujourd'hui.
 */
export function detecterRetour(ctx: Contexte, h: Historique, joursSeance: Jour[], aujourdhui: Jour): Retour | undefined {
  const actifs = h.joursActifs.filter((j) => j <= aujourdhui);
  let trouve: { reprise: Jour; precedent: Jour } | undefined;
  const qualifie = (precedent: Jour, suivant: Jour) =>
    ctx.num(suivant) - ctx.num(precedent) > SEUIL_ABSENCE && compterEntre(joursSeance, precedent, suivant) >= SEANCES_MANQUEES_MIN;
  for (let i = 1; i < actifs.length; i++) if (qualifie(actifs[i - 1], actifs[i])) trouve = { reprise: actifs[i], precedent: actifs[i - 1] };
  const dernier = actifs.at(-1);
  if (dernier && dernier < aujourdhui) {
    const prochaine = joursSeance.find((j) => j >= aujourdhui);
    if (prochaine && qualifie(dernier, aujourdhui)) trouve = { reprise: prochaine, precedent: dernier };
  }
  if (!trouve) return undefined;
  const paliers = new Map<Jour, number>([[trouve.reprise, PALIERS_REPRISE[0]]]);
  const suivants = joursSeance.filter((j) => j > trouve!.reprise).slice(0, PALIERS_REPRISE.length - 1);
  suivants.forEach((j, i) => paliers.set(j, PALIERS_REPRISE[i + 1]));
  return { jourReprise: trouve.reprise, absenceJours: ctx.num(trouve.reprise) - ctx.num(trouve.precedent) - 1, paliers };
}

/**
 * Notion en difficulté avant `jour` : au moins deux échecs depuis la dernière réussite.
 * Niveau 1 après 2 échecs (autre explication), 2 après 3 (exemple plus simple),
 * 3 au-delà (prérequis le plus faible ; à défaut, exemple plus simple).
 * Elle ne vaut que pour la première séance qui suit le dernier échec.
 */
export function detecterRemediation(ctx: Contexte, jour: Jour): Remediation | undefined {
  let meilleure: Remediation | undefined;
  for (const [notion, toutes] of ctx.h.parNotion) {
    if (!ctx.rang.has(notion)) continue;
    const ts = avant(toutes, jour);
    const echecs = echecsConsecutifs(ts);
    if (echecs < 2) continue;
    const jourEchec = ts[ts.length - 1].jour;
    if (meilleure && jourEchec <= meilleure.jourEchec) continue;
    // La remédiation vaut pour la séance qui suit l'échec, pas indéfiniment.
    if (ctx.h.joursActifs.some((j) => j > jourEchec && j < jour && seanceFaite(ctx.h, j))) continue;
    let niveau = Math.min(3, echecs - 1) as 1 | 2 | 3;
    let prerequis: string | undefined;
    if (niveau === 3) {
      const prs = (ctx.notion(notion)?.prerequis ?? []).filter((p) => ctx.e.base.notions.has(p));
      prerequis = [...prs].sort((a, b) => ctx.faiblesse(b) - ctx.faiblesse(a) || prs.indexOf(a) - prs.indexOf(b))[0];
      if (!prerequis) niveau = 2;
    }
    meilleure = { notion, niveau, jourEchec, ...(prerequis ? { prerequis } : {}) };
  }
  return meilleure;
}
