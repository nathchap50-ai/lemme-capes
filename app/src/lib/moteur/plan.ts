/**
 * Planification (docs/04 § 4.2 et § 4.6) : phases, étapes du chemin et suite des séances.
 *
 * Les séances n'ont pas de date : un chemin est une suite de séances numérotées (1, 2, 3…), qu'on
 * enchaîne à son rythme, plusieurs le même jour si l'on veut. Le plan est recalculé à chaque changement
 * d'état, à partir de l'historique seul :
 * 1. les séances faites dans ce chemin sont rejouées dans l'ordre où elles ont été faites, avec le travail
 *    fait entre-temps (autres chemins, entraînement libre, positionnement) ;
 * 2. la prochaine séance est disponible tout de suite ; les suivantes sont prévues sur des jours de
 *    repère au rythme déclaré, avec la projection des révisions espacées.
 * Le nombre de séances du chemin vient du temps déclaré entre le début et les écrits (borné par ce que
 * le chemin contient) ; les phases Découvrir, Croiser et Sujets s'y répartissent comme avant.
 * Un jour sans travail ne compte jamais contre la candidate : il n'y a plus de séance « manquée ».
 */
import type { Domaine, EtapePlanifiee, EtatMemoire, ErreurCarnet, IdPhase, Jour, Phase, Plan, PointChemin, RythmeChemin, SeancePrevue, Tentative } from '$lib/types';
import { ajouterJours, ecartJours, lundiDe } from '$lib/outils/dates';
import type { EntreeMoteur } from './contrat';
import {
  arrondi5,
  capaciteSeances,
  decouperPhases,
  dernierJourPlanifie,
  joursDeRepere,
  joursDeSeance,
  minutesDuJour,
  PROPORTIONS_PHASES,
  seancesParJourTravaille,
  seancesParSemainePrevues,
  TITRES_PHASES,
  type DecoupagePhases
} from './calendrier';
import { idSeanceChemin } from './chemins';
import { contexteAnterieur, ecart, GESTES_ECRITS_ORAUX, preparerContexte, type Contexte } from './contexte';
import { besoinMinimal, creneauxIdeaux, nouveautesMaxParSeance, planifierDecouvrir, type Creneau, type EtatDecouvrir, type Groupe } from './decouvrir';
import { toutesLesSeancesFaites, type SeanceFaite } from './historique';
import { comparerDus, estNotion, idNotion, MINUTES_REVISION_NOTION, PART_REVISIONS, retentionSelonCharge, type OptionsRevision } from './memoire';
import { rappelChoix } from './perimetre';
import { raisons } from './raisons';
import { detecterRemediation, detecterRetours, facteurPalier } from './reorganisation';
import { composerSeance, RESSOURCES_VIDES, type Commande, type Remediation, type Ressources } from './seance';

export { MARGE_AVANT_ECRITS, dernierJourPlanifie, estJourTravaille, estJourDeSeance, minutesDuJour } from './calendrier';
export { profilActif, parcoursActif } from './perimetre';

/** Marge sur le besoin minimal d'un chemin court (révisions dans Découvrir), avant Croiser et Sujets. */
const MARGE_CHEMIN_COURT = 1.3;
/** Part du budget laissée aux révisions dans une séance tirée d'un sujet officiel. */
const PART_REVISIONS_SUJET = 0.2;

/** Ce qui ne dépend que des réglages, du chemin et de l'historique : nombre de séances, phases, créneaux. */
export interface Cadre {
  ctx: Contexte;
  /** Séances du chemin (on peut aller au-delà en phase Sujets, une à la fois). */
  n: number;
  /** Dernier jour où une séance peut être prévue (les écrits moins la marge). */
  fin: Jour;
  decoupe: DecoupagePhases;
  croiserMin: number;
  creneaux: Creneau[];
  /** Poids d'une notion de chaque étape (domaine × faiblesse), pour le survol. */
  poidsParNotion: number[];
  parSeanceMax: number;
  importance: (notion: string) => number;
  /** Séances faites dans ce chemin, dans l'ordre. */
  faites: SeanceFaite[];
}

/** Au-delà de quelques notions, on donne le nombre plutôt que la liste (l'écran peut la déplier). */
export function messageSurvol(titres: string[]): string {
  const n = titres.length;
  const quoi = n > 1 ? `${n} notions seront vues seulement par un test, dans une séance de leur étape` : 'une notion sera vue seulement par un test, dans une séance de son étape';
  const liste = n <= 8 ? ` : ${titres.join(', ')}` : '';
  return (
    `Le temps restant ne suffit pas pour une séance par notion : ${quoi}${liste}. ` +
    `Si tu réponds juste, la notion est validée ; sinon sa fiche s'ouvre et elle revient en révision. ` +
    `Les notions dont d'autres dépendent et celles qui pèsent le plus aux écrits gardent leur séance. Plus de temps par semaine réduit cette liste.`
  );
}

