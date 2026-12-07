/**
 * Progression (docs/04 § 4.5) et régularité.
 *
 * Pour chaque couple (notion, geste), le niveau est fondé sur la meilleure preuve :
 * - Abordé : au moins une tentative ;
 * - En cours : réussite aidée, ou réussite seule sur un exercice déjà vu ou trop tôt après le cours ;
 * - Acquis : réussite seule, sur un exercice inédit, au moins 3 jours après la dernière exposition,
 *   sans échec depuis (un échec fait redescendre à « En cours »).
 */
import {
  DOMAINES,
  GESTES,
  type CaseRegularite,
  type Domaine,
  type Geste,
  type Jour,
  type JustificationNiveau,
  type NiveauMaitrise,
  type Progression,
  type Tentative
} from '$lib/types';
import { ajouterJours, formatCourt, lundiDe } from '$lib/outils/dates';
import type { EntreeMoteur } from './contrat';
import { estJourDeSeance } from './calendrier';
import { echecsConsecutifs, indexerHistorique, seanceFaite } from './historique';
import { filtrePerimetre } from './perimetre';
import { dateCourte, point } from './raisons';

const RANG: Record<NiveauMaitrise, number> = { 'non-aborde': 0, aborde: 1, 'en-cours': 2, acquis: 3 };

/** Délai minimal (jours depuis la dernière exposition) pour qu'une réussite prouve la rétention. */
export const DELAI_ACQUIS = 3;

/** Une réussite prouve-t-elle l'acquisition ? */
export function reussiteAcquise(t: Tentative): boolean {
  return t.resultat === 'reussi' && t.autonomie === 'seul' && t.inedit && (t.delaiJours ?? 0) >= DELAI_ACQUIS;
}

/** Niveau prouvé par une suite de tentatives (même couple notion/geste), dans l'ordre chronologique. */
export function niveauDepuis(tentatives: Tentative[]): { niveau: NiveauMaitrise; preuve?: string } {
  const r = niveauDetaille(tentatives);
  return { niveau: r.niveau, preuve: r.preuve?.id };
}

interface Detail {
  niveau: NiveauMaitrise;
  preuve?: Tentative;
  /** Vrai si le niveau vient d'un échec après un acquis. */
  redescendu: boolean;
}

function niveauDetaille(tentatives: Tentative[]): Detail {
  if (tentatives.length === 0) return { niveau: 'non-aborde', redescendu: false };
  let niveau: NiveauMaitrise = 'aborde';
  let preuve = tentatives[0];
  let redescendu = false;
  for (const t of tentatives) {
    if (t.resultat === 'echoue') {
      if (niveau === 'acquis') {
        niveau = 'en-cours';
        preuve = t;
        redescendu = true;
      }
      continue;
    }
    if (t.resultat !== 'reussi') continue;
    const n: NiveauMaitrise = reussiteAcquise(t) ? 'acquis' : 'en-cours';
    if (RANG[n] >= RANG[niveau]) {
      niveau = n;
      preuve = t;
      redescendu = false;
    }
  }
  return { niveau, preuve, redescendu };
}

/** Niveau global d'une notion : le meilleur de ses gestes. */
export function niveauNotion(tentatives: Tentative[]): { niveau: NiveauMaitrise; preuve?: string } {
  const r = meilleurGeste(tentatives);
  return { niveau: r.niveau, preuve: r.preuve?.id };
}

function meilleurGeste(tentatives: Tentative[]): Detail {
  let meilleur: Detail = { niveau: 'non-aborde', redescendu: false };
  for (const g of GESTES) {
    const ts = tentatives.filter((t) => t.geste === g);
    if (!ts.length) continue;
    const r = niveauDetaille(ts);
    if (RANG[r.niveau] > RANG[meilleur.niveau] || (r.niveau === meilleur.niveau && (r.preuve?.instant ?? '') > (meilleur.preuve?.instant ?? ''))) meilleur = r;
  }
  return meilleur;
}

const AIDE: Record<Exclude<Tentative['autonomie'], 'seul'>, string> = {
  indice: 'avec un indice',
  'etape-fragile': "avec l'aide sur l'étape clé",
  corrige: 'après avoir consulté le corrigé'
};

const RESULTAT: Record<Tentative['resultat'], string> = { reussi: 'réussie', partiel: 'en partie réussie', echoue: 'non réussie' };

