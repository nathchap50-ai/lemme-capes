<!--
  Affiche un texte Markdown de contenu (fiche, énoncé, corrigé) : formules KaTeX et liens [[notion]].
  Les liens vers les notions restent dans l'app ; les liens web s'ouvrent dans le navigateur.
-->
<script lang="ts">
  import { goto } from '$app/navigation';
  import { rendreMarkdown } from '$lib/contenus/rendu';
  import { app } from '$lib/etat/app.svelte';
  import { ouvrirLien } from '$lib/outils/systeme';

  let { source, enLigne = false, class: classe = '' }: { source: string; enLigne?: boolean; class?: string } = $props();

  const html = $derived(rendreMarkdown(source, { titreNotion: app.titreNotion, enLigne }));

  function clic(e: MouseEvent) {
    const a = (e.target as HTMLElement).closest('a');
    if (!a) return;
    if (a.hasAttribute('data-externe')) {
      e.preventDefault();
      ouvrirLien(a.href);
    } else if (a.dataset.notion) {
      e.preventDefault();
      goto(`/notions/${a.dataset.notion}`);
    }
  }
</script>

{#if enLigne}
  <!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
  <span class="contenu en-ligne {classe}" onclick={clic}>{@html html}</span>
{:else}
  <!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
  <div class="contenu {classe}" onclick={clic}>{@html html}</div>
{/if}

<style>
  .contenu :global(p) {
    margin: 0 0 0.7em;
  }
  .contenu :global(p:last-child) {
    margin-bottom: 0;
  }
  .contenu :global(h2) {
    font-size: 21px;
    margin: 1.2em 0 0.4em;
  }
  .contenu :global(h3) {
    font-size: 18px;
    margin: 1em 0 0.3em;
  }
  .contenu :global(h2:first-child),
  .contenu :global(h3:first-child) {
    margin-top: 0;
  }
  .contenu :global(ul),
  .contenu :global(ol) {
    margin: 0 0 0.7em;
    padding-left: 1.4em;
  }
  .contenu :global(li) {
    margin: 0.2em 0;
  }
  .contenu :global(strong) {
    font-weight: 600;
  }
  .contenu :global(blockquote) {
    margin: 0.8em 0;
    padding: 8px 14px;
    border-left: 3px solid var(--crayon);
    background: var(--papier);
    border-radius: 0 var(--rayon-mini) var(--rayon-mini) 0;
  }
  .contenu :global(code) {
    font-size: 0.92em;
    background: var(--papier);
    padding: 1px 4px;
    border-radius: 4px;
  }
  .contenu :global(pre) {
    background: var(--papier);
    padding: 12px 14px;
    border-radius: var(--rayon-mini);
    overflow-x: auto;
  }
  .contenu :global(table) {
    border-collapse: collapse;
    margin: 0.6em 0;
  }
  .contenu :global(th),
  .contenu :global(td) {
    border: 1px solid var(--ligne);
    padding: 6px 10px;
  }
  .contenu :global(.lien-notion) {
    color: var(--encre);
    text-decoration: underline;
    text-decoration-color: var(--rouge);
    text-decoration-thickness: 1px;
    text-underline-offset: 3px;
  }
  .contenu :global(a.lien-notion:hover) {
    color: var(--rouge);
  }
  .contenu :global(.lien-casse) {
    text-decoration-style: dotted;
    text-decoration-color: var(--crayon);
    cursor: help;
  }
  .contenu :global(a[data-externe]) {
    text-decoration: underline;
    text-underline-offset: 3px;
  }
</style>
