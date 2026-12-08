/// <reference types="@testing-library/jest-dom/vitest" />
import { fireEvent, render, screen } from '@testing-library/svelte';
import { tick } from 'svelte';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { construireBase } from '$lib/contenus/base';
import { DepotMemoire } from '$lib/donnees';
import { app } from '$lib/etat/app.svelte';
import type { Carte, Exercice, Qcm, SeancePrevue, Tentative } from '$lib/types';
import ActiviteExercice from './ActiviteExercice.svelte';
import ActiviteQcm from './ActiviteQcm.svelte';
import CarteRevision from './CarteRevision.svelte';
import { FICHIERS, tentative } from './fixtures';
import LecteurSeance from './LecteurSeance.svelte';
import ZoneCopie from './ZoneCopie.svelte';

const base = construireBase(FICHIERS);

beforeEach(async () => {
  window.scrollTo = vi.fn() as unknown as typeof window.scrollTo;
  // Les tests jouent sur les contenus d'essai, avec un dépôt en mémoire.
  (app as unknown as { base: typeof base }).base = base;
  app.avancements = {};
  await app.demarrer(new DepotMemoire());
  app.aujourdhui = '2026-12-07';
});

const attendre = async () => {
  for (let i = 0; i < 6; i++) await tick();
  await new Promise((r) => setTimeout(r, 0));
};

describe('flashcard', () => {
  it('se retourne avec Espace et se note avec les touches 1 à 4', async () => {
    const onnote = vi.fn();
    render(CarteRevision, { carte: base.activites.get('extremum-local--reciproque') as Carte, onnote });
    expect(screen.queryByText('Réponse')).toBeNull();
    await fireEvent.keyDown(window, { key: '3' });
    expect(onnote).not.toHaveBeenCalled();
    await fireEvent.keyDown(window, { key: ' ' });
    expect(screen.getByText('Réponse')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Bien/ })).toBeInTheDocument();
    await fireEvent.keyDown(window, { key: '3' });
    expect(onnote).toHaveBeenCalledWith('bien');
    await fireEvent.keyDown(window, { key: '1' });
    expect(onnote).toHaveBeenCalledTimes(1);
  });
});

describe('QCM', () => {
  it('montre les explications après validation et enregistre le choix', async () => {
    const enregistrer = vi.fn(async () => tentative({ activiteId: 'qcm-simple' }));
    const continuer = vi.fn();
    render(ActiviteQcm, { qcm: base.activites.get('qcm-simple') as Qcm, enregistrer, continuer });
    expect(screen.getByText('Une seule réponse est juste.')).toBeInTheDocument();
    const valider = screen.getByRole('button', { name: 'Valider' });
    expect(valider).toBeDisabled();
    await fireEvent.click(screen.getAllByRole('radio')[0]);
    await fireEvent.click(valider);
    expect(screen.getByText("Ce n'est pas ça.")).toBeInTheDocument();
    expect(screen.getByText('Pas cette réponse.')).toBeInTheDocument();
    expect(screen.getByText('Celle-ci était juste aussi.')).toBeInTheDocument();
    await fireEvent.click(screen.getByRole('button', { name: 'Continuer' }));
    await attendre();
    expect(enregistrer).toHaveBeenCalledWith(expect.objectContaining({ resultat: 'echoue', autonomie: 'seul', reponse: { choix: [0] } }));
    expect(continuer).toHaveBeenCalled();
  });

  it('propose des cases à cocher quand plusieurs réponses sont justes', () => {
    render(ActiviteQcm, { qcm: base.activites.get('qcm-multi') as Qcm, enregistrer: vi.fn(), continuer: vi.fn() });
    expect(screen.getAllByRole('checkbox')).toHaveLength(3);
  });
});

