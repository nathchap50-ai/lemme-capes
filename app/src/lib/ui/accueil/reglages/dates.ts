/** Dates bloquées : saisie par plages (« du 21 au 27 décembre ») et affichage regroupé. */
import type { Jour } from '$lib/types';
import { ajouterJours, plageJours } from '$lib/outils/dates';

export interface Plage {
  debut: Jour;
  fin: Jour;
}

/** Ajoute tous les jours d'une plage (bornes dans n'importe quel ordre), sans doublon, triés. */
export function ajouterPlage(dates: Jour[], debut: Jour, fin: Jour = debut): Jour[] {
  const [a, b] = debut <= fin ? [debut, fin] : [fin, debut];
  return [...new Set([...dates, ...plageJours(a, b)])].sort();
}

/** Retire une plage. */
export function retirerPlage(dates: Jour[], p: Plage): Jour[] {
  return dates.filter((j) => j < p.debut || j > p.fin);
}

/** Regroupe des jours en plages de jours consécutifs. */
export function regrouper(dates: Jour[]): Plage[] {
  const tri = [...new Set(dates)].sort();
  const res: Plage[] = [];
  for (const j of tri) {
    const der = res.at(-1);
    if (der && ajouterJours(der.fin, 1) === j) der.fin = j;
    else res.push({ debut: j, fin: j });
  }
  return res;
}
