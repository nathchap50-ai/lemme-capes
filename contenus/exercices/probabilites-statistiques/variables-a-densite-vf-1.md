---
id: variables-a-densite-vf-1
type: vrai-faux
titre: "Dérivabilité de la fonction de répartition"
notions: [variables-a-densite]
geste: verifier-hypotheses
difficulte: 2
duree: 8
profils: []
confusions: []
reponse: faux
origine: lemme
relecture: a-relire
---

## Énoncé
Vrai ou faux : la fonction de répartition d'une variable aléatoire à densité est dérivable sur $\mathbb{R}$.

## Indices
1. Le théorème dit : $F_X$ est dérivable en tout point où la densité est continue.
2. Regarde la loi uniforme sur $[0,1]$ en $0$.

## Étape clé
Calculer les dérivées à gauche et à droite de $F_X$ en un point de discontinuité de la densité.

## Corrigé
**Faux.** Soit $X\sim\mathcal{U}([0,1])$. Sa fonction de répartition est $F_X(x)=0$ si $x<0$, $x$ si $0\leq x\leq 1$, $1$ si $x>1$. En $0$, le taux d'accroissement $\frac{F_X(h)-F_X(0)}{h}$ vaut $0$ pour $h<0$ et $1$ pour $0<h\leq 1$ : $F_X$ n'est pas dérivable en $0$ (ni en $1$). Elle est en revanche continue sur $\mathbb{R}$, comme toute fonction de répartition d'une variable à densité, et dérivable là où la densité est continue.

## Erreurs fréquentes
- Confondre continuité (toujours vraie pour une variable à densité) et dérivabilité.
