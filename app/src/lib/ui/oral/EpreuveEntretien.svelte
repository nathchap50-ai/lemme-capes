<!--
  Entretien : deux mises en situation professionnelle à la suite (une d'enseignement, une de vie scolaire),
  réponses à voix haute chronométrées et auto-évaluées ; et la présentation du parcours, 5 minutes.
-->
<script lang="ts">
  import { app } from '$lib/etat/app.svelte';
  import { formatCourt } from '$lib/outils/dates';
  import type { Tentative } from '$lib/types';
  import Bouton from '../Bouton.svelte';
  import Icone from '../Icone.svelte';
  import Panneau from '../Panneau.svelte';
  import { LIBELLES_BILAN } from '../sujets/chrono';
  import { memoireOral } from './etat.svelte';
  import { LIBELLES_NATURE, natureSituation, nouveauPassage, sujetParcours, sujetsOral, tirerSituations, type EpreuveOrale } from './logique';
  import PassageOral from './PassageOral.svelte';

  let { epreuve, aleatoire = Math.random }: { epreuve: EpreuveOrale; aleatoire?: () => number } = $props();

  const situations = $derived(sujetsOral(app.base, 'entretien', app.profil?.id));
  const parcours = $derived(sujetParcours(situations));
  const suite = $derived(memoireOral.entretien);
  const situationEnCours = $derived(suite ? situations.find((s) => s.id === suite.situations[suite.index]) : undefined);
  const passageParcours = $derived(memoireOral.passages.parcours ?? null);
  const ids = $derived(new Set(situations.map((s) => s.id)));
  const historique = $derived(app.tentatives.filter((t) => ids.has(t.activiteId)).sort((a, b) => b.instant.localeCompare(a.instant)));
  let recap = $state<Tentative[]>([]);
  let confirmerAbandon = $state(false);

  function commencerSituations() {
    const tirees = tirerSituations(situations, aleatoire);
    if (!tirees.length) return;
    recap = [];
    memoireOral.entretien = { situations: tirees.map((s) => s.id), index: 0, passage: nouveauPassage(tirees[0].id, 0), tentatives: [] };
  }

  function situationTerminee(t: Tentative) {
    if (!suite) return;
    const tentatives = [...suite.tentatives, t.id];
    recap = [...recap, t];
    const index = suite.index + 1;
    memoireOral.entretien = index < suite.situations.length ? { ...suite, index, tentatives, passage: nouveauPassage(suite.situations[index], 0) } : null;
    if (!memoireOral.entretien) window.scrollTo?.({ top: 0 });
  }

  function commencerParcours() {
    if (!parcours) return;
    recap = [];
    memoireOral.passages.parcours = nouveauPassage(parcours.id, 0);
  }

  function abandonner() {
    memoireOral.entretien = null;
    memoireOral.passages.parcours = null;
    confirmerAbandon = false;
  }

  const titreDe = (id: string) => {
    const s = situations.find((x) => x.id === id);
    return s ? LIBELLES_NATURE[natureSituation(s)] : id;
  };
</script>

{#if suite && situationEnCours}
  <p class="compteur" aria-live="polite">Mise en situation {suite.index + 1} sur {suite.situations.length}</p>
  {#key suite.index}
    <PassageOral
      {epreuve}
      sujet={situationEnCours}
      focaliser={suite.index > 0}
      passage={suite.passage}
      onchange={(p) => memoireOral.entretien && (memoireOral.entretien = { ...memoireOral.entretien, passage: p })}
      ontermine={situationTerminee}
    />
  {/key}
{:else if passageParcours && parcours}
  <PassageOral
    epreuve={{ ...epreuve, nom: 'Entretien, première partie' }}
    sujet={parcours}
    passage={passageParcours}
    onchange={(p) => (memoireOral.passages.parcours = p)}
    ontermine={(t) => {
      memoireOral.passages.parcours = null;
      recap = [t];
    }}
  />
{:else}
  {#if recap.length}
    <section class="recap" role="status" aria-labelledby="t-recap">
      <h2 id="t-recap"><Icone nom="coche" taille={20} />{recap.length > 1 ? 'Mises en situation enregistrées' : 'Passage enregistré'}</h2>
      <ul>
        {#each recap as t (t.id)}<li>{titreDe(t.activiteId)} : {LIBELLES_BILAN[t.resultat].toLowerCase()}</li>{/each}
      </ul>
    </section>
  {/if}

  {#if epreuve.description}<p class="format">{epreuve.description}</p>{/if}

  <div class="parties">
    {#if parcours}
      <Panneau class="partie">
        <p class="surtitre">Première partie · 15 min</p>
        <h2>Présenter ton parcours</h2>
        <p>Cinq minutes au plus pour dire d'où tu viens et pourquoi tu veux enseigner les mathématiques, puis les questions du jury sur ta présentation.</p>
        <Bouton variante="secondaire" onclick={commencerParcours}>M'entraîner à me présenter</Bouton>
      </Panneau>
    {/if}
    <Panneau class="partie">
      <p class="surtitre">Deuxième partie · 20 min</p>
      <h2>Deux mises en situation</h2>
      <p>Une situation d'enseignement et une situation de vie scolaire, tirées au hasard. Pour chacune : ta réponse à voix haute ({epreuve.exposeMinutes} min au plus), les relances du jury, puis ta grille.</p>
      {#if situations.filter((s) => natureSituation(s) !== 'parcours').length}
        <Bouton onclick={commencerSituations}>Tirer deux situations</Bouton>
      {:else}
        <p class="discret">Pas encore de mise en situation dans les contenus.</p>
      {/if}
    </Panneau>
  </div>

  {#if historique.length}
    <section class="historique" aria-labelledby="t-hist-entretien">
      <h2 id="t-hist-entretien">Tes derniers passages</h2>
      <ul>
        {#each historique.slice(0, 5) as t (t.id)}
          <li><span class="date">{formatCourt(t.jour)}</span><span>{titreDe(t.activiteId)}</span><span class="petit">{LIBELLES_BILAN[t.resultat]}</span></li>
        {/each}
      </ul>
    </section>
  {/if}
{/if}

{#if suite || passageParcours}
  <div class="abandon">
    {#if confirmerAbandon}
      <p><strong>Arrêter l'entretien ?</strong> Ce qui n'est pas enregistré sera perdu.</p>
      <Bouton variante="secondaire" petit onclick={abandonner}>Arrêter</Bouton>
      <Bouton variante="lien" petit onclick={() => (confirmerAbandon = false)}>Continuer</Bouton>
    {:else}
      <Bouton variante="lien" petit onclick={() => (confirmerAbandon = true)}>Arrêter l'entretien</Bouton>
    {/if}
  </div>
{/if}

<style>
  .compteur {
    color: var(--gris);
    font-size: 14px;
    margin-bottom: -8px;
  }
  .format {
    color: var(--encre-douce);
    max-width: 72ch;
    margin-bottom: 16px;
  }
  .parties {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
    gap: 16px;
  }
  .parties :global(.partie) {
    display: flex;
    flex-direction: column;
    gap: 10px;
    align-items: flex-start;
  }
  .parties :global(.partie > p:not(.surtitre)) {
    color: var(--encre-douce);
    flex: 1;
  }
  h2 {
    font-size: 24px;
  }
  .recap {
    padding: 12px 16px;
    border-left: 3px solid var(--encre);
    background: var(--carte);
    margin-bottom: 16px;
  }
  .recap h2 {
    font-size: 20px;
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .recap ul {
    margin: 6px 0 0;
    padding-left: 1.3em;
  }
  .historique {
    margin-top: 22px;
  }
  .historique ul {
    list-style: none;
    margin: 0;
    padding: 0;
  }
  .historique li {
    display: grid;
    grid-template-columns: 120px minmax(0, 1fr) auto;
    gap: 12px;
    padding: 8px 0;
    border-bottom: 1px solid var(--ligne-interne);
  }
  .date {
    color: var(--gris);
  }
  .abandon {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 10px;
    margin-top: 18px;
    padding-top: 12px;
    border-top: 1px solid var(--ligne);
    color: var(--encre-douce);
  }
</style>
