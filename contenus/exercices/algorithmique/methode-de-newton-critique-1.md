---
id: methode-de-newton-critique-1
type: critique
titre: "Des termes bien définis ne suffisent pas"
notions: [methode-de-newton]
geste: verifier-hypotheses
difficulte: 1
duree: 8
profils: []
confusions: [newton-converge-toujours]
ligne_fautive: 3
origine: lemme
relecture: a-relire
---

## Énoncé
Un étudiant applique la méthode de Newton à $f(x) = x^3 - 2x + 2$ à partir de $x_0 = 0$ et conclut ainsi. Trouve la ligne fautive.

## Raisonnement
1. $f$ est dérivable sur $\mathbb{R}$ et $f'(x) = 3x^2 - 2$.
2. On a $f'(0) = -2 \neq 0$, d'où $x_1 = 1$ ; puis $f'(1) = 1 \neq 0$, d'où $x_2 = 0$.
3. Tous les termes sont bien définis, donc la suite de Newton converge.
4. Sa limite $\ell$ vérifie $\ell = \ell - \frac{f(\ell)}{f'(\ell)}$, donc $f(\ell) = 0$.

## Indices
1. Calcule $x_3$ et $x_4$.
2. Quelles hypothèses garantissent la convergence dans le cas convexe ?

## Étape clé
Le fait que la suite soit définie ne dit rien de sa convergence.

## Corrigé
**La ligne 3 est fausse.** Comme $x_2 = x_0$, la suite est périodique : $0, 1, 0, 1, \dots$ Elle est bien définie mais ne converge pas. La ligne 4 suppose une convergence qui n'est pas établie.

Les théorèmes de convergence demandent des hypothèses précises, par exemple : $f$ convexe, $f' > 0$ sur un intervalle $[a, b]$ où $f$ change de signe, et $x_0$ choisi entre le zéro et $b$. Ici $f$ n'a pas de zéro dans $[0, 1]$ (son minimum sur cet intervalle vaut environ $0{,}91$) ; son unique racine réelle est voisine de $-1{,}77$.

## Erreurs fréquentes
- Accuser la ligne 4 : le passage à la limite est correct **si** la suite converge et si $f'(\ell) \neq 0$.
- Croire qu'un algorithme qui « tourne » sans erreur fournit un résultat juste.
