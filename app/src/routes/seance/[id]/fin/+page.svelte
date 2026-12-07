<!--
  Fin de séance (docs/08 § 8.4, animation 4 ; maquettes AnimFin et CahierFin).
  Le trait rejoint le point du jour, qui se remplit d'encre ; la coche se trace, puis la case de la semaine se colore.
  Le lecteur de séance arrive ici quand une séance se termine. Si l'on a du temps, la séance suivante
  du chemin est prête : « Continuer : séance N+1 » (on peut en enchaîner plusieurs le même jour).
-->
<script lang="ts">
  import { page } from '$app/state';
  import { app } from '$lib/etat/app.svelte';
  import { estJourTravaille } from '$lib/moteur';
  import { ajouterJours, formatJourMois, lundiDe } from '$lib/outils/dates';
  import Bouton from '$lib/ui/Bouton.svelte';
  import { resumeFin } from '$lib/ui/accueil/fin';

  const id = $derived(page.params.id ?? '');
  const seance = $derived(app.seancePourId(id));
  /** Temps mesuré par le lecteur de séance, quand il l'enregistre (`app.avancements`, session « séance »). */
  const secondesMesurees = $derived((app as unknown as { avancements?: Record<string, { secondes?: number }> }).avancements?.[id]?.secondes);

  const resume = $derived.by(() => {
    if (!seance) return null;
    const lundi = lundiDe(seance.jour);
    const joursTravailles = Array.from({ length: 7 }, (_, i) => ajouterJours(lundi, i)).filter((j) => estJourTravaille(app.reglages, j));
    return resumeFin({
      seance,
      plan: app.planDuChemin(app.cheminDeSeance(id)),
      tentatives: app.tentatives,
      erreurs: app.erreurs,
      memoire: app.memoire,
      niveaux: app.progression.notions,
      titreNotion: app.titreNotion,
      joursTravailles,
      secondesMesurees
    });
  });

  /** On montre au plus 7 points, centrés sur la séance. */
  const fenetre = $derived.by(() => {
    if (!resume) return { points: [], debut: 0 };
    const n = resume.points.length;
    const debut = Math.max(0, Math.min(resume.index - 3, n - 7));
    return { points: resume.points.slice(debut, debut + 7), debut };
  });

  /** La séance suivante du chemin, avec ses ajustements : elle est disponible tout de suite. */
  const suivante = $derived(seance ? app.seanceApres(id) : null);

  const suite = $derived(app.suggestions[0]);
  const nomCourt = (t: string) => t.replace(/^(Révision|Bilan) : /, '');
</script>

<svelte:head><title>Séance terminée · Lemme</title></svelte:head>