/** Phrase « pourquoi ce niveau ? ». */
export function texteJustification(d: { niveau: NiveauMaitrise; preuve: Tentative; redescendu?: boolean }): string {
  const t = d.preuve;
  const le = `(${formatCourt(t.jour).toLowerCase()})`;
  if (d.redescendu) return `Échec après un acquis ${le} : à reconsolider.`;
  if (d.niveau === 'acquis') return `Réussi seul, exercice inédit, ${t.delaiJours} jours après la dernière exposition ${le}.`;
  if (d.niveau === 'en-cours') {
    if (t.autonomie !== 'seul') return `Réussi ${AIDE[t.autonomie]} ${le}.`;
    if (!t.inedit) return `Réussi seul, mais sur un exercice déjà vu ${le}.`;
    return `Réussi seul, mais moins de ${DELAI_ACQUIS} jours après le cours ${le}.`;
  }
  return `Première tentative ${RESULTAT[t.resultat]} ${le}.`;
}

function justifier(d: Detail): JustificationNiveau | undefined {
  if (!d.preuve) return undefined;
  return { tentative: d.preuve.id, jour: d.preuve.jour, niveau: d.niveau, texte: texteJustification({ niveau: d.niveau, preuve: d.preuve, redescendu: d.redescendu }) };
}


export function calculerProgression(e: EntreeMoteur): Progression {
  const h = indexerHistorique(e.tentatives, e.statutsSeances, e.horairesSeances);
  const dansPerimetre = filtrePerimetre(e.base, e.reglages);
  const notions: Record<string, NiveauMaitrise> = {};
  const preuves: Record<string, string> = {};
  const justifications: Record<string, JustificationNiveau> = {};
  const matrice = Object.fromEntries(DOMAINES.map((d) => [d, Object.fromEntries(GESTES.map((g) => [g, 'non-aborde']))])) as Record<
    Domaine,
    Record<Geste, NiveauMaitrise>
  >;
  const preuveMatrice = new Map<string, Tentative>();
  const redescendues: { notion: string; jour: Jour }[] = [];

  for (const n of e.base.notions.values()) {
    const ts = h.parNotion.get(n.id) ?? [];
    let meilleur: Detail = { niveau: 'non-aborde', redescendu: false };
    for (const g of GESTES) {
      const tg = ts.filter((t) => t.geste === g);
      if (!tg.length) continue;
      const r = niveauDetaille(tg);
      if (r.redescendu) redescendues.push({ notion: n.id, jour: r.preuve!.jour });
      if (RANG[r.niveau] > RANG[meilleur.niveau] || (r.niveau === meilleur.niveau && (r.preuve?.instant ?? '') > (meilleur.preuve?.instant ?? ''))) meilleur = r;
      // Cellule (domaine, geste) : meilleure preuve, la plus récente à niveau égal.
      const cle = `${n.domaine}:${g}`;
      const actuel = matrice[n.domaine][g];
      const p = preuveMatrice.get(cle);
      if (RANG[r.niveau] > RANG[actuel] || (r.niveau === actuel && r.preuve && (!p || r.preuve.instant > p.instant))) {
        matrice[n.domaine][g] = r.niveau;
        if (r.preuve) {
          preuveMatrice.set(cle, r.preuve);
          preuves[cle] = r.preuve.id;
          justifications[cle] = justifier(r)!;
        }
      }
    }
    notions[n.id] = meilleur.niveau;
    if (meilleur.preuve) {
      preuves[n.id] = meilleur.preuve.id;
      justifications[n.id] = justifier(meilleur)!;
    }
  }

  const domaines = Object.fromEntries(DOMAINES.map((d) => [d, { acquis: 0, enCours: 0, aborde: 0, total: 0 }])) as Progression['domaines'];
  for (const n of e.base.notions.values()) {
    if (!dansPerimetre(n)) continue;
    const c = domaines[n.domaine];
    c.total++;
    if (notions[n.id] === 'acquis') c.acquis++;
    else if (notions[n.id] === 'en-cours') c.enCours++;
    else if (notions[n.id] === 'aborde') c.aborde++;
  }

  // À retravailler : erreurs à retenter, notions en échec répété, acquis perdus.
  const aRetravailler: Progression['aRetravailler'] = [];
  const dejaCibles = new Set<string>();
  const titre = (id: string) => e.base.notions.get(id)?.titre ?? id;
  const erreurs = e.erreurs
    .filter((x) => x.statut === 'active')
    .sort((a, b) => (a.retenterLe ?? a.creeLe).localeCompare(b.retenterLe ?? b.creeLe) || a.id.localeCompare(b.id));
  for (const x of erreurs) {
    const due = !x.retenterLe || x.retenterLe <= e.aujourdhui;
    aRetravailler.push({
      titre: titre(x.notions[0] ?? ''),
      raison: due ? `Erreur du ${dateCourte(x.creeLe)} : à retenter.` : point(`Erreur du ${dateCourte(x.creeLe)} : à retenter le ${dateCourte(x.retenterLe!)}`),
      action: 'Retenter',
      cible: x.aRetenter ?? x.activiteId
    });
    if (x.notions[0]) dejaCibles.add(x.notions[0]);
  }
  for (const [id, ts] of h.parNotion) {
    if (dejaCibles.has(id) || !e.base.notions.has(id)) continue;
    const echecs = echecsConsecutifs(ts);
    if (echecs >= 2) {
      aRetravailler.push({ titre: titre(id), raison: `${echecs} échecs de suite : la notion mérite une autre approche.`, action: 'Revoir la fiche', cible: id });
      dejaCibles.add(id);
    }
  }
  for (const r of redescendues.sort((a, b) => b.jour.localeCompare(a.jour))) {
    if (dejaCibles.has(r.notion)) continue;
    aRetravailler.push({ titre: titre(r.notion), raison: point(`Acquise, puis un échec le ${dateCourte(r.jour)}`), action: "S'entraîner", cible: r.notion });
    dejaCibles.add(r.notion);
  }

  return {
    notions,
    matrice,
    domaines,
    aRetravailler: aRetravailler.slice(0, 5),
    confusionsDepassees: confusionsDepassees(e, h.tentatives),
    preuves,
    justifications
  };
}

