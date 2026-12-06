<!--
  Fin d'une activité corrigée : auto-évaluation (Réussi / En partie / Pas réussi), aide utilisée,
  confusions à repérer, « Garder dans le carnet d'erreurs », puis « Continuer ».
  La tentative est enregistrée une seule fois, au premier de « Garder » ou « Continuer ».
-->
<script lang="ts">
  import { app } from '$lib/etat/app.svelte';
  import { ajouterJours, formatCourt } from '$lib/outils/dates';
  import Bouton from '$lib/ui/Bouton.svelte';
  import type { Activite, Autonomie, ErreurCarnet, Resultat, Tentative } from '$lib/types';
  import { garderDansCarnet } from './enregistrer';
  import { aideDepuisAutonomie, autonomieDepuisAide, LIBELLES_AIDES, LIBELLES_RESULTATS, type NiveauAide } from './logique';

  interface Choix {
    resultat: Resultat;
    autonomie: Autonomie;
    confusions: string[];
  }

  let {
    activite,
    resultatPropose,
    resultatFixe = false,
    autonomieProposee = 'seul',
    aideReglable = true,
    libelleSuite = 'Continuer',
    enregistrer,
    continuer
  }: {
    activite: Activite;
    /** Résultat pré-rempli (vérification automatique), modifiable sauf si `resultatFixe`. */
    resultatPropose?: Resultat;
    resultatFixe?: boolean;
    autonomieProposee?: Autonomie;
    aideReglable?: boolean;
    libelleSuite?: string;
    enregistrer: (c: Choix) => Promise<Tentative>;
    continuer: (t: Tentative, erreur?: ErreurCarnet) => void;
  } = $props();

  // Valeurs initiales seulement : le candidat garde ensuite la main.
  // svelte-ignore state_referenced_locally
  let resultat = $state<Resultat | undefined>(resultatPropose);
  // svelte-ignore state_referenced_locally
  let aide = $state<NiveauAide>(aideDepuisAutonomie(autonomieProposee));
  let confusions = $state<string[]>([]);
  let tentative = $state<Tentative>();
  let erreur = $state<ErreurCarnet>();
  let carnetOuvert = $state(false);
  let explication = $state('');
  let dansJours = $state(3);
  let occupe = $state(false);
  let champExplication = $state<HTMLTextAreaElement>();

  /** Confusions proposées : celles de l'activité, puis celles de ses notions. */
  const proposees = $derived.by(() => {
    const ids = new Set(activite.confusions);
    for (const c of app.base.confusions.values()) if (c.notions.some((n) => activite.notions.includes(n))) ids.add(c.id);
    return [...ids].map((id) => app.base.confusions.get(id)).filter((c) => !!c);
  });
  // L'erreur qu'on vient de garder ne compte pas comme « déjà vue ».
  const dejaVues = (id: string) => app.erreurs.filter((e) => e.id !== erreur?.id && e.confusions.includes(id)).length;
  const verrouille = $derived(!!tentative);

  function basculer(id: string) {
    confusions = confusions.includes(id) ? confusions.filter((c) => c !== id) : [...confusions, id];
  }

  async function tentativeEnregistree(): Promise<Tentative> {
    if (tentative) return tentative;
    tentative = await enregistrer({ resultat: resultat!, autonomie: autonomieDepuisAide(aide), confusions: [...confusions] });
    return tentative;
  }

  function ouvrirCarnet() {
    carnetOuvert = true;
    queueMicrotask(() => champExplication?.focus());
  }

  async function garder() {
    if (!resultat || occupe) return;
    occupe = true;
    try {
      const t = await tentativeEnregistree();
      erreur = await garderDansCarnet(activite, t, explication, [...confusions], dansJours);
      carnetOuvert = false;
    } finally {
      occupe = false;
    }
  }

  async function suite() {
    if (!resultat || occupe) return;
    occupe = true;
    try {
      const t = await tentativeEnregistree();
      continuer(t, erreur);
    } finally {
      occupe = false;
    }
  }
</script>

