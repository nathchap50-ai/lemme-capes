/**
 * Accès au système (ouvrir un lien, un fichier) : passe par Tauri dans l'app, par le navigateur sinon.
 */
import { dansTauri } from '$lib/donnees/depot';

export async function ouvrirLien(url: string): Promise<void> {
  if (dansTauri()) {
    const { openUrl } = await import('@tauri-apps/plugin-opener');
    await openUrl(url);
  } else {
    window.open(url, '_blank', 'noopener');
  }
}
