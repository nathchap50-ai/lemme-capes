/*
 * Repris de MathPalette (même auteur), cœur indépendant du cadriciel.
 * Les identifiants restent en anglais pour suivre la source ; les ids des entrées ne changent jamais.
 */
import { categoryLabel } from '$lib/clavier/categories';
import { editDistance, normalizeText, tokenize } from '$lib/clavier/texte';
import type { CatalogEntry } from '$lib/clavier/types';

interface IndexedEntry {
  entry: CatalogEntry;
  name: string;
  nameTokens: string[];
  synonyms: string[];
  phrases: string[];
  phraseTokens: string[];
  keywordTokens: string[];
  category: string;
  descriptionTokens: string[];
  rawUnicode: string;
  latex: string;
}

export interface SearchBoost {
  favorites?: ReadonlySet<string>;
  recents?: ReadonlySet<string>;
}

export interface SearchIndex {
  entries: IndexedEntry[];
}

/** Mots vides ignorés seulement dans une requête de plusieurs mots : « ou » seul reste cherchable. */
const STOP_WORDS = new Set(['le', 'la', 'les', 'de', 'du', 'des', 'un', 'une', 'a', 'au', 'aux', 'et', 'ou', 'que', 'est', 'en', 'd', 'l']);

function unique(values: string[]): string[] {
  return [...new Set(values)];
}

export function buildSearchIndex(catalog: CatalogEntry[]): SearchIndex {
  return {
    entries: catalog.map((entry) => {
      const phrases = [...entry.synonyms, ...entry.keywords].map(normalizeText);
      return {
        entry,
        name: normalizeText(entry.name),
        nameTokens: tokenize(entry.name),
        synonyms: entry.synonyms.map(normalizeText),
        phrases,
        phraseTokens: unique(entry.synonyms.flatMap(tokenize)),
        keywordTokens: unique(entry.keywords.flatMap(tokenize)),
        category: normalizeText(`${categoryLabel(entry.category)} ${entry.subcategory ?? ''}`),
        descriptionTokens: tokenize(entry.description),
        rawUnicode: entry.unicode ?? '',
        latex: entry.latex.toLowerCase()
      };
    })
  };
}

function tokenScore(token: string, candidates: string[], exact: number, prefix: number, fuzzy: number): number {
  let best = 0;
  for (const candidate of candidates) {
    if (candidate === token) return exact;
    if (candidate.startsWith(token)) {
      best = Math.max(best, prefix);
    } else if (best === 0 && token.length >= 4) {
      // Deux écarts seulement sur un mot long : « fraction » ne doit pas trouver « fonction ».
      const tolerance = token.length >= 9 ? 2 : 1;
      if (editDistance(token, candidate, tolerance) <= tolerance) best = fuzzy;
    }
  }
  return best;
}

function scoreEntry(indexed: IndexedEntry, query: string, rawQuery: string, tokens: string[]): number {
  if (indexed.rawUnicode && rawQuery === indexed.rawUnicode) return 1200;
  if (rawQuery.startsWith('\\')) {
    const needle = rawQuery.toLowerCase();
    if (indexed.latex === needle) return 1100;
    return indexed.latex.includes(needle) ? 700 : 0;
  }

  let score = 0;
  if (indexed.name === query) score += 1000;
  else if (indexed.name.startsWith(query)) score += 620;
  else if (indexed.name.includes(query)) score += 360;

  // Un synonyme exact (« pi » pour π) passe devant un simple mot-clé partagé par les variantes.
  if (indexed.synonyms.includes(query)) score = Math.max(score, 900);
  for (const phrase of indexed.phrases) {
    if (phrase === query) score = Math.max(score, 860);
    else if (phrase.startsWith(query)) score = Math.max(score, 420);
  }

  const meaningful = tokens.filter((token) => !STOP_WORDS.has(token));
  const queryTokens = meaningful.length ? meaningful : tokens;
  let matched = 0;
  for (const token of queryTokens) {
    const value = Math.max(
      tokenScore(token, indexed.nameTokens, 170, 120, 70),
      tokenScore(token, indexed.phraseTokens, 150, 100, 60),
      tokenScore(token, indexed.keywordTokens, 130, 90, 50),
      indexed.category.split(' ').includes(token) ? 80 : 0,
      // Un mot entier ou son début : « angle » ne doit pas trouver « triangle ».
      token.length >= 4 && indexed.descriptionTokens.some((word) => word.startsWith(token)) ? 30 : 0
    );
    if (value > 0) {
      matched += 1;
      score += value;
    }
  }
  // Tous les mots significatifs doivent trouver une correspondance.
  if (matched < queryTokens.length) return score >= 360 ? score : 0;
  return score;
}

/** Recherche instantanée : tolère accents, casse et petites fautes de frappe. */
export function searchCatalog(index: SearchIndex, rawQuery: string, boost: SearchBoost = {}, limit = 60): CatalogEntry[] {
  const trimmed = rawQuery.trim();
  const query = normalizeText(trimmed);
  if (!query && !trimmed) return [];
  const tokens = tokenize(trimmed);
  const scored: { entry: CatalogEntry; score: number }[] = [];
  for (const indexed of index.entries) {
    let score = scoreEntry(indexed, query, trimmed, tokens);
    if (score <= 0) continue;
    if (boost.favorites?.has(indexed.entry.id)) score += 25;
    if (boost.recents?.has(indexed.entry.id)) score += 15;
    scored.push({ entry: indexed.entry, score });
  }
  scored.sort((a, b) => b.score - a.score || a.entry.name.localeCompare(b.entry.name, 'fr'));
  return scored.slice(0, limit).map((item) => item.entry);
}
