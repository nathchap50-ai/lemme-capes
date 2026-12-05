<!--
  Un point du chemin (docs/08 § 8.2) :
  - fait : disque d'encre plein avec coche ;
  - aujourd'hui : anneau d'encre épais, centre rouge ;
  - à venir / manqué : petit cercle crayon creux ;
  - bilan : même logique, en carré.
-->
<script lang="ts">
  import Icone from './Icone.svelte';

  let {
    statut,
    forme = 'rond',
    taille
  }: { statut: 'faite' | 'aujourdhui' | 'a-venir' | 'manquee'; forme?: 'rond' | 'carre'; taille?: number } = $props();

  const t = $derived(taille ?? (statut === 'aujourdhui' ? 32 : statut === 'faite' ? 22 : 18));
</script>

<span class="point {statut} {forme}" style:--t="{t}px" aria-hidden="true">
  {#if statut === 'faite'}
    <Icone nom="coche" taille={Math.round(t * 0.55)} epaisseur={3} />
  {:else if statut === 'aujourdhui'}
    <span class="centre"></span>
  {/if}
</span>

<style>
  .point {
    width: var(--t);
    height: var(--t);
    border-radius: 50%;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex: 0 0 auto;
    background: var(--carte);
  }
  .carre {
    border-radius: 4px;
  }
  .faite {
    background: var(--encre);
    color: var(--carte);
  }
  .aujourdhui {
    border: 3px solid var(--encre);
  }
  .centre {
    width: 37.5%;
    height: 37.5%;
    border-radius: 50%;
    background: var(--rouge);
  }
  .a-venir,
  .manquee {
    border: 2px solid var(--crayon);
  }
  .manquee {
    border-style: dashed;
  }
</style>
