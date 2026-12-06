<!--
  Ouvre le panneau « Demander » sur ce que le candidat regarde. N'apparaît que si un assistant est choisi
  dans les réglages : sans assistant, l'app reste telle quelle.
-->
<script lang="ts">
  import Bouton from '$lib/ui/Bouton.svelte';
  import { demande, type DemandeOuverte } from './demander.svelte';

  let {
    demande: quoi,
    libelle = 'Poser une question',
    petit = true
  }: {
    /** Calculé au clic : la réponse jointe est celle du moment. */
    demande: () => DemandeOuverte;
    libelle?: string;
    petit?: boolean;
  } = $props();
</script>

{#if demande.possible}
  <Bouton variante="secondaire" {petit} icone="assistant" onclick={() => demande.ouvrir(quoi())}>{libelle}</Bouton>
{/if}
