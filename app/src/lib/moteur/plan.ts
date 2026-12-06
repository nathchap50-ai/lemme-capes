/**
 * Planification (docs/04 § 4.2 et § 4.6) : phases, étapes du chemin et séance de chaque jour.
 *
 * Le plan est recalculé à chaque changement d'état, à partir de l'historique seul :
 * 1. le passé est rejoué jour par jour : ce qui était prévu, ce qui a été fait ou manqué ;
 *    une séance manquée repasse simplement dans la file ;
 * 2. à partir du premier jour à faire, on prévoit la suite (Découvrir, puis Croiser et Sujets),
 *    en supposant chaque séance faite comme prévu, avec la projection des révisions espacées.
 * Tant que le candidat suit le plan, le calcul donne la même chose d'un jour à l'autre.
 */
import type { Domaine, EtapePlanifiee, EtatMemoire, ErreurCarnet, IdPhase, Jour, Phase, Plan, PointChemin, SeancePrevue, Tentative } from '$lib/types';
import { lundiDe } from '$lib/outils/dates';
import type { EntreeMoteur } from './contrat';
import { arrondi5, decouperPhases, dernierJourPlanifie, joursDeSeance, minutesDuJour, TITRES_PHASES, type DecoupagePhases } from './calendrier';
import { ecart, GESTES_ECRITS_ORAUX, preparerContexte, type Contexte } from './contexte';
import { besoinMinimal, creneauxIdeaux, nouveautesMaxParSeance, planifierDecouvrir, type Creneau, type EtatDecouvrir, type Groupe } from './decouvrir';
import { seanceCommencee, seanceFaite } from './historique';
import { comparerDus, estNotion, idNotion, MINUTES_REVISION_NOTION, PART_REVISIONS, retentionSelonCharge, type OptionsRevision } from './memoire';
import { rappelChoix } from './perimetre';
import { raisons } from './raisons';
import { detecterRemediation, detecterRetour, PLAFOND_RATTRAPAGE, type Retour } from './reorganisation';
import { composerSeance, RESSOURCES_VIDES, type Commande, type Remediation, type Ressources } from './seance';

export { MARGE_AVANT_ECRITS, dernierJourPlanifie, estJourTravaille, estJourDeSeance, minutesDuJour } from './calendrier';
export { profilActif, parcoursActif } from './perimetre';

/** Ce qui ne dépend que des réglages et du périmètre : jours, phases idéales, créneaux de Découvrir. */
export interface Cadre {
  ctx: Contexte;
  jours: Jour[];
  index: Map<Jour, number>;
  fin: Jour;
  decoupe: DecoupagePhases;
  croiserMin: number;
  creneaux: Creneau[];
  /** Poids d'une notion de chaque étape (domaine × faiblesse), pour le survol. */
  poidsParNotion: number[];
  parSeanceMax: number;
  importance: (notion: string) => number;
}

/** Au-delà de quelques notions, on donne le nombre plutôt que la liste (l'écran peut la déplier). */
export function messageSurvol(titres: string[]): string {
  const n = titres.length;
  const quoi = n > 1 ? `${n} notions seront vues` : 'une notion sera vue';
  const liste = n <= 8 ? ` : ${titres.join(', ')}` : '';
  return (
    `Le temps restant ne suffit pas pour tout voir en détail. Chaque étape garde au moins une séance, mais ${quoi} en survol, ` +
    `sans séance dédiée (fiche et cartes en entraînement libre)${liste}. Restent en séance d'abord les notions dont d'autres dépendent ` +
    `et celles qui pèsent le plus aux écrits. Plus de temps par jour, ou des jours de travail en plus, réduit cette liste.`
  );
}

export function preparerCadre(e: EntreeMoteur, jourReference: Jour = e.aujourdhui): Cadre | undefined {
  const ctx = preparerContexte(e, jourReference);
  if (!ctx || ctx.etapes.length === 0) return undefined;
  const fin = dernierJourPlanifie(ctx.profil);
  const jours = joursDeSeance(e.reglages, e.reglages.dateDebut, fin);
  const decoupe = decouperPhases(jours.length, besoinMinimal(ctx.etapes, nouveautesMaxParSeance(e.reglages.minutesParJour)), ctx.etapes.filter((et) => et.notions.length > 0).length);
  const poidsParNotion = ctx.etapes.map((et) => ctx.poids(et.domaine) * (1 + ctx.faiblesseDomaine(et.domaine)));
  const poidsEtapes = ctx.etapes.map((et, i) => et.notions.length * poidsParNotion[i]);
  return {
    ctx,
    jours,
    index: new Map(jours.map((j, i) => [j, i])),
    fin,
    decoupe,
    croiserMin: jours.length - decoupe.decouvrirMax - decoupe.sujetsMin,
    creneaux: creneauxIdeaux(ctx.etapes, decoupe.decouvrir, poidsEtapes),
    poidsParNotion,
    parSeanceMax: nouveautesMaxParSeance(e.reglages.minutesParJour),
    importance: (n) => {
      const notion = ctx.notion(n);
      return (notion ? ctx.poids(notion.domaine) : 1) + (ctx.prerequisUtiles.has(n) ? 10 : 0);
    }
  };
}

