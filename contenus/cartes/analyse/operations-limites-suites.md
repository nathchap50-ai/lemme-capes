---
notions: [operations-limites-suites]
origine: lemme
relecture: a-relire
---

## Citer les quatre formes indéterminées des opérations {#formes-indeterminees}
$+\infty - \infty$, $0 \times \infty$, $\dfrac{\infty}{\infty}$, $\dfrac00$. Pour les puissances : $1^\infty$, $0^0$, $\infty^0$.

## $+\infty - \infty$ : donne trois issues différentes {#infini-moins-infini}
$(n+1) - n \to 1$ ; $n^2 - n \to +\infty$ ; $\big(n + (-1)^n\big) - n$ n'a pas de limite.

## Si $u_n \to \ell$ et $v_n \to \ell' \neq 0$, que dire de $\frac{u_n}{v_n}$ ? {#quotient}
$v_n \neq 0$ à partir d'un certain rang et $\frac{u_n}{v_n} \to \frac{\ell}{\ell'}$.

## Si $v_n \to 0$, a-t-on $\frac{1}{v_n} \to \pm\infty$ ? {#inverse-limite-nulle}
Seulement si $v_n$ garde un signe constant à partir d'un rang. Contre-exemple : $v_n = \frac{(-1)^n}{n}$, et $\frac{1}{v_n} = (-1)^n n$ n'a pas de limite.

## Idée clé de la preuve de la règle du produit {#preuve-produit}
$u_n v_n - \ell\ell' = u_n(v_n - \ell') + \ell'(u_n - \ell)$, et $(u_n)$ est bornée car convergente.

## Limite de $\left(1 + \frac1n\right)^n$ {#un-puissance-infini}
$e$ : on écrit $\exp\!\left(n\ln\!\left(1 + \frac1n\right)\right)$ et $\frac{\ln(1+x)}{x} \to 1$ quand $x \to 0$.

## Lever $\sqrt{n+1} - \sqrt n$ {#quantite-conjuguee}
Quantité conjuguée : $\sqrt{n+1} - \sqrt n = \dfrac{1}{\sqrt{n+1} + \sqrt n} \to 0$.

## $u_n \to +\infty$ et $(v_n)$ minorée : $\lim(u_n + v_n)$ ? {#infini-plus-minoree}
$+\infty$ : si $v_n \geq m$, alors $u_n + v_n \geq u_n + m$.
