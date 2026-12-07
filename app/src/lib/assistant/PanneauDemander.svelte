<!--
  Panneau « Demander » (docs/06 § 6.8) : une conversation sur ce que le candidat regarde.
  Panneau latéral qu'on agrandit en page (pleine largeur, au-dessus de l'écran en cours) sans perdre le fil.

  - Le fil est gardé par Lemme (collection `conversations`) et repris à chaque message ; le fournisseur ne garde rien.
  - Ce qui part : le contenu de l'objet, la question, les derniers échanges ; la réponse en cours et l'historique
    personnel seulement si le candidat les coche. De nouvelles pièces se confirment avant l'envoi.
  - La réponse s'affiche au fil de l'eau ; la réponse complète, vérifiée, est seule enregistrée.
  - Sans assistant connecté : explication courte, et « Copier la question et ouvrir ChatGPT » (même contenu),
    puis « Coller la réponse » pour la garder dans le fil.
-->
<script lang="ts">
  import { tick } from 'svelte';
  import { app } from '$lib/etat/app.svelte';
  import { identifiant } from '$lib/outils/id';
  import { ouvrirLien } from '$lib/outils/systeme';
  import type { Conversation, Exercice, MessageConversation } from '$lib/types';
  import Bouton from '$lib/ui/Bouton.svelte';
  import Contenu from '$lib/ui/Contenu.svelte';
  import EtiquetteOrigine from '$lib/ui/EtiquetteOrigine.svelte';
  import Icone from '$lib/ui/Icone.svelte';
  import { indiceDonneLaSolution } from './analyse';
  import ConfirmationEnvoi from './ConfirmationEnvoi.svelte';
  import { NOMS_FOURNISSEURS, type ElementEnvoye, type FournisseurActif, type RequeteIA } from './contrat';
  import { construireRequeteConversation, contexteObjet, conversationSur, nouvelleConversation, piecesNouvelles, QUESTION_MAX, resumeHistorique, type EntreeConversation } from './conversation';
  import { ADRESSE_CHATGPT, copierTexte, normaliserReponseCollee, REPONSE_COLLEE_MAX, texteACopier } from './copier';
  import { demande } from './demander.svelte';
  import { assistant } from './etat.svelte';
  import { texteAffichable, texteEnCours } from './flux';
  import type { MotifConfirmation } from './garde-fous';

  const ouverte = $derived(demande.ouverte);
  const grand = $derived(demande.grand);
  const contexte = $derived(ouverte ? contexteObjet(app.base, ouverte.objet, ouverte.phase, app.erreurs) : undefined);
  /** Un assistant est choisi : les questions partent depuis Lemme. Sinon, copie vers ChatGPT. */
  const connecte = $derived(!!assistant.fournisseur);
  const nom = $derived(assistant.fournisseur ? NOMS_FOURNISSEURS[assistant.fournisseur] : "l'assistant");
  const mac = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.userAgent);

  /** Le fil affiché : celui qu'on a commencé ici, sinon celui demandé, sinon le dernier sur cet objet. */
  let fil = $state<Conversation | null>(null);
  let question = $state('');
  let joindreReponse = $state(false);
  let joindreHistorique = $state(false);
  let probleme = $state<{ message: string; reglages: boolean } | null>(null);
  let confirmation = $state<{ requete: RequeteIA; motif: MotifConfirmation; fournisseur: FournisseurActif; nouvelles: ElementEnvoye[] } | null>(null);
  /** Réponses masquées que le candidat a choisi d'afficher quand même. */
  let devoilees = $state<Record<number, boolean>>({});

  /** Question en route : affichée tout de suite, avec la réponse qui arrive au fil de l'eau. */
  let envoi = $state<{ question: string; brut: string; retenue: boolean } | null>(null);
  /** Annonce discrète pour les lecteurs d'écran (pas chaque morceau). */
  let annonce = $state('');

  /** « Copier la question et ouvrir ChatGPT » : aperçu, puis réponse à coller. */
  let copie = $state<{ question: string; texte: string; etape: 'apercu' | 'coller'; echec: boolean } | null>(null);
  let collee = $state('');

  let champ = $state<HTMLTextAreaElement>();
  let liste = $state<HTMLElement>();
  let racine = $state<HTMLElement>();
  /** Le défilement suit la réponse tant que le candidat n'est pas remonté lire plus haut. */
  let suivre = true;

  const historique = $derived(contexte ? resumeHistorique(app.base, contexte.notions, app.tentatives, app.erreurs) : undefined);
  const exercice = $derived.by((): Exercice | undefined => {
    const a = contexte?.exerciceId ? app.base.activites.get(contexte.exerciceId) : undefined;
    return a && 'titre' in a ? a : undefined;
  });
  const enTravail = $derived(ouverte?.phase === 'travail' && !!exercice);
  const enCours = $derived(!!envoi);
  const apercu = $derived(envoi ? texteAffichable(texteEnCours(envoi.brut)) : '');
  const derniere = $derived(fil?.messages.at(-1));
  const typeObjet = $derived(ouverte?.objet.type === 'notion' ? 'cette fiche' : ouverte?.objet.type === 'erreur' ? 'cette erreur' : 'cette activité');

  // À chaque ouverture : reprendre le fil demandé, remettre le formulaire à zéro.
  $effect(() => {
    const o = demande.ouverte;
    if (!o) return;
    void assistant.demarrer();
    const vise = o.conversationId ? app.conversations[o.conversationId] : undefined;
    fil = vise ?? (o.nouvelle ? null : (conversationSur(Object.values(app.conversations), o.objet) ?? null));
    question = '';
    joindreReponse = false;
    joindreHistorique = false;
    probleme = null;
    confirmation = null;
    devoilees = {};
    copie = null;
    collee = '';
    suivre = true;
    tick().then(() => {
      champ?.focus();
      descendre(true);
    });
  });

  function descendre(force = false) {
    if (liste && (force || suivre)) liste.scrollTop = liste.scrollHeight;
  }

  function surDefilement() {
    if (!liste) return;
    suivre = liste.scrollHeight - liste.scrollTop - liste.clientHeight < 80;
  }

  const maintenant = () => new Date().toISOString();

  function entree(texte: string): EntreeConversation | null {
    if (!contexte || !ouverte) return null;
    return {
      contexte,
      messages: fil?.messages ?? [],
      question: texte,
      phase: ouverte.phase,
      reponse: joindreReponse ? ouverte.reponse : undefined,
      historique: joindreHistorique ? historique : undefined
    };
  }

  async function ajouterAuFil(q: string, reponse: Omit<MessageConversation, 'role' | 'instant'>, pieces: string[]) {
    if (!ouverte || !contexte) return;
    const instant = maintenant();
    const base = fil ?? nouvelleConversation(identifiant('conv'), ouverte.objet, contexte.titre, instant);
    const messages: MessageConversation[] = [...base.messages, { role: 'candidat', texte: q, instant }, { role: 'assistant', instant: maintenant(), ...reponse }];
    const acceptees = [...new Set([...base.piecesAcceptees, ...pieces])];
    fil = { ...base, titre: contexte.titre, messages, piecesAcceptees: acceptees, majLe: maintenant() };
    await app.enregistrerConversation(fil);
  }

  async function envoyer(texte = question, confirme = false) {
    const t = texte.trim();
    if (!t || enCours || !ouverte || !contexte) return;
    if (!connecte) {
      preparerCopie(t);
      return;
    }
    const e = entree(t);
    const r = confirmation?.requete ?? (e ? construireRequeteConversation(e) : null);
    if (!r) return;
    confirmation = null;
    probleme = null;
    copie = null;
    const nouvelles = piecesNouvelles(r, fil?.piecesAcceptees ?? []);
    envoi = { question: t, brut: '', retenue: false };
    question = '';
    annonce = '';
    suivre = true;
    await tick();
    descendre(true);
    const issue = await assistant.service.converser(r, nouvelles, {
      confirme,
      surMorceau: (m) => {
        if (!envoi) return;
        const brut = envoi.brut + m;
        // Pendant la recherche, une réponse qui commence à livrer la solution n'est plus montrée en direct.
        const retenue = envoi.retenue || (enTravail && !!exercice && !!indiceDonneLaSolution(texteEnCours(brut), exercice));
        envoi = { ...envoi, brut, retenue };
        void tick().then(() => descendre());
      }
    });
    envoi = null;
    if (issue.statut === 'confirmation') {
      question = t;
      confirmation = { requete: r, motif: issue.motif, fournisseur: issue.fournisseur, nouvelles };
      return;
    }
    if (issue.statut === 'indisponible') {
      question = t;
      probleme = {
        message: issue.detail && issue.raison === 'erreur' ? `${issue.message} (${issue.detail})` : issue.message,
        reglages: ['non-connecte', 'reconnexion', 'non-eligible', 'plafond'].includes(issue.raison)
      };
      return;
    }
    if (issue.reponse.action !== 'conversation') return;
    // Pendant un exercice, une réponse qui livre la solution est masquée (même règle que les indices).
    const fuite = enTravail && exercice ? indiceDonneLaSolution(issue.reponse.texte, exercice) : undefined;
    await ajouterAuFil(t, { texte: issue.reponse.texte, relances: issue.reponse.relances, masquee: fuite ? true : undefined }, r.elements.map((x) => x.libelle));
    annonce = `Réponse de ${nom} reçue.`;
    await tick();
    descendre();
    champ?.focus();
  }

  /* ------------------------- Copier la question et ouvrir ChatGPT ------------------------- */

  function preparerCopie(texte = question) {
    const t = texte.trim();
    const e = t ? entree(t) : null;
    if (!e) {
      champ?.focus();
      return;
    }
    probleme = null;
    copie = { question: t, texte: texteACopier(e), etape: 'apercu', echec: false };
    void tick().then(() => racine?.querySelector<HTMLElement>('.copie .apercu')?.focus());
  }

  async function copierEtOuvrir() {
    if (!copie) return;
    const ok = await copierTexte(copie.texte);
    if (!ok) {
      copie = { ...copie, echec: true };
      return;
    }
    copie = { ...copie, etape: 'coller', echec: false };
    await ouvrirLien(ADRESSE_CHATGPT);
    await tick();
    racine?.querySelector<HTMLTextAreaElement>('#colle-demander')?.focus();
  }

  async function garderReponse() {
    if (!copie || !collee.trim()) return;
    await ajouterAuFil(copie.question, { texte: normaliserReponseCollee(collee), collee: true }, []);
    copie = null;
    collee = '';
    question = '';
    await tick();
    descendre(true);
    champ?.focus();
  }

  function fermerCopie() {
    copie = null;
    void tick().then(() => champ?.focus());
  }

  /* --------------------------------------- Clavier --------------------------------------- */

  function touche(e: KeyboardEvent) {
    // Entrée envoie, Maj+Entrée va à la ligne (et jamais pendant la saisie d'un caractère composé).
    if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) {
      e.preventDefault();
      if (connecte) void envoyer();
      else preparerCopie();
    }
  }

  function clavierPanneau(e: KeyboardEvent) {
    e.stopPropagation();
    if (e.key === 'Escape' && !confirmation) demande.fermer();
  }

  function recommencer() {
    fil = null;
    question = '';
    probleme = null;
    copie = null;
    champ?.focus();
  }

  function basculer() {
    demande.grand = !demande.grand;
    void tick().then(() => {
      descendre(true);
      champ?.focus();
    });
  }
