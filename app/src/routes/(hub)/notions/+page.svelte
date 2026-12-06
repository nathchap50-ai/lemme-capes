<!--
  Cours et notions : toutes les fiches, par domaine, avec recherche (vue « Liste »),
  ou la carte d'un domaine, des prérequis vers ce qu'elles ouvrent (vue « Carte »).
  Vue « Mes documents » : les documents personnels de la candidate.
  Paramètres d'URL : `?vue=carte&domaine=<id>`, `?vue=documents`.
-->
<script lang="ts">
  import { goto } from '$app/navigation';
  import { page } from '$app/state';
  import { app } from '$lib/etat/app.svelte';
  import { ordreParcours } from '$lib/ui/progression/logique';
  import { DOMAINES, LIBELLES_DOMAINES, type Domaine, type Notion } from '$lib/types';
  import { normaliser } from '$lib/contenus/source';
  import Bouton from '$lib/ui/Bouton.svelte';
  import EnTetePage from '$lib/ui/EnTetePage.svelte';
  import Icone from '$lib/ui/Icone.svelte';
  import CarteDomaine from '$lib/ui/notions/CarteDomaine.svelte';
  import MesDocuments from '$lib/ui/notions/MesDocuments.svelte';
  import PastilleNiveau from '$lib/ui/progression/PastilleNiveau.svelte';

  const vue = $derived.by(() => {
    const v = page.url.searchParams.get('vue');
    return v === 'carte' || v === 'documents' ? v : 'liste';
  });
  const domainesPresents = $derived(DOMAINES.filter((d) => [...app.base.notions.values()].some((n) => n.domaine === d)));
  const notionDuJour = $derived(app.seancePrevue?.notionPrincipale);
  const domaineCarte = $derived.by((): Domaine | undefined => {
    const d = page.url.searchParams.get('domaine') as Domaine | null;
    if (d && domainesPresents.includes(d)) return d;
    const jour = notionDuJour ? app.base.notions.get(notionDuJour)?.domaine : undefined;
    return jour ?? domainesPresents[0];
  });
  const notionsCarte = $derived(domaineCarte ? [...app.base.notions.values()].filter((n) => n.domaine === domaineCarte) : []);
  const ordre = $derived.by(() => {
    const o = ordreParcours(app.base, app.reglages);
    return (a: Notion, b: Notion) => (o.get(a.id) ?? 1e9) - (o.get(b.id) ?? 1e9) || a.titre.localeCompare(b.titre, 'fr');
  });

  function changer(params: Record<string, string>) {
    const u = new URL(page.url);
    for (const [k, v] of Object.entries(params)) u.searchParams.set(k, v);
    goto(`${u.pathname}${u.search}`, { replaceState: true, noScroll: true, keepFocus: true });
  }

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
    <div class="outils">
      {#if vue === 'liste'}
        <label class="recherche">
          <Icone nom="recherche" taille={18} />
          <span class="visuellement-cache">Chercher une notion</span>
          <input type="search" placeholder="Chercher une notion" bind:value={recherche} />
        </label>
      {/if}
      <div class="vues" role="group" aria-label="Affichage">
        <Bouton variante="pastille" actif={vue === 'liste'} onclick={() => changer({ vue: 'liste' })}>Liste</Bouton>
        <Bouton variante="pastille" actif={vue === 'carte'} onclick={() => changer({ vue: 'carte' })}>Carte</Bouton>
        <Bouton variante="pastille" actif={vue === 'documents'} onclick={() => changer({ vue: 'documents' })}>Mes documents</Bouton>
      </div>
    </div>
  {/snippet}
</EnTetePage>

{#if vue === 'documents'}
  <MesDocuments />
{:else if vue === 'carte'}
  <section class="vue-carte" aria-labelledby="t-carte">
    <div class="tete-carte">
      <h2 id="t-carte">{domaineCarte ? LIBELLES_DOMAINES[domaineCarte] : 'Carte'}</h2>
      <div class="domaines-choix" role="group" aria-label="Domaine">
        {#each domainesPresents as d (d)}
          <Bouton variante="pastille" actif={d === domaineCarte} onclick={() => changer({ vue: 'carte', domaine: d })}>{LIBELLES_DOMAINES[d]}</Bouton>
        {/each}
      </div>
    </div>
    {#if domaineCarte}
      {#key domaineCarte}
        <CarteDomaine notions={notionsCarte} niveaux={niveaux} {ordre} aujourdhui={notionDuJour} nom={LIBELLES_DOMAINES[domaineCarte]} />
      {/key}
    {/if}
    <p class="legende-carte">
      <span><PastilleNiveau niveau="acquis" taille={12} />acquise</span>
      <span><PastilleNiveau niveau="en-cours" taille={12} />en cours</span>
      <span><PastilleNiveau niveau="aborde" taille={12} />abordée</span>
      <span><PastilleNiveau niveau="non-aborde" taille={12} />à venir</span>
      <span><span class="trait"></span>prérequis travaillé</span>
      <span><span class="trait pointille"></span>prérequis à venir</span>
      <span>De gauche à droite : des prérequis vers ce qu'ils ouvrent.</span>
    </p>
  </section>
{:else}
{#each parDomaine as { domaine, notions } (domaine)}
  <section class="domaine" aria-labelledby="d-{domaine}">
    <h2 id="d-{domaine}">{LIBELLES_DOMAINES[domaine]} <span class="discret petit">{notions.length}</span></h2>
    <ul>
      {#each notions as n (n.id)}
        <li>
          <a href="/notions/{n.id}">
            <PastilleNiveau niveau={niveaux[n.id] ?? 'non-aborde'} taille={12} libelle={LIBELLE_NIVEAU[niveaux[n.id] ?? 'non-aborde']} />
            <span>{n.titre}</span>
          </a>
        </li>
      {/each}
    </ul>
  </section>
{:else}
  <p class="discret">Aucune notion ne correspond à « {recherche} ».</p>
{/each}
{/if}

<style>
  .outils {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 12px;
  }
  .vues {
    display: flex;
    gap: 6px;
  }
  .vue-carte {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }
  .tete-carte {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: baseline;
    gap: 10px;
  }
  .tete-carte h2 {
    font-size: 28px;
    margin: 0;
  }
  .domaines-choix {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }
  .legende-carte {
    display: flex;
    flex-wrap: wrap;
    gap: 6px 18px;
    font-size: 13px;
    color: var(--gris);
  }
  .legende-carte > span {
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }
  .trait {
    width: 22px;
    border-top: 1.5px solid var(--encre);
  }
  .trait.pointille {
    border-top: 2px dotted var(--bordure-douce);
  }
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
</style>
