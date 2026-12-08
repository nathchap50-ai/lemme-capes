<!--
  Réglages (docs/03 § 3.13) : concours, jours et durée, semaines allégées, pauses, affichage, mes données.
  Chaque changement est enregistré tout de suite ; le chemin se recalcule seul.
  La section « Assistant » (connexions, garde-fous, journal) vit dans `lib/assistant/ConnexionsAssistant.svelte`.
-->
<script lang="ts">
  import { goto } from '$app/navigation';
  import ConnexionsAssistant from '$lib/assistant/ConnexionsAssistant.svelte';
  import { app } from '$lib/etat/app.svelte';
  import { formatJourMois } from '$lib/outils/dates';
  import { ouvrirLien } from '$lib/outils/systeme';
  import { PAGE_DERNIERE_VERSION, VERSION } from '$lib/outils/version';
  import type { JourSemaine, Reglages } from '$lib/types';
  import Bouton from '$lib/ui/Bouton.svelte';
  import EnTetePage from '$lib/ui/EnTetePage.svelte';
  import ChoixConcours from '$lib/ui/accueil/reglages/ChoixConcours.svelte';
  import ChoixJours from '$lib/ui/accueil/reglages/ChoixJours.svelte';
  import ChoixPauses from '$lib/ui/accueil/reglages/ChoixPauses.svelte';
  import { enregistrerFichier } from '$lib/ui/accueil/reglages/fichiers';
  import {
    choisirDossierExterne,
    enregistrerSauvegardeComplete,
    lireCopie,
    listerCopies,
    nomDossier,
    ouvrirSauvegarde,
    type CopieDisponible,
    type SauvegardeChoisie
  } from '$lib/donnees/copies';
  import { dansTauri } from '$lib/donnees';
  import { CHARGES, fixerCharge, prochainesSemaines } from '$lib/ui/accueil/reglages/semaines';

  const profils = [...app.base.profils.values()];
  const r = app.reglages;

  let concours = $state<Reglages['concours']>(r.concours);
  let cafep = $state(r.cafep);
  let jours = $state<JourSemaine[]>([...r.joursTravailles]);
  let minutes = $state(r.minutesParJour);
  let minutesWeekend = $state<number | null>(r.minutesWeekend);
  let exclureFeries = $state(r.exclureFeries);
  let datesBloquees = $state([...r.datesBloquees]);
  let dateDebut = $state(r.dateDebut);

  // Enregistrement immédiat des choix faits avec les composants partagés.
  $effect(() => {
    const modifs: Partial<Reglages> = {
      concours,
      cafep,
      joursTravailles: $state.snapshot(jours),
      minutesParJour: minutes,
      minutesWeekend,
      exclureFeries,
      datesBloquees: $state.snapshot(datesBloquees),
      dateDebut: dateDebut || app.reglages.dateDebut
    };
    if (modifs.joursTravailles!.length === 0) return;
    const actuel = app.reglages;
    const change = (Object.keys(modifs) as (keyof Reglages)[]).some((k) => JSON.stringify(modifs[k]) !== JSON.stringify(actuel[k]));
    if (change) app.majReglages(modifs);
  });

  const semaines = $derived(prochainesSemaines(app.aujourdhui, 12, app.profil?.dateEcrits));
  const charge = (lundi: string) => app.reglages.semainesAllegees[lundi] ?? 1;
  function changerCharge(lundi: string, facteur: number) {
    app.majReglages({ semainesAllegees: fixerCharge(app.reglages.semainesAllegees, lundi, facteur) });
  }

  function affichage(m: Partial<Reglages['affichage']>) {
    app.majReglages({ affichage: { ...app.reglages.affichage, ...m } });
  }

  // Mes données
  let message = $state<{ texte: string; erreur?: boolean } | null>(null);
  /** Sauvegarde à restaurer, en attente de confirmation (fichier choisi ou copie automatique). */
  let aRestaurer = $state<(SauvegardeChoisie & { libelle: string }) | null>(null);
  let occupe = $state(false);
  const bureau = dansTauri();
  let copies = $state<CopieDisponible[]>([]);
  let voirCopies = $state(false);
  const dossierExterne = $derived(app.reglages.sauvegarde?.dossierExterne);

  const erreurTexte = (e: unknown) => (e as Error)?.message ?? String(e);
  const heure = (iso: string) => new Date(iso).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
  const libelleCopie = (c: CopieDisponible) =>
    c.jour === app.aujourdhui ? "aujourd'hui" : formatJourMois(c.jour);
  const taille = (octets: number) => (octets < 1_000_000 ? `${Math.max(1, Math.round(octets / 1000))} Ko` : `${(octets / 1_000_000).toFixed(1)} Mo`);

  async function exporter() {
    message = null;
    occupe = true;
    try {
      const donnees = await app.exporterDonnees();
      const ok = bureau
        ? await enregistrerSauvegardeComplete(`lemme-sauvegarde-${app.aujourdhui}.lemme`, donnees)
        : await enregistrerFichier(`lemme-sauvegarde-${app.aujourdhui}.json`, donnees);
      if (ok) {
        await app.noterSauvegardeHorsOrdinateur();
        message = { texte: bureau ? 'Sauvegarde enregistrée, avec tes photos, tes documents et tes enregistrements.' : 'Sauvegarde enregistrée.' };
      }
    } catch (e) {
      message = { texte: `La sauvegarde n'a pas pu être écrite : ${erreurTexte(e)}`, erreur: true };
    } finally {
      occupe = false;
    }
  }

  async function choisirImport() {
    message = null;
    try {
      const s = await ouvrirSauvegarde();
      if (s) aRestaurer = { ...s, libelle: 'cette sauvegarde' };
    } catch (e) {
      message = { texte: `Le fichier n'a pas pu être lu : ${erreurTexte(e)}`, erreur: true };
    }
  }

  async function afficherCopies() {
    voirCopies = !voirCopies;
    if (!voirCopies) return;
    try {
      copies = await listerCopies();
    } catch (e) {
      message = { texte: `Les copies n'ont pas pu être lues : ${erreurTexte(e)}`, erreur: true };
    }
  }

  async function choisirCopie(c: CopieDisponible) {
    message = null;
    try {
      aRestaurer = { texte: await lireCopie(c.jour), libelle: `la copie du ${libelleCopie(c)}` };
    } catch (e) {
      message = { texte: erreurTexte(e), erreur: true };
    }
  }

  async function choisirDossier() {
    message = null;
    const d = await choisirDossierExterne();
    if (!d) return;
    await app.majReglages({ sauvegarde: { ...app.reglages.sauvegarde, dossierExterne: d } });
    occupe = true;
    await app.copieAutomatique(true);
    occupe = false;
    message = app.copie.erreurExterne
      ? { texte: app.copie.erreurExterne, erreur: true }
      : { texte: `Copie déposée dans « ${nomDossier(d)} ». Lemme la mettra à jour pendant que tu travailles.` };
  }

  async function arreterDossier() {
    await app.majReglages({ sauvegarde: { ...app.reglages.sauvegarde, dossierExterne: undefined } });
    message = { texte: 'Lemme ne dépose plus de copie dans ce dossier. Les copies déjà déposées y restent.' };
  }

  async function confirmerImport() {
    if (!aRestaurer) return;
    occupe = true;
    try {
      await app.restaurer(aRestaurer);
      aRestaurer = null;
      voirCopies = false;
      message = { texte: 'Sauvegarde restaurée. Tes réglages et ton historique ont été remplacés.' };
      const s = app.reglages;
      concours = s.concours;
      cafep = s.cafep;
      jours = [...s.joursTravailles];
      minutes = s.minutesParJour;
      minutesWeekend = s.minutesWeekend;
      exclureFeries = s.exclureFeries;
      datesBloquees = [...s.datesBloquees];
      dateDebut = s.dateDebut;
    } catch (e) {
      aRestaurer = null;
      message = { texte: erreurTexte(e), erreur: true };
    } finally {
      occupe = false;
    }
  }

  const SECTIONS = [
    ['concours', 'Concours'],
    ['temps', 'Jours et durée'],
    ['semaines', 'Semaines allégées'],
    ['pauses', 'Pauses'],
    ['affichage', 'Affichage'],
    ['assistant', 'Assistant'],
    ['donnees', 'Mes données']
  ] as const;
