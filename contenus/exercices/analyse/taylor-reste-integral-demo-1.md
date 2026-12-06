---
id: taylor-reste-integral-demo-1
type: demonstration
titre: "Démontrer la formule de Taylor avec reste intégral"
notions: [taylor-reste-integral]
geste: rediger-preuve
difficulte: 2
duree: 25
profils: []
confusions: []
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $I$ un intervalle, $a \in I$ et, pour $n \in \mathbb{N}$, $\mathcal{P}(n)$ l'assertion : « pour toute fonction $f : I \to \mathbb{R}$ de classe $\mathcal{C}^{n+1}$ et tout $x \in I$,

$$
f(x) = \sum_{k=0}^{n} \frac{f^{(k)}(a)}{k!}(x-a)^k + \int_a^x \frac{(x-t)^n}{n!}f^{(n+1)}(t)\,\mathrm{d}t \text{ ».}
$$

1. Démontre $\mathcal{P}(n)$ pour tout $n \in \mathbb{N}$.
2. En déduire l'inégalité de Taylor-Lagrange : si $|f^{(n+1)}| \leq M$ sur le segment d'extrémités $a$ et $x$, alors $\left|f(x) - \sum_{k=0}^{n} \frac{f^{(k)}(a)}{k!}(x-a)^k\right| \leq \dfrac{M|x-a|^{n+1}}{(n+1)!}$.

## Indices
1. Pour $\mathcal{P}(0)$, pense au théorème fondamental de l'analyse.
2. Pour l'hérédité, pars d'une fonction de classe $\mathcal{C}^{n+2}$ : elle est en particulier de classe $\mathcal{C}^{n+1}$.
3. Intègre par parties le reste en dérivant $f^{(n+1)}$ et en primitivant $t \mapsto \frac{(x-t)^n}{n!}$ ; attention au signe de la primitive.
4. Pour la question 2, distingue $x \geq a$ et $x < a$, ou écris $\left|\int_a^x g\right| \leq \left|\int_a^x |g|\right|$.

## Étape clé
Le choix de la primitive $v(t) = -\frac{(x-t)^{n+1}}{(n+1)!}$ de $t \mapsto \frac{(x-t)^n}{n!}$ : elle s'annule en $t = x$, si bien que le crochet ne laisse que le terme en $a$, qui est exactement le terme suivant du polynôme de Taylor.

## Corrigé
**1. Initialisation.** Si $f$ est de classe $\mathcal{C}^1$ sur $I$, $f'$ est continue et $f$ en est une primitive, donc $\int_a^x f'(t)\,\mathrm{d}t = f(x) - f(a)$ : c'est $\mathcal{P}(0)$.

**Hérédité.** Soit $n \in \mathbb{N}$ tel que $\mathcal{P}(n)$ soit vraie, et $f$ de classe $\mathcal{C}^{n+2}$ sur $I$. Elle est de classe $\mathcal{C}^{n+1}$, donc par $\mathcal{P}(n)$ :

$$
f(x) = \sum_{k=0}^{n} \frac{f^{(k)}(a)}{k!}(x-a)^k + \int_a^x \frac{(x-t)^n}{n!}f^{(n+1)}(t)\,\mathrm{d}t.
$$

Posons, pour $t \in I$, $u(t) = f^{(n+1)}(t)$ et $v(t) = -\frac{(x-t)^{n+1}}{(n+1)!}$. Les fonctions $u$ et $v$ sont de classe $\mathcal{C}^1$ (car $f$ est de classe $\mathcal{C}^{n+2}$), avec $u' = f^{(n+2)}$ et $v'(t) = \frac{(x-t)^n}{n!}$. Par intégration par parties :

$$
\int_a^x v'(t)u(t)\,\mathrm{d}t = \bigl[v(t)u(t)\bigr]_a^x - \int_a^x v(t)u'(t)\,\mathrm{d}t = 0 + \frac{(x-a)^{n+1}}{(n+1)!}f^{(n+1)}(a) + \int_a^x \frac{(x-t)^{n+1}}{(n+1)!}f^{(n+2)}(t)\,\mathrm{d}t.
$$

En reportant, on obtient exactement $\mathcal{P}(n+1)$ pour $f$. Par récurrence, $\mathcal{P}(n)$ est vraie pour tout $n$.

**2.** Notons $R$ le reste. Si $x \geq a$, pour $t \in [a, x]$, $\left|\frac{(x-t)^n}{n!}f^{(n+1)}(t)\right| \leq M\frac{(x-t)^n}{n!}$, et par croissance de l'intégrale ($a \leq x$) :

$$
|R| \leq \int_a^x \left|\frac{(x-t)^n}{n!}f^{(n+1)}(t)\right|\mathrm{d}t \leq M\int_a^x \frac{(x-t)^n}{n!}\,\mathrm{d}t = M\left[-\frac{(x-t)^{n+1}}{(n+1)!}\right]_a^x = \frac{M(x-a)^{n+1}}{(n+1)!}.
$$

Si $x < a$, on écrit $R = -\int_x^a \frac{(x-t)^n}{n!}f^{(n+1)}(t)\,\mathrm{d}t$ et, pour $t \in [x, a]$, $|x - t|^n = (t-x)^n$ : le même calcul sur $[x, a]$ donne $|R| \leq M\int_x^a \frac{(t-x)^n}{n!}\,\mathrm{d}t = \frac{M(a-x)^{n+1}}{(n+1)!}$. Dans les deux cas, $|R| \leq \frac{M|x-a|^{n+1}}{(n+1)!}$.

## Erreurs fréquentes
- Prendre $v(t) = \frac{(x-t)^{n+1}}{(n+1)!}$ (sans le signe moins) : le signe de tout le calcul s'inverse.
- Faire la récurrence sur une fonction $f$ fixée de classe $\mathcal{C}^{n+1}$ : au rang suivant, il faut une dérivée de plus.
- Écrire $\left|\int_a^x g\right| \leq \int_a^x |g|$ sans supposer $a \leq x$.
