---
notions: [puissances-croissances-comparees]
origine: lemme
relecture: a-relire
---

## Définition de $a^b$ pour $a > 0$, $b$ réel {#definition}
$a^b = e^{b\ln a}$. Elle prolonge les puissances entières et les racines : $a^{1/q} = \sqrt[q]{a}$.

## Dérivée de $x \mapsto a^x$ et de $x \mapsto x^\alpha$ {#derivees}
$(a^x)' = (\ln a)\,a^x$ sur $\mathbb{R}$ ; $(x^\alpha)' = \alpha x^{\alpha-1}$ sur $]0, +\infty[$.

## Dérivée de $x \mapsto x^x$ sur $]0, +\infty[$ {#x-puissance-x}
$x^x = e^{x\ln x}$, donc $(x^x)' = (\ln x + 1)\,x^x$.

## Les trois croissances comparées générales ($\alpha, \beta > 0$) {#trois-limites}
En $+\infty$ : $\frac{e^{\alpha x}}{x^\beta} \to +\infty$ et $\frac{(\ln x)^\beta}{x^\alpha} \to 0$. En $0^+$ : $x^\alpha |\ln x|^\beta \to 0$.

## Première étape de la preuve : $\frac{e^x}{x} \to +\infty$ {#etape-1}
$g(x) = e^x - \frac{x^2}{2}$ est croissante sur $[0, +\infty[$ ($g'(x) = e^x - x \geq 1$) et $g(0) = 1$, donc $\frac{e^x}{x} > \frac x2$ pour $x > 0$.

## Limite de $\left(1 + \frac ax\right)^x$ en $+\infty$ {#un-puissance-infini}
$e^a$ : forme indéterminée $1^\infty$, levée par $x\ln\left(1 + \frac ax\right) \to a$.

## Limite de $x^x$ en $0^+$ {#x-x-zero}
$1$, car $x\ln x \to 0$.

## Piège : règles de calcul avec une base négative {#base-negative}
$\left((-1)^2\right)^{1/2} = 1 \neq (-1)^1$ : $(x^\alpha)^\beta = x^{\alpha\beta}$ suppose $x > 0$.
