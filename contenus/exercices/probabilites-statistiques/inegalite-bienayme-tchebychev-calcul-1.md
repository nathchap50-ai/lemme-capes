---
id: inegalite-bienayme-tchebychev-calcul-1
type: calcul
titre: "Minorer la probabilité d'un encadrement"
notions: [inegalite-bienayme-tchebychev]
geste: appliquer
difficulte: 1
duree: 10
profils: []
confusions: [borne-prise-pour-valeur]
reponse: '\frac{3}{4}'
origine: lemme
relecture: a-relire
---

## Énoncé
Le nombre $X$ de clients d'un magasin un jour donné a pour espérance $50$ et pour variance $25$. Sans autre information sur la loi de $X$, donne un minorant de $P(40<X<60)$.

## Indices
1. $(40<X<60)=(|X-50|<10)$.
2. Applique l'inégalité de Bienaymé-Tchebychev à l'événement contraire $(|X-50|\geq 10)$.

## Étape clé
Réécrire l'encadrement comme un écart à l'espérance, puis passer au contraire.

## Corrigé
On a $(40<X<60)=(|X-E(X)|<10)$, événement contraire de $(|X-E(X)|\geq 10)$. Par l'inégalité de Bienaymé-Tchebychev,
$$
P(|X-50|\geq 10)\leq\frac{V(X)}{10^2}=\frac{25}{100}=\frac14,
$$
donc
$$
P(40<X<60)\geq 1-\frac14=\frac34.
$$
C'est un minorant valable pour toute loi d'espérance $50$ et de variance $25$ ; pour une loi précise, la probabilité est souvent bien plus grande.

## Erreurs fréquentes
- Affirmer $P(40<X<60)=\frac34$ : on n'obtient qu'une inégalité.
- Diviser par $10$ au lieu de $10^2$.
