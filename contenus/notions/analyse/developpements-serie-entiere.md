---
id: developpements-serie-entiere
titre: "Développements en série entière des fonctions usuelles"
domaine: analyse
programmes: [licence, specifique-bac5]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[series-entieres-regularite]]", "[[taylor-reste-integral]]"]
ouvre_sur: []
voir_aussi: ["[[dl-usuels]]", "[[fonction-exponentielle]]", "[[fonctions-trigonometriques-reciproques]]"]
origine: lemme
relecture: a-relire
---

# Développements en série entière des fonctions usuelles

## Définition

Soit $r > 0$ et $f$ une fonction définie sur $]-r, r[$, à valeurs réelles ou complexes. On dit que $f$ est **développable en série entière** (DSE) sur $]-r, r[$ s'il existe une série entière $\sum a_n x^n$, de rayon $R \geq r$, telle que
$$
\forall x \in \,]-r, r[, \quad f(x) = \sum_{n=0}^{+\infty} a_n x^n.
$$
Alors $f$ est de classe $C^\infty$ sur $]-r, r[$ et $a_n = \dfrac{f^{(n)}(0)}{n!}$ ([[series-entieres-regularite]]) : le développement est unique, c'est la **série de Taylor** de $f$ en $0$.

## Énoncé

**Critère par le reste de Taylor.** Soit $f$ de classe $C^\infty$ sur $]-r, r[$. Alors $f$ est DSE sur $]-r, r[$ si et seulement si, pour tout $x \in \,]-r, r[$,
$$
f(x) - \sum_{k=0}^{n} \frac{f^{(k)}(0)}{k!} x^k \xrightarrow[n \to +\infty]{} 0.
$$
C'est le cas, par l'inégalité de Taylor-Lagrange, s'il existe $M$ tel que $|f^{(n)}(t)| \leq M$ pour tout $n$ et tout $t \in \,]-r, r[$.

**Développements usuels.**

| Fonction | Développement | Rayon | Validité |
|---|---|---|---|
| $e^x$ | $\sum_{n \geq 0} \frac{x^n}{n!}$ | $+\infty$ | $\mathbb{R}$ |
| $\cos x$ | $\sum_{n \geq 0} (-1)^n \frac{x^{2n}}{(2n)!}$ | $+\infty$ | $\mathbb{R}$ |
| $\sin x$ | $\sum_{n \geq 0} (-1)^n \frac{x^{2n+1}}{(2n+1)!}$ | $+\infty$ | $\mathbb{R}$ |
| $\operatorname{ch} x$, $\operatorname{sh} x$ | $\sum \frac{x^{2n}}{(2n)!}$, $\sum \frac{x^{2n+1}}{(2n+1)!}$ | $+\infty$ | $\mathbb{R}$ |
| $\frac{1}{1-x}$ | $\sum_{n \geq 0} x^n$ | $1$ | $]-1,1[$ |
| $\ln(1+x)$ | $\sum_{n \geq 1} (-1)^{n-1} \frac{x^n}{n}$ | $1$ | $]-1,1[$ |
| $\arctan x$ | $\sum_{n \geq 0} (-1)^n \frac{x^{2n+1}}{2n+1}$ | $1$ | $]-1,1[$ |
| $(1+x)^\alpha$, $\alpha \in \mathbb{R} \setminus \mathbb{N}$ | $1 + \sum_{n \geq 1} \frac{\alpha(\alpha-1)\cdots(\alpha-n+1)}{n!} x^n$ | $1$ | $]-1,1[$ |

Pour $\alpha \in \mathbb{N}$, la formule du binôme donne un polynôme, valable sur $\mathbb{R}$.

**Méthodes.** (1) Majorer le reste de Taylor ($\exp$, $\sin$, $\cos$). (2) Intégrer ou dériver terme à terme un développement connu ($\ln$, $\arctan$). (3) Trouver une équation différentielle linéaire vérifiée par $f$, chercher une solution DSE et conclure par unicité ($(1+x)^\alpha$). (4) Opérations : combinaison linéaire, produit, décomposition en éléments simples.

## Hypothèses à vérifier

- **$C^\infty$ ne suffit pas.** La fonction $f$ définie par $f(x) = e^{-1/x^2}$ pour $x \neq 0$ et $f(0) = 0$ est de classe $C^\infty$ sur $\mathbb{R}$ et vérifie $f^{(n)}(0) = 0$ pour tout $n$. Sa série de Taylor en $0$ est nulle, de rayon $+\infty$, mais $f(x) > 0$ pour $x \neq 0$ : $f$ n'est DSE sur aucun intervalle $]-r, r[$.
- **Le domaine de validité peut être plus petit que le domaine de la fonction.** $x \mapsto \frac{1}{1+x^2}$ est définie et $C^\infty$ sur $\mathbb{R}$, mais son développement $\sum (-1)^n x^{2n}$ a pour rayon $1$ : l'égalité n'a lieu que sur $]-1,1[$. De même, $\ln(1+x)$ est définie sur $]-1, +\infty[$, et son développement ne vaut pas en $x = 2$, où la série diverge grossièrement.
- **Un DL à tout ordre n'est pas un DSE.** La fonction $e^{-1/x^2}$ a, en $0$, un DL nul à tout ordre. Le DL décrit $f$ quand $x \to 0$ à $n$ fixé ; le DSE est une égalité, à $x$ fixé, avec la somme d'une série quand $n \to +\infty$.

## Démonstration

**Exponentielle.** Par la formule de Taylor avec reste intégral ([[taylor-reste-integral]]) appliquée à $\exp$ entre $0$ et $x$ :
$$
e^x - \sum_{k=0}^{n} \frac{x^k}{k!} = \int_0^x \frac{(x-t)^n}{n!} e^t\,\mathrm{d}t, \qquad \left| \int_0^x \frac{(x-t)^n}{n!} e^t\,\mathrm{d}t \right| \leq e^{|x|} \frac{|x|^{n+1}}{(n+1)!} \xrightarrow[n \to +\infty]{} 0,
$$
car $\frac{|x|^{n+1}}{(n+1)!}$ est le terme général d'une série convergente. Même méthode pour $\sin$ et $\cos$, dont toutes les dérivées sont bornées par $1$.

**Logarithme et arc tangente.** Pour $|t| < 1$, $\frac{1}{1+t} = \sum (-1)^n t^n$ et $\frac{1}{1+t^2} = \sum (-1)^n t^{2n}$. Pour $x \in \,]-1,1[$, on intègre terme à terme sur le segment d'extrémités $0$ et $x$ ([[series-entieres-regularite]]) : on obtient $\ln(1+x)$ et $\arctan x$.

**Puissance $\alpha$.** Soit $a_0 = 1$ et $a_{n+1} = \frac{\alpha - n}{n+1} a_n$, ce qui donne les coefficients du tableau. Si $\alpha \notin \mathbb{N}$, les $a_n$ sont non nuls et $\left|\frac{a_{n+1}}{a_n}\right| = \frac{|\alpha - n|}{n+1} \to 1$ : rayon $1$. La somme $S$ vérifie $(1+x)S'(x) = \alpha S(x)$ sur $]-1,1[$ : le coefficient de $x^n$ dans $(1+x)S'$ est $(n+1)a_{n+1} + n a_n = (\alpha - n)a_n + n a_n = \alpha a_n$. Alors $\left(S(x)(1+x)^{-\alpha}\right)' = (1+x)^{-\alpha-1}\left((1+x)S'(x) - \alpha S(x)\right) = 0$, donc $S(x) = S(0)(1+x)^\alpha = (1+x)^\alpha$.

