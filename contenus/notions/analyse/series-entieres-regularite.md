---
id: series-entieres-regularite
titre: "Somme d'une série entière : continuité, dérivation, intégration"
domaine: analyse
programmes: [licence, specifique-bac5]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[series-entieres-rayon]]", "[[series-de-fonctions]]"]
ouvre_sur: ["[[developpements-serie-entiere]]"]
voir_aussi: ["[[derivation-suites-fonctions]]", "[[derivees-successives]]"]
origine: lemme
relecture: a-relire
---

# Somme d'une série entière : continuité, dérivation, intégration

## Énoncé

Soit $\sum a_n x^n$ une série entière réelle (coefficients réels ou complexes, variable réelle) de rayon $R > 0$ (éventuellement $R = +\infty$), et $S(x) = \sum_{n=0}^{+\infty} a_n x^n$ pour $x \in \,]-R, R[$.

1. **Convergence normale sur les segments.** Pour tout $r \in [0, R[$, la série converge normalement sur $[-r, r]$. Elle ne converge pas forcément uniformément sur $]-R, R[$.
2. **Continuité.** $S$ est continue sur $]-R, R[$.
3. **Intégration terme à terme.** Pour tout $x \in \,]-R, R[$, $\int_0^x S(t)\,\mathrm{d}t = \sum_{n=0}^{+\infty} \frac{a_n}{n+1} x^{n+1}$, et cette série entière a le même rayon $R$.
4. **Dérivation terme à terme.** $S$ est de classe $C^\infty$ sur $]-R, R[$ et, pour tout $k \in \mathbb{N}$ et tout $x \in \,]-R, R[$, $S^{(k)}(x) = \sum_{n=k}^{+\infty} \frac{n!}{(n-k)!}\, a_n x^{n-k}$ ; en particulier $S'(x) = \sum_{n=1}^{+\infty} n a_n x^{n-1}$. Toutes ces séries ont le rayon $R$.
5. **Coefficients et unicité.** Pour tout $n$, $a_n = \dfrac{S^{(n)}(0)}{n!}$. Par conséquent, si deux séries entières de rayons strictement positifs ont des sommes égales sur un intervalle $]-r, r[$ avec $r > 0$, leurs coefficients sont égaux.

## Hypothèses à vérifier

- **Segments $[-r,r]$ avec $r < R$, pas l'intervalle ouvert.** Pour $\sum x^n$ ($R = 1$), $\sup_{]-1,1[} |x^n| = 1$ : le terme général ne tend pas uniformément vers $0$, il n'y a pas de convergence uniforme sur $]-1,1[$. La somme $\frac{1}{1-x}$ n'est d'ailleurs pas bornée sur $]-1,1[$.
- **Les résultats concernent l'intervalle ouvert.** $\sum_{n \geq 1} \frac{x^n}{n^2}$ a pour rayon $1$ et converge normalement sur $[-1,1]$ (terme majoré par $\frac{1}{n^2}$) : sa somme $S$ est continue sur $[-1,1]$. Mais la série dérivée $\sum \frac{x^{n-1}}{n}$ diverge en $1$, et $S$ n'est pas dérivable en $1$ : pour tout $N$, $S'(x) \geq \sum_{n=1}^{N} \frac{x^{n-1}}{n}$ sur $[0,1[$, qui tend vers $\sum_{n=1}^N \frac1n$ quand $x \to 1^-$ ; donc $S'(x) \to +\infty$, et par les accroissements finis le taux d'accroissement de $S$ en $1$ tend vers $+\infty$.
- **La formule $a_n = \frac{S^{(n)}(0)}{n!}$ suppose que la fonction est la somme d'une série entière.** Une fonction $C^\infty$ n'est pas forcément somme de sa série de Taylor (voir [[developpements-serie-entiere]]).

## Démonstration

**Point 1.** Soit $0 \leq r < R$. Pour $|x| \leq r$, $|a_n x^n| \leq |a_n| r^n$, et $\sum |a_n| r^n$ converge puisque $r < R$ ([[series-entieres-rayon]]). C'est la convergence normale sur $[-r, r]$.

**Point 2.** Les $x \mapsto a_n x^n$ sont continues. Si $x_0 \in \,]-R, R[$, on choisit $r$ avec $|x_0| < r < R$ : la convergence est uniforme sur $[-r, r]$, donc $S$ est continue sur $[-r,r]$, qui est un voisinage de $x_0$ ([[series-de-fonctions]]).

**Point 3.** Pour $x \in \,]-R, R[$, la convergence est uniforme sur le segment d'extrémités $0$ et $x$, inclus dans $[-|x|, |x|]$ : on intègre terme à terme, et $\int_0^x a_n t^n\,\mathrm{d}t = \frac{a_n}{n+1} x^{n+1}$. Le rayon est conservé (série dérivée formelle, voir [[series-entieres-rayon]]).

**Point 4.** La série dérivée $\sum n a_n x^{n-1}$ a le même rayon $R$, donc converge normalement sur tout $[-r, r]$, $r < R$. Les termes $a_n x^n$ sont de classe $C^1$ et la série converge en $0$. Le théorème de dérivation terme à terme ([[series-de-fonctions]], [[derivation-suites-fonctions]]) donne : $S$ est $C^1$ et $S' = \sum n a_n x^{n-1}$. La dérivée est à nouveau la somme d'une série entière de rayon $R$ : par récurrence, $S$ est $C^\infty$, avec la formule annoncée.

**Point 5.** En $x = 0$, tous les termes de $S^{(k)}(0)$ sont nuls sauf celui d'indice $n = k$, qui vaut $k!\,a_k$. Si $S = T$ sur $]-r, r[$, leurs dérivées successives coïncident en $0$, donc $k!\,a_k = k!\,b_k$.

## Exemples et contre-exemples

- **Sommes classiques.** De $\sum_{n \geq 0} x^n = \frac{1}{1-x}$ sur $]-1,1[$, on tire par dérivation $\sum_{n \geq 1} n x^{n-1} = \frac{1}{(1-x)^2}$, puis $\sum_{n \geq 1} n x^n = \frac{x}{(1-x)^2}$. En dérivant encore et en multipliant par $x$ : $\sum_{n \geq 1} n^2 x^n = \frac{x(1+x)}{(1-x)^3}$. En $x = \frac12$ : $\sum_{n \geq 1} \frac{n}{2^n} = 2$ et $\sum_{n \geq 1} \frac{n^2}{2^n} = 6$.
- **Parité.** Si $S$ est paire sur $]-R, R[$, alors $S(x) = S(-x) = \sum (-1)^n a_n x^n$, et l'unicité donne $a_n = (-1)^n a_n$ : les coefficients d'indice impair sont nuls.
- **Équation différentielle.** Cherchons $S$, somme d'une série entière de rayon $R > 0$, telle que $S' = S$ et $S(0) = 1$. L'unicité des coefficients dans $\sum (n+1) a_{n+1} x^n = \sum a_n x^n$ donne $a_{n+1} = \frac{a_n}{n+1}$, et $a_0 = 1$ : $a_n = \frac{1}{n!}$. Réciproquement $\sum \frac{x^n}{n!}$ a un rayon infini et convient.

## Erreurs classiques

- **« La série entière converge normalement sur $]-R, R[$. »** Seulement sur les segments $[-r, r]$ avec $r < R$.
- **Dériver terme à terme au bord** de l'intervalle de convergence.
- **Se tromper d'indice** : $S'(x) = \sum_{n \geq 1} n a_n x^{n-1}$ ; après le changement d'indice $m = n - 1$, $S'(x) = \sum_{m \geq 0} (m+1) a_{m+1} x^m$.
- **Diviser par $x$ sans exclure $x = 0$** (par exemple pour passer de $\sum n x^n$ à $\sum n x^{n-1}$).
- **Identifier des coefficients** sans avoir établi l'égalité des sommes sur un intervalle centré en $0$ de longueur non nulle.

## À l'oral

La notion n'est pas au programme du lycée. Pour le recul :

- **Leçon 03 (variables aléatoires discrètes)** : la fonction génératrice $G_X(t) = \sum_{n \geq 0} P(X = n)\,t^n$. Pour une loi de Poisson de paramètre $\lambda$, $G_X(t) = e^{\lambda(t-1)}$ (rayon infini) et $E(X) = G_X'(1) = \lambda$, $E(X(X-1)) = G_X''(1) = \lambda^2$, d'où $V(X) = \lambda$.
- **Leçon 33 (fonctions exponentielles)** : l'unique fonction égale à sa dérivée et valant $1$ en $0$ s'obtient comme somme de la série $\sum \frac{x^n}{n!}$ (exemple ci-dessus).
- **Leçon 36 (équations différentielles)** : la recherche de solutions développables en série entière (identification des coefficients) est une méthode classique de licence.

**Oral 1 bac+3.** Énoncer les quatre propriétés en précisant l'intervalle (ouvert) et le rôle de la convergence normale sur les segments ; démontrer la continuité et la dérivabilité à partir des théorèmes sur les séries de fonctions ; donner $\sum x^n$ et $\sum \frac{x^n}{n^2}$ comme exemples de ce qui se passe au bord.

## Pour aller plus loin

**Théorème d'Abel radial** : si $\sum a_n R^n$ converge ($0 < R < +\infty$), alors $S(x) \to \sum_{n=0}^{+\infty} a_n R^n$ quand $x \to R^-$. Il permet par exemple d'obtenir $\sum_{n \geq 1} \frac{(-1)^{n+1}}{n} = \ln 2$ à partir du développement de $\ln(1+x)$.
