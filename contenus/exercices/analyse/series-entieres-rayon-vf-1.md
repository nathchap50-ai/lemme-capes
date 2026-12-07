---
id: series-entieres-rayon-vf-1
type: vrai-faux
titre: "Rayon du produit terme à terme des coefficients"
notions: [series-entieres-rayon]
geste: verifier-hypotheses
difficulte: 2
duree: 15
profils: []
confusions: []
reponse: faux
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $\sum a_n x^n$ et $\sum b_n x^n$ deux séries entières de rayons $R_a$ et $R_b$, réels strictement positifs. L'assertion suivante est-elle vraie ou fausse ? Justifie.

« La série entière $\sum a_n b_n x^n$ a pour rayon $R_a R_b$. »

## Indices
1. Si $(a_n r^n)$ et $(b_n s^n)$ sont bornées, que dire de $(a_n b_n (rs)^n)$ ?
2. Pour un contre-exemple, cherche des coefficients qui sont grands à tour de rôle : l'un aux indices pairs, l'autre aux indices impairs.

## Étape clé
Le produit de deux suites bornées est borné : cela donne $R \geq R_a R_b$. L'égalité peut échouer quand $a_n$ et $b_n$ ne sont pas grands aux mêmes indices.

## Corrigé
**Faux.** Notons $R$ le rayon de $\sum a_n b_n x^n$.

**Ce qui est vrai : $R \geq R_a R_b$.** Soit $0 \leq r < R_a$ et $0 \leq s < R_b$. Les suites $(a_n r^n)$ et $(b_n s^n)$ sont bornées, donc leur produit $(a_n b_n (rs)^n)$ aussi : $R \geq rs$. En faisant tendre $r$ vers $R_a$ et $s$ vers $R_b$, $R \geq R_a R_b$.

**L'égalité peut échouer.** Posons
$$
a_n = \begin{cases} 2^n & n \text{ pair} \\ 1 & n \text{ impair} \end{cases}, \qquad b_n = \begin{cases} 1 & n \text{ pair} \\ 2^n & n \text{ impair.} \end{cases}
$$
- Pour $r \geq 0$, $(a_n r^n)$ est bornée si et seulement si $\bigl((2r)^{2k}\bigr)$ et $\bigl(r^{2k+1}\bigr)$ le sont, soit $r \leq \frac12$ : $R_a = \frac12$. De même, $R_b = \frac12$.
- Mais $a_n b_n = 2^n$ pour tout $n$, donc $R = \frac12 \neq \frac14 = R_a R_b$.

## Erreurs fréquentes
- « Démontrer » l'égalité avec d'Alembert : les quotients $\frac{a_{n+1}}{a_n}$ n'ont pas toujours de limite, comme dans le contre-exemple.
- Prouver seulement $R \geq R_a R_b$ et conclure à l'égalité.
- Proposer un contre-exemple où $a_n b_n = 0$ pour tout $n$ sans le dire : il marche ($R = +\infty$), mais il faut le justifier.
