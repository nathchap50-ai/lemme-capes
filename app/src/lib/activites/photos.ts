/**
 * Photos de copies papier. Dans l'app : choix des images avec la boîte de dialogue du système,
 * copie dans le dossier de données de l'app (`photos/`), lecture pour l'affichage.
 * Dans le navigateur (développement) : `<input type=file>` et URL d'objet, gardées en mémoire.
 * Rien ne quitte l'ordinateur.
 */
import { dansTauri } from '$lib/donnees';
import { identifiant } from '$lib/outils/id';
import type { PhotoCopie } from '$lib/types';

export const EXTENSIONS_IMAGES = ['jpg', 'jpeg', 'png', 'heic', 'webp'];
const PREFIXE_NAVIGATEUR = 'navigateur:';
const DOSSIER = 'photos';

/** URL d'objet des photos choisies dans le navigateur (perdues au rechargement : c'est le mode développement). */
const urlsNavigateur = new Map<string, string>();
const urlsLues = new Map<string, string>();

function extension(nom: string): string {
  const e = nom.split('.').pop()?.toLowerCase() ?? 'jpg';
  return EXTENSIONS_IMAGES.includes(e) ? e : 'jpg';
}

function nouvellePhoto(chemin: string, ordre: number, id = identifiant('p')): PhotoCopie {
  return { id, chemin, ordre, ajouteeLe: new Date().toISOString() };
}

/**
 * Ouvre la boîte de dialogue et copie les images choisies dans le dossier de l'app.
 * Renvoie `null` hors de l'app de bureau : l'appelant passe alors par un `<input type=file>`.
 */
export async function choisirPhotosSysteme(ordreDepart: number): Promise<PhotoCopie[] | null> {
  if (!dansTauri()) return null;
  const { open } = await import('@tauri-apps/plugin-dialog');
  const { BaseDirectory, copyFile, mkdir } = await import('@tauri-apps/plugin-fs');
  const choix = await open({
    multiple: true,
    directory: false,
    title: 'Photos de ta copie',
    filters: [{ name: 'Images', extensions: EXTENSIONS_IMAGES }]
  });
  const chemins = choix === null ? [] : Array.isArray(choix) ? choix : [choix];
  if (!chemins.length) return [];
  await mkdir(DOSSIER, { baseDir: BaseDirectory.AppLocalData, recursive: true });
  const res: PhotoCopie[] = [];
  for (const [k, source] of chemins.entries()) {
    const id = identifiant('p');
    const cible = `${DOSSIER}/${id}.${extension(source)}`;
    await copyFile(source, cible, { toPathBaseDir: BaseDirectory.AppLocalData });
    res.push(nouvellePhoto(cible, ordreDepart + k, id));
  }
  return res;
}

/** Repli navigateur : fichiers d'un `<input type=file>`. */
export function photosDepuisFichiers(fichiers: FileList | File[], ordreDepart: number): PhotoCopie[] {
  return [...fichiers]
    .filter((f) => f.type.startsWith('image/') || EXTENSIONS_IMAGES.includes(extension(f.name)))
    .map((f, k) => {
      const p = nouvellePhoto(`${PREFIXE_NAVIGATEUR}${f.name}`, ordreDepart + k);
      if (typeof URL !== 'undefined' && URL.createObjectURL) urlsNavigateur.set(p.id, URL.createObjectURL(f));
      return p;
    });
}

/** URL affichable d'une photo, ou `undefined` si le fichier n'est plus disponible. */
export async function urlPhoto(p: PhotoCopie): Promise<string | undefined> {
  if (p.chemin.startsWith(PREFIXE_NAVIGATEUR)) return urlsNavigateur.get(p.id);
  const deja = urlsLues.get(p.id);
  if (deja) return deja;
  if (!dansTauri()) return undefined;
  try {
    const { BaseDirectory, readFile } = await import('@tauri-apps/plugin-fs');
    const octets = await readFile(p.chemin, { baseDir: BaseDirectory.AppLocalData });
    const type = p.chemin.endsWith('.png') ? 'image/png' : p.chemin.endsWith('.webp') ? 'image/webp' : 'image/jpeg';
    const url = URL.createObjectURL(new Blob([octets], { type }));
    urlsLues.set(p.id, url);
    return url;
  } catch {
    return undefined;
  }
}

/** Supprime le fichier d'une photo retirée par le candidat. */
export async function supprimerFichierPhoto(p: PhotoCopie): Promise<void> {
  const url = urlsNavigateur.get(p.id) ?? urlsLues.get(p.id);
  if (url) URL.revokeObjectURL?.(url);
  urlsNavigateur.delete(p.id);
  urlsLues.delete(p.id);
  if (!dansTauri() || p.chemin.startsWith(PREFIXE_NAVIGATEUR)) return;
  try {
    const { BaseDirectory, remove } = await import('@tauri-apps/plugin-fs');
    await remove(p.chemin, { baseDir: BaseDirectory.AppLocalData });
  } catch {
    // Fichier déjà absent : rien à faire.
  }
}
