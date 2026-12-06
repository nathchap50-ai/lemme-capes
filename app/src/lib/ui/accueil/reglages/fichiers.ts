/**
 * Enregistrer et ouvrir un fichier de sauvegarde : boîtes de dialogue du système dans l'app (Tauri),
 * téléchargement et sélection de fichier dans le navigateur (développement).
 */
import { dansTauri } from '$lib/donnees/depot';

const FILTRES = [{ name: 'Sauvegarde Lemme', extensions: ['json'] }];

/** Propose un emplacement et y écrit le texte. Renvoie `false` si la personne a annulé. */
export async function enregistrerFichier(nom: string, texte: string): Promise<boolean> {
  if (dansTauri()) {
    const { save } = await import('@tauri-apps/plugin-dialog');
    const chemin = await save({ defaultPath: nom, filters: FILTRES, title: 'Enregistrer une sauvegarde' });
    if (!chemin) return false;
    const { writeTextFile } = await import('@tauri-apps/plugin-fs');
    await writeTextFile(chemin, texte);
    return true;
  }
  const url = URL.createObjectURL(new Blob([texte], { type: 'application/json' }));
  const a = document.createElement('a');
  a.href = url;
  a.download = nom;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  return true;
}

/** Fait choisir un fichier et renvoie son texte, ou `null` si la personne a annulé. */
export async function ouvrirFichier(): Promise<string | null> {
  if (dansTauri()) {
    const { open } = await import('@tauri-apps/plugin-dialog');
    const chemin = await open({ multiple: false, directory: false, filters: FILTRES, title: 'Ouvrir une sauvegarde' });
    if (!chemin) return null;
    const { readTextFile } = await import('@tauri-apps/plugin-fs');
    return readTextFile(chemin);
  }
  return new Promise((resolve) => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'application/json,.json';
    input.onchange = async () => resolve(input.files?.[0] ? await input.files[0].text() : null);
    input.oncancel = () => resolve(null);
    input.click();
  });
}
