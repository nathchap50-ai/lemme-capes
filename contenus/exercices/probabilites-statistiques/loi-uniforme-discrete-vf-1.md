---
id: loi-uniforme-discrete-vf-1
type: vrai-faux
titre: "Carré d'une variable uniforme"
notions: [loi-uniforme-discrete]
geste: verifier-hypotheses
difficulte: 1
duree: 6
profils: []
confusions: []
reponse: vrai
origine: lemme
relecture: a-relire
---

## Énoncé
$X$ est le résultat d'un dé équilibré. Vrai ou faux : $X^2$ suit la loi uniforme sur $\{1,4,9,16,25,36\}$.

## Indices
1. Pour chaque valeur $y$, combien de valeurs de $X$ donnent $X^2=y$ ?
2. La fonction carré est-elle injective sur $\llbracket 1,6\rrbracket$ ?

## Étape clé
L'injectivité de $x\mapsto x^2$ sur les valeurs **positives** prises par $X$.

## Corrigé
**Vrai.** La fonction $x\mapsto x^2$ est injective sur $\llbracket 1,6\rrbracket$, ensemble de réels positifs. Pour $k\in\llbracket 1,6\rrbracket$, $(X^2=k^2)=(X=k)$, donc $P(X^2=k^2)=\frac16$ : $X^2$ suit la loi uniforme sur $\{1,4,9,16,25,36\}$.

Ce serait faux si $X$ prenait des valeurs opposées, par exemple $X$ uniforme sur $\{-1,0,1\}$ : $P(X^2=1)=\frac23$ et $P(X^2=0)=\frac13$.

## Erreurs fréquentes
- Répondre « faux » en pensant qu'une transformation non affine détruit toujours l'uniformité : pour une loi discrète, c'est l'injectivité qui compte.
