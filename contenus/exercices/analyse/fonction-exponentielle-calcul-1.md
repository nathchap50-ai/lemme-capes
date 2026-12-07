---
id: fonction-exponentielle-calcul-1
type: calcul
titre: "Combien de solutions pour e^x = ax ?"
notions: [fonction-exponentielle]
utilise: [theoreme-bijection]
geste: appliquer
difficulte: 2
duree: 20
profils: []
confusions: []
reponse: '\text{aucune si } 0 \leq a < e \text{ ; une si } a < 0 \text{ ou } a = e \text{ ; deux si } a > e'
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $a$ un réel. Selon la valeur de $a$, détermine le nombre de solutions réelles de l'équation $e^x = a\,x$.

## Indices
1. $x = 0$ n'est jamais solution : l'équation équivaut alors à $a = g(x)$ avec $g(x) = \dfrac{e^x}{x}$ sur $\mathbb{R}^*$.
2. Étudie $g$ séparément sur $]-\infty, 0[$ et sur $]0, +\infty[$ : $\mathbb{R}^*$ n'est pas un intervalle.
3. $g'(x) = \dfrac{e^x(x - 1)}{x^2}$. Pense aux limites en $0^-$, $0^+$, $-\infty$ et $+\infty$.
4. Sur chaque intervalle où $g$ est continue et strictement monotone, le théorème de la bijection compte les solutions.

## Étape clé
Ramener l'équation à $g(x) = a$, puis découper $\mathbb{R}^*$ en intervalles de stricte monotonie de $g$ et appliquer le théorème de la bijection sur chacun.

## Corrigé
Comme $e^0 = 1 \neq 0$, $x = 0$ n'est pas solution. Pour $x \neq 0$, l'équation équivaut à $g(x) = a$, où $g(x) = \dfrac{e^x}{x}$ est dérivable sur $\mathbb{R}^*$ avec
$$
g'(x) = \frac{e^x\,x - e^x}{x^2} = \frac{e^x(x-1)}{x^2}.
$$

**Sur $]-\infty, 0[$.** $g' < 0$ : $g$ est continue et strictement décroissante. Quand $x \to -\infty$, $e^x \to 0$ et $\frac1x \to 0$, donc $g(x) \to 0$ ; quand $x \to 0^-$, $e^x \to 1$ et $\frac1x \to -\infty$, donc $g(x) \to -\infty$. Par le théorème de la bijection, $g$ réalise une bijection de $]-\infty, 0[$ sur $]-\infty, 0[$ : l'équation $g(x) = a$ a exactement une solution négative si $a < 0$, aucune si $a \geq 0$.

**Sur $]0, +\infty[$.** $g' < 0$ sur $]0, 1[$ et $g' > 0$ sur $]1, +\infty[$ ; $g(1) = e$. On a $g(x) \to +\infty$ quand $x \to 0^+$, et quand $x \to +\infty$ (croissances comparées). Donc $g$ réalise une bijection de $]0, 1]$ sur $[e, +\infty[$ et une bijection de $[1, +\infty[$ sur $[e, +\infty[$. L'équation $g(x) = a$ a sur $]0, +\infty[$ : aucune solution si $a < e$ ; la seule solution $x = 1$ si $a = e$ ; exactement deux solutions si $a > e$, une dans $]0, 1[$ et une dans $]1, +\infty[$.

**Bilan.**
- $a < 0$ : une solution (négative).
- $0 \leq a < e$ : aucune solution.
- $a = e$ : une solution, $x = 1$ (la droite $y = ex$ est tangente à la courbe de $\exp$ en $1$).
- $a > e$ : deux solutions, toutes deux strictement positives.

## Erreurs fréquentes
- Diviser par $x$ sans avoir vérifié que $x = 0$ n'est pas solution.
- Étudier $g$ « sur $\mathbb{R}^*$ » d'un seul tenant et lire un tableau de variations qui traverse $0$.
- Oublier le cas $a = e$, où les deux solutions se confondent en $x = 1$.
- Conclure à l'existence d'une solution par le seul théorème des valeurs intermédiaires, sans la stricte monotonie qui donne le nombre exact.
