---
id: fonctions-deux-variables-qcm-1
notions: [fonctions-deux-variables]
geste: verifier-hypotheses
difficulte: 1
duree: 2
profils: [capes-ext-bac3-2027]
confusions: [continuite-partielle-donc-continuite]
origine: lemme
relecture: a-relire
---

## Question
Soit $f(x,y) = \dfrac{xy}{x^2+y^2}$ pour $(x,y) \neq (0,0)$ et $f(0,0) = 0$. Quelles affirmations sont justes ?

## Choix
- [x] Les fonctions partielles $x \mapsto f(x,0)$ et $y \mapsto f(0,y)$ sont continues en $0$.
  > Juste : elles sont identiquement nulles.
- [ ] $f$ est continue en $(0,0)$, puisque ses deux fonctions partielles le sont.
  > Faux : $f(t,t) = \frac{t^2}{2t^2} = \frac12$ pour $t \neq 0$, donc $f(\frac1n,\frac1n) \to \frac12 \neq f(0,0)$.
- [x] Pour $m$ réel fixé, $f(x,mx)$ tend vers $\dfrac{m}{1+m^2}$ quand $x \to 0$.
  > Juste : pour $x \neq 0$, $f(x,mx) = \frac{mx^2}{x^2(1+m^2)} = \frac{m}{1+m^2}$, constant le long de la droite.
- [ ] $f$ tend vers $0$ en $(0,0)$ car $\lim_{x \to 0}\lim_{y \to 0} f(x,y) = 0$.
  > Faux : la limite itérée vaut bien $0$, mais elle ne décide pas de la limite de $f$, qui n'existe pas (deux droites donnent deux valeurs différentes).
