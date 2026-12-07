---
id: decomposition-elements-simples-critique-1
type: critique
titre: "La partie entière oubliée"
notions: [decomposition-elements-simples]
geste: verifier-hypotheses
difficulte: 1
duree: 8
profils: []
confusions: [elements-simples-partie-entiere]
ligne_fautive: 2
origine: lemme
relecture: a-relire
---

## Énoncé
Un élève décompose $F = \dfrac{X^3}{X^2 - 1}$. Trouve la ligne fautive et donne la bonne décomposition.

## Raisonnement
1. $X^2 - 1 = (X - 1)(X + 1)$ : deux pôles simples, $1$ et $-1$.
2. On écrit $F = \dfrac{a}{X - 1} + \dfrac{b}{X + 1}$.
3. $a = \dfrac{1^3}{1 + 1} = \dfrac12$ et $b = \dfrac{(-1)^3}{-1 - 1} = \dfrac12$.
4. Donc $F = \dfrac{1/2}{X - 1} + \dfrac{1/2}{X + 1}$.

## Indices
1. Compare les degrés du numérateur et du dénominateur.
2. Quand $x \to +\infty$, comment se comportent $F(x)$ et le résultat de la ligne 4 ?

## Étape clé
$\deg X^3 \geq \deg(X^2 - 1)$ : il y a une partie entière non nulle.

## Corrigé
Le résultat est faux : $F(x) \sim x$ en $+\infty$, alors que l'expression de la ligne 4 tend vers $0$.

**La ligne 2 est fausse** : comme $\deg A = 3 \geq 2 = \deg B$, il faut d'abord la partie entière. $X^3 = X(X^2 - 1) + X$, donc $F = X + \dfrac{X}{X^2 - 1}$, puis les coefficients des pôles se calculent sur $\frac{X}{X^2 - 1}$ : $\frac12$ en $1$ et $\frac{-1}{-2} = \frac12$ en $-1$.
$$
F = X + \frac{1/2}{X - 1} + \frac{1/2}{X + 1}.
$$
Les coefficients de la ligne 3 étaient justes, et ce n'est pas un hasard : la partie entière n'a pas de pôle, donc le coefficient d'un pôle simple vaut toujours $A(a)/Q(a)$. C'est la partie entière $X$ qui manquait.
