import { describe, expect, it } from 'vitest';
import type { EtapePlanifiee, Plan, SeancePrevue } from '$lib/types';
import { colonneDuJour } from './colonne';

const seance = (jour: string, m: Partial<SeancePrevue> = {}): SeancePrevue => ({
  id: `seance-${jour}`,
  jour,
  notionPrincipale: 'a',
  titre: 'A',
  domaine: 'analyse',
  etapeId: 'e1',
  minutes: 30,
  etapes: [],
  raison: '',
  statut: 'prevue',
  ...m
});

const etape = (numero: number, debut: string, fin: string, statut: EtapePlanifiee['statut']): EtapePlanifiee => ({
  id: `e${numero}`,
  numero,
  titre: `Étape ${numero}`,
  domaine: 'analyse',
  notions: [],
  debut,
  fin,
  statut,
  seances: []
});

const plan: Plan = {
  calculeLe: '2026-12-09',
  dateCible: '2027-03-16',
  phases: [
    { id: 'decouvrir', titre: 'Découvrir', debut: '2026-12-07', fin: '2026-12-18' },
    { id: 'croiser', titre: 'Croiser', debut: '2026-12-21', fin: '2027-01-29' },
    { id: 'sujets', titre: 'Sujets', debut: '2027-02-01', fin: '2027-03-12' }
  ],
  etapes: [etape(1, '2026-12-07', '2026-12-11', 'en-cours'), etape(2, '2026-12-14', '2026-12-18', 'a-venir')],
  seances: Object.fromEntries(['2026-12-21', '2026-12-22', '2026-12-23'].map((j) => [j, seance(j, { statut: j === '2026-12-21' ? 'faite' : 'prevue' })]))
};

describe("colonne de l'accueil", () => {
  it("montre l'étape en cours et annonce la suivante", () => {
    const c = colonneDuJour(plan, '2026-12-09')!;
    expect(c.etape.numero).toBe(1);
    expect(c.surtitre).toBe('Étape 1 sur 2 · Analyse');
    expect(c.suite).toEqual({ libelle: 'étape 2 · Étape 2' });
  });

  it('annonce la phase suivante à la dernière étape', () => {
    const p = { ...plan, etapes: [etape(1, '2026-12-07', '2026-12-11', 'faite'), etape(2, '2026-12-14', '2026-12-18', 'en-cours')] };
    expect(colonneDuJour(p, '2026-12-15')!.suite!.libelle).toBe('phase « Croiser »');
  });

  it('montre les séances autour de la prochaine après « Découvrir »', () => {
    const suite = ['2026-12-21', '2026-12-21', '2026-12-22', '2026-12-23'].map((j, i) =>
      seance(j, { id: `seance-general-${i + 21}`, numero: i + 21, phase: 'croiser', statut: i < 2 ? 'faite' : 'prevue' })
    );
    const p: Plan = { ...plan, etapes: plan.etapes.map((e) => ({ ...e, statut: 'faite' as const })), suite, prochaine: suite[2] };
    const c = colonneDuJour(p)!;
    expect(c.surtitre).toBe('Phase « Croiser »');
    expect(c.etape.titre).toBe('Séances 21 à 24');
    expect(c.etape.seances.map((s) => s.statut)).toEqual(['faite', 'faite', 'aujourdhui', 'a-venir']);
    expect(c.etape.seances.map((s) => s.numero)).toEqual([21, 22, 23, 24]);
    expect(c.suite!.libelle).toBe('phase « Sujets »');
  });

  it('ne montre rien sans étape', () => {
    expect(colonneDuJour({ ...plan, etapes: [] }, '2026-12-09')).toBeNull();
  });
});
