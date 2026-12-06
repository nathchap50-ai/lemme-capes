<!--
  Panneau « Demander » (docs/06) : une conversation avec l'assistant sur ce que le candidat regarde.
  Le fil est gardé par Lemme (collection `conversations`) et repris à chaque message ; le fournisseur ne garde rien.
  Ce qui part : le contenu de l'objet, la question, les derniers échanges ; la réponse en cours et l'historique
  personnel seulement si le candidat les coche. De nouvelles pièces se confirment avant l'envoi.
-->
<script lang="ts">
  import { tick } from 'svelte';
  import { app } from '$lib/etat/app.svelte';
  import { identifiant } from '$lib/outils/id';
  import type { Conversation, MessageConversation } from '$lib/types';
  import Bouton from '$lib/ui/Bouton.svelte';
  import Contenu from '$lib/ui/Contenu.svelte';
  import EtiquetteOrigine from '$lib/ui/EtiquetteOrigine.svelte';
  import Icone from '$lib/ui/Icone.svelte';
  import { indiceDonneLaSolution } from './analyse';
  import ConfirmationEnvoi from './ConfirmationEnvoi.svelte';
  import { NOMS_FOURNISSEURS, type ElementEnvoye, type FournisseurActif, type RequeteIA } from './contrat';
  import { construireRequeteConversation, contexteObjet, conversationSur, nouvelleConversation, piecesNouvelles, QUESTION_MAX, resumeHistorique } from './conversation';
  import { demande } from './demander.svelte';
  import { assistant } from './etat.svelte';
  import type { MotifConfirmation } from './garde-fous';

  const ouverte = $derived(demande.ouverte);
  const contexte = $derived(ouverte ? contexteObjet(app.base, ouverte.objet, ouverte.phase, app.erreurs) : undefined);
  const nom = $derived(assistant.fournisseur ? NOMS_FOURNISSEURS[assistant.fournisseur] : "l'assistant");

  /** Le fil affiché : celui qu'on a commencé ici, sinon le dernier sur cet objet. */
  let fil = $state<Conversation | null>(null);
  let question = $state('');
  let joindreReponse = $state(false);
  let joindreHistorique = $state(false);
  let enCours = $state(false);
  let probleme = $state<{ message: string; reglages: boolean } | null>(null);
  let confirmation = $state<{ requete: RequeteIA; motif: MotifConfirmation; fournisseur: FournisseurActif; nouvelles: ElementEnvoye[] } | null>(null);
  /** Réponses masquées que le candidat a choisi d'afficher quand même. */
  let devoilees = $state<Record<number, boolean>>({});
  let champ = $state<HTMLTextAreaElement>();
  let liste = $state<HTMLElement>();

  const historique = $derived(contexte ? resumeHistorique(app.base, contexte.notions, app.tentatives, app.erreurs) : undefined);

  // À chaque ouverture : reprendre le fil de cet objet, remettre le formulaire à zéro.
  $effect(() => {
    const o = demande.ouverte;
    if (!o) return;
    void assistant.demarrer();
    fil = o.nouvelle ? null : (conversationSur(Object.values(app.conversations), o.objet) ?? null);
    question = '';
    joindreReponse = false;
    joindreHistorique = false;
    probleme = null;
    confirmation = null;
    devoilees = {};
    tick().then(() => {
      champ?.focus();
      descendre();
    });
  });

  function descendre() {
    if (liste) liste.scrollTop = liste.scrollHeight;
  }

  const maintenant = () => new Date().toISOString();

  function requete(texte: string): RequeteIA | null {
    if (!contexte || !ouverte) return null;
    return construireRequeteConversation({
      contexte,
      messages: fil?.messages ?? [],
      question: texte,
      phase: ouverte.phase,
      reponse: joindreReponse ? ouverte.reponse : undefined,
      historique: joindreHistorique ? historique : undefined
    });
  }

  async function envoyer(texte = question, confirme = false) {
    const t = texte.trim();
    if (!t || enCours || !ouverte || !contexte) return;
    const r = confirmation?.requete ?? requete(t);
    if (!r) return;
    probleme = null;
    const nouvelles = piecesNouvelles(r, fil?.piecesAcceptees ?? []);
    enCours = true;
    const issue = await assistant.service.converser(r, nouvelles, { confirme });
    enCours = false;
    if (issue.statut === 'confirmation') {
      question = t;
      confirmation = { requete: r, motif: issue.motif, fournisseur: issue.fournisseur, nouvelles };
      return;
    }
    confirmation = null;
    if (issue.statut === 'indisponible') {
      question = t;
      probleme = { message: issue.detail && issue.raison === 'erreur' ? `${issue.message} (${issue.detail})` : issue.message, reglages: ['non-connecte', 'reconnexion', 'non-eligible', 'plafond'].includes(issue.raison) };
      return;
    }
    if (issue.reponse.action !== 'conversation') return;
    const instant = maintenant();
    const base = fil ?? nouvelleConversation(identifiant('conv'), ouverte.objet, contexte.titre, instant);
    // Pendant un exercice, une réponse qui livre la solution est masquée (même règle que les indices).
    const exercice = contexte.exerciceId ? app.base.activites.get(contexte.exerciceId) : undefined;
    const fuite = ouverte.phase === 'travail' && exercice && 'titre' in exercice ? indiceDonneLaSolution(issue.reponse.texte, exercice) : undefined;
    const messages: MessageConversation[] = [
      ...base.messages,
      { role: 'candidat', texte: t, instant },
      { role: 'assistant', texte: issue.reponse.texte, instant: maintenant(), relances: issue.reponse.relances, masquee: fuite ? true : undefined }
    ];
    const acceptees = [...new Set([...base.piecesAcceptees, ...r.elements.map((e) => e.libelle)])];
    fil = { ...base, titre: contexte.titre, messages, piecesAcceptees: acceptees, majLe: maintenant() };
    await app.enregistrerConversation(fil);
    question = '';
    await tick();
    descendre();
    champ?.focus();
  }

  function touche(e: KeyboardEvent) {
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
      e.preventDefault();
      void envoyer();
    }
  }

  function clavierPanneau(e: KeyboardEvent) {
    if (e.key === 'Escape' && !confirmation) {
      e.stopPropagation();
      demande.fermer();
    }
  }

  function recommencer() {
    fil = null;
    question = '';
    probleme = null;
    champ?.focus();
  }

  const derniere = $derived(fil?.messages.at(-1));