/** Premier jour de « Sujets » une fois Découvrir terminée au jour d'index `finDecouvrir`. */
function debutSujets(c: Cadre, finDecouvrir: number): number {
  const n = c.jours.length;
  const ideal = n - c.decoupe.sujets;
  const d = c.decoupe;
  const prevu = Math.min(n - d.sujetsMin, Math.max(ideal, finDecouvrir + 1 + c.croiserMin));
  // Découvrir allongée pour garder un jour par étape : Croiser cède jusqu'à son plancher,
  // puis Sujets jusqu'au sien ; Sujets ne commence jamais avant la fin de Découvrir.
  return Math.max(finDecouvrir + 1, prevu, Math.min(n - d.sujetsPlancher, finDecouvrir + 1 + d.croiserPlancher));
}

interface Etat {
  dec: EtatDecouvrir;
  /** Dernier jour où la notion a été travaillée avec succès (tentatives, activités prévues). */
  derniereVue: Map<string, Jour>;
  /** Dernier jour où la notion a été la notion principale d'une séance : règle les rotations. */
  dernierPrincipal: Map<string, Jour>;
  vuesSujets: Set<string>;
  domaineVeille?: Domaine;
  /** Séances de Croiser et Sujets déjà attribuées à chaque domaine : règle la répartition entre domaines. */
  parDomaine: Map<Domaine, number>;
  /** Index du dernier jour de Découvrir (passé ou prévu), -1 si aucun. */
  finDecouvrir: number;
  semainesGeste: Set<Jour>;
  rangs: Record<IdPhase, number>;
  utilisees: Set<string>;
}

function etatInitial(c: Cadre): Etat {
  return {
    dec: { introduites: new Set(), bilans: new Set(), revisions: c.ctx.etapes.map(() => 0) },
    derniereVue: new Map(),
    dernierPrincipal: new Map(),
    vuesSujets: new Set(),
    parDomaine: new Map(),
    finDecouvrir: -1,
    semainesGeste: new Set(),
    rangs: { decouvrir: 0, croiser: 0, sujets: 0 },
    utilisees: new Set()
  };
}

/** Intègre les tentatives d'un jour à l'état. */
function absorber(c: Cadre, etat: Etat, jour: Jour, garder: (t: Tentative) => boolean = () => true) {
  const ts = c.ctx.h.parJour.get(jour)?.filter(garder);
  if (!ts?.length) return;
  const enSujets = (c.index.get(jour) ?? -1) >= debutSujets(c, etat.finDecouvrir) && etat.finDecouvrir >= 0;
  for (const t of ts) {
    // Un échec hors séance (diagnostic, entraînement) ne vaut pas introduction de la notion.
    const introduit = t.resultat !== 'echoue' || t.contexte === 'seance' || !!t.seanceId;
    for (const n of t.notions) {
      if (!c.ctx.rang.has(n)) continue;
      if (introduit) etat.dec.introduites.add(n);
      // Un échec ne compte pas comme une consolidation : l'espacement part de la dernière réussite.
      if (t.resultat !== 'echoue') etat.derniereVue.set(n, jour);
      if (enSujets) etat.vuesSujets.add(n);
    }
    if (GESTES_ECRITS_ORAUX.includes(t.geste)) etat.semainesGeste.add(lundiDe(jour));
  }
}

const horsSeance = (t: Tentative) => t.contexte !== 'seance' && !t.seanceId;

function vueIlYa(c: Cadre, etat: Etat, notion: string, jour: Jour): number | undefined {
  const v = etat.derniereVue.get(notion);
  return v ? ecart(c.ctx, v, jour) : undefined;
}

/** Notion d'une étape à réviser : la moins récemment vue parmi celles déjà introduites. */
function notionARevoir(c: Cadre, etat: Etat, etape: number): string {
  const notions = c.ctx.etapes[etape].notions;
  const vues = notions.filter((n) => etat.dec.introduites.has(n));
  const pool = vues.length ? vues : notions;
  return [...pool].sort((a, b) => rotation(etat, a).localeCompare(rotation(etat, b)) || c.ctx.rang.get(a)! - c.ctx.rang.get(b)!)[0];
}

