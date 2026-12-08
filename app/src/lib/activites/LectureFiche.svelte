<!--
  Lecture d'une fiche dans une séance, avec un point d'arrêt « J'ai lu ».
  L'essentiel (définition, énoncé, hypothèses, méthode) d'abord ; exemples, erreurs classiques,
  oral et démonstration restent repliés, à ouvrir au besoin.
-->
<script lang="ts">
  import { decouperFiche } from '$lib/contenus/fiche';
  import { LIBELLES_DOMAINES, type Notion } from '$lib/types';
  import Bouton from '$lib/ui/Bouton.svelte';
  import Contenu from '$lib/ui/Contenu.svelte';
  import EtiquetteOrigine from '$lib/ui/EtiquetteOrigine.svelte';
  import BoutonSignaler from '$lib/signalements/BoutonSignaler.svelte';

  let { notion, onlu, surtitre = 'Fiche' }: { notion: Notion; onlu: () => void; surtitre?: string } = $props();

  const fiche = $derived(decouperFiche(notion.corps));

  let titre = $state<HTMLElement>();
  $effect(() => {
    titre?.focus();
  });
</script>

<article class="fiche" aria-labelledby="fiche-{notion.id}">
  <header>
    <p class="surtitre">{surtitre} · {LIBELLES_DOMAINES[notion.domaine]}</p>
    <h1 id="fiche-{notion.id}" tabindex="-1" bind:this={titre}>{notion.titre}</h1>
    <p class="meta">
      <EtiquetteOrigine origine={notion.origine} relecture={notion.relecture} source={notion.source} />
      <BoutonSignaler objet={{ type: 'notion', id: notion.id }} />
    </p>
  </header>
  <div class="corps">
    <Contenu source={fiche.essentiel} />
    {#if fiche.complements.length}
      <div class="complements">
        {#each fiche.complements as c (c.titre)}
          <details>
            <summary>{c.titre}</summary>
            <div class="complement"><Contenu source={c.corps} /></div>
          </details>
        {/each}
      </div>
    {/if}
  </div>
  <footer>
    <Bouton onclick={onlu}>J'ai lu, je passe à la suite</Bouton>
  </footer>
</article>

<style>
  .fiche {
    max-width: 760px;
    width: 100%;
    margin: 0 auto;
    background: var(--carte);
    border: 1px solid var(--ligne);
    border-radius: var(--rayon);
    box-shadow: 0 1px 0 var(--ligne);
  }
  header {
    padding: 24px 32px 18px;
    border-bottom: 1px solid var(--ligne-interne);
  }
  h1 {
    font-size: 34px;
    margin: 4px 0 10px;
    outline: none;
  }
  h1:focus-visible {
    outline: 2px solid var(--rouge);
    outline-offset: 4px;
  }
  .meta {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    align-items: center;
  }
  .corps {
    padding: 22px 32px 8px;
    font-size: 16px;
    line-height: 1.6;
  }
  .complements {
    margin-top: 22px;
    border-top: 1px solid var(--ligne-interne);
  }
  details {
    border-bottom: 1px solid var(--ligne-interne);
  }
  summary {
    min-height: 44px;
    display: flex;
    align-items: center;
    gap: 8px;
    cursor: pointer;
    font-family: var(--police-titre);
    font-size: 19px;
    list-style: none;
  }
  summary::-webkit-details-marker {
    display: none;
  }
  summary::before {
    content: '+';
    width: 18px;
    color: var(--encre-douce);
    font-family: var(--police-texte);
  }
  details[open] summary::before {
    content: '−';
  }
  summary:focus-visible {
    outline: 2px solid var(--rouge);
    outline-offset: 2px;
  }
  .complement {
    padding: 0 0 16px 26px;
  }
  footer {
    padding: 18px 32px 24px;
    display: flex;
    justify-content: flex-end;
  }
</style>
