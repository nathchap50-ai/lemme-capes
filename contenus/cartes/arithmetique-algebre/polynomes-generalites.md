---
notions: [polynomes-generalites]
origine: lemme
relecture: a-relire
---

## Qu'est-ce qu'un polynôme à coefficients dans $\mathbb{K}$ ? {#definition}
Une suite $(a_k)_{k \in \mathbb{N}}$ d'éléments de $\mathbb{K}$ nulle à partir d'un certain rang, notée $\sum a_k X^k$.

## Degré d'un produit, d'une somme {#degre}
$\deg(PQ) = \deg P + \deg Q$ ; $\deg(P + Q) \leq \max(\deg P, \deg Q)$, avec égalité si $\deg P \neq \deg Q$.

## Pourquoi pose-t-on $\deg 0 = -\infty$ ? {#degre-nul}
Pour que $\deg(PQ) = \deg P + \deg Q$ reste vraie quand $P$ ou $Q$ est nul.

## Quels sont les inversibles de $\mathbb{K}[X]$ ? {#inversibles}
Les constantes non nulles : $PQ = 1$ impose $\deg P + \deg Q = 0$.

## Une famille de polynômes non nuls de degrés distincts est-elle libre ? {#libre}
Oui. Exemple : $(1, X - 1, (X - 1)^2)$ est une base de $\mathbb{K}_2[X]$.

## Polynôme et fonction polynomiale {#fonction}
Sur $\mathbb{R}$ ou $\mathbb{C}$, deux polynômes qui définissent la même fonction sont égaux. Pas sur $\mathbb{Z}/2\mathbb{Z}$ : $X^2 + X$ définit la fonction nulle.
