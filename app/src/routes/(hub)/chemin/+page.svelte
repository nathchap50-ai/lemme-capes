<!--
  Mon chemin : prendre du recul sur toute la préparation (docs/08 § 8.4, animation 2 ; maquette AnimRoute).
  Animations réduites : la même information, en liste.
-->
<script lang="ts">
  import { tick } from 'svelte';
  import { app } from '$lib/etat/app.svelte';
  import Bouton from '$lib/ui/Bouton.svelte';
  import CheminListe from '$lib/ui/accueil/CheminListe.svelte';
  import DetailJalon from '$lib/ui/accueil/DetailJalon.svelte';
  import RouteFeuille from '$lib/ui/accueil/RouteFeuille.svelte';
  import { mouvement } from '$lib/ui/accueil/mouvement.svelte';
  import { construireRoute, type Jalon } from '$lib/ui/accueil/route';
  import { titreJalon, sousTitreJalon } from '$lib/ui/accueil/textesJalon';

  const profil = $derived(app.profil);
  const titreChemin = $derived(app.cheminsProposes.length > 1 ? app.cheminsProposes.find((c) => c.id === app.cheminPrincipal)?.titre : undefined);
  const route = $derived(profil ? construireRoute(app.plan, app.aujourdhui, profil.dateEcrits) : null);
  const courant = $derived(route ? route.jalons[route.courant] : null);

  let vueChoisie = $state<'route' | 'liste' | null>(null);
  const vue = $derived(vueChoisie ?? (mouvement.reduit ? 'liste' : 'route'));
  let rejeu = $state(0);
  let anime = $state(!dejaVue());
  let choisi = $state<Jalon | null>(null);
  /** Écart entre la vue et le repère du jour (pixels de feuille) ; nul = centré sur aujourd'hui. */
  let decalage = $state({ x: 0, y: 0 });
  const deplace = $derived(decalage.x !== 0 || decalage.y !== 0);
  /** L'indication « glisse la feuille » disparaît dès qu'on s'est déplacé une fois. */
  let dejaDeplace = $state(false);
  $effect(() => {
    if (deplace) dejaDeplace = true;
  });

  function dejaVue(): boolean {
    try {
      return sessionStorage.getItem('lemme:route-vue') === '1';
    } catch {
      return false;
    }
  }
  $effect(() => {
    try {
      sessionStorage.setItem('lemme:route-vue', '1');
    } catch {
      /* stockage indisponible : l'animation rejouera, sans gravité */
    }
  });

  function revoir() {
    choisi = null;
    decalage = { x: 0, y: 0 };
    anime = true;
    rejeu++;
  }

  async function fermerDetail() {
    const id = choisi?.id;
    choisi = null;
    await tick();
    if (id) document.querySelector<HTMLElement>(`[data-jalon="${id}"] button`)?.focus();
  }

  const resume = $derived.by(() => {
    if (!courant) return '';
    const e = courant.etape;
    if (e) {
      const faites = e.seances.filter((s) => s.statut === 'faite').length;
      const reste = e.seances.length - faites;
      return `Étape ${e.numero} sur ${app.plan.etapes.length} · ${faites} séance${faites > 1 ? 's' : ''} faite${faites > 1 ? 's' : ''}, ${reste} avant l'étape suivante`;
    }
    if (courant.phase) return `Phase « ${courant.phase.titre} »`;
    if (courant.type === 'ecrits') return 'Les écrits';
    return 'Le départ';
  });
  const descriptionScene = $derived(
    route && profil
      ? `Vue en perspective du chemin. ${route.jalons
          .filter((j) => j.type !== 'depart')
          .map((j) => `${titreJalon(j, app.seance)} (${j.statut === 'faite' ? 'fait' : j.statut === 'courante' ? 'tu es ici' : 'à venir'})`)
          .join(', ')}.`
      : ''
  );
</script>

<svelte:head><title>Mon chemin · Lemme</title></svelte:head>