describe('raisonnement à critiquer', () => {
  it('vérifie la ligne désignée et note l’aide ouverte avant de répondre', async () => {
    let recu: unknown;
    const enregistrer = vi.fn(async (issue: unknown) => {
      recu = issue;
      return tentative({ activiteId: 'ex-critique' }) as Tentative;
    });
    render(ActiviteExercice, { activite: base.activites.get('ex-critique') as Exercice, enregistrer, continuer: vi.fn() });
    const terminer = screen.getByRole('button', { name: "J'ai terminé, voir la correction" });
    expect(terminer).toBeDisabled();
    await fireEvent.click(screen.getByRole('button', { name: 'Le corrigé complet' }));
    await fireEvent.click(screen.getAllByRole('radio')[1]);
    await fireEvent.click(terminer);
    await attendre();
    expect(screen.getByRole('heading', { name: "C'est bien la ligne 2" })).toBeInTheDocument();
    expect(screen.getByText(/Assistant non connecté : auto-correction avec le corrigé/)).toBeInTheDocument();
    await fireEvent.click(screen.getByRole('button', { name: 'Réussi' }));
    await fireEvent.click(screen.getByRole('button', { name: 'Continuer' }));
    await attendre();
    expect(recu).toMatchObject({ resultat: 'reussi', autonomie: 'corrige', reponse: { choix: [1] } });
  });

  it('propose « Pas réussi » quand la ligne est mauvaise', async () => {
    render(ActiviteExercice, { activite: base.activites.get('ex-critique') as Exercice, enregistrer: vi.fn(), continuer: vi.fn() });
    await fireEvent.click(screen.getAllByRole('radio')[0]);
    await fireEvent.click(screen.getByRole('button', { name: "J'ai terminé, voir la correction" }));
    await attendre();
    expect(screen.getByRole('heading', { name: 'La ligne fautive est la 2' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Pas réussi' })).toHaveAttribute('aria-pressed', 'true');
  });
});

describe('séance', () => {
  const seance: SeancePrevue = {
    id: 'seance-2026-12-07',
    jour: '2026-12-07',
    notionPrincipale: 'extremum-local',
    titre: 'Extremum local',
    domaine: 'analyse',
    etapeId: 'e1',
    minutes: 20,
    raison: '',
    statut: 'prevue',
    etapes: [
      { type: 'rappel', titre: 'Rappel', detail: '2 cartes', minutes: 5, activites: ['extremum-local--cn', 'extremum-local--reciproque'], typeActivite: 'flashcard' },
      { type: 'nouveaute', titre: 'Nouveauté', detail: 'Fiche', minutes: 5, activites: ['notion:extremum-local'] },
      { type: 'exercice', titre: 'Exercice', detail: 'QCM', minutes: 5, activites: ['qcm-simple', 'activite-disparue'], typeActivite: 'qcm' }
    ]
  };

  it('joue les étapes dans l’ordre, enregistre les tentatives et se reprend après une pause', async () => {
    const onfin = vi.fn();
    const premier = render(LecteurSeance, { id: seance.id, seance, onfin });
    expect(screen.getByRole('list', { name: 'Étapes de la séance' })).toBeInTheDocument();
    expect(screen.getByText(/Carte 1 sur 2/)).toBeInTheDocument();

    await fireEvent.keyDown(window, { key: ' ' });
    await fireEvent.keyDown(window, { key: '4' });
    await attendre();
    expect(app.tentatives).toHaveLength(1);
    expect(app.tentatives[0]).toMatchObject({ contexte: 'seance', seanceId: seance.id, resultat: 'reussi', inedit: true });
    expect(app.memoire['extremum-local--cn']).toBeDefined();
    // Une carte ne révise pas la notion entière.
    expect(app.memoire['notion:extremum-local']).toBeUndefined();
    expect(app.seanceFaite).toBe(false);

    // On quitte, on revient : la séance reprend à la deuxième carte.
    premier.unmount();
    await attendre();
    expect(app.avancements[seance.id]).toMatchObject({ etape: 0, position: 1, statut: 'en-cours' });
    render(LecteurSeance, { id: seance.id, seance, onfin });
    expect(screen.getByText(/Carte 2 sur 2/)).toBeInTheDocument();
    expect(screen.getByText('On reprend où tu en étais.')).toBeInTheDocument();

    await fireEvent.keyDown(window, { key: ' ' });
    await fireEvent.keyDown(window, { key: '2' });
    await attendre();
    await fireEvent.click(screen.getByRole('button', { name: "J'ai lu, je passe à la suite" }));
    await attendre();

    // L'activité introuvable est écartée : le QCM est la dernière activité.
    await fireEvent.click(screen.getAllByRole('radio')[1]);
    await fireEvent.click(screen.getByRole('button', { name: 'Valider' }));
    await fireEvent.click(screen.getByRole('button', { name: 'Terminer la séance' }));
    await attendre();

    expect(onfin).toHaveBeenCalledWith(seance.id);
    expect(app.tentatives).toHaveLength(3);
    expect(app.avancements[seance.id]).toMatchObject({ statut: 'terminee' });
    expect(app.avancements[seance.id].tentatives).toHaveLength(3);
    expect(app.memoire['notion:extremum-local']).toBeDefined();
  });

  it('se parcourt librement : saut d’étape, retour sur un élément fait sans le compter deux fois', async () => {
    const libre: SeancePrevue = { ...seance, id: 'seance-2026-12-10' };
    const onfin = vi.fn();
    render(LecteurSeance, { id: libre.id, seance: libre, onfin });
    // Saut direct à la fiche par la barre d'étapes.
    await fireEvent.click(screen.getByRole('button', { name: /Nouveauté/ }));
    expect(screen.getByRole('button', { name: "J'ai lu, je passe à la suite" })).toBeInTheDocument();
    await fireEvent.click(screen.getByRole('button', { name: "J'ai lu, je passe à la suite" }));
    await attendre();
    // Puis on continue au prochain élément à faire : le QCM. Retour sur la fiche par « Précédent ».
    expect(screen.getByRole('button', { name: 'Valider' })).toBeInTheDocument();
    await fireEvent.click(screen.getByRole('button', { name: 'Précédent' }));
    expect(screen.getByText('Déjà fait')).toBeInTheDocument();
    // Relire la fiche ne compte pas une deuxième fois.
    await fireEvent.click(screen.getByRole('button', { name: "J'ai lu, je passe à la suite" }));
    await attendre();
    expect(app.avancements[libre.id].faits).toEqual(['1:0']);
    // Le QCM fait, la séance revient aux cartes laissées de côté.
    await fireEvent.click(screen.getAllByRole('radio')[1]);
    await fireEvent.click(screen.getByRole('button', { name: 'Valider' }));
    await fireEvent.click(screen.getByRole('button', { name: 'Continuer' }));
    await attendre();
    expect(screen.getByText(/Carte 1 sur 2/)).toBeInTheDocument();
    expect(onfin).not.toHaveBeenCalled();
  });

  it('garde le brouillon d’un exercice en cours sans boucler', async () => {
    const erreurs = vi.spyOn(console, 'error');
    const avecExercice: SeancePrevue = {
      ...seance,
      id: 'seance-2026-12-09',
      etapes: [{ type: 'exercice', titre: 'Exercice', detail: '', minutes: 10, activites: ['ex-vf'], typeActivite: 'vrai-faux' }]
    };
    render(LecteurSeance, { id: avecExercice.id, seance: avecExercice, onfin: vi.fn() });
    await fireEvent.click(screen.getByRole('radio', { name: 'Faux' }));
    await new Promise((r) => setTimeout(r, 900));
    expect(app.avancements[avecExercice.id].brouillons?.['0:0']).toMatchObject({ choix: [0] });
    expect(erreurs).not.toHaveBeenCalled();
    erreurs.mockRestore();
  });
});

describe('rédaction au clavier', () => {
  it('insère une formule du clavier mathématique au curseur, entre $', async () => {
    render(ZoneCopie, { id: 'c', texte: '' });
    await fireEvent.click(screen.getByRole('button', { name: /Rédiger au clavier/ }));
    const zone = screen.getByLabelText('Ta rédaction') as HTMLTextAreaElement;
    await fireEvent.input(zone, { target: { value: 'Donc pour tout x,' } });
    await fireEvent.click(screen.getByRole('button', { name: 'Insérer une formule' }));
    expect(screen.getByRole('region', { name: 'Clavier mathématique' })).toBeInTheDocument();
    await fireEvent.input(screen.getByLabelText('Ta formule'), { target: { value: 'x^2 <= 1' } });
    await fireEvent.click(screen.getByRole('button', { name: 'Insérer dans ma rédaction' }));
    expect(zone.value).toBe('Donc pour tout x, $x^2 \\leq 1$');
    expect(screen.queryByLabelText('Ta formule')).toBeNull();
    await attendre();
    expect(zone).toHaveFocus();
  });
});
