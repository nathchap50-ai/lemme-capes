---
id: series-termes-positifs-vf-1
type: vrai-faux
titre: "Carré du terme général"
notions: [series-termes-positifs]
geste: verifier-hypotheses
difficulte: 1
duree: 8
profils: []
confusions: []
reponse: vrai
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $(u_n)$ une suite de réels **positifs**. Vrai ou faux : si la série $\sum u_n$ converge, alors la série $\sum u_n^2$ converge.

Examine ensuite la réciproque.

## Indices
1. Que peux-tu dire de $u_n$ pour $n$ grand, sachant que la série converge ?
2. Pour $0\leq x\leq1$, compare $x^2$ et $x$.
3. Pour la réciproque, pense à une série de Riemann.

## Étape clé
Utiliser $u_n\to0$ pour obtenir $0\leq u_n\leq1$ à partir d'un certain rang, puis $u_n^2\leq u_n$.

## Corrigé
**L'affirmation est vraie.** Comme $\sum u_n$ converge, $u_n\to0$. Il existe donc $N$ tel que pour $n\geq N$, $0\leq u_n\leq1$, et alors $0\leq u_n^2=u_n\cdot u_n\leq u_n$. La série $\sum u_n$ converge et ses termes sont positifs : par comparaison de séries à termes positifs, $\sum u_n^2$ converge.

**La réciproque est fausse** : $u_n=\frac1n$ ($n\geq1$) donne $\sum u_n^2=\sum\frac1{n^2}$ convergente et $\sum u_n$ divergente.

**Sans hypothèse de signe**, le résultat direct tombe aussi : pour $n\geq1$, $u_n=\frac{(-1)^n}{\sqrt n}$ donne $\sum u_n$ convergente (critère des séries alternées, programme bac+3) et $\sum u_n^2=\sum\frac1n$ divergente.

## Erreurs fréquentes
- Écrire $u_n^2\leq u_n$ pour tout $n$ : c'est faux si $u_n>1$. Il faut se placer à partir d'un rang où $u_n\leq1$.
- Oublier de citer la positivité au moment d'appliquer le théorème de comparaison.
