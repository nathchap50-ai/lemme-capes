---
id: integrale-segment-qcm-1
notions: [integrale-segment]
geste: verifier-hypotheses
difficulte: 1
duree: 2
confusions: [integrale-nulle-donc-fonction-nulle]
origine: lemme
relecture: a-relire
---

## Question
Soit $f$ une fonction continue sur $[a,b]$, avec $a<b$, telle que $\int_a^b f(x)\,\mathrm{d}x=0$. Que peux-tu affirmer ?

## Choix
- [ ] $f$ est nulle sur $[a,b]$.
  > Faux : $\int_0^{2\pi}\sin x\,\mathrm{d}x=0$ et $\sin$ n'est pas nulle. La conclusion demande en plus $f\geq 0$ (ou $f\leq 0$).
- [x] $f$ s'annule au moins une fois sur $[a,b]$.
  > Juste : si $f$ ne s'annulait pas, par le théorème des valeurs intermédiaires elle serait de signe strict constant, par exemple $f>0$ ; la stricte positivité donnerait alors $\int_a^b f>0$.
- [ ] $f$ est positive sur $[a,b]$.
  > Faux : $x\mapsto x$ sur $[-1,1]$ a une intégrale nulle et prend des valeurs négatives.
- [ ] $|f|$ a aussi une intégrale nulle.
  > Faux : $\int_0^{2\pi}|\sin x|\,\mathrm{d}x=4$. On a seulement $\left|\int f\right|\leq\int|f|$.
