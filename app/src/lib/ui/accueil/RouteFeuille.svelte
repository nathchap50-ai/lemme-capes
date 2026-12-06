<!--
  « La route sur la feuille » (docs/08 § 8.4, animation 2 ; maquette AnimRoute).
  La carte du parcours s'encre à plat, puis bascule en perspective comme une feuille posée sur un bureau ;
  les panneaux d'étape se dressent, le repère du jour flotte, le fanion des écrits attend au loin.
  Chaque panneau est un bouton : il ouvre le détail de l'étape (ses séances).
  On se déplace sur la feuille en la faisant glisser (souris, doigt, trackpad), à la molette ou aux flèches
  du clavier ; `decalage` (lié à la page) mesure l'écart, en pixels de feuille, avec le repère du jour.
-->
<script lang="ts">
  import type { Jour, Plan, SeancePrevue } from '$lib/types';
  import Icone from '../Icone.svelte';
  import { bornerDecalage, decalageClavier, decalageDepuisEcran, SEUIL_GLISSER, type Decalage, type Jalon, type Route } from './route';
  import { sousTitreJalon, titreJalon } from './textesJalon';

  let {
    route,
    seanceDuJour,
    dateEcrits,
    dateFinEcrits,
    anime = false,
    choisi = null,
    decalage = $bindable({ x: 0, y: 0 }),
    onchoisir
  }: {
    route: Route;
    plan: Plan;
    seanceDuJour: SeancePrevue | null;
    dateEcrits: Jour;
    dateFinEcrits: Jour;
    anime?: boolean;
    choisi?: string | null;
    decalage?: Decalage;
    onchoisir: (j: Jalon) => void;
  } = $props();

  const courant = $derived(route.jalons[route.courant]);
  /** Le point de la feuille placé au centre de la scène. */
  const vise = $derived({ x: courant.x + decalage.x, y: courant.y + decalage.y });

  let vue = $state<HTMLDivElement>();
  /** Geste direct (glisser, molette) : la vue suit sans transition. */
  let direct = $state(false);
  let glisse = false;
  let appui: { x: number; y: number; depart: Decalage; id: number } | null = null;
  let finMolette: ReturnType<typeof setTimeout> | undefined;

  function deplacer(d: Decalage) {
    decalage = bornerDecalage(route, d);
  }

  function bas(e: PointerEvent) {
    if (e.button !== 0) return;
    appui = { x: e.clientX, y: e.clientY, depart: decalage, id: e.pointerId };
    glisse = false;
  }

  function bouge(e: PointerEvent) {
    if (!appui || e.pointerId !== appui.id) return;
    const dx = e.clientX - appui.x;
    const dy = e.clientY - appui.y;
    if (!glisse) {
      if (Math.hypot(dx, dy) < SEUIL_GLISSER) return;
      glisse = true;
      direct = true;
      vue?.setPointerCapture(e.pointerId);
    }
    const m = decalageDepuisEcran(dx, dy);
    deplacer({ x: appui.depart.x + m.x, y: appui.depart.y + m.y });
  }

  function haut(e: PointerEvent) {
    if (appui?.id !== e.pointerId) return;
    appui = null;
    direct = false;
    // Le clic qui suit un glisser est ignoré (voir `clic`), puis on revient à la normale.
    setTimeout(() => (glisse = false));
  }

  function clic(e: MouseEvent) {
    if (!glisse) return;
    e.stopPropagation();
    e.preventDefault();
  }

  function molette(e: WheelEvent) {
    e.preventDefault();
    direct = true;
    clearTimeout(finMolette);
    finMolette = setTimeout(() => (direct = false), 200);
    const m = decalageDepuisEcran(-e.deltaX, -e.deltaY);
    deplacer({ x: decalage.x + m.x, y: decalage.y + m.y });
  }

  function touche(e: KeyboardEvent) {
    if (e.key === 'Home') {
      e.preventDefault();
      decalage = { x: 0, y: 0 };
      return;
    }
    const pas = decalageClavier(e.key);
    if (!pas) return;
    e.preventDefault();
    deplacer({ x: decalage.x + pas.x, y: decalage.y + pas.y });
  }

  /** Au clavier, la vue suit le panneau qui reçoit le focus. */
  function focus(e: FocusEvent) {
    const cible = e.target as HTMLElement;
    if (!cible.matches?.(':focus-visible')) return;
    const id = cible.closest<HTMLElement>('[data-jalon]')?.dataset.jalon;
    const j = route.jalons.find((x) => x.id === id);
    if (!j) return;
    // Le navigateur a pu faire défiler la scène pour montrer le bouton : on la remet en place.
    const scene = vue?.parentElement;
    if (scene) scene.scrollTop = scene.scrollLeft = 0;
    deplacer({ x: 0, y: j.y - courant.y });
  }

  // La molette doit pouvoir retenir le défilement de la page : écouteur non passif.
  $effect(() => {
    const el = vue;
    if (!el) return;
    el.addEventListener('wheel', molette, { passive: false });
    return () => {
      el.removeEventListener('wheel', molette);
      clearTimeout(finMolette);
    };
  });
  const ecrits = $derived(route.jalons.at(-1)!);

  function etiquette(j: Jalon): string {
    const etat = j.statut === 'faite' ? 'fait' : j.statut === 'courante' ? 'tu es ici' : 'à venir';
    const sous = sousTitreJalon(j, dateEcrits, dateFinEcrits);
    return `${titreJalon(j, seanceDuJour)}${sous ? `, ${sous}` : ''}, ${etat}. Voir le détail.`;
  }
