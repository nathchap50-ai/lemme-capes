---
id: graphes-parcours-calcul-1
type: calcul
titre: "Une chaîne eulérienne, et pourquoi les degrés décident"
notions: [graphes-parcours]
geste: appliquer
difficulte: 2
duree: 25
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
4. Démontre la condition nécessaire utilisée en 3 : si un graphe possède une chaîne $x_0, x_1, \dots, x_k$ passant une et une seule fois par chaque arête, alors tout sommet distinct de $x_0$ et $x_k$ est de degré pair ; si $x_0 \neq x_k$, ces deux sommets sont de degré impair ; si $x_0 = x_k$, tous les degrés sont pairs.

## Indices
1. Compte, pour chaque sommet, les arêtes où il apparaît.
2. Vérifie d'abord que le graphe est connexe.
3. Une chaîne eulérienne non fermée part d'un sommet de degré impair.
4. Pour la question 4, compte, pour un sommet $x$, les arêtes de la chaîne qui le contiennent, en regardant chaque position où $x$ apparaît.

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

4. Comme la chaîne emprunte chaque arête exactement une fois, le degré d'un sommet $x$ est le nombre d'arêtes $x_{i-1}x_i$ de la chaîne qui contiennent $x$. Chaque position $i$ telle que $x_i = x$ fournit deux de ces arêtes si $0 < i < k$ ($x_{i-1}x_i$ et $x_ix_{i+1}$), une seule si $i = 0$ ou $i = k$ ; et chaque arête contenant $x$ est comptée une fois exactement, puisque ses deux extrémités sont distinctes.
- Si $x \notin \{x_0, x_k\}$, toutes ses positions sont intérieures : $\deg x$ est pair.
- Si $x_0 \neq x_k$ : $\deg x_0 = 1 + 2m$, où $m$ est le nombre de positions intérieures de $x_0$, donc impair ; de même pour $x_k$.
- Si $x_0 = x_k$, ce sommet reçoit $1 + 1 + 2m$, nombre pair.

Ici $B$ et $D$ sont de degré impair : toute chaîne eulérienne de $G$ relie $B$ à $D$, et aucune n'est fermée. La réciproque (existence de la chaîne pour un graphe connexe) demande une construction, par exemple l'algorithme de Hierholzer.

## Erreurs fréquentes
- Partir de $A$, $C$ ou $E$ : on reste alors bloqué avant d'avoir emprunté toutes les arêtes.
- Oublier de vérifier la connexité avant d'appliquer le théorème.
