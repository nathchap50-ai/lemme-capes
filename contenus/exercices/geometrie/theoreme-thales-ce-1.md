---
id: theoreme-thales-ce-1
type: contre-exemple
titre: "Une réciproque de Thalès sans condition d'ordre"
notions: [theoreme-thales]
geste: verifier-hypotheses
difficulte: 2
duree: 10
profils: []
confusions: [thales-reciproque-sans-ordre]
origine: lemme
relecture: a-relire
---

## Énoncé
Donne un contre-exemple à l'énoncé suivant : « Si $B,M$ sont sur une droite $(d)$ et $C,N$ sur une droite $(d')$, $(d)$ et $(d')$ étant sécantes en $A$, avec $\frac{AM}{AB}=\frac{AN}{AC}$, alors $(MN)\parallel(BC)$. » Puis corrige l'énoncé.

## Indices
1. Place $M$ du même côté que $B$ par rapport à $A$, et $N$ de l'autre côté que $C$.
2. Un repère simple suffit : $A$ à l'origine, $B$ et $C$ sur les axes.

## Étape clé
Prendre $N$ symétrique, par rapport à $A$, du point qui conviendrait.

## Corrigé
Dans un repère, $A(0,0)$, $B(2,0)$, $C(0,2)$, $M(1,0)$ et $N(0,-1)$. Alors $\frac{AM}{AB}=\frac12=\frac{AN}{AC}$. Mais $\overrightarrow{MN}=(-1,-1)$ et $\overrightarrow{BC}=(-2,2)$ ont pour déterminant $(-1)\times 2-(-1)\times(-2)=-4\neq 0$ : ils ne sont pas colinéaires, et $(MN)$ n'est pas parallèle à $(BC)$.

Énoncé correct : il faut ajouter que les points $A,B,M$ et $A,C,N$ sont **dans le même ordre**. Sous forme vectorielle : s'il existe $k$ tel que $\overrightarrow{AM}=k\overrightarrow{AB}$ et $\overrightarrow{AN}=k\overrightarrow{AC}$, alors $(MN)\parallel(BC)$. Ici $\overrightarrow{AM}=\frac12\overrightarrow{AB}$ mais $\overrightarrow{AN}=-\frac12\overrightarrow{AC}$.

## Erreurs fréquentes
- Proposer une figure où les rapports ne sont égaux qu'approximativement.
- Oublier de prouver le non-parallélisme (le constater sur la figure ne suffit pas).
