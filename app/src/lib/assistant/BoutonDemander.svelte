<!--
  Ouvre le panneau « Demander » sur ce que le candidat regarde. Toujours visible : sans assistant connecté,
  le panneau explique comment en connecter un et propose de copier la question pour ChatGPT.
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

<Bouton variante="secondaire" {petit} icone="assistant" onclick={() => demande.ouvrir(quoi())}>{libelle}</Bouton>
