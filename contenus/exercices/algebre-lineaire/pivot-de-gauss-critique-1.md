---
id: pivot-de-gauss-critique-1
type: critique
titre: "Deux opérations à la fois"
notions: [pivot-de-gauss]
geste: verifier-hypotheses
difficulte: 1
duree: 8
profils: []
confusions: [operations-simultanees]
ligne_fautive: 1
origine: lemme
relecture: a-relire
---

## Énoncé
Un candidat résout le système $x+y=3$, $x-y=1$. Trouve la ligne fausse et donne la bonne solution.

## Raisonnement
1. On remplace le système par un système équivalent en effectuant simultanément $L_1\leftarrow L_1+L_2$ et $L_2\leftarrow L_2+L_1$.
2. On obtient $2x=4$ et $2x=4$.
3. Le système se réduit donc à l'équation $x=2$.
4. L'inconnue $y$ est libre : les solutions sont les couples $(2,y)$, $y\in\mathbb{R}$.

## Indices
1. Les nouvelles lignes sont-elles calculées à partir du même système ?
2. Peut-on retrouver le système de départ à partir de celui de la ligne 2 ?

## Étape clé
Une opération élémentaire modifie **une** ligne à partir des autres ; deux opérations simultanées peuvent former une transformation non inversible.

## Corrigé
**La ligne 1 est fausse.** Les deux opérations, faites en même temps à partir des anciennes lignes, produisent deux lignes égales à $L_1+L_2$ : l'équation $x-y=1$ (ou $x+y=3$) est perdue. Matriciellement, on multiplie par $\begin{pmatrix}1&1\\1&1\end{pmatrix}$, qui n'est pas inversible. Le système obtenu n'est pas équivalent au système de départ.

**Résolution correcte.** $L_2\leftarrow L_2-L_1$ donne $-2y=-2$, donc $y=1$, puis $x=3-y=2$. L'unique solution est $(2,1)$.

## Erreurs fréquentes
- Accepter la conclusion « infinité de solutions » alors que le déterminant du système vaut $1\cdot(-1)-1\cdot 1=-2\neq 0$.
