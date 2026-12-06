---
id: comparaison-gendarmes-vf-1
type: vrai-faux
titre: "Majorée par une suite convergente"
notions: [comparaison-gendarmes]
geste: verifier-hypotheses
difficulte: 1
duree: 6
profils: []
confusions: [gendarmes-limites-differentes]
reponse: faux
origine: lemme
relecture: a-relire
---

## Énoncé
Soient $(u_n)$ et $(v_n)$ deux suites réelles telles que, pour tout $n \in \mathbb{N}$, $0 \leq u_n \leq v_n$.

Vrai ou faux : si $(v_n)$ converge, alors $(u_n)$ converge.

## Indices
1. Si $(v_n)$ converge vers $\ell$, entre quelles suites $(u_n)$ est-elle encadrée ? Ont-elles la même limite ?
2. Essaie $v_n = 1$ pour tout $n$.

## Étape clé
Remarquer que les deux bornes $0$ et $v_n$ n'ont pas forcément la même limite : le théorème des gendarmes ne s'applique que si $\lim v_n = 0$.

## Corrigé
L'assertion est **fausse**. Prenons $v_n = 1$ et $u_n = \dfrac{1 + (-1)^n}{2}$ pour tout $n$. Alors $u_n \in \{0, 1\}$, donc $0 \leq u_n \leq v_n$, et $(v_n)$ converge vers $1$. Mais $(u_n)$ vaut $1$ pour $n$ pair et $0$ pour $n$ impair : si elle convergeait vers $L$, avec $\varepsilon = \frac14$ on aurait $|u_{n+1} - u_n| \leq \frac12$ pour $n$ assez grand, alors que $|u_{n+1} - u_n| = 1$. Elle diverge.

En revanche, si $v_n \to 0$, alors $u_n \to 0$ par le théorème des gendarmes.

## Erreurs fréquentes
- Appliquer le théorème des gendarmes avec deux bornes de limites différentes ($0$ et $\ell$).
- Conclure seulement « $(u_n)$ est bornée » et croire que cela suffit à la convergence.
