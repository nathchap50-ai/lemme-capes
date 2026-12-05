<!-- Joue une série d'entraînement libre (contexte `libre`), puis affiche un court bilan. -->
<script lang="ts">
  import Bouton from '$lib/ui/Bouton.svelte';
  import type { Tentative } from '$lib/types';
  import JouerActivite from './JouerActivite.svelte';

  let { titre, elements, onfin }: { titre: string; elements: string[]; onfin: () => void } = $props();

  let position = $state(0);
  let tentatives = $state<Tentative[]>([]);
  let bilan = $state<HTMLElement>();

  const finie = $derived(position >= elements.length);
  const seul = $derived(tentatives.filter((t) => t.resultat === 'reussi' && t.autonomie === 'seul').length);

  function suivant(r: { tentative?: Tentative }) {
    if (r.tentative) tentatives = [...tentatives, r.tentative];
    position += 1;
    if (position >= elements.length) queueMicrotask(() => bilan?.focus());
    if (typeof window !== 'undefined') window.scrollTo?.({ top: 0 });
  }
</script>

<div class="serie">
  <header class="tete">
    <p class="surtitre">{titre}</p>
    {#if !finie}<p class="discret petit">{position + 1} sur {elements.length}</p>{/if}
    <Bouton variante="lien" onclick={onfin}>{finie ? 'Fermer' : 'Arrêter la série'}</Bouton>
  </header>

  {#if finie}
    <section class="bilan">
      <h1 tabindex="-1" bind:this={bilan}>Série terminée</h1>
      <p class="discret">
        {#if tentatives.length}
          {seul} réussie{seul > 1 ? 's' : ''} sans aide sur {tentatives.length}. Tout compte dans ta progression.
        {:else}
          Rien n'a été enregistré.
        {/if}
      </p>
      <div class="actions">
        <Bouton onclick={onfin}>Nouvelle série</Bouton>
        <Bouton variante="secondaire" href="/">Revenir à aujourd'hui</Bouton>
      </div>
    </section>
  {:else}
    {#key position}
      <JouerActivite
        element={elements[position]}
        ctx={{ contexte: 'libre' }}
        ontermine={suivant}
        position={position + 1}
        total={elements.length}
        libelleSuite={position === elements.length - 1 ? 'Terminer la série' : 'Suivante'}
      />
    {/key}
  {/if}
</div>

<style>
  .serie {
    display: flex;
    flex-direction: column;
    gap: 18px;
  }
  .tete {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 6px 14px;
  }
  .tete :global(.bouton) {
    margin-left: auto;
  }
  .bilan {
    max-width: 560px;
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  .bilan h1 {
    font-size: 32px;
    outline: none;
  }
  .actions {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    margin-top: 6px;
  }
</style>
