/** Textes courts des jalons de « Mon chemin », partagés par la route 3D et la vue en liste. */
import type { Jour, Phase, Plan, SeancePrevue } from '$lib/types';
import { formatCourt, nomMois, versDate } from '$lib/outils/dates';
import type { Jalon } from './route';

export const DESCRIPTIONS_PHASES: Record<Phase['id'], string> = {
  decouvrir: 'Parcourir toutes les notions, dans l’ordre des prérequis.',
  croiser: 'Des exercices qui mêlent plusieurs chapitres, des démonstrations plus longues, les premières questions d’annales.',
  sujets: 'Des sujets en temps limité, des reprises ciblées. Les derniers jours restent légers.'
};

function mois(debut: Jour, fin: Jour): string {
  return nomMois(debut) === nomMois(fin) ? nomMois(debut) : `${nomMois(debut)} – ${nomMois(fin)}`;
}

/** « mar. 16 et mer. 17 mars » */
export function datesEcrits(debut: Jour, fin: Jour): string {
  const a = formatCourt(debut).toLowerCase();
  if (debut === fin) return a;
  const b = formatCourt(fin).toLowerCase();
  return nomMois(debut) === nomMois(fin) ? `${a.replace(/ [^ ]+$/, '')} et ${b}` : `${a} et ${b}`;
}

/** La ligne sous le titre d'un panneau. */
export function sousTitreJalon(j: Jalon, dateEcrits: Jour, dateFinEcrits: Jour): string {
  if (j.type === 'depart') return '';
  if (j.type === 'ecrits') return datesEcrits(dateEcrits, dateFinEcrits);
  if (j.phase) return mois(j.phase.debut, j.phase.fin);
  const e = j.etape!;
  if (j.statut === 'courante') {
    const faites = e.seances.filter((s) => s.statut === 'faite').length;
    return `étape ${e.numero} · ${e.titre}, ${faites} sur ${e.seances.length}`;
  }
  if (j.statut === 'faite') return `étape ${e.numero} · ${nomMois(e.fin)}`;
  return `étape ${e.numero} · dès le ${formatCourt(e.debut).replace(/^\S+ /, '')}`;
}

/** Le titre d'un panneau ; le jalon du jour porte « Aujourd'hui ». */
export function titreJalon(j: Jalon, seanceDuJour: SeancePrevue | null): string {
  if (j.statut === 'courante' && j.type !== 'depart' && j.type !== 'ecrits') {
    return `Aujourd’hui · ${seanceDuJour ? seanceDuJour.titre : j.titre}`;
  }
  return j.titre;
}

/** Les séances d'une phase, dans l'ordre. */
export function seancesDePhase(plan: Plan, p: Phase): SeancePrevue[] {
  return Object.keys(plan.seances)
    .filter((j) => j >= p.debut && j <= p.fin)
    .sort()
    .map((j) => plan.seances[j]);
}

/** Le jour du mois, pour « écrits le 16 ». */
export const jourDuMois = (j: Jour) => versDate(j).getUTCDate();
