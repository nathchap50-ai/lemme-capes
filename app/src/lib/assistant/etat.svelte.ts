/**
 * État de l'assistant pour les écrans : le service (journal, file d'attente) et l'état des connexions.
 * Démarré à la demande par les écrans qui en ont besoin (Réglages, panneau de correction).
 */
import { app } from '$lib/etat/app.svelte';
import type { ContexteAction, FournisseurActif } from './contrat';
import { ETAT_HORS_BUREAU, lireEtatConnexions, transportNatif, type EtatConnexions } from './fournisseurs';
import { fournisseurChoisi, ServiceAssistant } from './service.svelte';
import type { Exercice } from '$lib/types';

/** Notions et confusions d'une activité, pour enrichir les demandes. */
export function complementsActivite(a: Exercice): Pick<ContexteAction, 'notions' | 'confusions'> {
  return {
    notions: a.notions.map((n) => app.titreNotion(n) ?? n),
    confusions: a.confusions
      .map((id) => app.base.confusions.get(id))
      .filter((c): c is NonNullable<typeof c> => !!c)
      .map((c) => ({ id: c.id, libelle: c.libelle }))
  };
}

class EtatAssistant {
  connexions = $state<EtatConnexions>(ETAT_HORS_BUREAU);
  /** Lecture des connexions en cours. */
  verification = $state(false);
  private demarrage: Promise<void> | null = null;

  readonly service = new ServiceAssistant({
    depot: () => app.depot,
    reglages: () => app.reglages.assistant,
    transport: (f) => transportNatif(f),
    activite: (id) => {
      const a = app.base.activites.get(id);
      return a && a.type !== 'flashcard' && a.type !== 'qcm' ? a : undefined;
    },
    photos: (ids) => app.lirePhotos(ids),
    complements: complementsActivite,
    enLigne: () => (typeof navigator === 'undefined' ? true : navigator.onLine !== false)
  });

  /** Le fournisseur choisi et activé dans les réglages. */
  get fournisseur(): FournisseurActif | undefined {
    return fournisseurChoisi(app.reglages.assistant);
  }

  /** Un assistant est choisi et sa connexion semble utilisable : les actions s'affichent. */
  get disponible(): boolean {
    const f = this.fournisseur;
    if (!f || !this.connexions.bureau) return false;
    if (f === 'chatgpt') return this.connexions.chatgpt.connecte && this.connexions.chatgpt.usagePlan;
    return this.connexions.claude.installe && this.connexions.claude.connecte !== false;
  }

  /** Charge le journal et la file, lit les connexions, relance la file au retour du réseau. Idempotent. */
  demarrer(): Promise<void> {
    this.demarrage ??= (async () => {
      await this.service.charger();
      await this.rafraichir();
      if (typeof window !== 'undefined') {
        window.addEventListener('online', () => void this.service.relancerFile());
      }
      if (this.disponible && this.service.enAttente.length) void this.service.relancerFile();
    })();
    return this.demarrage;
  }

  async rafraichir() {
    this.verification = true;
    try {
      this.connexions = await lireEtatConnexions();
    } finally {
      this.verification = false;
    }
  }
}

export const assistant = new EtatAssistant();
