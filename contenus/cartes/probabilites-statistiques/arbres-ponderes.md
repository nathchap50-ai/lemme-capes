---
notions: [arbres-ponderes]
origine: lemme
relecture: a-relire
---

## Que porte une branche de second niveau, de $A$ vers $B$ ? {#branche}
La probabilité conditionnelle $P_A(B)$, et non $P(A\cap B)$ ni $P(B)$.

## Règle des nœuds et théorème associé {#noeuds}
La somme des probabilités des branches issues d'un même nœud vaut $1$ : $P_C$ est une probabilité et les événements d'arrivée forment un système complet.

## Règle du produit et théorème associé {#produit}
La probabilité d'un chemin est le produit des probabilités de ses branches : c'est la formule des probabilités composées, $P(A\cap B)=P(A)P_A(B)$.

## Règle de la somme et théorème associé {#somme}
La probabilité d'un événement est la somme des probabilités des chemins qui le réalisent : c'est la formule des probabilités totales.

## Peut-on lire $P_B(A)$ sur un arbre qui commence par $A$ ? {#inversion}
Non : l'arbre donne $P_A(B)$. On calcule $P_B(A)=\frac{P(A\cap B)}{P(B)}$ avec le produit sur le chemin au numérateur et la somme des chemins menant à $B$ au dénominateur.

## À quoi reconnaît-on l'arbre d'épreuves indépendantes ? {#independance}
Les probabilités portées au second niveau ne dépendent pas de la branche dont on vient : $P_A(B)=P_{\overline{A}}(B)=P(B)$.
