<!--
  Préparer l'oral : un onglet par épreuve orale du profil (leçon ou exercice et notion, entretien).
  Tout fonctionne sans IA : minuteurs, grilles d'auto-contrôle, questions du jury écrites dans les contenus.
-->
<script lang="ts">
  import { goto } from '$app/navigation';
  import { page } from '$app/state';
  import { app } from '$lib/etat/app.svelte';
  import EnTetePage from '$lib/ui/EnTetePage.svelte';
  import EpreuveEntretien from '$lib/ui/oral/EpreuveEntretien.svelte';
  import EpreuveSujets from '$lib/ui/oral/EpreuveSujets.svelte';
  import MesEnregistrements from '$lib/ui/oral/MesEnregistrements.svelte';
  import { memoireOral } from '$lib/ui/oral/etat.svelte';
  import { epreuvesOrales } from '$lib/ui/oral/logique';

  const epreuves = $derived(epreuvesOrales(app.profil));
  const choisie = $derived(epreuves.find((e) => e.id === page.url.searchParams.get('epreuve')) ?? epreuves[0]);
  let onglets = $state<HTMLElement[]>([]);

  function enCours(id: string, type: string): boolean {
    return type === 'entretien' ? !!(memoireOral.entretien || memoireOral.passages.parcours) : !!memoireOral.passages[id];
  }

  function aller(i: number) {
    const e = epreuves[(i + epreuves.length) % epreuves.length];
    goto(`?epreuve=${e.id}`, { replaceState: true, noScroll: true, keepFocus: true });
    onglets[(i + epreuves.length) % epreuves.length]?.focus();
  }

  function clavier(ev: KeyboardEvent, i: number) {
    if (ev.key === 'ArrowRight') aller(i + 1);
    else if (ev.key === 'ArrowLeft') aller(i - 1);
    else if (ev.key === 'Home') aller(0);
    else if (ev.key === 'End') aller(epreuves.length - 1);
    else return;
    ev.preventDefault();
  }
</script>

<svelte:head><title>Préparer l'oral · Lemme</title></svelte:head>

<EnTetePage surtitre="Leçon, exercice, entretien" titre="Préparer l'oral" sousTitre="Sur papier et à voix haute, chronomètre en main. Le jury pose ses questions, tu fais ton bilan." />

{#if epreuves.length > 1}
  <div class="onglets" role="tablist" aria-label="Épreuves orales">
    {#each epreuves as e, i (e.id)}
      <button
        type="button"
        role="tab"
        id="onglet-{e.id}"
        aria-selected={e.id === choisie.id}
        aria-controls="panneau-oral"
        tabindex={e.id === choisie.id ? 0 : -1}
        bind:this={onglets[i]}
        onclick={() => aller(i)}
        onkeydown={(ev) => clavier(ev, i)}
      >
        {e.nom}
        {#if enCours(e.id, e.type)}<span class="en-cours" aria-hidden="true"></span><span class="visuellement-cache">(passage en cours)</span>{/if}
      </button>
    {/each}
  </div>
{/if}

<div id="panneau-oral" class="panneau" role={epreuves.length > 1 ? 'tabpanel' : undefined} aria-labelledby={epreuves.length > 1 ? `onglet-${choisie.id}` : undefined}>
  {#key choisie.id}
    {#if choisie.type === 'entretien'}
      <EpreuveEntretien epreuve={choisie} />
    {:else}
      <EpreuveSujets epreuve={choisie} />
    {/if}
  {/key}
</div>

<MesEnregistrements />

<style>
  .onglets {
    display: flex;
    gap: 4px;
    border-bottom: 1px solid var(--ligne);
    margin-bottom: 22px;
  }
  .onglets button {
    min-height: var(--cible-min);
    padding: 10px 16px;
    background: none;
    border: 0;
    border-bottom: 3px solid transparent;
    margin-bottom: -1px;
    font-size: 16px;
    font-weight: 500;
    color: var(--encre-douce);
    display: inline-flex;
    align-items: center;
    gap: 8px;
  }
  .onglets button:hover {
    color: var(--encre);
  }
  .onglets button[aria-selected='true'] {
    color: var(--encre);
    font-weight: 600;
    border-bottom-color: var(--rouge);
  }
  .en-cours {
    width: 9px;
    height: 9px;
    border-radius: 50%;
    border: 2px solid var(--rouge);
  }
  .panneau {
    display: flex;
    flex-direction: column;
    gap: 16px;
  }
</style>
