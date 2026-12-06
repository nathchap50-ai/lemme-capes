import { describe, expect, it } from 'vitest';
import type { EtatMemoire } from '$lib/types';
import { calculerPlan, noteDepuisTentative, optionsRevision, retentionCible, retentionSelonCharge, reviser, tronquerEcheance } from '..';
import { baseRealiste, entree } from './fixtures';

const base = baseRealiste();

describe('troncature des intervalles', () => {
  const options = { echeanceMax: '2027-03-13', debutSujets: '2027-02-20' };

  it('ne touche pas une échéance avant la limite', () => {
    expect(tronquerEcheance('x', '2027-01-10', '2027-01-20', options)).toBe('2027-01-20');
  });

  it('ramène une échéance trop lointaine dans la phase Sujets, sans tout entasser la veille', () => {
    const jours = new Set<string>();
    for (let i = 0; i < 40; i++) {
      const j = tronquerEcheance(`carte-${i}`, '2027-01-10', '2027-05-01', options);
      expect(j >= '2027-02-20' && j <= '2027-03-13').toBe(true);
      jours.add(j);
    }
    expect(jours.size).toBeGreaterThan(8);
    // Stable pour un même élément.
    expect(tronquerEcheance('carte-1', '2027-01-10', '2027-05-01', options)).toBe(tronquerEcheance('carte-1', '2027-01-10', '2027-06-01', options));
  });

  it('pendant Sujets, reste avant la limite et après le jour de révision', () => {
    const j = tronquerEcheance('x', '2027-03-11', '2027-04-30', options);
    expect(j > '2027-03-11' && j <= '2027-03-13').toBe(true);
  });

  it('s’applique dans reviser, même pour un intervalle très long', () => {
    let m: EtatMemoire | undefined;
    let jour = '2026-12-07';
    let revuEnSujets = false;
    while (jour < options.echeanceMax) {
      m = reviser(m, 'notion:rolle', 'facile', jour, options);
      expect(m.echeance <= options.echeanceMax).toBe(true);
      expect(m.echeance > jour).toBe(true);
      jour = m.echeance;
      if (jour >= options.debutSujets) revuEnSujets = true;
    }
    expect(revuEnSujets).toBe(true);
  });
});

describe('rétention visée', () => {
  it('reste à 90 % dans le budget et baisse jusqu’à 80 % au-delà', () => {
    expect(retentionSelonCharge(10, 20)).toBe(0.9);
    expect(retentionSelonCharge(30, 20)).toBe(0.85);
    expect(retentionSelonCharge(200, 20)).toBe(0.8);
  });

  it('baisse quand les révisions dues dépassent le temps réservé', () => {
    expect(retentionCible(entree(base))).toBe(0.9);
    const memoire = Object.fromEntries(
      Array.from({ length: 400 }, (_, i) => [`notion:x${i}`, { id: `notion:x${i}`, echeance: '2026-12-08', stabilite: 2, difficulte: 5, repetitions: 1, oublis: 0, derniereRevision: '2026-12-01' }])
    );
    expect(retentionCible(entree(base, { memoire }))).toBeLessThan(0.9);
    expect(calculerPlan(entree(base, { memoire })).retention).toBeLessThan(0.9);
  });

  it('une rétention plus basse espace davantage', () => {
    const a = reviser(undefined, 'x', 'bien', '2026-12-07', { retention: 0.9 });
    const b = reviser(undefined, 'x', 'bien', '2026-12-07', { retention: 0.8 });
    expect(b.echeance >= a.echeance).toBe(true);
    const a2 = reviser(a, 'x', 'bien', a.echeance, { retention: 0.9 });
    const b2 = reviser(a, 'x', 'bien', a.echeance, { retention: 0.8 });
    expect(b2.echeance > a2.echeance).toBe(true);
  });
});

describe('options de révision pour l’app', () => {
  it('donnent la limite avant les écrits et le début de Sujets du plan', () => {
    const e = entree(base);
    const o = optionsRevision(e);
    const plan = calculerPlan(e);
    expect(o.echeanceMax).toBe('2027-03-13');
    expect(o.debutSujets).toBe(plan.phases.find((p) => p.id === 'sujets')!.debut);
    expect(o.retention).toBe(0.9);
  });

  it('traduisent une tentative en note : une réussite aidée vaut moins', () => {
    expect(noteDepuisTentative({ resultat: 'reussi', autonomie: 'seul' })).toBe('bien');
    expect(noteDepuisTentative({ resultat: 'reussi', autonomie: 'indice' })).toBe('difficile');
    expect(noteDepuisTentative({ resultat: 'partiel', autonomie: 'seul' })).toBe('difficile');
    expect(noteDepuisTentative({ resultat: 'reussi', autonomie: 'corrige' })).toBe('oublie');
    expect(noteDepuisTentative({ resultat: 'echoue', autonomie: 'seul' })).toBe('oublie');
  });
});
