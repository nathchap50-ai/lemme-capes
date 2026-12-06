<!--
  Vérification d'une photo lue par l'assistant (maquette CheminSeance) :
  « Ligne 2, je lis f′(x) = 3x². Est-ce bien ce que tu as écrit ? » — Oui / Non, je précise.
  Une fois les passages douteux confirmés, la transcription est enregistrée avec les photos :
  les demandes suivantes s'appuient sur ce que le candidat a validé.
-->
<script lang="ts">
  import { app } from '$lib/etat/app.svelte';
  import type { PhotoCopie } from '$lib/types';
  import Bouton from '$lib/ui/Bouton.svelte';
  import Contenu from '$lib/ui/Contenu.svelte';
  import { transcriptionDepuisLignes } from './analyse';
  import type { LigneLue, ReponseLecture } from './contrat';

  let { lecture, photos, fermer }: { lecture: ReponseLecture; photos: PhotoCopie[]; fermer: () => void } = $props();

  // svelte-ignore state_referenced_locally
  let lignes = $state<LigneLue[]>(lecture.lignes.map((l) => ({ ...l })));
  const douteuses = $derived(lignes.filter((l) => l.incertain));
  const courante = $derived(douteuses[0]);
  let precision = $state<string | null>(null);
  let enregistree = $state(false);
  let champ = $state<HTMLInputElement>();

  function confirmer(texte?: string) {
    const n = courante?.numero;
    lignes = lignes.map((l) => (l.numero === n ? { ...l, texte: texte?.trim() || l.texte, incertain: false } : l));
    precision = null;
  }

  function preciser() {
    precision = courante?.texte ?? '';
    queueMicrotask(() => champ?.focus());
  }

  let enCours = false;
  async function enregistrer() {
    if (enCours) return;
    enCours = true;
    const triees = [...photos].sort((a, b) => a.ordre - b.ordre);
    const maj = triees.map((p, i) => ({ ...p, transcription: transcriptionDepuisLignes(lignes, triees.length > 1 ? i + 1 : undefined) }));
    await app.enregistrerPhotos(maj);
    enregistree = true;
  }

  $effect(() => {
    if (!douteuses.length && !enregistree) void enregistrer();
  });
</script>

<div class="verification" aria-live="polite">
  {#if courante}
    {#if precision === null}
      <span class="question">
        Ligne {courante.numero}, je lis <strong><Contenu source={courante.texte} enLigne /></strong>. Est-ce bien ce que tu as écrit ?
      </span>
      <Bouton variante="secondaire" petit onclick={() => confirmer()}>Oui</Bouton>
      <Bouton variante="secondaire" petit onclick={preciser}>Non, je précise</Bouton>
    {:else}
      <form class="precision" onsubmit={(e) => { e.preventDefault(); confirmer(precision ?? undefined); }}>
        <label for="precision-ligne">Ligne {courante.numero}, ce que tu as écrit</label>
        <input id="precision-ligne" bind:this={champ} bind:value={precision} autocomplete="off" spellcheck="false" />
        <span class="discret petit">Formules en LaTeX entre $…$, par exemple $f'(x) = 3x^2$.</span>
        <div class="actions">
          <Bouton type="submit" petit>Valider</Bouton>
          <Bouton variante="lien" petit onclick={() => (precision = null)}>Annuler</Bouton>
        </div>
      </form>
    {/if}
  {:else}
    <span class="question">
      {enregistree ? 'Lecture vérifiée et gardée avec ta copie : les prochaines demandes s’appuieront dessus.' : 'Lecture vérifiée.'}
    </span>
    <Bouton variante="lien" petit onclick={fermer}>Fermer</Bouton>
  {/if}
</div>

<style>
  .verification {
    background: var(--carte);
    border: 1px solid var(--ligne);
    border-radius: var(--rayon-moyen);
    padding: 14px 16px;
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    align-items: center;
  }
  .question {
    flex: 1 1 260px;
  }
  strong {
    font-family: var(--police-titre);
    font-weight: 500;
  }
  .precision {
    flex: 1 1 100%;
    display: flex;
    flex-direction: column;
    gap: 6px;
  }
  label {
    font-weight: 600;
  }
  input {
    min-height: var(--cible-min);
    padding: 8px 10px;
    border: 1px solid var(--bordure-douce);
    border-radius: var(--rayon-mini);
    background: var(--feuille);
    font: inherit;
    font-family: var(--police-titre);
    color: inherit;
  }
  input:focus-visible {
    outline: 2px solid var(--rouge);
    outline-offset: 1px;
  }
  .actions {
    display: flex;
    gap: 8px;
    align-items: center;
  }
</style>
