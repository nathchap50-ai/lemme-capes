<!-- Mise en route (premier lancement) : concours, temps disponible, date de début. -->
<script lang="ts">
  import { goto } from '$app/navigation';
  import { app } from '$lib/etat/app.svelte';
  import { formatJourMois } from '$lib/outils/dates';
  import type { JourSemaine, Reglages } from '$lib/types';
  import Bouton from '$lib/ui/Bouton.svelte';

  const profils = [...app.base.profils.values()].sort((a, b) => b.voie.localeCompare(a.voie));
  let concours = $state<Reglages['concours']>(app.reglages.concours);
  let cafep = $state(app.reglages.cafep);
  let jours = $state<JourSemaine[]>([...app.reglages.joursTravailles]);
  let minutes = $state(app.reglages.minutesParJour);
  const NOMS = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'];
  const DUREES = [20, 30, 45, 60, 90, 120];

  function basculer(j: JourSemaine) {
    jours = jours.includes(j) ? jours.filter((x) => x !== j) : [...jours, j].sort();
  }

  async function valider() {
    await app.majReglages({
      concours,
      cafep,
      joursTravailles: jours,
      minutesParJour: minutes,
      dateDebut: app.aujourdhui,
      miseEnRouteTerminee: true
    });
    goto('/', { replaceState: true });
  }
</script>

<svelte:head><title>Bienvenue · Lemme</title></svelte:head>

<main class="quadrille">
  <div class="feuille">
    <p class="logo serif">Lemme<span>.</span></p>
    <h1>On prépare ton chemin jusqu'au concours.</h1>
    <p class="discret intro">Trois questions, et tu sauras chaque jour quoi travailler. Tout reste modifiable dans les réglages.</p>

    <fieldset>
      <legend>Quel concours passes-tu ?</legend>
      <div class="choix">
        {#each profils as p (p.id)}
          <label class:actif={concours === p.id}>
            <input type="radio" name="concours" value={p.id} bind:group={concours} />
            <strong>{p.nomCourt}</strong>
            <span class="discret petit">{p.voie === 'bac5' ? 'Voie master' : 'Voie licence'} · écrits le {formatJourMois(p.dateEcrits)}</span>
          </label>
        {/each}
        <label class:actif={concours === 'indecis'}>
          <input type="radio" name="concours" value="indecis" bind:group={concours} />
          <strong>Je n'ai pas encore décidé</strong>
          <span class="discret petit">On commence par le socle commun.</span>
        </label>
      </div>
      <label class="case"><input type="checkbox" bind:checked={cafep} /> Je passe le CAFEP (enseignement privé) : mêmes épreuves.</label>
    </fieldset>

    <fieldset>
      <legend>Quels jours travailles-tu ?</legend>
      <div class="jours">
        {#each NOMS as n, i (i)}
          <button type="button" class:actif={jours.includes(i as JourSemaine)} aria-pressed={jours.includes(i as JourSemaine)} onclick={() => basculer(i as JourSemaine)}>{n}</button>
        {/each}
      </div>
    </fieldset>

    <fieldset>
      <legend>Combien de temps par séance ?</legend>
      <div class="jours">
        {#each DUREES as d (d)}
          <button type="button" class:actif={minutes === d} aria-pressed={minutes === d} onclick={() => (minutes = d)}>{d < 60 ? `${d} min` : `${d / 60} h`}</button>
        {/each}
      </div>
    </fieldset>

    <div class="fin">
      <Bouton onclick={valider} disabled={jours.length === 0}>Voir mon chemin</Bouton>
    </div>
  </div>
</main>

<style>
  main {
    min-height: 100vh;
    display: flex;
    justify-content: center;
    padding: 48px 20px;
  }
  .feuille {
    width: min(640px, 100%);
    background: var(--carte);
    border: 1px solid var(--ligne);
    border-radius: var(--rayon);
    padding: 36px 40px;
    display: flex;
    flex-direction: column;
    gap: 22px;
    align-self: flex-start;
  }
  .logo {
    font-size: 26px;
    font-weight: 600;
  }
  .logo span {
    color: var(--rouge);
  }
  h1 {
    font-size: 32px;
  }
  .intro {
    margin-top: -10px;
  }
  fieldset {
    border: 0;
    padding: 0;
    margin: 0;
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  legend {
    font-family: var(--police-titre);
    font-size: 20px;
    margin-bottom: 10px;
  }
  .choix {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .choix label {
    display: grid;
    grid-template-columns: auto 1fr;
    column-gap: 10px;
    align-items: baseline;
    padding: 12px 14px;
    border: 1px solid var(--ligne);
    border-radius: var(--rayon-petit);
    cursor: pointer;
  }
  .choix label.actif {
    border-color: var(--encre);
    background: var(--papier);
  }
  .choix input {
    grid-row: span 2;
    accent-color: var(--encre);
  }
  .case {
    display: flex;
    gap: 8px;
    align-items: center;
    font-size: 14px;
    color: var(--encre-douce);
  }
  .case input {
    accent-color: var(--encre);
  }
  .jours {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }
  .jours button {
    min-width: 64px;
    min-height: var(--cible-min);
    border: 1px solid var(--bordure-douce);
    background: var(--carte);
    border-radius: 999px;
    padding: 8px 14px;
  }
  .jours button.actif {
    background: var(--encre);
    border-color: var(--encre);
    color: var(--carte);
    font-weight: 600;
  }
  .fin {
    display: flex;
    justify-content: flex-end;
  }
</style>
