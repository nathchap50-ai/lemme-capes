---
id: suites-generalites-vf-1
type: vrai-faux
titre: "Suite croissante et fonction associée"
notions: [suites-generalites]
geste: verifier-hypotheses
difficulte: 1
duree: 8
profils: []
confusions: []
reponse: faux
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $f : [0,+\infty[ \to \mathbb{R}$ une fonction et $(u_n)_{n\in\mathbb{N}}$ la suite définie par $u_n = f(n)$.

Vrai ou faux : si la suite $(u_n)$ est croissante, alors la fonction $f$ est croissante sur $[0,+\infty[$.

## Indices
1. La suite ne « voit » la fonction qu'aux entiers.
2. Cherche une fonction qui prend la même valeur en chaque entier mais qui varie entre deux entiers.
3. Pense à une fonction trigonométrique qui s'annule en tout entier.

## Étape clé
Comprendre que l'implication démontrée en cours va dans un seul sens : $f$ croissante entraîne $(f(n))$ croissante.

## Corrigé
L'assertion est **fausse**.

Soit $f(x) = \sin(\pi x)$. Pour tout $n\in\mathbb{N}$, $u_n = \sin(n\pi) = 0$ : la suite $(u_n)$ est constante, donc croissante.

Mais $f$ n'est pas croissante sur $[0,+\infty[$ : $f\left(\tfrac12\right) = 1$ et $f(1) = 0$, avec $\tfrac12 < 1$ et $f\left(\tfrac12\right) > f(1)$.

Si l'on veut une suite strictement croissante, $g(x) = x + 2\sin(\pi x)$ convient aussi : $g(n) = n$, alors que $g\left(\tfrac12\right) = \tfrac52 > g(1) = 1$.

## Erreurs fréquentes
- Croire que la propriété « $f$ croissante $\Rightarrow$ $(f(n))$ croissante » est une équivalence.
- Donner un exemple où $f$ est croissante : un exemple ne réfute pas une implication, il faut un contre-exemple où l'hypothèse est vraie et la conclusion fausse.
