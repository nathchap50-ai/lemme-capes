/**
 * Calcul sur les journées (`Jour` = 'AAAA-MM-JJ'), sans fuseau horaire :
 * tout est fait en UTC sur des dates « nues » pour éviter les décalages d'heure d'été.
 */
import type { Jour, JourSemaine } from '$lib/types';

const MS_JOUR = 86_400_000;

export function versDate(jour: Jour): Date {
  const [a, m, j] = jour.split('-').map(Number);
  return new Date(Date.UTC(a, m - 1, j));
}

export function depuisDate(d: Date): Jour {
  return d.toISOString().slice(0, 10);
}

/** Jour local de l'ordinateur (pas UTC). */
export function jourLocal(d: Date = new Date()): Jour {
  const a = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const j = String(d.getDate()).padStart(2, '0');
  return `${a}-${m}-${j}`;
}

export function ajouterJours(jour: Jour, n: number): Jour {
  return depuisDate(new Date(versDate(jour).getTime() + n * MS_JOUR));
}

/** Nombre de jours de `a` à `b` (positif si b est après a). */
export function ecartJours(a: Jour, b: Jour): number {
  return Math.round((versDate(b).getTime() - versDate(a).getTime()) / MS_JOUR);
}

/** 0 = lundi … 6 = dimanche. */
export function jourSemaine(jour: Jour): JourSemaine {
  return ((versDate(jour).getUTCDay() + 6) % 7) as JourSemaine;
}

export function lundiDe(jour: Jour): Jour {
  return ajouterJours(jour, -jourSemaine(jour));
}

export function estWeekend(jour: Jour): boolean {
  return jourSemaine(jour) >= 5;
}

/** Liste des jours de `debut` à `fin` inclus. */
export function plageJours(debut: Jour, fin: Jour): Jour[] {
  const n = ecartJours(debut, fin);
  const res: Jour[] = [];
  for (let i = 0; i <= n; i++) res.push(ajouterJours(debut, i));
  return res;
}

export function minJour(a: Jour, b: Jour): Jour {
  return a <= b ? a : b;
}

export function maxJour(a: Jour, b: Jour): Jour {
  return a >= b ? a : b;
}

const NOMS_JOURS = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'];
const JOURS_COURTS = ['lun.', 'mar.', 'mer.', 'jeu.', 'ven.', 'sam.', 'dim.'];
const NOMS_MOIS = [
  'janvier', 'février', 'mars', 'avril', 'mai', 'juin',
  'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'
];
const MOIS_COURTS = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];

function majuscule(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

function numeroJour(j: number): string {
  return j === 1 ? '1er' : String(j);
}

/** « Lundi 7 décembre » */
export function formatLong(jour: Jour): string {
  const d = versDate(jour);
  return `${majuscule(NOMS_JOURS[jourSemaine(jour)])} ${numeroJour(d.getUTCDate())} ${NOMS_MOIS[d.getUTCMonth()]}`;
}

/** « Lun. 30 nov. » */
export function formatCourt(jour: Jour): string {
  const d = versDate(jour);
  return `${majuscule(JOURS_COURTS[jourSemaine(jour)])} ${numeroJour(d.getUTCDate())} ${MOIS_COURTS[d.getUTCMonth()]}`;
}

/** « 16 mars » */
export function formatJourMois(jour: Jour): string {
  const d = versDate(jour);
  return `${numeroJour(d.getUTCDate())} ${NOMS_MOIS[d.getUTCMonth()]}`;
}

/** « mercredi » */
export function nomJour(jour: Jour): string {
  return NOMS_JOURS[jourSemaine(jour)];
}

export function nomMois(jour: Jour): string {
  return NOMS_MOIS[versDate(jour).getUTCMonth()];
}

/** Dimanche de Pâques (algorithme de Meeus/Butcher). */
export function paques(annee: number): Jour {
  const a = annee % 19;
  const b = Math.floor(annee / 100);
  const c = annee % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const mois = Math.floor((h + l - 7 * m + 114) / 31);
  const jour = ((h + l - 7 * m + 114) % 31) + 1;
  return `${annee}-${String(mois).padStart(2, '0')}-${String(jour).padStart(2, '0')}`;
}

/** Jours fériés de France métropolitaine pour une année. */
export function joursFeries(annee: number): Jour[] {
  const p = paques(annee);
  const fixes = ['01-01', '05-01', '05-08', '07-14', '08-15', '11-01', '11-11', '12-25'].map((md) => `${annee}-${md}`);
  return [...fixes, ajouterJours(p, 1), ajouterJours(p, 39), ajouterJours(p, 50)].sort();
}

export function estFerie(jour: Jour): boolean {
  return joursFeries(Number(jour.slice(0, 4))).includes(jour);
}
