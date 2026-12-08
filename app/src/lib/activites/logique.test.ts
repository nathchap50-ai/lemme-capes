import { describe, expect, it } from 'vitest';
import { construireBase } from '$lib/contenus/base';
import type { ErreurCarnet, Qcm, Tentative } from '$lib/types';
import { comparerExpressions } from './expression';
import {
  autonomieDepuisAide,
  cartesDues,
  choisirARetenter,
  composerSerie,
  cleElement,
  entreeEtape,
  erreurApresTentative,
  etapeFaite,
  faitsAvant,
  fichesSiBesoin,
  prochainAFaire,
  voisin,
  grouperErreurs,
  questionsEnSuspens,
  resultatQcm
} from './logique';
import { FICHIERS, tentative } from './fixtures';

const base = construireBase(FICHIERS);

describe('expressions', () => {
  it('reconnaît des écritures équivalentes', () => {
    expect(comparerExpressions('3x^2', '3x^{2}')).toBe('juste');
    expect(comparerExpressions('x*x*3', '3x^2')).toBe('juste');
    expect(comparerExpressions('\\frac{1}{2}', '0,5')).toBe('juste');
    expect(comparerExpressions('sqrt(2)/2', '\\frac{\\sqrt{2}}{2}')).toBe('juste');
    expect(comparerExpressions("f'(x) = 2x\\ln x + x", 'x(2\\ln(x)+1)')).toBe('juste');
    expect(comparerExpressions('e^{2x}', '\\exp(x)^2')).toBe('juste');
    expect(comparerExpressions('\\sin^2 x + \\cos^2 x', '1')).toBe('juste');
    expect(comparerExpressions('-x^2', '-(x^2)')).toBe('juste');
  });

  it('repère une réponse différente', () => {
    expect(comparerExpressions('3x^2+1', '3x^2')).toBe('faux');
    expect(comparerExpressions('2x', 'x^2')).toBe('faux');
    expect(comparerExpressions('\\pi', '3.14')).toBe('faux');
  });

  it('renvoie « indéterminé » quand une expression est illisible', () => {
    expect(comparerExpressions(']0;+\\infty[', ']0;+\\infty[')).toBe('indetermine');
    expect(comparerExpressions('', '1')).toBe('indetermine');
    expect(comparerExpressions('\\{1,2\\}', '1')).toBe('indetermine');
  });
});

describe('aides et QCM', () => {
  it("traduit l'aide la plus forte en autonomie", () => {
    expect(autonomieDepuisAide(0)).toBe('seul');
    expect(autonomieDepuisAide(2)).toBe('etape-fragile');
    expect(autonomieDepuisAide(3)).toBe('corrige');
  });

  it('corrige un QCM à plusieurs réponses', () => {
    const q = base.activites.get('qcm-multi') as Qcm;
    expect(resultatQcm(q, [0, 2])).toBe('reussi');
    expect(resultatQcm(q, [0])).toBe('partiel');
    expect(resultatQcm(q, [1])).toBe('echoue');
    expect(resultatQcm(base.activites.get('qcm-simple') as Qcm, [1])).toBe('reussi');
    expect(resultatQcm(base.activites.get('qcm-simple') as Qcm, [0])).toBe('echoue');
  });
});

describe("carnet d'erreurs", () => {
  const vf = base.activites.get('ex-vf')!;
  const erreur: ErreurCarnet = {
    id: 'e1',
    creeLe: '2026-12-07',
    activiteId: 'ex-vf',
    tentativeId: 't0',
    notions: ['extremum-local'],
    confusions: [],
    explication: 'Oubli du point intérieur',
    explicationOrigine: 'utilisateur',
    aRetenter: 'ex-critique',
    retenterLe: '2026-12-10',
    tentatives: ['t0'],
    statut: 'active'
  };

  it('préfère une activité inédite sur la même notion', () => {
    expect(choisirARetenter(base, [tentative({ activiteId: 'ex-vf' })], vf)).toBe('ex-critique');
    expect(choisirARetenter(base, [tentative({ activiteId: 'ex-critique' })], vf)).not.toBe('ex-critique');
  });

  it('dépasse une erreur après une réussite seule, à distance', () => {
    const t = tentative({ id: 't1', activiteId: 'ex-critique', jour: '2026-12-11', resultat: 'reussi', autonomie: 'seul' });
    expect(erreurApresTentative(erreur, t, base, [])).toMatchObject({ statut: 'depassee', tentatives: ['t0', 't1'] });
  });

  it('ne la dépasse pas trop tôt ni avec aide, et la reprogramme', () => {
    const tot = tentative({ id: 't2', activiteId: 'ex-critique', jour: '2026-12-08', resultat: 'reussi', autonomie: 'seul' });
    expect(erreurApresTentative(erreur, tot, base, [])?.statut).toBeUndefined();
    const aide = tentative({ id: 't3', activiteId: 'ex-critique', jour: '2026-12-12', resultat: 'reussi', autonomie: 'indice' });
    const maj = erreurApresTentative(erreur, aide, base, []);
    expect(maj?.statut).toBeUndefined();
    expect(maj?.retenterLe).toBe('2026-12-15');
  });

  it('ignore les tentatives sans rapport', () => {
    expect(erreurApresTentative(erreur, tentative({ activiteId: 'qcm-simple' }), base, [])).toBeNull();
  });

  it('regroupe par notion ou par confusion', () => {
    const autre = { ...erreur, id: 'e2', confusions: ['croissante-donc-pas-extremum'] };
    expect(grouperErreurs([erreur, autre], 'notion', base).map((g) => g.erreurs.length)).toEqual([2]);
    const parConfusion = grouperErreurs([erreur, autre], 'confusion', base);
    expect(parConfusion.map((g) => g.titre)).toEqual(["Croissante, donc pas d'extremum", 'Sans étiquette']);
  });
});

