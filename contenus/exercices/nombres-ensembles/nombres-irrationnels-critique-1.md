---
id: nombres-irrationnels-critique-1
type: critique
titre: "Irrationnel parce que les décimales ne s'arrêtent pas ?"
notions: [nombres-irrationnels]
geste: verifier-hypotheses
difficulte: 1
duree: 8
profils: []
confusions: [irrationnel-car-decimales-infinies]
ligne_fautive: 3
origine: lemme
relecture: a-relire
---

## Énoncé
Un élève de seconde justifie ainsi que $\sqrt{2}$ est irrationnel. Trouve la ligne fautive, puis explique ce qu'il faudrait dire.

## Raisonnement
1. La calculatrice donne $\sqrt{2} \approx 1{,}414\,213\,562$.
2. L'écriture décimale de $\sqrt{2}$ ne s'arrête jamais.
3. Un nombre dont l'écriture décimale ne s'arrête jamais est irrationnel.
4. Donc $\sqrt{2}$ est irrationnel.

## Indices
1. Quelle est l'écriture décimale de $\frac{1}{3}$ ?
2. La ligne 2 est vraie, mais d'où l'élève le sait-il ?
3. Quel type de raisonnement prouve vraiment le résultat ?

## Étape clé
Distinguer « non décimal » (écriture illimitée) et « irrationnel » (écriture illimitée **non périodique**).

## Corrigé
**La ligne 3 est fausse** : $\frac{1}{3} = 0{,}333\ldots$ a une écriture décimale illimitée et il est rationnel. Une écriture illimitée caractérise les nombres non décimaux ; les irrationnels sont ceux dont le développement n'est pas périodique.

La ligne 2 est vraie ($\sqrt{2}$ n'est pas décimal), mais la calculatrice ne permet pas de la constater : elle n'affiche qu'un nombre fini de chiffres.

**Ce qu'il faut dire.** On raisonne par l'absurde : si $\sqrt{2} = \frac{a}{b}$ avec $a, b$ premiers entre eux, alors $a^2 = 2b^2$, d'où $a$ pair, puis $b$ pair, ce qui contredit $a \wedge b = 1$.

## Erreurs fréquentes
- Accuser la ligne 1 : c'est un constat correct, bien qu'insuffisant.
- Remplacer l'argument par « le développement n'est pas périodique » sans pouvoir le démontrer.
