<!--
  La prochaine séance du chemin principal (docs/03 § 3.1) : une seule action principale, « Commencer »
  (ou « Reprendre » si elle est en pause), et deux ajustements, « Raccourcir » et « Changer de thème »,
  valables pour cette séance. Les séances sont numérotées, sans date imposée.
-->
<script lang="ts">
  import { tick } from 'svelte';
  import type { AlternativeTheme, SeancePrevue } from '$lib/types';
  import Bouton from '../Bouton.svelte';

  let {
    seance,
    prevue,
    alternatives = [],
    faite = false,
    total,
    chemin,
    onraccourcir,
    onchangertheme
  }: {
    /** La séance telle qu'elle sera jouée (ajustements compris). */
    seance: SeancePrevue;
    /** La séance prévue par le moteur, avant ajustement. */
    prevue: SeancePrevue;
    alternatives?: AlternativeTheme[];
    faite?: boolean;
    /** Nombre de séances du chemin (« Séance 12 sur 64 »). */
    total?: number;
    /** Titre du chemin principal, quand le profil en propose plusieurs. */
    chemin?: string;
    onraccourcir: (minutes: number | null) => void;
    onchangertheme: (notion: string | null) => void;
  } = $props();

  /** Durées proposées par « Raccourcir » (docs/03 § 3.1). */
  const DUREES = [15, 20, 30];

  let ouvert = $state<'raccourcir' | 'theme' | null>(null);
  let panneau = $state<HTMLElement>();

  const durees = $derived(DUREES.filter((d) => d < prevue.minutes));
  const enPause = $derived(seance.statut === 'en-cours');
  const raccourcie = $derived(seance.minutes < prevue.minutes);
  const themeChange = $derived(seance.notionPrincipale !== prevue.notionPrincipale);
  /** Ce que la version courte laisse de côté, étape par étape. */
  const misDeCote = $derived.by(() => {
    if (!raccourcie) return [];
    return prevue.etapes
      .map((et, i) => ({ titre: et.titre, minutes: et.minutes - (seance.etapes[i]?.minutes ?? 0) }))
      .filter((x) => x.minutes > 0);
  });

  async function basculer(quoi: 'raccourcir' | 'theme') {
    ouvert = ouvert === quoi ? null : quoi;
    await tick();
    panneau?.querySelector<HTMLElement>('button')?.focus();
  }

  function fermer(e: KeyboardEvent) {
    if (e.key === 'Escape' && ouvert) {
      const quoi = ouvert;
      ouvert = null;
      document.getElementById(`bouton-${quoi}`)?.focus();
    }
  }

  function choisirDuree(m: number | null) {
    onraccourcir(m);
    ouvert = null;
  }

  function choisirTheme(n: string | null) {
    onchangertheme(n);
    ouvert = null;
  }
</script>

