<!--
  Progression (maquette CheminProgression) : le chemin de chaque domaine, le niveau geste par geste
  avec sa raison, ce qui est à retravailler et pourquoi, les confusions dépassées et la régularité.
-->
<script lang="ts">
  import { app } from '$lib/etat/app.svelte';
  import { formatJourMois } from '$lib/outils/dates';
  import { LIBELLES_DOMAINES } from '$lib/types';
  import Regularite from '$lib/ui/accueil/Regularite.svelte';
  import Contenu from '$lib/ui/Contenu.svelte';
  import EnTetePage from '$lib/ui/EnTetePage.svelte';
  import CheminDomaine from '$lib/ui/progression/CheminDomaine.svelte';
  import { cheminsParDomaine, domaineDeCible, LIBELLES_CHEMIN, lienARetravailler, reussitesDepuis, totaux } from '$lib/ui/progression/logique';
  import MatriceGestes from '$lib/ui/progression/MatriceGestes.svelte';
  import PastilleNiveau from '$lib/ui/progression/PastilleNiveau.svelte';

  const chemins = $derived(cheminsParDomaine(app.base, app.reglages, app.progression.notions));
  const t = $derived(totaux(chemins));
  const aRetravailler = $derived(app.progression.aRetravailler);
  const depassees = $derived(
    app.progression.confusionsDepassees.map((c) => ({
      ...c,
      libelle: (app.base.confusions.get(c.confusion)?.libelle ?? c.confusion).replace(/^«\s*|\s*»$/g, ''),
      reussites: reussitesDepuis(app.base, app.tentatives, c.confusion, c.depuis)
    }))
  );
  const regularite = $derived(app.regularite(12));
</script>

<svelte:head><title>Progression · Lemme</title></svelte:head>

<EnTetePage surtitre="Progression" titre="Ce que tu sais faire">
  {#snippet droite()}
    <p class="totaux">
      <strong class="serif">{t.acquis}</strong> notion{t.acquis > 1 ? 's' : ''} acquise{t.acquis > 1 ? 's' : ''} ·
      <strong class="serif">{t.abordees}</strong> abordée{t.abordees > 1 ? 's' : ''} sur {t.total}
    </p>
  {/snippet}
</EnTetePage>

<div class="colonnes">
  <div class="principale">
    <section class="carte" aria-labelledby="t-domaines">
      <div class="titre-carte">
        <h2 id="t-domaines">Ton chemin, domaine par domaine</h2>
        <p class="legende">
          {#each ['acquis', 'en-cours', 'aborde', 'non-aborde'] as const as n (n)}
            <span><PastilleNiveau niveau={n} />{LIBELLES_CHEMIN[n]}</span>
          {/each}
        </p>
      </div>
      <ol class="domaines">
        {#each chemins as c (c.domaine)}<CheminDomaine chemin={c} />{/each}
      </ol>
    </section>

    <section class="carte" aria-labelledby="t-gestes">
      <h2 id="t-gestes">Geste par geste</h2>
      <p class="sous discret">« Acquis » veut dire : réussi seul, sur un exercice inédit, plusieurs jours après le cours.</p>
      <MatriceGestes domaines={chemins.map((c) => c.domaine)} />
    </section>
  </div>

  <aside class="cote" aria-labelledby="t-retravailler">
    <h2 id="t-retravailler">À retravailler, et pourquoi</h2>
    {#each aRetravailler as item (item.cible + item.raison)}
      {@const d = domaineDeCible(app.base, item.cible)}
      <article class="point">
        <p class="quoi">{d ? `${LIBELLES_DOMAINES[d]} · ` : ''}{item.titre}</p>
        <p class="raison">{item.raison}</p>
        <a href={lienARetravailler(item)}>{item.action}<span class="visuellement-cache">{' : '}{item.titre}</span></a>
      </article>
    {:else}
      <p class="vide discret">Rien à reprendre pour l'instant. Les points fragiles apparaîtront ici, avec la raison, au fil de tes séances.</p>
    {/each}

    {#each depassees as c (c.confusion)}
      <article class="point depassee">
        <p class="quoi">Confusion dépassée</p>
        <p class="raison">
          « <Contenu source={c.libelle} enLigne /> » :
          {#if c.reussites}{c.reussites} réussite{c.reussites > 1 ? 's' : ''} seul{c.reussites > 1 ? 'es' : 'e'} depuis le {formatJourMois(c.depuis)}.{:else}dépassée depuis le {formatJourMois(c.depuis)}.{/if}
        </p>
      </article>
    {/each}

    <div class="regularite"><Regularite cases={regularite} aujourdhui={app.aujourdhui} /></div>
  </aside>
</div>

<style>
  .totaux {
    color: var(--encre-douce);
  }
  .totaux strong {
    font-size: 28px;
    font-weight: 500;
    color: var(--encre);
  }
  .colonnes {
    display: flex;
    flex-wrap: wrap;
    gap: 24px;
    align-items: flex-start;
  }
  .principale {
    flex: 3 1 520px;
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 22px;
  }
  .carte {
    background: var(--carte);
    border: 1px solid var(--ligne);
    border-radius: var(--rayon);
    padding: 20px 24px 12px;
  }
  .carte h2,
  .cote h2 {
    font-size: 22px;
  }
  .titre-carte {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: baseline;
    gap: 8px;
    margin-bottom: 8px;
  }
  .legende {
    font-size: 13px;
    color: var(--gris);
    display: flex;
    gap: 14px;
    flex-wrap: wrap;
    align-items: center;
  }
  .legende span {
    display: inline-flex;
    gap: 6px;
    align-items: center;
  }
  .domaines {
    list-style: none;
    margin: 0;
    padding: 0;
  }
  .sous {
    font-size: 14px;
    margin: 4px 0 14px;
  }
  .cote {
    flex: 2 1 300px;
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }
  .point {
    background: var(--carte);
    border: 1px solid var(--ligne);
    border-radius: var(--rayon-moyen);
    padding: 16px;
  }
  .quoi {
    font-weight: 700;
  }
  .raison {
    margin: 4px 0 10px;
    color: var(--encre-douce);
    font-size: 14px;
  }
  .point a {
    font-size: 14px;
    font-weight: 600;
    text-decoration: underline;
    text-underline-offset: 3px;
    display: inline-flex;
    align-items: center;
    min-height: var(--cible-min);
    margin: -10px 0 -12px;
  }
  .depassee {
    background: var(--papier);
    border-style: dashed;
    border-color: var(--bordure-douce);
  }
  .depassee .raison {
    margin-bottom: 0;
  }
  .regularite {
    margin-top: 10px;
  }
</style>
