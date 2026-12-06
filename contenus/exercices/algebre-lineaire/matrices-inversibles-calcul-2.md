---
id: matrices-inversibles-calcul-2
type: calcul
titre: "Inverser grâce à une relation polynomiale"
notions: [matrices-inversibles]
geste: appliquer
difficulte: 2
duree: 12
profils: []
confusions: []
reponse: '\frac12\begin{pmatrix}3&-1\\2&0\end{pmatrix}'
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $A=\begin{pmatrix}0&1\\-2&3\end{pmatrix}$. Calcule $A^2-3A$, puis déduis-en que $A$ est inversible et donne $A^{-1}$ sous forme de polynôme en $A$.

## Indices
1. Tu dois trouver un multiple de $I_2$.
2. Écris la relation sous la forme $A\cdot B=I_2$ avec $B$ polynôme en $A$.

## Étape clé
Passer de $A^2-3A=-2I_2$ à $A\cdot\frac{3I_2-A}{2}=I_2$.

## Corrigé
$$
A^2=\begin{pmatrix}0\cdot 0+1\cdot(-2)&0\cdot 1+1\cdot 3\\-2\cdot 0+3\cdot(-2)&-2\cdot 1+3\cdot 3\end{pmatrix}=\begin{pmatrix}-2&3\\-6&7\end{pmatrix},\qquad 3A=\begin{pmatrix}0&3\\-6&9\end{pmatrix},
$$
donc $A^2-3A=-2I_2$. Ainsi $A(3I_2-A)=2I_2$, soit $A\cdot\frac{3I_2-A}{2}=I_2$. Comme $A$ est carrée, elle est inversible et
$$
A^{-1}=\frac{3I_2-A}{2}=\frac12\begin{pmatrix}3&-1\\2&0\end{pmatrix}.
$$
**Vérification** par la formule $2\times 2$ : $\det A=0\cdot 3-1\cdot(-2)=2$ et $A^{-1}=\frac12\begin{pmatrix}3&-1\\2&0\end{pmatrix}$.

## Erreurs fréquentes
- Écrire $A(A-3)=-2$ en mélangeant scalaires et matrices : il faut $A(A-3I_2)=-2I_2$.
