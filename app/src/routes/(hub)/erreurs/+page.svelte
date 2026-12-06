<!--
  Carnet d'erreurs (docs/03 § 3.9) : erreurs actives et dépassées, regroupées par notion ou par confusion,
  avec « Retenter » qui ouvre l'exercice prévu dans l'entraînement libre.
-->
<script lang="ts">
  import { page } from '$app/state';
  import { grouperErreurs, trierErreurs } from '$lib/activites/logique';
  import { app } from '$lib/etat/app.svelte';
  import { formatCourt } from '$lib/outils/dates';
  import BoutonDemander from '$lib/assistant/BoutonDemander.svelte';
  import Bouton from '$lib/ui/Bouton.svelte';
  import EnTetePage from '$lib/ui/EnTetePage.svelte';
  import EtiquetteOrigine from '$lib/ui/EtiquetteOrigine.svelte';
  import Panneau from '$lib/ui/Panneau.svelte';
  import { LIBELLES_ACTIVITES, type ErreurCarnet } from '$lib/types';

  const confusionDemandee = $derived(page.url.searchParams.get('confusion'));
  // svelte-ignore state_referenced_locally
  let par = $state<'notion' | 'confusion'>(page.url.searchParams.get('confusion') ? 'confusion' : 'notion');
  let voirDepassees = $state(false);

  const actives = $derived(trierErreurs(app.erreurs.filter((e) => e.statut === 'active')));
  const depassees = $derived(app.erreurs.filter((e) => e.statut === 'depassee').sort((a, b) => b.creeLe.localeCompare(a.creeLe)));
  const groupes = $derived(
    grouperErreurs(actives, par, app.base).filter((g) => !confusionDemandee || par !== 'confusion' || g.cle === confusionDemandee)
  );

  const aRetenterAujourdhui = (e: ErreurCarnet) => !!e.retenterLe && e.retenterLe <= app.aujourdhui;
  const titreActivite = (id: string) => {
    const a = app.base.activites.get(id);
    if (!a) return 'Activité retirée';
    return 'titre' in a ? a.titre : LIBELLES_ACTIVITES[a.type];
  };
</script>

<svelte:head><title>Carnet d'erreurs · Lemme</title></svelte:head>

<EnTetePage
  surtitre="À retenter"
  titre="Carnet d'erreurs"
  sousTitre="Chaque erreur gardée revient au bon moment, sur un exercice différent. Elle est dépassée quand tu la réussis sans aide, quelques jours plus tard."
