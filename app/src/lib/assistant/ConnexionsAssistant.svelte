<!--
  Section « Assistant » des réglages (docs/06) : choix de l'assistant, connexions (ChatGPT, Claude),
  garde-fous (confirmation des photos, plafond quotidien), demandes gardées et journal des envois.
  Lemme fonctionne entièrement sans assistant.
-->
<script lang="ts">
  import { onMount } from 'svelte';
  import { app } from '$lib/etat/app.svelte';
  import { formatCourt } from '$lib/outils/dates';
  import { ouvrirLien } from '$lib/outils/systeme';
  import type { ReglagesAssistant } from '$lib/types';
  import Bouton from '$lib/ui/Bouton.svelte';
  import { NOMS_FOURNISSEURS, type FournisseurActif } from './contrat';
  import { assistant } from './etat.svelte';
  import {
    annulerConnexionChatgpt,
    choisirModeleChatgpt,
    connecterChatgpt,
    deconnecterChatgpt,
    lireErreurNative,
    modelesChatgpt,
    ouvrirTerminalClaude,
    PAGE_INSTALLATION_CLAUDE,
    PAGE_USAGE_CHATGPT,
    type ModeleChatgpt
  } from './fournisseurs';
  import { jourDe, journalRecent, libelleAction } from './garde-fous';
  import ReponseAssistantVue from './ReponseAssistant.svelte';

  onMount(() => {
    void assistant.demarrer();
  });

  const r = $derived(app.reglages.assistant);
  const c = $derived(assistant.connexions);
  const service = assistant.service;

  function maj(m: Partial<ReglagesAssistant>) {
    return app.majReglages({ assistant: { ...app.reglages.assistant, ...m } });
  }

  type Message = { texte: string; erreur?: boolean };
  let messages = $state<Partial<Record<FournisseurActif, Message>>>({});
  let occupe = $state<string | null>(null);

  async function action(cle: string, f: () => Promise<void>) {
    occupe = cle;
    try {
      await f();
    } finally {
      occupe = null;
    }
  }

  /* ------------------------------ ChatGPT ------------------------------ */

  let modeles = $state<ModeleChatgpt[] | null>(null);

  function connecter(reconsentement = false) {
    return action('chatgpt-connexion', async () => {
      messages.chatgpt = { texte: 'Ton navigateur s’ouvre sur la page de connexion d’OpenAI. Reviens ici une fois connecté.' };
      try {
        await connecterChatgpt(reconsentement);
        await assistant.rafraichir();
        if (assistant.connexions.chatgpt.usagePlan) {
          messages.chatgpt = { texte: 'ChatGPT est connecté.' };
          if (r.fournisseur === 'aucun') await maj({ fournisseur: 'chatgpt' });
        } else {
          messages.chatgpt = { texte: "Tu es connecté, mais l'autorisation d'utiliser ton abonnement n'a pas été accordée.", erreur: true };
        }
      } catch (e) {
        messages.chatgpt = { texte: lireErreurNative(e).message || 'La connexion n’a pas abouti.', erreur: true };
        await assistant.rafraichir();
      }
    });
  }

  async function annuler() {
    await annulerConnexionChatgpt();
  }

  function deconnecter() {
    return action('chatgpt-deconnexion', async () => {
      try {
        const res = await deconnecterChatgpt();
        messages.chatgpt = res.revoque
          ? { texte: 'ChatGPT est déconnecté.' }
          : {
              texte:
                "Les jetons ont été effacés de cet ordinateur, mais OpenAI n'a pas confirmé la révocation. Tu peux retirer Lemme dans les réglages de ChatGPT (Applications connectées).",
              erreur: true
            };
        modeles = null;
        if (r.fournisseur === 'chatgpt') await maj({ fournisseur: 'aucun' });
      } catch (e) {
        messages.chatgpt = { texte: lireErreurNative(e).message, erreur: true };
      }
      await assistant.rafraichir();
    });
  }

  function chargerModeles() {
    return action('chatgpt-modeles', async () => {
      try {
        modeles = await modelesChatgpt();
        if (!modeles.length) messages.chatgpt = { texte: 'Aucun modèle n’est proposé pour ce compte.', erreur: true };
      } catch (e) {
        messages.chatgpt = { texte: lireErreurNative(e).message, erreur: true };
      }
    });
  }

  async function choisirModele(slug: string) {
    await choisirModeleChatgpt(slug);
    await assistant.rafraichir();
  }

  /* ------------------------------- Claude ------------------------------- */

  let accordClaude = $state(false);

  function ouvrirClaude() {
    return action('claude-terminal', async () => {
      try {
        await ouvrirTerminalClaude();
        messages.claude = { texte: 'Une fenêtre de terminal s’est ouverte avec Claude Code. Une fois connecté, tape /exit, puis clique sur « Vérifier à nouveau ».' };
      } catch (e) {
        messages.claude = { texte: lireErreurNative(e).message, erreur: true };
      }
    });
  }

  function verifierClaude() {
    return action('claude-verif', async () => {
      await assistant.rafraichir();
      const e = assistant.connexions.claude;
      messages.claude = !e.installe
        ? { texte: 'Claude Code est toujours introuvable sur cet ordinateur.', erreur: true }
        : e.connecte === false
          ? { texte: 'Claude Code est installé, mais pas encore connecté à ton compte.', erreur: true }
          : { texte: 'Claude Code est prêt.' };
    });
  }

  async function activerClaude() {
    await maj({ avertissementClaudeAccepte: true, fournisseur: 'claude' });
  }

  async function retirerAccordClaude() {
    accordClaude = false;
    await maj({ avertissementClaudeAccepte: false, fournisseur: r.fournisseur === 'claude' ? 'aucun' : r.fournisseur });
  }

  /* ------------------------------- Commun ------------------------------- */

  function essayer(f: FournisseurActif) {
    return action(`essai-${f}`, async () => {
      const issue = await service.essayer(f);
      messages[f] =
        issue.statut === 'reponse'
          ? { texte: `Connexion vérifiée : ${NOMS_FOURNISSEURS[f]} a répondu.` }
          : { texte: issue.statut === 'indisponible' ? `${issue.message}${issue.detail ? ` (${issue.detail})` : ''}` : '', erreur: true };
    });
  }

  function etatFournisseur(f: FournisseurActif): { libelle: string; ton: 'ok' | 'non' | 'erreur' } {
    if (messages[f]?.erreur) return { libelle: 'Erreur', ton: 'erreur' };
    if (f === 'chatgpt') {
      if (c.chatgpt.connecte && c.chatgpt.usagePlan) return { libelle: 'Connecté', ton: 'ok' };
      if (c.chatgpt.connecte) return { libelle: 'Autorisation manquante', ton: 'erreur' };
      return { libelle: 'Non connecté', ton: 'non' };
    }
    if (c.claude.installe && c.claude.connecte !== false) return { libelle: r.avertissementClaudeAccepte ? 'Connecté' : 'Prêt, non activé', ton: r.avertissementClaudeAccepte ? 'ok' : 'non' };
    return { libelle: 'Non connecté', ton: 'non' };
  }

  function choisir(f: ReglagesAssistant['fournisseur']) {
    return maj({ fournisseur: f });
  }

  let plafond = $state(app.reglages.assistant.plafondQuotidien);
  $effect(() => {
    const p = Math.round(Number(plafond));
    if (Number.isFinite(p) && p >= 1 && p <= 500 && p !== app.reglages.assistant.plafondQuotidien) void maj({ plafondQuotidien: p });
  });

  const journal = $derived(journalRecent(service.envois, 30));
  const attente = $derived(service.file.filter((d) => d.statut !== 'repondue' || d.reponse).toSorted((a, b) => b.creeLe.localeCompare(a.creeLe)));
  const titreActivite = (id: string) => {
    const a = app.base.activites.get(id);
    return a && 'titre' in a ? a.titre : id;
  };
  const heure = (iso: string) => new Date(iso).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
  const date = (iso: string) => `${formatCourt(jourDe(iso))}, ${heure(iso)}`;
