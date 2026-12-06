---
id: algorithme-euclide-calcul-1
type: calcul
titre: "PGCD et coefficients de Bézout"
notions: [algorithme-euclide, theoreme-bezout]
geste: appliquer
difficulte: 1
duree: 12
profils: []
confusions: [dernier-reste-nul]
reponse: '42 = 8 \times 1218 - 7 \times 1386'
origine: lemme
relecture: a-relire
---

## Énoncé
À l'aide de l'algorithme d'Euclide, calcule $d = \operatorname{pgcd}(1386, 1218)$, puis trouve des entiers $u, v$ tels que $1386u + 1218v = d$.

## Indices
1. Commence par $1386 = 1218 \times 1 + 168$.
2. Continue jusqu'à obtenir un reste nul ; le PGCD est le reste précédent.
3. Pour les coefficients, exprime le PGCD à partir de la dernière division utile, puis remplace $168$ par son expression.

## Étape clé
La remontée : on remplace chaque reste par « dividende moins quotient fois diviseur », sans développer trop tôt.

## Corrigé
Divisions successives :
$$
1386 = 1218 \times 1 + 168, \qquad 1218 = 168 \times 7 + 42, \qquad 168 = 42 \times 4 + 0.
$$
Le dernier reste non nul est $42$, donc $d = 42$.

Remontée :
$$
42 = 1218 - 7 \times 168 = 1218 - 7 \times (1386 - 1218) = 8 \times 1218 - 7 \times 1386.
$$
Contrôle : $8 \times 1218 = 9\,744$ et $7 \times 1386 = 9\,702$, de différence $42$. On peut prendre $u = -7$ et $v = 8$.

## Erreurs fréquentes
- Écrire $1218 = 168 \times 7 + 42$ avec un quotient faux : vérifier $168 \times 7 = 1\,176$.
- Oublier de contrôler les coefficients à la fin.
