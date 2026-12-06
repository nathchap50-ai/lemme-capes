---
id: nombres-premiers-ce-1
type: contre-exemple
titre: "Nombres de Mersenne"
notions: [nombres-premiers]
geste: verifier-hypotheses
difficulte: 2
duree: 12
profils: []
confusions: []
origine: lemme
relecture: a-relire
---

## Énoncé
1. Montre que si $n \geq 2$ et $2^n - 1$ est premier, alors $n$ est premier.
2. Donne un nombre premier $n$ tel que $2^n - 1$ ne soit pas premier, en vérifiant ta factorisation.

## Indices
1. Si $n = ab$ avec $1 < a < n$, utilise $x^b - 1 = (x - 1)(x^{b-1} + \cdots + 1)$ avec $x = 2^a$.
2. Pour la question 2, essaie les premiers $2, 3, 5, 7, 11$.
3. $2^{11} - 1 = 2047$ : teste la divisibilité par $23$.

## Étape clé
Pour la question 1, raisonner par contraposée : un $n$ composé donne une factorisation explicite de $2^n - 1$.

## Corrigé
1. Par contraposée. Supposons $n = ab$ avec $1 < a < n$ (donc $1 < b < n$). Avec $x = 2^a$,
$$
2^n - 1 = x^b - 1 = (x - 1)(x^{b-1} + x^{b-2} + \cdots + 1).
$$
Le premier facteur vaut $2^a - 1 \geq 3$, et il est strictement inférieur à $2^n - 1$ car $a < n$. Donc $2^n - 1$ a un diviseur strictement compris entre $1$ et lui-même : il n'est pas premier.

2. $n = 11$ est premier, et $2^{11} - 1 = 2047 = 23 \times 89$. Contrôle : $23 \times 89 = 23 \times 90 - 23 = 2070 - 23 = 2047$.

Pour $n = 2, 3, 5, 7$, on obtient $3, 7, 31, 127$, tous premiers : c'est pourquoi la réciproque semble vraie si l'on ne teste que de petites valeurs.

## Erreurs fréquentes
- Croire que la propriété démontrée en 1 a une réciproque.
- Oublier de vérifier que le facteur trouvé est différent de $1$ et de $2^n - 1$.
