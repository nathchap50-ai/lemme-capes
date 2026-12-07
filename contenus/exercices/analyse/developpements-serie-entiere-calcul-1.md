---
id: developpements-serie-entiere-calcul-1
type: calcul
titre: "Développement de ln(1 + x + x²)"
notions: [developpements-serie-entiere]
geste: appliquer
difficulte: 2
duree: 20
profils: []
confusions: [rayon-ensemble-de-convergence]
reponse: 'a_n = \frac1n \text{ si } 3 \nmid n, \quad a_n = -\frac2n \text{ si } 3 \mid n \ (n \geq 1), \quad R = 1'
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $f(x) = \ln(1 + x + x^2)$, définie sur $\mathbb{R}$. Montre que $f$ est développable en série entière sur $]-1,1[$, donne ses coefficients $a_n$ et le rayon de convergence $R$ du développement.

## Indices
1. Multiplie $1 + x + x^2$ par $1 - x$.
2. Pour $x \in \,]-1,1[$, écris $f(x)$ comme une différence de deux logarithmes dont tu connais le développement.
3. Le développement de $\ln(1 - x^3)$ ne contient que des puissances multiples de $3$.

## Étape clé
Pour $x \neq 1$, $1 + x + x^2 = \frac{1 - x^3}{1 - x}$, donc $f(x) = \ln(1 - x^3) - \ln(1 - x)$ sur $]-1,1[$ : deux développements usuels, l'un lacunaire.

## Corrigé
Pour $x \in \,]-1,1[$, $1 - x > 0$ et $1 - x^3 > 0$, et $(1 - x)(1 + x + x^2) = 1 - x^3$. Donc
$$
f(x) = \ln(1 - x^3) - \ln(1 - x) .
$$
Pour $u \in \,]-1,1[$, $-\ln(1 - u) = \sum_{n \geq 1} \frac{u^n}{n}$. Pour $x \in \,]-1,1[$, on a $x^3 \in \,]-1,1[$, d'où
$$
-\ln(1 - x) = \sum_{n=1}^{+\infty} \frac{x^n}{n}, \qquad \ln(1 - x^3) = -\sum_{k=1}^{+\infty} \frac{x^{3k}}{k} = -\sum_{k=1}^{+\infty} \frac{3\,x^{3k}}{3k} .
$$
En additionnant ces deux séries convergentes, le coefficient de $x^n$ ($n \geq 1$) vaut
$$
a_n = \frac1n \ \text{ si } 3 \nmid n, \qquad a_n = \frac1n - \frac3n = -\frac2n \ \text{ si } 3 \mid n,
$$
et $a_0 = 0 = f(0)$. Ainsi $f(x) = \sum_{n \geq 1} a_n x^n$ pour tout $x \in \,]-1,1[$.

**Rayon.** $\frac1n \leq \lvert a_n\rvert \leq \frac2n$ et $\sum \frac{x^n}{n}$ a pour rayon $1$ : par comparaison, $R = 1$.

**Vérification.** $f(x) = x + \frac{x^2}{2} - \frac{2x^3}{3} + \cdots$ ; le développement limité direct, $\ln(1+u) = u - \frac{u^2}{2} + \frac{u^3}{3} + o(u^3)$ avec $u = x + x^2$, donne $x + x^2 - \frac{x^2 + 2x^3}{2} + \frac{x^3}{3} + o(x^3) = x + \frac{x^2}{2} - \frac{2x^3}{3} + o(x^3)$.

**Remarque.** $f$ est définie et $C^\infty$ sur $\mathbb{R}$, mais l'égalité avec la série n'a lieu que sur $]-1,1[$ : pour $\lvert x\rvert > 1$, la série diverge. Les zéros complexes de $1 + x + x^2$, $e^{\pm 2i\pi/3}$, sont de module $1$.

## Erreurs fréquentes
- Composer $\ln(1+u)$ avec $u = x + x^2$ : on obtient bien un développement, mais seulement là où $\lvert x + x^2\rvert < 1$, et il faut encore justifier le réarrangement des termes.
- Oublier que $\ln(1 - x^3)$ contribue au coefficient $a_n$ seulement pour $n$ multiple de $3$.
- Écrire $R = \mathbb{R}$ ou $R = +\infty$ parce que $f$ est définie sur $\mathbb{R}$.
