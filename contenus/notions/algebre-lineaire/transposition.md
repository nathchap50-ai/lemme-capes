---
id: transposition
titre: "Transposition"
domaine: algebre-lineaire
programmes: [licence, specifique-bac5]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[calcul-matriciel]]"]
ouvre_sur: []
voir_aussi: ["[[matrices-symetriques-reelles]]", "[[produit-scalaire-abstrait]]", "[[somme-directe]]"]
origine: lemme
relecture: a-relire
---

## Définition

La **transposée** de $A=(a_{ij})\in\mathcal{M}_{n,p}(\mathbb{K})$ est la matrice $A^{\top}\in\mathcal{M}_{p,n}(\mathbb{K})$ (notée aussi ${}^{t}\!A$) de coefficients $(A^{\top})_{ij}=a_{ji}$ : les lignes de $A$ deviennent les colonnes de $A^{\top}$.

$A\in\mathcal{M}_n(\mathbb{K})$ est **symétrique** si $A^{\top}=A$, **antisymétrique** si $A^{\top}=-A$. On note $\mathcal{S}_n(\mathbb{K})$ et $\mathcal{A}_n(\mathbb{K})$ ces ensembles.

## Énoncé

- $A\mapsto A^{\top}$ est linéaire et $(A^{\top})^{\top}=A$.
- $(AB)^{\top}=B^{\top}A^{\top}$ ; si $A$ est inversible, $A^{\top}$ l'est et $(A^{\top})^{-1}=(A^{-1})^{\top}$.
- $\operatorname{rg}(A^{\top})=\operatorname{rg} A$ et, pour $A$ carrée, $\det(A^{\top})=\det A$ et $\operatorname{tr}(A^{\top})=\operatorname{tr} A$.
- $\mathcal{M}_n(\mathbb{K})=\mathcal{S}_n(\mathbb{K})\oplus\mathcal{A}_n(\mathbb{K})$, avec $A=\frac{A+A^{\top}}{2}+\frac{A-A^{\top}}{2}$, et $\dim\mathcal{S}_n(\mathbb{K})=\frac{n(n+1)}{2}$, $\dim\mathcal{A}_n(\mathbb{K})=\frac{n(n-1)}{2}$.

## Exemples et contre-exemples

- Pour $X\in\mathcal{M}_{n,1}(\mathbb{R})$, $X^{\top}X=\sum_{i=1}^{n}x_i^2$ : ce réel est nul si et seulement si $X=0$. Le calcul ne vaut pas sur $\mathbb{C}$ : $X=\begin{pmatrix}1\\ i\end{pmatrix}$ donne $X^{\top}X=0$.
- Le produit de deux matrices symétriques n'est pas toujours symétrique : $\begin{pmatrix}1&0\\0&2\end{pmatrix}\begin{pmatrix}0&1\\1&0\end{pmatrix}=\begin{pmatrix}0&1\\2&0\end{pmatrix}$.
- Les coefficients diagonaux d'une matrice antisymétrique sont nuls ($a_{ii}=-a_{ii}$).

## Erreurs classiques

- Écrire $(AB)^{\top}=A^{\top}B^{\top}$ : les formats ne sont même pas compatibles en général.
- Croire que $\mathcal{S}_n(\mathbb{K})$ est stable par produit.
- Utiliser sur $\mathbb{C}$ un argument « $X^{\top}X=0\Rightarrow X=0$ » valable seulement sur $\mathbb{R}$.

## À l'oral

Notion mise en jeu à l'oral bac+3 ; elle prépare les [[matrices-symetriques-reelles]] et l'écriture matricielle du produit scalaire, $\langle X,Y\rangle=X^{\top}Y$ dans $\mathbb{R}^n$.
