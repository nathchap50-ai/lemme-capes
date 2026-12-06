---
id: arbres-ponderes-vf-1
type: vrai-faux
titre: "Somme des probabilités des feuilles"
notions: [arbres-ponderes]
geste: rappeler
difficulte: 1
duree: 6
profils: []
confusions: []
reponse: vrai
origine: lemme
relecture: a-relire
---

## Énoncé
Vrai ou faux : dans un arbre pondéré correctement construit, la somme des probabilités de tous les chemins (de la racine à chacune des feuilles) vaut $1$.

## Indices
1. Que représentent les chemins d'un arbre ? Sont-ils incompatibles deux à deux ?
2. Pour un arbre à deux niveaux, factorise la somme par les probabilités du premier niveau.

## Étape clé
Reconnaître que les chemins forment un système complet d'événements, ou utiliser la règle des nœuds de proche en proche.

## Corrigé
**Vrai.** Pour un arbre à deux niveaux, de premier niveau $A_1,\dots,A_n$ (système complet) et de second niveau $B_1,\dots,B_m$ (système complet) :
$$
\sum_{i=1}^{n}\sum_{j=1}^{m}P(A_i)P_{A_i}(B_j)=\sum_{i=1}^{n}P(A_i)\underbrace{\sum_{j=1}^{m}P_{A_i}(B_j)}_{=1}=\sum_{i=1}^{n}P(A_i)=1,
$$
par la règle des nœuds appliquée deux fois. Le même argument, par récurrence sur la profondeur, vaut pour un arbre quelconque. Autrement dit, les chemins représentent les événements $A_i\cap B_j$, qui forment un système complet.

C'est un bon contrôle de calcul : si la somme des feuilles ne vaut pas $1$, une branche est mal étiquetée.

## Erreurs fréquentes
- Additionner les probabilités portées par les branches du dernier niveau (et non celles des chemins) : cette somme vaut le nombre de nœuds de l'avant-dernier niveau.
