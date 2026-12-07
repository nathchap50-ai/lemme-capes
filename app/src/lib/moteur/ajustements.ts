/**
 * Ajustements demandés par le candidat sur la séance du jour (docs/03 § 3.1) et suggestions
 * « Un peu plus de temps ? ». Rien n'est stocké ici : la séance renvoyée remplace celle du plan
 * pour la journée ; une semaine allégée, elle, se règle dans `reglages.semainesAllegees`.
 */
import { LIBELLES_DOMAINES, type Activite, type AlternativeTheme, type Ajustement, type Domaine, type EtapeSeance, type Jour, type Plan, type SeancePrevue, type SuggestionLibre } from '$lib/types';
import type { EntreeMoteur } from './contrat';
import { arrondi5, minutesDuJour } from './calendrier';
import { preparerContexte, type Contexte } from './contexte';
import { seanceFaite } from './historique';
import { comparerDus, estNotion, idNotion, PART_REVISIONS } from './memoire';
import { raisons } from './raisons';
import { composerSeance, type Commande, type Ressources } from './seance';

/** Notions déjà rencontrées (tentative ou mémoire). */
function notionsVues(ctx: Contexte): Set<string> {
  const s = new Set<string>();
  for (const n of ctx.h.parNotion.keys()) s.add(n);
  for (const id of Object.keys(ctx.e.memoire)) if (estNotion(id)) s.add(idNotion(id));
  return s;
}

/** Révisions et erreurs dues ce jour-là. */
function ressourcesDuJour(ctx: Contexte, jour: Jour): Ressources {
  const dus = Object.values(ctx.e.memoire)
    .filter((m) => m.echeance <= jour)
    .sort(comparerDus);
  return {
    cartes: dus.filter((m) => ctx.e.base.activites.get(m.id)?.type === 'flashcard'),
    notionsDues: dus.filter((m) => estNotion(m.id) && ctx.e.base.notions.has(idNotion(m.id))),
    erreurs: ctx.e.erreurs.filter((x) => x.statut === 'active' && x.aRetenter && (x.retenterLe ?? x.creeLe) <= jour),
    geste: false,
    utilisees: new Set(),
    introduites: notionsVues(ctx)
  };
}

function dureeActivite(ctx: Contexte, id: string, etape: EtapeSeance): number {
  if (id.startsWith('notion:')) return etape.minutes / Math.max(1, etape.activites.filter((x) => x.startsWith('notion:')).length);
  return ctx.e.base.activites.get(id)?.dureeMinutes ?? 5;
}

/**
 * Raccourcir : on garde l'essentiel dans cet ordre — le cœur de la séance (nouveauté, bilan ou
 * premier exercice de la notion), les révisions dues (≤ 40 % du temps), les erreurs à retenter,
 * puis le reste. Ce qui ne tient pas est rendu dans `reporte`.
 */
function raccourcir(ctx: Contexte, seance: SeancePrevue, minutes: number): SeancePrevue {
  const cible = Math.max(5, Math.min(minutes, seance.minutes));
  const iCoeur = seance.etapes.findIndex((x) => x.type === 'nouveaute' || x.type === 'bilan' || x.type === 'exercice');
  const priorite = (x: EtapeSeance, i: number) =>
    i === iCoeur ? 0 : x.type === 'rappel' || x.type === 'revision' ? 1 : x.type === 'reprise' ? 2 : 3;
  const ordre = seance.etapes.map((x, i) => ({ x, i })).sort((a, b) => priorite(a.x, a.i) - priorite(b.x, b.i) || a.i - b.i);
  let reste = cible;
  const gardees = new Map<number, EtapeSeance>();
  const reporte: EtapeSeance[] = [];
  for (const { x, i } of ordre) {
    const plafond = x.type === 'rappel' || x.type === 'revision' ? Math.max(5, Math.round(cible * PART_REVISIONS)) : reste;
    let budget = Math.min(reste, plafond);
    const pris: string[] = [];
    const laisses: string[] = [];
    let total = 0;
    for (const id of x.activites) {
      const d = dureeActivite(ctx, id, x);
      if (total + d <= budget + 1e-9 || (pris.length === 0 && id.startsWith('notion:') && budget >= 5)) {
        pris.push(id);
        total += Math.min(d, budget - total);
      } else laisses.push(id);
    }
    if (pris.length) {
      const m = x.type === 'rappel' ? Math.min(budget, Math.max(5, Math.ceil(total / 5) * 5)) : Math.min(budget, Math.ceil(total));
      gardees.set(i, { ...x, minutes: m, activites: pris, detail: pris.length === x.activites.length ? x.detail : detailReduit(x, pris.length) });
      reste -= m;
      budget = 0;
    }
    if (laisses.length) reporte.push({ ...x, activites: laisses, minutes: Math.ceil(laisses.reduce((s, id) => s + dureeActivite(ctx, id, x), 0)), detail: detailReduit(x, laisses.length) });
  }
  const etapes = [...gardees.entries()].sort((a, b) => a[0] - b[0]).map(([, x]) => x);
  return {
    ...seance,
    etapes,
    minutes: etapes.reduce((s, x) => s + x.minutes, 0),
    raison: raisons.raccourcie(cible),
    ...(reporte.length ? { reporte } : {})
  };
}

