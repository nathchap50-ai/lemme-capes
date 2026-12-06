---
id: applications-dl
titre: "Applications des DL : limites, étude locale, asymptotes"
domaine: analyse
programmes: [licence, specifique-bac5]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[dl-usuels]]"]
ouvre_sur: []
voir_aussi: ["[[equivalents-usuels]]", "[[tangente-approximation-affine]]", "[[extremum-local]]", "[[convexite]]"]
origine: lemme
relecture: a-relire
---

## Énoncé

Un développement limité sert à lire le comportement local d'une fonction. Dans tout ce qui suit, $f$ est définie sur un intervalle ouvert contenant $a$.

**1. Limites et équivalents.** Si $f(x) = c_p (x-a)^p + o((x-a)^p)$ avec $c_p \neq 0$, alors $f(x) \sim c_p (x-a)^p$. Pour une forme indéterminée $\frac{f}{g}$, on développe numérateur et dénominateur jusqu'à leur premier terme non nul.

**2. Tangente et position.** Si, quand $x \to a$,

$$
f(x) = c_0 + c_1(x-a) + c_p(x-a)^p + o\bigl((x-a)^p\bigr), \qquad p \geq 2,\ c_p \neq 0,
$$

alors $f$ est dérivable en $a$ avec $f(a) = c_0$, $f'(a) = c_1$, la tangente en $a$ a pour équation $y = c_0 + c_1(x-a)$, et au voisinage de $a$ :
- si $p$ est pair, la courbe reste du même côté de la tangente (au-dessus si $c_p > 0$) ;
- si $p$ est impair, la courbe traverse sa tangente en $a$ : c'est un **point d'inflexion**.

**3. Extremum.** Avec $c_1 = 0$ dans ce qui précède : si $p$ est pair, $f$ admet en $a$ un extremum local strict (minimum si $c_p > 0$, maximum si $c_p < 0$) ; si $p$ est impair, $f$ n'a pas d'extremum local en $a$.

**4. Asymptote oblique.** Si, quand $x \to +\infty$,

$$
f(x) = \alpha x + \beta + \frac{\gamma}{x^k} + o\left(\frac{1}{x^k}\right), \qquad k \geq 1,\ \gamma \neq 0,
$$

alors la droite $y = \alpha x + \beta$ est asymptote à la courbe en $+\infty$, et la courbe est au-dessus de l'asymptote pour $x$ assez grand si $\gamma > 0$, au-dessous si $\gamma < 0$. On obtient ce développement en posant $t = \frac1x$ et en faisant un DL en $0$ de $t \mapsto t\,f\!\left(\frac1t\right)$.

**5. Prolongement.** Si $f$ est définie au voisinage de $a$ sauf en $a$ et si $f(x) = c_0 + c_1(x-a) + o(x-a)$, alors $f$ se prolonge par continuité en posant $f(a) = c_0$, et le prolongement est dérivable en $a$, de dérivée $c_1$.

## Hypothèses à vérifier

- **Un terme non nul après la partie affine.** S'il n'y en a pas, on ne conclut pas. $f(x) = e^{-1/x^2}$, $f(0) = 0$, a pour tangente $y = 0$ en $0$ et tous ses DL sont nuls ; le DL ne dit rien de la position (qui est « au-dessus », mais il faut le voir autrement).
- **Un ordre suffisant.** Pour $\lim_{x \to 0}\frac{\sin x - x\cos x}{x^3}$, des DL d'ordre $2$ donnent $\frac{o(x^2)}{x^3}$, sur quoi on ne peut rien dire. Il faut aller à l'ordre $3$, celui du dénominateur.
- **Un équivalent ne donne pas d'asymptote.** $f(x) = x + \sqrt x$ vérifie $f(x) \sim x$ en $+\infty$, mais $f(x) - x = \sqrt x \to +\infty$ : pas d'asymptote. Il faut le développement jusqu'au terme constant **et** un reste qui tend vers $0$.
- **Point intérieur pour l'extremum et l'inflexion** : sinon on ne regarde qu'un côté.

## Démonstration

**Tangente et position.** Le DL d'ordre $1$ (obtenu par troncature) donne la dérivabilité en $a$ et la tangente. Ensuite

$$
f(x) - \bigl(c_0 + c_1(x-a)\bigr) = (x-a)^p\bigl(c_p + \varepsilon(x)\bigr), \qquad \varepsilon(x) \to 0.
$$

