---
id: sens-de-variation-derivee-ce-1
type: contre-exemple
titre: "Stricte croissance et dérivée qui s'annule souvent"
notions: [sens-de-variation-derivee]
geste: verifier-hypotheses
difficulte: 2
duree: 10
profils: []
confusions: [strictement-croissante-derivee-strictement-positive]
origine: lemme
relecture: a-relire
---

## Énoncé
Donne une fonction $f$ dérivable sur $\mathbb{R}$, strictement croissante sur $\mathbb{R}$, dont la dérivée s'annule en une infinité de points. Justifie toutes les propriétés.

## Indices
1. $x \mapsto x^3$ a une dérivée nulle en un seul point. Il faut une dérivée positive avec une infinité de zéros.
2. Pense à $1 - \cos x$.
3. Pour la stricte croissance, il suffit que la dérivée soit positive et ne soit nulle sur aucun intervalle ouvert non vide.

## Étape clé
Justifier la **stricte** croissance : $f' \geq 0$ ne donne que la croissance large ; il faut utiliser que les zéros de $f'$ sont isolés.

## Corrigé
Soit $f(x) = x - \sin x$. Elle est dérivable sur $\mathbb{R}$, avec $f'(x) = 1 - \cos x \geq 0$.

- *Zéros de $f'$.* $f'(x) = 0 \iff \cos x = 1 \iff x \in 2\pi\mathbb{Z}$ : une infinité de points.
- *Stricte croissance.* $f' \geq 0$, donc $f$ est croissante. Supposons $f(x) = f(y)$ avec $x < y$ : $f$ croissante est alors constante sur $[x,y]$, donc $f' = 0$ sur $]x,y[$. Mais $]x,y[$ contient une infinité de réels et $f'$ ne s'annule que sur $2\pi\mathbb{Z}$, qui ne contient aucun intervalle ouvert non vide : contradiction. Donc $f$ est strictement croissante sur $\mathbb{R}$.

On peut aussi raisonner directement : sur chaque $[2k\pi, 2(k+1)\pi]$, $f' > 0$ sauf aux extrémités, donc $f$ y est strictement croissante (accroissements finis), et ces segments recouvrent $\mathbb{R}$ en se recollant.

## Erreurs fréquentes
- Conclure « $f' \geq 0$, donc $f$ strictement croissante ».
- Proposer $x \mapsto \sin x$, qui n'est pas monotone. En revanche, $x \mapsto x + \sin x$ convient aussi ($1 + \cos x \geq 0$, nulle seulement sur $\pi + 2\pi\mathbb{Z}$), avec la même justification.
