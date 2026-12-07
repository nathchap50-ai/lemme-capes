/**
 * Transforme un fichier source en objet typé (notion, exercice, QCM, cartes, profil, parcours, confusions).
 * Chaque fonction renvoie l'objet et la liste des problèmes trouvés, sans lever d'exception :
 * un fichier défectueux ne doit jamais empêcher l'app de démarrer.
 */
import { parse as parseYaml } from 'yaml';
import {
  DOMAINES,
  GESTES,
  type Activite,
  type Carte,
  type ChoixQcm,
  type Confusion,
  type Difficulte,
  type Domaine,
  type Exercice,
  type Geste,
  type Notion,
  type Parcours,
  type ProfilEpreuves,
  type Provenance,
  type Qcm,
  type TypeActivite
} from '$lib/types';
import { extraireQuestionsJury } from './annales';
import { clesCamel, elementsListe, enJour, lireFichier, listeIds, sections, trouverSection } from './source';

export interface Analyse<T> {
  valeur: T | null;
  avertissements: string[];
}

const TYPES_EXERCICE: Exercice['type'][] = [
  'calcul',
  'vrai-faux',
  'contre-exemple',
  'critique',
  'demonstration',
  'annale-question',
  'oral-lecon',
  'oral-exercice',
  'entretien',
  'analyse-production'
];

function texte(v: unknown): string | undefined {
  if (v == null) return undefined;
  const s = String(v).trim();
  return s === '' ? undefined : s;
}

function nombre(v: unknown): number | undefined {
  if (v == null || v === '') return undefined;
  const n = Number(v);
  return Number.isFinite(n) ? n : undefined;
}

/**
 * Provenance depuis l'en-tête. Format actuel : `origine: lemme` + `relecture: a-relire|relu`.
 * Ancien format accepté : `origine: relu` (= lemme relu).
 */
export function lireProvenance(e: Record<string, unknown>, chemin: string, av: string[]): Provenance {
  let origine = texte(e.origine) ?? 'lemme';
  let statut = texte(e.relecture);
  if (origine === 'relu') {
    origine = 'lemme';
    statut ??= 'relu';
  }
  if (!['officiel', 'jury', 'lemme', 'ia', 'utilisateur'].includes(origine)) {
    av.push(`${chemin} : origine inconnue « ${origine} », remplacée par « lemme ».`);
    origine = 'lemme';
  }
  // Un document officiel ou du jury est la source elle-même : pas de relecture à faire.
  const defaut = origine === 'officiel' || origine === 'jury' ? 'relu' : 'a-relire';
  const relu = (statut ?? defaut) === 'relu';
  return {
    origine: origine as Provenance['origine'],
    relecture: relu
      ? { statut: 'relu', par: texte(e.relu_par), le: enJour(e.relu_le) }
      : { statut: 'a-relire' },
    source: texte(e.source),
    session: nombre(e.session),
    page: nombre(e.page),
    url: texte(e.url),
    licence: texte(e.licence)
  };
}

function lireDomaine(v: unknown, chemin: string, av: string[]): Domaine | null {
  const d = texte(v);
  if (d && (DOMAINES as readonly string[]).includes(d)) return d as Domaine;
  av.push(`${chemin} : domaine manquant ou inconnu (« ${d ?? ''} »).`);
  return null;
}

function lireGeste(v: unknown, defaut: Geste, chemin: string, av: string[]): Geste {
  const g = texte(v);
  if (!g) return defaut;
  if ((GESTES as readonly string[]).includes(g)) return g as Geste;
  av.push(`${chemin} : geste inconnu « ${g} », remplacé par « ${defaut} ».`);
  return defaut;
}

function lireDifficulte(v: unknown): Difficulte {
  const n = nombre(v);
  return n === 2 || n === 3 ? n : 1;
}

/** Domaine déduit du chemin `…/<categorie>/<domaine>/<fichier>.md`. */
function domaineDuChemin(chemin: string): string | undefined {
  const parties = chemin.split('/');
  return parties.length >= 2 ? parties[parties.length - 2] : undefined;
}

function idDuChemin(chemin: string): string {
  return (chemin.split('/').pop() ?? chemin).replace(/\.(md|ya?ml)$/, '');
}

