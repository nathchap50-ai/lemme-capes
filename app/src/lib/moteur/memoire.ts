/**
 * Répétition espacée (FSRS, via ts-fsrs, docs/04 § 4.3). Les échéances sont des journées entières :
 * pas d'étapes d'apprentissage à la minute, la plus petite unité est le lendemain.
 *
 * - Les flashcards sont révisées une à une (id de la carte) ; les notions le sont à travers
 *   leurs exercices (id `notion:<id>`, note déduite du résultat de la tentative).
 * - Aucune échéance après le dernier jour planifié : un intervalle trop long est tronqué et
 *   ramené dans la phase « Sujets », pour que chaque notion étudiée y revienne au moins une fois.
 * - La rétention visée (90 %) baisse automatiquement si la charge de révision dépasse le budget.
 */
import { createEmptyCard, fsrs, generatorParameters, Rating, type Card, type Grade } from 'ts-fsrs';
import type { EtatMemoire, Jour, Tentative } from '$lib/types';
import { ajouterJours, ecartJours, maxJour } from '$lib/outils/dates';
import type { NoteRevision } from './contrat';

export const RETENTION_CIBLE = 0.9;
export const RETENTION_MIN = 0.8;
/** Part du budget du jour réservée au plus aux révisions espacées. */
export const PART_REVISIONS = 0.4;
/** Durée estimée de la révision d'une notion (un exercice court). */
export const MINUTES_REVISION_NOTION = 5;

const NOTES: Record<NoteRevision, Grade> = {
  oublie: Rating.Again,
  difficile: Rating.Hard,
  bien: Rating.Good,
  facile: Rating.Easy
};

const planificateurs = new Map<number, ReturnType<typeof fsrs>>();
function planificateur(retention: number) {
  let f = planificateurs.get(retention);
  if (!f) {
    f = fsrs(
      generatorParameters({
        request_retention: retention,
        enable_fuzz: false,
        enable_short_term: false,
        learning_steps: [],
        relearning_steps: []
      })
    );
    planificateurs.set(retention, f);
  }
  return f;
}

/** Midi UTC du jour : évite tout effet de fuseau. */
function midi(jour: Jour): Date {
  return new Date(`${jour}T12:00:00Z`);
}

function carteDepuis(etat: EtatMemoire | undefined, jour: Jour): Card {
  if (etat?.fsrs) {
    const c = etat.fsrs as Record<string, unknown>;
    // Une révision datée après le jour (horloge reculée, sauvegarde d'un autre ordinateur) ferait
    // échouer FSRS sur un écart négatif : on la ramène au jour même.
    const derniere = c.last_review ? new Date(c.last_review as string) : undefined;
    const maintenant = midi(jour);
    return {
      ...(c as unknown as Card),
      due: new Date(c.due as string),
      last_review: derniere && derniere > maintenant ? maintenant : derniere
    };
  }
  return createEmptyCard(midi(jour));
}

export interface OptionsRevision {
  /** Rétention visée (0,9 par défaut). */
  retention?: number;
  /** Dernier jour planifiable (avant la marge des écrits) : aucune échéance au-delà. */
  echeanceMax?: Jour;
  /** Premier jour de la phase « Sujets » : un intervalle tronqué y ramène l'élément. */
  debutSujets?: Jour;
}

/** Petit hachage stable d'un identifiant (pour étaler les échéances tronquées). */
function hachage(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
}

/**
 * Tronque une échéance qui tomberait après `echeanceMax` : l'élément revient dans la phase
 * « Sujets » (ou, sans phase connue, dans les 5 derniers jours), à un jour stable selon son id
 * pour ne pas tout entasser sur la veille des écrits.
 */
export function tronquerEcheance(id: string, jour: Jour, echeance: Jour, options: OptionsRevision): Jour {
  const max = options.echeanceMax;
  if (!max || echeance <= max) return echeance;
  // Révision faite dans la marge : plus rien n'est planifié, l'échéance naturelle reste.
  if (max <= jour) return echeance;
  let debut = options.debutSujets ?? ajouterJours(max, -4);
  debut = maxJour(debut, ajouterJours(jour, 1));
  if (debut > max) return max;
  const largeur = ecartJours(debut, max) + 1;
  return ajouterJours(max, -(hachage(id) % largeur));
}

/** Applique une révision et renvoie le nouvel état de mémoire. */
export function reviser(
  etat: EtatMemoire | undefined,
  id: string,
  note: NoteRevision,
  jour: Jour,
  options: OptionsRevision = {}
): EtatMemoire {
  const f = planificateur(options.retention ?? RETENTION_CIBLE);
  const { card } = f.next(carteDepuis(etat, jour), midi(jour), NOTES[note]);
  const naturelle = ajouterJours(jour, Math.max(1, ecartJours(jour, card.due.toISOString().slice(0, 10))));
  const echeance = tronquerEcheance(id, jour, naturelle, options);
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
    .sort(comparerDus);
}

export function comparerDus(a: EtatMemoire, b: EtatMemoire): number {
  return a.echeance.localeCompare(b.echeance) || a.stabilite - b.stabilite || a.id.localeCompare(b.id);
}

export const estNotion = (id: string) => id.startsWith('notion:');
export const idNotion = (id: string) => id.slice('notion:'.length);

/**
 * Rétention visée selon la charge : `charge` minutes de révisions attendues pour `capacite`
 * minutes disponibles. Au-delà du budget, on baisse jusqu'à 80 % (intervalles plus longs).
 */
export function retentionSelonCharge(charge: number, capacite: number): number {
  if (capacite <= 0 || charge <= capacite) return RETENTION_CIBLE;
  const r = RETENTION_CIBLE - 0.1 * (charge / capacite - 1);
  return Math.max(RETENTION_MIN, Math.round(r * 100) / 100);
}
