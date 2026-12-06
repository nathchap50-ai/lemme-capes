<!--
  Clavier mathématique de Lemme, repris de MathPalette (même auteur).
  Un champ où l'on tape naturellement (`<=` donne ≤, `pi` donne π, `sqrt(2)`…), l'aperçu mis en forme,
  et un panneau « Clavier » : recherche en français, onglets par catégorie, grille de symboles,
  modèles à compléter (fraction, intégrale, limite…) avec aperçu en direct. Tout se fait au clavier :
  flèches dans la grille, Entrée pour insérer, Échap pour revenir en arrière.
  La valeur liée est la saisie du candidat ; `versLatex` (naturel.ts) en donne le LaTeX.
-->
<script lang="ts" module>
  import { CATALOG, ESSENTIAL_IDS, FREQUENT_IDS, entriesByCategory, getCatalogEntry } from './catalogue';
  import { buildSearchIndex, searchCatalog } from './recherche';
  import { versLatex } from './naturel';
  import type { CatalogEntry, CategoryId } from './types';

  const INDEX = buildSearchIndex(CATALOG);

  type Onglet = { id: CategoryId | 'essentiels'; libelle: string };
  /** Ordre pensé pour le CAPES : l'analyse et l'algèbre d'abord. */
  const ONGLETS: Onglet[] = [
    { id: 'essentiels', libelle: 'Essentiels' },
    { id: 'analysis', libelle: 'Analyse' },
    { id: 'algebra', libelle: 'Algèbre' },
    { id: 'sets', libelle: 'Ensembles' },
    { id: 'logic', libelle: 'Logique' },
    { id: 'greek', libelle: 'Grecques' },
    { id: 'geometry', libelle: 'Géométrie' },
    { id: 'other', libelle: 'Autres' }
  ];

  function entreesOnglet(id: Onglet['id']): CatalogEntry[] {
    if (id === 'essentiels') return [...ESSENTIAL_IDS, ...FREQUENT_IDS].map((x) => getCatalogEntry(x)).filter((e) => !!e);
    return entriesByCategory(id);
  }
</script>

