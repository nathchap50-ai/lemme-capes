<!--
  Mes échanges : toutes les conversations avec l'assistant, de la plus récente à la plus ancienne.
  On les reprend (le panneau « Demander » s'ouvre sur le même fil), on retrouve leur objet, on les supprime.
-->
<script lang="ts">
  import { demande } from '$lib/assistant/demander.svelte';
  import { app } from '$lib/etat/app.svelte';
  import { formatCourt, jourLocal } from '$lib/outils/dates';
  import Bouton from '$lib/ui/Bouton.svelte';
  import EnTetePage from '$lib/ui/EnTetePage.svelte';
  import type { Conversation } from '$lib/types';

  let recherche = $state('');
  let aSupprimer = $state<string | null>(null);

  const conversations = $derived(
    Object.values(app.conversations)
      .filter((c) => c.messages.length)
      .filter((c) => {
        const q = recherche.trim().toLowerCase();
        return !q || c.titre.toLowerCase().includes(q) || c.messages.some((m) => m.texte.toLowerCase().includes(q));
      })
      .sort((a, b) => b.majLe.localeCompare(a.majLe))
  );

  const TYPES = { notion: 'Fiche', activite: 'Activité', erreur: 'Erreur du carnet' } as const;

  function lien(c: Conversation): string | undefined {
    if (c.objet.type === 'notion') return app.base.notions.has(c.objet.id) ? `/notions/${c.objet.id}` : undefined;
    if (c.objet.type === 'erreur') return '/erreurs';
    return undefined;
  }

  /** Une activité déjà tentée est « rendue » : la conversation peut parler du corrigé. */
  function reprendre(c: Conversation) {
    const id = c.objet.type === 'activite' ? c.objet.id : undefined;
    const rendue = !id || app.tentatives.some((t) => t.activiteId === id);
    demande.ouvrir({ objet: c.objet, phase: rendue ? 'apres' : 'travail', conversationId: c.id, grand: true });
  }

  const premiere = (c: Conversation) => c.messages.find((m) => m.role === 'candidat')?.texte ?? '';
  const resume = (t: string) => (t.length > 140 ? `${t.slice(0, 139).trimEnd()}…` : t);
</script>

<svelte:head><title>Mes échanges · Lemme</title></svelte:head>

<EnTetePage surtitre="Assistant" titre="Mes échanges" sousTitre="Tes questions à l'assistant et ses réponses, gardées sur cet ordinateur." />

{#if !Object.values(app.conversations).some((c) => c.messages.length)}
  <p class="discret">
    Pas encore d'échange. Sur une fiche de notion, un exercice, un QCM, une carte ou une erreur du carnet,
    « Poser une question » ouvre une conversation avec l'assistant.
    {#if !demande.possible}Sans assistant connecté, tu peux copier ta question pour ChatGPT dans ton navigateur, ou
      <a href="/reglages#assistant">connecter un assistant dans les réglages</a>.{/if}
  </p>
{:else}
  <div class="champ">
    <label for="recherche-echanges">Chercher</label>
    <input id="recherche-echanges" type="search" bind:value={recherche} placeholder="Un mot d'une question ou d'une réponse" />
  </div>
  <ul class="liste">
    {#each conversations as c (c.id)}
      {@const l = lien(c)}
      <li>
        <div class="texte">
          <span class="discret petit">{TYPES[c.objet.type]} · {formatCourt(jourLocal(new Date(c.majLe)))} · {c.messages.filter((m) => m.role === 'candidat').length} question{c.messages.filter((m) => m.role === 'candidat').length > 1 ? 's' : ''}</span>
          <strong>{c.titre}</strong>
          <span class="extrait">« {resume(premiere(c))} »</span>
        </div>
        <div class="boutons">
          <Bouton variante="secondaire" petit onclick={() => reprendre(c)}>Reprendre</Bouton>
          {#if l}<Bouton variante="lien" petit href={l}>Voir {c.objet.type === 'notion' ? 'la fiche' : 'le carnet'}</Bouton>{/if}
          {#if aSupprimer === c.id}
            <Bouton petit onclick={() => app.supprimerConversation(c.id).then(() => (aSupprimer = null))}>Supprimer</Bouton>
            <Bouton variante="lien" petit onclick={() => (aSupprimer = null)}>Annuler</Bouton>
          {:else}
            <Bouton variante="lien" petit onclick={() => (aSupprimer = c.id)}>Supprimer</Bouton>
          {/if}
        </div>
      </li>
    {:else}
      <li class="discret">Aucun échange ne contient « {recherche} ».</li>
    {/each}
  </ul>
{/if}

<style>
  .champ {
    display: flex;
    flex-direction: column;
    gap: 6px;
    max-width: 420px;
    margin-bottom: 16px;
  }
  label {
    font-weight: 600;
  }
  input {
    font: inherit;
    color: inherit;
    min-height: var(--cible-min);
    padding: 8px 12px;
    border: 1px solid var(--bordure-douce);
    border-radius: var(--rayon-mini);
    background: var(--feuille);
  }
  input:focus-visible {
    outline: 2px solid var(--rouge);
    outline-offset: 1px;
  }
  .liste {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: 8px;
    max-width: 860px;
  }
  li {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 8px 16px;
    background: var(--carte);
    border: 1px solid var(--ligne);
    border-radius: var(--rayon-moyen);
    padding: 12px 16px;
  }
  .texte {
    flex: 1 1 320px;
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
  }
  .texte strong {
    font-family: var(--police-titre);
    font-size: 18px;
    font-weight: 500;
  }
  .extrait {
    color: var(--encre-douce);
    font-size: 15px;
  }
  .boutons {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
  }
</style>
