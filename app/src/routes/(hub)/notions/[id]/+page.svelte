<!--
  Fiche d'une notion : le cours, ton niveau et sa raison, les cartes de révision et les activités
  pour s'entraîner, les sujets du CAPES qui l'utilisent, les prérequis et notions liées.
-->
<script lang="ts">
  import { page } from '$app/state';
  import { activitesDe } from '$lib/contenus/base';
  import { app } from '$lib/etat/app.svelte';
  import { formatCourt } from '$lib/outils/dates';
  import { LIBELLES_ACTIVITES, LIBELLES_DOMAINES } from '$lib/types';
  import BoutonDemander from '$lib/assistant/BoutonDemander.svelte';
  import BoutonSignaler from '$lib/signalements/BoutonSignaler.svelte';
  import Bouton from '$lib/ui/Bouton.svelte';
  import Contenu from '$lib/ui/Contenu.svelte';
  import EtiquetteOrigine from '$lib/ui/EtiquetteOrigine.svelte';
  import Icone from '$lib/ui/Icone.svelte';
  import { derniereTentative, lienActivite, rangerActivites, sujetsDeLaNotion } from '$lib/ui/notions/fiche';
  import Panneau from '$lib/ui/Panneau.svelte';
  import { LIBELLES_NIVEAU_NOTION } from '$lib/ui/progression/PastilleNiveau.svelte';
  import PastilleNiveau from '$lib/ui/progression/PastilleNiveau.svelte';
  import { LIBELLES_BILAN } from '$lib/ui/sujets/chrono';
  import { nomEpreuve } from '$lib/ui/sujets/catalogue';

  const notion = $derived(app.base.notions.get(page.params.id ?? ''));
  const retroliens = $derived(notion ? (app.base.retroliens.get(notion.id) ?? []) : []);
  const activites = $derived(notion ? activitesDe(app.base, notion.id, app.profil?.id) : []);
  const rangees = $derived(rangerActivites(activites));
  const sujets = $derived(notion ? sujetsDeLaNotion(app.base, notion.id) : []);
  const niveau = $derived(notion ? (app.progression.notions[notion.id] ?? 'non-aborde') : 'non-aborde');
  const pourquoi = $derived(notion ? app.progression.justifications?.[notion.id]?.texte : undefined);
  const aSerie = $derived(rangees.qcm.length + rangees.exercices.length + rangees.cartes.length > 0);
  const titre = (id: string) => app.base.notions.get(id)?.titre ?? id;
  const MAX_EXERCICES = 8;
  let tousExercices = $state(false);
</script>

<svelte:head><title>{notion?.titre ?? 'Notion'} · Lemme</title></svelte:head>

<a href="/notions" class="retour"><Icone nom="retour" taille={18} />Cours et notions</a>

