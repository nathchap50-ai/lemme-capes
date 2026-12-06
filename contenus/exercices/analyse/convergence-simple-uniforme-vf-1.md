---
id: convergence-simple-uniforme-vf-1
type: vrai-faux
titre: "Uniforme sur chaque [0,a], donc sur [0,1[ ?"
notions: [convergence-simple-uniforme]
geste: verifier-hypotheses
difficulte: 1
duree: 8
profils: []
confusions: [uniforme-sur-segments-donc-sur-intervalle]
reponse: faux
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $(f_n)$ une suite de fonctions de $[0,1[$ dans $\mathbb{R}$. L'assertion suivante est-elle vraie ou fausse ? Justifie.

« Si, pour tout $a \in [0,1[$, $(f_n)$ converge uniformément vers la fonction nulle sur $[0,a]$, alors $(f_n)$ converge uniformément vers la fonction nulle sur $[0,1[$. »

## Indices
1. Pense à la suite de fonctions la plus simple qui tend vers $0$ sur $[0,1[$.
2. Pour $f_n(x) = x^n$, calcule $\sup_{[0,a]} f_n$ puis $\sup_{[0,1[} f_n$.

## Étape clé
Le rang $N$ obtenu sur $[0,a]$ dépend de $a$ ; il n'y a aucune raison d'en trouver un qui convienne pour tous les $a < 1$ à la fois.

## Corrigé
**Faux.** Soit $f_n(x) = x^n$ sur $[0,1[$.

- Pour $a \in [0,1[$, $f_n$ est croissante et positive sur $[0,a]$, donc $\sup_{[0,a]} |f_n| = a^n \to 0$ : la convergence vers $0$ est uniforme sur $[0,a]$.
- Sur $[0,1[$, pour tout $n$, $\sup_{[0,1[} x^n = 1$, puisque $x^n \leq 1$ et $x^n \to 1$ quand $x \to 1^-$. Ce sup ne tend pas vers $0$ : la convergence n'est pas uniforme sur $[0,1[$.

On peut aussi utiliser une suite : $x_n = 1 - \frac1n$ ($n \geq 1$) donne $f_n(x_n) = \left(1 - \frac1n\right)^n = \exp\!\left(n \ln\!\left(1 - \frac1n\right)\right) \to e^{-1} \neq 0$.

Ce qui est vrai : la convergence uniforme sur deux ensembles entraîne la convergence uniforme sur leur réunion (et donc sur une réunion finie), pas sur une réunion infinie.

## Erreurs fréquentes
- Répondre « vrai » en raisonnant « tout $x$ de $[0,1[$ est dans un $[0,a]$ » : cela ne prouve que la convergence simple.
- Proposer $x^n$ sans calculer les deux sup.
