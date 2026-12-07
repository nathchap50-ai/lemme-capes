<!--
  Flashcard : recto avec une consigne (chercher avant de retourner), « Voir la réponse » (Espace), puis auto-évaluation sur 4 niveaux (touches 1 à 4),
  traduite en note FSRS par l'appelant. Sous chaque niveau, le délai avant le prochain retour de la carte.
-->
<script lang="ts">
  import { app } from '$lib/etat/app.svelte';
  import { reviser, type NoteRevision } from '$lib/moteur';
  import Contenu from '$lib/ui/Contenu.svelte';
  import EtiquetteOrigine from '$lib/ui/EtiquetteOrigine.svelte';
  import type { Carte } from '$lib/types';
  import BoutonDemander from '$lib/assistant/BoutonDemander.svelte';
  import BoutonSignaler from '$lib/signalements/BoutonSignaler.svelte';
  import { delaiLisible, NOTES } from './logique';

  let {
    carte,
    onnote,
    position,
    total
  }: { carte: Carte; onnote: (note: NoteRevision) => void; position?: number; total?: number } = $props();

  let retournee = $state(false);
  let envoyee = $state(false);
  let verso = $state<HTMLElement>();
  let recto = $state<HTMLElement>();

  const notion = $derived(app.titreNotion(carte.notions[0]));
  const delais = $derived(
    Object.fromEntries(
      NOTES.map(({ note }) => [note, delaiLisible(app.aujourdhui, reviser(app.memoire[carte.id], carte.id, note, app.aujourdhui).echeance)])
    ) as Record<NoteRevision, string>
  );

  $effect(() => {
    recto?.focus();
  });

  function retourner() {
    if (retournee) return;
    retournee = true;
    // Le focus va sur la réponse : Espace ne déclenche pas un bouton de note par mégarde.
    queueMicrotask(() => verso?.focus());
  }

  function noter(note: NoteRevision) {
    if (!retournee || envoyee) return;
    envoyee = true;
    onnote(note);
  }

  function touche(e: KeyboardEvent) {
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey) return;
    const cible = e.target instanceof Element ? e.target : null;
    if (cible?.closest('input, textarea, select, [contenteditable="true"], [role="dialog"]')) return;
    if ((e.key === ' ' || e.key === 'Enter') && !retournee) {
      if (cible?.closest('button, a')) return;
      e.preventDefault();
      retourner();
      return;
    }
    const n = NOTES.find((x) => x.touche === e.key);
    if (n && retournee) {
      e.preventDefault();
      noter(n.note);
    }
  }
</script>

<svelte:window onkeydown={touche} />

<article class="carte" aria-labelledby="recto-{carte.id}">
  <header class="tete">
    <p class="surtitre">
      Rappel{#if notion} · {notion}{/if}
      {#if position && total}<span class="compte">Carte {position} sur {total}</span>{/if}
    </p>
    <span class="origine">
      <EtiquetteOrigine origine={carte.origine} relecture={carte.relecture} source={carte.source} />
      <BoutonSignaler objet={{ type: 'activite', id: carte.id }} />
    </span>
  </header>

  <div class="face recto" id="recto-{carte.id}" tabindex="-1" bind:this={recto}>
    <Contenu source={carte.recto} />
  </div>

  {#if retournee}
    <div class="face verso" tabindex="-1" bind:this={verso} aria-live="polite">
      <p class="surtitre">Réponse</p>
      <Contenu source={carte.verso} />
      <div class="demander"><BoutonDemander demande={() => ({ objet: { type: 'activite', id: carte.id }, phase: 'apres' })} /></div>
    </div>
  {/if}

  <footer class="pied">
    {#if !retournee}
      <p class="consigne">Cherche la réponse de tête ou sur ta feuille, puis retourne la carte.</p>
      <button type="button" class="voir" onclick={retourner}>
        Voir la réponse <kbd>Espace</kbd>
      </button>
    {:else}
      <p class="question" id="q-{carte.id}">Tu t'en souvenais ?</p>
      <div class="notes" role="group" aria-labelledby="q-{carte.id}">
        {#each NOTES as n (n.note)}
          <button type="button" class="note {n.note}" onclick={() => noter(n.note)} disabled={envoyee}>
            <span class="libelle">{n.libelle} <kbd>{n.touche}</kbd></span>
            <span class="delai">{delais[n.note]}</span>
          </button>
        {/each}
      </div>
    {/if}
  </footer>
</article>

<style>
  .demander:not(:empty) {
    margin-top: 10px;
  }
  .carte {
    max-width: 720px;
    width: 100%;
    margin: 0 auto;
    background: var(--carte);
    border: 1px solid var(--ligne);
    border-radius: var(--rayon);
    box-shadow: 0 1px 0 var(--ligne);
    display: flex;
    flex-direction: column;
  }
  .origine {
    display: inline-flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 4px;
  }
  .tete {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: center;
    gap: 8px;
    padding: 16px 24px 0;
  }
  .compte {
    margin-left: 10px;
    color: var(--crayon);
    letter-spacing: 0.04em;
  }
  .face {
    padding: 22px 28px;
    font-size: 17px;
    outline: none;
  }
  .recto {
    font-family: var(--police-titre);
    font-size: 23px;
    line-height: 1.4;
    min-height: 120px;
    display: flex;
    align-items: center;
  }
  .verso {
    border-top: 1px dashed var(--bordure-douce);
    background: var(--feuille);
    animation: apparition var(--duree) var(--courbe);
  }
  .verso .surtitre {
    margin-bottom: 8px;
    color: var(--rouge);
  }
  .face:focus-visible {
    outline: 2px solid var(--rouge);
    outline-offset: -4px;
  }
  .pied {
    border-top: 1px solid var(--ligne-interne);
    background: var(--papier-clair);
    border-radius: 0 0 var(--rayon) var(--rayon);
    padding: 16px 24px 18px;
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  .consigne {
    text-align: center;
    color: var(--gris);
    font-size: 14px;
  }
  .voir {
    align-self: center;
    display: inline-flex;
    align-items: center;
    gap: 10px;
    min-height: var(--cible-min);
    padding: 11px 26px;
    border-radius: var(--rayon-petit);
    border: 1px solid transparent;
    background: var(--encre);
    color: var(--carte);
    font-weight: 600;
  }
  .voir kbd {
    color: var(--encre);
  }
  .question {
    color: var(--gris);
    font-size: 14px;
  }
  .notes {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 8px;
  }
  .note {
    min-height: 56px;
    padding: 8px 10px;
    border: 1px solid var(--bordure-douce);
    border-radius: var(--rayon-petit);
    background: var(--carte);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 2px;
    transition:
      border-color var(--duree-courte) var(--courbe),
      background var(--duree-courte) var(--courbe);
  }
  .note:hover:not(:disabled) {
    border-color: var(--encre);
    background: var(--papier);
  }
  .note.oublie:hover:not(:disabled) {
    border-color: var(--rouge);
  }
  .note:disabled {
    opacity: 0.5;
    cursor: default;
  }
  .libelle {
    font-weight: 600;
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }
  .delai {
    font-size: var(--taille-petit);
    color: var(--gris);
  }
  kbd {
    font-family: var(--police-texte);
    font-size: 11px;
    font-weight: 600;
    line-height: 1;
    padding: 3px 5px;
    border-radius: 4px;
    border: 1px solid var(--bordure-douce);
    background: var(--papier);
    color: var(--gris);
  }
  @media (max-width: 560px) {
    .notes {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }
  @keyframes apparition {
    from {
      opacity: 0;
      transform: translateY(4px);
    }
  }
</style>
