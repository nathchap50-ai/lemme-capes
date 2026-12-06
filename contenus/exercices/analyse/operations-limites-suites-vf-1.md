---
id: operations-limites-suites-vf-1
type: vrai-faux
titre: "Somme convergente et un terme convergent"
notions: [operations-limites-suites]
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
Soient $(u_n)$ et $(v_n)$ deux suites réelles.

Vrai ou faux : si $(u_n)$ et $(u_n + v_n)$ convergent, alors $(v_n)$ converge.

## Indices
1. Exprime $v_n$ à l'aide des deux suites dont on sait qu'elles convergent.
2. Compare avec l'énoncé analogue pour le produit : « si $(u_n)$ et $(u_n v_n)$ convergent, alors $(v_n)$ converge ». Est-il vrai ?

## Étape clé
Écrire $v_n = (u_n + v_n) - u_n$ : $(v_n)$ est une différence de deux suites convergentes.

## Corrigé
L'assertion est **vraie**. Notons $\ell = \lim u_n$ et $L = \lim(u_n + v_n)$, qui existent par hypothèse. Pour tout $n$, $v_n = (u_n + v_n) - u_n$, différence de deux suites convergentes ; par opération sur les limites, $(v_n)$ converge vers $L - \ell$.

Remarque : l'énoncé analogue pour le produit est **faux**. Avec $u_n = 0$ et $v_n = (-1)^n$, les suites $(u_n)$ et $(u_n v_n)$ sont nulles, donc convergentes, et $(v_n)$ diverge. Le quotient $v_n = \frac{u_n v_n}{u_n}$ n'est utilisable que si $\lim u_n \neq 0$.

## Erreurs fréquentes
- Répondre « faux » par réflexe en pensant à $(-1)^n$ et $-(-1)^n$ : dans cet exemple, $(u_n)$ ne converge pas, l'hypothèse n'est pas satisfaite.
- Écrire $\lim v_n = \lim(u_n + v_n) - \lim u_n$ sans dire pourquoi $\lim v_n$ existe : c'est la règle sur les différences qui donne l'existence.
