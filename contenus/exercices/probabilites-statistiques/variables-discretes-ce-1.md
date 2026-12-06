---
id: variables-discretes-ce-1
type: contre-exemple
titre: "Une espérance sans variance"
notions: [variables-discretes]
geste: verifier-hypotheses
difficulte: 2
duree: 12
profils: []
confusions: [esperance-sans-convergence]
origine: lemme
relecture: a-relire
---

## Énoncé
Construis une variable aléatoire discrète $X$, à valeurs dans $\mathbb{N}^*$, qui admet une espérance mais pas de variance.

## Indices
1. Cherche une loi de la forme $P(X=n)=\frac{c}{n^\alpha}$.
2. L'espérance converge si $\sum\frac{n}{n^\alpha}$ converge, la variance demande $\sum\frac{n^2}{n^\alpha}$.
3. Les séries de Riemann $\sum\frac{1}{n^\beta}$ convergent si et seulement si $\beta>1$.

## Étape clé
Choisir l'exposant $\alpha=3$, qui fait converger $\sum\frac{1}{n^2}$ (espérance) et diverger $\sum\frac1n$ (moment d'ordre 2).

## Corrigé
La série $\sum_{n\geq 1}\frac{1}{n^3}$ converge (Riemann, $3>1$) ; notons $S$ sa somme et posons $c=\frac1S>0$. Les réels $P(X=n)=\frac{c}{n^3}$, $n\geq 1$, sont positifs et de somme $1$ : ils définissent une loi sur $\mathbb{N}^*$.

*Espérance.* $\sum nP(X=n)=c\sum\frac{1}{n^2}$ est une série à termes positifs convergente : $X$ admet une espérance, $E(X)=c\frac{\pi^2}{6}$.

*Pas de variance.* $\sum n^2P(X=n)=c\sum\frac1n$ diverge : $X$ n'admet pas de moment d'ordre $2$, donc pas de variance.

## Erreurs fréquentes
- Proposer $\alpha=2$ : la loi existe, mais $\sum n\cdot\frac{c}{n^2}=c\sum\frac1n$ diverge, donc pas même d'espérance.
- Oublier de normaliser la loi par la constante $c$.
