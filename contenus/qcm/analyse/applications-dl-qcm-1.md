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
Que vaut $\displaystyle\lim_{x \to 0} \frac{\sin x - x\cos x}{x^3}$ ?

## Choix
- [ ] $0$.
  > Faux : on a remplacé $\sin x$ et $x\cos x$ par leur équivalent commun $x$, ce qui revient à soustraire des équivalents.
- [ ] $\dfrac16$.
  > Faux : on n'a développé que $\sin x$. Le terme $x\cos x = x - \frac{x^3}{2} + o(x^3)$ contribue aussi au degré $3$.
- [x] $\dfrac13$.
  > Juste : $\sin x - x\cos x = \left(x - \frac{x^3}{6}\right) - \left(x - \frac{x^3}{2}\right) + o(x^3) = \frac{x^3}{3} + o(x^3)$.
- [ ] $-\dfrac13$.
  > Faux : erreur de signe ; $-\frac16 + \frac12 = \frac13$.
