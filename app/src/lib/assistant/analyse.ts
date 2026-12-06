/**
 * Lecture défensive des réponses de l'assistant. Un modèle peut entourer son JSON de texte,
 * d'un bloc de code, oublier un champ ou en inventer : on extrait, on vérifie chaque champ,
 * on borne les longueurs, et l'on refuse ce qui n'est pas exploitable plutôt que de l'afficher.
 */
import type { Exercice } from '$lib/types';
import type {
  ActionAssistant,
  LigneLue,
  RemarqueCorrection,
  ReponseAssistant,
  ReponseCorrection
} from './contrat';

export type Analyse<T> = { ok: true; valeur: T } | { ok: false; raison: string };

const LONGUEUR_MAX = 4000;
const ELEMENTS_MAX = 40;

/**
 * Extrait le premier objet JSON d'un texte : accepte un bloc ```json, du texte autour,
 * des guillemets typographiques autour du tout. Renvoie `undefined` si rien n'est lisible.
 */
export function extraireJson(brut: string): unknown {
  if (typeof brut !== 'string') return undefined;
  const t = brut.trim();
  const essais: string[] = [];
  const bloc = /```(?:json)?\s*([\s\S]*?)```/i.exec(t);
  if (bloc) essais.push(bloc[1].trim());
  essais.push(t);
  for (const e of essais) {
    try {
      const v = JSON.parse(e);
      if (v && typeof v === 'object') return v;
    } catch {
      // On tente l'extraction de l'objet équilibré ci-dessous.
    }
    const obj = objetEquilibre(e);
    if (obj) {
      try {
        return JSON.parse(obj);
      } catch {
        // Objet mal formé : essai suivant.
      }
    }
  }
  return undefined;
}

/** Le premier `{ … }` équilibré du texte, en tenant compte des chaînes et des échappements. */
function objetEquilibre(t: string): string | undefined {
  const debut = t.indexOf('{');
  if (debut < 0) return undefined;
  let profondeur = 0;
  let dansChaine = false;
  let echappe = false;
  for (let i = debut; i < t.length; i++) {
    const c = t[i];
    if (dansChaine) {
      if (echappe) echappe = false;
      else if (c === '\\') echappe = true;
      else if (c === '"') dansChaine = false;
      continue;
    }
    if (c === '"') dansChaine = true;
    else if (c === '{') profondeur++;
    else if (c === '}') {
      profondeur--;
      if (profondeur === 0) return t.slice(debut, i + 1);
    }
  }
  return undefined;
}

/* Petits lecteurs de champs. */

function chaine(v: unknown, max = LONGUEUR_MAX): string | undefined {
  if (typeof v !== 'string') return undefined;
  const t = v.trim();
  if (!t) return undefined;
  return t.length > max ? `${t.slice(0, max - 1).trimEnd()}…` : t;
}

function entierPositif(v: unknown): number | undefined {
  const n = typeof v === 'string' ? Number(v) : v;
  return typeof n === 'number' && Number.isInteger(n) && n > 0 && n < 10_000 ? n : undefined;
}

function chaines(v: unknown, max = 8): string[] {
  if (!Array.isArray(v)) return [];
  return v
    .map((x) => chaine(x, 600))
    .filter((x): x is string => !!x)
    .slice(0, max);
}

function estObjet(v: unknown): v is Record<string, unknown> {
  return !!v && typeof v === 'object' && !Array.isArray(v);
}

