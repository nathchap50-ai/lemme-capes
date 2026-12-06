/**
 * Fichiers de « Mes documents ». Dans l'app : choix avec la boîte de dialogue du système, copie dans
 * le dossier de données de l'app (`documents/`), lecture pour l'affichage, ouverture avec
 * l'application habituelle. Dans le navigateur (développement) : `<input type=file>` et URL d'objet
 * gardées en mémoire. Rien ne quitte l'ordinateur.
 */
import { dansTauri } from '$lib/donnees';
import { identifiant } from '$lib/outils/id';
import type { DocumentPerso } from '$lib/types';

export const EXTENSIONS_DOCUMENTS = ['pdf', 'jpg', 'jpeg', 'png', 'webp', 'heic', 'txt', 'md'];
const PREFIXE_NAVIGATEUR = 'navigateur:';
const DOSSIER = 'documents';

const urlsNavigateur = new Map<string, string>();
const textesNavigateur = new Map<string, string>();
const urlsLues = new Map<string, string>();

export function extensionDe(nom: string): string {
  return nom.split('.').pop()?.toLowerCase() ?? '';
}

export function genreDe(nom: string): DocumentPerso['genre'] | undefined {
  const e = extensionDe(nom);
  if (e === 'pdf') return 'pdf';
  if (['jpg', 'jpeg', 'png', 'webp', 'heic'].includes(e)) return 'image';
  if (['txt', 'md'].includes(e)) return 'texte';
  return undefined;
}

/** Titre proposé à partir du nom du fichier : sans extension, tirets et soulignés remplacés par des espaces. */
export function titreDepuisNom(nom: string): string {
  const base = (nom.split(/[\\/]/).pop() ?? nom).replace(/\.[^.]+$/, '');
  const t = base.replace(/[_-]+/g, ' ').replace(/\s+/g, ' ').trim();
  return t ? t[0].toUpperCase() + t.slice(1) : 'Document';
}

const TYPES_MIME: Record<string, string> = {
  pdf: 'application/pdf',
  png: 'image/png',
  webp: 'image/webp',
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  heic: 'image/heic',
  txt: 'text/plain',
  md: 'text/plain'
};

function nouveau(chemin: string, nom: string, id = identifiant('d')): DocumentPerso {
  return { id, titre: titreDepuisNom(nom), genre: genreDe(nom) ?? 'pdf', chemin, notions: [], ajouteLe: new Date().toISOString() };
}

/**
 * Ouvre la boîte de dialogue et copie les fichiers choisis dans le dossier de l'app.
 * Renvoie `null` hors de l'app de bureau : l'appelant passe alors par un `<input type=file>`.
 */
export async function choisirDocumentsSysteme(): Promise<DocumentPerso[] | null> {
  if (!dansTauri()) return null;
  const { open } = await import('@tauri-apps/plugin-dialog');
  const { BaseDirectory, copyFile, mkdir } = await import('@tauri-apps/plugin-fs');
  const choix = await open({
    multiple: true,
    directory: false,
    title: 'Ajouter des documents',
    filters: [{ name: 'PDF, images, notes', extensions: EXTENSIONS_DOCUMENTS }]
  });
  const chemins = (choix === null ? [] : Array.isArray(choix) ? choix : [choix]).filter((c) => genreDe(c));
  if (!chemins.length) return [];
  await mkdir(DOSSIER, { baseDir: BaseDirectory.AppLocalData, recursive: true });
  const res: DocumentPerso[] = [];
  for (const source of chemins) {
    const id = identifiant('d');
    const cible = `${DOSSIER}/${id}.${extensionDe(source)}`;
    await copyFile(source, cible, { toPathBaseDir: BaseDirectory.AppLocalData });
    res.push(nouveau(cible, source, id));
  }
  return res;
}

/** Repli navigateur : fichiers d'un `<input type=file>` (perdus au rechargement : c'est le mode développement). */
export async function documentsDepuisFichiers(fichiers: FileList | File[]): Promise<DocumentPerso[]> {
  const res: DocumentPerso[] = [];
  for (const f of fichiers) {
    if (!genreDe(f.name)) continue;
    const d = nouveau(`${PREFIXE_NAVIGATEUR}${f.name}`, f.name);
    if (d.genre === 'texte') textesNavigateur.set(d.id, await f.text());
    else if (typeof URL !== 'undefined' && URL.createObjectURL) urlsNavigateur.set(d.id, URL.createObjectURL(f));
    res.push(d);
  }
  return res;
}

