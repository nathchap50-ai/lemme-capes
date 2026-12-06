---
id: variance-ecart-type-critique-1
type: critique
titre: "Différence de deux dés"
notions: [variance-ecart-type, variables-independantes]
geste: verifier-hypotheses
difficulte: 1
duree: 8
profils: []
confusions: [variance-difference]
ligne_fautive: 2
origine: lemme
relecture: a-relire
---

## Énoncé
On lance deux dés équilibrés de façon indépendante ; $X$ et $Y$ sont leurs résultats. Un élève étudie la dispersion de $X-Y$. Trouve la ligne fautive et corrige la conclusion.

## Raisonnement
1. $X$ et $Y$ sont indépendantes et suivent la loi uniforme sur $\llbracket 1,6\rrbracket$, de variance $\frac{35}{12}$.
2. Par linéarité, $V(X-Y)=V(X)-V(Y)$.
3. Donc $V(X-Y)=0$.
4. Donc $X-Y$ est constante.

## Indices
1. La conclusion est absurde : $X-Y$ vaut $0$ pour $(1,1)$ et $5$ pour $(6,1)$.
2. Quelle est la propriété de la variance pour $aX+bY$ quand $X$ et $Y$ sont indépendantes ?

## Étape clé
Se rappeler que la variance n'est pas linéaire : $V(-Y)=(-1)^2V(Y)=V(Y)$.

## Corrigé
**La ligne 2 est fausse** : la variance n'est pas linéaire. Pour $X$ et $Y$ indépendantes, $V(X+Z)=V(X)+V(Z)$ avec $Z=-Y$, et $V(-Y)=V(Y)$. Donc
$$
V(X-Y)=V(X)+V(Y)=\frac{35}{12}+\frac{35}{12}=\frac{35}{6}.
$$
La différence de deux dés est plus dispersée que chaque dé, ce qui est cohérent : elle varie de $-5$ à $5$.

## Erreurs fréquentes
- Ne pas confronter la conclusion à la situation : une variance nulle signifie une variable constante, ce qui n'est manifestement pas le cas.
