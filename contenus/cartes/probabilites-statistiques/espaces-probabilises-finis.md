---
notions: [espaces-probabilises-finis]
origine: lemme
relecture: a-relire
---

## Définition d'une probabilité sur un univers fini $\Omega$ {#definition}
Une application $P:\mathcal{P}(\Omega)\to[0,1]$ telle que $P(\Omega)=1$ et $P(A\cup B)=P(A)+P(B)$ pour tous événements $A,B$ incompatibles.

## Comment définir une probabilité par ses valeurs sur les issues ? {#par-les-issues}
Si $\Omega=\{\omega_1,\dots,\omega_n\}$ et $p_1,\dots,p_n$ sont des réels **positifs de somme $1$**, il existe une unique probabilité telle que $P(\{\omega_i\})=p_i$, et $P(A)=\sum_{\omega_i\in A}p_i$.

## Probabilité d'une réunion de deux événements quelconques {#reunion}
$P(A\cup B)=P(A)+P(B)-P(A\cap B)$. En particulier $P(A\cup B)\leq P(A)+P(B)$, avec égalité si et seulement si $P(A\cap B)=0$.

## Propriétés de base : contraire, inclusion {#proprietes}
$P(\varnothing)=0$, $P(\overline{A})=1-P(A)$ ; si $A\subset B$, alors $P(B\setminus A)=P(B)-P(A)$, donc $P(A)\leq P(B)$.

## $P(A\cap\overline{B})$ en fonction de $P(A)$ et $P(A\cap B)$ {#difference}
$P(A\cap\overline{B})=P(A)-P(A\cap B)$, car $A$ est la réunion disjointe de $A\cap B$ et $A\cap\overline{B}$.
