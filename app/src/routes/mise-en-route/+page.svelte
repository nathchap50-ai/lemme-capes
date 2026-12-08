<!--
  Mise en route (docs/03 § 3.0 ; maquette CheminConcours) : cinq écrans calmes, une question à la fois.
  Ton concours · Ton chemin · Ton temps · Ton niveau · Ton chemin est prêt. Tout reste modifiable dans les
  réglages (jours de travail et pauses compris). Les séances ne sont pas datées : le temps déclaré donne le
  rythme conseillé et la longueur du chemin.
-->
<script lang="ts">
  import { tick } from 'svelte';
  import { goto } from '$app/navigation';
  import { app } from '$lib/etat/app.svelte';
  import { calculerPlan, cheminsDisponibles, profilActif } from '$lib/moteur';
  import { ajouterJours, formatJourMois, formatLong, jourSemaine } from '$lib/outils/dates';
  import type { Reglages } from '$lib/types';
  import Bouton from '$lib/ui/Bouton.svelte';
  import Icone from '$lib/ui/Icone.svelte';
  import PointChemin from '$lib/ui/PointChemin.svelte';
  import Frise from '$lib/ui/accueil/Frise.svelte';
  import ApercuConcours from '$lib/ui/accueil/reglages/ApercuConcours.svelte';
  import ChoixConcours from '$lib/ui/accueil/reglages/ChoixConcours.svelte';
  import { libelleDuree } from '$lib/ui/accueil/reglages/textes';

  const ETAPES = ['Ton concours', 'Ton chemin', 'Ton temps', 'Ton niveau', 'Ton chemin est prêt'];
  /** Temps par semaine proposé (minutes) et durées d'une séance. */
  const PAR_SEMAINE = [120, 180, 240, 300, 420];
  const DUREES = [30, 45, 60, 90];
  const profils = [...app.base.profils.values()];
  const r = app.reglages;

  let etape = $state(0);
  let concours = $state<Reglages['concours']>(r.concours);
  let cafep = $state(r.cafep);
  let cheminPrincipal = $state<string | undefined>(r.cheminPrincipal);
  let minutes = $state(r.minutesParJour);
  let parSemaine = $state(r.minutesParSemaine ?? r.minutesParJour * r.joursTravailles.length);
  let diagnostic = $state<Reglages['diagnostic']>(r.diagnostic === 'fait' ? 'fait' : 'ignore');

  const lundiProchain = ajouterJours(app.aujourdhui, 7 - jourSemaine(app.aujourdhui));
  let choixDebut = $state<'aujourdhui' | 'lundi' | 'autre'>(r.miseEnRouteTerminee && r.dateDebut !== app.aujourdhui ? 'autre' : 'aujourdhui');
  let autreDebut = $state(r.miseEnRouteTerminee || r.dateDebut > app.aujourdhui ? r.dateDebut : lundiProchain);
  /** Une préparation déjà commencée garde sa date de début, même passée. */
  const debutMin = r.miseEnRouteTerminee && r.dateDebut < app.aujourdhui ? r.dateDebut : app.aujourdhui;
  const dateDebut = $derived(choixDebut === 'aujourdhui' ? app.aujourdhui : choixDebut === 'lundi' ? lundiProchain : autreDebut || app.aujourdhui);

  const brouillon = $derived<Reglages>({
    ...app.reglages,
    concours,
    cafep,
    minutesParJour: minutes,
    minutesParSemaine: parSemaine,
    dateDebut,
    diagnostic,
    ...(cheminPrincipal ? { cheminPrincipal } : {})
  });
  const profil = $derived(profilActif(app.base, brouillon));
  const chemins = $derived(cheminsDisponibles(app.base, brouillon));
  /** Chemin retenu : celui choisi s'il existe pour ce concours, sinon le chemin par défaut. */
  const cheminChoisi = $derived(chemins.find((c) => c.id === cheminPrincipal) ?? chemins[0]);
  const seancesParSemaine = $derived(Math.round((10 * parSemaine) / Math.max(1, minutes)) / 10);
  // Avec l'historique : une préparation déjà commencée reprend là où elle en est.
  const plan = $derived(etape === 4 ? calculerPlan({ ...app.entree, reglages: brouillon }) : null);
  const nbSeances = $derived(plan?.rythme?.total ?? plan?.suite?.length ?? 0);
  const premiere = $derived(plan?.prochaine);
  const dejaCommence = $derived((plan?.rythme?.faites ?? 0) > 0);
  const peutContinuer = $derived(etape !== 2 || parSemaine >= minutes);
  const nombre = (x: number) => String(x).replace('.', ',');

  let titre = $state<HTMLElement>();
  async function aller(i: number) {
    etape = i;
    await tick();
    titre?.focus();
    window.scrollTo({ top: 0 });
  }

  async function commencer() {
    await app.majReglages({
      concours,
      cafep,
      minutesParJour: minutes,
      minutesParSemaine: parSemaine,
      dateDebut,
      diagnostic,
      ...(cheminChoisi ? { cheminPrincipal: cheminChoisi.id } : {}),
      miseEnRouteTerminee: true
    });
    goto(diagnostic === 'a-faire' ? '/diagnostic' : '/', { replaceState: true });
  }
  const statutPoint = (i: number) => (i < etape ? 'faite' : i === etape ? 'aujourdhui' : 'a-venir') as 'faite' | 'aujourdhui' | 'a-venir';
