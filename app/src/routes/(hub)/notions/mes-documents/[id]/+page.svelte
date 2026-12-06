<!--
  Un document personnel : lecture (PDF, image ou note), titre, notions reliées, suppression.
  `?modifier=1` ouvre directement la note en écriture (nouvelle note).
-->
<script lang="ts">
  import { goto } from '$app/navigation';
  import { page } from '$app/state';
  import { app } from '$lib/etat/app.svelte';
  import { normaliser } from '$lib/contenus/source';
  import { notionsSuggerees, ouvrirAvecSysteme, supprimerFichier, texteDocument, urlDocument } from '$lib/documents/fichiers';
  import { dansTauri } from '$lib/donnees';
  import Bouton from '$lib/ui/Bouton.svelte';
  import Contenu from '$lib/ui/Contenu.svelte';
  import EtiquetteOrigine from '$lib/ui/EtiquetteOrigine.svelte';
  import Icone from '$lib/ui/Icone.svelte';
  import type { DocumentPerso } from '$lib/types';
  import { untrack } from 'svelte';

  const id = $derived(page.params.id ?? '');
  const doc = $derived(app.documents.find((d) => d.id === id));

  let url = $state<string | undefined>();
  let texte = $state<string | undefined>();
  let charge = $state(false);
  let modifier = $state(page.url.searchParams.get('modifier') === '1');
  let brouillon = $state('');
  let titre = $state('');
  let recherche = $state('');
  let confirmer = $state(false);
  let ouvertureImpossible = $state(false);

  // Charge le fichier à l'ouverture du document (pas à chaque modification de ses notions ou de son titre).
  const present = $derived(!!doc);
  $effect(() => {
    if (!present || !id) return;
    const d = untrack(() => doc)!;
    titre = d.titre;
    charge = false;
    (async () => {
      if (d.genre === 'texte') {
        texte = await texteDocument(d);
        brouillon = texte ?? '';
      } else url = await urlDocument(d);
      charge = true;
    })();
  });

  async function maj(modifs: Partial<DocumentPerso>) {
    if (doc) await app.enregistrerDocument({ ...doc, ...modifs });
  }

  async function renommer() {
    const t = titre.trim();
    if (doc && t && t !== doc.titre) await maj({ titre: t });
    else if (doc) titre = doc.titre;
  }

  async function enregistrerNote() {
    if (!doc) return;
    await maj({ texte: brouillon });
    texte = brouillon;
    modifier = false;
  }

  const toutes = $derived([...app.base.notions.values()]);
  const suggestions = $derived(doc ? notionsSuggerees(doc.titre, toutes, normaliser).filter((n) => !doc.notions.includes(n)) : []);
  const resultats = $derived.by(() => {
    const q = normaliser(recherche);
    if (q.length < 2 || !doc) return [];
    return toutes.filter((n) => !doc.notions.includes(n.id) && normaliser(n.titre).includes(q)).slice(0, 8);
  });

  const relier = (n: string) => doc && maj({ notions: [...doc.notions, n] });
  const delier = (n: string) => doc && maj({ notions: doc.notions.filter((x) => x !== n) });

  async function ouvrir() {
    if (doc) ouvertureImpossible = !(await ouvrirAvecSysteme(doc));
  }

  async function supprimer() {
    if (!doc) return;
    await supprimerFichier(doc);
    await app.supprimerDocument(doc.id);
    goto('/notions?vue=documents', { replaceState: true });
  }
</script>

<svelte:head><title>{doc?.titre ?? 'Document'} · Lemme</title></svelte:head>

<a class="retour" href="/notions?vue=documents"><Icone nom="retour" taille={18} />Mes documents</a>

