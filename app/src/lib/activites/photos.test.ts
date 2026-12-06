import { describe, expect, it } from 'vitest';
import { COTE_MAX, dimensionsReduites } from './photos';

describe('réduction des photos de copie', () => {
  it('ramène le plus grand côté à 2000 px en gardant les proportions', () => {
    expect(dimensionsReduites(4032, 3024)).toEqual({ largeur: COTE_MAX, hauteur: 1500 });
    expect(dimensionsReduites(3024, 4032)).toEqual({ largeur: 1500, hauteur: COTE_MAX });
  });

  it('laisse les images déjà assez petites', () => {
    expect(dimensionsReduites(1600, 1200)).toBeNull();
    expect(dimensionsReduites(2000, 1000)).toBeNull();
    expect(dimensionsReduites(0, 0)).toBeNull();
  });
});
