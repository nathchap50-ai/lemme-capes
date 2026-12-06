---
id: angles-paralleles-triangle-demo-1
type: demonstration
titre: "La somme des angles d'un triangle"
notions: [angles-paralleles-triangle]
geste: rediger-preuve
difficulte: 1
duree: 12
profils: [capes-ext-bac5-2027]
confusions: [angles-egaux-sans-parallelisme]
origine: lemme
relecture: a-relire
---

## Énoncé
Démontre que la somme des angles d'un triangle $ABC$ vaut $180°$. Tu pourras utiliser le fait que, si deux droites parallèles sont coupées par une sécante, les angles alternes-internes sont égaux.

## Indices
1. Trace la parallèle $(\Delta)$ à $(BC)$ passant par $A$.
2. Place deux points $D$ et $E$ sur $(\Delta)$, de part et d'autre de $A$.

## Étape clé
$\widehat{DAB}=\widehat{ABC}$ et $\widehat{EAC}=\widehat{ACB}$ (alternes-internes), puis l'angle plat $\widehat{DAE}$.

## Corrigé
Soit $(\Delta)$ la parallèle à $(BC)$ passant par $A$ (elle existe et est unique par le postulat d'Euclide). Plaçons sur $(\Delta)$ un point $D$ du côté de $B$ et un point $E$ du côté de $C$, de sorte que $D$ et $C$ soient de part et d'autre de $(AB)$, et $E$ et $B$ de part et d'autre de $(AC)$.

- Les droites $(\Delta)$ et $(BC)$ sont parallèles et coupées par la sécante $(AB)$ : les angles alternes-internes $\widehat{DAB}$ et $\widehat{ABC}$ sont égaux.
- De même, avec la sécante $(AC)$ : $\widehat{EAC}=\widehat{ACB}$.

Les angles $\widehat{DAB}$, $\widehat{BAC}$ et $\widehat{CAE}$ sont adjacents et forment l'angle plat $\widehat{DAE}$, donc
$$
\widehat{ABC}+\widehat{BAC}+\widehat{ACB}=\widehat{DAB}+\widehat{BAC}+\widehat{CAE}=180°.
$$

## Erreurs fréquentes
- Utiliser les angles alternes-internes sans avoir construit une droite parallèle.
- Ne pas préciser la position de $D$ et $E$, ce qui rend la notion d'angles alternes-internes ambiguë.
