<!--
  Joue un élément de séance ou de série : une activité (carte, QCM, exercice) ou la lecture d'une fiche (`notion:<id>`).
  Enregistre la tentative et prévient l'appelant quand le candidat passe à la suite.
-->
<script lang="ts">
  import { app } from '$lib/etat/app.svelte';
  import type { NoteRevision } from '$lib/moteur';
  import Bouton from '$lib/ui/Bouton.svelte';
  import type { BrouillonReponse, ErreurCarnet, Tentative } from '$lib/types';
  import ActiviteExercice from './ActiviteExercice.svelte';
  import ActiviteQcm from './ActiviteQcm.svelte';
  import CarteRevision from './CarteRevision.svelte';
  import { enregistrerIssue, type ContexteActivite, type IssueActivite } from './enregistrer';
  import LectureFiche from './LectureFiche.svelte';
  import { resultatDepuisNote } from './logique';

  let {
    element,
    ctx,
    brouillon,
    onbrouillon,
    ontermine,
    position,
    total,
    libelleSuite = 'Continuer',
    surtitreFiche
  }: {
    /** id d'activité, ou `notion:<id>` pour lire une fiche. */
    element: string;
    ctx: ContexteActivite;
    brouillon?: BrouillonReponse;
    onbrouillon?: (b: BrouillonReponse) => void;
    ontermine: (r: { tentative?: Tentative; erreur?: ErreurCarnet }) => void;
    position?: number;
    total?: number;
    libelleSuite?: string;
    /** Surtitre d'une fiche lue (« Fiche », « Rappel de cours »). */
    surtitreFiche?: string;
  } = $props();

  const debut = Date.now();
  const notion = $derived(element.startsWith('notion:') ? app.base.notions.get(element.slice(7)) : undefined);
  const activite = $derived(element.startsWith('notion:') ? undefined : app.base.activites.get(element));
  let tentative: Tentative | undefined;

  const duree = () => Math.round((Date.now() - debut) / 1000);

  async function enregistrer(issue: IssueActivite): Promise<Tentative> {
    if (tentative) return tentative;
    tentative = await enregistrerIssue(activite!, { ...issue, dureeSecondes: duree() }, ctx);
    return tentative;
  }

  async function noter(note: NoteRevision) {
    if (!activite) return;
    if (!ctx.revoir) await app.reviserElement(activite.id, note);
    const t = await enregistrer({ resultat: resultatDepuisNote(note), autonomie: 'seul', confusions: [], correctionOrigine: activite.origine });
    ontermine({ tentative: t });
  }
</script>

{#if notion}
  <LectureFiche {notion} surtitre={surtitreFiche} onlu={() => ontermine({})} />
{:else if activite?.type === 'flashcard'}
  <CarteRevision carte={activite} onnote={noter} {position} {total} />
{:else if activite?.type === 'qcm'}
  <ActiviteQcm qcm={activite} {brouillon} {onbrouillon} {enregistrer} {libelleSuite} continuer={(t, erreur) => ontermine({ tentative: t, erreur })} />
{:else if activite}
  <ActiviteExercice {activite} {brouillon} {onbrouillon} {enregistrer} {libelleSuite} continuer={(t, erreur) => ontermine({ tentative: t, erreur })} />
{:else}
  <div class="absent">
    <p>Cette activité n'est plus disponible : le contenu a peut-être été renommé.</p>
    <Bouton variante="secondaire" onclick={() => ontermine({})}>Passer à la suite</Bouton>
  </div>
{/if}

<style>
  .absent {
    max-width: 560px;
    margin: 40px auto;
    display: flex;
    flex-direction: column;
    gap: 14px;
    align-items: flex-start;
  }
</style>
