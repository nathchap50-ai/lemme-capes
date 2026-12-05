<!-- En-tête d'écran du hub : surtitre, grand titre serif, zone libre à droite. -->
<script lang="ts">
  import type { Snippet } from 'svelte';

  let { surtitre, titre, sousTitre, droite }: { surtitre?: string; titre: string; sousTitre?: string; droite?: Snippet } = $props();
</script>

<header class="entete">
  <div>
    {#if surtitre}<p class="surtitre">{surtitre}</p>{/if}
    <h1>{titre}</h1>
    {#if sousTitre}<p class="sous-titre discret">{sousTitre}</p>{/if}
  </div>
  {#if droite}<div class="droite">{@render droite()}</div>{/if}
</header>

<style>
  .entete {
    display: flex;
    flex-wrap: wrap;
    align-items: flex-end;
    justify-content: space-between;
    gap: 12px;
  }
  h1 {
    margin-top: 4px;
    font-size: 38px;
    line-height: 1.1;
  }
  .sous-titre {
    margin-top: 6px;
    max-width: 62ch;
  }
</style>
