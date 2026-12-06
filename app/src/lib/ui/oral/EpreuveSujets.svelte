<!--
  Leçon (bac+5) ou exercice et notion (bac+3) : deux sujets tirés au sort comme le jour J, ou un choix
  dans la liste, puis le passage complet. Le tirage et le passage en cours restent en mémoire tant que l'app est ouverte.
-->
<script lang="ts">
  import { app } from '$lib/etat/app.svelte';
  import { formatCourt } from '$lib/outils/dates';
  import type { Tentative } from '$lib/types';
  import Bouton from '../Bouton.svelte';
  import EtiquetteOrigine from '../EtiquetteOrigine.svelte';
  import Icone from '../Icone.svelte';
  import Panneau from '../Panneau.svelte';
  import { LIBELLES_BILAN } from '../sujets/chrono';
  import { memoireOral } from './etat.svelte';
  import { decouperTitre, nouveauPassage, sujetsOral, tirer, type EpreuveOrale } from './logique';
  import PassageOral from './PassageOral.svelte';

  let { epreuve, aleatoire = Math.random }: { epreuve: EpreuveOrale; aleatoire?: () => number } = $props();

  const sujets = $derived(sujetsOral(app.base, epreuve.type, app.profil?.id));
  const ids = $derived(new Set(sujets.map((s) => s.id)));
  const passage = $derived(memoireOral.passages[epreuve.id] ?? null);
  const sujetEnCours = $derived(passage ? sujets.find((s) => s.id === passage.sujet) : undefined);
  const tirage = $derived((memoireOral.tirages[epreuve.id] ?? []).map((id) => sujets.find((s) => s.id === id)).filter((s) => !!s));
  const historique = $derived(app.tentatives.filter((t) => ids.has(t.activiteId)).sort((a, b) => b.instant.localeCompare(a.instant)));
  let confirmerAbandon = $state(false);
  let dernier = $state<Tentative | null>(null);

  // Premier tirage à l'ouverture de l'onglet.
  $effect(() => {
    if (!memoireOral.tirages[epreuve.id]?.length && sujets.length) retirer();
  });

  function retirer() {
    memoireOral.tirages[epreuve.id] = tirer(sujets, 2, aleatoire).map((s) => s.id);
  }

  function choisir(id: string) {
    dernier = null;
    memoireOral.passages[epreuve.id] = nouveauPassage(id, epreuve.preparationMinutes);
  }

  function abandonner() {
    memoireOral.passages[epreuve.id] = null;
    confirmerAbandon = false;
  }

  function termine(t: Tentative) {
    memoireOral.passages[epreuve.id] = null;
    dernier = t;
    retirer();
  }

  const dernierPassage = (id: string) => historique.find((t) => t.activiteId === id);
  const nomSujet = (id: string) => {
    const s = sujets.find((x) => x.id === id);
    return s ? decouperTitre(s.titre) : { intitule: id };
  };
</script>

