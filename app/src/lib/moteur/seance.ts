/**
 * Assemblage d'une séance (échelle micro, docs/04 § 4.2), dans cet ordre de priorité :
 * 1. révisions arrivées à échéance (cartes une à une, notions par un exercice), ≤ ~40 % du temps ;
 * 2. erreurs à retenter dont la date est venue (et remédiation après deux échecs) ;
 * 3. la nouveauté ou le travail prévu par la phase, sur une seule notion principale ;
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
  budget: number;
  /** Minutes au plus pour les révisions espacées. */
  capRevisions: number;
  raison: string;
  remediation?: Remediation;
  /** Rang du jour dans la phase : fait alterner annale, démonstration et oral. */
  rotation: number;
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

/** Difficulté visée selon la faiblesse de la notion. */
function difficulteCible(faiblesse: number): number {
  return faiblesse >= 0.8 ? 1 : faiblesse >= 0.4 ? 2 : 3;
}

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
  const etapes: EtapeSeance[] = [];
  const dansSeance = new Set<string>();
  const res = { cartes: new Set<string>(), notions: new Set<string>(), erreurs: new Set<string>(), geste: false };
  let reste = budget;
  const prendre = (a: Activite) => {
    dansSeance.add(a.id);
    if (GESTES_ECRITS_ORAUX.includes(a.geste)) res.geste = true;
  };
  // Une activité ne mobilise que des notions déjà introduites (ou introduites aujourd'hui).
  const permise = (n: string) => r.introduites.has(n) || n === c.notion || c.secondaires.includes(n) || !ctx.rang.has(n);
  const libre = (a: Activite) => !dansSeance.has(a.id) && a.notions.every(permise);

  // Place gardée pour le cœur de la séance (fiche ou premier exercice).
  const fiche = minutesFiche(budget);
  const coeur = c.type === 'nouveaute' ? Math.min(reste, fiche * (1 + c.secondaires.length)) : Math.min(reste, 5);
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

  // 3. Cœur de la séance.
  const cible = c.type === 'nouveaute' ? 1 : difficulteCible(ctx.faiblesse(c.notion));
  const ajouterExercices = (ids: string[], max: number, preferer?: (a: Activite) => number, titre?: string, rem?: EtapeSeance['remediation']) => {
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

  if (c.type === 'nouveaute') {
    const ids = [c.notion, ...c.secondaires];
    const m = Math.min(reste, fiche * ids.length);
    const titres = ids.map((id) => ctx.notion(id)?.titre ?? id);
    etapes.push({
      type: 'nouveaute',
      titre: 'Nouveauté',
      detail: titres.length === 1 ? `Fiche : ${titres[0]}` : `Fiches : ${titres.join(', puis ')}`,
      minutes: m,
      activites: ids.map((id) => `notion:${id}`)
    });
    reste -= m;
    ajouterExercices([c.notion], 1);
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
  } else if (c.phase === 'sujets' || c.phase === 'croiser') {
    const rotationCroiser: TypeActivite[][] = [['annale-question'], ['demonstration'], ctx.profil.activitesPropres];
    const domaine = notion.domaine;
    const approfondir = (preferes: TypeActivite[], titre?: string) => {
      const essais = [preferes, ...rotationCroiser.filter((l) => l !== preferes)];
      for (const liste of essais) {
        const pool = liste.flatMap((t) => ctx.parType.get(t) ?? []);
        // Déjà introduites (plus strict que `libre`) : les tests les moins coûteux d'abord, le pool est grand.
        const ok = pool.filter((a) => a.dureeMinutes <= reste && !dansSeance.has(a.id) && a.notions.every((n) => r.introduites.has(n) || !ctx.rang.has(n)));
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
      if (c.rotation % 2 === 0) approfondir(ctx.profil.activitesPropres);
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
  if (r.geste && !res.geste && c.type !== 'reprise') {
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
  if (reste >= 3 && c.type !== 'bilan') {
    // La notion principale d'abord, puis les fiches du jour, puis les notions déjà vues de l'étape.
    const voisines = (ctx.etapes[c.etape]?.notions ?? []).filter((n) => n !== c.notion && r.introduites.has(n));
    const autres = c.type === 'reprise' ? [c.notion] : [c.notion, ...c.secondaires, ...voisines];
    const choisis: Activite[] = [];
    for (const id of autres) {
      for (const a of classer(ctx, ctx.exercices(id).filter(libre), jour, r.utilisees, cible)) {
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

  const finales = limiterEtapes(etapes);
  const titre = c.type === 'bilan' ? `Bilan : ${ctx.etapes[c.etape].titre}` : notion.titre;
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
