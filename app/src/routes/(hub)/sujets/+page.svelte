<!--
  Sujets du CAPES (docs/03 § 3.6) : les sujets officiels par concours, session et épreuve,
  avec le lien vers le PDF officiel, les exercices et les notions mobilisées, et le rapport du jury.
  Les sujets commencés en conditions réelles et pas terminés apparaissent « en suspens ».
-->
<script lang="ts">
  import { app } from '$lib/etat/app.svelte';
  import { formatLong } from '$lib/outils/dates';
  import { ouvrirLien } from '$lib/outils/systeme';
  import Bouton from '$lib/ui/Bouton.svelte';
  import EnTetePage from '$lib/ui/EnTetePage.svelte';
  import Icone from '$lib/ui/Icone.svelte';
  import CarteSujet from '$lib/ui/sujets/CarteSujet.svelte';
  import { grouperSujets, nomEpreuve } from '$lib/ui/sujets/catalogue';
  import { etatEnSuspens } from '$lib/ui/sujets/chrono';

  const profilActif = $derived(app.profil?.id);
  let tous = $state(false);
  const groupes = $derived(grouperSujets(app.base, profilActif));
  const visibles = $derived(tous || !profilActif ? groupes : groupes.filter((g) => g.profil === profilActif));
  const autres = $derived(groupes.length - visibles.length);
  const suspens = $derived(app.sujetsEnSuspens);
  const maintenant = Date.now();
</script>

<svelte:head><title>Sujets du CAPES · Lemme</title></svelte:head>

<EnTetePage
  surtitre="Annales officielles"
  titre="Sujets du CAPES"
  sousTitre="Chaque sujet se traite question par question, ou en entier avec la durée réelle de l'épreuve. L'énoncé reste celui du document officiel."
>
  {#snippet droite()}
    {#if profilActif && groupes.length > 1}
      <div class="filtre" role="group" aria-label="Sujets affichés">
        <Bouton variante="pastille" petit actif={!tous} onclick={() => (tous = false)}>{app.profil?.nomCourt}</Bouton>
        <Bouton variante="pastille" petit actif={tous} onclick={() => (tous = true)}>Tous les concours</Bouton>
      </div>
    {/if}
  {/snippet}
</EnTetePage>

{#if suspens.length}
  <section class="suspens" aria-labelledby="t-suspens">
    <h2 id="t-suspens">En suspens</h2>
    <ul>
      {#each suspens as s (s.id)}
        {@const a = app.base.annales?.get(s.annale)}
        {#if a}
          <li>
            <div>
              <p class="titre-suspens">{nomEpreuve(app.base, a)} · session {a.session}</p>
              <p class="discret petit">Commencé le {formatLong(s.jour).toLowerCase()} · {etatEnSuspens(s, maintenant)}</p>
            </div>
            <Bouton href="/sujets/{a.id}/chrono" variante="secondaire" petit>Reprendre</Bouton>
          </li>
        {/if}
      {/each}
    </ul>
  </section>
{/if}

{#each visibles as g (g.profil)}
  <section class="concours" aria-labelledby="c-{g.profil}">
    <h2 id="c-{g.profil}">{g.nom}</h2>
    {#each g.sessions as s (s.session)}
      <div class="session">
        <div class="tete-session">
          <h3>Session {s.session || 'non datée'}</h3>
          {#if s.rapport}
            <p class="rapport">
              <a href="/sujets/rapports/{s.rapport.id}">Rapport du jury {s.session}</a>
              {#if s.rapport.url}
                <button type="button" class="lien-externe" onclick={() => ouvrirLien(s.rapport!.url!)}>
                  PDF officiel <Icone nom="externe" taille={14} />
                </button>
              {/if}
            </p>
          {/if}
        </div>
        <div class="cartes">
          {#each s.annales as a (a.id)}
            <CarteSujet annale={a} />
          {/each}
        </div>
      </div>
    {/each}
  </section>
{:else}
  <p class="discret">Aucun sujet officiel n'est encore référencé.</p>
{/each}

{#if !tous && autres > 0}
  <p class="discret petit">
    Les sujets de l'autre voie restent utiles pour s'entraîner : <button type="button" class="lien" onclick={() => (tous = true)}>les afficher</button>.
  </p>
{/if}

<style>
  .filtre {
    display: flex;
    gap: 8px;
    flex-wrap: wrap;
  }
  h2 {
    font-size: 24px;
  }
  .suspens {
    background: var(--papier-clair);
    border: 1px dashed var(--bordure-douce);
    border-radius: var(--rayon);
    padding: 16px 22px;
  }
  .suspens h2 {
    font-size: 20px;
    margin-bottom: 6px;
  }
  .suspens ul {
    list-style: none;
    margin: 0;
    padding: 0;
  }
  .suspens li {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    padding: 10px 0;
    border-top: 1px solid var(--ligne-interne);
  }
  .suspens li:first-child {
    border-top: 0;
  }
  .titre-suspens {
    font-weight: 600;
  }
  .concours {
    display: flex;
    flex-direction: column;
    gap: 14px;
  }
  .session {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  .tete-session {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    justify-content: space-between;
    gap: 6px 16px;
    border-bottom: 1px solid var(--ligne);
    padding-bottom: 6px;
  }
  h3 {
    font-size: 19px;
  }
  .rapport {
    display: flex;
    align-items: center;
    gap: 14px;
    font-size: 14px;
  }
  .rapport a {
    font-weight: 600;
    text-decoration: underline;
    text-decoration-color: var(--rouge);
    text-underline-offset: 3px;
    min-height: var(--cible-min);
    display: inline-flex;
    align-items: center;
  }
  .lien-externe,
  .lien {
    background: none;
    border: 0;
    padding: 0;
    color: var(--encre-douce);
    display: inline-flex;
    align-items: center;
    gap: 4px;
    min-height: var(--cible-min);
    font-size: 14px;
  }
  .lien {
    min-height: 0;
    text-decoration: underline;
    font-size: inherit;
    color: inherit;
  }
  .lien-externe:hover,
  .lien:hover {
    color: var(--rouge);
  }
  .cartes {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(min(100%, 340px), 1fr));
    gap: 14px;
  }
</style>
