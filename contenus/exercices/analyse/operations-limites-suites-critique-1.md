---
id: operations-limites-suites-critique-1
type: critique
titre: "Zéro fois l'infini"
notions: [operations-limites-suites]
geste: verifier-hypotheses
difficulte: 1
duree: 10
profils: []
confusions: [forme-indeterminee-tranchee]
ligne_fautive: 3
origine: lemme
relecture: a-relire
---

## Énoncé
On cherche la limite de $w_n = n\left(\sqrt{1 + \frac1n} - 1\right)$, $n \geq 1$. Voici une réponse. Repère la première ligne fausse, explique l'erreur et donne la bonne limite.

## Raisonnement
1. La fonction racine carrée est continue en $1$ et $1 + \frac1n \to 1$, donc $\sqrt{1 + \frac1n} \to 1$.
2. Par différence, $\sqrt{1 + \frac1n} - 1 \to 0$.
3. Une suite de limite nulle multipliée par n'importe quelle suite donne une suite de limite nulle, donc $w_n \to 0$.

## Indices
1. Quelle est la limite du facteur $n$ ?
2. Le produit d'une suite de limite nulle par une suite **bornée** tend vers $0$ ; est-ce le cas ici ?
3. Multiplie par la quantité conjuguée $\sqrt{1 + \frac1n} + 1$.

## Étape clé
Reconnaître la forme indéterminée $0 \times \infty$ : le facteur $n$ n'est pas borné.

## Corrigé
Les lignes 1 et 2 sont justes. La **ligne 3** est fausse : la règle n'est vraie que si l'autre suite est bornée. Ici $n \to +\infty$ et l'on a une forme $0 \times \infty$ ; par exemple $\frac1n \times n^2 \to +\infty$.

Calcul correct. Pour $n \geq 1$,
$$
w_n = n \cdot \frac{\left(1 + \frac1n\right) - 1}{\sqrt{1 + \frac1n} + 1} = \frac{1}{\sqrt{1 + \frac1n} + 1}.
$$
D'après la ligne 1, le dénominateur tend vers $2$, donc $w_n \to \frac12$.

On peut aussi y voir un taux d'accroissement : $w_n = \dfrac{f(1 + h_n) - f(1)}{h_n}$ avec $f = \sqrt{\cdot}$ et $h_n = \frac1n \to 0$, qui tend vers $f'(1) = \frac12$.

## Erreurs fréquentes
- Accepter la ligne 3 parce que le résultat « $0$ » paraît naturel.
- Corriger en affirmant que $w_n \to +\infty$ : c'est trancher la forme indéterminée dans l'autre sens.
