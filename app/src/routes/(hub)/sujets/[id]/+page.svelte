<!--
  Un sujet officiel : présentation, deux façons de le travailler (question par question, ou en conditions réelles),
  les exercices avec leurs notions, ce qu'en dit le jury et l'historique des passages chronométrés.
-->
<script lang="ts">
  import { page } from '$app/state';
  import LecteurSerie from '$lib/activites/LecteurSerie.svelte';
  import { nouvelleSerie, TAILLE_MIN_HISTORIQUE } from '$lib/activites/series';
  import { questionsDeLExercice } from '$lib/contenus/annales';
  import { app } from '$lib/etat/app.svelte';
  import { formatCourt } from '$lib/outils/dates';
  import { identifiant } from '$lib/outils/id';
  import { ouvrirLien } from '$lib/outils/systeme';
  import type { ExerciceAnnale, SerieLibre } from '$lib/types';
  import Bouton from '$lib/ui/Bouton.svelte';
  import Contenu from '$lib/ui/Contenu.svelte';
  import EtiquetteOrigine from '$lib/ui/EtiquetteOrigine.svelte';
  import Icone from '$lib/ui/Icone.svelte';
  import Panneau from '$lib/ui/Panneau.svelte';
  import PastilleNiveau, { LIBELLES_NIVEAU_NOTION } from '$lib/ui/progression/PastilleNiveau.svelte';
  import { nomEpreuve, pagesLisibles, rapportDuSujet, resumeSujet } from '$lib/ui/sujets/catalogue';
  import { compterBilans, dureeDuSujet, enCoursDuSujet, formatDuree, historiqueDuSujet, LIBELLES_BILAN } from '$lib/ui/sujets/chrono';

  const annale = $derived(app.base.annales?.get(page.params.id ?? ''));
  const profil = $derived(annale?.profil ? app.base.profils.get(annale.profil) : undefined);
  const duree = $derived(annale ? dureeDuSujet(annale, profil) : 0);
  const questions = $derived(annale ? (app.base.questionsParAnnale?.get(annale.id) ?? []) : []);
  const rapport = $derived(annale ? rapportDuSujet(app.base, annale) : undefined);
  const enCours = $derived(annale ? enCoursDuSujet(app.sujets, annale.id) : undefined);
  const historique = $derived(annale ? historiqueDuSujet(app.sujets, annale.id) : []);
  const niveaux = $derived(app.progression.notions);
  const titre = (id: string) => app.base.notions.get(id)?.titre ?? id;

  let serie = $state<SerieLibre | null>(null);

  function questionParQuestion(x?: ExerciceAnnale) {
    if (!annale) return;
    const elements = x ? questionsDeLExercice(app.base, annale, x) : questions;
    const titre = `${nomEpreuve(app.base, annale)} ${annale.session}${x ? ` · ${x.titre.split(/\s+[—–-]\s+/)[0]}` : ''} · question par question`;
    // Gardée comme une série libre : elle se reprend depuis l'entraînement libre et rejoint son historique.
    const s = nouvelleSerie(identifiant('serie'), titre, elements, app.aujourdhui, new Date().toISOString());
    if (elements.length >= TAILLE_MIN_HISTORIQUE) void app.enregistrerSerie(s);
    serie = s;
  }
</script>

<svelte:head><title>{annale ? `${nomEpreuve(app.base, annale)} ${annale.session}` : 'Sujet'} · Lemme</title></svelte:head>

