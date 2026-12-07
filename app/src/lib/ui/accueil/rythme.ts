/**
 * Le calendrier comme repère (docs/04 § 4.2) : phrases sur le rythme conseillé et l'avance ou le retard.
 * Le retard n'est jamais une faute : le rythme conseillé en tient compte. Fonctions pures, testées.
 */
import type { RythmeChemin } from '$lib/types';
import { formatJourMois } from '$lib/outils/dates';

const nombre = (x: number) => String(x).replace('.', ',');
const seances = (n: number) => `${nombre(n)} séance${n >= 2 ? 's' : ''}`;

/** « Rythme conseillé : 4 séances par semaine pour finir le chemin avant les écrits. » */
export function phraseRythme(r: RythmeChemin): string {
  const restantes = Math.max(0, r.total - r.faites);
  if (restantes === 0) return 'Chemin terminé : les séances qui suivent reprennent des sujets et des révisions.';
  if (r.semainesRestantes <= 0) return `Encore ${seances(restantes)} sur ce chemin.`;
  const conseil = Math.max(0.5, Math.round(r.conseilleesParSemaine * 2) / 2);
  const fin = r.finEstimee ? ` À ton rythme prévu (${seances(r.prevuesParSemaine)} par semaine), tu le finis vers le ${formatJourMois(r.finEstimee)}.` : '';
  return `Rythme conseillé : ${seances(conseil)} par semaine pour finir ce chemin avant les écrits.${fin}`;
}

/** Avance ou retard sur le rythme prévu depuis le début (tous chemins), ou rien au tout début. */
export function phraseEcart(r: RythmeChemin): string | undefined {
  if (r.attendues === 0 && r.ecart === 0) return undefined;
  if (r.ecart >= 1) return `Tu as ${seances(r.ecart)} d'avance sur ton rythme prévu.`;
  if (r.ecart <= -1) return `Tu as ${seances(-r.ecart)} de retard sur ton rythme prévu. Rien n'est perdu : le rythme conseillé en tient compte.`;
  return 'Tu suis ton rythme prévu.';
}
