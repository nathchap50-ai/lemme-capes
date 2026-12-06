<!-- Un sujet officiel dans la liste : épreuve, durée, exercices, état (fait, en suspens), liens. -->
<script lang="ts">
  import { app } from '$lib/etat/app.svelte';
  import { formatCourt } from '$lib/outils/dates';
  import { ouvrirLien } from '$lib/outils/systeme';
  import type { Annale } from '$lib/types';
  import EtiquetteOrigine from '../EtiquetteOrigine.svelte';
  import Icone from '../Icone.svelte';
  import { nomEpreuve, resumeSujet } from './catalogue';
  import { dureeDuSujet, enCoursDuSujet, historiqueDuSujet } from './chrono';

  let { annale }: { annale: Annale } = $props();

  const profil = $derived(annale.profil ? app.base.profils.get(annale.profil) : undefined);
  const duree = $derived(dureeDuSujet(annale, profil));
  const fait = $derived(historiqueDuSujet(app.sujets, annale.id)[0]);
  const enCours = $derived(enCoursDuSujet(app.sujets, annale.id));
  const questions = $derived(app.base.questionsParAnnale?.get(annale.id)?.length ?? 0);
  const titreId = $derived(`sujet-${annale.id}`);
  const epreuve = $derived(profil?.epreuves.find((e) => e.id === annale.epreuve));
  const rang = $derived(profil ? profil.epreuves.filter((e) => e.type === 'ecrit').findIndex((e) => e.id === annale.epreuve) : -1);
</script>

<article class="carte" aria-labelledby={titreId}>
  <div class="haut">
    <p class="surtitre">{rang >= 0 ? `Écrit ${rang + 1}` : `Session ${annale.session}`}{epreuve ? ` · coef. ${epreuve.coefficient}` : ''}</p>
    <EtiquetteOrigine origine={annale.origine} relecture={annale.relecture} source={annale.source} />
  </div>
  <h4 id={titreId}><a href="/sujets/{annale.id}">{nomEpreuve(app.base, annale)}</a></h4>
  <p class="discret petit">{resumeSujet(annale, duree)}</p>
  {#if annale.exercices.length}
    <ol class="exercices">
      {#each annale.exercices as x (x.id)}<li>{x.titre}</li>{/each}
    </ol>
  {/if}
  <div class="pied">
    <p class="etat petit">
      {#if enCours}
        <span class="marque suspens"></span>En suspens
      {:else if fait}
        <span class="marque fait"></span>Fait en conditions réelles le {formatCourt(fait.jour).toLowerCase()}
      {:else if questions}
        {questions} question{questions > 1 ? 's' : ''} réécrite{questions > 1 ? 's' : ''} à travailler
      {:else}
        Pas encore travaillé
      {/if}
    </p>
    {#if annale.url}
      <button type="button" class="externe" onclick={() => ouvrirLien(annale.url!)} aria-label="Sujet officiel, session {annale.session} (s'ouvre dans le navigateur)">
        Sujet officiel <Icone nom="externe" taille={14} />
      </button>
    {/if}
  </div>
</article>

<style>
  .carte {
    position: relative;
    background: var(--carte);
    border: 1px solid var(--ligne);
    border-radius: var(--rayon-moyen);
    padding: 16px 18px 12px;
    display: flex;
    flex-direction: column;
    gap: 6px;
    transition: border-color var(--duree-courte) var(--courbe);
  }
  .carte:hover,
  .carte:focus-within {
    border-color: var(--encre);
  }
  .haut {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 10px;
  }
  h4 {
    font-size: 21px;
  }
  h4 a::after {
    /* Toute la carte est cliquable ; le bouton « Sujet officiel » reste au-dessus. */
    content: '';
    position: absolute;
    inset: 0;
    border-radius: inherit;
  }
  .exercices {
    margin: 4px 0 0;
    padding-left: 1.3em;
    font-size: 14px;
    color: var(--encre-douce);
  }
  .exercices li {
    margin: 2px 0;
  }
  .pied {
    margin-top: auto;
    padding-top: 8px;
    border-top: 1px solid var(--ligne-interne);
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
  }
  .etat {
    color: var(--gris);
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .marque {
    width: 10px;
    height: 10px;
    border-radius: 50%;
    flex: 0 0 auto;
  }
  .marque.fait {
    background: var(--encre);
  }
  .marque.suspens {
    border: 2px solid var(--rouge);
  }
  .externe {
    position: relative;
    z-index: 1;
    background: none;
    border: 0;
    padding: 0 2px;
    min-height: var(--cible-min);
    display: inline-flex;
    align-items: center;
    gap: 4px;
    font-size: 14px;
    color: var(--encre-douce);
    white-space: nowrap;
  }
  .externe:hover {
    color: var(--rouge);
  }
</style>
