---
notions: [suites-adjacentes]
origine: lemme
relecture: a-relire
---

## Définir deux suites adjacentes {#definition}
L'une est croissante, l'autre décroissante, et leur différence tend vers $0$.

## Énoncer le théorème des suites adjacentes {#theoreme}
Si $(u_n)$ croît, $(v_n)$ décroît et $v_n - u_n \to 0$, alors elles convergent vers une même limite $\ell$, et $u_n \leq \ell \leq v_n$ pour tout $n$.

## Pourquoi a-t-on $u_n \leq v_n$ ? {#ordre}
$v_n - u_n$ est décroissante et tend vers $0$ ; une suite décroissante est minorée par sa limite, donc $v_n - u_n \geq 0$.

## Contre-exemple si la différence ne tend pas vers $0$ {#sans-difference}
$u_n = -\frac1n$ croît, $v_n = 1 + \frac1n$ décroît, mais les limites sont $0$ et $1$.

## Quelle précision l'encadrement donne-t-il ? {#precision}
$|\ell - u_n| \leq v_n - u_n$ : la différence mesure l'erreur commise en prenant $u_n$ (ou $v_n$) pour $\ell$.

## Deux suites adjacentes qui convergent vers $e$ {#nombre-e}
$u_n = \sum_{k=0}^{n} \frac{1}{k!}$ et $v_n = u_n + \frac{1}{n\cdot n!}$ ($n \geq 1$).

## Lien entre dichotomie et suites adjacentes {#dichotomie}
Les bornes $a_n$ (croissante) et $b_n$ (décroissante) vérifient $b_n - a_n = \frac{b-a}{2^n} \to 0$ : elles sont adjacentes, et leur limite commune est un zéro de $f$ si $f$ est continue.
