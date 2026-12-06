---
id: determinant-endomorphisme-calcul-1
type: calcul
titre: "Déterminant d'un changement d'échelle sur les polynômes"
notions: [determinant-endomorphisme]
geste: appliquer
difficulte: 1
duree: 8
profils: []
confusions: []
reponse: '8'
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $f:\mathbb{R}_2[X]\to\mathbb{R}_2[X]$, $P\mapsto P(2X)$. Montre que $f$ est un endomorphisme et calcule $\det f$. Calcule ensuite le déterminant de $g:P\mapsto P(X+1)$.

## Indices
1. Calcule les images de $1$, $X$, $X^2$.
2. Les deux matrices obtenues sont triangulaires.

## Étape clé
Choisir une base où la matrice se lit immédiatement : ici la base canonique.

## Corrigé
$f$ est linéaire ($(\lambda P+Q)(2X)=\lambda P(2X)+Q(2X)$) et $P(2X)$ a le même degré que $P$. On a $f(1)=1$, $f(X)=2X$, $f(X^2)=4X^2$ : la matrice est $\operatorname{diag}(1,2,4)$ et
$$
\det f=1\cdot 2\cdot 4=8.
$$
Pour $g$ : $g(1)=1$, $g(X)=1+X$, $g(X^2)=1+2X+X^2$, d'où une matrice triangulaire supérieure de diagonale $(1,1,1)$ et $\det g=1$.

## Erreurs fréquentes
- Répondre $2$ pour $\det f$ en pensant à « une homothétie de rapport $2$ » : $f$ n'est pas une homothétie.
