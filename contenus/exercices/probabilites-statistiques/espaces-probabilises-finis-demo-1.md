---
id: espaces-probabilises-finis-demo-1
type: demonstration
titre: "Propriétés d'une probabilité à partir de la définition"
notions: [espaces-probabilises-finis]
geste: rediger-preuve
difficulte: 2
duree: 20
profils: []
confusions: [reunion-sans-intersection]
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $P$ une probabilité sur un univers fini $\Omega$, c'est-à-dire une application $P:\mathcal{P}(\Omega)\to[0,1]$ telle que $P(\Omega)=1$ et $P(A\cup B)=P(A)+P(B)$ dès que $A\cap B=\varnothing$. Démontre, pour tous événements $A$ et $B$ :

1. $P(\overline{A})=1-P(A)$ et $P(\varnothing)=0$ ;
2. si $A\subset B$, alors $P(B\setminus A)=P(B)-P(A)$ et $P(A)\leq P(B)$ ;
3. $P(A\cup B)=P(A)+P(B)-P(A\cap B)$.

## Indices
1. $A$ et $\overline{A}$ sont incompatibles, de réunion $\Omega$.
2. Si $A\subset B$, $B$ est la réunion disjointe de $A$ et $B\setminus A$.
3. Écris $A\cup B$ comme réunion disjointe de $A$ et de $B\setminus(A\cap B)$.

## Étape clé
Décomposer chaque ensemble en réunion **disjointe** avant d'appliquer l'additivité, qui n'est donnée que pour des événements incompatibles.

## Corrigé
**1.** $A\cap\overline{A}=\varnothing$ et $A\cup\overline{A}=\Omega$, donc $1=P(\Omega)=P(A)+P(\overline{A})$, d'où $P(\overline{A})=1-P(A)$. Avec $A=\Omega$, $\overline{A}=\varnothing$ et $P(\varnothing)=1-1=0$.

**2.** Si $A\subset B$, alors $B=A\cup(B\setminus A)$ avec $A\cap(B\setminus A)=\varnothing$. Donc $P(B)=P(A)+P(B\setminus A)$, soit $P(B\setminus A)=P(B)-P(A)$. Comme $P(B\setminus A)\geq 0$, on obtient $P(A)\leq P(B)$.

**3.** On a $A\cup B=A\cup\big(B\setminus(A\cap B)\big)$, réunion disjointe : un élément de $B\setminus(A\cap B)$ est dans $B$ et pas dans $A$. Donc $P(A\cup B)=P(A)+P\big(B\setminus(A\cap B)\big)$. Comme $A\cap B\subset B$, le point 2 donne $P\big(B\setminus(A\cap B)\big)=P(B)-P(A\cap B)$, d'où
$$
P(A\cup B)=P(A)+P(B)-P(A\cap B).
$$

## Erreurs fréquentes
- Écrire $P(A\cup B)=P(A)+P(B)-P(A\cap B)$ « par additivité » sans décomposition disjointe.
- Utiliser $P(\varnothing)=0$ comme axiome : ici, c'est une conséquence à démontrer.