</script>

<svelte:head><title>Réglages · Lemme</title></svelte:head>

<EnTetePage surtitre="Préférences" titre="Réglages" sousTitre="Chaque changement est enregistré tout de suite, et ton chemin se recalcule seul." />

<div class="mise-en-page">
  <nav class="sommaire" aria-label="Sections des réglages">
    <ol>
      {#each SECTIONS as [id, titre] (id)}
        <li><a href="#{id}">{titre}</a></li>
      {/each}
    </ol>
  </nav>

  <div class="sections">
    <section id="concours" aria-labelledby="t-concours">
      <h2 id="t-concours">Concours</h2>
      <p class="aide">Changer de concours garde tout ce que tu as fait : seul le chemin à venir est recalculé.</p>
      <ChoixConcours {profils} bind:concours bind:cafep nom="concours-reglages" />
      <div class="refaire">
        <Bouton variante="lien" onclick={() => goto('/diagnostic')}>{app.reglages.diagnostic === 'fait' ? 'Refaire le diagnostic de niveau' : 'Faire le diagnostic de niveau'}</Bouton>
        <span class="discret petit">Une dizaine de questions : les notions que tu maîtrises passent en révision.</span>
      </div>
    </section>

    <section id="temps" aria-labelledby="t-temps">
      <h2 id="t-temps">Jours et durée</h2>
      <ChoixJours bind:jours bind:minutes bind:minutesWeekend />
      <label class="champ">
        <span class="question">Début de la préparation</span>
        <input type="date" bind:value={dateDebut} />
        <span class="aide">Le premier jour du chemin. Le déplacer recalcule les étapes.</span>
      </label>
    </section>

    <section id="semaines" aria-labelledby="t-semaines">
      <h2 id="t-semaines">Semaines allégées</h2>
      <p class="aide">Une semaine chargée ailleurs ? Allège-la : les nouveautés sont décalées, les révisions restent, la date des écrits ne bouge pas.</p>
      <table>
        <thead>
          <tr>
            <th scope="col">Semaine</th>
            <th scope="col">Charge</th>
          </tr>
        </thead>
        <tbody>
          {#each semaines as lundi (lundi)}
            <tr>
              <th scope="row">Du {formatJourMois(lundi)}</th>
              <td>
                <div class="charges" role="group" aria-label="Charge de la semaine du {formatJourMois(lundi)}">
                  {#each CHARGES as c (c.facteur)}
                    <Bouton variante="pastille" petit actif={charge(lundi) === c.facteur} onclick={() => changerCharge(lundi, c.facteur)}>{c.libelle}</Bouton>
                  {/each}
                </div>
              </td>
            </tr>
          {/each}
        </tbody>
      </table>
    </section>

    <section id="pauses" aria-labelledby="t-pauses">
      <h2 id="t-pauses">Pauses</h2>
      <ChoixPauses bind:exclureFeries bind:datesBloquees aujourdhui={app.aujourdhui} />
    </section>

    <section id="affichage" aria-labelledby="t-affichage">
      <h2 id="t-affichage">Affichage</h2>
      <div class="bloc">
        <p class="question" id="q-taille">Taille du texte</p>
        <div class="charges" role="group" aria-labelledby="q-taille">
          <Bouton variante="pastille" actif={app.reglages.affichage.tailleTexte === 'normale'} onclick={() => affichage({ tailleTexte: 'normale' })}>Normale</Bouton>
          <Bouton variante="pastille" actif={app.reglages.affichage.tailleTexte === 'grande'} onclick={() => affichage({ tailleTexte: 'grande' })}>Grande</Bouton>
        </div>
      </div>
      <label class="case">
        <input type="checkbox" checked={app.reglages.affichage.reduireAnimations} onchange={(e) => affichage({ reduireAnimations: e.currentTarget.checked })} />
        <span>Réduire les animations <span class="discret">— le chemin s'affiche directement, sans tracé ni bascule.</span></span>
      </label>
    </section>

    <section id="assistant" aria-labelledby="t-assistant">
      <h2 id="t-assistant">Assistant</h2>
      <ConnexionsAssistant />
    </section>

    <section id="donnees" aria-labelledby="t-donnees">
      <h2 id="t-donnees">Mes données</h2>
      <p class="aide">Tout est enregistré au fur et à mesure, sur cet ordinateur.</p>

      {#if bureau}
        <div class="bloc">
          <h3>Copies automatiques</h3>
          <p class="discret">
            Lemme garde une copie de tes données chaque jour, les 7 derniers jours puis une par semaine sur un mois.
            {#if app.copie.derniere}Dernière copie : aujourd'hui à {heure(app.copie.derniere)}.{/if}
          </p>
          {#if app.copie.erreur}<p class="message erreur">La dernière copie a échoué : {app.copie.erreur}</p>{/if}
          <div class="actions">
            <Bouton variante="lien" onclick={afficherCopies} aria-expanded={voirCopies}>{voirCopies ? 'Masquer les copies' : 'Revenir à une copie…'}</Bouton>
          </div>
          {#if voirCopies}
            {#if copies.length}
              <ul class="copies">
                {#each copies as c (c.jour)}
                  <li>
                    <span>Copie du {libelleCopie(c)} <span class="discret petit">· {taille(c.octets)}</span></span>
                    <Bouton variante="secondaire" petit onclick={() => choisirCopie(c)} disabled={occupe}>Restaurer</Bouton>
                  </li>
                {/each}
              </ul>
            {:else}
              <p class="discret">Pas encore de copie.</p>
            {/if}
          {/if}
        </div>

        <div class="bloc">
          <h3>À l'abri en dehors de cet ordinateur</h3>
          {#if dossierExterne}
            <p class="discret">
              Lemme dépose aussi ses copies, tes photos, tes documents et tes enregistrements dans
              <strong title={dossierExterne}>« {nomDossier(dossierExterne)} »</strong>.
            </p>
            {#if app.copie.erreurExterne}<p class="message erreur">{app.copie.erreurExterne}</p>{/if}
            <div class="actions">
              <Bouton variante="secondaire" onclick={choisirDossier} disabled={occupe}>Changer de dossier</Bouton>
              <Bouton variante="lien" onclick={arreterDossier}>Arrêter</Bouton>
            </div>
          {:else}
            <p class="discret">
              Choisis un dossier synchronisé, par exemple dans iCloud Drive, OneDrive ou Google Drive : si l'ordinateur
              tombe en panne, tes données seront ailleurs. Lemme y met sa copie à jour pendant que tu travailles.
            </p>
            {#if app.rappelerSauvegarde}<p class="rappel">Aucune sauvegarde n'est à l'abri depuis plus de deux semaines.</p>{/if}
            <div class="actions">
              <Bouton variante="secondaire" onclick={choisirDossier} disabled={occupe}>Choisir un dossier</Bouton>
            </div>
          {/if}
        </div>
      {/if}

      <div class="bloc">
        <h3>Fichier de sauvegarde</h3>
        <p class="discret">
          Un fichier unique{bureau ? ', avec tes photos, tes documents et tes enregistrements,' : ''} que tu peux garder ailleurs ou ouvrir sur un autre ordinateur.
        </p>
        <div class="actions">
          <Bouton variante="secondaire" onclick={exporter} disabled={occupe}>Enregistrer une sauvegarde</Bouton>
          <Bouton variante="secondaire" onclick={choisirImport} disabled={occupe}>Restaurer une sauvegarde</Bouton>
        </div>
      </div>
      {#if aRestaurer}
        <div class="confirmation" role="alertdialog" aria-labelledby="t-confirmer" aria-describedby="d-confirmer">
          <p id="t-confirmer"><strong>Remplacer toutes tes données par {aRestaurer.libelle} ?</strong></p>
          <p id="d-confirmer" class="discret">Tes réglages, tes séances et ton carnet d'erreurs actuels seront remplacés. Pense à enregistrer une sauvegarde d'abord si tu veux les garder.</p>
          <div class="actions">
            <Bouton onclick={confirmerImport} disabled={occupe}>Remplacer</Bouton>
            <Bouton variante="lien" onclick={() => (aRestaurer = null)}>Annuler</Bouton>
          </div>
        </div>
      {/if}
      {#if message}
        <p class="message" class:erreur={message.erreur} role="status">{message.texte}</p>
      {/if}
      <div class="refaire">
        <Bouton variante="lien" onclick={() => goto('/mise-en-route')}>Refaire la mise en route</Bouton>
        <span class="discret petit">Tes choix actuels sont repris ; ton historique est conservé.</span>
      </div>
    </section>

    <p class="version discret petit">
      Lemme {VERSION} ·
      <a href={PAGE_DERNIERE_VERSION} onclick={(e) => { e.preventDefault(); ouvrirLien(PAGE_DERNIERE_VERSION); }}>Voir s'il existe une version plus récente</a>
      (à installer par-dessus : tes données sont conservées)
    </p>
  </div>
</div>

<style>
  .bloc {
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 14px 0;
    border-top: 1px solid var(--ligne);
  }
  .bloc h3 {
    font-size: 18px;
  }
  .copies {
    list-style: none;
    margin: 4px 0 0;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: 6px;
    max-width: 480px;
  }
  .copies li {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
  }
  .rappel {
    color: var(--rouge);
    font-size: 15px;
  }
  .mise-en-page {
    display: flex;
    gap: 32px;
    align-items: flex-start;
  }
  .sommaire {
    flex: 0 0 180px;
    position: sticky;
    top: 30px;
  }
  .sommaire ol {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-direction: column;
  }
  .sommaire a {
    display: flex;
    align-items: center;
    min-height: 40px;
    padding: 0 10px;
    border-left: 2px solid var(--ligne);
    color: var(--encre-douce);
  }
  .sommaire a:hover {
    border-left-color: var(--encre);
    color: var(--encre);
  }
  .sections {
    flex: 1 1 auto;
    min-width: 0;
    max-width: 760px;
    display: flex;
    flex-direction: column;
    gap: 20px;
  }
  section {
    background: var(--carte);
    border: 1px solid var(--ligne);
    border-radius: var(--rayon);
    padding: 24px 26px;
    display: flex;
    flex-direction: column;
    gap: 16px;
    scroll-margin-top: 24px;
  }
  h2 {
    font-size: 26px;
  }
  .aide {
    font-size: 14px;
    color: var(--gris);
    margin-top: -8px;
  }
  .champ .aide {
    margin-top: 0;
  }
  .question {
    font-family: var(--police-titre);
    font-size: 20px;
  }
  .champ {
    display: flex;
    flex-direction: column;
    gap: 8px;
    align-items: flex-start;
  }
  input[type='date'] {
    min-height: var(--cible-min);
    padding: 8px 10px;
    border: 1px solid var(--bordure-douce);
    border-radius: var(--rayon-mini);
    background: var(--carte);
    font: inherit;
    color: inherit;
  }
  table {
    border-collapse: collapse;
    width: 100%;
  }
  thead th {
    text-align: left;
    font-size: var(--taille-petit);
    color: var(--gris);
    font-weight: 600;
    padding: 0 0 6px;
  }
  tbody th {
    text-align: left;
    font-weight: 400;
    white-space: nowrap;
    padding-right: 16px;
  }
  tbody th,
  tbody td {
    border-top: 1px solid var(--ligne-interne);
    padding-block: 6px;
  }
  .charges {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }
  .bloc {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  .case {
    display: flex;
    gap: 12px;
    align-items: center;
    min-height: var(--cible-min);
    cursor: pointer;
  }
  .case input {
    width: 20px;
    height: 20px;
    accent-color: var(--encre);
    flex: 0 0 auto;
  }
  .actions {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    align-items: center;
  }
  .confirmation {
    background: var(--papier);
    border: 1px solid var(--bordure-douce);
    border-radius: var(--rayon-petit);
    padding: 16px 18px;
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .message {
    font-weight: 600;
  }
  .message.erreur {
    color: var(--rouge);
  }
  .version {
    margin: 8px 0 0;
  }
  .version a {
    display: inline-flex;
    align-items: center;
    min-height: var(--cible-min);
  }
  .refaire {
    display: flex;
    flex-wrap: wrap;
    gap: 4px 10px;
    align-items: center;
    border-top: 1px solid var(--ligne-interne);
    padding-top: 12px;
    margin-left: -8px;
  }
  @media (max-width: 1180px) {
    .sommaire {
      display: none;
    }
  }
</style>
