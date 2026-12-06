// @vitest-environment node
/**
 * Banc d'essai : le plan est recalculé à chaque changement d'état, il doit rester rapide
 * (~30 ms pour 300 notions, 1 500 activités et 100 jours d'historique).
 *
 * Les autres fichiers de test tournent en parallèle et faussent les mesures : on vérifie
 * la meilleure de 20 exécutions (le coût propre du calcul) et on affiche la médiane.
 */
import { describe, expect, it } from 'vitest';
import { construireBase } from '$lib/contenus/base';
import { ajouterJours } from '$lib/outils/dates';
import type { Domaine, EtatMemoire, Tentative } from '$lib/types';
import { calculerPlan, calculerProgression, suggestionsLibres } from '..';
import { cartesMd, entree, exerciceMd, notionMd, P5, qcmMd } from './fixtures';

const DOMAINES: Domaine[] = ['analyse', 'algebre-lineaire', 'probabilites-statistiques', 'arithmetique-algebre', 'geometrie', 'nombres-ensembles'];
const NB_ETAPES = 30;
const PAR_ETAPE = 10;

function grandeBase() {
  const f: Record<string, string> = {
    [`profils/${P5}.yaml`]: `id: ${P5}\nnom: P\nvoie: bac5\nsession: 2027\ndate_ecrits: 2027-03-16\nepreuves: []\nprogrammes: [lycee]\nactivites_propres: [oral-lecon]\n`
  };
  const etapes: string[] = [];
  for (let e = 0; e < NB_ETAPES; e++) {
    const domaine = DOMAINES[e % DOMAINES.length];
    const ids = Array.from({ length: PAR_ETAPE }, (_, k) => `n${e}-${k}`);
    etapes.push(`  - {id: e${e}, titre: "Étape ${e}", domaine: ${domaine}, notions: [${ids.join(', ')}]}`);
    ids.forEach((id, k) => {
      f[`notions/${domaine}/${id}.md`] = notionMd(id, domaine, k > 0 ? [ids[k - 1]] : e > 0 ? [`n${e - 1}-0`] : []);
      f[`cartes/${domaine}/${id}.md`] = cartesMd(id, 2);
      f[`qcm/${domaine}/${id}-q.md`] = qcmMd(`${id}-q`, id);
      f[`exercices/${domaine}/${id}-c.md`] = exerciceMd(`${id}-c`, 'calcul', [id], { duree: 8 });
      const type = k % 3 === 0 ? 'demonstration' : k % 3 === 1 ? 'annale-question' : 'vrai-faux';
      f[`exercices/${domaine}/${id}-x.md`] = exerciceMd(`${id}-x`, type, k > 0 ? [id, ids[k - 1]] : [id], { duree: 15, difficulte: 2 });
    });
  }
  f[`parcours/${P5}.yaml`] = `profil: ${P5}\netapes:\n${etapes.join('\n')}\n`;
  return construireBase(f);
}

describe('performances', () => {
  const base = grandeBase();
  const debut = '2026-09-01';
  const aujourdhui = ajouterJours(debut, 100);
  const notions = [...base.notions.keys()];
  const activites = [...base.activites.values()];
  const tentatives: Tentative[] = [];
  let n = 0;
  for (let d = 0; d < 100; d++) {
    const jour = ajouterJours(debut, d);
    if (d % 7 === 5 || d % 13 === 0) continue; // repos et jours manqués
    for (let k = 0; k < 15; k++) {
      const a = activites[(d * 15 + k) % activites.length];
      tentatives.push({
        id: `t${n++}`, activiteId: a.id, notions: a.notions, geste: a.geste, jour, instant: `${jour}T10:${String(k).padStart(2, '0')}:00Z`,
        contexte: k < 12 ? 'seance' : 'libre', seanceId: k < 12 ? `seance-${jour}` : undefined, resultat: k % 5 === 0 ? 'echoue' : 'reussi',
        autonomie: 'seul', inedit: true, delaiJours: 3, confusions: []
      });
    }
  }
  const memoire: Record<string, EtatMemoire> = {};
  activites.forEach((a, i) => {
    if (a.type !== 'flashcard') return;
    memoire[a.id] = { id: a.id, echeance: ajouterJours(aujourdhui, (i % 40) - 10), stabilite: 1 + (i % 30), difficulte: 5, repetitions: 3, oublis: 0, derniereRevision: ajouterJours(aujourdhui, -5) };
  });
  notions.forEach((id, i) => {
    memoire[`notion:${id}`] = { id: `notion:${id}`, echeance: ajouterJours(aujourdhui, (i % 30) - 5), stabilite: 5, difficulte: 5, repetitions: 2, oublis: 0, derniereRevision: ajouterJours(aujourdhui, -7) };
  });
  const e = entree(base, { aujourdhui, tentatives, memoire, reglages: { dateDebut: debut } });

  it('la base de test a la taille visée', () => {
    expect(base.avertissements).toEqual([]);
    expect(base.notions.size).toBe(300);
    expect(base.activites.size).toBe(1500);
    expect(tentatives.length).toBeGreaterThan(1000);
  });

  it('calcule le plan en moins de ~30 ms', () => {
    const mesures: number[] = [];
    for (let i = 0; i < 22; i++) {
      const t0 = performance.now();
      const plan = calculerPlan(e);
      mesures.push(performance.now() - t0);
      expect(Object.keys(plan.seances).length).toBeGreaterThan(100);
    }
    const tri = mesures.slice(2).sort((a, b) => a - b);
    const mediane = tri[Math.floor(tri.length / 2)];
    console.info(`calculerPlan : meilleure ${tri[0].toFixed(1)} ms, médiane ${mediane.toFixed(1)} ms`);
    // Cible ~30 ms ; marge pour les machines lentes ou chargées, on échoue franchement au-delà de 60.
    expect(tri[0]).toBeLessThan(60);
  });

  it('calcule progression et suggestions rapidement', () => {
    calculerProgression(e);
    suggestionsLibres(e);
    const mesures = Array.from({ length: 5 }, () => {
      const t0 = performance.now();
      calculerProgression(e);
      suggestionsLibres(e);
      return performance.now() - t0;
    });
    expect(Math.min(...mesures)).toBeLessThan(60);
  });
});
