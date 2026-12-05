<!-- Lecteur de séance (plein écran). À la fin, l'écran de fin de séance prend le relais. -->
<script lang="ts">
  import { goto } from '$app/navigation';
  import { page } from '$app/state';
  import LecteurSeance from '$lib/activites/LecteurSeance.svelte';
  import { app } from '$lib/etat/app.svelte';

  const id = $derived(page.params.id ?? '');
  // La séance prévue est lue une fois : le plan est recalculé à chaque tentative, l'avancement fige les étapes.
  const seance = $derived(Object.values(app.plan.seances).find((s) => s.id === id));
  const titre = $derived(app.avancements[id]?.titre ?? seance?.titre ?? 'Séance');
</script>

<svelte:head><title>{titre} · Lemme</title></svelte:head>

{#key id}
  <LecteurSeance {id} {seance} onfin={(x) => goto(`/seance/${x}/fin`)} />
{/key}
