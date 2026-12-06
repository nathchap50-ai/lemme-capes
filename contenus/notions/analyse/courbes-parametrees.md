---
id: courbes-parametrees
titre: "Courbes paramétrées du plan"
domaine: analyse
programmes: [licence, specifique-bac5]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[derivabilite]]", "[[vecteurs-plan]]"]
ouvre_sur: ["[[courbes-polaires]]", "[[longueur-arc]]"]
voir_aussi: ["[[formule-taylor-young]]", "[[representations-parametriques-espace]]", "[[fonctions-hyperboliques]]"]
origine: lemme
relecture: a-relire
---

## Définition

Le plan est muni d'un repère orthonormé $(O, \vec\imath, \vec\jmath)$. Soit $I$ un intervalle de $\mathbb{R}$ et $k \geq 1$.

- Un **arc paramétré** de classe $C^k$ est une application $f : I \to \mathbb{R}^2$, $t \mapsto M(t) = (x(t), y(t))$, avec $x$ et $y$ de classe $C^k$ sur $I$. Son **support** (la « courbe ») est l'ensemble $f(I)$ des points $M(t)$.
- Le **vecteur dérivé** en $t$ est $f'(t) = (x'(t), y'(t))$ (en cinématique : le vecteur vitesse).
- Le point de paramètre $t_0$ est **régulier** si $f'(t_0) \neq \vec 0$, **stationnaire** si $f'(t_0) = \vec 0$.
- Un **point multiple** est un point $M(t_1) = M(t_2)$ avec $t_1 \neq t_2$.

## Énoncé

**Tangente en un point régulier.** Si $f'(t_0) \neq \vec 0$, la courbe admet en $M(t_0)$ une tangente dirigée par $f'(t_0)$ : c'est la limite des sécantes $(M(t_0)M(t))$ quand $t \to t_0$. Si $x'(t_0) \neq 0$, sa pente est $\frac{y'(t_0)}{x'(t_0)}$.

**Étude locale en un point quelconque.** Supposons $f$ de classe $C^q$ et notons :
- $p$ le plus petit entier $k \geq 1$ tel que $f^{(k)}(t_0) \neq \vec 0$ ;
- $q$ le plus petit entier $k > p$ tel que $f^{(k)}(t_0)$ ne soit **pas colinéaire** à $f^{(p)}(t_0)$.

Alors la tangente en $M(t_0)$ est dirigée par $f^{(p)}(t_0)$, et l'allure locale dépend des parités de $p$ et $q$ :

