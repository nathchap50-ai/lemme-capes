/**
 * Logique des activités, en fonctions pures (testées dans `logique.test.ts`) :
 * aides et autonomie, QCM, choix de l'exercice à retenter, suivi du carnet d'erreurs, séries d'entraînement.
 */
import { activitesDe } from '$lib/contenus/base';
import type { NoteRevision } from '$lib/moteur';
import { ajouterJours, ecartJours } from '$lib/outils/dates';
import type {
  Activite,
  Autonomie,
  BaseContenus,
  Domaine,
  ErreurCarnet,
  EtatMemoire,
  Jour,
  Qcm,
  Resultat,
  Tentative,
  TypeActivite
} from '$lib/types';

/* ---------- Aides et autonomie ---------- */

/** 0 = aucune aide, 1 = un petit indice, 2 = l'étape fragile, 3 = le corrigé complet. */
export type NiveauAide = 0 | 1 | 2 | 3;

export const AUTONOMIES: readonly Autonomie[] = ['seul', 'indice', 'etape-fragile', 'corrige'];

export const LIBELLES_AIDES: Record<NiveauAide, string> = {
  0: 'Aucune aide',
  1: 'Un petit indice',
  2: "L'étape fragile",
  3: 'Le corrigé complet'
};

/** Le degré d'autonomie découle de l'aide la plus forte ouverte avant de répondre. */
export function autonomieDepuisAide(niveau: number): Autonomie {
  return AUTONOMIES[Math.max(0, Math.min(3, Math.round(niveau)))];
}

export function aideDepuisAutonomie(a: Autonomie): NiveauAide {
  return AUTONOMIES.indexOf(a) as NiveauAide;
}

export const LIBELLES_RESULTATS: Record<Resultat, string> = {
  reussi: 'Réussi',
  partiel: 'En partie',
  echoue: 'Pas réussi'
};

/* ---------- Flashcards ---------- */

export const NOTES: readonly { note: NoteRevision; libelle: string; touche: string }[] = [
  { note: 'oublie', libelle: 'Oublié', touche: '1' },
  { note: 'difficile', libelle: 'Difficile', touche: '2' },
  { note: 'bien', libelle: 'Bien', touche: '3' },
  { note: 'facile', libelle: 'Facile', touche: '4' }
];

export function resultatDepuisNote(note: NoteRevision): Resultat {
  return note === 'oublie' ? 'echoue' : note === 'difficile' ? 'partiel' : 'reussi';
}

/** « demain », « dans 4 jours », « dans 3 semaines » : délai avant le prochain retour d'une carte. */
export function delaiLisible(aujourdhui: Jour, echeance: Jour): string {
  const d = ecartJours(aujourdhui, echeance);
  if (d <= 1) return 'demain';
  if (d < 14) return `dans ${d} jours`;
  if (d < 60) return `dans ${Math.round(d / 7)} semaines`;
  return `dans ${Math.round(d / 30)} mois`;
}

/* ---------- QCM ---------- */

export function qcmMultiple(q: Qcm): boolean {
  return q.choix.filter((c) => c.correct).length > 1;
}

/**
 * Exactement les bonnes cases : réussi. Au moins une bonne case et au plus une erreur
 * (QCM à plusieurs réponses) : en partie. Sinon : pas réussi.
 */
export function resultatQcm(q: Qcm, selection: number[]): Resultat {
  const bonnes = new Set(q.choix.flatMap((c, i) => (c.correct ? [i] : [])));
  const choisies = new Set(selection);
  const justes = [...choisies].filter((i) => bonnes.has(i)).length;
  const erreurs = choisies.size - justes + (bonnes.size - justes);
  if (erreurs === 0) return 'reussi';
  if (qcmMultiple(q) && justes > 0 && erreurs <= 1) return 'partiel';
  return 'echoue';
}

/* ---------- Tentatives ---------- */

/** Activité jamais tentée avant maintenant. */
export function estInedit(tentatives: Tentative[], activiteId: string): boolean {
  return !tentatives.some((t) => t.activiteId === activiteId);
}

/** Types qui se travaillent sur papier ou au clavier (réponse rédigée). */
export const TYPES_REDIGES: readonly TypeActivite[] = [
  'vrai-faux',
  'contre-exemple',
  'critique',
  'demonstration',
  'annale-question',
  'analyse-production',
  'oral-lecon',
  'oral-exercice',
  'entretien'
];

