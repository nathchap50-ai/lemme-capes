/**
 * Enregistrer un fichier texte choisi par le candidat : boîte de dialogue du système dans l'app (Tauri),
 * téléchargement dans le navigateur (développement). Rien n'est envoyé.
 */
import { dansTauri } from '$lib/donnees/depot';
import type { FormatExport } from './signalements';

/** Propose un emplacement et y écrit le texte. Renvoie `false` si la personne a annulé. */
export async function enregistrerTexte(nom: string, texte: string, format: FormatExport): Promise<boolean> {
  const md = format === 'markdown';
  if (dansTauri()) {
    const { save } = await import('@tauri-apps/plugin-dialog');
    const chemin = await save({
      defaultPath: nom,
      filters: [{ name: md ? 'Markdown' : 'Texte', extensions: [md ? 'md' : 'txt'] }],
      title: 'Enregistrer mes signalements'
    });
    if (!chemin) return false;
    const { writeTextFile } = await import('@tauri-apps/plugin-fs');
    await writeTextFile(chemin, texte);
    return true;
  }
  const url = URL.createObjectURL(new Blob([texte], { type: md ? 'text/markdown;charset=utf-8' : 'text/plain;charset=utf-8' }));
  const a = document.createElement('a');
  a.href = url;
  a.download = nom;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  return true;
}
