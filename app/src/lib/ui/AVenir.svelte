<!-- Écran pas encore construit : dit simplement ce qui arrive, sans faux contenu. -->
<script lang="ts">
  import Panneau from './Panneau.svelte';

  let { texte }: { texte: string } = $props();
</script>

<Panneau>
  <p class="discret">{texte}</p>
</Panneau>
