/**
 * Signalements (bouton « Signaler ») : un exercice, un QCM, une carte ou une fiche qui pose problème.
 * Fonctions pures : création, description du contenu signalé, export en fichier texte ou Markdown.
 * Rien n'est envoyé : la candidate exporte la liste et l'envoie elle-même si elle le souhaite.
 */
import { LIBELLES_ACTIVITES, type BaseContenus, type MotifSignalement, type Signalement } from '$lib/types';

export const MOTIFS: { valeur: MotifSignalement; libelle: string }[] = [
  { valeur: 'hors-cours', libelle: 'Pas en lien avec le cours' },
  { valeur: 'erreur', libelle: "Erreur dans l'énoncé ou le corrigé" },
  { valeur: 'trop-facile', libelle: 'Trop facile' },
  { valeur: 'trop-difficile', libelle: 'Trop difficile' },
  { valeur: 'autre', libelle: 'Autre' }
];

export const LIBELLES_MOTIFS = Object.fromEntries(MOTIFS.map((m) => [m.valeur, m.libelle])) as Record<MotifSignalement, string>;

/** Longueur maximale d'un commentaire. */
export const COMMENTAIRE_MAX = 2000;

export type ObjetSignale = Signalement['objet'];

/** Ce qu'on sait d'un contenu signalé : sa nature, son titre, son fichier dans `contenus/`. */
export interface DescriptionContenu {
  nature: string;
  titre: string;
  fichier?: string;
}

const court = (t: string, n = 90) => {
  const s = t.replace(/\s+/g, ' ').trim();
  return s.length > n ? `${s.slice(0, n - 1).trimEnd()}…` : s;
};

export function decrireContenu(base: BaseContenus, objet: ObjetSignale): DescriptionContenu | undefined {
  if (objet.type === 'notion') {
    const n = base.notions.get(objet.id);
    return n ? { nature: 'Fiche de cours', titre: n.titre, fichier: n.chemin } : undefined;
  }
  const a = base.activites.get(objet.id);
  if (!a) return undefined;
  const titre = a.type === 'flashcard' ? court(a.recto) : a.type === 'qcm' ? court(a.question) : a.titre;
  const nature = a.type === 'flashcard' ? 'Carte de révision' : a.type === 'qcm' ? 'QCM' : `Exercice · ${LIBELLES_ACTIVITES[a.type]}`;
  return { nature, titre, fichier: a.chemin };
}

export function nouveauSignalement(
  id: string,
  objet: ObjetSignale,
  titre: string,
  motif: MotifSignalement,
  commentaire: string,
  instant: string
): Signalement {
  return { id, objet: { type: objet.type, id: objet.id }, titre, motif, commentaire: commentaire.trim().slice(0, COMMENTAIRE_MAX), creeLe: instant };
}

/** Signalements déjà faits sur un contenu (le plus récent d'abord). */
export function signalementsSur(tous: readonly Signalement[], objet: ObjetSignale): Signalement[] {
  return tous.filter((s) => s.objet.type === objet.type && s.objet.id === objet.id).sort((a, b) => b.creeLe.localeCompare(a.creeLe));
}

const dateLisible = (iso: string) => {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  const p = (n: number) => String(n).padStart(2, '0');
  return `${p(d.getDate())}/${p(d.getMonth() + 1)}/${d.getFullYear()} ${p(d.getHours())}:${p(d.getMinutes())}`;
};

export type FormatExport = 'markdown' | 'texte';

/**
 * Le fichier à envoyer à l'auteur de Lemme : un signalement par bloc, du plus ancien au plus récent,
 * avec le fichier source du contenu pour le retrouver dans le dépôt.
 */
export function exporterSignalements(tous: readonly Signalement[], base: BaseContenus, format: FormatExport, instant: string): string {
  const liste = [...tous].sort((a, b) => a.creeLe.localeCompare(b.creeLe));
  const md = format === 'markdown';
  const lignes: string[] = [];
  lignes.push(md ? '# Signalements de contenus · Lemme' : 'SIGNALEMENTS DE CONTENUS · LEMME');
  lignes.push('');
  lignes.push(`Exporté le ${dateLisible(instant)} · ${liste.length} signalement${liste.length > 1 ? 's' : ''}.`);
  if (!liste.length) {
    lignes.push('', 'Aucun signalement.');
    return lignes.join('\n') + '\n';
  }
  liste.forEach((s, i) => {
    const d = decrireContenu(base, s.objet);
    const titre = d?.titre ?? s.titre;
    lignes.push('');
    if (md) {
      lignes.push(`## ${i + 1}. ${titre}`, '');
      lignes.push(`- **Motif** : ${LIBELLES_MOTIFS[s.motif]}`);
      lignes.push(`- **Contenu** : ${d?.nature ?? (s.objet.type === 'notion' ? 'Fiche de cours' : 'Activité')} · \`${s.objet.id}\``);
      if (d?.fichier) lignes.push(`- **Fichier** : \`${d.fichier}\``);
      if (!d) lignes.push("- **Remarque** : ce contenu n'existe plus dans cette version de Lemme.");
      lignes.push(`- **Date** : ${dateLisible(s.creeLe)}`);
      if (s.commentaire) lignes.push('', ...s.commentaire.split('\n').map((l) => `> ${l}`));
    } else {
      lignes.push(`${i + 1}. ${titre}`);
      lignes.push(`   Motif : ${LIBELLES_MOTIFS[s.motif]}`);
      lignes.push(`   Contenu : ${d?.nature ?? (s.objet.type === 'notion' ? 'Fiche de cours' : 'Activité')} (${s.objet.id})`);
      if (d?.fichier) lignes.push(`   Fichier : ${d.fichier}`);
      if (!d) lignes.push("   Remarque : ce contenu n'existe plus dans cette version de Lemme.");
      lignes.push(`   Date : ${dateLisible(s.creeLe)}`);
      if (s.commentaire) lignes.push(`   Commentaire : ${s.commentaire.split('\n').join('\n   ')}`);
    }
  });
  return lignes.join('\n') + '\n';
}

/** Nom du fichier exporté : `signalements-lemme-2026-12-07.md`. */
export function nomFichierExport(format: FormatExport, jour: string): string {
  return `signalements-lemme-${jour}.${format === 'markdown' ? 'md' : 'txt'}`;
}
