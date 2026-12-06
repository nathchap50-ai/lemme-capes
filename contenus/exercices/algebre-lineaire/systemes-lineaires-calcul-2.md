---
id: systemes-lineaires-calcul-2
type: calcul
titre: "Discussion selon un paramètre"
notions: [systemes-lineaires]
geste: appliquer
difficulte: 3
duree: 20
profils: []
confusions: []
reponse: 'x=y=z=\frac{1}{m+2}'
origine: lemme
relecture: a-relire
---

## Énoncé
Selon la valeur du réel $m$, résous le système
$$
\begin{cases}x+y+mz=1\\x+my+z=1\\mx+y+z=1.\end{cases}
$$
La réponse attendue est la solution lorsqu'elle est unique.

## Indices
1. Additionne les trois équations.
2. Soustrais deux équations pour faire apparaître le facteur $m-1$.
3. Traite à part les cas $m=1$ et $m=-2$.

## Étape clé
La somme des équations donne $(m+2)(x+y+z)=3$, et $L_1-L_2$ donne $(m-1)(z-y)=0$ : les valeurs $m=-2$ et $m=1$ apparaissent naturellement.

## Corrigé
Le déterminant du système vaut $-(m-1)^2(m+2)$ (ajouter toutes les lignes à la première, mettre $m+2$ en facteur, puis soustraire la première colonne aux autres).

**Cas $m\notin\{1,-2\}$.** Le système est de Cramer. $L_1-L_2$ donne $(1-m)y+(m-1)z=0$, donc $y=z$ ; $L_2-L_3$ donne $(1-m)x+(m-1)y=0$, donc $x=y$. Alors $x=y=z$ et $(m+2)x=1$ :
$$
x=y=z=\frac{1}{m+2}.
$$
**Cas $m=1$.** Les trois équations valent $x+y+z=1$ : l'ensemble des solutions est le plan affine $\{(x,y,1-x-y),\ x,y\in\mathbb{R}\}$.

**Cas $m=-2$.** La somme des trois équations donne $0=3$ : aucune solution.

## Erreurs fréquentes
- Diviser par $m-1$ ou par $m+2$ sans traiter à part les valeurs qui les annulent.
- Oublier le cas incompatible $m=-2$.
