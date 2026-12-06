---
id: series-de-fonctions-demo-1
type: demonstration
titre: "Continuité et limites de la fonction zêta"
notions: [series-de-fonctions]
geste: rediger-preuve
difficulte: 3
duree: 30
profils: []
confusions: [uniforme-sur-segments-donc-sur-intervalle]
origine: lemme
relecture: a-relire
---

## Énoncé
Pour $x > 1$, on pose $\zeta(x) = \displaystyle\sum_{n=1}^{+\infty} \frac{1}{n^x}$ et, pour $n \in \mathbb{N}$, $R_n(x) = \displaystyle\sum_{k=n+1}^{+\infty} \frac{1}{k^x}$.

1. Soit $a > 1$. Montre que la série $\sum \frac{1}{n^x}$ converge normalement sur $[a, +\infty[$. Déduis-en que $\zeta$ est continue sur $]1, +\infty[$.
2. Montre que $\zeta(x) \to 1$ quand $x \to +\infty$.
3. Montre que, pour $x > 1$ et $n \in \mathbb{N}$, $R_n(x) \geq \dfrac{(n+1)^{1-x}}{x - 1}$. Déduis-en que la convergence n'est pas uniforme sur $]1, +\infty[$, et que $\zeta(x) \to +\infty$ quand $x \to 1^+$.

## Indices
1. Pour $x \geq a$ et $n \geq 1$, compare $n^{-x}$ et $n^{-a}$.
2. Pour la continuité en un point $x_0 > 1$, choisis $a$ entre $1$ et $x_0$.
3. Pour la question 2, écris $n^{-x} = n^{-2} \cdot n^{-(x-2)}$ pour $x \geq 2$ et $n \geq 2$.
4. Pour la question 3, compare $k^{-x}$ à $\int_k^{k+1} t^{-x}\,\mathrm{d}t$.

## Étape clé
Comprendre que la convergence normale sur chaque $[a, +\infty[$ suffit pour la continuité sur $]1, +\infty[$, même si la convergence n'est pas uniforme sur $]1, +\infty[$ tout entier.

## Corrigé
**1.** Pour $x \geq a$ et $n \geq 1$, $n^x \geq n^a$ (car $n \geq 1$), donc $0 < \frac{1}{n^x} \leq \frac{1}{n^a}$. Le majorant est indépendant de $x$ et $\sum \frac{1}{n^a}$ converge (série de Riemann, $a > 1$) : convergence normale sur $[a, +\infty[$, donc uniforme.

Les fonctions $x \mapsto n^{-x} = e^{-x \ln n}$ sont continues. La somme $\zeta$ est donc continue sur $[a, +\infty[$ pour tout $a > 1$. Si $x_0 > 1$, on prend $a = \frac{1 + x_0}{2}$ : $\zeta$ est continue sur $[a, +\infty[$, qui contient un voisinage de $x_0$, donc $\zeta$ est continue en $x_0$.

**2.** Pour $x \geq 2$ et $n \geq 2$, $n^{-x} = n^{-2}\,n^{-(x-2)} \leq n^{-2}\,2^{-(x-2)}$. Donc
$$
0 \leq \zeta(x) - 1 = \sum_{n=2}^{+\infty} \frac{1}{n^x} \leq 2^{2-x} \sum_{n=2}^{+\infty} \frac{1}{n^2} \xrightarrow[x \to +\infty]{} 0.
$$
(On peut aussi appliquer le théorème de la double limite : convergence uniforme sur $[2, +\infty[$, et $n^{-x}$ tend vers $1$ si $n = 1$, vers $0$ si $n \geq 2$.)

**3.** Soit $x > 1$. Pour $k \geq 1$ et $t \in [k, k+1]$, $t^{-x} \leq k^{-x}$, donc $\int_k^{k+1} t^{-x}\,\mathrm{d}t \leq k^{-x}$. Pour $N > n$, en sommant de $k = n+1$ à $N$ :
$$
\sum_{k=n+1}^{N} \frac{1}{k^x} \geq \int_{n+1}^{N+1} t^{-x}\,\mathrm{d}t = \frac{(n+1)^{1-x} - (N+1)^{1-x}}{x - 1}.
$$
Quand $N \to +\infty$, $(N+1)^{1-x} \to 0$ car $1 - x < 0$ : $R_n(x) \geq \dfrac{(n+1)^{1-x}}{x-1}$.

À $n$ fixé, quand $x \to 1^+$, $(n+1)^{1-x} \to 1$ et $\frac{1}{x-1} \to +\infty$ : $R_n(x) \to +\infty$. Donc $\sup_{x > 1} |R_n(x)| = +\infty$ pour tout $n$ : la suite des restes ne converge pas uniformément vers $0$ sur $]1, +\infty[$, la convergence n'est pas uniforme sur cet intervalle.

Enfin, avec $n = 0$ : $\zeta(x) = R_0(x) \geq \frac{1}{x-1} \to +\infty$ quand $x \to 1^+$.

## Erreurs fréquentes
- Affirmer la convergence normale sur $]1, +\infty[$ en majorant par $\frac{1}{n^x}$ : ce majorant dépend de $x$.
- Croire que la continuité sur $]1, +\infty[$ exige la convergence uniforme sur $]1, +\infty[$ : la continuité est locale.
- Écrire l'inégalité de comparaison série-intégrale dans le mauvais sens (la fonction $t \mapsto t^{-x}$ est décroissante).
