---
id: methodes-approchees-integrales-qcm-3
notions: [methodes-approchees-integrales]
geste: verifier-hypotheses
difficulte: 2
duree: 2
confusions: []
origine: lemme
relecture: a-relire
---

## Question
Soit $f$ convexe et de classe $C^2$ sur $[a,b]$, $T_n$ et $M_n$ les approximations de $\int_a^bf$ par les trapèzes et par le point milieu. Quel encadrement est vrai ?

## Choix
- [x] $M_n\leq\int_a^bf\leq T_n$
  > Juste : sur chaque intervalle, la corde est au-dessus de la courbe (trapèzes par excès) et la tangente au milieu en dessous ; l'aire sous la tangente vaut exactement $hf(m)$.
- [ ] $T_n\leq\int_a^bf\leq M_n$
  > Faux : c'est l'encadrement pour une fonction concave.
- [ ] $T_n=\int_a^bf$
  > Faux : les trapèzes ne sont exacts que pour les fonctions affines ; pour $x^2$ sur $[0,1]$, $T_1=\frac12\neq\frac13$.
