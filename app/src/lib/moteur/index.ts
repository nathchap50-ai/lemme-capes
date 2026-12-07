/**
 * Moteur de parcours : fonctions pures, sans accès aux données ni à l'interface.
 * Voir docs/04-moteur-de-parcours.md. Entrée unique : `EntreeMoteur`.
 */
export type { EntreeMoteur, NoteRevision } from './contrat';
export {
  calculerPlan,
  calculerRythme,
  nombreDeSeances,
  seanceDuJour,
  prochaineSeance,
  seanceSuivante,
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
export {
  joursDeSeance,
  decouperPhases,
  PROPORTIONS_PHASES,
  seancesParSemainePrevues,
  seancesParJourTravaille,
  capaciteSeances,
  joursDeRepere
} from './calendrier';
export { cheminsDuProfil, choisirChemin, cheminParDefaut, idSeanceChemin, lireIdSeance, cheminDeSeance, ID_CHEMIN_GENERAL } from './chemins';
export { apercuChemins, cheminsDisponibles, idCheminPrincipal, resumerChemin } from './apercu';
export { toutesLesSeancesFaites, jourDeSeanceDatee, type SeanceFaite } from './historique';
export { notionDansProfil, notionDuSocle, dateLimiteChoix, rappelChoix, cheminActif, etapesDuPerimetre } from './perimetre';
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
export { difficulteCible } from './seance';
