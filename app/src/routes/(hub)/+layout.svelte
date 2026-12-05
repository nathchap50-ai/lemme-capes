<!-- Le hub : barre latérale + page quadrillée. Les séances et la mise en route s'affichent en plein écran. -->
<script lang="ts">
  import BarreLaterale from '$lib/ui/BarreLaterale.svelte';

  let { children } = $props();
</script>

<div class="hub">
  <BarreLaterale />
  <main class="page quadrille">
    {@render children()}
  </main>
</div>

<style>
  .hub {
    display: flex;
    min-height: 100vh;
  }
  .page {
    flex: 1 1 auto;
    min-width: 0;
    padding: 30px var(--marge-page) 48px;
    display: flex;
    flex-direction: column;
    gap: 22px;
  }
</style>
