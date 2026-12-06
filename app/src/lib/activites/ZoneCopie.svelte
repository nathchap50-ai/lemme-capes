<!--
  La copie du candidat : photos de son travail sur papier (miniatures, ajout, retrait)
  ou rédaction au clavier sur une feuille lignée, avec aperçu des formules écrites entre $…$.
  « Insérer une formule » ouvre le clavier mathématique et place la formule ($…$) au curseur.
-->
<script lang="ts">
  import { tick } from 'svelte';
  import ClavierMath from '$lib/clavier/ClavierMath.svelte';
  import { versLatex } from '$lib/clavier/naturel';
  import { app } from '$lib/etat/app.svelte';
  import Contenu from '$lib/ui/Contenu.svelte';
  import Icone from '$lib/ui/Icone.svelte';
  import type { PhotoCopie } from '$lib/types';
  import { choisirPhotosSysteme, photosDepuisFichiers, supprimerFichierPhoto, urlPhoto } from './photos';

  let {
    texte = $bindable(''),
    photos = $bindable<string[]>([]),
    id,
    verrouille = false,
    facultatif = false,
    onchange
  }: {
    texte?: string;
    /** ids de `PhotoCopie` */
    photos?: string[];
    id: string;
    verrouille?: boolean;
    facultatif?: boolean;
    onchange?: () => void;
  } = $props();

  // svelte-ignore state_referenced_locally
  let mode = $state<'papier' | 'clavier'>(texte && !photos.length ? 'clavier' : 'papier');
  let fiches = $state<PhotoCopie[]>([]);
  let urls = $state<Record<string, string | undefined>>({});
  let selecteur = $state<HTMLInputElement>();
  let zoneTexte = $state<HTMLTextAreaElement>();
  let erreur = $state<string | null>(null);
  let agrandie = $state<PhotoCopie | null>(null);
  let formuleOuverte = $state(false);
  let formule = $state('');
  /** Curseur de la rédaction, gardé pendant qu'on compose la formule. */
  let curseur = { debut: 0, fin: 0 };

  function retenirCurseur() {
    if (zoneTexte) curseur = { debut: zoneTexte.selectionStart, fin: zoneTexte.selectionEnd };
  }

  function ouvrirFormule() {
    retenirCurseur();
    formule = '';
    formuleOuverte = true;
    tick().then(() => document.getElementById(`formule-${id}`)?.focus());
  }

  function fermerFormule() {
    formuleOuverte = false;
    queueMicrotask(() => {
      zoneTexte?.focus();
      zoneTexte?.setSelectionRange(curseur.debut, curseur.fin);
    });
  }

  function insererFormule() {
    const latex = versLatex(formule);
    if (!latex) return fermerFormule();
    const avant = texte.slice(0, curseur.debut);
    const apres = texte.slice(curseur.fin);
    const morceau = `${avant && !/\s$/.test(avant) ? ' ' : ''}$${latex}$${apres && !/^\s/.test(apres) ? ' ' : ''}`;
    texte = avant + morceau + apres;
    const pos = avant.length + morceau.length;
    curseur = { debut: pos, fin: pos };
    onchange?.();
    fermerFormule();
  }

  // Charge les photos déjà associées (reprise d'une séance).
  $effect(() => {
    const ids = photos;
    if (ids.length === fiches.length && ids.every((x, i) => fiches[i]?.id === x)) return;
    app.lirePhotos(ids).then(async (ps) => {
      fiches = ps;
      for (const p of ps) if (!(p.id in urls)) urls = { ...urls, [p.id]: await urlPhoto(p) };
    });
  });

  async function ajouter(nouvelles: PhotoCopie[]) {
    if (!nouvelles.length) return;
    await app.enregistrerPhotos(nouvelles);
    for (const p of nouvelles) urls = { ...urls, [p.id]: await urlPhoto(p) };
    fiches = [...fiches, ...nouvelles];
    photos = fiches.map((p) => p.id);
    mode = 'papier';
    onchange?.();
  }

  async function ajouterPhoto() {
    erreur = null;
    try {
      const res = await choisirPhotosSysteme(fiches.length);
      if (res === null) selecteur?.click();
      else await ajouter(res);
    } catch (e) {
      console.error(e);
      erreur = "La photo n'a pas pu être ajoutée. Réessaie, ou rédige au clavier.";
    }
  }

  async function depuisSelecteur(e: Event) {
    const input = e.currentTarget as HTMLInputElement;
    if (input.files?.length) await ajouter(photosDepuisFichiers(input.files, fiches.length));
    input.value = '';
  }

  async function retirer(p: PhotoCopie) {
    fiches = fiches.filter((x) => x.id !== p.id);
    photos = fiches.map((x) => x.id);
    await app.supprimerPhoto(p.id);
    await supprimerFichierPhoto(p);
    onchange?.();
  }

  function clavier() {
    mode = 'clavier';
    queueMicrotask(() => zoneTexte?.focus());
  }
