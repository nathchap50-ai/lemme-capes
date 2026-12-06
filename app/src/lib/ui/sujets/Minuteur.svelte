<!--
  Affichage d'un minuteur : grand temps restant en serif, et la durée dessinée comme un bout de chemin
  (trait d'encre pour le temps passé, pointillés crayon pour la suite, anneau à centre rouge pour « maintenant »).
  Les lecteurs d'écran ne reçoivent que les paliers (1 h, 30 min, 10 min, 5 min) et la fin, pas chaque seconde.
-->
<script lang="ts">
  import { dureeParlee, formatDuree, formatHorloge } from './chrono';
  import { palierFranchi } from './horloge.svelte';

  let {
    restant,
    total,
    enPause = false,
    legende,
    compact = false
  }: {
    /** secondes restantes */
    restant: number;
    /** durée totale, en secondes */
    total: number;
    enPause?: boolean;
    /** Texte sous le temps (« restantes sur 5 h »). */
    legende?: string;
    compact?: boolean;
  } = $props();

  const part = $derived(total > 0 ? Math.min(1, Math.max(0, 1 - restant / total)) : 0);
  const presqueFini = $derived(restant > 0 && restant <= 600);

  let annonce = $state('');
  let precedent: number | undefined;
  $effect(() => {
    const r = restant;
    if (precedent !== undefined) {
      if (precedent > 0 && r <= 0) annonce = 'Temps écoulé.';
      else {
        const p = palierFranchi(precedent, r);
        if (p) annonce = `Il reste ${dureeParlee(p)}.`;
      }
    }
    precedent = r;
  });
</script>

<div class="minuteur" class:compact class:pause={enPause} class:presque-fini={presqueFini}>
  <p class="temps serif" role="timer" aria-live="off" aria-label="Temps restant : {dureeParlee(restant)}{enPause ? ', en pause' : ''}">
    {formatHorloge(restant)}
  </p>
  <p class="legende">
    {#if enPause}<strong>En pause</strong>{' · '}{/if}{legende ?? `restantes sur ${formatDuree(total)}`}
  </p>
  <div class="trajet" aria-hidden="true">
    <span class="depart"></span>
    <span class="fait" style:flex-grow={part}></span>
    <span class="curseur"><span></span></span>
    <span class="reste" style:flex-grow={1 - part}></span>
    <span class="arrivee"></span>
  </div>
  <p class="visuellement-cache" aria-live="polite">{annonce}</p>
</div>

<style>
  .minuteur {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 2px;
    padding-bottom: 6px;
  }
  .temps {
    font-size: 84px;
    line-height: 1;
    font-weight: 500;
    font-variant-numeric: tabular-nums;
    letter-spacing: 0.01em;
    color: var(--encre);
  }
  .compact .temps {
    font-size: 54px;
  }
  .presque-fini .temps {
    color: var(--rouge);
  }
  .pause .temps {
    color: var(--gris);
  }
  .legende {
    color: var(--gris);
    font-size: 15px;
  }
  .trajet {
    align-self: stretch;
    display: flex;
    align-items: center;
    margin-top: 18px;
    height: 24px;
  }
  .fait,
  .reste {
    flex-basis: 0;
    min-width: 0;
  }
  .fait {
    height: 3px;
    background: var(--encre);
  }
  .reste {
    border-top: 2px dotted var(--crayon);
  }
  .depart {
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: var(--encre);
    flex: 0 0 auto;
  }
  .arrivee {
    width: 16px;
    height: 16px;
    border-radius: 3px;
    border: 2px solid var(--crayon);
    background: var(--carte);
    flex: 0 0 auto;
  }
  .curseur {
    flex: 0 0 auto;
    width: 24px;
    height: 24px;
    border-radius: 50%;
    border: 5px solid var(--encre);
    background: var(--carte);
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .curseur span {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--rouge);
  }
  .pause .curseur {
    border-color: var(--gris);
  }
</style>
