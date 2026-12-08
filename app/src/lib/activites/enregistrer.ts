/**
 * Enregistrement d'une tentative à la fin d'une activité : passe par `app` (jamais par le dépôt),
 * rattache les photos et fait avancer les erreurs du carnet concernées.
 */
import { app } from '$lib/etat/app.svelte';
import { ajouterJours } from '$lib/outils/dates';
import type { Activite, Autonomie, ErreurCarnet, Origine, Resultat, Tentative } from '$lib/types';
import { choisirARetenter, erreurApresTentative, estInedit } from './logique';

/** Contexte d'une activité jouée : dans une séance ou en entraînement libre. */
export interface ContexteActivite {
  contexte: Tentative['contexte'];
  seanceId?: string;
  /** Question du test posé avant la fiche (voir `Tentative.test`). */
  test?: boolean;
  /**
   * Élément déjà fait, revu dans la séance : la nouvelle réponse est gardée comme entraînement libre,
   * hors séance, et une carte n'est pas notée une deuxième fois.
   */
  revoir?: boolean;
}

/** Ce qu'une activité rapporte quand le candidat a terminé. */
export interface IssueActivite {
  resultat: Resultat;
  autonomie: Autonomie;
  confusions: string[];
  reponse?: Tentative['reponse'];
  correctionOrigine?: Origine;
  dureeSecondes?: number;
}

/** Tentative enregistrée, avec l'erreur créée si le candidat l'a gardée dans le carnet. */
export interface ActiviteTerminee {
  tentative: Tentative;
  erreur?: ErreurCarnet;
}

/** Enregistre la tentative, rattache les photos et met à jour les erreurs du carnet liées à cette activité. */
export async function enregistrerIssue(
  activite: Activite,
  issue: IssueActivite,
  ctx: ContexteActivite,
  id?: string
): Promise<Tentative> {
  const inedit = estInedit(app.tentatives, activite.id);
  const precedentes = app.tentatives;
  const tentative = await app.enregistrerTentative(
    {
      id,
      activiteId: activite.id,
      notions: activite.notions,
      geste: activite.geste,
      contexte: ctx.revoir ? 'libre' : ctx.contexte,
      seanceId: ctx.revoir ? undefined : ctx.seanceId,
      resultat: issue.resultat,
      autonomie: issue.autonomie,
      inedit,
      confusions: issue.confusions,
      reponse: issue.reponse,
      correctionOrigine: issue.correctionOrigine,
      dureeSecondes: issue.dureeSecondes,
      ...(ctx.test && !ctx.revoir ? { test: true } : {})
    },
    { reviserNotion: activite.type !== 'flashcard' }
  );

  const photos = issue.reponse?.photos ?? [];
  if (photos.length) {
    const lues = await app.lirePhotos(photos);
    await app.enregistrerPhotos(lues.map((p) => ({ ...p, tentativeId: tentative.id })));
  }

  for (const e of app.erreurs) {
    const maj = erreurApresTentative(e, tentative, app.base, precedentes, app.profil?.id);
    if (maj) await app.majErreur(e.id, maj);
  }
  return tentative;
}

/** Garde une tentative dans le carnet d'erreurs, avec une activité à retenter (de préférence inédite). */
export async function garderDansCarnet(
  activite: Activite,
  tentative: Tentative,
  explication: string,
  confusions: string[],
  dansJours: number
): Promise<ErreurCarnet> {
  const aRetenter = choisirARetenter(app.base, app.tentatives, activite, app.profil?.id);
  return app.enregistrerErreur({
    activiteId: activite.id,
    tentativeId: tentative.id,
    notions: activite.notions,
    confusions,
    explication: explication.trim(),
    explicationOrigine: 'utilisateur',
    aRetenter,
    retenterLe: ajouterJours(app.aujourdhui, dansJours)
  });
}
