<!--
  Entraînement libre (docs/03 § 3.5) : trois raccourcis permanents et un filtre (domaine, notion, types, durée)
  qui compose une série. Les séries laissées en cours se reprennent ; les séries terminées forment l'historique.
  Paramètres d'URL : `?cible=cartes-dues | <idActivite> | <idErreur>` et `?notion=<id>`.
-->
<script lang="ts">
  import { page } from '$app/state';
  import { untrack } from 'svelte';
  import LecteurSerie from '$lib/activites/LecteurSerie.svelte';
  import { cartesDues, composerSerie, questionsEnSuspens } from '$lib/activites/logique';
  import { aRetravailler, bilanSerie, classerSeries, nomElement, nouvelleSerie, tentativesDeSerie, TAILLE_MIN_HISTORIQUE } from '$lib/activites/series';
  import { app } from '$lib/etat/app.svelte';
  import { formatJourMois } from '$lib/outils/dates';
  import { identifiant } from '$lib/outils/id';
  import Bouton from '$lib/ui/Bouton.svelte';
  import EnTetePage from '$lib/ui/EnTetePage.svelte';
  import { DOMAINES, LIBELLES_ACTIVITES, LIBELLES_DOMAINES, type Domaine, type SerieLibre, type Tentative, type TypeActivite } from '$lib/types';

  /** Nombre de séries de l'historique affichées avant « Tout afficher ». */
  const HISTORIQUE_COURT = 6;

  let serie = $state<SerieLibre | null>(null);
  let toutHistorique = $state(false);
  let detail = $state<string | null>(null);
  let domaine = $state<Domaine | ''>('');
  let notion = $state('');
  let types = $state<TypeActivite[]>([]);
  let minutes = $state(20);
  let message = $state<string | null>(null);

  const profil = $derived(app.profil?.id);
  const dues = $derived(cartesDues(app.base, app.memoire, app.aujourdhui));
  const suspens = $derived(questionsEnSuspens(app.base, app.tentatives));
  const domaines = $derived(DOMAINES.filter((d) => [...app.base.notions.values()].some((n) => n.domaine === d)));
  const notions = $derived(
    [...app.base.notions.values()].filter((n) => !domaine || n.domaine === domaine).sort((a, b) => a.titre.localeCompare(b.titre, 'fr'))
  );
  const rangees = $derived(classerSeries(Object.values(app.series)));
  const historique = $derived(toutHistorique ? rangees.terminees : rangees.terminees.slice(0, HISTORIQUE_COURT));
  const typesPresents = $derived(
    (Object.keys(LIBELLES_ACTIVITES) as TypeActivite[]).filter((t) => [...app.base.activites.values()].some((a) => a.type === t))
  );

  function lancer(titre: string, elements: string[], vide = "Rien à proposer pour l'instant avec ces choix.") {
    if (!elements.length) {
      message = vide;
      return;
    }
    message = null;
    const instant = new Date().toISOString();
    const s = nouvelleSerie(identifiant('serie'), titre, elements, app.aujourdhui, instant);
    if (elements.length >= TAILLE_MIN_HISTORIQUE) void app.enregistrerSerie(s);
    serie = s;
  }

  function refaire(depuis: SerieLibre, elements: string[]) {
    const titre = depuis.titre.startsWith('Reprise · ') ? depuis.titre : `Reprise · ${depuis.titre}`;
    lancer(titre, elements.filter((x) => app.base.activites.has(x)), 'Ces activités ne sont plus dans les contenus.');
  }

  function libelleResultat(t: Tentative | undefined): string {
    if (!t) return 'lue';
    if (t.resultat === 'reussi') return t.autonomie === 'seul' ? 'réussi sans aide' : 'réussi avec aide';
    return t.resultat === 'partiel' ? 'en partie' : 'pas encore';
  }

  /** Détail d'une série : chaque élément joué, avec le résultat de sa tentative. */
  function lignesDetail(s: SerieLibre): { element: string; tentative?: Tentative }[] {
    const ts = tentativesDeSerie(s, app.tentatives);
    let i = 0;
    return s.elements.slice(0, s.position).map((element) => {
      const t = ts[i]?.activiteId === element ? ts[i++] : undefined;
      return { element, tentative: t };
    });
  }

  function composer() {
    const elements = composerSerie(app.base, { domaine: domaine || undefined, notions: notion ? [notion] : undefined, types, minutes, profil }, app.tentatives);
    const titre = notion ? (app.titreNotion(notion) ?? 'Série') : domaine ? LIBELLES_DOMAINES[domaine] : 'Série libre';
    lancer(`Entraînement · ${titre} · ${minutes} min`, elements, 'Aucune activité ne correspond à ces choix. Élargis le filtre.');
  }

  function qcmRapide() {
    const vues = new Set(app.tentatives.flatMap((t) => t.notions));
    const elements = composerSerie(app.base, { notions: vues.size ? [...vues] : undefined, types: ['qcm'], minutes: 10, profil }, app.tentatives);
    lancer('QCM rapide · 10 min', elements, 'Aucun QCM disponible pour le moment.');
  }

  function basculerType(t: TypeActivite) {
    types = types.includes(t) ? types.filter((x) => x !== t) : [...types, t];
  }

  // Liens venus d'ailleurs (accueil, carnet d'erreurs, fiche de notion).
  $effect(() => {
    const recherche = page.url.search;
    untrack(() => suivreLien(new URLSearchParams(recherche)));
  });

  function suivreLien(p: URLSearchParams) {
    const cible = p.get('cible');
    const n = p.get('notion');
    if (cible === 'cartes-dues') return lancer('Cartes à revoir', cartesDues(app.base, app.memoire, app.aujourdhui), 'Aucune carte à revoir aujourd’hui.');
    if (cible) {
      const erreur = app.erreurs.find((e) => e.id === cible);
      if (erreur) return lancer('Retenter une erreur', [erreur.aRetenter ?? erreur.activiteId].filter((x) => app.base.activites.has(x)));
      if (app.base.activites.has(cible)) return lancer('Activité', [cible]);
      message = 'Ce lien ne correspond plus à aucune activité.';
      return;
    }
    if (n && app.base.notions.has(n)) {
      notion = n;
      domaine = app.base.notions.get(n)!.domaine;
      composer();
    }
  }
