---
id: systemes-differentiels-lineaires-calcul-1
type: calcul
titre: "Un système 2 × 2 diagonalisable"
notions: [systemes-differentiels-lineaires, diagonalisation]
geste: appliquer
difficulte: 2
duree: 20
profils: [capes-ext-bac3-2027]
confusions: [systeme-sans-vecteurs-propres, changement-inconnue-sens-p]
reponse: 'x(t)=2e^{3t}-e^{2t},\ y(t)=e^{3t}-e^{2t}'
origine: lemme
relecture: a-relire
---

## Énoncé
Résous sur $\mathbb{R}$ le système

$$
\begin{cases} x' = 4x - 2y \\ y' = x + y \end{cases} \qquad \text{avec } x(0) = 1,\ y(0) = 0 .
$$

## Indices
1. Écris le système sous la forme $X' = AX$ et calcule le polynôme caractéristique de $A$ (trace et déterminant).
2. Les valeurs propres sont $2$ et $3$. Cherche un vecteur propre pour chacune.
3. Écris $X(t) = c_1e^{2t}V_1 + c_2e^{3t}V_2$, puis détermine $c_1, c_2$ avec $X(0)$.

## Étape clé
Associer à chaque exponentielle $e^{\lambda t}$ un vecteur propre pour $\lambda$ : les composantes $x$ et $y$ mélangent les deux exponentielles.

## Corrigé
**Forme matricielle.** $X = \begin{pmatrix}x\\y\end{pmatrix}$, $A = \begin{pmatrix}4&-2\\1&1\end{pmatrix}$. On a $\mathrm{tr}\,A = 5$ et $\det A = 4 + 2 = 6$, donc $\chi_A(\lambda) = \lambda^2 - 5\lambda + 6 = (\lambda - 2)(\lambda - 3)$. Deux valeurs propres distinctes : $A$ est diagonalisable.

**Vecteurs propres.** Pour $\lambda = 2$ : $A - 2I_2 = \begin{pmatrix}2&-2\\1&-1\end{pmatrix}$, de noyau engendré par $V_1 = \begin{pmatrix}1\\1\end{pmatrix}$. Pour $\lambda = 3$ : $A - 3I_2 = \begin{pmatrix}1&-2\\1&-2\end{pmatrix}$, de noyau engendré par $V_2 = \begin{pmatrix}2\\1\end{pmatrix}$.

**Solutions.** Avec $P = \begin{pmatrix}1&2\\1&1\end{pmatrix}$ et $Y = P^{-1}X$, on a $Y' = \mathrm{diag}(2,3)Y$, donc

$$
X(t) = c_1e^{2t}\begin{pmatrix}1\\1\end{pmatrix} + c_2e^{3t}\begin{pmatrix}2\\1\end{pmatrix}, \qquad (c_1,c_2) \in \mathbb{R}^2 .
$$

**Condition initiale.** $X(0) = \begin{pmatrix}1\\0\end{pmatrix}$ donne $c_1 + 2c_2 = 1$ et $c_1 + c_2 = 0$, d'où $c_2 = 1$, $c_1 = -1$ :

$$
x(t) = 2e^{3t} - e^{2t}, \qquad y(t) = e^{3t} - e^{2t} .
$$

**Vérification.** $x' = 6e^{3t} - 2e^{2t}$ et $4x - 2y = 8e^{3t} - 4e^{2t} - 2e^{3t} + 2e^{2t} = 6e^{3t} - 2e^{2t}$ ; $y' = 3e^{3t} - 2e^{2t}$ et $x + y = 3e^{3t} - 2e^{2t}$ ; $x(0) = 1$, $y(0) = 0$.

## Erreurs fréquentes
- Écrire $x = c_1e^{2t}$, $y = c_2e^{3t}$ : la matrice n'est pas diagonale.
- Inverser l'ordre des colonnes de $P$ par rapport aux valeurs propres.
- Appliquer la condition initiale à $Y$ au lieu de $X$ : $Y(0) = P^{-1}X(0)$, pas $X(0)$.