<header class="entete">
  <div>
    <p class="surtitre">Mon chemin{titreChemin ? ` · ${titreChemin}` : ''}</p>
    <h1>La route jusqu'aux écrits</h1>
  </div>
  <div class="droite">
    {#if vue === 'route'}
      <Bouton variante="secondaire" onclick={revoir}>Revoir l'animation</Bouton>
    {/if}
    <Bouton variante="lien" onclick={() => (vueChoisie = vue === 'route' ? 'liste' : 'route')}>
      {vue === 'route' ? 'Voir en liste' : 'Voir la route'}
    </Bouton>
    {#if profil && app.joursAvantEcrits > 0}
      <p class="compte serif"><span>{app.joursAvantEcrits}</span> {app.joursAvantEcrits > 1 ? 'jours' : 'jour'}</p>
    {/if}
  </div>
</header>

{#if !route || !profil}
  <p class="discret">Le chemin apparaîtra dès que ton concours sera choisi, dans les réglages.</p>
{:else if vue === 'liste'}
  <CheminListe plan={app.plan} {route} aujourdhui={app.aujourdhui} dateEcrits={profil.dateEcrits} dateFinEcrits={profil.dateFinEcrits} />
{:else}
  <section class="scene" aria-label={descriptionScene}>
    {#key rejeu}
      <RouteFeuille
        {route}
        plan={app.plan}
        seanceDuJour={app.seance}
        dateEcrits={profil.dateEcrits}
        dateFinEcrits={profil.dateFinEcrits}
        {anime}
        bind:decalage
        choisi={choisi?.id ?? null}
        onchoisir={(j) => (choisi = choisi?.id === j.id ? null : j)}
      />
    {/key}
    <div class="brume" aria-hidden="true"></div>
    {#if !dejaDeplace}
      <p class="astuce" class:anime>Fais glisser la feuille pour voir toute la route.</p>
    {/if}
    {#if choisi}
      <DetailJalon jalon={choisi} plan={app.plan} aujourdhui={app.aujourdhui} onfermer={fermerDetail} />
    {/if}
    {#key rejeu}
      <div class="pied" class:anime>
        <p class="resume">
          {#if courant?.etape}
            {@const e = courant.etape}
            {@const faites = e.seances.filter((s) => s.statut === 'faite').length}
            Étape {e.numero} sur {app.plan.etapes.length} · <strong>{faites} séance{faites > 1 ? 's' : ''} faite{faites > 1 ? 's' : ''}</strong>, {e.seances.length - faites} avant l'étape suivante
          {:else if courant}
            {resume}{courant.type !== 'depart' ? ` · ${sousTitreJalon(courant, profil.dateEcrits, profil.dateFinEcrits)}` : ''}
          {/if}
        </p>
        <div class="boutons">
          {#if deplace}
            <Bouton variante="secondaire" onclick={() => (decalage = { x: 0, y: 0 })}>Revenir à où j'en suis</Bouton>
          {/if}
          <Bouton href="/">Reprendre la route · prochaine séance</Bouton>
        </div>
      </div>
    {/key}
  </section>
{/if}

<style>
  .entete {
    display: flex;
    flex-wrap: wrap;
    align-items: flex-end;
    justify-content: space-between;
    gap: 12px;
  }
  h1 {
    margin-top: 4px;
    font-size: 38px;
    line-height: 1.1;
  }
  .droite {
    display: flex;
    gap: 12px;
    align-items: center;
    flex-wrap: wrap;
  }
  .compte {
    font-size: 20px;
    margin-left: 4px;
  }
  .compte span {
    font-size: 34px;
    font-weight: 600;
    color: var(--rouge);
  }
  .scene {
    position: relative;
    height: clamp(460px, calc(100vh - 170px), 680px);
    border-radius: 16px;
    overflow: hidden;
    background: var(--bureau);
    border: 1px solid var(--ligne);
  }
  .brume {
    position: absolute;
    left: 0;
    right: 0;
    top: 0;
    height: 120px;
    background: linear-gradient(var(--bureau), transparent);
    pointer-events: none;
  }
  .pied {
    position: absolute;
    left: 20px;
    right: 20px;
    bottom: 20px;
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    align-items: center;
    justify-content: space-between;
    pointer-events: none;
  }
  .pied > :global(*) {
    pointer-events: auto;
  }
  .pied.anime {
    animation: apparait 0.6s ease-out both 4.3s;
  }
  .boutons {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
  }
  .astuce {
    position: absolute;
    top: 14px;
    left: 50%;
    transform: translateX(-50%);
    font-size: 14px;
    color: var(--encre-douce);
    background: var(--carte);
    border: 1px solid var(--ligne);
    border-radius: var(--rayon-petit);
    padding: 6px 12px;
    white-space: nowrap;
    pointer-events: none;
  }
  .astuce.anime {
    animation: apparait 0.6s ease-out both 4.3s;
  }
  .resume {
    background: var(--carte);
    border: 1px solid var(--ligne);
    border-radius: var(--rayon-petit);
    padding: 10px 14px;
    font-size: 14px;
    color: var(--encre-douce);
  }
  .resume strong {
    color: var(--encre);
  }
  @keyframes apparait {
    from {
      opacity: 0;
    }
  }
</style>
