// @vitest-environment node
/**
 * Régression sur les vrais contenus (`contenus/`, ~290 notions, 39-40 étapes) : avec un parcours
 * aussi long, aucune étape ne doit disparaître du chemin, les dates doivent se suivre et Croiser
 * et Sujets doivent garder une vraie part du temps.
 */
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { describe, expect, it } from 'vitest';
import { construireBase } from '$lib/contenus/base';
import { reglagesParDefaut } from '$lib/donnees/reglages';
import type { Plan, Reglages } from '$lib/types';
import { calculerPlan } from '..';
import type { EntreeMoteur } from '../contrat';

const RACINE = join(__dirname, '../../../../../contenus');

function lireTout(dossier: string, res: Record<string, string> = {}): Record<string, string> {
  for (const nom of readdirSync(dossier)) {
    const chemin = join(dossier, nom);
    if (statSync(chemin).isDirectory()) lireTout(chemin, res);
    else if (/\.(md|ya?ml)$/.test(nom)) res[relative(RACINE, chemin).split('\\').join('/')] = readFileSync(chemin, 'utf8');
  }
  return res;
}

const base = construireBase(lireTout(RACINE));
const entree = (r: Partial<Reglages>, aujourdhui = '2026-12-07'): EntreeMoteur => ({
  base,
  reglages: { ...reglagesParDefaut('2026-12-06'), ...r },
  tentatives: [],
  memoire: {},
  erreurs: [],
  aujourdhui
});

function joursDePhase(p: Plan) {
  const n: Record<string, number> = { decouvrir: 0, croiser: 0, sujets: 0 };
  for (const s of Object.values(p.seances)) if (s.phase) n[s.phase]++;
  const total = n.decouvrir + n.croiser + n.sujets;
  return { total, decouvrir: n.decouvrir / total, croiser: n.croiser / total, sujets: n.sujets / total };
}

function verifierChemin(p: Plan, premierJour = '2026-12-07') {
  expect(p.etapes.length).toBeGreaterThan(5);
  p.etapes.forEach((et, i) => {
    expect(et.numero, et.id).toBe(i + 1);
    // Chaque étape du parcours a au moins une séance, dans l'ordre.
    expect(et.seances.filter((x) => x.statut !== 'manquee').length, `${et.numero} ${et.id} sans séance`).toBeGreaterThan(0);
    expect(et.debut <= et.fin, et.id).toBe(true);
    if (i > 0) expect(p.etapes[i - 1].fin < et.debut, `${p.etapes[i - 1].id} puis ${et.id}`).toBe(true);
  });
  // La première étape est celle du premier jour, et elle est en cours.
  expect(p.etapes[0]).toMatchObject({ debut: premierJour, statut: 'en-cours' });
  expect(p.etapes.slice(1).every((et) => et.statut === 'a-venir')).toBe(true);
  // Les phases se suivent.
  const [d, c, s] = p.phases;
  expect(d.fin < c.debut && c.fin < s.debut).toBe(true);
  // Une seule notion principale par séance ; les autres notions du jour sont secondaires.
  for (const seance of Object.values(p.seances)) {
    expect(seance.notionPrincipale).toBeTruthy();
    expect(seance.notionsSecondaires ?? []).not.toContain(seance.notionPrincipale);
  }
}