</script>

<svelte:head><title>Entraînement libre · Lemme</title></svelte:head>

{#if serie}
  {#key serie.id}
    <LecteurSerie serie={serie} onfin={() => (serie = null)} onrefaire={(elements) => serie && refaire(serie, elements)} />
  {/key}
{:else}
  <EnTetePage surtitre="Hors parcours" titre="Entraînement libre" sousTitre="Tout ce que tu fais ici compte dans ta progression." />

  {#if message}<p class="message" role="status">{message}</p>{/if}

  {#if rangees.enCours.length}
    <section aria-labelledby="titre-en-cours">
      <h2 id="titre-en-cours" class="titre-section">Séries en cours</h2>
      <ul class="liste">
        {#each rangees.enCours as s (s.id)}
          <li class="ligne-serie">
            <div class="texte-serie">
              <strong>{s.titre}</strong>
              <span class="discret petit">Commencée le {formatJourMois(s.jour)} · {s.position} faite{s.position > 1 ? 's' : ''} sur {s.elements.length}</span>
            </div>
            <div class="boutons">
              <Bouton petit onclick={() => (serie = s)}>Reprendre</Bouton>
              <Bouton variante="lien" petit onclick={() => app.supprimerSerie(s.id)}>Abandonner</Bouton>
            </div>
          </li>
        {/each}
      </ul>
    </section>
  {/if}

  <section aria-labelledby="titre-raccourcis">
    <h2 id="titre-raccourcis" class="visuellement-cache">Raccourcis</h2>
    <div class="raccourcis">
      <button type="button" class="raccourci" onclick={() => lancer('Cartes à revoir', dues, 'Aucune carte à revoir aujourd’hui.')}>
        <strong>Cartes à revoir</strong>
        <span class="discret">{dues.length ? `${dues.length} carte${dues.length > 1 ? 's' : ''} arrivée${dues.length > 1 ? 's' : ''} à échéance` : 'Rien à revoir aujourd’hui'}</span>
      </button>
      <button type="button" class="raccourci" onclick={qcmRapide}>
        <strong>QCM rapide</strong>
        <span class="discret">10 min, sur les notions déjà vues</span>
      </button>
      <button type="button" class="raccourci" onclick={() => lancer('Questions en suspens', suspens.slice(0, 3), 'Aucune question en suspens.')}>
        <strong>Reprendre une question en suspens</strong>
        <span class="discret">{suspens.length ? `${suspens.length} réussie${suspens.length > 1 ? 's' : ''} en partie ou pas encore` : 'Aucune pour l’instant'}</span>
      </button>
    </div>
  </section>

  <section class="filtre" aria-labelledby="titre-filtre">
    <h2 id="titre-filtre">Composer une série</h2>

    <fieldset>
      <legend>Domaine</legend>
      <div class="pastilles">
        <Bouton variante="pastille" petit actif={domaine === ''} onclick={() => ((domaine = ''), (notion = ''))}>Tous</Bouton>
        {#each domaines as d (d)}
          <Bouton variante="pastille" petit actif={domaine === d} onclick={() => ((domaine = d), (notion = ''))}>{LIBELLES_DOMAINES[d]}</Bouton>
        {/each}
      </div>
    </fieldset>

    <div class="champ">
      <label for="notion">Notion</label>
      <select id="notion" bind:value={notion}>
        <option value="">Toutes les notions{domaine ? ` (${LIBELLES_DOMAINES[domaine].toLowerCase()})` : ''}</option>
        {#each notions as n (n.id)}<option value={n.id}>{n.titre}</option>{/each}
      </select>
    </div>

    <fieldset>
      <legend>Types d'activité <span class="discret">(aucun choix = tous)</span></legend>
      <div class="pastilles">
        {#each typesPresents as t (t)}
          <Bouton variante="pastille" petit actif={types.includes(t)} onclick={() => basculerType(t)}>{LIBELLES_ACTIVITES[t]}</Bouton>
        {/each}
        {#if !typesPresents.length}<span class="discret">Aucune activité dans les contenus pour l'instant.</span>{/if}
      </div>
    </fieldset>

    <fieldset>
      <legend>Durée</legend>
      <div class="pastilles">
        {#each [10, 20, 30, 45] as m (m)}
          <Bouton variante="pastille" petit actif={minutes === m} onclick={() => (minutes = m)}>{m} min</Bouton>
        {/each}
      </div>
    </fieldset>

    <div><Bouton onclick={composer}>Composer la série</Bouton></div>
  </section>

  {#if rangees.terminees.length}
    <section aria-labelledby="titre-historique">
      <h2 id="titre-historique" class="titre-section">Historique</h2>
      <ul class="liste">
        {#each historique as s (s.id)}
          {@const b = bilanSerie(s, app.tentatives)}
          {@const aRevoir = aRetravailler(s, app.tentatives)}
          <li class="ligne-serie">
            <div class="texte-serie">
              <strong>{s.titre}</strong>
              <span class="discret petit">
                {formatJourMois(s.jour)} ·
                {#if b.faites}{b.seul} réussie{b.seul > 1 ? 's' : ''} sans aide sur {b.faites}{:else}fiches lues{/if}
              </span>
            </div>
            <div class="boutons">
              {#if aRevoir.length}
                <Bouton variante="secondaire" petit onclick={() => refaire(s, aRevoir)}>Refaire celle{aRevoir.length > 1 ? 's' : ''} qui {aRevoir.length > 1 ? 'ont' : 'a'} résisté ({aRevoir.length})</Bouton>
              {/if}
              <Bouton variante="lien" petit aria-expanded={detail === s.id} aria-controls="detail-{s.id}" onclick={() => (detail = detail === s.id ? null : s.id)}>
                {detail === s.id ? 'Masquer le détail' : 'Voir le détail'}
              </Bouton>
            </div>
            {#if detail === s.id}
              <ol class="detail" id="detail-{s.id}">
                {#each lignesDetail(s) as l, i (i)}
                  <li>
                    <span>{nomElement(app.base, l.element)}</span>
                    <span class="resultat" class:a-revoir={l.tentative && !(l.tentative.resultat === 'reussi' && l.tentative.autonomie === 'seul')}>{libelleResultat(l.tentative)}</span>
                  </li>
                {/each}
              </ol>
            {/if}
          </li>
        {/each}
      </ul>
      {#if rangees.terminees.length > HISTORIQUE_COURT}
        <Bouton variante="lien" onclick={() => (toutHistorique = !toutHistorique)}>
          {toutHistorique ? 'Afficher moins' : `Tout afficher (${rangees.terminees.length})`}
        </Bouton>
      {/if}
    </section>
  {/if}
{/if}

<style>
  .titre-section {
    font-size: 24px;
    margin-bottom: 10px;
  }
  .liste {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: 8px;
    max-width: 860px;
  }
  .ligne-serie {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 8px 16px;
    background: var(--carte);
    border: 1px solid var(--ligne);
    border-radius: var(--rayon-moyen);
    padding: 12px 16px;
  }
  .texte-serie {
    display: flex;
    flex-direction: column;
    gap: 2px;
  }
  .texte-serie strong {
    font-family: var(--police-titre);
    font-size: 18px;
    font-weight: 500;
  }
  .boutons {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
  }
  .detail {
    flex-basis: 100%;
    margin: 4px 0 0;
    padding: 10px 0 0 22px;
    border-top: 1px solid var(--ligne);
    display: flex;
    flex-direction: column;
    gap: 6px;
    font-size: 15px;
  }
  .detail li {
    display: flex;
    justify-content: space-between;
    gap: 12px;
  }
  .resultat {
    color: var(--gris);
    white-space: nowrap;
  }
  .resultat.a-revoir {
    color: var(--rouge);
  }
  .message {
    padding: 10px 14px;
    border-left: 3px solid var(--rouge);
    background: var(--carte);
    border-radius: 0 var(--rayon-mini) var(--rayon-mini) 0;
  }
  .raccourcis {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
    gap: 12px;
  }
  .raccourci {
    text-align: left;
    background: var(--carte);
    border: 1px solid var(--ligne);
    border-radius: var(--rayon-moyen);
    padding: 16px 18px;
    min-height: 84px;
    display: flex;
    flex-direction: column;
    gap: 4px;
    transition: border-color var(--duree-courte) var(--courbe);
  }
  .raccourci:hover {
    border-color: var(--encre);
  }
  .raccourci strong {
    font-family: var(--police-titre);
    font-size: 19px;
    font-weight: 500;
  }
  .filtre {
    background: var(--carte);
    border: 1px solid var(--ligne);
    border-radius: var(--rayon);
    padding: 22px 24px;
    display: flex;
    flex-direction: column;
    gap: 18px;
    max-width: 860px;
  }
  .filtre h2 {
    font-size: 24px;
  }
  fieldset {
    border: 0;
    margin: 0;
    padding: 0;
  }
  legend,
  label {
    font-weight: 600;
    padding: 0;
    margin-bottom: 8px;
    display: block;
  }
  .pastilles {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }
  .pastilles :global(.bouton) {
    min-height: var(--cible-min);
  }
  select {
    font: inherit;
    color: inherit;
    min-height: var(--cible-min);
    padding: 8px 12px;
    border: 1px solid var(--bordure-douce);
    border-radius: var(--rayon-mini);
    background: var(--feuille);
    max-width: 100%;
  }
  select:focus-visible {
    outline: 2px solid var(--rouge);
    outline-offset: 1px;
  }
</style>
