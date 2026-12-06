---
id: systemes-differentiels-lineaires-qcm-1
notions: [systemes-differentiels-lineaires]
geste: appliquer
difficulte: 2
duree: 3
profils: [capes-ext-bac3-2027]
confusions: [systeme-sans-vecteurs-propres]
origine: lemme
relecture: a-relire
---

## Question
On considère le système $x' = x + 2y$, $y' = 2x + y$. La matrice $\begin{pmatrix}1&2\\2&1\end{pmatrix}$ a pour valeurs propres $3$ et $-1$. Quelles fonctions décrivent toutes les solutions ? ($c_1, c_2$ réels quelconques.)

## Choix
- [ ] $x(t) = c_1e^{3t}$, $y(t) = c_2e^{-t}$
  > Faux : ce serait vrai si la matrice était diagonale. Ici $x' = 3c_1e^{3t}$ alors que $x + 2y = c_1e^{3t} + 2c_2e^{-t}$.
- [x] $x(t) = c_1e^{3t} + c_2e^{-t}$, $y(t) = c_1e^{3t} - c_2e^{-t}$
  > Juste : c'est $c_1e^{3t}\begin{pmatrix}1\\1\end{pmatrix} + c_2e^{-t}\begin{pmatrix}1\\-1\end{pmatrix}$, avec les vecteurs propres associés à $3$ et à $-1$.
- [ ] $x(t) = c_1e^{3t} + c_2e^{-t}$, $y(t) = c_1e^{3t} + c_2e^{-t}$
  > Faux : on n'obtient que les solutions telles que $x = y$, une droite au lieu d'un plan. Ce ne sont pas toutes les solutions (et seules celles avec $c_2 = 0$ conviennent).
- [ ] $x(t) = c_1e^{3t} - c_2e^{-t}$, $y(t) = c_1e^{-t} + c_2e^{3t}$
  > Faux : les exponentielles doivent être associées aux bons vecteurs propres ; avec $c_1 = 1$, $c_2 = 0$, on a $x' = 3e^{3t}$ mais $x + 2y = e^{3t} + 2e^{-t}$.
