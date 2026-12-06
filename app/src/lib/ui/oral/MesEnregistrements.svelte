<!--
  Les enregistrements de l'oral gardés à la demande : réécoute, analyse faite sur l'ordinateur, suppression.
  Le son n'est lu qu'au clic sur « Écouter » (les fichiers peuvent être longs).
-->
<script lang="ts">
  import { onDestroy } from 'svelte';
  import { app } from '$lib/etat/app.svelte';
  import { formatJourMois, jourLocal } from '$lib/outils/dates';
  import Bouton from '$lib/ui/Bouton.svelte';
  import type { EnregistrementOral } from '$lib/types';
  import { effacerFichier, resumeAnalyse, urlEnregistrement } from './audio';

  let urls = $state<Record<string, string | null>>({});
  let aSupprimer = $state<string | null>(null);

  async function ecouter(e: EnregistrementOral) {
    urls = { ...urls, [e.id]: (await urlEnregistrement(e)) ?? null };
  }

  async function supprimer(e: EnregistrementOral) {
    const u = urls[e.id];
    if (u) URL.revokeObjectURL(u);
    await effacerFichier(e);
    await app.supprimerEnregistrement(e.id);
    aSupprimer = null;
  }

  onDestroy(() => Object.values(urls).forEach((u) => u && URL.revokeObjectURL(u)));
</script>

{#if app.enregistrements.length}
  <section class="enregistrements" aria-labelledby="t-enregistrements">
    <h2 id="t-enregistrements">Mes enregistrements</h2>
    <p class="discret">Gardés sur cet ordinateur. La durée de parole et les blancs sont mesurés sur le son, sans IA.</p>
    <ul>
      {#each app.enregistrements as e (e.id)}
        <li>
          <div class="texte">
            <strong>{e.titre}</strong>
            <span class="discret petit">{formatJourMois(jourLocal(new Date(e.creeLe)))} · {resumeAnalyse(e.secondes, e.analyse)}</span>
          </div>
          <div class="actions">
            {#if urls[e.id]}
              <audio controls src={urls[e.id]}></audio>
            {:else if urls[e.id] === null}
              <span class="discret petit">Le fichier est introuvable.</span>
            {:else}
              <Bouton variante="secondaire" petit onclick={() => ecouter(e)}>Écouter</Bouton>
            {/if}
            {#if aSupprimer === e.id}
              <span class="petit">Supprimer définitivement ?</span>
              <Bouton petit onclick={() => supprimer(e)}>Supprimer</Bouton>
              <Bouton variante="lien" petit onclick={() => (aSupprimer = null)}>Annuler</Bouton>
            {:else}
              <Bouton variante="lien" petit onclick={() => (aSupprimer = e.id)}>Supprimer</Bouton>
            {/if}
          </div>
        </li>
      {/each}
    </ul>
  </section>
{/if}

<style>
  .enregistrements {
    margin-top: 32px;
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  h2 {
    font-size: 24px;
  }
  ul {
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
    display: flex;
    flex-direction: column;
    gap: 2px;
  }
  .texte strong {
    font-family: var(--police-titre);
    font-size: 18px;
    font-weight: 500;
  }
  .actions {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
  }
  audio {
    max-width: 100%;
    height: 40px;
  }
</style>
