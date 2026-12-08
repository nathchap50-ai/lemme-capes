/**
 * Raisons courtes et lisibles (docs/04 § 4.7), produites par des règles, jamais par l'IA.
 * Ton : sobre, précis, tutoiement, pas d'exclamation.
 */
import type { Jour } from '$lib/types';
import { ecartJours, formatCourt } from '$lib/outils/dates';

/** « 30 nov. » */
export function dateCourte(jour: Jour): string {
  return formatCourt(jour).split(' ').slice(1).join(' ');
}

/** « hier », « avant-hier » ou « le 30 nov. » */
export function quand(jour: Jour, reference: Jour): string {
  const d = ecartJours(jour, reference);
  if (d === 1) return 'hier';
  if (d === 2) return 'avant-hier';
  return `le ${dateCourte(jour)}`;
}

/** Termine une phrase par un point, sans doubler celui d'une abréviation (« déc. »). */
export function point(phrase: string): string {
  return phrase.endsWith('.') ? phrase : `${phrase}.`;
}

const pluriel = (n: number, mot: string) => `${n} ${mot}${n > 1 ? 's' : ''}`;

export const raisons = {
  nouveaute(etape: string, secondaires: number, tester = false): string {
    if (tester) {
      const base = `Étape « ${etape} » : un test d'abord, la fiche seulement pour une question manquée, puis des exercices.`;
      if (secondaires === 0) return base;
      return `${base} ${secondaires === 1 ? 'Une autre notion est testée' : `${secondaires} autres notions sont testées`} dans la même séance pour tenir le calendrier.`;
    }
    const base = `Nouvelle notion de l'étape « ${etape} ».`;
    if (secondaires === 0) return base;
    return `${base} ${secondaires === 1 ? 'Une autre fiche courte suit' : `${secondaires} autres fiches courtes suivent`} pour tenir le calendrier.`;
  },
  rappel(etape: string): string {
    return `Notion du lycée de l'étape « ${etape} » : un test, un rappel seulement si besoin, puis le niveau concours.`;
  },
  sujetOfficiel(): string {
    return 'Fin du chemin : un sujet officiel, question après question, en temps limité.';
  },
  revision(vueIlYa: number | undefined, etape: string): string {
    if (vueIlYa != null && vueIlYa > 0) return `Vue il y a ${pluriel(vueIlYa, 'jour')} : révision prévue.`;
    return `Révision de l'étape « ${etape} » avant son bilan.`;
  },
  bilan(etape: string): string {
    return `Dernier jour de l'étape « ${etape} » : on vérifie que tout tient.`;
  },
  croiser(vueIlYa: number | undefined): string {
    const vue = vueIlYa != null && vueIlYa > 0 ? `vue il y a ${pluriel(vueIlYa, 'jour')}` : 'pas encore consolidée';
    return `Parmi les notions les moins solides (${vue}) : on la croise avec d'autres chapitres.`;
  },
  sujets(annale: boolean, vueIlYa: number | undefined): string {
    const vue = vueIlYa != null && vueIlYa > 0 ? ` sur une notion vue il y a ${pluriel(vueIlYa, 'jour')}` : '';
    return annale ? `Phase Sujets : question d'annale en temps limité${vue}.` : `Phase Sujets : reprise ciblée${vue}.`;
  },
  reprise(absence: number): string {
    return `Retour après ${pluriel(absence, 'jour')} : une séance courte de rappels pour reprendre en douceur.`;
  },
  palier(facteur: number): string {
    return `Reprise progressive : ${Math.round(facteur * 100)} % du temps habituel.`;
  },
  rattrapage(jour: Jour): string {
    return `Séance du ${dateCourte(jour)} non faite : ses révisions passent en premier.`;
  },
  erreur(creeLe: Jour): string {
    return `Erreur du ${dateCourte(creeLe)} : à retenter aujourd'hui.`;
  },
  prerequis(jourEchec: Jour, reference: Jour): string {
    return point(`Prérequis de la notion qui t'a posé problème ${quand(jourEchec, reference)}`);
  },
  autreExplication(titre: string): string {
    return `Deux échecs sur « ${titre} » : une autre explication avant d'avancer.`;
  },
  exempleSimple(titre: string): string {
    return `Plusieurs échecs sur « ${titre} » : un exemple plus simple avant d'avancer.`;
  },
  themeChoisi(): string {
    return 'Thème choisi pour cette séance ; le chemin reprend ensuite.';
  },
  raccourcie(minutes: number): string {
    return `Version courte : ${minutes} min. Le reste revient dans les séances suivantes.`;
  },
  allegee(): string {
    return 'Semaine allégée : les révisions passent avant les nouveautés.';
  }
};
