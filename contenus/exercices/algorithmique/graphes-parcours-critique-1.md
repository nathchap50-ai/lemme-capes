---
id: graphes-parcours-critique-1
type: critique
titre: "Deux triangles et le théorème d'Euler"
notions: [graphes-parcours]
geste: verifier-hypotheses
difficulte: 1
duree: 8
profils: []
confusions: [euler-sans-connexite]
ligne_fautive: 3
origine: lemme
relecture: a-relire
---

## Énoncé
Le graphe $G$ est formé de deux triangles sans sommet commun : $ABC$ et $DEF$. Un élève affirme qu'on peut le parcourir en passant une et une seule fois par chaque arête. Trouve la ligne fautive de son raisonnement.

## Raisonnement
1. Chaque sommet appartient à un seul triangle, donc est de degré 2.
2. Le graphe n'a donc aucun sommet de degré impair.
3. D'après le théorème d'Euler, il possède une chaîne fermée passant une et une seule fois par chaque arête.
4. On peut donc parcourir toutes les arêtes sans passer deux fois par la même.

## Indices
1. Quelles sont les hypothèses du théorème d'Euler ?
2. Existe-t-il une chaîne reliant $A$ à $D$ ?

## Étape clé
Le théorème d'Euler suppose le graphe connexe.

## Corrigé
**La ligne 3 est fausse.** Le théorème d'Euler ne s'applique qu'à un graphe **connexe**. Ici, aucune chaîne ne relie un sommet de $ABC$ à un sommet de $DEF$ : une chaîne ne peut emprunter que les arêtes d'un seul triangle. Il n'existe donc pas de chaîne passant par les six arêtes.

Chaque triangle, pris séparément, est connexe avec tous ses degrés pairs : il possède bien une chaîne eulérienne fermée, par exemple $A - B - C - A$.

## Erreurs fréquentes
- Accuser les lignes 1 et 2 : le calcul des degrés est juste.
- Croire que l'absence de sommet isolé suffit à la connexité.
