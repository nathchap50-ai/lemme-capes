---
id: puissances-racines-carrees-critique-1
type: critique
titre: "La racine d'un carré"
notions: [puissances-racines-carrees]
geste: verifier-hypotheses
difficulte: 1
duree: 8
profils: []
confusions: [racine-du-carre-sans-valeur-absolue]
ligne_fautive: 2
origine: lemme
relecture: a-relire
---

## Énoncé
On veut simplifier $E(x) = \sqrt{x^2 - 2x + 1}$ pour $x$ réel. Trouve la ligne fautive et donne l'expression correcte.

## Raisonnement
1. Pour tout réel $x$, $x^2 - 2x + 1 = (x - 1)^2$.
2. Donc $\sqrt{(x - 1)^2} = x - 1$.
3. Ainsi $E(x) = x - 1$ pour tout réel $x$.

## Indices
1. Calcule $E(0)$ directement et avec la ligne 3.
2. Une racine carrée peut-elle être négative ?
3. Que vaut $\sqrt{a^2}$ pour un réel $a$ quelconque ?

## Étape clé
$\sqrt{a^2} = |a|$, et non $a$.

## Corrigé
**La ligne 2 est fausse** : $\sqrt{a^2} = |a|$ pour tout réel $a$. Avec $x = 0$, $E(0) = \sqrt{1} = 1$, alors que la ligne 3 donnerait $-1$.

**Expression correcte** : $E(x) = |x - 1|$, c'est-à-dire $E(x) = x - 1$ si $x \geq 1$ et $E(x) = 1 - x$ si $x < 1$.

## Erreurs fréquentes
- Corriger en $\pm(x - 1)$ : une racine carrée est un nombre bien déterminé, positif.
