<!--
  Positionnement (plein écran) : deux QCM de niveau concours sur chacune des premières étapes du chemin
  principal, sans correction au fil de l'eau. Rien n'est enregistré avant la fin ; une étape dont les deux
  réponses sont justes est validée d'un coup (elle ne revient qu'en révision), le reste ne compte pas.
-->
<script lang="ts">
  import { goto } from '$app/navigation';
  import { app } from '$lib/etat/app.svelte';
  import Bouton from '$lib/ui/Bouton.svelte';
  import Contenu from '$lib/ui/Contenu.svelte';
  import EtiquetteOrigine from '$lib/ui/EtiquetteOrigine.svelte';
  import Icone from '$lib/ui/Icone.svelte';
  import PointChemin from '$lib/ui/PointChemin.svelte';
  import { qcmMultiple } from '$lib/activites/logique';
  import { bilanDiagnostic, questionsDiagnostic, type BilanDiagnostic, type ReponseDiagnostic } from '$lib/diagnostic/diagnostic';
  import { tick } from 'svelte';

  // Les questions sont tirées une fois, à l'ouverture.
  const questions = questionsDiagnostic(app.base, app.reglages);

  let phase = $state<'accueil' | 'questions' | 'bilan'>('accueil');
  let indice = $state(0);
  let selection = $state<number[]>([]);
  let reponses = $state<ReponseDiagnostic[]>([]);
  let bilan = $state<BilanDiagnostic | null>(null);
  let enregistrement = $state(false);
  let titre = $state<HTMLElement>();

  const nombreEtapes = new Set(questions.map((q) => q.etape.id)).size;
  const question = $derived(questions[indice]);
  const multiple = $derived(question ? qcmMultiple(question.qcm) : false);

  async function focaliser() {
    await tick();
    titre?.focus();
    window.scrollTo({ top: 0 });
  }

  function commencer() {
    phase = 'questions';
    focaliser();
  }

  function choisir(i: number) {
    selection = multiple ? (selection.includes(i) ? selection.filter((x) => x !== i) : [...selection, i].sort()) : [i];
  }

  async function repondre(r: ReponseDiagnostic) {
    reponses = [...reponses, r];
    selection = [];
    if (indice + 1 < questions.length) {
      indice += 1;
      focaliser();
    } else {
      await terminer();
    }
  }

  async function terminer() {
    enregistrement = true;
    const b = bilanDiagnostic(questions, reponses);
    const validees = new Set(b.etapesValidees.map((e) => e.id));
    // Seules les étapes validées comptent : leurs réponses justes, et leurs notions en révision espacée.
    for (const q of b.reussies) {
      if (!validees.has(q.etape.id)) continue;
      await app.enregistrerTentative({
        activiteId: q.qcm.id,
        notions: q.qcm.notions,
        geste: q.qcm.geste,
        contexte: 'libre',
        resultat: 'reussi',
        autonomie: 'seul',
        inedit: true,
        confusions: [],
        reponse: { choix: reponses[questions.indexOf(q)] ?? [] }
      });
    }
    for (const et of b.etapesValidees) for (const n of et.notions) if (!app.memoire[`notion:${n}`]) await app.reviserElement(`notion:${n}`, 'bien');
    const avant = app.reglages.positionnement?.etapesValidees ?? [];
    await app.majReglages({
      diagnostic: 'fait',
      positionnement: { etapesValidees: [...new Set([...avant, ...validees])], le: app.aujourdhui }
    });
    bilan = b;
    enregistrement = false;
    phase = 'bilan';
    focaliser();
  }

  const statut = (i: number) => (i < indice ? 'faite' : i === indice ? 'aujourdhui' : 'a-venir') as 'faite' | 'aujourdhui' | 'a-venir';
  const bonnes = (i: number) => questions[i].qcm.choix.filter((c) => c.correct);
</script>

<svelte:head><title>Positionnement · Lemme</title></svelte:head>

