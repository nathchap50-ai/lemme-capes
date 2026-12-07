<!--
  La colonne de l'étape en cours (docs/08 § 8.2) : une ligne par séance, avec son numéro (les séances
  n'ont pas de date imposée ; une séance faite garde le jour où elle l'a été).
  Informative, pas navigable : on ne choisit pas sa séance en cliquant sur un point.
  `anime` : tracé vivant, l'encre relie les points un à un, puis le point du jour respire.
-->
<script lang="ts">
  import type { EtapePlanifiee } from '$lib/types';
  import { formatCourt, formatJourMois } from '$lib/outils/dates';
  import PointChemin from '../PointChemin.svelte';

  let {
    etape,
    surtitre,
    suite,
    minutesAujourdhui,
    titreAujourdhui,
    anime = false
  }: {
    etape: EtapePlanifiee;
    surtitre: string;
    suite?: { libelle: string; date?: string };
    minutesAujourdhui?: number;
    /** Titre de la séance du jour s'il a été changé (« Changer de thème »). */
    titreAujourdhui?: string;
    anime?: boolean;
  } = $props();

  const faites = $derived(etape.seances.filter((s) => s.statut === 'faite').length);
  /** Rythme du tracé : ~3 s en tout, quel que soit le nombre de séances. */
  const pas = $derived(Math.min(0.5, 2.6 / Math.max(1, etape.seances.length)));
  const indexJour = $derived(etape.seances.findIndex((s) => s.statut === 'aujourdhui'));
  const delai = (i: number) => 0.42 + pas * (indexJour >= 0 && i > indexJour ? indexJour + 0.85 * (i - indexJour) : i);
  const libelle = (s: EtapePlanifiee['seances'][number]) =>
    s.type === 'revision' ? `Révision : ${s.titre}` : s.type === 'bilan' && !s.titre.startsWith('Bilan') ? `Bilan : ${s.titre}` : s.titre;
</script>

<section class="etape" class:anime aria-labelledby="titre-etape">
  <p class="surtitre">{surtitre}</p>
  <div class="tete">
    <h2 id="titre-etape">{etape.titre}</h2>
    <span class="serif compte" aria-label="{faites} séances faites sur {etape.seances.length}"><strong>{faites}</strong><span class="discret">&nbsp;/ {etape.seances.length}</span></span>
  </div>
  <ol>
    {#each etape.seances as s, i (s.seanceId ?? i)}
      {@const avant = i > 0 ? etape.seances[i - 1].statut : null}
      {@const traitHaut = avant === 'faite' ? 'plein' : 'pointille'}
      {@const traitBas = s.statut === 'faite' ? 'plein' : 'pointille'}
      <li class:aujourdhui={s.statut === 'aujourdhui'} style:--d="{delai(i)}s">
        <span class="rail" aria-hidden="true">
          <span class="trait haut {i === 0 ? 'vide' : traitHaut}"></span>
          <span class="noeud" class:jour={s.statut === 'aujourdhui'}>
            <PointChemin statut={s.statut} forme={s.type === 'bilan' ? 'carre' : 'rond'} />
          </span>
          <span class="trait bas {i === etape.seances.length - 1 ? 'vide' : traitBas}"></span>
        </span>
        {#if s.statut === 'aujourdhui'}
          <span class="texte courant">
            <span class="titre">{titreAujourdhui ?? libelle(s)}</span>
            <span class="date rouge">{s.numero ? `Séance ${s.numero} · ` : ''}la prochaine{minutesAujourdhui ? ` · ${minutesAujourdhui} min` : ''}</span>
          </span>
        {:else}
          <span class="texte" class:futur={s.statut !== 'faite'}>
            <span class="titre">{libelle(s)}</span>
            <span class="date">
              {s.numero ? `Séance ${s.numero}` : formatCourt(s.jour)}{s.statut === 'faite' && s.numero ? ` · ${formatCourt(s.jour)}` : ''}{s.type === 'bilan' ? " · fin de l'étape" : ''}
              <span class="visuellement-cache">{s.statut === 'faite' ? ', faite' : s.statut === 'a-venir' ? ', à venir' : ''}</span>
            </span>
          </span>
        {/if}
      </li>
    {/each}
  </ol>
  {#if suite}
    <p class="suite">Puis <strong>{suite.libelle}</strong>{suite.date ? `, vers le ${formatJourMois(suite.date)}` : ''}.</p>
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
  .noeud {
    display: inline-flex;
    border-radius: 50%;
  }
  .trait {
    width: 0;
    flex: 1 1 auto;
    transform-origin: top;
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

  /* Tracé vivant (docs/08 § 8.4, animation 1) : point, trait, texte, ligne après ligne. */
  .anime .noeud {
    animation: pop 0.45s var(--courbe-ressort) both var(--d);
  }
  .anime .trait.haut {
    animation: trait-y 0.12s ease-out both calc(var(--d) - 0.08s);
  }
  .anime .trait.bas {
    animation: trait-y 0.35s ease-out both calc(var(--d) + 0.18s);
  }
  .anime .texte {
    animation: monte 0.5s ease-out both calc(var(--d) + 0.05s);
  }
  .anime .noeud.jour {
    animation:
      pop 0.45s var(--courbe-ressort) both var(--d),
      respire 2.6s ease-in-out 3 calc(var(--d) + 0.8s);
  }
  .anime .suite {
    animation: monte 0.5s ease-out both 3.2s;
  }
  @keyframes pop {
    from {
      transform: scale(0);
      opacity: 0;
    }
  }
  @keyframes trait-y {
    from {
      transform: scaleY(0);
    }
  }
  @keyframes monte {
    from {
      transform: translateY(8px);
      opacity: 0;
    }
  }
  @keyframes respire {
    0%,
    100% {
      box-shadow: 0 0 0 0 var(--halo-rouge);
    }
    60% {
      box-shadow: 0 0 0 12px var(--halo-rouge-nul);
    }
  }
</style>
