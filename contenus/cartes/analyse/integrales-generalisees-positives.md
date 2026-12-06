---
notions: [integrales-generalisees-positives]
origine: lemme
relecture: a-relire
---

## Critère de convergence pour $f$ continue et positive sur $[a,b[$ {#majoration}
$\int_a^b f$ converge si et seulement si $x \mapsto \int_a^x f$ est majorée sur $[a,b[$. Raison : cette fonction est croissante, et le théorème de la limite monotone s'applique.

## Énonce le théorème de comparaison {#comparaison}
Si $0 \leq f \leq g$ sur $[a,b[$ (fonctions continues) : $\int_a^b g$ converge $\Rightarrow$ $\int_a^b f$ converge, et $\int_a^b f$ diverge $\Rightarrow$ $\int_a^b g$ diverge.

## Que dit le critère des équivalents ? {#equivalents}
Si $f(t) \sim g(t)$ quand $t \to b$ et si $g$ est positive au voisinage de $b$, alors $\int_a^b f$ et $\int_a^b g$ ont même nature.

## Contre-exemple : comparaison sans positivité {#sans-signe}
Sur $[1,+\infty[$, $-1 \leq \frac{1}{t^2}$ et $\int_1^{+\infty}\frac{\mathrm{d}t}{t^2}$ converge, mais $\int_1^{+\infty}(-1)\,\mathrm{d}t$ diverge.

## Une fonction continue positive d'intégrale convergente tend-elle vers $0$ ? {#triangles}
Non. Des triangles de hauteur $1$ centrés en chaque entier $n \geq 2$, de demi-base $\frac{1}{n^2}$ : l'aire totale vaut $\sum_{n\geq2}\frac{1}{n^2} < +\infty$, mais $f(n) = 1$.

## Règle pratique « $t^\alpha f(t)$ » en $+\infty$ {#regle-t-alpha}
Si $f \geq 0$ et $t^\alpha f(t) \to 0$ en $+\infty$ pour un $\alpha > 1$, alors $f(t) = o\left(\frac{1}{t^\alpha}\right)$ et $\int_a^{+\infty} f$ converge. Exemple : $\frac{\ln t}{t^2}$ avec $\alpha = \frac32$.

## Pour quels $x$ l'intégrale $\int_0^{+\infty} t^{x-1}e^{-t}\,\mathrm{d}t$ converge-t-elle ? {#gamma}
Pour $x > 0$ : en $0$, l'intégrande est équivalent à $\frac{1}{t^{1-x}}$ ; en $+\infty$, il est $o\left(\frac{1}{t^2}\right)$.
