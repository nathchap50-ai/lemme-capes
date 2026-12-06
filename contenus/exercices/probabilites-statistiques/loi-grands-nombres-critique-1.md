---
id: loi-grands-nombres-critique-1
type: critique
titre: "La roulette et les séries de rouge"
notions: [loi-grands-nombres]
geste: expliquer-oral
difficulte: 2
duree: 10
profils: []
confusions: [compensation-des-ecarts]
ligne_fautive: 3
origine: lemme
relecture: a-relire
---

## Énoncé
À une roulette simplifiée, chaque tirage donne rouge ou noir avec probabilité $\frac12$, indépendamment des autres. Rouge vient de sortir huit fois de suite. Un joueur raisonne ainsi ; trouve la ligne fautive.

## Raisonnement
1. D'après la loi des grands nombres, la fréquence de rouge tend vers $\frac12$.
2. Pour l'instant, la fréquence de rouge sur ces huit tirages vaut $1$.
3. Pour que la fréquence revienne vers $\frac12$, les prochains tirages doivent donner noir plus souvent que rouge.
4. Il est donc plus avantageux de miser sur noir au prochain tirage.

## Indices
1. Que dit l'indépendance des tirages sur la loi du neuvième tirage ?
2. Si les $n$ tirages suivants sont équilibrés, que devient la fréquence globale de rouge quand $n$ est grand ?

## Étape clé
Comprendre que la fréquence se rapproche de $\frac12$ par **dilution** des huit premiers tirages, sans compensation.

## Corrigé
**La ligne 3 est fausse.** Par indépendance, le neuvième tirage donne noir avec probabilité $\frac12$, quoi qu'il se soit passé avant. La fréquence revient vers $\frac12$ sans aucune compensation : si, sur les $n$ tirages suivants, la fréquence de rouge est proche de $\frac12$, la fréquence globale vaut environ $\frac{8+n/2}{8+n}$, qui tend vers $\frac12$. Les huit rouges initiaux sont dilués, pas rattrapés. Les lignes 1 et 2 sont justes ; la ligne 4, qui découle de la ligne 3, est fausse : les deux mises sont équivalentes.

## Erreurs fréquentes
- Placer la faute en ligne 1 : la loi des grands nombres s'applique bien, c'est son interprétation qui est fausse.
- Pour un exposé : proposer aux élèves une simulation, où l'on observe que l'écart entre nombres de rouges et de noirs ne se résorbe pas, alors que la fréquence se stabilise.