/** Repère de rotation : dernier jour comme notion principale, sinon dernier jour travaillée. */
function rotation(etat: Etat, notion: string): Jour {
  return etat.dernierPrincipal.get(notion) ?? etat.derniereVue.get(notion) ?? '';
}

/** Notion principale d'un bilan : la plus fragile de l'étape. */
function notionDuBilan(c: Cadre, etat: Etat, etape: number): string {
  const notions = c.ctx.etapes[etape].notions;
  const vues = notions.filter((n) => etat.dec.introduites.has(n));
  const pool = vues.length ? vues : notions;
  return [...pool].sort((a, b) => c.ctx.faiblesse(b) - c.ctx.faiblesse(a) || c.ctx.rang.get(a)! - c.ctx.rang.get(b)!)[0];
}

/**
 * Croiser et Sujets : d'abord le domaine, puis la notion.
 * - Domaine : chacun reçoit une part des séances proportionnelle à poids × (1 + faiblesse du domaine)
 *   × nombre de notions vues ; le jour revient au domaine le plus en retard sur sa part (pas deux jours
 *   de suite le même, s'il y a le choix). Ainsi tous les domaines reviennent, l'analyse plus souvent.
 * - Notion, dans ce domaine : (1 + faiblesse mesurée) × temps écoulé depuis la dernière fois qu'elle a
 *   été au centre d'une séance ; en Sujets, les notions pas encore revues dans la phase passent devant.
 */
function choisirNotion(c: Cadre, etat: Etat, jour: Jour, phase: IdPhase, exclure?: string): string {
  const { ctx } = c;
  const vues = ctx.ordre.filter((n) => etat.dec.introduites.has(n) && n !== exclure);
  const pool = vues.length ? vues : ctx.ordre.filter((n) => n !== exclure);
  if (!pool.length) return ctx.ordre[0];

  const notionsPar = new Map<Domaine, string[]>();
  for (const n of pool) {
    const d = ctx.notion(n)!.domaine;
    if (!notionsPar.has(d)) notionsPar.set(d, []);
    notionsPar.get(d)!.push(n);
  }
  const parts = new Map([...notionsPar].map(([d, ns]) => [d, ctx.poids(d) * (1 + ctx.faiblesseDomaine(d)) * ns.length]));
  const somme = [...parts.values()].reduce((a, b) => a + b, 0) || 1;
  const faites = [...notionsPar.keys()].reduce((t, d) => t + (etat.parDomaine.get(d) ?? 0), 0);
  let domaine: Domaine | undefined;
  let retard = -Infinity;
  for (const [d, part] of parts) {
    let r = (part / somme) * (faites + 1) - (etat.parDomaine.get(d) ?? 0);
    if (d === etat.domaineVeille && parts.size > 1) r -= 1;
    if (r > retard + 1e-9 || (Math.abs(r - retard) <= 1e-9 && part > (parts.get(domaine!) ?? 0))) {
      retard = r;
      domaine = d;
    }
  }

  const candidates = notionsPar.get(domaine!)!;
  let meilleure = candidates[0];
  let score = -Infinity;
  for (const n of candidates) {
    const v = rotation(etat, n);
    const gap = v ? Math.max(0, ecart(ctx, v, jour)) : 30;
    let s = (1 + ctx.faiblesse(n)) * (gap / (gap + 7));
    if (phase === 'sujets' && !etat.vuesSujets.has(n)) s *= 3;
    if (s > score) {
      score = s;
      meilleure = n;
    }
  }
  return meilleure;
}

type Special = { type: 'reprise'; retour: Retour } | { type: 'prerequis'; remediation: Remediation };

