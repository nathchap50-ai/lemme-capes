---
id: alignement-intersection-calcul-1
type: calcul
titre: "Point d'intersection de deux droites"
notions: [alignement-intersection]
geste: appliquer
difficulte: 1
duree: 6
profils: []
confusions: []
reponse: '(1\,;\,2)'
origine: lemme
relecture: a-relire
---

## Énoncé
Dans un repère, détermine les coordonnées du point d'intersection des droites $\mathcal{D}:2x+y-4=0$ et $\mathcal{D}':x-3y+5=0$, après avoir justifié qu'elles sont sécantes.

## Indices
1. Deux droites $ax+by+c=0$ et $a'x+b'y+c'=0$ sont sécantes si et seulement si $ab'-a'b\neq 0$.
2. Exprime $y$ en fonction de $x$ dans la première équation.

## Étape clé
$ab'-a'b=2\times(-3)-1\times 1=-7\neq 0$.

## Corrigé
On a $ab'-a'b=-6-1=-7\neq 0$ : les droites ne sont pas parallèles, donc sécantes en un unique point.

La première équation donne $y=4-2x$. En reportant dans la seconde : $x-3(4-2x)+5=0$, soit $7x-7=0$, d'où $x=1$ puis $y=2$. Le point d'intersection est $(1,2)$.

Vérification : $2+2-4=0$ et $1-6+5=0$.

## Erreurs fréquentes
- Résoudre le système sans vérifier qu'il a une unique solution.
- Oublier de vérifier le couple trouvé dans les deux équations.
