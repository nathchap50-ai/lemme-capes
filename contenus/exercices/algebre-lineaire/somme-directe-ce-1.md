---
id: somme-directe-ce-1
type: contre-exemple
titre: "Trois sous-espaces mal placés"
notions: [somme-directe]
geste: verifier-hypotheses
difficulte: 1
duree: 8
profils: []
confusions: [intersections-deux-a-deux-donc-directe]
origine: lemme
relecture: a-relire
---

## Énoncé
Trouve trois sous-espaces $F$, $G$, $H$ de $\mathbb{R}^2$ tels que $F\cap G=G\cap H=F\cap H=\{0\}$ mais dont la somme $F+G+H$ n'est pas directe. Exhibe explicitement un vecteur nul écrit comme somme non triviale.

## Indices
1. Des droites suffisent.
2. Prends les deux axes et la première bissectrice.

## Étape clé
Pour montrer que la somme n'est pas directe, trouver $x_1\in F$, $x_2\in G$, $x_3\in H$ non tous nuls avec $x_1+x_2+x_3=0$.

## Corrigé
Soient $F=\operatorname{Vect}\big((1,0)\big)$, $G=\operatorname{Vect}\big((0,1)\big)$, $H=\operatorname{Vect}\big((1,1)\big)$. Ce sont trois droites distinctes ; deux droites vectorielles distinctes se coupent en $\{0\}$, donc les intersections deux à deux sont nulles.

Mais $(1,0)+(0,1)+(-1,-1)=(0,0)$ avec $(1,0)\in F$, $(0,1)\in G$, $(-1,-1)\in H$ non nuls : le vecteur nul a deux écritures (celle-ci et $0+0+0$), la somme n'est pas directe.

On le voit aussi avec les dimensions : $F+G+H=\mathbb{R}^2$ est de dimension $2<1+1+1$.

## Erreurs fréquentes
- Se contenter de dire « trois droites dans un plan » sans exhiber la relation.