/**
 * Nombre de séances du chemin : ce que le temps déclaré permet entre le début et les écrits, sans dépasser
 * ce dont un chemin court a besoin (ses découvertes avec quelques révisions, puis Croiser et Sujets).
 */
export function nombreDeSeances(e: EntreeMoteur, ctx: Contexte, fin: Jour): number {
  const capacite = capaciteSeances(e.reglages, e.reglages.dateDebut, fin);
  const ideal = Math.ceil((besoinMinimal(ctx.etapes, 1) * MARGE_CHEMIN_COURT) / PROPORTIONS_PHASES.decouvrir);
  return Math.min(capacite, Math.max(ideal, ctx.etapes.length));
}

export function preparerCadre(e: EntreeMoteur): Cadre | undefined {
  // Les tentatives d'aujourd'hui comptent déjà : on enchaîne les séances dans la journée.
  const ctx = preparerContexte(e, ajouterJours(e.aujourdhui, 1));
  if (!ctx || ctx.etapes.length === 0) return undefined;
  const fin = dernierJourPlanifie(ctx.profil);
  const n = nombreDeSeances(e, ctx, fin);
  const parSeanceMax = nouveautesMaxParSeance(e.reglages.minutesParJour);
  const decoupe = decouperPhases(n, besoinMinimal(ctx.etapes, parSeanceMax), ctx.etapes.filter((et) => et.notions.length > 0).length);
  const poidsParNotion = ctx.etapes.map((et) => ctx.poids(et.domaine) * (1 + ctx.faiblesseDomaine(et.domaine)));
  const poidsEtapes = ctx.etapes.map((et, i) => et.notions.length * poidsParNotion[i]);
  return {
    ctx,
    n,
    fin,
    decoupe,
    croiserMin: n - decoupe.decouvrirMax - decoupe.sujetsMin,
    creneaux: creneauxIdeaux(ctx.etapes, decoupe.decouvrir, poidsEtapes),
    poidsParNotion,
    parSeanceMax,
    importance: (id) => {
      const notion = ctx.notion(id);
      return (notion ? ctx.poids(notion.domaine) : 1) + (ctx.prerequisUtiles.has(id) ? 10 : 0);
    },
    faites: ctx.seances.faites
  };
}

