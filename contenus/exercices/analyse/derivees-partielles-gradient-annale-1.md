---
id: derivees-partielles-gradient-annale-1
type: annale-question
titre: "Plans tangents à un paraboloïde et plans parallèles"
notions: [derivees-partielles-gradient]
geste: appliquer
difficulte: 2
duree: 25
profils: [capes-ext-bac3-2027]
confusions: []
origine: lemme
relecture: a-relire
source: "CAPES externe de mathématiques, voie bac+3, deuxième épreuve écrite, partie 1.2 (droites, plans et faisceaux de plans, remarque sur le produit vectoriel)"
session: 2026
url: https://www.devenirenseignant.gouv.fr/media/19734/download
page: 11
---

## Énoncé
L'espace est rapporté à un repère orthonormé $(O, \vec\imath, \vec\jmath, \vec k)$. Soit $f(x,y) = x^2+y^2$ et $\Sigma$ son graphe, d'équation $z = x^2+y^2$. On note $\mathcal{P}$ le plan d'équation $2x + 4y - z = 3$.

1. Pour $(a,b) \in \mathbb{R}^2$, donne une équation du plan $T_{(a,b)}$ tangent à $\Sigma$ au point $(a, b, a^2+b^2)$, et un vecteur normal $\vec n_{(a,b)}$ à ce plan.
2. On rappelle que deux plans de vecteurs normaux $\vec n_1$ et $\vec n_2$ sont parallèles si et seulement si $\vec n_1 \wedge \vec n_2 = \vec 0$. Détermine les points de $\Sigma$ en lesquels le plan tangent est parallèle à $\mathcal{P}$. Ce plan tangent est-il confondu avec $\mathcal{P}$ ?
3. Montre que $\Sigma$ est située au-dessus de chacun de ses plans tangents.
4. Détermine la droite d'intersection de $T_{(0,0)}$ et de $T_{(1,2)}$.

## Indices
1. $\nabla f(a,b) = (2a, 2b)$ ; un vecteur normal au plan $z = f(a,b) + p(x-a) + q(y-b)$ est $(p, q, -1)$.
2. Calcule les trois coordonnées du produit vectoriel $(2a, 2b, -1) \wedge (2, 4, -1)$ et écris qu'elles sont nulles.
3. Calcule $f(x,y) - \big(2ax + 2by - a^2 - b^2\big)$ et reconnais une somme de carrés.
4. $T_{(0,0)}$ est le plan $z = 0$.

## Étape clé
Passer de l'équation du plan tangent à un vecteur normal, $\big(\partial_1 f(a,b), \partial_2 f(a,b), -1\big)$ : c'est ce qui relie le calcul différentiel à la géométrie des plans de l'espace.

## Corrigé
**1.** $f$ est polynomiale, donc $C^1$ et différentiable sur $\mathbb{R}^2$, avec $\nabla f(a,b) = (2a, 2b)$. Le plan tangent en $(a,b,a^2+b^2)$ a pour équation
$$
z = a^2+b^2 + 2a(x-a) + 2b(y-b), \quad \text{soit} \quad z = 2ax + 2by - a^2 - b^2.
$$
Il s'écrit $2ax + 2by - z = a^2+b^2$, donc $\vec n_{(a,b)} = (2a, 2b, -1)$ est un vecteur normal.

**2.** Un vecteur normal à $\mathcal{P}$ est $\vec n = (2,4,-1)$. On calcule
$$
\vec n_{(a,b)} \wedge \vec n = \big(2b \cdot (-1) - (-1)\cdot 4,\ (-1)\cdot 2 - 2a\cdot(-1),\ 2a \cdot 4 - 2b \cdot 2\big) = (4 - 2b,\ 2a - 2,\ 8a - 4b).
$$
Il est nul si et seulement si $b = 2$, $a = 1$ et $8a - 4b = 0$, ce qui est alors vérifié. Il y a donc un seul point : $(1, 2, 5)$. Le plan tangent y a pour équation $2x + 4y - z = 5$. Comme $5 \neq 3$, il est parallèle à $\mathcal{P}$ et distinct de lui (strictement parallèle).

**3.** Pour tous $(x,y)$ :
$$
f(x,y) - (2ax + 2by - a^2 - b^2) = (x^2 - 2ax + a^2) + (y^2 - 2by + b^2) = (x-a)^2 + (y-b)^2 \geq 0.
$$
Le point de $\Sigma$ d'abscisses $(x,y)$ est donc au-dessus du point de $T_{(a,b)}$ de mêmes abscisses, avec égalité seulement au point de contact.

**4.** $T_{(0,0)}$ : $z = 0$. $T_{(1,2)}$ : $z = 2x + 4y - 5$. Leur intersection est l'ensemble des points vérifiant $z = 0$ et $2x + 4y = 5$ : c'est la droite passant par $(\frac52, 0, 0)$ et dirigée par $(2, -1, 0)$. On peut retrouver cette direction comme $\vec n_{(0,0)} \wedge \vec n_{(1,2)} = (0,0,-1) \wedge (2,4,-1) = (0\cdot(-1) - (-1)\cdot 4,\ (-1)\cdot 2 - 0 \cdot (-1),\ 0) = (4, -2, 0)$, colinéaire à $(2,-1,0)$.

## Erreurs fréquentes
- Prendre $(2a, 2b)$ comme vecteur normal au plan : c'est un vecteur du plan $(x,y)$, normal à la ligne de niveau, pas au plan tangent dans l'espace.
- Oublier de vérifier la troisième coordonnée du produit vectoriel, ou conclure « confondus » sans comparer les seconds membres.
- Pour la question 3, invoquer la convexité sans la justifier : le calcul direct en somme de carrés est plus court et complet.
