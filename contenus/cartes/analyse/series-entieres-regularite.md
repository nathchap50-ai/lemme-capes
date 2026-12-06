---
notions: [series-entieres-regularite]
origine: lemme
relecture: a-relire
---

## Sur quels ensembles une série entière de rayon $R > 0$ converge-t-elle normalement ? {#normale}
Sur tout segment $[-r, r]$ avec $0 \leq r < R$. Pas forcément sur $]-R, R[$ (exemple : $\sum x^n$).

## Régularité de la somme $S$ d'une série entière de rayon $R > 0$ {#regularite}
$S$ est de classe $C^\infty$ sur $]-R,R[$ et se dérive terme à terme : $S'(x) = \sum_{n \geq 1} n a_n x^{n-1}$, série de même rayon $R$.

## Intégration terme à terme d'une série entière {#integration}
Pour $x \in \,]-R, R[$, $\int_0^x S(t)\,\mathrm{d}t = \sum_{n \geq 0} \frac{a_n}{n+1} x^{n+1}$ (même rayon).

## Expression des coefficients à l'aide de $S$ {#coefficients}
$a_n = \dfrac{S^{(n)}(0)}{n!}$. Conséquence : unicité des coefficients si les sommes coïncident sur un $]-r,r[$, $r > 0$.

## Que vaut $\sum_{n \geq 1} n x^n$ sur $]-1,1[$ ? {#somme-nxn}
$\dfrac{x}{(1-x)^2}$ (dériver $\sum x^n = \frac{1}{1-x}$, puis multiplier par $x$). Par exemple $\sum_{n \geq 1} \frac{n}{2^n} = 2$.

## Que vaut $\sum_{n \geq 1} n^2 x^n$ sur $]-1,1[$ ? {#somme-n2xn}
$\dfrac{x(1+x)}{(1-x)^3}$. Par exemple $\sum_{n \geq 1} \frac{n^2}{2^n} = 6$.

## La somme d'une série entière est-elle dérivable au bord quand la série y converge ? {#bord}
Pas forcément : $\sum \frac{x^n}{n^2}$ converge normalement sur $[-1,1]$, mais sa somme n'est pas dérivable en $1$ ($S'(x) \to +\infty$ quand $x \to 1^-$).

## Si la somme $S$ est paire, que dire des coefficients ? {#parite}
Les coefficients d'indice impair sont nuls (unicité appliquée à $S(-x) = S(x)$).
