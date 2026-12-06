<!--
  Les étapes d'un passage dessinées comme un bout de chemin : étapes faites (disque d'encre), étape en cours
  (anneau à centre rouge), étapes à venir (cercle crayon, liaison en pointillés), bilan en carré.
-->
<script lang="ts">
  import PointChemin from '../PointChemin.svelte';
  import { libelleEtape, type EtapeOral, type TypeOral } from './logique';

  let { type, etapes, actuelle }: { type: TypeOral; etapes: EtapeOral[]; actuelle: EtapeOral } = $props();

  const rang = $derived(etapes.indexOf(actuelle));
</script>

<ol class="etapes" aria-label="Étapes du passage">
  {#each etapes as e, i (e)}
    <li class:fait={i < rang} class:actuelle={i === rang} aria-current={i === rang ? 'step' : undefined}>
      <PointChemin statut={i < rang ? 'faite' : i === rang ? 'aujourdhui' : 'a-venir'} forme={e === 'bilan' ? 'carre' : 'rond'} taille={i === rang ? 24 : 18} />
      <span class="nom">{libelleEtape(type, e)}</span>
      {#if i < rang}<span class="visuellement-cache">(fait)</span>{/if}
    </li>
  {/each}
</ol>

<style>
  .etapes {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    align-items: flex-start;
  }
  li {
    flex: 1 1 0;
    min-width: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 6px;
    position: relative;
    font-size: 13px;
    color: var(--gris);
    text-align: center;
  }
  li > :global(.point) {
    position: relative;
    z-index: 1;
    height: 24px;
  }
  /* Liaison vers l'étape précédente : trait d'encre si elle est faite, pointillés sinon. */
  li + li::before {
    content: '';
    position: absolute;
    top: 11px;
    right: calc(50% + 14px);
    left: calc(-50% + 14px);
    border-top: 2px dotted var(--crayon);
  }
  li.fait + li::before {
    border-top: 3px solid var(--encre);
    top: 10.5px;
  }
  li.fait,
  li.actuelle {
    color: var(--encre);
  }
  li.actuelle .nom {
    font-weight: 600;
  }
  .nom {
    line-height: 1.25;
    padding: 0 4px;
  }
</style>
