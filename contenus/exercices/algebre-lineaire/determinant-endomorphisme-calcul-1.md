---
id: determinant-endomorphisme-calcul-1
type: calcul
titre: "Déterminant d'un changement d'échelle sur les fonctions polynomiales"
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
Soit $\mathcal{P}_2$ (fonctions polynomiales réelles de degré au plus $2$). Soit $f$ qui associe à $p\in\mathcal{P}_2$ la fonction $x\mapsto p(2x)$. Montre que $f$ est un endomorphisme de $\mathcal{P}_2$ et calcule $\det f$. Calcule ensuite le déterminant de $g$, qui associe à $p$ la fonction $x\mapsto p(x+1)$.

## Indices
1. Calcule les images des fonctions $1$, $x$, $x^2$.
2. Les deux matrices obtenues sont triangulaires.

## Étape clé
Choisir une base où la matrice se lit immédiatement : ici $(1,x,x^2)$.

## Corrigé
$f$ est linéaire ($(\lambda p+q)(2x)=\lambda p(2x)+q(2x)$) et $x\mapsto p(2x)$ est encore polynomiale de degré au plus $2$. On a $f(1)=1$, $f(x)=2x$, $f(x^2)=4x^2$ : la matrice est $\operatorname{diag}(1,2,4)$ et
$$
\det f=1\cdot 2\cdot 4=8.
$$
Pour $g$ : $g(1)=1$, $g(x)=1+x$, $g(x^2)=1+2x+x^2$, d'où une matrice triangulaire supérieure de diagonale $(1,1,1)$ et $\det g=1$.

## Erreurs fréquentes
- Répondre $2$ pour $\det f$ en pensant à « une homothétie de rapport $2$ » : $f$ n'est pas une homothétie.
