---
id: points-critiques-deux-variables-qcm-3
notions: [points-critiques-deux-variables]
geste: verifier-hypotheses
difficulte: 2
duree: 3
profils: [capes-ext-bac3-2027]
confusions: [gradient-nul-donc-extremum, extremum-au-bord-derivee-nulle]
origine: lemme
relecture: a-relire
---

## Question
Soit $f(x,y) = x^3 - 3x + y^2$. Quelles affirmations sont justes ?

## Choix
- [x] Les points critiques de $f$ sur $\mathbb{R}^2$ sont $(1,0)$ et $(-1,0)$.
  > Juste : $\nabla f(x,y) = (3x^2 - 3, 2y)$ s'annule si et seulement si $x = \pm 1$ et $y = 0$.
- [x] $f$ admet un minimum local strict en $(1,0)$, qui n'est pas un minimum global sur $\mathbb{R}^2$.
  > Juste : $r = 6$, $s = 0$, $t = 2$, $rt - s^2 = 12 > 0$ et $r > 0$. Mais $f(x,0) = x^3 - 3x \to -\infty$ quand $x \to -\infty$.
- [ ] $f$ admet un extremum local en $(-1,0)$, puisque le gradient y est nul.
  > Faux : en $(-1,0)$, $r = -6$, $t = 2$, $rt - s^2 = -12 < 0$ : point col.
- [ ] Sur le carré fermé $[0,2]^2$, le maximum de $f$ est atteint en un point où $\nabla f$ s'annule.
  > Faux : sur $[0,2]^2$, $f(x,y) \leq \max_{[0,2]}(x^3-3x) + 4 = 2 + 4$, valeur atteinte en $(2,2)$ ; or $\nabla f(2,2) = (9, 4) \neq 0$. Le maximum est atteint sur le bord, où la condition $\nabla f = 0$ ne s'applique pas.
