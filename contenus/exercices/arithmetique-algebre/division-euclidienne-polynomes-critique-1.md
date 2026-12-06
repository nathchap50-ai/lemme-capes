---
id: division-euclidienne-polynomes-critique-1
type: critique
titre: "Un reste trop petit"
notions: [division-euclidienne-polynomes]
geste: verifier-hypotheses
difficulte: 1
duree: 8
profils: []
confusions: [reste-degre-mal-borne]
ligne_fautive: 2
origine: lemme
relecture: a-relire
---

## Énoncé
Un élève cherche le reste de la division de $A = X^4 + X + 1$ par $X^2 - 1$. Trouve la ligne fautive et corrige.

## Raisonnement
1. $A = (X^2 - 1)Q + R$ avec $\deg R < 2$.
2. Donc $R$ est une constante $c$.
3. En évaluant en $1$ : $A(1) = 3 = c$.
4. Le reste est $3$.

## Indices
1. Évalue aussi en $-1$ : obtiens-tu la même constante ?
2. Quels polynômes ont un degré strictement inférieur à $2$ ?

## Étape clé
$\deg R < 2$ signifie $R = aX + b$ : deux inconnues, deux évaluations (en $1$ et en $-1$).

## Corrigé
En $-1$ on trouverait $A(-1) = 1 - 1 + 1 = 1 \neq 3$ : contradiction, le raisonnement est faux.

**La ligne 2 est fausse** : $\deg R < 2$ autorise $\deg R \leq 1$, donc $R = aX + b$.

En $1$ : $a + b = 3$ ; en $-1$ : $-a + b = 1$. Donc $b = 2$, $a = 1$ et $R = X + 2$.

Contrôle : $A - (X + 2) = X^4 - 1 = (X^2 - 1)(X^2 + 1)$.