| $p$ | $q$ | allure en $M(t_0)$ |
|---|---|---|
| impair | pair | point ordinaire (la courbe reste d'un côté de la tangente) |
| impair | impair | point d'inflexion (la courbe traverse la tangente) |
| pair | impair | rebroussement de première espèce |
| pair | pair | rebroussement de seconde espèce |

**Plan d'étude d'une courbe.** Domaine ; réduction par périodicité et symétries (en précisant la transformation géométrique associée) ; tableau des variations conjointes de $x$ et $y$ ; points stationnaires et leur nature ; branches infinies ; tracé.

**Branches infinies** (quand $t \to t_0$, éventuellement infini) : si $x(t) \to \pm\infty$ et $y(t) \to b$ fini, asymptote horizontale $y = b$ ; si $x(t) \to a$ fini et $y(t) \to \pm\infty$, asymptote verticale $x = a$ ; si les deux tendent vers l'infini, on étudie $\frac{y(t)}{x(t)}$ : s'il tend vers un réel $m$ et si $y(t) - m\,x(t)$ tend vers un réel $c$, la droite $y = mx + c$ est asymptote.

## Hypothèses à vérifier

- **Un point stationnaire peut avoir une tangente.** $f(t) = (t^2, t^3)$ : $f'(0) = \vec 0$, et pourtant la pente $\frac{t^3}{t^2} = t$ de la sécante $(OM(t))$ tend vers $0$ : l'axe des abscisses est tangent en $O$ (rebroussement : $p = 2$, $q = 3$).
- **Un point stationnaire n'est pas forcément un rebroussement.** $f(t) = (t^3, t^5)$ : $p = 3$, $q = 5$, c'est un point d'inflexion ; le support est la courbe de $x \mapsto x^{5/3}$ (au sens de la racine cubique réelle), qui traverse sa tangente en $O$.
- **Le paramétrage n'est pas la courbe.** $t \mapsto (\cos t, \sin t)$ et $t \mapsto (\cos 2t, \sin 2t)$ sur $[0, 2\pi]$ ont le même support, le cercle unité, parcouru une ou deux fois. La régularité dépend du paramétrage : $t \mapsto (t^3, t^3)$ a un point stationnaire en $0$ alors que son support est la droite $y = x$.
- **Pente $\frac{y'}{x'}$** : seulement si $x'(t_0) \neq 0$ ; si $x'(t_0) = 0$ et $y'(t_0) \neq 0$, la tangente est verticale.

## Démonstration

**Tangente en un point régulier.** Pour $t \neq t_0$, le vecteur $\frac{1}{t - t_0}\overrightarrow{M(t_0)M(t)}$ dirige la sécante et tend vers $f'(t_0) \neq \vec 0$. Il est donc non nul pour $t$ voisin de $t_0$, et la direction des sécantes converge vers celle de $f'(t_0)$.

**Étude locale** (esquisse). La [[formule-taylor-young]], appliquée à chaque coordonnée, donne
$$
f(t_0 + h) = f(t_0) + \sum_{k=p}^{q} \frac{h^k}{k!} f^{(k)}(t_0) + o(h^q).
$$
Pour $p \leq k < q$, $f^{(k)}(t_0)$ est colinéaire à $\vec u = f^{(p)}(t_0)$. Dans la base $(\vec u, \vec v)$ avec $\vec v = f^{(q)}(t_0)$, on obtient des coordonnées
$$
X(h) \sim \frac{h^p}{p!}, \qquad Y(h) \sim \frac{h^q}{q!} \qquad (h \to 0).
$$
Le signe de $X$ dit de quel côté de la normale on se trouve, celui de $Y$ de quel côté de la tangente. Par exemple, $p$ pair et $q$ impair : $X > 0$ des deux côtés de $t_0$ (la courbe repart en arrière), $Y$ change de signe (les deux demi-branches sont de part et d'autre de la tangente) : rebroussement de première espèce.

## Exemples et contre-exemples

- **Astroïde** $f(t) = (\cos^3 t, \sin^3 t)$, $t \in [0, 2\pi]$ : $f'(t) = 3\cos t \sin t\,(-\cos t, \sin t)$ est nul pour $t \in \frac{\pi}{2}\mathbb{Z}$. Ces quatre points stationnaires, $(\pm 1, 0)$ et $(0, \pm 1)$, sont des rebroussements de première espèce. Le support est la courbe d'équation $x^{2/3} + y^{2/3} = 1$ (au sens $|x|^{2/3} + |y|^{2/3} = 1$).
- **Hyperbole** $f(t) = \left(t + \frac1t, t - \frac1t\right)$, $t > 0$ : $x^2 - y^2 = 4$. Quand $t \to +\infty$, $\frac yx \to 1$ et $y - x = -\frac2t \to 0$ : la droite $y = x$ est asymptote.
- **Tangente** à $f(t) = (t^2 - 1, t^3 - t)$ : $f'(t) = (2t, 3t^2 - 1)$ ne s'annule jamais. Le point $(0, 0)$ est double ($t = -1$ et $t = 1$), avec deux tangentes dirigées par $(-2, 2)$ et $(2, 2)$, de pentes $-1$ et $1$.
- **Courbe représentative** : le graphe de $\varphi$ est l'arc $t \mapsto (t, \varphi(t))$, toujours régulier ($x' = 1$).

## Erreurs classiques

- **« $f'(t_0) = \vec 0$, donc pas de tangente »**, ou **« donc rebroussement »** : il faut chercher $p$ et $q$.
- **Confondre les variations de $x$ et de $y$** avec le tracé : un tableau de variations conjointes ne suffit pas, il faut placer les points remarquables et les tangentes.
- **Conclure à une asymptote dès que $\frac yx \to m$** : il faut encore que $y - mx$ ait une limite finie ($t \mapsto (t, \sqrt t)$, $t \to +\infty$ : $\frac yx \to 0$ mais $y - 0 \cdot x \to +\infty$, branche parabolique).
- **Réduire l'intervalle d'étude** sans dire quelle symétrie complète le tracé.

## À l'oral

La notion est **hors programme du lycée** sous cette forme, mais elle y affleure :
- **Leçon 13 (droites et plans de l'espace)** et **leçon 12 (repérage)** : représentation paramétrique d'une droite (terminale), d'un cercle $(a + r\cos t, b + r\sin t)$.
- **Leçon 44 (autres disciplines)** : mouvement d'un point en physique, vecteur vitesse et vecteur position, trajectoire d'un projectile (une parabole paramétrée par le temps) ; leçon 41 (algorithmes) : tracer une courbe paramétrée en Python.
- **Oral 1 bac+3** : la notion figure au programme (étude globale, locale, asymptotique, longueur d'un arc). Sois prête à étudier un point stationnaire par la méthode $p$, $q$, et à justifier une asymptote oblique.

## Pour aller plus loin

Longueur d'un arc de classe $C^1$ : $\int_a^b \|f'(t)\|\,\mathrm{d}t$ ([[longueur-arc]]) ; courbes en coordonnées polaires $r = \rho(\theta)$ ([[courbes-polaires]]).
