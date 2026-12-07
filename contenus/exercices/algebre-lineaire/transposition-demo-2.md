---
id: transposition-demo-2
type: demonstration
titre: "Noyau de AᵀA"
notions: [rang-matrice, transposition]
utilise: [noyau-image, theoreme-du-rang]
geste: rediger-preuve
difficulte: 3
duree: 20
profils: []
confusions: [corps-de-base-oublie]
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $A\in\mathcal{M}_{n,p}(\mathbb{R})$.
1. Montre que $\operatorname{Ker}(A^{\top}A)=\operatorname{Ker}A$.
2. En déduire $\operatorname{rg}(A^{\top}A)=\operatorname{rg}A$.
3. Montre que le résultat de la question 1 est faux pour la matrice complexe $A=\begin{pmatrix}1\\i\end{pmatrix}\in\mathcal{M}_{2,1}(\mathbb{C})$.

## Indices
1. Une inclusion est immédiate. Pour l'autre, si $A^{\top}AX=0$, multiplie à gauche par $X^{\top}$.
2. Pour une colonne réelle $Y$, que vaut $Y^{\top}Y$ ?
3. Pour la question 2, applique le théorème du rang aux deux matrices, qui ont le même nombre de colonnes.

## Étape clé
$X^{\top}A^{\top}AX=(AX)^{\top}(AX)$ est la somme des carrés des coefficients de $AX$, ce qui n'a de sens comme « norme » que sur $\mathbb{R}$.

## Corrigé
**1.** Si $AX=0$, alors $A^{\top}AX=0$ : $\operatorname{Ker}A\subset\operatorname{Ker}(A^{\top}A)$. Réciproquement, si $A^{\top}AX=0$, alors
$$
0=X^{\top}A^{\top}AX=(AX)^{\top}(AX)=\sum_{i=1}^{n}y_i^2,\quad\text{où }Y=AX=(y_1,\dots,y_n)^{\top}.
$$
Une somme de carrés de réels est nulle seulement si chacun est nul : $AX=0$. D'où l'égalité.

**2.** $A$ et $A^{\top}A$ ont $p$ colonnes. Par le théorème du rang, $\operatorname{rg}A=p-\dim\operatorname{Ker}A$ et $\operatorname{rg}(A^{\top}A)=p-\dim\operatorname{Ker}(A^{\top}A)$. Les noyaux étant égaux, les rangs aussi.

**3.** Pour $A=\begin{pmatrix}1\\i\end{pmatrix}$, on a $A^{\top}A=1^2+i^2=0$ (matrice $1\times 1$ nulle), donc $\operatorname{Ker}(A^{\top}A)=\mathbb{C}$. Mais $AX=\begin{pmatrix}x\\ix\end{pmatrix}$ est nul seulement si $x=0$ : $\operatorname{Ker}A=\{0\}$. L'égalité des noyaux tombe en défaut, parce que l'argument de la somme de carrés n'est plus valable sur $\mathbb{C}$. (Sur $\mathbb{C}$, on a en revanche $\operatorname{Ker}(\overline{A}^{\top}A)=\operatorname{Ker}A$.)

## Erreurs fréquentes
- Utiliser $X^{\top}X=0\Rightarrow X=0$ pour une colonne complexe.
