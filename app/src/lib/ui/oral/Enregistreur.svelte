<!--
  Enregistrement audio facultatif de l'exposé (docs/03 § 3.7), pour se réécouter.
  Tout reste en mémoire sur l'ordinateur : rien n'est envoyé ni conservé après avoir quitté l'écran.
-->
<script lang="ts">
  import { onDestroy } from 'svelte';
  import Bouton from '$lib/ui/Bouton.svelte';

  type Etat = 'inactif' | 'demande' | 'enregistre' | 'pret' | 'refuse';

  const disponible = typeof window !== 'undefined' && typeof MediaRecorder !== 'undefined' && !!navigator.mediaDevices?.getUserMedia;

  let etat = $state<Etat>('inactif');
  let url = $state<string | null>(null);
  let secondes = $state(0);
  let enregistreur: MediaRecorder | null = null;
  let flux: MediaStream | null = null;
  let morceaux: Blob[] = [];
  let minuterie: ReturnType<typeof setInterval> | undefined;

  function liberer() {
    clearInterval(minuterie);
    flux?.getTracks().forEach((t) => t.stop());
    flux = null;
  }

  function effacer() {
    if (url) URL.revokeObjectURL(url);
    url = null;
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
      url = URL.createObjectURL(new Blob(morceaux, { type: enregistreur?.mimeType || 'audio/webm' }));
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
      <span class="discret petit">Facultatif. L'enregistrement reste sur l'ordinateur et s'efface quand tu quittes l'écran.</span>
    {:else if etat === 'enregistre'}
      <span class="voyant" aria-hidden="true"></span>
      <span role="status">Enregistrement en cours · {duree}</span>
      <Bouton variante="secondaire" petit onclick={arreter}>Arrêter</Bouton>
    {:else if etat === 'pret' && url}
      <audio controls src={url}></audio>
      <Bouton variante="lien" onclick={demarrer}>Recommencer</Bouton>
      <Bouton variante="lien" onclick={effacer}>Effacer</Bouton>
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
</style>