</script>

{#if ouverte}
  <div
    class="conversation"
    class:grand
    class:quadrille={grand}
    role="dialog"
    tabindex="-1"
    aria-modal={grand}
    aria-labelledby="t-demander"
    bind:this={racine}
    onkeydown={clavierPanneau}
  >
    <header class="tete">
      <div class="colonne tete-texte">
        <div>
          <p class="surtitre">{connecte ? `Demander à ${nom}` : 'Poser une question'}</p>
          <h2 id="t-demander"><Contenu source={contexte?.titre ?? 'Contenu introuvable'} enLigne /></h2>
        </div>
        <div class="outils">
          <button type="button" class="outil" onclick={basculer} aria-label={grand ? 'Réduire en panneau' : 'Agrandir en page'} title={grand ? 'Réduire en panneau' : 'Agrandir en page'}>
            <Icone nom={grand ? 'reduire' : 'agrandir'} taille={18} />
          </button>
          <button type="button" class="outil" onclick={() => demande.fermer()} aria-label="Fermer" title="Fermer">
            <Icone nom="croix" taille={20} />
          </button>
        </div>
      </div>
    </header>

    <div class="fil" bind:this={liste} onscroll={surDefilement} aria-busy={enCours}>
      <div class="colonne messages">
        {#if !contexte}
          <p class="discret">Ce contenu n'existe plus dans Lemme.</p>
        {:else if !fil?.messages.length && !envoi}
          <div class="accueil">
            <p>
              Pose une question sur {typeObjet} : une notion à éclaircir, un exemple, un lien avec une autre partie du programme.
              {#if enTravail}Tant que tu cherches, l'assistant te guide sans donner la solution.{/if}
            </p>
            {#if !connecte}
              <div class="sans-assistant">
                <p class="surtitre">Pas encore d'assistant connecté</p>
                <p>Deux façons d'avoir une réponse :</p>
                <ul>
                  <li>
                    <strong>Connecter ChatGPT ou Claude</strong> dans les réglages, avec ton abonnement : les réponses s'affichent ici.
                    <a href="/reglages#assistant" onclick={() => demande.fermer()}>Ouvrir les réglages</a>
                  </li>
                  <li>
                    <strong>Copier la question et ouvrir ChatGPT</strong> : écris ta question ci-dessous. Lemme la prépare avec le contenu affiché,
                    tu la colles dans ChatGPT (un compte gratuit suffit), puis tu peux recoller la réponse ici pour la garder.
                  </li>
                </ul>
              </div>
            {/if}
          </div>
        {:else}
          {#each fil?.messages ?? [] as m, i (i)}
            {#if m.role === 'candidat'}
              <div class="question"><Contenu source={m.texte} /></div>
            {:else}
              <article class="reponse">
                <p class="signature">
                  <EtiquetteOrigine origine="ia" />
                  {#if m.collee}<span class="discret petit">collée depuis ChatGPT</span>{/if}
                </p>
                {#if m.masquee && !devoilees[i]}
                  <p class="discret">Cette réponse donnait la solution : elle est masquée tant que tu cherches.</p>
                  <Bouton variante="lien" petit onclick={() => (devoilees = { ...devoilees, [i]: true })}>L'afficher quand même</Bouton>
                {:else}
                  <Contenu source={m.texte} />
                {/if}
              </article>
            {/if}
          {/each}
        {/if}

        {#if envoi}
          <div class="question"><Contenu source={envoi.question} /></div>
          <article class="reponse en-cours">
            <p class="signature"><EtiquetteOrigine origine="ia" /></p>
            {#if envoi.retenue}
              <p class="discret">{nom} répond… La réponse semble donner la solution : elle s'affichera masquée.</p>
            {:else if apercu}
              <div class="direct"><Contenu source={apercu} /></div>
            {:else}
              <p class="attente">{nom} lit ta question<span class="plume" aria-hidden="true"></span></p>
            {/if}
          </article>
        {/if}
      </div>
    </div>
    <p class="visuellement-cache" role="status">{enCours ? `${nom} répond.` : annonce}</p>

    {#if derniere?.role === 'assistant' && derniere.relances?.length && !enCours && !copie}
      <div class="colonne relances" role="group" aria-label="Questions proposées">
        {#each derniere.relances as r (r)}
          <button type="button" class="relance" onclick={() => (connecte ? envoyer(r) : preparerCopie(r))}><Contenu source={r} enLigne /></button>
        {/each}
      </div>
    {/if}

    {#if confirmation}
      <div class="colonne confirmer">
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
      <p class="colonne probleme" role="alert">
        {probleme.message}
        {#if probleme.reglages}<a href="/reglages#assistant" onclick={() => demande.fermer()}>Ouvrir les réglages de l'assistant</a>{/if}
        <Bouton variante="lien" petit icone="copier" onclick={() => preparerCopie()}>Copier la question et ouvrir ChatGPT</Bouton>
      </p>
    {/if}

    {#if copie}
      <section class="colonne copie" aria-labelledby="t-copie">
        {#if copie.etape === 'apercu'}
          <h3 id="t-copie">Ce qui sera copié</h3>
          <p class="discret petit">
            Le contenu affiché et ta question, prêts à coller dans ChatGPT. Lemme n'envoie rien : c'est toi qui colles le texte, dans ton navigateur.
          </p>
          <pre class="apercu" tabindex="-1">{copie.texte}</pre>
          {#if copie.echec}
            <p class="probleme" role="alert">La copie n'a pas marché. Sélectionne le texte ci-dessus et copie-le ({mac ? '⌘C' : 'Ctrl+C'}).</p>
          {/if}
          <div class="actions">
            <Bouton icone="copier" onclick={copierEtOuvrir}>Copier et ouvrir ChatGPT</Bouton>
            <Bouton variante="lien" petit onclick={fermerCopie}>Modifier la question</Bouton>
          </div>
        {:else}
          <h3 id="t-copie">Question copiée</h3>
          <p class="discret petit">
            Dans ChatGPT, colle-la ({mac ? '⌘V' : 'Ctrl+V'}) et envoie-la. Pour garder la réponse avec cette conversation, copie-la et colle-la ici.
          </p>
          <label for="colle-demander" class="etiquette">Coller la réponse</label>
          <textarea id="colle-demander" rows="5" maxlength={REPONSE_COLLEE_MAX} bind:value={collee} placeholder="La réponse de ChatGPT…"></textarea>
          <div class="actions">
            <Bouton petit disabled={!collee.trim()} onclick={garderReponse}>Garder dans le fil</Bouton>
            <Bouton variante="lien" petit icone="externe" onclick={() => ouvrirLien(ADRESSE_CHATGPT)}>Rouvrir ChatGPT</Bouton>
            <Bouton variante="lien" petit onclick={() => copie && copierTexte(copie.texte)}>Recopier la question</Bouton>
            <Bouton variante="lien" petit onclick={fermerCopie}>Fermer</Bouton>
          </div>
        {/if}
      </section>
    {/if}

    {#if contexte && !copie}
      <form class="saisie" onsubmit={(e) => { e.preventDefault(); if (connecte) void envoyer(); else preparerCopie(); }}>
        <div class="colonne">
          <label for="q-demander" class="visuellement-cache">Ta question</label>
          <div class="zone">
            <textarea
              id="q-demander"
              rows={grand ? 3 : 2}
              maxlength={QUESTION_MAX}
              bind:this={champ}
              bind:value={question}
              onkeydown={touche}
              disabled={!!confirmation}
              placeholder="Ta question… (formules entre $ $)"
              aria-describedby="aide-demander"
            ></textarea>
            {#if connecte}
              <button type="submit" class="envoyer" disabled={!question.trim() || enCours || !!confirmation} aria-label="Envoyer" title="Envoyer (Entrée)">
                <Icone nom="envoyer" taille={20} epaisseur={2} />
              </button>
            {/if}
          </div>
          <p class="aide discret" id="aide-demander">Entrée pour {connecte ? 'envoyer' : 'préparer la copie'}, Maj+Entrée pour aller à la ligne.</p>
          {#if ouverte.reponse?.trim() || historique}
            <div class="options">
              {#if ouverte.reponse?.trim()}
                <label class="case"><input type="checkbox" bind:checked={joindreReponse} /> Joindre ma réponse</label>
              {/if}
              {#if historique}
                <label class="case"><input type="checkbox" bind:checked={joindreHistorique} /> Joindre mon historique sur cette notion</label>
              {/if}
            </div>
          {/if}
          <div class="actions">
            {#if connecte}
              <Bouton variante="lien" petit icone="copier" disabled={!question.trim() || enCours} onclick={() => preparerCopie()}>Copier pour ChatGPT</Bouton>
            {:else}
              <Bouton type="submit" icone="copier" disabled={!question.trim()}>Copier la question et ouvrir ChatGPT</Bouton>
            {/if}
            {#if fil?.messages.length}<Bouton variante="lien" petit onclick={recommencer}>Nouvelle conversation</Bouton>{/if}
            <a class="tout petit" href="/echanges" onclick={() => demande.fermer()}>Mes échanges</a>
          </div>
        </div>
      </form>
    {/if}
  </div>
{/if}

<style>
  .conversation {
    position: fixed;
    top: 0;
    right: 0;
    bottom: 0;
    z-index: 50;
    width: min(500px, 100vw);
    display: flex;
    flex-direction: column;
    background-color: var(--carte);
    border-left: 1px solid var(--ligne);
    box-shadow: -12px 0 32px var(--ombre-feuille);
    animation: entre var(--duree) var(--courbe);
  }
  .conversation.grand {
    left: 0;
    width: auto;
    border-left: 0;
    box-shadow: none;
    background-color: var(--papier);
    animation: apparait var(--duree) var(--courbe);
  }
  /* En page, tout s'aligne sur une colonne de lecture centrée. */
  .colonne {
    width: 100%;
  }
  .grand .colonne {
    max-width: 760px;
    margin-left: auto;
    margin-right: auto;
  }
  .tete {
    padding: 16px 20px 12px;
    border-bottom: 1px solid var(--ligne);
    background: var(--carte);
  }
  .grand .tete {
    padding: 18px var(--marge-page) 14px;
  }
  .tete-texte {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 12px;
  }
  h2 {
    font-size: 22px;
    line-height: 1.25;
    margin-top: 2px;
  }
  .grand h2 {
    font-size: 28px;
  }
  .outils {
    display: flex;
    gap: 2px;
    flex: 0 0 auto;
  }
  .outil {
    min-width: var(--cible-min);
    min-height: var(--cible-min);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    border: 0;
    background: none;
    border-radius: var(--rayon-mini);
    color: var(--encre-douce);
  }
  .outil:hover {
    color: var(--encre);
    background: var(--feuille);
  }
  .outil:focus-visible,
  .relance:focus-visible,
  .envoyer:focus-visible {
    outline: 3px solid var(--rouge);
    outline-offset: 1px;
  }
  .fil {
    flex: 1;
    overflow-y: auto;
    padding: 18px 20px;
  }
  .grand .fil {
    padding: 28px var(--marge-page);
  }
  .messages {
    display: flex;
    flex-direction: column;
    gap: 16px;
  }
  .accueil {
    display: flex;
    flex-direction: column;
    gap: 14px;
    color: var(--encre-douce);
  }
  .sans-assistant {
    background: var(--papier-clair);
    border: 1px solid var(--ligne);
    border-radius: var(--rayon-moyen);
    padding: 14px 16px;
    display: flex;
    flex-direction: column;
    gap: 6px;
    color: var(--encre);
  }
  .sans-assistant ul {
    margin: 0;
    padding-left: 20px;
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .question {
    align-self: flex-end;
    max-width: 85%;
    background: var(--feuille);
    border: 1px solid var(--ligne);
    border-radius: var(--rayon-petit);
    padding: 8px 14px;
  }
  .reponse {
    display: flex;
    flex-direction: column;
    gap: 6px;
    border-left: 2px solid var(--encre);
    padding: 2px 0 2px 14px;
  }
  .grand .reponse {
    background: var(--feuille);
    border: 1px solid var(--ligne);
    border-left: 3px solid var(--encre);
    border-radius: var(--rayon-petit);
    padding: 14px 18px;
    font-size: 16px;
  }
  .signature {
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .attente {
    color: var(--gris);
    font-size: 15px;
  }
  /* La plume : un trait d'encre qui clignote doucement au bout du texte, tant que la réponse arrive. */
  .plume,
  .direct :global(.contenu > :last-child::after) {
    content: '';
    display: inline-block;
    width: 2px;
    height: 1.05em;
    margin-left: 3px;
    vertical-align: -0.15em;
    background: var(--encre);
    animation: lemme-plume 1.1s steps(2, jump-none) infinite;
  }
  .relances {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    padding: 0 20px 10px;
  }
  .grand .relances {
    padding: 0 var(--marge-page) 12px;
  }
  .relance {
    min-height: var(--cible-min);
    padding: 8px 14px;
    border: 1px solid var(--bordure-douce);
    border-radius: 999px;
    background: var(--carte);
    color: var(--encre);
    text-align: left;
    font-size: 15px;
  }
  .relance:hover {
    border-color: var(--encre);
  }
  .confirmer {
    padding: 0 20px 10px;
    max-height: 50vh;
    overflow-y: auto;
  }
  .probleme {
    padding: 8px 12px;
    border-left: 3px solid var(--rouge);
    font-size: 14px;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 4px;
  }
  .conversation > .probleme {
    margin: 0 20px 10px;
    width: auto;
  }
  .grand > .probleme {
    margin: 0 auto 10px;
    width: min(760px, calc(100% - 2 * var(--marge-page)));
  }
  .copie {
    display: flex;
    flex-direction: column;
    gap: 8px;
    padding: 12px 20px 16px;
    border-top: 1px solid var(--ligne);
    background: var(--carte);
    max-height: 60vh;
    overflow-y: auto;
  }
  .grand .copie {
    padding: 14px var(--marge-page) 18px;
    max-width: none;
  }
  .grand .copie > :global(*) {
    width: 100%;
    max-width: 760px;
    margin-left: auto;
    margin-right: auto;
  }
  .copie h3 {
    font-size: 18px;
  }
  .apercu {
    margin: 0;
    max-height: 220px;
    overflow: auto;
    white-space: pre-wrap;
    word-break: break-word;
    font-family: var(--police-texte);
    font-size: 13px;
    line-height: 1.45;
    color: var(--encre-douce);
    background: var(--feuille);
    border: 1px dashed var(--bordure-douce);
    border-radius: var(--rayon-mini);
    padding: 10px 12px;
  }
  .apercu:focus-visible {
    outline: 2px solid var(--rouge);
    outline-offset: 1px;
  }
  .etiquette {
    font-weight: 600;
  }
  .saisie {
    border-top: 1px solid var(--ligne);
    padding: 12px 20px 14px;
    background: var(--carte);
  }
  .grand .saisie {
    padding: 14px var(--marge-page) 18px;
  }
  .saisie .colonne {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }
  .zone {
    position: relative;
  }
  textarea {
    width: 100%;
    font: inherit;
    color: inherit;
    resize: vertical;
    min-height: 64px;
    padding: 10px 12px;
    border: 1px solid var(--bordure-douce);
    border-radius: var(--rayon-petit);
    background: var(--feuille);
  }
  .zone textarea {
    padding-right: 58px;
  }
  textarea:focus-visible {
    outline: 2px solid var(--rouge);
    outline-offset: 1px;
  }
  .envoyer {
    position: absolute;
    right: 6px;
    bottom: 10px;
    width: var(--cible-min);
    height: var(--cible-min);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    border: 0;
    border-radius: var(--rayon-mini);
    background: var(--encre);
    color: var(--carte);
    transition: background var(--duree-courte) var(--courbe);
  }
  .envoyer:hover:not(:disabled) {
    background: var(--encre-survol);
  }
  .envoyer:disabled {
    opacity: 0.35;
    cursor: not-allowed;
  }
  .aide {
    font-size: 13px;
  }
  .options {
    display: flex;
    flex-wrap: wrap;
    gap: 2px 18px;
    font-size: 14px;
  }
  .case {
    display: flex;
    align-items: center;
    gap: 8px;
    min-height: 36px;
  }
  .actions {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px 12px;
  }
  .tout {
    margin-left: auto;
    color: var(--encre-douce);
    min-height: var(--cible-min);
    display: inline-flex;
    align-items: center;
  }
  @keyframes entre {
    from {
      transform: translateX(24px);
      opacity: 0;
    }
  }
  @keyframes apparait {
    from {
      opacity: 0;
    }
  }
  @keyframes -global-lemme-plume {
    50% {
      opacity: 0;
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .plume,
    .direct :global(.contenu > :last-child::after) {
      animation: none;
    }
  }
  :global([data-animations='reduites']) .plume,
  :global([data-animations='reduites']) .direct :global(.contenu > :last-child::after) {
    animation: none;
  }
</style>
