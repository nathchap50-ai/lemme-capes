---
id: trinome-second-degre-calcul-1
type: calcul
titre: "Une inéquation quotient"
notions: [trinome-second-degre, equations-inequations]
geste: appliquer
difficulte: 2
duree: 12
profils: []
confusions: [multiplier-inequation-signe-inconnu]
reponse: ']-\infty, 1[ \cup [2, 3]'
origine: lemme
relecture: a-relire
---

## Énoncé
Résous dans $\mathbb{R}$ l'inéquation $\dfrac{x^2 - 5x + 6}{x - 1} \leq 0$.

## Indices
1. Domaine : $x \neq 1$.
2. Factorise le numérateur.
3. Dresse un tableau de signes avec les valeurs $1$, $2$, $3$.

## Étape clé
Ne pas multiplier par $x - 1$, dont le signe varie : on étudie le signe du quotient.

## Corrigé
Domaine : $\mathbb{R} \setminus \{1\}$. Le numérateur a pour discriminant $25 - 24 = 1$ et pour racines $2$ et $3$ : $x^2 - 5x + 6 = (x - 2)(x - 3)$, positif hors de $[2, 3]$ et négatif sur $]2, 3[$.

| $x$ | $]-\infty, 1[$ | $]1, 2[$ | $]2, 3[$ | $]3, +\infty[$ |
|---|---|---|---|---|
| $(x - 2)(x - 3)$ | $+$ | $+$ | $-$ | $+$ |
| $x - 1$ | $-$ | $+$ | $+$ | $+$ |
| quotient | $-$ | $+$ | $-$ | $+$ |

Le quotient est nul en $2$ et $3$. L'ensemble des solutions est $]-\infty, 1[ \cup [2, 3]$.

## Erreurs fréquentes
- Multiplier par $x - 1$ et perdre l'intervalle $]-\infty, 1[$.
- Inclure $1$, où le quotient n'est pas défini.
