---
id: applications-affines-calcul-1
type: calcul
titre: "Point fixe d'une application affine"
notions: [applications-affines]
geste: appliquer
difficulte: 2
duree: 10
profils: [capes-ext-bac3-2027]
confusions: []
reponse: '(4\,;\,-3)'
origine: lemme
relecture: a-relire
---

## Énoncé
Dans un repère du plan, $f(x,y)=(2x+y-1,\ x+3y+2)$. Justifie que $f$ admet un unique point fixe et calcule ses coordonnées.

## Indices
1. Écris la matrice $A$ de la partie linéaire de $f$.
2. $f$ a un unique point fixe si $1$ n'est pas valeur propre de $A$, c'est-à-dire si $\det(A-I_2)\neq 0$.

## Étape clé
$\det(A-I_2)=\begin{vmatrix}1&1\\1&2\end{vmatrix}=1\neq 0$.

## Corrigé
La partie linéaire de $f$ a pour matrice $A=\begin{pmatrix}2&1\\1&3\end{pmatrix}$, et $\det(A-I_2)=1\times 2-1\times 1=1\neq 0$ : $1$ n'est pas valeur propre de $A$, donc $f$ a un unique point fixe. Il vérifie
$$
\begin{cases}x=2x+y-1\\ y=x+3y+2\end{cases}\iff\begin{cases}x+y=1\\ x+2y=-2\end{cases}
$$
Par différence, $y=-3$, puis $x=4$. Le point fixe est $(4,-3)$.

Vérification : $f(4,-3)=(8-3-1,\ 4-9+2)=(4,-3)$.

## Erreurs fréquentes
- Résoudre $f(x,y)=(0,0)$ au lieu de $f(x,y)=(x,y)$.
- Oublier de justifier l'unicité.
