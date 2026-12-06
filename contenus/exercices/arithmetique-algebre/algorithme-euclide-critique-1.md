---
id: algorithme-euclide-critique-1
type: critique
titre: "Une remontée qui déraille"
notions: [algorithme-euclide, theoreme-bezout]
geste: verifier-hypotheses
difficulte: 2
duree: 10
profils: []
confusions: []
ligne_fautive: 5
origine: lemme
relecture: a-relire
---

## Énoncé
Un élève cherche $u, v$ tels que $252u + 198v = \operatorname{pgcd}(252, 198)$. Trouve la ligne fautive et corrige.

## Raisonnement
1. $252 = 198 \times 1 + 54$.
2. $198 = 54 \times 3 + 36$.
3. $54 = 36 \times 1 + 18$ et $36 = 18 \times 2 + 0$, donc le PGCD vaut $18$.
4. $18 = 54 - 36$.
5. $18 = 54 - (198 - 3 \times 54) = -2 \times 54 - 198$.
6. $18 = -2 \times (252 - 198) - 198 = -2 \times 252 + 198$.

## Indices
1. Vérifie numériquement le résultat final : que vaut $-2 \times 252 + 198$ ?
2. Contrôle chaque ligne de la remontée en calculant les deux membres.
3. Dans la ligne 5, développe $-(198 - 3 \times 54)$.

## Étape clé
Le signe devant une parenthèse : $54 - (198 - 3 \times 54) = 54 - 198 + 3 \times 54$.

## Corrigé
Le résultat final est faux : $-2 \times 252 + 198 = -306 \neq 18$. Les lignes 1 à 4 sont justes.

**La ligne 5 est fausse** : $54 - (198 - 3 \times 54) = 54 + 3 \times 54 - 198 = 4 \times 54 - 198$. L'élève a distribué le signe moins sur $198$ mais pas sur $-3 \times 54$ : il a écrit $54 - 198 - 3 \times 54$.

Suite corrigée :
$$
18 = 4 \times 54 - 198 = 4 \times (252 - 198) - 198 = 4 \times 252 - 5 \times 198.
$$
Contrôle : $1\,008 - 990 = 18$. On peut prendre $u = 4$, $v = -5$.

## Erreurs fréquentes
- Ne pas vérifier les coefficients obtenus : une seule multiplication suffit à détecter l'erreur.
