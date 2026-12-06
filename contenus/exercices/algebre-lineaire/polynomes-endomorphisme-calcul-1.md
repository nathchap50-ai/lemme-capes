---
id: polynomes-endomorphisme-calcul-1
type: calcul
titre: "Un inverse grâce à Cayley-Hamilton"
notions: [polynomes-endomorphisme]
geste: appliquer
difficulte: 1
duree: 10
profils: [capes-ext-bac3-2027]
confusions: [terme-constant-scalaire]
reponse: 'A^{-1}=\frac12\begin{pmatrix}-4&2\\3&-1\end{pmatrix}'
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $A=\begin{pmatrix}1&2\\3&4\end{pmatrix}$.
1. Montre que $A^2=5A+2I_2$.
2. En déduire que $A$ est inversible et calculer $A^{-1}$.

## Indices
1. $\operatorname{tr}A=5$ et $\det A=-2$ ; applique Cayley-Hamilton, ou calcule $A^2$.
2. Factorise $A^2-5A$ par $A$.

## Étape clé
$A(A-5I_2)=2I_2$.

## Corrigé
**1.** $\chi_A=X^2-5X-2$, donc $A^2-5A-2I_2=0$. Contrôle direct : $A^2=\begin{pmatrix}7&10\\15&22\end{pmatrix}$ et $5A+2I_2=\begin{pmatrix}7&10\\15&22\end{pmatrix}$.

**2.** $A^2-5A=2I_2$ s'écrit $A(A-5I_2)=2I_2$, soit $A\cdot\frac12(A-5I_2)=I_2$. Donc $A$ est inversible et
$$
A^{-1}=\frac12(A-5I_2)=\frac12\begin{pmatrix}-4&2\\3&-1\end{pmatrix}.
$$
**Contrôle.** $A\begin{pmatrix}-4&2\\3&-1\end{pmatrix}=\begin{pmatrix}2&0\\0&2\end{pmatrix}$.

## Erreurs fréquentes
- Écrire $A(A-5)=2$ : le terme constant est $2I_2$, et $A-5$ n'a pas de sens.
