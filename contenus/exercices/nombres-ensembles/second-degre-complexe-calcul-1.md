---
id: second-degre-complexe-calcul-1
type: calcul
titre: "Une équation à coefficients complexes"
notions: [second-degre-complexe]
geste: appliquer
difficulte: 2
duree: 15
profils: []
confusions: []
reponse: 'S = \{2 + i,\ 3 + 2i\}'
origine: lemme
relecture: a-relire
---

## Énoncé
Résous dans $\mathbb{C}$ l'équation $z^2 - (5 + 3i)z + 4 + 7i = 0$.

## Indices
1. Calcule le discriminant $\Delta$.
2. Cherche $\delta = x + iy$ tel que $\delta^2 = \Delta$ avec le système à trois équations.
3. Contrôle avec la somme et le produit des solutions.

## Étape clé
Trouver une racine carrée de $\Delta = 2i$ : $\delta = 1 + i$.

## Corrigé
$\Delta = (5 + 3i)^2 - 4(4 + 7i) = 25 + 30i - 9 - 16 - 28i = 2i$.

Cherchons $\delta = x + iy$ avec $\delta^2 = 2i$ : $x^2 - y^2 = 0$, $x^2 + y^2 = |2i| = 2$ et $2xy = 2$. Donc $x^2 = y^2 = 1$ et $xy > 0$ : $\delta = 1 + i$ convient.

Les solutions sont
$$
z_1 = \frac{5 + 3i + (1 + i)}{2} = 3 + 2i, \qquad z_2 = \frac{5 + 3i - (1 + i)}{2} = 2 + i .
$$
Contrôle : $z_1 + z_2 = 5 + 3i$ et $z_1 z_2 = 6 + 3i + 4i - 2 = 4 + 7i$.

$S = \{2 + i,\ 3 + 2i\}$.

## Erreurs fréquentes
- Écrire $\sqrt{2i}$ : on cherche **une** racine carrée $\delta$, sans notation radicale.
- Oublier l'équation $x^2 + y^2 = |\Delta|$, qui évite de résoudre une équation de degré $4$.
