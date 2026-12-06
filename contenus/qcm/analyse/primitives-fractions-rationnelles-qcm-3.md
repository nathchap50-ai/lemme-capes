---
id: primitives-fractions-rationnelles-qcm-3
notions: [primitives-fractions-rationnelles]
geste: verifier-hypotheses
difficulte: 2
duree: 3
confusions: [primitive-hors-intervalle-continuite, une-constante-sur-reunion-intervalles]
origine: lemme
relecture: a-relire
---

## Question
On pose $F(x) = \ln\left\lvert\dfrac{x-1}{x+1}\right\rvert$ pour $x \in \mathbb{R}\setminus\{-1,1\}$. On a $F'(x) = \dfrac{2}{x^2-1}$. Quelles affirmations sont justes ?

## Choix
- [x] $F$ est une primitive de $x \mapsto \frac{2}{x^2-1}$ sur $]1,+\infty[$.
  > Juste : $F$ est dérivable sur cet intervalle, de dérivée $\frac{1}{x-1} - \frac{1}{x+1} = \frac{2}{x^2-1}$.
- [x] $F$ est une primitive de $x \mapsto \frac{2}{x^2-1}$ sur $]-1,1[$.
  > Juste : la valeur absolue rend le calcul valable sur chacun des trois intervalles de $\mathbb{R}\setminus\{-1,1\}$.
- [ ] Les primitives de $x \mapsto \frac{2}{x^2-1}$ sur $\mathbb{R}\setminus\{-1,1\}$ sont les fonctions $F + c$, $c \in \mathbb{R}$.
  > Faux : cet ensemble est une réunion de trois intervalles, et on peut ajouter une constante différente sur chacun. Une dérivée nulle sur une réunion d'intervalles n'impose pas une fonction constante.
- [ ] $\displaystyle\int_0^2 \frac{2}{x^2-1}\,\mathrm{d}x = F(2) - F(0) = -\ln 3$.
  > Faux : la fonction n'est pas définie en $1 \in [0,2]$. Ce n'est pas l'intégrale d'une fonction continue sur un segment, et l'intégrale généralisée correspondante diverge (au voisinage de $1$, l'intégrande se comporte comme $\frac{1}{x-1}$).
