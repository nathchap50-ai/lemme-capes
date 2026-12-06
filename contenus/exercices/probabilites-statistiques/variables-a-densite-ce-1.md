---
id: variables-a-densite-ce-1
type: contre-exemple
titre: "Une densité sans espérance"
notions: [variables-a-densite]
geste: verifier-hypotheses
difficulte: 2
duree: 15
profils: []
confusions: [esperance-sans-convergence]
origine: lemme
relecture: a-relire
---

## Énoncé
Donne une densité de probabilité $f$ telle qu'une variable $X$ de densité $f$ n'admette pas d'espérance. Vérifie toutes les propriétés.

## Indices
1. Il faut que $\int|t|f(t)\,\mathrm{d}t$ diverge alors que $\int f(t)\,\mathrm{d}t=1$.
2. Pense à $t\mapsto\frac{1}{1+t^2}$, dont une primitive est $\arctan$.
3. Compare $\frac{t}{1+t^2}$ à $\frac1t$ au voisinage de $+\infty$.

## Étape clé
Montrer la divergence de $\int_0^{+\infty}\frac{t}{1+t^2}\,\mathrm{d}t$ par un calcul de primitive ($\frac12\ln(1+t^2)$).

## Corrigé
Soit $f(t)=\frac{1}{\pi(1+t^2)}$ pour $t\in\mathbb{R}$ (loi de Cauchy). Elle est continue et positive, et
$$
\int_{-A}^{A}f(t)\,\mathrm{d}t=\frac{2\arctan A}{\pi}\xrightarrow[A\to+\infty]{}1,
$$
donc (les intégrales sur $]-\infty,0]$ et $[0,+\infty[$ convergeant séparément, par le même calcul) $f$ est une densité.

En revanche, pour $A>0$, $\int_0^A\frac{t}{\pi(1+t^2)}\,\mathrm{d}t=\frac{\ln(1+A^2)}{2\pi}\to+\infty$. L'intégrale $\int_{-\infty}^{+\infty}|t|f(t)\,\mathrm{d}t$ diverge : $X$ n'admet pas d'espérance.

Remarque : $\int_{-A}^{A}tf(t)\,\mathrm{d}t=0$ pour tout $A$ (fonction impaire), mais cela ne suffit pas ; la définition exige la convergence absolue.

## Erreurs fréquentes
- Conclure $E(X)=0$ par symétrie.
