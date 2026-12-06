---
id: barycentres
titre: "Barycentres"
domaine: geometrie
programmes: [licence]
profils: [capes-ext-bac3-2027]
prerequis: ["[[vecteurs-plan]]"]
ouvre_sur: ["[[applications-affines]]"]
voir_aussi: ["[[alignement-intersection]]", "[[droites-remarquables-triangle]]"]
origine: lemme
relecture: a-relire
---

## Définition

Soient $A_1,\dots,A_n$ des points d'un espace affine réel et $\lambda_1,\dots,\lambda_n$ des réels de somme $\Lambda=\sum_{i=1}^{n}\lambda_i\neq 0$. Il existe un unique point $G$ tel que

$$
\sum_{i=1}^{n}\lambda_i\,\overrightarrow{GA_i}=\vec 0 .
$$

C'est le **barycentre** du système pondéré $\big((A_1,\lambda_1),\dots,(A_n,\lambda_n)\big)$. Pour tout point $O$ : $\overrightarrow{OG}=\frac{1}{\Lambda}\sum_{i=1}^{n}\lambda_i\,\overrightarrow{OA_i}$. En coordonnées, les coordonnées de $G$ sont les moyennes pondérées de celles des $A_i$.

Si $\Lambda=0$, le vecteur $\sum\lambda_i\overrightarrow{MA_i}$ ne dépend pas de $M$ : il n'y a pas de barycentre (aucun point si ce vecteur est non nul, tous les points s'il est nul).

## Énoncé

1. **Homogénéité.** Multiplier tous les poids par un même réel non nul ne change pas le barycentre.
2. **Associativité.** On peut remplacer un sous-système de poids total non nul par son barycentre affecté de ce poids total, sans changer le barycentre global.
3. **Isobarycentre.** Le milieu de $[AB]$ est l'isobarycentre de $A$ et $B$ ; l'isobarycentre $G$ d'un triangle $ABC$ est le point de concours des médianes et vérifie $\overrightarrow{AG}=\frac23\overrightarrow{AA'}$, où $A'$ est le milieu de $[BC]$ (voir [[droites-remarquables-triangle]]).
4. **Sous-espaces affines.** La droite $(AB)$ est l'ensemble des barycentres de $A$ et $B$ ; le segment $[AB]$ est l'ensemble des barycentres à poids positifs. Une partie est un sous-espace affine si et seulement si elle est non vide et stable par barycentres de deux points.

Les applications affines sont exactement celles qui conservent les barycentres (voir [[applications-affines]]).

## Exemples et contre-exemples

- Barycentre de $(A,1)$, $(B,3)$ : $\overrightarrow{AG}=\frac34\overrightarrow{AB}$.
- Barycentre de $(A,2)$, $(B,-1)$ : $2\overrightarrow{GA}-\overrightarrow{GB}=\vec0$ donne $\overrightarrow{AG}=-\overrightarrow{AB}$, donc $G$ est le symétrique de $B$ par rapport à $A$, hors du segment.
- $(A,1)$, $(B,-1)$ avec $A\neq B$ : poids total nul, pas de barycentre.

## Erreurs classiques

- Oublier de vérifier que la somme des poids est non nulle avant de parler de barycentre.
- Écrire $\overrightarrow{OG}=\sum\lambda_i\overrightarrow{OA_i}$ sans diviser par la somme des poids.
- Appliquer l'associativité à un sous-système de poids total nul.
- Placer le centre de gravité au tiers de la médiane depuis le sommet au lieu des deux tiers.

## À l'oral

Au programme bac+3 (géométrie affine) ; à l'oral, outil pour les problèmes d'alignement et de concourance (leçons 22 et 23 côté bac+5).
