---
id: derivation-suites-fonctions-demo-1
type: demonstration
titre: "Démontrer le théorème de dérivation, puis l'appliquer"
notions: [derivation-suites-fonctions]
geste: rediger-preuve
difficulte: 3
duree: 30
profils: []
confusions: []
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $I$ un intervalle de $\mathbb{R}$, $x_0 \in I$, et $(f_n)$ une suite de fonctions de classe $C^1$ sur $I$, à valeurs réelles. On suppose que $(f_n(x_0))$ converge vers un réel $\ell$ et que $(f_n')$ converge uniformément sur tout segment de $I$ vers une fonction $g$.

1. Montre que $g$ est continue sur $I$.
2. Montre que, pour tout $x \in I$, $f_n(x)$ converge vers $f(x) = \ell + \displaystyle\int_{x_0}^x g(t)\,\mathrm{d}t$.
3. En déduire que $f$ est de classe $C^1$ sur $I$ et que $f' = g$.
4. **Application.** Pour $x \in \mathbb{R}$ et $n \geq 1$, soit $f_n(x) = \displaystyle\sum_{k=1}^{n} \frac{\sin(kx)}{k^3}$. Montre que $(f_n)$ converge simplement sur $\mathbb{R}$ vers une fonction $f$ de classe $C^1$ et que $f'(x) = \displaystyle\sum_{k=1}^{+\infty} \frac{\cos(kx)}{k^2}$.

## Indices
1. Question 1 : la continuité est locale. Autour de chaque point $a$ de $I$, trouve un segment inclus dans $I$ qui contient tous les points de $I$ assez proches de $a$.
2. Question 2 : écris $f_n(x) = f_n(x_0) + \int_{x_0}^x f_n'(t)\,\mathrm{d}t$ et majore $\left|\int_{x_0}^x (f_n' - g)\right|$.
3. Question 4 : majore $\left|\sum_{k > n} \frac{\cos(kx)}{k^2}\right|$ par une quantité indépendante de $x$.

## Étape clé
Passer à la limite dans $\int_{x_0}^x f_n'$ grâce à la convergence uniforme **sur le segment d'extrémités $x_0$ et $x$**, puis reconnaître une primitive de la fonction continue $g$.

## Corrigé
**1.** Soit $a \in I$. Si $a$ n'est pas une extrémité de $I$, on choisit $\eta > 0$ tel que $[a - \eta, a + \eta] \subset I$ ; sinon, on prend un segment $[a, a + \eta] \subset I$ ou $[a - \eta, a] \subset I$ (ce qui est possible car $I$ n'est pas réduit à un point). Sur ce segment $J$, les $f_n'$ sont continues et convergent uniformément vers $g$ : $g$ est continue sur $J$, donc en $a$ (la continuité en $a$ ne dépend que des valeurs au voisinage de $a$ dans $I$, et $J$ contient un tel voisinage).

**2.** Soit $x \in I$ et $J$ le segment d'extrémités $x_0$ et $x$, inclus dans $I$. Par le théorème fondamental de l'analyse, $f_n(x) = f_n(x_0) + \int_{x_0}^x f_n'(t)\,\mathrm{d}t$. Alors
$$
\left| f_n(x) - \ell - \int_{x_0}^x g \right| \leq |f_n(x_0) - \ell| + \left|\int_{x_0}^x (f_n' - g)\right| \leq |f_n(x_0) - \ell| + |x - x_0|\,\|f_n' - g\|_{\infty, J},
$$
et les deux termes tendent vers $0$. Donc $f_n(x) \to f(x)$.

**3.** $g$ est continue sur $I$ (question 1), donc $x \mapsto \int_{x_0}^x g$ est la primitive de $g$ nulle en $x_0$ : elle est de classe $C^1$ de dérivée $g$. Ainsi $f$ est de classe $C^1$ sur $I$ et $f' = g$.

**4.** Les $f_n$ sont de classe $C^1$ sur $\mathbb{R}$, avec $f_n'(x) = \sum_{k=1}^n \frac{\cos(kx)}{k^2}$, et $f_n(0) = 0$ converge.

Pour tout $x$, $\left|\frac{\cos(kx)}{k^2}\right| \leq \frac{1}{k^2}$ et $\sum \frac{1}{k^2}$ converge : la série $\sum \frac{\cos(kx)}{k^2}$ converge absolument ; notons $g(x)$ sa somme. Alors, pour tout $x \in \mathbb{R}$,
$$
|g(x) - f_n'(x)| = \left|\sum_{k=n+1}^{+\infty} \frac{\cos(kx)}{k^2}\right| \leq \sum_{k=n+1}^{+\infty} \frac{1}{k^2},
$$
reste d'une série convergente, indépendant de $x$, qui tend vers $0$. Donc $(f_n')$ converge uniformément sur $\mathbb{R}$ vers $g$.

Les hypothèses du théorème sont réunies (avec $x_0 = 0$, $\ell = 0$) : $(f_n)$ converge simplement (et même uniformément sur tout segment) vers une fonction $f$ de classe $C^1$, avec $f' = g$, c'est-à-dire $f'(x) = \sum_{k=1}^{+\infty} \frac{\cos(kx)}{k^2}$. Par ailleurs $f(x) = \sum_{k=1}^{+\infty} \frac{\sin(kx)}{k^3}$, série qui converge absolument.

## Erreurs fréquentes
- Écrire $\lim \int f_n' = \int \lim f_n'$ sans citer la convergence uniforme sur le segment d'intégration.
- Oublier de justifier la continuité de $g$, nécessaire pour dériver $\int_{x_0}^x g$.
- Dans l'application, vérifier la convergence uniforme de $(f_n)$ au lieu de celle de $(f_n')$.
