---
id: representations-donnees-vf-1
type: vrai-faux
titre: "Une moustache plus longue contient-elle plus de données ?"
notions: [representations-donnees]
geste: expliquer-oral
difficulte: 1
duree: 6
profils: []
confusions: [boite-quart-exact]
reponse: faux
origine: lemme
relecture: a-relire
---

## Énoncé
Dans un diagramme en boîte, la moustache de gauche (de $\min$ à $Q_1$) est trois fois plus longue que celle de droite (de $Q_3$ à $\max$). Vrai ou faux : il y a donc plus de données entre $\min$ et $Q_1$ qu'entre $Q_3$ et $\max$.

## Indices
1. Que représentent $Q_1$ et $Q_3$ en termes de proportion des données ?
2. La longueur d'une moustache est-elle liée au nombre de données qu'elle couvre ?

## Étape clé
Chaque moustache couvre environ un quart des données ; sa longueur mesure l'étalement de ces données, pas leur nombre.

## Corrigé
**Faux.** Par définition des quartiles, environ un quart des données se trouve dans chaque moustache. Une moustache longue indique que ces données sont **étalées** sur un grand intervalle, et non qu'elles sont plus nombreuses.

Exemple : la série $0,9,10,11,12,13,14$ a pour quartiles $Q_1=9$ (rang $2$) et $Q_3=13$ (rang $6$), avec $\min=0$ et $\max=14$. La moustache gauche mesure $9$, la droite $1$, et chacune contient deux données : $0$ et $9$ d'un côté, $13$ et $14$ de l'autre.

## Erreurs fréquentes
- Lire un diagramme en boîte comme un histogramme, où l'aire traduit l'effectif.
- Croire que chaque partie contient exactement $25\,\%$ des données : ce n'est qu'approximatif avec les définitions du lycée.
