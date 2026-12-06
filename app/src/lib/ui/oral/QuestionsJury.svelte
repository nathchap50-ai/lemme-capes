<!--
  L'échange avec le jury : les questions probables écrites dans le sujet, une à la fois,
  auxquelles on répond à voix haute. Si un assistant connecté sait poser une question de jury
  (voir `assistant.ts`), un bouton le propose ; sinon rien n'apparaît.
-->
<script lang="ts">
  import { assistantPour } from '$lib/assistant/contrat';
  import { app } from '$lib/etat/app.svelte';
  import type { Exercice } from '$lib/types';
  import Bouton from '../Bouton.svelte';
  import Contenu from '../Contenu.svelte';
  import EtiquetteOrigine from '../EtiquetteOrigine.svelte';
  import { peutPoserQuestion } from './assistant';

  let {
    sujet,
    index,
    onindex,
    consigne = 'Réponds à voix haute, comme devant le jury, puis passe à la suivante. Une réponse courte et juste vaut mieux qu’un long détour.'
  }: { sujet: Exercice; index: number; onindex: (i: number) => void; consigne?: string } = $props();

  const questions = $derived(sujet.questionsJury ?? []);
  const i = $derived(Math.min(index, Math.max(0, questions.length - 1)));
  const assistant = $derived(assistantPour(app.reglages.assistant));
  let questionAssistant = $state<string | null>(null);
  let attente = $state(false);

  async function demanderAssistant() {
    if (!peutPoserQuestion(assistant) || attente) return;
    attente = true;
    const r = await assistant.poserQuestionJury({ sujet, dejaPosees: questions.slice(0, i + 1) });
    questionAssistant = r.statut === 'question' ? r.question : null;
    attente = false;
  }
</script>

<div class="questions">
  {#if questions.length}
    <div class="haut">
      <p class="compte" aria-live="polite">Question {i + 1} sur {questions.length}</p>
      <EtiquetteOrigine origine={sujet.origine} relecture={sujet.relecture} source={sujet.source} />
    </div>
    <blockquote class="question serif">
      <Contenu source={questions[i]} enLigne />
    </blockquote>
    <p class="consigne">{consigne}</p>
    <div class="navigation">
      <Bouton variante="secondaire" petit disabled={i === 0} onclick={() => onindex(i - 1)}>Question précédente</Bouton>
      <Bouton variante="secondaire" petit disabled={i >= questions.length - 1} onclick={() => onindex(i + 1)}>Question suivante</Bouton>
    </div>
    <ol class="reperes" aria-hidden="true">
      {#each questions as _, k (k)}<li class:vue={k < i} class:actuelle={k === i}></li>{/each}
    </ol>
  {:else}
    <p class="discret">Ce sujet ne propose pas encore de questions du jury. Demande-toi : quelle définition ou quelle hypothèse le jury te ferait-il préciser ?</p>
  {/if}

  {#if peutPoserQuestion(assistant)}
    <div class="assistant">
      <Bouton variante="lien" petit onclick={demanderAssistant} disabled={attente}>Une autre question, posée par l'assistant</Bouton>
      {#if questionAssistant}
        <div class="haut"><EtiquetteOrigine origine="ia" /></div>
        <blockquote class="question serif"><Contenu source={questionAssistant} enLigne /></blockquote>
      {/if}
    </div>
  {/if}
</div>

<style>
  .questions {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }
  .haut {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 10px;
  }
  .compte {
    color: var(--gris);
    font-size: 14px;
    letter-spacing: 0.02em;
  }
  .question {
    margin: 0;
    padding: 6px 0 6px 18px;
    border-left: 3px solid var(--rouge);
    font-size: 24px;
    line-height: 1.4;
    color: var(--encre);
    max-width: 46ch;
  }
  .consigne {
    color: var(--encre-douce);
    font-size: 15px;
    max-width: 62ch;
  }
  .navigation {
    display: flex;
    gap: 8px;
    flex-wrap: wrap;
  }
  .reperes {
    list-style: none;
    margin: 2px 0 0;
    padding: 0;
    display: flex;
    gap: 6px;
  }
  .reperes li {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    border: 1.5px solid var(--crayon);
  }
  .reperes li.vue {
    background: var(--encre);
    border-color: var(--encre);
  }
  .reperes li.actuelle {
    border-color: var(--rouge);
    background: var(--rouge);
  }
  .assistant {
    border-top: 1px solid var(--ligne-interne);
    padding-top: 10px;
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
</style>
