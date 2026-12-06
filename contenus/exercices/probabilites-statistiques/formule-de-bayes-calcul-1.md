---
id: formule-de-bayes-calcul-1
type: calcul
titre: "De quelle machine vient la pièce défectueuse ?"
notions: [formule-de-bayes, probabilites-totales]
geste: appliquer
difficulte: 2
duree: 12
profils: []
confusions: [conditionnement-inverse]
reponse: '\frac{10}{21}'
origine: lemme
relecture: a-relire
---

## Énoncé
Trois machines $M_1$, $M_2$, $M_3$ produisent respectivement $50\,\%$, $30\,\%$ et $20\,\%$ des pièces d'une usine. Leurs taux de pièces défectueuses sont $1\,\%$, $2\,\%$ et $5\,\%$. On prélève une pièce au hasard : elle est défectueuse. Quelle est la probabilité qu'elle provienne de $M_3$ ?

## Indices
1. Note $D$ l'événement « la pièce est défectueuse » et calcule $P(D)$ par les probabilités totales.
2. Applique la formule de Bayes avec le système complet $(M_1,M_2,M_3)$.

## Étape clé
Identifier la donnée ($P_{M_3}(D)=0{,}05$) et la question ($P_D(M_3)$) : le conditionnement est inversé.

## Corrigé
$(M_1,M_2,M_3)$ est un système complet de probabilités non nulles. Par la formule des probabilités totales,
$$
P(D)=0{,}5\times 0{,}01+0{,}3\times 0{,}02+0{,}2\times 0{,}05=0{,}005+0{,}006+0{,}010=0{,}021>0.
$$
Par la formule de Bayes,
$$
P_D(M_3)=\frac{P(M_3)P_{M_3}(D)}{P(D)}=\frac{0{,}010}{0{,}021}=\frac{10}{21}\approx 0{,}48.
$$
La machine $M_3$ ne fabrique qu'un cinquième des pièces, mais près de la moitié des pièces défectueuses.

## Erreurs fréquentes
- Répondre $0{,}05$ (c'est $P_{M_3}(D)$) ou $0{,}2$ (c'est $P(M_3)$).
- Oublier de diviser par $P(D)$ et répondre $0{,}01$.
