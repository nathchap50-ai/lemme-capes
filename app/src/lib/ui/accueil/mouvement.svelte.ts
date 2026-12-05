/**
 * Mouvement : réglage système (`prefers-reduced-motion`) et réglage « Réduire les animations » de Lemme.
 * Le CSS global neutralise déjà les animations ; ce module sert quand le *contenu* change
 * (vue liste au lieu de la route 3D, pas de rejeu du tracé).
 */
import { app } from '$lib/etat/app.svelte';
import type { Jour } from '$lib/types';

class Mouvement {
  private systeme = $state(false);

  constructor() {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    this.systeme = mq.matches;
    mq.addEventListener?.('change', (e) => (this.systeme = e.matches));
  }

  /** Vrai si les animations doivent être évitées. */
  get reduit(): boolean {
    return this.systeme || app.reglages.affichage.reduireAnimations;
  }
}

export const mouvement = new Mouvement();

let traceJoueLe: Jour | undefined;

/**
 * Le tracé vivant de l'accueil ne se joue qu'à la première ouverture de la journée :
 * l'app n'avait pas été ouverte aujourd'hui, et on ne l'a pas encore joué depuis le lancement.
 * Appeler `marquerTraceJoue()` une fois l'animation lancée.
 */
export function doitJouerTrace(ouverturePrecedente: Jour | undefined, aujourdhui: Jour): boolean {
  return ouverturePrecedente !== aujourdhui && traceJoueLe !== aujourdhui;
}

export function marquerTraceJoue(aujourdhui: Jour) {
  traceJoueLe = aujourdhui;
}
