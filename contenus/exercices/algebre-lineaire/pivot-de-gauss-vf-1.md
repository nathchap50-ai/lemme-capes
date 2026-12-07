---
id: pivot-de-gauss-vf-1
type: vrai-faux
titre: "Même forme réduite, mêmes solutions homogènes"
notions: [pivot-de-gauss]
geste: verifier-hypotheses
difficulte: 2
duree: 8
profils: []
confusions: []
reponse: vrai
origine: lemme
relecture: a-relire
---

## Énoncé
Vrai ou faux : si deux matrices $A,B\in\mathcal{M}_{n,p}(\mathbb{K})$ ont la même forme échelonnée réduite (par opérations sur les lignes), alors les systèmes homogènes $AX=0$ et $BX=0$ ont les mêmes solutions.

## Indices
1. Note $R$ la forme réduite commune. Que dire des systèmes $AX=0$ et $RX=0$ ?
2. Les opérations élémentaires modifient-elles un second membre nul ?

## Étape clé
Une suite d'opérations élémentaires transforme un système en un système équivalent ; un second membre nul reste nul.

## Corrigé
**Vrai.** Soit $R$ la forme réduite commune. Les opérations qui mènent de $A$ à $R$, appliquées au système $AX=0$, le transforment en un système équivalent ; le second membre nul reste nul. Donc $AX=0\iff RX=0$. De même $BX=0\iff RX=0$.

En revanche, les systèmes **avec second membre** peuvent différer : $A=\begin{pmatrix}1\\0\end{pmatrix}$ et $B=\begin{pmatrix}0\\1\end{pmatrix}$ ont la même forme réduite $\begin{pmatrix}1\\0\end{pmatrix}$, mais $Ax=\begin{pmatrix}b_1\\b_2\end{pmatrix}$ est compatible si et seulement si $b_2=0$, et $Bx=\begin{pmatrix}b_1\\b_2\end{pmatrix}$ si et seulement si $b_1=0$. (Plus tard : même noyau, images différentes.)

## Erreurs fréquentes
- Croire que les opérations sur les lignes conservent l'ensemble des seconds membres pour lesquels le système est compatible.
