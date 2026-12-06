---
id: racines-multiplicite-demo-1
type: demonstration
titre: "Un polynôme périodique est constant"
notions: [racines-multiplicite]
geste: rediger-preuve
difficulte: 2
duree: 15
profils: []
confusions: []
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $P \in \mathbb{R}[X]$ tel que $P(x + 1) = P(x)$ pour tout réel $x$. Montre que $P$ est constant.

## Indices
1. Que vaut $P(n)$ pour $n \in \mathbb{N}$ ?
2. Considère $Q = P - P(0)$.
3. Combien de racines $Q$ a-t-il ?

## Étape clé
$Q = P - P(0)$ s'annule en tous les entiers naturels : une infinité de racines.

## Corrigé
Par récurrence, $P(n) = P(0)$ pour tout $n \in \mathbb{N}$ : c'est vrai pour $n = 0$, et si $P(n) = P(0)$, alors $P(n + 1) = P(n) = P(0)$.

Le polynôme $Q = P - P(0)$ (on retire la constante $P(0)$) s'annule en tout entier naturel, donc a une infinité de racines. Un polynôme non nul a un nombre fini de racines (au plus son degré), donc $Q = 0$ et $P = P(0)$ est constant.

**Remarque.** C'est faux pour des fonctions quelconques : $x \mapsto \sin(2\pi x)$ vérifie la même relation sans être constante.
