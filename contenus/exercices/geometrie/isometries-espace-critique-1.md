---
id: isometries-espace-critique-1
type: critique
titre: "Une symétrie orthogonale prise pour une réflexion"
notions: [isometries-espace]
geste: verifier-hypotheses
difficulte: 2
duree: 10
profils: []
confusions: [retournement-pris-pour-reflexion]
ligne_fautive: 3
origine: lemme
relecture: a-relire
---

## Énoncé
Dans une base orthonormée directe de l'espace, $A=\mathrm{diag}(1,-1,-1)$. Un élève identifie l'isométrie $f$ de matrice $A$. Trouve la ligne fautive, puis donne la nature exacte de $f$.

## Raisonnement
1. $A^2=I_3$, donc $f$ est une symétrie.
2. $A$ est orthogonale et symétrique, donc $f$ est une symétrie orthogonale.
3. Une symétrie orthogonale est une réflexion.
4. Donc $f$ est une réflexion, et $\det A=-1$.

## Indices
1. Par rapport à quel sous-espace $f$ est-elle une symétrie ?
2. Calcule $\det A$.

## Étape clé
$\ker(A-I_3)=\mathbb{R}e_1$ est une droite, pas un plan.

## Corrigé
Les lignes 1 et 2 sont justes. **La ligne 3 est fausse** : une réflexion est une symétrie orthogonale par rapport à un **plan** ; ici $f$ est la symétrie orthogonale par rapport à la droite $\ker(A-I_3)=\mathbb{R}e_1$, parallèlement au plan $\mathrm{Vect}(e_2,e_3)$. La ligne 4 en hérite, et $\det A=(-1)^2=1$, pas $-1$.

$f$ est le retournement d'axe $\mathbb{R}e_1$ : une rotation d'angle $\pi$, ce que confirme $\cos\theta=\frac{\mathrm{tr}A-1}{2}=-1$.

## Erreurs fréquentes
- Accuser la ligne 2 : une matrice orthogonale symétrique est bien celle d'une symétrie orthogonale.
- Retenir « symétrie orthogonale = réflexion », vrai seulement pour une symétrie par rapport à un hyperplan.
