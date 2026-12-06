---
id: convexite
titre: "Fonctions convexes"
domaine: analyse
programmes: [licence, specifique-bac5, lycee]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[sens-de-variation-derivee]]"]
ouvre_sur: ["[[inegalites-convexite]]"]
voir_aussi: ["[[derivees-successives]]", "[[tangente-approximation-affine]]", "[[methode-de-newton]]"]
origine: lemme
relecture: a-relire
---

## Définition

Soit $I$ un **intervalle** de $\mathbb{R}$ et $f : I \to \mathbb{R}$. On dit que $f$ est **convexe** sur $I$ si
$$
\forall x, y \in I,\ \forall t \in [0,1], \quad f\big(tx + (1-t)y\big) \leq t f(x) + (1-t) f(y).
$$
Géométriquement : pour tous points $A$ et $B$ de la courbe, l'arc de courbe entre $A$ et $B$ est situé sous la corde $[AB]$. On dit que $f$ est **concave** si $-f$ est convexe.

Un **point d'inflexion** est un point où la courbe traverse sa tangente (la fonction change de convexité).

## Énoncé

**Inégalité des pentes.** $f$ est convexe sur $I$ si et seulement si, pour tous $x < y < z$ dans $I$,
$$
\frac{f(y) - f(x)}{y - x} \leq \frac{f(z) - f(x)}{z - x} \leq \frac{f(z) - f(y)}{z - y}.
$$
De manière équivalente : pour tout $a \in I$, la fonction pente $x \mapsto \frac{f(x) - f(a)}{x - a}$ est croissante sur $I \setminus \{a\}$.

**Cas dérivable.** Si $f$ est dérivable sur $I$, les propriétés suivantes sont équivalentes :

1. $f$ est convexe sur $I$ ;
2. $f'$ est croissante sur $I$ ;
3. la courbe de $f$ est au-dessus de chacune de ses tangentes : $f(x) \geq f(a) + f'(a)(x-a)$ pour tous $a, x \in I$.

**Cas deux fois dérivable.** Si $f$ est deux fois dérivable sur $I$, $f$ est convexe sur $I$ si et seulement si $f'' \geq 0$ sur $I$. Si $f''$ s'annule en changeant de signe en $a$, la courbe admet un point d'inflexion d'abscisse $a$.

**Opérations.** Une somme de fonctions convexes, un produit d'une fonction convexe par un réel positif, la composée $g \circ f$ avec $f$ convexe et $g$ **convexe croissante** sont convexes. Un produit ou une composée quelconque de fonctions convexes ne l'est pas en général.

## Hypothèses à vérifier

