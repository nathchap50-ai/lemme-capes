/// <reference types="@testing-library/jest-dom/vitest" />
import { fireEvent, render, screen } from '@testing-library/svelte';
import { tick } from 'svelte';
import { describe, expect, it } from 'vitest';
import type { Carte, Exercice, Notion } from '$lib/types';
import { aretesInternes, calculerCouches, cheminArete, disposerCarte, GABARIT, ordonnerCouches } from './carte';
import CarteDomaine from './CarteDomaine.svelte';
import { intituleActivite, lienActivite, rangerActivites } from './fiche';

function n(id: string, prerequis: string[] = [], ouvreSur: string[] = []): Notion {
  return { id, titre: id.toUpperCase(), domaine: 'analyse', programmes: [], profils: [], prerequis, ouvreSur, voirAussi: [], corps: '', chemin: '', origine: 'lemme', relecture: 'a-relire' } as unknown as Notion;
}
const alpha = (a: Notion, b: Notion) => a.id.localeCompare(b.id);

describe('disposition de la carte', () => {
  // a → b → d, a → c → d, e isolée ; « x » hors du domaine est ignorée.
  const notions = [n('a'), n('b', ['a']), n('c', ['a', 'x']), n('d', ['b'], []), n('e')];
  notions[2].ouvreSur = ['d'];

  it('ne garde que les liens internes, sans doublon', () => {
    const extra = [...notions, n('f', ['a', 'a'])];
    expect(aretesInternes(extra)).toEqual([
      { de: 'a', vers: 'b' },
      { de: 'a', vers: 'c' },
      { de: 'c', vers: 'd' },
      { de: 'b', vers: 'd' },
      { de: 'a', vers: 'f' }
    ]);
  });

  it('place chaque notion après le plus long chemin de prérequis, même en cas de cycle', () => {
    const c = calculerCouches(['a', 'b', 'c', 'd'], aretesInternes(notions));
    expect(Object.fromEntries(c)).toEqual({ a: 0, b: 1, c: 1, d: 2 });
    const cycle = calculerCouches(['p', 'q'], [
      { de: 'p', vers: 'q' },
      { de: 'q', vers: 'p' }
    ]);
    expect([...cycle.values()].sort()).toEqual([0, 1]);
  });

  it('ordonne une couche par barycentre pour éviter les croisements', () => {
    const aretes = [
      { de: 'h', vers: 'y' },
      { de: 'b', vers: 'x' }
    ];
    expect(ordonnerCouches([['h', 'b'], ['x', 'y']], aretes)[1]).toEqual(['y', 'x']);
  });

  it('calcule les coordonnées et range à part les notions isolées', () => {
    const c = disposerCarte(notions, alpha);
    expect(c.couches).toBe(3);
    expect(c.isolees).toEqual([{ id: 'e', titre: 'E' }]);
    const d = c.noeuds.find((x) => x.id === 'd')!;
    expect(d.x).toBe(2 * (GABARIT.largeurNoeud + GABARIT.ecartX));
    expect(c.largeur).toBe(3 * GABARIT.largeurNoeud + 2 * GABARIT.ecartX);
    expect(c.hauteur).toBe(2 * GABARIT.hauteurNoeud + GABARIT.ecartY);
    const a = c.noeuds.find((x) => x.id === 'a')!;
    expect(cheminArete(a, d)).toMatch(/^M184 \d+ C/);
  });
});

describe('carte d’un domaine', () => {
  it('rend chaque notion comme un lien décrit, et fait ressortir ses voisines au focus', async () => {
    const notions = [n('a'), n('b', ['a']), n('c', ['b']), n('z')];
    render(CarteDomaine, { notions, niveaux: { a: 'acquis', b: 'en-cours' }, ordre: alpha, aujourdhui: 'b', nom: 'Analyse' });
    const lien = screen.getByRole('link', { name: /^B, en cours, au programme aujourd’hui\. Prérequis : A\. Ouvre sur : C\.$/ });
    expect(lien).toHaveAttribute('href', '/notions/b');
    expect(screen.getByRole('group', { name: /Carte : Analyse, 4 notions/ })).toBeInTheDocument();
    expect(screen.getByText('Sans lien dans ce domaine :')).toBeInTheDocument();
    await fireEvent.focus(screen.getByRole('link', { name: /^A, acquise/ }));
    await tick();
    expect(screen.getByRole('link', { name: /^C, pas encore vue/ })).toHaveClass('eteint');
    expect(lien).not.toHaveClass('eteint');
    expect(document.querySelectorAll('.arete.proche')).toHaveLength(1);
  });
});

describe('fiche d’une notion', () => {
  it('range les activités et mène l’oral vers son écran', () => {
    const commun = { notions: ['a'], geste: 'appliquer', difficulte: 1, dureeMinutes: 5, profils: [], confusions: [], origine: 'lemme', relecture: 'a-relire', chemin: '' };
    const carte = { ...commun, id: 'k', type: 'flashcard', recto: 'Définir *f*', verso: '' } as unknown as Carte;
    const exo = { ...commun, id: 'e', type: 'calcul', titre: 'Calcul', enonce: '', indices: [], corrige: '' } as unknown as Exercice;
    const oral = { ...commun, id: 'o', type: 'oral-lecon', titre: 'Leçon', enonce: '', indices: [], corrige: '' } as unknown as Exercice;
    const r = rangerActivites([carte, exo, oral]);
    expect([r.cartes.length, r.exercices.length, r.oraux.length, r.qcm.length]).toEqual([1, 1, 1, 0]);
    expect(intituleActivite(carte)).toBe('Définir f');
    expect(lienActivite(oral)).toBe('/oral');
    expect(lienActivite(exo)).toBe('/entrainement?cible=e');
  });
});
