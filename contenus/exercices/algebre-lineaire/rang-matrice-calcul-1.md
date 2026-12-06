---
id: rang-matrice-calcul-1
type: calcul
titre: "Rang d'une matrice 4 × 4"
notions: [rang-matrice]
geste: appliquer
difficulte: 1
duree: 10
profils: []
confusions: [rang-lignes-non-nulles]
reponse: '2'
origine: lemme
relecture: a-relire
---

## Énoncé
Calcule le rang de
$$
A=\begin{pmatrix}1&2&1&0\\2&1&0&1\\3&3&1&1\\1&-1&-1&1\end{pmatrix}.
$$

## Indices
1. Cherche des relations simples entre les lignes : sommes, différences.
2. Sinon, échelonne par opérations sur les lignes.

## Étape clé
Repérer $L_3=L_1+L_2$ et $L_4=L_2-L_1$.

## Corrigé
On a $L_1+L_2=(3,3,1,1)=L_3$ et $L_2-L_1=(1,-1,-1,1)=L_4$. Donc l'espace engendré par les lignes est $\operatorname{Vect}(L_1,L_2)$. Comme $L_1=(1,2,1,0)$ et $L_2=(2,1,0,1)$ ne sont pas proportionnelles, cet espace est de dimension $2$ : $\operatorname{rg}A=2$.

**Par échelonnement.** $L_2\leftarrow L_2-2L_1$, $L_3\leftarrow L_3-3L_1$, $L_4\leftarrow L_4-L_1$ donnent les lignes $(0,-3,-2,1)$, $(0,-3,-2,1)$, $(0,-3,-2,1)$ ; puis $L_3\leftarrow L_3-L_2$ et $L_4\leftarrow L_4-L_2$ les annulent. Il reste deux pivots.

## Erreurs fréquentes
- Répondre $4$ parce qu'aucune ligne n'est nulle.
