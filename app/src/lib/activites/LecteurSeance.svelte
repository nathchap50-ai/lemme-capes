<!--
  Lecteur de séance : propose les étapes dans l'ordre (Rappel, Test, Fiche, Exercice, Reprise, Bilan), avec la barre
  d'étapes et le temps de travail. La séance se parcourt librement : une étape se choisit dans la barre, « Précédent »
  et « Suivant » passent d'un élément à l'autre, un élément déjà fait se revoit (sa nouvelle réponse ne compte pas
  dans la séance). Après un test, la fiche ne s'ouvre que pour les notions dont une question a été manquée.
  Pause et reprise : l'avancement est enregistré dans la collection `seances` (étapes figées au démarrage,
  éléments faits, brouillons des réponses, temps passé).
-->
<script lang="ts">
  import { onDestroy } from 'svelte';
  import { app } from '$lib/etat/app.svelte';
  import { formatCourt } from '$lib/outils/dates';
  import Bouton from '$lib/ui/Bouton.svelte';
  import Icone from '$lib/ui/Icone.svelte';
  import type { AvancementSeance, BrouillonReponse, EtapeSeance, SeancePrevue } from '$lib/types';
  import JouerActivite from './JouerActivite.svelte';
  import { cleElement, entreeEtape, etapeFaite, faitsAvant, fichesSiBesoin, prochainAFaire, voisin, type PlaceSeance } from './logique';
  import PisteSeance from './PisteSeance.svelte';

  let {
    id,
    seance,
    onfin,
    lienRetour = '/'
  }: {
    id: string;
    /** La séance prévue (absente si le plan a changé depuis : on rejoue alors l'avancement enregistré). */
    seance?: SeancePrevue;
    onfin: (id: string) => void;
    lienRetour?: string;
  } = $props();

  const existe = (el: string) => (el.startsWith('notion:') ? app.base.notions.has(el.slice(7)) : app.base.activites.has(el));

  /** Étapes jouables : les éléments introuvables sont écartés, les étapes vides aussi. */
  function etapesJouables(etapes: EtapeSeance[]): EtapeSeance[] {
    return etapes.map((e) => ({ ...e, activites: e.activites.filter(existe) })).filter((e) => e.activites.length > 0);
  }

  function demarrer(): AvancementSeance | undefined {
    const deja = app.avancements[id];
    if (deja) {
      const copie = JSON.parse(JSON.stringify(deja)) as AvancementSeance;
      // Séance commencée avant la navigation libre : tout ce qui précède l'élément courant est fait.
      copie.faits ??= faitsAvant(copie.etapes, copie);
      return copie;
    }
    if (!seance) return undefined;
    return {
      id: seance.id,
      jour: seance.jour,
      titre: seance.titre,
      notionPrincipale: seance.notionPrincipale,
      etapes: etapesJouables(seance.etapes),
      etape: 0,
      position: 0,
      tentatives: [],
      secondes: 0,
      commenceeLe: new Date().toISOString(),
      statut: 'en-cours',
      brouillons: {},
      faits: []
    };
  }

  let av = $state<AvancementSeance | undefined>(demarrer());
  // svelte-ignore state_referenced_locally
  const reprise = av ? av.statut === 'en-cours' && (av.etape > 0 || av.position > 0 || av.secondes > 0) : false;
  let enPause = $state(false);
  let visible = $state(true);
  let boutonReprendre = $state<HTMLButtonElement>();
  let cleActivite = $state(0);
  /** Message après un test réussi : fiches passées. */
  let fichesPassees = $state<string | null>(null);

  const etape = $derived(av ? av.etapes[av.etape] : undefined);
  const element = $derived(etape ? etape.activites[av!.position] : undefined);
  const cleBrouillon = $derived(av ? `${av.etape}:${av.position}` : '');
  const minutes = $derived(av ? Math.floor(av.secondes / 60) : 0);
  const compteCartes = $derived(etape?.typeActivite === 'flashcard' || etape?.type === 'rappel');
  const faits = $derived(new Set(av?.faits ?? []));
  const dejaFait = $derived(av ? faits.has(cleBrouillon) : false);
  const faites = $derived(av ? av.etapes.map((_, i) => etapeFaite(av!.etapes, faits, i)) : []);
  const precedent = $derived(av ? voisin(av.etapes, av, -1) : null);
  const suivantVoisin = $derived(av ? voisin(av.etapes, av, 1) : null);
  /** Élément à faire où reprendre le fil de la séance, quand l'élément affiché est déjà fait. */
  const aReprendre = $derived(av && dejaFait ? prochainAFaire(av.etapes, faits, av) : null);
  /** Réponse donnée dans la séance à un élément déjà fait : elle préremplit l'élément revu. */
  const reponseDonnee = $derived.by((): BrouillonReponse | undefined => {
    if (!av || !dejaFait || !element) return undefined;
    const ids = new Set(av.tentatives);
    const r = app.tentatives.find((t) => ids.has(t.id) && t.activiteId === element)?.reponse;
    return r ? { texte: r.texte, photos: r.photos, choix: r.choix, expression: r.expression } : undefined;
  });
  /** Dernier élément à faire : le terminer termine la séance. */
  const dernier = $derived(av ? !dejaFait && av.etapes.every((e, i) => e.activites.every((_, p) => (i === av!.etape && p === av!.position) || faits.has(cleElement({ etape: i, position: p })))) : false);

  /* ---------- Enregistrement ---------- */

  let enregistrementPrevu: ReturnType<typeof setTimeout> | undefined;
  function enregistrer() {
    clearTimeout(enregistrementPrevu);
    enregistrementPrevu = undefined;
    if (av) void app.enregistrerAvancement(av);
  }
  function enregistrerBientot() {
    clearTimeout(enregistrementPrevu);
    enregistrementPrevu = setTimeout(enregistrer, 800);
  }

  // Première sauvegarde : la séance est « commencée ».
  // svelte-ignore state_referenced_locally
  if (av && !app.avancements[id]) enregistrer();

  /* ---------- Temps de travail ---------- */

  $effect(() => {
    if (!av || av.statut !== 'en-cours' || enPause || !visible) return;
    const t = setInterval(() => {
      if (!av) return;
      av.secondes += 1;
      if (av.secondes % 20 === 0) enregistrer();
    }, 1000);
    return () => clearInterval(t);
  });

  onDestroy(() => {
    if (enregistrementPrevu || av?.statut === 'en-cours') enregistrer();
  });

  function pause() {
    enPause = true;
    enregistrer();
    queueMicrotask(() => boutonReprendre?.focus());
  }

  /* ---------- Progression ---------- */

  function brouillon(b: BrouillonReponse) {
    if (!av) return;
    av.brouillons = { ...(av.brouillons ?? {}), [cleBrouillon]: b };
    enregistrerBientot();
  }

  /** Élément terminé : il compte comme fait (la première fois), puis on va au prochain élément à faire. */
  function suivant(r: { tentative?: { id: string } }) {
    if (!av) return;
    const brouillons = { ...(av.brouillons ?? {}) };
    delete brouillons[cleBrouillon];
    av.brouillons = brouillons;
    fichesPassees = null;
    if (!dejaFait) {
      if (r.tentative) av.tentatives = [...av.tentatives, r.tentative.id];
      av.faits = [...(av.faits ?? []), cleBrouillon];
    }
    let cible = prochainAFaire(av.etapes, new Set(av.faits), av);
    // Fiches « si besoin » : celles des notions réussies au test comptent comme faites.
    while (cible && filtrerFiches(cible.etape)) cible = prochainAFaire(av.etapes, new Set(av.faits), av);
    if (!cible) {
      terminer();
      return;
    }
    aller(cible, false);
  }

  /** Affiche un élément de la séance (choisi dans la barre, par « Précédent », « Suivant », ou au fil de la séance). */
  function aller(p: PlaceSeance, choisi = true) {
    if (!av) return;
    if (choisi) fichesPassees = null;
    av.etape = p.etape;
    av.position = p.position;
    if (choisi && filtrerFiches(p.etape)) {
      const q = entreeEtape(av.etapes, new Set(av.faits), p.etape);
      av.position = q.position;
    }
    cleActivite += 1;
    enregistrer();
    if (typeof window !== 'undefined') window.scrollTo?.({ top: 0 });
  }

  /**
   * Étape « fiche si besoin », une fois le test entièrement fait : les fiches des notions réussies comptent
   * comme faites (elles restent consultables). Renvoie vrai si des fiches viennent d'être passées.
   */
  function filtrerFiches(i: number): boolean {
    if (!av) return false;
    const et = av.etapes[i];
    if (!et?.siBesoin) return false;
    const testFait = av.etapes.every((e, k) => e.type !== 'test' || etapeFaite(av!.etapes, new Set(av!.faits), k));
    if (!testFait) return false;
    const ids = new Set(av.tentatives);
    const siennes = app.tentatives.filter((t) => ids.has(t.id));
    const { gardees, passees } = fichesSiBesoin(et.activites, siennes);
    av.etapes[i] = { ...et, siBesoin: false };
    if (!passees.length) return false;
    const titres = passees.map((el) => app.titreNotion(el.slice(7)) ?? el.slice(7));
    const ou = passees.length > 1 ? 'ces fiches restent' : 'sa fiche reste';
    fichesPassees = gardees.length
      ? `Réussi au test : ${titres.join(', ')}. Pas besoin de relire, ${ou} consultable${passees.length > 1 ? 's' : ''} dans la barre d'étapes.`
      : `Test réussi : pas de fiche à lire, on passe aux exercices. Les fiches restent consultables dans la barre d'étapes.`;
    const passeesSet = new Set(passees);
    const nouvelles = et.activites.flatMap((el, position) => (passeesSet.has(el) ? [cleElement({ etape: i, position })] : []));
    av.faits = [...new Set([...(av.faits ?? []), ...nouvelles])];
    return true;
  }

  function terminer() {
    if (!av) return;
    av.statut = 'terminee';
    av.termineeLe = new Date().toISOString();
    av.etape = av.etapes.length;
    enregistrer();
    onfin(av.id);
  }
