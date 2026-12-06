---
id: fonctions-generalites-ce-1
type: contre-exemple
titre: "Bornée, strictement croissante, sans extremum"
notions: [fonctions-generalites]
geste: verifier-hypotheses
difficulte: 2
duree: 12
profils: []
confusions: []
origine: lemme
relecture: a-relire
---

## Énoncé
Donne une fonction $f : \mathbb{R} \to \mathbb{R}$ bornée et strictement croissante, qui n'admet ni maximum ni minimum. Vérifie chaque propriété.

## Indices
1. Une fonction strictement croissante sur $\mathbb{R}$ ne peut atteindre un maximum en aucun point : il y a toujours un point à droite.
2. Il reste à la rendre bornée : pense à une fonction qui a des asymptotes horizontales.
3. $x \mapsto \frac{x}{1 + |x|}$ convient ; traite séparément $x \geq 0$ et $x < 0$.

## Étape clé
Prouver la stricte croissance sur $\mathbb{R}$ tout entier, et pas seulement sur chacun des intervalles $]-\infty, 0[$ et $[0, +\infty[$.

## Corrigé
Soit $f(x) = \frac{x}{1 + |x|}$, définie sur $\mathbb{R}$ car $1 + |x| \geq 1$.

**Bornée.** $|f(x)| = \frac{|x|}{1 + |x|} < 1$ pour tout $x$.

**Strictement croissante.** Pour $x \geq 0$, $f(x) = \frac{x}{1+x} = 1 - \frac{1}{1+x}$ : $f$ est strictement croissante sur $[0, +\infty[$, à valeurs dans $[0, 1[$. Pour $x < 0$, $f(x) = \frac{x}{1-x} = -1 + \frac{1}{1-x}$ : quand $x$ augmente, $1 - x$ diminue en restant $> 1$, donc $\frac{1}{1-x}$ augmente ; $f$ est strictement croissante sur $]-\infty, 0[$, à valeurs dans $]-1, 0[$. Enfin, si $x < 0 \leq y$, alors $f(x) < 0 \leq f(y)$. Donc $f$ est strictement croissante sur $\mathbb{R}$.

**Pas de maximum ni de minimum.** Si $f$ atteignait un maximum en $x_0$, on aurait $f(x_0 + 1) \leq f(x_0)$, ce qui contredit la stricte croissance. De même, un minimum en $x_0$ contredirait $f(x_0 - 1) < f(x_0)$.

Remarque : $\sup f = 1$ et $\inf f = -1$, puisque $f(x) \to 1$ en $+\infty$ et $f(x) \to -1$ en $-\infty$ ; ces bornes ne sont pas atteintes. La fonction $\arctan$ convient aussi.

## Erreurs fréquentes
- Proposer $x \mapsto 1 - e^{-x}$ : elle n'est pas bornée sur $\mathbb{R}$ (elle tend vers $-\infty$ en $-\infty$).
- Conclure la stricte croissance sur $\mathbb{R}$ à partir des deux intervalles sans comparer un point négatif et un point positif.
- Confondre « bornée » et « atteint ses bornes ».
