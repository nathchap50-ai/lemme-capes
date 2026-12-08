<!--
  Lecteur de séance : joue les étapes de la séance dans l'ordre (Rappel, Test, Fiche, Exercice, Reprise, Bilan),
  avec la barre d'étapes et le temps de travail. Après un test, la fiche ne s'ouvre que pour les notions
  dont une question a été manquée. Pause et reprise : l'avancement est enregistré
  dans la collection `seances` (étapes figées au démarrage, brouillons des réponses, temps passé).
-->
<script lang="ts">
  import { onDestroy } from 'svelte';
  import { app } from '$lib/etat/app.svelte';
  import { formatCourt } from '$lib/outils/dates';
  import Bouton from '$lib/ui/Bouton.svelte';
  import Icone from '$lib/ui/Icone.svelte';
  import type { AvancementSeance, BrouillonReponse, EtapeSeance, SeancePrevue } from '$lib/types';
  import JouerActivite from './JouerActivite.svelte';
  import { fichesSiBesoin } from './logique';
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
    if (deja) return JSON.parse(JSON.stringify(deja)) as AvancementSeance;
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
      brouillons: {}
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

  function suivant(r: { tentative?: { id: string } }) {
    if (!av) return;
    const brouillons = { ...(av.brouillons ?? {}) };
    delete brouillons[cleBrouillon];
    av.brouillons = brouillons;
    if (r.tentative) av.tentatives = [...av.tentatives, r.tentative.id];
    if (av.position + 1 < av.etapes[av.etape].activites.length) {
      av.position += 1;
    } else {
      av.etape += 1;
      av.position = 0;
      filtrerFiches();
    }
    cleActivite += 1;
    if (av.etape >= av.etapes.length) {
      terminer();
      return;
    }
    enregistrer();
    if (typeof window !== 'undefined') window.scrollTo?.({ top: 0 });
  }

  /** Étape « fiche si besoin » : ne garde que les fiches des notions manquées au test ; sinon on la passe. */
  function filtrerFiches() {
    if (!av) return;
    fichesPassees = null;
    while (av.etape < av.etapes.length && av.etapes[av.etape].siBesoin) {
      const ids = new Set(av.tentatives);
      const siennes = app.tentatives.filter((t) => ids.has(t.id));
      const { gardees, passees } = fichesSiBesoin(av.etapes[av.etape].activites, siennes);
      if (passees.length) {
        const titres = passees.map((el) => app.titreNotion(el.slice(7)) ?? el.slice(7));
        const ou = passees.length > 1 ? 'ces fiches restent' : 'sa fiche reste';
        fichesPassees = gardees.length
          ? `Réussi au test : ${titres.join(', ')}. Pas besoin de relire, ${ou} dans Cours et notions.`
          : `Test réussi : pas de fiche à lire, on passe aux exercices. Les fiches restent dans Cours et notions.`;
      }
      if (gardees.length) {
        av.etapes[av.etape] = { ...av.etapes[av.etape], activites: gardees, siBesoin: false };
        break;
      }
      av.etape += 1;
    }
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
      <PisteSeance etapes={av.etapes} courante={av.etape} />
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
      {#if !compteCartes && etape && etape.activites.length > 1}
        <p class="compteur discret">{etape.titre} · {av.position + 1} sur {etape.activites.length}</p>
      {/if}
      {#key cleActivite}
        <JouerActivite
          {element}
          ctx={{ contexte: 'seance', seanceId: av.id, ...(etape?.type === 'test' ? { test: true } : {}) }}
          brouillon={av.brouillons?.[cleBrouillon]}
          onbrouillon={brouillon}
          ontermine={suivant}
          position={compteCartes ? av.position + 1 : undefined}
          total={compteCartes ? etape?.activites.length : undefined}
          surtitreFiche={etape?.titre.startsWith('Rappel') ? 'Rappel de cours' : 'Fiche'}
          libelleSuite={av.etape === av.etapes.length - 1 && av.position === etape!.activites.length - 1 ? 'Terminer la séance' : 'Étape suivante'}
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
  .compteur {
    font-size: var(--taille-petit);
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