<!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
<section class="seance" aria-labelledby="titre-seance" onkeydown={fermer}>
  <p class="surtitre">
    {chemin ? `${chemin} · ` : ''}{seance.numero ? `Séance ${seance.numero}${total ? ` sur ${total}` : ''}` : 'Prochaine séance'} · {faite ? 'faite' : enPause ? 'en pause' : `${seance.minutes} min`}
  </p>
  <h2 id="titre-seance">{seance.titre}</h2>
  <p class="raison">{themeChange ? 'Thème choisi pour cette séance ; le chemin reprend ensuite.' : prevue.raison}</p>
  <ol>
    {#each seance.etapes as et, i (i)}
      <li><span class="minutes serif">{et.minutes} min</span><span><strong>{et.titre}</strong> — {et.detail}</span></li>
    {/each}
  </ol>
  {#if misDeCote.length}
    <p class="report">
      Laissé pour une autre séance : {misDeCote.map((x) => `${x.titre.toLowerCase()} (${x.minutes} min)`).join(', ')}.
    </p>
  {/if}

  <div class="actions">
    {#if faite}
      <Bouton href="/seance/{seance.id}/fin" variante="secondaire">Revoir le bilan</Bouton>
    {:else}
      <Bouton href="/seance/{seance.id}">{enPause ? 'Reprendre' : 'Commencer'}</Bouton>
      {#if durees.length || raccourcie}
        <Bouton variante="secondaire" id="bouton-raccourcir" aria-expanded={ouvert === 'raccourcir'} aria-controls="panneau-ajustement" onclick={() => basculer('raccourcir')}>Raccourcir</Bouton>
      {/if}
      {#if alternatives.length || themeChange}
        <Bouton variante="lien" id="bouton-theme" aria-expanded={ouvert === 'theme'} aria-controls="panneau-ajustement" onclick={() => basculer('theme')}>Changer de thème</Bouton>
      {/if}
    {/if}
  </div>

  {#if ouvert === 'raccourcir'}
    <div class="panneau" id="panneau-ajustement" bind:this={panneau} role="group" aria-labelledby="titre-raccourcir">
      <p id="titre-raccourcir" class="question">Combien de temps as-tu pour cette séance ?</p>
      <div class="durees">
        {#each durees as d (d)}
          <Bouton variante="pastille" actif={seance.minutes === d && raccourcie} onclick={() => choisirDuree(d)}>{d} min</Bouton>
        {/each}
        {#if raccourcie}
          <Bouton variante="lien" onclick={() => choisirDuree(null)}>Reprendre la séance complète ({prevue.minutes} min)</Bouton>
        {/if}
      </div>
      <p class="aide">L'essentiel est gardé, dans l'ordre : d'abord les rappels, puis le reste.</p>
    </div>
  {:else if ouvert === 'theme'}
    <div class="panneau" id="panneau-ajustement" bind:this={panneau} role="group" aria-labelledby="titre-theme">
      <p id="titre-theme" class="question">Travailler autre chose dans cette séance</p>
      <ul class="themes">
        {#each alternatives as a (a.notion)}
          <li>
            <button type="button" class="theme" class:choisi={seance.notionPrincipale === a.notion} aria-pressed={seance.notionPrincipale === a.notion} onclick={() => choisirTheme(a.notion)}>
              <strong>{a.titre}</strong>
              <span>{a.raison}</span>
            </button>
          </li>
        {/each}
      </ul>
      {#if themeChange}
        <Bouton variante="lien" onclick={() => choisirTheme(null)}>Revenir au thème prévu : {prevue.titre}</Bouton>
      {/if}
    </div>
  {/if}
</section>

<style>
  .seance {
    background: var(--carte);
    border: 1px solid var(--ligne);
    border-radius: var(--rayon);
    padding: 24px 26px;
    box-shadow: 0 1px 0 var(--ligne);
  }
  h2 {
    margin: 6px 0 4px;
    font-size: 28px;
  }
  .raison {
    margin-bottom: 14px;
    color: var(--gris);
  }
  ol {
    list-style: none;
    margin: 0;
    padding: 0;
    border-top: 1px solid var(--ligne-interne);
  }
  li {
    display: flex;
    gap: 14px;
    align-items: baseline;
    padding: 10px 0;
    border-bottom: 1px solid var(--ligne-interne);
  }
  .minutes {
    font-size: 17px;
    color: var(--rouge);
    width: 52px;
    flex: 0 0 auto;
  }
  .report {
    margin-top: 10px;
    font-size: var(--taille-petit);
    color: var(--gris);
  }
  .actions {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    margin-top: 18px;
    align-items: center;
  }
  .panneau {
    margin-top: 14px;
    padding: 14px 16px;
    background: var(--papier);
    border: 1px solid var(--ligne-interne);
    border-radius: var(--rayon-petit);
    display: flex;
    flex-direction: column;
    gap: 10px;
    animation: deplie var(--duree) var(--courbe) both;
  }
  .question {
    font-weight: 600;
  }
  .durees {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    align-items: center;
  }
  .aide {
    font-size: var(--taille-petit);
    color: var(--gris);
  }
  .themes {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .themes li {
    display: block;
    padding: 0;
    border: 0;
  }
  .theme {
    width: 100%;
    min-height: var(--cible-min);
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 2px;
    text-align: left;
    padding: 10px 14px;
    background: var(--carte);
    border: 1px solid var(--ligne);
    border-radius: var(--rayon-mini);
    transition: border-color var(--duree-courte) var(--courbe);
  }
  .theme:hover {
    border-color: var(--encre);
  }
  .theme span {
    font-size: var(--taille-petit);
    color: var(--gris);
  }
  .theme.choisi {
    border-color: var(--encre);
    outline: 1px solid var(--encre);
  }
  @keyframes deplie {
    from {
      opacity: 0;
      transform: translateY(-4px);
    }
  }
</style>
