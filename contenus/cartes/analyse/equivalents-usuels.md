---
notions: [equivalents-usuels]
origine: lemme
relecture: a-relire
---

## Équivalents en $0$ de $\sin x$, $\tan x$, $\ln(1+x)$, $e^x - 1$ {#ordre-un}
Tous équivalents à $x$ quand $x \to 0$ (de même $\arctan x$, $\arcsin x$, $\operatorname{sh} x$).

## Équivalent en $0$ de $1 - \cos x$ {#cosinus}
$1 - \cos x \sim \dfrac{x^2}{2}$, car $1 - \cos x = 2\sin^2\frac x2$.

## Équivalent en $0$ de $(1+x)^\alpha - 1$, pour $\alpha \neq 0$ {#puissance}
$(1+x)^\alpha - 1 \sim \alpha x$ : c'est la dérivée de $x \mapsto (1+x)^\alpha$ en $0$.

## D'où viennent les équivalents usuels d'ordre $1$ ? {#principe}
Si $f$ est dérivable en $0$, $f(0) = 0$ et $f'(0) \neq 0$, alors $\frac{f(x)}{f'(0)x} \to 1$, donc $f(x) \sim f'(0)\,x$.

## Quand peut-on écrire $\sin u_n \sim u_n$ ? {#substitution}
Quand $u_n \to 0$ et $u_n \neq 0$ à partir d'un certain rang. Sinon c'est faux : $\sin n \not\sim n$.

## Équivalent de $H_n = \sum_{k=1}^n \frac1k$ {#harmonique}
$H_n \sim \ln n$, par l'encadrement $\ln(n+1) \leq H_n \leq 1 + \ln n$ obtenu en intégrant $\frac{1}{k+1} \leq \frac1t \leq \frac1k$ sur $[k, k+1]$.

## Calculer un équivalent de $\tan x - \sin x$ en $0$ {#difference}
On factorise : $\tan x\,(1 - \cos x) \sim x \cdot \frac{x^2}{2} = \frac{x^3}{2}$. Remplacer chaque terme par $x$ donnerait $0$, faux.

## Limite de $\left(\cos\frac1n\right)^{n^2}$ {#un-puissance-infini}
$n^2 \ln\cos\frac1n \sim n^2 \cdot \left(-\frac{1}{2n^2}\right) = -\frac12$, donc la limite vaut $e^{-1/2}$, pas $1$.
