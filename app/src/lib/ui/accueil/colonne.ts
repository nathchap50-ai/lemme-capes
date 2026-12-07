/**
 * Quelle colonne afficher à gauche de l'accueil : l'étape en cours pendant « Découvrir »,
 * puis, pendant « Croiser » et « Sujets » (les étapes sont alors toutes faites), les séances autour
 * de la prochaine : deux faites, la prochaine, et quelques-unes à venir.
 */
import type { EtapePlanifiee, Jour, Plan, PointChemin } from '$lib/types';
import { LIBELLES_DOMAINES } from '$lib/types';


export interface ColonneAccueil {
  etape: EtapePlanifiee;
  surtitre: string;
  /** Ce qui vient après, en une phrase (« Puis étape 4 · Suites. »). */
  suite?: { libelle: string; date?: Jour };
}

export function colonneDuJour(plan: Plan, _aujourdhui?: Jour): ColonneAccueil | null {
  if (plan.etapes.length === 0) return null;
  const total = plan.etapes.length;
  const enCours = plan.etapes.find((e) => e.statut === 'en-cours');
  const aVenir = plan.etapes.find((e) => e.statut === 'a-venir');

  if (enCours || aVenir) {
    const etape = enCours ?? aVenir!;
    const suivante = plan.etapes.find((e) => e.numero > etape.numero && e.statut !== 'faite');
    const phaseSuivante = plan.phases[1];
    return {
      etape,
      surtitre: `Étape ${etape.numero} sur ${total} · ${LIBELLES_DOMAINES[etape.domaine]}`,
      suite: suivante
        ? { libelle: `étape ${suivante.numero} · ${suivante.titre}` }
        : phaseSuivante
          ? { libelle: `phase « ${phaseSuivante.titre} »` }
          : undefined
    };
  }

  // Après « Découvrir » : les séances autour de la prochaine.
  const suite = plan.suite ?? [];
  const k = plan.prochaine ? suite.indexOf(plan.prochaine) : suite.length;
  const fenetre = suite.slice(Math.max(0, k - 2), k + 4);
  if (fenetre.length === 0) return null;
  const seances: PointChemin[] = fenetre.map((s) => ({
    jour: s.jour,
    titre: s.titre,
    type: 'revision',
    statut: s.statut === 'faite' ? 'faite' : s === plan.prochaine ? 'aujourdhui' : 'a-venir',
    seanceId: s.id,
    ...(s.numero ? { numero: s.numero } : {})
  }));
  const phase = plan.phases.find((p) => p.id === (plan.prochaine ?? suite.at(-1))?.phase) ?? plan.phases.at(-1);
  if (!phase) return null;
  const premier = fenetre[0];
  const dernier = fenetre.at(-1)!;
  const etape: EtapePlanifiee = {
    id: `seances-${premier.numero ?? 0}`,
    numero: total + 1,
    titre: premier.numero && dernier.numero ? `Séances ${premier.numero} à ${dernier.numero}` : 'Les prochaines séances',
    domaine: premier.domaine,
    notions: [...new Set(fenetre.map((s) => s.notionPrincipale))],
    debut: premier.jour,
    fin: dernier.jour,
    statut: 'en-cours',
    seances
  };
  const iPhase = plan.phases.indexOf(phase);
  const phaseSuivante = plan.phases[iPhase + 1];
  return {
    etape,
    surtitre: `Phase « ${phase.titre} »`,
    suite: phaseSuivante ? { libelle: `phase « ${phaseSuivante.titre} »` } : undefined
  };
}
