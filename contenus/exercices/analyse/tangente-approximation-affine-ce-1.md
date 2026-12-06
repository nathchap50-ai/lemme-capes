---
id: tangente-approximation-affine-ce-1
type: contre-exemple
titre: "Ce que la tangente n'est pas"
notions: [tangente-approximation-affine]
geste: verifier-hypotheses
difficulte: 2
duree: 15
profils: []
confusions: [tangente-un-seul-point-commun]
origine: lemme
relecture: a-relire
---

## Énoncé
Un élève définit la tangente comme « la droite qui touche la courbe en un seul point sans la traverser ». Pour lui montrer que cette définition ne convient pas, donne, en justifiant :
1. une fonction dérivable et un point où la courbe **traverse** sa tangente ;
2. une fonction dérivable et une tangente qui **recoupe** la courbe en un autre point ;
3. une fonction dérivable et une droite non verticale qui ne rencontre la courbe qu'en un point sans être tangente.

## Indices
1. Pense à la fonction cube.
2. Pour la question 2, écris la tangente en $1$ à $y = x^3$ et factorise $x^3 - (3x - 2)$ par $(x-1)^2$.
3. Pour la question 3, cherche une droite de pente négative et une fonction croissante.

## Étape clé
Pour la question 2, savoir que si la droite est tangente en $a$, le polynôme $f(x) - t(x)$ est divisible par $(x - a)^2$.

## Corrigé
**1.** $f(x) = x^3$, $a = 0$ : $f(0) = 0$, $f'(0) = 0$, la tangente est la droite $y = 0$. Pour $x < 0$, $x^3 < 0$ (courbe sous la tangente) ; pour $x > 0$, $x^3 > 0$ (au-dessus). La courbe traverse sa tangente.

**2.** Même fonction, $a = 1$ : $f(1) = 1$, $f'(1) = 3$, tangente $y = 3(x - 1) + 1 = 3x - 2$. Or
$$
x^3 - (3x - 2) = x^3 - 3x + 2 = (x - 1)^2(x + 2),
$$
(développer : $(x^2 - 2x + 1)(x + 2) = x^3 - 3x + 2$). Cette expression s'annule aussi en $x = -2$ : la tangente recoupe la courbe au point $(-2, -8)$.

**3.** $f = \exp$ et la droite $y = 1 - x$. Elle passe par $(0, 1)$, qui est sur la courbe. Posons $k(x) = e^x + x - 1$ : $k$ est strictement croissante (somme de deux fonctions strictement croissantes) et $k(0) = 0$, donc $e^x = 1 - x$ seulement pour $x = 0$. La droite rencontre la courbe en un seul point, mais sa pente $-1$ diffère de $\exp'(0) = 1$ : ce n'est pas la tangente.

La bonne définition passe par la limite des sécantes : la tangente en $a$ est la droite de pente $f'(a)$ passant par $(a, f(a))$.

## Erreurs fréquentes
- Pour la question 3, proposer une droite verticale : elle rencontre toujours le graphe d'une fonction en au plus un point, ce qui est vrai mais sans intérêt ici (d'où la condition « non verticale »).
- Pour la question 2, affirmer que la tangente recoupe la courbe sans calculer le point d'intersection.
