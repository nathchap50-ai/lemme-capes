<!--
  Carte d'un domaine (inspirée de CarteAccueil, dans la palette du cahier) : les notions en colonnes,
  des prérequis vers ce qu'elles ouvrent. Trait d'encre depuis une notion travaillée, pointillés crayon
  depuis une notion à venir ; la notion de la séance du jour porte l'anneau à centre rouge.
  Survoler ou atteindre une notion au clavier fait ressortir ses liens directs.
-->
<script lang="ts">
  import type { NiveauMaitrise, Notion } from '$lib/types';
  import { LIBELLES_NIVEAU_NOTION } from '../progression/PastilleNiveau.svelte';
  import PastilleNiveau from '../progression/PastilleNiveau.svelte';
  import { cheminArete, disposerCarte, GABARIT } from './carte';

  let {
    notions,
    niveaux,
    ordre,
    aujourdhui,
    nom
  }: {
    notions: Notion[];
    niveaux: Record<string, NiveauMaitrise>;
    ordre: (a: Notion, b: Notion) => number;
    /** Notion de la séance du jour, s'il y en a une dans ce domaine. */
    aujourdhui?: string;
    nom: string;
  } = $props();

  const carte = $derived(disposerCarte(notions, ordre));
  const parId = $derived(new Map(carte.noeuds.map((n) => [n.id, n])));
  const titres = $derived(new Map(notions.map((n) => [n.id, n.titre])));
  const MARGE = 16;
  let actif = $state<string | null>(null);
  const voisins = $derived.by(() => {
    if (!actif) return null;
    const s = new Set([actif]);
    for (const a of carte.aretes) if (a.de === actif || a.vers === actif) s.add(a.de).add(a.vers);
    return s;
  });
  // À l'ouverture, la notion du jour est amenée au centre de la carte.
  let defile = $state<HTMLElement>();
  $effect(() => {
    const n = aujourdhui ? parId.get(aujourdhui) : undefined;
    if (n && defile) defile.scrollLeft = Math.max(0, n.x + MARGE + GABARIT.largeurNoeud / 2 - defile.clientWidth / 2);
  });
  const niveau = (id: string) => niveaux[id] ?? 'non-aborde';
  const commence = (id: string) => niveau(id) !== 'non-aborde';

  function description(id: string): string {
    const pre = carte.aretes.filter((a) => a.vers === id).map((a) => titres.get(a.de));
    const ouvre = carte.aretes.filter((a) => a.de === id).map((a) => titres.get(a.vers));
    return [
      `${titres.get(id)}, ${LIBELLES_NIVEAU_NOTION[niveau(id)].toLowerCase()}${id === aujourdhui ? ', au programme aujourd’hui' : ''}.`,
      pre.length ? `Prérequis : ${pre.join(', ')}.` : '',
      ouvre.length ? `Ouvre sur : ${ouvre.join(', ')}.` : ''
    ]
      .filter(Boolean)
      .join(' ');
  }
</script>

