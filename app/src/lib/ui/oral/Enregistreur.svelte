<!--
  Enregistrement audio facultatif de l'exposé (docs/03 § 3.7), pour se réécouter.
  Par défaut il reste en mémoire et s'efface en quittant l'écran ; « Garder l'enregistrement » l'écrit dans
  le dossier de l'app (`oral/`) avec une analyse faite sur l'ordinateur. Rien n'est envoyé.
-->
<script lang="ts">
  import { onDestroy } from 'svelte';
  import { app } from '$lib/etat/app.svelte';
  import Bouton from '$lib/ui/Bouton.svelte';
  import { ecrireEnregistrement, peutGarder, resumeAnalyse } from './audio';

  let { titre, sujetId }: { titre: string; sujetId?: string } = $props();

  type Etat = 'inactif' | 'demande' | 'enregistre' | 'pret' | 'refuse';

  const disponible = typeof window !== 'undefined' && typeof MediaRecorder !== 'undefined' && !!navigator.mediaDevices?.getUserMedia;

  let etat = $state<Etat>('inactif');
  let url = $state<string | null>(null);
  let secondes = $state(0);
  let enregistreur: MediaRecorder | null = null;
  let flux: MediaStream | null = null;
  let morceaux: Blob[] = [];
  let son: Blob | null = null;
  let garde = $state<'non' | 'en-cours' | 'fait' | 'erreur'>('non');
  let resume = $state('');
  let minuterie: ReturnType<typeof setInterval> | undefined;

  function liberer() {
    clearInterval(minuterie);
    flux?.getTracks().forEach((t) => t.stop());
    flux = null;
  }

  function effacer() {
    if (url) URL.revokeObjectURL(url);
    url = null;
    son = null;
    garde = 'non';
    secondes = 0;
    etat = 'inactif';
  }

  async function demarrer() {
    effacer();
    etat = 'demande';
    try {
      flux = await navigator.mediaDevices.getUserMedia({ audio: true });
    } catch {
      etat = 'refuse';
      return;
    }
    morceaux = [];
    enregistreur = new MediaRecorder(flux);
    enregistreur.ondataavailable = (e) => {
      if (e.data.size) morceaux.push(e.data);
    };
    enregistreur.onstop = () => {
      liberer();
      son = new Blob(morceaux, { type: enregistreur?.mimeType || 'audio/webm' });
      url = URL.createObjectURL(son);
      etat = 'pret';
    };
    enregistreur.start();
    const debut = Date.now();
    minuterie = setInterval(() => (secondes = Math.floor((Date.now() - debut) / 1000)), 500);
    etat = 'enregistre';
  }

  function arreter() {
    enregistreur?.stop();
  }

  async function garder() {
    if (!son) return;
    garde = 'en-cours';
    try {
      const e = await ecrireEnregistrement(son, { titre, sujetId, secondes });
      await app.ajouterEnregistrement(e);
      resume = resumeAnalyse(e.secondes, e.analyse);
      garde = 'fait';
    } catch {
      garde = 'erreur';
    }
  }

  const duree = $derived(`${Math.floor(secondes / 60)} min ${String(secondes % 60).padStart(2, '0')} s`);

  onDestroy(() => {
    if (enregistreur?.state === 'recording') enregistreur.stop();
    liberer();
    if (url) URL.revokeObjectURL(url);
  });
</script>

{#if disponible}
  <div class="enregistreur">
    {#if etat === 'inactif' || etat === 'demande'}
      <Bouton variante="lien" onclick={demarrer} disabled={etat === 'demande'}>M'enregistrer pour me réécouter</Bouton>
      <span class="discret petit">Facultatif. L'enregistrement reste sur l'ordinateur ; tu pourras choisir de le garder.</span>
    {:else if etat === 'enregistre'}
      <span class="voyant" aria-hidden="true"></span>
      <span role="status">Enregistrement en cours · {duree}</span>
      <Bouton variante="secondaire" petit onclick={arreter}>Arrêter</Bouton>
    {:else if etat === 'pret' && url}
      <audio controls src={url}></audio>
      {#if garde === 'fait'}
        <span class="garde" role="status">Gardé dans « Mes enregistrements », en bas de la page Oral. {resume}.</span>
      {:else}
        {#if peutGarder()}
          <Bouton variante="secondaire" petit onclick={garder} disabled={garde === 'en-cours'}>
            {garde === 'en-cours' ? 'Enregistrement…' : "Garder l'enregistrement"}
          </Bouton>
        {/if}
        <Bouton variante="lien" onclick={demarrer}>Recommencer</Bouton>
        <Bouton variante="lien" onclick={effacer}>Effacer</Bouton>
        {#if garde === 'erreur'}<span class="discret petit" role="status">L'enregistrement n'a pas pu être gardé. Tu peux réessayer.</span>{/if}
      {/if}
    {:else if etat === 'refuse'}
      <span class="discret petit" role="status">
        Le micro n'est pas accessible. Tu peux autoriser Lemme dans les réglages de l'ordinateur, ou t'exposer sans enregistrement.
      </span>
      <Bouton variante="lien" onclick={demarrer}>Réessayer</Bouton>
    {/if}
  </div>
{/if}

<style>
  .enregistreur {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: center;
    gap: 6px 12px;
    border-top: 1px solid var(--ligne-interne);
    padding-top: 12px;
    text-align: center;
  }
  .voyant {
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: var(--rouge);
  }
  audio {
    max-width: 100%;
  }
  .garde {
    flex-basis: 100%;
    font-size: 14px;
    color: var(--encre-douce);
  }
</style>
