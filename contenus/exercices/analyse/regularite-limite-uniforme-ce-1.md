---
id: regularite-limite-uniforme-ce-1
type: contre-exemple
titre: "Double limite en +∞ : les segments ne suffisent pas"
notions: [regularite-limite-uniforme]
geste: verifier-hypotheses
difficulte: 2
duree: 15
profils: []
confusions: [uniforme-sur-segments-donc-sur-intervalle]
origine: lemme
relecture: a-relire
---

## Énoncé
Pour conclure qu'une limite de fonctions continues est continue, la convergence uniforme sur tout segment suffit. Montre qu'il n'en va pas de même pour le théorème de la double limite en $+\infty$.

1. Construis une suite $(f_n)_{n \geq 1}$ de fonctions continues sur $[0, +\infty[$ qui converge uniformément sur tout segment de $[0, +\infty[$ vers une fonction $f$, telle que chaque $f_n$ ait une limite finie $\ell_n$ en $+\infty$, que $f$ ait une limite finie $\ell$ en $+\infty$, mais que $(\ell_n)$ ne tende pas vers $\ell$.
2. Déduis-en, sans calcul de borne supérieure, que la convergence n'est pas uniforme sur $[0, +\infty[$, puis vérifie-le directement.

## Indices
1. Cherche des fonctions qui valent presque $0$ sur $[0, A]$ quand $n$ est grand, mais qui finissent par monter jusqu'à $1$ plus loin.
2. Essaie $f_n(x) = \dfrac{x}{x + n}$.
3. Pour la question 2, utilise la contraposée du théorème de la double limite.

## Étape clé
Avec $f_n(x) = \frac{x}{x+n}$, on a $0 \leq f_n \leq \frac{A}{n}$ sur $[0, A]$, alors que $f_n(x) \to 1$ quand $x \to +\infty$ : la transition de $0$ à $1$ a lieu vers $x = n$, qui part à l'infini.

## Corrigé
**1.** Posons $f_n(x) = \dfrac{x}{x + n}$ pour $x \geq 0$ et $n \geq 1$. Chaque $f_n$ est continue sur $[0, +\infty[$.

- *Convergence uniforme sur tout segment.* Soit $A > 0$. Pour $x \in [0, A]$, $0 \leq f_n(x) \leq \frac{x}{n} \leq \frac{A}{n}$, majorant indépendant de $x$ qui tend vers $0$. La suite converge donc uniformément vers $f = 0$ sur $[0, A]$, donc sur tout segment de $[0, +\infty[$.
- *Limites en $+\infty$.* Pour $n$ fixé, $f_n(x) = \dfrac{1}{1 + n/x} \to 1$ quand $x \to +\infty$ : $\ell_n = 1$. Et $f = 0$ a pour limite $\ell = 0$.

Ainsi $\lim_{n} \lim_{x \to +\infty} f_n(x) = 1 \neq 0 = \lim_{x \to +\infty} \lim_{n} f_n(x)$.

**2.** Si la convergence était uniforme sur $[0, +\infty[$, le théorème de la double limite (appliqué en l'extrémité $+\infty$) donnerait $\ell_n \to \ell$, c'est-à-dire $1 \to 0$ : absurde. La convergence n'est donc pas uniforme sur $[0, +\infty[$.

Directement : $f_n(n) = \frac12$ pour tout $n$, donc $\sup_{[0,+\infty[} \lvert f_n - f\rvert \geq \frac12$. (Ce sup vaut d'ailleurs $1$, non atteint, puisque $f_n$ croît vers $1$.)

**Bilan.** La continuité est une propriété locale : en un point $a$, seul un voisinage de $a$ compte, et un segment autour de $a$ suffit. La limite en $+\infty$ fait intervenir tout un voisinage de $+\infty$, qu'aucun segment ne contient.

## Erreurs fréquentes
- Conclure à la convergence uniforme sur $[0, +\infty[$ parce qu'elle a lieu sur chaque $[0, A]$ : $[0, +\infty[$ est une réunion **infinie** de segments.
- Oublier de vérifier que $f$ a une limite en $+\infty$.
- Croire que $f_n(n) = \frac12$ contredit la convergence simple : à $x$ fixé, $f_n(x) \to 0$.
