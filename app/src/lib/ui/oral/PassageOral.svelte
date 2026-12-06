<!--
  Un passage d'oral, étape par étape, sans IA :
  - leçon et exercice : préparation chronométrée (raccourcissable) sur papier, grille d'auto-contrôle du plan,
    exposé chronométré (puis développement pour la leçon), questions du jury à voix haute, bilan ;
  - entretien : réponse à voix haute chronométrée, relances, grille, bilan.
  L'état vit chez le parent (`onchange`) : on peut quitter l'écran et retrouver le passage, minuteur compris.
-->
<script lang="ts">
  import { onMount, tick } from 'svelte';
  import { enregistrerIssue } from '$lib/activites/enregistrer';
  import { app } from '$lib/etat/app.svelte';
  import type { Exercice, Resultat, Tentative } from '$lib/types';
  import Bouton from '../Bouton.svelte';
  import Contenu from '../Contenu.svelte';
  import EtiquetteOrigine from '../EtiquetteOrigine.svelte';
  import Icone from '../Icone.svelte';
  import Panneau from '../Panneau.svelte';
  import { arreter, demarrer, ecoule, formatDuree, LIBELLES_BILAN, restant } from '../sujets/chrono';
  import { creerHorloge } from '../sujets/horloge.svelte';
  import Minuteur from '../sujets/Minuteur.svelte';
  import Enregistreur from './Enregistreur.svelte';
  import EtapesPassage from './EtapesPassage.svelte';
  import GrilleAutoControle from './GrilleAutoControle.svelte';
  import {
    decouperTitre,
    DEVELOPPEMENT_MINUTES,
    dureesPreparation,
    etapesPour,
    etapeSuivante,
    grillePour,
    LIBELLES_NATURE,
    libelleEtape,
    natureSituation,
    pointsFaibles,
    resultatDepuisGrille,
    type EpreuveOrale,
    type EtapeOral,
    type EtatPassage
  } from './logique';
  import QuestionsJury from './QuestionsJury.svelte';

  let {
    epreuve,
    sujet,
    passage,
    onchange,
    ontermine,
    focaliser: focaliserAuDebut = false
  }: {
    epreuve: EpreuveOrale;
    sujet: Exercice;
    passage: EtatPassage;
    onchange: (p: EtatPassage) => void;
    ontermine: (t: Tentative) => void;
    /** Place le focus sur le titre à l'affichage (situation suivante d'un entretien). */
    focaliser?: boolean;
  } = $props();

  const horloge = creerHorloge();
  const type = $derived(epreuve.type);
  const nature = $derived(type === 'entretien' ? natureSituation(sujet) : undefined);
  const grille = $derived(grillePour(type, nature));
  const etapes = $derived(etapesPour(type));
  const titre = $derived(decouperTitre(sujet.titre));
  const minutesParole = $derived(passage.etape === 'developpement' ? DEVELOPPEMENT_MINUTES : epreuve.exposeMinutes);

  const CHRONOMETREES: EtapeOral[] = ['preparation', 'expose', 'developpement'];
  const chronometree = $derived(CHRONOMETREES.includes(passage.etape));
  const dureeEtape = $derived(passage.etape === 'preparation' ? passage.preparationMinutes * 60 : minutesParole * 60);
  const reste = $derived(restant(passage.minuteur, dureeEtape, horloge.maintenant));
  const grilleComplete = $derived(grille.every((c) => passage.grille[c.id]));

  let enTete = $state<HTMLElement>();
  let titreSujet = $state<HTMLElement>();
  onMount(() => {
    if (focaliserAuDebut) titreSujet?.focus();
  });
  let enregistrement = $state(false);

  // Le minuteur s'arrête de lui-même à la fin du temps imparti.
  $effect(() => {
    if (chronometree && passage.minuteur.reprisLe && reste <= 0) onchange({ ...passage, minuteur: { secondes: dureeEtape } });
  });

  async function focaliser() {
    await tick();
    enTete?.focus();
  }

  function passerA(suivante: EtapeOral) {
    const t = Date.now();
    const temps = Math.min(dureeEtape, ecoule(passage.minuteur, t));
    const p: EtatPassage = { ...passage, etape: suivante, minuteur: { secondes: 0 } };
    if (passage.etape === 'preparation') p.preparationSecondes = temps;
    if (passage.etape === 'expose' || passage.etape === 'developpement') p.exposeSecondes = passage.exposeSecondes + temps;
    if (CHRONOMETREES.includes(suivante)) p.minuteur = demarrer({ secondes: 0 }, t);
    if (suivante === 'bilan' && !p.resultat) p.resultat = resultatDepuisGrille(grille, p.grille);
    onchange(p);
    horloge.rafraichir();
    focaliser();
  }

  const suivante = () => passerA(etapeSuivante(type, passage.etape));

  function basculerPause() {
    const t = Date.now();
    onchange({ ...passage, minuteur: passage.minuteur.reprisLe ? arreter(passage.minuteur, t) : demarrer(passage.minuteur, t) });
    horloge.rafraichir();
  }

  function basculerConfusion(id: string) {
    const c = passage.confusions ?? [];
    onchange({ ...passage, confusions: c.includes(id) ? c.filter((x) => x !== id) : [...c, id] });
  }

  async function enregistrer() {
    if (!passage.resultat || enregistrement) return;
    enregistrement = true;
    const t = await enregistrerIssue(
      sujet,
      {
        resultat: passage.resultat,
        autonomie: 'seul',
        confusions: passage.confusions ?? [],
        dureeSecondes: passage.preparationSecondes + passage.exposeSecondes || undefined
      },
      { contexte: 'libre' }
    );
    enregistrement = false;
    ontermine(t);
  }

  const consigneParole = $derived.by(() => {
    if (passage.etape === 'developpement')
      return 'Le jury choisit l’un de tes développements. Choisis-en un toi-même, au hasard si tu peux, et présente-le en 10 minutes au plus.';
    if (type === 'lecon') return 'Présente ton plan en 20 minutes au plus. Le jury l’a sous les yeux : commente tes choix plutôt que de le relire.';
    if (type === 'exercice') return 'Présente l’exercice et la notion mise en jeu en 20 minutes au plus, à voix haute, debout si tu peux.';
    if (nature === 'parcours') return 'Présente ton parcours et ta motivation à voix haute, 5 minutes au plus, sans lire de notes.';
    return 'Réponds à voix haute : dis ce qui est en jeu, ce que tu fais sur le moment, puis dans les jours qui suivent.';
  });

  const titreCorrige = $derived(
    type === 'lecon' ? 'Comparer avec un plan possible' : type === 'exercice' ? 'Comparer avec une résolution possible' : 'Des pistes de réponse'
  );
  const RESULTATS: Resultat[] = ['reussi', 'partiel', 'echoue'];
  const confusions = $derived(sujet.confusions.map((id) => app.base.confusions.get(id)).filter((c) => !!c));