/* ---------- Carnet d'erreurs ---------- */

/** Écart minimal (en jours) pour qu'une réussite compte « à distance ». */
export const DISTANCE_MIN_JOURS = 3;

/**
 * Activité à retenter pour une erreur : de préférence inédite, sur une notion commune,
 * du même geste, puis du même type ; à défaut, la même activité.
 */
export function choisirARetenter(
  base: BaseContenus,
  tentatives: Tentative[],
  activite: Activite,
  profil?: string,
  exclure: string[] = []
): string {
  const tentees = new Set(tentatives.map((t) => t.activiteId));
  const candidates = [...new Set(activite.notions.flatMap((n) => activitesDe(base, n, profil)))].filter(
    (a) => a.id !== activite.id && a.type !== 'flashcard' && !exclure.includes(a.id)
  );
  const score = (a: Activite) =>
    (tentees.has(a.id) ? 0 : 8) +
    (a.geste === activite.geste ? 4 : 0) +
    (a.type === activite.type ? 2 : 0) +
    (a.notions[0] === activite.notions[0] ? 1 : 0);
  const meilleure = candidates.sort((a, b) => score(b) - score(a) || a.difficulte - b.difficulte || a.id.localeCompare(b.id))[0];
  return meilleure && !tentees.has(meilleure.id) ? meilleure.id : (meilleure?.id ?? activite.id);
}

/**
 * Effet d'une nouvelle tentative sur une erreur du carnet (ou `null` si elle ne la concerne pas).
 * - Réussite seule, à au moins `DISTANCE_MIN_JOURS` jours de l'erreur : l'erreur est dépassée.
 * - Sinon, on la reprogramme : dans 3 jours, sur une autre activité si possible.
 */
export function erreurApresTentative(
  erreur: ErreurCarnet,
  t: Tentative,
  base: BaseContenus,
  tentatives: Tentative[],
  profil?: string
): Partial<ErreurCarnet> | null {
  if (erreur.statut !== 'active') return null;
  if (t.id === erreur.tentativeId || erreur.tentatives.includes(t.id)) return null;
  const concerne = t.activiteId === erreur.aRetenter || t.activiteId === erreur.activiteId;
  if (!concerne) return null;
  const historique = [...erreur.tentatives, t.id];
  const aDistance = ecartJours(erreur.creeLe, t.jour) >= DISTANCE_MIN_JOURS;
  if (t.resultat === 'reussi' && t.autonomie === 'seul' && aDistance) {
    return { tentatives: historique, statut: 'depassee' };
  }
  const activite = base.activites.get(erreur.activiteId) ?? base.activites.get(t.activiteId);
  const suivante = activite ? choisirARetenter(base, [...tentatives, t], activite, profil, [t.activiteId]) : erreur.aRetenter;
  return {
    tentatives: historique,
    aRetenter: suivante ?? erreur.aRetenter,
    retenterLe: ajouterJours(t.jour, t.resultat === 'reussi' ? DISTANCE_MIN_JOURS : 2)
  };
}

export interface GroupeErreurs {
  cle: string;
  titre: string;
  erreurs: ErreurCarnet[];
}

/** Regroupe les erreurs par notion principale ou par confusion (une erreur sans confusion va dans « Sans étiquette »). */
export function grouperErreurs(erreurs: ErreurCarnet[], par: 'notion' | 'confusion', base: BaseContenus): GroupeErreurs[] {
  const groupes = new Map<string, GroupeErreurs>();
  const ajouter = (cle: string, titre: string, e: ErreurCarnet) => {
    let g = groupes.get(cle);
    if (!g) groupes.set(cle, (g = { cle, titre, erreurs: [] }));
    g.erreurs.push(e);
  };
  for (const e of erreurs) {
    if (par === 'notion') {
      const n = e.notions[0] ?? '';
      ajouter(n, base.notions.get(n)?.titre ?? 'Autres notions', e);
    } else if (e.confusions.length === 0) {
      ajouter('', 'Sans étiquette', e);
    } else {
      for (const c of e.confusions) ajouter(c, base.confusions.get(c)?.libelle ?? c, e);
    }
  }
  return [...groupes.values()].sort((a, b) => (a.cle === '' ? 1 : b.cle === '' ? -1 : a.titre.localeCompare(b.titre, 'fr')));
}

