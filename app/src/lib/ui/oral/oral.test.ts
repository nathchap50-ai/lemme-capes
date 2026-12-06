/// <reference types="@testing-library/jest-dom/vitest" />
import { fireEvent, render, screen, within } from '@testing-library/svelte';
import { tick } from 'svelte';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { construireBase } from '$lib/contenus/base';
import { DepotMemoire } from '$lib/donnees';
import { app } from '$lib/etat/app.svelte';
import EpreuveEntretien from './EpreuveEntretien.svelte';
import EpreuveSujets from './EpreuveSujets.svelte';
import { memoireOral, viderMemoireOral } from './etat.svelte';
import type { EpreuveOrale } from './logique';

const PROV = 'origine: lemme\nrelecture: a-relire';
const FICHIERS: Record<string, string> = {
  'notions/analyse/suites.md': `---\nid: suites\ntitre: Suites\ndomaine: analyse\n${PROV}\n---\n## Énoncé\nUne suite est une application de N dans R.`,
  'exercices/didactique/lecon-suites.md': `---\nid: lecon-suites\ntype: oral-lecon\ntitre: "Leçon 07 : suites numériques"\nnotions: [suites]\nduree: 150\n${PROV}\n---\n## Énoncé\nPrépare le plan de la leçon.\n## Indices\n1. Pense aux suites arithmétiques.\n## Corrigé\nI. Définitions. II. Convergence.\n## Questions du jury\n1. Une suite bornée converge-t-elle ?\n2. Démontrez l'unicité de la limite.\n`,
  'exercices/didactique/situation-a.md': `---\nid: situation-a\ntype: entretien\ntitre: Un élève refuse de travailler\nnotions: [suites]\nduree: 10\n${PROV}\n---\n## Énoncé\n*Situation d'enseignement.* Un élève refuse de travailler.\n## Corrigé\nEn parler avec lui après le cours.\n## Questions du jury\n1. Qui prévenez-vous ?\n`,
  'exercices/didactique/situation-b.md': `---\nid: situation-b\ntype: entretien\ntitre: Une bagarre dans la cour\nnotions: [suites]\nduree: 10\n${PROV}\n---\n## Énoncé\n*Situation de vie scolaire.* Deux élèves se battent.\n## Corrigé\nSéparer, protéger, signaler.\n`
};
const base = construireBase(FICHIERS);

const LECON: EpreuveOrale = { id: 'lecon', type: 'lecon', nom: 'Leçon', preparationMinutes: 150, exposeMinutes: 20, description: '' };
const ENTRETIEN: EpreuveOrale = { id: 'entretien', type: 'entretien', nom: 'Entretien', preparationMinutes: 0, exposeMinutes: 5, description: 'Deux mises en situation.' };

beforeEach(async () => {
  window.scrollTo = vi.fn() as unknown as typeof window.scrollTo;
  (app as unknown as { base: typeof base }).base = base;
  await app.demarrer(new DepotMemoire());
  app.aujourdhui = '2026-12-07';
  viderMemoireOral();
});

const attendre = async () => {
  for (let i = 0; i < 6; i++) await tick();
  await new Promise((r) => setTimeout(r, 0));
};
const bouton = (nom: string | RegExp) => screen.getByRole('button', { name: nom });

