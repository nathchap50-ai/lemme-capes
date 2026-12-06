---
id: graphes-parcours-calcul-1
type: calcul
titre: "Une chaîne eulérienne à trouver"
notions: [graphes-parcours]
geste: appliquer
difficulte: 2
duree: 12
profils: []
confusions: [euler-sans-connexite]
reponse: '\deg = 2, 3, 4, 3, 2 \ ;\ \text{chaîne de } B \text{ à } D'
origine: lemme
relecture: a-relire
---

## Énoncé
Le graphe $G$ a pour sommets $A, B, C, D, E$ et pour arêtes $AB$, $AC$, $BC$, $BD$, $CD$, $CE$, $DE$.

1. Donne le degré de chaque sommet et vérifie le lemme des poignées de main.
2. $G$ possède-t-il une chaîne passant une et une seule fois par chaque arête ? Si oui, entre quels sommets, et donnes-en une.
3. Possède-t-il une telle chaîne fermée ?

## Indices
1. Compte, pour chaque sommet, les arêtes où il apparaît.
2. Vérifie d'abord que le graphe est connexe.
3. Une chaîne eulérienne non fermée part d'un sommet de degré impair.

## Étape clé
Exactement deux sommets de degré impair, $B$ et $D$, dans un graphe connexe.

## Corrigé
1. $\deg A = 2$, $\deg B = 3$, $\deg C = 4$, $\deg D = 3$, $\deg E = 2$. La somme vaut $14 = 2 \times 7$, et il y a bien 7 arêtes.
2. Le graphe est connexe (tous les sommets sont reliés à $C$). Il a exactement deux sommets de degré impair, $B$ et $D$ : d'après le théorème d'Euler, une telle chaîne existe, et elle relie $B$ à $D$. Par exemple :
$$
B - A - C - B - D - C - E - D ,
$$
qui emprunte $BA$, $AC$, $CB$, $BD$, $DC$, $CE$, $ED$ : les sept arêtes, chacune une fois.
3. Non : une chaîne eulérienne fermée exigerait que tous les degrés soient pairs.

## Erreurs fréquentes
- Partir de $A$, $C$ ou $E$ : on reste alors bloqué avant d'avoir emprunté toutes les arêtes.
- Oublier de vérifier la connexité avant d'appliquer le théorème.
