---
id: edo-ordre-2-coefficients-constants-qcm-2
notions: [edo-ordre-2-coefficients-constants]
geste: appliquer
difficulte: 2
duree: 3
confusions: [oubli-facteur-x-ordre-2]
origine: lemme
relecture: a-relire
---

## Question
Sous quelle forme chercher une solution particulière de $y'' - y = xe^x$ ? (Les lettres $A$, $B$ désignent des réels à déterminer.)

## Choix
- [ ] $(Ax + B)e^x$
  > Faux : $1$ est racine simple de $r^2 - 1 = 0$, donc $Be^x$ est solution de l'équation homogène ; il faut multiplier par $x$.
- [x] $x(Ax + B)e^x$
  > Juste : $m = 1$ est racine simple ($k = 1$) et le polynôme $x$ est de degré $1$. On trouve $A = \frac14$, $B = -\frac14$.
- [ ] $Ax^2e^x$
  > Faux : la forme correcte est $x(Ax+B)e^x$ ; imposer $B = 0$ ne permet pas de conclure ici, car on obtient $B = -\frac14 \neq 0$.
- [ ] $Ax + B$
  > Faux : le facteur $e^x$ du second membre doit apparaître dans la solution particulière.
