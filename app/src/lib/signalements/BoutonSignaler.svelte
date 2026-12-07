<!--
  « Signaler » : un lien discret (drapeau au trait) sur un exercice, un QCM, une carte ou une fiche.
  Ouvre une petite fenêtre : motif, commentaire libre. Le signalement reste sur l'ordinateur ;
  la liste se consulte et s'exporte dans « Mes signalements ».
  Les touches tapées dans la fenêtre ne remontent pas aux raccourcis de l'écran (carte : Espace, 1 à 4).
-->
<script lang="ts">
  import { tick } from 'svelte';
  import { app } from '$lib/etat/app.svelte';
  import { identifiant } from '$lib/outils/id';
  import type { MotifSignalement } from '$lib/types';
  import Bouton from '$lib/ui/Bouton.svelte';
  import Icone from '$lib/ui/Icone.svelte';
  import { COMMENTAIRE_MAX, decrireContenu, MOTIFS, nouveauSignalement, signalementsSur, type ObjetSignale } from './signalements';

  let { objet, titre }: { objet: ObjetSignale; /** Titre lisible, si le contenu n'est pas dans la base. */ titre?: string } = $props();

  let fenetre = $state<HTMLDialogElement>();
  let motif = $state<MotifSignalement | null>(null);
  let commentaire = $state('');
  let enregistre = $state(false);
  const deja = $derived(signalementsSur(app.signalements, objet).length);
  const uid = $props.id();

  async function ouvrir() {
    motif = null;
    commentaire = '';
    enregistre = false;
    fenetre?.showModal();
    await tick();
    fenetre?.querySelector<HTMLInputElement>('input[type=radio]')?.focus();
  }

  function fermer() {
    fenetre?.close();
  }

  async function enregistrer(e: SubmitEvent) {
    e.preventDefault();
    if (!motif) return;
    const titreLisible = decrireContenu(app.base, objet)?.titre ?? titre ?? objet.id;
    await app.enregistrerSignalement(nouveauSignalement(identifiant('sig'), objet, titreLisible, motif, commentaire, new Date().toISOString()));
    enregistre = true;
    await tick();
    fenetre?.querySelector<HTMLElement>('.merci button')?.focus();
  }
</script>

<button type="button" class="signaler" onclick={ouvrir} title="Signaler un problème sur ce contenu">
  <Icone nom="drapeau" taille={16} />
  <span>{deja ? 'Signalé' : 'Signaler'}</span>
</button>

<dialog bind:this={fenetre} class="fenetre" aria-labelledby="{uid}-t" onclose={() => (enregistre = false)} onkeydown={(e) => e.stopPropagation()}>
  {#if enregistre}
    <div class="merci" role="status">
      <h2 id="{uid}-t">C'est noté</h2>
      <p>Ton signalement est gardé sur cet ordinateur. Rien n'est envoyé : tu peux exporter la liste pour la transmettre.</p>
      <div class="actions">
        <Bouton petit onclick={fermer}>Fermer</Bouton>
        <Bouton variante="lien" petit href="/signalements" onclick={fermer}>Voir mes signalements</Bouton>
      </div>
    </div>
  {:else}
    <form onsubmit={enregistrer}>
      <h2 id="{uid}-t">Signaler ce contenu</h2>
      <fieldset>
        <legend>Qu'est-ce qui ne va pas ?</legend>
        {#each MOTIFS as m (m.valeur)}
          <label class="motif">
            <input type="radio" name="{uid}-motif" value={m.valeur} bind:group={motif} />
            {m.libelle}
          </label>
        {/each}
      </fieldset>
      <label for="{uid}-c" class="etiquette">Ton commentaire <span class="discret">(facultatif)</span></label>
      <textarea id="{uid}-c" rows="3" maxlength={COMMENTAIRE_MAX} bind:value={commentaire} placeholder="Ce que tu as remarqué : une ligne, une notion qui manque…"></textarea>
      <p class="discret petit">Le signalement reste sur cet ordinateur. Rien n'est envoyé.</p>
      <div class="actions">
        <Bouton type="submit" petit disabled={!motif}>Enregistrer</Bouton>
        <Bouton variante="lien" petit onclick={fermer}>Annuler</Bouton>
      </div>
    </form>
  {/if}
</dialog>

<style>
  .signaler {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    min-height: var(--cible-min);
    min-width: var(--cible-min);
    padding: 0 8px;
    border: 0;
    background: none;
    border-radius: var(--rayon-mini);
    color: var(--gris);
    font-size: var(--taille-petit);
  }
  .signaler:hover {
    color: var(--encre);
    text-decoration: underline;
    text-underline-offset: 3px;
  }
  .signaler:focus-visible {
    outline: 3px solid var(--rouge);
    outline-offset: 1px;
  }
  .fenetre {
    width: min(460px, calc(100vw - 32px));
    padding: 22px 24px;
    border: 1px solid var(--ligne);
    border-radius: var(--rayon);
    background: var(--carte);
    color: var(--encre);
    box-shadow: 0 18px 40px var(--ombre-feuille);
  }
  .fenetre::backdrop {
    background: var(--ombre-sol);
  }
  h2 {
    font-size: 22px;
    margin-bottom: 10px;
  }
  form,
  .merci {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  fieldset {
    border: 0;
    margin: 0;
    padding: 0;
    display: flex;
    flex-direction: column;
  }
  legend {
    font-weight: 600;
    margin-bottom: 4px;
  }
  .motif {
    display: flex;
    align-items: center;
    gap: 10px;
    min-height: var(--cible-min);
    cursor: pointer;
  }
  .motif input {
    width: 18px;
    height: 18px;
    accent-color: var(--encre);
  }
  .etiquette {
    font-weight: 600;
  }
  textarea {
    font: inherit;
    color: inherit;
    resize: vertical;
    padding: 8px 10px;
    border: 1px solid var(--bordure-douce);
    border-radius: var(--rayon-mini);
    background: var(--feuille);
  }
  textarea:focus-visible {
    outline: 2px solid var(--rouge);
    outline-offset: 1px;
  }
  .actions {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 10px;
  }
</style>
