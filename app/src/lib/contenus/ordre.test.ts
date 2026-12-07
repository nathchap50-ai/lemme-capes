/**
 * Ordre du chemin : une activité ne s'appuie pas sur une notion présentée plus loin.
 * Le premier bloc teste la règle sur de petits exemples ; le second l'applique aux vrais
 * fichiers de `contenus/` et, en cas d'échec, liste chaque activité à reprendre.
 */
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { describe, expect, it } from 'vitest';
import type { Activite, Parcours } from '$lib/types';
import { analyserQcm } from './analyse';
import { construireBase } from './base';
import { casDeLActivite, decrireCas, verifierOrdre } from './ordre';

const PARCOURS: Parcours = {
  profil: 'p',
  etapes: [
    { id: 'e1', titre: 'Un', domaine: 'nombres-ensembles', notions: ['a', 'b'] },
    { id: 'e2', titre: 'Deux', domaine: 'analyse', notions: ['c'] }
  ]
};

function qcm(entete: string): Activite {
  const r = analyserQcm('qcm/x/q.md', `---\nid: q\n${entete}\n---\n## Question\n?\n## Choix\n- [x] Oui\n- [ ] Non\n`);
  return r.valeur!;
}

describe('règle d’ordre', () => {
  it('lit le champ utilise', () => {
    expect(qcm('notions: [a]\nutilise: [b, "[[c]]"]').utilise).toEqual(['b', 'c']);
    expect(qcm('notions: [a]').utilise).toBeUndefined();
  });

  it('accepte une notion de la même étape ou d’une étape antérieure', () => {
    expect(casDeLActivite(qcm('notions: [b, a]'), PARCOURS)).toEqual([]);
    expect(casDeLActivite(qcm('notions: [c]\nutilise: [a, b]'), PARCOURS)).toEqual([]);
  });

  it('signale une notion postérieure, dans notions comme dans utilise', () => {
    const cas = casDeLActivite(qcm('notions: [a, c]\nutilise: [c]'), PARCOURS);
    expect(cas.map((c) => [c.utilisee, c.champ, c.etapeUtilisee])).toEqual([
      ['c', 'notions', 'e2'],
      ['c', 'utilise', 'e2']
    ]);
    expect(decrireCas(cas[0])).toContain('« c »');
  });

  it('ignore les notions absentes du parcours', () => {
    expect(casDeLActivite(qcm('notions: [z, c]'), PARCOURS)).toEqual([]);
    expect(casDeLActivite(qcm('notions: [a]\nutilise: [z]'), PARCOURS)).toEqual([]);
  });

  it('signale une notion inconnue dans utilise', () => {
    const base = construireBase({
      'notions/analyse/a.md': '---\nid: a\ntitre: A\ndomaine: analyse\n---\ntexte',
      'qcm/analyse/q.md': '---\nid: q\nnotions: [a]\nutilise: [fantome]\n---\n## Question\n?\n## Choix\n- [x] Oui\n- [ ] Non\n'
    });
    expect(base.avertissements.some((a) => a.includes('fantome'))).toBe(true);
  });
});

const RACINE = join(__dirname, '../../../../contenus');

function lireTout(dossier: string, res: Record<string, string> = {}): Record<string, string> {
  for (const nom of readdirSync(dossier)) {
    const chemin = join(dossier, nom);
    if (statSync(chemin).isDirectory()) lireTout(chemin, res);
    else if (/\.(md|ya?ml)$/.test(nom)) res[relative(RACINE, chemin).split('\\').join('/')] = readFileSync(chemin, 'utf8');
  }
  return res;
}

describe('contenus livrés', () => {
  it('aucune activité ne s’appuie sur une notion présentée plus loin dans le chemin', () => {
    const cas = verifierOrdre(construireBase(lireTout(RACINE)));
    expect(cas.map(decrireCas)).toEqual([]);
  });
});
