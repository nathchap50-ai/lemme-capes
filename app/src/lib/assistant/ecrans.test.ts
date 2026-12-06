/// <reference types="@testing-library/jest-dom/vitest" />
/**
 * Parcours de l'assistant à l'écran, avec un fournisseur simulé : rien ne sort de la machine.
 */
import { fireEvent, render, screen } from '@testing-library/svelte';
import { tick } from 'svelte';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import ActiviteExercice from '$lib/activites/ActiviteExercice.svelte';
import { FICHIERS } from '$lib/activites/fixtures';
import { construireBase } from '$lib/contenus/base';
import { DepotMemoire } from '$lib/donnees';
import { app } from '$lib/etat/app.svelte';
import type { Exercice, PhotoCopie } from '$lib/types';
import type { RequeteIA } from './contrat';
import { assistant } from './etat.svelte';
import VerificationLecture from './VerificationLecture.svelte';

const requetes: RequeteIA[] = [];
let reponses: string[] = [];

vi.mock('./fournisseurs', async (original) => {
  const vrai = await original<typeof import('./fournisseurs')>();
  return {
    ...vrai,
    lireEtatConnexions: async () => ({
      bureau: true,
      chatgpt: { connecte: true, usagePlan: true, compte: 'a@exemple.fr' },
      claude: { installe: false, connecte: false }
    }),
    transportNatif: (fournisseur: 'chatgpt' | 'claude') => ({
      fournisseur,
      async envoyer(r: RequeteIA) {
        requetes.push(r);
        return { ok: true as const, texte: reponses.shift() ?? '{}' };
      }
    })
  };
});

const base = construireBase(FICHIERS);
const attendre = async () => {
  for (let i = 0; i < 8; i++) await tick();
  await new Promise((r) => setTimeout(r, 0));
};

beforeEach(async () => {
  window.scrollTo = vi.fn() as unknown as typeof window.scrollTo;
  (app as unknown as { base: typeof base }).base = base;
  await app.demarrer(new DepotMemoire());
  await app.majReglages({ assistant: { ...app.reglages.assistant, fournisseur: 'aucun' } });
  requetes.length = 0;
  reponses = [];
  assistant.service.envois = [];
  assistant.service.file = [];
  await assistant.demarrer();
  await assistant.rafraichir();
});

describe('assistant dans le panneau de correction', () => {
  it("n'apparaît pas sans assistant choisi", async () => {
    render(ActiviteExercice, { activite: base.activites.get('ex-vf') as Exercice, enregistrer: vi.fn(), continuer: vi.fn() });
    await attendre();
    expect(screen.queryByRole('button', { name: 'Donne-moi un indice' })).toBeNull();
    expect(screen.getByRole('button', { name: 'Un petit indice' })).toBeInTheDocument();
  });

  it('montre ce qui part, envoie après accord, et étiquette la réponse', async () => {
    await app.majReglages({ assistant: { ...app.reglages.assistant, fournisseur: 'chatgpt' } });
    reponses = ['{"indice": "Une fonction constante est-elle croissante ?"}'];
    render(ActiviteExercice, { activite: base.activites.get('ex-vf') as Exercice, enregistrer: vi.fn(), continuer: vi.fn() });
    await attendre();
    await fireEvent.click(screen.getByRole('button', { name: 'Donne-moi un indice' }));
    await attendre();
    // Premier envoi : la liste exacte de ce qui part, rien n'est encore parti.
    expect(screen.getByRole('alertdialog')).toHaveTextContent("L'énoncé de l'exercice « Dérivée nulle et extremum »");
    expect(screen.getByRole('alertdialog')).toHaveTextContent('Le corrigé de Lemme');
    expect(requetes).toHaveLength(0);
    await fireEvent.click(screen.getByRole('button', { name: 'Envoyer' }));
    await attendre();
    expect(requetes).toHaveLength(1);
    expect(screen.getByText("Commentaire de l'IA")).toBeInTheDocument();
    expect(screen.getByText(/Une fonction constante est-elle croissante/)).toBeInTheDocument();
    expect(assistant.service.envois).toHaveLength(1);
  });

  it('écarte un indice qui donne la réponse et propose les aides sans IA', async () => {
    await app.majReglages({ assistant: { ...app.reglages.assistant, fournisseur: 'chatgpt' } });
    assistant.service.envois = [{ id: 'e0', instant: '2026-12-01T10:00:00.000Z', action: 'indice', fournisseur: 'chatgpt', elements: [] }];
    reponses = ['{"indice": "L\'affirmation est fausse."}'];
    render(ActiviteExercice, { activite: base.activites.get('ex-vf') as Exercice, enregistrer: vi.fn(), continuer: vi.fn() });
    await attendre();
    await fireEvent.click(screen.getByRole('button', { name: 'Donne-moi un indice' }));
    await attendre();
    expect(screen.queryByText("L'affirmation est fausse.")).toBeNull();
    expect(screen.getByText(/pas dans une forme que Lemme peut afficher/)).toBeInTheDocument();
    expect(screen.getByText(/le corrigé relu restent là/)).toBeInTheDocument();
  });
});

describe('vérification de la lecture d’une photo', () => {
  it('fait confirmer les lignes douteuses, puis garde la transcription', async () => {
    const photos: PhotoCopie[] = [{ id: 'p1', chemin: 'photos/p1.jpg', ordre: 1, ajouteeLe: '2026-12-06T10:00:00.000Z' }];
    const enregistrer = vi.spyOn(app, 'enregistrerPhotos');
    render(VerificationLecture, {
      lecture: {
        action: 'lire-photo',
        lignes: [
          { numero: 1, texte: 'Faux.', incertain: false },
          { numero: 2, texte: "f'(x) = 3x^2", incertain: true },
          { numero: 3, texte: 'donc f est croissante', incertain: true }
        ]
      },
      photos,
      fermer: vi.fn()
    });
    expect(screen.getByText(/Ligne 2, je lis/)).toHaveTextContent('Est-ce bien ce que tu as écrit ?');
    await fireEvent.click(screen.getByRole('button', { name: 'Oui' }));
    expect(screen.getByText(/Ligne 3, je lis/)).toBeInTheDocument();
    await fireEvent.click(screen.getByRole('button', { name: 'Non, je précise' }));
    await attendre();
    await fireEvent.input(screen.getByLabelText(/Ligne 3, ce que tu as écrit/), { target: { value: 'donc f est strictement croissante' } });
    await fireEvent.click(screen.getByRole('button', { name: 'Valider' }));
    await attendre();
    expect(enregistrer).toHaveBeenCalledWith([expect.objectContaining({ id: 'p1', transcription: "Faux.\nf'(x) = 3x^2\ndonc f est strictement croissante" })]);
    expect(screen.getByText(/Lecture vérifiée/)).toBeInTheDocument();
  });
});
