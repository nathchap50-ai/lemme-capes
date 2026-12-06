/**
 * Moteur de parcours : fonctions pures, sans accès aux données ni à l'interface.
 * Voir docs/04-moteur-de-parcours.md. Entrée unique : `EntreeMoteur`.
 */
export type { EntreeMoteur, NoteRevision } from './contrat';
export {
  calculerPlan,
  seanceDuJour,
  prochaineSeance,
  profilActif,
  parcoursActif,
  estJourTravaille,
  estJourDeSeance,
  minutesDuJour,
  dernierJourPlanifie,
  optionsRevision,
  retentionCible,
  MARGE_AVANT_ECRITS
} from './plan';
export { joursDeSeance, decouperPhases, PROPORTIONS_PHASES } from './calendrier';
export { notionDansProfil, notionDuSocle, dateLimiteChoix, rappelChoix } from './perimetre';
export {
  reviser,
  noteDepuisTentative,
  elementsDus,
  tronquerEcheance,
  retentionSelonCharge,
  RETENTION_CIBLE,
  RETENTION_MIN,
  type OptionsRevision
} from './memoire';
export { calculerProgression, niveauDepuis, niveauNotion, texteJustification, regularite } from './progression';
export { ajusterSeance, alternativesTheme, suggestionsLibres } from './ajustements';
export { SEUIL_ABSENCE, PALIERS_REPRISE, PLAFOND_RATTRAPAGE } from './reorganisation';
