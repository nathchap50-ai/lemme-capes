import type { Jour, Reglages } from '$lib/types';

/** Réglages d'un premier lancement, avant la mise en route. */
export function reglagesParDefaut(aujourdhui: Jour): Reglages {
  return {
    concours: 'capes-ext-bac5-2027',
    cafep: false,
    dateDebut: aujourdhui,
    joursTravailles: [0, 1, 2, 3, 4],
    minutesParJour: 45,
    minutesWeekend: null,
    exclureFeries: true,
    datesBloquees: [],
    semainesAllegees: {},
    diagnostic: 'a-faire',
    assistant: { fournisseur: 'aucun', confirmerEnvoiPhoto: true, plafondQuotidien: 40, avertissementClaudeAccepte: false },
    affichage: { tailleTexte: 'normale', theme: 'clair', reduireAnimations: false },
    miseEnRouteTerminee: false
  };
}

/** Complète des réglages enregistrés par une ancienne version avec les champs ajoutés depuis. */
export function completerReglages(r: Partial<Reglages>, aujourdhui: Jour): Reglages {
  const d = reglagesParDefaut(aujourdhui);
  return { ...d, ...r, assistant: { ...d.assistant, ...r.assistant }, affichage: { ...d.affichage, ...r.affichage } };
}
