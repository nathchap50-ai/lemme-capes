---
id: droites-plans-espace-calcul-1
type: calcul
titre: "Trois vecteurs coplanaires"
notions: [droites-plans-espace]
utilise: [determinant]
geste: appliquer
difficulte: 2
duree: 10
profils: []
confusions: [plan-dirige-par-vecteurs-colineaires]
reponse: 'a=-1'
origine: lemme
relecture: a-relire
---

## Énoncé
Dans une base de l'espace, on considère $\vec u(1,2,-1)$, $\vec v(0,1,1)$ et $\vec w(2,5,a)$, où $a$ est un réel. Détermine $a$ pour que $\vec u$, $\vec v$, $\vec w$ soient coplanaires.

## Indices
1. $\vec u$ et $\vec v$ ne sont pas colinéaires : les trois vecteurs sont coplanaires si et seulement si $\vec w$ est combinaison linéaire de $\vec u$ et $\vec v$.
2. Écris $\vec w=\alpha\vec u+\beta\vec v$ coordonnée par coordonnée.

## Étape clé
Les deux premières coordonnées imposent $\alpha=2$ et $\beta=1$.

## Corrigé
$\vec u$ et $\vec v$ ne sont pas colinéaires (la première coordonnée de $\vec v$ est nulle, pas celle de $\vec u$, et $\vec v\neq\vec 0$). Les trois vecteurs sont donc coplanaires si et seulement s'il existe $\alpha,\beta$ réels tels que $\vec w=\alpha\vec u+\beta\vec v$, soit
$$
2=\alpha,\qquad 5=2\alpha+\beta,\qquad a=-\alpha+\beta.
$$
Les deux premières équations donnent $\alpha=2$, $\beta=1$, et la troisième $a=-2+1=-1$.

Vérification par le déterminant : $\det(\vec u,\vec v,\vec w)=1\times(1\times a-1\times 5)-0+2\times(2\times 1-(-1)\times 1)=a-5+6=a+1$, nul si et seulement si $a=-1$.

## Erreurs fréquentes
- Oublier de vérifier que $\vec u$ et $\vec v$ ne sont pas colinéaires.
- Résoudre seulement deux équations sur trois et ne pas en déduire la condition sur $a$.
