/**
 * Moteur de parcours : fonctions pures, sans accès aux données ni à l'interface.
 * Voir docs/04-moteur-de-parcours.md.
 */
export type { EntreeMoteur, NoteRevision } from './contrat';
export {
  calculerPlan,
  seanceDuJour,
  prochaineSeance,
  profilActif,
  parcoursActif,
  estJourTravaille,
  minutesDuJour,
  dernierJourPlanifie,
  MARGE_AVANT_ECRITS
} from './plan';
export { reviser, noteDepuisTentative, elementsDus, type OptionsRevision } from './memoire';
export { calculerProgression, niveauDepuis, regularite } from './progression';
export { ajusterSeance, alternativesTheme, suggestionsLibres } from './ajustements';
