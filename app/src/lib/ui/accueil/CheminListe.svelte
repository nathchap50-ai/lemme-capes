<!--
  « Mon chemin » sans animation : la même information que la route sur la feuille, en liste.
  Affichée quand les animations sont réduites, ou à la demande (« Voir en liste »).
-->
<script lang="ts">
  import type { Jour, Plan, PointChemin as Point } from '$lib/types';
  import { formatJourMois } from '$lib/outils/dates';
  import PointChemin from '../PointChemin.svelte';
  import Icone from '../Icone.svelte';
  import SeancesJalon from './SeancesJalon.svelte';
  import type { Route } from './route';
  import { DESCRIPTIONS_PHASES, datesEcrits, seancesDePhase } from './textesJalon';

  let { plan, route, aujourdhui, dateEcrits, dateFinEcrits }: { plan: Plan; route: Route; aujourdhui: Jour; dateEcrits: Jour; dateFinEcrits: Jour } = $props();

  const statutDe = (id: string) => route.jalons.find((j) => j.id === id)?.statut ?? 'a-venir';
  const point = (s: 'faite' | 'courante' | 'a-venir') => (s === 'courante' ? 'aujourdhui' : s);
  function pointsDePhase(debut: Jour, fin: Jour): Point[] {
    return seancesDePhase(plan, { id: 'croiser', titre: '', debut, fin }).map((s) => ({
      jour: s.jour,
      titre: s.titre,
      type: 'revision',
      statut: s.statut === 'faite' ? 'faite' : s.jour === aujourdhui ? 'aujourdhui' : s.jour < aujourdhui ? 'manquee' : 'a-venir',
      seanceId: s.id
    }));
  }
</script>

<ol class="chemin" aria-label="Le chemin jusqu'aux écrits, en liste">
  {#each plan.phases as p (p.id)}
    {@const statutPhase = p.id === 'decouvrir' ? (p.fin < aujourdhui ? 'faite' : p.debut <= aujourdhui ? 'courante' : 'a-venir') : statutDe(`phase-${p.id}`)}
    <li class="phase">
      <div class="entete-phase">
        <PointChemin statut={point(statutPhase)} forme="carre" />
        <div>
          <h2>{p.titre}</h2>
          <p class="discret">Du {formatJourMois(p.debut)} au {formatJourMois(p.fin)}. {DESCRIPTIONS_PHASES[p.id]}</p>
        </div>
      </div>
      {#if p.id === 'decouvrir'}
        <ol class="etapes">
          {#each plan.etapes as e (e.id)}
            {@const st = statutDe(`etape-${e.id}`)}
            {@const faites = e.seances.filter((s) => s.statut === 'faite').length}
            <li class="etape" class:courante={st === 'courante'}>
              <PointChemin statut={point(st)} />
              <div class="corps">
                <h3>Étape {e.numero} · {e.titre}</h3>
                <p class="discret petit">
                  Du {formatJourMois(e.debut)} au {formatJourMois(e.fin)} · {faites} séance{faites > 1 ? 's' : ''} faite{faites > 1 ? 's' : ''} sur {e.seances.length}
                  {#if st === 'courante'}<strong class="ici"> · tu es ici</strong>{/if}
                </p>
                <details open={st === 'courante'}>
                  <summary>Les séances de l'étape</summary>
                  <SeancesJalon seances={e.seances} />
                </details>
              </div>
            </li>
          {/each}
        </ol>
      {:else}
        {@const pts = pointsDePhase(p.debut, p.fin)}
        {#if pts.length}
          <details class="details-phase" open={statutPhase === 'courante'}>
            <summary>Les {pts.length} séances de la phase</summary>
            <SeancesJalon seances={pts} />
          </details>
        {/if}
      {/if}
    </li>
  {/each}
  <li class="phase ecrits">
    <div class="entete-phase">
      <span class="fanion"><Icone nom="drapeau" taille={22} /></span>
      <div>
        <h2>Écrits</h2>
        <p class="discret">{datesEcrits(dateEcrits, dateFinEcrits)}</p>
      </div>
    </div>
  </li>
</ol>

<style>
  .chemin {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: 16px;
  }
  .phase {
    background: var(--carte);
    border: 1px solid var(--ligne);
    border-radius: var(--rayon);
    padding: 20px 24px;
  }
  .entete-phase {
    display: grid;
    grid-template-columns: 32px minmax(0, 1fr);
    gap: 14px;
    align-items: start;
  }
  .entete-phase :global(.point) {
    margin-top: 6px;
  }
  h2 {
    font-size: 24px;
  }
  .etapes {
    list-style: none;
    margin: 14px 0 0;
    padding: 0 0 0 46px;
    display: flex;
    flex-direction: column;
  }
  .etape {
    display: grid;
    grid-template-columns: 24px minmax(0, 1fr);
    gap: 12px;
    padding: 12px 0;
    border-top: 1px solid var(--ligne-interne);
    align-items: start;
  }
  .corps {
    min-width: 0;
  }
  h3 {
    font-size: 19px;
  }
  .ici {
    color: var(--rouge);
  }
  details {
    margin-top: 6px;
  }
  summary {
    cursor: pointer;
    min-height: var(--cible-min);
    display: flex;
    align-items: center;
    font-size: var(--taille-petit);
    font-weight: 600;
    text-decoration: underline;
    text-underline-offset: 3px;
    text-decoration-color: var(--crayon);
  }
  .details-phase {
    margin: 8px 0 0 46px;
  }
  .fanion {
    color: var(--rouge);
    display: flex;
    justify-content: center;
    padding-top: 4px;
  }
</style>
