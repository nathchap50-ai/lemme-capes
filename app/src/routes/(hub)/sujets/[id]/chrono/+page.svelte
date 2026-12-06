<!--
  Sujet en conditions réelles : consignes, minuteur de la durée réelle (pause possible mais comptée),
  travail sur papier, puis photos de la copie et auto-évaluation exercice par exercice.
  Tout est enregistré au fur et à mesure : on peut quitter et reprendre (le minuteur se met alors en pause).
-->
<script lang="ts">
  import { page } from '$app/state';
  import { onDestroy, tick } from 'svelte';
  import ZoneCopie from '$lib/activites/ZoneCopie.svelte';
  import { app } from '$lib/etat/app.svelte';
  import { ouvrirLien } from '$lib/outils/systeme';
  import type { BilanExercice, SujetChrono } from '$lib/types';
  import Bouton from '$lib/ui/Bouton.svelte';
  import Contenu from '$lib/ui/Contenu.svelte';
  import Icone from '$lib/ui/Icone.svelte';
  import Panneau from '$lib/ui/Panneau.svelte';
  import { nomEpreuve, pagesLisibles } from '$lib/ui/sujets/catalogue';
  import {
    battement,
    bilanComplet,
    compterBilans,
    dureeDuSujet,
    enCoursDuSujet,
    exercicesTentes,
    formatDuree,
    gesteDuSujet,
    idActiviteExercice,
    LIBELLES_BILAN,
    mettreEnPause,
    nouveauSujet,
    reprendre,
    reprendreApresFermeture,
    tempsEcoule,
    tempsRestant,
    terminerComposition
  } from '$lib/ui/sujets/chrono';
  import { creerHorloge } from '$lib/ui/sujets/horloge.svelte';
  import Minuteur from '$lib/ui/sujets/Minuteur.svelte';

  const annale = $derived(app.base.annales?.get(page.params.id ?? ''));
  const profil = $derived(annale?.profil ? app.base.profils.get(annale.profil) : undefined);
  const duree = $derived(annale ? dureeDuSujet(annale, profil) : 300);
  const horloge = creerHorloge();

  /** Le passage en cours : repris tel qu'enregistré (temps arrêté au dernier signe de vie si l'app a été fermée). */
  let sujet = $state<SujetChrono | null>(null);
  let termine = $state<SujetChrono | null>(null);
  let confirmerFin = $state(false);
  let confirmerAbandon = $state(false);
  let titre = $state<HTMLElement>();
  let enregistrement = $state(false);

  $effect(() => {
    if (!annale || sujet || termine) return;
    const s = enCoursDuSujet(app.sujets, annale.id);
    if (s) {
      const repris = reprendreApresFermeture(s, Date.now());
      sujet = { ...repris, texte: repris.texte ?? '' };
      if (repris !== s) app.enregistrerSujet(repris);
    }
  });

  const restant = $derived(sujet ? tempsRestant(sujet, horloge.maintenant) : duree * 60);

  // Signe de vie toutes les 30 s pendant la composition, et fin automatique quand le temps est écoulé.
  let dernierBattement = 0;
  $effect(() => {
    const s = sujet;
    const t = horloge.maintenant;
    if (!s || s.etape !== 'composition' || !s.reprisLe) return;
    if (tempsRestant(s, t) <= 0) {
      changer(terminerComposition(s, t));
      return;
    }
    if (t - dernierBattement > 30_000) {
      dernierBattement = t;
      changer(battement(s, t), false);
    }
  });

  // Quitter la page met le minuteur en pause.
  onDestroy(() => {
    if (sujet?.etape === 'composition' && sujet.reprisLe) app.enregistrerSujet(mettreEnPause(sujet, Date.now()));
  });

  function changer(s: SujetChrono, rafraichir = true) {
    sujet = s;
    app.enregistrerSujet(s);
    if (rafraichir) horloge.rafraichir();
  }

  async function focaliserTitre() {
    await tick();
    titre?.focus();
  }

  function commencer() {
    if (!annale) return;
    changer(nouveauSujet(annale, duree, app.aujourdhui, Date.now()));
    focaliserTitre();
  }

  function basculerPause() {
    if (!sujet) return;
    const t = Date.now();
    changer(sujet.reprisLe ? mettreEnPause(sujet, t) : reprendre(sujet, t));
  }

  function finirComposition() {
    if (!sujet) return;
    confirmerFin = false;
    changer(terminerComposition(sujet, Date.now()));
    focaliserTitre();
  }

  function versBilan() {
    if (!sujet) return;
    changer({ ...sujet, etape: 'bilan' });
    focaliserTitre();
  }

  function evaluer(exercice: string, b: BilanExercice) {
    if (!sujet) return;
    changer({ ...sujet, bilans: { ...sujet.bilans, [exercice]: b } }, false);
  }

  async function enregistrerBilan() {
    if (!sujet || !annale || enregistrement) return;
    enregistrement = true;
    const geste = gesteDuSujet(annale);
    const tentes = exercicesTentes(annale, sujet);
    const ids: string[] = [];
    for (const { exercice, resultat } of tentes) {
      const activiteId = idActiviteExercice(annale.id, exercice.id);
      const t = await app.enregistrerTentative({
        activiteId,
        notions: exercice.notions,
        geste,
        contexte: 'sujet-chrono',
        resultat,
        autonomie: 'seul',
        inedit: !app.tentatives.some((x) => x.activiteId === activiteId),
        confusions: [],
        reponse: sujet.photos.length || sujet.texte ? { photos: sujet.photos.length ? sujet.photos : undefined, texte: sujet.texte || undefined } : undefined,
        correctionOrigine: 'jury',
        dureeSecondes: Math.round(sujet.secondes / Math.max(1, tentes.length))
      });
      ids.push(t.id);
    }
    const fini: SujetChrono = { ...sujet, etape: 'terminee', tentatives: ids, termineLe: new Date().toISOString() };
    await app.enregistrerSujet(fini);
    termine = fini;
    sujet = null;
    enregistrement = false;
    focaliserTitre();
  }

  async function abandonner() {
    if (!sujet) return;
    const id = sujet.id;
    sujet = null;
    confirmerAbandon = false;
    await app.supprimerSujet(id);
    focaliserTitre();
  }

  const CHOIX: BilanExercice[] = ['reussi', 'partiel', 'echoue', 'non-aborde'];