/**
 * Une confusion est dépassée quand, après sa dernière apparition (tentative ou erreur du carnet),
 * le candidat a réussi seul une activité qui la met à l'épreuve, ou que l'erreur a été marquée dépassée.
 */
function confusionsDepassees(e: EntreeMoteur, tri: Tentative[]): Progression['confusionsDepassees'] {
  const derniere = new Map<string, Jour>();
  const noter = (c: string, j: Jour) => {
    if ((derniere.get(c) ?? '') < j) derniere.set(c, j);
  };
  for (const t of tri) if (t.resultat !== 'reussi') for (const c of t.confusions) noter(c, t.jour);
  for (const x of e.erreurs) if (x.statut === 'active') for (const c of x.confusions) noter(c, x.creeLe);

  const depuis = new Map<string, Jour>();
  for (const t of tri) {
    if (t.resultat !== 'reussi' || t.autonomie !== 'seul') continue;
    const a = e.base.activites.get(t.activiteId);
    for (const c of a?.confusions ?? []) {
      const d = derniere.get(c);
      if (d && t.jour > d && !depuis.has(c)) depuis.set(c, t.jour);
    }
  }
  const parJour = new Map(tri.map((t) => [t.id, t.jour]));
  for (const x of e.erreurs) {
    if (x.statut !== 'depassee') continue;
    const fin = x.tentatives.map((id) => parJour.get(id)).filter((j): j is Jour => !!j).sort().at(-1) ?? x.retenterLe ?? x.creeLe;
    for (const c of x.confusions) {
      const d = derniere.get(c);
      if (d && d >= fin) continue;
      if (!depuis.has(c) || depuis.get(c)! > fin) depuis.set(c, fin);
    }
  }
  return [...depuis].map(([confusion, j]) => ({ confusion, depuis: j })).sort((a, b) => a.depuis.localeCompare(b.depuis) || a.confusion.localeCompare(b.confusion));
}

/**
 * Une case par jour sur `semaines` semaines, se terminant avec la semaine en cours.
 * `faite` : au moins une séance faite (n'importe quel chemin) ; `libre` : seulement de l'entraînement libre ;
 * `repos` : rien ce jour-là ; `a-venir` : jour de travail prévu plus tard.
 * Les séances n'ont plus de date : un jour sans travail ne compte jamais comme « manqué ».
 */
export function regularite(e: EntreeMoteur, semaines = 12): CaseRegularite[] {
  const h = indexerHistorique(e.tentatives, e.statutsSeances, e.horairesSeances);
  const debut = ajouterJours(lundiDe(e.aujourdhui), -7 * (semaines - 1));
  const res: CaseRegularite[] = [];
  for (let i = 0; i < semaines * 7; i++) {
    const jour = ajouterJours(debut, i);
    const prevu = jour >= e.reglages.dateDebut && estJourDeSeance(e.reglages, jour);
    let etat: CaseRegularite['etat'];
    if (seanceFaite(h, jour)) etat = 'faite';
    else if (h.parJour.has(jour)) etat = 'libre';
    else if (jour === e.aujourdhui) etat = 'aujourdhui';
    else if (jour > e.aujourdhui) etat = prevu ? 'a-venir' : 'repos';
    else etat = 'repos';
    res.push({ jour, etat });
  }
  return res;
}