/** Les phrases d'un texte (découpe simple, suffisante pour borner un indice). */
export function phrases(t: string): string[] {
  return t
    .replace(/\$[^$]*\$/g, (m) => m.replace(/[.!?]/g, '·'))
    .split(/(?<=[.!?])\s+(?=[A-ZÀ-ÖØ-Ý«(])/)
    .map((p) => p.trim())
    .filter(Boolean);
}

/** Normalisation grossière d'une expression (espaces, accolades, \left \right) pour les comparaisons. */
function normaliserExpression(e: string): string {
  return e
    .replace(/\\(left|right|displaystyle|,|;|!)/g, '')
    .replace(/[\s{}$]/g, '')
    .replace(/\\dfrac|\\tfrac/g, '\\frac')
    .toLowerCase();
}

/**
 * Règles qui écartent un indice qui donnerait la réponse : verdict vrai/faux annoncé,
 * ligne fautive désignée, résultat attendu recopié. Renvoie la raison du refus, ou `undefined`.
 */
export function indiceDonneLaSolution(indice: string, activite: Exercice): string | undefined {
  const t = indice.toLowerCase();
  if (activite.type === 'vrai-faux' && /(l['’]?affirmation|la proposition|l['’]?énoncé|c['’]est|elle est|réponse)\s+(est\s+)?(vraie?|faux|fausse)\b/.test(t)) {
    return 'verdict annoncé';
  }
  if (activite.type === 'critique' && activite.ligneFautive && new RegExp(`ligne\\s*${activite.ligneFautive}\\b`).test(t)) {
    return 'ligne fautive désignée';
  }
  if (activite.reponseAttendue) {
    const attendu = normaliserExpression(activite.reponseAttendue);
    if (attendu.length >= 3 && normaliserExpression(indice).includes(attendu)) return 'résultat donné';
  }
  return undefined;
}

/* ------------------------------------------------------------------ */
/* Analyse par action                                                  */
/* ------------------------------------------------------------------ */

function analyserCorrection(o: Record<string, unknown>): Analyse<ReponseCorrection> {
  const resultat = o.resultat;
  if (resultat !== 'reussi' && resultat !== 'partiel' && resultat !== 'echoue') return { ok: false, raison: 'verdict absent' };
  const titre = chaine(o.titre, 160);
  const commentaire = chaine(o.commentaire, 1500);
  if (!titre || !commentaire) return { ok: false, raison: 'titre ou commentaire absent' };
  const remarques: RemarqueCorrection[] = [];
  if (Array.isArray(o.remarques)) {
    for (const r of o.remarques.slice(0, 12)) {
      if (!estObjet(r)) continue;
      const texte = chaine(r.texte, 1200);
      if (!texte) continue;
      const ligne = entierPositif(r.ligne);
      const photo = entierPositif(r.photo);
      remarques.push({
        repere: remarques.length + 1,
        texte,
        citation: chaine(r.citation, 300),
        ancre: ligne || photo ? { ligne, photo: photo ? String(photo) : undefined } : undefined
      });
    }
  }
  const lectures = Array.isArray(o.lecturesIncertaines)
    ? o.lecturesIncertaines
        .filter(estObjet)
        .map((l) => ({ ligne: entierPositif(l.ligne), lu: chaine(l.lu, 300) }))
        .filter((l): l is { ligne: number; lu: string } => !!l.ligne && !!l.lu)
        .slice(0, 20)
    : [];
  return {
    ok: true,
    valeur: {
      action: 'corriger',
      retour: {
        statut: 'corrige',
        resultat,
        titre,
        commentaire,
        remarques,
        confusions: chaines(o.confusions, 6),
        origine: 'ia',
        lecturesIncertaines: lectures.length ? lectures : undefined,
        autreDemarche: o.autreDemarche === true ? true : undefined
      }
    }
  };
}

function analyserLecture(o: Record<string, unknown>): Analyse<ReponseAssistant> {
  if (!Array.isArray(o.lignes)) return { ok: false, raison: 'lignes absentes' };
  const lignes: LigneLue[] = [];
  for (const l of o.lignes.slice(0, 200)) {
    if (typeof l === 'string') {
      const texte = chaine(l, 600);
      if (texte) lignes.push({ numero: lignes.length + 1, texte, incertain: false });
      continue;
    }
    if (!estObjet(l)) continue;
    const texte = chaine(l.texte, 600);
    if (!texte) continue;
    lignes.push({ numero: lignes.length + 1, texte, incertain: l.incertain === true, photo: entierPositif(l.photo) });
  }
  if (!lignes.length) return { ok: false, raison: 'aucune ligne lue' };
  return { ok: true, valeur: { action: 'lire-photo', lignes, remarque: chaine(o.remarque, 400) } };
}

/**
 * Analyse le texte brut renvoyé par le fournisseur pour une action donnée.
 * `activite` sert aux règles de sûreté (un indice ne doit pas donner la solution).
 */
export function analyserReponse(action: ActionAssistant, brut: string, activite?: Exercice): Analyse<ReponseAssistant> {
  const v = extraireJson(brut);
  if (!estObjet(v)) return { ok: false, raison: 'pas de JSON lisible' };
  switch (action) {
    case 'indice': {
      const t = chaine(v.indice, 600);
      if (!t) return { ok: false, raison: 'indice absent' };
      // Une ou deux phrases : on coupe au-delà.
      const indice = phrases(t).slice(0, 2).join(' ') || t;
      if (activite) {
        const fuite = indiceDonneLaSolution(indice, activite);
        if (fuite) return { ok: false, raison: `indice écarté (${fuite})` };
      }
      return { ok: true, valeur: { action, indice } };
    }
    case 'etape-fragile': {
      const passage = chaine(v.passage, 400);
      const explication = chaine(v.explication, 1500);
      if (!passage || !explication) return { ok: false, raison: 'passage ou explication absent' };
      return { ok: true, valeur: { action, passage, explication, ligne: entierPositif(v.ligne), photo: entierPositif(v.photo) } };
    }
    case 'corriger':
      return analyserCorrection(v);
    case 'expliquer-ligne': {
      const explication = chaine(v.explication, 2000);
      return explication ? { ok: true, valeur: { action, explication } } : { ok: false, raison: 'explication absente' };
    }
    case 'exemple-simple': {
      const enonce = chaine(v.enonce, 1200);
      const etapes = chaines(v.etapes, 8);
      const conclusion = chaine(v.conclusion, 800);
      if (!enonce || !etapes.length || !conclusion) return { ok: false, raison: 'exemple incomplet' };
      return { ok: true, valeur: { action, enonce, etapes, conclusion } };
    }
    case 'question-jury': {
      const question = chaine(v.question, 600);
      return question ? { ok: true, valeur: { action, question, intention: chaine(v.intention, 400) } } : { ok: false, raison: 'question absente' };
    }
    case 'entretien': {
      const question = chaine(v.question, 600);
      const retour = chaine(v.retour, 2000);
      if (!question && !retour) return { ok: false, raison: 'ni question ni retour' };
      const pointsForts = chaines(v.pointsForts, 4);
      const aAmeliorer = chaines(v.aAmeliorer, 4);
      return {
        ok: true,
        valeur: {
          action,
          question,
          retour,
          pointsForts: pointsForts.length ? pointsForts : undefined,
          aAmeliorer: aAmeliorer.length ? aAmeliorer : undefined
        }
      };
    }
    case 'lire-photo':
      return analyserLecture(v);
    case 'conversation': {
      const texte = chaine(v.texte, 8000);
      if (!texte) return { ok: false, raison: 'réponse vide' };
      return { ok: true, valeur: { action, texte, relances: chaines(v.relances, 3).map((r) => r.slice(0, 200)) } };
    }
  }
  return { ok: false, raison: 'action inconnue' };
}

/** Garde les seules confusions connues de l'activité (un modèle peut en inventer). */
export function filtrerConfusions(proposees: string[], connues: string[]): string[] {
  const ok = new Set(connues);
  return [...new Set(proposees.filter((c) => ok.has(c)))].slice(0, ELEMENTS_MAX);
}

/** La transcription à enregistrer sur une photo, une fois les lignes confirmées. */
export function transcriptionDepuisLignes(lignes: LigneLue[], photo?: number): string {
  return lignes
    .filter((l) => photo === undefined || (l.photo ?? 1) === photo)
    .map((l) => l.texte)
    .join('\n');
}
