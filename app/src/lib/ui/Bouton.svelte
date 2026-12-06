<!--
  Bouton ou lien-bouton. Variantes : `principal` (encre pleine), `secondaire` (contour), `lien` (souligné),
  `pastille` (choix arrondi, ex. niveaux d'aide). Cible ≥ 44 px.
-->
<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { HTMLButtonAttributes } from 'svelte/elements';
  import Icone, { type NomIcone } from './Icone.svelte';

  type Props = HTMLButtonAttributes & {
    variante?: 'principal' | 'secondaire' | 'lien' | 'pastille';
    href?: string;
    icone?: NomIcone;
    actif?: boolean;
    petit?: boolean;
    children: Snippet;
  };
  let { variante = 'principal', href, icone, actif = false, petit = false, children, type = 'button', ...reste }: Props = $props();
</script>

{#if href}
  <a {href} class="bouton {variante}" class:actif class:petit>
    {#if icone}<Icone nom={icone} taille={16} />{/if}{@render children()}
  </a>
{:else}
  <button {type} class="bouton {variante}" class:actif class:petit aria-pressed={variante === 'pastille' ? actif : undefined} {...reste}>
    {#if icone}<Icone nom={icone} taille={16} />{/if}{@render children()}
  </button>
{/if}

<style>
  .bouton {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    min-height: var(--cible-min);
    padding: 11px 18px;
    border-radius: var(--rayon-petit);
    border: 1px solid transparent;
    font-weight: 500;
    line-height: 1.2;
    text-decoration: none;
    white-space: nowrap;
    transition:
      background var(--duree-courte) var(--courbe),
      border-color var(--duree-courte) var(--courbe),
      color var(--duree-courte) var(--courbe),
      transform var(--duree-courte) var(--courbe);
  }
  .bouton:active:not(:disabled) {
    transform: translateY(1px);
  }
  .bouton:disabled {
    opacity: 0.45;
    cursor: not-allowed;
  }
  .petit {
    min-height: 36px;
    padding: 7px 12px;
    font-size: var(--taille-petit);
    border-radius: var(--rayon-mini);
  }
  .principal {
    background: var(--encre);
    color: var(--carte);
    font-weight: 600;
    padding-inline: 24px;
  }
  .principal:hover:not(:disabled) {
    background: #2a3d51;
    color: var(--carte);
  }
  .secondaire {
    background: transparent;
    border-color: var(--bordure-douce);
  }
  .secondaire:hover:not(:disabled) {
    background: var(--carte);
    border-color: var(--encre);
    color: var(--encre);
  }
  .lien {
    background: transparent;
    padding-inline: 8px;
    text-decoration: underline;
    text-underline-offset: 3px;
    text-decoration-color: var(--crayon);
  }
  .lien:hover {
    text-decoration-color: var(--rouge);
  }
  .pastille {
    border-radius: 999px;
    border-color: var(--bordure-douce);
    background: var(--carte);
    padding: 9px 16px;
    /* Un libellé long passe à la ligne au lieu de déborder. */
    white-space: normal;
    max-width: 100%;
    text-align: left;
  }
  .pastille.actif {
    border-color: var(--encre);
    background: var(--papier);
    font-weight: 600;
  }
</style>