<div class="conclusion">
  {#if !resultatFixe}
    <fieldset class="groupe">
      <legend>Comment ça s'est passé ?</legend>
      <div class="pastilles">
        {#each ['reussi', 'partiel', 'echoue'] as const as r (r)}
          <Bouton variante="pastille" actif={resultat === r} disabled={verrouille} onclick={() => (resultat = r)}>{LIBELLES_RESULTATS[r]}</Bouton>
        {/each}
      </div>
    </fieldset>
  {/if}

  {#if aideReglable}
    <fieldset class="groupe">
      <legend>Aide utilisée avant de répondre</legend>
      <div class="pastilles">
        {#each [0, 1, 2, 3] as const as n (n)}
          <Bouton variante="pastille" petit actif={aide === n} disabled={verrouille} onclick={() => (aide = n)}>{LIBELLES_AIDES[n]}</Bouton>
        {/each}
      </div>
    </fieldset>
  {/if}

  {#if proposees.length}
    <fieldset class="groupe">
      <legend>Une confusion à repérer ? <span class="discret">(facultatif)</span></legend>
      <div class="pastilles">
        {#each proposees as c (c.id)}
          <Bouton variante="pastille" petit actif={confusions.includes(c.id)} disabled={verrouille && !carnetOuvert} onclick={() => basculer(c.id)}>
            {c.libelle}
          </Bouton>
        {/each}
      </div>
      {#each confusions as id (id)}
        {#if dejaVues(id) > 0}
          <p class="petit rappel">
            « {app.base.confusions.get(id)?.libelle} » est déjà dans ton carnet ({dejaVues(id)} fois).
            <a href="/erreurs?confusion={encodeURIComponent(id)}">Voir les tentatives liées</a>
          </p>
        {/if}
      {/each}
    </fieldset>
  {/if}

  {#if erreur}
    <p class="garde" role="status">
      Gardée dans le carnet. Elle reviendra le {formatCourt(erreur.retenterLe ?? app.aujourdhui).toLowerCase()}{erreur.aRetenter &&
      erreur.aRetenter !== activite.id
        ? ', sur un autre exercice'
        : ''}.
    </p>
  {:else if carnetOuvert}
    <form
      class="carnet"
      onsubmit={(e) => {
        e.preventDefault();
        garder();
      }}
    >
      <label for="explication-{activite.id}">Ce qui n'allait pas, avec tes mots</label>
      <textarea
        id="explication-{activite.id}"
        bind:this={champExplication}
        bind:value={explication}
        rows="3"
        placeholder="Par exemple : j'ai conclu sans vérifier que le point était intérieur."
      ></textarea>
      <div class="delai">
        <span id="delai-{activite.id}">Retenter</span>
        <div class="pastilles" role="group" aria-labelledby="delai-{activite.id}">
          {#each [2, 3, 7] as j (j)}
            <Bouton variante="pastille" petit actif={dansJours === j} onclick={() => (dansJours = j)}>
              dans {j} jours
            </Bouton>
          {/each}
        </div>
        <span class="discret petit">le {formatCourt(ajouterJours(app.aujourdhui, dansJours)).toLowerCase()}</span>
      </div>
      <div class="actions">
        <Bouton type="submit" variante="secondaire" disabled={!resultat || !explication.trim() || occupe}>Garder</Bouton>
        <Bouton variante="lien" onclick={() => (carnetOuvert = false)}>Annuler</Bouton>
      </div>
    </form>
  {/if}

  <div class="actions finales">
    <Bouton onclick={suite} disabled={!resultat || occupe}>{libelleSuite}</Bouton>
    {#if !erreur && !carnetOuvert}
      <Bouton variante="secondaire" onclick={ouvrirCarnet} disabled={!resultat}>Garder dans le carnet d'erreurs</Bouton>
    {/if}
  </div>
  {#if !resultat}
    <p class="discret petit">Indique d'abord comment ça s'est passé.</p>
  {/if}
</div>

<style>
  .conclusion {
    display: flex;
    flex-direction: column;
    gap: 16px;
  }
  .groupe {
    border: 0;
    margin: 0;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  legend {
    padding: 0;
    margin-bottom: 8px;
    font-size: 14px;
    color: var(--gris);
  }
  .pastilles {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }
  .pastilles :global(.bouton) {
    min-height: var(--cible-min);
  }
  .rappel {
    color: var(--encre-douce);
  }
  .rappel a {
    text-decoration: underline;
    text-underline-offset: 3px;
    text-decoration-color: var(--crayon);
  }
  .carnet {
    background: var(--carte);
    border: 1px solid var(--ligne);
    border-radius: var(--rayon-moyen);
    padding: 16px;
    display: flex;
    flex-direction: column;
    gap: 10px;
    animation: apparition var(--duree) var(--courbe);
  }
  .carnet label {
    font-weight: 600;
  }
  textarea {
    font: inherit;
    color: inherit;
    border: 1px solid var(--bordure-douce);
    border-radius: var(--rayon-mini);
    background: var(--feuille);
    padding: 10px 12px;
    resize: vertical;
    min-height: 84px;
  }
  textarea:focus-visible {
    outline: 2px solid var(--rouge);
    outline-offset: 1px;
  }
  .delai {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px 12px;
  }
  .actions {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    align-items: center;
  }
  .garde {
    padding: 12px 14px;
    border-left: 3px solid var(--vert-bordure);
    background: var(--carte);
    border-radius: 0 var(--rayon-mini) var(--rayon-mini) 0;
  }
  @keyframes apparition {
    from {
      opacity: 0;
      transform: translateY(4px);
    }
  }
</style>
