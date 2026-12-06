/// <reference types="@testing-library/jest-dom/vitest" />
import { fireEvent, render, screen, within } from '@testing-library/svelte';
import { tick } from 'svelte';
import { beforeEach, describe, expect, it } from 'vitest';
import { tentative } from '$lib/activites/fixtures';
import { construireBase } from '$lib/contenus/base';
import { DepotMemoire } from '$lib/donnees';
import { app } from '$lib/etat/app.svelte';
import Page from '../../../routes/(hub)/progression/+page.svelte';
import { cheminsParDomaine, domaineDeCible, lienARetravailler, resumeChemin, reussitesDepuis, totaux } from './logique';

const PROV = 'origine: lemme\nrelecture: a-relire';
const notion = (id: string, domaine: string, titre: string) =>
  `---\nid: ${id}\ntitre: ${titre}\ndomaine: ${domaine}\n${PROV}\n---\n## Énoncé\n${titre}.`;
const FICHIERS: Record<string, string> = {
  'notions/analyse/continuite.md': notion('continuite', 'analyse', 'Continuité'),
  'notions/analyse/derivabilite.md': notion('derivabilite', 'analyse', 'Dérivabilité'),
  'notions/analyse/convexite.md': notion('convexite', 'analyse', 'Convexité'),
  'notions/probabilites-statistiques/independance.md': notion('independance', 'probabilites-statistiques', 'Indépendance'),
  'confusions/analyse.yaml': `- id: derivable-continue\n  libelle: Dérivable implique continue, pas l'inverse\n  notions: [derivabilite]`,
  'exercices/analyse/ex-derivable.md': `---\nid: ex-derivable\ntype: vrai-faux\ntitre: Continue donc dérivable ?\nnotions: [derivabilite]\nduree: 5\nreponse: faux\nconfusions: [derivable-continue]\n${PROV}\n---\n## Énoncé\nUne fonction continue est dérivable.\n## Corrigé\nFaux : la valeur absolue en 0.`
};
const base = construireBase(FICHIERS);

beforeEach(async () => {
  (app as unknown as { base: typeof base }).base = base;
  await app.demarrer(new DepotMemoire());
  app.aujourdhui = '2027-01-20';
  app.tentatives = [
    // Continuité : acquise (seul, inédit, 7 jours après).
    tentative({ id: 'a', activiteId: 'x1', notions: ['continuite'], geste: 'rappeler', jour: '2027-01-10', instant: '2027-01-10T10:00:00Z', delaiJours: 7 }),
    // Dérivabilité : en cours (avec un indice), puis l'erreur de confusion, puis une réussite seule.
    tentative({ id: 'b', activiteId: 'x2', notions: ['derivabilite'], geste: 'appliquer', autonomie: 'indice', jour: '2027-01-11', instant: '2027-01-11T10:00:00Z' }),
    tentative({ id: 'c', activiteId: 'ex-derivable', notions: ['derivabilite'], geste: 'verifier-hypotheses', resultat: 'echoue', confusions: ['derivable-continue'], jour: '2027-01-12', instant: '2027-01-12T10:00:00Z' }),
    tentative({ id: 'd', activiteId: 'ex-derivable', notions: ['derivabilite'], geste: 'verifier-hypotheses', inedit: false, jour: '2027-01-15', instant: '2027-01-15T10:00:00Z' }),
    // Indépendance : deux échecs de suite.
    tentative({ id: 'e', activiteId: 'x3', notions: ['independance'], geste: 'appliquer', resultat: 'echoue', jour: '2027-01-13', instant: '2027-01-13T10:00:00Z' }),
    tentative({ id: 'f', activiteId: 'x3', notions: ['independance'], geste: 'appliquer', resultat: 'echoue', jour: '2027-01-14', instant: '2027-01-14T10:00:00Z' })
  ];
});

const attendre = async () => {
  for (let i = 0; i < 4; i++) await tick();
};

