<!--
  Mes signalements : les contenus signalés avec « Signaler », gardés sur cet ordinateur.
  Export en Markdown ou en texte, que la candidate peut envoyer elle-même à l'auteur de Lemme.
-->
<script lang="ts">
  import { app } from '$lib/etat/app.svelte';
  import { formatCourt, jourLocal } from '$lib/outils/dates';
  import { enregistrerTexte } from '$lib/signalements/fichier';
  import { decrireContenu, exporterSignalements, LIBELLES_MOTIFS, nomFichierExport, type FormatExport } from '$lib/signalements/signalements';
  import type { Signalement } from '$lib/types';
  import Bouton from '$lib/ui/Bouton.svelte';
  import Contenu from '$lib/ui/Contenu.svelte';
  import EnTetePage from '$lib/ui/EnTetePage.svelte';

  let aSupprimer = $state<string | null>(null);
  let message = $state('');

  function lien(s: Signalement): string | undefined {
    if (s.objet.type === 'notion') return app.base.notions.has(s.objet.id) ? `/notions/${s.objet.id}` : undefined;
    return undefined;
  }

  async function exporter(format: FormatExport) {
    message = '';
    const texte = exporterSignalements(app.signalements, app.base, format, new Date().toISOString());
    try {
      const ok = await enregistrerTexte(nomFichierExport(format, jourLocal()), texte, format);
      if (ok) message = 'Fichier enregistré. Tu peux le joindre à un message pour l’auteur de Lemme.';
    } catch {
      message = "Le fichier n'a pas pu être enregistré. Réessaie à un autre endroit.";
    }
  }
</script>

<svelte:head><title>Mes signalements · Lemme</title></svelte:head>

<EnTetePage surtitre="Contenus" titre="Mes signalements" sousTitre="Les exercices, QCM, cartes et fiches que tu as signalés. Ils restent sur cet ordinateur ; rien n'est envoyé." />

{#if !app.signalements.length}
  <p class="discret texte">
    Aucun signalement pour l'instant. Sur un exercice, un QCM, une carte ou une fiche, le lien « Signaler »
    sert à noter un contenu sans rapport avec le cours, une erreur, ou une difficulté mal dosée.
  </p>
{:else}
  <div class="export">
    <p>Pour les transmettre, enregistre la liste dans un fichier et joins-le à un message.</p>
    <div class="boutons">
      <Bouton variante="secondaire" petit onclick={() => exporter('markdown')}>Exporter en Markdown</Bouton>
      <Bouton variante="secondaire" petit onclick={() => exporter('texte')}>Exporter en texte</Bouton>
    </div>
    {#if message}<p class="petit" role="status">{message}</p>{/if}
  </div>

  <ul class="liste">
    {#each app.signalements as s (s.id)}
      {@const d = decrireContenu(app.base, s.objet)}
      {@const l = lien(s)}
      <li>
        <div class="texte-ligne">
          <span class="discret petit">{d?.nature ?? 'Contenu retiré'} · {formatCourt(jourLocal(new Date(s.creeLe)))}</span>
          <strong><Contenu source={d?.titre ?? s.titre} enLigne /></strong>
          <span class="motif">{LIBELLES_MOTIFS[s.motif]}</span>
          {#if s.commentaire}<span class="commentaire">« {s.commentaire} »</span>{/if}
        </div>
        <div class="boutons">
          {#if l}<Bouton variante="lien" petit href={l}>Voir la fiche</Bouton>{/if}
          {#if aSupprimer === s.id}
            <Bouton petit onclick={() => app.supprimerSignalement(s.id).then(() => (aSupprimer = null))}>Supprimer</Bouton>
            <Bouton variante="lien" petit onclick={() => (aSupprimer = null)}>Annuler</Bouton>
          {:else}
            <Bouton variante="lien" petit onclick={() => (aSupprimer = s.id)}>Supprimer</Bouton>
          {/if}
        </div>
      </li>
    {/each}
  </ul>
{/if}

<style>
  .texte {
    max-width: 640px;
  }
  .export {
    display: flex;
    flex-direction: column;
    gap: 8px;
    max-width: 860px;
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
  .texte-ligne {
    flex: 1 1 320px;
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
  }
  .texte-ligne strong {
    font-family: var(--police-titre);
    font-size: 18px;
    font-weight: 500;
  }
  .motif {
    color: var(--rouge-fonce);
    font-weight: 600;
    font-size: 15px;
  }
  .commentaire {
    color: var(--encre-douce);
    font-size: 15px;
    white-space: pre-line;
  }
  .boutons {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
  }
</style>
