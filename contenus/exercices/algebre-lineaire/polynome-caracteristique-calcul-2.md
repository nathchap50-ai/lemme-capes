---
id: polynome-caracteristique-calcul-2
type: calcul
titre: "Matrice compagnon"
notions: [polynome-caracteristique]
geste: appliquer
difficulte: 2
duree: 12
profils: []
confusions: []
reponse: 'X^3+aX^2+bX+c'
origine: lemme
relecture: a-relire
---

## Énoncé
Soient $a,b,c\in\mathbb{K}$ et $C=\begin{pmatrix}0&0&-c\\1&0&-b\\0&1&-a\end{pmatrix}$. Calcule $\chi_C$. Que retiens-tu ?

## Indices
1. Écris $XI_3-C$ et développe selon la première ligne.
2. Seuls deux coefficients de la première ligne sont non nuls.

## Étape clé
Développement selon la première ligne : $X\cdot\Delta_{11}+c\cdot\Delta_{13}$, sans oublier le signe $(-1)^{1+3}=1$.

## Corrigé
$$
XI_3-C=\begin{pmatrix}X&0&c\\-1&X&b\\0&-1&X+a\end{pmatrix}.
$$
En développant selon la première ligne :
$$
\chi_C=X\big(X(X+a)+b\big)+c\big((-1)(-1)-X\cdot 0\big)=X^3+aX^2+bX+c.
$$
**À retenir.** Tout polynôme unitaire de degré $3$ est le polynôme caractéristique d'une matrice (et de même en degré $n$) : on lit ses coefficients dans la dernière colonne de sa matrice compagnon.

## Erreurs fréquentes
- Oublier le terme en $c$, ou lui affecter le mauvais signe.
