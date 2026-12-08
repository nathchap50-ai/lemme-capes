<!--
  QCM à une ou plusieurs réponses. Après validation : chaque choix est marqué (juste / faux / oublié)
  avec son explication, puis la conclusion (confusions, carnet d'erreurs, suite).
-->
<script lang="ts">
  import { app } from '$lib/etat/app.svelte';
  import Bouton from '$lib/ui/Bouton.svelte';
  import Contenu from '$lib/ui/Contenu.svelte';
  import EtiquetteOrigine from '$lib/ui/EtiquetteOrigine.svelte';
  import Icone from '$lib/ui/Icone.svelte';
  import { LIBELLES_ACTIVITES, type BrouillonReponse, type ErreurCarnet, type Qcm, type Tentative } from '$lib/types';
  import Conclusion from './Conclusion.svelte';
  import type { IssueActivite } from './enregistrer';
  import { qcmMultiple, resultatQcm } from './logique';
  import BoutonDemander from '$lib/assistant/BoutonDemander.svelte';
  import BoutonSignaler from '$lib/signalements/BoutonSignaler.svelte';
  import RevoirFiche from '$lib/ui/RevoirFiche.svelte';

  /** Les choix cochés, en clair, pour les joindre à une question à l'assistant. */
  const reponseQcm = () => `Choix cochés : ${selection.map((i) => `${i + 1}. ${qcm.choix[i].texte}`).join(' ; ') || 'aucun'}.`;

  let {
    qcm,
    brouillon,
    onbrouillon,
    enregistrer,
    continuer,
    libelleSuite = 'Continuer'
  }: {
    qcm: Qcm;
    brouillon?: BrouillonReponse;
    onbrouillon?: (b: BrouillonReponse) => void;
    enregistrer: (issue: IssueActivite) => Promise<Tentative>;
    continuer: (t: Tentative, erreur?: ErreurCarnet) => void;
    libelleSuite?: string;
  } = $props();

  // svelte-ignore state_referenced_locally
  let selection = $state<number[]>(brouillon?.choix ?? []);
  let valide = $state(false);
  let titre = $state<HTMLElement>();
  let bilan = $state<HTMLElement>();

  const multiple = $derived(qcmMultiple(qcm));
  const resultat = $derived(resultatQcm(qcm, selection));
  const nom = $derived(`qcm-${qcm.id}`);

  $effect(() => {
    titre?.focus();
  });

  function choisir(i: number) {
    if (valide) return;
    selection = multiple ? (selection.includes(i) ? selection.filter((x) => x !== i) : [...selection, i].sort()) : [i];
    onbrouillon?.({ choix: selection });
  }

  function valider() {
    if (!selection.length) return;
    valide = true;
    queueMicrotask(() => bilan?.focus());
  }

  const etat = (i: number) => {
    const c = qcm.choix[i];
    const choisi = selection.includes(i);
    if (c.correct && choisi) return 'juste';
    if (!c.correct && choisi) return 'faux';
    if (c.correct) return 'oublie';
    return 'neutre';
  };
  const LIBELLES_ETAT = { juste: 'Bonne réponse', faux: 'Pas cette réponse', oublie: 'Celle-ci était juste aussi', neutre: '' };
</script>

<article class="qcm">
  <header class="tete">
    <p class="surtitre">{LIBELLES_ACTIVITES.qcm}{#if app.titreNotion(qcm.notions[0])} · {app.titreNotion(qcm.notions[0])}{/if}</p>
    <span class="origine">
      <EtiquetteOrigine origine={qcm.origine} relecture={qcm.relecture} source={qcm.source} />
      <BoutonSignaler objet={{ type: 'activite', id: qcm.id }} />
    </span>
  </header>

  <h1 class="question" tabindex="-1" bind:this={titre} id="titre-{nom}">
    <Contenu source={qcm.question} enLigne />
  </h1>
  <p class="consigne discret" id="consigne-{nom}">
    {multiple ? 'Plusieurs réponses sont justes : coche-les toutes.' : 'Une seule réponse est juste.'}
  </p>

  <ul class="choix" role={multiple ? 'group' : 'radiogroup'} aria-labelledby="titre-{nom}" aria-describedby="consigne-{nom}">
    {#each qcm.choix as c, i (i)}
      {@const e = valide ? etat(i) : 'neutre'}
      <li class="option {e}" class:choisie={selection.includes(i)}>
        <label>
          <input
            type={multiple ? 'checkbox' : 'radio'}
            name={nom}
            checked={selection.includes(i)}
            disabled={valide}
            onchange={() => choisir(i)}
          />
          <span class="case" aria-hidden="true">
            {#if valide && (e === 'juste' || e === 'oublie')}<Icone nom="coche" taille={14} epaisseur={2.5} />{:else if valide && e === 'faux'}<Icone
                nom="croix"
                taille={13}
                epaisseur={2.5}
              />{/if}
          </span>
          <span class="texte"><Contenu source={c.texte} enLigne /></span>
        </label>
        {#if valide && (e !== 'neutre' || c.explication)}
          <div class="explication">
            {#if e !== 'neutre'}<strong class="verdict">{LIBELLES_ETAT[e]}.</strong>{/if}
            {#if c.explication}<Contenu source={c.explication} />{/if}
          </div>
        {/if}
      </li>
    {/each}
  </ul>

  {#if !valide}
    <div class="actions">
      <Bouton onclick={valider} disabled={!selection.length}>Valider</Bouton>
    </div>
  {:else}
    <section class="bilan" aria-live="polite">
      <h2 tabindex="-1" bind:this={bilan}>
        {resultat === 'reussi' ? 'Juste.' : resultat === 'partiel' ? 'En partie juste.' : "Ce n'est pas ça."}
      </h2>
      <div><BoutonDemander demande={() => ({ objet: { type: 'activite', id: qcm.id }, phase: 'apres', reponse: reponseQcm() })} /></div>
      <RevoirFiche notions={qcm.notions.slice(0, 2)} />
      <Conclusion
        activite={qcm}
        resultatPropose={resultat}
        resultatFixe
        aideReglable={false}
        {libelleSuite}
        enregistrer={(ch) =>
          enregistrer({
            resultat: ch.resultat,
            autonomie: 'seul',
            confusions: ch.confusions,
            reponse: { choix: [...selection] },
            correctionOrigine: qcm.origine
          })}
        {continuer}
      />
    </section>
  {/if}
</article>

<style>
  .qcm {
    max-width: 760px;
    width: 100%;
    margin: 0 auto;
    display: flex;
    flex-direction: column;
    gap: 14px;
  }
  .origine {
    display: inline-flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 4px;
  }
  .tete {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: center;
    gap: 8px;
  }
  .question {
    font-weight: 400;
    font-size: 24px;
    line-height: 1.35;
    outline: none;
  }
  .question:focus-visible {
    outline: 2px solid var(--rouge);
    outline-offset: 4px;
  }
  .choix {
    list-style: none;
    margin: 4px 0 0;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  .option {
    background: var(--carte);
    border: 1px solid var(--ligne);
    border-radius: var(--rayon-moyen);
    transition: border-color var(--duree-courte) var(--courbe);
  }
  .option.choisie {
    border-color: var(--encre);
  }
  .option.juste {
    border-color: var(--vert-bordure);
  }
  .option.faux {
    border-color: var(--rouge);
  }
  .option.oublie {
    border-style: dashed;
    border-color: var(--vert-bordure);
  }
  label {
    display: flex;
    align-items: flex-start;
    gap: 12px;
    padding: 12px 16px;
    min-height: var(--cible-min);
    cursor: pointer;
  }
  .option:has(input:disabled) label {
    cursor: default;
  }
  input {
    position: absolute;
    opacity: 0;
    width: 1px;
    height: 1px;
  }
  .case {
    flex: 0 0 auto;
    width: 22px;
    height: 22px;
    margin-top: 1px;
    border: 2px solid var(--crayon);
    border-radius: 50%;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    background: var(--carte);
  }
  input[type='checkbox'] + .case {
    border-radius: 5px;
  }
  .choisie .case {
    border-color: var(--encre);
    background: var(--encre);
    color: var(--carte);
    box-shadow: inset 0 0 0 3px var(--carte);
  }
  .juste .case,
  .oublie .case {
    border-color: var(--vert);
    background: var(--carte);
    color: var(--vert);
    box-shadow: none;
  }
  .faux .case {
    border-color: var(--rouge);
    background: var(--carte);
    color: var(--rouge);
    box-shadow: none;
  }
  label:has(input:focus-visible) {
    outline: 2px solid var(--rouge);
    outline-offset: 2px;
    border-radius: var(--rayon-moyen);
  }
  .texte {
    flex: 1;
    padding-top: 1px;
  }
  .explication {
    padding: 0 16px 14px 50px;
    color: var(--encre-douce);
    animation: apparition var(--duree) var(--courbe);
  }
  .verdict {
    display: block;
    margin-bottom: 2px;
  }
  .juste .verdict,
  .oublie .verdict {
    color: var(--vert-fonce);
  }
  .faux .verdict {
    color: var(--rouge);
  }
  .actions {
    display: flex;
    gap: 10px;
    margin-top: 6px;
  }
  .bilan {
    margin-top: 6px;
    padding-top: 16px;
    border-top: 1px solid var(--ligne);
    display: flex;
    flex-direction: column;
    gap: 14px;
  }
  .bilan h2 {
    font-size: 24px;
    outline: none;
  }
  @keyframes apparition {
    from {
      opacity: 0;
      transform: translateY(4px);
    }
  }
</style>
