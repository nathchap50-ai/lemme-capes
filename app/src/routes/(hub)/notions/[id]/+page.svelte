<!-- Fiche d'une notion : cours, prérequis, notions liées (rétroliens), activités. -->
<script lang="ts">
  import { page } from '$app/state';
  import { app } from '$lib/etat/app.svelte';
  import { activitesDe } from '$lib/contenus/base';
  import { LIBELLES_ACTIVITES, LIBELLES_DOMAINES } from '$lib/types';
  import Contenu from '$lib/ui/Contenu.svelte';
  import EtiquetteOrigine from '$lib/ui/EtiquetteOrigine.svelte';
  import Icone from '$lib/ui/Icone.svelte';
  import Panneau from '$lib/ui/Panneau.svelte';

  const notion = $derived(app.base.notions.get(page.params.id ?? ''));
  const retroliens = $derived(notion ? (app.base.retroliens.get(notion.id) ?? []) : []);
  const activites = $derived(notion ? activitesDe(app.base, notion.id, app.profil?.id) : []);
  const parType = $derived(
    Object.entries(
      activites.reduce<Record<string, number>>((acc, a) => ((acc[a.type] = (acc[a.type] ?? 0) + 1), acc), {})
    ) as [keyof typeof LIBELLES_ACTIVITES, number][]
  );
  const titre = (id: string) => app.base.notions.get(id)?.titre ?? id;
</script>

<svelte:head><title>{notion?.titre ?? 'Notion'} · Lemme</title></svelte:head>

<a href="/notions" class="retour"><Icone nom="retour" taille={18} />Cours et notions</a>

{#if notion}
  <header>
    <p class="surtitre">{LIBELLES_DOMAINES[notion.domaine]}</p>
    <h1>{notion.titre}</h1>
    <div class="etiquettes"><EtiquetteOrigine origine={notion.origine} relecture={notion.relecture} source={notion.source} /></div>
  </header>

  <div class="colonnes">
    <Panneau element="article" class="fiche">
      <Contenu source={notion.corps} />
    </Panneau>

    <aside>
      {#if notion.prerequis.length}
        <Panneau serre>
          <h2>Prérequis</h2>
          <ul>{#each notion.prerequis as p (p)}<li><a href="/notions/{p}">{titre(p)}</a></li>{/each}</ul>
        </Panneau>
      {/if}
      {#if notion.ouvreSur.length}
        <Panneau serre>
          <h2>Ouvre sur</h2>
          <ul>{#each notion.ouvreSur as p (p)}<li><a href="/notions/{p}">{titre(p)}</a></li>{/each}</ul>
        </Panneau>
      {/if}
      {#if retroliens.length}
        <Panneau serre>
          <h2>Citée par</h2>
          <ul>{#each retroliens as p (p)}<li><a href="/notions/{p}">{titre(p)}</a></li>{/each}</ul>
        </Panneau>
      {/if}
      <Panneau serre>
        <h2>S'entraîner</h2>
        {#if parType.length}
          <ul>{#each parType as [type, n] (type)}<li>{LIBELLES_ACTIVITES[type]} <span class="discret">· {n}</span></li>{/each}</ul>
          <a class="lien-action" href="/entrainement?notion={notion.id}">Lancer une série sur cette notion</a>
        {:else}
          <p class="discret petit">Pas encore d'activité pour cette notion.</p>
        {/if}
      </Panneau>
    </aside>
  </div>
{:else}
  <h1>Notion introuvable</h1>
  <p class="discret">Cette fiche n'existe pas (encore).</p>
{/if}

<style>
  .retour {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-weight: 600;
    min-height: var(--cible-min);
    align-self: flex-start;
  }
  h1 {
    font-size: 38px;
    margin-top: 4px;
  }
  .etiquettes {
    margin-top: 10px;
  }
  .colonnes {
    display: flex;
    flex-wrap: wrap;
    gap: 24px;
    align-items: flex-start;
  }
  .colonnes > :global(.fiche) {
    flex: 1 1 520px;
    min-width: 0;
    max-width: 820px;
    font-size: 16px;
    line-height: 1.6;
    padding: 26px 30px;
  }
  aside {
    flex: 0 1 280px;
    display: flex;
    flex-direction: column;
    gap: 14px;
  }
  aside h2 {
    font-size: 17px;
    margin-bottom: 6px;
  }
  aside ul {
    margin: 0;
    padding-left: 1.1em;
  }
  aside li {
    margin: 3px 0;
  }
  aside a {
    text-decoration: underline;
    text-decoration-color: var(--rouge);
    text-underline-offset: 3px;
  }
  .lien-action {
    display: inline-block;
    margin-top: 10px;
    font-weight: 600;
  }
</style>
