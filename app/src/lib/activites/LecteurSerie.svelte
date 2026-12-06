<!--
  Joue une série d'entraînement libre (contexte `libre`), puis affiche un court bilan.
  Une série de plusieurs éléments est enregistrée à chaque pas (collection `series`) : on peut la quitter
  et la reprendre plus tard, avec la réponse commencée.
-->
<script lang="ts">
  import { onDestroy, untrack } from 'svelte';
  import { app } from '$lib/etat/app.svelte';
  import Bouton from '$lib/ui/Bouton.svelte';
  import type { BrouillonReponse, SerieLibre, Tentative } from '$lib/types';
  import JouerActivite from './JouerActivite.svelte';
  import { aRetravailler, avancerSerie, avecBrouillon, bilanSerie, cleBrouillonSerie, TAILLE_MIN_HISTORIQUE } from './series';

  let {
    serie: depart,
    onfin,
    onrefaire
  }: {
    serie: SerieLibre;
    /** Retour au choix d'une série (la série en cours reste gardée). */
    onfin: () => void;
    /** Relancer une série avec les activités qui ont résisté. */
    onrefaire?: (elements: string[]) => void;
  } = $props();

  // La série jouée est une copie locale : on la fait avancer ici et on l'enregistre à chaque pas.
  // (la page recrée le lecteur pour chaque série, d'où la lecture unique de `depart`).
  const initiale = untrack(() => $state.snapshot(depart) as SerieLibre);
  let serie = $state<SerieLibre>(initiale);
  const garder = $derived(serie.elements.length >= TAILLE_MIN_HISTORIQUE);
  const reprise = initiale.position > 0 || !!Object.keys(initiale.brouillons ?? {}).length;
  let bilan = $state<HTMLElement>();
  let attente: ReturnType<typeof setTimeout> | undefined;

  const finie = $derived(serie.statut === 'terminee');
  const resume = $derived(bilanSerie(serie, app.tentatives));
  const aRevoir = $derived(finie ? aRetravailler(serie, app.tentatives) : []);

  const maintenant = () => new Date().toISOString();

  function enregistrer() {
    clearTimeout(attente);
    attente = undefined;
    if (garder) void app.enregistrerSerie(serie);
  }

  /** Les brouillons s'écrivent souvent : on regroupe les enregistrements. */
  function enregistrerBientot() {
    clearTimeout(attente);
    attente = setTimeout(enregistrer, 800);
  }

  function brouillon(b: BrouillonReponse) {
    serie = avecBrouillon(serie, b, maintenant());
    enregistrerBientot();
  }

  function suivant(r: { tentative?: Tentative }) {
    serie = avancerSerie(serie, r.tentative?.id, maintenant());
    enregistrer();
    if (serie.statut === 'terminee') queueMicrotask(() => bilan?.focus());
    if (typeof window !== 'undefined') window.scrollTo?.({ top: 0 });
  }

  onDestroy(() => {
    if (attente) enregistrer();
  });
</script>

<div class="serie">
  <header class="tete">
    <p class="surtitre">{serie.titre}</p>
    {#if !finie}<p class="discret petit">{serie.position + 1} sur {serie.elements.length}</p>{/if}
    <Bouton variante="lien" onclick={onfin}>{finie ? 'Fermer' : garder ? 'Reprendre plus tard' : 'Arrêter'}</Bouton>
  </header>

  {#if finie}
    <section class="bilan">
      <h1 tabindex="-1" bind:this={bilan}>Série terminée</h1>
      <p class="discret">
        {#if resume.faites}
          {resume.seul} réussie{resume.seul > 1 ? 's' : ''} sans aide sur {resume.faites}. Tout compte dans ta progression.
        {:else}
          Rien n'a été enregistré.
        {/if}
      </p>
      {#if garder}<p class="discret petit">Tu la retrouves dans l'historique de l'entraînement libre.</p>{/if}
      <div class="actions">
        {#if aRevoir.length && onrefaire}
          <Bouton onclick={() => onrefaire(aRevoir)}>Refaire celle{aRevoir.length > 1 ? 's' : ''} qui {aRevoir.length > 1 ? 'ont' : 'a'} résisté ({aRevoir.length})</Bouton>
        {/if}
        <Bouton variante={aRevoir.length ? 'secondaire' : 'principal'} onclick={onfin}>Nouvelle série</Bouton>
        <Bouton variante="secondaire" href="/">Revenir à aujourd'hui</Bouton>
      </div>
    </section>
  {:else}
    {#if reprise && garder}<p class="reprise" role="status">On reprend où tu en étais.</p>{/if}
    {#key cleBrouillonSerie(serie)}
      <JouerActivite
        element={serie.elements[serie.position]}
        ctx={{ contexte: 'libre' }}
        brouillon={serie.brouillons?.[cleBrouillonSerie(serie)]}
        onbrouillon={garder ? brouillon : undefined}
        ontermine={suivant}
        libelleSuite={serie.position === serie.elements.length - 1 ? 'Terminer la série' : 'Suivante'}
      />
    {/key}
  {/if}
</div>

<style>
  .serie {
    display: flex;
    flex-direction: column;
    gap: 18px;
  }
  .tete {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 6px 14px;
  }
  .tete :global(.bouton) {
    margin-left: auto;
  }
  .reprise {
    font-size: 14px;
    color: var(--encre-douce);
  }
  .bilan {
    max-width: 560px;
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  .bilan h1 {
    font-size: 32px;
    outline: none;
  }
  .actions {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    margin-top: 6px;
  }
</style>
