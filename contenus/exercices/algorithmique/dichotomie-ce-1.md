---
id: dichotomie-ce-1
type: contre-exemple
titre: "Un changement de signe sans zéro"
notions: [dichotomie]
geste: verifier-hypotheses
difficulte: 1
duree: 8
profils: []
confusions: [dichotomie-sans-continuite]
origine: lemme
relecture: a-relire
---

## Énoncé
Réfute l'affirmation : « si $f(a)\,f(b) < 0$, la méthode de dichotomie sur $[a, b]$ fournit des encadrements d'un zéro de $f$ ». Décris précisément le comportement de l'algorithme sur ton contre-exemple.

## Indices
1. Il faut une fonction non continue.
2. Une fonction qui « saute » de $-1$ à $1$ en $0$ convient.

## Étape clé
Prendre $f(x) = -1$ si $x < 0$ et $f(x) = 1$ si $x \geq 0$, sur $[-1, 1]$.

## Corrigé
**Contre-exemple.** Sur $[-1, 1]$, soit $f(x) = -1$ si $x < 0$ et $f(x) = 1$ si $x \geq 0$. On a $f(-1)\,f(1) = -1 < 0$, mais $f$ ne s'annule pas.

**Comportement.** Premier milieu : $m = 0$, $f(-1)\,f(0) = -1 \leq 0$, on garde $[-1, 0]$. Ensuite les milieux sont négatifs, $f(a)\,f(m) = 1 > 0$, et l'on garde la moitié droite : $[-\frac{1}{2}, 0]$, $[-\frac{1}{4}, 0]$, … Les encadrements $[-\frac{1}{2^n}, 0]$ convergent vers $0$, et $f(0) = 1 \neq 0$.

L'hypothèse de continuité est donc indispensable : c'est elle qui permet de conclure $f(c) = 0$ par passage à la limite.

## Erreurs fréquentes
- Proposer une fonction continue : il y a alors toujours un zéro dans $[a, b]$.
- Croire que l'algorithme « échoue » visiblement : il renvoie bien un encadrement, mais de $0$, qui n'est pas un zéro.
