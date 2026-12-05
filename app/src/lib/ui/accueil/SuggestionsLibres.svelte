<!-- « Un peu plus de temps ? » : trois suggestions au plus, jamais obligatoires (docs/03 § 3.1). -->
<script lang="ts">
  import type { SuggestionLibre } from '$lib/types';

  let { suggestions, titre = 'Un peu plus de temps ?' }: { suggestions: SuggestionLibre[]; titre?: string } = $props();
</script>

{#if suggestions.length}
  <section class="plus" aria-labelledby="titre-plus">
    <h2 id="titre-plus">{titre}</h2>
    <div class="suggestions">
      {#each suggestions as s (s.cible)}
        <a href="/entrainement?cible={encodeURIComponent(s.cible)}" class="suggestion">
          <strong>{s.titre}</strong>
          <span>{s.detail ? `${s.detail} · ` : ''}{s.minutes} min</span>
        </a>
      {/each}
    </div>
  </section>
{/if}

<style>
  .plus {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  h2 {
    font-size: 19px;
  }
  .suggestions {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
  }
  .suggestion {
    flex: 1 1 150px;
    display: flex;
    flex-direction: column;
    min-height: var(--cible-min);
    background: var(--carte);
    border: 1px solid var(--ligne);
    border-radius: var(--rayon-moyen);
    padding: 12px 14px;
    transition: border-color var(--duree-courte) var(--courbe);
  }
  .suggestion:hover {
    border-color: var(--encre);
    color: var(--encre);
  }
  .suggestion span {
    font-size: 14px;
    color: var(--gris);
  }
</style>
