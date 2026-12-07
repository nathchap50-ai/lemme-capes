---
id: dl-usuels-calcul-1
type: calcul
titre: "DL d'ordre 2 de (1+x)^(1/x) et vitesse de convergence vers e"
notions: [dl-usuels]
geste: appliquer
difficulte: 2
duree: 20
profils: []
confusions: [dl-compose-sans-limite-nulle, un-puissance-infini]
reponse: '\frac{11e}{24}'
origine: lemme
relecture: a-relire
---

## Énoncé
Pour $x \in \,]-1, 0[\, \cup \,]0, +\infty[$, on pose $f(x) = (1+x)^{1/x}$.

1. Détermine le développement limité d'ordre $2$ de $f$ en $0$.
2. En déduire $\displaystyle\lim_{n \to +\infty} n^2\left(\left(1 + \frac1n\right)^n - e + \frac{e}{2n}\right)$.

## Indices
1. Écris $f(x) = \exp\left(\frac{\ln(1+x)}{x}\right)$ ; pour un DL d'ordre $2$ de l'exposant, il faut le DL de $\ln(1+x)$ à l'ordre $3$.
2. L'exposant tend vers $1$, pas vers $0$ : écris $f(x) = e \cdot e^{u(x)}$ avec $u(x) \to 0$.
3. Pour la question 2, remplace $x$ par $\frac1n$.

## Étape clé
Mettre $e$ en facteur pour composer avec le DL de $\exp$ en $0$ : $f(x) = e\cdot e^{u(x)}$ avec $u(x) = \frac{\ln(1+x)}{x} - 1 \to 0$.

## Corrigé
**1.** Pour $x$ dans le domaine, $f(x) = \exp\left(\frac{\ln(1+x)}{x}\right)$. Quand $x \to 0$, $\ln(1+x) = x - \frac{x^2}{2} + \frac{x^3}{3} + o(x^3)$, donc, en divisant par $x$,

$$
\frac{\ln(1+x)}{x} = 1 - \frac x2 + \frac{x^2}{3} + o(x^2) .
$$

L'exposant tend vers $1$ : on ne peut pas composer directement avec le DL de $\exp$ en $0$. On écrit $f(x) = e \cdot e^{u(x)}$ avec

$$
u(x) = -\frac x2 + \frac{x^2}{3} + o(x^2) \xrightarrow[x \to 0]{} 0, \qquad u(x)^2 = \frac{x^2}{4} + o(x^2) .
$$

Comme $u(x) \sim -\frac x2$, $o(u^2) = o(x^2)$, et $e^u = 1 + u + \frac{u^2}{2} + o(u^2)$ donne

$$
e^{u(x)} = 1 - \frac x2 + \frac{x^2}{3} + \frac{x^2}{8} + o(x^2) = 1 - \frac x2 + \frac{11}{24}x^2 + o(x^2) .
$$

Ainsi

$$
f(x) = e - \frac e2\,x + \frac{11e}{24}\,x^2 + o(x^2) .
$$

**2.** Écrivons le DL sous la forme $f(x) = e - \frac e2 x + \frac{11e}{24}x^2 + x^2\varepsilon(x)$ avec $\varepsilon(x) \to 0$ quand $x \to 0$. Pour $x = \frac1n \to 0$ :

$$
\left(1 + \frac1n\right)^n = e - \frac{e}{2n} + \frac{11e}{24n^2} + \frac{1}{n^2}\varepsilon\!\left(\frac1n\right),
$$

donc $n^2\left(\left(1 + \frac1n\right)^n - e + \frac{e}{2n}\right) = \frac{11e}{24} + \varepsilon\!\left(\frac1n\right) \to \dfrac{11e}{24}$.

**Remarque.** En particulier $\left(1 + \frac1n\right)^n - e \sim -\frac{e}{2n}$ : la convergence vers $e$ est lente, l'erreur est de l'ordre de $\frac1n$.

## Erreurs fréquentes
- Composer $\exp$ avec un exposant qui tend vers $1$ : $e^{1 - x/2 + \dots} \neq 1 + \left(1 - \frac x2\right) + \dots$.
- Développer $\ln(1+x)$ seulement à l'ordre $2$ : après division par $x$, on n'a plus qu'un DL d'ordre $1$ de l'exposant.
- Oublier le terme $\frac{u^2}{2} = \frac{x^2}{8} + o(x^2)$ dans le DL de $e^u$.