>
  {#snippet droite()}
    {#if app.erreurs.length}
      <div class="bascule" role="group" aria-label="Regrouper par">
        <Bouton variante="pastille" petit actif={par === 'notion'} onclick={() => (par = 'notion')}>Par notion</Bouton>
        <Bouton variante="pastille" petit actif={par === 'confusion'} onclick={() => (par = 'confusion')}>Par confusion</Bouton>
      </div>
    {/if}
  {/snippet}
</EnTetePage>

{#if !app.erreurs.length}
  <Panneau>
    <h2 class="vide-titre">Ton carnet est vide pour l'instant.</h2>
    <p class="discret">
      Après un exercice, « Garder dans le carnet d'erreurs » y range ce qui n'a pas marché, avec tes mots. L'app te le fera retenter
      quelques jours plus tard.
    </p>
  </Panneau>
{:else}
  {#if confusionDemandee && par === 'confusion'}
    <p class="filtre">
      Tentatives liées à « {app.base.confusions.get(confusionDemandee)?.libelle ?? confusionDemandee} ».
      <a href="/erreurs">Tout afficher</a>
    </p>
  {/if}

  {#if !actives.length}
    <Panneau><p>Aucune erreur active : tout ce que tu avais gardé est dépassé.</p></Panneau>
  {/if}

  {#each groupes as g (g.cle)}
    <section class="groupe" aria-labelledby="g-{g.cle || 'aucun'}">
      <h2 id="g-{g.cle || 'aucun'}">{g.titre} <span class="nombre">{g.erreurs.length}</span></h2>
      <ul>
        {#each g.erreurs as e (e.id)}
          {@const activite = app.base.activites.get(e.activiteId)}
          <li class="erreur" class:due={aRetenterAujourdhui(e)}>
            <div class="corps">
              <p class="meta discret petit">
                Gardée le {formatCourt(e.creeLe).toLowerCase()} · {titreActivite(e.activiteId)}
                {#if activite}<EtiquetteOrigine origine={activite.origine} relecture={activite.relecture} />{/if}
              </p>
              <p class="explication">{e.explication || 'Sans explication.'}</p>
              {#if e.confusions.length}
                <p class="confusions">
                  {#each e.confusions as c (c)}<span class="confusion">{app.base.confusions.get(c)?.libelle ?? c}</span>{/each}
                </p>
              {/if}
              <p class="petit discret">
                {#if aRetenterAujourdhui(e)}<strong class="aujourdhui">À retenter aujourd'hui</strong>{:else if e.retenterLe}À retenter le {formatCourt(
                    e.retenterLe
                  ).toLowerCase()}{/if}
                {#if e.tentatives.length > 1} · {e.tentatives.length - 1} nouvelle{e.tentatives.length > 2 ? 's' : ''} tentative{e.tentatives.length > 2
                    ? 's'
                    : ''}{/if}
                {#if e.aRetenter && e.aRetenter !== e.activiteId} · sur « {titreActivite(e.aRetenter)} »{/if}
              </p>
            </div>
            <div class="boutons">
              <BoutonDemander demande={() => ({ objet: { type: 'erreur', id: e.id }, phase: 'apres' })} libelle="Comprendre cette erreur" />
              <Bouton variante={aRetenterAujourdhui(e) ? 'principal' : 'secondaire'} href="/entrainement?cible={encodeURIComponent(e.id)}">Retenter</Bouton>
            </div>
          </li>
        {/each}
      </ul>
    </section>
  {/each}

  {#if depassees.length}
    <section class="groupe depassees">
      <Bouton variante="lien" onclick={() => (voirDepassees = !voirDepassees)} aria-expanded={voirDepassees}>
        {voirDepassees ? 'Masquer' : 'Voir'} les erreurs dépassées ({depassees.length})
      </Bouton>
      {#if voirDepassees}
        <ul>
          {#each depassees as e (e.id)}
            <li class="erreur passee">
              <div class="corps">
                <p class="meta discret petit">{app.titreNotion(e.notions[0]) ?? ''} · gardée le {formatCourt(e.creeLe).toLowerCase()}</p>
                <p class="explication">{e.explication}</p>
              </div>
            </li>
          {/each}
        </ul>
      {/if}
    </section>
  {/if}
{/if}

<style>
  .bascule {
    display: flex;
    gap: 8px;
  }
  .bascule :global(.bouton) {
    min-height: var(--cible-min);
  }
  .vide-titre {
    font-size: 24px;
    margin-bottom: 6px;
  }
  .filtre a {
    text-decoration: underline;
    text-underline-offset: 3px;
    margin-left: 6px;
  }
  .groupe h2 {
    font-size: 22px;
    margin-bottom: 10px;
  }
  .nombre {
    font-family: var(--police-texte);
    font-size: 14px;
    color: var(--gris);
    font-weight: 600;
    margin-left: 6px;
  }
  ul {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  .erreur {
    background: var(--carte);
    border: 1px solid var(--ligne);
    border-radius: var(--rayon-moyen);
    padding: 16px 18px;
    display: flex;
    flex-wrap: wrap;
    gap: 14px;
    align-items: center;
  }
  .boutons {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
  }
  .erreur.due {
    border-left: 3px solid var(--rouge);
  }
  .erreur.passee {
    opacity: 0.8;
  }
  .corps {
    flex: 1 1 320px;
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 6px;
  }
  .meta {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    align-items: center;
  }
  .explication {
    font-family: var(--police-titre);
    font-size: 18px;
  }
  .confusions {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }
  .confusion {
    font-size: var(--taille-petit);
    border: 1px solid var(--bordure-douce);
    border-radius: 999px;
    padding: 2px 10px;
    background: var(--papier);
  }
  .aujourdhui {
    color: var(--rouge);
  }
  .depassees {
    display: flex;
    flex-direction: column;
    gap: 10px;
    align-items: flex-start;
  }
  .depassees ul {
    width: 100%;
  }
</style>
