<!--
  Grille d'auto-contrôle : une question par critère, trois réponses (oui, en partie, pas encore).
  Chaque critère est un groupe de boutons à bascule ; la réponse choisie est annoncée.
-->
<script lang="ts">
  import Bouton from '../Bouton.svelte';
  import { LIBELLES_REPONSE, type Critere, type Reponse } from './logique';

  let {
    criteres,
    reponses,
    onchange,
    id = 'grille'
  }: {
    criteres: Critere[];
    reponses: Record<string, Reponse>;
    onchange: (reponses: Record<string, Reponse>) => void;
    id?: string;
  } = $props();

  const CHOIX: Reponse[] = ['oui', 'en-partie', 'non'];

  function choisir(c: string, r: Reponse) {
    onchange({ ...reponses, [c]: r });
  }
</script>

<ol class="grille">
  {#each criteres as c, i (c.id)}
    <li class:repondu={!!reponses[c.id]}>
      <span class="numero serif" aria-hidden="true">{i + 1}</span>
      <div class="critere">
        <h3 id="{id}-{c.id}">{c.titre}</h3>
        <p>{c.question}</p>
      </div>
      <div class="choix" role="group" aria-labelledby="{id}-{c.id}">
        {#each CHOIX as r (r)}
          <Bouton variante="pastille" petit actif={reponses[c.id] === r} onclick={() => choisir(c.id, r)}>{LIBELLES_REPONSE[r]}</Bouton>
        {/each}
      </div>
    </li>
  {/each}
</ol>

<style>
  .grille {
    list-style: none;
    margin: 0;
    padding: 0;
  }
  li {
    display: grid;
    grid-template-columns: 28px minmax(0, 1fr) auto;
    gap: 4px 14px;
    align-items: center;
    padding: 14px 0;
    border-bottom: 1px solid var(--ligne-interne);
  }
  li:first-child {
    padding-top: 4px;
  }
  li:last-child {
    border-bottom: 0;
  }
  .numero {
    font-size: 22px;
    color: var(--crayon);
    align-self: start;
    line-height: 1.2;
  }
  .repondu .numero {
    color: var(--encre);
  }
  h3 {
    font-family: var(--police-texte);
    font-size: 16px;
    font-weight: 600;
  }
  .critere p {
    color: var(--encre-douce);
    font-size: 15px;
    line-height: 1.45;
    margin-top: 2px;
  }
  .choix {
    display: flex;
    gap: 6px;
    flex-wrap: wrap;
    justify-content: flex-end;
  }
  @media (max-width: 1100px) {
    li {
      grid-template-columns: 28px minmax(0, 1fr);
    }
    .choix {
      grid-column: 2;
      justify-content: flex-start;
      margin-top: 6px;
    }
  }
</style>
