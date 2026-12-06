---
id: integrales-absolument-convergentes-qcm-1
notions: [integrales-absolument-convergentes]
geste: rappeler
difficulte: 1
duree: 2
confusions: [convergente-donc-absolument-convergente]
origine: lemme
relecture: a-relire
---

## Question
Soit $f$ continue sur $[1,+\infty[$. Quelles implications sont vraies ?

## Choix
- [x] Si $\int_1^{+\infty}\lvert f\rvert$ converge, alors $\int_1^{+\infty} f$ converge.
  > Juste : c'est le théorème de convergence absolue ; on écrit $f = f^+ - f^-$ avec $0 \leq f^\pm \leq \lvert f\rvert$.
- [ ] Si $\int_1^{+\infty} f$ converge, alors $\int_1^{+\infty}\lvert f\rvert$ converge.
  > Faux : $\int_1^{+\infty}\frac{\sin t}{t}\,\mathrm{d}t$ converge, mais pas $\int_1^{+\infty}\frac{\lvert\sin t\rvert}{t}\,\mathrm{d}t$.
- [x] Si $f \geq 0$ et $\int_1^{+\infty} f$ converge, alors $\int_1^{+\infty}\lvert f\rvert$ converge.
  > Juste, et sans contenu : pour une fonction positive, $\lvert f\rvert = f$.
- [ ] Si $\int_1^{+\infty}\lvert f\rvert$ diverge, alors $\int_1^{+\infty} f$ diverge.
  > Faux : c'est encore la réciproque, sous forme contraposée ; même contre-exemple $\frac{\sin t}{t}$.