<main class="quadrille">
  {#if !seance || !resume}
    <div class="feuille">
      <h1>Séance introuvable.</h1>
      <p class="discret centre">Elle n'est plus dans le plan, peut-être après un changement de réglages.</p>
      <div class="actions"><Bouton href="/">Retour à l'accueil</Bouton></div>
    </div>
  {:else}
    <div class="feuille">
      {#if fenetre.points.length}
        <ol
          class="chemin"
          style:grid-template-columns="repeat({fenetre.points.length}, minmax(0, 1fr))"
          aria-label="{resume.libelleChemin}, dont celle d'aujourd'hui"
        >
          {#each fenetre.points as p, i (p.seanceId ?? i)}
            {@const k = fenetre.debut + i}
            {@const ici = k === resume.index}
            {@const fait = p.statut === 'faite' || ici}
            {@const avant = k > 0 ? resume.points[k - 1] : null}
            {@const avantFait = !!avant && (avant.statut === 'faite' || k - 1 === resume.index)}
            {@const demain = k === resume.index + 1}
            <li class:ici class:demain>
              <span class="rail" aria-hidden="true">
                <span class="trait {i === 0 ? 'vide' : avantFait && fait ? 'plein' : 'pointille'}" class:dessine={ici}></span>
                {#if ici}
                  <span class="noeud jour">
                    <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round">
                      <path pathLength="1" d="M5 10.5l3 3 7-7" />
                    </svg>
                  </span>
                {:else}
                  <span class="noeud {fait ? 'fait' : 'avenir'}" class:carre={p.type === 'bilan'}></span>
                {/if}
                <span class="trait {i === fenetre.points.length - 1 ? 'vide' : fait && k < resume.index ? 'plein' : 'pointille'}"></span>
              </span>
              <span class="nom">{nomCourt(p.titre)}</span>
              {#if ici}<span class="quand">{p.numero ? `séance ${p.numero}` : "aujourd'hui"}</span>{:else if demain}<span class="quand prochain">ensuite</span>{/if}
            </li>
          {/each}
        </ol>
      {/if}

      <div class="tete">
        <h1 class="monte" style:--d="1.3s">Séance terminée.</h1>
        <p class="monte" style:--d="1.45s">
          {resume.libelleChemin}{#if resume.prochain}{' · '}ensuite : <strong>{resume.prochain.numero ? `séance ${resume.prochain.numero}, ` : ''}{nomCourt(resume.prochain.titre)}</strong>{/if}
        </p>
      </div>

      <dl class="chiffres monte" style:--d="1.6s">
        <div>
          <dt>Temps</dt>
          <dd class="serif">{resume.minutes > 0 ? `${resume.minutes} min` : '—'}</dd>
        </div>
        <div>
          <dt>Réussi seul</dt>
          <dd class="serif">{resume.nombre ? `${resume.reussiSeul} sur ${resume.nombre}` : '—'}</dd>
        </div>
        <div>
          <dt>Cette semaine</dt>
          {#if resume.semaine.length}
            {@const n = resume.semaine.filter((c) => c.faite).length}
            <dd class="semaine" aria-label="{n} séance{n > 1 ? 's' : ''} sur {resume.semaine.length}">
              {#each resume.semaine as c (c.jour)}
                <span class="case" class:pleine={c.faite} class:du-jour={c.seance}></span>
              {/each}
            </dd>
          {:else}
            <dd class="serif">—</dd>
          {/if}
        </div>
      </dl>

      <section class="monte" style:--d="2.1s" aria-labelledby="titre-change">
        <h2 id="titre-change">Ce que cette séance a changé</h2>
        <ul class="changes">
          {#each resume.acquis as a (a)}
            <li><span class="etiquette acquis">Acquis</span><span>{a} : réussi seul, sur un exercice nouveau, plusieurs jours après le cours.</span></li>
          {/each}
          {#each resume.aRevoir as r, i (i)}
            <li><span class="etiquette revoir">À revoir</span><span>{r.explication} Gardé dans ton carnet d'erreurs.</span></li>
          {/each}
          {#if !resume.acquis.length && !resume.aRevoir.length}
            <li>
              <span class="etiquette">Travaillé</span>
              <span>{resume.nombre ? `${app.titreNotion(seance.notionPrincipale) ?? seance.titre}, ${resume.nombre} activité${resume.nombre > 1 ? 's' : ''}.` : 'Aucune réponse enregistrée pour cette séance.'}</span>
            </li>
          {/if}
          {#if resume.retour}
            <li><span class="etiquette retour">Retour</span><span>La notion revient sur ton chemin le <strong>{formatJourMois(resume.retour)}</strong>.</span></li>
          {/if}
        </ul>
      </section>

      <div class="actions monte" style:--d="2.35s">
        <Bouton href="/">Terminer pour aujourd'hui</Bouton>
        {#if suivante}
          <Bouton href="/seance/{suivante.id}" variante="secondaire">
            Continuer : séance {suivante.numero ?? ''}{suivante.numero ? '' : 'suivante'}<span class="duree"> · {suivante.minutes} min</span>
          </Bouton>
        {:else if suite}
          <Bouton href="/entrainement?cible={encodeURIComponent(suite.cible)}" variante="secondaire">Encore {suite.minutes} min : {suite.titre.toLowerCase()}</Bouton>
        {/if}
      </div>
      {#if suivante}
        <p class="discret note monte" style:--d="2.45s">La suivante est prête si tu as encore du temps : « {suivante.titre} ». Elle ne refait pas les révisions d'aujourd'hui.</p>
      {/if}
    </div>
  {/if}
</main>

<style>
  .duree {
    font-weight: 400;
  }
  .note {
    margin-top: -14px;
    text-align: center;
  }
  main {
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 36px 20px;
  }
  .feuille {
    width: 100%;
    max-width: 760px;
    background: var(--carte);
    border: 1px solid var(--ligne);
    border-radius: 18px;
    padding: 36px clamp(20px, 5vw, 48px);
    display: flex;
    flex-direction: column;
    gap: 26px;
  }

  /* Le chemin, à l'horizontale */
  .chemin {
    list-style: none;
    margin: 0;
    padding: 0;
    display: grid;
    align-items: start;
    text-align: center;
    font-size: 12px;
    color: var(--gris);
  }
  .chemin li {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
    min-width: 0;
  }
  .rail {
    display: flex;
    align-items: center;
    width: 100%;
    height: 36px;
  }
  .trait {
    flex: 1;
    height: 0;
  }
  .plein {
    border-top: 2px solid var(--encre);
  }
  .pointille {
    border-top: 2px dotted var(--crayon);
  }
  .noeud {
    flex: 0 0 auto;
    border-radius: 50%;
  }
  .noeud.fait {
    width: 20px;
    height: 20px;
    background: var(--encre);
  }
  .noeud.avenir {
    width: 16px;
    height: 16px;
    border: 2px solid var(--crayon);
  }
  .noeud.carre {
    border-radius: 3px;
  }
  .noeud.jour {
    width: 36px;
    height: 36px;
    background: var(--encre);
    color: var(--carte);
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow:
      0 0 0 4px var(--carte),
      0 0 0 6px var(--rouge);
    animation: remplit 0.6s ease-out both 0.6s;
  }
  .noeud.jour path {
    stroke-dasharray: 1;
    stroke-dashoffset: 1;
    animation: coche 0.45s ease-out forwards 1.1s;
  }
  .ici .trait.dessine {
    border-top: 2px solid var(--encre);
    transform-origin: left;
    animation: trait-x 0.5s ease-out both 0.2s;
  }
  .nom {
    max-width: 100%;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    padding: 0 4px;
  }
  .ici {
    color: var(--encre);
    font-weight: 700;
  }
  .quand {
    margin-top: -6px;
    font-weight: 600;
    color: var(--rouge);
  }
  .quand.prochain {
    color: var(--encre-douce);
    animation: apparait 0.5s ease-out both 1.7s;
  }
  .demain .noeud.avenir {
    border-color: var(--encre);
    animation: avance 0.5s ease-out both 1.7s;
  }

  .tete {
    text-align: center;
  }
  h1 {
    font-size: 38px;
    text-align: center;
  }
  .tete p {
    margin-top: 6px;
    color: var(--gris);
    font-size: 17px;
  }
  .tete strong {
    color: var(--encre);
  }
  .centre {
    text-align: center;
  }

  .chiffres {
    margin: 0;
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    border-top: 1px solid var(--ligne-interne);
    border-bottom: 1px solid var(--ligne-interne);
    text-align: center;
  }
  .chiffres > div {
    padding: 14px 8px;
  }
  .chiffres > div + div {
    border-left: 1px solid var(--ligne-interne);
  }
  dt {
    font-size: 13px;
    color: var(--gris);
  }
  dd {
    margin: 2px 0 0;
    font-size: 30px;
    font-weight: 600;
  }
  .semaine {
    margin-top: 8px;
    display: flex;
    justify-content: center;
    gap: 4px;
    font-size: 0;
  }
  .case {
    width: 18px;
    height: 18px;
    border: 1px solid var(--ligne);
  }
  .case.pleine {
    background: var(--encre);
    border-color: var(--encre);
  }
  .case.du-jour {
    box-shadow:
      0 0 0 2px var(--carte),
      0 0 0 3px var(--rouge);
  }
  .case.pleine.du-jour {
    animation: case 0.5s ease-out both 1.9s;
  }

  h2 {
    font-size: 21px;
    margin-bottom: 10px;
  }
  .changes {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  .changes li {
    display: flex;
    gap: 12px;
    align-items: baseline;
  }
  .etiquette {
    flex: 0 0 76px;
    font-size: 12px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    color: var(--gris);
  }
  .etiquette.acquis {
    color: var(--encre);
  }
  .etiquette.revoir {
    color: var(--rouge);
  }
  .actions {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    justify-content: center;
  }

  .monte {
    animation: monte 0.55s ease-out both var(--d);
  }
  @keyframes monte {
    from {
      transform: translateY(10px);
      opacity: 0;
    }
  }
  @keyframes remplit {
    from {
      background: var(--carte);
      box-shadow:
        0 0 0 4px var(--carte),
        0 0 0 6px var(--encre);
      transform: scale(0.8);
    }
  }
  @keyframes coche {
    to {
      stroke-dashoffset: 0;
    }
  }
  @keyframes trait-x {
    from {
      transform: scaleX(0);
    }
  }
  @keyframes case {
    from {
      background: transparent;
      box-shadow:
        0 0 0 2px var(--carte),
        0 0 0 3px var(--ligne);
    }
  }
  @keyframes apparait {
    from {
      opacity: 0;
    }
  }
  @keyframes avance {
    from {
      border-color: var(--crayon);
      transform: scale(0.8);
    }
  }
</style>
