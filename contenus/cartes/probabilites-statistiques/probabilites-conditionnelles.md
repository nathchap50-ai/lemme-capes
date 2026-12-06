---
notions: [probabilites-conditionnelles]
origine: lemme
relecture: a-relire
---

## Définition de $P_B(A)$ et son hypothèse {#definition}
Si $P(B)>0$, $P_B(A)=\dfrac{P(A\cap B)}{P(B)}$. Sans l'hypothèse $P(B)>0$, la quantité n'est pas définie.

## Formule des probabilités composées {#composees}
Si $P(B)>0$, $P(A\cap B)=P(B)\,P_B(A)$. Pour $n$ événements, si $P(A_1\cap\dots\cap A_{n-1})>0$ : $P(A_1\cap\dots\cap A_n)=P(A_1)P_{A_1}(A_2)\cdots P_{A_1\cap\dots\cap A_{n-1}}(A_n)$.

## $P_B$ est-elle une probabilité ? En quelle variable ? {#pb-probabilite}
Oui, $A\mapsto P_B(A)$ est une probabilité sur $\Omega$ : $P_B(\overline{A})=1-P_B(A)$. En revanche $P_B(A)+P_{\overline{B}}(A)$ n'a aucune raison de valoir $1$.

## A-t-on $P_B(A)=P_A(B)$ ? {#inversion}
Non en général. Dé équilibré, $A=\{6\}$, $B=\{2,4,6\}$ : $P_B(A)=\frac13$ et $P_A(B)=1$. On a $P(A)P_A(B)=P(B)P_B(A)$ (les deux valent $P(A\cap B)$).

## Ne pas confondre $P_B(A)$ et $P(A\cap B)$ {#intersection}
« Parmi les $B$, proportion de $A$ » contre « proportion de ceux qui sont à la fois $A$ et $B$ ». On a $P(A\cap B)=P(B)P_B(A)\leq P_B(A)$.
