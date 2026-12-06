---
id: cardinal-ensemble-fini-calcul-1
type: calcul
titre: "Multiples de 2, 3 ou 5 jusqu'à 1000"
notions: [cardinal-ensemble-fini]
geste: appliquer
difficulte: 2
duree: 15
profils: []
confusions: [reunion-sans-intersection]
reponse: '734'
origine: lemme
relecture: a-relire
---

## Énoncé
Combien d'entiers de $\llbracket 1,1000\rrbracket$ sont divisibles par $2$, par $3$ ou par $5$ ? Justifie chaque cardinal utilisé.

## Indices
1. Note $A_2$, $A_3$, $A_5$ les ensembles de multiples de $2$, $3$, $5$ dans $\llbracket 1,1000\rrbracket$, et utilise la formule du crible pour trois ensembles.
2. Le nombre de multiples de $d$ dans $\llbracket 1,N\rrbracket$ est $\left\lfloor\frac Nd\right\rfloor$.
3. $A_2\cap A_3$ est l'ensemble des multiples de $6$, car $2$ et $3$ sont premiers entre eux ; de même pour $10$, $15$ et $30$.

## Étape clé
Identifier les intersections : être divisible par $2$ et par $3$ équivaut à être divisible par $\operatorname{ppcm}(2,3)=6$.

## Corrigé
Pour $d\geq 1$, les multiples de $d$ dans $\llbracket 1,N\rrbracket$ sont les $dk$ avec $1\leq k\leq\frac Nd$, donc il y en a $\left\lfloor\frac Nd\right\rfloor$.

Comme $2$, $3$, $5$ sont premiers deux à deux, un entier est divisible par deux d'entre eux si et seulement s'il est divisible par leur produit. Donc $A_2\cap A_3$, $A_2\cap A_5$, $A_3\cap A_5$, $A_2\cap A_3\cap A_5$ sont les ensembles de multiples de $6$, $10$, $15$, $30$.

Cardinaux : $\operatorname{card}A_2=500$, $\operatorname{card}A_3=333$, $\operatorname{card}A_5=200$, $\operatorname{card}(A_2\cap A_3)=166$, $\operatorname{card}(A_2\cap A_5)=100$, $\operatorname{card}(A_3\cap A_5)=66$, $\operatorname{card}(A_2\cap A_3\cap A_5)=33$.

Par la formule du crible :
$$
\operatorname{card}(A_2\cup A_3\cup A_5)=(500+333+200)-(166+100+66)+33=1033-332+33=734.
$$
Il y a donc $734$ entiers divisibles par $2$, $3$ ou $5$, et $266$ qui ne le sont par aucun des trois.

## Erreurs fréquentes
- Additionner $500+333+200=1033$ : le résultat dépasse $1000$, signe d'un double comptage.
- Oublier de rajouter les multiples de $30$, retirés trois fois puis jamais remis.
- Arrondir $\frac{1000}{3}$ à $334$ au lieu de prendre la partie entière.
