<!--
  Pauses : jours fériés et dates bloquées (vacances, rendez-vous). Partagé par la mise en route et les réglages.
-->
<script lang="ts">
  import type { Jour } from '$lib/types';
  import { formatJourMois } from '$lib/outils/dates';
  import Bouton from '../../Bouton.svelte';
  import Icone from '../../Icone.svelte';
  import { ajouterPlage, regrouper, retirerPlage, type Plage } from './dates';

  let {
    exclureFeries = $bindable(),
    datesBloquees = $bindable(),
    aujourdhui
  }: { exclureFeries: boolean; datesBloquees: Jour[]; aujourdhui: Jour } = $props();

  let du = $state('');
  let au = $state('');
  const plages = $derived(regrouper(datesBloquees.filter((j) => j >= aujourdhui)));

  function ajouter() {
    if (!du) return;
    datesBloquees = ajouterPlage(datesBloquees, du, au || du);
    du = '';
    au = '';
  }
  function retirer(p: Plage) {
    datesBloquees = retirerPlage(datesBloquees, p);
  }
  const libelle = (p: Plage) => (p.debut === p.fin ? `Le ${formatJourMois(p.debut)}` : `Du ${formatJourMois(p.debut)} au ${formatJourMois(p.fin)}`);
</script>

<label class="case">
  <input type="checkbox" bind:checked={exclureFeries} />
  <span>Pas de séance les jours fériés <span class="discret">(calendrier français)</span></span>
</label>

<div class="bloc">
  <p class="question">Des jours où tu ne travailleras pas ?</p>
  <p class="aide">Vacances, déplacements, rendez-vous : ces jours-là, aucune séance n'est prévue.</p>
  <div class="saisie">
    <label>
      <span>Du</span>
      <input type="date" bind:value={du} min={aujourdhui} />
    </label>
    <label>
      <span>Au <span class="discret">(facultatif)</span></span>
      <input type="date" bind:value={au} min={du || aujourdhui} />
    </label>
    <Bouton variante="secondaire" icone="plus" onclick={ajouter} disabled={!du}>Ajouter</Bouton>
  </div>
  {#if plages.length}
    <ul class="plages">
      {#each plages as p (p.debut)}
        <li>
          <span>{libelle(p)}</span>
          <button type="button" class="retirer" onclick={() => retirer(p)} aria-label="Retirer : {libelle(p).toLowerCase()}"><Icone nom="croix" taille={16} /></button>
        </li>
      {/each}
    </ul>
  {:else}
    <p class="discret petit">Aucune date bloquée pour l'instant.</p>
  {/if}
</div>

<style>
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
    flex: 0 0 auto;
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
  .aide {
    font-size: var(--taille-petit);
    color: var(--gris);
  }
  .saisie {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    align-items: flex-end;
  }
  .saisie label {
    display: flex;
    flex-direction: column;
    gap: 4px;
    font-size: var(--taille-petit);
    font-weight: 600;
  }
  input[type='date'] {
    min-height: var(--cible-min);
    padding: 8px 10px;
    border: 1px solid var(--bordure-douce);
    border-radius: var(--rayon-mini);
    background: var(--carte);
    font: inherit;
    color: inherit;
  }
  .plages {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-direction: column;
    border-top: 1px solid var(--ligne-interne);
  }
  .plages li {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 8px;
    padding: 2px 0 2px 2px;
    border-bottom: 1px solid var(--ligne-interne);
  }
  .retirer {
    width: var(--cible-min);
    height: var(--cible-min);
    border: 0;
    background: transparent;
    border-radius: var(--rayon-mini);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    color: var(--gris);
  }
  .retirer:hover {
    background: var(--papier);
    color: var(--rouge);
  }
</style>
