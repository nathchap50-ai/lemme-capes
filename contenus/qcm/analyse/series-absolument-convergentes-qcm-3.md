---
id: series-absolument-convergentes-qcm-3
notions: [series-absolument-convergentes]
geste: verifier-hypotheses
difficulte: 2
duree: 2
confusions: [equivalents-signe-non-constant]
origine: lemme
relecture: a-relire
---

## Question
Soient $(u_n)$ et $(v_n)$ deux suites complexes telles que $u_n\sim v_n$. Que peux-tu affirmer ?

## Choix
- [x] Si $\sum v_n$ converge absolument, alors $\sum u_n$ converge absolument.
  > Juste : $|u_n|\sim|v_n|$, et la comparaison par équivalents s'applique aux séries à termes positifs $\sum|u_n|$ et $\sum|v_n|$.
- [ ] Si $\sum v_n$ converge, alors $\sum u_n$ converge.
  > Faux : $v_n=\frac{(-1)^n}{\sqrt n}$ et $u_n=v_n+\frac1n$ sont équivalents, $\sum v_n$ converge et $\sum u_n$ diverge.
- [ ] $\sum_{n=0}^{+\infty}u_n=\sum_{n=0}^{+\infty}v_n$ dès que les deux séries convergent.
  > Faux : l'équivalence ne donne aucune égalité des sommes ; $\frac{1}{n(n+1)}\sim\frac1{n^2}$ et les sommes (à partir de $n=1$) valent $1$ et $\frac{\pi^2}{6}$.
