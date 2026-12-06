<!--
  Affiche une réponse de l'assistant, toujours sous l'étiquette « Commentaire de l'IA ».
  Les formules sont rendues comme dans les contenus ; aucun HTML venant du modèle n'est interprété.
-->
<script lang="ts">
  import Contenu from '$lib/ui/Contenu.svelte';
  import EtiquetteOrigine from '$lib/ui/EtiquetteOrigine.svelte';
  import type { ReponseAssistant } from './contrat';

  let { reponse, note }: { reponse: ReponseAssistant; note?: string } = $props();
</script>

<div class="reponse">
  <p class="etiquette"><EtiquetteOrigine origine="ia" />{#if note}<span class="note">{note}</span>{/if}</p>
  {#if reponse.action === 'indice'}
    <Contenu source={reponse.indice} />
  {:else if reponse.action === 'etape-fragile'}
    <p class="passage">
      <strong>{reponse.ligne ? `Ligne ${reponse.ligne}` : 'Passage'}{reponse.photo ? `, photo ${reponse.photo}` : ''}.</strong>
      <span class="cite">« <Contenu source={reponse.passage} enLigne /> »</span>
    </p>
    <Contenu source={reponse.explication} />
  {:else if reponse.action === 'corriger'}
    {#if reponse.retour.autreDemarche}
      <p class="doux">Ta démarche diffère du corrigé ; elle est valide.</p>
    {/if}
    {#if reponse.retour.remarques.length}
      <ol class="remarques">
        {#each reponse.retour.remarques as r (r.repere)}
          <li>
            <span class="repere" aria-hidden="true">{r.repere}</span>
            <div>
              <p>
                <strong class="rouge">Passage {r.repere}</strong>{#if r.ancre?.ligne}<span class="discret petit"> · ligne {r.ancre.ligne}{r.ancre.photo ? `, photo ${r.ancre.photo}` : ''}</span>{/if}
                {#if r.citation}<span class="cite"> « <Contenu source={r.citation} enLigne /> »</span>{/if}
              </p>
              <Contenu source={r.texte} />
            </div>
          </li>
        {/each}
      </ol>
    {:else}
      <p class="doux">Aucun passage à reprendre.</p>
    {/if}
  {:else if reponse.action === 'expliquer-ligne'}
    <Contenu source={reponse.explication} />
  {:else if reponse.action === 'exemple-simple'}
    <div class="enonce"><Contenu source={reponse.enonce} /></div>
    <ol class="etapes">
      {#each reponse.etapes as e, i (i)}
        <li><Contenu source={e} /></li>
      {/each}
    </ol>
    <Contenu source={reponse.conclusion} />
  {:else if reponse.action === 'question-jury'}
    <p class="question"><Contenu source={reponse.question} enLigne /></p>
    {#if reponse.intention}
      <details>
        <summary>Ce que cette question vérifie</summary>
        <Contenu source={reponse.intention} />
      </details>
    {/if}
  {:else if reponse.action === 'entretien'}
    {#if reponse.retour}
      <Contenu source={reponse.retour} />
      {#if reponse.pointsForts?.length}
        <h4>Ce qui porte</h4>
        <ul>{#each reponse.pointsForts as p, i (i)}<li><Contenu source={p} enLigne /></li>{/each}</ul>
      {/if}
      {#if reponse.aAmeliorer?.length}
        <h4>À travailler</h4>
        <ul>{#each reponse.aAmeliorer as p, i (i)}<li><Contenu source={p} enLigne /></li>{/each}</ul>
      {/if}
    {/if}
    {#if reponse.question}
      <p class="question"><Contenu source={reponse.question} enLigne /></p>
    {/if}
  {:else if reponse.action === 'lire-photo'}
    <ol class="lignes">
      {#each reponse.lignes as l (l.numero)}
        <li class:incertain={l.incertain}><span class="numero">{l.numero}</span><Contenu source={l.texte} enLigne /></li>
      {/each}
    </ol>
    {#if reponse.remarque}<p class="discret petit">{reponse.remarque}</p>{/if}
  {/if}
</div>

<style>
  .reponse {
    background: var(--carte);
    border: 1px solid var(--ligne);
    border-radius: var(--rayon-moyen);
    padding: 16px;
    display: flex;
    flex-direction: column;
    gap: 8px;
    animation: apparition var(--duree) var(--courbe);
  }
  .etiquette {
    display: flex;
    gap: 10px;
    align-items: center;
    flex-wrap: wrap;
  }
  .note {
    font-size: var(--taille-petit);
    color: var(--gris);
  }
  .doux {
    color: var(--encre-douce);
  }
  .rouge {
    color: var(--rouge);
  }
  .cite {
    color: var(--encre-stylo);
  }
  .passage strong {
    color: var(--rouge);
  }
  .question {
    font-family: var(--police-titre);
    font-size: 19px;
    line-height: 1.4;
  }
  h4 {
    font-size: 15px;
    font-family: var(--police-texte);
    font-weight: 600;
    margin-top: 4px;
  }
  ul,
  ol {
    margin: 0;
    padding-left: 1.3em;
    display: flex;
    flex-direction: column;
    gap: 6px;
  }
  .remarques {
    list-style: none;
    padding: 0;
    gap: 12px;
  }
  .remarques li {
    display: flex;
    gap: 10px;
    align-items: flex-start;
  }
  .repere {
    flex: 0 0 auto;
    width: 20px;
    height: 20px;
    border-radius: 50%;
    background: var(--rouge);
    color: var(--carte);
    font-size: 12px;
    font-weight: 700;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    margin-top: 2px;
  }
  .lignes {
    list-style: none;
    padding: 0;
    gap: 2px;
    font-family: var(--police-titre);
  }
  .lignes li {
    display: flex;
    gap: 10px;
    align-items: baseline;
  }
  .lignes .numero {
    font-family: var(--police-texte);
    font-size: 12px;
    color: var(--gris);
    min-width: 1.5em;
  }
  .lignes .incertain :global(.contenu) {
    background: var(--surligneur);
    border-radius: 3px;
    padding: 0 3px;
  }
  details summary {
    cursor: pointer;
    min-height: var(--cible-min);
    display: flex;
    align-items: center;
    color: var(--gris);
    font-size: var(--taille-petit);
  }
  @keyframes apparition {
    from {
      opacity: 0;
      transform: translateY(4px);
    }
  }
</style>
