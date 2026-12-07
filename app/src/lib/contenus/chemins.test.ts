import { describe, expect, it } from 'vitest';
import { construireBase } from './base';
import { fichiersRealistes, P5 } from '$lib/moteur/test/fixtures';

const avec = (yaml: string) => construireBase({ ...fichiersRealistes(), [`chemins/${P5}.yaml`]: yaml });

const VALIDE = `profil: ${P5}
bases: [derivabilite]
rappels: [proba-cond]
a_consulter: [analyse-erreurs]
chemins:
  - id: general
    titre: Chemin général
    description: Un peu de tout.
    etapes: parcours
    par_defaut: true
  - id: ecrit-1
    titre: "Écrit 1"
    description: Les maths seules.
    etapes: parcours
    sans_domaines: [didactique]
    ajouter:
      - { id: copie, titre: "La copie", domaine: didactique, notions: [analyse-erreurs] }
    annales: ecrit-1
  - id: enseigner
    titre: Enseigner
    description: Sous l'angle de l'enseignement.
    angle: enseigner
    etapes:
      - didactique
      - { id: sur-place, titre: "Sur place", domaine: analyse, notions: [convexite] }
`;

describe('chemins d’un profil', () => {
  it('lit les chemins, résout les étapes du parcours et garde les listes', () => {
    const base = construireBase({
      ...fichiersRealistes(),
      [`chemins/${P5}.yaml`]: VALIDE.replace('    annales: ecrit-1\n', '')
    });
    expect(base.avertissements).toEqual([]);
    const c = base.chemins!.get(P5)!;
    expect(c).toMatchObject({ bases: ['derivabilite'], rappels: ['proba-cond'], aConsulter: ['analyse-erreurs'] });
    expect(c.chemins.map((x) => x.id)).toEqual(['general', 'ecrit-1', 'enseigner']);
    expect(c.chemins[0]).toMatchObject({ parDefaut: true });
    expect(c.chemins[0].etapes.map((e) => e.id)).toEqual(['derivation', 'probabilites', 'geometrie', 'didactique']);
    // Sans la didactique, avec l'étape ajoutée à la fin.
    expect(c.chemins[1].etapes.map((e) => e.id)).toEqual(['derivation', 'probabilites', 'geometrie', 'copie']);
    expect(c.chemins[2]).toMatchObject({ angle: 'enseigner' });
    expect(c.chemins[2].etapes.map((e) => e.id)).toEqual(['didactique', 'sur-place']);
  });

  it('signale les références inconnues et les incohérences, sans lever d’exception', () => {
    const base = avec(
      VALIDE.replace('bases: [derivabilite]', 'bases: [derivabilite, inconnue]')
        .replace('rappels: [proba-cond]', 'rappels: [proba-cond, derivabilite]')
        .replace('      - didactique\n', '      - didactique\n      - absente\n')
        .replace('par_defaut: true', 'par_defaut: false')
    );
    const av = base.avertissements.join('\n');
    expect(av).toMatch(/notion inconnue « inconnue » \(bases\)/);
    expect(av).toMatch(/« derivabilite » est à la fois une base et un rappel/);
    expect(av).toMatch(/étape inconnue « absente »/);
    expect(av).toMatch(/épreuve inconnue « ecrit-1 » \(annales\)/);
    expect(av).toMatch(/aucun chemin « par_defaut »/);
  });

  it('refuse un id de chemin qui ressemble à une date et un YAML invalide', () => {
    expect(avec(VALIDE.replace('id: ecrit-1', 'id: 2026-12-07')).avertissements.join('\n')).toMatch(/ne doit pas ressembler à une date/);
    expect(avec('chemins: [').avertissements.join('\n')).toMatch(/YAML invalide/);
  });

  it('sans fichier de chemins, le moteur garde un chemin général', () => {
    expect(construireBase(fichiersRealistes()).chemins?.get(P5)).toBeUndefined();
  });
});
