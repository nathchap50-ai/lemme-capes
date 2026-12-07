---
id: continuite-calcul-1
type: calcul
titre: "Continuité d'une fonction définie par une limite"
notions: [continuite]
utilise: [suites-arithmetiques-geometriques, operations-limites-suites]
geste: appliquer
difficulte: 2
duree: 20
profils: []
confusions: []
reponse: 'a = 0 \text{ et } b = 1'
origine: lemme
relecture: a-relire
---

## Énoncé
Pour $x$ réel et $a, b$ réels, on pose
$$
f(x) = \lim_{n \to +\infty} \frac{x^{2n+1} + a\,x^2 + b\,x}{x^{2n} + 1}.
$$

1. Justifie l'existence de $f(x)$ pour tout réel $x$ et donne son expression selon que $|x| < 1$, $|x| > 1$, $x = 1$ ou $x = -1$.
2. Pour $a = 2$ et $b = 0$, étudie la continuité de $f$ en chaque point de $\mathbb{R}$.
3. Détermine les réels $a$ et $b$ pour lesquels $f$ est continue sur $\mathbb{R}$. Que vaut alors $f$ ?

## Indices
1. Le comportement de $x^{2n} = (x^2)^n$ dépend de la position de $x^2$ par rapport à $1$.
2. Pour $|x| > 1$, divise numérateur et dénominateur par $x^{2n}$.
3. En $1$ et en $-1$, compare la limite à gauche, la limite à droite et la valeur de $f$.

## Étape clé
Comprendre que $f$ est définie par trois formules différentes, sur $]-1, 1[$, sur $\{-1, 1\}$ et sur $]-\infty, -1[\, \cup\, ]1, +\infty[$ : la continuité ne pose question qu'aux deux points de raccord.

## Corrigé
**1.** Le dénominateur vaut au moins $1$.

- Si $|x| < 1$ : $x^2 \in [0, 1[$, donc $x^{2n} = (x^2)^n \to 0$ et $x^{2n+1} = x \cdot x^{2n} \to 0$. Par opérations sur les limites, $f(x) = a\,x^2 + b\,x$.
- Si $|x| > 1$ : $x^2 > 1$, donc $x^{2n} \to +\infty$ et $\frac{1}{x^{2n}} \to 0$. En divisant par $x^{2n} \neq 0$,
$$
\frac{x^{2n+1} + a\,x^2 + b\,x}{x^{2n} + 1} = \frac{x + \frac{a\,x^2 + b\,x}{x^{2n}}}{1 + \frac{1}{x^{2n}}} \longrightarrow x .
$$
Donc $f(x) = x$.
- Si $x = 1$ : le quotient vaut $\frac{1 + a + b}{2}$ pour tout $n$, donc $f(1) = \frac{1 + a + b}{2}$.
- Si $x = -1$ : $x^{2n} = 1$ et $x^{2n+1} = -1$, donc $f(-1) = \frac{-1 + a - b}{2}$.

**2.** Ici $f(x) = 2x^2$ sur $]-1, 1[$, $f(x) = x$ pour $|x| > 1$, $f(1) = \frac32$ et $f(-1) = \frac12$.

- Sur les intervalles ouverts $]-\infty, -1[$, $]-1, 1[$ et $]1, +\infty[$, $f$ coïncide avec une fonction polynomiale : elle y est continue (la continuité en un point ne dépend que des valeurs au voisinage de ce point).
- En $1$ : la limite à gauche vaut $2 \cdot 1^2 = 2$, la limite à droite vaut $1$. Elles diffèrent : $f$ n'est pas continue en $1$.
- En $-1$ : la limite à gauche vaut $-1$, la limite à droite vaut $2 \cdot (-1)^2 = 2$ : $f$ n'est pas continue en $-1$.

Ainsi $f$ est continue sur $\mathbb{R} \setminus \{-1, 1\}$ et discontinue en $-1$ et en $1$.

**3.** Comme en 2, $f$ est continue sur $\mathbb{R} \setminus \{-1, 1\}$ quels que soient $a$ et $b$.

- En $1$ : limite à gauche $a + b$, limite à droite $1$, valeur $\frac{1 + a + b}{2}$. La continuité en $1$ équivaut à $a + b = 1$ (la valeur vaut alors $\frac{1 + 1}{2} = 1$).
- En $-1$ : limite à gauche $-1$, limite à droite $a - b$, valeur $\frac{-1 + a - b}{2}$. La continuité en $-1$ équivaut à $a - b = -1$ (la valeur vaut alors $-1$).

Le système $a + b = 1$, $a - b = -1$ donne $a = 0$ et $b = 1$. Alors $f(x) = x$ pour tout réel $x$, ce que l'on vérifie aussi directement : $\frac{x^{2n+1} + x}{x^{2n} + 1} = x$.

## Erreurs fréquentes
- Oublier les cas $x = \pm 1$, où $x^{2n}$ ne tend ni vers $0$ ni vers $+\infty$.
- Traiter $x < -1$ comme si $x^{2n+1}$ et $x^{2n}$ avaient le même signe : le quotient $\frac{x^{2n+1}}{x^{2n}} = x$ règle la question sans étude de signe.
- Conclure à la continuité en $1$ en comparant seulement $f(1)$ à l'une des deux limites latérales.
