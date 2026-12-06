---
id: suites-arithmetiques-geometriques-critique-1
type: critique
titre: "Raison supérieure à 1, donc croissante ?"
notions: [suites-arithmetiques-geometriques]
geste: verifier-hypotheses
difficulte: 1
duree: 8
profils: []
confusions: []
ligne_fautive: 3
origine: lemme
relecture: a-relire
---

## Énoncé
Pour tout $n\in\mathbb{N}$, on pose $u_n = -3 \times 2^n$. On demande d'étudier le sens de variation et la limite de $(u_n)$. Voici une réponse d'élève. Repère la première ligne fausse, explique l'erreur et rédige une correction.

## Raisonnement
1. Pour tout $n$, $u_{n+1} = -3 \times 2^{n+1} = 2u_n$, donc $(u_n)$ est géométrique de raison $2$.
2. Comme $2 > 1$, la suite $(2^n)$ est croissante et tend vers $+\infty$.
3. Une suite géométrique de raison strictement supérieure à $1$ est croissante et tend vers $+\infty$, donc $(u_n)$ est croissante et tend vers $+\infty$.
4. En particulier, $u_n \geq u_0 = -3$ pour tout $n$.

## Indices
1. Calcule $u_0$, $u_1$, $u_2$.
2. La « règle » de la ligne 3 suppose quelque chose sur le premier terme.
3. Multiplier par un nombre négatif renverse le sens des inégalités.

## Étape clé
Le sens de variation d'une suite géométrique dépend de la raison **et** du signe du premier terme.

## Corrigé
Les lignes 1 et 2 sont justes. La **ligne 3** est fausse : la propriété invoquée n'est vraie que pour un premier terme strictement positif. Ici $u_0 = -3 < 0$, et l'on a $u_1 = -6$, $u_2 = -12$ : la suite décroît.

Correction. Pour tout $n$, $u_{n+1} - u_n = -3 \times 2^{n+1} + 3 \times 2^n = -3 \times 2^n < 0$ : la suite $(u_n)$ est strictement décroissante. De plus $2^n \to +\infty$ et $-3 < 0$, donc $u_n = -3 \times 2^n \to -\infty$.

La ligne 4 est une conséquence fausse de la ligne 3 : en réalité $u_n \leq u_0 = -3$ pour tout $n$.

## Erreurs fréquentes
- Retenir « $q > 1$ : croissante » comme une règle sans hypothèse sur $u_0$.
- Croire que la ligne 2 est fausse : elle est juste, c'est son transfert à $(u_n)$ qui ne l'est pas.
