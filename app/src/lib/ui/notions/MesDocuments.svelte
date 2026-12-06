<!--
  « Mes documents » (Cours et notions) : cours, polycopiés, photos de notes ou notes saisies,
  rangés sur l'ordinateur et reliés aux notions. Rien ne quitte l'ordinateur.
-->
<script lang="ts">
  import { goto } from '$app/navigation';
  import { app } from '$lib/etat/app.svelte';
  import { identifiant } from '$lib/outils/id';
  import { choisirDocumentsSysteme, documentsDepuisFichiers, notionsSuggerees } from '$lib/documents/fichiers';
  import { normaliser } from '$lib/contenus/source';
  import { formatCourt } from '$lib/outils/dates';
  import Bouton from '$lib/ui/Bouton.svelte';
  import Icone from '$lib/ui/Icone.svelte';
  import type { DocumentPerso } from '$lib/types';

  let entree = $state<HTMLInputElement>();
  let message = $state('');

  const GENRES = { pdf: 'PDF', image: 'Image', texte: 'Note' } as const;
  const notions = $derived([...app.base.notions.values()].map((n) => ({ id: n.id, titre: n.titre })));

  async function enregistrer(docs: DocumentPerso[]) {
    for (const d of docs) {
      await app.enregistrerDocument({ ...d, notions: notionsSuggerees(d.titre, notions, normaliser) });
    }
    if (docs.length === 1) goto(`/notions/mes-documents/${docs[0].id}`);
    else if (docs.length) message = `${docs.length} documents ajoutés. Ouvre-les pour les relier à des notions.`;
  }

  async function ajouter() {
    message = '';
    const docs = await choisirDocumentsSysteme();
    if (docs === null) entree?.click();
    else await enregistrer(docs);
  }

  async function depuisFichiers(e: Event) {
    const fichiers = (e.currentTarget as HTMLInputElement).files;
    if (!fichiers?.length) return;
    await enregistrer(await documentsDepuisFichiers(fichiers));
    (e.currentTarget as HTMLInputElement).value = '';
  }

  async function nouvelleNote() {
    const d: DocumentPerso = { id: identifiant('d'), titre: 'Nouvelle note', genre: 'texte', texte: '', notions: [], ajouteLe: new Date().toISOString() };
    await app.enregistrerDocument(d);
    goto(`/notions/mes-documents/${d.id}?modifier=1`);
  }
</script>

<section class="documents" aria-labelledby="t-documents">
  <div class="tete">
    <div>
      <h2 id="t-documents">Mes documents</h2>
      <p class="discret">Tes cours, polycopiés ou photos de notes, rangés ici et reliés aux notions. Ils restent sur ton ordinateur.</p>
    </div>
    <div class="actions">
      <Bouton icone="plus" onclick={ajouter}>Ajouter un document</Bouton>
      <Bouton variante="secondaire" onclick={nouvelleNote}>Écrire une note</Bouton>
      <input bind:this={entree} type="file" accept=".pdf,.jpg,.jpeg,.png,.webp,.heic,.txt,.md" multiple hidden onchange={depuisFichiers} />
    </div>
  </div>
  {#if message}<p class="message" role="status">{message}</p>{/if}

  {#if app.documents.length}
    <ul class="liste">
      {#each app.documents as d (d.id)}
        <li>
          <a href="/notions/mes-documents/{d.id}">
            <span class="genre">{GENRES[d.genre]}</span>
            <span class="titre">{d.titre}</span>
            <span class="discret petit">
              {d.notions.length ? `${d.notions.length} notion${d.notions.length > 1 ? 's' : ''} reliée${d.notions.length > 1 ? 's' : ''}` : 'Pas encore reliée'}
              · ajouté le {formatCourt(d.ajouteLe.slice(0, 10))}
            </span>
            <Icone nom="suivant" taille={16} />
          </a>
        </li>
      {/each}
    </ul>
  {:else}
    <div class="vide">
      <p>Aucun document pour l'instant.</p>
      <p class="discret">
        Ajoute un PDF de cours, une photo de tes notes ou un fichier texte. Relié à une notion, il apparaît sur sa fiche, à côté de la
        ressource de Lemme.
      </p>
    </div>
  {/if}
</section>

<style>
  .documents {
    display: flex;
    flex-direction: column;
    gap: 14px;
  }
  .tete {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: flex-end;
    gap: 12px;
  }
  .tete p {
    max-width: 60ch;
    margin-top: 4px;
  }
  .actions {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
  }
  .message {
    color: var(--encre-douce);
  }
  .liste {
    list-style: none;
    margin: 0;
    padding: 0;
    background: var(--carte);
    border: 1px solid var(--ligne);
    border-radius: var(--rayon);
  }
  .liste li + li {
    border-top: 1px solid var(--ligne-interne);
  }
  .liste a {
    display: grid;
    grid-template-columns: 64px 1fr auto 18px;
    align-items: center;
    gap: 12px;
    padding: 12px 18px;
    min-height: var(--cible-min);
    text-decoration: none;
    color: inherit;
  }
  .liste a:hover .titre {
    text-decoration: underline;
    text-decoration-color: var(--rouge);
  }
  .genre {
    font-size: var(--taille-petit);
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--gris);
  }
  .titre {
    font-weight: 600;
  }
  .vide {
    background: var(--carte);
    border: 1px dashed var(--ligne);
    border-radius: var(--rayon);
    padding: 20px 22px;
    display: flex;
    flex-direction: column;
    gap: 6px;
  }
  @media (max-width: 720px) {
    .liste a {
      grid-template-columns: 1fr 18px;
    }
    .genre,
    .liste a .petit {
      grid-column: 1;
    }
  }
</style>