// ————————————————————————————————————————————— Notions

export function analyserNotion(chemin: string, source: string): Analyse<Notion> {
  const av: string[] = [];
  const { entete: e, corps } = lireFichier(source);
  const id = texte(e.id) ?? idDuChemin(chemin);
  if (texte(e.id) && texte(e.id) !== idDuChemin(chemin)) {
    av.push(`${chemin} : l'id « ${e.id} » diffère du nom de fichier.`);
  }
  const domaine = lireDomaine(e.domaine ?? domaineDuChemin(chemin), chemin, av);
  if (!domaine) return { valeur: null, avertissements: av };
  const titre = texte(e.titre);
  if (!titre) av.push(`${chemin} : titre manquant.`);
  // Le titre `# …` en tête du corps est redondant avec l'en-tête : on le retire de la fiche.
  const corpsSansTitre = corps.replace(/^#\s+[^\n]*\n+/, '');
  return {
    valeur: {
      id,
      titre: titre ?? id,
      domaine,
      programmes: listeIds(e.programmes),
      profils: listeIds(e.profils),
      prerequis: listeIds(e.prerequis),
      ouvreSur: listeIds(e.ouvre_sur),
      voirAussi: listeIds(e.voir_aussi),
      corps: corpsSansTitre,
      chemin,
      ...lireProvenance(e, chemin, av)
    },
    avertissements: av
  };
}

// ————————————————————————————————————————————— Exercices

/** Champs communs aux activités, lus depuis l'en-tête. */
function lireCommun(e: Record<string, unknown>, chemin: string, av: string[], gesteDefaut: Geste) {
  const notions = listeIds(e.notions ?? e.notion);
  if (notions.length === 0) av.push(`${chemin} : aucune notion rattachée.`);
  const utilise = listeIds(e.utilise);
  return {
    notions,
    ...(utilise.length ? { utilise } : {}),
    geste: lireGeste(e.geste, gesteDefaut, chemin, av),
    difficulte: lireDifficulte(e.difficulte),
    dureeMinutes: nombre(e.duree) ?? nombre(e.duree_minutes) ?? 5,
    profils: listeIds(e.profils),
    confusions: listeIds(e.confusions),
    chemin,
    ...lireProvenance(e, chemin, av)
  };
}

const GESTE_PAR_TYPE: Partial<Record<TypeActivite, Geste>> = {
  calcul: 'appliquer',
  'vrai-faux': 'verifier-hypotheses',
  'contre-exemple': 'verifier-hypotheses',
  critique: 'verifier-hypotheses',
  demonstration: 'rediger-preuve',
  'annale-question': 'rediger-preuve',
  'oral-lecon': 'expliquer-oral',
  'oral-exercice': 'expliquer-oral',
  entretien: 'expliquer-oral',
  'analyse-production': 'expliquer-oral'
};

export function analyserExercice(chemin: string, source: string): Analyse<Exercice> {
  const av: string[] = [];
  const { entete: e, corps } = lireFichier(source);
  const id = texte(e.id) ?? idDuChemin(chemin);
  const type = texte(e.type) as Exercice['type'] | undefined;
  if (!type || !TYPES_EXERCICE.includes(type)) {
    av.push(`${chemin} : type d'exercice inconnu « ${type ?? ''} ».`);
    return { valeur: null, avertissements: av };
  }
  const { sections: s } = sections(corps);
  const enonce = trouverSection(s, 'Énoncé', 'Enonce', 'Question')?.contenu;
  const corrige = trouverSection(s, 'Corrigé', 'Corrige', 'Correction')?.contenu;
  if (!enonce) av.push(`${chemin} : section « ## Énoncé » manquante.`);
  if (!corrige) av.push(`${chemin} : section « ## Corrigé » manquante.`);
  if (!enonce || !corrige) return { valeur: null, avertissements: av };

  const indicesSec = trouverSection(s, 'Indices', 'Indice');
  const indices = indicesSec ? elementsListe(indicesSec.contenu) : [];
  const raisonnementSec = trouverSection(s, 'Raisonnement', 'Raisonnement à critiquer');
  const raisonnement = raisonnementSec ? elementsListe(raisonnementSec.contenu) : undefined;

  const ex: Exercice = {
    id,
    type,
    titre: texte(e.titre) ?? id,
    enonce,
    indices,
    etapeCle: trouverSection(s, 'Étape clé', 'Etape cle', 'Étape fragile')?.contenu,
    corrige,
    bareme: trouverSection(s, 'Barème', 'Bareme')?.contenu,
    erreursFrequentes: trouverSection(s, 'Erreurs fréquentes', 'Erreurs classiques')?.contenu,
    raisonnement,
    ...lireCommun(e, chemin, av, GESTE_PAR_TYPE[type] ?? 'appliquer')
  };
  if (type === 'oral-lecon' || type === 'oral-exercice' || type === 'entretien') {
    const questions = extraireQuestionsJury(trouverSection(s, 'Questions du jury', 'Questions probables du jury', 'Relances', 'Relances du jury')?.contenu, corrige);
    if (questions.length) ex.questionsJury = questions;
  }
  if (texte(e.annale)) ex.annale = texte(e.annale);

  if (type === 'vrai-faux') {
    const r = e.reponse;
    if (typeof r === 'boolean') ex.reponseVraiFaux = r;
    else if (r === 'vrai' || r === 'faux') ex.reponseVraiFaux = r === 'vrai';
    else av.push(`${chemin} : un vrai/faux doit avoir « reponse: vrai » ou « reponse: faux ».`);
  }
  if (type === 'calcul' && e.reponse != null) ex.reponseAttendue = String(e.reponse);
  if (type === 'critique') {
    ex.ligneFautive = nombre(e.ligne_fautive);
    if (!raisonnement?.length) av.push(`${chemin} : une critique doit avoir une section « ## Raisonnement » (liste numérotée).`);
    if (ex.ligneFautive == null) av.push(`${chemin} : une critique doit indiquer « ligne_fautive ».`);
    else if (raisonnement && (ex.ligneFautive < 1 || ex.ligneFautive > raisonnement.length)) {
      av.push(`${chemin} : ligne_fautive hors du raisonnement.`);
    }
  }
  return { valeur: ex, avertissements: av };
}

// ————————————————————————————————————————————— QCM

export function analyserQcm(chemin: string, source: string): Analyse<Qcm> {
  const av: string[] = [];
  const { entete: e, corps } = lireFichier(source);
  const id = texte(e.id) ?? idDuChemin(chemin);
  const { sections: s } = sections(corps);
  const question = trouverSection(s, 'Question', 'Énoncé')?.contenu;
  const choixSec = trouverSection(s, 'Choix', 'Réponses');
  if (!question || !choixSec) {
    av.push(`${chemin} : un QCM doit avoir « ## Question » et « ## Choix ».`);
    return { valeur: null, avertissements: av };
  }
  const choix: ChoixQcm[] = [];
  for (const el of elementsListe(choixSec.contenu)) {
    const m = /^\[( |x|X)\]\s+([\s\S]*)$/.exec(el);
    if (!m) {
      av.push(`${chemin} : choix sans case « [ ] » ou « [x] » : « ${el.slice(0, 40)} ».`);
      continue;
    }
    const lignes = m[2].split('\n');
    const texteChoix: string[] = [];
    const explication: string[] = [];
    for (const l of lignes) {
      const q = /^\s*>\s?(.*)$/.exec(l);
      if (q) explication.push(q[1]);
      else texteChoix.push(l);
    }
    choix.push({ texte: texteChoix.join('\n').trim(), correct: m[1] !== ' ', explication: explication.join('\n').trim() });
  }
  if (choix.length < 2) av.push(`${chemin} : moins de deux choix.`);
  if (!choix.some((c) => c.correct)) av.push(`${chemin} : aucun choix correct.`);
  return {
    valeur: { id, type: 'qcm', question, choix, ...lireCommun(e, chemin, av, 'rappeler') },
    avertissements: av
  };
}

// ————————————————————————————————————————————— Cartes

/**
 * Un fichier de cartes contient plusieurs cartes : chaque `## recto {#id}` suivi du verso.
 * L'en-tête porte les champs communs (notions, origine…), une carte peut préciser sa notion
 * par une ligne `notion: <id>` en tête de verso (rare).
 */
export function analyserCartes(chemin: string, source: string): Analyse<Carte[]> {
  const av: string[] = [];
  const { entete: e, corps } = lireFichier(source);
  if (e.notions == null && e.notion == null) e.notions = [idDuChemin(chemin)];
  const commun = lireCommun(e, chemin, av, 'rappeler');
  const prefixe = texte(e.prefixe) ?? idDuChemin(chemin);
  const cartes: Carte[] = [];
  sections(corps).sections.forEach((sec, i) => {
    if (!sec.contenu) {
      av.push(`${chemin} : la carte « ${sec.titre} » n'a pas de verso.`);
      return;
    }
    cartes.push({
      ...commun,
      dureeMinutes: nombre(e.duree) ?? 0.5,
      id: `${prefixe}--${sec.ancre ?? String(i + 1)}`,
      type: 'flashcard',
      recto: sec.titre,
      verso: sec.contenu
    });
  });
  if (cartes.length === 0) av.push(`${chemin} : aucune carte trouvée.`);
  return { valeur: cartes, avertissements: av };
}

// ————————————————————————————————————————————— YAML : profils, parcours, confusions

export function analyserProfil(chemin: string, source: string): Analyse<ProfilEpreuves> {
  const av: string[] = [];
  let brut: Record<string, unknown>;
  try {
    brut = clesCamel(parseYaml(source)) as Record<string, unknown>;
  } catch (err) {
    return { valeur: null, avertissements: [`${chemin} : YAML invalide (${(err as Error).message}).`] };
  }
  const requis = ['id', 'nom', 'voie', 'session', 'dateEcrits', 'epreuves'];
  const manquants = requis.filter((k) => brut[k] == null);
  if (manquants.length) {
    return { valeur: null, avertissements: [`${chemin} : champs manquants : ${manquants.join(', ')}.`] };
  }
  const profil = {
    nomCourt: brut.nom,
    programmes: [],
    activitesPropres: [],
    poidsDomaines: {},
    sources: [],
    ...brut,
    dateEcrits: enJour(brut.dateEcrits),
    dateFinEcrits: enJour(brut.dateFinEcrits ?? brut.dateEcrits)
  } as unknown as ProfilEpreuves;
  for (const ep of profil.epreuves) if (ep.date) ep.date = enJour(ep.date);
  return { valeur: profil, avertissements: av };
}

export function analyserParcours(chemin: string, source: string): Analyse<Parcours> {
  const av: string[] = [];
  let brut: Record<string, unknown>;
  try {
    brut = clesCamel(parseYaml(source)) as Record<string, unknown>;
  } catch (err) {
    return { valeur: null, avertissements: [`${chemin} : YAML invalide (${(err as Error).message}).`] };
  }
  const profil = texte(brut.profil) ?? idDuChemin(chemin);
  const etapes = (Array.isArray(brut.etapes) ? brut.etapes : []).flatMap((x, i) => {
    const et = x as Record<string, unknown>;
    const domaine = lireDomaine(et.domaine, `${chemin} (étape ${i + 1})`, av);
    if (!domaine) return [];
    return [{ id: texte(et.id) ?? `etape-${i + 1}`, titre: texte(et.titre) ?? `Étape ${i + 1}`, domaine, notions: listeIds(et.notions) }];
  });
  if (etapes.length === 0) av.push(`${chemin} : parcours sans étape.`);
  return { valeur: { profil, etapes }, avertissements: av };
}

export function analyserConfusions(chemin: string, source: string): Analyse<Confusion[]> {
  try {
    const brut = parseYaml(source);
    const liste = Array.isArray(brut) ? brut : ((brut as { confusions?: unknown[] })?.confusions ?? []);
    const res: Confusion[] = liste.map((x) => {
      const c = x as Record<string, unknown>;
      return {
        id: String(c.id),
        libelle: String(c.libelle ?? c.id),
        notions: listeIds(c.notions),
        explication: texte(c.explication)
      };
    });
    return { valeur: res, avertissements: [] };
  } catch (err) {
    return { valeur: null, avertissements: [`${chemin} : YAML invalide (${(err as Error).message}).`] };
  }
}

export type { Activite };
