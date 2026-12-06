<!-- Racine : charge les données une fois, applique les préférences d'affichage, oriente vers la mise en route. -->
<script lang="ts">
  import '$lib/styles/base.css';
  import { goto } from '$app/navigation';
  import { page } from '$app/state';
  import { app } from '$lib/etat/app.svelte';
  import { onMount } from 'svelte';
  import PanneauDemander from '$lib/assistant/PanneauDemander.svelte';

  let { children } = $props();

  onMount(() => {
    app.demarrer();
  });

  /** Tant que la mise en route n'est pas faite, seul son écran s'affiche (pas d'accueil fugitif). */
  const surMiseEnRoute = $derived(page.url.pathname.startsWith('/mise-en-route'));
  const afficher = $derived(app.pret && (app.reglages.miseEnRouteTerminee || surMiseEnRoute));

  $effect(() => {
    if (app.pret && !app.reglages.miseEnRouteTerminee && !surMiseEnRoute) {
      goto('/mise-en-route' + page.url.search, { replaceState: true });
    }
  });

  $effect(() => {
    const r = document.documentElement;
    r.dataset.taille = app.reglages.affichage.tailleTexte;
    r.dataset.animations = app.reglages.affichage.reduireAnimations ? 'reduites' : 'normales';
  });
</script>

{#if app.erreurChargement}
  <main class="attente quadrille">
    <h1>Lemme n'a pas pu ouvrir tes données.</h1>
    <p class="discret">{app.erreurChargement}</p>
  </main>
{:else if afficher}
  {@render children()}
  <PanneauDemander />
{:else}
  <main class="attente quadrille" aria-busy="true">
    <p class="serif logo">Lemme<span>.</span></p>
  </main>
{/if}

<style>
  .attente {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 12px;
    padding: 40px;
    text-align: center;
  }
  .logo {
    font-size: 34px;
    font-weight: 600;
  }
  .logo span {
    color: var(--rouge);
  }
</style>
