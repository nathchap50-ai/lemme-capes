---
notions: [somme-directe]
origine: lemme
relecture: a-relire
---

## Que signifie « la somme $F+G$ est directe » ? {#definition}
Tout vecteur de $F+G$ s'écrit de manière **unique** $x+y$ avec $x\in F$ et $y\in G$.

## Critère pour deux sous-espaces {#deux}
$F+G$ est directe si et seulement si $F\cap G=\{0_E\}$.

## Ce critère s'étend-il à trois sous-espaces ? {#trois}
Non : trois droites distinctes de $\mathbb{R}^2$ ont des intersections deux à deux nulles, mais leur somme n'est pas directe. Il faut : $x_1+x_2+x_3=0$ avec $x_i\in F_i$ entraîne $x_1=x_2=x_3=0$.

## Caractérisation des supplémentaires en dimension finie {#supplementaire-dim}
$E=F\oplus G\iff F\cap G=\{0_E\}$ et $\dim F+\dim G=\dim E$.

## Le supplémentaire d'un sous-espace est-il unique ? {#non-unicite}
Non, sauf si $F=\{0_E\}$ ou $F=E$. Et ce n'est jamais le complémentaire ensembliste, qui ne contient pas $0_E$.

## Décomposition de $\mathcal{M}_n(\mathbb{K})$ en matrices symétriques et antisymétriques {#sym-antisym}
$\mathcal{M}_n(\mathbb{K})=\mathcal{S}_n(\mathbb{K})\oplus\mathcal{A}_n(\mathbb{K})$, avec $A=\frac{A+A^{\top}}{2}+\frac{A-A^{\top}}{2}$.
