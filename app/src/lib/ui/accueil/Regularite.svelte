<!-- « Ma régularité » : une case par jour, remplie à chaque séance ; jours libres hachurés. -->
<script lang="ts">
  import type { CaseRegularite } from '$lib/types';
  import { formatLong } from '$lib/outils/dates';

  let { cases, aujourdhui, anime = false }: { cases: CaseRegularite[]; aujourdhui?: string; anime?: boolean } = $props();

  const semaines = $derived(Array.from({ length: Math.ceil(cases.length / 7) }, (_, i) => cases.slice(i * 7, i * 7 + 7)));
  /** Semaines « tenues » d'affilée : aucune case manquée, en remontant depuis la semaine dernière. */
  const tenues = $derived.by(() => {
    let n = 0;
    for (let i = semaines.length - 2; i >= 0; i--) {
      const s = semaines[i];
      if (s.some((c) => c.etat === 'manquee') || !s.some((c) => c.etat === 'faite')) break;
      n++;
    }
    return n;
  });
  const resume = $derived.by(() => {
    const faites = cases.filter((c) => c.etat === 'faite').length;
    return `Grille des ${semaines.length} dernières semaines : ${faites} séance${faites > 1 ? 's' : ''} faite${faites > 1 ? 's' : ''}.`;
  });
  const LIBELLES = { faite: 'séance faite', libre: 'travail libre', manquee: 'pas de séance', repos: 'jour libre', 'a-venir': 'à venir', aujourdhui: "aujourd'hui" };
</script>

<section class="regularite" aria-labelledby="titre-regularite">
  <div class="texte">
    <h2 id="titre-regularite">Ma régularité</h2>
    <p class="discret">
      {#if tenues > 0}<strong>{tenues} semaine{tenues > 1 ? 's' : ''} tenue{tenues > 1 ? 's' : ''}</strong> d'affilée.{/if}
      Une case se remplit à chaque séance ; les jours libres restent hachurés et ne comptent pas contre toi.
    </p>
  </div>
  <div class="grille" role="img" aria-label={resume}>
    <span></span>
    {#each ['L', 'M', 'M', 'J', 'V', 'S', 'D'] as j, i (i)}<span class="jour">{j}</span>{/each}
    {#each semaines as s, i (i)}
      <span class="num" class:courante={i === semaines.length - 1}>S{i + 1}</span>
      {#each s as c (c.jour)}
        <span class="case {c.etat}" class:du-jour={c.jour === aujourdhui} class:respire={anime && c.jour === aujourdhui} title="{formatLong(c.jour)} : {LIBELLES[c.etat]}"></span>
      {/each}
    {/each}
  </div>
</section>

<style>
  .regularite {
    background: var(--carte);
    border: 1px solid var(--ligne);
    border-radius: var(--rayon);
    padding: 18px 22px;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 14px 28px;
  }
  .texte {
    flex: 1 1 200px;
  }
  h2 {
    font-size: 19px;
    margin-bottom: 4px;
  }
  .texte p {
    font-size: 14px;
  }
  .texte strong {
    color: var(--encre);
  }
  .grille {
    display: grid;
    grid-template-columns: 28px repeat(7, 18px);
    gap: 4px;
    font-size: 11px;
    color: var(--gris);
    align-items: center;
  }
  .jour {
    text-align: center;
  }
  .courante {
    font-weight: 700;
    color: var(--encre);
  }
  .case {
    height: 18px;
    border: 1px solid var(--ligne);
  }
  .faite {
    background: var(--encre);
    border-color: var(--encre);
  }
  .libre {
    background: var(--encre-douce);
    border-color: var(--encre-douce);
    opacity: 0.55;
  }
  .repos {
    border: 0;
    background: repeating-linear-gradient(45deg, var(--ligne) 0 2px, var(--carte) 2px 5px);
  }
  .aujourdhui,
  .du-jour {
    border: 2px solid var(--rouge);
  }
  .faite.du-jour {
    box-shadow: 0 0 0 2px var(--carte), 0 0 0 3px var(--rouge);
    border-color: var(--encre);
  }
  .respire {
    animation: respire 2.6s ease-in-out 3 3s;
  }
  @keyframes respire {
    0%,
    100% {
      box-shadow: 0 0 0 0 var(--halo-rouge);
    }
    60% {
      box-shadow: 0 0 0 8px var(--halo-rouge-nul);
    }
  }
</style>