</script>

<svelte:head><title>{annale ? `${nomEpreuve(app.base, annale)} ${annale.session}, en conditions réelles` : 'Sujet'} · Lemme</title></svelte:head>

{#if !annale}
  <a href="/sujets" class="retour"><Icone nom="retour" taille={18} />Sujets du CAPES</a>
  <h1>Sujet introuvable</h1>
{:else}
  <a href="/sujets/{annale.id}" class="retour"><Icone nom="retour" taille={18} />{nomEpreuve(app.base, annale)} {annale.session}</a>

  {#if termine}
    {@const c = compterBilans(termine)}
    <section class="etape" aria-labelledby="t-fin">
      <p class="surtitre">En conditions réelles · terminé</p>
      <h1 id="t-fin" tabindex="-1" bind:this={titre}>Sujet terminé en {formatDuree(termine.secondes)}</h1>
      <p class="discret">
        {termine.pauses ? `${termine.pauses} pause${termine.pauses > 1 ? 's' : ''} pendant l'épreuve. ` : 'Sans pause. '}
        {(['reussi', 'partiel', 'echoue', 'non-aborde'] as const)
          .filter((k) => c[k])
          .map((k) => `${c[k]} ${LIBELLES_BILAN[k].toLowerCase()}`)
          .join(', ')}.
        Les exercices abordés comptent dans ta progression.
      </p>
      <div class="actions">
        <Bouton href="/sujets/{annale.id}">Reprendre question par question</Bouton>
        <Bouton href="/sujets" variante="secondaire">Tous les sujets</Bouton>
      </div>
    </section>
  {:else if !sujet}
    <section class="etape" aria-labelledby="t-avant">
      <p class="surtitre">En conditions réelles</p>
      <h1 id="t-avant" tabindex="-1" bind:this={titre}>{nomEpreuve(app.base, annale)}, session {annale.session}</h1>
      <div class="avant">
        <Panneau class="consignes">
          <h2>Avant de commencer</h2>
          <ol>
            <li>Prépare des feuilles, un stylo et le sujet officiel, imprimé ou ouvert à côté.</li>
            <li>Le minuteur compte <strong>{formatDuree(duree * 60)}</strong>, la durée de l'épreuve. Tu peux faire une pause : elle est notée dans le bilan.</li>
            <li>À la fin, tu photographies ta copie, puis tu fais un bilan exercice par exercice, avec le rapport du jury.</li>
            <li>Si tu quittes cette page, le minuteur se met en pause ; le sujet t'attend dans « En suspens ».</li>
          </ol>
          <div class="actions">
            <Bouton onclick={commencer}>Commencer le minuteur</Bouton>
            {#if annale.url}
              <Bouton variante="secondaire" onclick={() => ouvrirLien(annale.url!)}>Ouvrir le sujet officiel <Icone nom="externe" taille={14} /></Bouton>
            {/if}
          </div>
        </Panneau>
        <div class="apercu">
          <Minuteur restant={duree * 60} total={duree * 60} legende="pour tout le sujet" compact />
        </div>
      </div>
    </section>
  {:else if sujet.etape === 'composition'}
    <section class="etape composition" aria-labelledby="t-compo">
      <p class="surtitre">En conditions réelles · sur papier</p>
      <h1 id="t-compo" tabindex="-1" bind:this={titre} class="visuellement-cache">Composition en cours</h1>
      <Panneau class="cadran">
        <Minuteur {restant} total={sujet.dureeMinutes * 60} enPause={!sujet.reprisLe} />
        <div class="actions centre">
          <Bouton variante="secondaire" icone={sujet.reprisLe ? 'pause' : 'suivant'} onclick={basculerPause}>{sujet.reprisLe ? 'Pause' : 'Reprendre'}</Bouton>
          <Bouton onclick={() => (confirmerFin = true)}>J'ai terminé</Bouton>
          {#if annale.url}
            <Bouton variante="lien" onclick={() => ouvrirLien(annale.url!)}>Sujet officiel <Icone nom="externe" taille={14} /></Bouton>
          {/if}
        </div>
        {#if sujet.pauses}
          <p class="discret petit centre">{sujet.pauses} pause{sujet.pauses > 1 ? 's' : ''} prise{sujet.pauses > 1 ? 's' : ''} depuis le début.</p>
        {/if}
        {#if confirmerFin}
          <div class="confirmation" role="alertdialog" aria-labelledby="t-confirmer-fin">
            <p id="t-confirmer-fin"><strong>Poser le stylo ?</strong> Il reste {formatDuree(restant)}. Tu passeras aux photos de ta copie.</p>
            <div class="actions">
              <Bouton onclick={finirComposition}>Oui, j'ai terminé</Bouton>
              <Bouton variante="lien" onclick={() => (confirmerFin = false)}>Continuer à composer</Bouton>
            </div>
          </div>
        {/if}
      </Panneau>
      <details class="rappel">
        <summary><span class="chevron"><Icone nom="suivant" taille={16} /></span>Le plan du sujet</summary>
        <ol>
          {#each annale.exercices as x (x.id)}<li>{x.titre}</li>{/each}
        </ol>
      </details>
    </section>
  {:else if sujet.etape === 'copie'}
    <section class="etape" aria-labelledby="t-copie">
      <p class="surtitre">Composition terminée · {formatDuree(tempsEcoule(sujet, horloge.maintenant))}</p>
      <h1 id="t-copie" tabindex="-1" bind:this={titre}>Photographie ta copie</h1>
      <p class="discret">Page par page, dans l'ordre. Les photos restent sur cet ordinateur ; tu pourras les revoir dans ton historique.</p>
      <div class="copie">
        <ZoneCopie id="sujet-{sujet.id}" bind:photos={sujet.photos} bind:texte={sujet.texte} onchange={() => sujet && changer(sujet, false)} facultatif />
      </div>
      <div class="actions">
        <Bouton onclick={versBilan}>{sujet.photos.length || sujet.texte ? 'Passer au bilan' : 'Passer au bilan sans photo'}</Bouton>
      </div>
    </section>
  {:else}
    <section class="etape" aria-labelledby="t-bilan">
      <p class="surtitre">Bilan · {formatDuree(sujet.secondes)} de composition</p>
      <h1 id="t-bilan" tabindex="-1" bind:this={titre}>Exercice par exercice</h1>
      <p class="discret">Compare ta copie avec les éléments de correction du rapport du jury, puis dis ce qui a marché. Sois juste plutôt que sévère.</p>
      <div class="bilan">
        <ol class="exercices">
          {#each annale.exercices as x (x.id)}
            <li>
              <Panneau serre>
                <fieldset>
                  <legend><h2>{x.titre}</h2></legend>
                  {#if x.parties.length}
                    <ul class="parties">
                      {#each x.parties as p, i (i)}<li>{#if p.titre}<strong>{p.titre}</strong>{#if p.resume}{' : '}{/if}{/if}<Contenu source={p.resume} enLigne /></li>{/each}
                    </ul>
                  {/if}
                  <div class="choix" role="group" aria-label="Ton bilan pour {x.titre}">
                    {#each CHOIX as b (b)}
                      <Bouton variante="pastille" petit actif={sujet.bilans[x.id] === b} onclick={() => evaluer(x.id, b)}>{LIBELLES_BILAN[b]}</Bouton>
                    {/each}
                  </div>
                </fieldset>
              </Panneau>
            </li>
          {/each}
        </ol>
        <aside>
          <Panneau serre>
            <h2>Pour te corriger</h2>
            {#if annale.rapport}
              <Bouton variante="secondaire" onclick={() => ouvrirLien(annale.rapport!)}>
                Rapport du jury{#if annale.pagesRapport}, {pagesLisibles(annale.pagesRapport)}{/if} <Icone nom="externe" taille={14} />
              </Bouton>
            {/if}
            {#if annale.jury.length}
              <ul class="jury">
                {#each annale.jury as j, i (i)}<li>{#if j.titre}<strong>{j.titre}</strong>{' : '}{/if}<Contenu source={j.texte} enLigne /></li>{/each}
              </ul>
            {/if}
          </Panneau>
        </aside>
      </div>
      <div class="actions">
        <Bouton onclick={enregistrerBilan} disabled={!bilanComplet(annale, sujet) || enregistrement}>Enregistrer le bilan</Bouton>
        {#if !bilanComplet(annale, sujet)}<span class="discret petit">Un choix par exercice, même « Pas abordé ».</span>{/if}
      </div>
    </section>
  {/if}

  {#if sujet && !termine}
    <div class="abandon">
      {#if confirmerAbandon}
        <p><strong>Abandonner ce passage ?</strong> Rien ne sera enregistré dans ta progression.</p>
        <Bouton variante="secondaire" petit onclick={abandonner}>Abandonner</Bouton>
        <Bouton variante="lien" petit onclick={() => (confirmerAbandon = false)}>Garder</Bouton>
      {:else}
        <Bouton variante="lien" petit onclick={() => (confirmerAbandon = true)}>Abandonner ce passage</Bouton>
      {/if}
    </div>
  {/if}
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
    font-size: 36px;
    margin-top: 4px;
  }
  h1:focus {
    outline: none;
  }
  .etape {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }
  .avant {
    display: flex;
    flex-wrap: wrap;
    gap: 24px;
    align-items: stretch;
    margin-top: 6px;
  }
  .avant :global(.consignes) {
    flex: 3 1 440px;
    min-width: 0;
  }
  .avant :global(.consignes h2),
  .bilan h2 {
    font-size: 21px;
  }
  .avant :global(.consignes ol) {
    margin: 10px 0 0;
    padding-left: 1.3em;
    line-height: 1.6;
    max-width: 62ch;
  }
  .avant :global(.consignes li) {
    margin: 4px 0;
  }
  .apercu {
    flex: 2 1 280px;
    display: flex;
    align-items: center;
    padding: 10px 24px;
  }
  .apercu :global(.minuteur) {
    width: 100%;
  }
  .composition :global(.cadran) {
    max-width: 760px;
    width: 100%;
    margin: 4vh auto 0;
    padding: 34px 40px 24px;
    display: flex;
    flex-direction: column;
    gap: 14px;
  }
  .actions {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 10px;
    margin-top: 8px;
  }
  .centre {
    justify-content: center;
    text-align: center;
  }
  .confirmation {
    border-top: 1px solid var(--ligne-interne);
    padding-top: 14px;
  }
  .rappel {
    max-width: 760px;
    width: 100%;
    margin: 0 auto;
    color: var(--encre-douce);
  }
  .rappel summary {
    cursor: pointer;
    min-height: var(--cible-min);
    display: flex;
    align-items: center;
    font-weight: 600;
  }
  .rappel summary::-webkit-details-marker {
    display: none;
  }
  .chevron {
    display: inline-flex;
    margin-right: 6px;
    transition: transform var(--duree-courte) var(--courbe);
  }
  .rappel[open] .chevron {
    transform: rotate(90deg);
  }
  .rappel ol {
    margin: 0;
    padding-left: 1.3em;
  }
  .copie {
    max-width: 820px;
  }
  .bilan {
    display: flex;
    flex-wrap: wrap;
    gap: 20px;
    align-items: flex-start;
  }
  .exercices {
    flex: 3 1 520px;
    min-width: 0;
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }
  .bilan aside {
    flex: 1 1 260px;
    min-width: 0;
  }
  fieldset {
    border: 0;
    margin: 0;
    padding: 0;
    min-width: 0;
  }
  legend {
    padding: 0;
  }
  .parties {
    margin: 6px 0 0;
    padding-left: 1.1em;
    font-size: 14px;
    color: var(--encre-douce);
    line-height: 1.5;
  }
  .choix {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-top: 12px;
  }
  .jury {
    margin: 12px 0 0;
    padding-left: 1.1em;
    font-size: 14px;
    line-height: 1.5;
  }
  .jury li {
    margin: 5px 0;
  }
  .abandon {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 10px;
    margin-top: 10px;
    padding-top: 12px;
    border-top: 1px solid var(--ligne);
    color: var(--encre-douce);
  }
</style>
