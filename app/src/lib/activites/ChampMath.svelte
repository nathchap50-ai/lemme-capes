<!--
  Saisie d'une expression mathématique : un champ texte, une palette de modèles insérés au curseur
  (fraction, puissance, racine…) et l'aperçu mis en forme. On peut taper « 3x^2 », « sqrt(2) » ou du LaTeX.
  Conçu pour être remplacé plus tard par un clavier mathématique complet (MathLive) sans changer son interface.
-->
<script lang="ts">
  import katex from 'katex';

  let {
    valeur = $bindable(''),
    etiquette,
    id,
    desactive = false,
    onvalider
  }: { valeur?: string; etiquette: string; id: string; desactive?: boolean; onvalider?: () => void } = $props();

  let champ = $state<HTMLInputElement>();

  /** Modèles : texte inséré, et position du curseur après insertion (depuis le début du modèle). */
  const MODELES: { libelle: string; aria: string; texte: string; curseur: number }[] = [
    { libelle: '\\frac{a}{b}', aria: 'Fraction', texte: '\\frac{}{}', curseur: 6 },
    { libelle: 'x^{n}', aria: 'Puissance', texte: '^{}', curseur: 2 },
    { libelle: '\\sqrt{x}', aria: 'Racine carrée', texte: '\\sqrt{}', curseur: 6 },
    { libelle: 'e^{x}', aria: 'Exponentielle', texte: 'e^{}', curseur: 3 },
    { libelle: '\\ln', aria: 'Logarithme népérien', texte: '\\ln()', curseur: 4 },
    { libelle: '\\pi', aria: 'Pi', texte: '\\pi', curseur: 3 },
    { libelle: '\\infty', aria: 'Infini', texte: '\\infty', curseur: 6 },
    { libelle: '\\times', aria: 'Multiplié par', texte: '\\times ', curseur: 7 },
    { libelle: '(\\;)', aria: 'Parenthèses', texte: '()', curseur: 1 }
  ];

  const rendre = (tex: string, display = false) => katex.renderToString(tex, { throwOnError: false, displayMode: display, strict: 'ignore' });
  const apercu = $derived(valeur.trim() ? rendre(valeur, true) : '');

  function inserer(m: (typeof MODELES)[number]) {
    const el = champ;
    if (!el) return;
    const debut = el.selectionStart ?? valeur.length;
    const fin = el.selectionEnd ?? valeur.length;
    valeur = valeur.slice(0, debut) + m.texte + valeur.slice(fin);
    const pos = debut + m.curseur;
    requestAnimationFrame(() => {
      el.focus();
      el.setSelectionRange(pos, pos);
    });
  }
</script>

<div class="champ-math">
  <label for={id}>{etiquette}</label>
  <input
    {id}
    bind:this={champ}
    bind:value={valeur}
    type="text"
    inputmode="text"
    autocomplete="off"
    autocapitalize="off"
    spellcheck="false"
    disabled={desactive}
    placeholder="Par exemple : 3x^2 - 1"
    onkeydown={(e) => {
      if (e.key === 'Enter' && onvalider) {
        e.preventDefault();
        onvalider();
      }
    }}
  />
  {#if !desactive}
    <div class="palette" role="group" aria-label="Insérer un symbole">
      {#each MODELES as m (m.aria)}
        <button type="button" class="touche" aria-label={m.aria} title={m.aria} onclick={() => inserer(m)}>
          {@html rendre(m.libelle)}
        </button>
      {/each}
    </div>
  {/if}
  <div class="apercu" aria-live="polite">
    {#if apercu}
      <span class="surtitre">Aperçu</span>
      <div class="formule">{@html apercu}</div>
    {/if}
  </div>
</div>

<style>
  .champ-math {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  label {
    font-weight: 600;
  }
  input {
    font-family: ui-monospace, 'SF Mono', Menlo, monospace;
    font-size: 16px;
    color: var(--encre);
    background: var(--feuille);
    border: 1px solid var(--bordure-douce);
    border-radius: var(--rayon-mini);
    min-height: var(--cible-min);
    padding: 10px 12px;
  }
  input:focus-visible {
    outline: 2px solid var(--rouge);
    outline-offset: 1px;
  }
  input:disabled {
    background: var(--papier);
  }
  .palette {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }
  .touche {
    min-width: var(--cible-min);
    min-height: var(--cible-min);
    padding: 4px 10px;
    border: 1px solid var(--bordure-douce);
    border-radius: var(--rayon-mini);
    background: var(--carte);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    transition: border-color var(--duree-courte) var(--courbe);
  }
  .touche:hover {
    border-color: var(--encre);
    background: var(--papier);
  }
  .apercu {
    min-height: 0;
  }
  .formule {
    padding: 4px 12px;
    border-left: 2px solid var(--ligne-cahier);
  }
  .formule :global(.katex-display) {
    margin: 4px 0;
    text-align: left;
  }
  .formule :global(.katex-display > .katex) {
    text-align: left;
  }
</style>