function detailReduit(x: EtapeSeance, n: number): string {
  if (x.type === 'rappel') return `${n} carte${n > 1 ? 's' : ''}`;
  if (n === 1 && x.activites.length === 1) return x.detail;
  return `${n} activité${n > 1 ? 's' : ''}`;
}

/** Applique un ajustement à la séance du jour (sans toucher au plan stocké). */
export function ajusterSeance(e: EntreeMoteur, seance: SeancePrevue, aj: Ajustement): SeancePrevue {
  const ctx = preparerContexte(seance.chemin ? { ...e, chemin: seance.chemin } : e, seance.jour);
  if (!ctx) return seance;
  if (aj.type === 'raccourcir') return raccourcir(ctx, seance, aj.minutes);

  const budgetJour = seance.budget ?? (minutesDuJour(e.reglages, seance.jour) || seance.minutes);
  const vues = notionsVues(ctx);
  const ressources = ressourcesDuJour(ctx, seance.jour);
  const etapeDe = (n: string) => ctx.etapeDe.get(n) ?? Math.max(0, ctx.etapes.findIndex((et) => et.id === seance.etapeId));

  if (aj.type === 'changer-theme') {
    const n = ctx.notion(aj.notion);
    if (!n || aj.notion === seance.notionPrincipale) return seance;
    const cmd: Commande = {
      jour: seance.jour,
      type: vues.has(n.id) ? 'revision' : 'nouveaute',
      phase: seance.phase ?? 'decouvrir',
      etape: etapeDe(n.id),
      notion: n.id,
      secondaires: [],
      budget: budgetJour,
      capRevisions: Math.round(budgetJour * PART_REVISIONS),
      raison: raisons.themeChoisi(),
      rotation: 0
    };
    const s = composerSeance(ctx, cmd, { ...ressources, introduites: new Set([...vues, n.id]) }).seance;
    return { ...s, ...identite(seance) };
  }

  // Alléger : moins de temps, et les révisions passent avant les nouveautés.
  const facteur = Math.max(0, Math.min(1, aj.facteur));
  const budget = Math.max(10, arrondi5(budgetJour * facteur));
  let notion = seance.notionPrincipale;
  if (!vues.has(notion)) {
    const candidates = ctx.ordre.filter((x) => vues.has(x));
    if (candidates.length) notion = [...candidates].sort((a, b) => ctx.faiblesse(b) - ctx.faiblesse(a) || ctx.rang.get(a)! - ctx.rang.get(b)!)[0];
  }
  const nouveaute = !vues.has(notion);
  const cmd: Commande = {
    jour: seance.jour,
    type: nouveaute ? 'nouveaute' : 'revision',
    phase: seance.phase ?? 'decouvrir',
    etape: etapeDe(notion),
    notion,
    secondaires: [],
    budget,
    capRevisions: nouveaute ? Math.round(budget * PART_REVISIONS) : Math.max(0, budget - 5),
    raison: raisons.allegee(),
    rotation: 0
  };
  const s = composerSeance(ctx, cmd, ressources).seance;
  return { ...s, ...identite(seance) };
}

/** Ce qu'une séance ajustée garde de la séance prévue : son id, son numéro, son chemin, son statut. */
function identite(s: SeancePrevue): Pick<SeancePrevue, 'id' | 'statut'> & Partial<Pick<SeancePrevue, 'numero' | 'chemin'>> {
  return { id: s.id, statut: s.statut, ...(s.numero != null ? { numero: s.numero } : {}), ...(s.chemin ? { chemin: s.chemin } : {}) };
}

