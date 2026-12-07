<!--
  Icônes au trait, dessinées pour Lemme (grille 20 × 20, trait 1,5). Pas d'emoji dans l'app.
-->
<script lang="ts" module>
  export const ICONES = {
    chemin: '<path d="M4 17c0-4 4-4 6-7s1-6 6-7"/><circle cx="4" cy="17" r="1.6"/><circle cx="16" cy="3" r="1.6"/>',
    entrainement: '<circle cx="10" cy="10" r="7"/><circle cx="10" cy="10" r="3"/>',
    sujets: '<path d="M5 2h7l4 4v12H5z"/><path d="M12 2v4h4M8 11h5M8 14h5"/>',
    oral: '<rect x="7" y="2" width="6" height="10" rx="3"/><path d="M4 10a6 6 0 0 0 12 0M10 16v2"/>',
    notions: '<path d="M3 4h5a2 2 0 0 1 2 2v11a2 2 0 0 0-2-2H3zM17 4h-5a2 2 0 0 0-2 2v11a2 2 0 0 1 2-2h5z"/>',
    erreurs: '<path d="M13 3l4 4-9 9H4v-4z"/>',
    progression: '<path d="M3 17h14M6 14V9M10 14V5M14 14v-3"/>',
    reglages: '<circle cx="10" cy="10" r="2.5"/><path d="M10 2.5v2M10 15.5v2M2.5 10h2M15.5 10h2M4.7 4.7l1.4 1.4M13.9 13.9l1.4 1.4M4.7 15.3l1.4-1.4M13.9 6.1l1.4-1.4"/>',
    retour: '<path d="M12 4l-6 6 6 6"/>',
    suivant: '<path d="M8 4l6 6-6 6"/>',
    coche: '<path d="M5 10.5l3 3 7-7"/>',
    croix: '<path d="M5 5l10 10M15 5L5 15"/>',
    photo: '<path d="M3 6h3l2-2h4l2 2h3v10H3z"/><circle cx="10" cy="11" r="3"/>',
    clavier: '<rect x="2" y="5" width="16" height="10" rx="1.5"/><path d="M5 8h1M8 8h1M11 8h1M14 8h1M6 12h8"/>',
    horloge: '<circle cx="10" cy="10" r="7"/><path d="M10 6v4l3 2"/>',
    plus: '<path d="M10 4v12M4 10h12"/>',
    drapeau: '<path d="M5 18V3h10l-3 4 3 4H5"/>',
    ampoule: '<path d="M7 14h6M8 17h4M10 2a5 5 0 0 0-3 9c.6.5 1 1.2 1 2h4c0-.8.4-1.5 1-2a5 5 0 0 0-3-9z"/>',
    livre: '<path d="M4 3h9a2 2 0 0 1 2 2v12H6a2 2 0 0 1-2-2z"/><path d="M4 15a2 2 0 0 1 2-2h9"/>',
    lien: '<path d="M8 12l4-4M7 9.5L5.5 11a2.5 2.5 0 0 0 3.5 3.5L10.5 13M13 10.5l1.5-1.5A2.5 2.5 0 0 0 11 5.5L9.5 7"/>',
    externe: '<path d="M11 3h6v6M17 3l-8 8M14 12v4H4V6h4"/>',
    recherche: '<circle cx="9" cy="9" r="5.5"/><path d="M13 13l4 4"/>',
    assistant: '<path d="M4 4h12v9H9l-4 3v-3H4z"/><path d="M8 8.5h4"/>',
    rafraichir: '<path d="M16 10a6 6 0 1 1-2-4.5M16 3v3.5h-3.5"/>',
    poubelle: '<path d="M4 6h12M8 6V4h4v2M6 6l1 11h6l1-11"/>',
    oeil: '<path d="M2 10s3-5.5 8-5.5S18 10 18 10s-3 5.5-8 5.5S2 10 2 10z"/><circle cx="10" cy="10" r="2.5"/>',
    calendrier: '<rect x="3" y="4" width="14" height="13" rx="1.5"/><path d="M3 8h14M7 2v4M13 2v4"/>',
    pause: '<path d="M7 4v12M13 4v12"/>',
    agrandir: '<path d="M12 3h5v5M17 3l-5.5 5.5M8 17H3v-5M3 17l5.5-5.5"/>',
    reduire: '<path d="M16 9h-5V4M11 9l6-6M4 11h5v5M9 11l-6 6"/>',
    copier: '<rect x="7" y="7" width="10" height="10" rx="1.5"/><path d="M13 7V4.5A1.5 1.5 0 0 0 11.5 3h-7A1.5 1.5 0 0 0 3 4.5v7A1.5 1.5 0 0 0 4.5 13H7"/>',
    envoyer: '<path d="M10 16V4M5 9l5-5 5 5"/>'
  } as const;
  export type NomIcone = keyof typeof ICONES;
</script>

<script lang="ts">
  let {
    nom,
    taille = 20,
    epaisseur = 1.5,
    titre
  }: { nom: NomIcone; taille?: number; epaisseur?: number; titre?: string } = $props();
</script>

<svg
  width={taille}
  height={taille}
  viewBox="0 0 20 20"
  fill="none"
  stroke="currentColor"
  stroke-width={epaisseur}
  stroke-linecap="round"
  stroke-linejoin="round"
  aria-hidden={titre ? undefined : 'true'}
  role={titre ? 'img' : undefined}
  aria-label={titre}
  class="icone"
>
  {@html ICONES[nom]}
</svg>

<style>
  .icone {
    flex: 0 0 auto;
    display: inline-block;
    vertical-align: middle;
  }
</style>
