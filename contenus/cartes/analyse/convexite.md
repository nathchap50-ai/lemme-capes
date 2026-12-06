---
notions: [convexite]
origine: lemme
relecture: a-relire
---

## Définis « $f$ est convexe sur l'intervalle $I$ » {#definition}
Pour tous $x, y \in I$ et $t \in [0,1]$ : $f(tx + (1-t)y) \leq t f(x) + (1-t) f(y)$. La courbe est sous ses cordes.

## Énonce l'inégalité des pentes {#pentes}
$f$ est convexe sur $I$ si et seulement si, pour $x < y < z$ dans $I$ : $\frac{f(y)-f(x)}{y-x} \leq \frac{f(z)-f(x)}{z-x} \leq \frac{f(z)-f(y)}{z-y}$.

## Caractérisations d'une fonction convexe dérivable sur un intervalle {#derivable}
$f'$ est croissante ; ou : la courbe est au-dessus de chacune de ses tangentes, $f(x) \geq f(a) + f'(a)(x-a)$.

## Caractérisation pour $f$ deux fois dérivable {#derivee-seconde}
$f$ convexe sur l'intervalle $I$ si et seulement si $f'' \geq 0$ sur $I$.

## Une fonction convexe est-elle dérivable ? {#non-derivable}
Pas forcément : $x \mapsto |x|$ est convexe sur $\mathbb{R}$ et n'est pas dérivable en $0$.

## $f''(a) = 0$ : point d'inflexion ? {#inflexion}
Pas forcément : $x^4$ en $0$. Il faut que $f''$ change de signe en $a$.

## Le produit de deux fonctions convexes est-il convexe ? {#produit}
Non : $x \mapsto x$ et $x \mapsto x^2$ sont convexes, mais $x^3$ n'est pas convexe sur $\mathbb{R}$.

## Quand $g \circ f$ est-elle convexe ? {#composee}
Si $f$ est convexe et $g$ convexe **croissante**. Sans la croissance : $g(x) = -x$, $f(x) = x^2$ donne $-x^2$, concave.

## Deux inégalités de tangentes à connaître {#tangentes}
$e^x \geq 1 + x$ pour tout réel $x$ (exp convexe) ; $\ln x \leq x - 1$ pour tout $x > 0$ (ln concave).
