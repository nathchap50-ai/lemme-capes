---
id: arbres-ponderes-calcul-1
type: calcul
titre: "Deux tirs au but"
notions: [arbres-ponderes]
geste: appliquer
difficulte: 1
duree: 10
profils: []
confusions: [conditionnelle-et-intersection]
reponse: '\frac{29}{100}'
origine: lemme
relecture: a-relire
---

## Énoncé
Une joueuse tire deux fois au but. Elle réussit le premier tir avec probabilité $0{,}7$. Si elle a réussi le premier, elle réussit le second avec probabilité $0{,}8$ ; sinon, avec probabilité $0{,}5$. Construis l'arbre pondéré, puis calcule la probabilité qu'elle réussisse exactement un tir.

## Indices
1. Note $R_1$ et $R_2$ les événements « premier tir réussi » et « second tir réussi ».
2. Les branches de second niveau portent $P_{R_1}(R_2)=0{,}8$, $P_{R_1}(\overline{R_2})=0{,}2$, $P_{\overline{R_1}}(R_2)=0{,}5$, $P_{\overline{R_1}}(\overline{R_2})=0{,}5$.
3. Deux chemins réalisent l'événement cherché.

## Étape clé
Identifier les deux chemins $R_1\to\overline{R_2}$ et $\overline{R_1}\to R_2$, qui correspondent à deux événements incompatibles.

## Corrigé
Premier niveau : $R_1$ ($0{,}7$) et $\overline{R_1}$ ($0{,}3$). Second niveau : sous $R_1$, $R_2$ ($0{,}8$) et $\overline{R_2}$ ($0{,}2$) ; sous $\overline{R_1}$, $R_2$ ($0{,}5$) et $\overline{R_2}$ ($0{,}5$). La somme des branches issues de chaque nœud vaut $1$.

L'événement « exactement un tir réussi » est $E=(R_1\cap\overline{R_2})\cup(\overline{R_1}\cap R_2)$, réunion de deux événements incompatibles. Par la règle du produit (probabilités composées) puis la règle de la somme (additivité),
$$
P(E)=0{,}7\times 0{,}2+0{,}3\times 0{,}5=0{,}14+0{,}15=0{,}29=\frac{29}{100}.
$$

## Erreurs fréquentes
- Utiliser $0{,}3\times 0{,}2$ pour le second chemin : sous $\overline{R_1}$, la probabilité de réussir est $0{,}5$.
- Ne compter qu'un seul des deux chemins.