</script>

<p class="aide">
  Lemme fonctionne entièrement sans assistant. Si tu as déjà un abonnement ChatGPT ou Claude, tu peux le relier : tu obtiens des indices, une
  relecture de ta copie et la lecture de tes photos, sans clé ni facturation en plus. Rien n'est envoyé sans que tu cliques.
</p>

{#if !c.bureau}
  <p class="encart">Les connexions se font dans l'application de bureau. Ici, dans le navigateur, l'assistant reste éteint.</p>
{/if}

<div class="bloc">
  <p class="question" id="q-fournisseur">Assistant utilisé</p>
  <div class="choix" role="group" aria-labelledby="q-fournisseur">
    <Bouton variante="pastille" actif={r.fournisseur === 'aucun'} onclick={() => choisir('aucun')}>Aucun</Bouton>
    <Bouton variante="pastille" actif={r.fournisseur === 'chatgpt'} disabled={!c.chatgpt.connecte} onclick={() => choisir('chatgpt')}>ChatGPT</Bouton>
    <Bouton variante="pastille" actif={r.fournisseur === 'claude'} disabled={!r.avertissementClaudeAccepte} onclick={() => choisir('claude')}>Claude</Bouton>
  </div>
  <p class="aide-champ">Connecte d'abord un assistant ci-dessous pour pouvoir le choisir.</p>
</div>

<h3 class="sous-titre">Connexions</h3>

<!-- ChatGPT -->
<article class="fournisseur" aria-labelledby="t-chatgpt">
  <header>
    <h4 id="t-chatgpt">ChatGPT</h4>
    <span class="statut {etatFournisseur('chatgpt').ton}">{etatFournisseur('chatgpt').libelle}</span>
  </header>

  {#if c.chatgpt.connecte && c.chatgpt.usagePlan}
    <p>
      Utilise ton abonnement ChatGPT{c.chatgpt.compte ? ` (${c.chatgpt.compte})` : ''}.
      <Bouton variante="lien" petit icone="externe" onclick={() => ouvrirLien(PAGE_USAGE_CHATGPT)}>Gérer l'utilisation</Bouton>
    </p>
    {#if !r.bienvenueChatgptVue}
      <div class="encart" role="note">
        <p><strong>Tu utilises ton abonnement ChatGPT.</strong> L'usage dans Lemme compte dans ton abonnement ChatGPT. Tu peux le suivre dans les réglages de ChatGPT.</p>
        <Bouton variante="secondaire" petit onclick={() => maj({ bienvenueChatgptVue: true })}>J'ai compris</Bouton>
      </div>
    {/if}
    <div class="ligne-modele">
      <span>Modèle : <strong>{c.chatgpt.modele ?? 'le premier proposé pour ton compte'}</strong></span>
      {#if modeles?.length}
        <label class="visuellement-cache" for="modele-chatgpt">Modèle ChatGPT</label>
        <select id="modele-chatgpt" value={c.chatgpt.modele ?? ''} onchange={(e) => choisirModele(e.currentTarget.value)}>
          {#each modeles as m (m.slug)}
            <option value={m.slug}>{m.nom}</option>
          {/each}
        </select>
      {:else}
        <Bouton variante="lien" petit disabled={occupe !== null} onclick={chargerModeles}>Changer</Bouton>
      {/if}
    </div>
    <div class="actions">
      <Bouton variante="secondaire" disabled={occupe !== null} onclick={() => essayer('chatgpt')}>Essayer la connexion</Bouton>
      <Bouton variante="lien" disabled={occupe !== null} onclick={deconnecter}>Déconnecter</Bouton>
    </div>
  {:else if c.chatgpt.connecte}
    <p>Tu es connecté{c.chatgpt.compte ? ` (${c.chatgpt.compte})` : ''}, mais l'autorisation d'utiliser ton abonnement ChatGPT n'a pas été accordée : Lemme ne peut rien lui demander.</p>
    <div class="actions">
      <Bouton disabled={occupe !== null} onclick={() => connecter(true)}>Accorder l'autorisation</Bouton>
      <Bouton variante="lien" disabled={occupe !== null} onclick={deconnecter}>Déconnecter</Bouton>
    </div>
  {:else}
    <p class="doux">
      Ton navigateur s'ouvre sur la page de connexion d'OpenAI ; Lemme ne voit jamais ton mot de passe. C'est la connexion prévue par OpenAI pour
      les applications open source. Les formules d'abonnement concernées sont fixées par OpenAI.
    </p>
    <div class="actions">
      {#if occupe === 'chatgpt-connexion'}
        <span class="doux" role="status">En attente de ta connexion dans le navigateur…</span>
        <Bouton variante="lien" onclick={annuler}>Annuler</Bouton>
      {:else}
        <Bouton disabled={!c.bureau || occupe !== null} onclick={() => connecter()}>Continuer avec ChatGPT</Bouton>
      {/if}
    </div>
  {/if}
  {#if messages.chatgpt}
    <p class="message" class:erreur={messages.chatgpt.erreur} role="status">{messages.chatgpt.texte}</p>
  {/if}
</article>

<!-- Claude -->
<article class="fournisseur" aria-labelledby="t-claude">
  <header>
    <h4 id="t-claude">Claude</h4>
    <span class="statut {etatFournisseur('claude').ton}">{etatFournisseur('claude').libelle}</span>
  </header>

  {#if !c.claude.installe}
    <p class="doux">
      Lemme passe par Claude Code, l'outil officiel d'Anthropic, installé sur ton ordinateur et connecté à ton abonnement Claude (Pro ou Max).
      Il n'est pas encore installé ici.
    </p>
    <ol class="etapes">
      <li>
        Ouvre la page d'installation officielle.
        <Bouton variante="lien" petit icone="externe" onclick={() => ouvrirLien(PAGE_INSTALLATION_CLAUDE)}>Page d'installation de Claude Code</Bouton>
      </li>
      <li>
        Ouvre le Terminal (sur Mac) ou PowerShell (sur Windows) et colle la commande indiquée pour ton système, par exemple :
        <code>curl -fsSL https://claude.ai/install.sh | bash</code> sur Mac, <code>irm https://claude.ai/install.ps1 | iex</code> sur Windows.
      </li>
      <li>Reviens ici et clique sur « Vérifier à nouveau ».</li>
    </ol>
    <div class="actions">
      <Bouton variante="secondaire" disabled={!c.bureau || occupe !== null} onclick={verifierClaude}>Vérifier à nouveau</Bouton>
    </div>
  {:else}
    <p class="doux">
      Claude Code est installé{c.claude.version ? ` (version ${c.claude.version})` : ''}.
      {#if c.claude.connecte === false}
        Il n'est pas encore connecté à ton compte Claude.
      {:else if c.claude.connecte === null}
        Lemme n'a pas pu savoir s'il est connecté : l'essai le dira.
      {/if}
    </p>
    {#if c.claude.methode && !['claude.ai', 'none', 'oauth_token'].includes(c.claude.methode)}
      <p class="encart">
        Claude Code est relié à une clé d'API plutôt qu'à ton abonnement : les demandes seraient facturées sur cette clé. Lemme n'utilise que la
        connexion par abonnement ; reconnecte Claude Code avec ton compte Claude.
      </p>
    {/if}
    {#if c.claude.connecte === false}
      <p class="petit">
        Une fenêtre de terminal s'ouvre avec Claude Code : suis ses étapes pour te connecter avec ton compte Claude, puis tape <code>/exit</code>.
        La connexion se fait chez Anthropic ; Lemme ne voit ni ne garde tes identifiants.
      </p>
      <div class="actions">
        <Bouton disabled={occupe !== null} onclick={ouvrirClaude}>Ouvrir Claude Code pour me connecter</Bouton>
        <Bouton variante="secondaire" disabled={occupe !== null} onclick={verifierClaude}>Vérifier à nouveau</Bouton>
      </div>
    {:else if !r.avertissementClaudeAccepte}
      <div class="avertissement" role="group" aria-labelledby="t-avertissement">
        <h5 id="t-avertissement">Avant d'activer Claude</h5>
        <p>
          Lemme ferait travailler Claude Code, sur ton ordinateur, avec ton abonnement Claude. <strong>Ce n'est pas un usage prévu par Anthropic</strong>
          : cette connexion peut cesser de fonctionner du jour au lendemain, et Anthropic peut la restreindre.
        </p>
        <p class="petit">
          Pour limiter ce risque, Lemme ne lit ni ne garde tes identifiants Claude, n'envoie qu'une demande par clic et respecte ton plafond
          quotidien. ChatGPT, lui, propose une connexion prévue pour les applications comme Lemme.
        </p>
        <label class="case">
          <input type="checkbox" bind:checked={accordClaude} />
          <span>J'ai compris : usage non prévu par Anthropic, qui peut cesser de fonctionner.</span>
        </label>
        <div class="actions">
          <Bouton disabled={!accordClaude} onclick={activerClaude}>Activer Claude</Bouton>
        </div>
      </div>
    {:else}
      <div class="actions">
        <Bouton variante="secondaire" disabled={occupe !== null} onclick={() => essayer('claude')}>Essayer la connexion</Bouton>
        <Bouton variante="secondaire" disabled={occupe !== null} onclick={verifierClaude}>Vérifier à nouveau</Bouton>
        <Bouton variante="lien" onclick={retirerAccordClaude}>Désactiver</Bouton>
      </div>
    {/if}
  {/if}
  {#if messages.claude}
    <p class="message" class:erreur={messages.claude.erreur} role="status">{messages.claude.texte}</p>
  {/if}
</article>

<p class="petit discret">Gemini (Antigravity) : prévu dans une prochaine version.</p>

<h3 class="sous-titre">Sans connexion</h3>
<p class="aide-champ">
  « Poser une question » reste disponible sans assistant connecté : « Copier la question et ouvrir ChatGPT » prépare ta question avec le
  contenu affiché, la copie et ouvre ChatGPT dans ton navigateur (un compte gratuit suffit). Lemme n'agit pas sur la page de ChatGPT :
  tu colles la question toi-même, et tu peux recoller la réponse dans Lemme pour la garder avec la conversation.
</p>
<p class="petit">
  <a href="/echanges">Mes échanges</a>{#if app.signalements.length} · <a href="/signalements">Mes signalements ({app.signalements.length})</a>{/if}
</p>

<h3 class="sous-titre">Garde-fous</h3>
<label class="case">
  <input type="checkbox" checked={r.confirmerEnvoiPhoto} onchange={(e) => maj({ confirmerEnvoiPhoto: e.currentTarget.checked })} />
  <span>Me demander avant d'envoyer une photo <span class="discret">— la liste de ce qui part s'affiche, et tu choisis.</span></span>
</label>
<label class="champ">
  <span>Demandes par jour, au plus</span>
  <input type="number" min="1" max="500" step="1" bind:value={plafond} />
  <span class="aide-champ">Aujourd'hui : {service.envoisAujourdhui} {service.envoisAujourdhui > 1 ? 'demandes' : 'demande'}.</span>
</label>

{#if attente.length}
  <h3 class="sous-titre">Demandes gardées</h3>
  <p class="aide-champ">Gardées quand l'assistant ne répondait pas ; elles partent au retour de la connexion.</p>
  <ul class="attente">
    {#each attente as d (d.id)}
      <li>
        <p>
          <strong>{libelleAction(d.action)}</strong> · {titreActivite(d.contexte.activiteId)}
          <span class="discret petit">· {date(d.creeLe)} · {d.statut === 'en-attente' ? 'en attente' : d.statut === 'repondue' ? 'réponse arrivée' : 'abandonnée'}</span>
        </p>
        {#if d.reponse}
          <details>
            <summary>Lire la réponse</summary>
            <ReponseAssistantVue reponse={d.reponse} />
          </details>
        {:else if d.detail}
          <p class="discret petit">{d.detail}</p>
        {/if}
        <Bouton variante="lien" petit onclick={() => service.retirer(d.id)}>Retirer</Bouton>
      </li>
    {/each}
  </ul>
  {#if service.enAttente.length}
    <div class="actions">
      <Bouton variante="secondaire" disabled={!assistant.disponible || occupe !== null} onclick={() => action('relance', async () => void (await service.relancerFile()))}>
        Envoyer maintenant
      </Bouton>
    </div>
  {/if}
{/if}

<h3 class="sous-titre">Journal des envois</h3>
<p class="aide-champ">Chaque demande partie vers un assistant, avec ce qu'elle contenait. Ce journal reste sur cet ordinateur.</p>
{#if journal.length}
  <div class="defilant">
    <table>
      <thead>
        <tr>
          <th scope="col">Quand</th>
          <th scope="col">Demande</th>
          <th scope="col">Assistant</th>
          <th scope="col">Éléments envoyés</th>
        </tr>
      </thead>
      <tbody>
        {#each journal as e (e.id)}
          <tr>
            <td class="nowrap">{date(e.instant)}</td>
            <td>
              {e.action === 'essai' ? 'Essai de connexion' : libelleAction(e.action)}
              {#if e.statut === 'echec'}<span class="discret petit"> · sans réponse</span>{/if}
            </td>
            <td>{NOMS_FOURNISSEURS[e.fournisseur]}</td>
            <td class="petit">{e.elements.join(' ; ')}</td>
          </tr>
        {/each}
      </tbody>
    </table>
  </div>
{:else}
  <p class="discret">Aucun envoi pour l'instant.</p>
{/if}

<style>
  .aide,
  .aide-champ {
    font-size: 14px;
    color: var(--gris);
  }
  .aide {
    margin-top: -8px;
  }
  .doux {
    color: var(--encre-douce);
  }
  .bloc {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  .question {
    font-family: var(--police-titre);
    font-size: 20px;
  }
  .choix,
  .actions {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    align-items: center;
  }
  .sous-titre {
    font-size: 20px;
    margin-top: 8px;
    padding-top: 12px;
    border-top: 1px solid var(--ligne-interne);
  }
  .fournisseur {
    border: 1px solid var(--ligne);
    border-radius: var(--rayon-moyen);
    background: var(--feuille);
    padding: 16px 18px;
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  .fournisseur header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
  }
  h4 {
    font-size: 20px;
  }
  h5 {
    font-family: var(--police-titre);
    font-weight: 500;
    font-size: 18px;
  }
  .statut {
    font-size: 12px;
    font-weight: 600;
    border: 1px solid var(--bordure-douce);
    border-radius: 4px;
    padding: 2px 8px;
    color: var(--gris);
    white-space: nowrap;
  }
  .statut.ok {
    color: var(--vert-fonce);
    border-color: var(--vert-bordure);
  }
  .statut.erreur {
    color: var(--rouge);
    border-color: var(--rouge);
  }
  .encart,
  .avertissement {
    background: var(--papier);
    border: 1px solid var(--bordure-douce);
    border-radius: var(--rayon-petit);
    padding: 12px 14px;
    display: flex;
    flex-direction: column;
    gap: 8px;
    align-items: flex-start;
  }
  .avertissement {
    border-left: 3px solid var(--rouge);
  }
  .ligne-modele {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    align-items: center;
  }
  select,
  input[type='number'] {
    min-height: var(--cible-min);
    padding: 8px 10px;
    border: 1px solid var(--bordure-douce);
    border-radius: var(--rayon-mini);
    background: var(--carte);
    font: inherit;
    color: inherit;
  }
  input[type='number'] {
    width: 110px;
  }
  .etapes {
    margin: 0;
    padding-left: 1.3em;
    display: flex;
    flex-direction: column;
    gap: 6px;
  }
  code {
    font-size: 13px;
    background: var(--papier);
    border: 1px solid var(--ligne-interne);
    border-radius: 4px;
    padding: 1px 5px;
    white-space: nowrap;
  }
  .case {
    display: flex;
    gap: 12px;
    align-items: center;
    min-height: var(--cible-min);
    cursor: pointer;
  }
  .case input {
    width: 20px;
    height: 20px;
    accent-color: var(--encre);
    flex: 0 0 auto;
  }
  .champ {
    display: flex;
    flex-direction: column;
    gap: 6px;
    align-items: flex-start;
  }
  .message {
    font-weight: 600;
  }
  .message.erreur {
    color: var(--rouge);
  }
  .attente {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  .attente li {
    border-top: 1px solid var(--ligne-interne);
    padding-top: 8px;
    display: flex;
    flex-direction: column;
    gap: 4px;
    align-items: flex-start;
  }
  details summary {
    cursor: pointer;
    min-height: var(--cible-min);
    display: flex;
    align-items: center;
  }
  .defilant {
    overflow-x: auto;
  }
  table {
    border-collapse: collapse;
    width: 100%;
  }
  th {
    text-align: left;
    font-size: var(--taille-petit);
    color: var(--gris);
    font-weight: 600;
    padding: 0 12px 6px 0;
  }
  td {
    border-top: 1px solid var(--ligne-interne);
    padding: 6px 12px 6px 0;
    vertical-align: top;
  }
  .nowrap {
    white-space: nowrap;
  }
</style>