/** Construit la commande du jour (sans la raison finale, complétée après composition). */
function commandePour(
  c: Cadre,
  etat: Etat,
  jour: Jour,
  budget: number,
  groupe: Groupe | undefined,
  special: Special | undefined,
  decouvrirEnCours = false
): Commande {
  const i = c.index.get(jour) ?? 0;
  const base = { jour, budget, capRevisions: Math.round(budget * PART_REVISIONS), secondaires: [] as string[] };
  const etapeCourante = () => {
    const g = groupe ?? undefined;
    if (g) return g.etape;
    const restante = c.ctx.etapes.findIndex((_, k) => !etat.dec.bilans.has(k));
    return restante >= 0 ? restante : c.ctx.etapes.length - 1;
  };
  if (special?.type === 'reprise') {
    const vues = c.ctx.ordre.filter((n) => etat.dec.introduites.has(n));
    const notion = [...(vues.length ? vues : c.ctx.ordre)].sort((a, b) => rotation(etat, a).localeCompare(rotation(etat, b)) || c.ctx.rang.get(a)! - c.ctx.rang.get(b)!)[0];
    const phase: IdPhase = decouvrirEnCours ? 'decouvrir' : phaseApres(c, etat, i);
    return { ...base, type: 'reprise', phase, etape: etapeCourante(), notion, raison: raisons.reprise(special.retour.absenceJours), rotation: 0 };
  }
  if (special?.type === 'prerequis') {
    const p = special.remediation.prerequis!;
    return {
      ...base,
      type: 'revision',
      phase: decouvrirEnCours ? 'decouvrir' : phaseApres(c, etat, i),
      etape: c.ctx.etapeDe.get(p) ?? etapeCourante(),
      notion: p,
      raison: raisons.prerequis(special.remediation.jourEchec, jour),
      remediation: special.remediation,
      rotation: 0
    };
  }
  if (groupe) {
    const et = c.ctx.etapes[groupe.etape];
    if (groupe.type === 'nouveaute') {
      const [notion, ...secondaires] = groupe.notions;
      return { ...base, type: 'nouveaute', phase: 'decouvrir', etape: groupe.etape, notion, secondaires, raison: raisons.nouveaute(et.titre, secondaires.length), rotation: 0 };
    }
    if (groupe.type === 'bilan') {
      return { ...base, type: 'bilan', phase: 'decouvrir', etape: groupe.etape, notion: notionDuBilan(c, etat, groupe.etape), raison: raisons.bilan(et.titre), rotation: 0 };
    }
    const notion = notionARevoir(c, etat, groupe.etape);
    return { ...base, type: 'revision', phase: 'decouvrir', etape: groupe.etape, notion, raison: raisons.revision(vueIlYa(c, etat, notion, jour), et.titre), rotation: 0 };
  }
  const phase = phaseApres(c, etat, i);
  const notion = choisirNotion(c, etat, jour, phase);
  const vue = vueIlYa(c, etat, notion, jour);
  return {
    ...base,
    type: 'revision',
    phase,
    etape: c.ctx.etapeDe.get(notion) ?? 0,
    notion,
    raison: phase === 'sujets' ? raisons.sujets(true, vue) : raisons.croiser(vue),
    rotation: etat.rangs[phase]
  };
}

function phaseApres(c: Cadre, etat: Etat, i: number): IdPhase {
  return i >= debutSujets(c, etat.finDecouvrir) ? 'sujets' : 'croiser';
}

/** Applique à l'état une séance faite (ou supposée faite) selon la commande. */
function appliquer(c: Cadre, etat: Etat, cmd: Commande, groupe: Groupe | undefined, activites: string[], geste: boolean) {
  const i = c.index.get(cmd.jour) ?? 0;
  if (groupe && cmd.type !== 'reprise' && !cmd.remediation) {
    if (groupe.type === 'nouveaute') for (const n of groupe.notions) etat.dec.introduites.add(n);
    else if (groupe.type === 'revision') etat.dec.revisions[groupe.etape]++;
    else etat.dec.bilans.add(groupe.etape);
  }
  if (cmd.phase === 'decouvrir') etat.finDecouvrir = Math.max(etat.finDecouvrir, i);
  else {
    etat.rangs[cmd.phase]++;
    const d = c.ctx.notion(cmd.notion)?.domaine;
    if (d) etat.parDomaine.set(d, (etat.parDomaine.get(d) ?? 0) + 1);
  }
  for (const n of [cmd.notion, ...cmd.secondaires]) {
    etat.derniereVue.set(n, cmd.jour);
    etat.dernierPrincipal.set(n, cmd.jour);
    if (cmd.phase === 'sujets') etat.vuesSujets.add(n);
  }
  etat.domaineVeille = c.ctx.notion(cmd.notion)?.domaine;
  if (geste) etat.semainesGeste.add(lundiDe(cmd.jour));
  for (const id of activites) {
    etat.utilisees.add(id);
    // Comme une tentative : chaque notion travaillée compte comme vue ce jour-là.
    for (const n of c.ctx.e.base.activites.get(id)?.notions ?? []) if (c.ctx.rang.has(n)) etat.derniereVue.set(n, cmd.jour);
  }
}

