---
id: inegalites-integrales-valeur-moyenne-qcm-2
notions: [inegalites-integrales-valeur-moyenne]
geste: verifier-hypotheses
difficulte: 2
duree: 2
confusions: [valeur-moyenne-moyenne-des-extremites]
origine: lemme
relecture: a-relire
---

## Question
Soit $a<b$ et $f$ une fonction définie sur $[a,b]$, de valeur moyenne $\mu$. Quelles affirmations sont vraies ?

## Choix
- [x] Si $f$ est continue, il existe $c\in[a,b]$ tel que $f(c)=\mu$.
  > Juste : c'est l'égalité de la moyenne (bornes atteintes puis valeurs intermédiaires).
- [ ] Si $f$ est continue par morceaux, il existe $c\in[a,b]$ tel que $f(c)=\mu$.
  > Faux : $f=0$ sur $[0,1[$ et $f=1$ sur $[1,2]$ a pour valeur moyenne $\frac12$, jamais atteinte.
- [ ] Si $f$ est continue, $\mu=\frac{f(a)+f(b)}2$.
  > Faux : pour $x\mapsto x^2$ sur $[0,1]$, $\mu=\frac13$.
- [x] Si $f$ est continue, $|\mu|\leq\max_{[a,b]}|f|$.
  > Juste : par l'inégalité de la moyenne, $\left|\int_a^bf\right|\leq(b-a)\max|f|$.
