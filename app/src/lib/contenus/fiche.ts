/**
 * Découpe d'une fiche en « l'essentiel » (définition, énoncé, hypothèses, méthode…) et en compléments
 * repliés (exemples, erreurs classiques, oral, démonstration, pour aller plus loin) : le candidat qui
 * connaît déjà la notion va droit à ce qui se vérifie, et ouvre le reste au besoin.
 */

export interface ComplementFiche {
  titre: string;
  corps: string;
}

export interface FicheDecoupee {
  essentiel: string;
  complements: ComplementFiche[];
}

/** Sections repliées par défaut (début du titre de niveau 2, sans tenir compte de la casse). */
const SECTIONS_REPLIEES = ['exemples', 'erreurs classiques', "à l'oral", 'démonstration', 'idée de preuve', 'pour aller plus loin'];

const estRepliee = (titre: string) => {
  const t = titre.trim().toLowerCase().replace(/’/g, "'");
  return SECTIONS_REPLIEES.some((s) => t.startsWith(s));
};

export function decouperFiche(corps: string): FicheDecoupee {
  const essentiel: string[] = [];
  const complements: ComplementFiche[] = [];
  let courant: { titre: string; lignes: string[] } | null = null;
  let dansCode = false;
  for (const ligne of corps.split('\n')) {
    if (/^\s*(```|~~~)/.test(ligne)) dansCode = !dansCode;
    const titre = !dansCode ? /^##\s+(.+?)\s*$/.exec(ligne) : null;
    if (titre) {
      if (courant) complements.push({ titre: courant.titre, corps: courant.lignes.join('\n').trim() });
      courant = estRepliee(titre[1]) ? { titre: titre[1], lignes: [] } : null;
      if (!courant) essentiel.push(ligne);
      continue;
    }
    (courant ? courant.lignes : essentiel).push(ligne);
  }
  if (courant) complements.push({ titre: courant.titre, corps: courant.lignes.join('\n').trim() });
  // Une fiche sans section essentielle reste lisible telle quelle.
  if (!essentiel.join('').trim()) return { essentiel: corps, complements: [] };
  return { essentiel: essentiel.join('\n').trim(), complements: complements.filter((c) => c.corps) };
}
