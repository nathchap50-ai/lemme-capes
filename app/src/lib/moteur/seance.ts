/**
 * Assemblage d'une séance (échelle micro, docs/04 § 4.2), dans cet ordre de priorité :
 * 1. révisions arrivées à échéance (cartes une à une, notions par un exercice), ≤ ~40 % du temps ;
 * 2. erreurs à retenter dont la date est venue (et remédiation après deux échecs) ;
 * 3. la nouveauté ou le travail prévu par la phase, sur une seule notion principale. Dans un chemin de
 *    mathématiques, la nouveauté commence par un test (deux questions par notion) ; la fiche ne s'ouvre
 *    que pour les notions manquées, et le temps va à de vrais exercices (démonstration, contre-exemple…) ;
 * 4. une activité de geste (rédaction, oral) si la semaine en manque ;
 * puis on remplit le budget avec d'autres exercices de la notion, s'il en reste.
 */
import {
  LIBELLES_ACTIVITES,
  type Activite,
  type ErreurCarnet,
  type EtapeSeance,
  type EtatMemoire,
  type IdPhase,
  type Jour,
  type PointChemin,
  type SeancePrevue,
  type TypeActivite
} from '$lib/types';
import { GESTES_ECRITS_ORAUX, type Contexte } from './contexte';
import { idSeance } from './historique';
import { MINUTES_REVISION_NOTION, estNotion, idNotion } from './memoire';

export interface Remediation {
  notion: string;
  /** 1 : autre explication ; 2 : exemple plus simple ; 3 : prérequis le plus faible. */
  niveau: 1 | 2 | 3;
  jourEchec: Jour;
  prerequis?: string;
}

export interface Commande {
  jour: Jour;
  type: PointChemin['type'];
  phase: IdPhase;
  /** Index de l'étape dans `ctx.etapes`. */
  etape: number;
  notion: string;
  /** Notions nouvelles en plus de la principale (fiches seulement). */
  secondaires: string[];
  /**
   * Notions de l'étape sans séance dédiée (temps trop court) : testées dans cette séance, leur fiche
   * ne s'ouvre que si une question est manquée.
   */
  aTester?: string[];
  budget: number;
  /** Minutes au plus pour les révisions espacées. */
  capRevisions: number;
  raison: string;
  remediation?: Remediation;
  /** Rang du jour dans la phase : fait alterner annale, démonstration et oral. */
  rotation: number;
  /** Séance tirée d'un sujet officiel, en temps limité : le sujet et les questions à traiter, dans l'ordre. */
  annale?: { id: string; questions: string[] };
}

export interface Ressources {
  cartes: EtatMemoire[];
  notionsDues: EtatMemoire[];
  erreurs: ErreurCarnet[];
  geste: boolean;
  /** Activités déjà prévues les jours précédents (pour varier). */
  utilisees: Set<string>;
  introduites: Set<string>;
}

export const RESSOURCES_VIDES = (): Ressources => ({ cartes: [], notionsDues: [], erreurs: [], geste: false, utilisees: new Set(), introduites: new Set() });

export interface Composition {
  seance: SeancePrevue;
  cartes: Set<string>;
  notions: Set<string>;
  erreurs: Set<string>;
  /** La séance contient une activité de rédaction ou d'oral. */
  geste: boolean;
}

/** Minutes de lecture d'une fiche selon le budget du jour. */
export function minutesFiche(budget: number): number {
  return Math.min(15, Math.max(5, Math.round((budget * 0.25) / 5) * 5));
}

const plafond5 = (m: number) => Math.max(5, Math.ceil(m / 5) * 5);
const minutesActs = (acts: Activite[]) => Math.ceil(acts.reduce((s, a) => s + a.dureeMinutes, 0));

/**
 * Difficulté visée selon la faiblesse de la notion. Niveau concours d'abord : une notion non abordée
 * (faiblesse 1) commence à 2 ; on ne redescend à 1 qu'après des échecs répétés (faiblesse ≥ 1,3).
 */
