/**
 * Ouverture du panneau « Demander » : un seul panneau pour toute l'app (posé dans la mise en page racine),
 * ouvert depuis une fiche, une activité ou une erreur avec ce dont on parle.
 */
import { app } from '$lib/etat/app.svelte';
import type { ObjetConversation } from '$lib/types';
import type { PhaseConversation } from './conversation';
import { fournisseurChoisi } from './service.svelte';

export interface DemandeOuverte {
  objet: ObjetConversation;
  phase: PhaseConversation;
  /** Réponse en cours du candidat, qu'il peut choisir de joindre. */
  reponse?: string;
  /** Recommencer une conversation au lieu de reprendre la dernière sur cet objet. */
  nouvelle?: boolean;
}

class PanneauDemande {
  ouverte = $state<DemandeOuverte | null>(null);
  /** Élément qui avait le focus à l'ouverture, pour l'y rendre à la fermeture. */
  private origine: HTMLElement | null = null;

  /** Un assistant est choisi dans les réglages : les boutons « Demander » s'affichent. */
  get possible(): boolean {
    return !!fournisseurChoisi(app.reglages.assistant);
  }

  ouvrir(d: DemandeOuverte) {
    if (typeof document !== 'undefined' && !this.ouverte) this.origine = document.activeElement as HTMLElement | null;
    this.ouverte = d;
  }

  fermer() {
    this.ouverte = null;
    const o = this.origine;
    this.origine = null;
    if (o?.isConnected) queueMicrotask(() => o.focus());
  }
}

export const demande = new PanneauDemande();