<div class="ecran">
  <header class="barre">
    <a href="/" class="retour"><Icone nom="retour" taille={18} />{phase === 'bilan' ? "Aujourd'hui" : 'Quitter'}</a>
    {#if phase === 'questions'}
      <ol class="piste" aria-label="Question {indice + 1} sur {questions.length}">
        {#each questions as _, i (i)}
          <li><PointChemin statut={statut(i)} taille={i === indice ? 22 : 14} /></li>
        {/each}
      </ol>
    {/if}
  </header>

  <main class="contenu quadrille">
    {#if questions.length === 0}
      <section class="carte">
        <h1>Pas de positionnement pour ce chemin</h1>
        <p class="discret">Les questions de niveau concours ne sont pas encore rédigées pour le début de ce chemin. Il part du début.</p>
        <Bouton href="/">Revenir à aujourd'hui</Bouton>
      </section>
    {:else if phase === 'accueil'}
      <section class="carte">
        <p class="surtitre">Ton niveau · environ {questions.length * 2} minutes</p>
        <h1 tabindex="-1" bind:this={titre}>Te placer sur le chemin</h1>
        <p>
          {questions.length} questions de niveau concours, deux pour chacune des {nombreEtapes} premières étapes de ton chemin. Réponds comme le jour
          de l'épreuve, sans chercher trop longtemps. « Je ne sais pas » est une bonne réponse quand c'est le cas.
        </p>
        <p class="discret">
          Pas de correction au fil des questions : tu verras le bilan à la fin. Une étape dont les deux réponses sont justes est validée : le
          chemin la passe et ne la reprend qu'en révision. Une erreur ne compte pas contre toi, l'étape se fait simplement en séance.
        </p>
        <div class="actions">
          <Bouton onclick={commencer}>Commencer</Bouton>
          <Bouton variante="lien" href="/">Plus tard</Bouton>
        </div>
      </section>
    {:else if phase === 'questions' && question}
      <article class="carte question">
        <header class="tete">
          <p class="surtitre">Question {indice + 1} sur {questions.length} · {question.etape.titre}</p>
          <EtiquetteOrigine origine={question.qcm.origine} relecture={question.qcm.relecture} source={question.qcm.source} />
        </header>
        <h1 class="enonce" tabindex="-1" bind:this={titre} id="titre-diag">
          <Contenu source={question.qcm.question} enLigne />
        </h1>
        <p class="discret" id="consigne-diag">{multiple ? 'Plusieurs réponses sont justes : coche-les toutes.' : 'Une seule réponse est juste.'}</p>
        <ul class="choix" role={multiple ? 'group' : 'radiogroup'} aria-labelledby="titre-diag" aria-describedby="consigne-diag">
          {#each question.qcm.choix as c, i (`${question.qcm.id}-${i}`)}
            <li class="option" class:choisie={selection.includes(i)}>
              <label>
                <input type={multiple ? 'checkbox' : 'radio'} name="diag-{indice}" checked={selection.includes(i)} onchange={() => choisir(i)} />
                <span class="case" aria-hidden="true"></span>
                <span><Contenu source={c.texte} enLigne /></span>
              </label>
            </li>
          {/each}
        </ul>
        <div class="actions">
          <Bouton onclick={() => repondre([...selection])} disabled={!selection.length || enregistrement}>Valider</Bouton>
          <Bouton variante="secondaire" onclick={() => repondre(null)} disabled={enregistrement}>Je ne sais pas</Bouton>
        </div>
      </article>
    {:else if phase === 'bilan' && bilan}
      <section class="carte">
        <p class="surtitre">Positionnement terminé</p>
        <h1 tabindex="-1" bind:this={titre}>
          {#if bilan.etapesValidees.length}
            {bilan.etapesValidees.length} étape{bilan.etapesValidees.length > 1 ? 's' : ''} validée{bilan.etapesValidees.length > 1 ? 's' : ''} sur {nombreEtapes}
          {:else}
            Ton chemin part du début
          {/if}
        </h1>
        <p class="discret">{bilan.reussies.length} réponse{bilan.reussies.length > 1 ? 's' : ''} juste{bilan.reussies.length > 1 ? 's' : ''} sur {questions.length}.</p>
        {#if bilan.etapesValidees.length}
          <h2>Déjà en place</h2>
          <p class="discret">Ces étapes sont passées : elles reviendront seulement en révision.</p>
          <ul class="liste">
            {#each bilan.etapesValidees as et (et.id)}<li><PointChemin statut="faite" taille={16} />{et.titre}</li>{/each}
          </ul>
        {/if}
        {#if bilan.etapesAParcourir.length}
          <h2>À travailler en séance</h2>
          <p class="discret">Le chemin les reprend dans l'ordre, au niveau du concours.</p>
          <ul class="liste">
            {#each bilan.etapesAParcourir as et (et.id)}<li><PointChemin statut="a-venir" taille={16} />{et.titre}</li>{/each}
          </ul>
        {/if}
        <details class="corrections">
          <summary>Voir les réponses attendues</summary>
          <ol>
            {#each questions as q, i (q.qcm.id)}
              <li>
                <Contenu source={q.qcm.question} />
                {#each bonnes(i) as c, k (k)}
                  <p class="bonne"><strong>Réponse juste :</strong> <Contenu source={c.texte} enLigne /></p>
                  {#if c.explication}<Contenu source={c.explication} class="discret" />{/if}
                {/each}
              </li>
            {/each}
          </ol>
        </details>
        <div class="actions">
          <Bouton onclick={() => goto('/', { replaceState: true })}>Voir ma prochaine séance</Bouton>
        </div>
      </section>
    {/if}
  </main>
</div>

<style>
  .ecran {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
  }
  .barre {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 20px;
    padding: 14px var(--marge-page);
    border-bottom: 1px solid var(--ligne);
    background: var(--papier-fonce);
    position: sticky;
    top: 0;
    z-index: 10;
  }
  .retour {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    font-weight: 600;
    min-height: var(--cible-min);
  }
  .piste {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .piste li {
    display: inline-flex;
  }
  .contenu {
    flex: 1;
    padding: 36px var(--marge-page) 56px;
  }
  .carte {
    max-width: 760px;
    margin: 0 auto;
    background: var(--carte);
    border: 1px solid var(--ligne);
    border-radius: var(--rayon);
    padding: 28px 32px;
    display: flex;
    flex-direction: column;
    gap: 14px;
  }
  h1 {
    font-size: 30px;
    line-height: 1.2;
    outline: none;
  }
  h1:focus-visible {
    outline: 2px solid var(--rouge);
    outline-offset: 4px;
  }
  h2 {
    font-size: 20px;
    margin-top: 10px;
  }
  .tete {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: center;
    gap: 8px;
  }
  .enonce {
    font-weight: 400;
    font-size: 23px;
    line-height: 1.35;
  }
  .choix {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  .option {
    border: 1px solid var(--ligne);
    border-radius: var(--rayon-moyen);
    background: var(--carte);
  }
  .option.choisie {
    border-color: var(--encre);
  }
  label {
    display: flex;
    align-items: flex-start;
    gap: 12px;
    padding: 12px 16px;
    min-height: var(--cible-min);
    cursor: pointer;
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
    background: var(--carte);
  }
  input[type='checkbox'] + .case {
    border-radius: 5px;
  }
  .choisie .case {
    border-color: var(--encre);
    background: var(--encre);
    box-shadow: inset 0 0 0 3px var(--carte);
  }
  input:focus-visible + .case {
    outline: 2px solid var(--rouge);
    outline-offset: 2px;
  }
  .actions {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 12px;
    margin-top: 6px;
  }
  .liste {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .liste li {
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .corrections {
    margin-top: 8px;
    border-top: 1px solid var(--ligne-interne);
    padding-top: 12px;
  }
  .corrections summary {
    cursor: pointer;
    font-weight: 600;
    min-height: var(--cible-min);
    display: flex;
    align-items: center;
  }
  .corrections ol {
    display: flex;
    flex-direction: column;
    gap: 16px;
    padding-left: 22px;
  }
  .bonne {
    margin-top: 6px;
  }
</style>
