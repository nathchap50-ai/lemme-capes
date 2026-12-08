<!--
  Barre d'étapes de la séance (maquette CheminSeance) : étapes faites = disque d'encre cochée,
  étape affichée = anneau épais à centre rouge, à faire = petit cercle crayon ; trait plein derrière une étape faite,
  pointillés sinon. Le bilan est un carré. Chaque étape se choisit d'un clic : la séance se parcourt librement.
-->
<script lang="ts">
  import PointChemin from '$lib/ui/PointChemin.svelte';
  import type { EtapeSeance } from '$lib/types';

  let {
    etapes,
    courante,
    faites,
    onchoisir
  }: { etapes: EtapeSeance[]; courante: number; /** Étapes dont tous les éléments sont faits. */ faites: boolean[]; onchoisir?: (i: number) => void } = $props();

  const statut = (i: number) => (i === courante ? 'aujourdhui' : faites[i] ? 'faite' : 'a-venir');
  const taille = (i: number) => (i === courante ? 26 : faites[i] ? 20 : 16);
</script>

<ol class="piste" aria-label="Étapes de la séance">
  {#each etapes as et, i (i)}
    {#if i > 0}
      <li class="liaison" class:faite={faites[i - 1]} aria-hidden="true"></li>
    {/if}
    <li class="etape {statut(i)}" aria-current={i === courante ? 'step' : undefined}>
      <button type="button" onclick={() => onchoisir?.(i)} disabled={!onchoisir || i === courante} title={i === courante ? undefined : `Aller à l'étape « ${et.titre} »`}>
        <PointChemin statut={statut(i)} forme={et.type === 'bilan' ? 'carre' : 'rond'} taille={taille(i)} />
        <span class="libelle">{et.titre}</span>
        <span class="visuellement-cache">{i === courante ? '(affichée)' : faites[i] ? '(faite)' : '(à faire)'}</span>
      </button>
    </li>
  {/each}
</ol>

<style>
  .piste {
    flex: 1 1 420px;
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    align-items: center;
    gap: 10px;
    font-size: 14px;
    min-width: 0;
  }
  .etape {
    display: flex;
    align-items: center;
    gap: 8px;
    color: var(--gris);
    white-space: nowrap;
  }
  .etape.aujourdhui {
    color: var(--encre);
    font-weight: 700;
  }
  .etape button {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    min-height: var(--cible-min);
    padding: 0 6px;
    border: 0;
    border-radius: var(--rayon-mini);
    background: none;
    color: inherit;
    font: inherit;
    white-space: nowrap;
    cursor: pointer;
  }
  .etape button:disabled {
    cursor: default;
  }
  .etape button:not(:disabled):hover .libelle {
    color: var(--encre);
    text-decoration: underline;
    text-underline-offset: 3px;
  }
  .etape button:focus-visible {
    outline: 3px solid var(--rouge);
    outline-offset: 1px;
  }
  .liaison {
    flex: 1;
    min-width: 24px;
    border-top: 2px dotted var(--crayon);
  }
  .liaison.faite {
    border-top: 2px solid var(--encre);
  }
  @media (max-width: 760px) {
    .etape:not(.aujourdhui) .libelle {
      display: none;
    }
  }
</style>