{#if serie}
  {#key serie.id}
    <LecteurSerie {serie} onfin={() => (serie = null)} />
  {/key}
{:else if annale}
  <a href="/sujets" class="retour"><Icone nom="retour" taille={18} />Sujets du CAPES</a>

  <header>
    <p class="surtitre">{profil?.nomCourt ?? 'CAPES'} · session {annale.session}</p>
    <h1>{nomEpreuve(app.base, annale)}</h1>
    <div class="etiquettes">
      <EtiquetteOrigine origine={annale.origine} relecture={annale.relecture} source={annale.source} />
      <span class="discret petit">{resumeSujet(annale, duree)}</span>
    </div>
  </header>

  <div class="colonnes">
    <div class="principale">
      {#if annale.presentation}
        <div class="presentation"><Contenu source={annale.presentation} /></div>
      {/if}

      <section class="modes" aria-label="Deux façons de travailler ce sujet">
        <Panneau class="mode">
          <p class="surtitre">À ton rythme</p>
          <h2>Question par question</h2>
          <p class="discret">
            {#if questions.length}
              {questions.length} question{questions.length > 1 ? 's' : ''} inspirée{questions.length > 1 ? 's' : ''} du sujet, réécrite{questions.length > 1 ? 's' : ''} pour Lemme, avec indices et corrigé.
            {:else}
              Pas encore de question réécrite pour ce sujet. Les notions ci-dessous mènent aux fiches et aux exercices.
            {/if}
          </p>
          <div class="actions">
            <Bouton variante="secondaire" disabled={!questions.length} onclick={() => questionParQuestion()}>Commencer</Bouton>
          </div>
        </Panneau>
        <Panneau class="mode">
          <p class="surtitre">Le jour J, en répétition</p>
          <h2>En conditions réelles</h2>
          <p class="discret">{formatDuree(duree * 60)} sur papier avec le sujet officiel, puis les photos de ta copie et un bilan exercice par exercice.</p>
          <div class="actions">
            <Bouton href="/sujets/{annale.id}/chrono">{enCours ? 'Reprendre' : 'Préparer'}</Bouton>
            {#if annale.url}
              <Bouton variante="lien" onclick={() => ouvrirLien(annale.url!)}>Sujet officiel <Icone nom="externe" taille={14} /></Bouton>
            {/if}
          </div>
        </Panneau>
      </section>

      <section aria-labelledby="t-exercices">
        <h2 id="t-exercices" class="titre-section">Exercices et notions</h2>
        <ol class="exercices">
          {#each annale.exercices as x (x.id)}
            {@const qx = questionsDeLExercice(app.base, annale, x)}
            <li>
              <Panneau element="article" serre>
                <div class="tete-exercice">
                  <h3>{x.titre}</h3>
                  {#if qx.length}
                    <Bouton variante="lien" petit onclick={() => questionParQuestion(x)}>{qx.length} question{qx.length > 1 ? 's' : ''}</Bouton>
                  {/if}
                </div>
                <ul class="parties">
                  {#each x.parties as p, i (i)}
                    <li>
                      {#if p.titre}<strong>{p.titre}</strong>{' : '}{/if}<Contenu source={p.resume} enLigne />
                    </li>
                  {/each}
                </ul>
                {#if x.notions.length}
                  <ul class="notions" aria-label="Notions mobilisées">
                    {#each x.notions as n (n)}
                      <li>
                        <a href="/notions/{n}" title={LIBELLES_NIVEAU_NOTION[niveaux[n] ?? 'non-aborde']}>
                          <PastilleNiveau niveau={niveaux[n] ?? 'non-aborde'} taille={11} />
                          {titre(n)}
                          <span class="visuellement-cache">({LIBELLES_NIVEAU_NOTION[niveaux[n] ?? 'non-aborde']})</span>
                        </a>
                      </li>
                    {/each}
                  </ul>
                {/if}
              </Panneau>
            </li>
          {/each}
        </ol>
      </section>
    </div>

    <aside>
      {#if annale.jury.length || rapport}
        <Panneau serre>
          <h2>Ce qu'en dit le jury</h2>
          {#if annale.jury.length}
            <ul class="jury">
              {#each annale.jury as j, i (i)}
                <li>
                  {#if j.titre}<strong>{j.titre}</strong>{/if}{#if j.pages}<span class="discret">{` (p. ${j.pages})`}</span>{/if}{#if j.titre}{' : '}{/if}<Contenu source={j.texte} enLigne />
                </li>
              {/each}
            </ul>
          {/if}
          <div class="liens-jury">
            {#if rapport}<a href="/sujets/rapports/{rapport.id}">Conseils du rapport {rapport.session}</a>{/if}
            {#if annale.rapport}
              <button type="button" class="externe" onclick={() => ouvrirLien(annale.rapport!)}>
                Rapport officiel{#if annale.pagesRapport}, {pagesLisibles(annale.pagesRapport)}{/if} <Icone nom="externe" taille={14} />
              </button>
            {/if}
          </div>
        </Panneau>
      {/if}

      {#if historique.length}
        <Panneau serre>
          <h2>Tes passages chronométrés</h2>
          <ul class="historique">
            {#each historique as h (h.id)}
              {@const c = compterBilans(h)}
              <li>
                <strong>{formatCourt(h.jour)}</strong> · {formatDuree(h.secondes)}{h.pauses ? `, ${h.pauses} pause${h.pauses > 1 ? 's' : ''}` : ''}
                <span class="discret petit">
                  {(['reussi', 'partiel', 'echoue', 'non-aborde'] as const)
                    .filter((k) => c[k])
                    .map((k) => `${c[k]} ${LIBELLES_BILAN[k].toLowerCase()}`)
                    .join(' · ')}
                </span>
              </li>
            {/each}
          </ul>
        </Panneau>
      {/if}
    </aside>
  </div>
{:else}
  <a href="/sujets" class="retour"><Icone nom="retour" taille={18} />Sujets du CAPES</a>
  <h1>Sujet introuvable</h1>
  <p class="discret">Ce sujet n'est pas (ou plus) référencé.</p>
{/if}

<style>
  .retour {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-weight: 600;
    min-height: var(--cible-min);
    align-self: flex-start;
  }
  h1 {
    font-size: 38px;
    margin-top: 4px;
  }
  .etiquettes {
    margin-top: 10px;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 12px;
  }
  .colonnes {
    display: flex;
    flex-wrap: wrap;
    gap: 24px;
    align-items: flex-start;
  }
  .principale {
    flex: 3 1 560px;
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 20px;
  }
  aside {
    flex: 1 1 280px;
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 14px;
  }
  .presentation {
    max-width: 72ch;
    color: var(--encre-douce);
    line-height: 1.6;
  }
  .modes {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 260px), 1fr));
    gap: 14px;
  }
  .modes :global(.mode) {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }
  .modes h2 {
    font-size: 23px;
  }
  .actions {
    margin-top: auto;
    padding-top: 10px;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 10px;
  }
  .titre-section {
    font-size: 22px;
    margin-bottom: 10px;
  }
  .exercices {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }
  .tete-exercice {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 10px;
  }
  h3 {
    font-size: 19px;
  }
  .parties {
    margin: 6px 0 0;
    padding-left: 1.1em;
    line-height: 1.55;
  }
  .parties li {
    margin: 4px 0;
  }
  .notions {
    list-style: none;
    margin: 10px 0 0;
    padding: 10px 0 0;
    border-top: 1px solid var(--ligne-interne);
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }
  .notions a {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 4px 10px;
    min-height: 32px;
    border: 1px solid var(--ligne);
    border-radius: 999px;
    font-size: 14px;
    background: var(--papier-clair);
  }
  .notions a:hover {
    border-color: var(--encre);
  }
  aside h2 {
    font-size: 18px;
    margin-bottom: 8px;
  }
  .jury,
  .historique {
    margin: 0;
    padding-left: 1.1em;
    font-size: 14px;
    line-height: 1.5;
  }
  .jury li,
  .historique li {
    margin: 6px 0;
  }
  .historique span {
    display: block;
  }
  .liens-jury {
    margin-top: 10px;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    font-size: 14px;
  }
  .liens-jury a {
    font-weight: 600;
    text-decoration: underline;
    text-decoration-color: var(--rouge);
    text-underline-offset: 3px;
    min-height: var(--cible-min);
    display: inline-flex;
    align-items: center;
  }
  .externe {
    background: none;
    border: 0;
    padding: 0;
    min-height: var(--cible-min);
    display: inline-flex;
    align-items: center;
    gap: 4px;
    color: var(--encre-douce);
    font-size: 14px;
    text-align: left;
  }
  .externe:hover {
    color: var(--rouge);
  }
</style>
