<!--
  Le concours : épreuves et attentes. Une rubrique à consulter quand on veut, hors du chemin quotidien :
  les épreuves du concours choisi (durée, coefficient, ce qui est attendu) et les fiches sur la copie,
  les programmes, l'entretien. Elles ne prennent pas de place dans les séances.
-->
<script lang="ts">
  import { app } from '$lib/etat/app.svelte';
  import { cheminsDuProfil } from '$lib/moteur';
  import { formatJourMois } from '$lib/outils/dates';
  import EnTetePage from '$lib/ui/EnTetePage.svelte';
  import Icone from '$lib/ui/Icone.svelte';
  import { libelleDuree } from '$lib/ui/accueil/reglages/textes';

  const profil = $derived(app.profil);
  const lectures = $derived(
    profil
      ? cheminsDuProfil(app.base, profil)
          .aConsulter.map((id) => app.base.notions.get(id))
          .filter((n) => n != null)
      : []
  );
  const ecrits = $derived(profil?.epreuves.filter((e) => e.type === 'ecrit') ?? []);
  const oraux = $derived(profil?.epreuves.filter((e) => e.type === 'oral') ?? []);
</script>

<svelte:head><title>Le concours · Lemme</title></svelte:head>

<EnTetePage surtitre="Le concours" titre="Épreuves et attentes" sousTitre={profil ? `${profil.nom}. À consulter quand tu veux : rien ici n'entre dans tes séances.` : undefined} />

{#if !profil}
  <p class="discret">Choisis ton concours dans les réglages pour voir ses épreuves.</p>
{:else}
  <div class="colonnes">
    <section aria-labelledby="titre-epreuves" class="bloc">
      <h2 id="titre-epreuves">Les épreuves</h2>
      {#each [{ titre: 'Écrits', liste: ecrits }, { titre: 'Oraux', liste: oraux }] as groupe (groupe.titre)}
        {#if groupe.liste.length}
          <h3>{groupe.titre}{groupe.titre === 'Écrits' ? ` · à partir du ${formatJourMois(profil.dateEcrits)}` : ''}</h3>
          <ul class="epreuves">
            {#each groupe.liste as e (e.id)}
              <li>
                <div class="ligne">
                  <strong>{e.nom}</strong>
                  <span class="discret">{libelleDuree(e.dureeMinutes)}{e.preparationMinutes ? ` (préparation ${libelleDuree(e.preparationMinutes)})` : ''} · coefficient {e.coefficient}</span>
                </div>
                <p>{e.description}</p>
              </li>
            {/each}
          </ul>
        {/if}
      {/each}
      {#if profil.sources.length}
        <h3>Textes officiels</h3>
        <ul class="sources">
          {#each profil.sources as s (s.url)}
            <li><a href={s.url} target="_blank" rel="noreferrer"><Icone nom="externe" taille={16} />{s.titre}</a></li>
          {/each}
        </ul>
      {/if}
    </section>

    {#if lectures.length}
      <section aria-labelledby="titre-lectures" class="bloc">
        <h2 id="titre-lectures">À lire avant les épreuves</h2>
        <p class="discret">Rédiger une copie, connaître les programmes, préparer l'entretien. Chaque fiche porte son origine.</p>
        <ul class="lectures">
          {#each lectures as n (n.id)}
            <li><a href="/notions/{n.id}"><Icone nom="livre" taille={18} />{n.titre}</a></li>
          {/each}
        </ul>
      </section>
    {/if}
  </div>
{/if}

<style>
  .colonnes {
    display: flex;
    flex-wrap: wrap;
    gap: 28px;
    align-items: flex-start;
  }
  .bloc {
    flex: 1 1 360px;
    min-width: 0;
    background: var(--carte);
    border: 1px solid var(--ligne);
    border-radius: var(--rayon);
    padding: 22px 24px;
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  h2 {
    font-size: 24px;
  }
  h3 {
    font-size: 18px;
    margin-top: 8px;
  }
  ul {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-direction: column;
  }
  .epreuves li {
    padding: 10px 0;
    border-bottom: 1px solid var(--ligne-interne);
    display: flex;
    flex-direction: column;
    gap: 4px;
  }
  .epreuves li:last-child {
    border-bottom: 0;
  }
  .ligne {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    gap: 6px 12px;
    align-items: baseline;
  }
  .lectures a,
  .sources a {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    min-height: var(--cible-min);
  }
</style>
