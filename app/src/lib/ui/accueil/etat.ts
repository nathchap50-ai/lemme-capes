/**
 * Ce que dit l'accueil selon le jour : séance à faire, séance faite, jour libre, retour après une absence,
 * dernière ligne droite, jours d'écrits, après les écrits. Fonction pure, testée.
 */
import type { Jour } from '$lib/types';
import { ecartJours, formatJourMois, nomJour } from '$lib/outils/dates';

export type CasAccueil =
  | 'avant-debut'
  | 'seance'
  | 'seance-faite'
  | 'repos'
  | 'veille-ecrits'
  | 'derniers-jours'
  | 'jour-ecrits'
  | 'apres-ecrits';

export interface EntreeAccueil {
  aujourdhui: Jour;
  dateDebut: Jour;
  /** Absent si aucun profil n'est chargé. */
  dateEcrits?: Jour;
  dateFinEcrits?: Jour;
  aSeance: boolean;
  /** Au moins une séance faite aujourd'hui (la suivante reste disponible). */
  seanceFaite: boolean;
  /** Dernière ouverture avant celle-ci (absente au tout premier lancement). */
  ouverturePrecedente?: Jour;
  /** Prochaine séance prévue, pour les jours libres. */
  prochaine?: Jour;
}

export interface MessageAccueil {
  cas: CasAccueil;
  titre: string;
  /** Une phrase de contexte sous le titre, ou rien. */
  sousTitre?: string;
  /** Retour après plus de 3 jours sans ouvrir l'app. */
  retour: boolean;
  premiereFois: boolean;
}

/** Au-delà de ce nombre de jours sans ouverture, on parle de retour (docs/04 § 4.6). */
export const SEUIL_ABSENCE = 3;

export function messageAccueil(e: EntreeAccueil): MessageAccueil {
  const premiereFois = !e.ouverturePrecedente;
  const absence = e.ouverturePrecedente ? ecartJours(e.ouverturePrecedente, e.aujourdhui) : 0;
  const retour = absence > SEUIL_ABSENCE;
  const base = { retour, premiereFois };

  if (e.dateEcrits && e.dateFinEcrits) {
    if (e.aujourdhui > e.dateFinEcrits) {
      return {
        ...base,
        cas: 'apres-ecrits',
        titre: 'Les écrits sont derrière toi.',
        sousTitre: 'Prends le temps de souffler. Quand tu voudras, la préparation des oraux t’attend.'
      };
    }
    if (e.aujourdhui >= e.dateEcrits) {
      return {
        ...base,
        cas: 'jour-ecrits',
        titre: 'Jour d’écrit.',
        sousTitre: 'Pas de séance aujourd’hui. Lis chaque question jusqu’au bout, et garde du temps pour te relire.'
      };
    }
    const avant = ecartJours(e.aujourdhui, e.dateEcrits);
    if (avant === 1) {
      return {
        ...base,
        cas: 'veille-ecrits',
        titre: 'Demain, les écrits.',
        sousTitre: 'Rien de nouveau aujourd’hui. Prépare tes affaires, relis une fiche si tu en as envie, et couche-toi tôt.'
      };
    }
    if (!e.aSeance && avant <= 3) {
      return {
        ...base,
        cas: 'derniers-jours',
        titre: 'Dernière ligne droite.',
        sousTitre: `Les écrits commencent ${nomJour(e.dateEcrits)}. Ces jours-ci restent légers : relis tes fiches et ton carnet d’erreurs.`
      };
    }
  }

  if (e.aujourdhui < e.dateDebut) {
    return { ...base, cas: 'avant-debut', titre: `Ton chemin commence le ${formatJourMois(e.dateDebut)}.`, sousTitre: 'D’ici là, rien à faire. Tu peux déjà parcourir les notions.' };
  }

  if (e.aSeance && e.seanceFaite) {
    // Les séances n'ont pas de date : la suivante est prête, sans obligation.
    return { ...base, cas: 'seance-faite', titre: 'Séance faite pour aujourd’hui.', sousTitre: 'Le reste de la journée t’appartient. Si tu as encore du temps, la suivante est prête.' };
  }

  if (e.aSeance) {
    if (premiereFois) return { ...base, cas: 'seance', titre: 'Bienvenue. Voici ta première séance.' };
    if (retour) {
      return {
        ...base,
        cas: 'seance',
        titre: 'Te revoilà.',
        sousTitre: 'Rien à rattraper : on reprend le chemin là où il en est aujourd’hui.'
      };
    }
    return { ...base, cas: 'seance', titre: 'Bonjour, la suite du chemin t’attend.' };
  }

  const suite = e.prochaine ? `Prochaine séance ${nomJour(e.prochaine)} ${formatJourMois(e.prochaine)}.` : undefined;
  return {
    ...base,
    cas: 'repos',
    titre: retour ? 'Te revoilà. Aujourd’hui est un jour libre.' : 'Jour libre aujourd’hui.',
    sousTitre: suite
  };
}
