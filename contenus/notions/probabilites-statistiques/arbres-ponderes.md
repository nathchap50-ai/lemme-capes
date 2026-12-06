---
id: arbres-ponderes
titre: "Arbres pondérés"
domaine: probabilites-statistiques
programmes: [lycee]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[probabilites-conditionnelles]]"]
ouvre_sur: []
voir_aussi: ["[[probabilites-totales]]", "[[formule-de-bayes]]", "[[independance-evenements]]"]
origine: lemme
relecture: a-relire
---

## Définition

Un **arbre pondéré** représente une expérience en plusieurs étapes. Chaque nœud porte un événement ; chaque branche issue d'un nœud porte la probabilité de l'événement d'arrivée **conditionnée** par tous les événements du chemin qui y mène. Les branches issues de la racine portent des probabilités non conditionnelles. Un **chemin** de la racine à une feuille représente l'intersection des événements rencontrés.

## Énoncé

Règles de calcul, qui sont des traductions de théorèmes (voir [[probabilites-conditionnelles]]) :

1. **Règle des nœuds.** La somme des probabilités portées par les branches issues d'un même nœud vaut $1$ : les événements d'arrivée forment un système complet et $P_C$ est une probabilité.
2. **Règle du produit.** La probabilité d'un chemin est le produit des probabilités portées par ses branches : c'est la formule des probabilités composées.
3. **Règle de la somme.** La probabilité d'un événement est la somme des probabilités des chemins qui le réalisent : c'est la formule des [[probabilites-totales|probabilités totales]].

## Exemples et contre-exemples

- Urne à 3 boules rouges et 2 noires, deux tirages sans remise. Premier niveau : $R_1$ ($\frac35$), $N_1$ ($\frac25$). Sous $R_1$ : $R_2$ ($\frac24$), $N_2$ ($\frac24$) ; sous $N_1$ : $R_2$ ($\frac34$), $N_2$ ($\frac14$). Alors $P(R_2)=\frac35\cdot\frac24+\frac25\cdot\frac34=\frac{6}{20}+\frac{6}{20}=\frac35$.
- Pour des épreuves indépendantes (tirages avec remise), les probabilités du second niveau ne dépendent pas de la branche : c'est l'arbre d'un schéma de Bernoulli (voir [[loi-binomiale]]).

## Erreurs classiques

- Porter sur une branche de second niveau la probabilité de l'intersection $P(A\cap B)$ au lieu de $P_A(B)$.
- Lire directement sur l'arbre une probabilité « inversée » $P_B(A)$ alors que l'arbre donne $P_A(B)$ : il faut passer par [[formule-de-bayes|Bayes]].
- Considérer l'arbre comme une preuve en soi : sur une copie de concours, il faut nommer la formule utilisée (probabilités composées, totales).

## À l'oral

Leçon 02. L'arbre pondéré est l'outil central du lycée (première et terminale) ; en leçon, il faut montrer que chaque règle de l'arbre est un théorème et non une convention graphique.
