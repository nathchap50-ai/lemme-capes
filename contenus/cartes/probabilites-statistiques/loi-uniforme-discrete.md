---
notions: [loi-uniforme-discrete]
origine: lemme
relecture: a-relire
---

## Définition de la loi uniforme sur un ensemble fini $E$ {#definition}
$X(\Omega)=E$ et $P(X=x)=\frac{1}{\operatorname{card}(E)}$ pour tout $x\in E$.

## Espérance et variance de $\mathcal{U}(\llbracket 1,n\rrbracket)$ {#formules}
$E(X)=\frac{n+1}{2}$ et $V(X)=\frac{n^2-1}{12}$.

## Espérance et variance de $\mathcal{U}(\llbracket a,b\rrbracket)$ {#formules-ab}
$E(X)=\frac{a+b}{2}$ et $V(X)=\frac{(b-a+1)^2-1}{12}$ : il y a $n=b-a+1$ valeurs.

## Valeurs pour un dé équilibré {#de}
$E(X)=\frac72$ et $V(X)=\frac{35}{12}$.

## Quelles transformations conservent l'uniformité ? {#transformations}
L'image par une application injective, par exemple $x\mapsto ax+b$ avec $a\neq 0$. Une somme de variables uniformes indépendantes n'est pas uniforme (somme de deux dés).
