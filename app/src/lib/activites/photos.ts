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
/** Plus grand côté d'une photo gardée : assez pour lire une copie manuscrite, sans les 12 Mpx d'un téléphone. */
export const COTE_MAX = 2000;
const QUALITE_JPEG = 0.85;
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
  const { readFile, writeFile } = await import('@tauri-apps/plugin-fs');
  await mkdir(DOSSIER, { baseDir: BaseDirectory.AppLocalData, recursive: true });
  const res: PhotoCopie[] = [];
  for (const [k, source] of chemins.entries()) {
    const id = identifiant('p');
    // Réduite en JPEG si l'image est grande ; sinon (ou si le format n'est pas lisible ici, HEIC sous Windows) copiée telle quelle.
    const reduite = await readFile(source).then(reduireImage).catch(() => null);
    const cible = `${DOSSIER}/${id}.${reduite ? 'jpg' : extension(source)}`;
    if (reduite) await writeFile(cible, reduite, { baseDir: BaseDirectory.AppLocalData });
    else await copyFile(source, cible, { toPathBaseDir: BaseDirectory.AppLocalData });
    res.push(nouvellePhoto(cible, ordreDepart + k, id));
  }
  return res;
}

/** Dimensions après réduction (le plus grand côté ramené à `max`), ou `null` si l'image est déjà assez petite. */
export function dimensionsReduites(largeur: number, hauteur: number, max = COTE_MAX): { largeur: number; hauteur: number } | null {
  const cote = Math.max(largeur, hauteur);
  if (cote <= max || cote === 0) return null;
  const r = max / cote;
  return { largeur: Math.round(largeur * r), hauteur: Math.round(hauteur * r) };
}

/**
 * Réduit une image trop grande en JPEG (orientation de l'appareil respectée).
 * Renvoie `null` si l'image est déjà petite, illisible par le moteur web, ou si la réduction ne fait rien gagner.
 */
async function reduireImage(octets: Uint8Array<ArrayBuffer>): Promise<Uint8Array | null> {
  const image = await createImageBitmap(new Blob([octets]), { imageOrientation: 'from-image' });
  const d = dimensionsReduites(image.width, image.height);
  if (!d) {
    image.close();
    return null;
  }
  const toile = document.createElement('canvas');
  toile.width = d.largeur;
  toile.height = d.hauteur;
  const ctx = toile.getContext('2d');
  if (!ctx) return null;
  // Fond blanc (une PNG transparente deviendrait noire en JPEG) : traitement d'image, pas une couleur d'interface.
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, d.largeur, d.hauteur);
  ctx.drawImage(image, 0, 0, d.largeur, d.hauteur);
  image.close();
  const blob = await new Promise<Blob | null>((r) => toile.toBlob(r, 'image/jpeg', QUALITE_JPEG));
  if (!blob || blob.size >= octets.byteLength) return null;
  return new Uint8Array(await blob.arrayBuffer());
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
