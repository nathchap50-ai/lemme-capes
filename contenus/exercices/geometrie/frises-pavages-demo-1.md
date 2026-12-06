---
id: frises-pavages-demo-1
type: demonstration
titre: "Il n'y a que trois pavages réguliers"
notions: [frises-pavages]
geste: rediger-preuve
difficulte: 2
duree: 15
profils: [capes-ext-bac5-2027]
confusions: [pavage-regulier-et-pavage]
origine: lemme
relecture: a-relire
---

## Énoncé
Dans un pavage régulier du plan, toutes les tuiles sont des polygones réguliers isométriques à $p$ côtés ($p\geq 3$), assemblés bord à bord, et $n$ tuiles se rencontrent en chaque sommet. Démontre que $(n-2)(p-2)=4$ et en déduire les seules valeurs possibles de $(p,n)$.

## Indices
1. Que vaut l'angle intérieur d'un polygone régulier à $p$ côtés ?
2. Autour d'un sommet, les $n$ angles forment un tour complet.
3. Combien vaut $n$ au minimum ?

## Étape clé
$n\cdot\frac{(p-2)\pi}{p}=2\pi\iff np-2n-2p=0\iff(n-2)(p-2)=4$.

## Corrigé
L'angle intérieur d'un polygone régulier à $p$ côtés vaut $\frac{(p-2)\pi}{p}$. Autour d'un sommet, $n$ tuiles se rencontrent bord à bord sans trou ni chevauchement, donc
$$
n\cdot\frac{(p-2)\pi}{p}=2\pi\iff n(p-2)=2p\iff np-2n-2p+4=4\iff(n-2)(p-2)=4.
$$
On a $p\geq 3$, et $n\geq 3$ car chaque angle est strictement inférieur à $\pi$. Donc $n-2$ et $p-2$ sont des entiers strictement positifs de produit $4$ : $(n-2,p-2)\in\{(1,4),(2,2),(4,1)\}$, soit
$$
(p,n)\in\{(6,3),\ (4,4),\ (3,6)\}.
$$
Réciproquement, les pavages par hexagones réguliers, carrés et triangles équilatéraux existent. Il y a donc exactement trois pavages réguliers.

## Erreurs fréquentes
- Oublier de justifier $n\geq 3$, nécessaire pour exclure des facteurs nuls ou négatifs.
- Conclure sans vérifier que les trois configurations donnent bien des pavages.
