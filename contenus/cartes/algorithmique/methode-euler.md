---
notions: [methode-euler]
origine: lemme
relecture: a-relire
---

## Le schéma d'Euler pour $y' = F(t, y)$, $y(t_0) = y_0$ {#schema}
$t_{k+1} = t_k + h$ et $y_{k+1} = y_k + h\,F(t_k, y_k)$, où $h > 0$ est le pas.

## L'idée de la méthode {#idee}
L'approximation affine $y(t + h) \approx y(t) + h\,y'(t)$ : on avance sur la tangente pendant un pas, puis on recommence depuis le point obtenu.

## Euler pour $y' = y$, $y(0) = 1$, pas $h = \frac{1}{n}$ {#exponentielle}
$y_k = (1 + h)^k$ : la valeur approchée de $e$ est $\left(1 + \frac{1}{n}\right)^n$. Pour $n = 10$ : $1{,}1^{10} \approx 2{,}594$.

## Pourquoi $\left(1 + \frac{1}{n}\right)^n \leq e$ ? {#sous-estime}
Parce que $1 + h \leq e^h$ (convexité de l'exponentielle) : $(1 + h)^n \leq e^{nh} = e$ pour $h = \frac{1}{n}$.

## Précision de la méthode {#ordre}
Sous des hypothèses de régularité, l'erreur à l'instant final est majorée par une constante fois $h$ : méthode d'ordre 1. Diviser le pas par 10 divise l'erreur par 10 environ.

## Programmer la méthode : l'ordre des mises à jour {#programme}
Calculer `y = y + h * F(t, y)` **avant** `t = t + h`, pour évaluer $F$ en $(t_k, y_k)$.
