/**
 * Enregistrements de l'oral gardés à la demande : écriture dans le dossier de l'app (`oral/`), relecture,
 * suppression, et une analyse simple faite sur l'ordinateur (temps de parole, blancs). Rien n'est envoyé.
 */
import { dansTauri } from '$lib/donnees';
import { identifiant } from '$lib/outils/id';
import type { AnalyseParole, EnregistrementOral } from '$lib/types';

const DOSSIER = 'oral';
/** Fenêtre de mesure du volume, en secondes. */
export const PAS_MESURE = 0.1;
/** Un silence plus long que ceci, au milieu de l'exposé, compte comme un blanc. */
export const BLANC_MIN = 4;

/**
 * Temps de parole et blancs d'après le volume mesuré toutes les `pas` secondes.
 * Le seuil s'adapte au niveau de la voix (micro proche ou lointain) ; les silences du début et de la fin
 * ne sont pas des blancs.
 */
export function analyserParole(niveaux: readonly number[], pas = PAS_MESURE, blancMin = BLANC_MIN): AnalyseParole {
  if (!niveaux.length) return { parole: 0, blancs: [] };
  const tries = [...niveaux].sort((a, b) => a - b);
  const haut = tries[Math.floor(0.9 * (tries.length - 1))];
  const seuil = Math.max(0.005, 0.15 * haut);
  const voix = niveaux.map((n) => n >= seuil);
  const premier = voix.indexOf(true);
  const dernier = voix.lastIndexOf(true);
  if (premier < 0) return { parole: 0, blancs: [] };
  const blancs: AnalyseParole['blancs'] = [];
  let debutSilence = -1;
  for (let i = premier; i <= dernier + 1; i++) {
    const parle = i > dernier || voix[i];
    if (!parle && debutSilence < 0) debutSilence = i;
    if (parle && debutSilence >= 0) {
      const duree = (i - debutSilence) * pas;
      if (duree >= blancMin) blancs.push({ debut: arrondi(debutSilence * pas), duree: arrondi(duree) });
      debutSilence = -1;
    }
  }
  return { parole: arrondi(voix.filter(Boolean).length * pas), blancs };
}

const arrondi = (x: number) => Math.round(x * 10) / 10;

/** « 2 min 05 » ; « 45 s » sous une minute. */
export function formatInstant(secondes: number): string {
  const s = Math.round(secondes);
  if (s < 60) return `${s} s`;
  return `${Math.floor(s / 60)} min ${String(s % 60).padStart(2, '0')}`;
}

/** Résumé lisible de l'analyse : total, parole, blancs. */
export function resumeAnalyse(secondes: number, a: AnalyseParole | undefined): string {
  const total = formatInstant(secondes);
  if (!a) return total;
  const parties = [`${total} au total, dont ${formatInstant(a.parole)} de parole`];
  if (!a.blancs.length) parties.push(`aucun blanc de plus de ${BLANC_MIN} s`);
  else {
    const n = a.blancs.length;
    parties.push(`${n} blanc${n > 1 ? 's' : ''} de plus de ${BLANC_MIN} s (${a.blancs.map((b) => `à ${formatInstant(b.debut)}`).join(', ')})`);
  }
  return parties.join(' · ');
}

/** Volume (moyenne quadratique) par fenêtre de `PAS_MESURE` secondes ; `null` si le son n'est pas lisible ici. */
export async function mesurerNiveaux(son: Blob): Promise<number[] | null> {
  try {
    const Contexte = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Contexte) return null;
    const ctx = new Contexte();
    const tampon = await ctx.decodeAudioData(await son.arrayBuffer());
    void ctx.close();
    const donnees = tampon.getChannelData(0);
    const taille = Math.max(1, Math.round(tampon.sampleRate * PAS_MESURE));
    const niveaux: number[] = [];
    for (let i = 0; i < donnees.length; i += taille) {
      let somme = 0;
      const fin = Math.min(donnees.length, i + taille);
      for (let k = i; k < fin; k++) somme += donnees[k] * donnees[k];
      niveaux.push(Math.sqrt(somme / (fin - i)));
    }
    return niveaux;
  } catch {
    return null;
  }
}

function extension(type: string): string {
  if (type.includes('mp4') || type.includes('aac')) return 'm4a';
  if (type.includes('ogg')) return 'ogg';
  return 'webm';
}

/** Les enregistrements ne se gardent que dans l'app de bureau (le navigateur de développement n'a pas de dossier). */
export const peutGarder = () => dansTauri();

/** Écrit le son dans le dossier de l'app et renvoie la fiche à enregistrer (analyse comprise si possible). */
export async function ecrireEnregistrement(son: Blob, infos: { titre: string; sujetId?: string; secondes: number }): Promise<EnregistrementOral> {
  const { BaseDirectory, mkdir, writeFile } = await import('@tauri-apps/plugin-fs');
  const id = identifiant('o');
  const type = son.type || 'audio/webm';
  const chemin = `${DOSSIER}/${id}.${extension(type)}`;
  await mkdir(DOSSIER, { baseDir: BaseDirectory.AppLocalData, recursive: true });
  await writeFile(chemin, new Uint8Array(await son.arrayBuffer()), { baseDir: BaseDirectory.AppLocalData });
  const niveaux = await mesurerNiveaux(son);
  return { id, chemin, type, ...infos, creeLe: new Date().toISOString(), analyse: niveaux ? analyserParole(niveaux) : undefined };
}

/** URL lisible par un lecteur `<audio>` ; `undefined` si le fichier a disparu. */
export async function urlEnregistrement(e: EnregistrementOral): Promise<string | undefined> {
  try {
    const { BaseDirectory, readFile } = await import('@tauri-apps/plugin-fs');
    const octets = await readFile(e.chemin, { baseDir: BaseDirectory.AppLocalData });
    return URL.createObjectURL(new Blob([octets], { type: e.type }));
  } catch {
    return undefined;
  }
}

export async function effacerFichier(e: EnregistrementOral): Promise<void> {
  try {
    const { BaseDirectory, remove } = await import('@tauri-apps/plugin-fs');
    await remove(e.chemin, { baseDir: BaseDirectory.AppLocalData });
  } catch {
    /* fichier déjà absent : la fiche est retirée quand même */
  }
}
