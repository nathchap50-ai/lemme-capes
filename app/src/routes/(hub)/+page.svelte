<!--
  Aujourd'hui : « J'ouvre l'application, je sais quoi travailler aujourd'hui. » (maquette CahierChemin)
  La prochaine séance du chemin principal est toujours disponible ; les autres chemins se choisissent
  dans « Changer de chemin », sans séance mise en avant.
-->
<script lang="ts">
  import { app } from '$lib/etat/app.svelte';
  import { formatLong } from '$lib/outils/dates';
  import Bouton from '$lib/ui/Bouton.svelte';
  import Chemins from '$lib/ui/accueil/Chemins.svelte';
  import CheminEtape from '$lib/ui/accueil/CheminEtape.svelte';
  import Frise from '$lib/ui/accueil/Frise.svelte';
  import Regularite from '$lib/ui/accueil/Regularite.svelte';
  import SeanceDuJour from '$lib/ui/accueil/SeanceDuJour.svelte';
  import SuggestionsLibres from '$lib/ui/accueil/SuggestionsLibres.svelte';
  import { colonneDuJour } from '$lib/ui/accueil/colonne';
  import { messageAccueil } from '$lib/ui/accueil/etat';
  import { doitJouerTrace, marquerTraceJoue, mouvement } from '$lib/ui/accueil/mouvement.svelte';

  const plan = $derived(app.plan);
  /** Titre du chemin principal, seulement si le concours en propose plusieurs. */
  const titreChemin = $derived(app.cheminsProposes.length > 1 ? app.cheminsProposes.find((c) => c.id === app.cheminPrincipal)?.titre : undefined);
  const message = $derived(
    messageAccueil({
      aujourdhui: app.aujourdhui,
      dateDebut: app.reglages.dateDebut,
      dateEcrits: app.profil?.dateEcrits,
      dateFinEcrits: app.profil?.dateFinEcrits,
      aSeance: !!app.seance,
      seanceFaite: app.seanceFaite || app.faitesAujourdhui.length > 0,
      ouverturePrecedente: app.ouverturePrecedente
    })
  );
  const ecritsPasses = $derived(message.cas === 'jour-ecrits' || message.cas === 'apres-ecrits');
  const colonne = $derived(ecritsPasses ? null : colonneDuJour(plan, app.aujourdhui));

  // Tracé vivant : une fois, à la première ouverture de la journée (docs/08 § 8.4).
  const anime = doitJouerTrace(app.ouverturePrecedente, app.aujourdhui) && !mouvement.reduit;
  marquerTraceJoue(app.aujourdhui);
</script>

<svelte:head><title>Aujourd'hui · Lemme</title></svelte:head>

