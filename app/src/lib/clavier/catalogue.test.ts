/* Tests repris de MathPalette (même auteur), sans les exports Word, SVG et MathML propres à MathPalette. */
import { describe, expect, it } from 'vitest';
import { CATALOG, ESSENTIAL_IDS, FREQUENT_IDS, getCatalogEntry } from '$lib/clavier/catalogue';
import { CATEGORIES } from '$lib/clavier/categories';
import { renderLatex } from '$lib/clavier/katex';
import { buildTemplate, defaultValues } from '$lib/clavier/modeles';
import { rendreMarkdown } from '$lib/contenus/rendu';

describe('catalogue', () => {
  it('contient une sélection substantielle', () => {
    expect(CATALOG.length).toBeGreaterThanOrEqual(150);
  });

  it('a des identifiants uniques', () => {
    const ids = CATALOG.map((entry) => entry.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('renseigne les métadonnées de chaque entrée', () => {
    const categories = new Set(CATEGORIES.map((category) => category.id));
    for (const entry of CATALOG) {
      expect(entry.name, entry.id).toBeTruthy();
      expect(entry.description, entry.id).toBeTruthy();
      expect(entry.keywords.length, entry.id).toBeGreaterThan(0);
      expect(categories.has(entry.category), entry.id).toBe(true);
    }
  });

  it('ne donne pas de caractère Unicode aux modèles structurés', () => {
    for (const entry of CATALOG) {
      if (entry.template) expect(entry.unicode, entry.id).toBeUndefined();
    }
  });

  it('référence des identifiants existants sur l’accueil', () => {
    for (const id of [...ESSENTIAL_IDS, ...FREQUENT_IDS]) {
      expect(getCatalogEntry(id), id).toBeDefined();
    }
  });

  it('rend chaque entrée avec KaTeX', () => {
    for (const entry of CATALOG) {
      expect(renderLatex(entry.latex), `${entry.id} : ${entry.latex}`).toMatchObject({ ok: true });
    }
  });

  it('génère un modèle valide avec ses valeurs par défaut', () => {
    for (const entry of CATALOG) {
      if (!entry.template) continue;
      const build = buildTemplate(entry.template, defaultValues(entry.template));
      expect(build.errors, entry.id).toEqual([]);
      expect(build.ready, entry.id).toBe(true);
    }
  });

  it('rend chaque entrée avec le moteur de rendu de Lemme (fiches, énoncés)', () => {
    for (const entry of CATALOG) {
      const html = rendreMarkdown(`$${entry.latex}$`, { enLigne: true });
      expect(html, `${entry.id} : ${entry.latex}`).toContain('class="katex"');
      expect(html, `${entry.id} : ${entry.latex}`).not.toContain('katex-error');
    }
  });
});
