<!-- Étape « Nouveauté » : lecture de la fiche de la notion, avec un point d'arrêt « J'ai lu ». -->
<script lang="ts">
  import { LIBELLES_DOMAINES, type Notion } from '$lib/types';
  import Bouton from '$lib/ui/Bouton.svelte';
  import Contenu from '$lib/ui/Contenu.svelte';
  import EtiquetteOrigine from '$lib/ui/EtiquetteOrigine.svelte';
  import BoutonSignaler from '$lib/signalements/BoutonSignaler.svelte';

  let { notion, onlu }: { notion: Notion; onlu: () => void } = $props();

  let titre = $state<HTMLElement>();
  $effect(() => {
    titre?.focus();
  });
</script>

<article class="fiche" aria-labelledby="fiche-{notion.id}">
  <header>
    <p class="surtitre">Nouveauté · {LIBELLES_DOMAINES[notion.domaine]}</p>
    <h1 id="fiche-{notion.id}" tabindex="-1" bind:this={titre}>{notion.titre}</h1>
    <p class="meta">
      <EtiquetteOrigine origine={notion.origine} relecture={notion.relecture} source={notion.source} />
      <span class="discret petit">Lis la fiche crayon en main : recopie l'énoncé et refais les exemples sur ta feuille.</span>
      <BoutonSignaler objet={{ type: 'notion', id: notion.id }} />
    </p>
  </header>
  <div class="corps">
    <Contenu source={notion.corps} />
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
  footer {
    padding: 18px 32px 24px;
    display: flex;
    justify-content: flex-end;
  }
</style>
