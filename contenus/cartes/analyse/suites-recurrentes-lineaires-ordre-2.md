---
notions: [suites-recurrentes-lineaires-ordre-2]
origine: lemme
relecture: a-relire
---

## Équation caractéristique de $u_{n+2} = a u_{n+1} + b u_n$ {#equation}
$r^2 - ar - b = 0$, de discriminant $\Delta = a^2 + 4b$.

## Dimension de l'espace des solutions, et pourquoi {#dimension}
$2$ : l'application $u \mapsto (u_0, u_1)$ est un isomorphisme linéaire de $E_{a,b}$ sur $\mathbb{K}^2$.

## Forme générale avec deux racines distinctes $r_1, r_2$ {#racines-distinctes}
$u_n = \lambda r_1^n + \mu r_2^n$.

## Forme générale avec une racine double $r$ {#racine-double}
$u_n = (\lambda + \mu n) r^n$, avec $r = \frac{a}{2}$.

## Forme réelle quand $\Delta < 0$, racines $\rho e^{\pm i\theta}$ {#delta-negatif}
$u_n = \rho^n\big(\lambda\cos(n\theta) + \mu\sin(n\theta)\big)$, avec $\lambda, \mu$ réels.

## Formule de Binet {#binet}
$F_n = \frac{\varphi^n - \varphi'^n}{\sqrt{5}}$ avec $\varphi = \frac{1+\sqrt{5}}{2}$, $\varphi' = \frac{1-\sqrt{5}}{2}$, pour $F_0 = 0$, $F_1 = 1$.

## Pourquoi $(n r^n)$ est solution quand $r$ est racine double ? {#preuve-double}
$(n+2)r^{n+2} - a(n+1)r^{n+1} - bnr^n = r^n\big[n(r^2 - ar - b) + r(2r - a)\big] = 0$, car $r^2 - ar - b = 0$ et $2r = a$.

## Écriture matricielle {#matrice}
$\begin{pmatrix} u_{n+1} \\ u_{n+2} \end{pmatrix} = \begin{pmatrix} 0 & 1 \\ b & a \end{pmatrix}\begin{pmatrix} u_n \\ u_{n+1} \end{pmatrix}$ ; le polynôme caractéristique de la matrice est $X^2 - aX - b$.
