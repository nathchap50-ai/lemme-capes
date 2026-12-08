<!--
  Exercice à réponse rédigée ou courte (calcul, vrai/faux, contre-exemple, critique, démonstration,
  question d'annale, analyse de production…). Mise en page validée (CheminSeance) :
  à gauche l'énoncé et la copie, à droite les aides graduées puis la correction.
-->
<script lang="ts">
  import { untrack } from 'svelte';
  import ActionsAssistant from '$lib/assistant/ActionsAssistant.svelte';
  import { assistantPour, type ReponseLecture, type RetourCorrection } from '$lib/assistant/contrat';
  import VerificationLecture from '$lib/assistant/VerificationLecture.svelte';
  import { app } from '$lib/etat/app.svelte';
  import Bouton from '$lib/ui/Bouton.svelte';
  import Contenu from '$lib/ui/Contenu.svelte';
  import EtiquetteOrigine from '$lib/ui/EtiquetteOrigine.svelte';
  import BoutonSignaler from '$lib/signalements/BoutonSignaler.svelte';
  import RevoirFiche from '$lib/ui/RevoirFiche.svelte';
  import { LIBELLES_ACTIVITES, type BrouillonReponse, type ErreurCarnet, type Exercice, type PhotoCopie, type Resultat, type Tentative } from '$lib/types';
  import ClavierMath from '$lib/clavier/ClavierMath.svelte';
  import Conclusion from './Conclusion.svelte';
  import type { IssueActivite } from './enregistrer';
  import { comparerSaisie, type Verdict } from './expression';
  import { autonomieDepuisAide, LIBELLES_AIDES, type NiveauAide } from './logique';
  import ZoneCopie from './ZoneCopie.svelte';

  let {
    activite,
    brouillon,
    onbrouillon,
    enregistrer,
    continuer,
    libelleSuite = 'Continuer'
  }: {
    activite: Exercice;
    brouillon?: BrouillonReponse;
    onbrouillon?: (b: BrouillonReponse) => void;
    enregistrer: (issue: IssueActivite) => Promise<Tentative>;
    continuer: (t: Tentative, erreur?: ErreurCarnet) => void;
    libelleSuite?: string;
  } = $props();

  // Reprise d'un brouillon : valeurs initiales seulement.
  // svelte-ignore state_referenced_locally
  const depart = brouillon ?? {};
  let phase = $state<'travail' | 'correction'>('travail');
  let aide = $state<NiveauAide>((depart.aide ?? 0) as NiveauAide);
  let indicesVus = $state(depart.indices ?? 0);
  let ouvert = $state<NiveauAide>(0);
  let texte = $state(depart.texte ?? '');
  let photos = $state<string[]>(depart.photos ?? []);
  let choix = $state<number[]>(depart.choix ?? []);
  let saisie = $state(depart.expression ?? '');
  let retourAssistant = $state<RetourCorrection>();
  /** Photo lue par l'assistant, à faire confirmer ligne par ligne. */
  let lecture = $state<{ lecture: ReponseLecture; photos: PhotoCopie[] }>();
  let titreVerdict = $state<HTMLElement>();
  let titre = $state<HTMLElement>();

  const type = $derived(activite.type);
  const assistant = $derived(assistantPour(app.reglages.assistant));
  const avecExpression = $derived(type === 'calcul' || type === 'contre-exemple');
  const nomChoix = $derived(`choix-${activite.id}`);

  const pret = $derived(
    type === 'vrai-faux' ? choix.length > 0 : type === 'critique' ? choix.length > 0 : type === 'calcul' ? !!saisie.trim() : true
  );

  /** Vérification automatique de ce qui peut l'être (choix vrai/faux, ligne fautive, résultat d'un calcul). */
  const verdict = $derived.by((): Verdict => {
    if (type === 'vrai-faux' && activite.reponseVraiFaux !== undefined && choix.length) {
      return (choix[0] === 1) === activite.reponseVraiFaux ? 'juste' : 'faux';
    }
    if (type === 'critique' && activite.ligneFautive && choix.length) return choix[0] + 1 === activite.ligneFautive ? 'juste' : 'faux';
    if (type === 'calcul' && activite.reponseAttendue && saisie.trim()) return comparerSaisie(saisie, activite.reponseAttendue);
    return 'indetermine';
  });

  const resultatPropose = $derived.by((): Resultat | undefined => {
    if (retourAssistant?.statut === 'corrige') return retourAssistant.resultat;
    if (verdict === 'faux') return 'echoue';
    if (verdict === 'juste' && type === 'calcul') return 'reussi';
    return undefined;
  });

  const titreCorrection = $derived.by(() => {
    if (retourAssistant?.statut === 'corrige') return retourAssistant.titre;
    const attendu = activite.reponseVraiFaux ? 'vrai' : 'faux';
    if (type === 'vrai-faux' && activite.reponseVraiFaux !== undefined) {
      return verdict === 'juste' ? `Bonne réponse : c'est ${attendu}` : `La réponse attendue est : ${attendu}`;
    }
    if (type === 'critique' && activite.ligneFautive) {
      return verdict === 'juste' ? `C'est bien la ligne ${activite.ligneFautive}` : `La ligne fautive est la ${activite.ligneFautive}`;
    }
    if (type === 'calcul' && verdict === 'juste') return 'Résultat juste';
    if (type === 'calcul' && verdict === 'faux') return "Ce n'est pas le résultat attendu";
    return 'Compare avec le corrigé';
  });

  const consigneCorrection = $derived.by(() => {
    if (retourAssistant?.statut === 'corrige') return retourAssistant.commentaire;
    if (type === 'vrai-faux') return 'Vérifie maintenant ta justification : elle compte autant que la réponse.';
    if (type === 'critique') return 'Compare ton explication de l’erreur avec le corrigé.';
    if (type === 'calcul' && verdict === 'juste') return 'Relis tout de même la démarche du corrigé.';
    if (type === 'calcul' && verdict === 'faux') return 'Reprends ton calcul avec le corrigé pour trouver l’écart.';
    return 'Lis le corrigé, puis indique honnêtement ce qui a marché.';
  });

  $effect(() => {
    titre?.focus();
  });

  // Sauvegarde du brouillon à chaque changement (pause et reprise).
  $effect(() => {
    const b: BrouillonReponse = { texte, photos: [...photos], choix: [...choix], aide, indices: indicesVus, expression: saisie };
    // Le parent lit et écrit son propre état : hors suivi, sinon l'effet se relance sans fin.
    untrack(() => onbrouillon?.(b));
  });

  function ouvrir(n: NiveauAide) {
    ouvert = ouvert === n && phase === 'travail' ? 0 : n;
    if (ouvert === 0) return;
    if (n === 1 && indicesVus === 0) indicesVus = 1;
    if (phase === 'travail' && n > aide) aide = n;
  }

  function indiceSuivant() {
    indicesVus = Math.min(activite.indices.length, indicesVus + 1);
  }

  async function terminer() {
    if (!pret) return;
    phase = 'correction';
    ouvert = 3;
    retourAssistant = await assistant.corrigerCopie({ activite, texte, choix, photos: await app.lirePhotos(photos) });
    queueMicrotask(() => titreVerdict?.focus());
  }

  function issue(ch: { resultat: Resultat; confusions: string[]; autonomie: IssueActivite['autonomie'] }): IssueActivite {
    return {
      resultat: ch.resultat,
      autonomie: ch.autonomie,
      confusions: ch.confusions,
      reponse: {
        texte: texte.trim() || undefined,
        photos: photos.length ? [...photos] : undefined,
        choix: choix.length ? [...choix] : undefined,
        expression: saisie.trim() || undefined
      },
      correctionOrigine: retourAssistant?.statut === 'corrige' ? retourAssistant.origine : activite.origine
    };
  }
</script>

<div class="exercice">
  <section class="travail" aria-labelledby="titre-{activite.id}">
    <p class="surtitre">{LIBELLES_ACTIVITES[type]}</p>
    <h1 class="titre" id="titre-{activite.id}" tabindex="-1" bind:this={titre}>{activite.titre}</h1>
    <div class="enonce" class:long={activite.enonce.length > 320}>
      <Contenu source={activite.enonce} />
    </div>
    <p class="meta">
      <EtiquetteOrigine origine={activite.origine} relecture={activite.relecture} source={activite.source} />
      <span class="discret petit">environ {activite.dureeMinutes} min</span>
      <BoutonSignaler objet={{ type: 'activite', id: activite.id }} />
    </p>

    {#if type === 'vrai-faux'}
      <fieldset class="reponse">
        <legend>Ta réponse</legend>
        <div class="vf">
          {#each [{ v: 1, l: 'Vrai' }, { v: 0, l: 'Faux' }] as o (o.v)}
            <label class="vf-choix" class:choisi={choix[0] === o.v}>
              <input type="radio" name={nomChoix} checked={choix[0] === o.v} disabled={phase === 'correction'} onchange={() => (choix = [o.v])} />
              {o.l}
            </label>
          {/each}
        </div>
        <p class="discret petit">Puis justifie, sur papier ou au clavier.</p>
      </fieldset>
    {:else if type === 'critique' && activite.raisonnement?.length}
      <fieldset class="reponse">
        <legend>Quelle ligne est fausse ?</legend>
        <ol class="raisonnement">
          {#each activite.raisonnement as ligne, i (i)}
            {@const fautive = phase === 'correction' && activite.ligneFautive === i + 1}
            <li>
              <label class="ligne-r" class:choisi={choix[0] === i} class:fautive>
                <input type="radio" name={nomChoix} checked={choix[0] === i} disabled={phase === 'correction'} onchange={() => (choix = [i])} />
                <span class="numero" aria-hidden="true">{i + 1}</span>
                <span class="texte-ligne"><Contenu source={ligne} enLigne /></span>
                {#if fautive}<span class="visuellement-cache">(ligne fautive)</span>{/if}
              </label>
            </li>
          {/each}
        </ol>
        <p class="discret petit">Puis explique pourquoi elle est fausse.</p>
      </fieldset>
    {/if}

    {#if avecExpression}
      <ClavierMath
        id="saisie-{activite.id}"
        etiquette={type === 'calcul' ? 'Ton résultat' : 'Ton contre-exemple'}
        bind:valeur={saisie}
        desactive={phase === 'correction'}
        onvalider={phase === 'travail' && type === 'calcul' ? terminer : undefined}
      />
    {/if}

    <ZoneCopie id="copie-{activite.id}" bind:texte bind:photos verrouille={phase === 'correction'} facultatif={type === 'calcul'} />

    {#if lecture}
      <VerificationLecture lecture={lecture.lecture} photos={lecture.photos} fermer={() => (lecture = undefined)} />
    {/if}
  </section>

  <aside class="aide" aria-labelledby="retour-{activite.id}">
    {#if phase === 'travail'}
      <div class="carte">
        <h2 id="retour-{activite.id}">Ton travail</h2>
        <p class="doux">Cherche d'abord sans aide. Si tu bloques, une aide est là : elle est notée dans ton suivi, sans autre conséquence.</p>
      </div>
    {:else}
      <div class="carte verdict" aria-live="polite">
        <h2 id="retour-{activite.id}" tabindex="-1" bind:this={titreVerdict}>{titreCorrection}</h2>
        <p class="doux">{consigneCorrection}</p>
        {#if type === 'calcul' && verdict === 'faux' && activite.reponseAttendue}
          <p class="attendu">Résultat attendu : <Contenu source={`$${activite.reponseAttendue}$`} enLigne /></p>
        {/if}
        <p class="note-assistant">
          {#if retourAssistant?.statut === 'corrige'}
            <EtiquetteOrigine origine="ia" />
          {:else}
            {assistant.libelle}.
          {/if}
          Une démarche différente du corrigé peut être valide : c'est ton raisonnement qui compte.
        </p>
      </div>
    {/if}

    <div class="besoins">
      <p class="discret" id="besoin-{activite.id}">{phase === 'travail' ? 'De quoi as-tu besoin ?' : 'Pour comparer'}</p>
      <div class="pastilles" role="group" aria-labelledby="besoin-{activite.id}">
        <Bouton variante="pastille" actif={ouvert === 1} disabled={!activite.indices.length} onclick={() => ouvrir(1)}>{LIBELLES_AIDES[1]}</Bouton>
        <Bouton variante="pastille" actif={ouvert === 2} disabled={!activite.etapeCle} onclick={() => ouvrir(2)}>{LIBELLES_AIDES[2]}</Bouton>
        <Bouton variante="pastille" actif={ouvert === 3} onclick={() => ouvrir(3)}>{LIBELLES_AIDES[3]}</Bouton>
      </div>
    </div>
    <!-- Un vrai-faux se tranche sans la fiche ; elle s'ouvre une fois la correction affichée. -->
    {#if phase === 'correction' || type !== 'vrai-faux'}
      <RevoirFiche notions={activite.notions.slice(0, 2)} />
    {/if}

    <ActionsAssistant
      {activite}
      {phase}
      {texte}
      {photos}
      {choix}
      expression={saisie}
      indicesVus={activite.indices.slice(0, indicesVus)}
      onaide={(n) => {
        if (phase === 'travail' && n > aide) aide = n;
      }}
      oncorrection={(r) => (retourAssistant = r)}
      onlecture={(l, p) => (lecture = { lecture: l, photos: p })}
    />

    {#if ouvert === 1}
      <div class="carte panneau-aide">
        <p class="etiquette"><EtiquetteOrigine origine={activite.origine} relecture={activite.relecture} source={activite.source} /></p>
        <ol class="indices">
          {#each activite.indices.slice(0, Math.max(1, indicesVus)) as ind, i (i)}
            <li><Contenu source={ind} /></li>
          {/each}
        </ol>
        {#if indicesVus < activite.indices.length}
          <Bouton variante="lien" onclick={indiceSuivant}>Un autre indice</Bouton>
        {/if}
      </div>
    {:else if ouvert === 2 && activite.etapeCle}
      <div class="carte panneau-aide">
        <p class="etiquette"><EtiquetteOrigine origine={activite.origine} relecture={activite.relecture} source={activite.source} /></p>
        <Contenu source={activite.etapeCle} />
      </div>
    {:else if ouvert === 3}
      <div class="carte panneau-aide corrige">
        <p class="etiquette"><EtiquetteOrigine origine={activite.origine} relecture={activite.relecture} source={activite.source} /></p>
        <Contenu source={activite.corrige} />
        {#if activite.bareme}
          <h3>Barème</h3>
          <Contenu source={activite.bareme} />
        {/if}
        {#if activite.erreursFrequentes}
          <h3>Erreurs fréquentes</h3>
          <Contenu source={activite.erreursFrequentes} />
        {/if}
      </div>
    {/if}

    {#if phase === 'travail'}
      <div class="actions">
        <Bouton onclick={terminer} disabled={!pret}>J'ai terminé, voir la correction</Bouton>
        {#if !pret}
          <p class="discret petit">
            {type === 'calcul' ? 'Écris ton résultat pour continuer.' : type === 'critique' ? 'Désigne une ligne pour continuer.' : 'Choisis vrai ou faux pour continuer.'}
          </p>
        {/if}
      </div>
    {:else}
      <Conclusion
        {activite}
        {resultatPropose}
        autonomieProposee={autonomieDepuisAide(aide)}
        {libelleSuite}
        enregistrer={(ch) => enregistrer(issue(ch))}
        {continuer}
      />
    {/if}
  </aside>
</div>

<style>
  .exercice {
    display: flex;
    flex-wrap: wrap;
    gap: 32px;
    align-items: flex-start;
  }
  .travail {
    flex: 1 1 440px;
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 16px;
  }
  .aide {
    flex: 1 1 360px;
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 14px;
    position: sticky;
    top: 16px;
  }
  .titre {
    font-size: 17px;
    font-family: var(--police-texte);
    font-weight: 600;
    color: var(--encre-douce);
    margin-top: -8px;
    outline: none;
  }
  .titre:focus-visible {
    outline: 2px solid var(--rouge);
    outline-offset: 3px;
  }
  .enonce {
    font-family: var(--police-titre);
    font-size: 24px;
    line-height: 1.4;
  }
  .enonce.long {
    font-size: 19px;
    line-height: 1.5;
  }
  .meta {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    align-items: center;
    margin-top: -4px;
  }
  .reponse {
    border: 0;
    margin: 0;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  legend {
    font-weight: 600;
    padding: 0;
    margin-bottom: 8px;
  }
  .vf {
    display: flex;
    gap: 10px;
  }
  .vf-choix {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-height: var(--cible-min);
    min-width: 110px;
    padding: 10px 20px;
    border: 1px solid var(--bordure-douce);
    border-radius: 999px;
    background: var(--carte);
    font-weight: 500;
    cursor: pointer;
    transition: border-color var(--duree-courte) var(--courbe);
  }
  .vf-choix.choisi {
    border-color: var(--encre);
    background: var(--papier-fonce);
    font-weight: 600;
  }
  input[type='radio'] {
    position: absolute;
    opacity: 0;
    width: 1px;
    height: 1px;
  }
  label:has(input:focus-visible) {
    outline: 2px solid var(--rouge);
    outline-offset: 2px;
  }
  label:has(input:disabled) {
    cursor: default;
  }
  .raisonnement {
    list-style: none;
    margin: 0;
    padding: 0;
    border: 1px solid var(--ligne);
    border-radius: var(--rayon-moyen);
    background: var(--feuille);
    overflow: hidden;
  }
  .raisonnement li + li {
    border-top: 1px solid var(--ligne-cahier);
  }
  .ligne-r {
    display: flex;
    align-items: baseline;
    gap: 12px;
    padding: 10px 16px;
    min-height: var(--cible-min);
    cursor: pointer;
    transition: background var(--duree-courte) var(--courbe);
  }
  .ligne-r:hover {
    background: var(--papier);
  }
  .ligne-r.choisi {
    background: var(--papier-fonce);
  }
  .ligne-r.fautive .texte-ligne {
    background: var(--surligneur);
    border-radius: 3px;
    padding: 0 3px;
  }
  .numero {
    flex: 0 0 auto;
    width: 24px;
    height: 24px;
    border-radius: 50%;
    border: 1.5px solid var(--crayon);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: 12px;
    font-weight: 700;
    color: var(--gris);
  }
  .choisi .numero {
    border-color: var(--encre);
    background: var(--encre);
    color: var(--carte);
  }
  .fautive .numero {
    border-color: var(--rouge);
    background: var(--rouge);
    color: var(--carte);
  }
  .carte {
    background: var(--carte);
    border: 1px solid var(--ligne);
    border-radius: var(--rayon);
    padding: 20px 22px;
  }
  .carte h2 {
    font-size: 24px;
    margin-bottom: 6px;
    outline: none;
  }
  .doux {
    color: var(--encre-douce);
  }
  .verdict {
    animation: apparition var(--duree) var(--courbe);
  }
  .attendu {
    margin-top: 10px;
  }
  .note-assistant {
    margin-top: 14px;
    font-size: var(--taille-petit);
    color: var(--gris);
  }
  .besoins {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .besoins > p {
    font-size: 14px;
  }
  .pastilles {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }
  .panneau-aide {
    padding: 16px;
    border-radius: var(--rayon-moyen);
    animation: apparition var(--duree) var(--courbe);
  }
  .panneau-aide .etiquette {
    margin-bottom: 8px;
  }
  .panneau-aide h3 {
    font-size: 17px;
    margin: 14px 0 4px;
  }
  .indices {
    margin: 0;
    padding-left: 1.3em;
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .actions {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
    margin-top: 4px;
  }
  @media (max-width: 860px) {
    .aide {
      position: static;
    }
  }
  @keyframes apparition {
    from {
      opacity: 0;
      transform: translateY(4px);
    }
  }
</style>
