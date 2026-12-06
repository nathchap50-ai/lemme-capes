---
id: diagonalisation-calcul-1
type: calcul
titre: "Diagonaliser I + J"
notions: [diagonalisation]
geste: appliquer
difficulte: 2
duree: 20
profils: []
confusions: [multiplicite-dimension]
reponse: 'D=\operatorname{diag}(4,1,1)'
origine: lemme
relecture: a-relire
---

## Énoncé
Diagonalise $A=\begin{pmatrix}2&1&1\\1&2&1\\1&1&2\end{pmatrix}$ : donne $P$ inversible et $D$ diagonale telles que $A=PDP^{-1}$.

## Indices
1. Écris $A=I_3+J$, où $J$ a tous ses coefficients égaux à $1$. Quel est le rang de $J$ ?
2. $A-I_3=J$ est de rang $1$ : que vaut $\dim E_1$ ?
3. La somme des coefficients de chaque ligne de $A$ vaut $4$ : quel vecteur propre en déduis-tu ?

## Étape clé
$\dim E_1=3-\operatorname{rg}(A-I_3)=2$ ; avec le vecteur $(1,1,1)$, propre pour $4$, on a $2+1=3$.

## Corrigé
**Valeur propre $1$.** $A-I_3=J$ est de rang $1$, donc $E_1=\operatorname{Ker}J$ est le plan $x+y+z=0$, de base $(1,-1,0)$, $(0,1,-1)$.

**Valeur propre $4$.** $A\begin{pmatrix}1\\1\\1\end{pmatrix}=\begin{pmatrix}4\\4\\4\end{pmatrix}$, donc $(1,1,1)\in E_4$.

**Conclusion.** $\dim E_1+\dim E_4\geq 2+1=3$ : $A$ est diagonalisable, $\chi_A=(X-1)^2(X-4)$ (contrôle : $\operatorname{tr}A=6=1+1+4$). Avec
$$
P=\begin{pmatrix}1&1&0\\1&-1&1\\1&0&-1\end{pmatrix},\qquad D=\begin{pmatrix}4&0&0\\0&1&0\\0&0&1\end{pmatrix},
$$
on a $A=PDP^{-1}$. Les colonnes de $P$ sont $(1,1,1)$, $(1,-1,0)$, $(0,1,-1)$, dans l'ordre des valeurs propres $4$, $1$, $1$ de $D$.

**Remarque.** $A$ est symétrique réelle : on pourrait aussi choisir des vecteurs propres orthonormés.

## Erreurs fréquentes
- Calculer $\chi_A$ en développant sans factoriser.
- Ranger les vecteurs propres dans $P$ dans un autre ordre que les valeurs propres dans $D$.
