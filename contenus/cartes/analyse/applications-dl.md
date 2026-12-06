---
notions: [applications-dl]
origine: lemme
relecture: a-relire
---

## Comment lire la position de la courbe par rapport à la tangente sur un DL ? {#position}
Si $f(x) = c_0 + c_1(x-a) + c_p(x-a)^p + o((x-a)^p)$ avec $p \geq 2$, $c_p \neq 0$ : la différence avec la tangente a le signe de $c_p(x-a)^p$ près de $a$.

## Quand a-t-on un point d'inflexion d'après le DL ? {#inflexion}
Quand le premier terme non nul après la partie affine est de degré $p$ impair : la courbe traverse sa tangente.

## DL et extremum en un point intérieur {#extremum}
Si $f(x) = f(a) + c_p(x-a)^p + o((x-a)^p)$, $c_p \neq 0$ : extremum local strict si $p$ pair (minimum si $c_p > 0$), pas d'extremum si $p$ impair.

## Comment obtenir une asymptote oblique en $+\infty$ ? {#asymptote}
Écrire $f(x) = \alpha x + \beta + \frac{\gamma}{x^k} + o\left(\frac1{x^k}\right)$, $\gamma \neq 0$ (DL en $t = \frac1x$) : asymptote $y = \alpha x + \beta$, courbe au-dessus si $\gamma > 0$.

## $f(x) \sim x$ en $+\infty$ : y a-t-il une asymptote $y = x$ ? {#equivalent-asymptote}
Pas forcément : $x + \sqrt x \sim x$, et $f(x) - x = \sqrt x \to +\infty$. Il faut $f(x) - x \to $ une limite finie.

## Que vaut $x \cdot o(1)$ en $+\infty$ ? {#x-fois-o1}
Un $o(x)$, pas un $o(1)$. Le confondre fait perdre le terme constant d'une asymptote.

## À quel ordre développer pour $\lim_{x \to 0}\frac{f(x)}{x^3}$ ? {#ordre}
Au moins à l'ordre $3$ : un DL d'ordre $2$ laisse un $\frac{o(x^2)}{x^3}$ indéterminé.

## Asymptote de $\sqrt{x^2 + x + 1}$ en $+\infty$ {#exemple-asymptote}
$y = x + \frac12$, courbe au-dessus : $\sqrt{x^2+x+1} = x + \frac12 + \frac{3}{8x} + o\left(\frac1x\right)$.
