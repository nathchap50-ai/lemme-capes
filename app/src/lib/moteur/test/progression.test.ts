import { describe, expect, it } from 'vitest';
import type { ErreurCarnet } from '$lib/types';
import { calculerProgression, niveauDepuis, regularite } from '..';
import { baseRealiste, entree, P3, tentative } from './fixtures';

const base = baseRealiste();
const t = (activiteId: string, jour: string, m: Parameters<typeof tentative>[0] extends infer T ? Partial<T> : never = {}) =>
  tentative({ activiteId, jour, delaiJours: 5, ...m }, base);

describe('niveaux (docs/04 § 4.5)', () => {
  it('distingue abordé, en cours et acquis', () => {
    expect(niveauDepuis([]).niveau).toBe('non-aborde');
    expect(niveauDepuis([t('extremum-vf', '2026-12-10', { resultat: 'echoue' })]).niveau).toBe('aborde');
    expect(niveauDepuis([t('extremum-vf', '2026-12-10', { resultat: 'partiel' })]).niveau).toBe('aborde');
    expect(niveauDepuis([t('extremum-vf', '2026-12-10', { autonomie: 'indice' })]).niveau).toBe('en-cours');
    expect(niveauDepuis([t('extremum-vf', '2026-12-10', { inedit: false })]).niveau).toBe('en-cours');
    expect(niveauDepuis([t('extremum-vf', '2026-12-10', { delaiJours: 1 })]).niveau).toBe('en-cours');
    expect(niveauDepuis([t('extremum-vf', '2026-12-10', { delaiJours: 3 })]).niveau).toBe('acquis');
  });

  it('fait redescendre un acquis après un échec, puis remonter sur une nouvelle preuve', () => {
    const a = t('extremum-vf', '2026-12-10');
    const b = t('extremum-calcul', '2026-12-12', { resultat: 'echoue' });
    expect(niveauDepuis([a, b])).toEqual({ niveau: 'en-cours', preuve: b.id });
    const c = t('extremum-demo', '2026-12-20');
    expect(niveauDepuis([a, b, c])).toEqual({ niveau: 'acquis', preuve: c.id });
  });
});

