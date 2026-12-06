---
id: loi-geometrique-vf-1
type: vrai-faux
titre: "Une formule de loi géométrique mal décalée"
notions: [loi-geometrique]
geste: verifier-hypotheses
difficulte: 1
duree: 6
profils: []
confusions: [geometrique-conventions]
reponse: faux
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $p\in\,]0,1[$. Vrai ou faux : les nombres $P(X=k)=(1-p)^kp$, pour $k\in\mathbb{N}^*$, définissent une loi de probabilité sur $\mathbb{N}^*$.

## Indices
1. Calcule $\sum_{k=1}^{+\infty}(1-p)^kp$.
2. Compare à la somme de $k=0$ à $+\infty$.

## Étape clé
Le premier indice de sommation : la série commence à $k=1$, pas à $k=0$.

## Corrigé
**Faux.** Les nombres sont positifs, mais
$$
\sum_{k=1}^{+\infty}(1-p)^kp=p(1-p)\sum_{j=0}^{+\infty}(1-p)^j=p(1-p)\cdot\frac1p=1-p\neq 1.
$$
Deux corrections cohérentes : $P(X=k)=(1-p)^{k-1}p$ pour $k\in\mathbb{N}^*$ (rang du premier succès), ou $P(Y=k)=(1-p)^kp$ pour $k\in\mathbb{N}$ (nombre d'échecs avant le premier succès).

## Erreurs fréquentes
- Mélanger l'exposant d'une convention et l'ensemble de valeurs de l'autre.
