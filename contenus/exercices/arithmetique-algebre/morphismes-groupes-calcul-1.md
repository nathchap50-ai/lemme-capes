---
id: morphismes-groupes-calcul-1
type: calcul
titre: "Noyau et image de k ↦ i^k"
notions: [morphismes-groupes]
geste: appliquer
difficulte: 1
duree: 10
profils: []
confusions: []
reponse: '\operatorname{Ker} f = 4\mathbb{Z},\ \operatorname{Im} f = \{1, i, -1, -i\}'
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $f : (\mathbb{Z}, +) \to (\mathbb{C}^*, \times)$ définie par $f(k) = i^k$. Montre que $f$ est un morphisme, puis détermine son noyau et son image.

## Indices
1. $i^{k + \ell} = i^k i^\ell$.
2. Pour quels $k$ a-t-on $i^k = 1$ ? Pense à la division euclidienne de $k$ par $4$.

## Étape clé
$i^4 = 1$ et $i, i^2, i^3 \neq 1$ : $i^k$ ne dépend que du reste de $k$ modulo $4$.

## Corrigé
$f(k + \ell) = i^{k+\ell} = i^k i^\ell = f(k)f(\ell)$ : c'est un morphisme.

Écrivons $k = 4q + r$ avec $r \in \{0, 1, 2, 3\}$. Comme $i^4 = 1$, $i^k = i^r \in \{1, i, -1, -i\}$, et $i^r = 1$ seulement pour $r = 0$.

Donc $\operatorname{Ker} f = 4\mathbb{Z}$ et $\operatorname{Im} f = \{1, i, -1, -i\} = \mathbb{U}_4$. Le noyau n'est pas réduit à $\{0\}$ : $f$ n'est pas injectif.
