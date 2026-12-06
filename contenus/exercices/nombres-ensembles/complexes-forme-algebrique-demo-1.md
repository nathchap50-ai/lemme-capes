---
id: complexes-forme-algebrique-demo-1
type: demonstration
titre: "Construire C à partir de R²"
notions: [complexes-forme-algebrique]
geste: rediger-preuve
difficulte: 2
duree: 20
profils: []
confusions: []
origine: lemme
relecture: a-relire
---

## Énoncé
On munit $\mathbb{R}^2$ des opérations $(a, b) + (c, d) = (a + c,\ b + d)$ et $(a, b) \times (c, d) = (ac - bd,\ ad + bc)$.

1. Montre que la multiplication est commutative et que $(1, 0)$ est neutre pour elle.
2. On pose $i = (0, 1)$. Calcule $i \times i$.
3. Montre que tout $(a, b) \neq (0, 0)$ a un inverse pour $\times$, que tu expliciteras.
4. Montre que $a \mapsto (a, 0)$ respecte l'addition et la multiplication, et que $(a, b) = (a, 0) + (b, 0) \times i$.

## Indices
1. Pour 1, échange les rôles de $(a, b)$ et $(c, d)$ dans la formule.
2. Pour 3, cherche $(x, y)$ tel que $(a, b) \times (x, y) = (1, 0)$ : c'est un système linéaire.
3. Le déterminant du système vaut $a^2 + b^2$, non nul.

## Étape clé
Résoudre le système $ax - by = 1$, $bx + ay = 0$, de déterminant $a^2 + b^2 > 0$.

## Corrigé
**1.** $(c, d) \times (a, b) = (ca - db,\ cb + da) = (ac - bd,\ ad + bc) = (a, b) \times (c, d)$ par commutativité de la multiplication réelle. Et $(a, b) \times (1, 0) = (a - 0,\ 0 + b) = (a, b)$.

**2.** $i \times i = (0 \cdot 0 - 1 \cdot 1,\ 0 \cdot 1 + 1 \cdot 0) = (-1, 0)$.

**3.** Soit $(a, b) \neq (0, 0)$, donc $a^2 + b^2 > 0$. On cherche $(x, y)$ tel que
$$
ax - by = 1, \qquad bx + ay = 0 .
$$
Ce système a pour déterminant $a^2 + b^2 \neq 0$ et pour unique solution $x = \frac{a}{a^2 + b^2}$, $y = \frac{-b}{a^2 + b^2}$. Vérification : $a \cdot \frac{a}{a^2 + b^2} - b \cdot \frac{-b}{a^2 + b^2} = 1$ et $b \cdot \frac{a}{a^2 + b^2} + a \cdot \frac{-b}{a^2 + b^2} = 0$. Par commutativité, c'est un inverse des deux côtés.

**4.** $(a, 0) + (a', 0) = (a + a', 0)$ et $(a, 0) \times (a', 0) = (aa', 0)$ : on peut identifier le réel $a$ au couple $(a, 0)$. Enfin $(b, 0) \times (0, 1) = (0, b)$, donc $(a, 0) + (b, 0) \times i = (a, b)$, ce qui s'écrit $a + ib$ : on retrouve la forme algébrique, avec $i^2 = -1$.

## Erreurs fréquentes
- Définir le produit composante par composante, $(ac, bd)$ : on n'obtiendrait pas un corps, car $(1, 0) \times (0, 1) = (0, 0)$.
- Écrire l'inverse sans vérifier que $a^2 + b^2 \neq 0$.
