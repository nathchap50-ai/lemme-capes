<!--
  Niveau de maîtrise, dans le vocabulaire du chemin (maquettes CheminProgression) :
  acquis = disque d'encre plein ; en cours = demi-disque ; abordé = anneau d'encre ; pas encore = petit point crayon.
-->
<script lang="ts" module>
  import type { NiveauMaitrise } from '$lib/types';

  export const LIBELLES_NIVEAU: Record<NiveauMaitrise, string> = {
    acquis: 'Acquis',
    'en-cours': 'En cours',
    aborde: 'Abordé',
    'non-aborde': 'Pas encore abordé'
  };

  /** Libellés au féminin, pour une notion. */
  export const LIBELLES_NIVEAU_NOTION: Record<NiveauMaitrise, string> = {
    acquis: 'Acquise',
    'en-cours': 'En cours',
    aborde: 'Abordée',
    'non-aborde': 'Pas encore vue'
  };
</script>

<script lang="ts">
  let {
    niveau,
    taille = 16,
    libelle
  }: {
    niveau: NiveauMaitrise;
    taille?: number;
    /** Texte lu par les lecteurs d'écran ; sans libellé, la pastille est décorative. */
    libelle?: string;
  } = $props();
</script>

<span
  class="pastille {niveau}"
  style:--t="{taille}px"
  role={libelle ? 'img' : undefined}
  aria-label={libelle}
  aria-hidden={libelle ? undefined : 'true'}
></span>

<style>
  .pastille {
    display: inline-block;
    flex: 0 0 auto;
    width: var(--t);
    height: var(--t);
    border-radius: 50%;
    vertical-align: middle;
  }
  .acquis {
    background: var(--encre);
  }
  .en-cours {
    border: 2px solid var(--encre);
    background: linear-gradient(90deg, var(--encre) 50%, var(--carte) 50%);
  }
  .aborde {
    border: 2px solid var(--encre);
    background: var(--carte);
  }
  .non-aborde {
    width: calc(var(--t) / 2);
    height: calc(var(--t) / 2);
    margin: 0 calc(var(--t) / 4);
    background: var(--bordure-douce);
  }
</style>
