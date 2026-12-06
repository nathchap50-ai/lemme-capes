import { describe, expect, it } from 'vitest';
import type { BaseContenus, Exercice, ProfilEpreuves } from '$lib/types';
import {
  decouperTitre,
  dureesPreparation,
  epreuvesOrales,
  etapesPour,
  etapeSuivante,
  GRILLE_ENTRETIEN,
  GRILLE_LECON,
  GRILLE_PARCOURS,
  libelleEtape,
  grillePour,
  natureSituation,
  nouveauPassage,
  pointsFaibles,
  resultatDepuisGrille,
  sujetParcours,
  sujetsOral,
  tirer,
  tirerSituations
} from './logique';

function ex(p: Partial<Exercice> & { id: string }): Exercice {
  return {
    type: 'entretien',
    titre: p.id,
    enonce: '',
    indices: [],
    corrige: '',
    notions: [],
    geste: 'expliquer-oral',
    difficulte: 1,
    dureeMinutes: 10,
    profils: [],
    confusions: [],
    origine: 'lemme',
    relecture: 'a-relire',
    chemin: '',
    ...p
  } as Exercice;
}

function profil(epreuves: Partial<ProfilEpreuves['epreuves'][number]>[]): ProfilEpreuves {
  return { id: 'p', epreuves: epreuves.map((e) => ({ id: 'x', nom: '', type: 'oral', description: '', ...e })) } as unknown as ProfilEpreuves;
}

/** Générateur déterministe : renvoie les valeurs données, en boucle. */
const suite = (...v: number[]) => {
  let i = 0;
  return () => v[i++ % v.length];
};

describe('épreuves orales', () => {
  it('lit les oraux du profil et leur type', () => {
    const p = profil([
      { id: 'ecrit-1', type: 'ecrit', nom: 'Écrit 1' },
      { id: 'oral-1', nom: 'Épreuve de leçon', preparationMinutes: 150 },
      { id: 'oral-2', nom: "Épreuve d'entretien" }
    ]);
    const o = epreuvesOrales(p);
    expect(o.map((e) => e.type)).toEqual(['lecon', 'entretien']);
    expect(o[0]).toMatchObject({ preparationMinutes: 150, exposeMinutes: 20 });
    expect(o[1]).toMatchObject({ preparationMinutes: 0, exposeMinutes: 5 });
  });

  it("reconnaît l'oral « exercice et notion » du bac+3", () => {
    const o = epreuvesOrales(profil([{ id: 'oral-exercice', nom: 'Exercice et notion', preparationMinutes: 120 }]));
    expect(o).toHaveLength(1);
    expect(o[0]).toMatchObject({ type: 'exercice', preparationMinutes: 120 });
  });

  it('propose les trois formats sans profil, ou si aucun oral n’est reconnu', () => {
    expect(epreuvesOrales(null).map((e) => e.type)).toEqual(['lecon', 'exercice', 'entretien']);
    expect(epreuvesOrales(profil([{ id: 'autre', nom: 'Autre' }]))).toHaveLength(3);
  });
});

describe('sujets et tirage', () => {
  const base = {
    activites: new Map<string, Exercice>([
      ['b', ex({ id: 'b', type: 'oral-lecon', titre: 'Leçon 10 : suites', profils: ['bac5'] })],
      ['a', ex({ id: 'a', type: 'oral-lecon', titre: 'Leçon 2 : probabilités', profils: [] })],
      ['c', ex({ id: 'c', type: 'oral-lecon', titre: 'Leçon 3', profils: ['bac3'] })],
      ['d', ex({ id: 'd', type: 'entretien' })]
    ])
  } as unknown as BaseContenus;

  it('filtre par type et par profil, et trie dans l’ordre naturel', () => {
    expect(sujetsOral(base, 'lecon', 'bac5').map((s) => s.id)).toEqual(['a', 'b']);
    expect(sujetsOral(base, 'lecon').map((s) => s.id)).toEqual(['a', 'c', 'b']);
    expect(sujetsOral(base, 'entretien').map((s) => s.id)).toEqual(['d']);
  });

  it('tire des éléments distincts, au plus la taille de la liste', () => {
    expect(tirer([1, 2, 3], 2, suite(0, 0))).toEqual([1, 2]);
    expect(tirer([1, 2, 3], 2, suite(0.99, 0.99))).toEqual([3, 2]);
    expect(tirer([1], 2)).toEqual([1]);
  });
});

