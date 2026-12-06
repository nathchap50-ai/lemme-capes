---
id: limite-suite-qcm-2
notions: [limite-suite]
geste: verifier-hypotheses
difficulte: 2
duree: 3
confusions: [bornee-donc-convergente, suite-alternee-sans-limite-finie, inegalite-stricte-conservee-a-la-limite]
origine: lemme
relecture: a-relire
---

## Question
Soit $(u_n)$ une suite réelle. Quelles affirmations sont vraies ?

## Choix
- [x] Si $(u_n)$ converge, alors elle est bornée.
  > Résultat du cours : à partir d'un rang $N$, $|u_n| \leq |\ell| + 1$, et les termes d'indice $< N$ sont en nombre fini.
- [ ] Si $(u_n)$ est bornée, alors elle converge.
  > $(-1)^n$ est bornée et n'a pas de limite.
- [ ] Si les termes de $(u_n)$ sont alternativement positifs et négatifs, $(u_n)$ n'a pas de limite finie.
  > $\frac{(-1)^n}{n}$ change de signe à chaque rang et tend vers $0$.
- [x] Si $(u_n)$ converge vers un réel $\ell > 0$, alors $u_n > 0$ à partir d'un certain rang.
  > On applique la définition avec $\varepsilon = \frac\ell2$ : $u_n \geq \frac\ell2 > 0$ pour $n$ assez grand.
- [ ] Si $u_n > 0$ pour tout $n$ et si $(u_n)$ converge vers $\ell$, alors $\ell > 0$.
  > Le passage à la limite ne conserve que les inégalités larges : $\frac1n > 0$ et sa limite est $0$.
