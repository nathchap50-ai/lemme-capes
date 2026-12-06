<!--
  Avant d'envoyer (docs/06 § 6.6) : la liste exacte de ce qui part, vers qui, et comment l'éviter.
  Affiché au premier envoi vers un fournisseur, et avant chaque photo (sauf réglage contraire).
-->
<script lang="ts">
  import Bouton from '$lib/ui/Bouton.svelte';
  import { NOMS_FOURNISSEURS, type ElementEnvoye, type FournisseurActif } from './contrat';
  import type { MotifConfirmation } from './garde-fous';

  let {
    fournisseur,
    elements,
    motif,
    libelleAction,
    envoyer,
    annuler
  }: {
    fournisseur: FournisseurActif;
    elements: ElementEnvoye[];
    motif: MotifConfirmation;
    libelleAction: string;
    envoyer: () => void;
    annuler: () => void;
  } = $props();

  const nom = $derived(NOMS_FOURNISSEURS[fournisseur]);
  const photos = $derived(elements.filter((e) => e.nature === 'photo').length);
  let titre = $state<HTMLElement>();

  $effect(() => {
    titre?.focus();
  });
</script>

<div class="confirmation" role="alertdialog" aria-labelledby="t-confirmation" aria-describedby="d-confirmation">
  <h3 id="t-confirmation" tabindex="-1" bind:this={titre}>
    {motif === 'photo' ? `Envoyer ${photos > 1 ? 'ces photos' : 'cette photo'} à ${nom} ?` : `Envoyer à ${nom} ?`}
  </h3>
  <p id="d-confirmation" class="doux">
    « {libelleAction} » envoie à {nom}, avec ton abonnement :
  </p>
  <ul>
    {#each elements as e, i (i)}
      <li>{e.libelle}</li>
    {/each}
  </ul>
  <p class="petit discret">
    {#if motif === 'conversation'}
      Ces éléments partent avec ta question. Les messages suivants de cette conversation partiront sans redemander, tant que tu n'ajoutes rien de nouveau. Chaque envoi est noté dans le journal des réglages.
    {:else if motif === 'premier-envoi'}
      Rien d'autre ne part, et rien n'est envoyé sans que tu cliques. Chaque envoi est noté dans le journal des réglages. Si tu préfères garder ta copie pour toi, le corrigé et l'auto-correction restent là.
    {:else}
      Tes photos restent sur cet ordinateur ; elles ne sont transmises que pour cette demande. Tu peux ne plus voir cette question dans les réglages.
    {/if}
  </p>
  <div class="actions">
    <Bouton onclick={envoyer}>Envoyer</Bouton>
    <Bouton variante="lien" onclick={annuler}>Ne pas envoyer</Bouton>
  </div>
</div>

<style>
  .confirmation {
    background: var(--papier);
    border: 1px solid var(--bordure-douce);
    border-radius: var(--rayon-moyen);
    padding: 16px 18px;
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  h3 {
    font-size: 19px;
    outline: none;
  }
  .doux {
    color: var(--encre-douce);
  }
  ul {
    margin: 0;
    padding-left: 1.2em;
    display: flex;
    flex-direction: column;
    gap: 2px;
  }
  .actions {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    align-items: center;
    margin-top: 4px;
  }
</style>
