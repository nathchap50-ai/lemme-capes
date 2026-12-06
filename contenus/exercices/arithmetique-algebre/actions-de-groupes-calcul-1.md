---
id: actions-de-groupes-calcul-1
type: calcul
titre: "Les paires de sommets d'un carré"
notions: [actions-de-groupes]
geste: appliquer
difficulte: 2
duree: 15
profils: []
confusions: [orbite-stabilisateur-confondus]
reponse: '6 = 4 + 2'
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $ABCD$ un carré et $D_4$ le groupe des $8$ isométries du plan qui le laissent invariant ($4$ rotations de centre le centre du carré, $4$ symétries axiales). $D_4$ agit sur l'ensemble $E$ des $6$ paires de sommets $\{X, Y\}$.
1. Détermine les orbites de cette action.
2. Pour une paire de chaque orbite, donne le stabilisateur et vérifie la relation orbite-stabilisateur.
3. Écris la formule des classes.

## Indices
1. Une isométrie conserve les distances : un côté est envoyé sur un côté, une diagonale sur une diagonale.
2. Quelles isométries laissent la paire $\{A, C\}$ invariante (éventuellement en échangeant $A$ et $C$) ?
3. Pour $\{A, B\}$, pense à la médiatrice de $[AB]$.

## Étape clé
Le stabilisateur d'une paire contient les isométries qui **échangent** ses deux sommets, pas seulement celles qui les fixent.

## Corrigé
1. Les isométries conservent les longueurs : une paire de sommets voisins (côté) reste un côté, une diagonale reste une diagonale. Les rotations d'angle $\frac{\pi}{2}$ envoient chaque côté sur le suivant et $\{A, C\}$ sur $\{B, D\}$. Il y a donc deux orbites : les $4$ côtés et les $2$ diagonales.

2. **Diagonale $\{A, C\}$.** Stabilisateur : l'identité, la rotation d'angle $\pi$ (qui échange $A$ et $C$), la symétrie d'axe $(AC)$ (qui fixe $A$ et $C$) et la symétrie d'axe $(BD)$ (qui échange $A$ et $C$) : $4$ éléments. $|{\rm orbite}| \times |{\rm stab}| = 2 \times 4 = 8$.

   **Côté $\{A, B\}$.** Stabilisateur : l'identité et la symétrie d'axe la médiatrice de $[AB]$ : $2$ éléments. $4 \times 2 = 8$.

3. Formule des classes : $|E| = 4 + 2 = 6$.
