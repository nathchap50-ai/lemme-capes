<!-- Navigation principale (colonne de gauche du hub). -->
<script lang="ts">
  import { page } from '$app/state';
  import { app } from '$lib/etat/app.svelte';
  import { formatJourMois } from '$lib/outils/dates';
  import Icone, { type NomIcone } from './Icone.svelte';

  const liens: { href: string; libelle: string; icone: NomIcone }[] = [
    { href: '/', libelle: "Aujourd'hui", icone: 'calendrier' },
    { href: '/chemin', libelle: 'Mon chemin', icone: 'chemin' },
    { href: '/entrainement', libelle: 'Entraînement libre', icone: 'entrainement' },
    { href: '/sujets', libelle: 'Sujets du CAPES', icone: 'sujets' },
    { href: '/oral', libelle: "Préparer l'oral", icone: 'oral' },
    { href: '/notions', libelle: 'Cours et notions', icone: 'notions' },
    { href: '/erreurs', libelle: "Carnet d'erreurs", icone: 'erreurs' },
    { href: '/progression', libelle: 'Progression', icone: 'progression' },
    { href: '/concours', libelle: 'Le concours', icone: 'livre' }
  ];

  /** « Mes échanges » reste toujours visible : on peut poser une question avec ou sans assistant connecté. */
  const echanges = true;
  const actif = (href: string) => (href === '/' ? page.url.pathname === '/' : page.url.pathname.startsWith(href));
  const erreursActives = $derived(app.erreurs.filter((e) => e.statut === 'active').length);
  const fournisseurs = { aucun: 'aucun', chatgpt: 'ChatGPT', claude: 'Claude', antigravity: 'Gemini' } as const;
</script>

<nav class="barre" aria-label="Navigation principale">
  <a href="/" class="logo serif">Lemme<span>.</span></a>
  {#each liens as l (l.href)}
    <a href={l.href} class="lien" aria-current={actif(l.href) ? 'page' : undefined}>
      <Icone nom={l.icone} />
      {l.libelle}
      {#if l.href === '/erreurs' && erreursActives > 0}<span class="compteur">{erreursActives}</span>{/if}
    </a>
  {/each}
  {#if echanges}
    <a href="/echanges" class="lien" aria-current={actif('/echanges') ? 'page' : undefined}>
      <Icone nom="assistant" />
      Mes échanges
    </a>
  {/if}
  {#if app.signalements.length}
    <a href="/signalements" class="lien" aria-current={actif('/signalements') ? 'page' : undefined}>
      <Icone nom="drapeau" />
      Mes signalements
    </a>
  {/if}
  <div class="pied">
    {#if app.profil}
      <span><strong>{app.profil.nomCourt}{app.reglages.cafep ? ' · CAFEP' : ''}</strong><br />Écrits le {formatJourMois(app.profil.dateEcrits)}</span>
    {/if}
    <span class="assistant">
      <span class="voyant" class:allume={app.reglages.assistant.fournisseur !== 'aucun'} aria-hidden="true"></span>
      Assistant : {fournisseurs[app.reglages.assistant.fournisseur]}
    </span>
    {#if app.rappelerSauvegarde}
      <a href="/reglages#donnees" class="rappel">Pense à mettre une sauvegarde à l'abri</a>
    {/if}
    <a href="/reglages" class="lien reglages" aria-current={actif('/reglages') ? 'page' : undefined}><Icone nom="reglages" taille={18} />Réglages</a>
  </div>
</nav>

<style>
  .barre {
    width: 248px;
    flex: 0 0 248px;
    background: var(--papier-fonce);
    border-right: 1px solid var(--ligne);
    padding: 28px 18px 18px;
    display: flex;
    flex-direction: column;
    gap: 4px;
    height: 100vh;
    position: sticky;
    top: 0;
    overflow-y: auto;
  }
  .logo {
    font-size: 28px;
    font-weight: 600;
    padding: 0 10px 22px;
    color: var(--encre);
  }
  .logo span {
    color: var(--rouge);
  }
  .lien {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 9px 10px;
    border-radius: var(--rayon-mini);
    border: 1px solid transparent;
    min-height: 42px;
    transition: background var(--duree-courte) var(--courbe);
  }
  .lien:hover {
    background: color-mix(in srgb, var(--papier) 60%, transparent);
    color: var(--encre);
  }
  .lien[aria-current='page'] {
    background: var(--papier);
    border-color: var(--ligne);
    font-weight: 600;
  }
  .compteur {
    margin-left: auto;
    font-size: 13px;
    font-weight: 700;
    color: var(--rouge);
  }
  .pied {
    margin-top: auto;
    padding: 14px 10px 0;
    border-top: 1px solid var(--ligne);
    font-size: 13px;
    color: var(--gris);
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .pied strong {
    color: var(--encre);
  }
  .assistant {
    display: flex;
    align-items: center;
    gap: 6px;
  }
  .voyant {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--crayon);
  }
  .voyant.allume {
    background: var(--vert);
  }
  .rappel {
    display: flex;
    align-items: center;
    min-height: var(--cible-min);
    color: var(--rouge);
    font-size: 13px;
    text-decoration: underline;
    text-underline-offset: 3px;
  }
  .reglages {
    margin: 2px -10px 0;
    font-size: 14px;
    color: var(--encre-douce);
  }
</style>
