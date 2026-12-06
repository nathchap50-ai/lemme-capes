---
id: produit-scalaire-plan-calcul-1
type: calcul
titre: "Cosinus d'un angle par le produit scalaire"
notions: [produit-scalaire-plan]
geste: appliquer
difficulte: 1
duree: 8
profils: []
confusions: [formule-orthonormee-hors-repere-orthonorme]
reponse: '\frac{3}{5}'
origine: lemme
relecture: a-relire
---

## Énoncé
Dans un repère orthonormé, $A(1,2)$, $B(4,3)$ et $C(2,5)$. Calcule la valeur exacte de $\cos\widehat{BAC}$.

## Indices
1. Calcule $\overrightarrow{AB}\cdot\overrightarrow{AC}$ en coordonnées.
2. Calcule ensuite $AB$ et $AC$.

## Étape clé
$\cos\widehat{BAC}=\frac{\overrightarrow{AB}\cdot\overrightarrow{AC}}{AB\times AC}$.

## Corrigé
$\overrightarrow{AB}(3,1)$ et $\overrightarrow{AC}(1,3)$. Le repère étant orthonormé :
$$
\overrightarrow{AB}\cdot\overrightarrow{AC}=3+3=6,\qquad AB=AC=\sqrt{10},\qquad\cos\widehat{BAC}=\frac{6}{10}=\frac35.
$$
L'angle mesure environ $53{,}1°$.

## Erreurs fréquentes
- Diviser par $AB^2$ ou oublier les normes.
- Calculer $\overrightarrow{AB}$ comme $A-B$, ce qui change le signe d'un seul des deux vecteurs et donc celui du cosinus.