describe("situations d'entretien", () => {
  const ens1 = ex({ id: 'e1', enonce: "*Situation d'enseignement.* En classe de seconde…" });
  const ens2 = ex({ id: 'e2', enonce: "*Situation d'enseignement.* Un élève…" });
  const vie = ex({ id: 'v1', enonce: '*Situation de vie scolaire.* Dans la cour…' });
  const parcours = ex({ id: 'p1', notions: ['entretien-parcours'], enonce: 'Présente ton parcours.' });

  it('lit la nature au début de l’énoncé', () => {
    expect(natureSituation(ens1)).toBe('enseignement');
    expect(natureSituation(vie)).toBe('vie-scolaire');
    expect(natureSituation(parcours)).toBe('parcours');
    expect(natureSituation(ex({ id: 'x', enonce: 'Autre chose' }))).toBe('autre');
  });

  it('tire une situation d’enseignement et une de vie scolaire, jamais le parcours', () => {
    const t = tirerSituations([ens1, ens2, vie, parcours], suite(0.6));
    expect(t.map((s) => s.id)).toEqual(['e2', 'v1']);
    expect(tirerSituations([ens1, ens2, parcours], suite(0)).map((s) => s.id)).toEqual(['e1', 'e2']);
  });

  it('trouve le sujet de présentation du parcours', () => {
    expect(sujetParcours([ens1, parcours])?.id).toBe('p1');
    expect(sujetParcours([ens1])).toBeUndefined();
  });
});

describe('grilles et bilan', () => {
  it('choisit la grille selon l’épreuve', () => {
    expect(grillePour('lecon')).toBe(GRILLE_LECON);
    expect(grillePour('entretien', 'parcours')).toBe(GRILLE_PARCOURS);
    expect(grillePour('entretien', 'enseignement')).toBe(GRILLE_ENTRETIEN);
  });

  it('propose un résultat seulement quand la grille est complète', () => {
    const g = GRILLE_ENTRETIEN;
    const tout = (r: 'oui' | 'non' | 'en-partie') => Object.fromEntries(g.map((c) => [c.id, r]));
    expect(resultatDepuisGrille(g, { qualifier: 'oui' })).toBeUndefined();
    expect(resultatDepuisGrille(g, tout('oui'))).toBe('reussi');
    expect(resultatDepuisGrille(g, tout('non'))).toBe('echoue');
    expect(resultatDepuisGrille(g, { ...tout('oui'), agir: 'non' })).toBe('partiel');
    // Deux « non » sur quatre : pas une majorité.
    expect(resultatDepuisGrille(g, { ...tout('oui'), agir: 'non', posture: 'non' })).toBe('partiel');
  });

  it('liste les points faibles', () => {
    expect(pointsFaibles(GRILLE_ENTRETIEN, { qualifier: 'oui', agir: 'en-partie', posture: 'non' })).toEqual(['Agir : en partie', 'Posture : pas encore']);
  });

  it('propose la durée réelle et des versions courtes', () => {
    expect(dureesPreparation(150)).toEqual([150, 60, 30]);
    expect(dureesPreparation(60)).toEqual([60, 30]);
  });

  it('sépare le numéro de leçon de son intitulé', () => {
    expect(decouperTitre('Leçon 02 : expérience aléatoire')).toEqual({ numero: 'Leçon 02', intitule: 'Expérience aléatoire' });
    expect(decouperTitre('Sans numéro')).toEqual({ intitule: 'Sans numéro' });
  });
});

describe('déroulé', () => {
  it('enchaîne les étapes de la leçon puis reste au bilan', () => {
    expect(etapesPour('lecon')).toEqual(['avant', 'preparation', 'grille', 'expose', 'developpement', 'questions', 'bilan']);
    expect(etapeSuivante('lecon', 'preparation')).toBe('grille');
    expect(etapeSuivante('lecon', 'expose')).toBe('developpement');
    expect(etapeSuivante('exercice', 'expose')).toBe('questions');
    expect(etapeSuivante('lecon', 'bilan')).toBe('bilan');
  });

  it('nomme les étapes selon l’épreuve', () => {
    expect(libelleEtape('entretien', 'expose')).toBe('Ta réponse');
    expect(libelleEtape('lecon', 'expose')).toBe('Le plan');
    expect(libelleEtape('exercice', 'expose')).toBe('Exposé');
  });

  it("place la grille après l'échange pour l'entretien", () => {
    expect(etapeSuivante('entretien', 'avant')).toBe('expose');
    expect(etapeSuivante('entretien', 'questions')).toBe('grille');
  });

  it('crée un passage vierge', () => {
    expect(nouveauPassage('s', 60)).toMatchObject({ sujet: 's', etape: 'avant', preparationMinutes: 60, grille: {}, question: 0 });
  });
});