<header class="entete">
  <div>
    <p class="surtitre date">{formatLong(app.aujourdhui)}</p>
    <h1>{message.titre}</h1>
    {#if message.sousTitre}<p class="sous-titre">{message.sousTitre}</p>{/if}
  </div>
  {#if app.profil && app.joursAvantEcrits > 0}
    <p class="compte serif">
      <span>{app.joursAvantEcrits}</span>
      {app.joursAvantEcrits > 1 ? 'jours' : 'jour'} avant les écrits
    </p>
  {/if}
</header>

{#if app.profil && plan.phases.length && message.cas !== 'apres-ecrits'}
  <Frise
    phases={plan.phases}
    debut={app.reglages.dateDebut}
    dateEcrits={app.profil.dateEcrits}
    aujourdhui={app.aujourdhui}
    jalons={plan.phases.slice(1).map((p) => p.debut)}
    {anime}
  />
{/if}

<div class="colonnes">
  {#if colonne}
    <div class="gauche">
      <CheminEtape
        etape={colonne.etape}
        surtitre={colonne.surtitre}
        suite={colonne.suite}
        minutesAujourdhui={app.seanceFaite ? undefined : app.seance?.minutes}
        titreAujourdhui={app.seance && app.seancePrevue && app.seance.notionPrincipale !== app.seancePrevue.notionPrincipale ? app.seance.titre : undefined}
        {anime}
      />
    </div>
  {/if}

  <div class="droite">
    {#if app.seance && app.seancePrevue}
      <SeanceDuJour
        seance={app.seance}
        prevue={app.seancePrevue}
        alternatives={app.alternatives}
        faite={app.seanceFaite}
        total={plan.rythme?.total}
        chemin={titreChemin}
        onraccourcir={(m) => app.ajusterSeanceDuJour({ minutes: m })}
        onchangertheme={(n) => app.ajusterSeanceDuJour({ theme: n })}
      />
    {:else}
      <section class="jour" aria-labelledby="titre-jour">
        {#if message.cas === 'apres-ecrits'}
          <p class="surtitre">La suite</p>
          <h2 id="titre-jour">Préparer les oraux</h2>
          <p class="discret">Sujets tirés au sort, préparation minutée, questions de jury : tout est dans l'onglet de l'oral.</p>
          <div class="actions"><Bouton href="/oral">Préparer l'oral</Bouton></div>
        {:else if message.cas === 'jour-ecrits'}
          <p class="surtitre">Aujourd'hui</p>
          <h2 id="titre-jour">Pas de séance</h2>
          <p class="discret">L'application t'attend après l'épreuve. Rien n'est prévu d'ici là.</p>
        {:else if message.cas === 'veille-ecrits' || message.cas === 'derniers-jours'}
          <p class="surtitre">Pas de séance prévue</p>
          <h2 id="titre-jour">Relire, sans rien ajouter</h2>
          <p class="discret">Si tu as envie d'ouvrir quelque chose : tes fiches, et les confusions de ton carnet.</p>
          <div class="actions">
            <Bouton href="/notions" variante="secondaire">Relire mes fiches</Bouton>
            <Bouton href="/erreurs" variante="lien">Carnet d'erreurs</Bouton>
          </div>
        {:else}
          <p class="surtitre">Pas de séance prévue</p>
          <h2 id="titre-jour">{message.cas === 'avant-debut' ? 'Le chemin n’a pas encore commencé' : 'Travail libre'}</h2>
          <div class="actions"><Bouton href="/entrainement" variante="secondaire">Entraînement libre</Bouton></div>
        {/if}
      </section>
    {/if}

    {#if !ecritsPasses && app.profil}
      <Chemins chemins={app.chemins} rythme={plan.rythme} onchanger={(id) => app.changerChemin(id)} />
    {/if}

    {#if !ecritsPasses}
      <Regularite cases={app.regularite(4)} aujourdhui={app.aujourdhui} {anime} />
    {/if}

    {#if message.cas !== 'jour-ecrits' && message.cas !== 'veille-ecrits'}
      <SuggestionsLibres suggestions={app.suggestions} />
    {/if}
  </div>
</div>

<style>
  .entete {
    display: flex;
    flex-wrap: wrap;
    align-items: flex-end;
    justify-content: space-between;
    gap: 12px;
  }
  .date {
    font-size: 14px;
    font-weight: 400;
    letter-spacing: 0.08em;
  }
  h1 {
    margin-top: 4px;
    font-size: 38px;
    line-height: 1.1;
  }
  .sous-titre {
    margin-top: 6px;
    color: var(--gris);
    max-width: 62ch;
  }
  .compte {
    font-size: 20px;
  }
  .compte span {
    font-size: 34px;
    font-weight: 600;
    color: var(--rouge);
  }
  .colonnes {
    display: flex;
    flex-wrap: wrap;
    gap: 28px;
    align-items: flex-start;
    container-type: inline-size;
  }
  /* Sur une seule colonne (écran étroit), la séance du jour passe avant le chemin. */
  @container (max-width: 747px) {
    .droite {
      order: -1;
    }
  }
  .gauche {
    flex: 0 1 360px;
    min-width: 300px;
  }
  .droite {
    flex: 1 1 360px;
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 20px;
  }
  .jour {
    background: var(--carte);
    border: 1px solid var(--ligne);
    border-radius: var(--rayon);
    padding: 24px 26px;
    box-shadow: 0 1px 0 var(--ligne);
    display: flex;
    flex-direction: column;
    gap: 6px;
  }
  .jour h2 {
    font-size: 28px;
  }
  .actions {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    margin-top: 12px;
    align-items: center;
  }
</style>
