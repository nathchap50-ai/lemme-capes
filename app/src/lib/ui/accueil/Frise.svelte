<!--
  Le grand chemin jusqu'au concours : une ligne d'encre (fait) puis de crayon (à venir), le fanion aux écrits.
  `anime` : la ligne se trace jusqu'à « Tu es ici » (tracé vivant, première ouverture du jour).
-->
<script lang="ts">
  import type { Jour, Phase } from '$lib/types';
  import { ecartJours, formatJourMois, nomMois, versDate } from '$lib/outils/dates';

  let {
    phases,
    debut,
    dateEcrits,
    aujourdhui,
    jalons = [],
    anime = false
  }: { phases: Phase[]; debut: Jour; dateEcrits: Jour; aujourdhui: Jour; jalons?: Jour[]; anime?: boolean } = $props();

  const total = $derived(Math.max(1, ecartJours(debut, dateEcrits)));
  const pos = (j: Jour) => Math.min(100, Math.max(0, (ecartJours(debut, j) / total) * 100));
  const ici = $derived(pos(aujourdhui));
  const semaine = $derived(Math.floor(ecartJours(debut, aujourdhui) / 7) + 1);
  const legende = $derived(
    aujourdhui < debut ? `Départ le ${formatJourMois(debut)}` : aujourdhui >= dateEcrits ? 'Écrits' : `Tu es ici · semaine ${semaine}`
  );
  const largeurs = $derived(
    phases.map((p, i) => {
      const fin = i < phases.length - 1 ? phases[i + 1].debut : dateEcrits;
      return Math.max(8, ecartJours(p.debut, fin));
    })
  );
  function libellePhase(p: Phase, i: number): string {
    if (i === 0) return `jusqu'au ${formatJourMois(p.fin)}`;
    if (i === phases.length - 1) {
      const jour = versDate(dateEcrits).getUTCDate();
      return nomMois(p.debut) === nomMois(dateEcrits) ? `${nomMois(p.debut)} · écrits le ${jour}` : `${nomMois(p.debut)} · écrits le ${formatJourMois(dateEcrits)}`;
    }
    return nomMois(p.debut) === nomMois(p.fin) ? nomMois(p.debut) : `${nomMois(p.debut)} – ${nomMois(p.fin)}`;
  }
</script>

<section class="frise" class:anime aria-label="Le grand chemin jusqu'au concours : {legende.toLowerCase()}, écrits le {formatJourMois(dateEcrits)}">
  <div class="piste" aria-hidden="true">
    <div class="pointilles"></div>
    <div class="trace" style:width="{ici}%"></div>
    <span class="depart"></span>
    {#each jalons as j (j)}
      <span class="jalon" style:left="{pos(j)}%"></span>
    {/each}
    <span class="ici" style:left="{ici}%"></span>
    <svg class="drapeau" width="26" height="34" viewBox="0 0 26 34">
      <path d="M3 33V3h19l-5 6 5 6H3" fill="var(--rouge)" stroke="var(--rouge-fonce)" stroke-width="1.5" stroke-linejoin="round" />
    </svg>
    <span class="legende" style:left="{Math.min(Math.max(ici, 8), 88)}%">{legende}</span>
  </div>
  <div class="phases" style:grid-template-columns={largeurs.map((l) => `${l}fr`).join(' ')}>
    {#each phases as p, i (p.id)}
      <span class:fin={i === phases.length - 1 && i > 0}><strong>{p.titre}</strong> · {libellePhase(p, i)}</span>
    {/each}
  </div>
</section>

<style>
  .frise {
    background: var(--carte);
    border: 1px solid var(--ligne);
    border-radius: var(--rayon);
    padding: 16px 24px 14px;
  }
  .piste {
    position: relative;
    height: 56px;
    margin-right: 28px;
  }
  .pointilles {
    position: absolute;
    inset: 20px 0 auto 0;
    border-top: 2px dashed var(--crayon-clair);
  }
  .trace {
    position: absolute;
    left: 0;
    top: 19px;
    border-top: 4px solid var(--encre);
    border-radius: 2px;
    transform-origin: left;
  }
  .depart {
    position: absolute;
    left: 0;
    top: 13px;
    width: 16px;
    height: 16px;
    border-radius: 50%;
    background: var(--encre);
  }
  .jalon {
    position: absolute;
    top: 14px;
    width: 14px;
    height: 14px;
    transform: translateX(-50%);
    border-radius: 50%;
    background: var(--carte);
    border: 2px solid var(--crayon);
  }
  .ici {
    position: absolute;
    top: 7px;
    transform: translateX(-50%);
    width: 28px;
    height: 28px;
    border-radius: 50%;
    background: var(--carte);
    border: 3px solid var(--encre);
  }
  .ici::after {
    content: '';
    position: absolute;
    inset: 6px;
    border-radius: 50%;
    background: var(--rouge);
  }
  .drapeau {
    position: absolute;
    right: -28px;
    top: 0;
  }
  .legende {
    position: absolute;
    top: 38px;
    transform: translateX(-50%);
    font-size: 12px;
    font-weight: 700;
    white-space: nowrap;
  }
  .phases {
    display: grid;
    font-size: var(--taille-petit);
    color: var(--gris);
    margin-top: 2px;
    gap: 8px;
  }
  .phases strong {
    color: var(--encre);
  }
  .fin {
    text-align: right;
  }

  /* Tracé vivant (docs/08 § 8.4, animation 1) */
  .anime .trace {
    animation: trace-x var(--duree-trace) cubic-bezier(0.6, 0, 0.2, 1) both 0.2s;
  }
  .anime .ici {
    animation: apparait 0.5s ease-out both 1.5s;
  }
  .anime .legende {
    animation: apparait 0.5s ease-out both 1.7s;
  }
  @keyframes trace-x {
    from {
      transform: scaleX(0);
    }
  }
  @keyframes apparait {
    from {
      opacity: 0;
    }
  }
</style>