</script>

{#if ouverte}
  <div class="panneau" role="dialog" tabindex="-1" aria-modal="false" aria-labelledby="t-demander" onkeydown={clavierPanneau}>
    <header class="tete">
      <div>
        <p class="surtitre">Demander à {nom}</p>
        <h2 id="t-demander">{contexte?.titre ?? 'Contenu introuvable'}</h2>
      </div>
      <button type="button" class="fermer" onclick={() => demande.fermer()} aria-label="Fermer le panneau">
        <Icone nom="croix" taille={20} />
      </button>
    </header>

    <div class="fil" bind:this={liste} aria-live="polite">
      {#if !contexte}
        <p class="discret">Ce contenu n'existe plus dans Lemme.</p>
      {:else if !fil?.messages.length}
        <p class="discret">
          Pose une question sur {ouverte.objet.type === 'notion' ? 'cette fiche' : ouverte.objet.type === 'erreur' ? 'cette erreur' : 'cette activité'} :
          une notion à éclaircir, un exemple, un lien avec une autre partie du programme.
          {#if ouverte.phase === 'travail' && contexte.exerciceId}Tant que tu cherches, l'assistant te guide sans donner la solution.{/if}
        </p>
      {:else}
        {#each fil.messages as m, i (i)}
          {#if m.role === 'candidat'}
            <div class="question"><Contenu source={m.texte} /></div>
          {:else}
            <div class="reponse">
              <EtiquetteOrigine origine="ia" />
              {#if m.masquee && !devoilees[i]}
                <p class="discret">Cette réponse donnait la solution : elle est masquée tant que tu cherches.</p>
                <Bouton variante="lien" petit onclick={() => (devoilees = { ...devoilees, [i]: true })}>L'afficher quand même</Bouton>
              {:else}
                <Contenu source={m.texte} />
              {/if}
            </div>
          {/if}
        {/each}
      {/if}
      {#if enCours && !confirmation}<p class="attente" role="status">{nom} répond… En général moins d'une minute.</p>{/if}
    </div>

    {#if derniere?.role === 'assistant' && derniere.relances?.length && !enCours}
      <div class="relances" role="group" aria-label="Questions proposées">
        {#each derniere.relances as r (r)}
          <Bouton variante="pastille" petit onclick={() => envoyer(r)}>{r}</Bouton>
        {/each}
      </div>
    {/if}

    {#if confirmation}
      <div class="confirmer">
        <ConfirmationEnvoi
          fournisseur={confirmation.fournisseur}
          elements={confirmation.requete.elements}
          motif={confirmation.motif}
          libelleAction="Ta question"
          envoyer={() => envoyer(question, true)}
          annuler={() => (confirmation = null)}
        />
      </div>
    {/if}

    {#if probleme}
      <p class="probleme" role="alert">
        {probleme.message}
        {#if probleme.reglages}<a href="/reglages#assistant" onclick={() => demande.fermer()}>Ouvrir les réglages de l'assistant</a>{/if}
      </p>
    {/if}

    {#if contexte}
      <form class="saisie" onsubmit={(e) => { e.preventDefault(); void envoyer(); }}>
        <label for="q-demander" class="visuellement-cache">Ta question</label>
        <textarea
          id="q-demander"
          rows="3"
          maxlength={QUESTION_MAX}
          bind:this={champ}
          bind:value={question}
          onkeydown={touche}
          disabled={enCours || !!confirmation}
          placeholder="Ta question… (formules entre $ $)"
        ></textarea>
        <div class="options">
          {#if ouverte.reponse?.trim()}
            <label class="case"><input type="checkbox" bind:checked={joindreReponse} /> Joindre ma réponse</label>
          {/if}
          {#if historique}
            <label class="case"><input type="checkbox" bind:checked={joindreHistorique} /> Joindre mon historique sur cette notion</label>
          {/if}
        </div>
        <div class="actions">
          <Bouton type="submit" disabled={!question.trim() || enCours || !!confirmation}>Envoyer</Bouton>
          {#if fil?.messages.length}<Bouton variante="lien" petit onclick={recommencer}>Nouvelle conversation</Bouton>{/if}
          <a class="tout petit" href="/echanges" onclick={() => demande.fermer()}>Mes échanges</a>
        </div>
      </form>
    {/if}
  </div>
{/if}

<style>
  .panneau {
    position: fixed;
    top: 0;
    right: 0;
    bottom: 0;
    z-index: 50;
    width: min(460px, 100vw);
    display: flex;
    flex-direction: column;
    background: var(--carte);
    border-left: 1px solid var(--ligne);
    box-shadow: -12px 0 32px var(--ombre-feuille);
    animation: entre var(--duree) var(--courbe);
  }
  .tete {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 12px;
    padding: 18px 20px 12px;
    border-bottom: 1px solid var(--ligne);
  }
  h2 {
    font-size: 22px;
    line-height: 1.2;
    margin-top: 2px;
  }
  .fermer {
    min-width: var(--cible-min);
    min-height: var(--cible-min);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    border-radius: var(--rayon-mini);
    color: var(--encre-douce);
  }
  .fermer:hover {
    color: var(--encre);
    background: var(--feuille);
  }
  .fermer:focus-visible {
    outline: 3px solid var(--rouge);
    outline-offset: 1px;
  }
  .fil {
    flex: 1;
    overflow-y: auto;
    padding: 16px 20px;
    display: flex;
    flex-direction: column;
    gap: 14px;
  }
  .question {
    align-self: flex-end;
    max-width: 88%;
    background: var(--feuille);
    border: 1px solid var(--ligne);
    border-radius: var(--rayon-petit);
    padding: 8px 12px;
  }
  .reponse {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 6px;
    border-left: 2px solid var(--encre);
    padding-left: 12px;
  }
  .attente {
    font-size: 14px;
    color: var(--encre-douce);
  }
  .relances {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    padding: 0 20px 10px;
  }
  .confirmer {
    padding: 0 20px 10px;
    max-height: 50vh;
    overflow-y: auto;
  }
  .probleme {
    margin: 0 20px 10px;
    padding: 8px 12px;
    border-left: 3px solid var(--rouge);
    font-size: 14px;
    display: flex;
    flex-direction: column;
    gap: 4px;
  }
  .saisie {
    border-top: 1px solid var(--ligne);
    padding: 12px 20px 16px;
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  textarea {
    font: inherit;
    color: inherit;
    resize: vertical;
    min-height: 72px;
    padding: 8px 10px;
    border: 1px solid var(--bordure-douce);
    border-radius: var(--rayon-mini);
    background: var(--feuille);
  }
  textarea:focus-visible {
    outline: 2px solid var(--rouge);
    outline-offset: 1px;
  }
  .options {
    display: flex;
    flex-direction: column;
    gap: 2px;
    font-size: 14px;
  }
  .case {
    display: flex;
    align-items: center;
    gap: 8px;
    min-height: 32px;
  }
  .actions {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 10px;
  }
  .tout {
    margin-left: auto;
    color: var(--encre-douce);
  }
  @keyframes entre {
    from {
      transform: translateX(24px);
      opacity: 0;
    }
  }
</style>
