<!-- Le détail d'un jalon de la route : les séances d'une étape, ou le programme d'une phase. -->
<script lang="ts">
  import type { Jour, Plan, PointChemin as Point } from '$lib/types';
  import { LIBELLES_DOMAINES } from '$lib/types';
  import { formatJourMois } from '$lib/outils/dates';
  import Icone from '../Icone.svelte';
  import SeancesJalon from './SeancesJalon.svelte';
  import type { Jalon } from './route';
  import { DESCRIPTIONS_PHASES, seancesDePhase } from './textesJalon';

  let { jalon, plan, aujourdhui, onfermer }: { jalon: Jalon; plan: Plan; aujourdhui: Jour; onfermer: () => void } = $props();

  let fermer = $state<HTMLButtonElement>();
  $effect(() => {
    void jalon.id;
    fermer?.focus();
  });

  const points = $derived.by((): Point[] => {
    if (jalon.etape) return jalon.etape.seances;
    if (!jalon.phase) return [];
    return seancesDePhase(plan, jalon.phase).map((s) => ({
      jour: s.jour,
      titre: s.titre,
      type: 'revision',
      statut: s.statut === 'faite' ? 'faite' : s.jour === aujourdhui ? 'aujourdhui' : s.jour < aujourdhui ? 'manquee' : 'a-venir',
      seanceId: s.id
    }));
  });
  const faites = $derived(points.filter((p) => p.statut === 'faite').length);
  const debut = $derived(jalon.etape?.debut ?? jalon.phase?.debut);
  const fin = $derived(jalon.etape?.fin ?? jalon.phase?.fin);
</script>

<!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
<aside class="detail" aria-labelledby="titre-detail" onkeydown={(e) => e.key === 'Escape' && onfermer()}>
  <div class="tete">
    <div>
      <p class="surtitre">
        {#if jalon.etape}Étape {jalon.etape.numero} · {LIBELLES_DOMAINES[jalon.etape.domaine]}{:else}Phase{/if}
      </p>
      <h2 id="titre-detail">{jalon.etape?.titre ?? jalon.phase?.titre}</h2>
    </div>
    <button type="button" class="fermer" bind:this={fermer} onclick={onfermer} aria-label="Fermer le détail"><Icone nom="croix" taille={18} /></button>
  </div>
  {#if debut && fin}
    <p class="discret">Du {formatJourMois(debut)} au {formatJourMois(fin)} · {faites} séance{faites > 1 ? 's' : ''} faite{faites > 1 ? 's' : ''} sur {points.length}</p>
  {/if}
  {#if jalon.phase}<p class="description">{DESCRIPTIONS_PHASES[jalon.phase.id]}</p>{/if}
  {#if points.length}
    <div class="liste"><SeancesJalon seances={points} /></div>
  {/if}
</aside>

<style>
  .detail {
    position: absolute;
    top: 16px;
    right: 16px;
    bottom: 84px;
    width: min(340px, calc(100% - 32px));
    background: var(--carte);
    border: 1px solid var(--ligne);
    border-radius: var(--rayon-moyen);
    box-shadow: 0 12px 30px var(--ombre-feuille);
    padding: 18px 18px 12px;
    display: flex;
    flex-direction: column;
    gap: 8px;
    animation: entre var(--duree) var(--courbe) both;
    z-index: 2;
  }
  .tete {
    display: flex;
    justify-content: space-between;
    gap: 8px;
    align-items: flex-start;
  }
  h2 {
    font-size: 24px;
    margin-top: 2px;
  }
  .fermer {
    width: var(--cible-min);
    height: var(--cible-min);
    flex: 0 0 auto;
    margin: -8px -8px 0 0;
    border: 0;
    border-radius: var(--rayon-mini);
    background: transparent;
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }
  .fermer:hover {
    background: var(--papier);
  }
  .discret {
    font-size: var(--taille-petit);
  }
  .description {
    font-size: 14px;
    color: var(--encre-douce);
  }
  .liste {
    overflow-y: auto;
    margin: 4px -6px 0;
    padding: 0 6px;
    min-height: 0;
  }
  @keyframes entre {
    from {
      opacity: 0;
      transform: translateX(12px);
    }
  }
</style>
