/**
 * Références vers les documents officiels : sujets (`contenus/annales/`) et rapports du jury
 * (`contenus/rapports-jury/`). Ces fichiers ne recopient aucun énoncé : ils résument chaque
 * exercice avec ses notions et pointent vers le PDF officiel.
 *
 * Format attendu (tolérant : tout champ inconnu est ignoré, toute section absente reste vide) :
 *
 * ```markdown
 * ---
 * id: capes-ext-bac5-2026-ecrit1
 * titre: "CAPES externe bac+5, session 2026, épreuve écrite disciplinaire"
 * profil: capes-ext-bac5-2027
 * session: 2026
 * epreuve: ecrit-disciplinaire          # id d'épreuve du profil
 * duree_minutes: 300
 * origine: officiel
 * source: "<titre exact du document>"
 * url: <URL du sujet>
 * rapport: <URL du rapport du jury>
 * pages_rapport: "18-24"
 * ---
 * ## Présentation
 * ## Exercices et problèmes
 * ### Problème 1 — Vrai-faux justifié
 * - **Analyse réelle (5 à 13)** : résumé avec mes mots. Notions : [[limite-suite]], [[convexite]].
 * ## Ce qu'en dit le jury
 * - **Vrai-faux** (p. 19-20) : résumé.
 * ```
 */
import type { Activite, Annale, BaseContenus, ExerciceAnnale, PartieAnnale, PointJury, RapportJury } from '$lib/types';
import type { Analyse } from './analyse';
import { lireProvenance } from './analyse';
import { elementsListe, enJour, lireFichier, liensDuTexte, normaliser, sections, trouverSection } from './source';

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

function idDuChemin(chemin: string): string {
  return (chemin.split('/').pop() ?? chemin).replace(/\.(md|ya?ml)$/, '');
}

/** Identifiant court tiré d'un libellé (« Problème 1 » → `probleme-1`). */
export function identifiantDe(libelle: string): string {
  return normaliser(libelle).replace(/\s+/g, '-') || 'exercice';
}

/** Découpe un texte sur les titres de niveau 3 (`### `). Le texte avant le premier titre est ignoré. */
function sousSections(texteSection: string): { titre: string; contenu: string }[] {
  const res: { titre: string; lignes: string[] }[] = [];
  for (const ligne of texteSection.split(/\r?\n/)) {
    const m = /^###\s+(.+?)\s*$/.exec(ligne);
    if (m) res.push({ titre: m[1], lignes: [] });
    else res.at(-1)?.lignes.push(ligne);
  }
  return res.map((s) => ({ titre: s.titre, contenu: s.lignes.join('\n').trim() }));
}

/**
 * Lit un élément de liste « **Titre** (p. 12) : texte ». Sans gras au début,
 * le titre est vide et tout l'élément est le texte.
 */
export function lireElement(element: string): { titre: string; pages?: string; texte: string } {
  const m = /^\*\*(.+?)\*\*\s*(?:\((?:p\.|pages?)\s*([^)]+)\))?\s*[:：.—–-]?\s*([\s\S]*)$/.exec(element.trim());
  if (!m) return { titre: '', texte: element.trim() };
  return { titre: m[1].trim(), pages: m[2]?.trim(), texte: m[3].trim() };
}

/** Retire la mention finale « Notions : [[a]], [[b]]. » d'un résumé. */
function sansNotions(t: string): string {
  return t.replace(/\s*Notions?\s*:\s*(?:\[\[[^\]]+\]\][\s,;.et]*)+\s*$/i, '').trim();
}

function partieDepuis(element: string): PartieAnnale {
  const { titre, texte: t } = lireElement(element);
  return { titre, resume: sansNotions(t), notions: liensDuTexte(element) };
}

function unique(ids: string[]): string[] {
  return [...new Set(ids)];
}

/** Libellé court d'un titre d'exercice : « Problème 1 — Vrai-faux » → « Problème 1 ». */
function libelleCourt(titre: string): string {
  return titre.split(/\s+[—–-]\s+/)[0].trim();
}

/** Les exercices d'un sujet, depuis la section « Exercices et problèmes ». */
export function lireExercices(contenu: string): ExerciceAnnale[] {
  const blocs = sousSections(contenu);
  if (blocs.length) {
    const vus = new Set<string>();
    return blocs.map((b, i) => {
      let id = identifiantDe(libelleCourt(b.titre));
      if (vus.has(id)) id = `${id}-${i + 1}`;
      vus.add(id);
      const elements = elementsListe(b.contenu);
      const parties = elements.length ? elements.map(partieDepuis) : b.contenu ? [{ titre: '', resume: sansNotions(b.contenu), notions: liensDuTexte(b.contenu) }] : [];
      return { id, numero: i + 1, titre: b.titre, parties, notions: unique(parties.flatMap((p) => p.notions)) };
    });
  }
  // Pas de sous-titres : chaque élément de liste est un exercice.
  const elements = elementsListe(contenu);
  if (elements.length) {
    return elements.map((el, i) => {
      const p = partieDepuis(el);
      const titre = p.titre || `Exercice ${i + 1}`;
      return { id: `exercice-${i + 1}`, numero: i + 1, titre, parties: [{ ...p, titre: '' }], notions: p.notions };
    });
  }
  if (!contenu.trim()) return [];
  const notions = liensDuTexte(contenu);
  return [{ id: 'sujet', numero: 1, titre: 'Sujet entier', parties: [{ titre: '', resume: sansNotions(contenu), notions }], notions }];
}

function lirePointsJury(contenu: string | undefined): PointJury[] {
  if (!contenu) return [];
  const elements = elementsListe(contenu);
  if (!elements.length) return [{ titre: '', texte: contenu.trim() }];
  return elements.map(lireElement);
}

