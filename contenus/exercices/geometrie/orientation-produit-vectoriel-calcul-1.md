---
id: orientation-produit-vectoriel-calcul-1
type: calcul
titre: "Aire d'un triangle de l'espace"
notions: [orientation-produit-vectoriel]
geste: appliquer
difficulte: 2
duree: 10
profils: []
confusions: [produit-vectoriel-hors-base-orthonormee-directe]
reponse: '\frac{7}{2}'
origine: lemme
relecture: a-relire
---

## Énoncé
Dans un repère orthonormé direct de l'espace, $A(1,0,0)$, $B(0,2,0)$ et $C(0,0,3)$. Calcule l'aire du triangle $ABC$.

## Indices
1. L'aire du triangle est la moitié de celle du parallélogramme construit sur $\overrightarrow{AB}$ et $\overrightarrow{AC}$.
2. Calcule $\overrightarrow{AB}\wedge\overrightarrow{AC}$ en coordonnées.

## Étape clé
$\overrightarrow{AB}\wedge\overrightarrow{AC}=(6,3,2)$, de norme $7$.

## Corrigé
$\overrightarrow{AB}(-1,2,0)$ et $\overrightarrow{AC}(-1,0,3)$. Dans la base orthonormée directe,
$$
\overrightarrow{AB}\wedge\overrightarrow{AC}=\big(2\times 3-0\times 0,\ 0\times(-1)-(-1)\times 3,\ (-1)\times 0-2\times(-1)\big)=(6,3,2).
$$
Sa norme vaut $\sqrt{36+9+4}=7$, aire du parallélogramme. L'aire du triangle est donc $\frac72$.

Au passage, $(6,3,2)$ est normal au plan $(ABC)$, d'équation $6x+3y+2z=6$, qui passe bien par $A$, $B$, $C$.

## Erreurs fréquentes
- Oublier le facteur $\frac12$ entre parallélogramme et triangle.
- Se tromper dans l'ordre des termes de la deuxième coordonnée, $x_3y_1-x_1y_3$.
