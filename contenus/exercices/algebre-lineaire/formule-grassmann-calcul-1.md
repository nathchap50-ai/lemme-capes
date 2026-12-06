---
id: formule-grassmann-calcul-1
type: calcul
titre: "Intersection de deux plans de R⁴"
notions: [formule-grassmann]
geste: appliquer
difficulte: 2
duree: 15
profils: []
confusions: []
reponse: '1'
origine: lemme
relecture: a-relire
---

## Énoncé
Dans $\mathbb{R}^4$, soient $F=\operatorname{Vect}(u_1,u_2)$ et $G=\operatorname{Vect}(v_1,v_2)$ avec
$$
u_1=(1,0,1,0),\quad u_2=(0,1,0,1),\quad v_1=(1,1,0,0),\quad v_2=(0,0,1,1).
$$
Calcule $\dim(F+G)$, puis $\dim(F\cap G)$, et détermine $F\cap G$.

## Indices
1. $\dim F=\dim G=2$ : vérifie-le.
2. $F+G=\operatorname{Vect}(u_1,u_2,v_1,v_2)$ : calcule le rang de cette famille.
3. Compare $u_1+u_2$ et $v_1+v_2$.

## Étape clé
Repérer la relation $u_1+u_2=v_1+v_2$, qui fait chuter le rang à $3$, puis appliquer Grassmann.

## Corrigé
$u_1$ et $u_2$ ne sont pas colinéaires, ni $v_1$ et $v_2$ : $\dim F=\dim G=2$.

**Rang de $(u_1,u_2,v_1,v_2)$.** On a $u_1+u_2=(1,1,1,1)=v_1+v_2$, donc $v_2=u_1+u_2-v_1$ et $F+G=\operatorname{Vect}(u_1,u_2,v_1)$. Cette famille est libre : si $au_1+bu_2+cv_1=(a+c,\ b+c,\ a,\ b)=0$, alors $a=b=0$ puis $c=0$. Donc $\dim(F+G)=3$.

**Grassmann.** $\dim(F\cap G)=2+2-3=1$.

**Intersection.** Le vecteur $w=(1,1,1,1)=u_1+u_2=v_1+v_2$ est dans $F$ et dans $G$, et il est non nul. Comme $\dim(F\cap G)=1$, on a $F\cap G=\operatorname{Vect}\big((1,1,1,1)\big)$.

## Erreurs fréquentes
- Écrire $\dim(F+G)=4$ sans calculer le rang.
- Trouver la relation $u_1+u_2-v_1-v_2=0$ sans en déduire le vecteur de l'intersection.
