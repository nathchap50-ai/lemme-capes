---
id: series-entieres-regularite-calcul-1
type: calcul
titre: "Somme de x^n/(n(n+1)), jusqu'au bord"
notions: [series-entieres-regularite]
geste: appliquer
difficulte: 3
duree: 25
profils: []
confusions: []
reponse: '\sum_{n=1}^{+\infty} \frac{(-1)^n}{n(n+1)} = 1 - 2\ln 2'
origine: lemme
relecture: a-relire
---

## Énoncé
On pose, quand la série converge, $S(x) = \displaystyle\sum_{n=1}^{+\infty} \frac{x^n}{n(n+1)}$.

1. Détermine le rayon de convergence et montre que la série converge normalement sur $[-1,1]$.
2. Calcule $S(x)$ pour $x \in \,]-1,1[$, $x \neq 0$.
3. En déduire la valeur de $\displaystyle\sum_{n=1}^{+\infty} \frac{(-1)^n}{n(n+1)}$.

## Indices
1. Décompose $\frac{1}{n(n+1)}$ en éléments simples.
2. Intègre terme à terme la série géométrique pour obtenir $\sum_{n \geq 1} \frac{x^n}{n}$ sur $]-1,1[$.
3. Pour $x \neq 0$, $\sum_{n \geq 1} \frac{x^n}{n+1} = \frac1x \sum_{n \geq 1} \frac{x^{n+1}}{n+1}$.
4. Le point $x = -1$ est au bord : la formule de la question 2 n'y est pas démontrée. Utilise la continuité de $S$ sur $[-1,1]$.

## Étape clé
La convergence normale sur $[-1,1]$ rend $S$ continue sur le segment fermé : la valeur en $-1$ s'obtient comme limite en $-1^+$ de la formule valable à l'intérieur.

## Corrigé
**1.** Le quotient $\frac{n(n+1)}{(n+1)(n+2)} = \frac{n}{n+2} \to 1$ : le rayon vaut $1$. Pour $\lvert x\rvert \leq 1$, $\left\lvert\frac{x^n}{n(n+1)}\right\rvert \leq \frac{1}{n(n+1)} \leq \frac{1}{n^2}$, terme d'une série convergente indépendant de $x$ : convergence normale sur $[-1,1]$. Les termes étant continus, $S$ est continue sur $[-1,1]$.

**2.** Sur $]-1,1[$, $\frac{1}{1-t} = \sum_{n \geq 0} t^n$, et l'intégration terme à terme de $0$ à $x$ donne
$$
-\ln(1-x) = \sum_{n=0}^{+\infty} \frac{x^{n+1}}{n+1} = \sum_{n=1}^{+\infty} \frac{x^n}{n} .
$$
Comme $\frac{1}{n(n+1)} = \frac1n - \frac{1}{n+1}$ et que les deux séries obtenues convergent pour $\lvert x\rvert < 1$, on a, pour $x \in \,]-1,1[$, $x \neq 0$ :
$$
\sum_{n=1}^{+\infty} \frac{x^n}{n+1} = \frac1x\sum_{n=1}^{+\infty} \frac{x^{n+1}}{n+1} = \frac1x\bigl(-\ln(1-x) - x\bigr),
$$
d'où
$$
S(x) = -\ln(1-x) + \frac{\ln(1-x)}{x} + 1 = 1 + \frac{(1-x)\ln(1-x)}{x} .
$$
(En $0$, $S(0) = 0$, et la formule tend bien vers $1 - 1 = 0$.)

**3.** $S$ est continue en $-1$ (question 1), donc
$$
\sum_{n=1}^{+\infty} \frac{(-1)^n}{n(n+1)} = S(-1) = \lim_{x \to -1^+}\left(1 + \frac{(1-x)\ln(1-x)}{x}\right) = 1 + \frac{2\ln 2}{-1} = 1 - 2\ln 2 \approx -0{,}386 .
$$

**Contrôle.** En $x = 1$, la même continuité donne $S(1) = \lim_{x \to 1^-}\left(1 + \frac{(1-x)\ln(1-x)}{x}\right) = 1$ (croissances comparées), ce qui est bien $\sum \left(\frac1n - \frac{1}{n+1}\right) = 1$ par télescopage.

## Erreurs fréquentes
- Remplacer directement $x$ par $-1$ dans la formule de la question 2 sans justifier : les théorèmes sur les séries entières ne valent que sur $]-1,1[$, c'est la convergence normale sur $[-1,1]$ qui permet de passer à la limite.
- Séparer $\sum \frac{x^n}{n(n+1)}$ en deux séries avant de s'assurer qu'elles convergent.
- Oublier le cas $x = 0$, où l'on ne peut pas diviser par $x$.