</script>

<section class="passage" aria-labelledby="titre-passage">
  <header class="en-tete">
    <p class="surtitre">{epreuve.nom}{nature ? ` · ${LIBELLES_NATURE[nature]}` : ''}{titre.numero ? ` · ${titre.numero}` : ''}</p>
    <h2 id="titre-passage" class="serif" tabindex="-1" bind:this={titreSujet}>{titre.intitule}</h2>
    <EtapesPassage {type} {etapes} actuelle={passage.etape} />
  </header>

  <h3 class="visuellement-cache" tabindex="-1" bind:this={enTete}>{libelleEtape(type, passage.etape)}</h3>

  {#if passage.etape === 'avant'}
    <div class="deux">
      <Panneau class="sujet">
        <div class="ligne-haut">
          <h3>Le sujet</h3>
          <EtiquetteOrigine origine={sujet.origine} relecture={sujet.relecture} source={sujet.source} />
        </div>
        <Contenu source={sujet.enonce} />
      </Panneau>
      <Panneau class="lancement">
        {#if type === 'entretien'}
          <h3>Sans préparation</h3>
          <p>Lis la situation, prends quelques secondes, puis réponds à voix haute. Le minuteur compte {epreuve.exposeMinutes} minutes ; ensuite viennent les relances du jury.</p>
          <Bouton onclick={suivante}>Commencer ma réponse</Bouton>
        {:else}
          <h3>Ta préparation</h3>
          <p>Sur papier, sans document. Le jour du concours, tu disposes de {formatDuree(epreuve.preparationMinutes * 60)}. Tu peux t'entraîner sur une version courte.</p>
          <div class="durees" role="group" aria-label="Durée de préparation">
            {#each dureesPreparation(epreuve.preparationMinutes) as d (d)}
              <Bouton variante="pastille" petit actif={passage.preparationMinutes === d} onclick={() => onchange({ ...passage, preparationMinutes: d })}>
                {formatDuree(d * 60)}{d === epreuve.preparationMinutes ? ' (réel)' : ''}
              </Bouton>
            {/each}
          </div>
          <Bouton onclick={suivante}>Commencer la préparation</Bouton>
        {/if}
      </Panneau>
    </div>
  {:else if chronometree}
    <div class="deux chrono">
      <Panneau class="cadran">
        <Minuteur
          restant={reste}
          total={dureeEtape}
          enPause={!passage.minuteur.reprisLe && reste > 0}
          legende={reste <= 0 ? (passage.etape === 'preparation' ? 'Le temps de préparation est écoulé.' : 'Le jury t’arrête ici.') : undefined}
          compact
        />
        <p class="consigne">{passage.etape === 'preparation' ? 'Construis ton plan sur papier. Le minuteur continue même si tu changes d’écran.' : consigneParole}</p>
        <div class="actions centre">
          {#if reste > 0}
            <Bouton variante="secondaire" icone={passage.minuteur.reprisLe ? 'pause' : 'suivant'} onclick={basculerPause}>{passage.minuteur.reprisLe ? 'Pause' : 'Reprendre'}</Bouton>
          {/if}
          <Bouton onclick={suivante}>
            {#if passage.etape === 'preparation'}J'ai fini ma préparation{:else if passage.etape === 'developpement' || type !== 'lecon'}J'ai terminé{:else}Passer au développement{/if}
          </Bouton>
        </div>
        {#if passage.etape !== 'preparation'}<Enregistreur titre={sujet.titre} sujetId={sujet.id} />{/if}
      </Panneau>
      <Panneau class="sujet">
        <div class="ligne-haut">
          <h3>Le sujet</h3>
          <EtiquetteOrigine origine={sujet.origine} relecture={sujet.relecture} source={sujet.source} />
        </div>
        <Contenu source={sujet.enonce} />
        {#if passage.etape === 'preparation' && (sujet.indices.length || sujet.etapeCle)}
          <details class="pouce">
            <summary><span class="chevron"><Icone nom="suivant" taille={16} /></span>Un coup de pouce (hors conditions réelles)</summary>
            {#if sujet.indices.length}
              <ol>{#each sujet.indices as ind, k (k)}<li><Contenu source={ind} enLigne /></li>{/each}</ol>
            {/if}
            {#if sujet.etapeCle}<p><strong>Point d'appui.</strong> <Contenu source={sujet.etapeCle} enLigne /></p>{/if}
          </details>
        {/if}
      </Panneau>
    </div>
  {:else if passage.etape === 'grille'}
    <Panneau class="grille-panneau">
      <h3>{type === 'entretien' ? 'Regarde ta réponse avec du recul' : 'Relis ton plan avant de parler'}</h3>
      <p class="discret intro-grille">
        {type === 'entretien' ? 'Pour chaque point, sois juste plutôt que sévère.' : 'Une question par critère. Ce qui manque encore, tu peux l’ajouter maintenant : le minuteur de l’exposé ne démarre qu’ensuite.'}
      </p>
      <GrilleAutoControle criteres={grille} reponses={passage.grille} onchange={(g) => onchange({ ...passage, grille: g })} />
      <div class="actions">
        <Bouton onclick={suivante} disabled={!grilleComplete}>
          {type === 'entretien' ? 'Voir le bilan' : `Commencer l’exposé (${epreuve.exposeMinutes} min)`}
        </Bouton>
        {#if !grilleComplete}<span class="discret petit">Une réponse par critère.</span>{/if}
      </div>
    </Panneau>
  {:else if passage.etape === 'questions'}
    <Panneau class="questions-panneau">
      <QuestionsJury
        {sujet}
        index={passage.question}
        onindex={(i) => onchange({ ...passage, question: i })}
        consigne={type === 'entretien' ? 'Le jury relance : réponds à voix haute, en restant concret.' : undefined}
      />
      <div class="actions fin">
        <Bouton onclick={suivante}>{type === 'entretien' ? 'Terminer l’échange' : 'Terminer l’échange et faire le bilan'}</Bouton>
      </div>
    </Panneau>
  {:else}
    {@const faibles = pointsFaibles(grille, passage.grille)}
    <div class="deux bilan">
      <Panneau class="bilan-panneau">
        <h3>Ton bilan</h3>
        <p class="discret">
          {#if passage.preparationSecondes}Préparation : {formatDuree(passage.preparationSecondes)} sur {formatDuree(passage.preparationMinutes * 60)}.{' '}{/if}
          {#if passage.exposeSecondes}Temps de parole : {formatDuree(passage.exposeSecondes)}.{/if}
        </p>
        {#if faibles.length}
          <p class="sous-titre">À retravailler d'après ta grille</p>
          <ul class="faibles">{#each faibles as f (f)}<li>{f}</li>{/each}</ul>
        {:else if grilleComplete}
          <p>Ta grille est entièrement cochée. Vérifie-la avec la proposition ci-contre.</p>
        {/if}

        <fieldset>
          <legend class="sous-titre">Au total, ce passage est</legend>
          <div class="choix">
            {#each RESULTATS as r (r)}
              <Bouton variante="pastille" petit actif={passage.resultat === r} onclick={() => onchange({ ...passage, resultat: r })}>{LIBELLES_BILAN[r]}</Bouton>
            {/each}
          </div>
        </fieldset>

        {#if confusions.length}
          <fieldset>
            <legend class="sous-titre">Un de ces pièges ?</legend>
            <div class="choix">
              {#each confusions as c (c.id)}
                <Bouton variante="pastille" petit actif={passage.confusions?.includes(c.id)} onclick={() => basculerConfusion(c.id)}>{c.libelle}</Bouton>
              {/each}
            </div>
          </fieldset>
        {/if}

        <div class="actions">
          <Bouton onclick={enregistrer} disabled={!passage.resultat || enregistrement}>Enregistrer le passage</Bouton>
          {#if !passage.resultat}<span class="discret petit">Choisis un bilan.</span>{/if}
        </div>
      </Panneau>

      <Panneau class="corrige">
        <details open={passage.vuCorrige} ontoggle={(e) => e.currentTarget.open && !passage.vuCorrige && onchange({ ...passage, vuCorrige: true })}>
          <summary><span class="chevron"><Icone nom="suivant" taille={16} /></span>{titreCorrige}</summary>
          <div class="ligne-haut"><EtiquetteOrigine origine={sujet.origine} relecture={sujet.relecture} source={sujet.source} /></div>
          <Contenu source={sujet.corrige} />
          {#if sujet.erreursFrequentes}
            <h4>Erreurs fréquentes</h4>
            <Contenu source={sujet.erreursFrequentes} />
          {/if}
        </details>
      </Panneau>
    </div>
  {/if}
</section>

<style>
  .passage {
    display: flex;
    flex-direction: column;
    gap: 18px;
  }
  .en-tete {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }
  .en-tete h2 {
    font-size: 30px;
    line-height: 1.2;
    max-width: 40ch;
    margin-bottom: 14px;
  }
  .en-tete :global(.etapes) {
    max-width: 780px;
  }
  h3:focus,
  h2:focus {
    outline: none;
  }
  .deux {
    display: flex;
    flex-wrap: wrap;
    gap: 20px;
    align-items: flex-start;
  }
  .deux > :global(*) {
    min-width: 0;
  }
  .deux :global(.sujet) {
    flex: 3 1 440px;
  }
  .deux :global(.lancement) {
    flex: 2 1 300px;
    display: flex;
    flex-direction: column;
    gap: 12px;
    align-items: flex-start;
  }
  .chrono :global(.cadran) {
    flex: 2 1 340px;
    display: flex;
    flex-direction: column;
    gap: 14px;
    padding-top: 26px;
  }
  .bilan :global(.bilan-panneau) {
    flex: 2 1 360px;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }
  .bilan :global(.corrige) {
    flex: 3 1 440px;
  }
  .ligne-haut {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 10px;
    margin-bottom: 8px;
  }
  h3 {
    font-size: 21px;
  }
  .durees,
  .choix {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }
  .consigne {
    color: var(--encre-douce);
    text-align: center;
    max-width: 44ch;
    margin: 0 auto;
  }
  .actions {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 10px;
    margin-top: 6px;
  }
  .centre {
    justify-content: center;
  }
  .fin {
    margin-top: 18px;
    padding-top: 14px;
    border-top: 1px solid var(--ligne-interne);
  }
  :global(.grille-panneau),
  :global(.questions-panneau) {
    max-width: 880px;
  }
  .intro-grille {
    margin: 4px 0 10px;
  }
  details summary {
    cursor: pointer;
    min-height: var(--cible-min);
    display: flex;
    align-items: center;
    font-weight: 600;
  }
  details summary::-webkit-details-marker {
    display: none;
  }
  .chevron {
    display: inline-flex;
    margin-right: 6px;
    transition: transform var(--duree-courte) var(--courbe);
  }
  details[open] > summary .chevron {
    transform: rotate(90deg);
  }
  .pouce {
    margin-top: 12px;
    border-top: 1px solid var(--ligne-interne);
    padding-top: 4px;
    color: var(--encre-douce);
  }
  .pouce ol {
    margin: 0 0 8px;
    padding-left: 1.3em;
  }
  :global(.corrige) summary {
    font-family: var(--police-titre);
    font-size: 21px;
    font-weight: 500;
  }
  :global(.corrige) h4 {
    margin-top: 16px;
    font-size: 17px;
  }
  .sous-titre {
    font-weight: 600;
    margin-top: 4px;
  }
  .faibles {
    margin: 0;
    padding-left: 1.2em;
    color: var(--encre-douce);
  }
  fieldset {
    border: 0;
    padding: 0;
    margin: 0;
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  legend {
    padding: 0;
    margin-bottom: 8px;
  }
</style>
