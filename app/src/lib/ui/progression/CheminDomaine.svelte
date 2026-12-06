<!--
  Une ligne « Ton chemin, domaine par domaine » (maquette CheminProgression) : un point par notion,
  les plus avancées d'abord ; trait d'encre après une notion réussie, pointillés crayon ensuite.
  La ligne s'ouvre sur la liste des notions, avec le « pourquoi » de chaque niveau.
-->
<script lang="ts">
  import { app } from '$lib/etat/app.svelte';
  import { LIBELLES_DOMAINES, type NiveauMaitrise } from '$lib/types';
  import Icone from '../Icone.svelte';
  import { LIBELLES_NIVEAU_NOTION } from './PastilleNiveau.svelte';
  import PastilleNiveau from './PastilleNiveau.svelte';
  import { resumeChemin, type CheminDomaine } from './logique';

  let { chemin }: { chemin: CheminDomaine } = $props();

  const n = $derived(chemin.points.length);
  const taille = $derived(n <= 16 ? 16 : n <= 32 ? 12 : 10);
  const dense = $derived(n > 16);
  const GROUPES: { niveau: NiveauMaitrise; titre: string }[] = [
    { niveau: 'acquis', titre: 'Acquises' },
    { niveau: 'en-cours', titre: 'En cours' },
    { niveau: 'aborde', titre: 'Abordées' },
    { niveau: 'non-aborde', titre: 'À venir' }
  ];
  const justifications = $derived(app.progression.justifications ?? {});
</script>

<li>
  <details>
    <summary>
      <span class="nom"><span class="chevron"><Icone nom="suivant" taille={14} /></span>{LIBELLES_DOMAINES[chemin.domaine]}</span>
      <span class="trajet" class:dense role="img" aria-label="{resumeChemin(chemin)}, sur {n}">
        {#each chemin.points as p, i (p.id)}
          {#if i > 0}<span class="lien" class:trace={chemin.points[i - 1].niveau === 'acquis' || chemin.points[i - 1].niveau === 'en-cours'}></span>{/if}
          <PastilleNiveau niveau={p.niveau} {taille} />
        {/each}
      </span>
      <span class="compte serif">{chemin.acquis}<span class="sur">{' / '}{n}</span></span>
    </summary>
    <div class="detail">
      {#each GROUPES as g (g.niveau)}
        {@const ps = chemin.points.filter((p) => p.niveau === g.niveau)}
        {#if ps.length}
          <section class="groupe" class:a-venir={g.niveau === 'non-aborde'}>
            <h4>{g.titre} <span class="discret">{ps.length}</span></h4>
            <ul>
              {#each ps as p (p.id)}
                <li>
                  <a href="/notions/{p.id}"><PastilleNiveau niveau={p.niveau} taille={12} libelle={LIBELLES_NIVEAU_NOTION[p.niveau]} />{p.titre}</a>
                  {#if justifications[p.id]}<span class="pourquoi">{justifications[p.id].texte}</span>{/if}
                </li>
              {/each}
            </ul>
          </section>
        {/if}
      {/each}
    </div>
  </details>
</li>

<style>
  li {
    border-top: 1px solid var(--ligne-interne);
  }
  summary {
    display: grid;
    grid-template-columns: 170px minmax(0, 1fr) 64px;
    gap: 16px;
    align-items: center;
    padding: 11px 0;
    min-height: var(--cible-min);
    cursor: pointer;
    list-style: none;
  }
  summary::-webkit-details-marker {
    display: none;
  }
  summary:hover .nom {
    color: var(--rouge);
  }
  .nom {
    font-weight: 600;
    display: flex;
    align-items: center;
    gap: 4px;
    line-height: 1.25;
  }
  .chevron {
    display: inline-flex;
    color: var(--gris);
    transition: transform var(--duree-courte) var(--courbe);
  }
  details[open] .chevron {
    transform: rotate(90deg);
  }
  .trajet {
    display: flex;
    align-items: center;
    min-width: 0;
  }
  .trajet.dense {
    flex-wrap: wrap;
    row-gap: 8px;
  }
  .lien {
    flex: 1 1 6px;
    min-width: 6px;
    border-top: 2px dotted var(--bordure-douce);
  }
  .lien.trace {
    border-top: 2px solid var(--encre);
  }
  .dense .lien {
    flex: 0 0 4px;
    min-width: 4px;
  }
  .compte {
    text-align: right;
    font-size: 17px;
  }
  .sur {
    color: var(--gris);
  }
  .detail {
    padding: 4px 0 16px 22px;
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
    gap: 14px 28px;
  }
  .groupe.a-venir {
    grid-column: 1 / -1;
  }
  h4 {
    font-family: var(--police-texte);
    font-size: 13px;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: var(--gris);
    margin-bottom: 6px;
  }
  .groupe ul {
    list-style: none;
    margin: 0;
    padding: 0;
  }
  .groupe li {
    border: 0;
    padding: 0 0 4px;
    display: flex;
    flex-direction: column;
  }
  .a-venir ul {
    columns: 3 220px;
    column-gap: 24px;
  }
  .a-venir li {
    break-inside: avoid;
  }
  .groupe a {
    display: inline-flex;
    align-items: baseline;
    gap: 8px;
    padding-top: 11px;
    min-height: var(--cible-min);
    box-sizing: border-box;
    line-height: 1.3;
  }
  .groupe a :global(.pastille) {
    transform: translateY(1px);
  }
  .pourquoi {
    color: var(--gris);
    font-size: 13px;
    padding-left: 20px;
    line-height: 1.35;
  }
</style>
