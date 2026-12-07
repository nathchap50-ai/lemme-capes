---
id: pivot-de-gauss
titre: "Algorithme du pivot de Gauss-Jordan"
domaine: algebre-lineaire
programmes: [licence, specifique-bac5]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[systemes-lineaires]]"]
ouvre_sur: []
voir_aussi: ["[[rang-matrice]]", "[[matrices-inversibles]]", "[[calcul-determinants]]"]
origine: lemme
relecture: a-relire
---

## Définition

Les **opérations élémentaires sur les lignes** d'une matrice (ou d'un système) sont :

1. l'échange de deux lignes : $L_i \leftrightarrow L_j$ ;
2. la multiplication d'une ligne par un scalaire **non nul** : $L_i \leftarrow \alpha L_i$, $\alpha\neq 0$ ;
3. l'ajout à une ligne d'un multiple d'une **autre** ligne : $L_i \leftarrow L_i+\beta L_j$, $j\neq i$.

Chacune est **réversible** : on revient en arrière par une opération du même type ($L_i\leftarrow L_i-\beta L_j$, $L_i\leftarrow\frac{1}{\alpha}L_i$, le même échange). Elle transforme donc un système en un système **équivalent** (mêmes solutions). Plus loin, on verra que chacune revient à multiplier à gauche par une matrice inversible ([[matrices-inversibles]]).

Une matrice est **échelonnée réduite** si chaque ligne non nulle commence par un $1$ (le pivot), situé strictement à droite du pivot de la ligne précédente, si les lignes nulles sont en bas, et si chaque pivot est le seul coefficient non nul de sa colonne.

## Énoncé

**Théorème (Gauss-Jordan).** Toute matrice $A\in\mathcal{M}_{n,p}(\mathbb{K})$ se ramène, par une suite finie d'opérations élémentaires sur les lignes, à une matrice échelonnée réduite, et celle-ci est unique.

L'algorithme : on choisit dans la première colonne non nulle un coefficient non nul, on le place en haut par échange, on le rend égal à $1$, on annule les autres coefficients de la colonne, puis on recommence sur les lignes suivantes.

Usages :
- **résoudre** $AX=B$ en réduisant la matrice augmentée $(A\mid B)$ ; les inconnues sans pivot sont les paramètres libres ;
- **nombre de pivots** : il ne dépend que de $A$ (unicité de la forme réduite) ; un système homogène à $p$ inconnues a $p$ moins ce nombre d'inconnues libres, donc une solution non nulle dès que $p>n$. Ce nombre sera le rang de $A$ ([[rang-matrice]]) ;
- **inverse** : si $A\in\mathcal{M}_n(\mathbb{K})$, la réduction de $(A\mid I_n)$ aboutit à $(I_n\mid A^{-1})$ si et seulement si $A$ est inversible ([[matrices-inversibles]]).

## Exemples et contre-exemples

Système $x+y+z=6$, $x+2y+3z=14$, $x-y+z=2$. Avec $L_2\leftarrow L_2-L_1$ et $L_3\leftarrow L_3-L_1$ : $y+2z=8$ et $-2y=-4$. Donc $y=2$, $z=3$, puis $x=1$. Vérification : $1+4+9=14$ et $1-2+3=2$.

## Erreurs classiques

- Multiplier une ligne par une expression qui peut s'annuler ($L_2\leftarrow mL_2$ avec un paramètre $m$) : l'opération n'est plus réversible.
- Effectuer simultanément $L_1\leftarrow L_1-L_2$ et $L_2\leftarrow L_2-L_1$ : les deux nouvelles lignes sont opposées, une équation est perdue. On n'opère que sur une ligne à la fois, avec une autre ligne non modifiée à cette étape.
- Mélanger opérations sur les lignes et sur les colonnes pendant la résolution d'un système : une opération sur les colonnes change les inconnues.
- Lire le rang sur une matrice qui n'est pas encore échelonnée.

## À l'oral

Algorithme type pour les leçons 41 (problèmes et algorithmes), 39 (résolution d'équations) et 26 (matrices) ; sa complexité est de l'ordre de $n^3$ opérations pour une matrice $n\times n$.
