<!--
  Étiquette de provenance, toujours visible sur un contenu affiché (docs/05).
  « Rédigé pour Lemme · à relire » tant qu'un contenu écrit pour l'app n'a pas été relu.
-->
<script lang="ts">
  import type { Origine, Relecture } from '$lib/types';

  let { origine, relecture, source }: { origine: Origine; relecture?: Relecture; source?: string } = $props();

  const libelle = $derived.by(() => {
    switch (origine) {
      case 'officiel':
        return 'Document officiel';
      case 'jury':
        return 'Publié par le jury';
      case 'ia':
        return "Commentaire de l'IA";
      case 'utilisateur':
        return 'Mon document';
      default:
        return relecture?.statut === 'relu' ? 'Corrigé pédagogique relu' : 'Rédigé pour Lemme · à relire';
    }
  });
  const ton = $derived(
    origine === 'officiel' || origine === 'jury' || (origine === 'lemme' && relecture?.statut === 'relu') ? 'sur' : origine === 'ia' ? 'ia' : 'neutre'
  );
</script>

<span class="etiquette {ton}" title={source}>{libelle}</span>

<style>
  .etiquette {
    display: inline-block;
    font-size: 12px;
    font-weight: 600;
    line-height: 1.3;
    border: 1px solid var(--bordure-douce);
    border-radius: 4px;
    padding: 2px 6px;
    color: var(--gris);
    white-space: nowrap;
  }
  .sur {
    color: var(--vert-fonce);
    border-color: var(--vert-bordure);
  }
  .ia {
    font-style: italic;
  }
</style>
