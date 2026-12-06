---
id: limite-monotone-suites-qcm-2
notions: [limite-monotone-suites]
geste: verifier-hypotheses
difficulte: 2
duree: 3
confusions: [croissante-donc-convergente, bornee-donc-convergente]
origine: lemme
relecture: a-relire
---

## Question
Quelles suites sont **nécessairement** convergentes ?

## Choix
- [ ] Une suite décroissante.
  > $u_n = -n$ est décroissante et tend vers $-\infty$.
- [ ] Une suite bornée.
  > $(-1)^n$ est bornée et diverge : la monotonie manque.
- [x] Une suite décroissante à termes positifs.
  > Elle est décroissante et minorée par $0$ : théorème de la limite monotone.
- [x] Une suite croissante à termes négatifs.
  > Elle est croissante et majorée par $0$.
- [ ] Une suite croissante dont les écarts $u_{n+1} - u_n$ tendent vers $0$.
  > $u_n = \sqrt n$ : $u_{n+1} - u_n = \frac{1}{\sqrt{n+1} + \sqrt n} \to 0$ et $\sqrt n \to +\infty$.
