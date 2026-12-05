/** Contenus d'essai pour les tests des activités (jamais chargés par l'app). */
import type { Tentative } from '$lib/types';

const PROV = 'origine: lemme\nrelecture: a-relire';

export const FICHIERS: Record<string, string> = {
  'notions/analyse/extremum-local.md': `---\nid: extremum-local\ntitre: Extremum local\ndomaine: analyse\n${PROV}\n---\n## Énoncé\nSi $f$ est dérivable en $a$ intérieur et admet un extremum local en $a$, alors $f'(a)=0$.`,
  'cartes/analyse/extremum-local.md': `---\n${PROV}\n---\n## Énoncer la condition nécessaire {#cn}\n$f'(a)=0$ si $a$ est intérieur.\n## La réciproque est-elle vraie ? {#reciproque}\nNon : $x\\mapsto x^3$ en $0$.`,
  'confusions/analyse.yaml': `- id: croissante-donc-pas-extremum\n  libelle: Croissante, donc pas d'extremum\n  notions: [extremum-local]`,
  'qcm/analyse/qcm-simple.md': `---\nid: qcm-simple\nnotions: [extremum-local]\nduree: 2\n${PROV}\n---\n## Question\nQue vaut $f'(0)$ pour $f(x)=x^3$ ?\n## Choix\n- [ ] $1$\n  > Non : $f'(x)=3x^2$.\n- [x] $0$\n  > Oui.\n`,
  'qcm/analyse/qcm-multi.md': `---\nid: qcm-multi\nnotions: [extremum-local]\nduree: 3\n${PROV}\n---\n## Question\nQuelles fonctions ont un extremum en $0$ ?\n## Choix\n- [x] $x^2$\n  > Minimum en 0.\n- [ ] $x^3$\n  > Strictement croissante.\n- [x] $-x^2$\n  > Maximum en 0.\n`,
  'exercices/analyse/ex-vf.md': `---\nid: ex-vf\ntype: vrai-faux\ntitre: Dérivée nulle et extremum\nnotions: [extremum-local]\nduree: 10\nreponse: faux\nconfusions: [croissante-donc-pas-extremum]\n${PROV}\n---\n## Énoncé\nSi $f'(a)=0$, alors $f$ admet un extremum local en $a$.\n## Indices\n1. Pense à $x^3$.\n2. Compare $f(x)$ et $f(0)$.\n## Étape clé\nCroissante ne suffit pas : il faut la stricte croissance.\n## Corrigé\nFaux, avec $x\\mapsto x^3$.`,
  'exercices/analyse/ex-critique.md': `---\nid: ex-critique\ntype: critique\ntitre: Une preuve fausse\nnotions: [extremum-local]\nduree: 8\nligne_fautive: 2\n${PROV}\n---\n## Énoncé\nTrouve l'erreur.\n## Raisonnement\n1. $f(x)=x^3$ est dérivable.\n2. $f'(0)=0$ donc $0$ est un extremum.\n3. Fin.\n## Corrigé\nLigne 2 : la réciproque est fausse.`,
  'exercices/analyse/ex-calcul.md': `---\nid: ex-calcul\ntype: calcul\ntitre: Dériver un produit\nnotions: [extremum-local]\nduree: 5\nreponse: "2x\\\\ln x + x"\n${PROV}\n---\n## Énoncé\nDérive $x^2\\ln x$.\n## Corrigé\n$2x\\ln x + x$.`
};

export function tentative(t: Partial<Tentative>): Tentative {
  return {
    id: t.id ?? `t-${Math.random().toString(36).slice(2, 8)}`,
    activiteId: 'ex-vf',
    notions: ['extremum-local'],
    geste: 'verifier-hypotheses',
    jour: '2026-12-07',
    instant: `${t.jour ?? '2026-12-07'}T10:00:00.000Z`,
    contexte: 'seance',
    resultat: 'reussi',
    autonomie: 'seul',
    inedit: true,
    delaiJours: null,
    confusions: [],
    ...t
  };
}
