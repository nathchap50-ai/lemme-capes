---
id: suites-generalites-calcul-1
type: calcul
titre: "À partir de quel rang la suite décroît-elle ?"
notions: [suites-generalites]
geste: appliquer
difficulte: 2
duree: 15
profils: []
confusions: []
reponse: 'n_0 = 3 \text{ et } \max_{n \geq 1} u_n = \frac{9}{8}'
origine: lemme
relecture: a-relire
---

## Énoncé
Pour tout $n \in \mathbb{N}^*$, on pose $u_n = \dfrac{n^2}{2^n}$.

1. Détermine le plus petit entier $n_0 \geq 1$ tel que la suite $(u_n)_{n\geq n_0}$ soit décroissante.
2. En déduire la plus grande valeur prise par la suite $(u_n)_{n\geq 1}$.

## Indices
1. Les termes sont strictement positifs : la méthode du quotient est permise.
2. Calcule $\dfrac{u_{n+1}}{u_n}$ et compare-le à $1$.
3. L'inégalité $(n+1)^2 \leq 2n^2$ équivaut, pour $n \geq 1$, à $n+1 \leq \sqrt2\, n$.

## Étape clé
Résoudre $(n+1)^2 \leq 2n^2$ sur les entiers sans se tromper de sens, puis vérifier à la main les premiers termes.

## Corrigé
**1.** Pour tout $n \geq 1$, $u_n > 0$ et
$$
\frac{u_{n+1}}{u_n} = \frac{(n+1)^2}{2^{n+1}} \cdot \frac{2^n}{n^2} = \frac{(n+1)^2}{2n^2}.
$$
Comme les deux membres sont positifs, $\dfrac{u_{n+1}}{u_n} \leq 1 \iff (n+1)^2 \leq 2n^2 \iff n+1 \leq \sqrt2\, n \iff n \geq \dfrac{1}{\sqrt2 - 1} = \sqrt2 + 1$.

Or $\sqrt2 + 1 \approx 2{,}414$. Donc $u_{n+1} \leq u_n$ pour tout $n \geq 3$, et même $u_{n+1} < u_n$ (l'inégalité est stricte car $\sqrt2+1$ n'est pas entier). En revanche, pour $n = 2$, le quotient vaut $\frac{9}{8} > 1$, donc $u_3 > u_2$.

Ainsi $(u_n)_{n\geq 3}$ est décroissante et $(u_n)_{n\geq 2}$ ne l'est pas : $n_0 = 3$.

Vérification : $u_1 = \frac12$, $u_2 = 1$, $u_3 = \frac98$, $u_4 = 1$, $u_5 = \frac{25}{32}$.

**2.** On a $u_1 < u_2 < u_3$, et $u_n \leq u_3$ pour tout $n \geq 3$ par décroissance. La plus grande valeur est donc $u_3 = \dfrac{9}{8}$.

## Erreurs fréquentes
- Conclure $n_0 = 2$ en arrondissant $\sqrt2+1$ par défaut.
- Oublier que la décroissance à partir de $n_0$ ne dit rien des termes d'indice inférieur : il faut comparer $u_1$, $u_2$ et $u_3$ à part.
