<!-- Lecteur de séance (plein écran). Construit par la session « Séance et activités ». -->
<script lang="ts">
  import { page } from '$app/state';
  import { app } from '$lib/etat/app.svelte';
  import Icone from '$lib/ui/Icone.svelte';

  const seance = $derived(Object.values(app.plan.seances).find((s) => s.id === page.params.id));
</script>

<svelte:head><title>{seance?.titre ?? 'Séance'} · Lemme</title></svelte:head>

<header class="barre">
  <a href="/" class="retour"><Icone nom="retour" taille={18} />Aujourd'hui</a>
</header>
<main class="quadrille">
  <h1>{seance?.titre ?? 'Séance introuvable'}</h1>
  <p class="discret">Le lecteur de séance arrive.</p>
</main>

<style>
  .barre {
    padding: 16px var(--marge-page);
    border-bottom: 1px solid var(--ligne);
    background: var(--papier-fonce);
  }
  .retour {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    font-weight: 600;
    min-height: var(--cible-min);
  }
  main {
    min-height: calc(100vh - 77px);
    padding: 28px var(--marge-page);
  }
</style>
