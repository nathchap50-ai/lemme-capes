---
id: isometries-espace-vf-1
type: vrai-faux
titre: "Une isométrie indirecte a-t-elle un vecteur fixe ?"
notions: [isometries-espace]
geste: verifier-hypotheses
difficulte: 1
duree: 5
profils: []
confusions: []
reponse: faux
origine: lemme
relecture: a-relire
---

## Énoncé
Vrai ou faux : toute isométrie vectorielle indirecte d'un espace euclidien de dimension $3$ laisse fixe au moins un vecteur non nul.

## Indices
1. Pense à $-\mathrm{id}_E$.
2. Quel est son déterminant en dimension $3$ ?

## Étape clé
$\det(-I_3)=(-1)^3=-1$.

## Corrigé
**Faux.** $-\mathrm{id}_E$ est une isométrie de déterminant $(-1)^3=-1$, donc indirecte, et $-x=x$ entraîne $x=0$ : aucun vecteur non nul n'est fixe.

Les isométries indirectes de l'espace sont les réflexions (qui fixent un plan) et les anti-rotations, composées d'une rotation d'angle $\theta\not\equiv 0$ et de la réflexion de plan orthogonal à l'axe, qui ne fixent que $0$ ; $-\mathrm{id}_E$ est l'anti-rotation d'angle $\pi$. En revanche, toute rotation de l'espace fixe un vecteur non nul.

## Erreurs fréquentes
- Confondre avec le résultat sur les rotations : en dimension $3$, $1$ est toujours valeur propre d'une isométrie **directe**.
- Croire que toute isométrie indirecte est une réflexion.
