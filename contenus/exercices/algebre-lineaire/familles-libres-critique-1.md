---
id: familles-libres-critique-1
type: critique
titre: "Différences de vecteurs d'une famille libre"
notions: [familles-libres]
geste: verifier-hypotheses
difficulte: 2
duree: 10
profils: []
confusions: []
ligne_fautive: 4
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $(u,v,w)$ une famille libre d'un espace $E$. Un candidat veut montrer que $(u-v,\ v-w,\ w-u)$ est libre. Trouve la ligne fausse, puis conclus.

## Raisonnement
1. Soient $a,b,c\in\mathbb{K}$ tels que $a(u-v)+b(v-w)+c(w-u)=0_E$.
2. En regroupant : $(a-c)u+(b-a)v+(c-b)w=0_E$.
3. Comme $(u,v,w)$ est libre : $a-c=0$, $b-a=0$ et $c-b=0$.
4. Donc $a=b=c=0$, et la famille $(u-v,v-w,w-u)$ est libre.

## Indices
1. Les lignes 1 à 3 sont correctes. Résous le système de la ligne 3.
2. Calcule $(u-v)+(v-w)+(w-u)$.

## Étape clé
Le système $a-c=b-a=c-b=0$ donne $a=b=c$, pas $a=b=c=0$.

## Corrigé
**La ligne 4 est fausse.** Le système de la ligne 3 équivaut à $a=b=c$ : il a des solutions non nulles, par exemple $a=b=c=1$. Et en effet
$$
(u-v)+(v-w)+(w-u)=0_E,
$$
donc la famille $(u-v,v-w,w-u)$ est **liée**, quelle que soit la famille libre $(u,v,w)$.

**À retenir.** Dans une preuve de liberté, il faut vraiment résoudre le système obtenu ; ici, il avait des solutions non nulles. En revanche $(u+v,v+w,w+u)$ est libre : le système $a+c=a+b=b+c=0$ n'a que la solution nulle.

## Erreurs fréquentes
- Conclure « tous les coefficients sont nuls » sans résoudre le système.
