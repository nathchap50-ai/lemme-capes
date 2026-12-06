---
notions: [series-de-fonctions]
origine: lemme
relecture: a-relire
---

## Définis la convergence normale de $\sum f_n$ sur $I$ {#normale}
Chaque $f_n$ est bornée sur $I$ et la série numérique $\sum \|f_n\|_{\infty,I}$ converge. En pratique : $|f_n(x)| \leq \alpha_n$ pour tout $x \in I$, avec $\alpha_n$ indépendant de $x$ et $\sum \alpha_n$ convergente.

## Convergence uniforme d'une série de fonctions en termes de restes {#uniforme-restes}
$\sum f_n$ converge simplement et $\sup_{x \in I} |R_n(x)| \to 0$, où $R_n(x) = \sum_{k > n} f_k(x)$.

## Pourquoi la convergence normale entraîne-t-elle la convergence uniforme ? {#cn-cu}
$|R_n(x)| \leq \sum_{k > n} \|f_k\|_\infty$, reste d'une série numérique convergente, indépendant de $x$.

## Une série qui converge uniformément mais pas normalement {#cu-pas-cn}
$\sum_{n \geq 1} \frac{(-1)^n}{n + x}$ sur $[0,+\infty[$ : $|R_n(x)| \leq \frac{1}{n+1}$ (séries alternées), mais $\|f_n\|_\infty = \frac1n$.

## Condition nécessaire de convergence uniforme de $\sum f_n$ {#cn-termes}
$(f_n)$ converge uniformément vers $0$. Exemple : $\sum x^n$ ne converge pas uniformément sur $]-1,1[$ car $\sup |x^n| = 1$.

## Hypothèses de la dérivation terme à terme {#derivation}
$f_n$ de classe $C^1$ sur $I$, $\sum f_n$ convergente en un point au moins, $\sum f_n'$ uniformément convergente sur tout segment de $I$. Alors $S$ est $C^1$ et $S' = \sum f_n'$.

## Une série de fonctions continues dont la somme est discontinue {#somme-discontinue}
$\sum_{n \geq 0} \frac{x^2}{(1+x^2)^n}$ : la somme vaut $1 + x^2$ si $x \neq 0$ et $0$ en $0$.

## Pourquoi $\zeta$ est-elle continue sur $]1,+\infty[$ ? {#zeta}
Convergence normale sur $[a,+\infty[$ pour tout $a > 1$ ($\frac{1}{n^x} \leq \frac{1}{n^a}$), donc continuité sur chaque $[a,+\infty[$, donc sur $]1,+\infty[$.
