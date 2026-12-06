import { describe, expect, it } from 'vitest';
import { construireBase } from '$lib/contenus/base';
import { reglagesParDefaut } from '$lib/donnees/reglages';
import { ajouterJours, ecartJours } from '$lib/outils/dates';
import type { Tentative } from '$lib/types';
import { calculerPlan, calculerProgression, minutesDuJour, niveauDepuis, regularite, reviser, type EntreeMoteur } from '.';

const notion = (id: string) => `---\nid: ${id}\ntitre: ${id.toUpperCase()}\ndomaine: analyse\n---\nTexte.`;

const base = construireBase({
  'profils/p.yaml': `id: p\nnom: P\nvoie: bac5\nsession: 2027\ndate_ecrits: 2027-03-16\nepreuves: []\n`,
  'parcours/p.yaml': `profil: p\netapes:\n  - {id: e1, titre: Un, domaine: analyse, notions: [a, b]}\n  - {id: e2, titre: Deux, domaine: analyse, notions: [c]}\n`,
  'notions/analyse/a.md': notion('a'),
  'notions/analyse/b.md': notion('b'),
  'notions/analyse/c.md': notion('c'),
  'qcm/analyse/q.md': `---\nid: q\nnotions: [a]\nduree: 3\n---\n## Question\n?\n## Choix\n- [x] oui\n- [ ] non`
});

function entree(modifs: Partial<EntreeMoteur> = {}): EntreeMoteur {
  return {
    base,
    reglages: { ...reglagesParDefaut('2026-12-07'), concours: 'p' },
    tentatives: [],
    memoire: {},
    erreurs: [],
    aujourdhui: '2026-12-07',
    ...modifs
  };
}

function tentative(m: Partial<Tentative>): Tentative {
  return {
    id: 't',
    activiteId: 'q',
    notions: ['a'],
    geste: 'appliquer',
    jour: '2026-12-07',
    instant: '2026-12-07T10:00:00Z',
    contexte: 'seance',
    resultat: 'reussi',
    autonomie: 'seul',
    inedit: true,
    delaiJours: 5,
    confusions: [],
    ...m
  };
}

describe('plan', () => {
  const plan = calculerPlan(entree());

  it('couvre la période avec les trois phases, sans planifier les derniers jours', () => {
    expect(plan.phases.map((p) => p.id)).toEqual(['decouvrir', 'croiser', 'sujets']);
    const jours = Object.keys(plan.seances).sort();
    expect(jours[0]).toBe('2026-12-07');
    expect(ecartJours(jours.at(-1)!, '2027-03-16')).toBeGreaterThanOrEqual(3);
  });

  it('respecte les jours travaillés et les fériés', () => {
    expect(plan.seances['2026-12-12']).toBeUndefined(); // samedi
    expect(plan.seances['2026-12-25']).toBeUndefined(); // Noël
  });

  it('place les étapes dans l’ordre et commence par une nouveauté', () => {
    expect(plan.etapes.map((e) => e.id)).toEqual(['e1', 'e2']);
    expect(plan.etapes[0].statut).toBe('en-cours');
    expect(plan.etapes[0].seances[0]).toMatchObject({ type: 'nouveaute', statut: 'aujourdhui' });
    expect(plan.etapes[0].fin < plan.etapes[1].debut).toBe(true);
  });

  it('donne à chaque séance une raison et tient dans le budget', () => {
    for (const s of Object.values(plan.seances)) {
      expect(s.raison.length).toBeGreaterThan(0);
      expect(s.minutes).toBeLessThanOrEqual(minutesDuJour(entree().reglages, s.jour) + 5);
    }
  });

  it('marque une séance faite quand une tentative la référence', () => {
    const p = calculerPlan(entree({ aujourdhui: '2026-12-08', tentatives: [tentative({ seanceId: 'seance-2026-12-07' })] }));
    expect(p.seances['2026-12-07'].statut).toBe('faite');
    expect(p.etapes[0].seances[0].statut).toBe('faite');
  });
});

describe('progression', () => {
  it('ne déclare « acquis » qu’une réussite seule, inédite et à distance', () => {
    expect(niveauDepuis([tentative({ delaiJours: 1 })]).niveau).toBe('en-cours');
    expect(niveauDepuis([tentative({ autonomie: 'indice' })]).niveau).toBe('en-cours');
    expect(niveauDepuis([tentative({})]).niveau).toBe('acquis');
    expect(niveauDepuis([tentative({}), tentative({ id: 't2', resultat: 'echoue' })]).niveau).toBe('en-cours');
  });

  it('remplit la matrice domaine × geste', () => {
    const p = calculerProgression(entree({ tentatives: [tentative({})] }));
    expect(p.matrice.analyse.appliquer).toBe('acquis');
    expect(p.domaines.analyse).toMatchObject({ acquis: 1, total: 3 });
  });

  it('produit une grille de régularité complète', () => {
    const r = regularite(entree({ tentatives: [tentative({})] }), 4);
    expect(r).toHaveLength(28);
    expect(r.find((c) => c.jour === '2026-12-07')?.etat).toBe('faite');
  });
});

describe('mémoire', () => {
  it('espace les révisions et ne dépasse pas l’échéance maximale', () => {
    const m1 = reviser(undefined, 'x', 'bien', '2026-12-07');
    expect(m1.echeance > '2026-12-07').toBe(true);
    const m2 = reviser(m1, 'x', 'bien', m1.echeance);
    expect(ecartJours(m1.echeance, m2.echeance)).toBeGreaterThan(ecartJours('2026-12-07', m1.echeance));
    const max = ajouterJours(m2.echeance, 2);
    const m3 = reviser(m2, 'x', 'facile', m2.echeance, { echeanceMax: max });
    expect(m3.echeance <= max && m3.echeance > m2.echeance).toBe(true);
    expect(reviser(m2, 'x', 'oublie', m2.echeance).oublis).toBe(1);
  });

  it('accepte une dernière révision datée après le jour (horloge reculée, sauvegarde venue d’ailleurs)', () => {
    const m1 = reviser(undefined, 'x', 'bien', '2027-01-20');
    const m2 = reviser(m1, 'x', 'bien', '2026-12-16');
    expect(m2.echeance > '2026-12-16').toBe(true);
  });
});