export function analyserAnnale(chemin: string, source: string): Analyse<Annale> {
  const av: string[] = [];
  const { entete: e, corps } = lireFichier(source);
  const id = texte(e.id) ?? idDuChemin(chemin);
  const { preambule, sections: s } = sections(corps);
  const exercicesSec = trouverSection(s, 'Exercices et problèmes', 'Exercices', 'Problèmes', 'Structure', 'Contenu');
  const exercices = lireExercices(exercicesSec?.contenu ?? '');
  const provenance = lireProvenance({ origine: 'officiel', ...e }, chemin, av);
  const annale: Annale = {
    id,
    titre: texte(e.titre) ?? id,
    profil: texte(e.profil),
    epreuve: texte(e.epreuve),
    dureeMinutes: nombre(e.duree_minutes) ?? nombre(e.duree),
    rapport: texte(e.rapport),
    pagesRapport: texte(e.pages_rapport),
    presentation: (trouverSection(s, 'Présentation', 'Presentation', 'En bref')?.contenu ?? preambule).trim(),
    exercices,
    jury: lirePointsJury(trouverSection(s, "Ce qu'en dit le jury", 'Rapport du jury', 'Le jury', 'Commentaires du jury')?.contenu),
    notions: unique(exercices.flatMap((x) => x.notions)),
    chemin,
    ...provenance
  };
  if (!annale.session) {
    const date = enJour(e.date);
    if (date) annale.session = Number(date.slice(0, 4));
  }
  return { valeur: annale, avertissements: av };
}

export function analyserRapport(chemin: string, source: string): Analyse<RapportJury> {
  const av: string[] = [];
  const { entete: e, corps } = lireFichier(source);
  const id = texte(e.id) ?? idDuChemin(chemin);
  return {
    valeur: {
      id,
      titre: texte(e.titre) ?? id,
      profil: texte(e.profil),
      corps: corps.replace(/^#\s+[^\n]*\n+/, ''),
      chemin,
      ...lireProvenance({ origine: 'jury', ...e }, chemin, av)
    },
    avertissements: av
  };
}

/** Compare deux URL sans tenir compte du protocole, de la casse ni d'une barre finale. */
export function memeUrl(a: string | undefined, b: string | undefined): boolean {
  if (!a || !b) return false;
  const n = (u: string) => u.trim().toLowerCase().replace(/^https?:\/\//, '').replace(/\/+$/, '');
  return n(a) === n(b);
}

/**
 * Sujet officiel d'où vient une question d'annale : champ `annale` s'il existe,
 * sinon même URL que le sujet (les questions réécrites citent le PDF officiel).
 */
export function annaleDeQuestion(a: Activite, annales: Iterable<Annale>): Annale | undefined {
  const liste = [...annales];
  const explicite = 'annale' in a ? (a as { annale?: string }).annale : undefined;
  if (explicite) {
    const x = liste.find((n) => n.id === explicite);
    if (x) return x;
  }
  return liste.find((n) => memeUrl(n.url, a.url));
}

/**
 * Indexe les sujets : notion → sujets, sujet → questions d'annale,
 * et signale les liens vers des notions absentes.
 */
export function indexerAnnales(base: BaseContenus) {
  const annales = base.annales ?? new Map<string, Annale>();
  const parNotion = new Map<string, string[]>();
  const questions = new Map<string, string[]>();
  for (const a of annales.values()) {
    for (const n of a.notions) {
      const l = parNotion.get(n) ?? [];
      if (!l.includes(a.id)) l.push(a.id);
      parNotion.set(n, l);
      if (!base.notions.has(n)) base.avertissements.push(`${a.chemin} : lien vers une notion absente « ${n} ».`);
    }
  }
  for (const act of base.activites.values()) {
    if (act.type !== 'annale-question') continue;
    const a = annaleDeQuestion(act, annales.values());
    if (!a) continue;
    const l = questions.get(a.id) ?? [];
    l.push(act.id);
    questions.set(a.id, l);
  }
  base.annalesParNotion = parNotion;
  base.questionsParAnnale = questions;
}

/** Questions d'annale rattachées à un exercice d'un sujet : celles qui partagent au moins une notion. */
export function questionsDeLExercice(base: BaseContenus, annale: Annale, exercice: ExerciceAnnale): string[] {
  const ids = base.questionsParAnnale?.get(annale.id) ?? [];
  const notions = new Set(exercice.notions);
  return ids.filter((id) => base.activites.get(id)?.notions.some((n) => notions.has(n)));
}

/**
 * Questions probables du jury d'un exercice d'oral : section dédiée si elle existe,
 * sinon la liste qui suit, dans le corrigé, un titre ou une ligne en gras qui parle de questions du jury.
 */
export function extraireQuestionsJury(sectionDediee: string | undefined, corrige: string): string[] {
  if (sectionDediee) {
    const l = elementsListe(sectionDediee);
    return l.length ? l : sectionDediee.trim() ? [sectionDediee.trim()] : [];
  }
  const lignes = corrige.split(/\r?\n/);
  const repere = lignes.findIndex((l) => {
    const n = normaliser(l);
    return /^(#{2,6}\s|\*\*|__)/.test(l.trim()) && n.includes('question') && (n.includes('jury') || n.includes('relance'));
  });
  if (repere < 0) return [];
  const suite: string[] = [];
  for (const l of lignes.slice(repere + 1)) {
    if (/^#{2,6}\s/.test(l.trim()) || (/^\*\*[^*]+\*\*\s*:?\s*$/.test(l.trim()) && suite.length)) break;
    suite.push(l);
  }
  return elementsListe(suite.join('\n'));
}
