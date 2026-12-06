---
id: isometries-affines-plan-qcm-2
notions: [isometries-affines-plan]
geste: verifier-hypotheses
difficulte: 3
duree: 4
confusions: [symetrie-glissee-vecteur-quelconque]
origine: lemme
relecture: a-relire
---

## Question
Dans le plan complexe, on considère $f:z\mapsto\bar z+i$ et $g:z\mapsto\bar z+1$. Quelles affirmations sont vraies ?

## Choix
- [x] $f$ est la réflexion d'axe la droite d'équation $y=\frac12$.
  > Juste : $x+iy\mapsto x+i(1-y)$, et les points fixes sont ceux d'ordonnée $\frac12$.
- [ ] $f$ est une symétrie glissée.
  > Faux : le vecteur $i$ est orthogonal à l'axe $(Ox)$ ; on obtient une réflexion d'un autre axe, avec des points fixes.
- [x] $g$ est une symétrie glissée sans point fixe.
  > Juste : réflexion d'axe $(Ox)$ suivie de la translation de vecteur $1$, qui dirige l'axe ; avec $z=x+iy$, l'égalité $\bar z+1=z$ donne $x+1=x$ pour les parties réelles, ce qui est impossible.
- [x] $g\circ g$ est la translation de vecteur $2$.
  > Juste : $\overline{\bar z+1}+1=z+2$.
