---
id: derivabilite-calcul-1
type: calcul
titre: "Raccorder deux morceaux de façon dérivable"
notions: [derivabilite]
geste: appliquer
difficulte: 2
duree: 12
profils: []
confusions: []
reponse: 'a = 2,\ b = -1'
origine: lemme
relecture: a-relire
---

## Énoncé
Soient $a$ et $b$ deux réels et $f$ la fonction définie sur $\mathbb{R}$ par
$$
f(x) = \begin{cases} x^2 & \text{si } x \leq 1, \\ ax + b & \text{si } x > 1. \end{cases}
$$
Détermine $a$ et $b$ pour que $f$ soit dérivable sur $\mathbb{R}$.

## Indices
1. En dehors de $1$, $f$ est dérivable. Une condition nécessaire en $1$ : la continuité.
2. Écris la continuité en $1$ : limite à droite égale à $f(1)$.
3. Calcule les dérivées à gauche et à droite en $1$ par le taux d'accroissement, et impose leur égalité.

## Étape clé
Utiliser la continuité en $1$ (conséquence nécessaire de la dérivabilité) pour obtenir $a + b = 1$ avant de calculer la dérivée à droite : sans elle, le taux d'accroissement à droite n'a pas de limite finie.

## Corrigé
Sur $]-\infty,1[$ et sur $]1,+\infty[$ (ouverts), $f$ coïncide avec une fonction polynomiale : elle y est dérivable. Reste le point $1$, où $f(1) = 1$.

*Condition nécessaire : continuité en $1$.* $\lim_{x \to 1^+} f(x) = a + b$ et $\lim_{x \to 1^-} f(x) = 1 = f(1)$. Si $f$ est dérivable en $1$, elle y est continue, donc $a + b = 1$.

*Dérivées à gauche et à droite.* Supposons $a + b = 1$, soit $b = 1 - a$.
- À gauche ($x < 1$) : $\dfrac{x^2 - 1}{x - 1} = x + 1 \to 2$, donc $f'_g(1) = 2$.
- À droite ($x > 1$) : $\dfrac{ax + b - 1}{x - 1} = \dfrac{ax - a}{x - 1} = a$, donc $f'_d(1) = a$.

$f$ est dérivable en $1$ si et seulement si $a = 2$. D'où $a = 2$ et $b = -1$.

Vérification : pour $x > 1$, $f(x) = 2x - 1$, qui est l'équation de la tangente en $1$ à la parabole $y = x^2$. Le raccord est donc « en douceur ».

## Erreurs fréquentes
- Imposer seulement l'égalité des dérivées ($a = 2$) en oubliant la continuité : avec $b \neq -1$, $f$ n'est même pas continue en $1$.
- Comparer les formules $2x$ et $a$ en $1$ sans justifier l'existence des dérivées à gauche et à droite.
- Écrire $f'_d(1) = a$ sans avoir imposé $a + b = 1$ : si $a + b \neq 1$, le taux à droite vaut $a + \frac{a + b - 1}{x - 1}$ et tend vers $\pm\infty$.