describe('passage de leçon', () => {
  it('déroule préparation, grille, exposé, développement, questions et bilan, puis enregistre', async () => {
    render(EpreuveSujets, { epreuve: LECON });
    await attendre();
    expect(screen.getByRole('heading', { name: 'Suites numériques' })).toBeInTheDocument();
    await fireEvent.click(bouton(/^Choisir ce sujet/));
    await attendre();

    // Le sujet : on raccourcit la préparation.
    expect(bouton('2 h 30 (réel)')).toHaveAttribute('aria-pressed', 'true');
    await fireEvent.click(bouton('30 min'));
    await fireEvent.click(bouton('Commencer la préparation'));
    await attendre();
    expect(screen.getByRole('timer')).toHaveTextContent('30:00');
    expect(screen.getByText('Un coup de pouce (hors conditions réelles)')).toBeInTheDocument();
    await fireEvent.click(bouton('Pause'));
    expect(bouton('Reprendre')).toBeInTheDocument();
    await fireEvent.click(bouton("J'ai fini ma préparation"));
    await attendre();

    // Grille : il faut répondre à chaque critère.
    const commencer = bouton('Commencer l’exposé (20 min)');
    expect(commencer).toBeDisabled();
    for (const g of screen.getAllByRole('group')) await fireEvent.click(within(g).getByRole('button', { name: 'Oui' }));
    expect(commencer).toBeEnabled();
    await fireEvent.click(commencer);
    await attendre();
    expect(screen.getByRole('timer')).toHaveTextContent('20:00');
    await fireEvent.click(bouton('Passer au développement'));
    await attendre();
    expect(screen.getByRole('timer')).toHaveTextContent('10:00');
    await fireEvent.click(bouton("J'ai terminé"));
    await attendre();

    // Questions du jury, une à une.
    expect(screen.getByText('Question 1 sur 2')).toBeInTheDocument();
    expect(screen.getByText(/Une suite bornée converge-t-elle/)).toBeInTheDocument();
    await fireEvent.click(bouton('Question suivante'));
    expect(screen.getByText('Question 2 sur 2')).toBeInTheDocument();
    expect(bouton('Question suivante')).toBeDisabled();
    await fireEvent.click(bouton('Terminer l’échange et faire le bilan'));
    await attendre();

    // Bilan : grille entièrement cochée, donc « Réussi » proposé.
    expect(bouton('Réussi')).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByText('Comparer avec un plan possible')).toBeInTheDocument();
    await fireEvent.click(bouton('En partie'));
    await fireEvent.click(bouton('Enregistrer le passage'));
    await attendre();

    expect(app.tentatives).toHaveLength(1);
    expect(app.tentatives[0]).toMatchObject({ activiteId: 'lecon-suites', contexte: 'libre', resultat: 'partiel', autonomie: 'seul' });
    expect(screen.getByRole('status')).toHaveTextContent('Passage enregistré : Suites numériques, en partie.');
    expect(memoireOral.passages.lecon).toBeNull();
  });

  it('garde le passage en mémoire quand on quitte l’écran', async () => {
    const r = render(EpreuveSujets, { epreuve: LECON });
    await attendre();
    await fireEvent.click(bouton(/^Choisir ce sujet/));
    await fireEvent.click(bouton('Commencer la préparation'));
    await attendre();
    r.unmount();
    expect(memoireOral.passages.lecon).toMatchObject({ sujet: 'lecon-suites', etape: 'preparation' });
    expect(memoireOral.passages.lecon?.minuteur.reprisLe).toBeDefined();

    render(EpreuveSujets, { epreuve: LECON });
    await attendre();
    expect(screen.getByRole('timer')).toBeInTheDocument();
    await fireEvent.click(bouton('Changer de sujet'));
    await fireEvent.click(bouton('Laisser le passage'));
    await attendre();
    expect(memoireOral.passages.lecon).toBeNull();
    expect(app.tentatives).toHaveLength(0);
  });
});

describe('entretien', () => {
  it('enchaîne une situation d’enseignement puis une de vie scolaire', async () => {
    render(EpreuveEntretien, { epreuve: ENTRETIEN, aleatoire: () => 0 });
    await attendre();
    await fireEvent.click(bouton('Tirer deux situations'));
    await attendre();
    expect(screen.getByText('Mise en situation 1 sur 2')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Un élève refuse de travailler' })).toBeInTheDocument();

    for (const resultat of ['Oui', 'Pas encore']) {
      await fireEvent.click(bouton('Commencer ma réponse'));
      await attendre();
      expect(screen.getByRole('timer')).toHaveTextContent('05:00');
      await fireEvent.click(bouton("J'ai terminé"));
      await attendre();
      await fireEvent.click(bouton('Terminer l’échange'));
      await attendre();
      for (const g of screen.getAllByRole('group')) await fireEvent.click(within(g).getByRole('button', { name: resultat }));
      await fireEvent.click(bouton('Voir le bilan'));
      await attendre();
      await fireEvent.click(bouton('Enregistrer le passage'));
      await attendre();
      if (resultat === 'Oui') {
        expect(screen.getByText('Mise en situation 2 sur 2')).toBeInTheDocument();
        expect(screen.getByRole('heading', { name: 'Une bagarre dans la cour' })).toHaveFocus();
      }
    }

    expect(app.tentatives.map((t) => [t.activiteId, t.resultat])).toEqual(
      expect.arrayContaining([
        ['situation-a', 'reussi'],
        ['situation-b', 'echoue']
      ])
    );
    expect(screen.getByText("Situation d'enseignement : réussi")).toBeInTheDocument();
    expect(screen.getByText('Situation de vie scolaire : pas réussi')).toBeInTheDocument();
    expect(memoireOral.entretien).toBeNull();
  });
});
