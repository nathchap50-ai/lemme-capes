---
id: matrices-inversibles
titre: "Matrices inversibles"
domaine: algebre-lineaire
programmes: [licence, specifique-bac5, lycee]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[calcul-matriciel]]"]
ouvre_sur: ["[[changement-de-base]]", "[[determinant]]"]
voir_aussi: ["[[rang-matrice]]", "[[systemes-lineaires]]", "[[theoreme-du-rang]]"]
origine: lemme
relecture: a-relire
---

## Définition

$A\in\mathcal{M}_n(\mathbb{K})$ est **inversible** s'il existe $B\in\mathcal{M}_n(\mathbb{K})$ telle que $AB=BA=I_n$. Cette matrice $B$ est unique, notée $A^{-1}$. Les matrices inversibles forment un groupe pour le produit, noté $GL_n(\mathbb{K})$.

## Énoncé

**Caractérisations.** Pour $A\in\mathcal{M}_n(\mathbb{K})$, les propriétés suivantes sont équivalentes :
1. $A$ est inversible ;
2. il existe $B\in\mathcal{M}_n(\mathbb{K})$ telle que $AB=I_n$ (ou telle que $BA=I_n$) : un seul côté suffit pour des matrices **carrées** ;
3. $AX=0$ n'a que la solution $X=0$ ;
4. $\operatorname{rg} A=n$, c'est-à-dire que les colonnes de $A$ forment une base de $\mathcal{M}_{n,1}(\mathbb{K})$ ;
5. pour tout $Y$, le système $AX=Y$ a une unique solution ;
6. $\det A\neq 0$ ([[determinant]]).

**Règles.** $(AB)^{-1}=B^{-1}A^{-1}$ ; $(A^{\top})^{-1}=(A^{-1})^{\top}$. En taille $2$ : $\begin{pmatrix}a&b\\c&d\end{pmatrix}$ est inversible si et seulement si $ad-bc\neq 0$, d'inverse $\frac{1}{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$. Une matrice triangulaire est inversible si et seulement si ses coefficients diagonaux sont tous non nuls.

Méthodes de calcul de $A^{-1}$ : [[pivot-de-gauss]] sur $(A\mid I_n)$, résolution de $AX=Y$, polynôme annulateur.

## Exemples et contre-exemples

- Si $A^2-3A+2I_n=0$, alors $A(3I_n-A)=2I_n$, donc $A$ est inversible et $A^{-1}=\frac{1}{2}(3I_n-A)$.
- $\begin{pmatrix}1&2\\2&4\end{pmatrix}$ est non nulle et pourtant non inversible : $1\times 4-2\times 2=0$.
- $I_2$ et $-I_2$ sont inversibles, leur somme est nulle : $GL_n(\mathbb{K})$ n'est pas stable par addition.

## Erreurs classiques

- Écrire $(AB)^{-1}=A^{-1}B^{-1}$.
- Croire qu'une matrice non nulle est inversible, ou qu'une somme de matrices inversibles l'est.
- Pour des matrices non carrées, conclure de $AB=I_n$ que $BA=I_p$ : c'est faux, par exemple $A=\begin{pmatrix}1&0\end{pmatrix}$, $B=\begin{pmatrix}1\\0\end{pmatrix}$, $AB=(1)$ mais $BA\neq I_2$.

## À l'oral

En terminale (mathématiques expertes), l'inverse sert à résoudre des systèmes et à étudier des suites de matrices (leçon 26). Notion mise en jeu à l'oral bac+3 : le jury attend les caractérisations et leur justification par le [[theoreme-du-rang]].
