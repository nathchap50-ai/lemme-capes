/**
 * Quelle colonne afficher à gauche de l'accueil : l'étape en cours pendant « Découvrir »,
 * puis la semaine en cours pendant « Croiser » et « Sujets » (les étapes sont alors toutes faites).
 */
import type { EtapePlanifiee, Jour, Plan, PointChemin } from '$lib/types';
import { LIBELLES_DOMAINES } from '$lib/types';
import { ajouterJours, formatJourMois, lundiDe } from '$lib/outils/dates';

export interface ColonneAccueil {
  etape: EtapePlanifiee;
  surtitre: string;
  /** Ce qui vient après, en une phrase (« Puis étape 4 · Suites, dès le 14 décembre. »). */
  suite?: { libelle: string; date: Jour };
}

export function colonneDuJour(plan: Plan, aujourdhui: Jour): ColonneAccueil | null {
  if (plan.etapes.length === 0) return null;
  const total = plan.etapes.length;
  const enCours = plan.etapes.find((e) => e.statut === 'en-cours');
  const decouverteFinie = plan.etapes.every((e) => e.fin < aujourdhui);

  if (enCours || !decouverteFinie) {
    const etape = enCours ?? plan.etapes.find((e) => e.statut === 'a-venir') ?? plan.etapes[0];
    const suivante = plan.etapes.find((e) => e.numero === etape.numero + 1);
    const phaseSuivante = plan.phases[1];
    return {
      etape,
      surtitre: `Étape ${etape.numero} sur ${total} · ${LIBELLES_DOMAINES[etape.domaine]}`,
      suite: suivante
        ? { libelle: `étape ${suivante.numero} · ${suivante.titre}`, date: suivante.debut }
        : phaseSuivante
          ? { libelle: `phase « ${phaseSuivante.titre} »`, date: phaseSuivante.debut }
          : undefined
    };
  }

  // Après « Découvrir » : la semaine en cours.
  const phase = plan.phases.find((p) => p.debut <= aujourdhui && aujourdhui <= p.fin) ?? plan.phases.find((p) => p.debut > aujourdhui);
  if (!phase) return null;
  const lundi = lundiDe(aujourdhui);
  const dimanche = ajouterJours(lundi, 6);
  const jours = Object.keys(plan.seances)
    .filter((j) => j >= lundi && j <= dimanche)
    .sort();
  if (jours.length === 0) return null;
  const seances: PointChemin[] = jours.map((j) => {
    const s = plan.seances[j];
    const statut: PointChemin['statut'] = s.statut === 'faite' ? 'faite' : j === aujourdhui ? 'aujourdhui' : j < aujourdhui ? 'manquee' : 'a-venir';
    return { jour: j, titre: s.titre, type: 'revision', statut, seanceId: s.id };
  });
  const premiere = plan.seances[jours[0]];
  const etape: EtapePlanifiee = {
    id: `semaine-${lundi}`,
    numero: total + 1,
    titre: `Semaine du ${formatJourMois(lundi)}`,
    domaine: premiere.domaine,
    notions: [...new Set(seances.map((s) => plan.seances[s.jour].notionPrincipale))],
    debut: jours[0],
    fin: jours.at(-1)!,
    statut: 'en-cours',
    seances
  };
  const iPhase = plan.phases.indexOf(phase);
  const phaseSuivante = plan.phases[iPhase + 1];
  return {
    etape,
    surtitre: `Phase « ${phase.titre} »`,
    suite: phaseSuivante ? { libelle: `phase « ${phaseSuivante.titre} »`, date: phaseSuivante.debut } : undefined
  };
}