export function difficulteCible(faiblesse: number): number {
  return faiblesse >= 1.3 ? 1 : faiblesse >= 0.4 ? 2 : 3;
}

/** Activités propres à l'enseignement (dossier, leçon, entretien) : hors des chemins de mathématiques seules. */
export const TYPES_ENSEIGNER: readonly TypeActivite[] = ['analyse-production', 'oral-lecon', 'oral-exercice', 'entretien'];

/** Minutes du rappel de cours d'une notion du lycée (pas de découverte). */
export const MINUTES_RAPPEL = 5;

/** Questions du test posé avant la fiche : courtes, à réponse immédiate. */
export const TYPES_TEST: readonly TypeActivite[] = ['qcm', 'vrai-faux'];
/** Vrais exercices de niveau concours, à privilégier une fois le test passé. */
export const TYPES_EXERCICES: readonly TypeActivite[] = ['demonstration', 'contre-exemple', 'critique', 'calcul', 'annale-question'];
/** Part du temps de la séance laissée au test, au plus. */
const PART_TEST = 0.35;
/** Minutes gardées pour les exercices après le test et la fiche (une démonstration tient en 25 min). */
const MINUTES_EXERCICES = 25;

/** Préférence des exercices après un test : les vrais exercices (ou productions d'élèves, oral) d'abord, au moins de difficulté 2. */
export const preferenceExercices = (a: Activite): number =>
  (TYPES_EXERCICES.includes(a.type) || TYPES_ENSEIGNER.includes(a.type) ? 4 : a.type === 'vrai-faux' ? 1 : 0) + (a.type === 'demonstration' || a.type === 'annale-question' ? 1 : 0) + (a.difficulte >= 2 ? 1 : 0);

/** Exercices classés : jamais faits ni prévus d'abord, puis proches de la difficulté visée, puis courts. */
interface Classee {
  a: Activite;
  deja: number;
  pref: number;
  ecart: number;
}

/** Clés de tri calculées une seule fois par activité (le plan compose ~100 séances). */
function decorer(ctx: Contexte, acts: Activite[], jour: Jour, utilisees: Set<string>, cible: number, preferer?: (a: Activite) => number): Classee[] {
  return acts.map((a) => {
    const p = ctx.premiereTentative(a.id);
    return { a, deja: (p != null && p < jour) || utilisees.has(a.id) ? 1 : 0, pref: preferer ? preferer(a) : 0, ecart: Math.abs(a.difficulte - cible) };
  });
}

const comparerClassees = (x: Classee, y: Classee) =>
  x.deja - y.deja || y.pref - x.pref || x.ecart - y.ecart || x.a.dureeMinutes - y.a.dureeMinutes || x.a.id.localeCompare(y.a.id);

function classer(ctx: Contexte, acts: Activite[], jour: Jour, utilisees: Set<string>, cible: number, preferer?: (a: Activite) => number): Activite[] {
  return decorer(ctx, acts, jour, utilisees, cible, preferer).sort(comparerClassees).map((x) => x.a);
}

/** Premier élément de `classer`, sans trier toute la liste. */
function meilleur(ctx: Contexte, acts: Activite[], jour: Jour, utilisees: Set<string>, cible: number, preferer?: (a: Activite) => number): Activite | undefined {
  let m: Classee | undefined;
  for (const x of decorer(ctx, acts, jour, utilisees, cible, preferer)) if (!m || comparerClassees(x, m) < 0) m = x;
  return m?.a;
}

function detailActivite(ctx: Contexte, a: Activite): string {
  if (a.type === 'qcm') return `QCM — ${ctx.notion(a.notions[0])?.titre ?? ''}`;
  if (a.type === 'flashcard') return a.recto;
  return a.titre;
}

function etapeExercices(ctx: Contexte, acts: Activite[], titre?: string, notion?: string): EtapeSeance {
  const types = new Set(acts.map((a) => a.type));
  const t = types.size === 1 ? acts[0].type : undefined;
  return {
    type: 'exercice',
    titre: titre ?? (t ? LIBELLES_ACTIVITES[t] : 'Exercices'),
    detail: acts.length === 1 ? detailActivite(ctx, acts[0]) : `${acts.length} activités`,
    minutes: minutesActs(acts),
    activites: acts.map((a) => a.id),
    typeActivite: t,
    ...(notion ? { notion } : {})
  };
}