<script lang="ts">
  import { tick } from 'svelte';
  import { renderLatex } from './katex';
  import { buildTemplate, defaultValues, type TemplateValues } from './modeles';

  let {
    valeur = $bindable(''),
    etiquette,
    id,
    desactive = false,
    placeholder = 'Par exemple : 3x^2 - 1 ou sqrt(2)',
    clavierOuvert = false,
    onvalider
  }: {
    valeur?: string;
    etiquette: string;
    id: string;
    desactive?: boolean;
    placeholder?: string;
    /** Panneau « Clavier » ouvert d'emblée (insertion d'une formule dans une rédaction). */
    clavierOuvert?: boolean;
    onvalider?: () => void;
  } = $props();

  // svelte-ignore state_referenced_locally
  let ouvert = $state(clavierOuvert);
  let recherche = $state('');
  let onglet = $state<Onglet['id']>('essentiels');
  let modele = $state<CatalogEntry | null>(null);
  let valeursModele = $state<TemplateValues>({});
  let champ = $state<HTMLInputElement>();
  let champRecherche = $state<HTMLInputElement>();
  let grille = $state<HTMLElement>();
  let premierChampModele = $state<HTMLInputElement>();
  /** Position du curseur dans le champ principal, gardée quand le focus part dans le panneau (sinon : la fin). */
  let selection: { debut: number; fin: number } | null = null;

  const apercu = $derived(valeur.trim() ? renderLatex(versLatex(valeur), true) : null);
  const entrees = $derived(recherche.trim() ? searchCatalog(INDEX, recherche, {}, 48) : entreesOnglet(onglet));
  const construction = $derived(modele?.template ? buildTemplate(modele.template, valeursModele) : null);
  const apercuModele = $derived(construction ? renderLatex(construction.latex, true) : null);

  /** Après la mise à jour du DOM (et non à l'image suivante, sinon la frappe part dans le mauvais champ). */
  function ensuite(f: () => void) {
    tick().then(f);
  }

  function retenirSelection() {
    if (!champ) return;
    selection = { debut: champ.selectionStart ?? valeur.length, fin: champ.selectionEnd ?? valeur.length };
  }

  /** Insère du LaTeX au curseur du champ principal et y replace le focus. */
  function inserer(latex: string) {
    const { debut, fin } = selection ?? { debut: valeur.length, fin: valeur.length };
    const avant = valeur.slice(0, Math.min(debut, valeur.length));
    const apres = valeur.slice(Math.min(fin, valeur.length));
    // `\pi` suivi d'une lettre deviendrait `\pix` : on sépare d'une espace.
    const morceau = /\\[a-zA-Z]+$/.test(latex) ? `${latex} ` : latex;
    valeur = avant + morceau + apres;
    const pos = avant.length + morceau.length;
    selection = { debut: pos, fin: pos };
    ensuite(() => {
      champ?.focus();
      champ?.setSelectionRange(pos, pos);
    });
  }

  function activer(e: CatalogEntry) {
    if (e.template) {
      modele = e;
      valeursModele = defaultValues(e.template);
      ensuite(() => {
        premierChampModele?.focus();
        premierChampModele?.select();
      });
    } else {
      inserer(e.latex);
    }
  }

  function insererModele() {
    if (!construction?.ready) return;
    inserer(construction.latex);
    modele = null;
  }

  function fermerModele() {
    modele = null;
    ensuite(() => (grille?.querySelector<HTMLButtonElement>('[data-case]') ?? champRecherche)?.focus());
  }

  function basculer() {
    ouvert = !ouvert;
    // La recherche précédente reste, sélectionnée : une nouvelle frappe la remplace.
    if (ouvert)
      ensuite(() => {
        champRecherche?.focus();
        champRecherche?.select();
      });
  }

  function fermer() {
    ouvert = false;
    modele = null;
    ensuite(() => champ?.focus());
  }

  /* ---------- Clavier ---------- */

  function toucheRecherche(e: KeyboardEvent) {
    if (e.key === 'Escape') {
      e.preventDefault();
      if (recherche) recherche = '';
      else fermer();
    } else if (e.key === 'ArrowDown' || e.key === 'Enter') {
      const premiere = grille?.querySelector<HTMLButtonElement>('[data-case]');
      if (!premiere) return;
      e.preventDefault();
      if (e.key === 'Enter') activer(entrees[0]);
      else premiere.focus();
    }
  }

  /** Nombre de colonnes réellement affichées (d'après la position des cases). */
  function colonnes(cases: HTMLElement[]): number {
    const haut = cases[0]?.offsetTop ?? 0;
    const n = cases.findIndex((c) => c.offsetTop !== haut);
    if (n > 0) return n;
    const css = grille ? getComputedStyle(grille).gridTemplateColumns : '';
    return css && css !== 'none' ? css.split(' ').length : cases.length || 1;
  }

  function toucheGrille(e: KeyboardEvent) {
    if (e.key === 'Escape') {
      e.preventDefault();
      fermer();
      return;
    }
    if (!['ArrowRight', 'ArrowLeft', 'ArrowDown', 'ArrowUp', 'Home', 'End'].includes(e.key) || !grille) return;
    const cases = [...grille.querySelectorAll<HTMLButtonElement>('[data-case]')];
    const i = cases.indexOf(document.activeElement as HTMLButtonElement);
    if (i < 0) return;
    const n = colonnes(cases);
    const cibles: Record<string, number> = { ArrowRight: i + 1, ArrowLeft: i - 1, ArrowDown: i + n, ArrowUp: i - n, Home: 0, End: cases.length - 1 };
    const cible = cibles[e.key];
    e.preventDefault();
    if (cible < 0) {
      champRecherche?.focus();
      return;
    }
    cases[Math.min(cible, cases.length - 1)]?.focus();
  }

  function toucheOnglets(e: KeyboardEvent) {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const i = ONGLETS.findIndex((o) => o.id === onglet);
    const j = (i + (e.key === 'ArrowRight' ? 1 : ONGLETS.length - 1)) % ONGLETS.length;
    onglet = ONGLETS[j].id;
    ensuite(() => document.getElementById(`${id}-onglet-${onglet}`)?.focus());
  }

  function toucheModele(e: KeyboardEvent) {
    if (e.key === 'Enter') {
      e.preventDefault();
      insererModele();
    } else if (e.key === 'Escape') {
      e.preventDefault();
      fermerModele();
    }
  }
</script>

