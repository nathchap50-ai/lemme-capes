---
notions: [fonction-logarithme]
origine: lemme
relecture: a-relire
---

## Définition de $\ln$ en terminale {#definition-reciproque}
Pour $x > 0$, $\ln x$ est l'unique réel $y$ tel que $e^y = x$ ($\exp$ est une bijection continue strictement croissante de $\mathbb{R}$ sur $]0, +\infty[$).

## Définition de $\ln$ par l'intégrale {#definition-integrale}
$\ln x = \int_1^x \frac{\mathrm{d}t}{t}$ pour $x > 0$ : l'unique primitive de $\frac1x$ sur $]0, +\infty[$ nulle en $1$.

## Pourquoi les deux définitions coïncident-elles ? {#coherence}
La réciproque de $\exp$ a pour dérivée $\frac{1}{\exp(\ln x)} = \frac1x$ et vaut $0$ en $1$. Dans l'autre sens, la réciproque de $\int_1^x \frac{\mathrm{d}t}{t}$ vérifie $E' = E$, $E(0) = 1$, donc c'est $\exp$.

## Preuve de $\ln(ab) = \ln a + \ln b$ par la dérivée {#relation-derivee}
$g(x) = \ln(ax) - \ln x$ a une dérivée nulle sur l'intervalle $]0, +\infty[$, donc $g(x) = g(1) = \ln a$.

## Dérivée de $\ln \circ u$ ; dérivée de $\ln|x|$ {#derivees}
$(\ln u)' = \frac{u'}{u}$ si $u > 0$ sur un intervalle. Sur $\mathbb{R}^*$, $(\ln|x|)' = \frac1x$.

## Primitives de $\frac1x$ sur $\mathbb{R}^*$ {#primitives-r-etoile}
Les fonctions égales à $\ln|x| + C_1$ sur $]-\infty, 0[$ et à $\ln|x| + C_2$ sur $]0, +\infty[$, avec $C_1$ et $C_2$ indépendantes.

## $\ln(x^2)$ pour $x \neq 0$ {#ln-carre}
$\ln(x^2) = 2\ln|x|$, et non $2\ln x$ (non défini pour $x < 0$).

## Limites usuelles du logarithme {#limites}
$\ln x \to +\infty$ en $+\infty$ ; $\ln x \to -\infty$ en $0^+$ ; $\frac{\ln(1+x)}{x} \to 1$ en $0$ ; $\frac{\ln x}{x} \to 0$ en $+\infty$ ; $x\ln x \to 0$ en $0^+$.
