/** Textes de présentation des deux voies (maquette CheminConcours, docs/02). */
export type VoieChoisie = 'bac3' | 'bac5' | 'indecis';

export const VOIES: Record<VoieChoisie, { titre: string; precision?: string; description: string }> = {
  bac3: {
    titre: 'CAPES externe — fin de licence',
    precision: 'bac+3',
    description: "Ouvert dès la L3. Deux écrits de 4 h, puis un oral sur un exercice et la notion qu'il met en jeu, et un entretien."
  },
  bac5: {
    titre: 'CAPES externe — master',
    precision: 'bac+5 · dernière session en 2027',
    description: "Pour les étudiants de M2 et les titulaires d'un master. Deux écrits de 5 h, dont un sur dossier, puis une leçon et un entretien avec mises en situation."
  },
  indecis: {
    titre: "Je n'ai pas encore décidé",
    description: 'On commence par le socle commun aux deux. Tu choisiras plus tard : rien de ce que tu as travaillé ne sera perdu.'
  }
};

export const DIFFERENCES: Record<VoieChoisie, { intro: string; ecrits: string; oral1: string; oral2: string }> = {
  bac3: {
    intro: 'Voie fin de licence (bac+3).',
    ecrits: '2 × 4 h : problèmes de niveau licence, puis une épreuve sur documents à analyser et compléter.',
    oral1: 'Exercice au choix, présentation de la notion (lycée, maths expertes). 20 min d’exposé, 40 min d’échange.',
    oral2: 'Entretien de 35 min : motivation, métier, valeurs de la République.'
  },
  bac5: {
    intro: 'Voie master (bac+5).',
    ecrits: '2 × 5 h : un problème disciplinaire, puis un dossier (productions d’élèves, conception de séquence).',
    oral1: 'Leçon : plan détaillé, développement choisi par le jury, entretien.',
    oral2: 'Entretien de 35 min : parcours, puis deux mises en situation professionnelle.'
  },
  indecis: {
    intro: 'Les deux voies partagent l’essentiel.',
    ecrits: 'Les deux exigent rédaction et démonstration ; la voie master ajoute l’analyse de productions d’élèves.',
    oral1: 'Exercice et notion (bac+3) ou leçon (bac+5).',
    oral2: 'Entretien sur le métier dans les deux cas.'
  }
};

/** Libellé d'une durée : « 45 min », « 1 h », « 1 h 30 ». */
export function libelleDuree(m: number): string {
  if (m < 60) return `${m} min`;
  const h = Math.floor(m / 60);
  const r = m % 60;
  return r ? `${h} h ${String(r).padStart(2, '0')}` : `${h} h`;
}
