<!-- Carte de papier blanc cassé : le conteneur de base des écrans. -->
<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';

  let {
    children,
    element = 'section',
    serre = false,
    ombre = false,
    class: classe = '',
    ...reste
  }: HTMLAttributes<HTMLElement> & { children: Snippet; element?: string; serre?: boolean; ombre?: boolean } = $props();
</script>

<svelte:element this={element} class="panneau {classe}" class:serre class:ombre {...reste}>
  {@render children()}
</svelte:element>

<style>
  .panneau {
    background: var(--carte);
    border: 1px solid var(--ligne);
    border-radius: var(--rayon);
    padding: 22px 24px;
  }
  .serre {
    padding: 14px 16px;
    border-radius: var(--rayon-moyen);
  }
  .ombre {
    box-shadow: 0 1px 0 var(--ligne);
  }
</style>
