---
notions: [developpements-serie-entiere]
origine: lemme
relecture: a-relire
---

## Développement en série entière de $e^x$, avec le rayon {#exp}
$e^x = \sum_{n \geq 0} \frac{x^n}{n!}$ pour tout $x \in \mathbb{R}$ ; rayon $+\infty$ (un nombre, pas « $\mathbb{R}$ »).

## Développements de $\cos x$ et $\sin x$ {#trigo}
$\cos x = \sum_{n \geq 0} (-1)^n \frac{x^{2n}}{(2n)!}$, $\sin x = \sum_{n \geq 0} (-1)^n \frac{x^{2n+1}}{(2n+1)!}$, pour tout réel $x$ (rayon $+\infty$).

## Développement de $\ln(1+x)$ et intervalle de validité {#ln}
$\ln(1+x) = \sum_{n \geq 1} (-1)^{n-1} \frac{x^n}{n}$ pour $x \in \,]-1,1[$ (rayon $1$). Obtenu en intégrant $\frac{1}{1+t} = \sum (-1)^n t^n$.

## Développement de $\arctan x$ {#arctan}
$\arctan x = \sum_{n \geq 0} (-1)^n \frac{x^{2n+1}}{2n+1}$ pour $x \in \,]-1,1[$ (rayon $1$). Obtenu en intégrant $\frac{1}{1+t^2} = \sum (-1)^n t^{2n}$.

## Développement de $(1+x)^\alpha$ {#binome}
Pour $\alpha \notin \mathbb{N}$ et $x \in \,]-1,1[$ : $(1+x)^\alpha = 1 + \sum_{n \geq 1} \frac{\alpha(\alpha-1)\cdots(\alpha-n+1)}{n!} x^n$ ; rayon $1$. Preuve : $(1+x)S' = \alpha S$ et $S(0) = 1$.

## Comment démontrer le développement de $e^x$ ? {#preuve-exp}
Reste intégral : $\left|e^x - \sum_{k=0}^n \frac{x^k}{k!}\right| = \left|\int_0^x \frac{(x-t)^n}{n!} e^t\,\mathrm{d}t\right| \leq e^{|x|} \frac{|x|^{n+1}}{(n+1)!} \to 0$.

## Une fonction $C^\infty$ non développable en série entière {#ce}
$f(x) = e^{-1/x^2}$, $f(0) = 0$ : toutes les dérivées en $0$ sont nulles, la série de Taylor est nulle, mais $f(x) > 0$ pour $x \neq 0$.

## DL et DSE : quelle différence ? {#dl-dse}
Le DL d'ordre $n$ décrit $f(x)$ quand $x \to 0$, à $n$ fixé, avec un reste $o(x^n)$. Le DSE est une égalité $f(x) = \sum a_n x^n$, à $x$ fixé, qui demande la convergence de la série vers $f(x)$.
