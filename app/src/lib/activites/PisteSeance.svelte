<!--
  Barre d'étapes de la séance (maquette CheminSeance) : étapes faites = disque d'encre cochée,
  étape en cours = anneau épais à centre rouge, à venir = petit cercle crayon ; trait plein derrière, pointillés devant.
  Le bilan est un carré.
-->
<script lang="ts">
  import PointChemin from '$lib/ui/PointChemin.svelte';
  import type { EtapeSeance } from '$lib/types';

  let { etapes, courante }: { etapes: EtapeSeance[]; courante: number } = $props();

  const statut = (i: number) => (i < courante ? 'faite' : i === courante ? 'aujourdhui' : 'a-venir');
  const taille = (i: number) => (i < courante ? 20 : i === courante ? 26 : 16);
</script>

<ol class="piste" aria-label="Étapes de la séance">
  {#each etapes as et, i (i)}
    {#if i > 0}
      <li class="liaison" class:faite={i <= courante} aria-hidden="true"></li>
    {/if}
    <li class="etape {statut(i)}" aria-current={i === courante ? 'step' : undefined}>
      <PointChemin statut={statut(i)} forme={et.type === 'bilan' ? 'carre' : 'rond'} taille={taille(i)} />
      <span class="libelle">{et.titre}</span>
      <span class="visuellement-cache">{i < courante ? '(faite)' : i === courante ? '(en cours)' : '(à venir)'}</span>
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
