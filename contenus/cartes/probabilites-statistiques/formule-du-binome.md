---
notions: [formule-du-binome]
origine: lemme
relecture: a-relire
---

## Énonce la formule du binôme de Newton avec ses hypothèses {#enonce}
Dans un anneau, si $ab=ba$ et $n\in\mathbb{N}$ : $(a+b)^n=\displaystyle\sum_{k=0}^{n}\binom{n}{k}a^kb^{n-k}$. L'hypothèse de commutation est indispensable (matrices).

## Que valent $\sum_{k=0}^{n}\binom{n}{k}$ et $\sum_{k=0}^{n}(-1)^k\binom{n}{k}$ ? {#sommes}
$2^n$ (prendre $a=b=1$) et, pour $n\geq 1$, $0$ (prendre $a=-1$, $b=1$). Pour $n=0$, la seconde somme vaut $1$.

## Coefficient de $x^k$ dans $(1+x)^n$ {#coefficient}
$\binom{n}{k}$ pour $0\leq k\leq n$. Dans $(\alpha x+\beta)^n$, c'est $\binom{n}{k}\alpha^k\beta^{n-k}$ : ne pas oublier les puissances de $\alpha$ et $\beta$.

## Que devient $(A+B)^2$ pour deux matrices carrées quelconques ? {#non-commutation}
$(A+B)^2=A^2+AB+BA+B^2$. Ce n'est $A^2+2AB+B^2$ que si $AB=BA$. Contre-exemple : $A=\begin{pmatrix}0&1\\0&0\end{pmatrix}$, $B=\begin{pmatrix}0&0\\1&0\end{pmatrix}$.

## Lien entre la formule du binôme et la loi binomiale {#loi-binomiale}
$\sum_{k=0}^{n}\binom{n}{k}p^k(1-p)^{n-k}=(p+1-p)^n=1$ : les probabilités de la loi $\mathcal{B}(n,p)$ ont bien pour somme $1$.
