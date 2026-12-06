---
notions: [formule-taylor-young]
origine: lemme
relecture: a-relire
---

## Énoncer la formule de Taylor-Young à l'ordre $n$ en $a$ {#enonce}
Si $f : I \to \mathbb{R}$ est $n$ fois dérivable en $a \in I$ : $f(x) = \sum_{k=0}^{n} \frac{f^{(k)}(a)}{k!}(x-a)^k + o\bigl((x-a)^n\bigr)$ quand $x \to a$.

## Que donne Taylor-Young à l'ordre $1$ ? {#ordre-un}
$f(x) = f(a) + f'(a)(x-a) + o(x-a)$ : exactement la dérivabilité en $a$, c'est-à-dire l'approximation affine par la tangente.

## Un DL d'ordre $2$ en $0$ entraîne-t-il deux dérivées en $0$ ? {#reciproque}
Non : $x^3\sin\frac1x$ (prolongée par $0$) est un $o(x^2)$, mais $f'(x) = 3x^2\sin\frac1x - x\cos\frac1x$ n'est pas dérivable en $0$.

## Taylor-Young donne-t-il une majoration de l'erreur en $x = 1$ ? {#local}
Non : le reste $o((x-a)^n)$ est une information à la limite $x \to a$. Pour une majoration, il faut le reste intégral ou Taylor-Lagrange.

## Limite de $\frac{f(a+h) + f(a-h) - 2f(a)}{h^2}$ {#derivee-seconde-symetrique}
$f''(a)$, si $f$ est deux fois dérivable en $a$ intérieur à $I$ : on ajoute les formules de Taylor-Young en $a+h$ et $a-h$.

## Position de la courbe par rapport à sa tangente si $f''(a) > 0$ {#position-tangente}
Au-dessus, au voisinage de $a$ : $f(x) - f(a) - f'(a)(x-a) = (x-a)^2\left(\frac{f''(a)}{2} + o(1)\right)$.

## Le schéma de preuve de Taylor-Young {#preuve}
Récurrence sur $n$ : on applique l'hypothèse à $f'$, puis les accroissements finis à $R = f - T_{n+1}f$, qui vérifie $R(a) = 0$ et $R'(x) = o((x-a)^n)$.