describe('progression', () => {
  const ts = [
    t('extremum-vf', '2026-12-10', { geste: 'verifier-hypotheses' }),
    t('extremum-calcul', '2026-12-11', { autonomie: 'indice' }),
    t('rolle-demo', '2026-12-11', { geste: 'rediger-preuve', inedit: false }),
    t('bayes-vf', '2026-12-11', { resultat: 'echoue', geste: 'verifier-hypotheses' }),
    t('bayes-calcul', '2026-12-12', { resultat: 'echoue' })
  ];
  const p = calculerProgression(entree(base, { aujourdhui: '2026-12-14', tentatives: ts }));

  it('remplit la matrice domaine × geste avec la meilleure preuve, et la justifie', () => {
    expect(p.matrice.analyse['verifier-hypotheses']).toBe('acquis');
    expect(p.matrice.analyse.appliquer).toBe('en-cours');
    expect(p.matrice.analyse['rediger-preuve']).toBe('en-cours');
    expect(p.matrice['probabilites-statistiques']['verifier-hypotheses']).toBe('aborde');
    expect(p.matrice.geometrie.appliquer).toBe('non-aborde');
    expect(p.preuves['analyse:verifier-hypotheses']).toBe(ts[0].id);
    expect(p.justifications!['analyse:verifier-hypotheses'].texte).toBe('Réussi seul, exercice inédit, 5 jours après la dernière exposition (jeu. 10 déc.).');
    expect(p.justifications!['analyse:appliquer'].texte).toBe('Réussi avec un indice (ven. 11 déc.).');
    expect(p.justifications!['analyse:rediger-preuve'].texte).toBe('Réussi seul, mais sur un exercice déjà vu (ven. 11 déc.).');
    // À niveau égal entre gestes, la preuve la plus récente justifie le niveau de la notion.
    expect(p.justifications!.bayes.texte).toBe('Première tentative non réussie (sam. 12 déc.).');
  });

  it('donne le niveau global de chaque notion et les compteurs du périmètre', () => {
    expect(p.notions).toMatchObject({ extremum: 'acquis', rolle: 'en-cours', bayes: 'aborde', convexite: 'non-aborde' });
    expect(p.domaines.analyse).toEqual({ acquis: 1, enCours: 1, aborde: 0, total: 4 });
    expect(p.domaines.didactique.total).toBe(1);
    // Le profil bac+3 compte « Séries » en analyse, pas la didactique.
    const p3 = calculerProgression(entree(base, { reglages: { concours: P3 } }));
    expect(p3.domaines.analyse.total).toBe(5);
    expect(p3.domaines.didactique.total).toBe(0);
  });

  it('liste ce qui est à retravailler : erreurs, échecs répétés, acquis perdus', () => {
    const erreur: ErreurCarnet = {
      id: 'e1', creeLe: '2026-11-30', activiteId: 'convexite-vf', tentativeId: 'x', notions: ['convexite'], confusions: [],
      explication: 'Confond convexe et croissante', explicationOrigine: 'lemme', aRetenter: 'convexite-calcul', retenterLe: '2026-12-03', tentatives: [], statut: 'active'
    };
    const perdu = [...ts, t('extremum-qcm', '2026-12-13', { resultat: 'echoue', geste: 'verifier-hypotheses' })];
    const q = calculerProgression(entree(base, { aujourdhui: '2026-12-14', tentatives: perdu, erreurs: [erreur] }));
    expect(q.aRetravailler[0]).toEqual({ titre: 'Titre convexite', raison: 'Erreur du 30 nov. : à retenter.', action: 'Retenter', cible: 'convexite-calcul' });
    expect(q.aRetravailler.find((x) => x.cible === 'bayes')).toMatchObject({ raison: '2 échecs de suite : la notion mérite une autre approche.' });
    expect(q.aRetravailler.find((x) => x.cible === 'extremum')).toMatchObject({ raison: 'Acquise, puis un échec le 13 déc.' });
    expect(q.notions.extremum).toBe('en-cours');
    expect(q.justifications!.extremum.texte).toBe('Échec après un acquis (dim. 13 déc.) : à reconsolider.');
  });

  it('repère les confusions dépassées', () => {
    const confusion = [
      t('extremum-vf', '2026-12-10', { resultat: 'echoue', confusions: ['croissante-pas-extremum'] }),
      t('extremum-qcm', '2026-12-15')
    ];
    const q = calculerProgression(entree(base, { aujourdhui: '2026-12-16', tentatives: confusion }));
    expect(q.confusionsDepassees).toEqual([{ confusion: 'croissante-pas-extremum', depuis: '2026-12-15' }]);
    const encore = calculerProgression(entree(base, { aujourdhui: '2026-12-16', tentatives: [...confusion, t('extremum-calcul', '2026-12-16', { resultat: 'echoue', confusions: ['croissante-pas-extremum'] })] }));
    expect(encore.confusionsDepassees).toEqual([]);
  });
});

describe('régularité', () => {
  it('donne une case par jour : faite, libre, repos, à venir (jamais « manquée »)', () => {
    const ts = [t('extremum-vf', '2026-12-07'), t('extremum-calcul', '2026-12-09', { contexte: 'libre', seanceId: undefined })];
    const r = regularite(entree(base, { aujourdhui: '2026-12-10', tentatives: ts }), 2);
    expect(r).toHaveLength(14);
    const etat = Object.fromEntries(r.map((c) => [c.jour, c.etat]));
    expect(etat['2026-12-04']).toBe('repos'); // avant le début
    expect(etat['2026-12-07']).toBe('faite');
    expect(etat['2026-12-08']).toBe('repos'); // jour de travail sans séance : rien ne compte contre
    expect(etat['2026-12-09']).toBe('libre');
    expect(etat['2026-12-10']).toBe('aujourdhui');
    expect(etat['2026-12-11']).toBe('a-venir');
    expect(etat['2026-12-12']).toBe('repos');
  });
});
