---
id: loi-uniforme-discrete-calcul-1
type: calcul
titre: "Variance de la loi uniforme sur un intervalle d'entiers"
notions: [loi-uniforme-discrete]
geste: appliquer
difficulte: 1
duree: 8
profils: []
confusions: [intervalle-entiers-mal-compte, uniforme-discrete-formule-continue]
reponse: '\frac{21}{4}'
origine: lemme
relecture: a-relire
---

## Énoncé
$X$ suit la loi uniforme sur $\llbracket 5,12\rrbracket$. Calcule $E(X)$ et $V(X)$.

## Indices
1. Combien d'entiers compte $\llbracket 5,12\rrbracket$ ?
2. $Y=X-4$ suit la loi uniforme sur $\llbracket 1,n\rrbracket$ pour un $n$ à préciser.

## Étape clé
Se ramener à $\llbracket 1,n\rrbracket$ par translation, qui ne change pas la variance.

## Corrigé
$\llbracket 5,12\rrbracket$ compte $12-5+1=8$ entiers. La variable $Y=X-4$ suit la loi uniforme sur $\llbracket 1,8\rrbracket$, donc $E(Y)=\frac92$ et $V(Y)=\frac{8^2-1}{12}=\frac{63}{12}=\frac{21}{4}$. Par suite
$$
E(X)=E(Y)+4=\frac{17}{2}=\frac{5+12}{2},\qquad V(X)=V(Y)=\frac{21}{4}.
$$

## Erreurs fréquentes
- Prendre $n=12-5=7$ et trouver $V(X)=4$.
- Appliquer $\frac{(12-5)^2}{12}=\frac{49}{12}$, variance de la loi uniforme continue sur $[5,12]$.
