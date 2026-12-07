import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { describe, expect, it } from 'vitest';
import { construireBase } from '$lib/contenus/base';
import { reglagesParDefaut } from '$lib/donnees/reglages';
import { bilanDiagnostic, DIFFICULTE_MIN, NOMBRE_ETAPES, QUESTIONS_PAR_ETAPE, questionsDiagnostic } from './diagnostic';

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

const BASES = new Set(base.chemins!.get('capes-ext-bac5-2027')!.bases);

describe('positionnement', () => {
  for (const [concours, chemin] of [
    ['capes-ext-bac5-2027', undefined],
    ['capes-ext-bac5-2027', 'ecrit-1'],
    ['capes-ext-bac3-2027', undefined],
    ['indecis', undefined]
  ] as const) {
    it(`pose deux QCM de niveau concours par étape, dans l'ordre du chemin (${concours}${chemin ? `, ${chemin}` : ''})`, () => {
      const r = { ...reglages(concours), ...(chemin ? { cheminPrincipal: chemin } : {}) };
      const qs = questionsDiagnostic(base, r);
      expect(qs.length).toBe(NOMBRE_ETAPES * QUESTIONS_PAR_ETAPE);
      expect(new Set(qs.map((q) => q.qcm.id)).size).toBe(qs.length);
      for (const q of qs) {
        expect(q.qcm.type).toBe('qcm');
        expect(q.qcm.difficulte).toBeGreaterThanOrEqual(DIFFICULTE_MIN);
        expect(q.qcm.notions).toContain(q.notion);
        expect(q.etape.notions).toContain(q.notion);
        // Pas de calcul de collège : les bases ne sont pas interrogées.
        expect(BASES.has(q.notion), q.notion).toBe(false);
        expect(q.etape.domaine).not.toBe('didactique');
      }
      // Deux questions par étape, étapes distinctes et dans l'ordre du chemin.
      const etapes = qs.map((q) => q.etape.id);
      for (let i = 0; i < etapes.length; i += 2) expect(etapes[i]).toBe(etapes[i + 1]);
      expect(new Set(etapes).size).toBe(NOMBRE_ETAPES);
      const p = base.parcours.get(concours === 'indecis' ? 'capes-ext-bac5-2027' : concours)!;
      const rang = (id: string) => p.etapes.findIndex((e) => e.id === id);
      const rangs = etapes.map(rang);
      expect(rangs).toEqual([...rangs].sort((a, b) => a - b));
    });
  }

  it('saute les étapes déjà validées', () => {
    const r = reglages('capes-ext-bac5-2027');
    const premieres = questionsDiagnostic(base, r, 2).map((q) => q.etape.id);
    const ensuite = questionsDiagnostic(base, { ...r, positionnement: { etapesValidees: [premieres[0]], le: '2026-12-07' } }, 2).map((q) => q.etape.id);
    expect(ensuite).not.toContain(premieres[0]);
    expect(ensuite[0]).toBe(premieres[2]);
  });

  it('valide une étape quand ses deux réponses sont justes, et seulement alors', () => {
    const qs = questionsDiagnostic(base, reglages('capes-ext-bac5-2027'), 3);
    const juste = (i: number) => qs[i].qcm.choix.flatMap((c, k) => (c.correct ? [k] : []));
    const fausse = (i: number) => [qs[i].qcm.choix.findIndex((c) => !c.correct)];
    const b = bilanDiagnostic(qs, [juste(0), juste(1), juste(2), fausse(3), null, juste(5)]);
    expect(b.etapesValidees.map((e) => e.id)).toEqual([qs[0].etape.id]);
    expect(b.etapesAParcourir.map((e) => e.id)).toEqual([qs[2].etape.id, qs[4].etape.id]);
    expect(b.reussies.map((q) => q.qcm.id)).toEqual([qs[0], qs[1], qs[2], qs[5]].map((q) => q.qcm.id));
    expect(b.aDecouvrir.map((q) => q.qcm.id)).toEqual([qs[3], qs[4]].map((q) => q.qcm.id));
  });
});