**Le contre-exemple $e^{-1/x^2}$ (esquisse).** Par récurrence, pour $x \neq 0$, $f^{(n)}(x) = P_n\!\left(\frac1x\right) e^{-1/x^2}$ avec $P_n$ polynomiale. Par croissances comparées, $f^{(n)}(x) \to 0$ quand $x \to 0$ ; le théorème de la [[limite-de-la-derivee]] donne alors, de proche en proche, $f^{(n)}(0) = 0$.

## Exemples et contre-exemples

- **Fraction rationnelle.** $\frac{1}{(1-x)(2-x)} = \frac{1}{1-x} - \frac{1}{2-x}$ et $\frac{1}{2-x} = \frac12 \cdot \frac{1}{1 - x/2} = \sum_{n \geq 0} \frac{x^n}{2^{n+1}}$ pour $|x| < 2$. D'où, pour $|x| < 1$, $\frac{1}{(1-x)(2-x)} = \sum_{n \geq 0} \left(1 - \frac{1}{2^{n+1}}\right) x^n$, rayon $1$.
- **Racine carrée.** Avec $\alpha = \frac12$ : $\sqrt{1+x} = 1 + \frac{x}{2} - \frac{x^2}{8} + \frac{x^3}{16} - \cdots$ sur $]-1,1[$.
- **Valeurs numériques.** $e = \sum_{n \geq 0} \frac{1}{n!}$ et $e^{-1} = \sum_{n \geq 0} \frac{(-1)^n}{n!}$. La seconde intervient dans le problème des dérangements : la proportion de permutations de $\llbracket 1, n \rrbracket$ sans point fixe tend vers $e^{-1}$.

## Erreurs classiques

- **Confondre développement limité et développement en série entière.** Le rapport du jury bac+3 2026 (exercice 2, question 4) le relève.
- **Oublier le rayon ou le domaine de validité.** Le rapport du même jury (question 1) signale de nombreux rayons faux pour l'exponentielle (souvent $1$) et des rayons donnés sous forme d'intervalle.
- **Écrire le développement de $\ln(1+x)$ en partant de $n = 0$**, ou se tromper de signe pour $\ln(1-x) = -\sum_{n \geq 1} \frac{x^n}{n}$.
- **Oublier le dénominateur $2n+1$ dans $\arctan$**, ou écrire $x^{2n}$ au lieu de $x^{2n+1}$ (un contrôle : $\arctan$ est impaire).
- **Croire qu'une fonction $C^\infty$ est toujours somme de sa série de Taylor.**

## À l'oral

La notion n'est pas au programme du lycée.

- **Leçon 33 (fonctions exponentielles)** : savoir que $e^x = \sum \frac{x^n}{n!}$ permet de justifier des approximations de $e$ (algorithme de calcul de $\sum_{k \leq n} \frac{1}{k!}$ en lien avec la **leçon 41**) et de répondre au jury sur la définition de l'exponentielle.
- **Leçon 38 (calculs approchés)** : $\frac{\pi}{4} = \arctan 1$ et la série de Leibniz $\sum \frac{(-1)^n}{2n+1}$ ; ou $\int_0^1 e^{-t^2}\,\mathrm{d}t$ par intégration terme à terme, avec majoration de l'erreur par le critère des séries alternées.
- **Leçon 01 ou 02 (dénombrement, probabilités)** : les dérangements et la limite $e^{-1}$.
- **Leçon 43 (approche historique)** : Newton et la série du binôme généralisé, Leibniz et la série de $\frac{\pi}{4}$.

**Oral 1 bac+3.** Connaître le tableau (avec rayons et intervalles de validité), démontrer le développement de l'exponentielle par le reste intégral, obtenir $\ln(1+x)$ et $\arctan$ par intégration, et donner le contre-exemple $e^{-1/x^2}$.

## Pour aller plus loin

Par le théorème d'Abel radial, les développements de $\ln(1+x)$ et de $\arctan x$ restent valables en $x = 1$ (et en $x = -1$ pour $\arctan$) : $\ln 2 = \sum_{n \geq 1} \frac{(-1)^{n-1}}{n}$ et $\frac{\pi}{4} = \sum_{n \geq 0} \frac{(-1)^n}{2n+1}$.
