/**
 * Positionnement (mise en route, docs/03 et docs/04 § 4.2) : des QCM de niveau concours (difficulté 2
 * ou plus) sur les premières étapes du chemin principal, deux par étape. Une étape dont les deux
 * réponses sont justes est validée d'un coup : elle ne revient plus qu'en révision. Une réponse fausse,
 * ou « Je ne sais pas », n'est pas enregistrée : rien ne compte contre la candidate avant d'avoir travaillé.
 * Les bases du collège et du lycée ne sont pas interrogées (elles sont tenues pour acquises), ni la
 * didactique, sauf dans un chemin qui l'enseigne.
 */
import type { BaseContenus, EtapeParcours, Qcm, Reglages } from '$lib/types';
import { activitesDe } from '$lib/contenus/base';
import { cheminActif, etapesDuPerimetre, profilActif } from '$lib/moteur/perimetre';
import { resultatQcm } from '$lib/activites/logique';

/** Étapes interrogées au plus (deux questions chacune). */
export const NOMBRE_ETAPES = 6;
/** Questions par étape ; toutes justes pour valider l'étape. */
export const QUESTIONS_PAR_ETAPE = 2;
/** @deprecated Ancien diagnostic (une question par notion) ; gardé pour les anciens imports. */
export const NOMBRE_QUESTIONS = NOMBRE_ETAPES * QUESTIONS_PAR_ETAPE;
/** Difficulté minimale d'une question : le niveau du concours, pas un calcul de collège. */
export const DIFFICULTE_MIN = 2;

export interface QuestionDiagnostic {
  qcm: Qcm;
  notion: string;
  etape: EtapeParcours;
}

/** Réponse donnée : les choix cochés, ou `null` pour « Je ne sais pas ». */
export type ReponseDiagnostic = number[] | null;

/** QCM de niveau concours pour une notion, les plus proches de la difficulté 2 d'abord. */
function qcmDe(base: BaseContenus, notion: string, profil?: string): Qcm[] {
  return activitesDe(base, notion, profil)
    .filter((a): a is Qcm => a.type === 'qcm' && a.difficulte >= DIFFICULTE_MIN)
    .sort((a, b) => a.difficulte - b.difficulte || a.id.localeCompare(b.id));
}

/**
 * Deux questions pour une étape : sur deux notions différentes si possible (les premières de l'étape
 * qui ont un QCM de niveau), sinon deux QCM de la même notion. `null` si l'étape n'en a pas assez.
 */
function questionsEtape(base: BaseContenus, etape: EtapeParcours, profil?: string): QuestionDiagnostic[] | null {
  const parNotion = etape.notions.map((notion) => ({ notion, qcm: qcmDe(base, notion, profil) })).filter((x) => x.qcm.length);
  const res: QuestionDiagnostic[] = [];
  const pris = new Set<string>();
  for (let rang = 0; res.length < QUESTIONS_PAR_ETAPE; rang++) {
    let ajout = false;
    for (const x of parNotion) {
      if (res.length >= QUESTIONS_PAR_ETAPE) break;
      const q = x.qcm[rang];
      if (q && !pris.has(q.id)) {
        res.push({ qcm: q, notion: x.notion, etape });
        pris.add(q.id);
        ajout = true;
      }
    }
    if (!ajout) break;
  }
  return res.length === QUESTIONS_PAR_ETAPE ? res : null;
}

/**
 * Choisit les questions dans l'ordre du chemin principal : deux par étape, sur les premières étapes
 * qui en ont (sans les étapes déjà validées), au plus `nombreEtapes`.
 */
export function questionsDiagnostic(base: BaseContenus, reglages: Reglages, nombreEtapes = NOMBRE_ETAPES): QuestionDiagnostic[] {
  const profil = profilActif(base, reglages)?.id;
  const dejaValidees = new Set(reglages.positionnement?.etapesValidees ?? []);
  // Les connaissances mathématiques d'abord ; la didactique ne se « place » que dans un chemin qui l'enseigne.
  const enseigner = cheminActif(base, reglages)?.angle === 'enseigner';
  const res: QuestionDiagnostic[] = [];
  let etapes = 0;
  for (const etape of etapesDuPerimetre(base, reglages)) {
    if (etapes >= nombreEtapes) break;
    if (dejaValidees.has(etape.id) || (etape.domaine === 'didactique' && !enseigner)) continue;
    const qs = questionsEtape(base, etape, profil);
    if (!qs) continue;
    res.push(...qs);
    etapes++;
  }
  return res;
}

export interface BilanDiagnostic {
  /** Étapes validées : toutes leurs questions justes. */
  etapesValidees: EtapeParcours[];
  /** Étapes à parcourir normalement (au moins une réponse fausse ou passée). */
  etapesAParcourir: EtapeParcours[];
  /** Questions justes (toutes étapes). */
  reussies: QuestionDiagnostic[];
  /** Questions manquées ou passées. */
  aDecouvrir: QuestionDiagnostic[];
}

export function bilanDiagnostic(questions: QuestionDiagnostic[], reponses: ReponseDiagnostic[]): BilanDiagnostic {
  const reussies: QuestionDiagnostic[] = [];
  const aDecouvrir: QuestionDiagnostic[] = [];
  const etapes = new Map<string, { etape: EtapeParcours; ok: boolean }>();
  questions.forEach((q, i) => {
    const r = reponses[i];
    const juste = !!r && r.length > 0 && resultatQcm(q.qcm, r) === 'reussi';
    (juste ? reussies : aDecouvrir).push(q);
    const et = etapes.get(q.etape.id) ?? { etape: q.etape, ok: true };
    et.ok &&= juste;
    etapes.set(q.etape.id, et);
  });
  const liste = [...etapes.values()];
  return {
    etapesValidees: liste.filter((x) => x.ok).map((x) => x.etape),
    etapesAParcourir: liste.filter((x) => !x.ok).map((x) => x.etape),
    reussies,
    aDecouvrir
  };
}
