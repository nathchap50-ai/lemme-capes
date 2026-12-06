---
notions: [continuite-uniforme]
origine: lemme
relecture: a-relire
---

## Définis la continuité uniforme de $f$ sur $I$ {#definition}
$\forall \varepsilon > 0, \exists \eta > 0, \forall (x,y) \in I^2, |x-y| \leq \eta \Rightarrow |f(x) - f(y)| \leq \varepsilon$. Le $\eta$ ne dépend que de $\varepsilon$, pas du point.

## Caractérisation séquentielle de la non-continuité uniforme {#sequentielle}
Il existe $\varepsilon_0 > 0$ et deux suites $(x_n)$, $(y_n)$ de $I$ avec $x_n - y_n \to 0$ et $|f(x_n) - f(y_n)| \geq \varepsilon_0$ pour tout $n$.

## Énonce le théorème de Heine {#heine}
Toute fonction continue sur un segment $[a,b]$ ($a < b$ réels) y est uniformément continue.

## Pourquoi $x \mapsto x^2$ n'est-elle pas uniformément continue sur $\mathbb{R}$ ? {#carre}
$x_n = n + \frac1n$, $y_n = n$ : $x_n - y_n \to 0$ mais $x_n^2 - y_n^2 = 2 + \frac{1}{n^2} \geq 2$.

## Continue et bornée suffit-il ? {#bornee}
Non : $\sin\frac1x$ sur $]0,1]$, avec $x_n = \frac{1}{2n\pi + \pi/2}$, $y_n = \frac{1}{2n\pi}$ : $|f(x_n) - f(y_n)| = 1$.

## Lipschitzienne et uniformément continue {#lipschitz}
Lipschitzienne entraîne uniformément continue ($\eta = \varepsilon/k$). La réciproque est fausse : $\sqrt{\cdot}$ sur $[0,+\infty[$.

## Inégalité qui donne la continuité uniforme de $\sqrt{\cdot}$ {#racine}
$|\sqrt x - \sqrt y| \leq \sqrt{|x - y|}$ pour $x, y \geq 0$ ; on prend $\eta = \varepsilon^2$.

## À quoi sert le théorème de Heine ? {#usage}
À montrer qu'une fonction continue sur un segment est intégrable (approximation uniforme par des fonctions en escalier) et que les sommes de Riemann convergent vers l'intégrale.