/**
 * « Changer de thème » : deux ou trois notions compatibles avec le planning —
 * la prochaine notion dont les prérequis sont vus, la notion vue la plus fragile,
 * et une notion dont la révision arrive (ou la moins récemment vue).
 */
export function alternativesTheme(e: EntreeMoteur, plan: Plan, seance: SeancePrevue): AlternativeTheme[] {
  const ctx = preparerContexte(seance.chemin ? { ...e, chemin: seance.chemin } : e, seance.jour);
  if (!ctx) return [];
  const vues = notionsVues(ctx);
  const exclues = new Set([seance.notionPrincipale, ...(seance.notionsSecondaires ?? [])]);
  const res: AlternativeTheme[] = [];
  const ajouter = (notion: string | undefined, raison: string) => {
    if (!notion || exclues.has(notion) || res.some((r) => r.notion === notion)) return;
    const n = ctx.notion(notion);
    if (n) res.push({ notion, titre: n.titre, raison });
  };

  const prete = ctx.ordre.find((id) => !vues.has(id) && !exclues.has(id) && !(plan.survol?.notions ?? []).includes(id) && (ctx.notion(id)?.prerequis ?? []).every((p) => vues.has(p) || !ctx.rang.has(p)));
  ajouter(prete, 'Prochaine notion du parcours : ses prérequis sont vus.');

  const vuesOrdonnees = ctx.ordre.filter((id) => vues.has(id) && !exclues.has(id));
  const fragile = [...vuesOrdonnees].sort((a, b) => ctx.faiblesse(b) - ctx.faiblesse(a) || ctx.rang.get(a)! - ctx.rang.get(b)!)[0];
  if (fragile && ctx.faiblesse(fragile) >= 0.4) ajouter(fragile, 'Parmi tes notions les moins solides.');

  const derniere = (id: string) => ctx.h.parNotion.get(id)?.at(-1)?.jour ?? e.memoire[`notion:${id}`]?.derniereRevision ?? '';
  const echeance = (id: string) => e.memoire[`notion:${id}`]?.echeance ?? '9999-12-31';
  const aRevoir = [...vuesOrdonnees].filter((id) => !res.some((r) => r.notion === id)).sort((a, b) => echeance(a).localeCompare(echeance(b)) || derniere(a).localeCompare(derniere(b)))[0];
  if (aRevoir) {
    const d = derniere(aRevoir);
    const ilYa = d ? ctx.num(seance.jour) - ctx.num(d) : 0;
    ajouter(aRevoir, ilYa > 0 ? `Vue il y a ${ilYa} jour${ilYa > 1 ? 's' : ''} : une révision tombe bien.` : 'Une révision tombe bien.');
  }
  // Compléter avec la suite du parcours si besoin.
  for (const id of ctx.ordre) {
    if (res.length >= 3) break;
    if (!vues.has(id)) ajouter(id, 'Plus loin dans le parcours.');
  }
  return res.slice(0, 3);
}

/** Domaine le plus faible parmi les notions vues : plus d'échecs, puis plus de poids aux écrits. */
function domaineFaible(ctx: Contexte, vues: Set<string>): Domaine | undefined {
  const domaines = [...new Set(ctx.ordre.filter((n) => vues.has(n)).map((n) => ctx.notion(n)!.domaine))];
  return domaines.sort((a, b) => ctx.faiblesseDomaine(b) - ctx.faiblesseDomaine(a) || ctx.poids(b) - ctx.poids(a) || a.localeCompare(b))[0];
}

/**
 * Suggestions pour aller plus loin (bloc « Un peu plus de temps ? »), trois au plus :
 * cartes arrivées à échéance au-delà de la séance, QCM sur un domaine faible, question en suspens
 * (dernière tentative en partie réussie), puis erreur à retenter.
 */
