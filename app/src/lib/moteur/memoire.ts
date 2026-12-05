/**
 * Répétition espacée (FSRS, via ts-fsrs). Les échéances sont des journées entières :
 * pas d'étapes d'apprentissage à la minute, la plus petite unité est le lendemain.
 */
import { createEmptyCard, fsrs, generatorParameters, Rating, type Card, type Grade } from 'ts-fsrs';
import type { EtatMemoire, Jour, Tentative } from '$lib/types';
import { ajouterJours, ecartJours, minJour } from '$lib/outils/dates';
import type { NoteRevision } from './contrat';

const NOTES: Record<NoteRevision, Grade> = {
  oublie: Rating.Again,
  difficile: Rating.Hard,
  bien: Rating.Good,
  facile: Rating.Easy
};

function planificateur(retention: number) {
  return fsrs(
    generatorParameters({
      request_retention: retention,
      enable_fuzz: false,
      enable_short_term: false,
      learning_steps: [],
      relearning_steps: []
    })
  );
}

/** Midi UTC du jour : évite tout effet de fuseau. */
function midi(jour: Jour): Date {
  return new Date(`${jour}T12:00:00Z`);
}

function carteDepuis(etat: EtatMemoire | undefined, jour: Jour): Card {
  if (etat?.fsrs) {
    const c = etat.fsrs as Record<string, unknown>;
    return {
      ...(c as unknown as Card),
      due: new Date(c.due as string),
      last_review: c.last_review ? new Date(c.last_review as string) : undefined
    };
  }
  return createEmptyCard(midi(jour));
}

export interface OptionsRevision {
  /** Rétention visée (0,9 par défaut). */
  retention?: number;
  /** Aucune échéance au-delà de ce jour (veille des écrits) : intervalle tronqué. */
  echeanceMax?: Jour;
}

/** Applique une révision et renvoie le nouvel état de mémoire. */
export function reviser(
  etat: EtatMemoire | undefined,
  id: string,
  note: NoteRevision,
  jour: Jour,
  options: OptionsRevision = {}
): EtatMemoire {
  const f = planificateur(options.retention ?? 0.9);
  const { card } = f.next(carteDepuis(etat, jour), midi(jour), NOTES[note]);
  let echeance = ajouterJours(jour, Math.max(1, ecartJours(jour, card.due.toISOString().slice(0, 10))));
  if (options.echeanceMax && options.echeanceMax > jour) echeance = minJour(echeance, options.echeanceMax);
  return {
    id,
    echeance,
    stabilite: card.stability,
    difficulte: card.difficulty,
    repetitions: card.reps,
    oublis: card.lapses,
    derniereRevision: jour,
    fsrs: { ...card, due: card.due.toISOString(), last_review: card.last_review?.toISOString() }
  };
}

/** Traduit le résultat d'un exercice en note FSRS pour la notion. Une réussite aidée vaut moins. */
export function noteDepuisTentative(t: Pick<Tentative, 'resultat' | 'autonomie'>): NoteRevision {
  if (t.resultat === 'echoue' || t.autonomie === 'corrige') return 'oublie';
  if (t.resultat === 'partiel' || t.autonomie !== 'seul') return 'difficile';
  return 'bien';
}

/** Éléments dont l'échéance est arrivée, les plus en retard d'abord. */
export function elementsDus(memoire: Record<string, EtatMemoire>, jour: Jour): EtatMemoire[] {
  return Object.values(memoire)
    .filter((e) => e.echeance <= jour)
    .sort((a, b) => a.echeance.localeCompare(b.echeance) || a.stabilite - b.stabilite);
}
