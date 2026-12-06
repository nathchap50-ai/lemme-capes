---
notions: [dl-usuels]
origine: lemme
relecture: a-relire
---

## DL$_n(0)$ de $e^x$ {#exponentielle}
$e^x = \sum_{k=0}^{n} \frac{x^k}{k!} + o(x^n)$.

## DL de $\cos x$ et $\sin x$ en $0$ {#cos-sin}
$\cos x = \sum_{k=0}^{n} (-1)^k \frac{x^{2k}}{(2k)!} + o(x^{2n+1})$ et $\sin x = \sum_{k=0}^{n} (-1)^k \frac{x^{2k+1}}{(2k+1)!} + o(x^{2n+2})$.

## DL$_n(0)$ de $\ln(1+x)$ {#logarithme}
$\ln(1+x) = \sum_{k=1}^{n} (-1)^{k-1}\frac{x^k}{k} + o(x^n)$ : coefficients en $\frac1k$, sans factorielle. Il s'obtient en intégrant celui de $\frac{1}{1+x}$.

## DL$_n(0)$ de $(1+x)^\alpha$ {#puissance}
$\sum_{k=0}^{n} \binom{\alpha}{k}x^k + o(x^n)$, avec $\binom{\alpha}{k} = \frac{\alpha(\alpha-1)\cdots(\alpha-k+1)}{k!}$.

## DL$_2(0)$ de $\sqrt{1+x}$ {#racine}
$1 + \frac x2 - \frac{x^2}{8} + o(x^2)$, car $\frac{\frac12\left(-\frac12\right)}{2} = -\frac18$.

## DL de $\arctan x$ en $0$ {#arctan}
$\arctan x = \sum_{k=0}^{n} (-1)^k \frac{x^{2k+1}}{2k+1} + o(x^{2n+2})$, en intégrant $\frac{1}{1+x^2} = \sum_{k=0}^n (-1)^k x^{2k} + o(x^{2n+1})$.

## DL$_5(0)$ de $\tan x$ {#tangente}
$x + \frac{x^3}{3} + \frac{2x^5}{15} + o(x^5)$ (identification à partir de $\tan' = 1 + \tan^2$).

## Pourquoi $o(x^{2n+2})$ et pas $o(x^{2n+1})$ pour $\sin$ ? {#parite-reste}
$\sin$ est impaire : le coefficient de $x^{2n+2}$ est nul, donc la même partie régulière est un DL d'ordre $2n+2$.