/** URL affichable d'un PDF ou d'une image, ou `undefined` si le fichier n'est plus disponible. */
export async function urlDocument(d: DocumentPerso): Promise<string | undefined> {
  if (!d.chemin) return undefined;
  if (d.chemin.startsWith(PREFIXE_NAVIGATEUR)) return urlsNavigateur.get(d.id);
  const deja = urlsLues.get(d.id);
  if (deja) return deja;
  if (!dansTauri()) return undefined;
  try {
    const { BaseDirectory, readFile } = await import('@tauri-apps/plugin-fs');
    const octets = await readFile(d.chemin, { baseDir: BaseDirectory.AppLocalData });
    const url = URL.createObjectURL(new Blob([octets], { type: TYPES_MIME[extensionDe(d.chemin)] ?? 'application/octet-stream' }));
    urlsLues.set(d.id, url);
    return url;
  } catch {
    return undefined;
  }
}

/** Texte d'une note : saisi dans l'app, ou lu depuis le fichier importé. */
export async function texteDocument(d: DocumentPerso): Promise<string | undefined> {
  if (d.texte !== undefined) return d.texte;
  if (!d.chemin) return undefined;
  if (d.chemin.startsWith(PREFIXE_NAVIGATEUR)) return textesNavigateur.get(d.id);
  if (!dansTauri()) return undefined;
  try {
    const { BaseDirectory, readTextFile } = await import('@tauri-apps/plugin-fs');
    return await readTextFile(d.chemin, { baseDir: BaseDirectory.AppLocalData });
  } catch {
    return undefined;
  }
}

/** Ouvre le fichier avec l'application habituelle de l'ordinateur (Aperçu, Acrobat…). */
export async function ouvrirAvecSysteme(d: DocumentPerso): Promise<boolean> {
  if (!d.chemin || !dansTauri() || d.chemin.startsWith(PREFIXE_NAVIGATEUR)) return false;
  try {
    const { appLocalDataDir, join } = await import('@tauri-apps/api/path');
    const { openPath } = await import('@tauri-apps/plugin-opener');
    await openPath(await join(await appLocalDataDir(), d.chemin));
    return true;
  } catch {
    return false;
  }
}

/** Supprime le fichier copié dans le dossier de l'app (les notes saisies n'en ont pas). */
export async function supprimerFichier(d: DocumentPerso): Promise<void> {
  if (!d.chemin) return;
  if (d.chemin.startsWith(PREFIXE_NAVIGATEUR)) {
    const u = urlsNavigateur.get(d.id);
    if (u) URL.revokeObjectURL(u);
    urlsNavigateur.delete(d.id);
    textesNavigateur.delete(d.id);
    return;
  }
  if (!dansTauri()) return;
  try {
    const { BaseDirectory, remove } = await import('@tauri-apps/plugin-fs');
    await remove(d.chemin, { baseDir: BaseDirectory.AppLocalData });
  } catch {
    // Fichier déjà absent : rien à faire.
  }
}

/** Mots trop généraux pour relier un document à une notion. */
const MOTS_GENERAUX = new Set(
  'theoreme theoremes fonction fonctions propriete proprietes definition definitions nombre nombres application applications ensemble ensembles calcul calculs exercice exercices cours notion notions methode methodes resume rappels rappel chapitre partie fiche perso premieres premiers generale generales classique classiques'.split(
    ' '
  )
);

/**
 * Notions proposées pour un document, d'après son titre : une notion dont le titre entier y figure,
 * ou dont un mot distinctif (5 lettres ou plus, hors mots généraux) y figure. Les meilleures d'abord.
 */
export function notionsSuggerees(titre: string, notions: { id: string; titre: string }[], normaliser: (s: string) => string): string[] {
  const t = ` ${normaliser(titre)} `;
  if (t.trim().length < 3) return [];
  const mots = new Set(t.trim().split(/\s+/));
  const scores: { id: string; score: number; longueur: number }[] = [];
  for (const n of notions) {
    const nt = normaliser(n.titre);
    if (nt.length < 4) continue;
    const distinctifs = nt.split(/\s+/).filter((m) => m.length >= 5 && !MOTS_GENERAUX.has(m));
    const communs = distinctifs.filter((m) => mots.has(m)).length;
    const score = (t.includes(` ${nt} `) ? 10 : 0) + communs;
    if (score > 0) scores.push({ id: n.id, score, longueur: nt.length });
  }
  return scores
    .sort((a, b) => b.score - a.score || a.longueur - b.longueur)
    .slice(0, 5)
    .map((x) => x.id);
}
