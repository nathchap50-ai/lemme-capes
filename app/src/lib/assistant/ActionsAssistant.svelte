<!--
  Actions de l'assistant dans la colonne de correction (maquette CheminSeance), à côté des
  trois niveaux d'aide de Lemme. N'apparaît que si un assistant est connecté ; l'auto-correction
  avec le corrigé reste toujours disponible. Rien ne part sans un clic, et la liste de ce qui part
  est montrée avant le premier envoi et avant toute photo.
-->
<script lang="ts">
  import { onMount } from 'svelte';
  import { app } from '$lib/etat/app.svelte';
  import { ouvrirLien } from '$lib/outils/systeme';
  import type { Exercice, PhotoCopie } from '$lib/types';
  import Bouton from '$lib/ui/Bouton.svelte';
  import ConfirmationEnvoi from './ConfirmationEnvoi.svelte';
  import {
    NOMS_FOURNISSEURS,
    type ActionAssistant,
    type ContexteAction,
    type ElementEnvoye,
    type FournisseurActif,
    type RaisonIndisponible,
    type ReponseAssistant,
    type ReponseLecture,
    type RetourCorrection
  } from './contrat';
  import { assistant, complementsActivite } from './etat.svelte';
  import { PAGE_USAGE_CHATGPT } from './fournisseurs';
  import type { MotifConfirmation } from './garde-fous';
  import { ACTIONS, actionsDisponibles } from './prompts';
  import ReponseAssistantVue from './ReponseAssistant.svelte';
  import { demande } from './demander.svelte';

  let {
    activite,
    phase,
    texte = '',
    photos = [],
    choix = [],
    expression = '',
    indicesVus = [],
    onaide,
    oncorrection,
    onlecture
  }: {
    activite: Exercice;
    phase: 'travail' | 'correction';
    texte?: string;
    /** ids des photos de la copie */
    photos?: string[];
    choix?: number[];
    expression?: string;
    /** Indices de Lemme déjà dévoilés. */
    indicesVus?: string[];
    /** Une aide de l'assistant a été utilisée pendant le travail (1 = indice, 2 = étape fragile). */
    onaide?: (niveau: 1 | 2) => void;
    oncorrection?: (retour: Extract<RetourCorrection, { statut: 'corrige' }>) => void;
    onlecture?: (lecture: ReponseLecture, photos: PhotoCopie[]) => void;
  } = $props();

  interface Echange {
    action: ActionAssistant;
    reponse: ReponseAssistant;
    note?: string;
  }

  let echanges = $state<Echange[]>([]);
  let confirmation = $state<{ action: ActionAssistant; ctx: ContexteAction; motif: MotifConfirmation; fournisseur: FournisseurActif; elements: ElementEnvoye[] } | null>(null);
  let indispo = $state<{ action: ActionAssistant; ctx: ContexteAction; raison: RaisonIndisponible; message: string; peutAttendre: boolean } | null>(null);
  let enCours = $state<ActionAssistant | null>(null);
  let gardee = $state(false);
  let ligne = $state<string | null>(null);
  let reponseEntretien = $state('');
  let champLigne = $state<HTMLTextAreaElement>();

  onMount(() => {
    void assistant.demarrer();
  });

  /** La réponse du moment, en texte, que le candidat peut joindre à une question libre (photos exclues). */
  function reponseJointe(): string | undefined {
    const morceaux: string[] = [];
    if (activite.type === 'vrai-faux' && choix.length) morceaux.push(`Réponse choisie : ${choix[0] === 1 ? 'vrai' : 'faux'}.`);
    if (activite.type === 'critique' && choix.length) morceaux.push(`Ligne désignée comme fausse : ligne ${choix[0] + 1}.`);
    if (expression.trim()) morceaux.push(`Résultat saisi : $${expression.trim()}$`);
    if (texte.trim()) morceaux.push(texte.trim());
    return morceaux.join('\n\n') || undefined;
  }

  const fournisseur = $derived(assistant.fournisseur);
  const nom = $derived(fournisseur ? NOMS_FOURNISSEURS[fournisseur] : 'L’assistant');
  const visible = $derived(assistant.disponible);
  const actions = $derived(actionsDisponibles({ activite, texte, photos: photos.map((id) => ({ id }) as PhotoCopie), choix, expression }, phase));
  const arrivees = $derived(assistant.service.reponsesPour(activite.id));
  const derniereQuestion = $derived.by(() => {
    const e = echanges.findLast((x) => x.action === 'entretien' && x.reponse.action === 'entretien' && x.reponse.question);
    return e?.reponse.action === 'entretien' ? e.reponse.question : undefined;
  });

  async function contexte(action: ActionAssistant): Promise<ContexteAction> {
    const indicesIa = echanges.filter((e) => e.reponse.action === 'indice').map((e) => (e.reponse as Extract<ReponseAssistant, { action: 'indice' }>).indice);
    const ctx: ContexteAction = {
      activite,
      texte,
      choix,
      expression,
      photos: photos.length ? await app.lirePhotos(photos) : [],
      indicesVus: [...indicesVus, ...indicesIa],
      ...complementsActivite(activite)
    };
    if (action === 'expliquer-ligne' && ligne) {
      const l = ligne.trim();
      const source = activite.corrige.includes(l) ? 'corrige' : texte.includes(l) ? 'copie' : 'enonce';
      ctx.ligne = { texte: l, source };
    }
    if (action === 'entretien' && derniereQuestion && reponseEntretien.trim()) {
      ctx.entretien = { question: derniereQuestion, reponse: reponseEntretien };
    }
    return ctx;
  }

  async function lancer(action: ActionAssistant) {
    if (action === 'expliquer-ligne' && ligne === null) {
      // On part de la sélection en cours, si le candidat a surligné une ligne.
      ligne = (typeof window !== 'undefined' ? window.getSelection()?.toString().trim() : '') ?? '';
      queueMicrotask(() => champLigne?.focus());
      return;
    }
    await demander(action, await contexte(action), false);
  }

  async function demander(action: ActionAssistant, ctx: ContexteAction, confirme: boolean) {
    confirmation = null;
    indispo = null;
    gardee = false;
    enCours = action;
    try {
      const issue = await assistant.service.demander(action, ctx, { confirme });
      if (issue.statut === 'confirmation') {
        confirmation = { action, ctx, motif: issue.motif, fournisseur: issue.fournisseur, elements: issue.elements };
        return;
      }
      if (issue.statut === 'indisponible') {
        indispo = { action, ctx, raison: issue.raison, message: issue.message, peutAttendre: issue.peutAttendre };
        return;
      }
      const r = issue.reponse;
      echanges = [...echanges, { action, reponse: r }];
      if (action === 'expliquer-ligne') ligne = null;
      if (action === 'entretien' && ctx.entretien) reponseEntretien = '';
      if (phase === 'travail' && action === 'indice') onaide?.(1);
      if (phase === 'travail' && action === 'etape-fragile') onaide?.(2);
      if (r.action === 'corriger') oncorrection?.(r.retour);
      if (r.action === 'lire-photo') onlecture?.(r, ctx.photos ?? []);
    } finally {
      enCours = null;
    }
  }

  async function garder() {
    if (!indispo) return;
    const d = await assistant.service.mettreEnAttente(indispo.action, indispo.ctx, indispo.raison);
    gardee = !!d;
  }

  const lienReglages = (r: RaisonIndisponible) => r === 'non-connecte' || r === 'reconnexion' || r === 'non-eligible' || r === 'plafond';
