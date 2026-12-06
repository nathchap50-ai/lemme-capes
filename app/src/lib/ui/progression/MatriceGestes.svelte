<!--
  « Geste par geste » : un niveau par domaine et par geste. Chaque case est un bouton :
  il affiche sous le tableau la raison de ce niveau (« Réussi seul, exercice inédit, 5 jours après… »).
-->
<script lang="ts">
  import { app } from '$lib/etat/app.svelte';
  import { formatCourt } from '$lib/outils/dates';
  import { GESTES, LIBELLES_DOMAINES, LIBELLES_GESTES, type Domaine, type Geste } from '$lib/types';
  import { LIBELLES_NIVEAU } from './PastilleNiveau.svelte';
  import PastilleNiveau from './PastilleNiveau.svelte';

  let { domaines }: { domaines: Domaine[] } = $props();

  let choisie = $state<{ domaine: Domaine; geste: Geste } | null>(null);
  const matrice = $derived(app.progression.matrice);
  const detail = $derived.by(() => {
    if (!choisie) return null;
    const cle = `${choisie.domaine}:${choisie.geste}`;
    const j = app.progression.justifications?.[cle];
    const t = j ? app.tentatives.find((x) => x.id === j.tentative) : undefined;
    const a = t ? app.base.activites.get(t.activiteId) : undefined;
    const activite = a && 'titre' in a ? a.titre : undefined;
    return { ...choisie, niveau: matrice[choisie.domaine][choisie.geste], texte: j?.texte, activite, jour: t?.jour };
  });

  function choisir(domaine: Domaine, geste: Geste) {
    choisie = choisie?.domaine === domaine && choisie.geste === geste ? null : { domaine, geste };
  }
</script>

<div class="defile">
  <table>
    <thead>
      <tr>
        <td></td>
        {#each GESTES as g (g)}<th scope="col">{LIBELLES_GESTES[g]}</th>{/each}
      </tr>
    </thead>
    <tbody>
      {#each domaines as d (d)}
        <tr>
          <th scope="row">{LIBELLES_DOMAINES[d]}</th>
          {#each GESTES as g (g)}
            {@const niveau = matrice[d][g]}
            {@const actif = choisie?.domaine === d && choisie.geste === g}
            <td>
              <button
                type="button"
                class="case"
                class:actif
                aria-expanded={actif}
                aria-controls="pourquoi-niveau"
                aria-label="{LIBELLES_DOMAINES[d]}, {LIBELLES_GESTES[g].toLowerCase()} : {LIBELLES_NIVEAU[niveau].toLowerCase()}. Pourquoi ce niveau ?"
                onclick={() => choisir(d, g)}
              >
                <PastilleNiveau {niveau} />
              </button>
            </td>
          {/each}
        </tr>
      {/each}
    </tbody>
  </table>
</div>

<div id="pourquoi-niveau" class="pourquoi" aria-live="polite">
  {#if detail}
    <p class="titre">
      <PastilleNiveau niveau={detail.niveau} taille={14} />
      <strong>{LIBELLES_DOMAINES[detail.domaine]} · {LIBELLES_GESTES[detail.geste].toLowerCase()}</strong>{' : '}{LIBELLES_NIVEAU[detail.niveau].toLowerCase()}
    </p>
    {#if detail.texte}
      <p>{detail.texte}{#if detail.activite}{' '}Activité : <em>{detail.activite}</em>.{/if}</p>
    {:else}
      <p>Pas encore de tentative sur ce geste dans ce domaine.</p>
    {/if}
  {:else}
    <p class="aide">Choisis une case pour savoir pourquoi elle a ce niveau.</p>
  {/if}
</div>

<style>
  .defile {
    overflow-x: auto;
  }
  table {
    width: 100%;
    min-width: 540px;
    border-collapse: collapse;
    text-align: center;
  }
  thead th {
    font-weight: 400;
    font-size: 13px;
    color: var(--gris);
    padding: 0 6px 10px;
    vertical-align: bottom;
    line-height: 1.25;
  }
  tbody th {
    text-align: left;
    font-weight: 600;
    padding: 4px 0;
    border-top: 1px solid var(--ligne-interne);
    line-height: 1.25;
  }
  tbody td {
    padding: 2px 6px;
    border-top: 1px solid var(--ligne-interne);
  }
  .case {
    width: 100%;
    min-height: var(--cible-min);
    display: flex;
    align-items: center;
    justify-content: center;
    background: none;
    border: 1px solid transparent;
    border-radius: var(--rayon-petit);
    cursor: pointer;
    transition: border-color var(--duree-courte) var(--courbe);
  }
  .case:hover {
    border-color: var(--bordure-douce);
  }
  .case.actif {
    border-color: var(--encre);
    background: var(--papier);
  }
  .pourquoi {
    margin-top: 12px;
    padding-top: 12px;
    border-top: 1px solid var(--ligne-interne);
    font-size: 14px;
    color: var(--encre-douce);
    min-height: 52px;
  }
  .pourquoi .titre {
    display: flex;
    align-items: center;
    gap: 8px;
    color: var(--encre);
    margin-bottom: 2px;
  }
  .aide {
    color: var(--gris);
  }
</style>