{#if notion}
  <header class="entete">
    <div>
      <p class="surtitre">{LIBELLES_DOMAINES[notion.domaine]}</p>
      <h1>{notion.titre}</h1>
      <div class="etiquettes"><EtiquetteOrigine origine={notion.origine} relecture={notion.relecture} source={notion.source} /><BoutonSignaler objet={{ type: 'notion', id: notion.id }} /></div>
    </div>
    <div class="niveau">
      <p class="etat"><PastilleNiveau {niveau} taille={16} />{LIBELLES_NIVEAU_NOTION[niveau]}</p>
      {#if pourquoi}<p class="pourquoi">{pourquoi}</p>{/if}
      {#if aSerie}
        <Bouton href="/entrainement?notion={notion.id}" icone="entrainement">Lancer une série</Bouton>
      {/if}
      <BoutonDemander demande={() => ({ objet: { type: 'notion', id: notion.id }, phase: 'apres' })} libelle="Poser une question sur cette notion" />
    </div>
  </header>

  <div class="colonnes">
    <div class="principale">
      <Panneau element="article" class="fiche">
        <Contenu source={notion.corps} />
      </Panneau>

      {#if rangees.cartes.length}
        <section aria-labelledby="t-cartes">
          <h2 id="t-cartes">Cartes de révision <span class="compte">{rangees.cartes.length}</span></h2>
          <ul class="cartes">
            {#each rangees.cartes as c (c.id)}
              <li>
                <details>
                  <summary><span class="chevron"><Icone nom="suivant" taille={14} /></span><Contenu source={c.recto} enLigne /></summary>
                  <div class="verso"><Contenu source={c.verso} /><EtiquetteOrigine origine={c.origine} relecture={c.relecture} source={c.source} /></div>
                </details>
              </li>
            {/each}
          </ul>
        </section>
      {/if}

      {#if rangees.exercices.length || rangees.qcm.length || rangees.oraux.length}
        <section aria-labelledby="t-activites">
          <h2 id="t-activites">Pour t'entraîner <span class="compte">{rangees.exercices.length + rangees.qcm.length + rangees.oraux.length}</span></h2>
          <ul class="activites">
            {#each tousExercices ? rangees.exercices : rangees.exercices.slice(0, MAX_EXERCICES) as a (a.id)}
              {@const t = derniereTentative(app.tentatives, a.id)}
              <li>
                <a href={lienActivite(a)}>
                  <span class="type">{LIBELLES_ACTIVITES[a.type]}</span>
                  <span class="intitule">{a.titre}</span>
                  <span class="fait">{t ? `${LIBELLES_BILAN[t.resultat]} le ${formatCourt(t.jour).toLowerCase()}` : `${a.dureeMinutes} min`}</span>
                </a>
              </li>
            {/each}
            {#if rangees.qcm.length}
              <li>
                <a href="/entrainement?notion={notion.id}">
                  <span class="type">QCM</span>
                  <span class="intitule">{rangees.qcm.length} question{rangees.qcm.length > 1 ? 's' : ''} rapide{rangees.qcm.length > 1 ? 's' : ''}, dans une série</span>
                  <span class="fait"></span>
                </a>
              </li>
            {/if}
            {#each rangees.oraux as a (a.id)}
              <li>
                <a href={lienActivite(a)}>
                  <span class="type">{LIBELLES_ACTIVITES[a.type]}</span>
                  <span class="intitule">{a.titre}</span>
                  <span class="fait">À l'oral</span>
                </a>
              </li>
            {/each}
          </ul>
          {#if rangees.exercices.length > MAX_EXERCICES}
            <Bouton variante="lien" onclick={() => (tousExercices = !tousExercices)}>
              {tousExercices ? 'Afficher moins' : `Afficher les ${rangees.exercices.length} exercices`}
            </Bouton>
          {/if}
        </section>
      {/if}
    </div>

    <aside>
      <Panneau serre>
        <h2>Mes documents</h2>
        {#if app.documentsDe(notion.id).length}
          <ul class="liens">
            {#each app.documentsDe(notion.id) as d (d.id)}<li><a href="/notions/mes-documents/{d.id}">{d.titre}</a></li>{/each}
          </ul>
        {:else}
          <p class="discret petit">Ton cours sur cette notion peut être rangé ici.</p>
        {/if}
        <p class="petit"><a href="/notions?vue=documents">Ajouter ou relier un document</a></p>
      </Panneau>
      {#if notion.prerequis.length}
        <Panneau serre>
          <h2>Prérequis</h2>
          <ul class="liens">
            {#each notion.prerequis as p (p)}
              {@const n = app.progression.notions[p] ?? 'non-aborde'}
              <li><a href="/notions/{p}"><PastilleNiveau niveau={n} taille={12} libelle={LIBELLES_NIVEAU_NOTION[n]} />{titre(p)}</a></li>
            {/each}
          </ul>
        </Panneau>
      {/if}
      {#if notion.ouvreSur.length}
        <Panneau serre>
          <h2>Ouvre sur</h2>
          <ul class="liens">
            {#each notion.ouvreSur as p (p)}
              {@const n = app.progression.notions[p] ?? 'non-aborde'}
              <li><a href="/notions/{p}"><PastilleNiveau niveau={n} taille={12} libelle={LIBELLES_NIVEAU_NOTION[n]} />{titre(p)}</a></li>
            {/each}
          </ul>
        </Panneau>
      {/if}
      {#if sujets.length}
        <Panneau serre>
          <h2>Dans les sujets du CAPES</h2>
          <ul class="sujets">
            {#each sujets as s (s.annale.id)}
              <li>
                <a href="/sujets/{s.annale.id}">{nomEpreuve(app.base, s.annale)}{s.annale.session ? `, ${s.annale.session}` : ''}</a>
                {#if s.exercices.length}<span class="discret petit">{s.exercices.join(' ; ')}</span>{/if}
              </li>
            {/each}
          </ul>
        </Panneau>
      {/if}
      {#if retroliens.length}
        <Panneau serre>
          <h2>Citée par</h2>
          <ul class="liens">{#each retroliens as p (p)}<li><a href="/notions/{p}">{titre(p)}</a></li>{/each}</ul>
        </Panneau>
      {/if}
      {#if !aSerie && !rangees.oraux.length}
        <Panneau serre>
          <h2>S'entraîner</h2>
          <p class="discret petit">Pas encore d'activité pour cette notion.</p>
        </Panneau>
      {/if}
      <p class="carte-lien"><a href="/notions?vue=carte&domaine={notion.domaine}">Voir la notion sur la carte du domaine</a></p>
    </aside>
  </div>
{:else}
  <h1>Notion introuvable</h1>
  <p class="discret">Cette fiche n'existe pas (encore).</p>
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
  .entete {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: flex-end;
    gap: 16px 32px;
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
    gap: 4px;
  }
  .niveau {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 6px;
    max-width: 380px;
    text-align: right;
  }
  .etat {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    font-weight: 600;
  }
  .pourquoi {
    color: var(--gris);
    font-size: 14px;
    margin-bottom: 4px;
  }
  .colonnes {
    display: flex;
    flex-wrap: wrap;
    gap: 24px;
    align-items: flex-start;
  }
  .principale {
    flex: 1 1 520px;
    min-width: 0;
    max-width: 820px;
    display: flex;
    flex-direction: column;
    gap: 26px;
  }
  .principale > :global(.fiche) {
    font-size: 16px;
    line-height: 1.6;
    padding: 26px 30px;
  }
  .principale h2 {
    font-size: 22px;
    margin-bottom: 10px;
  }
  .compte {
    font-family: var(--police-texte);
    font-size: 15px;
    color: var(--gris);
    font-weight: 400;
  }
  .cartes,
  .activites {
    list-style: none;
    margin: 0;
    padding: 0;
    background: var(--carte);
    border: 1px solid var(--ligne);
    border-radius: var(--rayon);
  }
  .cartes li,
  .activites li {
    border-top: 1px solid var(--ligne-interne);
  }
  .cartes li:first-child,
  .activites li:first-child {
    border-top: 0;
  }
  .cartes summary {
    display: flex;
    align-items: center;
    gap: 8px;
    min-height: var(--cible-min);
    padding: 8px 16px;
    cursor: pointer;
    list-style: none;
  }
  .cartes summary::-webkit-details-marker {
    display: none;
  }
  .chevron {
    display: inline-flex;
    color: var(--gris);
    flex: 0 0 auto;
    transition: transform var(--duree-courte) var(--courbe);
  }
  details[open] .chevron {
    transform: rotate(90deg);
  }
  .verso {
    padding: 0 16px 12px 38px;
    color: var(--encre-douce);
  }
  .activites a {
    display: grid;
    grid-template-columns: 170px minmax(0, 1fr) auto;
    gap: 12px;
    align-items: center;
    min-height: var(--cible-min);
    padding: 8px 16px;
    text-decoration: none;
  }
  .activites a:hover .intitule {
    color: var(--rouge);
  }
  .type {
    font-size: 13px;
    color: var(--gris);
  }
  .fait {
    font-size: 13px;
    color: var(--gris);
    white-space: nowrap;
  }
  aside {
    flex: 0 1 300px;
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 14px;
  }
  aside h2 {
    font-size: 17px;
    margin-bottom: 6px;
  }
  .liens,
  .sujets {
    list-style: none;
    margin: 0;
    padding: 0;
  }
  .liens a {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    min-height: var(--cible-min);
  }
  .sujets li {
    display: flex;
    flex-direction: column;
    padding: 4px 0;
  }
  aside a {
    text-decoration: underline;
    text-decoration-color: var(--rouge);
    text-underline-offset: 3px;
  }
  .carte-lien {
    font-size: 14px;
  }
  .carte-lien a {
    display: inline-flex;
    align-items: center;
    min-height: var(--cible-min);
  }
</style>