/** Les erreurs actives, celles à retenter aujourd'hui en premier. */
export function trierErreurs(erreurs: ErreurCarnet[]): ErreurCarnet[] {
  return [...erreurs].sort(
    (a, b) => (a.retenterLe ?? '9999').localeCompare(b.retenterLe ?? '9999') || b.creeLe.localeCompare(a.creeLe)
  );
}

/* ---------- Entraînement libre ---------- */

export interface FiltresSerie {
  domaine?: Domaine;
  notions?: string[];
  types?: TypeActivite[];
  minutes: number;
  profil?: string;
}

/** Durée d'une activité dans une série (une carte prend moins d'une minute). */
export function dureeActivite(a: Activite): number {
  return a.type === 'flashcard' ? 0.75 : Math.max(1, a.dureeMinutes);
}

/**
 * Compose une série dans le temps donné : activités jamais tentées d'abord, puis les moins récentes,
 * en alternant les notions ; les cartes sont regroupées en tête.
 */
export function composerSerie(base: BaseContenus, filtres: FiltresSerie, tentatives: Tentative[]): string[] {
  const derniere = new Map<string, string>();
  for (const t of tentatives) derniere.set(t.activiteId, t.instant);
  const pourNotion = (n: string) => activitesDe(base, n, filtres.profil);
  let notions = filtres.notions?.length
    ? filtres.notions
    : [...base.notions.values()].filter((n) => !filtres.domaine || n.domaine === filtres.domaine).map((n) => n.id);
  notions = notions.filter((n) => base.notions.has(n));
  const candidats = [...new Set(notions.flatMap(pourNotion))].filter((a) => !filtres.types?.length || filtres.types.includes(a.type));
  const cle = (a: Activite) => derniere.get(a.id) ?? '';
  candidats.sort((a, b) => cle(a).localeCompare(cle(b)) || a.difficulte - b.difficulte || a.id.localeCompare(b.id));

  // Alternance des notions : on prend tour à tour la meilleure activité de chaque notion.
  const files = new Map<string, Activite[]>();
  for (const a of candidats) {
    const n = a.notions.find((x) => notions.includes(x)) ?? a.notions[0];
    if (!files.has(n)) files.set(n, []);
    files.get(n)!.push(a);
  }
  const ordre: Activite[] = [];
  while ([...files.values()].some((f) => f.length)) for (const f of files.values()) if (f.length) ordre.push(f.shift()!);

  // Dans une série mêlant les types, les cartes ne prennent pas plus du tiers du temps
  // (sinon, avec une carte par notion, une série de domaine ne serait faite que de cartes).
  const melange = ordre.some((a) => a.type !== 'flashcard');
  const plafondCartes = melange ? Math.max(1.5, filtres.minutes / 3) : Infinity;
  const res: Activite[] = [];
  let temps = 0;
  let tempsCartes = 0;
  for (const a of ordre) {
    const d = dureeActivite(a);
    if (temps + d > filtres.minutes + 0.01) continue;
    if (a.type === 'flashcard' && tempsCartes + d > plafondCartes + 0.01) continue;
    res.push(a);
    temps += d;
    if (a.type === 'flashcard') tempsCartes += d;
  }
  if (res.length === 0 && ordre.length) res.push(ordre[0]);
  return [...res.filter((a) => a.type === 'flashcard'), ...res.filter((a) => a.type !== 'flashcard')].map((a) => a.id);
}

/** Cartes dont l'échéance est arrivée, les plus en retard d'abord. */
export function cartesDues(base: BaseContenus, memoire: Record<string, EtatMemoire>, jour: Jour): string[] {
  return Object.values(memoire)
    .filter((m) => m.echeance <= jour && base.activites.get(m.id)?.type === 'flashcard')
    .sort((a, b) => a.echeance.localeCompare(b.echeance))
    .map((m) => m.id);
}