const pluriel = (n: number, mot: string) => `${n} ${mot}${n > 1 ? 's' : ''}`;

export function composerSeance(ctx: Contexte, c: Commande, r: Ressources): Composition {
  const { jour, budget } = c;
  const notion = ctx.notion(c.notion)!;
  // Chemin « enseigner » (écrit 2, leçon, entretien) : productions d'élèves, oral, critique d'abord.
  const enseigner = ctx.chemin.angle === 'enseigner';
  // Chemin de mathématiques visant une seule épreuve (écrit 1) : pas d'activité propre à l'enseignement.
  const avecPropres = enseigner || ctx.chemin.epreuves.length !== 1;
  const preferenceChemin = enseigner ? (a: Activite) => (TYPES_ENSEIGNER.includes(a.type) || a.type === 'critique' ? 2 : 0) + (a.geste === 'expliquer-oral' ? 1 : 0) : undefined;
  const fiche = minutesFiche(budget);
  // Lycée utile au concours : rappel court de la fiche (la notion principale décide du ton de la séance).
  const enRappel = (id: string) => !enseigner && ctx.rappels.has(id);
  const rappel = c.type === 'nouveaute' && enRappel(c.notion);
  const minutesFicheDe = (id: string) => (enRappel(id) ? MINUTES_RAPPEL : fiche);
  // Chemin de mathématiques : se tester d'abord, la fiche seulement si besoin, puis de vrais exercices.
  const aTester = (c.aTester ?? []).filter((id) => id !== c.notion && !c.secondaires.includes(id) && ctx.notion(id));
  let testerDabord = c.type === 'nouveaute' && !enseigner;
  const etapes: EtapeSeance[] = [];
  const dansSeance = new Set<string>();
  const res = { cartes: new Set<string>(), notions: new Set<string>(), erreurs: new Set<string>(), geste: false };
  let reste = budget;
  const prendre = (a: Activite) => {
    dansSeance.add(a.id);
    if (GESTES_ECRITS_ORAUX.includes(a.geste)) res.geste = true;
  };
  // Une activité ne mobilise que des notions déjà introduites (ou introduites aujourd'hui).
  const permise = (n: string) => r.introduites.has(n) || n === c.notion || c.secondaires.includes(n) || aTester.includes(n) || ctx.horsChemin(n);
  const libre = (a: Activite) => !dansSeance.has(a.id) && a.notions.every(permise) && (avecPropres || !TYPES_ENSEIGNER.includes(a.type)) && ctx.pourLeChemin(a);

  // Place gardée pour le cœur de la séance (fiche ou premier exercice).
  const coeur = testerDabord
    ? Math.min(reste, MINUTES_EXERCICES)
    : c.type === 'nouveaute'
      ? Math.min(reste, [c.notion, ...c.secondaires].reduce((t, id) => t + minutesFicheDe(id), 0))
      : Math.min(reste, 5);
  const capRev = c.type === 'reprise' ? Math.max(0, budget - coeur) : Math.min(c.capRevisions, Math.max(0, budget - coeur));

  // 1. Révisions : cartes une à une…
  const cartes: Activite[] = [];
  let tCartes = 0;
  for (const m of r.cartes) {
    const a = ctx.e.base.activites.get(m.id);
    if (!a || a.type !== 'flashcard' || dansSeance.has(a.id)) continue;
    if (plafond5(tCartes + a.dureeMinutes) > capRev) break;
    cartes.push(a);
    tCartes += a.dureeMinutes;
    res.cartes.add(m.id);
    dansSeance.add(a.id);
  }
  if (cartes.length) {
    const m = plafond5(tCartes);
    etapes.push({ type: 'rappel', titre: 'Rappel', detail: pluriel(cartes.length, 'carte'), minutes: m, activites: cartes.map((a) => a.id), typeActivite: 'flashcard' });
    reste -= m;
  }
  // … puis notions arrivées à échéance, chacune par un exercice court.
  const revues: Activite[] = [];
  let tRev = 0;
  const capNotions = capRev - (budget - reste);
  for (const m of r.notionsDues) {
    const id = idNotion(m.id);
    if (id === c.notion || !estNotion(m.id)) continue;
    const ex = meilleur(ctx, ctx.exercices(id).filter(libre), jour, r.utilisees, difficulteCible(ctx.faiblesse(id)), (a) => -a.dureeMinutes);
    const duree = ex ? ex.dureeMinutes : MINUTES_REVISION_NOTION;
    if (Math.ceil(tRev + duree) > capNotions) continue;
    res.notions.add(m.id);
    if (ex) {
      revues.push(ex);
      prendre(ex);
      tRev += duree;
    }
  }
  if (revues.length) {
    const titres = [...new Set(revues.map((a) => ctx.notion(a.notions[0])?.titre ?? ''))];
    etapes.push({
      type: 'revision',
      titre: 'Révision',
      detail: titres.length === 1 ? titres[0] : pluriel(titres.length, 'notion'),
      minutes: minutesActs(revues),
      activites: revues.map((a) => a.id)
    });
    reste -= minutesActs(revues);
  }

  // 2. Erreurs à retenter (deux au plus), puis remédiation.
  const aRetenter: Activite[] = [];
  for (const x of r.erreurs) {
    if (aRetenter.length >= 2) break;
    const a = x.aRetenter ? ctx.e.base.activites.get(x.aRetenter) : undefined;
    if (!a || dansSeance.has(a.id) || minutesActs([...aRetenter, a]) > reste - coeur) continue;
    aRetenter.push(a);
    prendre(a);
    res.erreurs.add(x.id);
  }
  if (aRetenter.length) {
    const m = minutesActs(aRetenter);
    etapes.push({ type: 'reprise', titre: 'Reprise', detail: `${pluriel(aRetenter.length, 'erreur')} à retenter`, minutes: m, activites: aRetenter.map((a) => a.id) });
    reste -= m;
  }
  if (c.remediation && c.remediation.niveau < 3) {
    const s = c.remediation.notion;
    const titre = ctx.notion(s)?.titre ?? s;
    const echouees = new Set((ctx.h.parNotion.get(s) ?? []).filter((t) => t.resultat === 'echoue').map((t) => t.activiteId));
    const candidates = ctx.exercices(s).filter((a) => libre(a) && !echouees.has(a.id));
    if (c.remediation.niveau === 1) {
      const verif = meilleur(ctx, candidates.filter((a) => ['qcm', 'vrai-faux', 'critique', 'contre-exemple'].includes(a.type)), jour, r.utilisees, 1);
      const acts = verif && verif.dureeMinutes <= reste - 5 ? [verif] : [];
      acts.forEach(prendre);
      const m = Math.min(reste, 5 + minutesActs(acts));
      etapes.push({
        type: 'reprise',
        titre: 'Autre explication',
        detail: `${titre} : la fiche sous un autre angle${acts.length ? ', puis une question pour vérifier' : ''}`,
        minutes: m,
        activites: [`notion:${s}`, ...acts.map((a) => a.id)],
        notion: s,
        remediation: 'autre-explication'
      });
      reste -= m;
    } else {
      const simple = [...candidates].sort((a, b) => a.difficulte - b.difficulte || a.dureeMinutes - b.dureeMinutes || a.id.localeCompare(b.id))[0];
      if (simple && simple.dureeMinutes <= reste) {
        prendre(simple);
        etapes.push({
          type: 'reprise',
          titre: 'Exemple plus simple',
          detail: `${titre} : ${detailActivite(ctx, simple)}`,
          minutes: minutesActs([simple]),
          activites: [simple.id],
          notion: s,
          remediation: 'exemple-simple'
        });
        reste -= minutesActs([simple]);
      }
    }
  }

  // 3. Cœur de la séance. Niveau concours : une notion nouvelle commence à la difficulté 2.
  const cible = c.type === 'nouveaute' ? 2 : difficulteCible(ctx.faiblesse(c.notion));
  const ajouterExercices = (ids: string[], max: number, preferer = preferenceChemin, titre?: string, rem?: EtapeSeance['remediation']) => {
    const choisis: Activite[] = [];
    for (const id of ids) {
      for (const a of classer(ctx, ctx.exercices(id).filter(libre), jour, r.utilisees, cible, preferer)) {
        if (choisis.length >= max) break;
        if (minutesActs([...choisis, a]) > reste || dansSeance.has(a.id)) continue;
        choisis.push(a);
        prendre(a);
      }
    }
    if (choisis.length) {
      const et = etapeExercices(ctx, choisis, titre);
      if (rem) et.remediation = rem;
      etapes.push(et);
      reste -= et.minutes;
    }
    return choisis.length;
  };

  // Test : deux questions par notion (la principale, les fiches du jour, puis les notions à tester).
  const test: Activite[] = [];
  if (testerDabord) {
    const ids = [c.notion, ...c.secondaires, ...aTester];
    // Au moins une question par notion testée ; la part du test grandit avec le nombre de notions,
    // sans prendre le temps gardé pour les exercices.
    const plafond = Math.max(6, Math.min(reste - MINUTES_EXERCICES - 5, Math.max(Math.round(budget * PART_TEST), 3 * ids.length)));
    for (let tour = 0; tour < 2; tour++) {
      for (const id of ids) {
        const pool = ctx.exercices(id).filter((a) => libre(a) && TYPES_TEST.includes(a.type) && a.notions[0] === id && a.dureeMinutes <= 6);
        const a = meilleur(ctx, pool, jour, r.utilisees, 2, (x) => (x.type === 'qcm' ? 2 : 0) + (x.difficulte >= 2 ? 1 : 0));
        if (!a || (test.length > 0 && minutesActs([...test, a]) > plafond)) continue;
        test.push(a);
        prendre(a);
      }
    }
    // Sans question disponible, la séance garde sa forme habituelle (fiche puis exercices).
    if (!test.length) testerDabord = false;
    else {
      test.sort((x, y) => ids.indexOf(x.notions[0]) - ids.indexOf(y.notions[0]));
      const nb = new Set(test.map((a) => a.notions[0])).size;
      const m = minutesActs(test);
      etapes.push({
        type: 'test',
        titre: 'Te tester',
        detail: `${pluriel(test.length, 'question')} sur ${pluriel(nb, 'notion')}, avant toute fiche`,
        minutes: m,
        activites: test.map((a) => a.id),
        ...(test.every((a) => a.type === 'qcm') ? { typeActivite: 'qcm' as const } : {})
      });
      reste -= m;
    }
  }

  if (c.type === 'nouveaute' && testerDabord) {
    // Fiches : celles du jour et celles des notions à tester. Une notion testée et réussie voit sa fiche
    // sautée ; une notion sans question garde sa fiche (c'est alors sa seule place dans le chemin).
    const ids = [c.notion, ...c.secondaires, ...aTester];
    const titres = ids.map((id) => ctx.notion(id)?.titre ?? id);
    const m = Math.min(reste, MINUTES_RAPPEL);
    etapes.push({
      type: 'nouveaute',
      titre: rappel ? 'Rappel si besoin' : 'Fiche si besoin',
      detail: `${titres.length === 1 ? `Fiche : ${titres[0]}` : titres.length === 2 ? `Fiches : ${titres.join(', ')}` : `${titres.length} fiches`}, seulement pour une question manquée`,
      minutes: m,
      activites: ids.map((id) => `notion:${id}`),
      siBesoin: true
    });
    reste -= m;
    ajouterExercices([c.notion, ...c.secondaires], 2, preferenceExercices);
  } else if (c.type === 'nouveaute') {
    const ids = [c.notion, ...c.secondaires];
    const m = Math.min(reste, ids.reduce((t, id) => t + minutesFicheDe(id), 0));
    const titres = ids.map((id) => ctx.notion(id)?.titre ?? id);
    const fiches = titres.length === 1 ? `Fiche : ${titres[0]}` : `Fiches : ${titres.join(', puis ')}`;
    const aEnseigner = enseigner && notion.domaine !== 'didactique';
    etapes.push({
      type: 'nouveaute',
      titre: rappel ? 'Rappel de cours' : aEnseigner ? 'Enseigner la notion' : 'Nouveauté',
      detail: rappel ? `${fiches}, en bref` : aEnseigner ? `${fiches}, sous l'angle de son enseignement` : fiches,
      minutes: m,
      activites: ids.map((id) => `notion:${id}`)
    });
    reste -= m;
    // Lycée en rappel : on passe vite aux démonstrations et aux exercices de niveau concours.
    if (rappel) ajouterExercices([c.notion], 2, (a) => (a.type === 'demonstration' || a.type === 'annale-question' ? 2 : 0) + (a.difficulte >= 2 ? 1 : 0));
    else ajouterExercices([c.notion], 1);
  } else if (c.type === 'bilan') {
    const et = ctx.etapes[c.etape];
    const vues = et.notions.filter((n) => r.introduites.has(n));
    const choisis: Activite[] = [];
    // Tour par tour sur les notions de l'étape : d'abord un QCM chacune, puis des exercices courts.
    const files = (vues.length ? vues : et.notions).map((n) => {
      const acts = ctx.exercices(n).filter((x) => libre(x) && x.notions.every((m) => et.notions.includes(m)));
      return [...classer(ctx, acts.filter((x) => x.type === 'qcm'), jour, r.utilisees, 2), ...classer(ctx, acts.filter((x) => x.type !== 'qcm'), jour, r.utilisees, 2, (x) => -x.dureeMinutes)];
    });
    for (let ajout = true; ajout; ) {
      ajout = false;
      for (const file of files) {
        while (file.length && (dansSeance.has(file[0].id) || minutesActs([...choisis, file[0]]) > reste)) file.shift();
        const a = file.shift();
        if (!a) continue;
        choisis.push(a);
        prendre(a);
        ajout = true;
      }
    }
    if (choisis.length) {
      const m = minutesActs(choisis);
      const nb = new Set(choisis.map((a) => a.notions[0])).size;
      etapes.push({
        type: 'bilan',
        titre: "Bilan d'étape",
        detail: `${pluriel(choisis.length, 'question')} sur ${pluriel(nb, 'notion')}`,
        minutes: m,
        activites: choisis.map((a) => a.id),
        typeActivite: choisis.every((a) => a.type === 'qcm') ? 'qcm' : undefined
      });
      reste -= m;
    }
  } else if (c.annale) {
    // Sujet officiel en temps limité : ses questions dans l'ordre, autant que le temps le permet (une au moins).
    const choisies: Activite[] = [];
    for (const id of c.annale.questions) {
      const a = ctx.e.base.activites.get(id);
      if (!a || dansSeance.has(a.id)) continue;
      if (choisies.length && minutesActs([...choisies, a]) > reste) break;
      choisies.push(a);
      prendre(a);
    }
    if (choisies.length) {
      const sujet = ctx.e.base.annales?.get(c.annale.id);
      const m = minutesActs(choisies);
      etapes.push({
        type: 'exercice',
        titre: 'Sujet en temps limité',
        detail: `${sujet?.session ? `Session ${sujet.session}` : 'Sujet officiel'} — ${pluriel(choisies.length, 'question')}, ${m} min`,
        minutes: m,
        activites: choisies.map((a) => a.id),
        typeActivite: 'annale-question'
      });
      reste -= m;
    }
  } else if (c.phase === 'sujets' || c.phase === 'croiser') {
    const rotationCroiser: TypeActivite[][] = enseigner
      ? [ctx.profil.activitesPropres, ['annale-question'], ['critique']]
      : avecPropres
        ? [['annale-question'], ['demonstration'], ctx.profil.activitesPropres]
        : [['annale-question'], ['demonstration'], ['critique', 'contre-exemple', 'vrai-faux']];
    const domaine = notion.domaine;
    const approfondir = (preferes: TypeActivite[], titre?: string) => {
      const essais = [preferes, ...rotationCroiser.filter((l) => l !== preferes)];
      for (const liste of essais) {
        const pool = liste.flatMap((t) => ctx.parType.get(t) ?? []);
        // Déjà introduites (plus strict que `libre`) : les tests les moins coûteux d'abord, le pool est grand.
        const ok = pool.filter((a) => a.dureeMinutes <= reste && !dansSeance.has(a.id) && ctx.pourLeChemin(a) && a.notions.every((n) => r.introduites.has(n) || ctx.horsChemin(n)));
        const score = (a: Activite) => (a.notions.includes(c.notion) ? 2 : 0) + (a.notions.some((n) => ctx.notion(n)?.domaine === domaine) ? 1 : 0);
        const a = meilleur(ctx, ok, jour, r.utilisees, 2, score);
        if (!a) continue;
        prendre(a);
        const et = etapeExercices(ctx, [a], a.type === 'annale-question' ? "Question d'annale" : titre);
        if (a.type === 'annale-question' && c.phase === 'sujets') et.detail = `En temps limité — ${et.detail}`;
        etapes.push(et);
        reste -= et.minutes;
        return true;
      }
      return false;
    };
    if (c.phase === 'sujets') {
      approfondir(['annale-question']);
      ajouterExercices([c.notion], 1, (a) => (a.notions.length > 1 ? 1 : 0), 'Reprise ciblée');
      if (c.rotation % 2 === 0) approfondir(avecPropres ? ctx.profil.activitesPropres : ['demonstration']);
    } else {
      ajouterExercices([c.notion], 1, (a) => (a.notions.length > 1 ? 2 : 0) + (a.type === 'demonstration' || a.type === 'annale-question' ? 1 : 0));
      approfondir(rotationCroiser[c.rotation % 3]);
    }
  } else {
    // Révision (Découvrir, reprise, prérequis).
    ajouterExercices([c.notion], c.type === 'reprise' ? 1 : 2, undefined, undefined, c.remediation?.niveau === 3 ? 'prerequis' : undefined);
  }
  // Rien sur la notion principale (contenus encore minces) : on relit sa fiche.
  const surPrincipale = etapes.some((x) => x.type === 'nouveaute' || x.type === 'bilan' || x.activites.some((id) => ctx.e.base.activites.get(id)?.notions.includes(c.notion)));
  if (!surPrincipale && reste >= 5) {
    const m = Math.min(reste, minutesFiche(budget));
    etapes.push({ type: 'revision', titre: 'Relecture', detail: `Fiche : ${notion.titre}`, minutes: m, activites: [`notion:${c.notion}`], notion: c.notion });
    reste -= m;
  }

  // 4. Geste (rédaction, oral) si la semaine en manque.
  if (r.geste && !res.geste && c.type !== 'reprise' && !c.annale) {
    const proches = [c.notion, ...(ctx.etapes[c.etape]?.notions ?? []).filter((n) => r.introduites.has(n) && n !== c.notion)];
    for (const id of proches) {
      const a = meilleur(ctx, ctx.exercices(id).filter((x) => libre(x) && GESTES_ECRITS_ORAUX.includes(x.geste) && x.dureeMinutes <= reste), jour, r.utilisees, cible);
      if (!a) continue;
      prendre(a);
      etapes.push(etapeExercices(ctx, [a], a.geste === 'rediger-preuve' ? 'Rédaction' : 'Oral', a.notions[0] !== c.notion ? a.notions[0] : undefined));
      reste -= minutesActs([a]);
      break;
    }
  }

  // 5. Remplir le budget avec d'autres exercices de la notion (puis des fiches du jour).
  if (reste >= 3 && c.type !== 'bilan' && !c.annale) {
    // La notion principale d'abord, puis les fiches du jour, puis les notions déjà vues de l'étape.
    const voisines = (ctx.etapes[c.etape]?.notions ?? []).filter((n) => n !== c.notion && r.introduites.has(n));
    const autres = c.type === 'reprise' ? [c.notion] : [c.notion, ...c.secondaires, ...voisines];
    const choisis: Activite[] = [];
    for (const id of autres) {
      for (const a of classer(ctx, ctx.exercices(id).filter(libre), jour, r.utilisees, cible, testerDabord ? preferenceExercices : undefined)) {
        if (minutesActs([...choisis, a]) > reste) continue;
        choisis.push(a);
        prendre(a);
      }
    }
    if (choisis.length) {
      // On complète la première étape d'exercices ordinaire de la séance, s'il y en a une.
      const i = etapes.findIndex((x) => x.type === 'exercice' && !x.remediation && !x.notion && !['Rédaction', 'Oral', "Question d'annale"].includes(x.titre));
      if (i >= 0) etapes[i] = etapeExercices(ctx, [...etapes[i].activites.map((id) => ctx.e.base.activites.get(id)!), ...choisis], etapes[i].titre === 'Reprise ciblée' ? 'Reprise ciblée' : undefined);
      else etapes.push(etapeExercices(ctx, choisis));
      reste = budget - etapes.reduce((s, x) => s + x.minutes, 0);
    }
  }

  // Avec un test, la séance garde ses cinq temps : révisions, test, fiche si besoin, exercices, rédaction.
  const finales = limiterEtapes(etapes, test.length ? 5 : 4);
  const sujet = c.annale ? ctx.e.base.annales?.get(c.annale.id) : undefined;
  const titre = c.type === 'bilan' ? `Bilan : ${ctx.etapes[c.etape].titre}` : c.annale ? `Sujet ${sujet?.session ?? ''} en temps limité`.replace('  ', ' ') : notion.titre;
  const seance: SeancePrevue = {
    id: idSeance(jour),
    jour,
    notionPrincipale: c.notion,
    titre,
    domaine: notion.domaine,
    etapeId: ctx.etapes[c.etape]?.id ?? '',
    minutes: finales.reduce((s, x) => s + x.minutes, 0),
    etapes: finales,
    raison: c.raison,
    statut: 'prevue',
    type: c.type,
    phase: c.phase,
    budget
  };
  if (c.secondaires.length) seance.notionsSecondaires = [...c.secondaires];
  if (c.annale) seance.annale = c.annale.id;
  return { seance, ...res };
}