<div class="defile" bind:this={defile} role="group" aria-label="Carte : {nom}, {notions.length} notions, des prérequis vers ce qu’elles ouvrent">
  <div class="plan" style:width="{carte.largeur + 2 * MARGE}px" style:height="{carte.hauteur + 2 * MARGE}px" class:focalise={!!voisins}>
    <svg width={carte.largeur + 2 * MARGE} height={carte.hauteur + 2 * MARGE} aria-hidden="true">
      <g transform="translate({MARGE} {MARGE})">
        {#each carte.aretes as a (a.de + '>' + a.vers)}
          {@const de = parId.get(a.de)}
          {@const vers = parId.get(a.vers)}
          {#if de && vers}
            <path d={cheminArete(de, vers)} class="arete" class:trace={commence(a.de)} class:proche={voisins?.has(a.de) && voisins.has(a.vers) && (a.de === actif || a.vers === actif)} />
          {/if}
        {/each}
      </g>
    </svg>
    {#each carte.noeuds as n (n.id)}
      <a
        href="/notions/{n.id}"
        class="noeud {niveau(n.id)}"
        class:aujourdhui={n.id === aujourdhui}
        class:eteint={voisins && !voisins.has(n.id)}
        style:left="{n.x + MARGE}px"
        style:top="{n.y + MARGE}px"
        style:width="{GABARIT.largeurNoeud}px"
        style:height="{GABARIT.hauteurNoeud}px"
        aria-label={description(n.id)}
        title={n.titre}
        onmouseenter={() => (actif = n.id)}
        onmouseleave={() => (actif = null)}
        onfocus={() => (actif = n.id)}
        onblur={() => (actif = null)}
      >
        {#if n.id === aujourdhui}<span class="anneau" aria-hidden="true"><span></span></span>{:else}<PastilleNiveau niveau={niveau(n.id)} taille={12} />{/if}
        <span class="titre">{n.titre}</span>
      </a>
    {/each}
  </div>
</div>

{#if carte.isolees.length}
  <p class="isolees">
    <span class="discret">Sans lien dans ce domaine :</span>
    {#each carte.isolees as n (n.id)}
      <a href="/notions/{n.id}" class="noeud-libre {niveau(n.id)}"><PastilleNiveau niveau={niveau(n.id)} taille={12} libelle={LIBELLES_NIVEAU_NOTION[niveau(n.id)]} />{n.titre}</a>
    {/each}
  </p>
{/if}

<style>
  .defile {
    overflow-x: auto;
    overflow-y: hidden;
    border: 1px solid var(--ligne);
    border-radius: var(--rayon);
    background: var(--papier-clair);
  }
  .plan {
    position: relative;
  }
  svg {
    position: absolute;
    inset: 0;
  }
  .arete {
    fill: none;
    stroke: var(--bordure-douce);
    stroke-width: 1.5;
    stroke-dasharray: 2 4;
    stroke-linecap: round;
    transition: opacity var(--duree-courte) var(--courbe);
  }
  .arete.trace {
    stroke: var(--encre);
    stroke-dasharray: none;
    opacity: 0.55;
  }
  .focalise .arete:not(.proche) {
    opacity: 0.18;
  }
  .arete.proche {
    opacity: 1;
    stroke-width: 2.5;
  }
  .noeud {
    position: absolute;
    box-sizing: border-box;
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 4px 12px;
    background: var(--carte);
    border: 1px solid var(--encre);
    border-radius: 999px;
    font-size: 14px;
    line-height: 1.2;
    color: var(--encre);
    text-decoration: none;
    transition:
      opacity var(--duree-courte) var(--courbe),
      border-color var(--duree-courte) var(--courbe);
  }
  .noeud.non-aborde {
    border: 1px dashed var(--crayon);
    color: var(--encre-douce);
  }
  .noeud:hover,
  .noeud:focus-visible {
    border-color: var(--rouge);
    border-style: solid;
    z-index: 1;
  }
  .noeud.aujourdhui {
    border: 2px solid var(--encre);
    font-weight: 600;
    box-shadow: 0 0 0 4px var(--papier);
  }
  .eteint {
    opacity: 0.4;
  }
  .titre {
    display: -webkit-box;
    -webkit-line-clamp: 2;
    line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
  .anneau {
    flex: 0 0 auto;
    width: 16px;
    height: 16px;
    border-radius: 50%;
    border: 3px solid var(--encre);
    display: flex;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
  }
  .anneau span {
    width: 5px;
    height: 5px;
    border-radius: 50%;
    background: var(--rouge);
  }
  .isolees {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 6px 14px;
    margin-top: 10px;
    font-size: 14px;
  }
  .noeud-libre {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    min-height: var(--cible-min);
  }
  @media (prefers-reduced-motion: reduce) {
    .arete,
    .noeud {
      transition: none;
    }
  }
  :global([data-animations='reduites']) .arete,
  :global([data-animations='reduites']) .noeud {
    transition: none;
  }
</style>
