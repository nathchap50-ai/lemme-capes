<!-- La liste des séances d'une étape ou d'une phase, avec le vocabulaire des points du chemin. -->
<script lang="ts">
  import type { PointChemin as Point } from '$lib/types';
  import { formatCourt } from '$lib/outils/dates';
  import PointChemin from '../PointChemin.svelte';

  let { seances }: { seances: Point[] } = $props();
  const ETATS = { faite: 'faite', aujourdhui: 'la prochaine', 'a-venir': 'à venir', manquee: 'à venir' } as const;
  /** « Séance 12 · faite le 9 déc. », « Séance 13 · la prochaine » ; sans numéro, la date. */
  const libelle = (s: Point) =>
    s.numero ? `Séance ${s.numero} · ${ETATS[s.statut]}${s.statut === 'faite' ? ` le ${formatCourt(s.jour).replace(/^\S+ /, '')}` : ''}` : `${formatCourt(s.jour)} · ${ETATS[s.statut]}`;
</script>

<ol class="seances">
  {#each seances as s, i (s.seanceId ?? i)}
    <li class:jour={s.statut === 'aujourdhui'}>
      <span class="point"><PointChemin statut={s.statut} forme={s.type === 'bilan' ? 'carre' : 'rond'} taille={s.statut === 'aujourdhui' ? 22 : 16} /></span>
      <span class="texte">
        <span class="titre">{s.type === 'revision' ? `Révision : ${s.titre}` : s.titre}</span>
        <span class="date">{libelle(s)}</span>
      </span>
    </li>
  {/each}
</ol>

<style>
  .seances {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-direction: column;
  }
  li {
    display: grid;
    grid-template-columns: 26px minmax(0, 1fr);
    gap: 10px;
    align-items: start;
    padding: 7px 0;
    border-top: 1px solid var(--ligne-interne);
  }
  li:first-child {
    border-top: 0;
  }
  .point {
    display: flex;
    justify-content: center;
    padding-top: 2px;
  }
  .texte {
    display: flex;
    flex-direction: column;
    min-width: 0;
  }
  .jour .titre {
    font-weight: 700;
  }
  .date {
    font-size: var(--taille-petit);
    color: var(--gris);
  }
  .jour .date {
    color: var(--rouge);
    font-weight: 600;
  }
</style>
