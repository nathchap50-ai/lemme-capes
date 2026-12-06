---
id: sous-espaces-vectoriels-ce-1
type: contre-exemple
titre: "Une seule des deux stabilités"
notions: [sous-espaces-vectoriels]
geste: verifier-hypotheses
difficulte: 1
duree: 8
profils: []
confusions: [reunion-sous-espaces]
origine: lemme
relecture: a-relire
---

## Énoncé
Donne, en justifiant :
1. une partie non vide de $\mathbb{R}^2$ stable par addition mais pas par multiplication par un réel ;
2. une partie non vide de $\mathbb{R}^2$ stable par multiplication par un réel mais pas par addition.

## Indices
1. Pour la première, pense à des coordonnées entières, ou positives.
2. Pour la seconde, une réunion de deux droites vectorielles convient.

## Étape clé
Vérifier chaque propriété demandée **et** exhiber un cas précis où l'autre échoue.

## Corrigé
**1.** $A=\mathbb{Z}^2$. Il est non vide, et la somme de deux couples d'entiers est un couple d'entiers. Mais $(1,0)\in A$ et $\frac12\cdot(1,0)=(\frac12,0)\notin A$.

(Autre exemple : $\mathbb{R}_+^2$, stable par addition, mais $(-1)\cdot(1,0)\notin\mathbb{R}_+^2$.)

**2.** $B=\{(x,y)\in\mathbb{R}^2,\ xy=0\}$, réunion des deux axes. Si $xy=0$ et $\lambda\in\mathbb{R}$, alors $(\lambda x)(\lambda y)=\lambda^2xy=0$ : $B$ est stable par multiplication par un réel. Mais $(1,0)$ et $(0,1)$ sont dans $B$ et $(1,1)\notin B$.

Ces deux exemples montrent qu'aucune des deux conditions de la caractérisation n'entraîne l'autre.

## Erreurs fréquentes
- Proposer pour la question 1 une partie qui n'est stable par addition que pour certains couples : la stabilité doit valoir pour **tous** les couples.