</script>

<!-- Les panneaux restent les seuls éléments interactifs ; la surface ne fait que recevoir les gestes. -->
<!-- svelte-ignore a11y_no_static_element_interactions -->
<div
  class="vue"
  class:direct
  bind:this={vue}
  onpointerdown={bas}
  onpointermove={bouge}
  onpointerup={haut}
  onpointercancel={haut}
  onclickcapture={clic}
  onkeydown={touche}
  onfocusin={focus}
>
<div
  class="plan"
  class:anime
  style:left="calc(50% - {vise.x}px)"
  style:top="calc(53% - {vise.y}px)"
  style:width="{route.largeur}px"
  style:height="{route.hauteur}px"
  style:transform-origin="{vise.x}px {vise.y}px"
>
  <div class="feuille" style:transform-origin="{vise.x}px {vise.y}px">
    <svg width={route.largeur} height={route.hauteur} viewBox="0 0 {route.largeur} {route.hauteur}" aria-hidden="true">
      <path d={route.chemins.route} class="chaussee" />
      {#if route.chemins.avenir}<path d={route.chemins.avenir} class="avenir" />{/if}
      {#if route.chemins.fait}<path d={route.chemins.fait} class="encre" pathLength="1" />{/if}
    </svg>

    {#each route.jalons as j, i (j.id)}
      {#if j.type === 'depart'}
        <span class="noeud depart" style:left="{j.x}px" style:top="{j.y}px" aria-hidden="true"></span>
      {:else if j.type === 'ecrits'}
        <span class="ombre petite" style:left="{j.x}px" style:top="{j.y}px" aria-hidden="true"></span>
      {:else if j.statut === 'courante'}
        <span class="ombre" style:left="{j.x}px" style:top="{j.y}px" aria-hidden="true"></span>
        <span class="anneau" style:left="{j.x}px" style:top="{j.y}px" aria-hidden="true"></span>
      {:else}
        <span
          class="noeud {j.statut}"
          class:carre={j.type === 'phase'}
          style:left="{j.x}px"
          style:top="{j.y}px"
          style:--d="{0.4 + (1.5 * i) / route.jalons.length}s"
          aria-hidden="true">{j.numero ?? ''}</span
        >
      {/if}
    {/each}

    <!-- Le repère du jour, debout, qui flotte doucement. -->
    {#if courant.type !== 'ecrits'}
      <div class="debout" style:left="{courant.x}px" style:top="{courant.y}px" aria-hidden="true">
        <div class="repere">
          <div class="flotte">
            <span class="tete"><span></span></span>
            <span class="tige"></span>
          </div>
        </div>
      </div>
    {/if}

    <!-- Le fanion des écrits. -->
    <div class="debout" style:left="{ecrits.x}px" style:top="{ecrits.y}px" aria-hidden="true">
      <svg class="fanion" width="70" height="120" viewBox="0 0 70 120">
        <rect x="0" y="0" width="5" height="120" fill="var(--encre)" />
        <path d="M5 4h58l-12 16 12 16H5z" fill="var(--rouge)" />
      </svg>
    </div>

    <!-- Les panneaux. -->
    {#each route.jalons as j (j.id)}
      {#if j.type !== 'depart'}
        {@const decalage = j.type === 'ecrits' ? 160 : j.statut === 'courante' ? 180 : 150}
        <div class="debout" data-jalon={j.id} style:left="{j.x + (j.cote === 'droite' ? decalage : -decalage)}px" style:top="{j.y + (j.type === 'ecrits' ? 20 : 0)}px">
          <div class="poteau">
            {#if j.type === 'ecrits'}
              <div class="panneau fixe">
                <span class="titre">{j.titre}</span>
                <span class="sous">{sousTitreJalon(j, dateEcrits, dateFinEcrits)}</span>
              </div>
            {:else}
              <button
                type="button"
                class="panneau"
                class:courant={j.statut === 'courante'}
                class:choisi={choisi === j.id}
                aria-label={etiquette(j)}
                aria-pressed={choisi === j.id}
                onclick={() => onchoisir(j)}
              >
                <span class="titre">
                  {#if j.statut === 'faite'}<span class="coche"><Icone nom="coche" taille={10} epaisseur={3.2} /></span>{/if}
                  {titreJalon(j, seanceDuJour)}
                </span>
                <span class="sous">{sousTitreJalon(j, dateEcrits, dateFinEcrits)}</span>
              </button>
            {/if}
            <span class="pied"></span>
          </div>
        </div>
      {/if}
    {/each}
  </div>
</div>
</div>

<style>
  .vue {
    position: absolute;
    inset: 0;
    cursor: grab;
    touch-action: none;
    user-select: none;
  }
  .vue:active {
    cursor: grabbing;
  }
  .plan {
    transition:
      left var(--duree-longue) var(--courbe),
      top var(--duree-longue) var(--courbe),
      transform-origin var(--duree-longue) var(--courbe);
  }
  .feuille {
    transition: transform-origin var(--duree-longue) var(--courbe);
  }
  .direct .plan,
  .direct .feuille {
    transition: none;
  }
  .plan {
    position: absolute;
    transform: perspective(1100px) rotateX(58deg);
    transform-style: preserve-3d;
  }
  .feuille {
    position: absolute;
    inset: 0;
    transform-style: preserve-3d;
    background-color: var(--feuille-route);
    background-image:
      linear-gradient(var(--quadrillage-route) 1px, transparent 1px),
      linear-gradient(90deg, var(--quadrillage-route) 1px, transparent 1px);
    background-size: 40px 40px;
    box-shadow: 0 30px 60px var(--ombre-feuille);
  }
  svg {
    position: absolute;
    inset: 0;
    overflow: visible;
  }
  path {
    fill: none;
    stroke-linecap: round;
  }
  .chaussee {
    stroke: var(--route);
    stroke-width: 44;
  }
  .avenir {
    stroke: var(--crayon);
    stroke-width: 5;
    stroke-dasharray: 0 18;
  }
  .encre {
    stroke: var(--encre);
    stroke-width: 6;
  }

  .noeud {
    position: absolute;
    transform: translate(-50%, -50%);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 700;
    font-size: 15px;
  }
  .depart {
    width: 14px;
    height: 14px;
    background: var(--encre);
  }
  .noeud.faite {
    width: 34px;
    height: 34px;
    background: var(--encre);
    color: var(--carte);
  }
  .noeud.a-venir {
    width: 30px;
    height: 30px;
    border: 3px solid var(--crayon);
    background: var(--feuille-route);
    color: var(--gris);
  }
  .noeud.carre {
    border-radius: 5px;
    width: 28px;
    height: 28px;
  }
  .ombre {
    position: absolute;
    width: 64px;
    height: 26px;
    transform: translate(-50%, -50%);
    border-radius: 50%;
    background: var(--ombre-sol);
  }
  .ombre.petite {
    width: 30px;
    height: 12px;
  }
  .anneau {
    position: absolute;
    width: 46px;
    height: 46px;
    transform: translate(-50%, -50%);
    border-radius: 50%;
    border: 3px solid var(--rouge);
  }

  /* Éléments dressés : ils compensent l'inclinaison de la feuille. */
  .debout {
    position: absolute;
    width: 0;
    height: 0;
    transform: rotateX(-58deg);
    transform-style: preserve-3d;
  }
  .repere {
    position: absolute;
    bottom: 0;
    left: -40px;
    width: 80px;
    display: flex;
    flex-direction: column;
    align-items: center;
  }
  .flotte {
    display: flex;
    flex-direction: column;
    align-items: center;
  }
  .tete {
    width: 54px;
    height: 54px;
    border-radius: 50%;
    background: var(--encre);
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 0 0 4px var(--carte);
  }
  .tete span {
    width: 18px;
    height: 18px;
    border-radius: 50%;
    background: var(--rouge);
  }
  .tige {
    width: 3px;
    height: 46px;
    background: var(--encre);
  }
  .fanion {
    position: absolute;
    bottom: 0;
    left: -3px;
  }
  .poteau {
    pointer-events: none;
    position: absolute;
    bottom: 0;
    left: -130px;
    width: 260px;
    display: flex;
    flex-direction: column;
    align-items: center;
  }
  .panneau {
    pointer-events: auto;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0;
    min-height: var(--cible-min);
    background: var(--carte);
    border: 1px solid var(--bordure-panneau);
    border-radius: var(--rayon-mini);
    padding: 7px 14px;
    text-align: center;
    box-shadow: 0 2px 0 var(--bordure-panneau);
    color: var(--encre);
    transition:
      border-color var(--duree-courte) var(--courbe),
      transform var(--duree-courte) var(--courbe);
  }
  button.panneau:hover {
    border-color: var(--encre);
    transform: translateY(-3px);
  }
  .panneau.choisi {
    border-color: var(--encre);
    box-shadow: 0 2px 0 var(--encre);
  }
  .panneau:focus-visible {
    outline: 3px solid var(--rouge);
    outline-offset: 3px;
  }
  .titre {
    display: flex;
    gap: 8px;
    align-items: center;
    justify-content: center;
    font-family: var(--police-titre);
    font-size: 21px;
    line-height: 1.15;
  }
  .courant .titre {
    font-weight: 600;
  }
  .coche {
    width: 18px;
    height: 18px;
    border-radius: 50%;
    background: var(--encre);
    color: var(--carte);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex: 0 0 auto;
  }
  .sous {
    font-size: 13px;
    color: var(--gris);
  }
  .pied {
    width: 2px;
    height: 30px;
    background: var(--crayon);
  }

  /* Introduction : encre à plat, puis bascule ; ensuite balancement lent et repère qui flotte. */
  .anime {
    animation: bascule var(--duree-bascule) cubic-bezier(0.65, 0, 0.25, 1) both 1.9s;
  }
  .anime .debout {
    animation: dresse var(--duree-bascule) cubic-bezier(0.65, 0, 0.25, 1) both 1.9s;
  }
  .anime .encre {
    stroke-dasharray: 1;
    stroke-dashoffset: 1;
    animation: encre 1.5s ease-in-out forwards 0.4s;
  }
  .anime .noeud.faite {
    animation: apparait 0.4s ease-out both var(--d);
  }
  .feuille {
    animation: balance 16s ease-in-out infinite alternate 4.6s;
  }
  .flotte {
    animation: flotte 2.4s ease-in-out infinite 4.6s;
  }
  @keyframes bascule {
    from {
      transform: perspective(1100px) rotateX(0deg) scale(0.4);
    }
  }
  @keyframes dresse {
    from {
      transform: rotateX(0deg);
    }
  }
  @keyframes encre {
    to {
      stroke-dashoffset: 0;
    }
  }
  @keyframes apparait {
    from {
      opacity: 0;
    }
  }
  @keyframes balance {
    from {
      transform: rotateZ(0deg);
    }
    to {
      transform: rotateZ(-6deg);
    }
  }
  @keyframes flotte {
    50% {
      transform: translateY(-10px);
    }
  }
</style>
