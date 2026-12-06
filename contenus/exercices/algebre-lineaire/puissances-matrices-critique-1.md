---
id: puissances-matrices-critique-1
type: critique
titre: "Un binôme de Newton abusif"
notions: [puissances-matrices]
geste: verifier-hypotheses
difficulte: 2
duree: 12
profils: []
confusions: [commutativite-matrices]
ligne_fautive: 3
origine: lemme
relecture: a-relire
---

## Énoncé
Un candidat calcule $A^n$ pour $A=\begin{pmatrix}1&1\\0&2\end{pmatrix}$ et $n\geq 1$. Trouve la ligne fausse et donne le bon résultat.

## Raisonnement
1. On écrit $A=D+N$ avec $D=\begin{pmatrix}1&0\\0&2\end{pmatrix}$ et $N=\begin{pmatrix}0&1\\0&0\end{pmatrix}$.
2. On a $N^2=0$.
3. Par la formule du binôme, $A^n=\sum_{k=0}^{n}\binom{n}{k}D^{n-k}N^k$.
4. Comme $N^k=0$ pour $k\geq 2$, $A^n=D^n+nD^{n-1}N$.
5. D'où $A^n=\begin{pmatrix}1&n\\0&2^n\end{pmatrix}$.

## Indices
1. Calcule $A^2$ directement et compare avec la ligne 5.
2. Calcule $DN$ et $ND$.

## Étape clé
Le binôme de Newton exige $DN=ND$ ; ici $DN=\begin{pmatrix}0&1\\0&0\end{pmatrix}$ et $ND=\begin{pmatrix}0&2\\0&0\end{pmatrix}$.

## Corrigé
**La ligne 3 est fausse** : $D$ et $N$ ne commutent pas, la formule du binôme ne s'applique pas. Contrôle : $A^2=\begin{pmatrix}1&3\\0&4\end{pmatrix}$, alors que la ligne 5 donne $\begin{pmatrix}1&2\\0&4\end{pmatrix}$.

**Bon calcul.** $A$ a deux valeurs propres distinctes $1$ et $2$, de vecteurs propres $(1,0)$ et $(1,1)$. Avec $P=\begin{pmatrix}1&1\\0&1\end{pmatrix}$, $P^{-1}=\begin{pmatrix}1&-1\\0&1\end{pmatrix}$ :
$$
A^n=P\begin{pmatrix}1&0\\0&2^n\end{pmatrix}P^{-1}=\begin{pmatrix}1&2^n\\0&2^n\end{pmatrix}\begin{pmatrix}1&-1\\0&1\end{pmatrix}=\begin{pmatrix}1&2^n-1\\0&2^n\end{pmatrix}.
$$
Contrôles : $n=1$ donne $A$, $n=2$ donne $\begin{pmatrix}1&3\\0&4\end{pmatrix}$.

## Erreurs fréquentes
- Décomposer en « diagonale + nilpotente » sans vérifier la commutation : la décomposition ne sert que si les deux parties commutent.
