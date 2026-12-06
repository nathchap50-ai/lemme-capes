/// <reference types="@testing-library/jest-dom/vitest" />
import { fireEvent, render, screen, waitFor } from '@testing-library/svelte';
import { describe, expect, it, vi } from 'vitest';
import { comparerSaisie } from '$lib/activites/expression';
import ClavierMath from './ClavierMath.svelte';
import { versLatex } from './naturel';

const champ = () => screen.getByLabelText('Ton résultat') as HTMLInputElement;
const recherche = () => screen.getByRole('searchbox', { name: /Chercher un symbole/ }) as HTMLInputElement;

async function ouvrir() {
  await fireEvent.click(screen.getByRole('button', { name: 'Clavier' }));
  await waitFor(() => expect(recherche()).toHaveFocus());
}

describe('saisie naturelle', () => {
  it('traduit les raccourcis en LaTeX', () => {
    expect(versLatex('x <= pi')).toBe('x \\leq \\pi');
    expect(versLatex('a != b')).toBe('a \\neq b');
    expect(versLatex('sqrt(1 + sqrt(x))')).toBe('\\sqrt{1 + \\sqrt{x}}');
    expect(versLatex('\\sqrt(2)')).toBe('\\sqrt(2)');
    expect(versLatex('2*x')).toBe('2\\times x');
  });

  it('compare ce que produit le clavier à la réponse attendue', () => {
    expect(comparerSaisie('{x}^{2}+\\frac{1}{2}', 'x^2 + 0,5')).toBe('juste');
    expect(comparerSaisie('\\mathrm{e}^{x}', 'exp(x)')).toBe('juste');
    expect(comparerSaisie('2*pi*x', '2\\pi x')).toBe('juste');
    expect(comparerSaisie('\\sqrt{x}\\times \\sqrt{x}', 'x')).toBe('juste');
    expect(comparerSaisie('{x}^{3}', 'x^2')).toBe('faux');
    expect(comparerSaisie('x \\leq 3', 'x \\leq 3')).toBe('indetermine');
  });
});

describe('clavier mathématique', () => {
  it('montre l’aperçu de la saisie naturelle et valide avec Entrée', async () => {
    const onvalider = vi.fn();
    const { container } = render(ClavierMath, { id: 'r', etiquette: 'Ton résultat', onvalider });
    await fireEvent.input(champ(), { target: { value: 'x <= pi' } });
    const formule = container.querySelector('.formule');
    expect(formule?.querySelector('.katex')).not.toBeNull();
    expect(formule?.innerHTML).toContain('x \\leq \\pi');
    await fireEvent.keyDown(champ(), { key: 'Enter' });
    expect(onvalider).toHaveBeenCalledTimes(1);
  });

  it('cherche en français et insère le symbole avec Entrée', async () => {
    render(ClavierMath, { id: 'r', etiquette: 'Ton résultat', valeur: 'x ' });
    await ouvrir();
    await fireEvent.input(recherche(), { target: { value: 'inférieur égal' } });
    const premiere = document.querySelector('[data-case]');
    expect(premiere?.getAttribute('data-entree')).toBe('alg.leq');
    await fireEvent.keyDown(recherche(), { key: 'Enter' });
    expect(champ().value).toBe('x \\leq ');
    await waitFor(() => expect(champ()).toHaveFocus());
  });

  it('se parcourt au clavier : flèches, retour à la recherche, Échap', async () => {
    render(ClavierMath, { id: 'r', etiquette: 'Ton résultat' });
    await ouvrir();
    await fireEvent.input(recherche(), { target: { value: 'intégrale' } });
    const cases = [...document.querySelectorAll<HTMLButtonElement>('[data-case]')];
    expect(cases.length).toBeGreaterThan(2);
    expect(cases[0].tabIndex).toBe(0);
    expect(cases[1].tabIndex).toBe(-1);

    await fireEvent.keyDown(recherche(), { key: 'ArrowDown' });
    expect(cases[0]).toHaveFocus();
    await fireEvent.keyDown(cases[0], { key: 'ArrowRight' });
    expect(cases[1]).toHaveFocus();
    await fireEvent.keyDown(cases[1], { key: 'End' });
    expect(cases.at(-1)).toHaveFocus();
    await fireEvent.keyDown(cases.at(-1)!, { key: 'Home' });
    expect(cases[0]).toHaveFocus();
    await fireEvent.keyDown(cases[0], { key: 'ArrowUp' });
    expect(recherche()).toHaveFocus();

    // Échap vide d'abord la recherche, puis ferme le clavier.
    await fireEvent.keyDown(recherche(), { key: 'Escape' });
    expect(recherche().value).toBe('');
    expect(screen.getByRole('tab', { name: 'Essentiels' })).toHaveAttribute('aria-selected', 'true');
    await fireEvent.keyDown(recherche(), { key: 'Escape' });
    expect(screen.queryByRole('region', { name: 'Clavier mathématique' })).toBeNull();
    await waitFor(() => expect(champ()).toHaveFocus());
  });

  it('change de catégorie avec les onglets', async () => {
    render(ClavierMath, { id: 'r', etiquette: 'Ton résultat' });
    await ouvrir();
    await fireEvent.click(screen.getByRole('tab', { name: 'Ensembles' }));
    expect(screen.getByRole('tab', { name: 'Ensembles' })).toHaveAttribute('aria-selected', 'true');
    expect(document.querySelector('[data-case]')?.getAttribute('data-entree')).toMatch(/^set\./);
    await fireEvent.keyDown(screen.getByRole('tab', { name: 'Ensembles' }), { key: 'ArrowRight' });
    expect(screen.getByRole('tab', { name: 'Logique' })).toHaveAttribute('aria-selected', 'true');
  });

  it('remplit un modèle avec aperçu, puis l’insère au curseur', async () => {
    render(ClavierMath, { id: 'r', etiquette: 'Ton résultat', valeur: '1 + ' });
    await ouvrir();
    await fireEvent.click(document.querySelector('[data-entree="alg.fraction"]')!);
    const numerateur = await screen.findByLabelText('Numérateur');
    await waitFor(() => expect(numerateur).toHaveFocus());
    await fireEvent.input(numerateur, { target: { value: 'x' } });
    const denominateur = screen.getByLabelText('Dénominateur');
    await fireEvent.input(denominateur, { target: { value: '' } });
    expect(screen.getByRole('button', { name: /Insérer/ })).toBeDisabled();
    await fireEvent.input(denominateur, { target: { value: '2' } });
    expect(document.querySelector('.apercu-modele .katex')).not.toBeNull();
    await fireEvent.keyDown(denominateur, { key: 'Enter' });
    expect(champ().value).toBe('1 + \\frac{x}{2}');
  });

  it('Échap dans un modèle revient à la grille sans rien insérer', async () => {
    render(ClavierMath, { id: 'r', etiquette: 'Ton résultat' });
    await ouvrir();
    await fireEvent.click(document.querySelector('[data-entree="alg.fraction"]')!);
    const numerateur = await screen.findByLabelText('Numérateur');
    await fireEvent.keyDown(numerateur, { key: 'Escape' });
    expect(screen.queryByLabelText('Numérateur')).toBeNull();
    expect(document.querySelector('[data-case]')).not.toBeNull();
    expect(champ().value).toBe('');
  });

  it('ne propose pas le clavier quand la saisie est verrouillée', () => {
    render(ClavierMath, { id: 'r', etiquette: 'Ton résultat', valeur: '3', desactive: true });
    expect(champ()).toBeDisabled();
    expect(screen.queryByRole('button', { name: 'Clavier' })).toBeNull();
  });
});