{#if !doc}
  <h1>Document introuvable</h1>
  <p class="discret">Il a peut-être été supprimé.</p>
{:else}
  <header class="entete">
    <label class="champ-titre">
      <span class="visuellement-cache">Titre du document</span>
      <input class="serif" bind:value={titre} onblur={renommer} onkeydown={(e) => e.key === 'Enter' && (e.currentTarget as HTMLInputElement).blur()} />
    </label>
    <EtiquetteOrigine origine="utilisateur" />
  </header>

  <div class="colonnes">
    <section class="lecture" aria-label="Contenu du document">
      {#if !charge}
        <p class="discret">Ouverture…</p>
      {:else if doc.genre === 'texte'}
        {#if modifier}
          <label class="note">
            <span class="discret petit">Texte libre ; les formules s'écrivent entre $…$, comme dans les fiches.</span>
            <textarea bind:value={brouillon} rows="16"></textarea>
          </label>
          <div class="actions">
            <Bouton onclick={enregistrerNote}>Enregistrer</Bouton>
            <Bouton variante="lien" onclick={() => ((brouillon = texte ?? ''), (modifier = false))}>Annuler</Bouton>
          </div>
        {:else}
          <div class="feuille">
            {#if texte?.trim()}<Contenu source={texte} />{:else}<p class="discret">Note vide.</p>{/if}
          </div>
          {#if doc.texte !== undefined}<div class="actions"><Bouton variante="secondaire" onclick={() => (modifier = true)}>Modifier la note</Bouton></div>{/if}
        {/if}
      {:else if !url}
        <p class="discret">Le fichier n'est plus disponible{dansTauri() ? '' : ' (en mode navigateur, les fichiers ne sont gardés que jusqu’au rechargement)'}.</p>
      {:else if doc.genre === 'image'}
        <img src={url} alt={doc.titre} />
      {:else}
        <iframe src={url} title={doc.titre}></iframe>
      {/if}
      {#if dansTauri() && doc.chemin}
        <div class="actions">
          <Bouton variante="lien" onclick={ouvrir}>Ouvrir avec l'application habituelle</Bouton>
          {#if ouvertureImpossible}<span class="discret petit" role="status">L'ouverture n'a pas fonctionné.</span>{/if}
        </div>
      {/if}
    </section>

    <aside class="cote">
      <section aria-labelledby="t-notions">
        <h2 id="t-notions">Notions reliées</h2>
        {#if doc.notions.length}
          <ul class="reliees">
            {#each doc.notions as n (n)}
              <li>
                <a href="/notions/{n}">{app.titreNotion(n) ?? n}</a>
                <button type="button" class="retirer" onclick={() => delier(n)} aria-label="Retirer {app.titreNotion(n) ?? n}"><Icone nom="croix" taille={14} /></button>
              </li>
            {/each}
          </ul>
        {:else}
          <p class="discret petit">Relie ce document aux notions qu'il traite : il apparaîtra sur leurs fiches.</p>
        {/if}

        {#if suggestions.length}
          <p class="petit sous">D'après le titre :</p>
          <div class="pastilles">
            {#each suggestions as n (n)}<Bouton variante="pastille" petit onclick={() => relier(n)}>+ {app.titreNotion(n)}</Bouton>{/each}
          </div>
        {/if}

        <label class="recherche">
          <span class="petit">Ajouter une notion</span>
          <input type="search" placeholder="Chercher une notion" bind:value={recherche} />
        </label>
        {#if resultats.length}
          <ul class="resultats">
            {#each resultats as n (n.id)}
              <li><button type="button" onclick={() => (relier(n.id), (recherche = ''))}>{n.titre}</button></li>
            {/each}
          </ul>
        {:else if normaliser(recherche).length >= 2}
          <p class="discret petit">Aucune notion ne correspond.</p>
        {/if}
      </section>

      <section class="suppression">
        {#if confirmer}
          <p><strong>Supprimer ce document ?</strong> {doc.chemin ? 'La copie gardée par Lemme sera effacée ; ton fichier d’origine reste où il était.' : 'La note sera effacée.'}</p>
          <div class="actions">
            <Bouton onclick={supprimer}>Supprimer</Bouton>
            <Bouton variante="lien" onclick={() => (confirmer = false)}>Annuler</Bouton>
          </div>
        {:else}
          <Bouton variante="lien" icone="poubelle" onclick={() => (confirmer = true)}>Supprimer ce document</Bouton>
        {/if}
      </section>
    </aside>
  </div>
{/if}

<style>
  .retour {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    min-height: var(--cible-min);
    font-weight: 600;
    align-self: flex-start;
  }
  .entete {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 12px;
  }
  .champ-titre {
    flex: 1 1 320px;
  }
  .champ-titre input {
    width: 100%;
    font-size: 32px;
    font-weight: 600;
    color: var(--encre);
    background: transparent;
    border: 1px solid transparent;
    border-radius: var(--rayon-petit);
    padding: 4px 8px;
    margin-left: -8px;
  }
  .champ-titre input:hover,
  .champ-titre input:focus {
    border-color: var(--ligne);
    background: var(--carte);
  }
  .colonnes {
    display: flex;
    flex-wrap: wrap;
    gap: 24px;
    align-items: flex-start;
  }
  .lecture {
    flex: 1 1 520px;
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }
  .cote {
    flex: 0 1 320px;
    display: flex;
    flex-direction: column;
    gap: 18px;
  }
  .cote > section {
    border: 1px solid var(--ligne);
    border-radius: var(--rayon);
    padding: 18px 20px;
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  .cote > section:not(.suppression) {
    background: var(--carte);
  }
  h2 {
    font-size: 20px;
  }
  iframe {
    width: 100%;
    height: 75vh;
    border: 1px solid var(--ligne);
    border-radius: var(--rayon);
    background: var(--carte);
  }
  img {
    max-width: 100%;
    border: 1px solid var(--ligne);
    border-radius: var(--rayon);
    background: var(--carte);
  }
  .feuille {
    background: var(--carte);
    border: 1px solid var(--ligne);
    border-radius: var(--rayon);
    padding: 22px 26px;
  }
  .note {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }
  textarea {
    width: 100%;
    font: inherit;
    line-height: 1.5;
    padding: 14px 16px;
    border: 1px solid var(--ligne);
    border-radius: var(--rayon);
    background: var(--carte);
    color: var(--encre);
    resize: vertical;
  }
  .actions {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 10px;
  }
  .reliees,
  .resultats {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: 4px;
  }
  .reliees li {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
  }
  .retirer {
    min-width: var(--cible-min);
    min-height: var(--cible-min);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    border: none;
    background: transparent;
    color: var(--gris);
    border-radius: var(--rayon-petit);
  }
  .retirer:hover {
    color: var(--rouge);
  }
  .sous {
    margin-top: 4px;
  }
  .pastilles {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }
  .recherche {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }
  .recherche input {
    min-height: var(--cible-min);
    padding: 8px 12px;
    border: 1px solid var(--ligne);
    border-radius: var(--rayon-petit);
    background: var(--papier-clair);
    font: inherit;
  }
  .resultats button {
    width: 100%;
    text-align: left;
    min-height: var(--cible-min);
    padding: 8px 10px;
    border: none;
    background: transparent;
    border-radius: var(--rayon-petit);
    font: inherit;
    color: var(--encre);
  }
  .resultats button:hover,
  .resultats button:focus-visible {
    background: var(--papier);
  }
  .suppression {
    border-style: dashed;
  }
</style>