- **Convexe n'entraîne pas dérivable.** $x \mapsto |x|$ est convexe sur $\mathbb{R}$ (inégalité triangulaire) mais pas dérivable en $0$. On ne peut donc pas utiliser $f''$ pour une fonction seulement supposée convexe.
- **$f''(a) = 0$ ne donne pas un point d'inflexion.** $x \mapsto x^4$ est convexe sur $\mathbb{R}$ ($f'' = 12x^2 \geq 0$) et $f''(0) = 0$ ; la courbe ne traverse pas sa tangente en $0$.
- **Croissance de $g$ dans la composée.** $f(x) = x^2$ et $g(x) = -x$ sont convexes ; $g \circ f = -x^2$ est concave et pas convexe.
- **Produit.** $x \mapsto x$ (affine, donc convexe) et $x \mapsto x^2$ sont convexes sur $\mathbb{R}$ ; leur produit $x^3$ a pour dérivée seconde $6x$, négative sur $]-\infty, 0[$ : il n'est pas convexe sur $\mathbb{R}$.

## Démonstration

**Inégalité des pentes.** Soit $x < y < z$ dans $I$ et $t = \frac{z - y}{z - x} \in \,]0,1[$, de sorte que $y = tx + (1-t)z$. La convexité donne $f(y) \leq t f(x) + (1-t) f(z)$. En soustrayant $f(x)$ et en utilisant $1 - t = \frac{y-x}{z-x}$ : $f(y) - f(x) \leq \frac{y - x}{z - x}\big(f(z) - f(x)\big)$, d'où la première inégalité. En soustrayant $f(z)$ et en utilisant $t = \frac{z-y}{z-x}$ : $f(y) - f(z) \leq \frac{z-y}{z-x}\big(f(x) - f(z)\big)$, d'où la seconde après division par $-(z-y) < 0$. Les calculs se remontent, ce qui donne la réciproque.

**1 implique 2.** Soit $x < y$ dans $I$ et $s \in \,]x, y[$. Par l'inégalité des pentes, $\frac{f(s) - f(x)}{s - x} \leq \frac{f(y) - f(x)}{y - x} \leq \frac{f(y) - f(s)}{y - s}$. En faisant tendre $s$ vers $x$ dans l'inégalité de gauche, puis vers $y$ dans celle de droite : $f'(x) \leq \frac{f(y) - f(x)}{y - x} \leq f'(y)$.

**2 implique 3.** Soit $a \in I$ et $g(x) = f(x) - f(a) - f'(a)(x-a)$. On a $g' = f' - f'(a)$, négative sur $I \cap \,]-\infty, a]$ et positive sur $I \cap [a, +\infty[$ puisque $f'$ est croissante ; donc $g$ atteint son minimum en $a$, où elle vaut $0$ ([[sens-de-variation-derivee]]).

**3 implique 1.** Soit $x, y \in I$, $t \in [0,1]$ et $a = tx + (1-t)y$. On écrit l'inégalité de la tangente en $a$ aux points $x$ et $y$, on multiplie par $t$ et $1-t$ et on ajoute : les termes en $f'(a)$ disparaissent car $t(x - a) + (1-t)(y - a) = 0$, et il reste $t f(x) + (1-t) f(y) \geq f(a)$.

**Cas deux fois dérivable.** $f'$ est croissante si et seulement si $f'' \geq 0$, d'après le lien entre signe de la dérivée et variations, appliqué à $f'$.

## Exemples et contre-exemples

- **Fonctions de référence.** $\exp$ est convexe ($\exp'' = \exp > 0$) ; $\ln$ est concave sur $]0, +\infty[$ ($\ln''(x) = -\frac{1}{x^2}$) ; $x \mapsto x^2$ est convexe ; $x \mapsto \sqrt x$ est concave sur $[0, +\infty[$ ; $x \mapsto x^3$ est concave sur $]-\infty, 0]$, convexe sur $[0, +\infty[$, avec un point d'inflexion en $0$.
- **Inégalités par les tangentes.** Tangente à $\exp$ en $0$ : $e^x \geq 1 + x$ pour tout réel $x$. Tangente à $\ln$ en $1$ (concavité, courbe sous la tangente) : $\ln x \leq x - 1$ pour tout $x > 0$.
- **Inégalité par les cordes.** $\sin$ est concave sur $[0, \pi]$ ($\sin'' = -\sin \leq 0$), donc au-dessus de ses cordes : sur $\left[0, \frac{\pi}{2}\right]$, la corde joignant $(0,0)$ et $\left(\frac{\pi}{2}, 1\right)$ donne $\sin x \geq \frac{2}{\pi}x$.
- **Une fonction convexe non continue.** Sur $[0,1]$, $f = 0$ sur $[0,1[$ et $f(1) = 1$ est convexe. Une fonction convexe sur un intervalle **ouvert** est en revanche toujours continue.

## Erreurs classiques

- **Utiliser $f'' \geq 0$ pour une fonction dont on ne sait pas qu'elle est deux fois dérivable**, ou affirmer qu'une fonction convexe est dérivable.
- **« $f''(a) = 0$, donc point d'inflexion »** : il faut un changement de signe de $f''$ (exemple $x^4$).
- **Croire qu'un produit ou une composée de fonctions convexes est convexe** (exemples ci-dessus).
- **Confondre convexité et croissance** : une primitive $F$ de $f > 0$ est croissante, pas forcément convexe. Le vrai/faux n° 12 du problème 1 de la première épreuve bac+5 2026 (primitive de $x \mapsto e^{x^2}$) illustre ce point.
- **Inverser la position** : une fonction convexe est **au-dessus** de ses tangentes et **au-dessous** de ses cordes.

## À l'oral

- **Leçon 35 (fonctions convexes)** : c'est la leçon dédiée. En terminale spécialité, la convexité se définit par la position de la courbe par rapport à ses sécantes ; pour une fonction deux fois dérivable, les équivalences avec la position par rapport aux tangentes, la croissance de $f'$ et le signe de $f''$ sont admises. Un plan possible : définition et interprétation, caractérisations (dérivée, dérivée seconde), point d'inflexion, inégalités de convexité. Développement possible : l'inégalité des pentes et l'équivalence « $f$ convexe si et seulement si $f'$ croissante », ou l'inégalité arithmético-géométrique par la concavité de $\ln$ ([[inegalites-convexite]]).
- **Leçons 33 et 34 (exponentielle, logarithme)** : $e^x \geq 1 + x$ et $\ln x \leq x - 1$ par la position par rapport aux tangentes.
- **Leçon 39 (résolution approchée d'équations)** : la convexité garantit la monotonie de la suite de Newton ([[methode-de-newton]]) ; c'est l'hypothèse qui apparaît dans les ressources de lycée sur cet algorithme.
- **Oral 1 bac+3** : définition précise (avec l'intervalle), les caractérisations avec leurs hypothèses de dérivabilité, et les contre-exemples $|x|$, $x^4$, $x^3$.

## Pour aller plus loin

L'inégalité de Jensen généralise la définition à $n$ points : $f\left(\sum_{k=1}^{n} \lambda_k x_k\right) \leq \sum_{k=1}^{n} \lambda_k f(x_k)$ pour des poids $\lambda_k \geq 0$ de somme $1$ ([[inegalites-convexite]]).
