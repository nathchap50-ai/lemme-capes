---
id: tableur-calcul-1
type: calcul
titre: "Un placement à taux paramétré"
notions: [tableur]
geste: appliquer
difficulte: 1
duree: 10
profils: []
confusions: [dollar-oublie]
reponse: '\texttt{B12} = 1000 \times 1{,}05^{10} \approx 1\,628{,}89'
origine: lemme
relecture: a-relire
---

## Énoncé
On place 1 000 € à intérêts composés. Le taux annuel est saisi en `E1` (on y tape `0,05`). La colonne A contient les années (0 en `A2`, `=A2+1` en `A3`), la colonne B le capital (1000 en `B2`).

1. Quelle formule écrire en `B3` pour pouvoir la recopier vers le bas ?
2. Que contient la cellule `B12` ? Donne sa valeur exacte puis une valeur arrondie au centime.
3. Que se passe-t-il si l'on remplace `0,05` par `0,03` en `E1` ?

## Indices
1. Augmenter de 5 %, c'est multiplier par $1 + 0{,}05$.
2. Le taux doit rester en `E1` quand on recopie.
3. La ligne 12 correspond à l'année 10.

## Étape clé
Écrire `=B2*(1+$E$1)`, avec une référence absolue au taux.

## Corrigé
1. `=B2*(1+$E$1)` : `B2` se décale à la recopie, `$E$1` reste fixe.
2. La ligne $n + 2$ contient le capital après $n$ années, $C_n = 1000 \times 1{,}05^n$. `B12` contient donc $C_{10} = 1000 \times 1{,}05^{10} \approx 1\,628{,}89$ €.
3. Toute la colonne B est recalculée : `B12` affiche alors $1000 \times 1{,}03^{10} \approx 1\,343{,}92$ €.

## Erreurs fréquentes
- Écrire `=B2*(1+E1)` : à la recopie, la référence devient `E2`, cellule vide, et le capital reste constant.
- Écrire `=B2*0,05` : on obtient les intérêts de l'année, pas le capital.
