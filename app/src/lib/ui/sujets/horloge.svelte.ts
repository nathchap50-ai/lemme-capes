/**
 * Une horloge réactive pour les minuteurs : `maintenant` (ms) se met à jour chaque seconde
 * tant que le composant qui l'a créée est affiché.
 */
export function creerHorloge(intervalle = 1000) {
  let maintenant = $state(Date.now());
  $effect(() => {
    const id = setInterval(() => (maintenant = Date.now()), intervalle);
    return () => clearInterval(id);
  });
  return {
    get maintenant() {
      return maintenant;
    },
    /** Force une mise à jour immédiate (après un clic sur Pause, par exemple). */
    rafraichir() {
      maintenant = Date.now();
    }
  };
}

/** Paliers annoncés aux lecteurs d'écran : il reste 1 h, 30 min, 10 min, 5 min. */
export const PALIERS_ANNONCE = [3600, 1800, 600, 300];

/** Le palier franchi entre deux lectures du temps restant, s'il y en a un. */
export function palierFranchi(avant: number, apres: number, paliers = PALIERS_ANNONCE): number | undefined {
  return paliers.find((p) => avant > p && apres <= p);
}
