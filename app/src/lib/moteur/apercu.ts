/**
 * Les chemins du profil et leur avancement : choix du chemin principal (mise en route, « Changer de chemin »)
 * et liste « Les autres chemins » de l'accueil. Chaque chemin garde son avancement ; une notion travaillée
 * dans l'un compte dans tous.
 */
import type { ApercuChemin, BaseContenus, DefinitionChemin, Plan, Reglages } from '$lib/types';
import { TITRES_PHASES } from './calendrier';
import { cheminsDuProfil, choisirChemin } from './chemins';
import type { EntreeMoteur } from './contrat';
import { profilActif } from './perimetre';
import { calculerPlan } from './plan';

/** Chemins proposés pour le concours choisi (le chemin par défaut en tête). */
export function cheminsDisponibles(base: BaseContenus, reglages: Reglages): DefinitionChemin[] {
  const profil = profilActif(base, reglages);
  if (!profil) return [];
  const c = cheminsDuProfil(base, profil).chemins;
  return [...c.filter((x) => x.parDefaut), ...c.filter((x) => !x.parDefaut)];
}

/** Id du chemin principal effectif (le chemin par défaut si le réglage est absent ou inconnu). */
export function idCheminPrincipal(base: BaseContenus, reglages: Reglages): string | undefined {
  const profil = profilActif(base, reglages);
  return profil ? choisirChemin(cheminsDuProfil(base, profil), reglages).id : undefined;
}

/** Résumé d'un plan de chemin : avancement, étape en cours (ou phase), prochaine séance. */
export function resumerChemin(def: DefinitionChemin, plan: Plan, principal: boolean): ApercuChemin {
  const etape = plan.etapes.find((x) => x.statut === 'en-cours') ?? plan.etapes.find((x) => x.statut === 'a-venir');
  const phase = plan.prochaine?.phase && plan.prochaine.phase !== 'decouvrir' ? `Phase « ${TITRES_PHASES[plan.prochaine.phase]} »` : undefined;
  return {
    id: def.id,
    titre: def.titre,
    description: def.description,
    faites: plan.rythme?.faites ?? 0,
    total: plan.rythme?.total ?? plan.suite?.length ?? 0,
    ...(phase ? { etape: phase } : etape ? { etape: etape.titre } : {}),
    ...(plan.prochaine ? { prochaine: plan.prochaine.titre } : {}),
    principal
  };
}

/** Tous les chemins du profil avec leur avancement. `planPrincipal` évite de recalculer le chemin principal. */
export function apercuChemins(e: EntreeMoteur, planPrincipal?: Plan): ApercuChemin[] {
  const principal = idCheminPrincipal(e.base, e.reglages);
  return cheminsDisponibles(e.base, e.reglages).map((def) => {
    const estPrincipal = def.id === principal;
    const plan = estPrincipal && planPrincipal ? planPrincipal : calculerPlan({ ...e, chemin: def.id });
    return resumerChemin(def, plan, estPrincipal);
  });
}