Pour $x$ assez proche de $a$, $|\varepsilon(x)| < |c_p|$, donc $c_p + \varepsilon(x)$ a le signe de $c_p$. Le signe de la différence est celui de $c_p (x-a)^p$ : constant si $p$ est pair, changeant en $a$ si $p$ est impair. Le cas de l'extremum ($c_1 = 0$) est le même calcul appliqué à $f(x) - f(a)$ ([[extremum-local]]).

**Asymptote.** $f(x) - (\alpha x + \beta) = \frac{1}{x^k}(\gamma + \varepsilon(x))$ avec $\varepsilon(x) \to 0$ : cette quantité tend vers $0$ (asymptote) et a, pour $x$ grand, le signe de $\gamma$.

## Exemples et contre-exemples

- **Limite.** $\sin x - x\cos x = \left(x - \frac{x^3}{6}\right) - \left(x - \frac{x^3}{2}\right) + o(x^3) = \frac{x^3}{3} + o(x^3)$, donc $\frac{\sin x - x\cos x}{x^3} \to \frac13$.
- **Prolongement.** $f(x) = \frac{e^x - 1}{x} = 1 + \frac x2 + \frac{x^2}{6} + o(x^2)$ : $f$ se prolonge en $0$ par $f(0) = 1$, le prolongement est dérivable avec $f'(0) = \frac12$, et la courbe est au-dessus de sa tangente $y = 1 + \frac x2$ près de $0$.
- **Point d'inflexion.** $\sin x = x - \frac{x^3}{6} + o(x^3)$ : la tangente en $0$ est $y = x$, et la courbe passe au-dessous pour $x > 0$, au-dessus pour $x < 0$.
- **Asymptote.** En $+\infty$, avec $u = \frac1x + \frac1{x^2} \to 0$ et $u^2 = \frac{1}{x^2} + o\left(\frac1{x^2}\right)$ :

$$
\sqrt{x^2 + x + 1} = x\sqrt{1 + u} = x\left(1 + \frac u2 - \frac{u^2}{8} + o(u^2)\right) = x + \frac12 + \frac{3}{8x} + o\left(\frac1x\right).
$$

L'asymptote en $+\infty$ est $y = x + \frac12$, et la courbe est au-dessus.
- **Suite.** $\left(1 + \frac1n\right)^n = \exp\left(1 - \frac{1}{2n} + O\left(\frac1{n^2}\right)\right) = e - \frac{e}{2n} + o\left(\frac1n\right)$ : la convergence vers $e$ est lente, en $\frac1n$.

## Erreurs classiques

- **Traiter $o(1)$ comme $0$**, en particulier après multiplication : $x \cdot o(1)$ est un $o(x)$, pas un $o(1)$. Écrire $\sqrt{x^2 + x + 1} = x(1 + o(1)) = x + o(1)$ conduit à la fausse asymptote $y = x$.
- **Développer à un ordre insuffisant**, puis conclure malgré un reste du même ordre que le terme cherché.
- **Additionner des équivalents** au lieu de développer : $\frac{1}{\sin^2 x} - \frac{1}{x^2}$ ne tend pas vers $0$ mais vers $\frac13$.
- **Conclure sur la position avec le seul DL d'ordre $1$** : il ne contient aucune information sur la position.
- **Oublier que les conclusions sont locales** : la position par rapport à la tangente n'est garantie qu'au voisinage de $a$.

## À l'oral

- **Leçon 30 (limites de fonctions)** : les DL servent au professeur pour concevoir et vérifier ; devant une classe de terminale, on lève les formes indéterminées par factorisation, taux d'accroissement ou croissances comparées.
- **Leçon 32 (nombre dérivé)** et **leçon 35 (fonctions convexes)** : position de la courbe par rapport à sa tangente et points d'inflexion. En terminale, un point d'inflexion est un point où la courbe traverse sa tangente, caractérisé par un changement de convexité ; l'ordre $3$ du DL en donne la raison locale.
- **Asymptotes** : en terminale on rencontre surtout les asymptotes horizontales et verticales ; une asymptote oblique s'établit en montrant $f(x) - (ax + b) \to 0$, que le DL en $\frac1x$ permet d'anticiper.
- **Oral 1 bac+3** : savoir mener une étude locale complète (tangente, position, prolongement) et justifier l'ordre choisi.

## Pour aller plus loin

Les mêmes idées s'appliquent aux courbes paramétrées : les premiers vecteurs dérivés non nuls donnent la tangente et l'allure locale (point ordinaire, inflexion, rebroussement) ([[courbes-parametrees]]).
