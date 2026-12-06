---
id: points-critiques-deux-variables-qcm-2
notions: [points-critiques-deux-variables]
geste: verifier-hypotheses
difficulte: 2
duree: 3
profils: [capes-ext-bac3-2027]
confusions: [hessienne-cas-douteux-tranche]
origine: lemme
relecture: a-relire
---

## Question
On considère $f(x,y) = x^2 + y^4$ et $g(x,y) = x^2 - y^4$ au point $(0,0)$. Quelles affirmations sont justes ?

## Choix
- [x] $(0,0)$ est un point critique de $f$ et de $g$, et $rt - s^2 = 0$ pour les deux.
  > Juste : les gradients $(2x, 4y^3)$ et $(2x, -4y^3)$ sont nuls en $(0,0)$ et les deux hessiennes valent $\begin{pmatrix} 2 & 0 \\ 0 & 0 \end{pmatrix}$.
- [x] $f$ admet un minimum local strict en $(0,0)$.
  > Juste : $f(x,y) = x^2 + y^4 > 0 = f(0,0)$ pour $(x,y) \neq (0,0)$.
- [ ] $g$ admet un minimum local en $(0,0)$, puisqu'elle a la même hessienne que $f$.
  > Faux : $g(0,y) = -y^4 < 0 = g(0,0)$ pour $y \neq 0$, et $g(x,0) = x^2 > 0$ pour $x \neq 0$ : pas d'extremum.
- [ ] Comme $rt - s^2 = 0$, ni $f$ ni $g$ n'a d'extremum en $(0,0)$.
  > Faux : le cas $rt - s^2 = 0$ ne permet aucune conclusion ; $f$ a un minimum.