export function suggestionsLibres(e: EntreeMoteur): SuggestionLibre[] {
  const ctx = preparerContexte(e);
  if (!ctx) return [];
  const jour = e.aujourdhui;
  const res: SuggestionLibre[] = [];
  const faite = seanceFaite(ctx.h, jour);
  const budget = faite ? 0 : minutesDuJour(e.reglages, jour);
  const tenteAujourdhui = new Set((ctx.h.parJour.get(jour) ?? []).map((t) => t.activiteId));

  // Cartes dues qui ne tiennent pas dans la séance du jour.
  const cartes = Object.values(e.memoire)
    .filter((m) => m.echeance <= jour && e.base.activites.get(m.id)?.type === 'flashcard')
    .sort(comparerDus)
    .map((m) => e.base.activites.get(m.id)!);
  let place = budget * PART_REVISIONS;
  const enTrop: Activite[] = [];
  for (const a of cartes) {
    if (place >= a.dureeMinutes) place -= a.dureeMinutes;
    else {
      place = 0;
      enTrop.push(a);
    }
  }
  if (enTrop.length) {
    res.push({
      type: 'cartes',
      titre: 'Cartes à revoir',
      detail: `${enTrop.length} carte${enTrop.length > 1 ? 's' : ''} arrivée${enTrop.length > 1 ? 's' : ''} à échéance`,
      minutes: Math.max(5, Math.ceil(enTrop.reduce((s, a) => s + a.dureeMinutes, 0))),
      cible: 'cartes-dues'
    });
  }

  // QCM sur le domaine le plus faible.
  const vues = notionsVues(ctx);
  const domaine = domaineFaible(ctx, vues);
  if (domaine) {
    const qcms = ctx.ordre
      .filter((n) => vues.has(n) && ctx.notion(n)!.domaine === domaine)
      .flatMap((n) => ctx.exercices(n))
      .filter((a) => a.type === 'qcm' && !tenteAujourdhui.has(a.id));
    const derniere = (a: Activite) => ctx.h.parActivite.get(a.id)?.at(-1)?.jour ?? '';
    const qcm = [...new Map(qcms.map((a) => [a.id, a])).values()].sort((a, b) => derniere(a).localeCompare(derniere(b)) || a.id.localeCompare(b.id))[0];
    if (qcm) res.push({ type: 'qcm', titre: 'Un QCM rapide', detail: `Domaine à consolider : ${LIBELLES_DOMAINES[domaine]}`, minutes: Math.max(1, Math.ceil(qcm.dureeMinutes)), cible: qcm.id });
  }

  // Question en suspens : dernière tentative partielle, jamais réussie depuis.
  const suspens = [...ctx.h.parActivite.entries()]
    .filter(([id, ts]) => ts.at(-1)!.resultat === 'partiel' && !tenteAujourdhui.has(id) && e.base.activites.get(id)?.type !== 'flashcard')
    .map(([id, ts]) => ({ a: e.base.activites.get(id), jour: ts.at(-1)!.jour }))
    .filter((x): x is { a: Activite; jour: Jour } => !!x.a)
    .sort((x, y) => Number(y.a.type === 'annale-question') - Number(x.a.type === 'annale-question') || y.jour.localeCompare(x.jour) || x.a.id.localeCompare(y.a.id))[0];
  if (suspens) {
    const titre = suspens.a.type === 'qcm' ? `QCM — ${ctx.notion(suspens.a.notions[0])?.titre ?? ''}` : suspens.a.type === 'flashcard' ? '' : suspens.a.titre;
    res.push({ type: 'suspens', titre: 'Reprendre une question en suspens', detail: titre, minutes: Math.max(1, Math.ceil(suspens.a.dureeMinutes)), cible: suspens.a.id });
  }

  // Erreur à retenter, au-delà de celles prévues dans la séance.
  const erreurs = e.erreurs
    .filter((x) => x.statut === 'active' && (x.retenterLe ?? x.creeLe) <= jour && !tenteAujourdhui.has(x.aRetenter ?? x.activiteId))
    .sort((a, b) => (a.retenterLe ?? a.creeLe).localeCompare(b.retenterLe ?? b.creeLe) || a.id.localeCompare(b.id));
  const erreur = faite ? erreurs[0] : erreurs[2];
  if (erreur) {
    const n = ctx.notion(erreur.notions[0] ?? '');
    const a = e.base.activites.get(erreur.aRetenter ?? erreur.activiteId);
    res.push({ type: 'erreur', titre: 'Retenter une erreur', detail: n ? n.titre : erreur.explication, minutes: Math.max(5, Math.ceil(a?.dureeMinutes ?? 10)), cible: erreur.id });
  }
  return res.slice(0, 3);
}

