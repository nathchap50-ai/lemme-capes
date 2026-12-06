---
id: noyau-image-calcul-1
type: calcul
titre: "Noyau et image d'une matrice 3 × 3"
notions: [noyau-image]
geste: appliquer
difficulte: 1
duree: 15
profils: []
confusions: []
reponse: '\operatorname{Ker} f=\operatorname{Vect}\big((1,-1,1)\big)'
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $f$ l'endomorphisme de $\mathbb{R}^3$ de matrice dans la base canonique
$$
A=\begin{pmatrix}1&2&1\\0&1&1\\1&3&2\end{pmatrix}.
$$
Détermine $\operatorname{Ker} f$ (une base) et $\operatorname{Im} f$ (une base et une équation).

## Indices
1. Pour le noyau, résous $AX=0$.
2. Compare la troisième ligne de $A$ aux deux premières.
3. L'image est engendrée par les colonnes de $A$ ; cherche une relation entre elles.

## Étape clé
La relation $L_3=L_1+L_2$ entre les lignes donne directement une équation de l'image : si $Y=AX$, alors $y_3=y_1+y_2$.

## Corrigé
**Noyau.** $AX=0$ s'écrit $x+2y+z=0$, $y+z=0$, $x+3y+2z=0$. La troisième équation est la somme des deux premières. La deuxième donne $z=-y$, puis la première $x=-2y+y=-y$. Donc
$$
\operatorname{Ker} f=\{(-y,y,-y),\ y\in\mathbb{R}\}=\operatorname{Vect}\big((1,-1,1)\big).
$$
Vérification : $A\,(1,-1,1)^{\top}=(1-2+1,\ -1+1,\ 1-3+2)^{\top}=0$.

**Image.** Elle est engendrée par les colonnes $c_1=(1,0,1)$, $c_2=(2,1,3)$, $c_3=(1,1,2)$, et $c_3=c_2-c_1$. Comme $c_1$ et $c_2$ ne sont pas colinéaires, $(c_1,c_2)$ est une base de $\operatorname{Im} f$, qui est un plan (en accord avec le théorème du rang : $3-1=2$).

Si $Y=AX$, la relation $L_3=L_1+L_2$ donne $y_3=y_1+y_2$. Donc $\operatorname{Im} f$ est contenue dans le plan d'équation $y_1+y_2-y_3=0$, et lui est égale par égalité des dimensions. Vérification : $1+0-1=0$ et $2+1-3=0$.

## Erreurs fréquentes
- Donner une base de l'image formée de lignes de $A$ : ce sont les colonnes qui engendrent l'image.
- Confondre l'équation de l'image (relation entre les $y_i$) et les équations du noyau.
