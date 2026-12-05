<!-- Cours et notions : toutes les fiches, par domaine, avec recherche. -->
<script lang="ts">
  import { app } from '$lib/etat/app.svelte';
  import { DOMAINES, LIBELLES_DOMAINES, type Domaine, type Notion } from '$lib/types';
  import { normaliser } from '$lib/contenus/source';
  import EnTetePage from '$lib/ui/EnTetePage.svelte';
  import Icone from '$lib/ui/Icone.svelte';

  let recherche = $state('');
  const niveaux = $derived(app.progression.notions);
  const parDomaine = $derived.by(() => {
    const q = normaliser(recherche);
    const res = new Map<Domaine, Notion[]>();
    for (const n of app.base.notions.values()) {
      if (q && !normaliser(n.titre).includes(q)) continue;
      const l = res.get(n.domaine) ?? [];
      l.push(n);
      res.set(n.domaine, l);
    }
    for (const l of res.values()) l.sort((a, b) => a.titre.localeCompare(b.titre, 'fr'));
    return DOMAINES.filter((d) => res.has(d)).map((d) => ({ domaine: d, notions: res.get(d)! }));
  });
  const LIBELLE_NIVEAU = { 'non-aborde': 'Pas encore vue', aborde: 'Abordée', 'en-cours': 'En cours', acquis: 'Acquise' };
</script>

<svelte:head><title>Cours et notions · Lemme</title></svelte:head>

<EnTetePage surtitre="{app.base.notions.size} notions" titre="Cours et notions">
  {#snippet droite()}
    <label class="recherche">
      <Icone nom="recherche" taille={18} />
      <span class="visuellement-cache">Chercher une notion</span>
      <input type="search" placeholder="Chercher une notion" bind:value={recherche} />
    </label>
  {/snippet}
</EnTetePage>

{#each parDomaine as { domaine, notions } (domaine)}
  <section class="domaine" aria-labelledby="d-{domaine}">
    <h2 id="d-{domaine}">{LIBELLES_DOMAINES[domaine]} <span class="discret petit">{notions.length}</span></h2>
    <ul>
      {#each notions as n (n.id)}
        <li>
          <a href="/notions/{n.id}">
            <span class="pastille {niveaux[n.id]}" title={LIBELLE_NIVEAU[niveaux[n.id]]}></span>
            <span>{n.titre}</span>
          </a>
        </li>
      {/each}
    </ul>
  </section>
{:else}
  <p class="discret">Aucune notion ne correspond à « {recherche} ».</p>
{/each}

<style>
  .recherche {
    display: flex;
    align-items: center;
    gap: 8px;
    background: var(--carte);
    border: 1px solid var(--bordure-douce);
    border-radius: var(--rayon-petit);
    padding: 0 12px;
    min-height: var(--cible-min);
    color: var(--gris);
  }
  .recherche input {
    border: 0;
    background: transparent;
    font: inherit;
    color: var(--encre);
    outline: none;
    width: 220px;
  }
  .domaine {
    background: var(--carte);
    border: 1px solid var(--ligne);
    border-radius: var(--rayon);
    padding: 18px 22px;
  }
  h2 {
    font-size: 21px;
    margin-bottom: 10px;
  }
  ul {
    list-style: none;
    margin: 0;
    padding: 0;
    columns: 260px 3;
    column-gap: 28px;
  }
  li {
    break-inside: avoid;
  }
  li a {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 6px 0;
  }
  .pastille {
    width: 10px;
    height: 10px;
    border-radius: 50%;
    border: 1.5px solid var(--crayon);
    flex: 0 0 auto;
  }
  .aborde {
    border-color: var(--encre);
  }
  .en-cours {
    border-color: var(--encre);
    background: linear-gradient(90deg, var(--encre) 50%, transparent 50%);
  }
  .acquis {
    border-color: var(--encre);
    background: var(--encre);
  }
</style>
