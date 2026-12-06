// @vitest-environment node
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { describe, expect, it } from 'vitest';
import { construireBase } from '$lib/contenus/base';
import { questionsDiagnostic } from '$lib/diagnostic/diagnostic';
import { reglagesParDefaut } from '$lib/donnees/reglages';
import { calculerPlan } from '$lib/moteur';
import type { Tentative } from '$lib/types';

const RACINE = join(__dirname, '../../../../../contenus');
function lireTout(dossier: string, res: Record<string, string> = {}): Record<string, string> {
  for (const nom of readdirSync(dossier)) {
    const chemin = join(dossier, nom);
    if (statSync(chemin).isDirectory()) lireTout(chemin, res);
    else if (/\.(md|ya?ml)$/.test(nom)) res[relative(RACINE, chemin).split('\\').join('/')] = readFileSync(chemin, 'utf8');
  }
  return res;
}

describe('effet du diagnostic sur le plan', () => {
  it('une notion réussie au diagnostic n’est plus présentée comme nouvelle', () => {
    const base = construireBase(lireTout(RACINE));
    const jour = '2026-12-07';
    const reglages = { ...reglagesParDefaut(jour), miseEnRouteTerminee: true, diagnostic: 'fait' as const };
    const qs = questionsDiagnostic(base, reglages);
    const tentatives: Tentative[] = qs.map((q, i) => ({
      id: `t${i}`,
      activiteId: q.qcm.id,
      notions: q.qcm.notions,
      geste: q.qcm.geste,
      jour,
      instant: `${jour}T09:00:00Z`,
      contexte: 'libre',
      resultat: 'reussi',
      autonomie: 'seul',
      inedit: true,
      delaiJours: null,
      confusions: []
    }));
    const entree = { base, reglages, tentatives: [], memoire: {}, erreurs: [], aujourdhui: jour };
    const nouvelles = (p: ReturnType<typeof calculerPlan>) =>
      new Set(Object.values(p.seances).filter((s) => s.type === 'nouveaute').flatMap((s) => [s.notionPrincipale, ...(s.notionsSecondaires ?? [])]));
    const avant = nouvelles(calculerPlan(entree));
    const apres = nouvelles(calculerPlan({ ...entree, tentatives }));
    const diagnostiquees = qs.map((q) => q.notion).filter((n) => avant.has(n));
    expect(diagnostiquees.length).toBeGreaterThan(0);
    for (const n of diagnostiquees) expect(apres.has(n)).toBe(false);
  });
});
