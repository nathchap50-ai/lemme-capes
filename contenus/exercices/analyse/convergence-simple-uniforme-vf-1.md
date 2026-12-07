---
id: convergence-simple-uniforme-vf-1
type: vrai-faux
titre: "Produit de deux suites uniformément convergentes"
notions: [convergence-simple-uniforme]
geste: verifier-hypotheses
difficulte: 2
duree: 15
profils: []
confusions: []
reponse: faux
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $I$ un intervalle de $\mathbb{R}$, $(f_n)$ et $(g_n)$ deux suites de fonctions de $I$ dans $\mathbb{R}$ qui convergent uniformément sur $I$ vers $f$ et $g$ respectivement. L'assertion suivante est-elle vraie ou fausse ? Justifie.

« La suite $(f_n g_n)$ converge uniformément vers $fg$ sur $I$. »

## Indices
1. Écris $f_n g_n - fg = (f_n - f)\,g_n + f\,(g_n - g)$.
2. Que faut-il savoir sur $f$ et $g_n$ pour majorer chaque terme indépendamment de $x$ ?
3. Cherche un contre-exemple sur $\mathbb{R}$ avec des fonctions non bornées, par exemple $f_n(x) = x + \frac1n$.

## Étape clé
La décomposition $f_n g_n - fg = (f_n - f)g_n + f(g_n - g)$ montre que tout repose sur le caractère borné de $f$ et de $g$ ; sur $\mathbb{R}$, $f_n = g_n = x + \frac1n$ fournit un contre-exemple.

## Corrigé
**Faux.** Sur $I = \mathbb{R}$, posons $f_n(x) = g_n(x) = x + \frac1n$ et $f(x) = g(x) = x$.

- $\lvert f_n(x) - f(x)\rvert = \frac1n$ pour tout $x$ : la convergence de $(f_n)$ et de $(g_n)$ est uniforme sur $\mathbb{R}$.
- $f_n(x)g_n(x) - x^2 = \frac{2x}{n} + \frac{1}{n^2}$. Pour $x_n = n$, cette différence vaut $2 + \frac{1}{n^2} \geq 2$ : elle ne tend pas vers $0$, donc $(f_n g_n)$ ne converge pas uniformément vers $x \mapsto x^2$ sur $\mathbb{R}$. Elle converge pourtant simplement.

**Ce qui est vrai : si $f$ et $g$ sont bornées sur $I$**, la conclusion est juste. Notons $\|\cdot\|$ la norme infinie sur $I$. Pour $n$ assez grand, $\|g_n - g\| \leq 1$, donc $g_n$ est bornée et $\|g_n\| \leq \|g\| + 1$. Alors
$$
\|f_n g_n - fg\| \leq \|f_n - f\|\,\|g_n\| + \|f\|\,\|g_n - g\| \leq \|f_n - f\|\,(\|g\| + 1) + \|f\|\,\|g_n - g\| \xrightarrow[n\to+\infty]{} 0 .
$$
En particulier, dans le contre-exemple, la convergence de $(f_n g_n)$ est uniforme sur tout segment $[-A, A]$.

## Erreurs fréquentes
- Écrire $\|f_n g_n - fg\| \leq \|f_n - f\|\,\|g_n\| + \|f\|\,\|g_n - g\|$ sans vérifier que $\|f\|$ et $\|g_n\|$ sont finis.
- Croire que des fonctions uniformément convergentes sont automatiquement bornées : $f_n - f$ l'est à partir d'un certain rang, pas $f_n$.
- Donner un contre-exemple qui ne converge même pas uniformément au départ.
