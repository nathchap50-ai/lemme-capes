---
id: loi-de-poisson-vf-1
type: vrai-faux
titre: "Deux valeurs les plus probables"
notions: [loi-de-poisson]
geste: appliquer
difficulte: 2
duree: 8
profils: []
confusions: []
reponse: vrai
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $X\sim\mathcal{P}(3)$. Vrai ou faux : $P(X=2)=P(X=3)$, et ces deux probabilités sont les plus grandes de la loi.

## Indices
1. Calcule le rapport $\frac{P(X=k+1)}{P(X=k)}$.
2. Compare ce rapport à $1$ selon les valeurs de $k$.

## Étape clé
La relation $P(X=k+1)=\frac{\lambda}{k+1}P(X=k)$, qui décrit les variations de $k\mapsto P(X=k)$.

## Corrigé
**Vrai.** Pour $k\in\mathbb{N}$, $\frac{P(X=k+1)}{P(X=k)}=\frac{\lambda}{k+1}=\frac{3}{k+1}$. Ce rapport vaut $3$ et $\frac32$ pour $k=0$ et $k=1$ (la probabilité croît), $1$ pour $k=2$ (donc $P(X=3)=P(X=2)$), et il est strictement inférieur à $1$ pour $k\geq 3$ (la probabilité décroît). Le maximum est donc atteint en $k=2$ et $k=3$, avec
$$
P(X=2)=P(X=3)=e^{-3}\frac{9}{2}\approx 0{,}224.
$$

## Erreurs fréquentes
- Penser que la valeur la plus probable est forcément unique, ou égale à l'espérance : ici l'espérance $3$ est l'une des deux.
