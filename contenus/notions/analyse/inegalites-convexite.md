---
id: inegalites-convexite
titre: "Inégalités de convexité"
domaine: analyse
programmes: [licence, specifique-bac5, lycee]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[convexite]]"]
ouvre_sur: []
voir_aussi: ["[[fonction-exponentielle]]", "[[fonction-logarithme]]", "[[fonctions-trigonometriques]]", "[[cauchy-schwarz]]"]
origine: lemme
relecture: a-relire
---

## Énoncé

Soit $I$ un intervalle de $\mathbb{R}$ et $f : I \to \mathbb{R}$ une fonction **convexe** sur $I$, c'est-à-dire : pour tous $x, y \in I$ et tout $t \in [0,1]$, $f(tx + (1-t)y) \leq t f(x) + (1-t) f(y)$.

**1. Position par rapport aux cordes.** Pour $a < b$ dans $I$ et $x \in [a,b]$ :
$$
f(x) \leq f(a) + \frac{f(b)-f(a)}{b-a}(x-a).
$$
Sur $[a,b]$, la courbe est **sous** la corde ; en dehors de $[a,b]$ (dans $I$), elle est au-dessus de la droite qui la prolonge.

**2. Position par rapport aux tangentes.** Si de plus $f$ est dérivable sur $I$, alors pour tous $a, x \in I$ :
$$
f(x) \geq f(a) + f'(a)(x-a).
$$

**3. Inégalité de Jensen (forme discrète).** Pour $n \geq 1$, $x_1, \dots, x_n \in I$ et des réels $\lambda_1, \dots, \lambda_n$ **positifs** de somme $1$ :
$$
f\left(\sum_{i=1}^{n} \lambda_i x_i\right) \leq \sum_{i=1}^{n} \lambda_i f(x_i).
$$
Pour $f$ concave, toutes les inégalités sont renversées.

**Inégalités usuelles qui en découlent.**
- $e^x \geq 1 + x$ pour tout $x \in \mathbb{R}$ ($\exp$ convexe, tangente en $0$).
- $\ln(1+x) \leq x$ pour tout $x > -1$, ou encore $\ln x \leq x - 1$ pour $x > 0$ ($\ln$ concave, tangente en $1$).
- $\sin x \leq x$ pour $x \geq 0$ ($\sin$ concave sur $[0,\pi]$, tangente en $0$ ; au-delà de $\pi$, $\sin x \leq 1 < x$).
- **Inégalité de Jordan** : $\frac{2}{\pi}x \leq \sin x$ pour $x \in [0, \frac{\pi}{2}]$ (corde de $\sin$ entre $0$ et $\frac{\pi}{2}$).
- **Inégalité arithmético-géométrique** : pour $x_1, \dots, x_n > 0$, $\sqrt[n]{x_1 \cdots x_n} \leq \dfrac{x_1 + \dots + x_n}{n}$.

## Hypothèses à vérifier

- **Les points doivent être dans l'intervalle où $f$ est convexe.** $f : x \mapsto x^3$ est convexe sur $[0, +\infty[$ seulement. Sa tangente en $1$ est $y = 3x - 2$, et $x^3 - (3x-2) = (x-1)^2(x+2)$, qui est strictement négatif pour $x < -2$ : en $x = -3$, $f(-3) = -27 < -11$. La courbe passe sous la tangente.
- **Les coefficients de Jensen doivent être positifs.** Avec $f(x) = x^2$, $\lambda_1 = 2$, $\lambda_2 = -1$ (somme $1$), $x_1 = 1$, $x_2 = 0$ : $f(2 \cdot 1 - 0) = 4$ alors que $2f(1) - f(0) = 2$. L'inégalité est fausse.
- **La somme des coefficients doit valoir $1$.** Avec $f(x) = x^2 - 1$, $\lambda_1 = \lambda_2 = 1$ (somme $2$) et $x_1 = x_2 = 0$ : $f(\lambda_1 x_1 + \lambda_2 x_2) = f(0) = -1$, alors que $\lambda_1 f(x_1) + \lambda_2 f(x_2) = -2$. L'inégalité est fausse.
- **Inégalité de Jordan : seulement sur $[0, \frac{\pi}{2}]$.** En $x = \pi$, $\sin \pi = 0 < 2 = \frac{2}{\pi}\pi$.
- **$\sin x \leq x$ : seulement pour $x \geq 0$.** En $x = -\frac{\pi}{2}$, $\sin x = -1 > -\frac{\pi}{2}$.

## Démonstration

**Cordes.** Pour $x \in [a,b]$, on écrit $x = ta + (1-t)b$ avec $t = \frac{b-x}{b-a} \in [0,1]$. La définition donne $f(x) \leq t f(a) + (1-t) f(b) = f(a) + (1-t)(f(b) - f(a))$, et $1 - t = \frac{x-a}{b-a}$.

**Tangentes.** On admet la caractérisation : $f$ dérivable est convexe sur $I$ si et seulement si $f'$ est croissante sur $I$ ([[convexite]]). Posons $g(x) = f(x) - f(a) - f'(a)(x-a)$. Alors $g'(x) = f'(x) - f'(a)$ est négative pour $x \leq a$ et positive pour $x \geq a$ ; d'après [[sens-de-variation-derivee]], $g$ est décroissante puis croissante sur $I$, donc $g(x) \geq g(a) = 0$.

