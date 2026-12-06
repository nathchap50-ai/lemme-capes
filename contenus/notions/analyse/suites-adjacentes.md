---
id: suites-adjacentes
titre: "Suites adjacentes"
domaine: analyse
programmes: [licence, specifique-bac5]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[limite-monotone-suites]]"]
ouvre_sur: ["[[suites-extraites]]", "[[series-alternees]]"]
voir_aussi: ["[[dichotomie]]", "[[theoreme-valeurs-intermediaires]]"]
origine: lemme
relecture: a-relire
---

## Définition

Deux suites réelles $(u_n)$ et $(v_n)$ sont **adjacentes** si l'une est croissante, l'autre décroissante, et si $v_n - u_n \to 0$.

## Énoncé

**Théorème des suites adjacentes.** Soient $(u_n)$ croissante et $(v_n)$ décroissante telles que $v_n - u_n \to 0$. Alors :

1. $u_n \leq v_n$ pour tout $n$ ;
2. $(u_n)$ et $(v_n)$ convergent vers une **même** limite $\ell$ ;
3. pour tout $n$, $u_n \leq \ell \leq v_n$, donc $|\ell - u_n| \leq v_n - u_n$ et $|v_n - \ell| \leq v_n - u_n$.

Si de plus $(u_n)$ est strictement croissante et $(v_n)$ strictement décroissante, alors $u_n < \ell < v_n$ pour tout $n$.

## Hypothèses à vérifier

- **La différence doit tendre vers $0$.** Pour $n \geq 1$, $u_n = -\frac1n$ est croissante et $v_n = 1 + \frac1n$ est décroissante, mais $v_n - u_n \to 1$ : les deux suites convergent, vers $0$ et $1$, limites distinctes.
- **La monotonie est indispensable.** $u_n = (-1)^n$ et $v_n = (-1)^n + \frac1n$ vérifient $v_n - u_n \to 0$, et aucune des deux ne converge.
- **Sens de la monotonie.** Les deux suites $\frac1n$ et $\frac2n$ sont décroissantes : elles ne sont pas adjacentes (même si elles ont ici la même limite), et l'encadrement $u_n \leq \ell \leq v_n$ ne vaut plus ($\frac1n > 0$).
- **Inégalités strictes.** Sans monotonie stricte, on n'a que des inégalités larges : les suites constantes $u_n = v_n = 0$ sont adjacentes et $u_n = \ell = v_n$.

## Démonstration

**1.** La suite $w_n = v_n - u_n$ est décroissante : $w_{n+1} - w_n = (v_{n+1} - v_n) - (u_{n+1} - u_n) \leq 0$. Elle tend vers $0$. Une suite décroissante qui converge est minorée par sa limite ([[limite-monotone-suites]]), donc $w_n \geq 0$, c'est-à-dire $u_n \leq v_n$.

**2.** Pour tout $n$, $u_n \leq v_n \leq v_0$ : $(u_n)$ est croissante et majorée par $v_0$, donc converge vers un réel $\ell$. De même $v_n \geq u_n \geq u_0$ : $(v_n)$ est décroissante et minorée, donc converge vers un réel $\ell'$. Par différence, $\ell' - \ell = \lim (v_n - u_n) = 0$.

**3.** La limite d'une suite croissante majore tous ses termes, celle d'une suite décroissante les minore : $u_n \leq \ell \leq v_n$. Si la monotonie est stricte, $u_n < u_{n+1} \leq \ell$ et $\ell \leq v_{n+1} < v_n$.

## Exemples et contre-exemples

- **Le nombre $e$.** $u_n = \displaystyle\sum_{k=0}^{n} \frac{1}{k!}$ et $v_n = u_n + \dfrac{1}{n \cdot n!}$ ($n \geq 1$) sont adjacentes : $(u_n)$ est strictement croissante, $v_{n+1} - v_n = -\dfrac{1}{n(n+1)\,(n+1)!} < 0$, et $v_n - u_n = \frac{1}{n\cdot n!} \to 0$. Leur limite commune est $e$, et l'encadrement strict $u_n < e < v_n$ permet de démontrer que $e$ est irrationnel.
- **Dichotomie.** Pour $f$ continue sur $[a,b]$ avec $f(a) \leq 0 \leq f(b)$, les bornes $(a_n)$ et $(b_n)$ de l'algorithme de dichotomie sont adjacentes ($b_n - a_n = \frac{b-a}{2^n}$) ; leur limite commune $c$ vérifie $f(c) = 0$ par continuité. C'est une démonstration du [[theoreme-valeurs-intermediaires]] et la base de la méthode [[dichotomie]].
- **Approximations décimales.** Pour $x$ réel, $a_n = \frac{\lfloor 10^n x\rfloor}{10^n}$ et $b_n = a_n + 10^{-n}$ sont adjacentes, de limite $x$.
- **Séries alternées.** Si $(a_n)$ décroît vers $0$, les sommes partielles d'indices pairs et impairs de $\sum (-1)^k a_k$ sont adjacentes ([[series-alternees]]).

## Erreurs classiques

- Oublier de vérifier que $v_n - u_n \to 0$ (ou le vérifier sans établir les monotonies).
- Démontrer $u_n \leq v_n$ en plus des hypothèses : c'est une conséquence, pas une hypothèse à vérifier (le démontrer n'est pas faux, mais ne remplace pas $v_n - u_n \to 0$).
- Affirmer $u_n < \ell < v_n$ sans monotonie stricte.
- Croire que le théorème donne la valeur de la limite : il donne son existence et un encadrement, utile pour l'approcher.

## À l'oral

- **Bac+5.** La notion ne figure pas dans les programmes actuels du lycée ; elle y est présente sans être nommée, à travers la dichotomie et les encadrements successifs. On peut l'amener dans les leçons 31 (théorème des valeurs intermédiaires, démonstration par dichotomie), 39 (résolution approchée d'équations), 41 (problèmes et algorithmes) et 43 (approche historique : encadrement de $\pi$ par Archimède avec des polygones inscrits et circonscrits). Dans une leçon de lycée, elle relève du recul du professeur, pas du cours élève. Développement possible : irrationalité de $e$.
- **Bac+3, notion mise en jeu.** Définition, démonstration complète à partir de la limite monotone, contre-exemples, et une application (dichotomie, $e$, séries alternées).

## Pour aller plus loin

Le théorème des suites adjacentes équivaut au théorème des segments emboîtés : une suite décroissante de segments $[a_n, b_n]$ dont la longueur tend vers $0$ a une intersection réduite à un point. La moyenne arithmético-géométrique de Gauss est la limite commune de deux suites adjacentes à partir du rang $1$.
