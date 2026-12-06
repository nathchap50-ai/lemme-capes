---
id: cauchy-schwarz-calcul-1
type: calcul
titre: "Un minimum sous contrainte"
notions: [cauchy-schwarz]
geste: appliquer
difficulte: 2
duree: 12
profils: []
confusions: [cauchy-schwarz-egalite-mal-enoncee]
reponse: '4'
origine: lemme
relecture: a-relire
---

## Énoncé
Déterminer le minimum de $x^2+y^2+z^2$ lorsque les réels $x,y,z$ vérifient $x+2y+2z=6$, et le point où il est atteint.

## Indices
1. Écris $x+2y+2z$ comme un produit scalaire dans $\mathbb{R}^3$ usuel.
2. Le cas d'égalité indique où le minimum est atteint.

## Étape clé
$36=\big\langle(x,y,z),(1,2,2)\big\rangle^2\leq 9(x^2+y^2+z^2)$.

## Corrigé
Pour $(x,y,z)$ vérifiant la contrainte, l'inégalité de Cauchy-Schwarz dans $\mathbb{R}^3$ usuel donne
$$
36=(x+2y+2z)^2\leq(1^2+2^2+2^2)(x^2+y^2+z^2)=9(x^2+y^2+z^2),
$$
donc $x^2+y^2+z^2\geq 4$. Il y a égalité si et seulement si $(x,y,z)$ est colinéaire à $(1,2,2)$ : $(x,y,z)=\lambda(1,2,2)$, et la contrainte donne $9\lambda=6$, $\lambda=\frac23$. Le minimum vaut $4$, atteint uniquement en $\left(\frac23,\frac43,\frac43\right)$.

Interprétation : c'est le carré de la distance de l'origine au plan $x+2y+2z=6$, qui vaut $\frac{6}{3}=2$.

## Erreurs fréquentes
- Montrer seulement l'inégalité $\geq 4$ sans prouver que $4$ est atteint.
- Diviser par $1+2+2=5$ au lieu de $1+4+4=9$.
