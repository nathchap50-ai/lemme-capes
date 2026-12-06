---
id: bornes-atteintes-vf-1
type: vrai-faux
titre: "Strictement positive sur un segment"
notions: [bornes-atteintes]
geste: verifier-hypotheses
difficulte: 1
duree: 6
profils: []
confusions: []
reponse: vrai
origine: lemme
relecture: a-relire
---

## Énoncé
Soient $a < b$ deux réels et $f$ une fonction continue sur $[a,b]$ telle que $f(x) > 0$ pour tout $x \in [a,b]$.

Vrai ou faux : il existe un réel $m > 0$ tel que $f(x) \geq m$ pour tout $x \in [a,b]$.

## Indices
1. Le minimum de $f$ existe-t-il ?
2. Si oui, il est atteint en un point $c$ : que vaut alors son signe ?
3. Que se passe-t-il pour $x \mapsto x$ sur $]0,1]$ ?

## Étape clé
Utiliser que le minimum est **atteint** : c'est une valeur de $f$, donc il est strictement positif. Une simple borne inférieure pourrait valoir $0$.

## Corrigé
**Vrai.** $f$ est continue sur le segment $[a,b]$ : par le théorème des bornes atteintes, il existe $c \in [a,b]$ tel que $f(c) = \min_{[a,b]} f$. Posons $m = f(c)$. Par hypothèse $f(c) > 0$, donc $m > 0$, et $f(x) \geq m$ pour tout $x \in [a,b]$.

L'hypothèse « segment » est indispensable : $x \mapsto x$ est continue et strictement positive sur $]0,1]$, mais $\inf_{]0,1]} x = 0$, donc aucun $m > 0$ ne convient.

## Erreurs fréquentes
- Écrire « $f > 0$ donc $\inf f > 0$ » sans argument : c'est précisément ce qui est faux sur $]0,1]$.
- Prendre $m = \min(f(a), f(b))$ : le minimum n'est pas forcément atteint aux extrémités.