{#if passage && sujetEnCours}
  <PassageOral {epreuve} sujet={sujetEnCours} {passage} onchange={(p) => (memoireOral.passages[epreuve.id] = p)} ontermine={termine} />
  <div class="abandon">
    {#if confirmerAbandon}
      <p><strong>Laisser ce passage ?</strong> Rien ne sera enregistré.</p>
      <Bouton variante="secondaire" petit onclick={abandonner}>Laisser le passage</Bouton>
      <Bouton variante="lien" petit onclick={() => (confirmerAbandon = false)}>Continuer</Bouton>
    {:else}
      <Bouton variante="lien" petit onclick={() => (confirmerAbandon = true)}>Changer de sujet</Bouton>
    {/if}
  </div>
{:else}
  {#if dernier}
    <p class="enregistre" role="status">
      <Icone nom="coche" taille={18} />Passage enregistré : {nomSujet(dernier.activiteId).intitule}, {LIBELLES_BILAN[dernier.resultat].toLowerCase()}. Il compte dans ta progression.
    </p>
  {/if}

  {#if !sujets.length}
    <Panneau><p class="discret">Pas encore de sujet de {epreuve.nom.toLowerCase()} dans les contenus.</p></Panneau>
  {:else}
    <section class="tirage" aria-labelledby="t-tirage-{epreuve.id}">
      <div class="titre-section">
        <h2 id="t-tirage-{epreuve.id}">Le tirage</h2>
        <p class="discret">Comme le jour du concours : deux sujets, tu en choisis un.</p>
      </div>
      <div class="deux-sujets">
        {#each tirage as s (s.id)}
          {@const t = decouperTitre(s.titre)}
          {@const d = dernierPassage(s.id)}
          <article class="sujet" aria-labelledby="sujet-{s.id}">
            <div class="haut">
              <p class="surtitre">{t.numero ?? epreuve.nom}</p>
              <EtiquetteOrigine origine={s.origine} relecture={s.relecture} source={s.source} />
            </div>
            <h3 id="sujet-{s.id}" class="serif">{t.intitule}</h3>
            <p class="etat petit">
              {#if d}<span class="marque"></span>Travaillé le {formatCourt(d.jour).toLowerCase()} · {LIBELLES_BILAN[d.resultat].toLowerCase()}{:else}Jamais présenté{/if}
            </p>
            <Bouton onclick={() => choisir(s.id)}>Choisir ce sujet<span class="visuellement-cache">{' : '}{t.intitule}</span></Bouton>
          </article>
        {/each}
      </div>
      <Bouton variante="lien" icone="rafraichir" onclick={retirer}>Tirer deux autres sujets</Bouton>
    </section>

    <details class="liste">
      <summary><span class="chevron"><Icone nom="suivant" taille={16} /></span>Choisir dans la liste ({sujets.length} sujet{sujets.length > 1 ? 's' : ''})</summary>
      <ul>
        {#each sujets as s (s.id)}
          {@const t = decouperTitre(s.titre)}
          {@const d = dernierPassage(s.id)}
          <li>
            <span class="numero">{t.numero ?? ''}</span>
            <span class="intitule">{t.intitule}</span>
            <span class="vu petit">{d ? LIBELLES_BILAN[d.resultat] : ''}</span>
            <Bouton variante="secondaire" petit onclick={() => choisir(s.id)}>Choisir<span class="visuellement-cache">{' : '}{t.intitule}</span></Bouton>
          </li>
        {/each}
      </ul>
    </details>

    {#if historique.length}
      <section class="historique" aria-labelledby="t-hist-{epreuve.id}">
        <h2 id="t-hist-{epreuve.id}">Tes derniers passages</h2>
        <ul>
          {#each historique.slice(0, 5) as t (t.id)}
            <li><span class="date">{formatCourt(t.jour)}</span><span class="intitule">{nomSujet(t.activiteId).intitule}</span><span class="petit">{LIBELLES_BILAN[t.resultat]}</span></li>
          {/each}
        </ul>
      </section>
    {/if}
  {/if}
{/if}

<style>
  .tirage {
    display: flex;
    flex-direction: column;
    gap: 12px;
    align-items: flex-start;
  }
  .titre-section {
    display: flex;
    align-items: baseline;
    gap: 14px;
    flex-wrap: wrap;
  }
  h2 {
    font-size: 24px;
  }
  .deux-sujets {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 16px;
    align-self: stretch;
  }
  .sujet {
    background: var(--carte);
    border: 1px solid var(--ligne);
    border-radius: var(--rayon-moyen);
    padding: 18px 20px 16px;
    display: flex;
    flex-direction: column;
    gap: 8px;
    align-items: flex-start;
  }
  .sujet .haut {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 10px;
    align-self: stretch;
  }
  .sujet h3 {
    font-size: 23px;
    line-height: 1.25;
    flex: 1;
  }
  .etat {
    color: var(--gris);
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .marque {
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: var(--encre);
  }
  .liste {
    margin-top: 10px;
  }
  .liste summary {
    cursor: pointer;
    min-height: var(--cible-min);
    display: flex;
    align-items: center;
    font-weight: 600;
  }
  .liste summary::-webkit-details-marker {
    display: none;
  }
  .chevron {
    display: inline-flex;
    margin-right: 6px;
    transition: transform var(--duree-courte) var(--courbe);
  }
  .liste[open] .chevron {
    transform: rotate(90deg);
  }
  .liste ul,
  .historique ul {
    list-style: none;
    margin: 0;
    padding: 0;
  }
  .liste li {
    display: grid;
    grid-template-columns: 90px minmax(0, 1fr) 110px auto;
    align-items: center;
    gap: 12px;
    padding: 6px 0;
    border-bottom: 1px solid var(--ligne-interne);
  }
  .numero,
  .vu,
  .date {
    color: var(--gris);
  }
  .historique {
    margin-top: 18px;
  }
  .historique li {
    display: grid;
    grid-template-columns: 120px minmax(0, 1fr) auto;
    gap: 12px;
    padding: 8px 0;
    border-bottom: 1px solid var(--ligne-interne);
  }
  .enregistre {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 10px 14px;
    border-left: 3px solid var(--encre);
    background: var(--carte);
    margin-bottom: 14px;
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
