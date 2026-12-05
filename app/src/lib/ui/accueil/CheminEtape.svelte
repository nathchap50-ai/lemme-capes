<!-- La colonne verticale de l'étape en cours : chaque séance est un point du chemin. -->
<script lang="ts">
  import type { EtapePlanifiee } from '$lib/types';
  import { LIBELLES_DOMAINES } from '$lib/types';
  import { formatCourt, formatJourMois } from '$lib/outils/dates';
  import PointChemin from '../PointChemin.svelte';

  let {
    etape,
    total,
    suivante,
    minutesAujourdhui
  }: { etape: EtapePlanifiee; total: number; suivante?: EtapePlanifiee; minutesAujourdhui?: number } = $props();

  const faites = $derived(etape.seances.filter((s) => s.statut === 'faite').length);
</script>

<section class="etape" aria-labelledby="titre-etape">
  <p class="surtitre">Étape {etape.numero} sur {total} · {LIBELLES_DOMAINES[etape.domaine]}</p>
  <div class="tete">
    <h2 id="titre-etape">{etape.titre}</h2>
    <span class="serif compte"><strong>{faites}</strong><span class="discret"> / {etape.seances.length}</span></span>
  </div>
  <ol>
    {#each etape.seances as s, i (s.jour)}
      {@const avant = i > 0 ? etape.seances[i - 1].statut : null}
      {@const traitHaut = avant === 'faite' ? 'plein' : 'pointille'}
      {@const traitBas = s.statut === 'faite' ? 'plein' : 'pointille'}
      <li class:aujourdhui={s.statut === 'aujourdhui'}>
        <span class="rail">
          <span class="trait haut {i === 0 ? 'vide' : traitHaut}"></span>
          <PointChemin statut={s.statut} forme={s.type === 'bilan' ? 'carre' : 'rond'} />
          <span class="trait bas {i === etape.seances.length - 1 ? 'vide' : traitBas}"></span>
        </span>
        {#if s.statut === 'aujourdhui'}
          <a class="texte courant" href="/seance/{s.seanceId}">
            <span class="titre">{s.titre}</span>
            <span class="date rouge">Aujourd'hui{minutesAujourdhui ? ` · ${minutesAujourdhui} min` : ''}</span>
          </a>
        {:else}
          <span class="texte" class:futur={s.statut !== 'faite'}>
            <span class="titre">{s.type === 'revision' ? `Révision : ${s.titre}` : s.titre}</span>
            <span class="date">{formatCourt(s.jour)}{s.type === 'bilan' ? " · fin de l'étape" : ''}{s.statut === 'manquee' ? ' · reportée' : ''}</span>
          </span>
        {/if}
      </li>
    {/each}
  </ol>
  {#if suivante}
    <p class="suite">Puis <strong>étape {suivante.numero} · {suivante.titre}</strong>, dès le {formatJourMois(suivante.debut)}.</p>
  {/if}
</section>

<style>
  .etape {
    background: var(--carte);
    border: 1px solid var(--ligne);
    border-radius: var(--rayon);
    padding: 22px 22px 18px;
  }
  .tete {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    gap: 8px;
    margin: 4px 0 18px;
  }
  h2 {
    font-size: 24px;
  }
  .compte {
    font-size: 17px;
  }
  ol {
    list-style: none;
    margin: 0;
    padding: 0;
  }
  li {
    display: grid;
    grid-template-columns: 32px minmax(0, 1fr);
    column-gap: 14px;
  }
  .rail {
    display: flex;
    flex-direction: column;
    align-items: center;
  }
  .trait {
    width: 0;
    flex: 1 1 auto;
  }
  .trait.haut {
    flex: 0 0 6px;
  }
  .aujourdhui .trait.haut {
    flex-basis: 8px;
  }
  .trait.bas {
    min-height: 18px;
  }
  .plein {
    border-left: 2px solid var(--encre);
  }
  .pointille {
    border-left: 2px dotted var(--crayon);
  }
  .vide {
    border: 0;
  }
  .texte {
    display: flex;
    flex-direction: column;
    padding: 4px 0 16px;
    min-width: 0;
  }
  .futur {
    color: var(--encre-douce);
  }
  .courant {
    margin: 0 0 12px;
    padding: 8px 12px;
    background: var(--papier);
    border-radius: var(--rayon-petit);
    transition: background var(--duree-courte) var(--courbe);
  }
  .courant:hover {
    background: var(--papier-fonce);
    color: var(--encre);
  }
  .courant .titre {
    font-weight: 700;
  }
  .date {
    font-size: var(--taille-petit);
    color: var(--gris);
  }
  .rouge {
    color: var(--rouge);
    font-weight: 600;
  }
  .suite {
    margin-top: 14px;
    font-size: 14px;
    color: var(--gris);
    border-top: 1px solid var(--ligne-interne);
    padding-top: 12px;
  }
  .suite strong {
    color: var(--encre);
  }
</style>
