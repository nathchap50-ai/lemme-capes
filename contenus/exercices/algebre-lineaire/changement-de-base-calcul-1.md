---
id: changement-de-base-calcul-1
type: calcul
titre: "Une base dans laquelle la matrice devient diagonale"
notions: [changement-de-base]
geste: appliquer
difficulte: 1
duree: 10
profils: []
confusions: [formule-changement-base-inversee]
reponse: '\begin{pmatrix}3&0\\0&-1\end{pmatrix}'
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $f$ l'endomorphisme de $\mathbb{R}^2$ de matrice $A=\begin{pmatrix}1&2\\2&1\end{pmatrix}$ dans la base canonique. Donne la matrice de $f$ dans la base $\mathcal{B}'=(u,v)$ avec $u=(1,1)$ et $v=(1,-1)$, puis vérifie avec la formule de changement de base.

## Indices
1. Calcule $f(u)$ et $f(v)$, puis exprime-les dans $\mathcal{B}'$.
2. $P=\begin{pmatrix}1&1\\1&-1\end{pmatrix}$ et $P^{-1}=\frac12\begin{pmatrix}1&1\\1&-1\end{pmatrix}$.

## Étape clé
$f(u)=3u$ et $f(v)=-v$ : les colonnes de la nouvelle matrice se lisent directement.

## Corrigé
$f(u)=A\begin{pmatrix}1\\1\end{pmatrix}=\begin{pmatrix}3\\3\end{pmatrix}=3u$ et $f(v)=A\begin{pmatrix}1\\-1\end{pmatrix}=\begin{pmatrix}-1\\1\end{pmatrix}=-v$. Donc
$$
\operatorname{Mat}_{\mathcal{B}'}(f)=\begin{pmatrix}3&0\\0&-1\end{pmatrix}.
$$
**Vérification.** $AP=\begin{pmatrix}3&-1\\3&1\end{pmatrix}$, puis
$$
P^{-1}AP=\frac12\begin{pmatrix}1&1\\1&-1\end{pmatrix}\begin{pmatrix}3&-1\\3&1\end{pmatrix}=\frac12\begin{pmatrix}6&0\\0&-2\end{pmatrix}=\begin{pmatrix}3&0\\0&-1\end{pmatrix}.
$$

## Erreurs fréquentes
- Calculer $PAP^{-1}$ ; ici, comme $P^{-1}=\frac12P$, on trouverait le même résultat par hasard, ce qui ne prouve pas que la formule soit juste.
