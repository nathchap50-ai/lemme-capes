---
id: methodes-approchees-integrales-qcm-1
notions: [methodes-approchees-integrales]
geste: rappeler
difficulte: 1
duree: 2
confusions: [majoration-erreur-sans-regularite]
origine: lemme
relecture: a-relire
---

## Question
Quelle est la majoration de l'erreur de la méthode des trapèzes à $n$ intervalles sur $[a,b]$, et sous quelle hypothèse ?

## Choix
- [x] $\frac{(b-a)^3M_2}{12n^2}$, pour $f$ de classe $C^2$, avec $M_2=\max_{[a,b]}|f''|$.
  > Juste : la preuve utilise deux intégrations par parties, qui demandent $f'$ de classe $C^1$.
- [ ] $\frac{(b-a)^2M_1}{2n}$, pour $f$ de classe $C^1$.
  > Faux : c'est la majoration de la méthode des rectangles. Elle vaut aussi pour les trapèzes (moyenne de deux méthodes des rectangles), mais elle ne donne pas l'ordre $\frac1{n^2}$.
- [ ] $\frac{(b-a)^3M_2}{12n^2}$, pour $f$ continue.
  > Faux : sans dérivée seconde, $M_2$ n'a pas de sens.
- [ ] $\frac{(b-a)^3M_2}{24n^2}$, pour $f$ de classe $C^2$.
  > Faux : c'est la majoration de la méthode du point milieu.
