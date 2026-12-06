---
id: probabilites-conditionnelles-calcul-1
type: calcul
titre: "Trois tirages sans remise"
notions: [probabilites-conditionnelles]
geste: appliquer
difficulte: 1
duree: 10
profils: []
confusions: [conditionnelle-et-intersection]
reponse: '\frac{5}{28}'
origine: lemme
relecture: a-relire
---

## Énoncé
Une urne contient $5$ boules rouges et $3$ boules noires. On tire successivement trois boules sans remise. Calcule la probabilité d'obtenir, dans cet ordre, rouge, rouge, noire.

## Indices
1. Note $R_i$ (resp. $N_i$) l'événement « la $i$-ème boule est rouge (resp. noire) ».
2. Utilise la formule des probabilités composées pour trois événements.
3. Après deux rouges tirées, il reste $3$ rouges et $3$ noires.

## Étape clé
Identifier chaque facteur comme une probabilité conditionnelle, calculée par la composition de l'urne au moment du tirage.

## Corrigé
On cherche $P(R_1\cap R_2\cap N_3)$. Les conditionnements utilisés sont de probabilité non nulle, et la formule des probabilités composées donne
$$
P(R_1\cap R_2\cap N_3)=P(R_1)\,P_{R_1}(R_2)\,P_{R_1\cap R_2}(N_3)=\frac58\times\frac47\times\frac36=\frac{60}{336}=\frac{5}{28}.
$$
En effet : au premier tirage, $5$ rouges sur $8$ boules ; sachant $R_1$, il reste $4$ rouges sur $7$ ; sachant $R_1\cap R_2$, il reste $3$ noires sur $6$ boules.

Vérification par dénombrement : il y a $A_8^3=336$ tirages ordonnés équiprobables et $5\times 4\times 3=60$ d'entre eux donnent rouge, rouge, noire.

## Erreurs fréquentes
- Multiplier $\frac58\times\frac58\times\frac38$ comme si les tirages étaient avec remise.
- Calculer la probabilité d'obtenir deux rouges et une noire dans un ordre quelconque, qui vaut $3\times\frac{5}{28}=\frac{15}{28}$.
