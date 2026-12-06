---
notions: [independance-evenements]
origine: lemme
relecture: a-relire
---

## Définition de deux événements indépendants {#definition}
$P(A\cap B)=P(A)P(B)$. Si $P(B)>0$, cela équivaut à $P_B(A)=P(A)$.

## Deux événements incompatibles peuvent-ils être indépendants ? {#incompatibles}
Seulement si l'un d'eux est de probabilité nulle : $P(A)P(B)=P(A\cap B)=P(\varnothing)=0$. Incompatibles de probabilités non nulles $\Rightarrow$ non indépendants.

## Si $A$ et $B$ sont indépendants, que dire de $A$ et $\overline{B}$ ? {#contraires}
Ils sont indépendants : $P(A\cap\overline{B})=P(A)-P(A)P(B)=P(A)P(\overline{B})$. De même pour $\overline{A}$ et $B$, $\overline{A}$ et $\overline{B}$.

## Définition de l'indépendance mutuelle de $A_1,\dots,A_n$ {#mutuelle}
Pour **toute** partie $I\subset\llbracket 1,n\rrbracket$ non vide, $P\big(\bigcap_{i\in I}A_i\big)=\prod_{i\in I}P(A_i)$. Pour $n=3$ : les trois égalités deux à deux et celle sur $A_1\cap A_2\cap A_3$.

## Contre-exemple : deux à deux sans être mutuellement indépendants {#deux-a-deux}
Deux lancers d'une pièce équilibrée ; $A$ = « pile au 1er », $B$ = « pile au 2e », $C$ = « mêmes résultats ». Intersections deux à deux : $\{PP\}$, de probabilité $\frac14=\frac12\cdot\frac12$. Mais $P(A\cap B\cap C)=\frac14\neq\frac18$.

## Un événement peut-il être indépendant de lui-même ? {#lui-meme}
Oui si et seulement si $P(A)=P(A)^2$, c'est-à-dire $P(A)\in\{0,1\}$.
