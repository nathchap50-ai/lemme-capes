<!--
  Ton chemin et les autres (docs/03 § 3.1) : où en est le chemin principal, le rythme conseillé pour
  finir avant les écrits (un repère, pas une obligation), et « Changer de chemin ». Les autres chemins
  montrent leur avancement, sans séance mise en avant : en changer reprend là où il en était.
-->
<script lang="ts">
  import type { ApercuChemin, RythmeChemin } from '$lib/types';
  import Bouton from '../Bouton.svelte';
  import { phraseEcart, phraseRythme } from './rythme';

  let {
    chemins,
    rythme,
    onchanger
  }: {
    chemins: ApercuChemin[];
    rythme?: RythmeChemin;
    onchanger: (id: string) => void;
  } = $props();

  const principal = $derived(chemins.find((c) => c.principal));
  const autres = $derived(chemins.filter((c) => !c.principal));
  let ouvert = $state(false);
  const part = (c: ApercuChemin) => (c.total ? Math.min(100, Math.round((100 * c.faites) / c.total)) : 0);
</script>

{#if principal}
  <section class="chemins" aria-labelledby="titre-chemins" id="chemins">
    <p class="surtitre">Ton chemin</p>
    <div class="tete">
      <h2 id="titre-chemins">{principal.titre}</h2>
      <span class="serif compte" aria-label="{principal.faites} séances faites sur {principal.total}"><strong>{principal.faites}</strong><span class="discret">&nbsp;/ {principal.total}</span></span>
    </div>
    <div class="barre" aria-hidden="true"><span style:width="{part(principal)}%"></span></div>
    {#if rythme}
      {@const ecart = phraseEcart(rythme)}
      <p class="rythme">{phraseRythme(rythme)}</p>
      {#if ecart}<p class="discret">{ecart}</p>{/if}
    {/if}

    {#if autres.length}
      <div class="actions">
        <Bouton variante="lien" aria-expanded={ouvert} aria-controls="autres-chemins" onclick={() => (ouvert = !ouvert)}>
          {ouvert ? 'Masquer les autres chemins' : 'Changer de chemin'}
        </Bouton>
      </div>
      {#if ouvert}
        <div id="autres-chemins" class="autres">
          <p class="discret">Chaque chemin reprend là où tu l'as laissé. Une notion travaillée dans l'un compte dans tous, révisions comprises.</p>
          <ul>
            {#each autres as c (c.id)}
              <li>
                <div class="ligne">
                  <h3>{c.titre}</h3>
                  <span class="discret">{c.faites} / {c.total}</span>
                </div>
                <p class="description">{c.description}</p>
                <div class="barre" aria-hidden="true"><span style:width="{part(c)}%"></span></div>
                {#if c.etape}<p class="discret">{c.faites ? 'Où tu en es' : 'Commence par'} : {c.etape}</p>{/if}
                <Bouton variante="secondaire" onclick={() => onchanger(c.id)}>Prendre ce chemin</Bouton>
              </li>
            {/each}
          </ul>
        </div>
      {/if}
    {/if}
  </section>
{/if}

<style>
  .chemins {
    background: var(--carte);
    border: 1px solid var(--ligne);
    border-radius: var(--rayon);
    padding: 20px 22px;
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .tete,
  .ligne {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    gap: 8px;
  }
  h2 {
    font-size: 22px;
  }
  h3 {
    font-size: 18px;
  }
  .compte {
    font-size: 17px;
  }
  .barre {
    height: 6px;
    border-radius: 3px;
    background: var(--ligne-interne);
    overflow: hidden;
  }
  .barre span {
    display: block;
    height: 100%;
    background: var(--encre);
  }
  .rythme {
    margin-top: 4px;
  }
  .actions {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
  }
  .autres {
    display: flex;
    flex-direction: column;
    gap: 10px;
    padding-top: 10px;
    border-top: 1px solid var(--ligne-interne);
  }
  ul {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: 14px;
  }
  li {
    display: flex;
    flex-direction: column;
    gap: 6px;
    align-items: flex-start;
    padding-bottom: 14px;
    border-bottom: 1px solid var(--ligne-interne);
  }
  li:last-child {
    border-bottom: 0;
    padding-bottom: 0;
  }
  li .barre {
    align-self: stretch;
  }
  .description {
    color: var(--gris);
    font-size: var(--taille-petit);
  }
</style>
