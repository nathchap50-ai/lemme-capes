<!-- « Ce qui change dans ta préparation » : à côté du choix du concours (maquette CheminConcours). -->
<script lang="ts">
  import type { ProfilEpreuves, Reglages } from '$lib/types';
  import { formatJourMois } from '$lib/outils/dates';
  import { DIFFERENCES, type VoieChoisie } from './textes';

  let { concours, profils }: { concours: Reglages['concours']; profils: ProfilEpreuves[] } = $props();

  const profil = $derived(profils.find((p) => p.id === concours));
  const voie = $derived<VoieChoisie>(profil ? (profil.voie === 'bac3' ? 'bac3' : 'bac5') : 'indecis');
  const d = $derived(DIFFERENCES[voie]);
  const reference = $derived(profil ?? profils[0]);
</script>

<aside class="apercu" aria-labelledby="titre-apercu">
  <h2 id="titre-apercu">Ce qui change dans ta préparation</h2>
  <p class="intro">{d.intro}</p>
  <dl>
    <dt>Écrits</dt>
    <dd>{d.ecrits}</dd>
    <dt>Oral 1</dt>
    <dd>{d.oral1}</dd>
    <dt>Oral 2</dt>
    <dd>{d.oral2}</dd>
    <dt>Commun</dt>
    <dd>Les notions, les fiches, les flashcards, le carnet d'erreurs.</dd>
  </dl>
  {#if reference}
    <p class="note">
      Les écrits des deux voies tombent les {formatJourMois(reference.dateEcrits).split(' ')[0]} et {formatJourMois(reference.dateFinEcrits)}
      {reference.session} : on ne compose qu'à l'une des deux.
    </p>
  {/if}
</aside>

<style>
  .apercu {
    background: var(--carte);
    border: 1px solid var(--ligne);
    border-radius: var(--rayon);
    padding: 24px;
  }
  h2 {
    font-size: 22px;
    margin-bottom: 4px;
  }
  .intro {
    color: var(--gris);
    font-size: 14px;
    margin-bottom: 14px;
  }
  dl {
    margin: 0;
    display: grid;
    grid-template-columns: 110px minmax(0, 1fr);
    font-size: 14px;
    border-bottom: 1px solid var(--ligne-interne);
  }
  dt,
  dd {
    margin: 0;
    padding: 10px 0;
    border-top: 1px solid var(--ligne-interne);
  }
  dt {
    font-weight: 600;
  }
  .note {
    margin-top: 16px;
    font-size: 13px;
    color: var(--gris);
  }
</style>
