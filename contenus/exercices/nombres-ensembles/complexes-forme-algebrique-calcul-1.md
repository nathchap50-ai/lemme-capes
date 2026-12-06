---
id: complexes-forme-algebrique-calcul-1
type: calcul
titre: "Équation du premier degré dans C"
notions: [complexes-forme-algebrique]
geste: appliquer
difficulte: 1
duree: 8
profils: []
confusions: []
reponse: '1 - 2i'
origine: lemme
relecture: a-relire
---

## Énoncé
Résous dans $\mathbb{C}$ l'équation $(1 + i)z = 3 - i$. Donne la solution sous forme algébrique.

## Indices
1. $1 + i \neq 0$ : l'équation a une unique solution, $z = \frac{3 - i}{1 + i}$.
2. Multiplie numérateur et dénominateur par le conjugué $1 - i$.
3. Vérifie en remultipliant par $1 + i$.

## Étape clé
Rendre le dénominateur réel en multipliant par son conjugué.

## Corrigé
Comme $1 + i \neq 0$, l'équation équivaut à $z = \dfrac{3 - i}{1 + i}$. Or
$$
\frac{3 - i}{1 + i} = \frac{(3 - i)(1 - i)}{(1 + i)(1 - i)} = \frac{3 - 3i - i + i^2}{2} = \frac{2 - 4i}{2} = 1 - 2i .
$$
L'unique solution est $z = 1 - 2i$.

**Vérification** : $(1 + i)(1 - 2i) = 1 - 2i + i - 2i^2 = 3 - i$.

## Erreurs fréquentes
- Poser $z = x + iy$ et résoudre un système : c'est correct, mais plus long.
- Oublier que $(1 + i)(1 - i) = 1 - i^2 = 2$, et non $0$.