/** Questions « en suspens » : la dernière tentative est partielle ou ratée. */
export function questionsEnSuspens(base: BaseContenus, tentatives: Tentative[]): string[] {
  const derniere = new Map<string, Tentative>();
  for (const t of tentatives) derniere.set(t.activiteId, t);
  return [...derniere.values()]
    .filter((t) => t.resultat !== 'reussi' && base.activites.get(t.activiteId)?.type !== 'flashcard' && base.activites.has(t.activiteId))
    .sort((a, b) => b.instant.localeCompare(a.instant))
    .map((t) => t.activiteId);
}

/**
 * Fiches « si besoin » après le test d'une séance : on garde la fiche d'une notion dont une question
 * du test a été manquée (ou passée), et celle d'une notion qui n'a pas eu de question. Les fiches des
 * notions réussies sont passées : elles restent dans « Cours et notions ».
 */
export function fichesSiBesoin(elements: string[], tentatives: Pick<Tentative, 'notions' | 'resultat' | 'test'>[]): { gardees: string[]; passees: string[] } {
  const testees = new Set<string>();
  const manquees = new Set<string>();
  for (const t of tentatives) {
    if (!t.test || !t.notions[0]) continue;
    testees.add(t.notions[0]);
    if (t.resultat !== 'reussi') manquees.add(t.notions[0]);
  }
  const gardees: string[] = [];
  const passees: string[] = [];
  for (const el of elements) {
    const id = el.startsWith('notion:') ? el.slice(7) : undefined;
    if (id && testees.has(id) && !manquees.has(id)) passees.push(el);
    else gardees.push(el);
  }
  return { gardees, passees };
}

/* ---------- Navigation libre dans une séance ---------- */

/** Place d'un élément dans une séance : étape, puis position dans l'étape. */
export interface PlaceSeance {
  etape: number;
  position: number;
}

/** Clé d'un élément de séance (`étape:position`), la même que celle des brouillons. */
export const cleElement = (p: PlaceSeance): string => `${p.etape}:${p.position}`;

/** Tous les éléments, dans l'ordre de la séance. */
function places(etapes: { activites: string[] }[]): PlaceSeance[] {
  return etapes.flatMap((e, etape) => e.activites.map((_, position) => ({ etape, position })));
}

/** Éléments faits d'une séance commencée avant la navigation libre : tout ce qui précède la place courante. */
export function faitsAvant(etapes: { activites: string[] }[], courante: PlaceSeance): string[] {
  return places(etapes)
    .filter((p) => p.etape < courante.etape || (p.etape === courante.etape && p.position < courante.position))
    .map(cleElement);
}

/** Prochain élément à faire après `depuis`, en reprenant au début s'il le faut ; `null` si tout est fait. */
export function prochainAFaire(etapes: { activites: string[] }[], faits: ReadonlySet<string>, depuis: PlaceSeance): PlaceSeance | null {
  const toutes = places(etapes);
  const i = toutes.findIndex((p) => p.etape === depuis.etape && p.position === depuis.position);
  const ordre = i < 0 ? toutes : [...toutes.slice(i + 1), ...toutes.slice(0, i + 1)];
  return ordre.find((p) => !faits.has(cleElement(p))) ?? null;
}

/** Élément voisin (précédent ou suivant), d'une étape à l'autre ; `null` au bord. */
export function voisin(etapes: { activites: string[] }[], depuis: PlaceSeance, sens: 1 | -1): PlaceSeance | null {
  const toutes = places(etapes);
  const i = toutes.findIndex((p) => p.etape === depuis.etape && p.position === depuis.position);
  return i < 0 ? null : (toutes[i + sens] ?? null);
}

/** Première place à ouvrir quand on choisit une étape : son premier élément à faire, sinon son premier élément. */
export function entreeEtape(etapes: { activites: string[] }[], faits: ReadonlySet<string>, etape: number): PlaceSeance {
  const n = etapes[etape]?.activites.length ?? 0;
  for (let position = 0; position < n; position++) if (!faits.has(cleElement({ etape, position }))) return { etape, position };
  return { etape, position: 0 };
}

/** Une étape est faite quand tous ses éléments le sont. */
export function etapeFaite(etapes: { activites: string[] }[], faits: ReadonlySet<string>, etape: number): boolean {
  const e = etapes[etape];
  return !!e && e.activites.every((_, position) => faits.has(cleElement({ etape, position })));
}
