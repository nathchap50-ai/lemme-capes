---
notions: [systemes-differentiels-lineaires]
origine: lemme
relecture: a-relire
---

## Si $AV = \lambda V$ avec $V \neq 0$, quelle solution de $X' = AX$ en déduit-on ? {#vecteur-propre}
$t \mapsto e^{\lambda t}V$, car sa dérivée $\lambda e^{\lambda t}V$ est égale à $A\left(e^{\lambda t}V\right)$.

## Solutions de $X' = AX$ quand $A = PDP^{-1}$ est diagonalisable {#diagonalisable}
$X(t) = \sum_{i=1}^n c_ie^{\lambda_it}V_i$, où $V_i$ est la $i$-ième colonne de $P$, vecteur propre pour $\lambda_i$, et $(c_1,\dots,c_n) \in \mathbb{R}^n$.

## Quel changement d'inconnue pour découpler le système ? {#changement-inconnue}
$Y = P^{-1}X$, c'est-à-dire $X = PY$ ; alors $Y' = DY$. On utilise que $P$ est **constante** : $(P^{-1}X)' = P^{-1}X'$.

## Dimension de l'espace des solutions de $X' = AX$, $A \in \mathcal{M}_n(\mathbb{R})$ {#dimension}
$n$ ; et pour tout $X_0$, une unique solution vérifie $X(t_0) = X_0$.

## Solutions de $x' = x + y$, $y' = y$ {#jordan}
$y = c_2e^t$, puis $x' - x = c_2e^t$ donne $x = (c_1 + c_2t)e^t$. La matrice $\begin{pmatrix}1&1\\0&1\end{pmatrix}$ n'est pas diagonalisable, d'où le terme $te^t$.

## Méthode si $A$ est seulement trigonalisable {#trigonalisable}
$A = PTP^{-1}$, $Y = P^{-1}X$, $Y' = TY$ : on résout de la dernière ligne vers la première, chaque ligne étant une équation linéaire du premier ordre avec second membre connu.

## Solutions de $x' = -y$, $y' = x$ {#rotation}
$x = \lambda\cos t + \mu\sin t$, $y = \lambda\sin t - \mu\cos t$. Les trajectoires sont des cercles centrés en l'origine, car $x^2 + y^2$ est constante.
