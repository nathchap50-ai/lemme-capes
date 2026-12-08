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
import { apercuChemins, calculerPlan } from '..';
import type { EntreeMoteur } from '../contrat';
import { TYPES_EXERCICES } from '../seance';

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
  for (const s of p.suite ?? []) if (s.phase) n[s.phase]++;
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
    if (i > 0) expect(p.etapes[i - 1].fin <= et.debut, `${p.etapes[i - 1].id} puis ${et.id}`).toBe(true);
    if (i > 0) expect(Math.max(...p.etapes[i - 1].seances.map((x) => x.numero!)) < Math.min(...et.seances.map((x) => x.numero!)), `${p.etapes[i - 1].id} puis ${et.id}`).toBe(true);
  });
  // La première étape est celle du premier jour, et elle est en cours.
  expect(p.etapes[0]).toMatchObject({ debut: premierJour, statut: 'en-cours' });
  expect(p.etapes.slice(1).every((et) => et.statut === 'a-venir')).toBe(true);
  // Les phases se suivent.
  const [d, c, s] = p.phases;
  expect(d.fin < c.debut && c.fin < s.debut).toBe(true);
  // Une seule notion principale par séance ; les autres notions du jour sont secondaires.
  for (const seance of p.suite ?? []) {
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
        const nouveautes = (plan.suite ?? []).filter((s) => s.type === 'nouveaute');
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

  /** Fait les `jusqua` premières séances (une par jour de repère, sauf les jours sautés). */
  const suivre = (jusqua: number, sauter: (jour: string) => boolean = () => false) => {
    const e0 = entree({ concours: 'capes-ext-bac5-2027' });
    const tentatives: EntreeMoteur['tentatives'] = [];
    const statutsSeances: Record<string, 'terminee'> = {};
    let plan = calculerPlan(e0);
    const jours = [...new Set((plan.suite ?? []).map((s) => s.jour))].slice(0, jusqua);
    for (const jour of jours) {
      plan = calculerPlan({ ...e0, tentatives: [...tentatives], statutsSeances: { ...statutsSeances }, aujourdhui: jour });
      if (sauter(jour)) continue;
      const s = plan.prochaine!;
      // Les fiches ne laissent pas de tentative : le lecteur marque la séance terminée.
      statutsSeances[s.id] = 'terminee';
      for (const id of s.etapes.flatMap((x) => x.activites)) {
        const a = base.activites.get(id);
        if (!a) continue;
        tentatives.push({
          id: `t${tentatives.length}`, activiteId: id, notions: a.notions, geste: a.geste, jour, instant: `${jour}T10:00:${String(tentatives.length % 60).padStart(2, '0')}Z`,
          contexte: 'seance', seanceId: s.id, resultat: 'reussi', autonomie: 'seul', inedit: true, delaiJours: 1, confusions: []
        });
      }
    }
    plan = calculerPlan({ ...e0, tentatives: [...tentatives], statutsSeances: { ...statutsSeances }, aujourdhui: jours.at(-1)! });
    return { plan, dernier: jours.at(-1)! };
  };
  const etapesEnOrdre = (p: Plan) => {
    for (const et of p.etapes) expect(et.seances.length || et.statut === 'faite', et.id).toBeTruthy();
    const numeros = p.etapes.filter((et) => et.seances.length).map((et) => et.seances.map((x) => x.numero!));
    for (let i = 1; i < numeros.length; i++) expect(Math.max(...numeros[i - 1]) < Math.min(...numeros[i]), String(i)).toBe(true);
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
      for (const s of p.suite ?? []) if (s.phase !== 'decouvrir') n.set(s.domaine, (n.get(s.domaine) ?? 0) + 1);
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

describe('vrais contenus : les chemins', () => {
  const P5R = 'capes-ext-bac5-2027';
  const defs = base.chemins!.get(P5R)!;
  const bases = new Set(defs.bases);
  const rappels = new Set(defs.rappels);
  const planDe = (chemin: string, r: Partial<Reglages> = {}) => calculerPlan({ ...entree({ concours: P5R, ...r }), chemin });
  const activites = (p: Plan) => (p.suite ?? []).flatMap((s) => s.etapes.flatMap((x) => x.activites)).map((id) => base.activites.get(id)).filter((a) => a != null);

  it('propose cinq chemins en bac+5, un seul en bac+3', () => {
    expect(defs.chemins.map((c) => c.id)).toEqual(['general', 'ecrit-1', 'ecrit-2', 'oral-1', 'entretien']);
    expect(base.chemins!.get('capes-ext-bac3-2027')!.chemins.map((c) => c.id)).toEqual(['general']);
  });

  it('ne fait pas découvrir les bases du collège et du lycée, et ne met pas les épreuves au programme du jour', () => {
    for (const concours of [P5R, 'capes-ext-bac3-2027'] as const) {
      const p = calculerPlan(entree({ concours }));
      const notions = new Set(p.etapes.flatMap((e) => e.notions));
      for (const n of base.chemins!.get(concours)!.bases) expect(notions.has(n), `${concours} ${n}`).toBe(false);
    }
    const notions = new Set(planDe('general').etapes.flatMap((e) => e.notions));
    // La copie se consulte dans « Le concours » (et ferme l'écrit 1) ; l'entretien reste dans le chemin général.
    expect(notions.has('rediger-copie')).toBe(false);
    expect(planDe('general').etapes.some((e) => /attentes/i.test(e.titre))).toBe(false);
  });

  it('écrit 1 : des mathématiques seules, puis les sujets officiels en temps limité', () => {
    const p = planDe('ecrit-1');
    expect(p.etapes.filter((e) => e.domaine === 'didactique').map((e) => e.id)).toEqual(['copie-ecrit-1']);
    const types = new Set(activites(p).map((a) => a.type));
    for (const t of ['analyse-production', 'oral-lecon', 'entretien', 'oral-exercice']) expect(types.has(t as never), t).toBe(false);
    const sujets = (p.suite ?? []).filter((s) => s.annale);
    expect(sujets.length).toBeGreaterThan(2);
    expect(sujets.every((s) => s.phase === 'sujets' && s.titre.endsWith('en temps limité'))).toBe(true);
    const ids = new Set(sujets.map((s) => s.annale!));
    for (const id of ids) expect(base.annales?.get(id)?.epreuve, id).toBe('ecrit-disciplinaire');
    // Chaque question d'annale n'est donnée qu'une fois.
    const questions = sujets.flatMap((s) => s.etapes.flatMap((x) => x.activites)).filter((id) => base.activites.get(id)?.type === 'annale-question');
    expect(questions.length).toBeGreaterThan(0);
    expect(new Set(questions).size).toBe(questions.length);
  });

  it('chemins de mathématiques : se tester d’abord, la fiche si besoin, puis de vrais exercices', () => {
    for (const chemin of ['general', 'ecrit-1']) {
      const p = planDe(chemin);
      const nouveautes = (p.suite ?? []).filter((s) => s.type === 'nouveaute');
      expect(nouveautes.length).toBeGreaterThan(10);
      for (const s of nouveautes) {
        const iTest = s.etapes.findIndex((x) => x.type === 'test');
        const iFiche = s.etapes.findIndex((x) => x.type === 'nouveaute');
        expect(iTest, `${chemin} ${s.titre}`).toBeGreaterThanOrEqual(0);
        expect(iFiche, `${chemin} ${s.titre}`).toBeGreaterThan(iTest);
        expect(s.etapes[iFiche].siBesoin).toBe(true);
        const test = s.etapes[iTest].activites.map((id) => base.activites.get(id)!);
        expect(test.every((a) => a.type === 'qcm' || a.type === 'vrai-faux')).toBe(true);
      }
      // Presque chaque séance a un exercice à chercher (démonstration, calcul, contre-exemple…) de niveau 2 au moins.
      // (La didactique se travaille par des productions d'élèves et l'oral, à part.)
      const maths = nouveautes.filter((s) => base.notions.get(s.notionPrincipale)?.domaine !== 'didactique');
      const avecExo = maths.filter((s) =>
        s.etapes.some((x) => x.type === 'exercice' && x.activites.some((id) => {
          const a = base.activites.get(id);
          return a != null && TYPES_EXERCICES.includes(a.type) && a.difficulte >= 2;
        }))
      );
      expect(avecExo.length / maths.length, chemin).toBeGreaterThan(0.9);
    }
  });

  it('aucune notion du chemin n’est laissée de côté : séance, test ou fiche', () => {
    for (const chemin of ['general', 'ecrit-1']) {
      const p = planDe(chemin);
      const vues = new Set<string>();
      for (const s of p.suite ?? []) {
        for (const x of s.etapes) {
          for (const id of x.activites) {
            if (id.startsWith('notion:')) vues.add(id.slice(7));
            else if (base.activites.get(id)?.type !== 'flashcard') base.activites.get(id)?.notions.forEach((n) => vues.add(n));
          }
        }
      }
      const oubliees = p.etapes.flatMap((e) => e.notions).filter((n) => !vues.has(n));
      expect(oubliees, chemin).toEqual([]);
    }
  });

  it('le lycée utile au concours revient en rappel court, puis au niveau du concours', () => {
    const p = planDe('ecrit-1');
    const rappel = (p.suite ?? []).find((s) => s.type === 'nouveaute' && rappels.has(s.notionPrincipale))!;
    const et = rappel.etapes.find((x) => x.type === 'nouveaute')!;
    // Test d'abord : le rappel ne s'ouvre que pour une question manquée.
    expect(et.titre).toBe('Rappel si besoin');
    // Cinq minutes par fiche rappelée ; les notions nouvelles de la séance gardent leur fiche entière.
    const nouvelles = et.activites.filter((id) => !rappels.has(id.replace('notion:', ''))).length;
    expect(et.minutes).toBeLessThanOrEqual(5 * (et.activites.length - nouvelles) + 15 * nouvelles);
    const exos = rappel.etapes.filter((x) => x.type === 'exercice').flatMap((x) => x.activites).map((id) => base.activites.get(id)!);
    expect(exos.some((a) => a.difficulte >= 2)).toBe(true);
  });

  it('écrit 2 : les bases reviennent sous l’angle de leur enseignement, sans question d’écrit 1', () => {
    const p = planDe('ecrit-2');
    const notions = new Set(p.etapes.flatMap((e) => e.notions));
    expect([...bases].some((n) => notions.has(n))).toBe(true);
    const enseigner = (p.suite ?? []).filter((s) => s.etapes.some((x) => x.titre === 'Enseigner la notion'));
    expect(enseigner.length).toBeGreaterThan(0);
    expect(enseigner.every((s) => bases.has(s.notionPrincipale) || base.notions.get(s.notionPrincipale)!.domaine !== 'didactique')).toBe(true);
    const ecrit1 = activites(p).filter((a) => a.type === 'annale-question' && a.annale && base.annales?.get(a.annale)?.epreuve === 'ecrit-disciplinaire');
    expect(ecrit1.map((a) => a.id)).toEqual([]);
  });

  it('oral et entretien : pas de question d’annale d’écrit', () => {
    for (const c of ['oral-1', 'entretien']) expect(activites(planDe(c)).filter((a) => a.type === 'annale-question').map((a) => a.id), c).toEqual([]);
  });

  it('une étape validée au positionnement est passée et vaut dans tous les chemins', () => {
    const premiere = planDe('ecrit-1').etapes[0];
    const r = { positionnement: { etapesValidees: [premiere.id], le: '2026-12-07' } };
    const p = planDe('ecrit-1', r);
    expect(p.etapes[0]).toMatchObject({ id: premiere.id, statut: 'faite', seances: [] });
    expect(premiere.notions).not.toContain(p.prochaine!.notionPrincipale);
    const g = planDe('general', r);
    expect(g.etapes.find((e) => e.id === premiere.id)?.statut).toBe('faite');
  });

  it('calcule tous les chemins assez vite pour l’accueil', () => {
    const e = entree({ concours: P5R });
    apercuChemins(e);
    const t0 = performance.now();
    const a = apercuChemins(e);
    expect(performance.now() - t0).toBeLessThan(400);
    expect(a.map((x) => x.principal)).toEqual([true, false, false, false, false]);
    for (const x of a) expect(x.total, x.id).toBeGreaterThan(5);
  });
});
