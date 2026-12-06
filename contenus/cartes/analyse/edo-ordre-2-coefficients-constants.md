---
notions: [edo-ordre-2-coefficients-constants]
origine: lemme
relecture: a-relire
---

## Solutions réelles de $ay'' + by' + cy = 0$ si $\Delta > 0$ {#delta-positif}
$x \mapsto \lambda e^{r_1x} + \mu e^{r_2x}$, $(\lambda,\mu) \in \mathbb{R}^2$, où $r_1 \neq r_2$ sont les racines réelles de $ar^2 + br + c = 0$.

## Solutions réelles si $\Delta = 0$ {#delta-nul}
$x \mapsto (\lambda x + \mu)e^{rx}$, où $r = -\frac{b}{2a}$ est la racine double. Ne pas oublier le facteur $x$.

## Solutions réelles si $\Delta < 0$ {#delta-negatif}
Racines $\alpha \pm i\beta$ : $x \mapsto e^{\alpha x}\bigl(\lambda\cos(\beta x) + \mu\sin(\beta x)\bigr)$, $(\lambda,\mu) \in \mathbb{R}^2$.

## Combien de conditions initiales pour une solution unique ? {#cauchy}
Deux : $y(x_0) = y_0$ et $y'(x_0) = y_1$. Les solutions de l'équation homogène forment un plan.

## Forme d'une solution particulière pour le second membre $P(x)e^{mx}$ {#second-membre}
$x^kQ(x)e^{mx}$ avec $\deg Q = \deg P$ et $k$ la multiplicité de $m$ comme racine de l'équation caractéristique ($k = 0$ si $m$ n'est pas racine).

## Une solution particulière de $y'' + y = \cos x$ {#resonance}
$x \mapsto \frac x2\sin x$ (résonance : $i$ est racine). Les solutions ne sont pas bornées.

## Idée de la preuve du théorème de résolution {#preuve}
Pour une racine $r$, poser $y = ze^{rx}$ : l'équation devient $az'' + (2ar + b)z' = 0$, du premier ordre en $z'$.

## Lien avec les suites récurrentes linéaires d'ordre 2 {#suites}
$u_{n+2} = pu_{n+1} + qu_n$ a pour équation caractéristique $r^2 = pr + q$ ; racines distinctes : $u_n = \lambda r_1^n + \mu r_2^n$, racine double : $u_n = (\lambda n + \mu)r^n$. Même structure, avec $r^n$ à la place de $e^{rx}$.
