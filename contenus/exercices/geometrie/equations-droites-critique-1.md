---
id: equations-droites-critique-1
type: critique
titre: "La parallèle à une droite par un point"
notions: [equations-droites]
geste: verifier-hypotheses
difficulte: 1
duree: 8
profils: []
confusions: [vecteur-normal-pris-pour-directeur]
ligne_fautive: 1
origine: lemme
relecture: a-relire
---

## Énoncé
On cherche une équation de la parallèle $\mathcal{D}'$ à la droite $\mathcal{D}:2x+3y-1=0$ passant par $A(1,1)$. Trouve la ligne fautive, puis donne une équation correcte.

## Raisonnement
1. La droite $\mathcal{D}:2x+3y-1=0$ a pour vecteur directeur $\vec u(2,3)$.
2. La parallèle $\mathcal{D}'$ à $\mathcal{D}$ passant par $A$ est aussi dirigée par $\vec u$.
3. $M(x,y)\in\mathcal{D}'$ si et seulement si $\det(\overrightarrow{AM},\vec u)=3(x-1)-2(y-1)=0$, soit $3x-2y-1=0$.

## Indices
1. Vérifie si $\vec u(2,3)$ dirige bien $\mathcal{D}$ : prends deux points de $\mathcal{D}$.
2. Que représente le couple $(a,b)$ dans $ax+by+c=0$ ?

## Étape clé
Un vecteur directeur de $ax+by+c=0$ est $(-b,a)$.

## Corrigé
**La ligne 1 est fausse** : un vecteur directeur de $\mathcal{D}$ est $(-b,a)=(-3,2)$. Le vecteur $(2,3)$ est normal à $\mathcal{D}$ (en repère orthonormé). Par exemple $\left(\frac12,0\right)$ et $(-1,1)$ sont sur $\mathcal{D}$, et leur différence $\left(-\frac32,1\right)$ est colinéaire à $(-3,2)$, pas à $(2,3)$.

Les lignes 2 et 3 sont correctes dans leur méthode, mais partent d'un mauvais vecteur : la droite obtenue $3x-2y-1=0$ est la **perpendiculaire** à $\mathcal{D}$ passant par $A$ (en repère orthonormé).

Correction : $\mathcal{D}'$ a une équation de la forme $2x+3y+c=0$, et $A\in\mathcal{D}'$ donne $2+3+c=0$, soit $c=-5$. Donc $\mathcal{D}':2x+3y-5=0$.

## Erreurs fréquentes
- Accuser la ligne 3 : la condition de colinéarité y est correctement écrite.
- Oublier qu'on peut garder les coefficients $a$ et $b$ de $\mathcal{D}$ pour toute parallèle.
