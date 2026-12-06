---
notions: [taylor-reste-integral]
origine: lemme
relecture: a-relire
---

## Énoncer la formule de Taylor avec reste intégral à l'ordre $n$ {#enonce}
Si $f$ est de classe $\mathcal{C}^{n+1}$ sur $I$ et $a, x \in I$ : $f(x) = \sum_{k=0}^{n} \frac{f^{(k)}(a)}{k!}(x-a)^k + \int_a^x \frac{(x-t)^n}{n!}f^{(n+1)}(t)\,\mathrm{d}t$.

## Énoncer l'inégalité de Taylor-Lagrange {#inegalite}
Si $f$ est de classe $\mathcal{C}^{n+1}$ et $|f^{(n+1)}| \leq M$ entre $a$ et $x$ : $\left|f(x) - T_n f(x)\right| \leq M\frac{|x-a|^{n+1}}{(n+1)!}$.

## Quelle hypothèse de régularité, et pourquoi ? {#hypothese}
$\mathcal{C}^{n+1}$ : le reste est une intégrale de $f^{(n+1)}$, qu'il faut pouvoir intégrer. Une dérivée peut exister sans être intégrable ($x^2\sin\frac1{x^2}$, de dérivée non bornée près de $0$).

## Comment se démontre la formule ? {#preuve}
Par récurrence sur $n$ : rang $0$ par le théorème fondamental de l'analyse, hérédité par une intégration par parties du reste avec $v(t) = -\frac{(x-t)^{n+1}}{(n+1)!}$.

## Taylor-Young ou reste intégral : lequel pour une inégalité sur $[0,1]$ ? {#local-global}
Le reste intégral (ou Taylor-Lagrange) : il est global. Taylor-Young ne dit rien en un point fixé.

## L'égalité de Taylor-Lagrange vaut-elle pour une fonction complexe ? {#complexe}
Non : pour $e^{it}$ entre $0$ et $2\pi$, $f(2\pi) - f(0) = 0$ mais $2\pi i e^{ic} \neq 0$. L'inégalité reste vraie.

## Majorer l'erreur commise en approchant $e$ par $\sum_{k=0}^n \frac1{k!}$ {#calcul-e}
$\left|e - \sum_{k=0}^n \frac1{k!}\right| \leq \frac{e}{(n+1)!} \leq \frac{3}{(n+1)!}$ ; $n = 6$ donne une erreur $< 10^{-3}$.
