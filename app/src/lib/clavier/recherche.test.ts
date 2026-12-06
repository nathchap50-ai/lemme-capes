/* Tests repris de MathPalette (même auteur), sans les exports Word, SVG et MathML propres à MathPalette. */
import { describe, expect, it } from 'vitest';
import { CATALOG } from '$lib/clavier/catalogue';
import { buildSearchIndex, searchCatalog } from '$lib/clavier/recherche';
import { editDistance, normalizeText } from '$lib/clavier/texte';

const index = buildSearchIndex(CATALOG);
const ids = (query: string, boost = {}) => searchCatalog(index, query, boost).map((entry) => entry.id);
const first = (query: string) => ids(query)[0];

describe('normalisation', () => {
  it('retire accents, casse et apostrophes', () => {
    expect(normalizeText('Lettres Grecques É')).toBe('lettres grecques e');
    expect(normalizeText('N’appartient')).toBe('n appartient');
  });

  it('calcule une distance avec transposition', () => {
    expect(editDistance('angle', 'angel', 2)).toBe(1);
    expect(editDistance('vecteur', 'vecteur', 2)).toBe(0);
  });
});

describe('recherche', () => {
  it('trouve par nom', () => {
    expect(first('perpendiculaire')).toBe('geo.perpendicular');
    expect(first('pi')).toBe('greek.pi-lower');
  });

  it('renvoie les notations d’angle pour « angle »', () => {
    const results = ids('angle');
    expect(results).toEqual(expect.arrayContaining(['geo.angle-hat', 'geo.angle-symbol', 'geo.angle-oriented']));
    expect(results.indexOf('geo.angle-hat')).toBeLessThan(6);
  });

  it('trouve par mot-clé et synonyme', () => {
    expect(ids('chapeau')).toContain('geo.angle-hat');
    expect(first('plus petit ou égal')).toBe('alg.leq');
    expect(first('inférieur égal')).toBe('alg.leq');
    expect(ids('vecteur')).toContain('geo.vector');
    expect(first('appartient')).toBe('set.in');
  });

  it('renvoie la racine et ses modèles', () => {
    const results = ids('racine');
    expect(results).toEqual(expect.arrayContaining(['alg.root', 'alg.sqrt-symbol']));
  });

  it('ignore les accents et la casse', () => {
    expect(first('INTÉGRALE')).toBe(first('integrale'));
    expect(first('égal')).toBe(first('egal'));
    expect(ids('reels')).toContain('set.reals');
  });

  it('tolère les petites fautes de frappe', () => {
    expect(ids('perpendiculair')).toContain('geo.perpendicular');
    expect(ids('vectuer')).toContain('geo.vector');
    expect(ids('integarle')).toContain('ana.integral');
  });

  it('trouve par écriture mathématique', () => {
    expect(first('∈')).toBe('set.in');
    expect(first('\\leq')).toBe('alg.leq');
    expect(first('π')).toBe('greek.pi-lower');
  });

  it('filtre par catégorie', () => {
    const results = searchCatalog(index, 'ensembles');
    expect(results.length).toBeGreaterThan(5);
    expect(results.every((entry) => entry.category === 'sets' || /ensemble/i.test(JSON.stringify(entry)))).toBe(true);
  });

  it('ne renvoie rien pour une requête sans rapport', () => {
    expect(ids('xqzjkw')).toEqual([]);
    expect(ids('   ')).toEqual([]);
  });

  it('favorise les favoris à pertinence comparable', () => {
    const target = 'oth.arrow-up';
    const plain = ids('fleche');
    const boosted = ids('fleche', { favorites: new Set([target]) });
    expect(boosted.indexOf(target)).toBeLessThan(plain.indexOf(target));
  });

  it('répond en moins de 20 ms par requête en moyenne (marge pour les machines chargées)', () => {
    const start = performance.now();
    for (let round = 0; round < 40; round += 1) searchCatalog(index, 'inferieur ou egal');
    expect((performance.now() - start) / 40).toBeLessThan(20);
  });
});