<div class="clavier-math">
  <label for={id}>{etiquette}</label>
  <div class="ligne-saisie">
    <input
      {id}
      bind:this={champ}
      bind:value={valeur}
      type="text"
      autocomplete="off"
      autocapitalize="off"
      spellcheck="false"
      disabled={desactive}
      {placeholder}
      aria-describedby="{id}-aide"
      onblur={retenirSelection}
      onkeyup={retenirSelection}
      onclick={retenirSelection}
      oninput={retenirSelection}
      onkeydown={(e) => {
        if (e.key === 'Enter' && onvalider) {
          e.preventDefault();
          onvalider();
        }
      }}
    />
    {#if !desactive}
      <button type="button" class="ouvrir" aria-expanded={ouvert} aria-controls="{id}-panneau" onclick={basculer}>
        {ouvert ? 'Fermer le clavier' : 'Clavier'}
      </button>
    {/if}
  </div>
  <p class="aide discret petit" id="{id}-aide">Tape naturellement : <code>&lt;=</code> pour ≤, <code>pi</code> pour π, <code>^</code> pour une puissance.</p>

  <div class="apercu" aria-live="polite">
    {#if apercu?.ok}
      <span class="surtitre">Aperçu</span>
      <div class="formule">{@html apercu.html}</div>
    {:else if apercu && !apercu.ok}
      <p class="erreur petit">À vérifier : {apercu.error}</p>
    {/if}
  </div>

  {#if ouvert && !desactive}
    <div class="panneau" id="{id}-panneau" role="region" aria-label="Clavier mathématique">
      {#if modele?.template && construction}
        <div class="modele" role="group" aria-labelledby="{id}-modele-titre">
          <p class="modele-titre" id="{id}-modele-titre"><strong>{modele.name}</strong> <span class="discret">· {modele.description}</span></p>
          <div class="champs" class:deux={modele.template.fields.length >= 2}>
            {#each modele.template.fields as f, i (f.id)}
              {@const erreur = construction.errors.find((x) => x.fieldId === f.id)?.message}
              <label class="champ-modele">
                <span>{f.label}</span>
                {#if i === 0}
                  <input
                    bind:this={premierChampModele}
                    bind:value={valeursModele[f.id]}
                    placeholder={f.placeholder}
                    spellcheck="false"
                    autocomplete="off"
                    aria-invalid={!!erreur}
                    onkeydown={toucheModele}
                  />
                {:else}
                  <input
                    bind:value={valeursModele[f.id]}
                    placeholder={f.placeholder}
                    spellcheck="false"
                    autocomplete="off"
                    aria-invalid={!!erreur}
                    onkeydown={toucheModele}
                  />
                {/if}
                {#if erreur}<span class="erreur petit" role="alert">{erreur}</span>{/if}
              </label>
            {/each}
          </div>
          <div class="apercu-modele" aria-live="polite">
            {#if apercuModele?.ok}{@html apercuModele.html}{/if}
          </div>
          <div class="actions">
            <button type="button" class="principal" disabled={!construction.ready} onclick={insererModele}>Insérer <kbd>Entrée</kbd></button>
            <button type="button" class="secondaire" onclick={fermerModele}>Retour <kbd>Échap</kbd></button>
          </div>
        </div>
      {:else}
        <input
          class="recherche"
          bind:this={champRecherche}
          bind:value={recherche}
          type="search"
          placeholder="Chercher : inférieur égal, intégrale, appartient…"
          aria-label="Chercher un symbole ou un modèle"
          spellcheck="false"
          autocomplete="off"
          onkeydown={toucheRecherche}
        />
        {#if !recherche.trim()}
          <div class="onglets" role="tablist" aria-label="Catégories" tabindex="-1" onkeydown={toucheOnglets}>
            {#each ONGLETS as o (o.id)}
              <button
                type="button"
                role="tab"
                id="{id}-onglet-{o.id}"
                aria-selected={onglet === o.id}
                tabindex={onglet === o.id ? 0 : -1}
                onclick={() => (onglet = o.id)}>{o.libelle}</button
              >
            {/each}
          </div>
        {/if}
        <!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
        <div class="grille" bind:this={grille} role="group" aria-label={recherche.trim() ? 'Résultats' : 'Symboles'} onkeydown={toucheGrille}>
          {#each entrees as e, i (e.id)}
            {@const rendu = renderLatex(e.latex, false)}
            <button
              type="button"
              class="case"
              data-case
              data-entree={e.id}
              tabindex={i === 0 ? 0 : -1}
              title={e.description}
              aria-label="{e.name}{e.template ? ', modèle à compléter' : ''}"
              onclick={() => activer(e)}
            >
              <span class="symbole" aria-hidden="true">{#if rendu.ok}{@html rendu.html}{:else}{e.latex}{/if}</span>
              <span class="nom">{e.name}</span>
            </button>
          {:else}
            <p class="discret petit vide">Rien trouvé. Essaie un autre mot : « racine », « somme », « inclus »…</p>
          {/each}
        </div>
      {/if}
    </div>
  {/if}
</div>

<style>
  .clavier-math {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  label[for] {
    font-weight: 600;
  }
  .ligne-saisie {
    display: flex;
    gap: 8px;
  }
  input:not(.recherche) {
    font-family: ui-monospace, 'SF Mono', Menlo, monospace;
  }
  .ligne-saisie input {
    flex: 1;
    min-width: 0;
    font-size: 16px;
    color: var(--encre);
    background: var(--feuille);
    border: 1px solid var(--bordure-douce);
    border-radius: var(--rayon-mini);
    min-height: var(--cible-min);
    padding: 10px 12px;
  }
  input:focus-visible,
  .recherche:focus-visible {
    outline: 2px solid var(--rouge);
    outline-offset: 1px;
  }
  input:disabled {
    background: var(--papier);
  }
  .ouvrir,
  .secondaire,
  .principal {
    min-height: var(--cible-min);
    padding: 8px 14px;
    border-radius: var(--rayon-mini);
    border: 1px solid var(--bordure-douce);
    background: var(--carte);
    white-space: nowrap;
  }
  .ouvrir:hover,
  .secondaire:hover {
    border-color: var(--encre);
  }
  .ouvrir[aria-expanded='true'] {
    background: var(--papier-fonce);
    border-color: var(--encre);
  }
  .principal {
    background: var(--encre);
    border-color: var(--encre);
    color: var(--carte);
    font-weight: 600;
  }
  .principal:disabled {
    opacity: 0.45;
    cursor: not-allowed;
  }
  .aide code {
    font-size: 0.95em;
    background: var(--papier);
    padding: 0 4px;
    border-radius: 4px;
  }
  .formule {
    padding: 2px 12px;
    border-left: 2px solid var(--ligne-cahier);
  }
  .formule :global(.katex-display),
  .apercu-modele :global(.katex-display) {
    margin: 4px 0;
    text-align: left;
  }
  .formule :global(.katex-display > .katex),
  .apercu-modele :global(.katex-display > .katex) {
    text-align: left;
  }
  .erreur {
    color: var(--rouge);
  }
  .panneau {
    background: var(--carte);
    border: 1px solid var(--ligne);
    border-radius: var(--rayon-moyen);
    padding: 12px;
    display: flex;
    flex-direction: column;
    gap: 10px;
    animation: apparition var(--duree) var(--courbe);
  }
  .recherche {
    font: inherit;
    color: inherit;
    min-height: var(--cible-min);
    padding: 8px 12px;
    border: 1px solid var(--bordure-douce);
    border-radius: var(--rayon-mini);
    background: var(--feuille);
  }
  .onglets {
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
    border-bottom: 1px solid var(--ligne-interne);
    padding-bottom: 6px;
  }
  [role='tab'] {
    min-height: 36px;
    padding: 6px 12px;
    border: 1px solid transparent;
    border-radius: 999px;
    background: transparent;
    font-size: 14px;
    color: var(--encre-douce);
  }
  [role='tab']:hover {
    background: var(--papier);
  }
  [role='tab'][aria-selected='true'] {
    border-color: var(--encre);
    background: var(--papier);
    color: var(--encre);
    font-weight: 600;
  }
  .grille {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(92px, 1fr));
    gap: 6px;
    max-height: 264px;
    overflow-y: auto;
    padding: 2px;
  }
  .case {
    min-height: 76px;
    padding: 6px 4px;
    border: 1px solid var(--ligne);
    border-radius: var(--rayon-mini);
    background: var(--feuille);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: space-between;
    gap: 4px;
    overflow: hidden;
    transition: border-color var(--duree-courte) var(--courbe);
  }
  .case:hover,
  .case:focus-visible {
    border-color: var(--encre);
    background: var(--papier);
  }
  .symbole {
    flex: 1;
    display: flex;
    align-items: center;
    max-width: 100%;
    overflow: hidden;
    font-size: 17px;
    white-space: nowrap;
  }
  .nom {
    font-size: 11.5px;
    line-height: 1.2;
    color: var(--gris);
    text-align: center;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
  .vide {
    grid-column: 1 / -1;
    padding: 8px;
  }
  .modele {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  .champs {
    display: grid;
    gap: 8px;
  }
  .champs.deux {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .champ-modele {
    display: flex;
    flex-direction: column;
    gap: 4px;
    font-size: var(--taille-petit);
    color: var(--gris);
  }
  .champ-modele input {
    font-size: 15px;
    color: var(--encre);
    min-height: 40px;
    padding: 6px 10px;
    border: 1px solid var(--bordure-douce);
    border-radius: var(--rayon-mini);
    background: var(--feuille);
  }
  .champ-modele input[aria-invalid='true'] {
    border-color: var(--rouge);
  }
  .apercu-modele {
    min-height: 44px;
    padding: 4px 12px;
    border-left: 2px solid var(--ligne-cahier);
  }
  .actions {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }
  kbd {
    font-family: var(--police-texte);
    font-size: 11px;
    padding: 1px 5px;
    margin-left: 4px;
    border-radius: 4px;
    border: 1px solid currentColor;
    opacity: 0.7;
  }
  @keyframes apparition {
    from {
      opacity: 0;
      transform: translateY(4px);
    }
  }
</style>
