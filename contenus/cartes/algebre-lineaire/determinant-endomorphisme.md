---
notions: [determinant-endomorphisme]
origine: lemme
relecture: a-relire
---

## Critère de base par le déterminant {#famille}
$(x_1,\dots,x_n)$ est une base de $E$ (de dimension $n$) si et seulement si $\det_{\mathcal{B}}(x_1,\dots,x_n)\neq 0$, pour n'importe quelle base $\mathcal{B}$.

## Le déterminant d'une famille dépend-il de la base ? {#famille-base}
Oui : $\det_{\mathcal{B}'}=\det_{\mathcal{B}'}(\mathcal{B})\,\det_{\mathcal{B}}$. Seule sa nullité est indépendante de la base.

## Le déterminant d'un endomorphisme dépend-il de la base ? {#endomorphisme}
Non : deux matrices semblables ont le même déterminant, $\det(P^{-1}AP)=\det A$.

## Que vaut $\det(\lambda\,\mathrm{id}_E)$ si $\dim E=n$ ? {#homothetie}
$\lambda^n$.

## Déterminant d'une composée {#composition}
$\det(g\circ f)=\det g\,\det f$, et $f\in GL(E)\iff\det f\neq 0$.

## Déterminant d'une symétrie {#symetrie}
Pour la symétrie par rapport à $F$ parallèlement à $G$ : $(-1)^{\dim G}$. Pour une projection différente de $\mathrm{id}_E$ : $0$.
