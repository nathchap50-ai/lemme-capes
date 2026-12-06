---
notions: [dichotomie]
origine: lemme
relecture: a-relire
---

## Hypothèses de la méthode de dichotomie {#hypotheses}
$f$ **continue** sur $[a, b]$ et $f(a)\,f(b) \leq 0$. On garde à chaque étape la moitié de l'intervalle où le changement de signe persiste.

## Précision après $n$ étapes {#precision}
$b_n - a_n = \frac{b - a}{2^n}$ et $a_n \leq c \leq b_n$, donc $|a_n - c| \leq \frac{b - a}{2^n}$.

## Nombre d'étapes pour une précision $\varepsilon$ {#etapes}
Le plus petit $n$ tel que $\frac{b - a}{2^n} \leq \varepsilon$, soit $n \geq \log_2 \frac{b - a}{\varepsilon}$. Sur $[1, 2]$ avec $\varepsilon = 10^{-3}$ : 10 étapes.

## Pourquoi la continuité est-elle indispensable ? {#continuite}
Pour $f = -1$ sur $[-1, 0[$ et $f = 1$ sur $[0, 1]$, on a $f(-1)\,f(1) < 0$, mais l'algorithme converge vers $0$, qui n'est pas un zéro.

## Ce que garantit l'encadrement {#precision-x}
Une précision sur $x$ : $|x - c| \leq \varepsilon$. Pas forcément que $|f(x)|$ soit petit, ni l'inverse.

## Dichotomie et méthode de Newton {#comparaison}
La dichotomie gagne un chiffre binaire par étape, sous des hypothèses faibles ; Newton double à peu près le nombre de décimales exactes près d'une racine simple, sous des hypothèses plus fortes.