/** File de révisions projetée : chaque élément revient au premier jour de séance où il tient. */
class FileRevisions {
  private i = 0;
  attente: EtatMemoire[] = [];
  constructor(private elements: EtatMemoire[]) {}
  jusqua(jour: Jour): EtatMemoire[] {
    while (this.i < this.elements.length && this.elements[this.i].echeance <= jour) this.attente.push(this.elements[this.i++]);
    return this.attente;
  }
  retirer(ids: Set<string>) {
    if (ids.size) this.attente = this.attente.filter((m) => !ids.has(m.id));
  }
}

/** Coût estimé (minutes) de la révision d'un élément de mémoire. */
function cout(c: Cadre, m: EtatMemoire): number {
  if (estNotion(m.id)) return MINUTES_REVISION_NOTION;
  return c.ctx.e.base.activites.get(m.id)?.dureeMinutes ?? 0.5;
}

/** Éléments de mémoire projetables : cartes connues et notions du périmètre, échéance avant la fin. */
function elementsProjetables(c: Cadre, fin: Jour, filtre?: (m: EtatMemoire) => boolean): { cartes: EtatMemoire[]; notions: EtatMemoire[] } {
  const cartes: EtatMemoire[] = [];
  const notions: EtatMemoire[] = [];
  for (const m of Object.values(c.ctx.e.memoire)) {
    if (m.echeance > fin && !filtre?.(m)) continue;
    if (estNotion(m.id)) {
      if (c.ctx.rang.has(idNotion(m.id))) notions.push(m);
    } else if (c.ctx.e.base.activites.get(m.id)?.type === 'flashcard') cartes.push(m);
  }
  return { cartes: cartes.sort(comparerDus), notions: notions.sort(comparerDus) };
}

/** Rétention visée : charge de révision des 14 prochains jours comparée au temps réservé. */
function retentionDuCadre(c: Cadre, depuis: Jour): number {
  const i0 = c.jours.findIndex((j) => j >= depuis);
  if (i0 < 0) return retentionSelonCharge(0, 0);
  const fenetre = c.jours.slice(i0).filter((j) => ecart(c.ctx, depuis, j) < 14);
  if (!fenetre.length) return retentionSelonCharge(0, 0);
  const limite = fenetre.at(-1)!;
  const capacite = fenetre.reduce((s, j) => s + minutesDuJour(c.ctx.e.reglages, j) * PART_REVISIONS, 0);
  let charge = 0;
  for (const m of Object.values(c.ctx.e.memoire)) if (m.echeance <= limite) charge += cout(c, m);
  return retentionSelonCharge(charge, capacite);
}

/** Options à passer à `reviser` : rétention selon la charge, troncature avant les écrits et vers Sujets. */
export function optionsRevision(e: EntreeMoteur): OptionsRevision {
  const c = preparerCadre(e);
  if (!c) {
    const ctx = preparerContexte(e);
    return ctx ? { echeanceMax: dernierJourPlanifie(ctx.profil) } : {};
  }
  const i = debutSujets(c, c.decoupe.decouvrir - 1);
  return { retention: retentionDuCadre(c, e.aujourdhui), echeanceMax: c.fin, ...(c.jours[i] ? { debutSujets: c.jours[i] } : {}) };
}

/** Rétention visée aujourd'hui (90 %, moins si la charge de révision dépasse le budget). */
export function retentionCible(e: EntreeMoteur): number {
  const c = preparerCadre(e);
  return c ? retentionDuCadre(c, e.aujourdhui) : retentionSelonCharge(0, 0);
}

function planVide(e: EntreeMoteur, dateCible: Jour): Plan {
  const plan: Plan = { calculeLe: e.aujourdhui, dateCible, phases: [], etapes: [], seances: {} };
  const r = rappelChoix(e.base, e.reglages, e.aujourdhui);
  if (r) plan.rappelChoix = r;
  return plan;
}