</script>

<figure class="copie" aria-labelledby="legende-{id}">
  <div class="feuille ligne" class:vide={mode === 'papier' && !fiches.length}>
    {#if mode === 'clavier'}
      <label for="texte-{id}" class="visuellement-cache">Ta rédaction</label>
      <textarea
        id="texte-{id}"
        bind:this={zoneTexte}
        bind:value={texte}
        readonly={verrouille}
        oninput={() => onchange?.()}
        onblur={retenirCurseur}
        placeholder="Rédige ici. Les formules s'écrivent entre $ : $f'(x) = 3x^2$."
        rows="6"
      ></textarea>
      {#if formuleOuverte && !verrouille}
        <div class="formule" role="group" aria-label="Insérer une formule">
          <ClavierMath
            id="formule-{id}"
            etiquette="Ta formule"
            bind:valeur={formule}
            clavierOuvert
            placeholder="Par exemple : f'(x) = 3x^2, u_n <= 1"
            onvalider={insererFormule}
          />
          <div class="actions-formule">
            <button type="button" class="outil principal" onclick={insererFormule} disabled={!formule.trim()}>Insérer dans ma rédaction</button>
            <button type="button" class="outil" onclick={fermerFormule}>Annuler</button>
          </div>
        </div>
      {/if}
      {#if texte.includes('$')}
        <div class="apercu">
          <span class="surtitre">Aperçu</span>
          <Contenu source={texte} />
        </div>
      {/if}
    {:else if fiches.length}
      <ul class="miniatures">
        {#each fiches as p, i (p.id)}
          <li>
            <button type="button" class="miniature" onclick={() => (agrandie = p)} aria-label="Agrandir la photo {i + 1}">
              {#if urls[p.id]}
                <img src={urls[p.id]} alt="Photo {i + 1} de ta copie" />
              {:else}
                <span class="absente">Photo {i + 1}<br />non disponible ici</span>
              {/if}
            </button>
            {#if !verrouille}
              <button type="button" class="retirer" onclick={() => retirer(p)} aria-label="Retirer la photo {i + 1}">
                <Icone nom="croix" taille={14} />
              </button>
            {/if}
          </li>
        {/each}
      </ul>
    {:else if verrouille}
      <p class="invitation discret">Pas de copie ajoutée pour cette question.</p>
    {:else}
      <p class="invitation">
        Travaille sur ta feuille{facultatif ? ' si tu en as besoin' : ''}, puis ajoute une photo.<br />
        <span class="discret">Tu peux aussi rédiger au clavier.</span>
      </p>
    {/if}
  </div>
  <figcaption id="legende-{id}">
    <span>
      {#if mode === 'clavier'}Rédaction au clavier{:else if fiches.length}{fiches.length} photo{fiches.length > 1 ? 's' : ''} de ta copie{:else}Ta copie{facultatif
          ? ' (facultatif)'
          : ''}{/if}
    </span>
    {#if !verrouille}
      <span class="boutons">
        <button type="button" class="outil" onclick={ajouterPhoto}><Icone nom="photo" taille={16} />Ajouter une photo</button>
        {#if mode === 'papier'}
          <button type="button" class="outil" onclick={clavier}><Icone nom="clavier" taille={16} />Rédiger au clavier</button>
        {:else}
          <button type="button" class="outil" onclick={ouvrirFormule} aria-expanded={formuleOuverte}>Insérer une formule</button>
          <button type="button" class="outil" onclick={() => (mode = 'papier')}>Voir les photos</button>
        {/if}
      </span>
    {/if}
  </figcaption>
</figure>
{#if erreur}<p class="erreur" role="alert">{erreur}</p>{/if}
<input bind:this={selecteur} type="file" accept="image/*" multiple hidden onchange={depuisSelecteur} />

{#if agrandie && urls[agrandie.id]}
  <!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
  <div class="voile" onclick={() => (agrandie = null)}>
    <div class="grande" role="dialog" aria-modal="true" aria-label="Photo de ta copie">
      <img src={urls[agrandie.id]} alt="Ta copie, en grand" />
      <button type="button" class="fermer" onclick={() => (agrandie = null)}>Fermer</button>
    </div>
  </div>
{/if}

<svelte:window
  onkeydown={(e) => {
    if (e.key === 'Escape' && agrandie) agrandie = null;
  }}
/>

<style>
  .copie {
    margin: 0;
    border: 1px solid var(--ligne);
    border-radius: var(--rayon-moyen);
    overflow: hidden;
    background: var(--feuille);
  }
  .feuille {
    min-height: 164px;
    padding: 14px 20px 18px 56px;
    position: relative;
  }
  .feuille::before {
    content: '';
    position: absolute;
    top: 0;
    bottom: 0;
    left: 40px;
    border-left: 1px solid var(--rouge-pale);
  }
  .vide {
    display: flex;
    align-items: center;
  }
  .invitation {
    line-height: 32px;
    color: var(--encre-douce);
  }
  textarea {
    width: 100%;
    border: 0;
    background: transparent;
    font: inherit;
    font-size: 17px;
    line-height: 32px;
    color: var(--encre-stylo);
    resize: vertical;
    min-height: 160px;
    padding: 0;
    outline: none;
  }
  .feuille:has(textarea:focus-visible) {
    box-shadow: inset 0 0 0 2px var(--rouge);
  }
  .apercu {
    margin-top: 8px;
    padding: 10px 12px;
    background: var(--carte);
    border: 1px solid var(--ligne-interne);
    border-radius: var(--rayon-mini);
    line-height: 1.5;
  }
  .formule {
    margin-top: 8px;
    padding: 12px;
    background: var(--papier-clair);
    border: 1px solid var(--ligne);
    border-radius: var(--rayon-mini);
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  .actions-formule {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }
  .outil.principal {
    background: var(--encre);
    border-color: var(--encre);
    color: var(--carte);
    font-weight: 600;
  }
  .outil:disabled {
    opacity: 0.45;
    cursor: not-allowed;
  }
  .miniatures {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
  }
  .miniatures li {
    position: relative;
  }
  .miniature {
    display: block;
    width: 132px;
    height: 132px;
    padding: 0;
    border: 1px solid var(--ligne);
    border-radius: var(--rayon-mini);
    background: var(--carte);
    overflow: hidden;
  }
  .miniature img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  .absente {
    font-size: var(--taille-petit);
    color: var(--gris);
  }
  .retirer {
    position: absolute;
    top: -10px;
    right: -10px;
    width: 30px;
    height: 30px;
    border-radius: 50%;
    border: 1px solid var(--bordure-douce);
    background: var(--carte);
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }
  .retirer::after {
    /* Cible de 44 px autour de la petite pastille. */
    content: '';
    position: absolute;
    inset: -7px;
  }
  .retirer:hover {
    border-color: var(--rouge);
    color: var(--rouge);
  }
  figcaption {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    align-items: center;
    justify-content: space-between;
    padding: 10px 16px;
    border-top: 1px solid var(--ligne-interne);
    font-size: var(--taille-petit);
    color: var(--gris);
    background: var(--papier-clair);
  }
  .boutons {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }
  .outil {
    border: 1px solid var(--bordure-douce);
    background: var(--carte);
    border-radius: var(--rayon-mini);
    padding: 8px 12px;
    min-height: var(--cible-min);
    display: inline-flex;
    gap: 6px;
    align-items: center;
    color: var(--encre);
    font-size: 14px;
  }
  .outil:hover {
    border-color: var(--encre);
  }
  .erreur {
    padding: 8px 16px;
    color: var(--rouge);
    font-size: var(--taille-petit);
  }
  .voile {
    position: fixed;
    inset: 0;
    background: color-mix(in srgb, var(--encre) 55%, transparent);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 32px;
    z-index: 50;
  }
  .grande {
    max-width: min(1000px, 100%);
    max-height: 100%;
    display: flex;
    flex-direction: column;
    gap: 10px;
    align-items: flex-end;
  }
  .grande img {
    max-width: 100%;
    max-height: calc(100vh - 120px);
    border-radius: var(--rayon-mini);
    background: var(--carte);
  }
  .fermer {
    min-height: var(--cible-min);
    padding: 10px 18px;
    border-radius: var(--rayon-petit);
    border: 0;
    background: var(--carte);
    font-weight: 600;
  }
</style>
