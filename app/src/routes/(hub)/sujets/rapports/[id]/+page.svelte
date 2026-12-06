<!-- Un rapport du jury : sommaire et conseils récurrents résumés, lien vers le PDF officiel. -->
<script lang="ts">
  import { page } from '$app/state';
  import { app } from '$lib/etat/app.svelte';
  import { ouvrirLien } from '$lib/outils/systeme';
  import Bouton from '$lib/ui/Bouton.svelte';
  import Contenu from '$lib/ui/Contenu.svelte';
  import EtiquetteOrigine from '$lib/ui/EtiquetteOrigine.svelte';
  import Icone from '$lib/ui/Icone.svelte';
  import Panneau from '$lib/ui/Panneau.svelte';
  import { nomEpreuve } from '$lib/ui/sujets/catalogue';
  import { memeUrl } from '$lib/contenus/annales';

  const rapport = $derived(app.base.rapports?.get(page.params.id ?? ''));
  const sujets = $derived(rapport ? [...(app.base.annales?.values() ?? [])].filter((a) => memeUrl(a.rapport, rapport.url)) : []);
</script>

<svelte:head><title>{rapport?.titre ?? 'Rapport du jury'} · Lemme</title></svelte:head>

<a href="/sujets" class="retour"><Icone nom="retour" taille={18} />Sujets du CAPES</a>

{#if rapport}
  <header>
    <p class="surtitre">Rapport du jury · session {rapport.session}</p>
    <h1>{rapport.titre}</h1>
    <div class="etiquettes">
      <EtiquetteOrigine origine={rapport.origine} relecture={rapport.relecture} source={rapport.source} />
      <span class="discret petit">Résumé avec nos mots ; le rapport complet fait foi.</span>
    </div>
  </header>
  <div class="colonnes">
    <Panneau element="article" class="corps">
      <Contenu source={rapport.corps} />
    </Panneau>
    <aside>
      {#if rapport.url}
        <Bouton variante="secondaire" onclick={() => ouvrirLien(rapport.url!)}>Ouvrir le rapport officiel <Icone nom="externe" taille={16} /></Bouton>
      {/if}
      {#if sujets.length}
        <Panneau serre>
          <h2>Sujets commentés</h2>
          <ul>
            {#each sujets as a (a.id)}
              <li><a href="/sujets/{a.id}">{nomEpreuve(app.base, a)}</a>{#if a.pagesRapport}<span class="discret petit"> · p. {a.pagesRapport}</span>{/if}</li>
            {/each}
          </ul>
        </Panneau>
      {/if}
    </aside>
  </div>
{:else}
  <h1>Rapport introuvable</h1>
  <p class="discret">Ce rapport n'est pas (ou plus) référencé.</p>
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
    font-size: 34px;
    margin-top: 4px;
    max-width: 30ch;
  }
  .etiquettes {
    margin-top: 10px;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 10px;
  }
  .colonnes {
    display: flex;
    flex-wrap: wrap;
    gap: 24px;
    align-items: flex-start;
  }
  .colonnes > :global(.corps) {
    flex: 1 1 520px;
    min-width: 0;
    max-width: 820px;
    line-height: 1.6;
  }
  .colonnes :global(table) {
    border-collapse: collapse;
    width: 100%;
    margin: 0.6em 0 1em;
    font-size: 14px;
  }
  .colonnes :global(th),
  .colonnes :global(td) {
    text-align: left;
    padding: 6px 8px;
    border-top: 1px solid var(--ligne-interne);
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
  aside a {
    text-decoration: underline;
    text-decoration-color: var(--rouge);
    text-underline-offset: 3px;
  }
</style>