**Jensen, par récurrence sur $n$.** Le cas $n = 1$ est trivial, le cas $n = 2$ est la définition. Supposons le résultat vrai au rang $n$ et prenons $\lambda_1, \dots, \lambda_{n+1} \geq 0$ de somme $1$. Si $\lambda_{n+1} = 1$, les autres sont nuls et c'est immédiat. Sinon, $\mu = 1 - \lambda_{n+1} > 0$ et
$$
\sum_{i=1}^{n+1} \lambda_i x_i = \mu\, y + \lambda_{n+1} x_{n+1}, \qquad y = \sum_{i=1}^{n} \frac{\lambda_i}{\mu} x_i .
$$
Les $\frac{\lambda_i}{\mu}$ sont positifs de somme $1$, donc $y \in I$ (un intervalle est stable par moyenne pondérée) et l'hypothèse de récurrence donne $f(y) \leq \sum_{i \leq n} \frac{\lambda_i}{\mu} f(x_i)$. Le cas $n = 2$ appliqué à $y$ et $x_{n+1}$ conclut.

**Inégalité arithmético-géométrique.** $\ln$ est concave sur $]0, +\infty[$ (sa dérivée $x \mapsto \frac1x$ est décroissante). Jensen avec $\lambda_i = \frac1n$ donne $\ln\left(\frac{1}{n}\sum x_i\right) \geq \frac1n \sum \ln x_i = \ln \sqrt[n]{x_1 \cdots x_n}$, et l'on conclut par croissance de $\exp$.

## Exemples et contre-exemples

- **$\left(1 + \frac1n\right)^n \leq e$ pour $n \geq 1$** : de $1 + x \leq e^x$ avec $x = \frac1n$, puis élévation à la puissance $n$ (les deux membres sont positifs).
- **Minoration du logarithme.** En appliquant $\ln y \leq y - 1$ à $y = \frac{1}{1+x}$ pour $x > -1$ : $-\ln(1+x) \leq -\frac{x}{1+x}$, d'où l'encadrement $\frac{x}{1+x} \leq \ln(1+x) \leq x$.
- **Inégalité de Young** : pour $a, b > 0$ et $p, q > 1$ avec $\frac1p + \frac1q = 1$, la concavité de $\ln$ donne $\ln\left(\frac{a^p}{p} + \frac{b^q}{q}\right) \geq \frac1p \ln a^p + \frac1q \ln b^q = \ln(ab)$, donc $ab \leq \frac{a^p}{p} + \frac{b^q}{q}$. Pour $p = q = 2$ : $ab \leq \frac{a^2+b^2}{2}$.
- **Point d'inflexion.** $\sin$ change de convexité en $0$ : la courbe traverse sa tangente $y = x$. Aucune inégalité « tangente » ne vaut sur tout $\mathbb{R}$.

## Erreurs classiques

- **Inverser les positions** : une fonction convexe est **sous** ses cordes et **au-dessus** de ses tangentes. L'image de la « cuvette » aide : la corde est le couvercle, la tangente est posée dessous.
- **Appliquer l'inégalité hors de l'intervalle de convexité**, en particulier pour une fonction qui a un point d'inflexion ($x^3$, $\sin$, $\arctan$).
- **Oublier les hypothèses de Jensen** : poids positifs et de somme $1$, points dans $I$.
- **Démontrer $e^x \geq 1+x$ « par convexité » dans un problème où la convexité de $\exp$ n'est pas encore établie.** Le rapport du jury bac+3 2026 accepte les deux méthodes (convexité ou étude de $x \mapsto e^x - 1 - x$) ; encore faut-il que la convexité ait été justifiée ($\exp'' = \exp > 0$).

## À l'oral

- **Leçon 35 (fonctions convexes)** : les inégalités sont la principale motivation de la notion. Au lycée (terminale spécialité), on se limite à $f$ deux fois dérivable, à la position par rapport aux tangentes et aux cordes, et aux points d'inflexion. Un développement possible : la position par rapport aux tangentes, puis l'inégalité arithmético-géométrique par Jensen (récurrence) ; ou l'inégalité de Jordan avec son interprétation graphique.
- **Leçons 33 et 34 (exponentielle, logarithme)** : $e^x \geq 1 + x$ et $\ln x \leq x - 1$ sont des applications naturelles, et servent aux croissances comparées.
- **Leçon 11 (trigonométrie)** : $\sin x \leq x$ et l'inégalité de Jordan, appuyées sur le cercle trigonométrique.
- **Oral 1 bac+3** : sois prête à démontrer la position par rapport aux tangentes (par $g'$ et le signe de $f' - f'(a)$) et à donner un contre-exemple quand la convexité n'a lieu que sur une partie du domaine.

## Pour aller plus loin

Inégalité de Jensen intégrale : si $\varphi$ est convexe et continue sur $\mathbb{R}$ et $g$ continue sur $[0,1]$, alors $\varphi\left(\int_0^1 g\right) \leq \int_0^1 \varphi \circ g$ (on passe à la limite dans les [[sommes-de-riemann]]). Avec $\varphi(x) = x^2$, on retrouve $\left(\int_0^1 g\right)^2 \leq \int_0^1 g^2$, cas particulier de [[cauchy-schwarz]].
