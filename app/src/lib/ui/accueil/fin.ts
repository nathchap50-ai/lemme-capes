/**
 * Bilan de fin de séance (docs/03 § 3.2, docs/08 § 8.2 point 5) : ce qui a été fait, ce qui a changé,
 * et la suite du chemin. Fonction pure : tout vient des tentatives de la séance et du plan recalculé.
 */
import type { ErreurCarnet, EtatMemoire, Jour, NiveauMaitrise, Plan, PointChemin, SeancePrevue, Tentative } from '$lib/types';
import { ajouterJours, lundiDe } from '$lib/outils/dates';

export interface EntreeFin {
  seance: SeancePrevue;
  plan: Plan;
  tentatives: Tentative[];
  erreurs: ErreurCarnet[];
  memoire: Record<string, EtatMemoire>;
  niveaux: Record<string, NiveauMaitrise>;
  titreNotion: (id: string) => string | undefined;
  /** Jours travaillés de la semaine de la séance (selon les réglages). */
  joursTravailles: Jour[];
  /** Temps passé mesuré par le lecteur de séance, s'il est connu (secondes). */
  secondesMesurees?: number;
}

export interface ResumeFin {
  /** Les tentatives de cette séance. */
  nombre: number;
  minutes: number;
  reussiSeul: number;
  /** Le chemin autour de la séance (son étape, ou sa semaine après « Découvrir »). */
  points: PointChemin[];
  /** Index du point de la séance dans `points`. */
  index: number;
  libelleChemin: string;
  /** La séance suivante du chemin (disponible tout de suite : on peut enchaîner). */
  prochain?: { titre: string; jour: Jour; id?: string; numero?: number; minutes?: number };
  acquis: string[];
  aRevoir: { notion: string; explication: string }[];
  /** Prochain retour de la notion principale (répétition espacée). */
  retour?: Jour;
  semaine: { jour: Jour; faite: boolean; seance: boolean }[];
}

export function resumeFin(e: EntreeFin): ResumeFin {
  const ts = e.tentatives.filter((t) => t.seanceId === e.seance.id);
  const secondes = e.secondesMesurees ?? ts.reduce((s, t) => s + (t.dureeSecondes ?? 0), 0);
  const minutes = Math.round(secondes / 60);
  const reussiSeul = ts.filter((t) => t.resultat === 'reussi' && t.autonomie === 'seul').length;

  // Le chemin : l'étape de la séance, ou sa semaine.
  const etape = e.plan.etapes.find((x) => x.seances.some((s) => s.seanceId === e.seance.id));
  let points: PointChemin[];
  let libelleChemin: string;
  if (etape) {
    points = etape.seances;
    const faites = points.filter((p) => p.statut === 'faite').length;
    libelleChemin = `Étape ${etape.numero} : ${faites} séance${faites > 1 ? 's' : ''} sur ${points.length}`;
  } else if (e.plan.suite?.length) {
    // Après « Découvrir » : les séances autour de celle-ci.
    const suite = e.plan.suite;
    const i = suite.findIndex((s) => s.id === e.seance.id);
    const k = i >= 0 ? i : suite.findIndex((s) => s.statut !== 'faite');
    points = suite.slice(Math.max(0, k - 3), k + 4).map((s) => ({
      jour: s.jour,
      titre: s.titre,
      type: 'revision',
      statut: s.statut === 'faite' ? 'faite' : s.id === e.seance.id ? 'aujourdhui' : 'a-venir',
      seanceId: s.id,
      ...(s.numero ? { numero: s.numero } : {})
    }));
    const n = e.seance.numero ?? suite[k]?.numero;
    libelleChemin = n && e.plan.rythme ? `Séance ${n} sur ${e.plan.rythme.total}` : 'Phase de révision';
  } else {
    const lundi = lundiDe(e.seance.jour);
    const dimanche = ajouterJours(lundi, 6);
    points = Object.keys(e.plan.seances)
      .filter((j) => j >= lundi && j <= dimanche)
      .sort()
      .map((j) => {
        const s = e.plan.seances[j];
        const statut: PointChemin['statut'] = s.statut === 'faite' ? 'faite' : j === e.seance.jour ? 'aujourdhui' : 'a-venir';
        return { jour: j, titre: s.titre, type: 'revision', statut, seanceId: s.id };
      });
    const faites = points.filter((p) => p.statut === 'faite').length;
    libelleChemin = `Cette semaine : ${faites} séance${faites > 1 ? 's' : ''} sur ${points.length}`;
  }
  const index = points.findIndex((p) => p.seanceId === e.seance.id);
  // La suivante : dans la suite numérotée du chemin si elle est connue, sinon au jour suivant.
  let suivante: SeancePrevue | undefined;
  if (e.plan.suite?.length) {
    const i = e.plan.suite.findIndex((s) => s.id === e.seance.id);
    suivante = (i >= 0 ? e.plan.suite.slice(i + 1) : e.plan.suite).find((s) => s.statut !== 'faite' && s.id !== e.seance.id);
  } else {
    const j = Object.keys(e.plan.seances)
      .sort()
      .find((x) => x > e.seance.jour);
    suivante = j ? e.plan.seances[j] : undefined;
  }
  const prochain = suivante
    ? { titre: suivante.titre, jour: suivante.jour, id: suivante.id, minutes: suivante.minutes, ...(suivante.numero ? { numero: suivante.numero } : {}) }
    : undefined;
  // Dernière séance de l'étape : le chemin avance quand même jusqu'au point suivant.
  if (index >= 0 && index === points.length - 1 && suivante) {
    points = [...points, { jour: suivante.jour, titre: suivante.titre, type: 'nouveaute', statut: 'a-venir', seanceId: suivante.id, ...(suivante.numero ? { numero: suivante.numero } : {}) }];
  }

  const notions = [...new Set(ts.flatMap((t) => t.notions))];
  const acquis = notions.filter((n) => e.niveaux[n] === 'acquis').map((n) => e.titreNotion(n) ?? n);
  const idsTentatives = new Set(ts.map((t) => t.id));
  const aRevoir = e.erreurs
    .filter((x) => x.statut === 'active' && x.tentatives.some((id) => idsTentatives.has(id)))
    .map((x) => ({ notion: e.titreNotion(x.notions[0]) ?? x.notions[0], explication: x.explication }));
  const retour = e.memoire[`notion:${e.seance.notionPrincipale}`]?.echeance;

  const faitesJours = new Set(e.tentatives.filter((t) => t.contexte === 'seance').map((t) => t.jour));
  const semaine = e.joursTravailles.map((j) => ({ jour: j, faite: faitesJours.has(j), seance: j === e.seance.jour }));

  return {
    nombre: ts.length,
    minutes,
    reussiSeul,
    points,
    index,
    libelleChemin,
    prochain,
    acquis,
    aRevoir,
    retour: retour && retour > e.seance.jour ? retour : undefined,
    semaine
  };
}
