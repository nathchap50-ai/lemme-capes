<!--
  « Revoir la fiche » : sous un QCM ou un exercice, ouvre la fiche de la notion par-dessus l'activité,
  sans quitter la séance. Les touches tapées dans la fenêtre ne remontent pas aux raccourcis de l'écran.
-->
<script lang="ts">
  import { tick } from 'svelte';
  import { decouperFiche } from '$lib/contenus/fiche';
  import { app } from '$lib/etat/app.svelte';
  import Bouton from './Bouton.svelte';
  import Contenu from './Contenu.svelte';
  import EtiquetteOrigine from './EtiquetteOrigine.svelte';
  import Icone from './Icone.svelte';

  let { notions }: { /** Notions de l'activité ; la première est la principale. */ notions: string[] } = $props();

  const fiches = $derived(notions.map((id) => app.base.notions.get(id)).filter((n) => n != null));
  let choisie = $state<string | null>(null);
  const notion = $derived(fiches.find((n) => n.id === choisie) ?? fiches[0]);
  const fiche = $derived(notion ? decouperFiche(notion.corps) : undefined);
  let fenetre = $state<HTMLDialogElement>();
  const uid = $props.id();

  async function ouvrir(id: string) {
    choisie = id;
    fenetre?.showModal();
    await tick();
    fenetre?.querySelector<HTMLElement>('h2')?.focus();
  }
</script>

{#if fiches.length}
  <p class="revoir">
    {#each fiches as n (n.id)}
      <button type="button" class="lien" onclick={() => ouvrir(n.id)}>
        <Icone nom="livre" taille={16} />
        <span>Revoir la fiche : {n.titre}</span>
      </button>
    {/each}
  </p>

  <dialog bind:this={fenetre} class="fenetre" aria-labelledby="{uid}-t" onkeydown={(e) => e.stopPropagation()}>
    {#if notion && fiche}
      <header>
        <h2 id="{uid}-t" tabindex="-1">{notion.titre}</h2>
        <EtiquetteOrigine origine={notion.origine} relecture={notion.relecture} source={notion.source} />
      </header>
      <div class="corps">
        <Contenu source={fiche.essentiel} />
        {#each fiche.complements as c (c.titre)}
          <details>
            <summary>{c.titre}</summary>
            <Contenu source={c.corps} />
          </details>
        {/each}
      </div>
      <footer>
        <Bouton petit onclick={() => fenetre?.close()}>Revenir à la question</Bouton>
      </footer>
    {/if}
  </dialog>
{/if}

<style>
  .revoir {
    display: flex;
    flex-wrap: wrap;
    gap: 4px 14px;
    margin: 0;
  }
  .lien {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    min-height: var(--cible-min);
    padding: 0 4px;
    border: 0;
    background: none;
    color: var(--encre-douce);
    font-size: var(--taille-petit);
    text-align: left;
  }
  .lien:hover {
    color: var(--encre);
    text-decoration: underline;
    text-underline-offset: 3px;
  }
  .lien:focus-visible {
    outline: 3px solid var(--rouge);
    outline-offset: 1px;
  }
  .fenetre {
    width: min(720px, calc(100vw - 32px));
    max-height: calc(100vh - 48px);
    padding: 0;
    border: 1px solid var(--ligne);
    border-radius: var(--rayon);
    background: var(--carte);
    color: var(--encre);
    box-shadow: 0 18px 40px var(--ombre-feuille);
  }
  .fenetre[open] {
    display: flex;
    flex-direction: column;
  }
  .fenetre::backdrop {
    background: var(--ombre-sol);
  }
  header {
    padding: 20px 26px 12px;
    border-bottom: 1px solid var(--ligne-interne);
  }
  h2 {
    margin: 0 0 8px;
    font-size: 26px;
    outline: none;
  }
  .corps {
    padding: 16px 26px;
    overflow-y: auto;
    line-height: 1.6;
  }
  details {
    border-top: 1px solid var(--ligne-interne);
    padding: 4px 0;
  }
  summary {
    min-height: 44px;
    display: flex;
    align-items: center;
    cursor: pointer;
    font-family: var(--police-titre);
    font-size: 18px;
  }
  summary:focus-visible {
    outline: 2px solid var(--rouge);
    outline-offset: 2px;
  }
  footer {
    padding: 12px 26px 18px;
    border-top: 1px solid var(--ligne-interne);
    display: flex;
    justify-content: flex-end;
  }
</style>
