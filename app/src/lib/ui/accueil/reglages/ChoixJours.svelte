<!--
  Jours de travail et temps par séance, avec un temps différent le week-end si on le souhaite.
  Partagé par la mise en route (« Tes jours ») et les réglages.
-->
<script lang="ts">
  import type { JourSemaine } from '$lib/types';
  import { libelleDuree } from './textes';

  let {
    jours = $bindable(),
    minutes = $bindable(),
    minutesWeekend = $bindable()
  }: { jours: JourSemaine[]; minutes: number; minutesWeekend: number | null } = $props();

  const NOMS = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi', 'Dimanche'];
  const COURTS = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'];
  const DUREES = [15, 30, 45, 60];

  const weekendTravaille = $derived(jours.some((j) => j >= 5));
  let surMesure = $state(!DUREES.includes(minutes));
  let surMesureWeekend = $state(minutesWeekend != null && !DUREES.includes(minutesWeekend));

  function basculer(j: JourSemaine) {
    jours = jours.includes(j) ? jours.filter((x) => x !== j) : ([...jours, j].sort() as JourSemaine[]);
    if (!jours.some((x) => x >= 5)) minutesWeekend = null;
  }
  const borner = (m: number) => Math.min(240, Math.max(10, Math.round(m / 5) * 5 || 10));
</script>

<div class="bloc">
  <p class="question" id="q-jours">Quels jours veux-tu travailler ?</p>
  <div class="jours" role="group" aria-labelledby="q-jours">
    {#each COURTS as n, i (i)}
      {@const j = i as JourSemaine}
      <button type="button" class:actif={jours.includes(j)} aria-pressed={jours.includes(j)} aria-label={NOMS[i]} onclick={() => basculer(j)}>{n}</button>
    {/each}
  </div>
  {#if jours.length === 0}<p class="alerte" role="status">Choisis au moins un jour.</p>{/if}
</div>

<div class="bloc">
  <p class="question" id="q-minutes">Combien de temps par séance{weekendTravaille ? ' en semaine' : ''} ?</p>
  <div class="jours" role="group" aria-labelledby="q-minutes">
    {#each DUREES as d (d)}
      <button type="button" class:actif={!surMesure && minutes === d} aria-pressed={!surMesure && minutes === d} onclick={() => ((minutes = d), (surMesure = false))}>{libelleDuree(d)}</button>
    {/each}
    <button type="button" class:actif={surMesure} aria-pressed={surMesure} onclick={() => (surMesure = true)}>Sur mesure</button>
    {#if surMesure}
      <label class="mesure">
        <input type="number" min="10" max="240" step="5" value={minutes} onchange={(e) => (minutes = borner(Number(e.currentTarget.value)))} />
        min
      </label>
    {/if}
  </div>
  <p class="aide">Une séance courte et régulière vaut mieux qu'une longue de temps en temps.</p>
</div>

{#if weekendTravaille}
  <div class="bloc">
    <label class="case">
      <input
        type="checkbox"
        checked={minutesWeekend != null}
        onchange={(e) => (minutesWeekend = e.currentTarget.checked ? (minutes >= 60 ? minutes : 60) : null)}
      />
      Un temps différent le week-end
    </label>
    {#if minutesWeekend != null}
      <div class="jours" role="group" aria-label="Temps par séance le week-end">
        {#each DUREES as d (d)}
          <button type="button" class:actif={!surMesureWeekend && minutesWeekend === d} aria-pressed={!surMesureWeekend && minutesWeekend === d} onclick={() => ((minutesWeekend = d), (surMesureWeekend = false))}>{libelleDuree(d)}</button>
        {/each}
        <button type="button" class:actif={surMesureWeekend} aria-pressed={surMesureWeekend} onclick={() => (surMesureWeekend = true)}>Sur mesure</button>
        {#if surMesureWeekend}
          <label class="mesure">
            <input type="number" min="10" max="240" step="5" value={minutesWeekend} onchange={(e) => (minutesWeekend = borner(Number(e.currentTarget.value)))} />
            min
          </label>
        {/if}
      </div>
    {/if}
  </div>
{/if}

<style>
  .bloc {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  .question {
    font-family: var(--police-titre);
    font-size: 20px;
  }
  .jours {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    align-items: center;
  }
  .jours button {
    min-width: 64px;
    min-height: var(--cible-min);
    border: 1px solid var(--bordure-douce);
    background: var(--carte);
    border-radius: 999px;
    padding: 8px 14px;
    transition:
      background var(--duree-courte) var(--courbe),
      border-color var(--duree-courte) var(--courbe);
  }
  .jours button:hover {
    border-color: var(--encre);
  }
  .jours button.actif {
    background: var(--encre);
    border-color: var(--encre);
    color: var(--carte);
    font-weight: 600;
  }
  .mesure {
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }
  .mesure input {
    width: 80px;
    min-height: var(--cible-min);
    padding: 8px 10px;
    border: 1px solid var(--bordure-douce);
    border-radius: var(--rayon-mini);
    background: var(--carte);
    font: inherit;
    color: inherit;
  }
  .aide {
    font-size: var(--taille-petit);
    color: var(--gris);
  }
  .alerte {
    font-size: var(--taille-petit);
    color: var(--rouge);
    font-weight: 600;
  }
  .case {
    display: flex;
    gap: 12px;
    align-items: center;
    min-height: var(--cible-min);
    cursor: pointer;
  }
  .case input {
    width: 20px;
    height: 20px;
    accent-color: var(--encre);
  }
</style>
