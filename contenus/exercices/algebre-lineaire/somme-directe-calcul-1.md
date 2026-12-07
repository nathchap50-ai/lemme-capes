---
id: somme-directe-calcul-1
type: calcul
titre: "Décomposer un vecteur sur un plan et une droite"
notions: [somme-directe]
geste: appliquer
difficulte: 1
duree: 10
profils: []
confusions: []
reponse: 'u=(-2,-1,3)+(3,3,3)'
origine: lemme
relecture: a-relire
---

## Énoncé
Dans $\mathbb{R}^3$, soient $F=\{(x,y,z),\ x+y+z=0\}$ et $G=\operatorname{Vect}\big((1,1,1)\big)$.
1. Montre que $\mathbb{R}^3=F\oplus G$.
2. Décompose $u=(1,2,6)$ sous la forme $u=u_F+u_G$ avec $u_F\in F$ et $u_G\in G$.

## Indices
1. Pour la question 1 : intersection et dimensions.
2. Cherche $u_G=t(1,1,1)$ : quelle condition sur $t$ assure $u-t(1,1,1)\in F$ ?

## Étape clé
Écrire la condition « $u-t(1,1,1)\in F$ » : $(1-t)+(2-t)+(6-t)=0$.

## Corrigé
**1.** $F$ est un plan : $x=-y-z$, donc $F=\operatorname{Vect}\big((-1,1,0),(-1,0,1)\big)$, avec deux vecteurs non colinéaires ; $G$ est une droite. Si $t(1,1,1)\in F$, alors $3t=0$, donc $t=0$ : $F\cap G=\{0\}$. Comme $\dim F+\dim G=3$, $\mathbb{R}^3=F\oplus G$.

**2.** On cherche $t$ tel que $u-t(1,1,1)\in F$ : $(1-t)+(2-t)+(6-t)=9-3t=0$, donc $t=3$. D'où
$$
u_G=(3,3,3),\qquad u_F=(1,2,6)-(3,3,3)=(-2,-1,3).
$$
**Vérification.** $-2-1+3=0$, donc $u_F\in F$, et $u_F+u_G=(1,2,6)$.

En général, $u_G=\frac{x+y+z}{3}(1,1,1)$ pour $u=(x,y,z)$.

## Erreurs fréquentes
- Oublier de vérifier que $u_F$ appartient bien à $F$.
