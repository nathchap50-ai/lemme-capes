---
notions: [graphes-parcours]
origine: lemme
relecture: a-relire
---

## Ordre, adjacence, degré {#vocabulaire}
L'ordre est le nombre de sommets ; deux sommets reliés par une arête sont adjacents ; le degré d'un sommet est le nombre d'arêtes qui en partent.

## Chaîne, chaîne fermée, cycle {#chaine}
Une chaîne de longueur $k$ est une suite $x_0, \dots, x_k$ de sommets consécutivement adjacents ($k$ arêtes) ; fermée si $x_k = x_0$ ; cycle si de plus ses arêtes sont distinctes.

## Lemme des poignées de main {#poignees}
La somme des degrés vaut deux fois le nombre d'arêtes. Donc le nombre de sommets de degré impair est pair.

## Théorème d'Euler {#euler}
Un graphe **connexe** possède une chaîne passant une et une seule fois par chaque arête si et seulement s'il a 0 ou 2 sommets de degré impair ; une telle chaîne fermée si et seulement s'il en a 0.

## Les ponts de Königsberg {#konigsberg}
Degrés 5, 3, 3 et 3 : quatre sommets de degré impair, donc pas de promenade empruntant chaque pont une seule fois.

## Tester la connexité {#largeur}
Parcours en largeur depuis un sommet : on marque ses voisins, puis leurs voisins non marqués, etc. Le graphe est connexe si et seulement si tous les sommets finissent marqués.
