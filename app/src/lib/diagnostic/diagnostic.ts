/**
 * Diagnostic de niveau (mise en route, docs/03) : une dizaine de QCM courts tirés des premières
 * étapes du chemin. Une réponse juste place la notion comme déjà vue : le chemin la reprend en
 * révision plutôt qu'en découverte. Une réponse fausse, ou « Je ne sais pas », n'est pas enregistrée :
 * rien ne compte contre la candidate avant d'avoir travaillé.
 */
import type { BaseContenus, EtapeParcours, Qcm, Reglages } from '$lib/types';
import { activitesDe } from '$lib/contenus/base';
import { etapesDuPerimetre, profilActif } from '$lib/moteur/perimetre';
import { resultatQcm } from '$lib/activites/logique';

export const NOMBRE_QUESTIONS = 10;

export interface QuestionDiagnostic {
  qcm: Qcm;
  notion: string;
  etape: EtapeParcours;
}

/** Réponse donnée : les choix cochés, ou `null` pour « Je ne sais pas ». */
export type ReponseDiagnostic = number[] | null;

/** QCM utilisables pour une notion : courts et pas trop difficiles, les plus simples d'abord. */
function qcmDe(base: BaseContenus, notion: string, profil?: string): Qcm[] {
  return activitesDe(base, notion, profil)
    .filter((a): a is Qcm => a.type === 'qcm' && a.difficulte <= 2)
    .sort((a, b) => a.difficulte - b.difficulte || a.id.localeCompare(b.id));
}

/**
 * Choisit les questions, dans l'ordre du chemin : une par étape (la première notion de l'étape qui
 * a un QCM), puis, s'il en manque, une deuxième notion par étape, et ainsi de suite.
 */
export function questionsDiagnostic(base: BaseContenus, reglages: Reglages, nombre = NOMBRE_QUESTIONS): QuestionDiagnostic[] {
  const profil = profilActif(base, reglages)?.id;
  const etapes = etapesDuPerimetre(base, reglages);
  const candidates = etapes.map((etape) =>
    etape.notions.flatMap((notion) => {
      const q = qcmDe(base, notion, profil)[0];
      return q ? [{ qcm: q, notion, etape }] : [];
    })
  );
  const res: QuestionDiagnostic[] = [];
  for (let rang = 0; res.length < nombre; rang++) {
    let ajout = false;
    for (const liste of candidates) {
      if (res.length >= nombre) break;
      if (liste[rang]) {
        res.push(liste[rang]);
        ajout = true;
      }
    }
    if (!ajout) break;
  }
  // Remet les questions dans l'ordre du chemin (étape, puis notion).
  const rangEtape = new Map(etapes.map((e, i) => [e.id, i]));
  const rangNotion = (q: QuestionDiagnostic) => q.etape.notions.indexOf(q.notion);
  return res.sort((a, b) => rangEtape.get(a.etape.id)! - rangEtape.get(b.etape.id)! || rangNotion(a) - rangNotion(b));
}

export interface BilanDiagnostic {
  /** Questions réussies : leurs notions sont placées comme déjà vues. */
  reussies: QuestionDiagnostic[];
  /** Questions manquées ou passées : leurs notions seront découvertes normalement. */
  aDecouvrir: QuestionDiagnostic[];
}

export function bilanDiagnostic(questions: QuestionDiagnostic[], reponses: ReponseDiagnostic[]): BilanDiagnostic {
  const reussies: QuestionDiagnostic[] = [];
  const aDecouvrir: QuestionDiagnostic[] = [];
  questions.forEach((q, i) => {
    const r = reponses[i];
    if (r && r.length && resultatQcm(q.qcm, r) === 'reussi') reussies.push(q);
    else aDecouvrir.push(q);
  });
  return { reussies, aDecouvrir };
}
