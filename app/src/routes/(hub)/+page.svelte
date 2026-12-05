<!-- Aujourd'hui : « J'ouvre l'application, je sais quoi travailler aujourd'hui. » -->
<script lang="ts">
  import { app } from '$lib/etat/app.svelte';
  import { formatLong, formatCourt } from '$lib/outils/dates';
  import { prochaineSeance } from '$lib/moteur';
  import Bouton from '$lib/ui/Bouton.svelte';
  import CheminEtape from '$lib/ui/accueil/CheminEtape.svelte';
  import Frise from '$lib/ui/accueil/Frise.svelte';
  import Regularite from '$lib/ui/accueil/Regularite.svelte';

  const plan = $derived(app.plan);
  const seance = $derived(app.seance);
  const etapeCourante = $derived(
    plan.etapes.find((e) => e.statut === 'en-cours') ?? plan.etapes.find((e) => e.statut === 'a-venir') ?? plan.etapes.at(-1)
  );
  const suivante = $derived(etapeCourante ? plan.etapes.find((e) => e.numero === etapeCourante.numero + 1) : undefined);
  const prochaine = $derived(prochaineSeance(plan, app.aujourdhui));
  const salut = $derived(app.seanceFaite ? 'Séance faite. Belle journée.' : seance ? "Bonjour, la suite du chemin t'attend." : 'Jour libre aujourd’hui.');
</script>

<svelte:head><title>Aujourd'hui · Lemme</title></svelte:head>

<header class="entete">
  <div>
    <p class="surtitre">{formatLong(app.aujourdhui)}</p>
    <h1>{salut}</h1>
  </div>
  {#if app.profil}
    <p class="compte serif"><span>{app.joursAvantEcrits}</span> jours avant les écrits</p>
  {/if}
</header>

{#if app.profil && plan.phases.length}
  <Frise phases={plan.phases} debut={app.reglages.dateDebut} dateEcrits={app.profil.dateEcrits} aujourdhui={app.aujourdhui} jalons={plan.phases.slice(1).map((p) => p.debut)} />
{/if}

<div class="colonnes">
  {#if etapeCourante}
    <div class="gauche">
      <CheminEtape etape={etapeCourante} total={plan.etapes.length} {suivante} minutesAujourdhui={seance?.minutes} />
    </div>
  {/if}

  <div class="droite">
    {#if seance}
      <section class="seance" aria-labelledby="titre-seance">
        <p class="surtitre">Séance du jour · {seance.minutes} min</p>
        <h2 id="titre-seance">{seance.titre}</h2>
        <p class="discret raison">{seance.raison}</p>
        <ol>
          {#each seance.etapes as et, i (i)}
            <li><span class="minutes serif">{et.minutes} min</span><span><strong>{et.titre}</strong> — {et.detail}</span></li>
          {/each}
        </ol>
        <div class="actions">
          <Bouton href="/seance/{seance.id}">{app.seanceFaite ? 'Revoir la séance' : 'Commencer'}</Bouton>
        </div>
      </section>
    {:else}
      <section class="seance">
        <p class="surtitre">Pas de séance prévue</p>
        <h2>Repos, ou travail libre.</h2>
        {#if prochaine}
          <p class="discret raison">Prochaine séance : {formatCourt(prochaine.jour).toLowerCase()}, {prochaine.titre}.</p>
        {/if}
        <div class="actions"><Bouton href="/entrainement" variante="secondaire">Entraînement libre</Bouton></div>
      </section>
    {/if}

    <Regularite cases={app.regularite(4)} />

    {#if app.suggestions.length}
      <section class="plus" aria-labelledby="titre-plus">
        <h2 id="titre-plus">Un peu plus de temps ?</h2>
        <div class="suggestions">
          {#each app.suggestions as s (s.cible)}
            <a href="/entrainement?cible={encodeURIComponent(s.cible)}" class="suggestion">
              <strong>{s.titre}</strong><br /><span class="discret">{s.detail} · {s.minutes} min</span>
            </a>
          {/each}
        </div>
      </section>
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
  h1 {
    margin-top: 4px;
    font-size: 38px;
    line-height: 1.1;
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
  .seance {
    background: var(--carte);
    border: 1px solid var(--ligne);
    border-radius: var(--rayon);
    padding: 24px 26px;
    box-shadow: 0 1px 0 var(--ligne);
  }
  .seance h2 {
    margin: 6px 0 4px;
    font-size: 28px;
  }
  .raison {
    margin-bottom: 14px;
  }
  .seance ol {
    list-style: none;
    margin: 0;
    padding: 0;
    border-top: 1px solid var(--ligne-interne);
  }
  .seance li {
    display: flex;
    gap: 14px;
    align-items: baseline;
    padding: 10px 0;
    border-bottom: 1px solid var(--ligne-interne);
  }
  .minutes {
    font-size: 17px;
    color: var(--rouge);
    width: 56px;
    flex: 0 0 auto;
  }
  .actions {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    margin-top: 18px;
    align-items: center;
  }
  .plus {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  .plus h2 {
    font-size: 19px;
  }
  .suggestions {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
  }
  .suggestion {
    flex: 1 1 150px;
    background: var(--carte);
    border: 1px solid var(--ligne);
    border-radius: var(--rayon-moyen);
    padding: 12px 14px;
    transition: border-color var(--duree-courte) var(--courbe);
  }
  .suggestion:hover {
    border-color: var(--encre);
    color: var(--encre);
  }
  .suggestion span {
    font-size: 14px;
  }
</style>