describe('entraînement libre', () => {
  it('compose une série dans le temps donné, cartes en tête', () => {
    const s = composerSerie(base, { notions: ['extremum-local'], minutes: 10 }, []);
    expect(s[0]).toMatch(/^extremum-local--/);
    const duree = s.reduce((t, id) => {
      const a = base.activites.get(id)!;
      return t + (a.type === 'flashcard' ? 0.75 : a.dureeMinutes);
    }, 0);
    expect(duree).toBeLessThanOrEqual(10);
  });

  it('ne remplit pas une série mêlée de cartes seulement', () => {
    const s = composerSerie(base, { minutes: 6 }, []);
    const cartes = s.filter((id) => base.activites.get(id)!.type === 'flashcard');
    expect(cartes.length * 0.75).toBeLessThanOrEqual(2 + 0.01);
    expect(s.some((id) => base.activites.get(id)!.type !== 'flashcard')).toBe(true);
    const seulementCartes = composerSerie(base, { types: ['flashcard'], minutes: 6 }, []);
    expect(seulementCartes.length).toBeGreaterThan(cartes.length);
  });

  it('filtre par type et passe les activités déjà faites après les nouvelles', () => {
    const s = composerSerie(base, { types: ['qcm'], minutes: 30 }, [tentative({ activiteId: 'qcm-simple' })]);
    expect(s).toEqual(['qcm-multi', 'qcm-simple']);
  });

  it('liste les cartes dues et les questions en suspens', () => {
    const memoire = {
      'extremum-local--cn': { id: 'extremum-local--cn', echeance: '2026-12-01', stabilite: 1, difficulte: 5, repetitions: 1, oublis: 0, derniereRevision: '2026-11-30' },
      'extremum-local--reciproque': { id: 'extremum-local--reciproque', echeance: '2026-12-30', stabilite: 9, difficulte: 5, repetitions: 2, oublis: 0, derniereRevision: '2026-12-01' }
    };
    expect(cartesDues(base, memoire, '2026-12-07')).toEqual(['extremum-local--cn']);
    const ts: Tentative[] = [tentative({ activiteId: 'ex-vf', resultat: 'echoue' }), tentative({ activiteId: 'qcm-simple', resultat: 'reussi' })];
    expect(questionsEnSuspens(base, ts)).toEqual(['ex-vf']);
  });
});

describe('fichesSiBesoin', () => {
  const t = (notion: string, resultat: Tentative['resultat'], test = true) => ({ notions: [notion], resultat, test });
  it('saute la fiche d’une notion réussie au test, garde celles manquées ou non testées', () => {
    const r = fichesSiBesoin(['notion:a', 'notion:b', 'notion:c'], [t('a', 'reussi'), t('a', 'reussi'), t('b', 'reussi'), t('b', 'echoue')]);
    expect(r).toEqual({ gardees: ['notion:b', 'notion:c'], passees: ['notion:a'] });
  });
  it('ignore les tentatives hors test', () => {
    expect(fichesSiBesoin(['notion:a'], [t('a', 'reussi', false)]).gardees).toEqual(['notion:a']);
  });
});

describe('navigation libre dans une séance', () => {
  const etapes = [{ activites: ['a', 'b'] }, { activites: ['notion:x'] }, { activites: ['c', 'd'] }];
  it('reprend au prochain élément à faire, en revenant au début s’il le faut', () => {
    expect(prochainAFaire(etapes, new Set(['0:0']), { etape: 0, position: 0 })).toEqual({ etape: 0, position: 1 });
    // Saut à la dernière étape : une fois faite, on revient à ce qui reste avant.
    expect(prochainAFaire(etapes, new Set(['2:0', '2:1']), { etape: 2, position: 1 })).toEqual({ etape: 0, position: 0 });
    expect(prochainAFaire(etapes, new Set(['0:0', '0:1', '1:0', '2:0', '2:1']), { etape: 0, position: 0 })).toBeNull();
  });
  it('passe d’une étape à l’autre avec Précédent et Suivant', () => {
    expect(voisin(etapes, { etape: 0, position: 1 }, 1)).toEqual({ etape: 1, position: 0 });
    expect(voisin(etapes, { etape: 1, position: 0 }, -1)).toEqual({ etape: 0, position: 1 });
    expect(voisin(etapes, { etape: 0, position: 0 }, -1)).toBeNull();
    expect(voisin(etapes, { etape: 2, position: 1 }, 1)).toBeNull();
  });
  it('ouvre une étape à son premier élément à faire, et dit si elle est faite', () => {
    const faits = new Set(['2:0']);
    expect(entreeEtape(etapes, faits, 2)).toEqual({ etape: 2, position: 1 });
    expect(entreeEtape(etapes, new Set(['2:0', '2:1']), 2)).toEqual({ etape: 2, position: 0 });
    expect(etapeFaite(etapes, faits, 2)).toBe(false);
    expect(etapeFaite(etapes, new Set(['1:0']), 1)).toBe(true);
  });
  it('reprend une séance commencée avant : tout ce qui précède est fait', () => {
    expect(faitsAvant(etapes, { etape: 2, position: 1 })).toEqual(['0:0', '0:1', '1:0', '2:0']);
    expect(cleElement({ etape: 1, position: 0 })).toBe('1:0');
  });
});