</script>

{#if visible || arrivees.length}
  <div class="assistant">
    {#if visible}
      <p class="discret" id="ia-{activite.id}">Demander à {nom}</p>
      <div class="pastilles" role="group" aria-labelledby="ia-{activite.id}">
        <Bouton
          variante="pastille"
          disabled={enCours !== null}
          title="Une question libre sur cet exercice, avec la suite de l'échange"
          onclick={() => demande.ouvrir({ objet: { type: 'activite', id: activite.id }, phase: phase === 'travail' ? 'travail' : 'apres', reponse: reponseJointe() })}
        >
          Poser une question
        </Bouton>
        {#each actions as a (a)}
          <Bouton
            variante="pastille"
            actif={enCours === a || (a === 'expliquer-ligne' && ligne !== null)}
            disabled={enCours !== null}
            aria-busy={enCours === a}
            title={ACTIONS[a].description}
            onclick={() => lancer(a)}
          >
            {ACTIONS[a].libelle}
          </Bouton>
        {/each}
      </div>
    {/if}

    {#if ligne !== null}
      <form class="ligne" onsubmit={(e) => { e.preventDefault(); void lancer('expliquer-ligne'); }}>
        <label for="ligne-{activite.id}">La ligne à expliquer</label>
        <textarea id="ligne-{activite.id}" rows="2" bind:this={champLigne} bind:value={ligne} placeholder="Sélectionne une ligne du corrigé ou de ta copie avant de cliquer, ou recopie-la ici."></textarea>
        <div class="actions">
          <Bouton type="submit" petit disabled={!ligne.trim() || enCours !== null}>Expliquer</Bouton>
          <Bouton variante="lien" petit onclick={() => (ligne = null)}>Annuler</Bouton>
        </div>
      </form>
    {/if}

    {#if enCours}
      <p class="attente" role="status">Demande envoyée à {nom}. La réponse arrive en général en moins d'une minute.</p>
    {/if}

    {#if confirmation}
      <ConfirmationEnvoi
        fournisseur={confirmation.fournisseur}
        elements={confirmation.elements}
        motif={confirmation.motif}
        libelleAction={ACTIONS[confirmation.action].libelle}
        envoyer={() => confirmation && demander(confirmation.action, confirmation.ctx, true)}
        annuler={() => (confirmation = null)}
      />
    {/if}

    {#if indispo}
      <div class="indispo" role="status">
        <p>{indispo.message}</p>
        <p class="discret petit">Sans assistant, les indices de Lemme, l'étape fragile et le corrigé relu restent là, avec l'auto-évaluation.</p>
        <div class="actions">
          {#if indispo.peutAttendre && !gardee}
            <Bouton variante="secondaire" petit onclick={garder}>La garder pour plus tard</Bouton>
          {/if}
          {#if indispo.raison === 'quota' && fournisseur === 'chatgpt'}
            <Bouton variante="secondaire" petit icone="externe" onclick={() => ouvrirLien(PAGE_USAGE_CHATGPT)}>Gérer l'utilisation</Bouton>
          {/if}
          {#if lienReglages(indispo.raison)}
            <Bouton variante="lien" petit href="/reglages#assistant">Ouvrir les réglages de l'assistant</Bouton>
          {/if}
        </div>
        {#if gardee}
          <p class="petit">Demande gardée : elle partira dès que ce sera possible, et la réponse s'affichera ici et dans les réglages.</p>
        {/if}
      </div>
    {/if}

    {#each arrivees as d (d.id)}
      {#if d.reponse}
        <ReponseAssistantVue reponse={d.reponse} note="Réponse à une demande gardée · {ACTIONS[d.action].libelle}" />
      {/if}
    {/each}

    {#each echanges.toReversed() as e, i (echanges.length - i)}
      {#if e.action !== 'corriger'}
        <ReponseAssistantVue reponse={e.reponse} note={ACTIONS[e.action].libelle} />
      {:else}
        <ReponseAssistantVue reponse={e.reponse} note="Remarques sur ta copie" />
      {/if}
      {#if e.action === 'entretien' && i === 0 && e.reponse.action === 'entretien' && e.reponse.question && visible}
        <form class="ligne" onsubmit={(ev) => { ev.preventDefault(); void lancer('entretien'); }}>
          <label for="entretien-{activite.id}">Ta réponse, comme devant le jury</label>
          <textarea id="entretien-{activite.id}" rows="5" bind:value={reponseEntretien}></textarea>
          <div class="actions">
            <Bouton type="submit" petit disabled={!reponseEntretien.trim() || enCours !== null}>Demander un retour</Bouton>
          </div>
        </form>
      {/if}
    {/each}
  </div>
{/if}

<style>
  .assistant {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  .assistant > p.discret {
    font-size: 14px;
  }
  .pastilles {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }
  .attente {
    font-size: var(--taille-petit);
    color: var(--gris);
  }
  .indispo {
    background: var(--papier);
    border: 1px solid var(--bordure-douce);
    border-radius: var(--rayon-moyen);
    padding: 14px 16px;
    display: flex;
    flex-direction: column;
    gap: 6px;
  }
  .ligne {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }
  label {
    font-weight: 600;
  }
  textarea {
    padding: 8px 10px;
    border: 1px solid var(--bordure-douce);
    border-radius: var(--rayon-mini);
    background: var(--feuille);
    font: inherit;
    color: inherit;
    resize: vertical;
  }
  textarea:focus-visible {
    outline: 2px solid var(--rouge);
    outline-offset: 1px;
  }
  .actions {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    align-items: center;
  }
</style>
