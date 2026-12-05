/**
 * Lecture bas niveau des fichiers de contenu : en-tête YAML, sections `## Titre`, listes.
 * Aucune connaissance du type de contenu ici ; voir `analyse.ts`.
 */
import { parse as parseYaml } from 'yaml';

export interface FichierSource {
  entete: Record<string, unknown>;
  corps: string;
}

const ENTETE = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/;

/** Sépare l'en-tête YAML (entre deux lignes `---`) du corps Markdown. */
export function lireFichier(texte: string): FichierSource {
  const t = texte.replace(/^﻿/, '');
  const m = ENTETE.exec(t);
  if (!m) return { entete: {}, corps: t.trim() };
  const entete = (parseYaml(m[1]) ?? {}) as Record<string, unknown>;
  return { entete, corps: m[2].trim() };
}

export interface Section {
  titre: string;
  /** Ancre `{#id}` facultative en fin de titre. */
  ancre?: string;
  contenu: string;
}

/**
 * Découpe un corps Markdown sur les titres de niveau 2 (`## `).
 * Le texte avant le premier `##` est renvoyé dans `preambule`.
 * Les blocs de code et de maths `$$` ne sont pas découpés.
 */
export function sections(corps: string): { preambule: string; sections: Section[] } {
  const lignes = corps.split(/\r?\n/);
  const res: Section[] = [];
  const preambule: string[] = [];
  let courante: { titre: string; ancre?: string; lignes: string[] } | null = null;
  let dansCode = false;
  let dansMaths = false;
  for (const ligne of lignes) {
    if (/^\s*```/.test(ligne)) dansCode = !dansCode;
    if (!dansCode && /^\s*\$\$\s*$/.test(ligne)) dansMaths = !dansMaths;
    const m = !dansCode && !dansMaths ? /^##\s+(.+?)\s*$/.exec(ligne) : null;
    if (m) {
      if (courante) res.push(fermer(courante));
      const a = /^(.*?)\s*\{#([\w-]+)\}$/.exec(m[1]);
      courante = a ? { titre: a[1].trim(), ancre: a[2], lignes: [] } : { titre: m[1], lignes: [] };
    } else if (courante) {
      courante.lignes.push(ligne);
    } else {
      preambule.push(ligne);
    }
  }
  if (courante) res.push(fermer(courante));
  return { preambule: preambule.join('\n').trim(), sections: res };
}

function fermer(s: { titre: string; ancre?: string; lignes: string[] }): Section {
  return { titre: s.titre, ancre: s.ancre, contenu: s.lignes.join('\n').trim() };
}

/** Normalise un titre pour comparer : minuscules, sans accents, sans ponctuation. */
export function normaliser(titre: string): string {
  return titre
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

/** Trouve une section par l'un de ses titres possibles (comparaison normalisée). */
export function trouverSection(liste: Section[], ...titres: string[]): Section | undefined {
  const cibles = titres.map(normaliser);
  return liste.find((s) => cibles.includes(normaliser(s.titre)));
}

/**
 * Éléments d'une liste Markdown de premier niveau (`- `, `* ` ou `1. `).
 * Les lignes indentées qui suivent appartiennent à l'élément courant.
 */
export function elementsListe(texte: string): string[] {
  const res: string[] = [];
  let courant: string[] | null = null;
  for (const ligne of texte.split(/\r?\n/)) {
    const m = /^(?:[-*]|\d+[.)])\s+(.*)$/.exec(ligne);
    if (m) {
      if (courant) res.push(courant.join('\n').trim());
      courant = [m[1]];
    } else if (courant) {
      courant.push(ligne.replace(/^ {2,4}/, ''));
    }
  }
  if (courant) res.push(courant.join('\n').trim());
  return res.filter((e) => e.length > 0);
}

/** Retire les crochets d'un lien `[[id]]` ou `[[id|texte]]` et renvoie l'id. */
export function idDeLien(valeur: string): string {
  const m = /^\s*\[\[([^\]|]+)(?:\|[^\]]*)?\]\]\s*$/.exec(valeur);
  return (m ? m[1] : valeur).trim();
}

/**
 * Liste d'ids depuis une valeur YAML : accepte `[a, b]`, `["[[a]]"]`,
 * et même `[[a]]` non cité (que YAML lit comme un tableau imbriqué).
 */
export function listeIds(valeur: unknown): string[] {
  if (valeur == null) return [];
  const plat = Array.isArray(valeur) ? valeur.flat(3) : [valeur];
  return plat
    .filter((v) => v != null && String(v).trim() !== '')
    .map((v) => idDeLien(String(v)));
}

/** Tous les liens `[[id]]` présents dans un texte. */
export function liensDuTexte(texte: string): string[] {
  const res = new Set<string>();
  for (const m of texte.matchAll(/\[\[([^\]|]+)(?:\|[^\]]*)?\]\]/g)) res.add(m[1].trim());
  return [...res];
}

/** Convertit récursivement les clés `snake_case` en `camelCase` (les valeurs ne changent pas). */
export function clesCamel(valeur: unknown): unknown {
  if (Array.isArray(valeur)) return valeur.map(clesCamel);
  if (valeur && typeof valeur === 'object' && !(valeur instanceof Date)) {
    return Object.fromEntries(
      Object.entries(valeur as Record<string, unknown>).map(([k, v]) => [
        k.replace(/_([a-z])/g, (_, c: string) => c.toUpperCase()),
        clesCamel(v)
      ])
    );
  }
  return valeur;
}

/** YAML lit `2027-03-16` comme une chaîne avec le schéma par défaut de `yaml` ; on protège quand même les `Date`. */
export function enJour(valeur: unknown): string | undefined {
  if (valeur == null || valeur === '') return undefined;
  if (valeur instanceof Date) return valeur.toISOString().slice(0, 10);
  return String(valeur);
}
