import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { describe, expect, it } from 'vitest';
import { construireBase } from '$lib/contenus/base';
import { reglagesParDefaut } from '$lib/donnees/reglages';
import { bilanDiagnostic, NOMBRE_QUESTIONS, questionsDiagnostic } from './diagnostic';

const RACINE = join(__dirname, '../../../../contenus');
function lireTout(dossier: string, res: Record<string, string> = {}): Record<string, string> {
  for (const nom of readdirSync(dossier)) {
    const chemin = join(dossier, nom);
    if (statSync(chemin).isDirectory()) lireTout(chemin, res);
    else if (/\.(md|ya?ml)$/.test(nom)) res[relative(RACINE, chemin).split('\\').join('/')] = readFileSync(chemin, 'utf8');
  }
  return res;
}
const base = construireBase(lireTout(RACINE));
const reglages = (concours: string) => ({ ...reglagesParDefaut('2026-12-07'), concours }) as ReturnType<typeof reglagesParDefaut>;

describe('diagnostic de niveau', () => {
  for (const concours of ['capes-ext-bac5-2027', 'capes-ext-bac3-2027', 'indecis']) {
    it(`propose ${NOMBRE_QUESTIONS} QCM distincts, courts et dans l'ordre du chemin (${concours})`, () => {
      const qs = questionsDiagnostic(base, reglages(concours));
      expect(qs.length).toBe(NOMBRE_QUESTIONS);
      expect(new Set(qs.map((q) => q.notion)).size).toBe(qs.length);
      for (const q of qs) {
        expect(q.qcm.type).toBe('qcm');
        expect(q.qcm.difficulte).toBeLessThanOrEqual(2);
        expect(q.qcm.notions).toContain(q.notion);
        expect(q.etape.notions).toContain(q.notion);
      }
      // Ordre du chemin : les étapes ne reculent jamais.
      const p = base.parcours.get(concours === 'indecis' ? 'capes-ext-bac5-2027' : concours)!;
      const rang = (id: string) => p.etapes.findIndex((e) => e.id === id);
      const rangs = qs.map((q) => rang(q.etape.id));
      expect(rangs).toEqual([...rangs].sort((a, b) => a - b));
    });
  }

  it('couvre autant d’étapes différentes que possible avant de doubler', () => {
    const qs = questionsDiagnostic(base, reglages('capes-ext-bac5-2027'), 4);
    expect(new Set(qs.map((q) => q.etape.id)).size).toBe(4);
  });

  it('ne retient que les réponses exactement justes', () => {
    const qs = questionsDiagnostic(base, reglages('capes-ext-bac5-2027'), 3);
    const juste = (i: number) => qs[i].qcm.choix.flatMap((c, k) => (c.correct ? [k] : []));
    const fausse = (i: number) => [qs[i].qcm.choix.findIndex((c) => !c.correct)];
    const b = bilanDiagnostic(qs, [juste(0), fausse(1), null]);
    expect(b.reussies.map((q) => q.notion)).toEqual([qs[0].notion]);
    expect(b.aDecouvrir.map((q) => q.notion)).toEqual([qs[1].notion, qs[2].notion]);
  });
});