export function calculerPlan(e: EntreeMoteur): Plan {
  const c = preparerCadre(e);
  if (!c) {
    const ctx = preparerContexte(e);
    return planVide(e, ctx?.profil.dateEcrits ?? e.aujourdhui);
  }
  const { ctx, jours } = c;
  if (jours.length === 0) return planVide(e, ctx.profil.dateEcrits);
  const h = ctx.h;
  const aujourdhui = e.aujourdhui;
  const etat = etatInitial(c);
  const seances: Record<Jour, SeancePrevue> = {};
  const points: PointChemin[][] = ctx.etapes.map(() => []);
  const retour = detecterRetour(ctx, h, jours, aujourdhui);

  const budgetDu = (jour: Jour) => {
    const f = retour?.paliers.get(jour) ?? 1;
    const m = minutesDuJour(e.reglages, jour);
    return f === 1 ? m : Math.max(10, arrondi5(m * f));
  };
  const ajouterPoint = (cmd: Commande, s: SeancePrevue, statut: PointChemin['statut']) => {
    if (cmd.phase !== 'decouvrir') return;
    const liste = points[cmd.etape];
    const dernier = liste.at(-1);
    if (statut === 'manquee' && dernier?.statut === 'manquee' && dernier.titre === s.titre) return;
    liste.push({ jour: s.jour, titre: s.titre, type: cmd.type, statut, seanceId: s.id });
  };
  const groupeDuJour = (jour: Jour, specials: number): Groupe | undefined => {
    const i = c.index.get(jour)!;
    if (i > c.decoupe.decouvrirLimite - 1) return undefined;
    const r = planifierDecouvrir(
      c.creneaux,
      etat.dec,
      Math.max(0, c.decoupe.decouvrir - i - specials),
      Math.max(0, c.decoupe.decouvrirMax - i - specials),
      c.parSeanceMax,
      c.importance,
      c.poidsParNotion,
      Math.max(0, c.decoupe.decouvrirLimite - i - specials)
    );
    return r.groupes[0];
  };

  // Premier jour à faire : aujourd'hui si sa séance n'est pas faite, sinon le suivant.
  const premier = jours.find((j) => j > aujourdhui || (j === aujourdhui && !seanceFaite(h, j)));

  // 1. Rejeu du passé.
  const limite = premier ?? '9999-12-31';
  const evenements = [...new Set([...jours.filter((j) => j < limite), ...h.joursActifs.filter((j) => j < limite)])].sort();
  for (const jour of evenements) {
    if (!c.index.has(jour)) {
      absorber(c, etat, jour);
      continue;
    }
    const faite = seanceFaite(h, jour);
    const budget = budgetDu(jour);
    const special: Special | undefined = retour && retour.jourReprise === jour && faite ? { type: 'reprise', retour } : undefined;
    const prevu = groupeDuJour(jour, 0);
    const groupe = special ? undefined : prevu;
    let cmd = commandePour(c, etat, jour, budget, groupe, special, !!prevu);
    let suivie = true;
    if (faite) {
      // Thème changé ce jour-là : la séance porte sur la notion réellement travaillée.
      const travaillees = (h.parJour.get(jour) ?? []).filter((t) => t.contexte === 'seance' || t.seanceId).flatMap((t) => t.notions).filter((n) => ctx.rang.has(n));
      const prevues = new Set([cmd.notion, ...cmd.secondaires, ...(cmd.type === 'bilan' ? ctx.etapes[cmd.etape].notions : [])]);
      if (travaillees.length && !travaillees.some((n) => prevues.has(n))) {
        suivie = false;
        const frequence = new Map<string, number>();
        for (const n of travaillees) frequence.set(n, (frequence.get(n) ?? 0) + 1);
        const reelle = [...frequence].sort((a, b) => b[1] - a[1] || ctx.rang.get(a[0])! - ctx.rang.get(b[0])!)[0][0];
        const nouvelle = !etat.dec.introduites.has(reelle);
        cmd = {
          ...cmd,
          type: nouvelle ? 'nouveaute' : 'revision',
          notion: reelle,
          secondaires: [],
          etape: ctx.etapeDe.get(reelle)!,
          raison: raisons.themeChoisi(),
          phase: cmd.phase
        };
      }
    }
    const ressources: Ressources =
      jour === aujourdhui ? ressourcesDuJourFait(c, etat, jour) : { ...RESSOURCES_VIDES(), introduites: etat.dec.introduites };
    const comp = composerSeance(ctx, cmd, ressources);
    const s = comp.seance;
    s.statut = faite ? 'faite' : 'sautee';
    seances[jour] = s;
    ajouterPoint(cmd, s, faite ? 'faite' : 'manquee');
    if (faite) {
      appliquer(c, etat, cmd, suivie ? groupe : undefined, [], comp.geste);
      if (!suivie && cmd.type === 'nouveaute') etat.dec.introduites.add(cmd.notion);
    }
    absorber(c, etat, jour);
  }

  // 2. La suite, à partir du premier jour à faire.
  let survol: string[] = [];
  if (premier) {
    // Aujourd'hui, avant la séance : le travail hors séance déjà fait (diagnostic, entraînement
    // libre) compte tout de suite. Une fois la séance commencée, elle ne bouge plus : ce travail
    // ne sera pris en compte qu'à partir du lendemain.
    if (premier === aujourdhui && !seanceCommencee(h, aujourdhui)) absorber(c, etat, aujourdhui, horsSeance);
    for (const m of Object.values(e.memoire)) {
      if (!estNotion(m.id) || !m.derniereRevision || m.derniereRevision >= premier) continue;
      const n = idNotion(m.id);
      if (!ctx.rang.has(n)) continue;
      etat.dec.introduites.add(n);
      if (!etat.derniereVue.has(n)) etat.derniereVue.set(n, m.derniereRevision);
    }
    const remediation = detecterRemediation(ctx, premier);
    let special: Special | undefined;
    if (retour && retour.jourReprise === premier) special = { type: 'reprise', retour };
    else if (remediation?.niveau === 3 && remediation.prerequis) special = { type: 'prerequis', remediation };

    const i0 = c.index.get(premier)!;
    const ajustement = planifierDecouvrir(
      c.creneaux,
      etat.dec,
      Math.max(0, c.decoupe.decouvrir - i0 - (special ? 1 : 0)),
      Math.max(0, c.decoupe.decouvrirMax - i0 - (special ? 1 : 0)),
      c.parSeanceMax,
      c.importance,
      c.poidsParNotion,
      Math.max(0, c.decoupe.decouvrirLimite - i0 - (special ? 1 : 0))
    );
    survol = ajustement.survol;
    const groupes = [...ajustement.groupes];

    const projetables = elementsProjetables(c, c.fin);
    const fileCartes = new FileRevisions(projetables.cartes);
    const fileNotions = new FileRevisions(projetables.notions);
    const erreurs = e.erreurs
      .filter((x) => x.statut === 'active' && x.aRetenter)
      .map((x) => ({ x, le: x.retenterLe ?? x.creeLe }))
      .sort((a, b) => a.le.localeCompare(b.le) || a.x.id.localeCompare(b.x.id));
    let attenteErreurs: { x: ErreurCarnet; le: Jour }[] = erreurs;

    for (let i = i0; i < jours.length; i++) {
      const jour = jours[i];
      let budget = budgetDu(jour);
      const sp = i === i0 ? special : undefined;
      const enDecouvrir = i <= c.decoupe.decouvrirLimite - 1;
      const groupe = !sp && enDecouvrir ? groupes.shift() : undefined;
      const cmd = commandePour(c, etat, jour, budget, groupe, sp, enDecouvrir && groupes.length > 0);

      const cartes = fileCartes.jusqua(jour);
      const notionsDues = fileNotions.jusqua(jour);
      // Rattrapage : la veille de séance a été manquée (hors absence) → plus de révisions, ≤ 1,3 × le budget.
      const raisonsAvant: string[] = [];
      if (i === i0 && jour === aujourdhui && i > 0 && !retour?.paliers.has(jour)) {
        const veille = jours[i - 1];
        if (!seanceFaite(h, veille)) {
          const charge = [...cartes, ...notionsDues].reduce((s, m) => s + cout(c, m), 0);
          const supplement = Math.floor(Math.min(budget * (PLAFOND_RATTRAPAGE - 1), Math.max(0, charge - cmd.capRevisions)) / 5) * 5;
          if (charge > 0) raisonsAvant.push(raisons.rattrapage(veille));
          cmd.budget = budget += supplement;
          cmd.capRevisions += supplement;
        }
      }
      const facteur = retour?.paliers.get(jour);
      if (facteur != null && cmd.type !== 'reprise') raisonsAvant.push(raisons.palier(facteur));
      if (i === i0 && remediation && remediation.niveau < 3) {
        cmd.remediation = remediation;
        const titre = ctx.notion(remediation.notion)?.titre ?? remediation.notion;
        cmd.raison = remediation.niveau === 1 ? raisons.autreExplication(titre) : raisons.exempleSimple(titre);
      }

      const dues = attenteErreurs.filter((a) => a.le <= jour).map((a) => a.x);
      const comp = composerSeance(ctx, cmd, {
        cartes,
        notionsDues,
        erreurs: dues,
        geste: !etat.semainesGeste.has(lundiDe(jour)),
        utilisees: etat.utilisees,
        introduites: new Set([...etat.dec.introduites, cmd.notion, ...cmd.secondaires])
      });
      fileCartes.retirer(comp.cartes);
      fileNotions.retirer(comp.notions);
      if (comp.erreurs.size) attenteErreurs = attenteErreurs.filter((a) => !comp.erreurs.has(a.x.id));
      const s = comp.seance;
      if (cmd.phase === 'sujets' && !cmd.remediation) s.raison = raisons.sujets(s.etapes.some((x) => x.activites.some((id) => ctx.e.base.activites.get(id)?.type === 'annale-question')), vueIlYa(c, etat, cmd.notion, jour));
      if (cmd.type === 'revision' && cmd.phase !== 'sujets' && !cmd.remediation && comp.erreurs.size) {
        const err = dues.find((x) => comp.erreurs.has(x.id))!;
        s.raison = raisons.erreur(err.creeLe);
      }
      if (raisonsAvant.length) s.raison = `${raisonsAvant.join(' ')} ${s.raison}`;
      seances[jour] = s;
      ajouterPoint(cmd, s, jour === aujourdhui ? 'aujourdhui' : 'a-venir');
      appliquer(c, etat, cmd, groupe, s.etapes.flatMap((x) => x.activites), comp.geste);
    }
  }

  // 3. Phases réelles, étapes du chemin, informations complémentaires.
  const n = jours.length;
  const iSujets = debutSujets(c, etat.finDecouvrir);
  const bornes: [IdPhase, number, number][] = [
    ['decouvrir', 0, etat.finDecouvrir],
    ['croiser', etat.finDecouvrir + 1, iSujets - 1],
    ['sujets', iSujets, n - 1]
  ];
  const phases: Phase[] = bornes
    .filter(([, a, b]) => b >= a && a < n)
    .map(([id, a, b]) => ({ id, titre: TITRES_PHASES[id], debut: jours[a], fin: jours[Math.min(b, n - 1)] }));

  const etapes: EtapePlanifiee[] = ctx.etapes.map((et, i) => {
    const pts = points[i];
    const debut = pts[0]?.jour ?? jours[Math.max(0, Math.min(etat.finDecouvrir, n - 1))];
    const finEt = pts.at(-1)?.jour ?? debut;
    const bilanFait = pts.some((p) => p.type === 'bilan' && p.statut === 'faite');
    const aVenir = pts.some((p) => p.statut === 'a-venir' || p.statut === 'aujourdhui');
    const commencee = pts.some((p) => p.statut !== 'a-venir');
    const statut: EtapePlanifiee['statut'] = bilanFait || (commencee && !aVenir) ? 'faite' : commencee ? 'en-cours' : 'a-venir';
    return { id: et.id, numero: i + 1, titre: et.titre, domaine: et.domaine, notions: et.notions, debut, fin: finEt, statut, seances: pts };
  });

  const plan: Plan = { calculeLe: aujourdhui, dateCible: ctx.profil.dateEcrits, phases, etapes, seances, retention: retentionDuCadre(c, aujourdhui) };
  if (survol.length) {
    plan.survol = { notions: survol, message: messageSurvol(survol.map((id) => ctx.notion(id)?.titre ?? id)) };
  }
  const r = rappelChoix(e.base, e.reglages, aujourdhui);
  if (r) plan.rappelChoix = r;
  if (retour && [...retour.paliers.keys()].some((j) => j >= aujourdhui)) {
    plan.retour = {
      absenceJours: retour.absenceJours,
      jourReprise: retour.jourReprise,
      paliers: [...retour.paliers].map(([jour, facteur]) => ({ jour, facteur }))
    };
  }
  return plan;
}

