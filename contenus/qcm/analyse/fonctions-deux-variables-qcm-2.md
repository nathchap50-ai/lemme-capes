---
id: fonctions-deux-variables-qcm-2
notions: [fonctions-deux-variables]
geste: verifier-hypotheses
difficulte: 2
duree: 3
profils: [capes-ext-bac3-2027]
confusions: [limite-le-long-des-droites]
origine: lemme
relecture: a-relire
---

## Question
Soit $f(x,y) = \dfrac{x^2y}{x^4+y^2}$ pour $(x,y) \neq (0,0)$. Un élève a vérifié que $f(x,mx) \to 0$ quand $x \to 0$ pour tout réel $m$, et que $f(0,y) = 0$. Que peut-on conclure ?

## Choix
- [ ] $f$ tend vers $0$ en $(0,0)$, puisque toutes les droites passant par l'origine donnent $0$.
  > Faux : le long de la parabole $y = x^2$, $f(x,x^2) = \frac{x^4}{2x^4} = \frac12$. Les droites ne sont que des chemins particuliers.
- [x] $f$ n'a pas de limite en $(0,0)$.
  > Juste : la suite $(\frac1n, \frac1{n^2})$ donne la valeur $\frac12$, la suite $(\frac1n, 0)$ donne $0$ ; deux limites différentes.
- [ ] On ne peut rien conclure tant qu'on n'a pas essayé les coordonnées polaires.
  > Faux : la parabole suffit à conclure. En polaires, la limite à $\theta$ fixé est nulle pour tout $\theta$, ce qui ne prouve rien non plus.
- [ ] $f$ tend vers $\frac12$ en $(0,0)$.
  > Faux : le long de l'axe $y = 0$, $f$ est nulle.
