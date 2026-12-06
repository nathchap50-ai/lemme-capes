---
id: division-euclidienne-polynomes-calcul-2
type: calcul
titre: "Reste de X^n par (X − 1)²"
notions: [division-euclidienne-polynomes, racines-multiplicite]
geste: appliquer
difficulte: 2
duree: 12
profils: []
confusions: [racine-double-une-equation]
reponse: 'R = nX + 1 - n'
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $n \geq 2$. Détermine le reste de la division euclidienne de $X^n$ par $(X - 1)^2$.

## Indices
1. Le reste s'écrit $R = aX + b$.
2. Évaluer en $1$ ne donne qu'une équation.
3. Dérive l'égalité $X^n = (X - 1)^2 Q + aX + b$, puis évalue en $1$.

## Étape clé
La dérivée de $(X - 1)^2 Q$ est $(X - 1)(2Q + (X - 1)Q')$, qui s'annule en $1$.

## Corrigé
$X^n = (X - 1)^2 Q + aX + b$ avec $a, b \in \mathbb{R}$.
- En $1$ : $1 = a + b$.
- En dérivant : $nX^{n-1} = 2(X - 1)Q + (X - 1)^2 Q' + a$ ; en $1$ : $n = a$.

Donc $a = n$, $b = 1 - n$ et
$$
R = nX + 1 - n.
$$
Contrôle pour $n = 2$ : $X^2 = (X - 1)^2 + 2X - 1$.

## Erreurs fréquentes
- Ne poser qu'une équation et choisir arbitrairement $a$ ou $b$.
