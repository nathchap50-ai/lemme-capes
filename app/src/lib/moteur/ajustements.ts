/**
 * Ajustements demandés par le candidat et suggestions « Un peu plus de temps ? ».
 */
import type { AlternativeTheme, Ajustement, Plan, SeancePrevue, SuggestionLibre } from '$lib/types';
import type { EntreeMoteur } from './contrat';
import { elementsDus } from './memoire';

/** Applique un ajustement à la séance du jour (sans toucher au plan stocké). */
export function ajusterSeance(e: EntreeMoteur, seance: SeancePrevue, aj: Ajustement): SeancePrevue {
  if (aj.type === 'raccourcir') {
    // On garde les étapes dans l'ordre de priorité, en tronquant la dernière si besoin.
    let reste = aj.minutes;
    const etapes = [];
    for (const et of seance.etapes) {
      if (reste <= 0) break;
      const m = Math.min(et.minutes, reste);
      const part = m / et.minutes;
      etapes.push({ ...et, minutes: m, activites: et.activites.slice(0, Math.max(1, Math.round(et.activites.length * part))) });
      reste -= m;
    }
    return { ...seance, etapes, minutes: aj.minutes - Math.max(0, reste), raison: `Version courte : ${aj.minutes} min.` };
  }
  if (aj.type === 'changer-theme') {
    const n = e.base.notions.get(aj.notion);
    if (!n) return seance;
    return { ...seance, notionPrincipale: n.id, titre: n.titre, domaine: n.domaine, raison: 'Thème choisi aujourd’hui.' };
  }
  return seance;
}

/** Trois notions de remplacement : déjà vues et à revoir, ou suivantes du parcours. */
export function alternativesTheme(e: EntreeMoteur, plan: Plan, seance: SeancePrevue): AlternativeTheme[] {
  const vues = new Set(e.tentatives.flatMap((t) => t.notions));
  const candidates = plan.etapes.flatMap((et) => et.notions).filter((id) => id !== seance.notionPrincipale && e.base.notions.has(id));
  const res: AlternativeTheme[] = [];
  for (const id of candidates) {
    if (res.length >= 3) break;
    const n = e.base.notions.get(id)!;
    if (vues.has(id)) res.push({ notion: id, titre: n.titre, raison: 'Déjà vue : une révision ne fera pas de mal.' });
  }
  for (const id of candidates) {
    if (res.length >= 3) break;
    if (res.some((r) => r.notion === id)) continue;
    const n = e.base.notions.get(id)!;
    res.push({ notion: id, titre: n.titre, raison: 'Prochaine notion du parcours.' });
  }
  return res;
}

/** Suggestions pour aller plus loin après la séance (bloc « Un peu plus de temps ? »). */
export function suggestionsLibres(e: EntreeMoteur): SuggestionLibre[] {
  const res: SuggestionLibre[] = [];
  const dues = elementsDus(e.memoire, e.aujourdhui).filter((m) => e.base.activites.get(m.id)?.type === 'flashcard');
  if (dues.length) res.push({ type: 'cartes', titre: 'Cartes à revoir', detail: `${dues.length} cartes arrivées à échéance`, minutes: Math.max(5, Math.ceil(dues.length * 0.75)), cible: 'cartes-dues' });
  const erreur = e.erreurs.find((x) => x.statut === 'active');
  if (erreur) {
    const n = e.base.notions.get(erreur.notions[0]);
    res.push({ type: 'erreur', titre: 'Retenter une erreur', detail: n ? n.titre : erreur.explication, minutes: 10, cible: erreur.id });
  }
  const vues = new Set(e.tentatives.flatMap((t) => t.notions));
  const qcm = [...e.base.activites.values()].find((a) => a.type === 'qcm' && a.notions.some((n) => vues.has(n)) && !e.tentatives.some((t) => t.activiteId === a.id));
  if (qcm) res.push({ type: 'qcm', titre: 'Un QCM rapide', detail: e.base.notions.get(qcm.notions[0])?.titre ?? '', minutes: qcm.dureeMinutes, cible: qcm.id });
  return res.slice(0, 3);
}
