/**
 * Format du fichier de sauvegarde (Réglages › Mes données) : un JSON lisible, avec un en-tête
 * qui permet de reconnaître un fichier de Lemme avant de remplacer quoi que ce soit.
 */
export type DonneesExportees = Record<string, Record<string, unknown>>;

export interface FichierSauvegarde {
  application: 'lemme';
  version: 1;
  exporteLe: string;
  donnees: DonneesExportees;
}

export function preparerSauvegarde(donnees: DonneesExportees, instant: string): string {
  const f: FichierSauvegarde = { application: 'lemme', version: 1, exporteLe: instant, donnees };
  return JSON.stringify(f, null, 2);
}

const estObjet = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);

/** Lit un fichier de sauvegarde. Lève une `Error` au message destiné au candidat si le fichier ne convient pas. */
export function lireSauvegarde(texte: string): DonneesExportees {
  let brut: unknown;
  try {
    brut = JSON.parse(texte);
  } catch {
    throw new Error("Ce fichier n'est pas une sauvegarde de Lemme : il est illisible.");
  }
  if (!estObjet(brut) || brut.application !== 'lemme' || !estObjet(brut.donnees)) {
    throw new Error("Ce fichier n'est pas une sauvegarde de Lemme.");
  }
  if (typeof brut.version !== 'number' || brut.version > 1) {
    throw new Error('Cette sauvegarde vient d’une version plus récente de Lemme. Mets l’application à jour, puis réessaie.');
  }
  const donnees = brut.donnees;
  for (const [c, m] of Object.entries(donnees)) {
    if (!estObjet(m)) throw new Error(`La sauvegarde est abîmée (partie « ${c} »).`);
  }
  if (!estObjet(donnees.reglages) || !estObjet(donnees.reglages.courant)) {
    throw new Error('La sauvegarde est incomplète : les réglages manquent.');
  }
  return donnees as DonneesExportees;
}
