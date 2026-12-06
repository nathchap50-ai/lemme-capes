import { describe, expect, it } from 'vitest';
import { DepotMemoire } from '$lib/donnees';
import { EtatApp } from './app.svelte';

/** Un état démarré sur un dépôt en mémoire, un mercredi travaillé de la phase « Découvrir ». */
async function etat(depot = new DepotMemoire()) {
  const app = new EtatApp();
  await depot.ecrire('reglages', 'courant', { miseEnRouteTerminee: true, dateDebut: '2026-12-07', minutesParJour: 45 });
  await app.demarrer(depot);
  app.aujourdhui = '2026-12-09';
  return { app, depot };
}

describe('ajustements de la séance du jour', () => {
  it('raccourcit la séance et garde le choix pour la journée', async () => {
    const { app, depot } = await etat();
    const prevue = app.seancePrevue!;
    expect(prevue).toBeTruthy();
    const courte = prevue.minutes - 5;
    await app.ajusterSeanceDuJour({ minutes: courte });
    expect(app.ajustements[prevue.id]?.minutes).toBe(courte);
    expect(app.seance!.minutes).toBeLessThanOrEqual(courte);
    expect(app.seancePourId(prevue.id)!.minutes).toBeLessThanOrEqual(courte);

    // Une nouvelle ouverture de l'app relit l'ajustement.
    const { app: autre } = await etat(depot);
    expect(autre.seance!.minutes).toBeLessThanOrEqual(courte);
  });

  it('change de thème puis revient à la séance prévue', async () => {
    const { app, depot } = await etat();
    const prevue = app.seancePrevue!;
    const alt = app.alternatives[0];
    expect(alt).toBeTruthy();
    await app.ajusterSeanceDuJour({ theme: alt.notion });
    expect(app.seance!.notionPrincipale).toBe(alt.notion);
    await app.ajusterSeanceDuJour({ theme: null });
    expect(app.seance!.notionPrincipale).toBe(prevue.notionPrincipale);
    expect(await depot.tous('seances-ajustees')).toEqual([]);
  });

  it('ignore une durée qui ne raccourcit pas', async () => {
    const { app } = await etat();
    await app.ajusterSeanceDuJour({ minutes: 999 });
    expect(app.ajustements).toEqual({});
  });
});

describe('sauvegarde et restauration', () => {
  it('restaure les données exportées', async () => {
    const { app } = await etat();
    await app.ajusterSeanceDuJour({ minutes: app.seancePrevue!.minutes - 5 });
    const texte = await app.exporterDonnees();
    const { app: neuve } = await etat();
    expect(neuve.ajustements).toEqual({});
    await neuve.importerDonnees(texte);
    expect(Object.keys(neuve.ajustements)).toHaveLength(1);
  });
});