/** Index de la première séance de « Sujets » une fois Découvrir terminée à la séance `finDecouvrir`. */
function debutSujets(c: Cadre, finDecouvrir: number): number {
  const n = c.n;
  const ideal = n - c.decoupe.sujets;
  const d = c.decoupe;
  const prevu = Math.min(n - d.sujetsMin, Math.max(ideal, finDecouvrir + 1 + c.croiserMin));
  // Découvrir allongée pour garder une séance par étape : Croiser cède jusqu'à son plancher,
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
  /** Index de la dernière séance de Découvrir (passée ou prévue), -1 si aucune. */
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

/** Positionnement : les étapes validées d'un coup sont tenues pour vues (bilan compris) ; elles ne reviennent qu'en révision. */
function appliquerPositionnement(c: Cadre, etat: Etat) {
  const p = c.ctx.e.reglages.positionnement;
  if (!p?.etapesValidees.length) return;
  const validees = new Set(p.etapesValidees);
  c.ctx.etapes.forEach((et, i) => {
    if (!validees.has(et.id)) return;
    etat.dec.bilans.add(i);
    for (const n of et.notions) {
      etat.dec.introduites.add(n);
      if (!etat.derniereVue.has(n)) etat.derniereVue.set(n, p.le);
    }
  });
}

/** Intègre une tentative à l'état. `index` : rang de la séance qui suit (pour savoir si l'on est en Sujets). */
function absorber(c: Cadre, etat: Etat, t: Tentative, index: number) {
  const enSujets = etat.finDecouvrir >= 0 && index >= debutSujets(c, etat.finDecouvrir);
  // Un échec hors séance (positionnement, entraînement) ne vaut pas introduction de la notion.
  // Une question manquée au test d'une séance non plus : la notion reste à travailler.
  const introduit = t.resultat !== 'echoue' || (!t.test && (t.contexte === 'seance' || !!t.seanceId));
  for (const n of t.notions) {
    if (!c.ctx.rang.has(n)) continue;
    if (introduit) etat.dec.introduites.add(n);
    // Un échec ne compte pas comme une consolidation : l'espacement part de la dernière réussite.
    if (t.resultat !== 'echoue') etat.derniereVue.set(n, t.jour);
    if (enSujets && t.resultat !== 'echoue') etat.vuesSujets.add(n);
  }
  if (GESTES_ECRITS_ORAUX.includes(t.geste)) etat.semainesGeste.add(lundiDe(t.jour));
}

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
 *   × nombre de notions vues ; la séance revient au domaine le plus en retard sur sa part (pas deux fois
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
  // Racine du nombre de notions : un grand domaine revient plus souvent sans étouffer les petits
  // (l'algorithmique, quelques notions, revient aussi en Croiser et Sujets).
  const parts = new Map([...notionsPar].map(([d, ns]) => [d, ctx.poids(d) * (1 + ctx.faiblesseDomaine(d)) * Math.sqrt(ns.length)]));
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

type Special = { type: 'reprise'; absenceJours: number } | { type: 'prerequis'; remediation: Remediation };

/** Construit la commande de la séance `i` (sans la raison finale, complétée après composition). */
function commandePour(
  c: Cadre,
  etat: Etat,
  i: number,
  jour: Jour,
  budget: number,
  groupe: Groupe | undefined,
  special: Special | undefined,
  decouvrirEnCours = false,
  etapeSuivante?: number
): Commande {
  const base = { jour, budget, capRevisions: Math.round(budget * PART_REVISIONS), secondaires: [] as string[] };
  const etapeCourante = () => {
    if (groupe) return groupe.etape;
    // Une séance spéciale (reprise, prérequis) en Découvrir se range avec l'étape qui vient.
    if (etapeSuivante != null) return etapeSuivante;
    const restante = c.ctx.etapes.findIndex((_, k) => !etat.dec.bilans.has(k) && c.ctx.etapes[k].notions.some((n) => !etat.dec.introduites.has(n)));
    return restante >= 0 ? restante : c.ctx.etapes.length - 1;
  };
  if (special?.type === 'reprise') {
    const vues = c.ctx.ordre.filter((n) => etat.dec.introduites.has(n));
    const notion = [...(vues.length ? vues : c.ctx.ordre)].sort((a, b) => rotation(etat, a).localeCompare(rotation(etat, b)) || c.ctx.rang.get(a)! - c.ctx.rang.get(b)!)[0];
    const phase: IdPhase = decouvrirEnCours ? 'decouvrir' : phaseApres(c, etat, i);
    return { ...base, type: 'reprise', phase, etape: etapeCourante(), notion, raison: raisons.reprise(special.absenceJours), rotation: 0 };
  }
  if (special?.type === 'prerequis') {
    const p = special.remediation.prerequis!;
    return {
      ...base,
      type: 'revision',
      phase: decouvrirEnCours ? 'decouvrir' : phaseApres(c, etat, i),
      etape: decouvrirEnCours ? etapeCourante() : (c.ctx.etapeDe.get(p) ?? etapeCourante()),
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
      const rappel = groupe.notions.every((n) => c.ctx.rappels.has(n)) && c.ctx.chemin.angle !== 'enseigner';
      return { ...base, type: 'nouveaute', phase: 'decouvrir', etape: groupe.etape, notion, secondaires, raison: rappel ? raisons.rappel(et.titre) : raisons.nouveaute(et.titre, secondaires.length, c.ctx.chemin.angle !== 'enseigner'), rotation: 0 };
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
function appliquer(c: Cadre, etat: Etat, i: number, cmd: Commande, groupe: Groupe | undefined, activites: string[], geste: boolean) {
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
  // Notions testées : supposées validées pour la suite du plan (le test réel en décide ensuite).
  for (const n of cmd.aTester ?? []) etat.dec.introduites.add(n);
  for (const n of [cmd.notion, ...cmd.secondaires, ...(cmd.aTester ?? [])]) {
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

/** File de révisions projetée : chaque élément revient à la première séance où il tient. */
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
function cout(ctx: Contexte, m: EtatMemoire): number {
  if (estNotion(m.id)) return MINUTES_REVISION_NOTION;
  return ctx.e.base.activites.get(m.id)?.dureeMinutes ?? 0.5;
}

/** Éléments de mémoire projetables : cartes connues et notions du chemin, échéance avant la fin. */
function elementsProjetables(c: Cadre, fin: Jour): { cartes: EtatMemoire[]; notions: EtatMemoire[] } {
  const cartes: EtatMemoire[] = [];
  const notions: EtatMemoire[] = [];
  const auj = c.ctx.e.aujourdhui;
  const demain = ajouterJours(auj, 1);
  // Déjà révisé aujourd'hui (séance précédente enchaînée) : pas une seconde fois le même jour,
  // même si la mémoire n'a pas encore été mise à jour.
  const revuAujourdhui = (m: EtatMemoire) =>
    estNotion(m.id)
      ? (c.ctx.h.parNotion.get(idNotion(m.id)) ?? []).some((t) => t.jour === auj && t.resultat !== 'echoue')
      : c.ctx.h.parActivite.get(m.id)?.at(-1)?.jour === auj;
  for (const brut of Object.values(c.ctx.e.memoire)) {
    const m = brut.echeance <= auj && revuAujourdhui(brut) ? { ...brut, echeance: demain } : brut;
    if (m.echeance > fin) continue;
    if (estNotion(m.id)) {
      if (c.ctx.rang.has(idNotion(m.id))) notions.push(m);
    } else {
      // Cartes du programme du profil seulement (pas celles d'une notion propre à l'autre concours).
      const a = c.ctx.e.base.activites.get(m.id);
      if (a?.type === 'flashcard' && a.notions.every((n) => c.ctx.rang.has(n) || c.ctx.horsChemin(n))) cartes.push(m);
    }
  }
  return { cartes: cartes.sort(comparerDus), notions: notions.sort(comparerDus) };
}

/** Rétention visée : charge de révision des 14 prochains jours comparée au temps réservé aux révisions. */
function retentionDepuis(e: EntreeMoteur, ctx: Contexte, depuis: Jour): number {
  const limite = ajouterJours(depuis, 13);
  const capacite = 2 * seancesParSemainePrevues(e.reglages) * e.reglages.minutesParJour * PART_REVISIONS;
  let charge = 0;
  for (const m of Object.values(e.memoire)) if (m.echeance <= limite) charge += cout(ctx, m);
  return retentionSelonCharge(charge, capacite);
}

/** Options à passer à `reviser` : rétention selon la charge, troncature avant les écrits et vers Sujets. */
export function optionsRevision(e: EntreeMoteur): OptionsRevision {
  const c = preparerCadre(e);
  if (!c) {
    const ctx = preparerContexte(e);
    return ctx ? { echeanceMax: dernierJourPlanifie(ctx.profil) } : {};
  }
  const k = c.faites.length;
  const i = debutSujets(c, c.decoupe.decouvrir - 1);
  const repere = i <= k ? e.aujourdhui : joursDeRepere(e.reglages, maxJ(e.aujourdhui, e.reglages.dateDebut), c.fin, i - k + 1).at(-1);
  return { retention: retentionDepuis(e, c.ctx, e.aujourdhui), echeanceMax: c.fin, ...(repere && repere <= c.fin ? { debutSujets: repere } : {}) };
}

/** Rétention visée aujourd'hui (90 %, moins si la charge de révision dépasse le budget). */
export function retentionCible(e: EntreeMoteur): number {
  const ctx = preparerContexte(e);
  return ctx ? retentionDepuis(e, ctx, e.aujourdhui) : retentionSelonCharge(0, 0);
}

/**
 * Le calendrier comme repère : séances faites dans le chemin, rythme prévu, rythme conseillé pour finir
 * avant les écrits, et avance ou retard de tout le travail (tous chemins) sur le rythme prévu depuis le début.
 */
export function calculerRythme(e: EntreeMoteur, total: number, faitesChemin: number, faitesToutes: number, fin: Jour): RythmeChemin {
  const r = e.reglages;
  const parJour = seancesParJourTravaille(r);
  const attendues = e.aujourdhui > r.dateDebut ? Math.round(joursDeSeance(r, r.dateDebut, ajouterJours(minJ(e.aujourdhui, ajouterJours(fin, 1)), -1)).length * parJour) : 0;
  const semainesRestantes = Math.max(0, (ecartJours(e.aujourdhui, fin) + 1) / 7);
  const restantes = Math.max(0, total - faitesChemin);
  const res: RythmeChemin = {
    faites: faitesChemin,
    total,
    prevuesParSemaine: arrondi1(seancesParSemainePrevues(r)),
    conseilleesParSemaine: semainesRestantes > 0 ? arrondi1(restantes / semainesRestantes) : restantes,
    attendues,
    ecart: faitesToutes - attendues,
    semainesRestantes: arrondi1(semainesRestantes)
  };
  if (restantes > 0) {
    const jours = joursDeSeance(r, e.aujourdhui, ajouterJours(e.aujourdhui, 400));
    const j = jours[Math.min(jours.length - 1, Math.ceil(restantes / parJour) - 1)];
    if (j) res.finEstimee = j;
  } else res.finEstimee = e.aujourdhui;
  return res;
}

const arrondi1 = (x: number) => Math.round(x * 10) / 10;
const minJ = (a: Jour, b: Jour) => (a < b ? a : b);
const maxJ = (a: Jour, b: Jour) => (a > b ? a : b);

function planVide(e: EntreeMoteur, dateCible: Jour): Plan {
  const plan: Plan = { calculeLe: e.aujourdhui, dateCible, phases: [], etapes: [], seances: {}, suite: [] };
  const r = rappelChoix(e.base, e.reglages, e.aujourdhui);
  if (r) plan.rappelChoix = r;
  return plan;
}

export function calculerPlan(e: EntreeMoteur): Plan {
  const c = preparerCadre(e);
  if (!c || c.n <= 0) {
    const ctx = c?.ctx ?? preparerContexte(e);
    return planVide(e, ctx?.profil.dateEcrits ?? e.aujourdhui);
  }
  const { ctx } = c;
  const h = ctx.h;
  const aujourdhui = e.aujourdhui;
  const cheminId = ctx.chemin.id;
  const etat = etatInitial(c);
  appliquerPositionnement(c, etat);
  const suite: SeancePrevue[] = [];
  const points: PointChemin[][] = ctx.etapes.map(() => []);
  const faites = c.faites;
  const enCours = ctx.seances.enCours;
  const retours = detecterRetours(ctx, faites, aujourdhui);
  const budgetDe = (jour: Jour, facteur: number) => {
    const m = minutesDuJour(e.reglages, jour) || e.reglages.minutesParJour;
    return facteur === 1 ? m : Math.max(10, arrondi5(m * facteur));
  };
  const ajouterPoint = (cmd: Commande, s: SeancePrevue, statut: PointChemin['statut']) => {
    if (cmd.phase !== 'decouvrir') return;
    points[cmd.etape].push({ jour: s.jour, titre: s.titre, type: cmd.type, statut, seanceId: s.id, numero: s.numero });
  };
  const groupeAu = (i: number, specials: number): Groupe | undefined => {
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

  // Les tentatives sont intégrées dans l'ordre, au fil des séances ; celles d'une séance du chemin,
  // juste après elle (elle a été prévue sans elles).
  const tentatives = [...h.tentatives].sort((a, b) => a.instant.localeCompare(b.instant));
  const propres = new Set<string>([...faites.map((s) => s.id), ...(enCours ? [enCours.id] : [])]);
  const deLaSeance = (t: Tentative, id: string) => t.seanceId === id || (!t.seanceId && t.contexte === 'seance' && `seance-${t.jour}` === id);
  const estPropre = (t: Tentative) => (t.seanceId ? propres.has(t.seanceId) : t.contexte === 'seance' && propres.has(`seance-${t.jour}`));
  let curseur = 0;
  const absorberJusqua = (instant: string, index: number) => {
    while (curseur < tentatives.length && tentatives[curseur].instant < instant) {
      const t = tentatives[curseur++];
      if (!estPropre(t)) absorber(c, etat, t, index);
    }
  };
  let indexReprise: number | undefined;
  // Une séance faite (ou commencée) se recompose telle qu'elle a été proposée : avec ce que l'on savait
  // à son début, pas avec ses propres résultats (sinon ses activités changeraient une fois faites).
  const contextes = new Map<string, Cadre>();
  const cadreAvant = (debut: string, jour: Jour): Cadre => {
    const cle = `${debut}|${jour}`;
    let cadre = contextes.get(cle);
    if (!cadre) contextes.set(cle, (cadre = { ...c, ctx: contexteAnterieur(ctx, debut, ajouterJours(jour, 1)) }));
    return cadre;
  };

  // 1. Rejeu des séances faites dans ce chemin.
  faites.forEach((sf, i) => {
    absorberJusqua(sf.debut, i);
    const reprise = retours.passees.has(i);
    if (reprise) indexReprise = i;
    const special: Special | undefined = reprise ? { type: 'reprise', absenceJours: 0 } : undefined;
    const prevu = groupeAu(i, 0);
    const groupe = special ? undefined : prevu;
    const cs = cadreAvant(sf.debut, sf.jour);
    let cmd = commandePour(cs, etat, i, sf.jour, budgetDe(sf.jour, facteurPalier(indexReprise, i)), groupe, special, !!prevu, prevu?.etape);
    const siennes = h.tentatives.filter((t) => deLaSeance(t, sf.id));
    // Thème changé : la séance porte sur la notion réellement travaillée.
    let suivie = true;
    const travaillees = siennes.flatMap((t) => t.notions).filter((n) => ctx.rang.has(n));
    const prevues = new Set([cmd.notion, ...cmd.secondaires, ...(cmd.type === 'bilan' ? ctx.etapes[cmd.etape].notions : [])]);
    if (travaillees.length && !travaillees.some((n) => prevues.has(n))) {
      suivie = false;
      const frequence = new Map<string, number>();
      for (const n of travaillees) frequence.set(n, (frequence.get(n) ?? 0) + 1);
      const reelle = [...frequence].sort((a, b) => b[1] - a[1] || ctx.rang.get(a[0])! - ctx.rang.get(b[0])!)[0][0];
      cmd = { ...cmd, type: etat.dec.introduites.has(reelle) ? 'revision' : 'nouveaute', notion: reelle, secondaires: [], etape: ctx.etapeDe.get(reelle)!, raison: raisons.themeChoisi() };
    }
    const comp = composerSeance(cs.ctx, cmd, { ...RESSOURCES_VIDES(), geste: !etat.semainesGeste.has(lundiDe(sf.jour)), introduites: etat.dec.introduites });
    const s: SeancePrevue = { ...comp.seance, id: sf.id, jour: sf.jour, numero: i + 1, chemin: cheminId, statut: 'faite' };
    suite.push(s);
    ajouterPoint(cmd, s, 'faite');
    appliquer(c, etat, i, cmd, suivie ? groupe : undefined, [], comp.geste);
    if (!suivie && cmd.type === 'nouveaute') etat.dec.introduites.add(cmd.notion);
    for (const t of siennes) absorber(c, etat, t, i + 1);
  });

  // 2. La suite : la prochaine séance (disponible tout de suite), puis les suivantes.
  const k = faites.length;
  // Tout le travail fait avant la prochaine séance compte (celui d'une séance commencée reste à part).
  absorberJusqua(enCours?.debut ?? '9999', k);
  for (const m of Object.values(e.memoire)) {
    if (!estNotion(m.id) || !m.derniereRevision) continue;
    const n = idNotion(m.id);
    if (!ctx.rang.has(n)) continue;
    etat.dec.introduites.add(n);
    if (!etat.derniereVue.has(n)) etat.derniereVue.set(n, m.derniereRevision);
  }
  const remediation = detecterRemediation(ctx, ajouterJours(aujourdhui, 1));
  let special: Special | undefined;
  if (retours.prochaine) special = { type: 'reprise', absenceJours: retours.prochaine.absenceJours };
  else if (remediation?.niveau === 3 && remediation.prerequis) special = { type: 'prerequis', remediation };
  if (special?.type === 'reprise') indexReprise = k;

  const total = Math.max(c.n, k + 1);
  const ajustement = planifierDecouvrir(
    c.creneaux,
    etat.dec,
    Math.max(0, c.decoupe.decouvrir - k - (special ? 1 : 0)),
    Math.max(0, c.decoupe.decouvrirMax - k - (special ? 1 : 0)),
    c.parSeanceMax,
    c.importance,
    c.poidsParNotion,
    Math.max(0, c.decoupe.decouvrirLimite - k - (special ? 1 : 0))
  );
  const survol = ajustement.survol;
  const groupes = [...ajustement.groupes];
  const aTesterPar = repartirATester(ctx, groupes, survol);
  // Départ plus tard que prévu : les repères commencent au début déclaré (la séance reste disponible).
  const reperes = joursDeRepere(e.reglages, maxJ(aujourdhui, e.reglages.dateDebut), c.fin, total - k);

  const projetables = elementsProjetables(c, c.fin);
  const fileCartes = new FileRevisions(projetables.cartes);
  const fileNotions = new FileRevisions(projetables.notions);
  let attenteErreurs: { x: ErreurCarnet; le: Jour }[] = e.erreurs
    .filter((x) => x.statut === 'active' && x.aRetenter)
    .map((x) => ({ x, le: x.retenterLe ?? x.creeLe }))
    .sort((a, b) => a.le.localeCompare(b.le) || a.x.id.localeCompare(b.x.id));
  const annales = sujetsDuChemin(ctx);

  for (let i = k; i < total; i++) {
    const jour = reperes[i - k];
    const facteur = facteurPalier(indexReprise, i);
    const budget = budgetDe(jour, facteur);
    const sp = i === k ? special : undefined;
    const enDecouvrir = i <= c.decoupe.decouvrirLimite - 1;
    const groupe = !sp && enDecouvrir ? groupes.shift() : undefined;
    const cs = i === k && enCours ? cadreAvant(enCours.debut, jour) : c;
    const cmd = commandePour(cs, etat, i, jour, budget, groupe, sp, enDecouvrir && groupes.length > 0, groupes[0]?.etape);
    const testees = groupe ? aTesterPar.get(groupe) : undefined;
    if (testees?.length && (cmd.type === 'nouveaute' || cmd.type === 'bilan')) {
      cmd.aTester = testees;
      // La raison compte aussi les notions testées sans séance à elles.
      const titreEtape = ctx.etapes[cmd.etape]?.titre ?? '';
      if (cmd.raison === raisons.nouveaute(titreEtape, cmd.secondaires.length, true)) cmd.raison = raisons.nouveaute(titreEtape, cmd.secondaires.length + testees.length, true);
    }
    const raisonsAvant: string[] = [];
    if (facteur !== 1 && cmd.type !== 'reprise') raisonsAvant.push(raisons.palier(facteur));
    if (i === k && remediation && remediation.niveau < 3) {
      cmd.remediation = remediation;
      const titre = ctx.notion(remediation.notion)?.titre ?? remediation.notion;
      cmd.raison = remediation.niveau === 1 ? raisons.autreExplication(titre) : raisons.exempleSimple(titre);
    }
    // Fin d'un chemin qui vise une épreuve écrite : ses sujets officiels, en temps limité.
    if (cmd.phase === 'sujets' && !cmd.remediation && cmd.type === 'revision') {
      const sujet = annales.find((a) => a.questions.some((q) => !etat.utilisees.has(q)));
      if (sujet) {
        const questions = sujet.questions.filter((q) => !etat.utilisees.has(q));
        const premiere = e.base.activites.get(questions[0])?.notions.find((n) => ctx.notion(n));
        cmd.annale = { id: sujet.id, questions };
        if (premiere) cmd.notion = premiere;
        cmd.capRevisions = Math.round(budget * PART_REVISIONS_SUJET);
        cmd.raison = raisons.sujetOfficiel();
      }
    }

    const dues = attenteErreurs.filter((a) => a.le <= jour).map((a) => a.x);
    const comp = composerSeance(cs.ctx, cmd, {
      cartes: fileCartes.jusqua(jour),
      notionsDues: fileNotions.jusqua(jour),
      erreurs: dues,
      geste: !etat.semainesGeste.has(lundiDe(jour)),
      utilisees: etat.utilisees,
      introduites: new Set([...etat.dec.introduites, cmd.notion, ...cmd.secondaires, ...(cmd.aTester ?? [])])
    });
    fileCartes.retirer(comp.cartes);
    fileNotions.retirer(comp.notions);
    if (comp.erreurs.size) attenteErreurs = attenteErreurs.filter((a) => !comp.erreurs.has(a.x.id));
    const s = comp.seance;
    if (cmd.phase === 'sujets' && !cmd.remediation && !cmd.annale) {
      s.raison = raisons.sujets(s.etapes.some((x) => x.activites.some((id) => ctx.e.base.activites.get(id)?.type === 'annale-question')), vueIlYa(c, etat, cmd.notion, jour));
    }
    if (cmd.type === 'revision' && cmd.phase !== 'sujets' && !cmd.remediation && comp.erreurs.size) {
      const err = dues.find((x) => comp.erreurs.has(x.id))!;
      s.raison = raisons.erreur(err.creeLe);
    }
    if (raisonsAvant.length) s.raison = `${raisonsAvant.join(' ')} ${s.raison}`;
    s.id = i === k && enCours ? enCours.id : idSeanceChemin(cheminId, i + 1);
    s.numero = i + 1;
    s.chemin = cheminId;
    s.statut = i === k && enCours ? 'en-cours' : 'prevue';
    suite.push(s);
    ajouterPoint(cmd, s, i === k ? 'aujourdhui' : 'a-venir');
    appliquer(c, etat, i, cmd, groupe, s.etapes.flatMap((x) => x.activites), comp.geste);
  }

  // 3. Phases, étapes du chemin, rythme et informations complémentaires.
  const jourDe = (i: number) => suite[Math.min(Math.max(0, i), suite.length - 1)].jour;
  const iSujets = debutSujets(c, etat.finDecouvrir);
  const bornes: [IdPhase, number, number][] = [
    ['decouvrir', 0, etat.finDecouvrir],
    ['croiser', etat.finDecouvrir + 1, iSujets - 1],
    ['sujets', iSujets, total - 1]
  ];
  const phases: Phase[] = bornes.filter(([, a, b]) => b >= a && a < total).map(([id, a, b]) => ({ id, titre: TITRES_PHASES[id], debut: jourDe(a), fin: jourDe(Math.min(b, total - 1)) }));

  const etapes: EtapePlanifiee[] = ctx.etapes.map((et, i) => {
    const pts = points[i];
    const debut = pts[0]?.jour ?? jourDe(Math.max(0, etat.finDecouvrir));
    const finEt = pts.at(-1)?.jour ?? debut;
    // Sans séance dans ce chemin mais déjà vue (positionnement, autre chemin) : l'étape est faite.
    const validee = !pts.length && et.notions.every((n) => etat.dec.introduites.has(n));
    const bilanFait = pts.some((p) => p.type === 'bilan' && p.statut === 'faite');
    const aVenir = pts.some((p) => p.statut === 'a-venir' || p.statut === 'aujourdhui');
    const commencee = pts.some((p) => p.statut !== 'a-venir');
    const statut: EtapePlanifiee['statut'] = validee || bilanFait || (commencee && !aVenir) ? 'faite' : commencee ? 'en-cours' : 'a-venir';
    return { id: et.id, numero: i + 1, titre: et.titre, domaine: et.domaine, notions: et.notions, debut, fin: finEt, statut, seances: pts };
  });

  const seances: Record<Jour, SeancePrevue> = {};
  for (const s of suite) if (!seances[s.jour] || (s.statut !== 'faite' && seances[s.jour].statut === 'faite')) seances[s.jour] = s;
  const plan: Plan = {
    calculeLe: aujourdhui,
    dateCible: ctx.profil.dateEcrits,
    phases,
    etapes,
    seances,
    retention: retentionDepuis(e, ctx, aujourdhui),
    chemin: cheminId,
    suite,
    prochaine: suite[k],
    rythme: calculerRythme(e, c.n, k, toutesLesSeancesFaites(h).length, c.fin)
  };
  if (survol.length) plan.survol = { notions: survol, message: messageSurvol(survol.map((id) => ctx.notion(id)?.titre ?? id)) };
  const r = rappelChoix(e.base, e.reglages, aujourdhui);
  if (r) plan.rappelChoix = r;
  if (indexReprise != null && indexReprise + 2 >= k) {
    const derniere = retours.derniere;
    plan.retour = {
      absenceJours: derniere?.absenceJours ?? 0,
      jourReprise: jourDe(indexReprise),
      paliers: suite.filter((s) => s.numero! - 1 >= Math.max(k, indexReprise!) && facteurPalier(indexReprise, s.numero! - 1) !== 1).map((s) => ({ jour: s.jour, facteur: facteurPalier(indexReprise, s.numero! - 1) }))
    };
  }
  return plan;
}

/**
 * Notions sans séance dédiée (survol) : chacune est testée dans une séance de nouveauté de son étape,
 * à parts égales, sinon dans la première séance de nouveauté qui suit (aucune n'est laissée de côté).
 */
export function repartirATester(ctx: Contexte, groupes: Groupe[], survol: string[]): Map<Groupe, string[]> {
  const res = new Map<Groupe, string[]>();
  if (!survol.length) return res;
  const nouveautes = groupes.filter((g) => g.type === 'nouveaute' || g.type === 'bilan');
  if (!nouveautes.length) return res;
  const parEtape = new Map<number, string[]>();
  for (const n of [...survol].sort((a, b) => (ctx.rang.get(a) ?? 0) - (ctx.rang.get(b) ?? 0))) {
    const e = ctx.etapeDe.get(n) ?? -1;
    if (!parEtape.has(e)) parEtape.set(e, []);
    parEtape.get(e)!.push(n);
  }
  for (const [e, notions] of parEtape) {
    const memes = nouveautes.filter((g) => g.etape === e && g.type === 'nouveaute');
    const bilan = nouveautes.filter((g) => g.etape === e);
    const suivante = nouveautes.find((g) => g.etape > e);
    const liste = memes.length ? memes : bilan.length ? bilan : [suivante ?? nouveautes[0]];
    notions.forEach((n, k) => {
      const g = liste[Math.floor((k * liste.length) / notions.length)];
      res.set(g, [...(res.get(g) ?? []), n]);
    });
  }
  return res;
}

/** Sujets officiels qui ferment le chemin (épreuve `annales` du chemin), du plus récent au plus ancien, avec leurs questions. */
function sujetsDuChemin(ctx: Contexte): { id: string; questions: string[] }[] {
  const epreuve = ctx.chemin.annales;
  if (!epreuve) return [];
  return [...(ctx.e.base.annales?.values() ?? [])]
    .filter((a) => a.epreuve === epreuve && (!a.profil || a.profil === ctx.profil.id))
    .sort((a, b) => (b.session ?? 0) - (a.session ?? 0) || a.id.localeCompare(b.id))
    .map((a) => ({
      id: a.id,
      // Questions jamais tentées, dans l'ordre du sujet.
      questions: (ctx.e.base.questionsParAnnale?.get(a.id) ?? []).filter((q) => !ctx.premiereTentative(q) && (!ctx.e.base.activites.get(q)?.profils.length || ctx.e.base.activites.get(q)!.profils.includes(ctx.profil.id)))
    }))
    .filter((a) => a.questions.length > 0);
}

/** La séance prévue ce jour-là (repère : la première de ce jour), ou `null`. */
export function seanceDuJour(plan: Plan, jour: Jour): SeancePrevue | null {
  return plan.seances[jour] ?? null;
}

/** Prochaine séance prévue après `jour` (exclu), selon les jours de repère. */
export function prochaineSeance(plan: Plan, jour: Jour): SeancePrevue | null {
  let meilleur: Jour | undefined;
  for (const j in plan.seances) if (j > jour && (!meilleur || j < meilleur)) meilleur = j;
  return meilleur ? plan.seances[meilleur] : null;
}

/** La séance qui suit `id` dans la suite du chemin (bouton « Continuer : séance N+1 »). */
export function seanceSuivante(plan: Plan, id: string): SeancePrevue | null {
  const suite = plan.suite ?? [];
  const i = suite.findIndex((s) => s.id === id);
  if (i >= 0) return suite.slice(i + 1).find((s) => s.statut !== 'faite') ?? null;
  return plan.prochaine && plan.prochaine.id !== id ? plan.prochaine : null;
}
