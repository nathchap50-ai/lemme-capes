---
notions: [matrices-equivalentes-semblables]
origine: lemme
relecture: a-relire
---

## Matrices équivalentes {#equivalentes}
$A,B\in\mathcal{M}_{n,p}(\mathbb{K})$ sont équivalentes s'il existe $Q\in GL_n(\mathbb{K})$, $P\in GL_p(\mathbb{K})$ avec $B=QAP$. C'est le cas si et seulement si elles ont le même rang.

## Matrices semblables {#semblables}
$A,B\in\mathcal{M}_n(\mathbb{K})$ sont semblables s'il existe $P\in GL_n(\mathbb{K})$ avec $B=P^{-1}AP$ : elles représentent le même endomorphisme dans deux bases.

## Invariants de similitude {#invariants}
Rang, trace ($\operatorname{tr}(P^{-1}AP)=\operatorname{tr}A$ car $\operatorname{tr}(MN)=\operatorname{tr}(NM)$), et les relations du type $A^2=A$ ou $A^k=0$, puisque $(P^{-1}AP)^k=P^{-1}A^kP$. Plus loin : déterminant, polynôme caractéristique. Ces conditions sont nécessaires, pas suffisantes.

## Deux matrices non semblables malgré les mêmes invariants simples {#contre-exemple}
$I_2$ et $\begin{pmatrix}1&1\\0&1\end{pmatrix}$ : même rang, même trace (et même déterminant), mais pas semblables, car une matrice semblable à $I_2$ est égale à $I_2$.

## Matrices semblables à $\lambda I_n$ {#scalaire}
Seulement $\lambda I_n$ elle-même : $P^{-1}(\lambda I_n)P=\lambda I_n$.