describe('logique de la progression', () => {
  it('ordonne chaque chemin du plus avancé au moins avancé et compte les niveaux', () => {
    const chemins = cheminsParDomaine(base, app.reglages, app.progression.notions);
    expect(chemins.map((c) => c.domaine)).toEqual(['analyse', 'probabilites-statistiques']);
    const analyse = chemins[0];
    expect(analyse.points.map((p) => [p.id, p.niveau])).toEqual([
      ['continuite', 'acquis'],
      ['derivabilite', 'en-cours'],
      ['convexite', 'non-aborde']
    ]);
    expect(resumeChemin(analyse)).toBe('1 acquise, 1 en cours, 1 à venir');
    expect(totaux(chemins)).toEqual({ acquis: 1, abordees: 3, total: 4 });
  });

  it('mène chaque point à retravailler au bon endroit', () => {
    expect(lienARetravailler({ titre: '', raison: '', action: 'Revoir la fiche', cible: 'independance' })).toBe('/notions/independance');
    expect(lienARetravailler({ titre: '', raison: '', action: "S'entraîner", cible: 'continuite' })).toBe('/entrainement?notion=continuite');
    expect(lienARetravailler({ titre: '', raison: '', action: 'Retenter', cible: 'ex-derivable' })).toBe('/entrainement?cible=ex-derivable');
    expect(domaineDeCible(base, 'ex-derivable')).toBe('analyse');
    expect(domaineDeCible(base, 'independance')).toBe('probabilites-statistiques');
  });

  it('compte les réussites seules qui mettent une confusion à l’épreuve', () => {
    expect(reussitesDepuis(base, app.tentatives, 'derivable-continue', '2027-01-13')).toBe(1);
    expect(reussitesDepuis(base, app.tentatives, 'derivable-continue', '2027-01-16')).toBe(0);
  });
});

describe('page Progression', () => {
  it('affiche les totaux, les chemins, la raison d’un niveau, les points à retravailler et les confusions dépassées', async () => {
    render(Page);
    await attendre();
    expect(screen.getByRole('heading', { level: 1, name: 'Ce que tu sais faire' })).toBeInTheDocument();
    expect(screen.getByText(/notion acquise/).closest('p')).toHaveTextContent('1 notion acquise · 3 abordées sur 4');
    expect(screen.getByRole('img', { name: '1 acquise, 1 en cours, 1 à venir, sur 3' })).toBeInTheDocument();

    // « Pourquoi ce niveau ? »
    const zone = document.getElementById('pourquoi-niveau')!;
    expect(zone).toHaveTextContent('Choisis une case');
    const caseAcquise = screen.getByRole('button', { name: 'Analyse, rappeler : acquis. Pourquoi ce niveau ?' });
    await fireEvent.click(caseAcquise);
    expect(caseAcquise).toHaveAttribute('aria-expanded', 'true');
    expect(zone).toHaveTextContent('Analyse · rappeler : acquis');
    expect(zone).toHaveTextContent('Réussi seul, exercice inédit, 7 jours après');
    await fireEvent.click(screen.getByRole('button', { name: /Probabilités et statistiques, expliquer à l'oral : pas encore abordé/ }));
    expect(zone).toHaveTextContent('Pas encore de tentative sur ce geste dans ce domaine.');

    // À retravailler : deux échecs de suite sur l'indépendance.
    const aside = screen.getByRole('complementary');
    expect(within(aside).getByText('Probabilités et statistiques · Indépendance')).toBeInTheDocument();
    expect(within(aside).getByText('2 échecs de suite : la notion mérite une autre approche.')).toBeInTheDocument();
    expect(within(aside).getByRole('link', { name: /Revoir la fiche/ })).toHaveAttribute('href', '/notions/independance');

    // Confusion dépassée.
    expect(within(aside).getByText('Confusion dépassée')).toBeInTheDocument();
    expect(within(aside).getByText(/1 réussite seule depuis le/)).toBeInTheDocument();

    // Régularité sur 12 semaines.
    expect(screen.getByRole('heading', { name: 'Ma régularité' })).toBeInTheDocument();
  });

  it('ouvre un domaine sur la liste de ses notions, avec la raison de chaque niveau', async () => {
    render(Page);
    await attendre();
    const details = screen.getByText('Analyse', { selector: '.nom' }).closest('details')!;
    details.open = true;
    await attendre();
    const lien = within(details).getByRole('link', { name: /Continuité/ });
    expect(lien).toHaveAttribute('href', '/notions/continuite');
    expect(within(details).getByText(/Réussi seul, mais sur un exercice déjà vu/)).toBeInTheDocument();
    expect(within(details).getByText('À venir')).toBeInTheDocument();
  });
});