describe('vrais contenus', () => {
  it('se chargent sans avertissement', () => {
    expect(base.avertissements).toEqual([]);
    expect(base.notions.size).toBeGreaterThan(250);
  });

  for (const concours of ['capes-ext-bac5-2027', 'capes-ext-bac3-2027', 'indecis'] as const) {
    describe(concours, () => {
      const plan = calculerPlan(entree({ concours }));

      it('donne au moins une séance à chaque étape, avec des dates qui se suivent', () => {
        verifierChemin(plan);
      });

      it('garde une vraie part du temps à Croiser et à Sujets', () => {
        const parts = joursDePhase(plan);
        expect(parts.croiser).toBeGreaterThanOrEqual(0.19);
        expect(parts.sujets).toBeGreaterThanOrEqual(0.19);
        expect(parts.decouvrir).toBeLessThanOrEqual(0.61);
      });

      it('regroupe les notions et dit lesquelles passent en survol', () => {
        const nouveautes = Object.values(plan.seances).filter((s) => s.type === 'nouveaute');
        expect(nouveautes.some((s) => (s.notionsSecondaires?.length ?? 0) >= 2)).toBe(true);
        const vues = new Set(nouveautes.flatMap((s) => [s.notionPrincipale, ...(s.notionsSecondaires ?? [])]));
        const survol = new Set(plan.survol?.notions ?? []);
        // Toute notion du parcours est soit introduite en séance, soit annoncée en survol.
        for (const et of plan.etapes) for (const n of et.notions) expect(vues.has(n) || survol.has(n), n).toBe(true);
        for (const n of survol) expect(vues.has(n), n).toBe(false);
        if (survol.size) expect(plan.survol!.message.length).toBeLessThan(500);
      });
    });
  }

  it('avec plus de temps, revient vers 45 / 30 / 25 et réduit le survol', () => {
    const serre = calculerPlan(entree({ concours: 'capes-ext-bac5-2027' }));
    const large = calculerPlan(entree({ concours: 'capes-ext-bac5-2027', dateDebut: '2026-09-01', minutesParJour: 90, joursTravailles: [0, 1, 2, 3, 4, 5] }, '2026-09-01'));
    verifierChemin(large, '2026-09-01');
    const parts = joursDePhase(large);
    expect(parts.croiser).toBeGreaterThanOrEqual(0.19);
    expect(parts.sujets).toBeGreaterThanOrEqual(0.19);
    expect(large.survol?.notions.length ?? 0).toBeLessThan(serre.survol!.notions.length);
  });

  const suivre = (jusqua: number, sauter: (jour: string) => boolean = () => false) => {
    const e0 = entree({ concours: 'capes-ext-bac5-2027' });
    const tentatives: EntreeMoteur['tentatives'] = [];
    const statutsSeances: Record<string, 'terminee'> = {};
    let plan = calculerPlan(e0);
    let dernier = e0.aujourdhui;
    for (const jour of Object.keys(plan.seances).sort().slice(0, jusqua)) {
      const s = plan.seances[jour];
      dernier = jour;
      if (!sauter(jour)) {
        // Les fiches ne laissent pas de tentative : le lecteur marque la séance terminée.
        statutsSeances[s.id] = 'terminee';
        for (const id of s.etapes.flatMap((x) => x.activites)) {
          const a = base.activites.get(id);
          if (!a) continue;
          tentatives.push({
            id: `t${tentatives.length}`, activiteId: id, notions: a.notions, geste: a.geste, jour, instant: `${jour}T10:00:00Z`,
            contexte: 'seance', seanceId: s.id, resultat: 'reussi', autonomie: 'seul', inedit: true, delaiJours: 1, confusions: []
          });
        }
      }
      plan = calculerPlan({ ...e0, tentatives: [...tentatives], statutsSeances: { ...statutsSeances }, aujourdhui: jour });
    }
    return { plan, dernier };
  };
  const etapesEnOrdre = (p: Plan) => {
    for (const et of p.etapes) expect(et.seances.filter((x) => x.statut !== 'manquee').length, et.id).toBeGreaterThan(0);
    for (let i = 1; i < p.etapes.length; i++) expect(p.etapes[i - 1].fin < p.etapes[i].debut, p.etapes[i].id).toBe(true);
  };

  it('reste cohérent en suivant le plan : étapes faites dans l’ordre, les suivantes gardent leurs séances', () => {
    const { plan } = suivre(15);
    etapesEnOrdre(plan);
    expect(plan.etapes.slice(0, 14).every((et) => et.statut === 'faite')).toBe(true);
  });

  it('après quelques jours manqués, Découvrir s’allonge un peu pour garder un jour à chaque étape', () => {
    const manques = new Set(['2026-12-09', '2026-12-10', '2026-12-11', '2026-12-14', '2026-12-15']);
    const { plan } = suivre(12, (j) => manques.has(j));
    etapesEnOrdre(plan);
    expect(plan.survol?.notions.length).toBeGreaterThan(0);
    const parts = joursDePhase(plan);
    expect(parts.sujets).toBeGreaterThanOrEqual(0.19);
    expect(parts.croiser).toBeGreaterThanOrEqual(0.09);
  });

  it('en Croiser et Sujets, fait revenir chaque domaine, l’analyse plus souvent', () => {
    for (const concours of ['capes-ext-bac5-2027', 'capes-ext-bac3-2027'] as const) {
      const p = calculerPlan(entree({ concours }));
      const n = new Map<string, number>();
      for (const s of Object.values(p.seances)) if (s.phase !== 'decouvrir') n.set(s.domaine, (n.get(s.domaine) ?? 0) + 1);
      const domaines = new Set(p.etapes.map((et) => et.domaine));
      // En bac+3, la didactique (poids 0,3, peu de notions) peut ne pas revenir sur une trentaine de séances.
      for (const d of domaines) if (concours === 'capes-ext-bac5-2027' || d !== 'didactique') expect(n.get(d) ?? 0, `${concours} ${d}`).toBeGreaterThan(0);
      expect(Math.max(...n.values())).toBe(n.get('analyse'));
      expect(n.get('analyse')!).toBeLessThan([...n.values()].reduce((a, b) => a + b, 0) / 2);
    }
  });

  it('calcule le plan dans le budget de performance', () => {
    const e = entree({ concours: 'capes-ext-bac5-2027' });
    calculerPlan(e);
    const mesures = Array.from({ length: 8 }, () => {
      const t0 = performance.now();
      calculerPlan(e);
      return performance.now() - t0;
    });
    expect(Math.min(...mesures)).toBeLessThan(60);
  });
});
