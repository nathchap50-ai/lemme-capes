import { describe, expect, it } from 'vitest';
import { normaliser } from '$lib/contenus/source';
import { genreDe, notionsSuggerees, titreDepuisNom } from './fichiers';

describe('Mes documents : fonctions pures', () => {
  it('reconnaît le genre d’un fichier', () => {
    expect(genreDe('Cours.PDF')).toBe('pdf');
    expect(genreDe('notes.jpeg')).toBe('image');
    expect(genreDe('resume.md')).toBe('texte');
    expect(genreDe('tableur.xlsx')).toBeUndefined();
  });

  it('propose un titre lisible à partir du nom du fichier', () => {
    expect(titreDepuisNom('/Users/x/Documents/cours_suites-numeriques.pdf')).toBe('Cours suites numeriques');
    expect(titreDepuisNom('C:\\cours\\integrale.pdf')).toBe('Integrale');
    expect(titreDepuisNom('.pdf')).toBe('Document');
  });

  it('suggère les notions dont le titre apparaît dans celui du document', () => {
    const notions = [
      { id: 'suites', titre: 'Suites numériques' },
      { id: 'integrale', titre: 'Intégrale de Riemann' },
      { id: 'rolle', titre: 'Théorème de Rolle' }
    ];
    expect(notionsSuggerees('Cours suites numeriques L1', notions, normaliser)).toEqual(['suites']);
    expect(notionsSuggerees('TD intégrale', notions, normaliser)).toEqual(['integrale']);
    expect(notionsSuggerees('TD dénombrement', notions, normaliser)).toEqual([]);
    expect(notionsSuggerees('Rappels Riemann', notions, normaliser)).toEqual(['integrale']);
    expect(notionsSuggerees('ab', notions, normaliser)).toEqual([]);
  });
});

describe('suggestions : mots généraux', () => {
  it('ne relie pas un document à tous les théorèmes', () => {
    const notions = [
      { id: 'rolle', titre: 'Théorème de Rolle' },
      { id: 'rang', titre: 'Théorème du rang' },
      { id: 'heine', titre: 'Théorème de Heine' }
    ];
    expect(notionsSuggerees('Fiche perso : théorème de Rolle', notions, normaliser)).toEqual(['rolle']);
  });
});