</script>

<svelte:document onvisibilitychange={() => (visible = document.visibilityState !== 'hidden')} />

<div class="lecteur">
  <header class="barre">
    <a href={lienRetour} class="retour" onclick={enregistrer}><Icone nom="retour" taille={18} />Aujourd'hui</a>
    {#if av && av.statut === 'en-cours' && av.etapes.length}
      <PisteSeance etapes={av.etapes} courante={av.etape} {faites} onchoisir={(i) => aller(entreeEtape(av!.etapes, faits, i))} />
      <span class="temps serif" aria-label="Temps de travail : {minutes} minute{minutes > 1 ? 's' : ''}">{minutes} min</span>
      <button type="button" class="pause" onclick={pause}><Icone nom="pause" taille={16} />Pause</button>
    {/if}
  </header>

  <main class="contenu quadrille">
    {#if !av}
      <div class="message">
        <h1>Séance introuvable</h1>
        <p class="discret">Elle a peut-être été déplacée par un changement de réglages.</p>
        <Bouton href={lienRetour}>Revenir à aujourd'hui</Bouton>
      </div>
    {:else if av.statut === 'terminee'}
      <div class="message">
        <p class="surtitre">{formatCourt(av.jour)}</p>
        <h1>{av.titre} : séance terminée</h1>
        <p class="discret">Tu peux revoir son bilan, ou t'entraîner librement sur la même notion.</p>
        <div class="actions">
          <Bouton href="/seance/{av.id}/fin">Voir le bilan</Bouton>
          <Bouton variante="secondaire" href="/entrainement?notion={encodeURIComponent(av.notionPrincipale)}">S'entraîner sur la notion</Bouton>
        </div>
      </div>
    {:else if !av.etapes.length}
      <div class="message">
        <h1>{av.titre}</h1>
        <p class="discret">Les contenus de cette séance ne sont pas encore prêts. Elle compte quand même comme faite.</p>
        <Bouton onclick={terminer}>Terminer la séance</Bouton>
      </div>
    {:else if element}
      {#if reprise && av.tentatives.length + av.etape + av.position > 0 && cleActivite === 0}
        <p class="reprise" role="status">On reprend où tu en étais.</p>
      {/if}
      {#if fichesPassees}
        <p class="reprise" role="status">{fichesPassees}</p>
      {/if}
      <nav class="navigation" aria-label="Parcourir la séance">
        <button type="button" class="nav" onclick={() => precedent && aller(precedent)} disabled={!precedent}>
          <Icone nom="retour" taille={16} />Précédent
        </button>
        <p class="compteur discret">
          {#if !compteCartes && etape && etape.activites.length > 1}{etape.titre} · {av.position + 1} sur {etape.activites.length}{/if}
          {#if dejaFait}<span class="fait">Déjà fait</span>{/if}
        </p>
        <button type="button" class="nav" onclick={() => suivantVoisin && aller(suivantVoisin)} disabled={!suivantVoisin}>
          Suivant<Icone nom="suivant" taille={16} />
        </button>
      </nav>
      {#if dejaFait}
        <div class="revoir" role="status">
          <p>Tu revois un élément déjà fait{reponseDonnee ? ', avec ta réponse de tout à l’heure' : ''} : une nouvelle réponse sera gardée en entraînement libre, sans compter dans la séance.</p>
          {#if aReprendre}
            <Bouton variante="secondaire" petit onclick={() => aReprendre && aller(aReprendre)}>Reprendre où j'en étais</Bouton>
          {/if}
        </div>
      {/if}
      {#key cleActivite}
        <JouerActivite
          {element}
          ctx={{ contexte: 'seance', seanceId: av.id, ...(etape?.type === 'test' ? { test: true } : {}), ...(dejaFait ? { revoir: true } : {}) }}
          brouillon={av.brouillons?.[cleBrouillon] ?? reponseDonnee}
          onbrouillon={brouillon}
          ontermine={suivant}
          position={compteCartes ? av.position + 1 : undefined}
          total={compteCartes ? etape?.activites.length : undefined}
          surtitreFiche={etape?.titre.startsWith('Rappel') ? 'Rappel de cours' : 'Fiche'}
          libelleSuite={dernier ? 'Terminer la séance' : dejaFait ? 'Reprendre la séance' : 'Continuer'}
        />
      {/key}
    {/if}
  </main>
</div>

{#if enPause}
  <div class="voile">
    <div class="pause-carte" role="dialog" aria-modal="true" aria-labelledby="titre-pause">
      <h2 id="titre-pause">Séance en pause</h2>
      <p class="discret">Ta progression est enregistrée. Tu peux reprendre maintenant, ou plus tard depuis l'accueil.</p>
      <div class="actions">
        <button type="button" class="reprendre" bind:this={boutonReprendre} onclick={() => (enPause = false)}>Reprendre</button>
        <Bouton variante="secondaire" href={lienRetour}>Revenir plus tard</Bouton>
      </div>
    </div>
  </div>
{/if}

<svelte:window
  onkeydown={(e) => {
    if (e.key === 'Escape' && enPause) enPause = false;
  }}
/>

<style>
  .lecteur {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
  }
  .barre {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 16px;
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
  .temps {
    font-size: 18px;
    white-space: nowrap;
  }
  .pause {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    min-height: var(--cible-min);
    padding: 8px 14px;
    border: 1px solid var(--bordure-douce);
    border-radius: var(--rayon-mini);
    background: var(--carte);
    font-size: 14px;
  }
  .pause:hover {
    border-color: var(--encre);
  }
  .contenu {
    flex: 1;
    padding: 28px var(--marge-page) 56px;
    display: flex;
    flex-direction: column;
    gap: 14px;
  }
  .message {
    max-width: 620px;
    margin: 48px auto;
    display: flex;
    flex-direction: column;
    gap: 12px;
    align-items: flex-start;
  }
  .message h1 {
    font-size: 32px;
  }
  .actions {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    margin-top: 6px;
  }
  .reprise {
    align-self: center;
    font-size: var(--taille-petit);
    color: var(--encre-douce);
    background: var(--carte);
    border: 1px solid var(--ligne);
    border-radius: 999px;
    padding: 6px 14px;
  }
  .navigation {
    width: 100%;
    max-width: 1100px;
    margin: 0 auto;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
  }
  .nav {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    min-height: var(--cible-min);
    padding: 0 10px;
    border: 0;
    border-radius: var(--rayon-mini);
    background: none;
    color: var(--encre-douce);
    font-size: var(--taille-petit);
  }
  .nav:not(:disabled):hover {
    color: var(--encre);
    text-decoration: underline;
    text-underline-offset: 3px;
  }
  .nav:disabled {
    visibility: hidden;
  }
  .nav:focus-visible {
    outline: 3px solid var(--rouge);
    outline-offset: 1px;
  }
  .compteur {
    font-size: var(--taille-petit);
    margin: 0;
    display: flex;
    gap: 10px;
    align-items: center;
  }
  .fait {
    color: var(--encre);
    border: 1px solid var(--ligne);
    border-radius: 999px;
    padding: 1px 10px;
    background: var(--carte);
  }
  .revoir {
    align-self: center;
    max-width: 760px;
    width: 100%;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 8px 16px;
    padding: 10px 16px;
    border: 1px solid var(--ligne);
    border-radius: var(--rayon-moyen);
    background: var(--carte);
    font-size: var(--taille-petit);
  }
  .revoir p {
    margin: 0;
    color: var(--encre-douce);
  }
  .voile {
    position: fixed;
    inset: 0;
    background: color-mix(in srgb, var(--papier) 82%, transparent);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 24px;
    z-index: 40;
  }
  .pause-carte {
    background: var(--carte);
    border: 1px solid var(--ligne);
    border-radius: var(--rayon);
    box-shadow: 0 1px 0 var(--ligne);
    padding: 28px 30px;
    max-width: 440px;
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  .pause-carte h2 {
    font-size: 28px;
  }
  .reprendre {
    min-height: var(--cible-min);
    padding: 11px 24px;
    border-radius: var(--rayon-petit);
    border: 0;
    background: var(--encre);
    color: var(--carte);
    font-weight: 600;
  }
</style>
