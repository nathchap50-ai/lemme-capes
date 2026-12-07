---
id: angles-paralleles-triangle-calcul-1
type: calcul
titre: "Angle d'un polygone régulier et pavages autour d'un sommet"
notions: [angles-paralleles-triangle]
geste: appliquer
difficulte: 2
duree: 15
profils: [capes-ext-bac5-2027]
confusions: []
reponse: '135^\circ\ ;\ n \in \{3,\ 4,\ 6\}'
origine: lemme
relecture: a-relire
---

## Énoncé
1. Calcule la mesure, en degrés, de chacun des angles intérieurs d'un octogone régulier.
2. On veut entourer un point du plan par $k$ polygones réguliers convexes **identiques** à $n$ côtés, ayant ce point pour sommet commun, sans chevauchement ni trou. Démontre que c'est possible seulement si $n \in \{3, 4, 6\}$, et donne $k$ dans chaque cas. L'octogone régulier convient-il ?

## Indices
1. Découpe l'octogone en triangles à partir d'un sommet.
2. Combien de triangles obtiens-tu ?
3. Écris l'égalité $k \times \text{(angle du polygone)} = 360°$, puis isole $k$ : il doit être entier.

## Étape clé
La somme des angles d'un polygone convexe à $n$ côtés vaut $(n-2)\times 180°$.

## Corrigé
**1.** Les diagonales issues d'un sommet découpent l'octogone convexe en $8-2=6$ triangles, dont les angles recouvrent exactement ceux de l'octogone. La somme des angles vaut donc $6\times 180°=1080°$. Les $8$ angles d'un octogone régulier sont égaux, d'où chacun mesure $\frac{1080°}{8}=135°$.

Vérification par les angles extérieurs : leur somme vaut $360°$, chacun mesure $45°$, et $180°-45°=135°$.

**2.** Par le même découpage, l'angle d'un polygone régulier convexe à $n$ côtés vaut $\frac{(n-2) \times 180°}{n}$. La condition s'écrit
$$
k \times \frac{(n-2) \times 180°}{n} = 360°, \qquad\text{soit}\qquad k = \frac{2n}{n-2} = 2 + \frac{4}{n-2}.
$$
$k$ est entier si et seulement si $n - 2$ divise $4$, c'est-à-dire $n - 2 \in \{1, 2, 4\}$ : $n = 3$ ($k = 6$ triangles équilatéraux), $n = 4$ ($k = 4$ carrés), $n = 6$ ($k = 3$ hexagones). Pour l'octogone, $\frac{360}{135} = \frac{8}{3}$ n'est pas entier : il ne convient pas (on le complète par des carrés dans le pavage « octogones-carrés », où $135° + 135° + 90° = 360°$).

## Erreurs fréquentes
- Compter $8$ triangles (découpage depuis le centre) sans retrancher l'angle plein de $360°$ au centre.
- Confondre angle intérieur et angle au centre ($45°$).
