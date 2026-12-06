---
id: representations-parametriques-espace-calcul-1
type: calcul
titre: "Intersection d'une droite et d'un plan"
notions: [representations-parametriques-espace]
geste: appliquer
difficulte: 1
duree: 8
profils: []
confusions: []
reponse: '(5\,;\,5\,;\,0)'
origine: lemme
relecture: a-relire
---

## Énoncé
Dans un repère de l'espace, $\mathcal{D}$ a pour représentation paramétrique $x=2+t$, $y=-1+2t$, $z=3-t$ ($t\in\mathbb{R}$) et $\mathcal{P}$ a pour équation $x+y+z=10$. Détermine le point d'intersection de $\mathcal{D}$ et $\mathcal{P}$.

## Indices
1. Un point de $\mathcal{D}$ appartient à $\mathcal{P}$ si ses coordonnées vérifient l'équation du plan.
2. Tu obtiens une équation du premier degré en $t$.

## Étape clé
$(2+t)+(-1+2t)+(3-t)=10$, soit $4+2t=10$.

## Corrigé
Le point de paramètre $t$ de $\mathcal{D}$ appartient à $\mathcal{P}$ si et seulement si
$$
(2+t)+(-1+2t)+(3-t)=10\iff 4+2t=10\iff t=3.
$$
L'équation a une unique solution : $\mathcal{D}$ et $\mathcal{P}$ sont sécants, en le point de paramètre $3$, c'est-à-dire $(5,5,0)$.

Vérification : $5+5+0=10$.

## Erreurs fréquentes
- Donner $t=3$ comme réponse au lieu des coordonnées du point.
- Se tromper de signe en développant $(3-t)$.
