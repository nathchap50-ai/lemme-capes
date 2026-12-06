<!-- Choix du concours (bac+3, bac+5, indécis) et case CAFEP. Partagé par la mise en route et les réglages. -->
<script lang="ts">
  import type { ProfilEpreuves, Reglages } from '$lib/types';
  import { VOIES, type VoieChoisie } from './textes';

  let {
    profils,
    concours = $bindable(),
    cafep = $bindable(),
    nom = 'concours'
  }: { profils: ProfilEpreuves[]; concours: Reglages['concours']; cafep: boolean; nom?: string } = $props();

  const options = $derived([
    ...['bac3', 'bac5']
      .map((v) => profils.find((p) => p.voie === v))
      .filter((p): p is ProfilEpreuves => !!p)
      .map((p) => ({ valeur: p.id as Reglages['concours'], voie: p.voie as VoieChoisie })),
    { valeur: 'indecis' as const, voie: 'indecis' as VoieChoisie }
  ]);
</script>

<div class="choix" role="radiogroup" aria-label="Concours préparé">
  {#each options as o (o.valeur)}
    {@const v = VOIES[o.voie]}
    <label class="option" class:actif={concours === o.valeur}>
      <input type="radio" name={nom} value={o.valeur} bind:group={concours} />
      <span class="rond" aria-hidden="true"><span></span></span>
      <span class="texte">
        <span class="ligne"><strong>{v.titre}</strong>{#if v.precision}<span class="precision">{v.precision}</span>{/if}</span>
        <span class="description">{v.description}</span>
      </span>
    </label>
  {/each}
</div>
<label class="cafep">
  <input type="checkbox" bind:checked={cafep} />
  <span>Je m'inscris au CAFEP (enseignement privé sous contrat) <span class="discret">— mêmes épreuves, même préparation.</span></span>
</label>

<style>
  .choix {
    display: flex;
    flex-direction: column;
    gap: 14px;
  }
  .option {
    position: relative;
    display: flex;
    gap: 16px;
    align-items: flex-start;
    background: var(--carte);
    border: 1px solid var(--ligne);
    border-radius: var(--rayon);
    padding: 18px 20px;
    cursor: pointer;
    transition: border-color var(--duree-courte) var(--courbe);
  }
  .option:hover {
    border-color: var(--bordure-douce);
  }
  .option.actif {
    border: 2px solid var(--encre);
    padding: 17px 19px;
  }
  input[type='radio'] {
    position: absolute;
    opacity: 0;
    pointer-events: none;
  }
  .option:has(input:focus-visible) {
    outline: 2px solid var(--rouge);
    outline-offset: 2px;
  }
  .rond {
    flex: 0 0 22px;
    height: 22px;
    margin-top: 3px;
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
  .texte {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }
  .ligne {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    align-items: baseline;
  }
  strong {
    font-size: 18px;
  }
  .precision {
    font-size: 13px;
    color: var(--gris);
  }
  .description {
    color: var(--encre-douce);
  }
  .cafep {
    display: flex;
    gap: 12px;
    align-items: center;
    padding: 6px 4px;
    min-height: var(--cible-min);
    cursor: pointer;
  }
  .cafep input {
    width: 20px;
    height: 20px;
    accent-color: var(--encre);
    flex: 0 0 auto;
  }
</style>