/** Ressources de la séance d'aujourd'hui une fois faite : on reprend ce qui était dû ce matin. */
function ressourcesDuJourFait(c: Cadre, etat: Etat, jour: Jour): Ressources {
  const { cartes, notions } = elementsProjetables(c, jour, (m) => m.derniereRevision === jour);
  const duMatin = (m: EtatMemoire) => m.echeance <= jour || m.derniereRevision === jour;
  return {
    cartes: cartes.filter(duMatin),
    notionsDues: notions.filter(duMatin),
    erreurs: c.ctx.e.erreurs.filter((x) => x.aRetenter && (x.statut === 'active' ? (x.retenterLe ?? x.creeLe) <= jour : false)),
    geste: !etat.semainesGeste.has(lundiDe(jour)),
    utilisees: new Set(),
    introduites: etat.dec.introduites
  };
}

/** La séance prévue ce jour-là (ou `null` si jour de repos). */
export function seanceDuJour(plan: Plan, jour: Jour): SeancePrevue | null {
  return plan.seances[jour] ?? null;
}

/** Prochaine séance prévue après `jour` (exclu). */
export function prochaineSeance(plan: Plan, jour: Jour): SeancePrevue | null {
  let meilleur: Jour | undefined;
  for (const j in plan.seances) if (j > jour && (!meilleur || j < meilleur)) meilleur = j;
  return meilleur ? plan.seances[meilleur] : null;
}
