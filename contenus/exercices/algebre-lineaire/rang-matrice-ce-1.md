---
id: rang-matrice-ce-1
type: contre-exemple
titre: "Rangs d'une somme et d'un produit"
notions: [rang-matrice]
geste: verifier-hypotheses
difficulte: 1
duree: 8
profils: []
confusions: [rang-somme-produit-egalites]
origine: lemme
relecture: a-relire
---

## Énoncé
Trouve des matrices de $\mathcal{M}_2(\mathbb{R})$, toutes de rang $1$, telles que :
1. $\operatorname{rg}(A+B)=0$ ;
2. $\operatorname{rg}(A+B)=2$ ;
3. $\operatorname{rg}(CD)=0$.

## Indices
1. Pense à $B=-A$.
2. Pour la question 2, deux matrices élémentaires diagonales.
3. Pour la question 3, une matrice nilpotente.

## Étape clé
Montrer que $\operatorname{rg}(A+B)$ peut prendre toutes les valeurs entre $0$ et $\operatorname{rg}A+\operatorname{rg}B$.

## Corrigé
**1.** $A=E_{11}$, $B=-E_{11}$ : toutes deux de rang $1$, et $A+B=0$ est de rang $0$.

**2.** $A=E_{11}$, $B=E_{22}$ : $A+B=I_2$, de rang $2=\operatorname{rg}A+\operatorname{rg}B$.

**3.** $C=D=E_{12}=\begin{pmatrix}0&1\\0&0\end{pmatrix}$, de rang $1$, et $E_{12}^2=0$.

Ces exemples montrent que les inégalités $\operatorname{rg}(A+B)\leq\operatorname{rg}A+\operatorname{rg}B$ et $\operatorname{rg}(CD)\leq\min(\operatorname{rg}C,\operatorname{rg}D)$ peuvent être strictes.

## Erreurs fréquentes
- Pour la question 3, prendre $C=E_{11}$ et $D=E_{22}$ : le produit est bien nul, ce qui convient aussi, mais il faut le vérifier par le calcul.
