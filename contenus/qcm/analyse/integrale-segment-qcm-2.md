---
id: integrale-segment-qcm-2
notions: [integrale-segment]
geste: appliquer
difficulte: 1
duree: 2
confusions: [integrer-inegalite-bornes-inversees]
origine: lemme
relecture: a-relire
---

## Question
On sait que $0\leq\ln(1+t)\leq t$ pour tout $t\geq 0$. Laquelle de ces inégalités est correctement déduite ?

## Choix
- [x] $\int_0^1\ln(1+t)\,\mathrm{d}t\leq\frac12$
  > Juste : les bornes sont dans l'ordre ($0\leq 1$), la croissance de l'intégrale donne $\int_0^1\ln(1+t)\,\mathrm{d}t\leq\int_0^1 t\,\mathrm{d}t=\frac12$.
- [ ] $\int_1^0\ln(1+t)\,\mathrm{d}t\leq\int_1^0 t\,\mathrm{d}t=-\frac12$
  > Faux : avec des bornes inversées, l'inégalité change de sens. En fait $\int_1^0\ln(1+t)\,\mathrm{d}t=-(2\ln 2-1)\approx-0{,}386>-\frac12$.
- [ ] $\int_0^1\ln(1+t)\,\mathrm{d}t<0$
  > Faux : l'intégrande est positif et les bornes sont dans l'ordre, l'intégrale est positive.
- [ ] $\int_0^1\ln(1+t)\,\mathrm{d}t\geq\frac12$
  > Faux : c'est le sens contraire de celui que donne la croissance de l'intégrale.