/** Quatre étapes au plus : on fusionne les révisions avec le rappel, puis les exercices voisins. */
export function limiterEtapes(etapes: EtapeSeance[], max = 4): EtapeSeance[] {
  let res = [...etapes];
  const fusion = (a: EtapeSeance, b: EtapeSeance, titre: string): EtapeSeance => ({
    type: a.type,
    titre,
    detail: `${a.detail} · ${b.detail}`,
    minutes: a.minutes + b.minutes,
    activites: [...a.activites, ...b.activites],
    ...(a.typeActivite && a.typeActivite === b.typeActivite ? { typeActivite: a.typeActivite } : {})
  });
  const iRappel = res.findIndex((x) => x.type === 'rappel');
  const iRevision = res.findIndex((x) => x.type === 'revision' && !x.notion);
  if (res.length > max && iRappel >= 0 && iRevision >= 0) {
    res[iRappel] = fusion(res[iRappel], res[iRevision], 'Révisions');
    res.splice(iRevision, 1);
  }
  const iReprises = res.map((x, i) => (x.type === 'reprise' ? i : -1)).filter((i) => i >= 0);
  if (res.length > max && iReprises.length >= 2) {
    const [a, b] = iReprises;
    res[a] = { ...fusion(res[a], res[b], 'Reprise'), ...(res[b].remediation ? { remediation: res[b].remediation, notion: res[b].notion } : {}) };
    res.splice(b, 1);
  }
  for (let i = res.length - 1; res.length > max && i > 0; i--) {
    if (res[i].type === 'exercice' && res[i - 1].type === 'exercice') {
      res[i - 1] = fusion(res[i - 1], res[i], 'Exercices');
      res.splice(i, 1);
    }
  }
  if (res.length > max) res = res.slice(0, max);
  return res;
}