</script>

<svelte:head><title>{ETAPES[etape]} · Lemme</title></svelte:head>

<div class="ecran">
  <header class="haut">
    <p class="logo serif">Lemme<span>.</span></p>
    <ol class="etapes" aria-label="Étapes de la mise en route">
      {#each ETAPES as e, i (e)}
        {#if i > 0}<li class="liaison" class:faite={i <= etape} aria-hidden="true"></li>{/if}
        <li class="etape" class:courante={i === etape} class:passee={i < etape} aria-current={i === etape ? 'step' : undefined}>
          {#if i === ETAPES.length - 1}
            <span class="fanion" class:atteint={i === etape}><Icone nom="drapeau" taille={18} /></span>
          {:else}
            <PointChemin statut={statutPoint(i)} taille={i === etape ? 26 : i < etape ? 20 : 16} />
          {/if}
          {#if i < etape}
            <button type="button" class="lien-etape" onclick={() => aller(i)}>{e}</button>
          {:else}
            <span>{e}</span>
          {/if}
        </li>
      {/each}
    </ol>
  </header>

  <main>
    {#if etape === 0}
      <div class="deux">
        <section class="principal" aria-labelledby="titre-etape">
          <h1 id="titre-etape" tabindex="-1" bind:this={titre}>Quel concours prépares-tu&#8239;?</h1>
          <ChoixConcours {profils} bind:concours bind:cafep />
        </section>
        <div class="cote"><ApercuConcours {concours} {profils} /></div>
      </div>
    {:else if etape === 1}
      <section class="principal etroit" aria-labelledby="titre-etape">
        <h1 id="titre-etape" tabindex="-1" bind:this={titre}>Quel chemin suivre&#8239;?</h1>
        {#if chemins.length > 1}
          <p class="intro">
            Le chemin général dose les épreuves selon leur poids. Les autres se concentrent sur une épreuve. Tu pourras changer de chemin à tout
            moment : chacun reprend là où tu l'as laissé, et une notion travaillée dans l'un compte dans tous.
          </p>
          <div class="options" role="radiogroup" aria-labelledby="titre-etape">
            {#each chemins as c (c.id)}
              <label class="option" class:actif={cheminChoisi?.id === c.id}>
                <input type="radio" name="chemin" checked={cheminChoisi?.id === c.id} onchange={() => (cheminPrincipal = c.id)} />
                <span class="rond" aria-hidden="true"><span></span></span>
                <span><strong>{c.titre}</strong><br /><span class="discret">{c.description}</span></span>
              </label>
            {/each}
          </div>
        {:else if cheminChoisi}
          <p class="intro"><strong>{cheminChoisi.titre}.</strong> {cheminChoisi.description}</p>
        {/if}
      </section>
    {:else if etape === 2}
      <section class="principal etroit" aria-labelledby="titre-etape">
        <h1 id="titre-etape" tabindex="-1" bind:this={titre}>Combien de temps par semaine&#8239;?</h1>
        <p class="intro">Les séances ne sont pas datées : tu les fais quand tu peux, plusieurs le même jour si tu as le temps. Ce temps donne le rythme conseillé.</p>
        <div class="bloc">
          <p class="question" id="q-semaine">Temps de travail par semaine</p>
          <div class="pastilles" role="radiogroup" aria-labelledby="q-semaine">
            {#each PAR_SEMAINE as m (m)}
              <label class:actif={parSemaine === m}><input type="radio" bind:group={parSemaine} value={m} />{libelleDuree(m)}</label>
            {/each}
            {#if !PAR_SEMAINE.includes(parSemaine)}
              <label class="actif"><input type="radio" bind:group={parSemaine} value={parSemaine} />{libelleDuree(parSemaine)}</label>
            {/if}
          </div>
        </div>
        <div class="bloc">
          <p class="question" id="q-duree">Durée d'une séance</p>
          <div class="pastilles" role="radiogroup" aria-labelledby="q-duree">
            {#each DUREES as d (d)}
              <label class:actif={minutes === d}><input type="radio" bind:group={minutes} value={d} />{libelleDuree(d)}</label>
            {/each}
            {#if !DUREES.includes(minutes)}
              <label class="actif"><input type="radio" bind:group={minutes} value={minutes} />{libelleDuree(minutes)}</label>
            {/if}
          </div>
          {#if parSemaine >= minutes}
            <p class="aide">Soit environ {nombre(seancesParSemaine)} séance{seancesParSemaine >= 2 ? 's' : ''} par semaine.</p>
          {:else}
            <p class="alerte" role="status">Le temps par semaine doit tenir au moins une séance.</p>
          {/if}
        </div>
        <div class="bloc">
          <p class="question" id="q-debut">À partir de quand&#8239;?</p>
          <div class="pastilles" role="radiogroup" aria-labelledby="q-debut">
            <label class:actif={choixDebut === 'aujourdhui'}><input type="radio" bind:group={choixDebut} value="aujourdhui" />Aujourd'hui</label>
            <label class:actif={choixDebut === 'lundi'}><input type="radio" bind:group={choixDebut} value="lundi" />Lundi {formatJourMois(lundiProchain)}</label>
            <label class:actif={choixDebut === 'autre'}><input type="radio" bind:group={choixDebut} value="autre" />Une autre date</label>
            {#if choixDebut === 'autre'}
              <input type="date" class="date" bind:value={autreDebut} min={debutMin} aria-label="Date de début" />
            {/if}
          </div>
        </div>
      </section>
    {:else if etape === 3}
      <section class="principal etroit" aria-labelledby="titre-etape">
        <h1 id="titre-etape" tabindex="-1" bind:this={titre}>Ton niveau</h1>
        <p class="intro">
          Un positionnement d'une dizaine de minutes : deux questions de niveau concours sur chacune des premières étapes de ton chemin.
          Une étape où tu réponds juste aux deux est validée d'un coup, et ne revient qu'en révision. Une erreur ne compte pas contre toi.
          Tu pourras aussi le faire plus tard, depuis les réglages.
        </p>
        <div class="options" role="radiogroup" aria-labelledby="titre-etape">
          <label class="option" class:actif={diagnostic !== 'a-faire'}>
            <input type="radio" name="diagnostic" checked={diagnostic !== 'a-faire'} onchange={() => (diagnostic = r.diagnostic === 'fait' ? 'fait' : 'ignore')} />
            <span class="rond" aria-hidden="true"><span></span></span>
            <span><strong>Commencer directement</strong><br /><span class="discret">Le chemin part de sa première étape.</span></span>
          </label>
          <label class="option" class:actif={diagnostic === 'a-faire'}>
            <input type="radio" name="diagnostic" checked={diagnostic === 'a-faire'} onchange={() => (diagnostic = 'a-faire')} />
            <span class="rond" aria-hidden="true"><span></span></span>
            <span><strong>Me positionner</strong><br /><span class="discret">Une douzaine de questions, juste après cet écran.</span></span>
          </label>
        </div>
      </section>
    {:else}
      <section class="principal" aria-labelledby="titre-etape">
        <h1 id="titre-etape" tabindex="-1" bind:this={titre}>Ton chemin est prêt.</h1>
        {#if plan && profil && plan.phases.length}
          <p class="intro">
            {#if cheminChoisi && chemins.length > 1}<strong>{cheminChoisi.titre}</strong>{'\u00a0: '}{/if}<strong>{nbSeances} séances</strong> numérotées, en {plan.etapes.length}
            étape{plan.etapes.length > 1 ? 's' : ''}, puis les phases Mélanges et Sujets. À environ {nombre(seancesParSemaine)} séance{seancesParSemaine >= 2 ? 's' : ''} par semaine, tu
            le finis avant les écrits du {formatJourMois(profil.dateEcrits)}. Les dates ne sont que des repères.
          </p>
          <Frise phases={plan.phases} debut={dateDebut} dateEcrits={profil.dateEcrits} aujourdhui={dejaCommence ? app.aujourdhui : dateDebut} jalons={plan.phases.slice(1).map((p) => p.debut)} />
          <ol class="phases">
            {#each plan.phases as p (p.id)}
              {@const n = (plan.suite ?? []).filter((x) => x.phase === p.id).length}
              <li><strong>{p.titre}</strong><span class="discret">{n} séance{n > 1 ? 's' : ''} · repère : du {formatJourMois(p.debut)} au {formatJourMois(p.fin)}</span></li>
            {/each}
          </ol>
          {#if premiere}
            <div class="premiere">
              <p class="surtitre">{dejaCommence ? 'Prochaine séance' : 'Première séance'}{premiere.numero ? ` · n° ${premiere.numero}` : ''} · {libelleDuree(premiere.minutes)}</p>
              <p class="serif titre-seance">{premiere.titre}</p>
              <p class="discret">Disponible dès {premiere.jour <= app.aujourdhui ? "aujourd'hui" : formatLong(premiere.jour).toLowerCase()}</p>
            </div>
          {/if}
        {:else}
          <p class="intro">Avec ces réglages, aucune séance ne tient avant les écrits. Reviens à « Tes jours » pour ajouter du temps.</p>
        {/if}
      </section>
    {/if}

    <div class="navigation">
      {#if etape < ETAPES.length - 1}
        <Bouton onclick={() => aller(etape + 1)} disabled={!peutContinuer}>Continuer</Bouton>
      {:else}
        <Bouton onclick={commencer} disabled={!plan || nbSeances === 0}>Commencer</Bouton>
      {/if}
      {#if etape > 0}<Bouton variante="lien" onclick={() => aller(etape - 1)}>Retour</Bouton>{/if}
      <span class="discret petit">Modifiable à tout moment dans les réglages.</span>
    </div>
  </main>
</div>

<style>
  .ecran {
    min-height: 100vh;
    background: var(--papier);
    padding: 40px clamp(20px, 5vw, 72px);
    display: flex;
    flex-direction: column;
    gap: 28px;
  }
  .haut {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: center;
    gap: 12px;
  }
  .logo {
    font-size: 26px;
    font-weight: 600;
  }
  .logo span {
    color: var(--rouge);
  }
  .etapes {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    align-items: center;
    gap: 10px;
    flex-wrap: wrap;
    font-size: 14px;
  }
  .etape {
    display: flex;
    align-items: center;
    gap: 8px;
    color: var(--gris);
  }
  .etape.courante {
    font-weight: 700;
    color: var(--encre);
  }
  .etape.passee {
    color: var(--encre);
  }
  .liaison {
    width: 32px;
    border-top: 2px dotted var(--crayon);
  }
  .liaison.faite {
    border-top: 2px solid var(--encre);
  }
  .lien-etape {
    background: none;
    border: 0;
    padding: 0;
    min-height: var(--cible-min);
    text-decoration: underline;
    text-underline-offset: 3px;
    text-decoration-color: var(--crayon);
  }
  .fanion {
    color: var(--crayon);
    display: inline-flex;
  }
  .fanion.atteint {
    color: var(--rouge);
  }
  main {
    display: flex;
    flex-direction: column;
    gap: 24px;
  }
  .deux {
    display: flex;
    flex-wrap: wrap;
    gap: 40px;
    align-items: flex-start;
  }
  .principal {
    flex: 3 1 480px;
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 14px;
  }
  .principal.etroit {
    max-width: 720px;
    gap: 22px;
  }
  .cote {
    flex: 2 1 340px;
    min-width: 0;
  }
  h1 {
    font-size: 36px;
    line-height: 1.15;
    margin-bottom: 6px;
  }
  h1:focus {
    outline: none;
  }
  .intro {
    color: var(--encre-douce);
    max-width: 62ch;
    margin-top: -10px;
  }
  .intro strong {
    color: var(--encre);
  }
  .aide {
    font-size: var(--taille-petit);
    color: var(--gris);
  }
  .alerte {
    font-size: var(--taille-petit);
    color: var(--rouge);
  }
  .bloc {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  .question {
    font-family: var(--police-titre);
    font-size: 20px;
  }
  .pastilles {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    align-items: center;
  }
  .pastilles label {
    min-height: var(--cible-min);
    display: inline-flex;
    align-items: center;
    padding: 8px 16px;
    border: 1px solid var(--bordure-douce);
    border-radius: 999px;
    background: var(--carte);
    cursor: pointer;
  }
  .pastilles label.actif {
    background: var(--encre);
    border-color: var(--encre);
    color: var(--carte);
    font-weight: 600;
  }
  .pastilles label:has(input:focus-visible) {
    outline: 2px solid var(--rouge);
    outline-offset: 2px;
  }
  .pastilles input[type='radio'] {
    position: absolute;
    opacity: 0;
    pointer-events: none;
  }
  .date {
    min-height: var(--cible-min);
    padding: 8px 10px;
    border: 1px solid var(--bordure-douce);
    border-radius: var(--rayon-mini);
    background: var(--carte);
    font: inherit;
    color: inherit;
  }
  .options {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }
  .option {
    display: flex;
    gap: 16px;
    align-items: flex-start;
    background: var(--carte);
    border: 1px solid var(--ligne);
    border-radius: var(--rayon);
    padding: 18px 20px;
  }
  .option.actif {
    border: 2px solid var(--encre);
    padding: 17px 19px;
  }
  label.option {
    cursor: pointer;
  }
  .option input {
    position: absolute;
    opacity: 0;
    width: 1px;
    height: 1px;
  }
  .option:has(input:focus-visible) {
    outline: 2px solid var(--rouge);
    outline-offset: 2px;
  }
  .rond {
    flex: 0 0 22px;
    height: 22px;
    margin-top: 2px;
    border-radius: 50%;
    border: 2px solid var(--encre);
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .rond span {
    width: 10px;
    height: 10px;
    border-radius: 50%;
  }
  .actif .rond span {
    background: var(--rouge);
  }
  .phases {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-direction: column;
    border-top: 1px solid var(--ligne-interne);
    max-width: 720px;
  }
  .phases li {
    display: flex;
    flex-wrap: wrap;
    gap: 4px 14px;
    align-items: baseline;
    padding: 10px 0;
    border-bottom: 1px solid var(--ligne-interne);
  }
  .phases strong {
    min-width: 90px;
  }
  .premiere {
    align-self: flex-start;
    background: var(--carte);
    border: 1px solid var(--ligne);
    border-radius: var(--rayon);
    padding: 18px 22px;
    min-width: min(360px, 100%);
  }
  .titre-seance {
    font-size: 24px;
    margin: 4px 0 2px;
  }
  .navigation {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    align-items: center;
  }
</style>
