---
id: applications-dl-qcm-1
notions: [applications-dl]
geste: appliquer
difficulte: 2
duree: 3
confusions: [sommer-des-equivalents]
origine: lemme
relecture: a-relire
---

## Question
Que vaut $\displaystyle\lim_{x \to 0} \frac{x - \sin x}{\tan x - x}$ ?

## Choix
- [ ] $1$, car $\sin x$ et $\tan x$ sont tous deux équivalents à $x$.
  > Faux : on ne soustrait pas des équivalents. Numérateur et dénominateur sont des $o(x)$ ; toute l'information est dans leurs termes d'ordre $3$.
- [x] $\dfrac12$.
  > Juste : $x - \sin x = \frac{x^3}{6} + o(x^3)$ et $\tan x - x = \frac{x^3}{3} + o(x^3)$, donc le quotient tend vers $\frac{1/6}{1/3} = \frac12$.
- [ ] $2$.
  > Faux : c'est la limite du quotient inverse, $\frac{\tan x - x}{x - \sin x}$.
- [ ] $-\dfrac12$.
  > Faux : erreur de signe dans le DL de $\tan$, qui est $x + \frac{x^3}{3} + o(x^3)$ (sans alternance, contrairement à $\sin$).
